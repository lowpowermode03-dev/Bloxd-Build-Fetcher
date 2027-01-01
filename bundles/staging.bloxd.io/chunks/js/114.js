export const id = 114;
export const ids = [114, 299];
export const modules = {
  42432: (CC, FC, zC) => {
    function IC(CC) {
      return "CubeBlock" === CC || "SlabBlock" === CC || "StairsBlock" === CC
    }

    function wC(CC) {
      return IC(CC) || "TwoDBlock" === CC
    }
    zC.d(FC, {
      b: () => IC,
      d: () => wC
    })
  },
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
  42436: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      c: () => kC
    });
    var IC = zC(7106),
      wC = zC(7109);
    let cC = null,
      gC = null;

    function yC(CC) {
      const FC = CC.startsWith(wC.l),
        zC = CC.startsWith(wC.o),
        [IC, cC = IC, gC = IC] = (FC ? CC.slice(wC.l.length) : zC ? CC.slice(wC.o.length) : CC).split(wC.i);
      return {
        top: IC,
        left: cC,
        right: gC,
        half: FC,
        pane: zC
      }
    }

    function kC() {
      return gC ??= zC.e(0).then((() => zC(45340))).then((CC => {
        let {
          BLOCK_FACE_RUNS: FC,
          BLOCK_FACES: zC,
          MAX_FACE_ITEM_ID: IC
        } = CC;
        cC = {
          codes: (0, wC.I)(FC, IC + 1),
          pool: zC.split(wC.z).map(yC)
        }
      }), (CC => {
        throw gC = null, CC
      })), gC
    }

    function GC(CC) {
      const FC = null === cC ? void 0 : (0, IC.e)(CC),
        zC = void 0 === FC ? 0 : cC.codes[FC];
      return 0 === zC ? void 0 : cC.pool[zC - 1]
    }
  },
  42468: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      e: () => yC
    });
    var IC = zC(7109);
    let wC = null,
      cC = null;

    function gC(CC, FC, zC) {
      const wC = new Set,
        cC = (0, IC.H)(FC);
      let gC = 0;
      for (const [IC, yC] of CC.entries()) IC === cC[gC] ? gC++ : wC.add(yC);
      if ("" !== zC)
        for (const yC of zC.split(IC.z)) wC.add(yC);
      return wC
    }

    function yC() {
      return cC ??= zC.e(312).then((() => zC(42299))).then((CC => {
        let {
          ITEM_SPRITES: FC,
          ITEM_SPRITES_WITHOUT_FILE: zC,
          ITEM_FILES_WITHOUT_SPRITE: cC
        } = CC;
        wC = gC(FC.split(IC.z), zC, cC)
      }), (CC => {
        throw cC = null, CC
      })), cC
    }

    function kC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = wC) || void 0 === zC ? void 0 : zC.has(CC)) && void 0 !== FC && FC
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
  },
  42369: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => WC,
      e: () => OC,
      f: () => bC,
      h: () => xC
    });
    var IC = zC(42377),
      wC = zC(11744),
      cC = zC(11836),
      gC = zC(42381),
      yC = zC(42387),
      kC = zC(42394),
      GC = zC(12175),
      vC = zC(12313),
      pC = zC(42396),
      nC = zC(12537),
      MC = zC(11581),
      NC = zC(12789),
      iC = zC(42403),
      tC = zC(42406),
      JC = zC(12811),
      fC = zC(42412),
      UC = zC(42416),
      SC = zC(169);
    const PC = {
        redTeam: cC.h,
        blueTeam: tC.c,
        greenTeam: UC.g,
        yellowTeam: JC.g,
        cyanTeam: kC.e,
        whiteTeam: MC.faPlus,
        pinkTeam: vC.g,
        grayTeam: pC.e,
        blackTeam: iC.f,
        orangeTeam: fC.f,
        lilacTeam: gC.g,
        purpleTeam: nC.e,
        magentaTeam: yC.h,
        brownTeam: IC.g,
        limeTeam: wC.faBolt,
        lightGrayTeam: GC.g,
        lightBlueTeam: NC.f
      },
      WC = Object.fromEntries(Object.values(PC).map((CC => [VC(CC), CC])));

    function VC(CC) {
      return `team-${CC.iconName}`
    }
    const aC = new Map;
    for (const [ZC, EC] of Object.entries(PC)) {
      const CC = VC(EC),
        FC = SC.x[ZC];
      FC && aC.set(FC.toLowerCase(), {
        icon: CC,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let HC = !1;
    const RC = new Set;

    function OC(CC) {
      if (CC !== HC) {
        HC = CC;
        for (const CC of RC) CC()
      }
    }

    function bC(CC) {
      var FC;
      return "string" === typeof CC && HC && null !== (FC = aC.get(CC.toLowerCase())) && void 0 !== FC ? FC : null
    }

    function xC(CC) {
      return RC.add(CC), () => {
        RC.delete(CC)
      }
    }
  },
  42363: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => GC,
      k: () => nC,
      m: () => pC,
      n: () => MC
    });
    var IC = zC(12905),
      wC = zC(10663),
      cC = zC(42367),
      gC = zC(1925);

    function yC(CC) {
      const [FC, zC, , , IC] = CC.icon;
      return {
        width: FC,
        height: zC,
        path: "string" === typeof IC ? IC : IC.join(" ")
      }
    }
    const kC = new Map([
      ["trophy", yC(IC.f)]
    ]);

    function GC(CC) {
      var FC;
      return null !== (FC = kC.get(CC)) && void 0 !== FC ? FC : null
    }
    const vC = new Set(wC.d.filter((CC => CC !== cC.c)));

    function pC(CC, FC) {
      return vC.has(CC) && !FC(CC)
    }

    function nC() {
      return void 0 !== (0, gC.f)("brands") && void 0 !== (0, gC.f)("solid")
    }

    function MC(CC) {
      const FC = (0, gC.c)(CC, (0, gC.h)(CC));
      return FC ? yC(FC) : null
    }
  },
  42445: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => kC,
      f: () => yC,
      j: () => GC
    });
    var IC = zC(2757);
    let wC = null,
      cC = 0;
    const gC = new Set;

    function yC() {
      return wC
    }

    function kC() {
      return cC
    }

    function GC(CC) {
      wC = CC, cC++, (0, IC.e)();
      for (const FC of gC) FC()
    }

    function vC(CC) {
      gC.add(CC)
    }
  },
  42459: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => yC
    });
    var IC = zC(42468);
    let wC = null,
      cC = null;

    function gC() {
      return wC ??= zC.e(87).then((() => zC(45344))).catch((CC => {
        throw wC = null, CC
      })), wC
    }

    function yC() {
      return cC ??= Promise.all([gC(), (0, IC.e)()]).then((CC => {
        let [FC] = CC;
        return FC
      }), (CC => {
        throw cC = null, CC
      })), cC
    }
  },
  42428: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yF,
      d: () => SF,
      g: () => zF,
      h: () => wF,
      j: () => vF,
      m: () => cF,
      p: () => gF,
      q: () => RF,
      s: () => IF,
      u: () => CF
    });
    var IC = zC(8752),
      wC = zC(10672),
      cC = zC(42432),
      gC = zC(42436),
      yC = zC(40069),
      kC = zC(7106),
      GC = zC(7099),
      vC = zC(1925),
      pC = zC(42361),
      nC = zC(119),
      MC = zC(1628),
      NC = zC(42369),
      iC = zC(42445),
      tC = zC(169),
      JC = zC(42447);
    const fC = "Jetbrains Mono",
      UC = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      SC = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function PC(CC) {
      return CC.split(",").map((CC => {
        const [FC, zC = FC] = CC.slice(2).split("-");
        return [parseInt(FC, 16), parseInt(zC, 16)]
      }))
    }
    const WC = {
        latin: PC(UC),
        rest: PC(SC)
      },
      VC = new RegExp(`[${WC.rest.map((CC=>{let[FC,zC]=CC;return`\\u{${FC.toString(16)}}-\\u{${zC.toString(16)}}`})).join("")}]`, "u");

    function aC(CC) {
      return FC => {
        console.warn(`[bloxd-wasm-client] the text font's ${CC} file did not load`, FC)
      }
    }
    const HC = ["latin", "rest"];
    const RC = new Set,
      OC = new Set;
    let bC = !1;

    function xC(CC, FC, zC) {
      for (const IC of HC) zC.drawsWithout(IC, CC) && RC.add(IC);
      !FC || bC || OC.has(CC) || (OC.add(CC), OC.size > 64 && (OC.clear(), bC = !0))
    }

    function ZC(CC) {
      return RC.has(CC)
    }

    function EC(CC) {
      if (bC) return !0;
      const FC = CC.flatMap((CC => null === CC ? [] : [(0, tC._b)(CC)]));
      for (const zC of OC)
        for (const CC of FC)
          if (zC.includes(CC)) return !0;
      return !1
    }
    var QC = zC(42459),
      DC = zC(13215),
      uC = zC(12624),
      qC = zC(12794),
      dC = zC(12925),
      hC = zC(13047),
      TC = zC(13066),
      BC = zC(13080),
      XC = zC(42363);
    const mC = {
        youtube: DC.h,
        "person-military-pointing": uC.g,
        sparkle: qC.i,
        user: dC.f,
        wifi: hC.faWifi,
        wrench: TC.g,
        zap: BC.g,
        ...NC.d
      },
      LC = new Map(Object.entries(mC).map((CC => {
        let [FC, zC] = CC;
        return [FC, (0, XC.d)(zC)]
      })));
    let lC = !1;

    function eC() {
      const CC = lC;
      return lC = !1, CC
    }
    const sC = new Set;
    const jC = 397,
      KC = 1,
      YC = {
        translate: CC => [CC],
        keyBindingText: CC => CC,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let rC = null,
      AC = 0,
      oC = "none";

    function CF() {
      return AC
    }
    const FF = new Set;

    function zF(CC) {
      return FF.add(CC), () => {
        FF.delete(CC)
      }
    }

    function IF() {
      AC++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (RC.clear(), OC.clear(), bC = !1, oC = "all") : "none" === oC && (oC = "notBoards");
      for (const CC of FF) CC()
    }(0, NC.h)((() => {
      IF(!1)
    })), (0, vC.l)((() => {
      eC() && IF(!1)
    }));
    const wF = new class {
      constructor(CC) {
        this.loaded = CC, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(fC, `url(${(0,JC.e)()}) format("woff2")`, {
            unicodeRange: UC
          }).load().then((CC => {
            document.fonts.add(CC), this.land("latin")
          }), aC("Latin"));
          const CC = new FontFace(fC, `url(${(0,JC.g)()}) format("woff2")`, {
            unicodeRange: SC,
            display: "swap"
          });
          document.fonts.add(CC), CC.loaded.then((() => {
            this.land("rest")
          }), aC("rest")), this.rest = CC, this.restWanted && CC.load()
        }
        return this.latin
      }
      land(CC) {
        this.landed.add(CC), this.loaded(CC)
      }
      drawsWithout(CC, FC) {
        return !this.landed.has(CC) && ("latin" === CC || VC.test(FC) || FC.includes("\\u"))
      }
      loadRest() {
        var CC;
        this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
      }
      async untilLoadedFor(CC) {
        await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${fC}'`, CC).catch((FC => {
          console.warn("[bloxd-wasm-client] the text font did not load for", CC, FC)
        }))
      }
      loadFor(CC) {
        !this.restWanted && VC.test(CC) && this.loadRest()
      }
    }((CC => {
      IF(ZC(CC))
    }));

    function cF(CC) {
      Object.assign(YC, CC), YC.loadsFontRest && wF.loadRest(), IF(!1)
    }

    function gF(CC) {
      if (CC === rC) return;
      const FC = rC;
      rC = CC, EC([FC, CC]) && IF()
    }

    function yF(CC) {
      if ("none" === oC || null === CC) return;
      CC(jC, "all" === oC ? 0 : KC, new Uint8Array(0)) && (oC = "none")
    }
    const kF = new Map,
      GF = new Map;

    function vF() {
      GF.clear();
      for (const [CC, {
          image: FC
        }] of kF) null !== FC && GF.set(CC, FC);
      kF.clear(), IF(!1)
    }

    function pF(CC, FC, zC) {
      var IC;
      const wC = zC ? `${CC}#${zC.join(",")}` : CC,
        cC = kF.get(wC);
      if (cC) return cC.image;
      const gC = {
        image: null !== (IC = GF.get(wC)) && void 0 !== IC ? IC : null
      };
      return kF.set(wC, gC), FC().then((async CC => {
        if (null === CC) return null;
        const FC = new Image;
        FC.crossOrigin = "anonymous", FC.src = CC, await FC.decode();
        const IC = await createImageBitmap(FC);
        if (!zC) return IC;
        try {
          return nF(IC, zC)
        } finally {
          IC.close()
        }
      })).then((CC => {
        kF.get(wC) === gC && GF.delete(wC), CC !== gC.image && (gC.image = CC, IF(!1))
      }), (FC => {
        console.warn(`[bloxd-wasm-client] text icon ${CC} did not load`, FC), kF.get(wC) === gC && (kF.delete(wC), UF(), GF.delete(wC), null !== gC.image && IF(!1))
      })), gC.image
    }

    function nF(CC, FC) {
      let [zC, IC, wC] = FC;
      const cC = (0, pC.h)(CC.width, CC.height),
        {
          canvas: gC
        } = cC;
      return cC.drawImage(CC, 0, 0), cC.globalCompositeOperation = "multiply", cC.fillStyle = `rgb(${zC}, ${IC}, ${wC})`, cC.fillRect(0, 0, gC.width, gC.height), cC.globalCompositeOperation = "destination-in", cC.drawImage(CC, 0, 0), gC
    }(0, iC.c)(vF);
    const MF = new Set(IC.b),
      NF = 2e3,
      iF = 6e4;
    let tF, JF = NF,
      fF = -1 / 0;

    function UF() {
      const CC = performance.now();
      CC - fF > 2 * iF && (JF = NF), fF = CC, void 0 === tF && (tF = setTimeout((() => {
        tF = void 0;
        for (const CC of [WF, VF]) "failed" === CC.state && (CC.state = "unasked");
        IF(!1)
      }), JF), JF = Math.min(2 * JF, iF))
    }

    function SF() {
      (0, QC.f)().catch((() => {}))
    }

    function PF(CC) {
      return MF.has(CC) ? pF(`icon:${CC}`, (async () => {
        var FC, zC;
        return null !== (FC = null === (zC = (0, iC.f)()) || void 0 === zC ? void 0 : zC.textureUrl(CC)) && void 0 !== FC ? FC : (await (0, QC.d)()).ingameIconUrl(CC)
      })) : null
    }
    const WF = {
        state: "unasked",
        load: GC.g
      },
      VF = {
        state: "unasked",
        load: gC.c
      };

    function aF(CC) {
      return "unasked" === CC.state && (CC.state = "loading", CC.load().then((() => {
        CC.state = "in", IF(!1)
      }), (FC => {
        CC.state = "failed", UF(), console.warn("[bloxd-wasm-client] an item icon table did not load, so text icons that need it are blank until it does", FC)
      }))), "in" === CC.state
    }

    function HF(CC, FC) {
      const IC = Math.min(256, Math.max(1, Math.round(FC)));
      return pF(`block:${IC}|${CC}`, (async () => {
        const {
          wasmIconQueries: FC
        } = await Promise.all([zC.e(103), zC.e(265)]).then((() => zC(45122))), wC = await FC.blockIcon({
          name: CC,
          size: IC,
          lineWidth: 1
        });
        if ("" === wC) throw new Error("the page's item tables or the block atlas did not load");
        return wC
      }))
    }
    const RF = {
      get canSeeRealPlayerNames() {
        return nC.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return nC.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return rC
      },
      shownPlayerName: CC => (0, MC.f)(CC, YC.hiddenNames),
      translate: (CC, FC) => {
        const zC = "object" === typeof FC && null !== FC ? FC : void 0;
        return YC.translate(CC, (0, MC.j)(zC, YC.hiddenNames))
      },
      keyBindingText: CC => YC.keyBindingText(CC),
      socialBadge: CC => YC.socialBadge(CC, YC.hiddenNames),
      iconImage: function(CC, FC) {
        if (MF.has(CC)) return PF(CC);
        const zC = (0, kC.e)(CC),
          IC = void 0 === zC ? void 0 : (0, yC.itemTypeNameOf)(zC);
        if ("Gun" === IC) return null;
        const vC = (0, cC.b)(IC);
        if (vC) {
          if (!aF(VF)) return null;
          const zC = (0, gC.b)(CC);
          if (void 0 !== zC && !zC.pane) return HF(CC, FC)
        }
        if (!aF(WF)) return null;
        const pC = (0, GC.e)(CC);
        if (vC && void 0 === pC) return null;
        const nC = void 0 !== zC && "GrayscaleArmour" === (0, yC.itemTypeOf)(zC) || Object.hasOwn(wC.b, CC),
          MC = null !== pC && void 0 !== pC ? pC : CC;
        return pF(`item:${MC}`, (async () => {
          var CC, FC;
          const zC = (0, iC.f)(),
            IC = await (0, QC.f)();
          return null !== (CC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.textureUrl(MC)) && void 0 !== FC ? FC : IC.itemSpriteUrl(MC)) && void 0 !== CC ? CC : IC.notFoundUrl()
        }), nC ? (0, wC.e)(CC) : void 0)
      },
      effectImage: PF,
      rankIcon: function(CC) {
        const FC = LC.get(CC);
        if (FC) return FC;
        const zC = (0, XC.n)(CC);
        return zC ? (LC.set(CC, zC), zC) : ((0, XC.k)() ? sC.has(CC) || (sC.add(CC), console.warn(`[bloxd-wasm-client] unknown rank icon "${CC}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : lC = !0, null)
      },
      isItemName: CC => void 0 !== (0, kC.e)(CC),
      glyphsShown: CC => {
        wF.loadFor(CC)
      },
      boardDrawn: (CC, FC) => {
        xC(CC, FC, wF)
      }
    }
  },
  42447: (CC, FC, zC) => {
    function IC() {
      return zC(42454)
    }

    function wC() {
      return zC(42457)
    }

    function cC(CC) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(CC)
    }
    zC.d(FC, {
      c: () => cC,
      e: () => IC,
      g: () => wC
    })
  },
  42348: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42356: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => Vz,
      g: () => kz,
      h: () => nz
    });
    var IC = zC(42425),
      wC = zC(8587),
      cC = zC(2370),
      gC = zC(42361);
    const yC = 32;

    function kC(CC) {
      const FC = [""];
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IC = "";
      const wC = () => {
        FC.push(""), zC = 0, IC = ""
      };
      for (const cC of CC.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(cC)) wC();
        else if (/^\s+$/.test(cC)) IC += cC;
      else if (cC.length > 0) {
        const CC = Array.from(cC);
        zC > 0 && zC + IC.length + CC.length > yC && wC(), FC[FC.length - 1] += IC, zC += IC.length, IC = "";
        for (const IC of CC) zC >= yC && wC(), FC[FC.length - 1] += IC, zC++
      }
      return FC[FC.length - 1] += IC, FC
    }
    var GC = zC(450),
      vC = zC(481),
      pC = zC(2965),
      nC = zC(2960),
      MC = zC(42363);
    const NC = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      iC = 41;

    function tC(CC) {
      return (0, pC.o)(CC.size, CC.face)
    }

    function JC(CC) {
      return "object" === typeof CC && null !== CC
    }

    function fC(CC, FC) {
      const zC = "number" === typeof CC ? CC : "string" === typeof CC ? Number(CC.replace("px", "")) : NaN;
      return Number.isFinite(zC) && zC > 0 ? zC : FC
    }

    function UC(CC) {
      return JC(CC) ? CC : void 0
    }

    function SC(CC) {
      const FC = "number" === typeof CC ? GC.w[CC] : CC;
      return "string" === typeof FC && Object.hasOwn(GC.k, FC) ? GC.k[FC] : void 0
    }

    function PC(CC, FC) {
      return "string" === typeof CC ? CC : JC(CC) ? "string" === typeof CC.translationKey ? FC.translate(CC.translationKey, CC.params).map((CC => "string" === typeof CC ? CC : CC.icon)).join("") : "string" === typeof CC.entityName ? FC.shownPlayerName(CC.entityName) : "" : void 0 === CC || null === CC ? "" : String(CC)
    }

    function WC(CC, FC, zC, IC) {
      if (!Array.isArray(CC)) return [];
      const wC = [];
      for (const nC of CC) {
        var cC, gC, yC, kC, GC;
        if (JC(nC) && "chatTag" in nC) {
          wC.push({
            kind: "rank",
            rank: nC
          });
          continue
        }
        if (JC(nC) && "icon" in nC && !("mainRGB" in nC)) {
          const CC = UC(nC.style);
          wC.push({
            kind: "icon",
            icon: String(nC.icon),
            size: fC(null === CC || void 0 === CC ? void 0 : CC.fontSize, NC.DEFAULT_FONT_SIZE),
            colour: (0, vC.xc)(CC),
            opacity: (0, pC.i)(null === CC || void 0 === CC ? void 0 : CC.opacity)
          });
          continue
        }
        if (JC(nC) && (0, vC.Lb)(nC)) {
          const CC = nC;
          wC.push({
            kind: "bar",
            bar: CC,
            ...(0, pC.x)(CC, FC)
          });
          continue
        }
        let CC, MC;
        JC(nC) && (0, vC.Ib)(nC) ? (CC = zC.keyBindingText(String(nC.action)), MC = UC(nC.style)) : JC(nC) && "str" in nC ? (CC = nC.str, MC = UC(nC.style)) : (CC = nC, MC = JC(nC) && "entityName" in nC ? {
          color: (0, vC.xc)(UC(nC.style))
        } : void 0);
        const iC = fC(null === (cC = MC) || void 0 === cC ? void 0 : cC.fontSize, FC),
          tC = null !== (gC = (0, vC.xc)(MC)) && void 0 !== gC ? gC : IC,
          SC = {
            fontWeight: null === (yC = MC) || void 0 === yC ? void 0 : yC.fontWeight,
            fontStyle: null === (kC = MC) || void 0 === kC ? void 0 : kC.fontStyle
          },
          WC = (0, pC.i)(null === (GC = MC) || void 0 === GC ? void 0 : GC.opacity);
        if (JC(CC) && "string" === typeof CC.translationKey) {
          const FC = zC.translate(CC.translationKey, CC.params);
          if (FC.some((CC => "string" !== typeof CC))) {
            for (const CC of FC) wC.push("string" === typeof CC ? {
              kind: "text",
              text: CC,
              size: iC,
              colour: tC,
              face: SC,
              opacity: WC
            } : {
              kind: "icon",
              icon: CC.icon,
              size: iC,
              opacity: WC
            });
            continue
          }
        }
        wC.push({
          kind: "text",
          text: PC(CC, zC),
          size: iC,
          colour: tC,
          face: SC,
          opacity: WC
        })
      }
      return wC
    }

    function VC(CC) {
      return void 0 !== CC && "rank" !== CC.kind
    }

    function aC(CC, FC) {
      const zC = VC(CC),
        IC = VC(FC);
      return void 0 === CC && !IC || !zC && void 0 === FC ? 0 : zC !== IC ? .5 * NC.HORIZONTAL_PADDING : 0
    }

    function HC(CC) {
      return "bar" === CC.kind ? CC.height : "rank" === CC.kind ? NC.DEFAULT_FONT_SIZE : CC.size
    }

    function RC(CC, FC) {
      const zC = FC.rankIcon(CC.rank.icon);
      return zC ? iC * (zC.width / zC.height) : iC
    }

    function OC(CC, FC, zC) {
      return "icon" === CC.kind ? CC.size : "bar" === CC.kind ? CC.width : "rank" === CC.kind ? CC.rank.icon === GC.n ? nC.b + NC.HORIZONTAL_PADDING : RC(CC, zC) + NC.HORIZONTAL_PADDING : (zC.glyphsShown(CC.text), FC.font = tC(CC), FC.measureText(CC.text).width)
    }

    function bC(CC, FC, zC) {
      if (0 === CC.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let IC = 0;
      for (const gC of CC) IC = Math.max(IC, HC(gC));
      const wC = [];
      let cC = aC(void 0, CC[0]);
      for (let gC = 0; gC < CC.length; gC++) {
        const IC = cC;
        cC += OC(CC[gC], FC, zC), cC += aC(CC[gC], CC[gC + 1]), wC.push({
          x: IC,
          width: cC - IC
        })
      }
      return {
        width: cC,
        height: IC + NC.VERTICAL_PADDING,
        sizes: wC
      }
    }

    function xC(CC, FC, zC, IC, wC, cC, gC) {
      FC += aC(void 0, CC[0]);
      for (let yC = 0; yC < CC.length; yC++) {
        const kC = ZC(CC[yC], FC, zC, IC, wC, cC, gC);
        FC += 0 === kC ? 0 : kC + aC(CC[yC], CC[yC + 1])
      }
    }

    function ZC(CC, FC, zC, IC, wC, cC, gC, yC) {
      var kC;
      if ("icon" === CC.kind) {
        var GC;
        const IC = zC + NC.VERTICAL_PADDING / 2,
          yC = null !== (GC = CC.opacity) && void 0 !== GC ? GC : 1,
          kC = (0, MC.h)(CC.icon);
        var vC;
        if (kC) return dC(kC, FC, IC, CC.size, null !== (vC = CC.colour) && void 0 !== vC ? vC : "white", yC, wC), CC.size;
        if ((0, MC.m)(CC.icon, cC.isItemName)) {
          const zC = cC.rankIcon(CC.icon);
          var nC;
          if (zC) dC(zC, FC, IC, CC.size, null !== (nC = CC.colour) && void 0 !== nC ? nC : "white", yC, wC);
          return CC.size
        }
        const pC = cC.iconImage(CC.icon, CC.size);
        return pC && gC.push({
          image: pC,
          x: FC,
          y: IC,
          size: CC.size,
          opacity: yC
        }), CC.size
      }
      if ("bar" === CC.kind) return (0, pC.s)(wC, CC.bar, {
        x: FC,
        y: zC + (IC - CC.height) / 2,
        width: CC.width,
        height: CC.height
      }), CC.width;
      if ("rank" === CC.kind) {
        const gC = null !== yC && void 0 !== yC ? yC : OC(CC, wC, cC);
        return qC(CC, FC, zC, gC, IC, wC, cC), gC
      }
      if (0 === CC.text.length) return 0;
      const iC = tC(CC);
      wC.font = iC;
      const JC = null !== yC && void 0 !== yC ? yC : wC.measureText(CC.text).width;
      return (0, pC.E)(wC, null !== (kC = CC.opacity) && void 0 !== kC ? kC : 1, (() => {
        var cC;
        uC(CC.text, FC, EC(zC, IC), iC, null !== (cC = CC.colour) && void 0 !== cC ? cC : "white", wC)
      })), JC
    }

    function EC(CC, FC) {
      return CC + FC - NC.VERTICAL_PADDING + 5
    }

    function QC(CC, FC, zC, IC) {
      const wC = EC(FC, zC);
      let cC = FC + zC;
      for (const gC of CC) "text" === gC.kind && gC.text.length > 0 && (IC.font = tC(gC), cC = Math.max(cC, wC + Math.ceil(IC.measureText(gC.text).actualBoundingBoxDescent) + NC.TEXT_SHADOW_WIDTH + 1));
      return cC
    }

    function DC(CC, FC) {
      for (const {
          image: zC,
          x: IC,
          y: wC,
          size: cC,
          opacity: gC
        }
        of CC) FC.imageSmoothingEnabled = !1, (0, pC.E)(FC, gC, (() => {
        FC.drawImage(zC, IC, wC, cC, cC)
      }))
    }

    function uC(CC, FC, zC, IC, wC, cC) {
      const gC = NC.TEXT_SHADOW_WIDTH;
      cC.font = IC, cC.fillStyle = "black";
      for (const yC of [-1, 1])
        for (const IC of [-1, 1]) cC.fillText(CC, FC + gC * yC, zC + gC * IC);
      cC.fillStyle = wC, cC.fillText(CC, FC, zC)
    }

    function qC(CC, FC, zC, IC, wC, cC, gC) {
      var yC, kC;
      const {
        rank: vC
      } = CC;
      if (vC.icon === GC.n) return void(0, nC.j)(cC, FC, zC, IC, wC, ((CC, FC, zC, IC, wC, gC) => {
        hC(cC, CC, FC, zC, IC, wC, gC)
      }));
      cC.fillStyle = vC.mainRGB, cC.fillRect(FC, zC, IC, wC);
      const pC = gC.rankIcon(vC.icon);
      if (!pC) return;
      const MC = iC / pC.height,
        NC = FC + (IC - pC.width * MC) / 2,
        tC = zC + (wC - iC) / 2;
      hC(cC, new Path2D(pC.path), NC, tC, MC, (null === (yC = vC.nameTag) || void 0 === yC ? void 0 : yC.iconRGB) || "white", (null === (kC = vC.nameTag) || void 0 === kC ? void 0 : kC.iconShadowRGB) || "black")
    }

    function dC(CC, FC, zC, IC, wC, cC, gC) {
      const yC = IC / Math.max(CC.width, CC.height);
      (0, pC.E)(gC, cC, (() => {
        hC(gC, new Path2D(CC.path), FC + (IC - CC.width * yC) / 2, zC + (IC - CC.height * yC) / 2, yC, wC, "black")
      }))
    }

    function hC(CC, FC, zC, IC, wC, cC, gC) {
      const yC = NC.TEXT_SHADOW_WIDTH;
      for (const kC of [-1, 1])
        for (const cC of [-1, 1]) TC(CC, FC, zC + yC * kC, IC + yC * cC, wC, gC);
      TC(CC, FC, zC, IC, wC, cC)
    }

    function TC(CC, FC, zC, IC, wC, cC) {
      CC.save(), CC.translate(zC, IC), CC.scale(wC, wC), CC.fillStyle = cC, CC.fill(FC), CC.restore()
    }

    function BC(CC, FC, zC) {
      const IC = "object" === typeof CC && null !== CC ? CC : {},
        wC = XC(IC.content, FC, zC);
      let cC = 0,
        gC = NC.VERTICAL_PADDING,
        yC = 0;
      for (const GC of wC) {
        cC = Math.max(cC, GC.width + 2 * NC.HORIZONTAL_PADDING), gC += GC.height + NC.LINE_SPACING;
        for (const CC of GC.items) yC += CC.chars
      }
      const kC = "string" === typeof IC.backgroundColor ? IC.backgroundColor : "#22283b";
      return {
        width: cC,
        height: gC,
        chars: yC,
        draw: (CC, FC) => {
          const IC = [];
          if (CC.fillStyle = kC, CC.fillRect(0, 0, cC, gC), null === FC)
            for (const cC of wC) cC.items.length > 0 && xC(cC.items.map((CC => CC.content)), 0, cC.y, cC.height, CC, zC, IC);
          else {
            let cC = 0;
            for (const gC of wC)
              for (const wC of gC.items) {
                if (cC >= FC) break;
                ZC("text" === wC.content.kind ? {
                  ...wC.content,
                  text: wC.content.text.substring(0, FC - cC)
                } : wC.content, wC.size.x, gC.y, gC.height, CC, zC, IC, wC.size.width), cC += wC.chars
              }
          }
          DC(IC, CC)
        }
      }
    }

    function XC(CC, FC, zC) {
      if (!Array.isArray(CC) || 0 === CC.length) return [];
      const IC = [{
        width: 0,
        height: 0,
        y: 0,
        items: []
      }];
      for (const cC of WC(CC, NC.DEFAULT_FONT_SIZE, zC)) {
        if ("text" !== cC.kind) {
          IC[IC.length - 1].items.push({
            content: cC,
            chars: 1,
            size: {
              x: 0,
              width: 0
            }
          });
          continue
        }
        if (0 === cC.text.length) continue;
        const CC = IC[IC.length - 1].items.reduce(((CC, FC) => {
          return CC + ("text" === FC.content.kind ? (zC = FC.content.text, Array.from(zC).length) : FC.chars);
          var zC
        }), 0);
        kC(cC.text, CC).forEach(((CC, FC) => {
          FC > 0 && IC.push({
            width: 0,
            height: 0,
            y: 0,
            items: []
          }), CC.length > 0 && IC[IC.length - 1].items.push({
            content: {
              ...cC,
              text: CC
            },
            chars: CC.length,
            size: {
              x: 0,
              width: 0
            }
          })
        }))
      }
      let wC = NC.VERTICAL_PADDING / 2;
      for (const cC of IC) {
        if (0 === cC.items.length) continue;
        const {
          width: CC,
          height: IC,
          sizes: gC
        } = bC(cC.items.map((CC => CC.content)), FC, zC);
        cC.items.forEach(((CC, FC) => {
          CC.size = gC[FC]
        })), cC.width = CC, cC.height = IC, cC.y = wC, wC += IC + NC.LINE_SPACING
      }
      return IC
    }
    const mC = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function LC(CC, FC) {
      const zC = null === CC || void 0 === CC ? void 0 : CC.foregroundColour;
      if ("string" === typeof zC) return zC;
      const IC = [...Array.isArray(zC) && zC.length > 0 ? zC : mC].sort(((CC, FC) => CC.healthFraction - FC.healthFraction)),
        wC = IC.find((CC => FC <= CC.healthFraction));
      return (null !== wC && void 0 !== wC ? wC : IC[IC.length - 1]).colour
    }

    function lC(CC, FC) {
      const zC = ["#000000", "#ffffff"].map((zC => (FC.fillStyle = zC, FC.fillStyle = CC, FC.fillStyle)));
      return zC[0] === zC[1] && /^#[0-9a-f]{6}$/.test(zC[0]) ? parseInt(`${zC[0].slice(1)}ff`, 16) : null
    }

    function eC(CC) {
      return "number" === typeof CC ? Math.max(0, Math.min(1, CC)) : null
    }
    const sC = '],"health":';

    function jC(CC) {
      const FC = CC.lastIndexOf(sC) + sC.length,
        zC = CC.indexOf(",", FC),
        IC = CC.slice(FC, zC),
        wC = "null" === IC ? null : Number(IC);
      return FC < sC.length || zC < 0 || Number.isNaN(wC) ? {
        rest: CC,
        health: eC(JSON.parse(CC).health)
      } : {
        rest: CC.slice(0, FC) + CC.slice(zC),
        health: eC(wC)
      }
    }
    var KC = zC(8752),
      YC = zC(1631),
      rC = zC(2974);
    const AC = "#22283b",
      oC = "#1a1e2d",
      CF = 10,
      FF = 3,
      zF = 3;
    var IF = zC(2821),
      wF = zC(42369);
    const cF = 64,
      gF = 69;

    function yF(CC) {
      return "object" !== typeof CC || null === CC || Array.isArray(CC) ? void 0 : CC
    }
    const kF = new Set(KC.b);

    function GF(CC, FC) {
      return "string" === typeof CC ? fC(CC, FC) : FC
    }

    function vF(CC) {
      return GF(CC.width, FF)
    }

    function pF(CC, FC) {
      var zC;
      const IC = null !== (zC = CC.applyTo) && void 0 !== zC ? zC : "both";
      return "both" === IC || IC === FC
    }

    function nF(CC) {
      const FC = vF(CC);
      return "glow" === CC.style ? FC * zF : Math.ceil(FC / 2) + 1
    }

    function MF(CC, FC, zC) {
      var IC, wC;
      const cC = null !== (IC = yF(CC.info)) && void 0 !== IC ? IC : {},
        gC = "string" === typeof CC.name ? CC.name : "",
        yC = cC.subtitle;
      if (Array.isArray(cC.content) && 0 === cC.content.length && !(Array.isArray(yC) && yC.length > 0)) return null;
      const kC = "number" === typeof CC.hideNameSeed ? CC.hideNameSeed : null,
        vC = "" === gC || !0 === CC.mesh ? gC : (0, YC.d)(gC, !zC.canSeeRealPlayerNames, kC);
      if (!vC && !cC.content) return null;
      const nC = "string" === typeof CC.colour ? CC.colour : "default",
        MC = Object.hasOwn(GC.v, nC) ? GC.v[nC] : void 0,
        iC = cC.content ? WC(cC.content, NC.DEFAULT_FONT_SIZE, zC, MC) : [{
          kind: "text",
          text: vC,
          size: NC.DEFAULT_FONT_SIZE,
          colour: MC
        }],
        tC = [],
        JC = "boolean" === typeof CC.player ? CC.player : Array.isArray(CC.ranks),
        fC = JC ? (0, wF.f)(cC.backgroundColor) : null;
      fC && tC.push({
        kind: "rank",
        rank: fC
      });
      for (const GC of Array.isArray(CC.ranks) ? CC.ranks : []) {
        const CC = SC(GC);
        null !== CC && void 0 !== CC && CC.nameTag && CC.visible && tC.push({
          kind: "rank",
          rank: CC
        })
      }
      tC.push(...iC);
      const UC = JC && "" !== gC ? zC.socialBadge(gC) : null;
      null !== UC && tC.push({
        kind: "rank",
        rank: IF.i[UC]
      }), "number" === typeof CC.Sk && tC.push({
        kind: "text",
        text: ` ${CC.Sk}m`,
        size: NC.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const PC = yC ? WC(yC, NC.DEFAULT_SUBTITLE_FONT_SIZE, zC) : null,
        VC = yF(cC.healthbar),
        aC = yF(cC.border),
        HC = Array.isArray(CC.effects) ? CC.effects.filter((CC => "string" === typeof CC && kF.has(CC))) : [],
        RC = bC(tC, FC, zC),
        OC = bC(null !== PC && void 0 !== PC ? PC : [], FC, zC),
        ZC = {
          width: NC.EFFECT_ICON_SIZE * HC.length,
          height: HC.length > 0 ? NC.EFFECT_ICON_SIZE : 0
        },
        EC = aC && pF(aC, "nametag") ? nF(aC) : 0,
        uC = GF(null === VC || void 0 === VC ? void 0 : VC.height, CF),
        qC = aC && pF(aC, "healthbar") ? nF(aC) : 0,
        dC = "never" === (null !== (wC = null === VC || void 0 === VC ? void 0 : VC.display) && void 0 !== wC ? wC : "onDamage") ? 0 : uC + qC,
        hC = Math.max(ZC.height, EC),
        TC = Math.max(NC.VERTICAL_PADDING, dC, EC);
      let BC = Math.max(RC.width, OC.width, ZC.width);
      if (aC) {
        const CC = nF(aC) + NC.HORIZONTAL_PADDING / 2;
        BC = Math.max(BC, Math.max(RC.width, OC.width) + NC.HORIZONTAL_PADDING + 2 * CC)
      }
      const XC = RC.height + OC.height + hC + TC,
        mC = RC.width + NC.HORIZONTAL_PADDING,
        eC = OC.width + NC.HORIZONTAL_PADDING,
        sC = Math.max(mC, eC),
        jC = (BC - sC) / 2,
        KC = Math.max(ZC.height, EC),
        rC = {
          y: XC - uC - qC,
          height: uC
        },
        FF = CC => ({
          filled: Math.round(sC * CC),
          fill: LC(VC, CC),
          back: null === VC || void 0 === VC ? void 0 : VC.backgroundColour
        });
      let zF = !1;
      const vF = CC => (zF &&= null !== CC, CC),
        MF = {
          ...zC,
          iconImage: (CC, FC) => vF(zC.iconImage(CC, FC)),
          effectImage: CC => vF(zC.effectImage(CC))
        };
      let iF = null;
      return {
        width: BC,
        height: XC,
        draw: (CC, FC) => {
          zF = !0;
          const zC = [],
            IC = {
              x: jC,
              y: KC,
              width: sC,
              height: RC.height
            };
          if ((0, pC.t)(CC, cC.backgroundColor, IC, AC), xC(tC, (BC - mC) / 2 + NC.HORIZONTAL_PADDING / 2, KC, RC.height, CC, MF, zC), PC) {
            const FC = KC + RC.height,
              IC = {
                x: jC,
                y: FC,
                width: sC,
                height: OC.height
              };
            (0, pC.t)(CC, cC.subtitleBackgroundColor, IC, oC), xC(PC, (BC - eC) / 2 + NC.HORIZONTAL_PADDING / 2, FC, OC.height, CC, MF, zC)
          }
          let wC = null;
          if (null !== FC) {
            const {
              filled: zC,
              fill: IC,
              back: cC
            } = FF(FC);
            cC && (CC.fillStyle = cC, CC.fillRect(jC, rC.y, sC, rC.height)), CC.fillStyle = IC, CC.fillRect(jC, rC.y, zC, rC.height), wC = {
              x: jC,
              y: rC.y,
              width: sC,
              height: rC.height
            }
          }
          if (aC) {
            const FC = [];
            pF(aC, "nametag") && FC.push({
              x: jC,
              y: KC,
              width: sC,
              height: RC.height + (PC ? OC.height : 0)
            }), wC && pF(aC, "healthbar") && FC.push(wC), FC.length > 0 && NF(CC, aC, FC)
          }
          DC(zC, CC);
          for (let cC = 0; cC < HC.length; cC++) {
            const FC = MF.effectImage(HC[cC]);
            FC && (CC.imageSmoothingEnabled = !1, CC.drawImage(FC, 5 + gF * cC, 5, cF, cF))
          }
        },
        bar: (CC, FC) => {
          const {
            y: zC
          } = rC, IC = Math.round(jC);
          if (!zF || aC || "never" === (null === VC || void 0 === VC ? void 0 : VC.display) || Math.abs(IC - jC) > 1e-6 || !Number.isInteger(zC) || !Number.isInteger(XC)) return null;
          if (uC <= 0 || IC > 0 || IC + sC < Math.ceil(BC)) return null;
          if (iF ??= Math.max(QC(tC, KC, RC.height, FC), QC(null !== PC && void 0 !== PC ? PC : [], KC + RC.height, OC.height, FC)), !(iF <= zC)) return null;
          const wC = {
            top: zC,
            rows: uC
          };
          if (null === CC) return {
            ...wC,
            split: 0,
            fill: 0,
            back: 0
          };
          const cC = FF(CC),
            gC = lC(cC.fill, FC),
            yC = cC.back ? lC(cC.back, FC) : 0;
          return null === gC || null === yC ? null : {
            ...wC,
            split: Math.max(0, IC + cC.filled),
            fill: gC,
            back: yC
          }
        }
      }
    }

    function NF(CC, FC, zC) {
      const IC = vF(FC),
        wC = IC / 2,
        cC = CC => CC.width > 0 && CC.height > 0,
        gC = zC.map((CC => ({
          x: CC.x + wC,
          y: CC.y + wC,
          width: CC.width - IC,
          height: CC.height - IC
        }))).filter(cC);
      if (0 === gC.length) return;
      const yC = FC => {
        const zC = FC.filter(cC);
        if (0 !== zC.length) {
          CC.beginPath();
          for (const FC of zC) CC.rect(FC.x, FC.y, FC.width, FC.height);
          CC.stroke()
        }
      };
      var kC;
      if (CC.save(), (0, pC.B)(CC, "strokeStyle", (0, pC.l)(CC, FC.colour, (0, pC.g)(gC), "black"), "black"), CC.lineWidth = IC, CC.lineJoin = "round", "glow" === FC.style)(0, pC.B)(CC, "shadowColor", null !== (kC = (0, rC.g)(FC.colour)) && void 0 !== kC ? kC : "black", "black"), CC.shadowBlur = IC * zF, yC(gC), yC(gC);
      else if ("double" === FC.style) {
        yC(gC);
        const CC = IC + 2;
        yC(gC.map((FC => ({
          x: FC.x + CC,
          y: FC.y + CC,
          width: FC.width - 2 * CC,
          height: FC.height - 2 * CC
        }))))
      } else yC(gC);
      CC.restore()
    }
    var iF = zC(810);
    const tF = /[\u3041-\u3096\u30a1-\u30fa\uff66-\uff6f\uff71-\uff9d]/g,
      JF = 3,
      fF = "\u3001\u3002\uff0c\uff0e\uff64\uff61\u300d\u300f\u3011\uff09\uff3d\uff5d\u3015\u3009\u300b\uff63)\u30fc\uff70\uff9e\uff9f\u309b\u309c\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308e\u3095\u3096\u30a1\u30a3\u30a5\u30a7\u30a9\u30c3\u30e3\u30e5\u30e7\u30ee\u30f5\u30f6\uff67\uff68\uff69\uff6a\uff6b\uff6c\uff6d\uff6e\uff6f",
      UF = new RegExp(`^(?:[${fF}\u30fb\uff1a\uff1b\uff01\uff1f?!,.:;\\]}\uff65\u30fd\u30fe\u309d\u309e\u3005\uff5e\u301c\u2026\u2025\\udc00-\\udfff]|\\u200d|\\p{M}|\\p{Emoji_Modifier})`, "u"),
      SF = /[\uff08\uff3b\uff5b\u3014\u3008\u300a\u300c\u300e\u3010([{\uff62]|\u200d/,
      PF = /[0-9A-Za-z\u00c0-\u024f'\u2019_@#$%\uff10-\uff19\uff21-\uff3a\uff41-\uff5a]/,
      WF = new RegExp(`${PF.source}[.,:/&=+-]{0,3}$`),
      VF = new RegExp(`^(?:${PF.source}|[/&=+-])`),
      aF = /[\u3041-\u3096\u30a1-\u30fa\uff66-\uff6f\uff71-\uff9d]|\p{Script=Han}/u,
      HF = new RegExp(`^[${fF}]{1,2}(?![${fF}])`),
      RF = /(?:^|\P{RI})(?:\p{RI}{2})*\p{RI}$/u;

    function OF(CC) {
      return CC.split("\n").some((CC => new Set(CC.match(tF)).size >= JF))
    }

    function bF(CC, FC) {
      const [zC, IC] = [CC[FC - 1], CC[FC]];
      return zC === IC && zC === CC[FC - 2] && zC === CC[FC - 3] && !PF.test(IC) || !UF.test(CC.slice(FC, FC + 2)) && !SF.test(zC) && !(VF.test(IC) && WF.test(CC.slice(Math.max(0, FC - 4), FC))) && !RF.test(CC.slice(0, FC))
    }

    function xF(CC, FC) {
      const zC = Math.max(CC.lastIndexOf(" ", FC), CC.lastIndexOf("\u3000", FC));
      if (zC >= .6 * FC) return zC;
      for (let IC = FC; IC > 0; IC--)
        if (bF(CC, IC)) return IC;
      return FC > 1 && /[\udc00-\udfff]/.test(CC[FC]) ? FC - 1 : FC
    }

    function ZF(CC, FC) {
      const zC = [];
      let IC = CC.trim();
      for (;
        "" !== IC && !FC(IC);) {
        let CC = 1;
        for (; CC < IC.length && FC(IC.slice(0, CC + 1).trimEnd());) CC++;
        const wC = xF(IC, CC);
        zC.push(IC.slice(0, wC).trimEnd()), IC = IC.slice(wC).trimStart()
      }
      return "" === IC && zC.length > 0 ? zC : [...zC, IC]
    }

    function EF(CC, FC) {
      if (!OF(CC)) return CC;
      const zC = CC.split("\n");
      return zC.map(((CC, IC) => {
        var wC;
        const cC = IC > 0 && zC[IC - 1].length === FC && (null === (wC = HF.exec(CC)) || void 0 === wC ? void 0 : wC[0]) || "",
          gC = CC.slice(cC.length);
        return 0 === IC ? CC : `${cC}${""!==cC&&""===gC?"":"\n"}${gC}`
      })).join("")
    }

    function QF(CC) {
      const FC = /(\d*\.?\d+)px/.exec(CC);
      return FC ? Number(FC[1]) : null
    }

    function DF(CC, FC, zC) {
      for (const IC of FC) {
        CC.font = IC;
        const FC = QF(CC.font),
          wC = uF(IC);
        if (null !== FC && Math.abs(FC - zC) <= .5 && CC.font.toLowerCase().includes(wC.toLowerCase())) return IC
      }
      return null
    }

    function uF(CC) {
      return CC.split(/[\s,]+/).pop()
    }
    let qF = !1;

    function dF(CC, FC, IC) {
      qF || (qF = !0, Promise.resolve().then((() => zC(1707))).then((zC => {
        let {
          bS: wC
        } = zC;
        wC(new Error("A canvas didn't take canvasTxt's font"), {
          font: CC,
          Kp: FC,
          drawnWith: null !== IC && void 0 !== IC ? IC : "the kept font, scaled"
        })
      })).catch((() => {})))
    }
    const hF = /^[^\P{Emoji_Presentation}\p{Regional_Indicator}\p{Emoji_Modifier}]+$/u,
      TF = {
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
        drawText: function(CC, FC, zC, IC, wC, cC) {
          if (wC <= 0 || cC <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: gC,
            scale: yC
          } = this.setFont(CC);
          if (1 !== yC) {
            CC.save();
            try {
              return CC.scale(yC, yC), {
                height: this.drawLines(CC, FC, zC / yC, IC / yC, wC / yC, cC / yC, gC).height * yC
              }
            } finally {
              CC.restore()
            }
          }
          return this.drawLines(CC, FC, zC, IC, wC, cC, gC)
        },
        setFont: function(CC) {
          const {
            fontStyle: FC,
            fontVariant: zC,
            fontWeight: IC,
            fontSize: wC,
            font: cC
          } = this, gC = [FC, zC, IC, `${wC}px`, cC].filter(Boolean).join(" "), yC = [
            [IC, `${wC}px`, uF(cC)].filter(Boolean).join(" "), `${wC}px sans-serif`
          ], kC = CC.font, GC = DF(CC, [gC, ...yC], wC);
          GC !== gC && dF(gC, kC, GC);
          const vC = QF(CC.font);
          return null === GC && null !== vC && vC > 0 ? {
            contextPx: vC,
            scale: wC / vC
          } : {
            contextPx: wC,
            scale: 1
          }
        },
        shrinkToFit: function(CC, FC, zC, IC) {
          let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const {
            scale: cC
          } = this.setFont(CC), gC = FC => FC.split("\n").reduce(((FC, zC) => Math.max(FC, CC.measureText(zC).width * cC)), 0);
          if (gC((0, iF.M)(FC)) <= zC) return 1;
          const {
            text: yC,
            rows: kC,
            rowHeight: GC
          } = this.wrapLines(CC, FC, zC / cC), vC = yC.split("\n"), pC = CC => (CC + 1) * GC * cC, nC = CC => "" !== CC.trim(), MC = kC.findIndex(nC), NC = [...kC].reverse().findIndex(nC), iC = pC(kC.length - 2 * MC) > IC + .8 * this.fontSize, tC = pC(kC.length - 2 * NC - 2) > IC - .2 * this.fontSize;
          if (kC.length === vC.length || !iC && !tC) return 1;
          const JC = vC.map((CC => CC.trim()));
          if (1 === new Set(JC.join("").replaceAll("\ufe0f", "")).size) return 1;
          const fC = Math.max(.4, Math.min(.99 * zC / gC(yC), IC / pC(vC.length)));
          if (wC && yC.length <= 200)
            for (let UC = .98; UC >= 1.25 * fC; UC -= .02) {
              if (pC(this.wrapLines(CC, yC, .99 * zC / cC / UC).rows.length) * UC <= IC) return UC
            }
          return fC
        },
        evenEmojiRows: function(CC, FC, zC, IC, wC, cC) {
          const gC = {
              text: FC,
              shrink: 1
            },
            {
              fontSize: yC
            } = this,
            {
              scale: kC
            } = this.setFont(CC),
            GC = FC => CC.measureText(FC).width * kC / IC,
            vC = Math.ceil(cC / 2),
            pC = [],
            nC = FC.split("\n").map((CC => {
              var FC;
              if (!(CC.length === cC || CC.length === cC - 1 && /[\udc00-\udfff]$/.test(CC)) || !hF.test(CC) || GC(CC) <= 1) return CC;
              const zC = null !== (FC = CC.match(new RegExp(`.{1,${vC}}`, "gu"))) && void 0 !== FC ? FC : [];
              return pC.push(...zC), zC.join("\n")
            })).join("\n");
          if (0 === pC.length) return gC;
          const MC = Math.max(...pC.map(GC)),
            NC = MC > 1 ? .99 / MC : 1;
          if (NC < .85) return gC;
          const iC = this.measureRows(CC, FC, zC, IC, wC);
          this.fontSize = yC * NC;
          const tC = this.measureRows(CC, nC, zC * NC, IC, wC),
            {
              scale: JC
            } = this.setFont(CC),
            fC = pC.every((FC => CC.measureText(FC).width * JC <= IC));
          if (this.fontSize = yC, !fC) return gC;
          const UC = tC.numRows < iC.numRows,
            SC = 1 === NC && tC.numRows === iC.numRows,
            PC = SC ? Math.max(1, .01 * iC.numInView) : 0;
          return !UC && !SC || tC.unevenness >= iC.unevenness || tC.numInView < iC.numInView - PC ? gC : {
            text: nC,
            shrink: NC
          }
        },
        measureRows: function(CC, FC, zC, IC, wC) {
          const {
            scale: cC
          } = this.setFont(CC), {
            rows: gC,
            rowHeight: yC
          } = this.wrapLines(CC, FC, IC / cC), kC = zC + (wC + this.fontSize - yC * cC * (gC.length - 1)) / 2;
          let GC = 0,
            vC = 0,
            pC = null;
          for (const [nC, MC] of gC.entries()) {
            const FC = MC.trim(),
              {
                width: zC,
                actualBoundingBoxAscent: IC,
                actualBoundingBoxDescent: gC
              } = CC.measureText(FC),
              NC = kC + nC * yC * cC;
            NC - IC * cC > -1 && NC + gC * cC < wC + 1 && (GC += FC.replace(/[\udc00-\udfff]|\ufe0f/g, "").length), vC += null === pC ? 0 : Math.abs(zC - pC) * cC / this.fontSize, pC = zC
          }
          return {
            numRows: gC.length,
            numInView: GC,
            unevenness: vC
          }
        },
        drawLines: function(CC, FC, zC, IC, wC, cC, gC) {
          const yC = zC + wC,
            kC = IC + cC;
          let GC, vC = IC + cC / 2 + gC / 2;
          "right" === this.align ? (GC = yC, CC.textAlign = "right") : "left" === this.align ? (GC = zC, CC.textAlign = "left") : (GC = zC + wC / 2, CC.textAlign = "center");
          const {
            rows: pC,
            rowHeight: nC
          } = this.wrapLines(CC, FC, wC), MC = nC * (pC.length - 1), NC = MC / 2;
          let iC = IC;
          "top" === this.vAlign ? vC = IC + gC : "bottom" === this.vAlign ? (vC = kC - MC, iC = kC) : (iC = IC + cC / 2, vC -= NC), pC.forEach((FC => {
            FC = FC.trim(), CC.fillText(FC, GC, vC), vC += nC
          })), this.debug && (CC.lineWidth = 3, CC.strokeStyle = "#00909e", CC.strokeRect(zC, IC, wC, cC), CC.lineWidth = 2, CC.strokeStyle = "#f6d743", CC.beginPath(), CC.moveTo(GC, IC), CC.lineTo(GC, kC), CC.stroke(), CC.strokeStyle = "#ff6363", CC.beginPath(), CC.moveTo(zC, iC), CC.lineTo(yC, iC), CC.stroke());
          return {
            height: MC + nC
          }
        },
        wrapLines: function(CC, FC, zC) {
          for (const yC of new Set(FC)) {
            CC.measureText(yC).width >= zC && (FC = FC.replaceAll(yC, ""))
          }
          FC = (0, iF.M)(FC);
          const IC = [],
            wC = FC.split("\n"),
            cC = this.justify ? CC.measureText("\u200a").width : 0,
            gC = OF(FC);
          return wC.forEach((FC => {
            let wC = CC.measureText(FC).width;
            if (wC <= zC) IC.push(FC);
            else if (gC && (yC = FC, aF.test(yC))) IC.push(...ZF(FC, (FC => CC.measureText(FC).width <= zC)));
            else {
              let gC = FC;
              const yC = zC;
              let kC, GC, vC;
              for (wC = CC.measureText(gC).width; wC > yC;) {
                for (kC = 0, GC = 0, vC = ""; GC < yC;) kC++, vC = gC.substr(0, kC), GC = CC.measureText(vC).width;
                kC--, vC = vC.substr(0, kC);
                const FC = kC;
                if (" " !== gC.substr(kC, 1)) {
                  for (;
                    " " !== gC.substr(kC, 1) && 0 !== kC;) kC--;
                  0 === kC && (kC = FC), vC = gC.substr(0, kC)
                }
                vC = this.justify ? this.justifyLine(CC, vC, cC, "\u200a", zC) : vC, gC = gC.substr(kC), wC = CC.measureText(gC).width, IC.push(vC)
              }
              wC > 0 && IC.push(gC)
            }
            var yC
          })), {
            text: FC,
            rows: IC,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(CC, FC)
          }
        },
        getTextHeight: function(CC, FC) {
          const zC = CC.textBaseline;
          CC.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: IC
          } = CC.measureText(FC);
          return CC.textBaseline = zC, IC
        },
        justifyLine: function(CC, FC, zC, IC, wC) {
          const cC = FC.trim(),
            gC = CC.measureText(cC).width,
            yC = cC.split(/\s+/).length - 1,
            kC = Math.floor((wC - gC) / zC);
          if (yC <= 0 || kC <= 0) return cC;
          const GC = Math.floor(kC / yC);
          let vC = kC - yC * GC,
            pC = [];
          for (let nC = 0; nC < GC; nC++) pC.push(IC);
          pC = pC.join("");
          return cC.replace(/\s+/g, (CC => {
            const FC = vC > 0 ? pC + IC : pC;
            return vC--, CC + FC
          }))
        }
      },
      BF = 256,
      XF = 1024,
      mF = {
        width: 1,
        height: 7 / 8
      };

    function LF(CC, FC) {
      var zC;
      if (!FC.canSeePlayerWrittenText) return null;
      const {
        shared: wC,
        w: cC = 0,
        h: gC = 0
      } = CC, yC = !cC;
      let kC;
      if (yC) {
        var GC, vC;
        kC = null !== (GC = null === wC || void 0 === wC || null === (vC = wC.text) || void 0 === vC ? void 0 : vC.toString()) && void 0 !== GC ? GC : ""
      } else {
        if ("string" !== typeof(null === wC || void 0 === wC ? void 0 : wC.text)) return null;
        kC = wC.text
      }
      if ("" === kC.trim()) return null;
      const pC = null !== (zC = null === wC || void 0 === wC ? void 0 : wC.textSize) && void 0 !== zC ? zC : 0,
        nC = IC.b[pC].ingameFontSize;
      let MC = mF,
        NC = BF;
      yC || (kC = (0, IC.n)(kC, pC, cC, gC), MC = (0, IC.v)(cC, gC), NC = Math.min(BF, XF / Math.max(MC.width, MC.height)));
      const iC = Math.round(NC * MC.width),
        tC = Math.round(NC * MC.height),
        JC = NC / BF,
        {
          charsPerLine: fC
        } = yC ? IC.b[pC] : (0, IC.x)(cC, gC, pC);
      kC = EF(kC, fC);
      const UC = !yC || OF(kC);
      return {
        width: iC,
        height: tC,
        draw: CC => {
          TF.fontSize = nC * JC, TF.fontWeight = "bold", TF.font = "'Jetbrains Mono', monospace";
          let FC = UC ? TF.shrinkToFit(CC, kC, iC, tC, yC) : 1;
          const zC = (-10 - 7 * pC) * JC;
          let IC = kC;
          if (!yC && 1 === FC) {
            const wC = TF.evenEmojiRows(CC, kC, zC, iC, tC, fC);
            IC = wC.text, FC = wC.shrink
          }
          TF.fontSize = nC * JC * FC, TF.drawText(CC, IC, 0, zC * FC, iC, tC)
        }
      }
    }
    var lF = zC(8589);
    const eF = {
      leaderboard: ""
    };

    function sF(CC, FC, zC) {
      var IC;
      const wC = (0, lF.m)(CC.opts, eF),
        cC = (0, lF.f)(wC, zC),
        gC = {
          top: (0, lF.j)(wC, (0, lF.o)(CC.top)),
          around: null !== (IC = CC.around) && void 0 !== IC ? IC : null,
          showPlayerText: FC.canSeePlayerWrittenText,
          localPlayerDbId: FC.localPlayerDbId
        };
      return {
        width: cC.pixelWidth,
        height: cC.pixelHeight,
        draw: CC => {
          const {
            a: FC,
            d: zC
          } = CC.getTransform();
          (0, lF.d)(CC, Math.round(cC.pixelWidth * FC), Math.round(cC.pixelHeight * zC), cC, wC, gC)
        }
      }
    }
    var jF = zC(42428),
      KF = zC(42348);
    const YF = 2048,
      rF = 256,
      AF = 10,
      oF = 4,
      Cz = 65536,
      Fz = new TextDecoder;
    let zz = jF.q,
      Iz = -1;
    const wz = new Map,
      cz = new Map;
    let gz = 0;
    const yz = new TextEncoder;

    function kz(CC, FC) {
      const zC = yz.encode(JSON.stringify(FC)),
        IC = new Uint8Array(zC.length + 1);
      return IC[0] = CC, IC.set(zC, 1), IC
    }
    const Gz = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Sk: null,
        hideNameSeed: null
      },
      vz = [kz(KF.b.Nametag, Gz), kz(KF.b.Nametag, {
        ...Gz,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), kz(KF.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...IC.b.map(((CC, FC) => kz(KF.b.Board, {
        shared: {
          text: "Ag",
          textSize: FC
        },
        w: 0,
        h: 0
      })))];

    function pz(CC) {
      const FC = vz.map((FC => Vz(FC, CC)));
      return Rz(vz[0], az()), FC
    }

    function nz(CC) {
      jF.h.load().then((() => {
        if (CC()) return;
        const FC = "undefined" === typeof document ? (0, gC.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        FC && pz(FC.canvas)
      }))
    }
    let Mz = jF.u;

    function Nz() {
      wz.clear(), cz.clear()
    }

    function iz(CC, FC) {
      const zC = CC.get(FC);
      return void 0 !== zC && (CC.delete(FC), CC.set(FC, zC)), zC
    }

    function tz(CC, FC, zC) {
      CC.set(FC, zC), CC.size > rF && CC.delete(CC.keys().next().value)
    }

    function Jz(CC, FC) {
      const {
        rest: zC,
        health: IC
      } = jC(CC);
      let wC = iz(wz, zC);
      return void 0 === wC && (wC = MF(JSON.parse(CC), FC, zz), tz(wz, zC, wC)), {
        layout: wC,
        health: IC
      }
    }

    function fz(CC, FC, zC) {
      if (CC === KF.b.Nametag) {
        const {
          layout: CC,
          health: IC
        } = Jz(FC, zC);
        return CC && {
          width: CC.width,
          height: CC.height,
          draw: FC => {
            CC.draw(FC, IC)
          }
        }
      }
      if (CC === KF.b.MultilineText) {
        var IC;
        const CC = JSON.parse(FC),
          wC = JSON.stringify(null !== (IC = CC.box) && void 0 !== IC ? IC : null),
          cC = "number" === typeof CC.shown ? CC.shown : null;
        let gC = iz(cz, wC);
        void 0 === gC && (gC = BC(CC.box, zC, zz), tz(cz, wC, gC));
        const yC = null === cC ? null : Math.min(Math.max(0, Math.floor(cC)), gC.chars),
          kC = gC;
        return {
          width: kC.width,
          height: kC.height,
          draw: CC => {
            kC.draw(CC, yC)
          }
        }
      }
      if (CC === KF.b.Board) return LF(JSON.parse(FC), zz);
      if (CC === KF.b.Leaderboard) return sF(JSON.parse(FC), zz, YF);
      throw new Error(`unknown text plane kind ${CC}`)
    }

    function Uz(CC, FC) {
      gz < AF && (gz++, console.warn(`[bloxd-wasm-client] ${CC}`, FC))
    }
    const Sz = 2 ** Math.floor(Math.log2(YF));

    function Pz(CC) {
      const FC = 2 ** Math.ceil(Math.log2(CC));
      return Math.min(Sz, FC - CC > CC - FC / 2 ? FC / 2 : FC)
    }

    function Wz(CC, FC, zC, IC, wC) {
      const cC = Math.max(CC.width, zC),
        gC = Math.max(CC.height, IC),
        yC = wC || cC * gC > Math.max(oF * zC * IC, Cz),
        [kC, GC] = yC ? [zC, IC] : [cC, gC];
      kC === CC.width && GC === CC.height ? FC.clearRect(0, 0, kC, GC) : (CC.width = kC, CC.height = GC)
    }

    function Vz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (CC.length < 2) return [0, 0];
        const kC = (0, gC.d)(FC);
        if (!kC) return [0, 0];
        const GC = Mz();
        GC !== Iz && (Iz = GC, Nz());
        const [vC] = CC, pC = Fz.decode(CC.subarray(1));
        vC !== KF.b.Board && vC !== KF.b.Leaderboard || (zz.boardDrawn(pC, vC === KF.b.Leaderboard), zz.canSeePlayerWrittenText && zz.glyphsShown(pC));
        const nC = vC === KF.b.Leaderboard && (0, cC.o)("boards") ? performance.now() : null;
        let MC;
        kC.save();
        try {
          MC = fz(vC, pC, kC)
        } finally {
          kC.restore()
        }
        if (null === MC || !(MC.width > 0 && MC.height > 0)) return [0, 0];
        const NC = Math.min(1, YF / MC.width, YF / MC.height),
          iC = CC => IC ? Pz(CC) : Math.min(YF, Math.ceil(CC * NC)),
          [tC, JC] = [iC(MC.width), iC(MC.height)];
        Wz(FC, kC, tC, JC, zC), kC.save();
        try {
          const [CC, FC] = IC ? [tC / MC.width, JC / MC.height] : [NC, NC];
          1 === CC && 1 === FC || kC.scale(CC, FC), MC.draw(kC)
        } finally {
          kC.restore()
        }
        if (null !== nC) try {
          (0, wC.n)(pC, tC, JC, performance.now() - nC)
        } catch (yC) {
          Uz("could not count a leaderboard raster", yC)
        }
        return [tC, JC]
      } catch (yC) {
        Uz("could not raster a text plane", yC);
        try {
          FC.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function az() {
      return Mz() >>> 0
    }
    let Hz = null;

    function Rz(CC, FC) {
      try {
        if (FC !== az() || FC !== Iz >>> 0) return null;
        if (Hz ??= (0, gC.h)(1, 1), !Hz) return null;
        const {
          layout: zC,
          health: IC
        } = Jz(Fz.decode(CC.subarray(1)), Hz);
        if (!zC || zC.width > YF || zC.height > YF) return null;
        const wC = zC.bar(IC, Hz);
        return wC && Uint32Array.of(wC.top, wC.rows, wC.split, wC.fill, wC.back)
      } catch (zC) {
        return Uz("could not work out a health bar", zC), null
      }
    }
    Vz.barRows = Rz, Vz.textStamp = az
  },
  10672: (CC, FC, zC) => {
    function IC(CC) {
      let FC = cC[CC];
      const zC = CC.split(" ");
      if (zC.splice(zC.length - 2, 2), zC.length > 0) {
        const CC = zC.join(" "),
          IC = wC[CC];
        IC && (FC = IC)
      }
      return FC
    }
    zC.d(FC, {
      b: () => cC,
      e: () => IC
    });
    const wC = {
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
      cC = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42425: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => WC,
      F: () => VC,
      I: () => RC,
      b: () => wC,
      c: () => UC,
      f: () => gC,
      i: () => SC,
      l: () => HC,
      n: () => JC,
      q: () => OC,
      r: () => cC,
      v: () => iC,
      x: () => tC,
      y: () => aC
    });
    var IC = zC(2707);
    const wC = [{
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

    function cC(CC) {
      return (0, IC.i)(CC.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function gC(CC, FC) {
      return pC(CC, wC[FC])
    }
    const yC = "\v",
      kC = `${yC}\n`;

    function GC(CC) {
      return CC.replaceAll(kC, "").replaceAll(yC, "")
    }
    const vC = 2;

    function pC(CC, FC) {
      let {
        numLines: zC,
        charsPerLine: IC
      } = FC;
      const wC = GC(CC);
      if (wC === CC || "" === wC.trim()) return xC(wC, zC, IC, !1);
      const cC = CC => xC(CC, 1 / 0, IC, !1).split("\n"),
        gC = CC.split(kC).map((CC => CC.replaceAll(yC, ""))).join(yC).split("\n").flatMap((CC => CC.includes(yC) ? CC.replaceAll(yC, kC) : cC(CC))).join("\n"),
        pC = gC.split("\n").map(GC),
        nC = cC(wC).length <= zC,
        MC = pC.length <= vC * zC && pC.every((CC => CC.length <= vC * IC));
      return nC && MC ? gC : xC(wC, zC, IC, !1)
    }
    const nC = 7 / 8,
      MC = .25,
      NC = 8;

    function iC(CC, FC) {
      return {
        width: Math.min(CC, NC) - 2 * MC,
        height: Math.min(FC, NC) - 2 * MC
      }
    }

    function tC(CC, FC, zC) {
      const IC = iC(CC, FC),
        {
          numLines: cC,
          charsPerLine: gC
        } = wC[zC];
      return {
        numLines: Math.max(1, Math.floor(cC / nC * IC.height)),
        charsPerLine: Math.max(1, Math.floor(gC * IC.width))
      }
    }

    function JC(CC, FC, zC, IC) {
      return pC(CC, tC(zC, IC, FC))
    }
    const fC = Math.max(...wC.map(((CC, FC) => {
        const {
          numLines: zC,
          charsPerLine: IC
        } = tC(NC, NC, FC);
        return zC * (3 * IC + vC * kC.length)
      }))),
      UC = (Math.max(17e3, fC + 1e3), 32e3);

    function SC(CC) {
      return CC.slice(0, UC)
    }
    const PC = 512e3,
      WC = 64,
      VC = PC;

    function aC(CC) {
      const FC = Math.max(0, VC - CC);
      return Math.min(PC, FC)
    }

    function HC(CC, FC) {
      return CC.slice(0, aC(FC))
    }
    const RC = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ny: {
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

    function OC(CC, FC) {
      const {
        numLines: zC,
        charsPerLine: IC
      } = RC[FC];
      return xC(CC, zC, IC, !1)
    }

    function bC(CC, FC) {
      var zC;
      return (null !== (zC = CC.codePointAt(FC)) && void 0 !== zC ? zC : 0) > 65535
    }

    function xC(CC, FC, zC, IC, wC) {
      (wC || IC) && (CC = CC.slice(0, null !== wC && void 0 !== wC ? wC : FC * zC));
      const cC = CC.split("\n");
      if (cC.length > FC && cC.splice(FC, cC.length - FC), !IC)
        for (let gC = 0; gC < cC.length; gC++) {
          const CC = cC[gC];
          if (CC.length > zC) {
            const IC = zC > 1 && bC(CC, zC - 1) ? zC - 1 : zC;
            cC[gC] = CC.substring(0, IC), cC.length < FC && cC.splice(gC + 1, 0, CC.substring(IC))
          }
        }
      return cC.join("\n")
    }
  },
  42367: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => tC,
      f: () => iC,
      j: () => pC
    });
    var IC = zC(40189);
    const wC = !1,
      cC = 12e3,
      gC = 101,
      yC = IC.e,
      kC = (() => {
        const CC = (cC / 1e3) ** (1 / (gC - 2)),
          FC = 1e3 / yC,
          zC = [0, 0];
        for (let IC = 2; IC <= gC; IC++) zC.push(zC[IC - 1] + Math.round(FC * CC ** (IC - 2)) * yC);
        return zC
      })();

    function GC(CC) {
      return CC < gC ? kC[CC + 1] - kC[CC] : cC
    }

    function vC(CC) {
      return CC <= gC ? kC[Math.max(CC, 1)] : kC[gC] + (CC - gC) * cC
    }

    function pC(CC) {
      let FC;
      if (CC >= kC[gC]) FC = gC + Math.floor((CC - kC[gC]) / cC);
      else
        for (FC = 1; kC[FC + 1] <= CC;) FC++;
      return {
        level: FC,
        xpIntoLevel: CC - vC(FC),
        xpForNextLevel: GC(FC)
      }
    }
    const nC = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      MC = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function NC(CC) {
      var FC;
      return (null !== (FC = nC.findLast((FC => {
        let [, zC] = FC;
        return CC >= zC
      }))) && void 0 !== FC ? FC : nC[0])[0]
    }

    function iC(CC) {
      return MC[NC(CC)]
    }
    const tC = "trophy"
  },
  10663: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC,
      e: () => wC
    });
    const IC = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      wC = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  40189: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = 10
  },
  8752: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42454: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42457: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);