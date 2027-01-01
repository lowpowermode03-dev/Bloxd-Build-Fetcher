export const id = 8;
export const ids = [8];
export const modules = {
  8587: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => kC,
      g: () => MC,
      k: () => gC,
      n: () => NC,
      o: () => iC
    });
    var IC = zC(1817),
      wC = zC(8589);
    const cC = "skyblock_hub";

    function gC() {
      var CC;
      const FC = (0, IC.b)();
      return FC.gameNameWithVariation !== cC || null === FC.websocketUrl ? null : `${FC.websocketUrl} ${null!==(CC=FC.lobbyName)&&void 0!==CC?CC:""}`
    }
    const yC = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      kC = "other",
      GC = new Map;
    let vC = null,
      pC = new Map;

    function nC(CC) {
      var FC;
      const zC = null === (FC = (0, wC.m)(CC, null)) || void 0 === FC ? void 0 : FC.leaderboard;
      return "string" === typeof zC ? zC : ""
    }

    function MC() {
      GC.clear(), vC = null
    }

    function NC(CC, FC, zC, IC) {
      var cC, MC;
      const NC = gC();
      if (null === NC) return;
      NC !== vC && (GC.clear(), vC = NC);
      const iC = (0, wC.m)(CC, {}),
        tC = "string" === typeof iC.opts ? iC.opts : null,
        JC = "string" === typeof iC.top ? iC.top : null,
        fC = JSON.stringify(null !== (cC = iC.around) && void 0 !== cC ? cC : null),
        UC = nC(tC),
        SC = null !== (MC = yC.get(UC)) && void 0 !== MC ? MC : kC;
      let PC = pC.get(SC);
      void 0 === PC && (PC = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, pC.set(SC, PC)), PC.rasters++, PC.pixels += FC * zC, PC.ms += IC;
      const WC = GC.get(UC);
      void 0 === WC ? PC.first++ : WC.text === CC ? PC.same++ : WC.top !== JC ? PC.top++ : WC.around !== fC ? PC.around++ : PC.opts++, GC.set(UC, {
        text: CC,
        top: JC,
        around: fC
      })
    }

    function iC() {
      const CC = pC;
      return pC = new Map, CC
    }
  },
  8583: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startBoardRasterDebug: () => tC
    });
    var IC = zC(8587);
    const wC = 6e4,
      cC = 5,
      gC = [...IC.c.values(), IC.e];

    function yC(CC) {
      let {
        minute: FC,
        hubMs: zC,
        hiddenMs: IC,
        counts: wC
      } = CC;
      const cC = [`boards v1 min=${FC} hubS=${Math.round(zC/1e3)} hidS=${Math.round(IC/1e3)}`];
      for (const yC of gC) {
        const CC = wC.get(yC);
        if (void 0 === CC || 0 === CC.rasters) continue;
        const FC = (CC.pixels / 1e6).toFixed(1);
        cC.push(`${yC}=${CC.rasters}/${CC.first}/${CC.same}/${CC.top}/${CC.around}/${CC.opts}/${FC}/${Math.round(CC.ms)}`)
      }
      return 1 === cC.length && cC.push("none"), cC.join(" ")
    }
    var kC = zC(2370);
    const GC = 1e3,
      vC = [];
    let pC = 0,
      nC = 0,
      MC = 0,
      NC = 0,
      iC = !1;

    function tC() {
      (0, kC.r)() && (0, kC.u)((() => {
        fC(), UC()
      })), NC = Date.now(), document.addEventListener("visibilitychange", (() => {
        iC ||= document.hidden
      })), setInterval(JC, GC)
    }

    function JC() {
      const CC = Date.now(),
        FC = Math.max(0, CC - NC);
      NC = CC;
      const zC = iC || document.hidden;
      if (iC = document.hidden, null === (0, IC.k)()) return fC(), void(0, IC.g)();
      nC += FC, zC && (MC += FC), nC >= wC && fC()
    }

    function fC() {
      const CC = (0, IC.o)();
      if (0 === CC.size && (0 === nC || MC >= nC)) return nC = 0, void(MC = 0);
      const FC = yC({
        minute: pC,
        hubMs: nC,
        hiddenMs: MC,
        counts: CC
      });
      pC++, nC = 0, MC = 0, (0, kC.r)() ? (vC.push(FC), vC.length >= cC && UC()) : (0, kC.l)("boards", FC)
    }

    function UC() {
      for (const CC of vC.splice(0))(0, kC.l)("boards", CC)
    }
  },
  8589: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      f: () => NC,
      j: () => nC,
      m: () => vC,
      o: () => pC
    });
    var IC = zC(4830),
      wC = zC(169);
    const cC = 1024,
      gC = 1536,
      yC = 2 * IC.i + 1,
      kC = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      GC = 1.5;

    function vC(CC, FC, zC) {
      if ("string" !== typeof CC) return FC;
      try {
        const zC = JSON.parse(CC);
        return zC && "object" === typeof zC ? zC : FC
      } catch (IC) {
        return void 0 !== zC && console.error(`Couldn't parse ${zC}`, IC), FC
      }
    }

    function pC(CC) {
      return vC(CC, null, "a leaderboard's rows")
    }

    function nC(CC, FC) {
      var zC, IC;
      return null !== FC && void 0 !== FC ? FC : {
        status: null !== (zC = CC.status) && void 0 !== zC ? zC : "loading",
        entries: null !== (IC = CC.entries) && void 0 !== IC ? IC : []
      }
    }

    function MC(CC, FC) {
      return "number" === typeof CC && Number.isFinite(CC) && CC > 0 ? CC : FC
    }

    function NC(CC, FC) {
      const zC = MC(CC.size, 1);
      let IC = MC(CC.width, MC(2.5 * zC, 2.5)),
        wC = MC(CC.height, MC(3.75 * zC, 3.75));
      Number.isFinite(cC * wC / IC) && Number.isFinite(gC * IC / wC) || (IC = 2.5, wC = 3.75);
      const yC = wC / IC,
        kC = Math.max(1, Math.min(cC, FC / yC));
      return {
        width: IC,
        height: wC,
        layoutWidth: Math.max(cC, gC / yC),
        layoutHeight: Math.max(gC, cC * yC),
        pixelWidth: Math.round(kC),
        pixelHeight: Math.round(Math.max(1, Math.min(FC, kC * yC)))
      }
    }

    function iC(CC, FC, zC, IC, gC, yC) {
      CC.setTransform(1, 0, 0, 1, 0, 0), CC.fillStyle = wC.x.defaultNameTagBackground, CC.fillRect(0, 0, FC, zC), CC.scale(FC / IC.layoutWidth, zC / IC.layoutHeight), CC.translate((IC.layoutWidth - cC) / 2, 0), UC(CC, gC, yC, IC.layoutHeight)
    }

    function tC(CC, FC) {
      return Array.isArray(CC) ? CC.slice(0, FC).filter((CC => CC && Number.isFinite(CC.rank) && Number.isFinite(CC.value))) : []
    }

    function JC(CC) {
      const FC = CC;
      return FC && Number.isFinite(FC.rank) && Number.isFinite(FC.tied) && Number.isFinite(FC.total) ? FC : null
    }

    function fC(CC, FC) {
      const zC = [];
      let IC = !1;
      return CC.forEach(((wC, cC) => {
        if (null !== FC && wC.value === FC.value) return void zC.push(FC.rank);
        const gC = cC > 0 && wC.value === CC[cC - 1].value;
        gC || (IC = 0 === cC && 1 !== wC.rank), zC.push(gC && !IC ? zC[cC - 1] : wC.rank)
      })), zC
    }

    function UC(CC, FC, zC, cC) {
      var gC, vC, pC, nC;
      const {
        top: MC,
        around: NC,
        showPlayerText: iC,
        localPlayerDbId: UC
      } = zC, {
        whiteUiText: SC,
        grayUiText: PC,
        yellowUiText: WC
      } = wC.x;
      CC.textBaseline = "middle";
      const VC = function(FC, zC, IC, wC, cC, gC) {
          let yC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
          CC.font = `bold ${wC}px 'Jetbrains Mono', monospace`, CC.fillStyle = cC, CC.textAlign = yC;
          let kC = FC.replace(/[\r\n\t]/g, " ");
          if (CC.measureText(kC).width > gC) {
            for (; kC.length > 0 && CC.measureText(`${kC}\u2026`).width > gC;) kC = kC.slice(0, -1);
            kC += "\u2026"
          }
          CC.fillText(kC, zC, IC)
        },
        aC = FC => {
          CC.fillStyle = SC, CC.globalAlpha = .15, CC.fillRect(24, FC, 976, 2), CC.globalAlpha = 1
        },
        HC = null === UC ? null : (0, wC._b)(UC),
        RC = CC => null !== HC && CC.playerHash === HC,
        OC = tC(MC.entries, IC.k),
        bC = "ready" === MC.status && OC.length > 0,
        xC = null === NC ? [] : tC(NC.entries, yC),
        ZC = OC.some(RC),
        EC = null === NC ? null : JC(NC.standing),
        QC = xC.find(RC),
        DC = OC.find(RC),
        uC = null === EC || void 0 === QC ? null : {
          value: QC.value,
          rank: EC.rank
        },
        qC = fC(OC, void 0 === DC || DC.value === (null === uC || void 0 === uC ? void 0 : uC.value) ? uC : null),
        dC = fC(xC, uC),
        hC = (CC, FC) => {
          const zC = CC.findIndex(RC);
          return zC >= 0 ? FC[zC] : null
        },
        TC = null !== (gC = null !== (vC = null === EC || void 0 === EC ? void 0 : EC.rank) && void 0 !== vC ? vC : hC(xC, dC)) && void 0 !== gC ? gC : hC(OC, qC);
      CC.font = "bold 34px 'Jetbrains Mono', monospace";
      const BC = [...bC ? qC : [], ...ZC ? [] : dC],
        XC = Math.min(280, Math.max(0, ...BC.map((FC => CC.measureText(kC.format(FC)).width)))),
        mC = XC <= 80,
        LC = mC ? 80 : 32 + XC,
        lC = mC ? 148 : LC + 28,
        eC = 660 - lC;
      VC(`TOP ${IC.k}  /  ALL TIME`, 24, 52, 28, PC, 976), VC(iC ? String(null !== (pC = FC.title) && void 0 !== pC ? pC : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, SC, 976), VC("RANK", 32, 174, 28, PC, lC - 40), VC("PLAYER", lC, 174, 28, PC, eC), VC(iC ? String(null !== (nC = FC.scoreLabel) && void 0 !== nC ? nC : "Score").slice(0, 24) : "Score", 992, 174, 28, PC, 304, "right"), aC(202);
      const sC = (cC - 232) / (IC.k + GC + yC),
        jC = 208 + IC.k * sC,
        KC = jC + GC * sC,
        YC = (FC, zC, IC, wC) => {
          const cC = RC(FC);
          CC.fillStyle = cC ? WC : SC, CC.globalAlpha = cC ? .15 : wC ? .035 : 0, CC.fillRect(24, IC - sC / 2 + 1, 976, sC - 2), CC.globalAlpha = 1;
          const gC = cC ? WC : SC;
          VC(kC.format(zC), LC, IC, 34, gC, mC ? 80 : XC, mC ? "center" : "right"), VC(iC ? String(FC.name).slice(0, 64) : "Player", lC, IC, 34, gC, eC);
          const yC = kC.format(FC.value);
          VC(CC.measureText(yC).width > 304 ? FC.value.toExponential(6) : yC, 992, IC, 34, gC, 304, "right")
        };
      if (bC)
        for (const [IC, wC] of OC.entries()) YC(wC, qC[IC], 208 + (IC + .5) * sC, IC % 2 === 0);
      else {
        const CC = "error" === MC.status,
          FC = CC ? "Couldn't load leaderboard" : "ready" === MC.status ? "No scores yet" : "Loading leaderboard\u2026",
          zC = CC ? "Trying again shortly" : "ready" === MC.status ? "Be the first on the board!" : "Fetching the top players",
          IC = (208 + jC) / 2;
        VC(FC, 512, IC - 28, 40, CC ? wC.x.redUiText : SC, 960, "center"), VC(zC, 512, IC + 27, 30, PC, 960, "center")
      }
      const rC = jC + GC * sC / 2;
      if (null === TC) aC(rC);
      else {
        const FC = null === EC ? 0 : EC.tied - 1,
          zC = `YOUR RANK #${kC.format(TC)}${null===EC?"":` of ${kC.format(EC.total)}`}`;
        CC.font = "bold 36px 'Jetbrains Mono', monospace";
        const IC = Math.max(20, Math.min(36, Math.floor(34560 / CC.measureText(zC).width)));
        VC(zC, 512, rC - (FC > 0 ? 15 : 0), IC, WC, 960, "center"), FC > 0 && VC(`Tied with ${kC.format(FC)} other${1===FC?"":"s"}`, 512, rC + 24, 24, PC, 960, "center")
      }
      if (null === NC) return;
      const AC = KC + yC * sC / 2;
      if (ZC) VC(`You're in the top ${IC.k}!`, 512, AC, 40, WC, 960, "center");
      else if (0 === xC.length) VC("You're not on this board yet", 512, AC, 34, PC, 960, "center");
      else
        for (const [IC, wC] of xC.entries()) YC(wC, dC[IC], KC + (IC + .5) * sC, IC % 2 === 0)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);