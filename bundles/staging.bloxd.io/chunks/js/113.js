export const id = 113;
export const ids = [113, 296, 315];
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
  42284: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw
    });
    var sw = xw(6871);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= xw.e(309).then((() => xw(42112))).then((ww => {
        let {
          ITEM_SPRITES: dw,
          ITEM_SPRITES_WITHOUT_FILE: xw,
          ITEM_FILES_WITHOUT_SPRITE: ow
        } = ww;
        Kw = function(ww, dw, xw) {
          const Kw = new Set,
            ow = (0, sw.t)(dw);
          let vw = 0;
          for (const [sw, Ow] of ww.entries()) sw === ow[vw] ? vw++ : Kw.add(Ow);
          if ("" !== xw)
            for (const Ow of xw.split(sw.r)) Kw.add(Ow);
          return Kw
        }(dw.split(sw.r), xw, ow)
      }), (ww => {
        throw ow = null, ww
      })), ow
    }

    function Ow(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = Kw) || void 0 === xw ? void 0 : xw.has(ww)) && void 0 !== dw && dw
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
  },
  42181: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Pw,
      d: () => pw,
      h: () => Tw,
      i: () => Uw
    });
    var sw = xw(42186),
      Kw = xw(11336),
      ow = xw(11437),
      vw = xw(42193),
      Ow = xw(42202),
      Ww = xw(42210),
      Sw = xw(11792),
      Cw = xw(11930),
      Hw = xw(42216),
      bw = xw(12160),
      mw = xw(11189),
      Dw = xw(12443),
      Yw = xw(42220),
      tw = xw(42225),
      Mw = xw(12469),
      nw = xw(42233),
      Vw = xw(42235),
      Iw = xw(161);
    const Nw = {
        redTeam: ow.f,
        blueTeam: tw.e,
        greenTeam: Vw.d,
        yellowTeam: Mw.e,
        cyanTeam: Ww.f,
        whiteTeam: mw.faPlus,
        pinkTeam: Cw.e,
        grayTeam: Hw.g,
        blackTeam: Yw.d,
        orangeTeam: nw.h,
        lilacTeam: vw.i,
        purpleTeam: bw.d,
        magentaTeam: Ow.f,
        brownTeam: sw.g,
        limeTeam: Kw.faBolt,
        lightGrayTeam: Sw.e,
        lightBlueTeam: Dw.f
      },
      Pw = Object.fromEntries(Object.values(Nw).map((ww => [yw(ww), ww])));

    function yw(ww) {
      return `team-${ww.iconName}`
    }
    const Ew = new Map;
    for (const [iw, aw] of Object.entries(Nw)) {
      const ww = yw(aw),
        dw = Iw.w[iw];
      dw && Ew.set(dw.toLowerCase(), {
        icon: ww,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let fw = !1;
    const Jw = new Set;

    function pw(ww) {
      if (ww !== fw) {
        fw = ww;
        for (const ww of Jw) ww()
      }
    }

    function Tw(ww) {
      var dw;
      return "string" === typeof ww && fw && null !== (dw = Ew.get(ww.toLowerCase())) && void 0 !== dw ? dw : null
    }

    function Uw(ww) {
      return Jw.add(ww), () => {
        Jw.delete(ww)
      }
    }
  },
  42167: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => Sw,
      h: () => bw,
      k: () => Hw,
      m: () => mw
    });
    var sw = xw(12551),
      Kw = xw(10376),
      ow = xw(42175),
      vw = xw(1956);

    function Ow(ww) {
      const [dw, xw, , , sw] = ww.icon;
      return {
        width: dw,
        height: xw,
        path: "string" === typeof sw ? sw : sw.join(" ")
      }
    }
    const Ww = new Map([
      ["trophy", Ow(sw.e)]
    ]);

    function Sw(ww) {
      var dw;
      return null !== (dw = Ww.get(ww)) && void 0 !== dw ? dw : null
    }
    const Cw = new Set(Kw.b.filter((ww => ww !== ow.e)));

    function Hw(ww, dw) {
      return Cw.has(ww) && !dw(ww)
    }

    function bw() {
      return void 0 !== (0, vw.i)("brands") && void 0 !== (0, vw.i)("solid")
    }

    function mw(ww) {
      const dw = (0, vw.h)(ww, (0, vw.k)(ww));
      return dw ? Ow(dw) : null
    }
  },
  42255: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Ww,
      h: () => Ow,
      j: () => Sw
    });
    var sw = xw(2838);
    let Kw = null,
      ow = 0;
    const vw = new Set;

    function Ow() {
      return Kw
    }

    function Ww() {
      return ow
    }

    function Sw(ww) {
      Kw = ww, ow++, (0, sw.d)();
      for (const dw of vw) dw()
    }

    function Cw(ww) {
      vw.add(ww)
    }
  },
  42281: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      i: () => Ow
    });
    var sw = xw(42284);
    let Kw = null,
      ow = null;

    function vw() {
      return Kw ??= xw.e(87).then((() => xw(45118))).catch((ww => {
        throw Kw = null, ww
      })), Kw
    }

    function Ow() {
      return ow ??= Promise.all([vw(), (0, sw.g)()]).then((ww => {
        let [dw] = ww;
        return dw
      }), (ww => {
        throw ow = null, ww
      })), ow
    }
  },
  42249: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => xd,
      e: () => Sd,
      g: () => Bw,
      j: () => gw,
      k: () => od,
      o: () => wd,
      p: () => dd,
      q: () => bd,
      u: () => Lw,
      v: () => Zw
    });
    var sw = xw(8562),
      Kw = xw(10384),
      ow = xw(39904),
      vw = xw(6864),
      Ow = xw(6855),
      Ww = xw(1956),
      Sw = xw(42165),
      Cw = xw(106),
      Hw = xw(1631),
      bw = xw(42181),
      mw = xw(42255),
      Dw = xw(161),
      Yw = xw(42263);
    const tw = "Jetbrains Mono",
      Mw = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      nw = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Vw(ww) {
      return ww.split(",").map((ww => {
        const [dw, xw = dw] = ww.slice(2).split("-");
        return [parseInt(dw, 16), parseInt(xw, 16)]
      }))
    }
    const Iw = {
        latin: Vw(Mw),
        rest: Vw(nw)
      },
      Nw = new RegExp(`[${Iw.rest.map((ww=>{let[dw,xw]=ww;return`\\u{${dw.toString(16)}}-\\u{${xw.toString(16)}}`})).join("")}]`, "u");

    function Pw(ww) {
      return dw => {
        console.warn(`[bloxd-wasm-client] the text font's ${ww} file did not load`, dw)
      }
    }
    const yw = ["latin", "rest"];
    const Ew = new Set,
      fw = new Set;
    let Jw = !1;
    var pw = xw(42281),
      Tw = xw(12884),
      Uw = xw(12258),
      iw = xw(12452),
      aw = xw(12581),
      Aw = xw(12699),
      jw = xw(12713),
      hw = xw(12729),
      qw = xw(42167);
    const uw = {
        youtube: Tw.c,
        "person-military-pointing": Uw.c,
        sparkle: iw.i,
        user: aw.f,
        wifi: Aw.faWifi,
        wrench: jw.i,
        zap: hw.f,
        ...bw.c
      },
      rw = new Map(Object.entries(uw).map((ww => {
        let [dw, xw] = ww;
        return [dw, (0, qw.c)(xw)]
      })));
    let lw = !1;
    const kw = new Set;
    const Qw = 397,
      Rw = 1,
      zw = {
        translate: ww => [ww],
        keyBindingText: ww => ww,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let ew = null,
      Gw = 0,
      Fw = "none";

    function Zw() {
      return Gw
    }
    const Xw = new Set;

    function Bw(ww) {
      return Xw.add(ww), () => {
        Xw.delete(ww)
      }
    }

    function Lw() {
      Gw++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Ew.clear(), fw.clear(), Jw = !1, Fw = "all") : "none" === Fw && (Fw = "notBoards");
      for (const ww of Xw) ww()
    }(0, bw.i)((() => {
      Lw(!1)
    })), (0, Ww.q)((() => {
      (function() {
        const ww = lw;
        return lw = !1, ww
      })() && Lw(!1)
    }));
    const gw = new class {
      constructor(ww) {
        this.loaded = ww, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(tw, `url(${(0,Yw.f)()}) format("woff2")`, {
            unicodeRange: Mw
          }).load().then((ww => {
            document.fonts.add(ww), this.land("latin")
          }), Pw("Latin"));
          const ww = new FontFace(tw, `url(${(0,Yw.j)()}) format("woff2")`, {
            unicodeRange: nw,
            display: "swap"
          });
          document.fonts.add(ww), ww.loaded.then((() => {
            this.land("rest")
          }), Pw("rest")), this.rest = ww, this.restWanted && ww.load()
        }
        return this.latin
      }
      land(ww) {
        this.landed.add(ww), this.loaded(ww)
      }
      drawsWithout(ww, dw) {
        return !this.landed.has(ww) && ("latin" === ww || Nw.test(dw) || dw.includes("\\u"))
      }
      loadRest() {
        var ww;
        this.restWanted || (this.restWanted = !0, null === (ww = this.rest) || void 0 === ww || ww.load())
      }
      async untilLoadedFor(ww) {
        await this.load(), this.loadFor(ww), await document.fonts.load(`16px '${tw}'`, ww).catch((dw => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ww, dw)
        }))
      }
      loadFor(ww) {
        !this.restWanted && Nw.test(ww) && this.loadRest()
      }
    }((ww => {
      Lw(function(ww) {
        return Ew.has(ww)
      }(ww))
    }));

    function wd(ww) {
      Object.assign(zw, ww), zw.loadsFontRest && gw.loadRest(), Lw(!1)
    }

    function dd(ww) {
      if (ww === ew) return;
      const dw = ew;
      ew = ww,
        function(ww) {
          if (Jw) return !0;
          const dw = ww.flatMap((ww => null === ww ? [] : [(0, Dw.Xb)(ww)]));
          for (const xw of fw)
            for (const ww of dw)
              if (xw.includes(ww)) return !0;
          return !1
        }([dw, ww]) && Lw()
    }

    function xd(ww) {
      if ("none" === Fw || null === ww) return;
      ww(Qw, "all" === Fw ? 0 : Rw, new Uint8Array(0)) && (Fw = "none")
    }
    const sd = new Map,
      Kd = new Map;

    function od() {
      Kd.clear();
      for (const [ww, {
          image: dw
        }] of sd) null !== dw && Kd.set(ww, dw);
      sd.clear(), Lw(!1)
    }

    function vd(ww, dw, xw) {
      var sw;
      const Kw = xw ? `${ww}#${xw.join(",")}` : ww,
        ow = sd.get(Kw);
      if (ow) return ow.image;
      const vw = {
        image: null !== (sw = Kd.get(Kw)) && void 0 !== sw ? sw : null
      };
      return sd.set(Kw, vw), dw().then((async ww => {
        if (null === ww) return null;
        const dw = new Image;
        dw.crossOrigin = "anonymous", dw.src = ww, await dw.decode();
        const sw = await createImageBitmap(dw);
        if (!xw) return sw;
        try {
          return function(ww, dw) {
            let [xw, sw, Kw] = dw;
            const ow = (0, Sw.h)(ww.width, ww.height),
              {
                canvas: vw
              } = ow;
            return ow.drawImage(ww, 0, 0), ow.globalCompositeOperation = "multiply", ow.fillStyle = `rgb(${xw}, ${sw}, ${Kw})`, ow.fillRect(0, 0, vw.width, vw.height), ow.globalCompositeOperation = "destination-in", ow.drawImage(ww, 0, 0), vw
          }(sw, xw)
        } finally {
          sw.close()
        }
      })).then((ww => {
        sd.get(Kw) === vw && Kd.delete(Kw), ww !== vw.image && (vw.image = ww, Lw(!1))
      }), (dw => {
        console.warn(`[bloxd-wasm-client] text icon ${ww} did not load`, dw), sd.get(Kw) === vw && (sd.delete(Kw), Kd.delete(Kw), null !== vw.image && Lw(!1))
      })), vw.image
    }(0, mw.d)(od);
    const Od = new Set(sw.b),
      Wd = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Sd() {
      (0, pw.i)().catch((() => {}))
    }

    function Cd(ww) {
      return Od.has(ww) ? vd(`icon:${ww}`, (async () => {
        var dw, xw;
        return null !== (dw = null === (xw = (0, mw.h)()) || void 0 === xw ? void 0 : xw.textureUrl(ww)) && void 0 !== dw ? dw : (await (0, pw.e)()).ingameIconUrl(ww)
      })) : null
    }
    let Hd = "unasked";
    const bd = {
      get canSeeRealPlayerNames() {
        return Cw.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Cw.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return ew
      },
      shownPlayerName: ww => (0, Hw.g)(ww, zw.hiddenNames),
      translate: (ww, dw) => {
        const xw = "object" === typeof dw && null !== dw ? dw : void 0;
        return zw.translate(ww, (0, Hw.k)(xw, zw.hiddenNames))
      },
      keyBindingText: ww => zw.keyBindingText(ww),
      socialBadge: ww => zw.socialBadge(ww, zw.hiddenNames),
      iconImage: function(ww) {
        if (Od.has(ww)) return Cd(ww);
        if ("unasked" === Hd && (Hd = "loading", (0, Ow.i)().then((() => {
            Hd = "in", Lw(!1)
          }), (ww => {
            Hd = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ww)
          }))), "in" !== Hd) return null;
        const dw = (0, vw.d)(ww),
          xw = void 0 === dw ? void 0 : (0, ow.itemTypeNameOf)(dw);
        if ("Gun" === xw) return null;
        const sw = (0, Ow.e)(ww),
          Ww = void 0 !== xw && Wd.has(xw);
        if (Ww && void 0 === sw) return null;
        const Sw = void 0 !== dw && "GrayscaleArmour" === (0, ow.itemTypeOf)(dw) || Object.hasOwn(Kw.e, ww),
          Cw = null !== sw && void 0 !== sw ? sw : ww;
        return vd(Ww ? `block:${Cw}` : `item:${Cw}`, (async () => {
          var ww, dw;
          const xw = (0, mw.h)(),
            sw = await (0, pw.i)();
          return null !== (ww = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.textureUrl(Cw)) && void 0 !== dw ? dw : sw.itemSpriteUrl(Cw)) && void 0 !== ww ? ww : Ww ? null : sw.notFoundUrl()
        }), Sw ? (0, Kw.h)(ww) : void 0)
      },
      effectImage: Cd,
      rankIcon: function(ww) {
        const dw = rw.get(ww);
        if (dw) return dw;
        const xw = (0, qw.m)(ww);
        return xw ? (rw.set(ww, xw), xw) : ((0, qw.h)() ? kw.has(ww) || (kw.add(ww), console.warn(`[bloxd-wasm-client] unknown rank icon "${ww}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : lw = !0, null)
      },
      isItemName: ww => void 0 !== (0, vw.d)(ww),
      glyphsShown: ww => {
        gw.loadFor(ww)
      },
      boardDrawn: (ww, dw) => {
        ! function(ww, dw, xw) {
          for (const sw of yw) xw.drawsWithout(sw, ww) && Ew.add(sw);
          !dw || Jw || fw.has(ww) || (fw.add(ww), fw.size > 64 && (fw.clear(), Jw = !0))
        }(ww, dw, gw)
      }
    }
  },
  42263: (ww, dw, xw) => {
    function sw() {
      return xw(42265)
    }

    function Kw() {
      return xw(42272)
    }

    function ow(ww) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ww)
    }
    xw.d(dw, {
      b: () => ow,
      f: () => sw,
      j: () => Kw
    })
  },
  42149: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42158: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Bd,
      f: () => ud,
      i: () => kd
    });
    var sw = xw(42243),
      Kw = xw(8387),
      ow = xw(2482),
      vw = xw(42165);
    const Ow = 32;

    function Ww(ww) {
      return Array.from(ww).length
    }

    function Sw(ww) {
      const dw = [""];
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sw = "";
      const Kw = () => {
        dw.push(""), xw = 0, sw = ""
      };
      for (const ow of ww.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(ow)) Kw();
        else if (/^\s+$/.test(ow)) sw += ow;
      else if (ow.length > 0) {
        const ww = Array.from(ow);
        xw > 0 && xw + sw.length + ww.length > Ow && Kw(), dw[dw.length - 1] += sw, xw += sw.length, sw = "";
        for (const sw of ww) xw >= Ow && Kw(), dw[dw.length - 1] += sw, xw++
      }
      return dw[dw.length - 1] += sw, dw
    }
    var Cw = xw(448),
      Hw = xw(486),
      bw = xw(3029),
      mw = xw(3022),
      Dw = xw(42167);
    const Yw = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      tw = 41;

    function Mw(ww) {
      return (0, bw.m)(ww.size, ww.face)
    }

    function nw(ww) {
      return "object" === typeof ww && null !== ww
    }

    function Vw(ww, dw) {
      const xw = "number" === typeof ww ? ww : "string" === typeof ww ? Number(ww.replace("px", "")) : NaN;
      return Number.isFinite(xw) && xw > 0 ? xw : dw
    }

    function Iw(ww) {
      return nw(ww) ? ww : void 0
    }

    function Nw(ww) {
      const dw = "number" === typeof ww ? Cw.s[ww] : ww;
      return "string" === typeof dw && Object.hasOwn(Cw.h, dw) ? Cw.h[dw] : void 0
    }

    function Pw(ww, dw) {
      return "string" === typeof ww ? ww : nw(ww) ? "string" === typeof ww.translationKey ? dw.translate(ww.translationKey, ww.params).map((ww => "string" === typeof ww ? ww : ww.icon)).join("") : "string" === typeof ww.entityName ? dw.shownPlayerName(ww.entityName) : "" : void 0 === ww || null === ww ? "" : String(ww)
    }

    function yw(ww, dw, xw, sw) {
      if (!Array.isArray(ww)) return [];
      const Kw = [];
      for (const Cw of ww) {
        var ow, vw, Ow, Ww, Sw;
        if (nw(Cw) && "chatTag" in Cw) {
          Kw.push({
            kind: "rank",
            rank: Cw
          });
          continue
        }
        if (nw(Cw) && "icon" in Cw && !("mainRGB" in Cw)) {
          const ww = Iw(Cw.style);
          Kw.push({
            kind: "icon",
            icon: String(Cw.icon),
            size: Vw(null === ww || void 0 === ww ? void 0 : ww.fontSize, Yw.DEFAULT_FONT_SIZE),
            colour: (0, Hw.Oc)(ww),
            opacity: (0, bw.i)(null === ww || void 0 === ww ? void 0 : ww.opacity)
          });
          continue
        }
        if (nw(Cw) && (0, Hw.bc)(Cw)) {
          const ww = Cw;
          Kw.push({
            kind: "bar",
            bar: ww,
            ...(0, bw.s)(ww, dw)
          });
          continue
        }
        let ww, mw;
        nw(Cw) && (0, Hw.ac)(Cw) ? (ww = xw.keyBindingText(String(Cw.action)), mw = Iw(Cw.style)) : nw(Cw) && "str" in Cw ? (ww = Cw.str, mw = Iw(Cw.style)) : (ww = Cw, mw = nw(Cw) && "entityName" in Cw ? {
          color: (0, Hw.Oc)(Iw(Cw.style))
        } : void 0);
        const Dw = Vw(null === (ow = mw) || void 0 === ow ? void 0 : ow.fontSize, dw),
          tw = null !== (vw = (0, Hw.Oc)(mw)) && void 0 !== vw ? vw : sw,
          Mw = {
            fontWeight: null === (Ow = mw) || void 0 === Ow ? void 0 : Ow.fontWeight,
            fontStyle: null === (Ww = mw) || void 0 === Ww ? void 0 : Ww.fontStyle
          },
          Nw = (0, bw.i)(null === (Sw = mw) || void 0 === Sw ? void 0 : Sw.opacity);
        if (nw(ww) && "string" === typeof ww.translationKey) {
          const dw = xw.translate(ww.translationKey, ww.params);
          if (dw.some((ww => "string" !== typeof ww))) {
            for (const ww of dw) Kw.push("string" === typeof ww ? {
              kind: "text",
              text: ww,
              size: Dw,
              colour: tw,
              face: Mw,
              opacity: Nw
            } : {
              kind: "icon",
              icon: ww.icon,
              size: Dw,
              opacity: Nw
            });
            continue
          }
        }
        Kw.push({
          kind: "text",
          text: Pw(ww, xw),
          size: Dw,
          colour: tw,
          face: Mw,
          opacity: Nw
        })
      }
      return Kw
    }

    function Ew(ww) {
      return void 0 !== ww && "rank" !== ww.kind
    }

    function fw(ww, dw) {
      const xw = Ew(ww),
        sw = Ew(dw);
      return void 0 === ww && !sw || !xw && void 0 === dw ? 0 : xw !== sw ? .5 * Yw.HORIZONTAL_PADDING : 0
    }

    function Jw(ww) {
      return "bar" === ww.kind ? ww.height : "rank" === ww.kind ? Yw.DEFAULT_FONT_SIZE : ww.size
    }

    function pw(ww, dw, xw) {
      return "icon" === ww.kind ? ww.size : "bar" === ww.kind ? ww.width : "rank" === ww.kind ? ww.rank.icon === Cw.l ? mw.c + Yw.HORIZONTAL_PADDING : function(ww, dw) {
        const xw = dw.rankIcon(ww.rank.icon);
        return xw ? tw * (xw.width / xw.height) : tw
      }(ww, xw) + Yw.HORIZONTAL_PADDING : (xw.glyphsShown(ww.text), dw.font = Mw(ww), dw.measureText(ww.text).width)
    }

    function Tw(ww, dw, xw) {
      if (0 === ww.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let sw = 0;
      for (const vw of ww) sw = Math.max(sw, Jw(vw));
      const Kw = [];
      let ow = fw(void 0, ww[0]);
      for (let vw = 0; vw < ww.length; vw++) {
        const sw = ow;
        ow += pw(ww[vw], dw, xw), ow += fw(ww[vw], ww[vw + 1]), Kw.push({
          x: sw,
          width: ow - sw
        })
      }
      return {
        width: ow,
        height: sw + Yw.VERTICAL_PADDING,
        sizes: Kw
      }
    }

    function Uw(ww, dw, xw, sw, Kw, ow, vw) {
      dw += fw(void 0, ww[0]);
      for (let Ow = 0; Ow < ww.length; Ow++) {
        const Ww = iw(ww[Ow], dw, xw, sw, Kw, ow, vw);
        dw += 0 === Ww ? 0 : Ww + fw(ww[Ow], ww[Ow + 1])
      }
    }

    function iw(ww, dw, xw, sw, Kw, ow, vw, Ow) {
      var Ww;
      if ("icon" === ww.kind) {
        var Sw;
        const sw = xw + Yw.VERTICAL_PADDING / 2,
          Ow = null !== (Sw = ww.opacity) && void 0 !== Sw ? Sw : 1,
          Ww = (0, Dw.d)(ww.icon);
        var Hw;
        if (Ww) return hw(Ww, dw, sw, ww.size, null !== (Hw = ww.colour) && void 0 !== Hw ? Hw : "white", Ow, Kw), ww.size;
        if ((0, Dw.k)(ww.icon, ow.isItemName)) {
          const xw = ow.rankIcon(ww.icon);
          var nw;
          if (xw) hw(xw, dw, sw, ww.size, null !== (nw = ww.colour) && void 0 !== nw ? nw : "white", Ow, Kw);
          return ww.size
        }
        const Cw = ow.iconImage(ww.icon);
        return Cw && vw.push({
          image: Cw,
          x: dw,
          y: sw,
          size: ww.size,
          opacity: Ow
        }), ww.size
      }
      if ("bar" === ww.kind) return (0, bw.o)(Kw, ww.bar, {
        x: dw,
        y: xw + (sw - ww.height) / 2,
        width: ww.width,
        height: ww.height
      }), ww.width;
      if ("rank" === ww.kind) {
        const vw = null !== Ow && void 0 !== Ow ? Ow : pw(ww, Kw, ow);
        return function(ww, dw, xw, sw, Kw, ow, vw) {
          var Ow, Ww;
          const {
            rank: Sw
          } = ww;
          if (Sw.icon === Cw.l) return void(0, mw.h)(ow, dw, xw, sw, Kw, ((ww, dw, xw, sw, Kw, vw) => {
            qw(ow, ww, dw, xw, sw, Kw, vw)
          }));
          ow.fillStyle = Sw.mainRGB, ow.fillRect(dw, xw, sw, Kw);
          const Hw = vw.rankIcon(Sw.icon);
          if (!Hw) return;
          const bw = tw / Hw.height,
            Dw = dw + (sw - Hw.width * bw) / 2,
            Yw = xw + (Kw - tw) / 2;
          qw(ow, new Path2D(Hw.path), Dw, Yw, bw, (null === (Ow = Sw.nameTag) || void 0 === Ow ? void 0 : Ow.iconRGB) || "white", (null === (Ww = Sw.nameTag) || void 0 === Ww ? void 0 : Ww.iconShadowRGB) || "black")
        }(ww, dw, xw, vw, sw, Kw, ow), vw
      }
      if (0 === ww.text.length) return 0;
      const Vw = Mw(ww);
      Kw.font = Vw;
      const Iw = null !== Ow && void 0 !== Ow ? Ow : Kw.measureText(ww.text).width;
      return (0, bw.x)(Kw, null !== (Ww = ww.opacity) && void 0 !== Ww ? Ww : 1, (() => {
        var ow;
        ! function(ww, dw, xw, sw, Kw, ow) {
          const vw = Yw.TEXT_SHADOW_WIDTH;
          ow.font = sw, ow.fillStyle = "black";
          for (const Ow of [-1, 1])
            for (const sw of [-1, 1]) ow.fillText(ww, dw + vw * Ow, xw + vw * sw);
          ow.fillStyle = Kw, ow.fillText(ww, dw, xw)
        }(ww.text, dw, aw(xw, sw), Vw, null !== (ow = ww.colour) && void 0 !== ow ? ow : "white", Kw)
      })), Iw
    }

    function aw(ww, dw) {
      return ww + dw - Yw.VERTICAL_PADDING + 5
    }

    function Aw(ww, dw, xw, sw) {
      const Kw = aw(dw, xw);
      let ow = dw + xw;
      for (const vw of ww) "text" === vw.kind && vw.text.length > 0 && (sw.font = Mw(vw), ow = Math.max(ow, Kw + Math.ceil(sw.measureText(vw.text).actualBoundingBoxDescent) + Yw.TEXT_SHADOW_WIDTH + 1));
      return ow
    }

    function jw(ww, dw) {
      for (const {
          image: xw,
          x: sw,
          y: Kw,
          size: ow,
          opacity: vw
        }
        of ww) dw.imageSmoothingEnabled = !1, (0, bw.x)(dw, vw, (() => {
        dw.drawImage(xw, sw, Kw, ow, ow)
      }))
    }

    function hw(ww, dw, xw, sw, Kw, ow, vw) {
      const Ow = sw / Math.max(ww.width, ww.height);
      (0, bw.x)(vw, ow, (() => {
        qw(vw, new Path2D(ww.path), dw + (sw - ww.width * Ow) / 2, xw + (sw - ww.height * Ow) / 2, Ow, Kw, "black")
      }))
    }

    function qw(ww, dw, xw, sw, Kw, ow, vw) {
      const Ow = Yw.TEXT_SHADOW_WIDTH;
      for (const Ww of [-1, 1])
        for (const ow of [-1, 1]) uw(ww, dw, xw + Ow * Ww, sw + Ow * ow, Kw, vw);
      uw(ww, dw, xw, sw, Kw, ow)
    }

    function uw(ww, dw, xw, sw, Kw, ow) {
      ww.save(), ww.translate(xw, sw), ww.scale(Kw, Kw), ww.fillStyle = ow, ww.fill(dw), ww.restore()
    }

    function rw(ww, dw, xw) {
      const sw = "object" === typeof ww && null !== ww ? ww : {},
        Kw = function(ww, dw, xw) {
          if (!Array.isArray(ww) || 0 === ww.length) return [];
          const sw = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const ow of yw(ww, Yw.DEFAULT_FONT_SIZE, xw)) {
            if ("text" !== ow.kind) {
              sw[sw.length - 1].items.push({
                content: ow,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === ow.text.length) continue;
            const ww = sw[sw.length - 1].items.reduce(((ww, dw) => ww + ("text" === dw.content.kind ? Ww(dw.content.text) : dw.chars)), 0);
            Sw(ow.text, ww).forEach(((ww, dw) => {
              dw > 0 && sw.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ww.length > 0 && sw[sw.length - 1].items.push({
                content: {
                  ...ow,
                  text: ww
                },
                chars: ww.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Kw = Yw.VERTICAL_PADDING / 2;
          for (const ow of sw) {
            if (0 === ow.items.length) continue;
            const {
              width: ww,
              height: sw,
              sizes: vw
            } = Tw(ow.items.map((ww => ww.content)), dw, xw);
            ow.items.forEach(((ww, dw) => {
              ww.size = vw[dw]
            })), ow.width = ww, ow.height = sw, ow.y = Kw, Kw += sw + Yw.LINE_SPACING
          }
          return sw
        }(sw.content, dw, xw);
      let ow = 0,
        vw = Yw.VERTICAL_PADDING,
        Ow = 0;
      for (const Ww of Kw) {
        ow = Math.max(ow, Ww.width + 2 * Yw.HORIZONTAL_PADDING), vw += Ww.height + Yw.LINE_SPACING;
        for (const ww of Ww.items) Ow += ww.chars
      }
      const Cw = "string" === typeof sw.backgroundColor ? sw.backgroundColor : "#22283b";
      return {
        width: ow,
        height: vw,
        chars: Ow,
        draw: (ww, dw) => {
          const sw = [];
          if (ww.fillStyle = Cw, ww.fillRect(0, 0, ow, vw), null === dw)
            for (const ow of Kw) ow.items.length > 0 && Uw(ow.items.map((ww => ww.content)), 0, ow.y, ow.height, ww, xw, sw);
          else {
            let ow = 0;
            for (const vw of Kw)
              for (const Kw of vw.items) {
                if (ow >= dw) break;
                iw("text" === Kw.content.kind ? {
                  ...Kw.content,
                  text: Kw.content.text.substring(0, dw - ow)
                } : Kw.content, Kw.size.x, vw.y, vw.height, ww, xw, sw, Kw.size.width), ow += Kw.chars
              }
          }
          jw(sw, ww)
        }
      }
    }
    const lw = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function kw(ww, dw) {
      const xw = null === ww || void 0 === ww ? void 0 : ww.foregroundColour;
      if ("string" === typeof xw) return xw;
      const sw = [...Array.isArray(xw) && xw.length > 0 ? xw : lw].sort(((ww, dw) => ww.healthFraction - dw.healthFraction)),
        Kw = sw.find((ww => dw <= ww.healthFraction));
      return (null !== Kw && void 0 !== Kw ? Kw : sw[sw.length - 1]).colour
    }

    function Qw(ww, dw) {
      const xw = ["#000000", "#ffffff"].map((xw => (dw.fillStyle = xw, dw.fillStyle = ww, dw.fillStyle)));
      return xw[0] === xw[1] && /^#[0-9a-f]{6}$/.test(xw[0]) ? parseInt(`${xw[0].slice(1)}ff`, 16) : null
    }

    function Rw(ww) {
      return "number" === typeof ww ? Math.max(0, Math.min(1, ww)) : null
    }
    const zw = '],"health":';
    var ew = xw(8562),
      Gw = xw(1635),
      Fw = xw(3035);
    const Zw = "#22283b",
      Xw = "#1a1e2d",
      Bw = 10,
      Lw = 3,
      gw = 3;
    var wd = xw(2882),
      dd = xw(42181);
    const xd = 64,
      sd = 69;

    function Kd(ww) {
      return "object" !== typeof ww || null === ww || Array.isArray(ww) ? void 0 : ww
    }
    const od = new Set(ew.b);

    function vd(ww, dw) {
      return "string" === typeof ww ? Vw(ww, dw) : dw
    }

    function Od(ww) {
      return vd(ww.width, Lw)
    }

    function Wd(ww, dw) {
      var xw;
      const sw = null !== (xw = ww.applyTo) && void 0 !== xw ? xw : "both";
      return "both" === sw || sw === dw
    }

    function Sd(ww) {
      const dw = Od(ww);
      return "glow" === ww.style ? dw * gw : Math.ceil(dw / 2) + 1
    }

    function Cd(ww, dw, xw) {
      var sw, Kw;
      const ow = null !== (sw = Kd(ww.info)) && void 0 !== sw ? sw : {},
        vw = "string" === typeof ww.name ? ww.name : "",
        Ow = ow.subtitle;
      if (Array.isArray(ow.content) && 0 === ow.content.length && !(Array.isArray(Ow) && Ow.length > 0)) return null;
      const Ww = "number" === typeof ww.hideNameSeed ? ww.hideNameSeed : null,
        Sw = "" === vw || !0 === ww.mesh ? vw : (0, Gw.d)(vw, !xw.canSeeRealPlayerNames, Ww);
      if (!Sw && !ow.content) return null;
      const Hw = "string" === typeof ww.colour ? ww.colour : "default",
        mw = Object.hasOwn(Cw.q, Hw) ? Cw.q[Hw] : void 0,
        Dw = ow.content ? yw(ow.content, Yw.DEFAULT_FONT_SIZE, xw, mw) : [{
          kind: "text",
          text: Sw,
          size: Yw.DEFAULT_FONT_SIZE,
          colour: mw
        }],
        tw = [],
        Mw = "boolean" === typeof ww.player ? ww.player : Array.isArray(ww.ranks),
        nw = Mw ? (0, dd.h)(ow.backgroundColor) : null;
      nw && tw.push({
        kind: "rank",
        rank: nw
      });
      for (const Cw of Array.isArray(ww.ranks) ? ww.ranks : []) {
        const ww = Nw(Cw);
        null !== ww && void 0 !== ww && ww.nameTag && ww.visible && tw.push({
          kind: "rank",
          rank: ww
        })
      }
      tw.push(...Dw);
      const Vw = Mw && "" !== vw ? xw.socialBadge(vw) : null;
      null !== Vw && tw.push({
        kind: "rank",
        rank: wd.i[Vw]
      }), "number" === typeof ww.OW && tw.push({
        kind: "text",
        text: ` ${ww.OW}m`,
        size: Yw.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Iw = Ow ? yw(Ow, Yw.DEFAULT_SUBTITLE_FONT_SIZE, xw) : null,
        Pw = Kd(ow.healthbar),
        Ew = Kd(ow.border),
        fw = Array.isArray(ww.effects) ? ww.effects.filter((ww => "string" === typeof ww && od.has(ww))) : [],
        Jw = Tw(tw, dw, xw),
        pw = Tw(null !== Iw && void 0 !== Iw ? Iw : [], dw, xw),
        iw = {
          width: Yw.EFFECT_ICON_SIZE * fw.length,
          height: fw.length > 0 ? Yw.EFFECT_ICON_SIZE : 0
        },
        aw = Ew && Wd(Ew, "nametag") ? Sd(Ew) : 0,
        hw = vd(null === Pw || void 0 === Pw ? void 0 : Pw.height, Bw),
        qw = Ew && Wd(Ew, "healthbar") ? Sd(Ew) : 0,
        uw = "never" === (null !== (Kw = null === Pw || void 0 === Pw ? void 0 : Pw.display) && void 0 !== Kw ? Kw : "onDamage") ? 0 : hw + qw,
        rw = Math.max(iw.height, aw),
        lw = Math.max(Yw.VERTICAL_PADDING, uw, aw);
      let Rw = Math.max(Jw.width, pw.width, iw.width);
      if (Ew) {
        const ww = Sd(Ew) + Yw.HORIZONTAL_PADDING / 2;
        Rw = Math.max(Rw, Math.max(Jw.width, pw.width) + Yw.HORIZONTAL_PADDING + 2 * ww)
      }
      const zw = Jw.height + pw.height + rw + lw,
        ew = Jw.width + Yw.HORIZONTAL_PADDING,
        Lw = pw.width + Yw.HORIZONTAL_PADDING,
        Cd = Math.max(ew, Lw),
        Hd = (Rw - Cd) / 2,
        bd = Math.max(iw.height, aw),
        md = {
          y: zw - hw - qw,
          height: hw
        },
        Dd = ww => ({
          filled: Math.round(Cd * ww),
          fill: kw(Pw, ww),
          back: null === Pw || void 0 === Pw ? void 0 : Pw.backgroundColour
        });
      let Yd = !1;
      const td = ww => (Yd &&= null !== ww, ww),
        cd = {
          ...xw,
          iconImage: ww => td(xw.iconImage(ww)),
          effectImage: ww => td(xw.effectImage(ww))
        };
      let Md = null;
      return {
        width: Rw,
        height: zw,
        draw: (ww, dw) => {
          Yd = !0;
          const xw = [],
            sw = {
              x: Hd,
              y: bd,
              width: Cd,
              height: Jw.height
            };
          if ((0, bw.p)(ww, ow.backgroundColor, sw, Zw), Uw(tw, (Rw - ew) / 2 + Yw.HORIZONTAL_PADDING / 2, bd, Jw.height, ww, cd, xw), Iw) {
            const dw = bd + Jw.height,
              sw = {
                x: Hd,
                y: dw,
                width: Cd,
                height: pw.height
              };
            (0, bw.p)(ww, ow.subtitleBackgroundColor, sw, Xw), Uw(Iw, (Rw - Lw) / 2 + Yw.HORIZONTAL_PADDING / 2, dw, pw.height, ww, cd, xw)
          }
          let Kw = null;
          if (null !== dw) {
            const {
              filled: xw,
              fill: sw,
              back: ow
            } = Dd(dw);
            ow && (ww.fillStyle = ow, ww.fillRect(Hd, md.y, Cd, md.height)), ww.fillStyle = sw, ww.fillRect(Hd, md.y, xw, md.height), Kw = {
              x: Hd,
              y: md.y,
              width: Cd,
              height: md.height
            }
          }
          if (Ew) {
            const dw = [];
            Wd(Ew, "nametag") && dw.push({
              x: Hd,
              y: bd,
              width: Cd,
              height: Jw.height + (Iw ? pw.height : 0)
            }), Kw && Wd(Ew, "healthbar") && dw.push(Kw), dw.length > 0 && function(ww, dw, xw) {
              const sw = Od(dw),
                Kw = sw / 2,
                ow = ww => ww.width > 0 && ww.height > 0,
                vw = xw.map((ww => ({
                  x: ww.x + Kw,
                  y: ww.y + Kw,
                  width: ww.width - sw,
                  height: ww.height - sw
                }))).filter(ow);
              if (0 === vw.length) return;
              const Ow = dw => {
                const xw = dw.filter(ow);
                if (0 !== xw.length) {
                  ww.beginPath();
                  for (const dw of xw) ww.rect(dw.x, dw.y, dw.width, dw.height);
                  ww.stroke()
                }
              };
              if (ww.save(), (0, bw.w)(ww, "strokeStyle", (0, bw.l)(ww, dw.colour, (0, bw.f)(vw), "black"), "black"), ww.lineWidth = sw, ww.lineJoin = "round", "glow" === dw.style) {
                var Ww;
                (0, bw.w)(ww, "shadowColor", null !== (Ww = (0, Fw.f)(dw.colour)) && void 0 !== Ww ? Ww : "black", "black"), ww.shadowBlur = sw * gw, Ow(vw), Ow(vw)
              } else if ("double" === dw.style) {
                Ow(vw);
                const ww = sw + 2;
                Ow(vw.map((dw => ({
                  x: dw.x + ww,
                  y: dw.y + ww,
                  width: dw.width - 2 * ww,
                  height: dw.height - 2 * ww
                }))))
              } else Ow(vw);
              ww.restore()
            }(ww, Ew, dw)
          }
          jw(xw, ww);
          for (let ow = 0; ow < fw.length; ow++) {
            const dw = cd.effectImage(fw[ow]);
            dw && (ww.imageSmoothingEnabled = !1, ww.drawImage(dw, 5 + sd * ow, 5, xd, xd))
          }
        },
        bar: (ww, dw) => {
          const {
            y: xw
          } = md, sw = Math.round(Hd);
          if (!Yd || Ew || "never" === (null === Pw || void 0 === Pw ? void 0 : Pw.display) || Math.abs(sw - Hd) > 1e-6 || !Number.isInteger(xw) || !Number.isInteger(zw)) return null;
          if (hw <= 0 || sw > 0 || sw + Cd < Math.ceil(Rw)) return null;
          if (Md ??= Math.max(Aw(tw, bd, Jw.height, dw), Aw(null !== Iw && void 0 !== Iw ? Iw : [], bd + Jw.height, pw.height, dw)), !(Md <= xw)) return null;
          const Kw = {
            top: xw,
            rows: hw
          };
          if (null === ww) return {
            ...Kw,
            split: 0,
            fill: 0,
            back: 0
          };
          const ow = Dd(ww),
            vw = Qw(ow.fill, dw),
            Ow = ow.back ? Qw(ow.back, dw) : 0;
          return null === vw || null === Ow ? null : {
            ...Kw,
            split: Math.max(0, sw + ow.filled),
            fill: vw,
            back: Ow
          }
        }
      }
    }
    var Hd = xw(801);

    function bd(ww) {
      const dw = /(\d*\.?\d+)px/.exec(ww);
      return dw ? Number(dw[1]) : null
    }

    function md(ww) {
      return ww.split(/[\s,]+/).pop()
    }
    let Dd = !1;
    const Yd = {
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
        drawText: function(ww, dw, xw, sw, Kw, ow) {
          if (Kw <= 0 || ow <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: vw,
            scale: Ow
          } = this.setFont(ww);
          if (1 !== Ow) {
            ww.save();
            try {
              return ww.scale(Ow, Ow), {
                height: this.drawLines(ww, dw, xw / Ow, sw / Ow, Kw / Ow, ow / Ow, vw).height * Ow
              }
            } finally {
              ww.restore()
            }
          }
          return this.drawLines(ww, dw, xw, sw, Kw, ow, vw)
        },
        setFont: function(ww) {
          const {
            fontStyle: dw,
            fontVariant: sw,
            fontWeight: Kw,
            fontSize: ow,
            font: vw
          } = this, Ow = [dw, sw, Kw, `${ow}px`, vw].filter(Boolean).join(" "), Ww = [
            [Kw, `${ow}px`, md(vw)].filter(Boolean).join(" "), `${ow}px sans-serif`
          ], Sw = ww.font, Cw = function(ww, dw, xw) {
            for (const sw of dw) {
              ww.font = sw;
              const dw = bd(ww.font),
                Kw = md(sw);
              if (null !== dw && Math.abs(dw - xw) <= .5 && ww.font.toLowerCase().includes(Kw.toLowerCase())) return sw
            }
            return null
          }(ww, [Ow, ...Ww], ow);
          Cw !== Ow && function(ww, dw, sw) {
            Dd || (Dd = !0, Promise.resolve().then((() => xw(1696))).then((xw => {
              let {
                jV: Kw
              } = xw;
              Kw(new Error("A canvas didn't take canvasTxt's font"), {
                font: ww,
                Vb: dw,
                drawnWith: null !== sw && void 0 !== sw ? sw : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Ow, Sw, Cw);
          const Hw = bd(ww.font);
          return null === Cw && null !== Hw && Hw > 0 ? {
            contextPx: Hw,
            scale: ow / Hw
          } : {
            contextPx: ow,
            scale: 1
          }
        },
        shrinkToFit: function(ww, dw, xw, sw) {
          const {
            scale: Kw
          } = this.setFont(ww), ow = dw => dw.split("\n").reduce(((dw, xw) => Math.max(dw, ww.measureText(xw).width * Kw)), 0);
          if (ow((0, Hd.K)(dw)) <= xw) return 1;
          const {
            text: vw,
            rows: Ow,
            rowHeight: Ww
          } = this.wrapLines(ww, dw, xw / Kw), Sw = vw.split("\n"), Cw = ww => (ww + 1) * Ww * Kw, Hw = ww => "" !== ww.trim(), bw = Ow.findIndex(Hw), mw = [...Ow].reverse().findIndex(Hw), Dw = Cw(Ow.length - 2 * bw) > sw + .8 * this.fontSize, Yw = Cw(Ow.length - 2 * mw - 2) > sw - .2 * this.fontSize;
          if (Ow.length === Sw.length || !Dw && !Yw) return 1;
          const tw = Sw.map((ww => ww.trim()));
          return 1 === new Set(tw.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * xw / ow(vw), sw / Cw(Sw.length)))
        },
        drawLines: function(ww, dw, xw, sw, Kw, ow, vw) {
          const Ow = xw + Kw,
            Ww = sw + ow;
          let Sw, Cw = sw + ow / 2 + vw / 2;
          "right" === this.align ? (Sw = Ow, ww.textAlign = "right") : "left" === this.align ? (Sw = xw, ww.textAlign = "left") : (Sw = xw + Kw / 2, ww.textAlign = "center");
          const {
            rows: Hw,
            rowHeight: bw
          } = this.wrapLines(ww, dw, Kw), mw = bw * (Hw.length - 1), Dw = mw / 2;
          let Yw = sw;
          "top" === this.vAlign ? Cw = sw + vw : "bottom" === this.vAlign ? (Cw = Ww - mw, Yw = Ww) : (Yw = sw + ow / 2, Cw -= Dw), Hw.forEach((dw => {
            dw = dw.trim(), ww.fillText(dw, Sw, Cw), Cw += bw
          })), this.debug && (ww.lineWidth = 3, ww.strokeStyle = "#00909e", ww.strokeRect(xw, sw, Kw, ow), ww.lineWidth = 2, ww.strokeStyle = "#f6d743", ww.beginPath(), ww.moveTo(Sw, sw), ww.lineTo(Sw, Ww), ww.stroke(), ww.strokeStyle = "#ff6363", ww.beginPath(), ww.moveTo(xw, Yw), ww.lineTo(Ow, Yw), ww.stroke());
          return {
            height: mw + bw
          }
        },
        wrapLines: function(ww, dw, xw) {
          for (const vw of dw) {
            ww.measureText(vw).width >= xw && (dw = dw.replace(vw, ""))
          }
          dw = (0, Hd.K)(dw);
          const sw = [],
            Kw = dw.split("\n"),
            ow = this.justify ? ww.measureText("\u200a").width : 0;
          return Kw.forEach((dw => {
            let Kw = ww.measureText(dw).width;
            if (Kw <= xw) sw.push(dw);
            else {
              let vw = dw;
              const Ow = xw;
              let Ww, Sw, Cw;
              for (Kw = ww.measureText(vw).width; Kw > Ow;) {
                for (Ww = 0, Sw = 0, Cw = ""; Sw < Ow;) Ww++, Cw = vw.substr(0, Ww), Sw = ww.measureText(Cw).width;
                Ww--, Cw = Cw.substr(0, Ww);
                const dw = Ww;
                if (" " !== vw.substr(Ww, 1)) {
                  for (;
                    " " !== vw.substr(Ww, 1) && 0 !== Ww;) Ww--;
                  0 === Ww && (Ww = dw), Cw = vw.substr(0, Ww)
                }
                Cw = this.justify ? this.justifyLine(ww, Cw, ow, "\u200a", xw) : Cw, vw = vw.substr(Ww), Kw = ww.measureText(vw).width, sw.push(Cw)
              }
              Kw > 0 && sw.push(vw)
            }
          })), {
            text: dw,
            rows: sw,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(ww, dw)
          }
        },
        getTextHeight: function(ww, dw) {
          const xw = ww.textBaseline;
          ww.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: sw
          } = ww.measureText(dw);
          return ww.textBaseline = xw, sw
        },
        justifyLine: function(ww, dw, xw, sw, Kw) {
          const ow = dw.trim(),
            vw = ww.measureText(ow).width,
            Ow = ow.split(/\s+/).length - 1,
            Ww = Math.floor((Kw - vw) / xw);
          if (Ow <= 0 || Ww <= 0) return ow;
          const Sw = Math.floor(Ww / Ow);
          let Cw = Ww - Ow * Sw,
            Hw = [];
          for (let bw = 0; bw < Sw; bw++) Hw.push(sw);
          Hw = Hw.join("");
          return ow.replace(/\s+/g, (ww => {
            const dw = Cw > 0 ? Hw + sw : Hw;
            return Cw--, ww + dw
          }))
        }
      },
      td = 256,
      cd = 1024,
      Md = {
        width: 1,
        height: 7 / 8
      };
    var nd = xw(8394);
    const Vd = {
      leaderboard: ""
    };
    var Id = xw(42249),
      Nd = xw(42149);
    const Pd = 2048,
      yd = 256,
      Ed = 10,
      fd = 4,
      Jd = 65536,
      pd = new TextDecoder;
    let Td = Id.q,
      Ud = -1;
    const Ad = new Map,
      jd = new Map;
    let hd = 0;
    const qd = new TextEncoder;

    function ud(ww, dw) {
      const xw = qd.encode(JSON.stringify(dw)),
        sw = new Uint8Array(xw.length + 1);
      return sw[0] = ww, sw.set(xw, 1), sw
    }
    const rd = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        OW: null,
        hideNameSeed: null
      },
      ld = [ud(Nd.e.Nametag, rd), ud(Nd.e.Nametag, {
        ...rd,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ud(Nd.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...sw.d.map(((ww, dw) => ud(Nd.e.Board, {
        shared: {
          text: "Ag",
          textSize: dw
        },
        w: 0,
        h: 0
      })))];

    function kd(ww) {
      Id.j.load().then((() => {
        if (ww()) return;
        const dw = "undefined" === typeof document ? (0, vw.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        dw && function(ww) {
          const dw = ld.map((dw => Bd(dw, ww)));
          wx(ld[0], Ld())
        }(dw.canvas)
      }))
    }
    let Qd = Id.v;

    function Rd() {
      Ad.clear(), jd.clear()
    }

    function zd(ww, dw) {
      const xw = ww.get(dw);
      return void 0 !== xw && (ww.delete(dw), ww.set(dw, xw)), xw
    }

    function ed(ww, dw, xw) {
      ww.set(dw, xw), ww.size > yd && ww.delete(ww.keys().next().value)
    }

    function Gd(ww, dw) {
      const {
        rest: xw,
        health: sw
      } = function(ww) {
        const dw = ww.lastIndexOf(zw) + zw.length,
          xw = ww.indexOf(",", dw),
          sw = ww.slice(dw, xw),
          Kw = "null" === sw ? null : Number(sw);
        return dw < zw.length || xw < 0 || Number.isNaN(Kw) ? {
          rest: ww,
          health: Rw(JSON.parse(ww).health)
        } : {
          rest: ww.slice(0, dw) + ww.slice(xw),
          health: Rw(Kw)
        }
      }(ww);
      let Kw = zd(Ad, xw);
      return void 0 === Kw && (Kw = Cd(JSON.parse(ww), dw, Td), ed(Ad, xw, Kw)), {
        layout: Kw,
        health: sw
      }
    }

    function Fd(ww, dw, xw) {
      if (ww === Nd.e.Nametag) {
        const {
          layout: ww,
          health: sw
        } = Gd(dw, xw);
        return ww && {
          width: ww.width,
          height: ww.height,
          draw: dw => {
            ww.draw(dw, sw)
          }
        }
      }
      if (ww === Nd.e.MultilineText) {
        var Kw;
        const ww = JSON.parse(dw),
          sw = JSON.stringify(null !== (Kw = ww.box) && void 0 !== Kw ? Kw : null),
          ow = "number" === typeof ww.shown ? ww.shown : null;
        let vw = zd(jd, sw);
        void 0 === vw && (vw = rw(ww.box, xw, Td), ed(jd, sw, vw));
        const Ow = null === ow ? null : Math.min(Math.max(0, Math.floor(ow)), vw.chars),
          Ww = vw;
        return {
          width: Ww.width,
          height: Ww.height,
          draw: ww => {
            Ww.draw(ww, Ow)
          }
        }
      }
      if (ww === Nd.e.Board) return function(ww, dw) {
        var xw;
        if (!dw.canSeePlayerWrittenText) return null;
        const {
          shared: Kw,
          w: ow = 0,
          h: vw = 0
        } = ww, Ow = !ow;
        let Ww;
        if (Ow) {
          var Sw, Cw;
          Ww = null !== (Sw = null === Kw || void 0 === Kw || null === (Cw = Kw.text) || void 0 === Cw ? void 0 : Cw.toString()) && void 0 !== Sw ? Sw : ""
        } else {
          if ("string" !== typeof(null === Kw || void 0 === Kw ? void 0 : Kw.text)) return null;
          Ww = Kw.text
        }
        if ("" === Ww.trim()) return null;
        const Hw = null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.textSize) && void 0 !== xw ? xw : 0,
          bw = sw.d[Hw].ingameFontSize;
        let mw = Md,
          Dw = td;
        Ow || (Ww = (0, sw.l)(Ww, Hw, ow, vw), mw = (0, sw.v)(ow, vw), Dw = Math.min(td, cd / Math.max(mw.width, mw.height)));
        const Yw = Math.round(Dw * mw.width),
          tw = Math.round(Dw * mw.height),
          Mw = Dw / td;
        return {
          width: Yw,
          height: tw,
          draw: ww => {
            Yd.fontSize = bw * Mw, Yd.fontWeight = "bold", Yd.font = "'Jetbrains Mono', monospace";
            const dw = Ow ? 1 : Yd.shrinkToFit(ww, Ww, Yw, tw),
              xw = Mw * dw;
            Yd.fontSize = bw * xw, Yd.drawText(ww, Ww, 0, (-10 - 7 * Hw) * xw, Yw, tw)
          }
        }
      }(JSON.parse(dw), Td);
      if (ww === Nd.e.Leaderboard) return function(ww, dw, xw) {
        var sw;
        const Kw = (0, nd.h)(ww.opts, Vd),
          ow = (0, nd.c)(Kw, xw),
          vw = {
            top: (0, nd.g)(Kw, (0, nd.k)(ww.top)),
            around: null !== (sw = ww.around) && void 0 !== sw ? sw : null,
            showPlayerText: dw.canSeePlayerWrittenText,
            localPlayerDbId: dw.localPlayerDbId
          };
        return {
          width: ow.pixelWidth,
          height: ow.pixelHeight,
          draw: ww => {
            const {
              a: dw,
              d: xw
            } = ww.getTransform();
            (0, nd.b)(ww, Math.round(ow.pixelWidth * dw), Math.round(ow.pixelHeight * xw), ow, Kw, vw)
          }
        }
      }(JSON.parse(dw), Td, Pd);
      throw new Error(`unknown text plane kind ${ww}`)
    }

    function Zd(ww, dw) {
      hd < Ed && (hd++, console.warn(`[bloxd-wasm-client] ${ww}`, dw))
    }
    const Xd = 2 ** Math.floor(Math.log2(Pd));

    function Bd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ww.length < 2) return [0, 0];
        const Ww = (0, vw.d)(dw);
        if (!Ww) return [0, 0];
        const Sw = Qd();
        Sw !== Ud && (Ud = Sw, Rd());
        const [Cw] = ww, Hw = pd.decode(ww.subarray(1));
        Cw !== Nd.e.Board && Cw !== Nd.e.Leaderboard || (Td.boardDrawn(Hw, Cw === Nd.e.Leaderboard), Td.canSeePlayerWrittenText && Td.glyphsShown(Hw));
        const bw = Cw === Nd.e.Leaderboard && (0, ow.m)("boards") ? performance.now() : null;
        let mw;
        Ww.save();
        try {
          mw = Fd(Cw, Hw, Ww)
        } finally {
          Ww.restore()
        }
        if (null === mw || !(mw.width > 0 && mw.height > 0)) return [0, 0];
        const Dw = Math.min(1, Pd / mw.width, Pd / mw.height),
          Yw = ww => sw ? function(ww) {
            const dw = 2 ** Math.ceil(Math.log2(ww));
            return Math.min(Xd, dw - ww > ww - dw / 2 ? dw / 2 : dw)
          }(ww) : Math.min(Pd, Math.ceil(ww * Dw)),
          [tw, Mw] = [Yw(mw.width), Yw(mw.height)];
        ! function(ww, dw, xw, sw, Kw) {
          const ow = Math.max(ww.width, xw),
            vw = Math.max(ww.height, sw),
            Ow = Kw || ow * vw > Math.max(fd * xw * sw, Jd),
            [Ww, Sw] = Ow ? [xw, sw] : [ow, vw];
          Ww === ww.width && Sw === ww.height ? dw.clearRect(0, 0, Ww, Sw) : (ww.width = Ww, ww.height = Sw)
        }(dw, Ww, tw, Mw, xw), Ww.save();
        try {
          const [ww, dw] = sw ? [tw / mw.width, Mw / mw.height] : [Dw, Dw];
          1 === ww && 1 === dw || Ww.scale(ww, dw), mw.draw(Ww)
        } finally {
          Ww.restore()
        }
        if (null !== bw) try {
          (0, Kw.l)(Hw, tw, Mw, performance.now() - bw)
        } catch (Ow) {
          Zd("could not count a leaderboard raster", Ow)
        }
        return [tw, Mw]
      } catch (Ow) {
        Zd("could not raster a text plane", Ow);
        try {
          dw.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function Ld() {
      return Qd() >>> 0
    }
    let gd = null;

    function wx(ww, dw) {
      try {
        if (dw !== Ld() || dw !== Ud >>> 0) return null;
        if (gd ??= (0, vw.h)(1, 1), !gd) return null;
        const {
          layout: xw,
          health: sw
        } = Gd(pd.decode(ww.subarray(1)), gd);
        if (!xw || xw.width > Pd || xw.height > Pd) return null;
        const Kw = xw.bar(sw, gd);
        return Kw && Uint32Array.of(Kw.top, Kw.rows, Kw.split, Kw.fill, Kw.back)
      } catch (xw) {
        return Zd("could not work out a health bar", xw), null
      }
    }
    Bd.barRows = wx, Bd.textStamp = Ld
  },
  10384: (ww, dw, xw) => {
    function sw(ww) {
      let dw = ow[ww];
      const xw = ww.split(" ");
      if (xw.splice(xw.length - 2, 2), xw.length > 0) {
        const ww = xw.join(" "),
          sw = Kw[ww];
        sw && (dw = sw)
      }
      return dw
    }
    xw.d(dw, {
      e: () => ow,
      h: () => sw
    });
    const Kw = {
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
      ow = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42243: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => Vw,
      C: () => Mw,
      D: () => nw,
      E: () => Nw,
      d: () => Kw,
      e: () => Dw,
      f: () => vw,
      h: () => Yw,
      k: () => Iw,
      l: () => bw,
      o: () => Pw,
      s: () => ow,
      v: () => Cw,
      x: () => Hw
    });
    var sw = xw(2792);
    const Kw = [{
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

    function ow(ww) {
      return (0, sw.r)(ww.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function vw(ww, dw) {
      const {
        numLines: xw,
        charsPerLine: sw
      } = Kw[dw];
      return Ew(ww, xw, sw, !1)
    }
    const Ow = 7 / 8,
      Ww = .25,
      Sw = 8;

    function Cw(ww, dw) {
      return {
        width: Math.min(ww, Sw) - 2 * Ww,
        height: Math.min(dw, Sw) - 2 * Ww
      }
    }

    function Hw(ww, dw, xw) {
      const sw = Cw(ww, dw),
        {
          numLines: ow,
          charsPerLine: vw
        } = Kw[xw];
      return {
        numLines: Math.max(1, Math.floor(ow / Ow * sw.height)),
        charsPerLine: Math.max(1, Math.floor(vw * sw.width))
      }
    }

    function bw(ww, dw, xw, sw) {
      const {
        numLines: Kw,
        charsPerLine: ow
      } = Hw(xw, sw, dw);
      return Ew(ww, Kw, ow, !1)
    }
    const mw = Math.max(...Kw.map(((ww, dw) => {
        const {
          numLines: xw,
          charsPerLine: sw
        } = Hw(Sw, Sw, dw);
        return xw * (3 * sw + 1)
      }))),
      Dw = (Math.max(17e3, mw + 1e3), 32e3);

    function Yw(ww) {
      return ww.slice(0, Dw)
    }
    const tw = 512e3,
      Mw = 64,
      nw = tw;

    function Vw(ww) {
      const dw = Math.max(0, nw - ww);
      return Math.min(tw, dw)
    }

    function Iw(ww, dw) {
      return ww.slice(0, Vw(dw))
    }
    const Nw = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      pO: {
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

    function Pw(ww, dw) {
      const {
        numLines: xw,
        charsPerLine: sw
      } = Nw[dw];
      return Ew(ww, xw, sw, !1)
    }

    function yw(ww, dw) {
      var xw;
      return (null !== (xw = ww.codePointAt(dw)) && void 0 !== xw ? xw : 0) > 65535
    }

    function Ew(ww, dw, xw, sw, Kw) {
      (Kw || sw) && (ww = ww.slice(0, null !== Kw && void 0 !== Kw ? Kw : dw * xw));
      const ow = ww.split("\n");
      if (ow.length > dw && ow.splice(dw, ow.length - dw), !sw)
        for (let vw = 0; vw < ow.length; vw++) {
          const ww = ow[vw];
          if (ww.length > xw) {
            const sw = xw > 1 && yw(ww, xw - 1) ? xw - 1 : xw;
            ow[vw] = ww.substring(0, sw), ow.length < dw && ow.splice(vw + 1, 0, ww.substring(sw))
          }
        }
      return ow.join("\n")
    }
  },
  42175: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => Yw,
      f: () => Dw,
      j: () => Hw
    });
    var sw = xw(40047);
    const Kw = !1,
      ow = 12e3,
      vw = 101,
      Ow = sw.c,
      Ww = (() => {
        const ww = (ow / 1e3) ** (1 / (vw - 2)),
          dw = 1e3 / Ow,
          xw = [0, 0];
        for (let sw = 2; sw <= vw; sw++) xw.push(xw[sw - 1] + Math.round(dw * ww ** (sw - 2)) * Ow);
        return xw
      })();

    function Sw(ww) {
      return ww < vw ? Ww[ww + 1] - Ww[ww] : ow
    }

    function Cw(ww) {
      return ww <= vw ? Ww[Math.max(ww, 1)] : Ww[vw] + (ww - vw) * ow
    }

    function Hw(ww) {
      let dw;
      if (ww >= Ww[vw]) dw = vw + Math.floor((ww - Ww[vw]) / ow);
      else
        for (dw = 1; Ww[dw + 1] <= ww;) dw++;
      return {
        level: dw,
        xpIntoLevel: ww - Cw(dw),
        xpForNextLevel: Sw(dw)
      }
    }
    const bw = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      mw = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Dw(ww) {
      return mw[function(ww) {
        var dw;
        return (null !== (dw = bw.findLast((dw => {
          let [, xw] = dw;
          return ww >= xw
        }))) && void 0 !== dw ? dw : bw[0])[0]
      }(ww)]
    }
    const Yw = "trophy"
  },
  10376: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => Kw
    });
    const sw = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Kw = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  40047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = 10
  },
  8562: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42265: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42272: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);