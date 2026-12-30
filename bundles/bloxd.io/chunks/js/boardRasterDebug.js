export const id = 8;
export const ids = [8];
export const modules = {
  8439: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      g: () => nD,
      j: () => yD,
      m: () => TD,
      p: () => SD,
      r: () => CD
    });
    var cD = aD(1815),
      mD = aD(8445);
    const kD = "skyblock_hub";

    function TD() {
      var DD;
      const ED = (0, cD.e)();
      return ED.gameNameWithVariation !== kD || null === ED.websocketUrl ? null : `${ED.websocketUrl} ${null!==(DD=ED.lobbyName)&&void 0!==DD?DD:""}`
    }
    const vD = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      nD = "other",
      sD = new Map;
    let ID = null,
      uD = new Map;

    function yD() {
      sD.clear(), ID = null
    }

    function SD(DD, ED, aD, cD) {
      var kD, yD;
      const SD = TD();
      if (null === SD) return;
      SD !== ID && (sD.clear(), ID = SD);
      const CD = (0, mD.m)(DD, {}),
        FD = "string" === typeof CD.opts ? CD.opts : null,
        jD = "string" === typeof CD.top ? CD.top : null,
        VD = JSON.stringify(null !== (kD = CD.around) && void 0 !== kD ? kD : null),
        eD = function(DD) {
          var ED;
          const aD = null === (ED = (0, mD.m)(DD, null)) || void 0 === ED ? void 0 : ED.leaderboard;
          return "string" === typeof aD ? aD : ""
        }(FD),
        bD = null !== (yD = vD.get(eD)) && void 0 !== yD ? yD : nD;
      let WD = uD.get(bD);
      void 0 === WD && (WD = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, uD.set(bD, WD)), WD.rasters++, WD.pixels += ED * aD, WD.ms += cD;
      const wD = sD.get(eD);
      void 0 === wD ? WD.first++ : wD.text === DD ? WD.same++ : wD.top !== jD ? WD.top++ : wD.around !== VD ? WD.around++ : WD.opts++, sD.set(eD, {
        text: DD,
        top: jD,
        around: VD
      })
    }

    function CD() {
      const DD = uD;
      return uD = new Map, DD
    }
  },
  8435: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startBoardRasterDebug: () => FD
    });
    var cD = aD(8439);
    const mD = 6e4,
      kD = 5,
      TD = [...cD.d.values(), cD.g];
    var vD = aD(2381);
    const nD = 1e3,
      sD = [];
    let ID = 0,
      uD = 0,
      yD = 0,
      SD = 0,
      CD = !1;

    function FD() {
      (0, vD.o)() && (0, vD.v)((() => {
        VD(), eD()
      })), SD = Date.now(), document.addEventListener("visibilitychange", (() => {
        CD ||= document.hidden
      })), setInterval(jD, nD)
    }

    function jD() {
      const DD = Date.now(),
        ED = Math.max(0, DD - SD);
      SD = DD;
      const aD = CD || document.hidden;
      if (CD = document.hidden, null === (0, cD.m)()) return VD(), void(0, cD.j)();
      uD += ED, aD && (yD += ED), uD >= mD && VD()
    }

    function VD() {
      const DD = (0, cD.r)();
      if (0 === DD.size && (0 === uD || yD >= uD)) return uD = 0, void(yD = 0);
      const ED = function(DD) {
        let {
          minute: ED,
          hubMs: aD,
          hiddenMs: cD,
          counts: mD
        } = DD;
        const kD = [`boards v1 min=${ED} hubS=${Math.round(aD/1e3)} hidS=${Math.round(cD/1e3)}`];
        for (const vD of TD) {
          const DD = mD.get(vD);
          if (void 0 === DD || 0 === DD.rasters) continue;
          const ED = (DD.pixels / 1e6).toFixed(1);
          kD.push(`${vD}=${DD.rasters}/${DD.first}/${DD.same}/${DD.top}/${DD.around}/${DD.opts}/${ED}/${Math.round(DD.ms)}`)
        }
        return 1 === kD.length && kD.push("none"), kD.join(" ")
      }({
        minute: ID,
        hubMs: uD,
        hiddenMs: yD,
        counts: DD
      });
      ID++, uD = 0, yD = 0, (0, vD.o)() ? (sD.push(ED), sD.length >= kD && eD()) : (0, vD.k)("boards", ED)
    }

    function eD() {
      for (const DD of sD.splice(0))(0, vD.k)("boards", DD)
    }
  },
  8445: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      e: () => CD,
      i: () => yD,
      m: () => ID,
      n: () => uD
    });
    var cD = aD(4700),
      mD = aD(148);
    const kD = 1024,
      TD = 1536,
      vD = 2 * cD.i + 1,
      nD = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      sD = 1.5;

    function ID(DD, ED, aD) {
      if ("string" !== typeof DD) return ED;
      try {
        const aD = JSON.parse(DD);
        return aD && "object" === typeof aD ? aD : ED
      } catch (cD) {
        return void 0 !== aD && console.error(`Couldn't parse ${aD}`, cD), ED
      }
    }

    function uD(DD) {
      return ID(DD, null, "a leaderboard's rows")
    }

    function yD(DD, ED) {
      var aD, cD;
      return null !== ED && void 0 !== ED ? ED : {
        status: null !== (aD = DD.status) && void 0 !== aD ? aD : "loading",
        entries: null !== (cD = DD.entries) && void 0 !== cD ? cD : []
      }
    }

    function SD(DD, ED) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : ED
    }

    function CD(DD, ED) {
      const aD = SD(DD.size, 1);
      let cD = SD(DD.width, SD(2.5 * aD, 2.5)),
        mD = SD(DD.height, SD(3.75 * aD, 3.75));
      Number.isFinite(kD * mD / cD) && Number.isFinite(TD * cD / mD) || (cD = 2.5, mD = 3.75);
      const vD = mD / cD,
        nD = Math.max(1, Math.min(kD, ED / vD));
      return {
        width: cD,
        height: mD,
        layoutWidth: Math.max(kD, TD / vD),
        layoutHeight: Math.max(TD, kD * vD),
        pixelWidth: Math.round(nD),
        pixelHeight: Math.round(Math.max(1, Math.min(ED, nD * vD)))
      }
    }

    function FD(DD, ED, aD, TD, ID, uD) {
      DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = mD.w.defaultNameTagBackground, DD.fillRect(0, 0, ED, aD), DD.scale(ED / TD.layoutWidth, aD / TD.layoutHeight), DD.translate((TD.layoutWidth - kD) / 2, 0),
        function(DD, ED, aD, kD) {
          var TD, ID, uD, yD;
          const {
            top: SD,
            around: CD,
            showPlayerText: FD,
            localPlayerDbId: eD
          } = aD, {
            whiteUiText: bD,
            grayUiText: WD,
            yellowUiText: wD
          } = mD.w;
          DD.textBaseline = "middle";
          const MD = function(ED, aD, cD, mD, kD, TD) {
              let vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              DD.font = `bold ${mD}px 'Jetbrains Mono', monospace`, DD.fillStyle = kD, DD.textAlign = vD;
              let nD = ED.replace(/[\r\n\t]/g, " ");
              if (DD.measureText(nD).width > TD) {
                for (; nD.length > 0 && DD.measureText(`${nD}\u2026`).width > TD;) nD = nD.slice(0, -1);
                nD += "\u2026"
              }
              DD.fillText(nD, aD, cD)
            },
            AD = ED => {
              DD.fillStyle = bD, DD.globalAlpha = .15, DD.fillRect(24, ED, 976, 2), DD.globalAlpha = 1
            },
            PD = null === eD ? null : (0, mD.gc)(eD),
            ND = DD => null !== PD && DD.playerHash === PD,
            GD = jD(SD.entries, cD.j),
            tD = "ready" === SD.status && GD.length > 0,
            KD = null === CD ? [] : jD(CD.entries, vD),
            HD = GD.some(ND),
            QD = null === CD ? null : function(DD) {
              const ED = DD;
              if (!ED || !Number.isFinite(ED.rank) || !Number.isFinite(ED.tied) || !Number.isFinite(ED.total)) return null;
              return ED
            }(CD.standing),
            rD = KD.find(ND),
            qD = GD.find(ND),
            BD = null === QD || void 0 === rD ? null : {
              value: rD.value,
              rank: QD.rank
            },
            JD = VD(GD, void 0 === qD || qD.value === (null === BD || void 0 === BD ? void 0 : BD.value) ? BD : null),
            RD = VD(KD, BD),
            XD = (DD, ED) => {
              const aD = DD.findIndex(ND);
              return aD >= 0 ? ED[aD] : null
            },
            oD = null !== (TD = null !== (ID = null === QD || void 0 === QD ? void 0 : QD.rank) && void 0 !== ID ? ID : XD(KD, RD)) && void 0 !== TD ? TD : XD(GD, JD);
          DD.font = "bold 34px 'Jetbrains Mono', monospace";
          const LD = [...tD ? JD : [], ...HD ? [] : RD],
            xD = Math.min(280, Math.max(0, ...LD.map((ED => DD.measureText(nD.format(ED)).width)))),
            iD = xD <= 80,
            zD = iD ? 80 : 32 + xD,
            fD = iD ? 148 : zD + 28,
            lD = 660 - fD;
          MD(`TOP ${cD.j}  /  ALL TIME`, 24, 52, 28, WD, 976), MD(FD ? String(null !== (uD = ED.title) && void 0 !== uD ? uD : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, bD, 976), MD("RANK", 32, 174, 28, WD, fD - 40), MD("PLAYER", fD, 174, 28, WD, lD), MD(FD ? String(null !== (yD = ED.scoreLabel) && void 0 !== yD ? yD : "Score").slice(0, 24) : "Score", 992, 174, 28, WD, 304, "right"), AD(202);
          const hD = (kD - 232) / (cD.j + sD + vD),
            YD = 208 + cD.j * hD,
            UD = YD + sD * hD,
            pD = (ED, aD, cD, mD) => {
              const kD = ND(ED);
              DD.fillStyle = kD ? wD : bD, DD.globalAlpha = kD ? .15 : mD ? .035 : 0, DD.fillRect(24, cD - hD / 2 + 1, 976, hD - 2), DD.globalAlpha = 1;
              const TD = kD ? wD : bD;
              MD(nD.format(aD), zD, cD, 34, TD, iD ? 80 : xD, iD ? "center" : "right"), MD(FD ? String(ED.name).slice(0, 64) : "Player", fD, cD, 34, TD, lD);
              const vD = nD.format(ED.value);
              MD(DD.measureText(vD).width > 304 ? ED.value.toExponential(6) : vD, 992, cD, 34, TD, 304, "right")
            };
          if (tD)
            for (const [cD, mD] of GD.entries()) pD(mD, JD[cD], 208 + (cD + .5) * hD, cD % 2 === 0);
          else {
            const DD = "error" === SD.status,
              ED = DD ? "Couldn't load leaderboard" : "ready" === SD.status ? "No scores yet" : "Loading leaderboard\u2026",
              aD = DD ? "Trying again shortly" : "ready" === SD.status ? "Be the first on the board!" : "Fetching the top players",
              cD = (208 + YD) / 2;
            MD(ED, 512, cD - 28, 40, DD ? mD.w.redUiText : bD, 960, "center"), MD(aD, 512, cD + 27, 30, WD, 960, "center")
          }
          const gD = YD + sD * hD / 2;
          if (null === oD) AD(gD);
          else {
            const ED = null === QD ? 0 : QD.tied - 1,
              aD = `YOUR RANK #${nD.format(oD)}${null===QD?"":` of ${nD.format(QD.total)}`}`;
            DD.font = "bold 36px 'Jetbrains Mono', monospace";
            const cD = Math.max(20, Math.min(36, Math.floor(34560 / DD.measureText(aD).width)));
            MD(aD, 512, gD - (ED > 0 ? 15 : 0), cD, wD, 960, "center"), ED > 0 && MD(`Tied with ${nD.format(ED)} other${1===ED?"":"s"}`, 512, gD + 24, 24, WD, 960, "center")
          }
          if (null === CD) return;
          const ZD = UD + vD * hD / 2;
          if (HD) MD(`You're in the top ${cD.j}!`, 512, ZD, 40, wD, 960, "center");
          else if (0 === KD.length) MD("You're not on this board yet", 512, ZD, 34, WD, 960, "center");
          else
            for (const [cD, mD] of KD.entries()) pD(mD, RD[cD], UD + (cD + .5) * hD, cD % 2 === 0)
        }(DD, ID, uD, TD.layoutHeight)
    }

    function jD(DD, ED) {
      return Array.isArray(DD) ? DD.slice(0, ED).filter((DD => DD && Number.isFinite(DD.rank) && Number.isFinite(DD.value))) : []
    }

    function VD(DD, ED) {
      const aD = [];
      let cD = !1;
      return DD.forEach(((mD, kD) => {
        if (null !== ED && mD.value === ED.value) return void aD.push(ED.rank);
        const TD = kD > 0 && mD.value === DD[kD - 1].value;
        TD || (cD = 0 === kD && 1 !== mD.rank), aD.push(TD && !cD ? aD[kD - 1] : mD.rank)
      })), aD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);