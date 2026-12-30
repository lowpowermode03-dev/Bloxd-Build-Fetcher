export const id = 114;
export const ids = [114, 298, 317];
export const modules = {
  42464: (DD, ED, aD) => {
    function cD(DD) {
      return "CubeBlock" === DD || "SlabBlock" === DD || "StairsBlock" === DD
    }

    function mD(DD) {
      return cD(DD) || "TwoDBlock" === DD
    }
    aD.d(ED, {
      e: () => cD,
      f: () => mD
    })
  },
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
  42470: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD
    });
    var cD = aD(6974),
      mD = aD(6978);
    let kD = null,
      TD = null;

    function vD(DD) {
      const ED = DD.startsWith(mD.l),
        aD = DD.startsWith(mD.n),
        [cD, kD = cD, TD = cD] = (ED ? DD.slice(mD.l.length) : aD ? DD.slice(mD.n.length) : DD).split(mD.k);
      return {
        top: cD,
        left: kD,
        right: TD,
        half: ED,
        pane: aD
      }
    }

    function nD() {
      return TD ??= aD.e(0).then((() => aD(45416))).then((DD => {
        let {
          BLOCK_FACE_RUNS: ED,
          BLOCK_FACES: aD,
          MAX_FACE_ITEM_ID: cD
        } = DD;
        kD = {
          codes: (0, mD.x)(ED, cD + 1),
          pool: aD.split(mD.q).map(vD)
        }
      }), (DD => {
        throw TD = null, DD
      })), TD
    }

    function sD(DD) {
      const ED = null === kD ? void 0 : (0, cD.d)(DD),
        aD = void 0 === ED ? 0 : kD.codes[ED];
      return 0 === aD ? void 0 : kD.pool[aD - 1]
    }
  },
  42492: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => TD
    });
    var cD = aD(6978);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= aD.e(311).then((() => aD(42323))).then((DD => {
        let {
          ITEM_SPRITES: ED,
          ITEM_SPRITES_WITHOUT_FILE: aD,
          ITEM_FILES_WITHOUT_SPRITE: kD
        } = DD;
        mD = function(DD, ED, aD) {
          const mD = new Set,
            kD = (0, cD.w)(ED);
          let TD = 0;
          for (const [cD, vD] of DD.entries()) cD === kD[TD] ? TD++ : mD.add(vD);
          if ("" !== aD)
            for (const vD of aD.split(cD.q)) mD.add(vD);
          return mD
        }(ED.split(cD.q), aD, kD)
      }), (DD => {
        throw kD = null, DD
      })), kD
    }

    function vD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = mD) || void 0 === aD ? void 0 : aD.has(DD)) && void 0 !== ED && ED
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
  },
  42402: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => MD,
      e: () => tD,
      h: () => KD,
      l: () => HD
    });
    var cD = aD(42405),
      mD = aD(11471),
      kD = aD(11566),
      TD = aD(42412),
      vD = aD(42420),
      nD = aD(42427),
      sD = aD(11944),
      ID = aD(12081),
      uD = aD(42430),
      yD = aD(12322),
      SD = aD(11319),
      CD = aD(12606),
      FD = aD(42432),
      jD = aD(42437),
      VD = aD(12631),
      eD = aD(42441),
      bD = aD(42443),
      WD = aD(148);
    const wD = {
        redTeam: kD.e,
        blueTeam: jD.c,
        greenTeam: bD.g,
        yellowTeam: VD.e,
        cyanTeam: nD.e,
        whiteTeam: SD.faPlus,
        pinkTeam: ID.g,
        grayTeam: uD.e,
        blackTeam: FD.e,
        orangeTeam: eD.h,
        lilacTeam: TD.g,
        purpleTeam: yD.h,
        magentaTeam: vD.d,
        brownTeam: cD.f,
        limeTeam: mD.faBolt,
        lightGrayTeam: sD.i,
        lightBlueTeam: CD.h
      },
      MD = Object.fromEntries(Object.values(wD).map((DD => [AD(DD), DD])));

    function AD(DD) {
      return `team-${DD.iconName}`
    }
    const PD = new Map;
    for (const [QD, rD] of Object.entries(wD)) {
      const DD = AD(rD),
        ED = WD.w[QD];
      ED && PD.set(ED.toLowerCase(), {
        icon: DD,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ND = !1;
    const GD = new Set;

    function tD(DD) {
      if (DD !== ND) {
        ND = DD;
        for (const DD of GD) DD()
      }
    }

    function KD(DD) {
      var ED;
      return "string" === typeof DD && ND && null !== (ED = PD.get(DD.toLowerCase())) && void 0 !== ED ? ED : null
    }

    function HD(DD) {
      return GD.add(DD), () => {
        GD.delete(DD)
      }
    }
  },
  42392: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      h: () => sD,
      k: () => yD,
      n: () => uD,
      r: () => SD
    });
    var cD = aD(12732),
      mD = aD(10491),
      kD = aD(42397),
      TD = aD(1925);

    function vD(DD) {
      const [ED, aD, , , cD] = DD.icon;
      return {
        width: ED,
        height: aD,
        path: "string" === typeof cD ? cD : cD.join(" ")
      }
    }
    const nD = new Map([
      ["trophy", vD(cD.g)]
    ]);

    function sD(DD) {
      var ED;
      return null !== (ED = nD.get(DD)) && void 0 !== ED ? ED : null
    }
    const ID = new Set(mD.d.filter((DD => DD !== kD.i)));

    function uD(DD, ED) {
      return ID.has(DD) && !ED(DD)
    }

    function yD() {
      return void 0 !== (0, TD.j)("brands") && void 0 !== (0, TD.j)("solid")
    }

    function SD(DD) {
      const ED = (0, TD.g)(DD, (0, TD.m)(DD));
      return ED ? vD(ED) : null
    }
  },
  42472: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      d: () => nD,
      h: () => vD,
      i: () => sD
    });
    var cD = aD(2779);
    let mD = null,
      kD = 0;
    const TD = new Set;

    function vD() {
      return mD
    }

    function nD() {
      return kD
    }

    function sD(DD) {
      mD = DD, kD++, (0, cD.e)();
      for (const ED of TD) ED()
    }

    function ID(DD) {
      TD.add(DD)
    }
  },
  42490: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => vD
    });
    var cD = aD(42492);
    let mD = null,
      kD = null;

    function TD() {
      return mD ??= aD.e(87).then((() => aD(45422))).catch((DD => {
        throw mD = null, DD
      })), mD
    }

    function vD() {
      return kD ??= Promise.all([TD(), (0, cD.f)()]).then((DD => {
        let [ED] = DD;
        return ED
      }), (DD => {
        throw kD = null, DD
      })), kD
    }
  },
  42456: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cE,
      d: () => FE,
      h: () => OD,
      i: () => DE,
      l: () => TE,
      n: () => EE,
      q: () => aE,
      s: () => WE,
      v: () => dD,
      z: () => gD
    });
    var cD = aD(8619),
      mD = aD(10494),
      kD = aD(42464),
      TD = aD(42470),
      vD = aD(40103),
      nD = aD(6974),
      sD = aD(6970),
      ID = aD(1925),
      uD = aD(42388),
      yD = aD(104),
      SD = aD(1572),
      CD = aD(42402),
      FD = aD(42472),
      jD = aD(148),
      VD = aD(42479);
    const eD = "Jetbrains Mono",
      bD = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      WD = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function wD(DD) {
      return DD.split(",").map((DD => {
        const [ED, aD = ED] = DD.slice(2).split("-");
        return [parseInt(ED, 16), parseInt(aD, 16)]
      }))
    }
    const MD = {
        latin: wD(bD),
        rest: wD(WD)
      },
      AD = new RegExp(`[${MD.rest.map((DD=>{let[ED,aD]=DD;return`\\u{${ED.toString(16)}}-\\u{${aD.toString(16)}}`})).join("")}]`, "u");

    function PD(DD) {
      return ED => {
        console.warn(`[bloxd-wasm-client] the text font's ${DD} file did not load`, ED)
      }
    }
    const ND = ["latin", "rest"];
    const GD = new Set,
      tD = new Set;
    let KD = !1;
    var HD = aD(42490),
      QD = aD(13044),
      rD = aD(12424),
      qD = aD(12614),
      BD = aD(12750),
      JD = aD(12879),
      RD = aD(12892),
      XD = aD(12912),
      oD = aD(42392);
    const LD = {
        youtube: QD.f,
        "person-military-pointing": rD.h,
        sparkle: qD.g,
        user: BD.f,
        wifi: JD.faWifi,
        wrench: RD.f,
        zap: XD.e,
        ...CD.b
      },
      xD = new Map(Object.entries(LD).map((DD => {
        let [ED, aD] = DD;
        return [ED, (0, oD.e)(aD)]
      })));
    let iD = !1;
    const zD = new Set;
    const fD = 397,
      lD = 1,
      hD = {
        translate: DD => [DD],
        keyBindingText: DD => DD,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let YD = null,
      UD = 0,
      pD = "none";

    function gD() {
      return UD
    }
    const ZD = new Set;

    function OD(DD) {
      return ZD.add(DD), () => {
        ZD.delete(DD)
      }
    }

    function dD() {
      UD++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (GD.clear(), tD.clear(), KD = !1, pD = "all") : "none" === pD && (pD = "notBoards");
      for (const DD of ZD) DD()
    }(0, CD.l)((() => {
      dD(!1)
    })), (0, ID.q)((() => {
      (function() {
        const DD = iD;
        return iD = !1, DD
      })() && dD(!1)
    }));
    const DE = new class {
      constructor(DD) {
        this.loaded = DD, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(eD, `url(${(0,VD.e)()}) format("woff2")`, {
            unicodeRange: bD
          }).load().then((DD => {
            document.fonts.add(DD), this.land("latin")
          }), PD("Latin"));
          const DD = new FontFace(eD, `url(${(0,VD.h)()}) format("woff2")`, {
            unicodeRange: WD,
            display: "swap"
          });
          document.fonts.add(DD), DD.loaded.then((() => {
            this.land("rest")
          }), PD("rest")), this.rest = DD, this.restWanted && DD.load()
        }
        return this.latin
      }
      land(DD) {
        this.landed.add(DD), this.loaded(DD)
      }
      drawsWithout(DD, ED) {
        return !this.landed.has(DD) && ("latin" === DD || AD.test(ED) || ED.includes("\\u"))
      }
      loadRest() {
        var DD;
        this.restWanted || (this.restWanted = !0, null === (DD = this.rest) || void 0 === DD || DD.load())
      }
      async untilLoadedFor(DD) {
        await this.load(), this.loadFor(DD), await document.fonts.load(`16px '${eD}'`, DD).catch((ED => {
          console.warn("[bloxd-wasm-client] the text font did not load for", DD, ED)
        }))
      }
      loadFor(DD) {
        !this.restWanted && AD.test(DD) && this.loadRest()
      }
    }((DD => {
      dD(function(DD) {
        return GD.has(DD)
      }(DD))
    }));

    function EE(DD) {
      Object.assign(hD, DD), hD.loadsFontRest && DE.loadRest(), dD(!1)
    }

    function aE(DD) {
      if (DD === YD) return;
      const ED = YD;
      YD = DD,
        function(DD) {
          if (KD) return !0;
          const ED = DD.flatMap((DD => null === DD ? [] : [(0, jD.gc)(DD)]));
          for (const aD of tD)
            for (const DD of ED)
              if (aD.includes(DD)) return !0;
          return !1
        }([ED, DD]) && dD()
    }

    function cE(DD) {
      if ("none" === pD || null === DD) return;
      DD(fD, "all" === pD ? 0 : lD, new Uint8Array(0)) && (pD = "none")
    }
    const mE = new Map,
      kE = new Map;

    function TE() {
      kE.clear();
      for (const [DD, {
          image: ED
        }] of mE) null !== ED && kE.set(DD, ED);
      mE.clear(), dD(!1)
    }

    function vE(DD, ED, aD) {
      var cD;
      const mD = aD ? `${DD}#${aD.join(",")}` : DD,
        kD = mE.get(mD);
      if (kD) return kD.image;
      const TD = {
        image: null !== (cD = kE.get(mD)) && void 0 !== cD ? cD : null
      };
      return mE.set(mD, TD), ED().then((async DD => {
        if (null === DD) return null;
        const ED = new Image;
        ED.crossOrigin = "anonymous", ED.src = DD, await ED.decode();
        const cD = await createImageBitmap(ED);
        if (!aD) return cD;
        try {
          return function(DD, ED) {
            let [aD, cD, mD] = ED;
            const kD = (0, uD.g)(DD.width, DD.height),
              {
                canvas: TD
              } = kD;
            return kD.drawImage(DD, 0, 0), kD.globalCompositeOperation = "multiply", kD.fillStyle = `rgb(${aD}, ${cD}, ${mD})`, kD.fillRect(0, 0, TD.width, TD.height), kD.globalCompositeOperation = "destination-in", kD.drawImage(DD, 0, 0), TD
          }(cD, aD)
        } finally {
          cD.close()
        }
      })).then((DD => {
        mE.get(mD) === TD && kE.delete(mD), DD !== TD.image && (TD.image = DD, dD(!1))
      }), (ED => {
        console.warn(`[bloxd-wasm-client] text icon ${DD} did not load`, ED), mE.get(mD) === TD && (mE.delete(mD), CE(), kE.delete(mD), null !== TD.image && dD(!1))
      })), TD.image
    }(0, FD.c)(TE);
    const nE = new Set(cD.e),
      sE = 2e3,
      IE = 6e4;
    let uE, yE = sE,
      SE = -1 / 0;

    function CE() {
      const DD = performance.now();
      DD - SE > 2 * IE && (yE = sE), SE = DD, void 0 === uE && (uE = setTimeout((() => {
        uE = void 0;
        for (const DD of [VE, eE]) "failed" === DD.state && (DD.state = "unasked");
        dD(!1)
      }), yE), yE = Math.min(2 * yE, IE))
    }

    function FE() {
      (0, HD.f)().catch((() => {}))
    }

    function jE(DD) {
      return nE.has(DD) ? vE(`icon:${DD}`, (async () => {
        var ED, aD;
        return null !== (ED = null === (aD = (0, FD.h)()) || void 0 === aD ? void 0 : aD.textureUrl(DD)) && void 0 !== ED ? ED : (await (0, HD.d)()).ingameIconUrl(DD)
      })) : null
    }
    const VE = {
        state: "unasked",
        load: sD.f
      },
      eE = {
        state: "unasked",
        load: TD.f
      };

    function bE(DD) {
      return "unasked" === DD.state && (DD.state = "loading", DD.load().then((() => {
        DD.state = "in", dD(!1)
      }), (ED => {
        DD.state = "failed", CE(), console.warn("[bloxd-wasm-client] an item icon table did not load, so text icons that need it are blank until it does", ED)
      }))), "in" === DD.state
    }
    const WE = {
      get canSeeRealPlayerNames() {
        return yD.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return yD.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return YD
      },
      shownPlayerName: DD => (0, SD.f)(DD, hD.hiddenNames),
      translate: (DD, ED) => {
        const aD = "object" === typeof ED && null !== ED ? ED : void 0;
        return hD.translate(DD, (0, SD.i)(aD, hD.hiddenNames))
      },
      keyBindingText: DD => hD.keyBindingText(DD),
      socialBadge: DD => hD.socialBadge(DD, hD.hiddenNames),
      iconImage: function(DD, ED) {
        if (nE.has(DD)) return jE(DD);
        const cD = (0, nD.d)(DD),
          ID = void 0 === cD ? void 0 : (0, vD.itemTypeNameOf)(cD);
        if ("Gun" === ID) return null;
        const uD = (0, kD.e)(ID);
        if (uD) {
          if (!bE(eE)) return null;
          const cD = (0, TD.b)(DD);
          if (void 0 !== cD && !cD.pane) return function(DD, ED) {
            const cD = Math.min(256, Math.max(1, Math.round(ED)));
            return vE(`block:${cD}|${DD}`, (async () => {
              const {
                wasmIconQueries: ED
              } = await Promise.all([aD.e(103), aD.e(264)]).then((() => aD(45201))), mD = await ED.blockIcon({
                name: DD,
                size: cD,
                lineWidth: 1
              });
              if ("" === mD) throw new Error("the page's item tables or the block atlas did not load");
              return mD
            }))
          }(DD, ED)
        }
        if (!bE(VE)) return null;
        const yD = (0, sD.b)(DD);
        if (uD && void 0 === yD) return null;
        const SD = void 0 !== cD && "GrayscaleArmour" === (0, vD.itemTypeOf)(cD) || Object.hasOwn(mD.d, DD),
          CD = null !== yD && void 0 !== yD ? yD : DD;
        return vE(`item:${CD}`, (async () => {
          var DD, ED;
          const aD = (0, FD.h)(),
            cD = await (0, HD.f)();
          return null !== (DD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.textureUrl(CD)) && void 0 !== ED ? ED : cD.itemSpriteUrl(CD)) && void 0 !== DD ? DD : cD.notFoundUrl()
        }), SD ? (0, mD.f)(DD) : void 0)
      },
      effectImage: jE,
      rankIcon: function(DD) {
        const ED = xD.get(DD);
        if (ED) return ED;
        const aD = (0, oD.r)(DD);
        return aD ? (xD.set(DD, aD), aD) : ((0, oD.k)() ? zD.has(DD) || (zD.add(DD), console.warn(`[bloxd-wasm-client] unknown rank icon "${DD}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : iD = !0, null)
      },
      isItemName: DD => void 0 !== (0, nD.d)(DD),
      glyphsShown: DD => {
        DE.loadFor(DD)
      },
      boardDrawn: (DD, ED) => {
        ! function(DD, ED, aD) {
          for (const cD of ND) aD.drawsWithout(cD, DD) && GD.add(cD);
          !ED || KD || tD.has(DD) || (tD.add(DD), tD.size > 64 && (tD.clear(), KD = !0))
        }(DD, ED, DE)
      }
    }
  },
  42479: (DD, ED, aD) => {
    function cD() {
      return aD(42483)
    }

    function mD() {
      return aD(42487)
    }

    function kD(DD) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
    }
    aD.d(ED, {
      d: () => kD,
      e: () => cD,
      h: () => mD
    })
  },
  42379: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42386: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => UE,
      d: () => JE,
      h: () => oE
    });
    var cD = aD(42448),
      mD = aD(8439),
      kD = aD(2381),
      TD = aD(42388);
    const vD = 32;

    function nD(DD) {
      return Array.from(DD).length
    }

    function sD(DD) {
      const ED = [""];
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        cD = "";
      const mD = () => {
        ED.push(""), aD = 0, cD = ""
      };
      for (const kD of DD.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(kD)) mD();
        else if (/^\s+$/.test(kD)) cD += kD;
      else if (kD.length > 0) {
        const DD = Array.from(kD);
        aD > 0 && aD + cD.length + DD.length > vD && mD(), ED[ED.length - 1] += cD, aD += cD.length, cD = "";
        for (const cD of DD) aD >= vD && mD(), ED[ED.length - 1] += cD, aD++
      }
      return ED[ED.length - 1] += cD, ED
    }
    var ID = aD(409),
      uD = aD(442),
      yD = aD(2952),
      SD = aD(2943),
      CD = aD(42392);
    const FD = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      jD = 41;

    function VD(DD) {
      return (0, yD.o)(DD.size, DD.face)
    }

    function eD(DD) {
      return "object" === typeof DD && null !== DD
    }

    function bD(DD, ED) {
      const aD = "number" === typeof DD ? DD : "string" === typeof DD ? Number(DD.replace("px", "")) : NaN;
      return Number.isFinite(aD) && aD > 0 ? aD : ED
    }

    function WD(DD) {
      return eD(DD) ? DD : void 0
    }

    function wD(DD) {
      const ED = "number" === typeof DD ? ID.y[DD] : DD;
      return "string" === typeof ED && Object.hasOwn(ID.n, ED) ? ID.n[ED] : void 0
    }

    function MD(DD, ED) {
      return "string" === typeof DD ? DD : eD(DD) ? "string" === typeof DD.translationKey ? ED.translate(DD.translationKey, DD.params).map((DD => "string" === typeof DD ? DD : DD.icon)).join("") : "string" === typeof DD.entityName ? ED.shownPlayerName(DD.entityName) : "" : void 0 === DD || null === DD ? "" : String(DD)
    }

    function AD(DD, ED, aD, cD) {
      if (!Array.isArray(DD)) return [];
      const mD = [];
      for (const ID of DD) {
        var kD, TD, vD, nD, sD;
        if (eD(ID) && "chatTag" in ID) {
          mD.push({
            kind: "rank",
            rank: ID
          });
          continue
        }
        if (eD(ID) && "icon" in ID && !("mainRGB" in ID)) {
          const DD = WD(ID.style);
          mD.push({
            kind: "icon",
            icon: String(ID.icon),
            size: bD(null === DD || void 0 === DD ? void 0 : DD.fontSize, FD.DEFAULT_FONT_SIZE),
            colour: (0, uD.rc)(DD),
            opacity: (0, yD.h)(null === DD || void 0 === DD ? void 0 : DD.opacity)
          });
          continue
        }
        if (eD(ID) && (0, uD.Lb)(ID)) {
          const DD = ID;
          mD.push({
            kind: "bar",
            bar: DD,
            ...(0, yD.y)(DD, ED)
          });
          continue
        }
        let DD, SD;
        eD(ID) && (0, uD.Hb)(ID) ? (DD = aD.keyBindingText(String(ID.action)), SD = WD(ID.style)) : eD(ID) && "str" in ID ? (DD = ID.str, SD = WD(ID.style)) : (DD = ID, SD = eD(ID) && "entityName" in ID ? {
          color: (0, uD.rc)(WD(ID.style))
        } : void 0);
        const CD = bD(null === (kD = SD) || void 0 === kD ? void 0 : kD.fontSize, ED),
          jD = null !== (TD = (0, uD.rc)(SD)) && void 0 !== TD ? TD : cD,
          VD = {
            fontWeight: null === (vD = SD) || void 0 === vD ? void 0 : vD.fontWeight,
            fontStyle: null === (nD = SD) || void 0 === nD ? void 0 : nD.fontStyle
          },
          wD = (0, yD.h)(null === (sD = SD) || void 0 === sD ? void 0 : sD.opacity);
        if (eD(DD) && "string" === typeof DD.translationKey) {
          const ED = aD.translate(DD.translationKey, DD.params);
          if (ED.some((DD => "string" !== typeof DD))) {
            for (const DD of ED) mD.push("string" === typeof DD ? {
              kind: "text",
              text: DD,
              size: CD,
              colour: jD,
              face: VD,
              opacity: wD
            } : {
              kind: "icon",
              icon: DD.icon,
              size: CD,
              opacity: wD
            });
            continue
          }
        }
        mD.push({
          kind: "text",
          text: MD(DD, aD),
          size: CD,
          colour: jD,
          face: VD,
          opacity: wD
        })
      }
      return mD
    }

    function PD(DD) {
      return void 0 !== DD && "rank" !== DD.kind
    }

    function ND(DD, ED) {
      const aD = PD(DD),
        cD = PD(ED);
      return void 0 === DD && !cD || !aD && void 0 === ED ? 0 : aD !== cD ? .5 * FD.HORIZONTAL_PADDING : 0
    }

    function GD(DD) {
      return "bar" === DD.kind ? DD.height : "rank" === DD.kind ? FD.DEFAULT_FONT_SIZE : DD.size
    }

    function tD(DD, ED, aD) {
      return "icon" === DD.kind ? DD.size : "bar" === DD.kind ? DD.width : "rank" === DD.kind ? DD.rank.icon === ID.p ? SD.d + FD.HORIZONTAL_PADDING : function(DD, ED) {
        const aD = ED.rankIcon(DD.rank.icon);
        return aD ? jD * (aD.width / aD.height) : jD
      }(DD, aD) + FD.HORIZONTAL_PADDING : (aD.glyphsShown(DD.text), ED.font = VD(DD), ED.measureText(DD.text).width)
    }

    function KD(DD, ED, aD) {
      if (0 === DD.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let cD = 0;
      for (const TD of DD) cD = Math.max(cD, GD(TD));
      const mD = [];
      let kD = ND(void 0, DD[0]);
      for (let TD = 0; TD < DD.length; TD++) {
        const cD = kD;
        kD += tD(DD[TD], ED, aD), kD += ND(DD[TD], DD[TD + 1]), mD.push({
          x: cD,
          width: kD - cD
        })
      }
      return {
        width: kD,
        height: cD + FD.VERTICAL_PADDING,
        sizes: mD
      }
    }

    function HD(DD, ED, aD, cD, mD, kD, TD) {
      ED += ND(void 0, DD[0]);
      for (let vD = 0; vD < DD.length; vD++) {
        const nD = QD(DD[vD], ED, aD, cD, mD, kD, TD);
        ED += 0 === nD ? 0 : nD + ND(DD[vD], DD[vD + 1])
      }
    }

    function QD(DD, ED, aD, cD, mD, kD, TD, vD) {
      var nD;
      if ("icon" === DD.kind) {
        var sD;
        const cD = aD + FD.VERTICAL_PADDING / 2,
          vD = null !== (sD = DD.opacity) && void 0 !== sD ? sD : 1,
          nD = (0, CD.h)(DD.icon);
        var uD;
        if (nD) return JD(nD, ED, cD, DD.size, null !== (uD = DD.colour) && void 0 !== uD ? uD : "white", vD, mD), DD.size;
        if ((0, CD.n)(DD.icon, kD.isItemName)) {
          const aD = kD.rankIcon(DD.icon);
          var eD;
          if (aD) JD(aD, ED, cD, DD.size, null !== (eD = DD.colour) && void 0 !== eD ? eD : "white", vD, mD);
          return DD.size
        }
        const ID = kD.iconImage(DD.icon, DD.size);
        return ID && TD.push({
          image: ID,
          x: ED,
          y: cD,
          size: DD.size,
          opacity: vD
        }), DD.size
      }
      if ("bar" === DD.kind) return (0, yD.s)(mD, DD.bar, {
        x: ED,
        y: aD + (cD - DD.height) / 2,
        width: DD.width,
        height: DD.height
      }), DD.width;
      if ("rank" === DD.kind) {
        const TD = null !== vD && void 0 !== vD ? vD : tD(DD, mD, kD);
        return function(DD, ED, aD, cD, mD, kD, TD) {
          var vD, nD;
          const {
            rank: sD
          } = DD;
          if (sD.icon === ID.p) return void(0, SD.f)(kD, ED, aD, cD, mD, ((DD, ED, aD, cD, mD, TD) => {
            RD(kD, DD, ED, aD, cD, mD, TD)
          }));
          kD.fillStyle = sD.mainRGB, kD.fillRect(ED, aD, cD, mD);
          const uD = TD.rankIcon(sD.icon);
          if (!uD) return;
          const yD = jD / uD.height,
            CD = ED + (cD - uD.width * yD) / 2,
            FD = aD + (mD - jD) / 2;
          RD(kD, new Path2D(uD.path), CD, FD, yD, (null === (vD = sD.nameTag) || void 0 === vD ? void 0 : vD.iconRGB) || "white", (null === (nD = sD.nameTag) || void 0 === nD ? void 0 : nD.iconShadowRGB) || "black")
        }(DD, ED, aD, TD, cD, mD, kD), TD
      }
      if (0 === DD.text.length) return 0;
      const bD = VD(DD);
      mD.font = bD;
      const WD = null !== vD && void 0 !== vD ? vD : mD.measureText(DD.text).width;
      return (0, yD.C)(mD, null !== (nD = DD.opacity) && void 0 !== nD ? nD : 1, (() => {
        var kD;
        ! function(DD, ED, aD, cD, mD, kD) {
          const TD = FD.TEXT_SHADOW_WIDTH;
          kD.font = cD, kD.fillStyle = "black";
          for (const vD of [-1, 1])
            for (const cD of [-1, 1]) kD.fillText(DD, ED + TD * vD, aD + TD * cD);
          kD.fillStyle = mD, kD.fillText(DD, ED, aD)
        }(DD.text, ED, rD(aD, cD), bD, null !== (kD = DD.colour) && void 0 !== kD ? kD : "white", mD)
      })), WD
    }

    function rD(DD, ED) {
      return DD + ED - FD.VERTICAL_PADDING + 5
    }

    function qD(DD, ED, aD, cD) {
      const mD = rD(ED, aD);
      let kD = ED + aD;
      for (const TD of DD) "text" === TD.kind && TD.text.length > 0 && (cD.font = VD(TD), kD = Math.max(kD, mD + Math.ceil(cD.measureText(TD.text).actualBoundingBoxDescent) + FD.TEXT_SHADOW_WIDTH + 1));
      return kD
    }

    function BD(DD, ED) {
      for (const {
          image: aD,
          x: cD,
          y: mD,
          size: kD,
          opacity: TD
        }
        of DD) ED.imageSmoothingEnabled = !1, (0, yD.C)(ED, TD, (() => {
        ED.drawImage(aD, cD, mD, kD, kD)
      }))
    }

    function JD(DD, ED, aD, cD, mD, kD, TD) {
      const vD = cD / Math.max(DD.width, DD.height);
      (0, yD.C)(TD, kD, (() => {
        RD(TD, new Path2D(DD.path), ED + (cD - DD.width * vD) / 2, aD + (cD - DD.height * vD) / 2, vD, mD, "black")
      }))
    }

    function RD(DD, ED, aD, cD, mD, kD, TD) {
      const vD = FD.TEXT_SHADOW_WIDTH;
      for (const nD of [-1, 1])
        for (const kD of [-1, 1]) XD(DD, ED, aD + vD * nD, cD + vD * kD, mD, TD);
      XD(DD, ED, aD, cD, mD, kD)
    }

    function XD(DD, ED, aD, cD, mD, kD) {
      DD.save(), DD.translate(aD, cD), DD.scale(mD, mD), DD.fillStyle = kD, DD.fill(ED), DD.restore()
    }

    function oD(DD, ED, aD) {
      const cD = "object" === typeof DD && null !== DD ? DD : {},
        mD = function(DD, ED, aD) {
          if (!Array.isArray(DD) || 0 === DD.length) return [];
          const cD = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const kD of AD(DD, FD.DEFAULT_FONT_SIZE, aD)) {
            if ("text" !== kD.kind) {
              cD[cD.length - 1].items.push({
                content: kD,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === kD.text.length) continue;
            const DD = cD[cD.length - 1].items.reduce(((DD, ED) => DD + ("text" === ED.content.kind ? nD(ED.content.text) : ED.chars)), 0);
            sD(kD.text, DD).forEach(((DD, ED) => {
              ED > 0 && cD.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), DD.length > 0 && cD[cD.length - 1].items.push({
                content: {
                  ...kD,
                  text: DD
                },
                chars: DD.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let mD = FD.VERTICAL_PADDING / 2;
          for (const kD of cD) {
            if (0 === kD.items.length) continue;
            const {
              width: DD,
              height: cD,
              sizes: TD
            } = KD(kD.items.map((DD => DD.content)), ED, aD);
            kD.items.forEach(((DD, ED) => {
              DD.size = TD[ED]
            })), kD.width = DD, kD.height = cD, kD.y = mD, mD += cD + FD.LINE_SPACING
          }
          return cD
        }(cD.content, ED, aD);
      let kD = 0,
        TD = FD.VERTICAL_PADDING,
        vD = 0;
      for (const nD of mD) {
        kD = Math.max(kD, nD.width + 2 * FD.HORIZONTAL_PADDING), TD += nD.height + FD.LINE_SPACING;
        for (const DD of nD.items) vD += DD.chars
      }
      const ID = "string" === typeof cD.backgroundColor ? cD.backgroundColor : "#22283b";
      return {
        width: kD,
        height: TD,
        chars: vD,
        draw: (DD, ED) => {
          const cD = [];
          if (DD.fillStyle = ID, DD.fillRect(0, 0, kD, TD), null === ED)
            for (const kD of mD) kD.items.length > 0 && HD(kD.items.map((DD => DD.content)), 0, kD.y, kD.height, DD, aD, cD);
          else {
            let kD = 0;
            for (const TD of mD)
              for (const mD of TD.items) {
                if (kD >= ED) break;
                QD("text" === mD.content.kind ? {
                  ...mD.content,
                  text: mD.content.text.substring(0, ED - kD)
                } : mD.content, mD.size.x, TD.y, TD.height, DD, aD, cD, mD.size.width), kD += mD.chars
              }
          }
          BD(cD, DD)
        }
      }
    }
    const LD = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function xD(DD, ED) {
      const aD = null === DD || void 0 === DD ? void 0 : DD.foregroundColour;
      if ("string" === typeof aD) return aD;
      const cD = [...Array.isArray(aD) && aD.length > 0 ? aD : LD].sort(((DD, ED) => DD.healthFraction - ED.healthFraction)),
        mD = cD.find((DD => ED <= DD.healthFraction));
      return (null !== mD && void 0 !== mD ? mD : cD[cD.length - 1]).colour
    }

    function iD(DD, ED) {
      const aD = ["#000000", "#ffffff"].map((aD => (ED.fillStyle = aD, ED.fillStyle = DD, ED.fillStyle)));
      return aD[0] === aD[1] && /^#[0-9a-f]{6}$/.test(aD[0]) ? parseInt(`${aD[0].slice(1)}ff`, 16) : null
    }

    function zD(DD) {
      return "number" === typeof DD ? Math.max(0, Math.min(1, DD)) : null
    }
    const fD = '],"health":';
    var lD = aD(8619),
      hD = aD(1574),
      YD = aD(2961);
    const UD = "#22283b",
      pD = "#1a1e2d",
      gD = 10,
      ZD = 3,
      OD = 3;
    var dD = aD(2835),
      DE = aD(42402);
    const EE = 64,
      aE = 69;

    function cE(DD) {
      return "object" !== typeof DD || null === DD || Array.isArray(DD) ? void 0 : DD
    }
    const mE = new Set(lD.e);

    function kE(DD, ED) {
      return "string" === typeof DD ? bD(DD, ED) : ED
    }

    function TE(DD) {
      return kE(DD.width, ZD)
    }

    function vE(DD, ED) {
      var aD;
      const cD = null !== (aD = DD.applyTo) && void 0 !== aD ? aD : "both";
      return "both" === cD || cD === ED
    }

    function nE(DD) {
      const ED = TE(DD);
      return "glow" === DD.style ? ED * OD : Math.ceil(ED / 2) + 1
    }

    function sE(DD, ED, aD) {
      var cD, mD;
      const kD = null !== (cD = cE(DD.info)) && void 0 !== cD ? cD : {},
        TD = "string" === typeof DD.name ? DD.name : "",
        vD = kD.subtitle;
      if (Array.isArray(kD.content) && 0 === kD.content.length && !(Array.isArray(vD) && vD.length > 0)) return null;
      const nD = "number" === typeof DD.hideNameSeed ? DD.hideNameSeed : null,
        sD = "" === TD || !0 === DD.mesh ? TD : (0, hD.e)(TD, !aD.canSeeRealPlayerNames, nD);
      if (!sD && !kD.content) return null;
      const uD = "string" === typeof DD.colour ? DD.colour : "default",
        SD = Object.hasOwn(ID.u, uD) ? ID.u[uD] : void 0,
        CD = kD.content ? AD(kD.content, FD.DEFAULT_FONT_SIZE, aD, SD) : [{
          kind: "text",
          text: sD,
          size: FD.DEFAULT_FONT_SIZE,
          colour: SD
        }],
        jD = [],
        VD = "boolean" === typeof DD.player ? DD.player : Array.isArray(DD.ranks),
        eD = VD ? (0, DE.h)(kD.backgroundColor) : null;
      eD && jD.push({
        kind: "rank",
        rank: eD
      });
      for (const ID of Array.isArray(DD.ranks) ? DD.ranks : []) {
        const DD = wD(ID);
        null !== DD && void 0 !== DD && DD.nameTag && DD.visible && jD.push({
          kind: "rank",
          rank: DD
        })
      }
      jD.push(...CD);
      const bD = VD && "" !== TD ? aD.socialBadge(TD) : null;
      null !== bD && jD.push({
        kind: "rank",
        rank: dD.h[bD]
      }), "number" === typeof DD.Pv && jD.push({
        kind: "text",
        text: ` ${DD.Pv}m`,
        size: FD.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const WD = vD ? AD(vD, FD.DEFAULT_SUBTITLE_FONT_SIZE, aD) : null,
        MD = cE(kD.healthbar),
        PD = cE(kD.border),
        ND = Array.isArray(DD.effects) ? DD.effects.filter((DD => "string" === typeof DD && mE.has(DD))) : [],
        GD = KD(jD, ED, aD),
        tD = KD(null !== WD && void 0 !== WD ? WD : [], ED, aD),
        QD = {
          width: FD.EFFECT_ICON_SIZE * ND.length,
          height: ND.length > 0 ? FD.EFFECT_ICON_SIZE : 0
        },
        rD = PD && vE(PD, "nametag") ? nE(PD) : 0,
        JD = kE(null === MD || void 0 === MD ? void 0 : MD.height, gD),
        RD = PD && vE(PD, "healthbar") ? nE(PD) : 0,
        XD = "never" === (null !== (mD = null === MD || void 0 === MD ? void 0 : MD.display) && void 0 !== mD ? mD : "onDamage") ? 0 : JD + RD,
        oD = Math.max(QD.height, rD),
        LD = Math.max(FD.VERTICAL_PADDING, XD, rD);
      let zD = Math.max(GD.width, tD.width, QD.width);
      if (PD) {
        const DD = nE(PD) + FD.HORIZONTAL_PADDING / 2;
        zD = Math.max(zD, Math.max(GD.width, tD.width) + FD.HORIZONTAL_PADDING + 2 * DD)
      }
      const fD = GD.height + tD.height + oD + LD,
        lD = GD.width + FD.HORIZONTAL_PADDING,
        ZD = tD.width + FD.HORIZONTAL_PADDING,
        sE = Math.max(lD, ZD),
        IE = (zD - sE) / 2,
        uE = Math.max(QD.height, rD),
        yE = {
          y: fD - JD - RD,
          height: JD
        },
        SE = DD => ({
          filled: Math.round(sE * DD),
          fill: xD(MD, DD),
          back: null === MD || void 0 === MD ? void 0 : MD.backgroundColour
        });
      let CE = !1;
      const FE = DD => (CE &&= null !== DD, DD),
        jE = {
          ...aD,
          iconImage: (DD, ED) => FE(aD.iconImage(DD, ED)),
          effectImage: DD => FE(aD.effectImage(DD))
        };
      let VE = null;
      return {
        width: zD,
        height: fD,
        draw: (DD, ED) => {
          CE = !0;
          const aD = [],
            cD = {
              x: IE,
              y: uE,
              width: sE,
              height: GD.height
            };
          if ((0, yD.u)(DD, kD.backgroundColor, cD, UD), HD(jD, (zD - lD) / 2 + FD.HORIZONTAL_PADDING / 2, uE, GD.height, DD, jE, aD), WD) {
            const ED = uE + GD.height,
              cD = {
                x: IE,
                y: ED,
                width: sE,
                height: tD.height
              };
            (0, yD.u)(DD, kD.subtitleBackgroundColor, cD, pD), HD(WD, (zD - ZD) / 2 + FD.HORIZONTAL_PADDING / 2, ED, tD.height, DD, jE, aD)
          }
          let mD = null;
          if (null !== ED) {
            const {
              filled: aD,
              fill: cD,
              back: kD
            } = SE(ED);
            kD && (DD.fillStyle = kD, DD.fillRect(IE, yE.y, sE, yE.height)), DD.fillStyle = cD, DD.fillRect(IE, yE.y, aD, yE.height), mD = {
              x: IE,
              y: yE.y,
              width: sE,
              height: yE.height
            }
          }
          if (PD) {
            const ED = [];
            vE(PD, "nametag") && ED.push({
              x: IE,
              y: uE,
              width: sE,
              height: GD.height + (WD ? tD.height : 0)
            }), mD && vE(PD, "healthbar") && ED.push(mD), ED.length > 0 && function(DD, ED, aD) {
              const cD = TE(ED),
                mD = cD / 2,
                kD = DD => DD.width > 0 && DD.height > 0,
                TD = aD.map((DD => ({
                  x: DD.x + mD,
                  y: DD.y + mD,
                  width: DD.width - cD,
                  height: DD.height - cD
                }))).filter(kD);
              if (0 === TD.length) return;
              const vD = ED => {
                const aD = ED.filter(kD);
                if (0 !== aD.length) {
                  DD.beginPath();
                  for (const ED of aD) DD.rect(ED.x, ED.y, ED.width, ED.height);
                  DD.stroke()
                }
              };
              if (DD.save(), (0, yD.z)(DD, "strokeStyle", (0, yD.k)(DD, ED.colour, (0, yD.g)(TD), "black"), "black"), DD.lineWidth = cD, DD.lineJoin = "round", "glow" === ED.style) {
                var nD;
                (0, yD.z)(DD, "shadowColor", null !== (nD = (0, YD.g)(ED.colour)) && void 0 !== nD ? nD : "black", "black"), DD.shadowBlur = cD * OD, vD(TD), vD(TD)
              } else if ("double" === ED.style) {
                vD(TD);
                const DD = cD + 2;
                vD(TD.map((ED => ({
                  x: ED.x + DD,
                  y: ED.y + DD,
                  width: ED.width - 2 * DD,
                  height: ED.height - 2 * DD
                }))))
              } else vD(TD);
              DD.restore()
            }(DD, PD, ED)
          }
          BD(aD, DD);
          for (let kD = 0; kD < ND.length; kD++) {
            const ED = jE.effectImage(ND[kD]);
            ED && (DD.imageSmoothingEnabled = !1, DD.drawImage(ED, 5 + aE * kD, 5, EE, EE))
          }
        },
        bar: (DD, ED) => {
          const {
            y: aD
          } = yE, cD = Math.round(IE);
          if (!CE || PD || "never" === (null === MD || void 0 === MD ? void 0 : MD.display) || Math.abs(cD - IE) > 1e-6 || !Number.isInteger(aD) || !Number.isInteger(fD)) return null;
          if (JD <= 0 || cD > 0 || cD + sE < Math.ceil(zD)) return null;
          if (VE ??= Math.max(qD(jD, uE, GD.height, ED), qD(null !== WD && void 0 !== WD ? WD : [], uE + GD.height, tD.height, ED)), !(VE <= aD)) return null;
          const mD = {
            top: aD,
            rows: JD
          };
          if (null === DD) return {
            ...mD,
            split: 0,
            fill: 0,
            back: 0
          };
          const kD = SE(DD),
            TD = iD(kD.fill, ED),
            vD = kD.back ? iD(kD.back, ED) : 0;
          return null === TD || null === vD ? null : {
            ...mD,
            split: Math.max(0, cD + kD.filled),
            fill: TD,
            back: vD
          }
        }
      }
    }
    var IE = aD(715);

    function uE(DD) {
      const ED = /(\d*\.?\d+)px/.exec(DD);
      return ED ? Number(ED[1]) : null
    }

    function yE(DD) {
      return DD.split(/[\s,]+/).pop()
    }
    let SE = !1;
    const CE = {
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
        drawText: function(DD, ED, aD, cD, mD, kD) {
          if (mD <= 0 || kD <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: TD,
            scale: vD
          } = this.setFont(DD);
          if (1 !== vD) {
            DD.save();
            try {
              return DD.scale(vD, vD), {
                height: this.drawLines(DD, ED, aD / vD, cD / vD, mD / vD, kD / vD, TD).height * vD
              }
            } finally {
              DD.restore()
            }
          }
          return this.drawLines(DD, ED, aD, cD, mD, kD, TD)
        },
        setFont: function(DD) {
          const {
            fontStyle: ED,
            fontVariant: cD,
            fontWeight: mD,
            fontSize: kD,
            font: TD
          } = this, vD = [ED, cD, mD, `${kD}px`, TD].filter(Boolean).join(" "), nD = [
            [mD, `${kD}px`, yE(TD)].filter(Boolean).join(" "), `${kD}px sans-serif`
          ], sD = DD.font, ID = function(DD, ED, aD) {
            for (const cD of ED) {
              DD.font = cD;
              const ED = uE(DD.font),
                mD = yE(cD);
              if (null !== ED && Math.abs(ED - aD) <= .5 && DD.font.toLowerCase().includes(mD.toLowerCase())) return cD
            }
            return null
          }(DD, [vD, ...nD], kD);
          ID !== vD && function(DD, ED, cD) {
            SE || (SE = !0, Promise.resolve().then((() => aD(1665))).then((aD => {
              let {
                jW: mD
              } = aD;
              mD(new Error("A canvas didn't take canvasTxt's font"), {
                font: DD,
                Dy: ED,
                drawnWith: null !== cD && void 0 !== cD ? cD : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(vD, sD, ID);
          const uD = uE(DD.font);
          return null === ID && null !== uD && uD > 0 ? {
            contextPx: uD,
            scale: kD / uD
          } : {
            contextPx: kD,
            scale: 1
          }
        },
        shrinkToFit: function(DD, ED, aD, cD) {
          const {
            scale: mD
          } = this.setFont(DD), kD = ED => ED.split("\n").reduce(((ED, aD) => Math.max(ED, DD.measureText(aD).width * mD)), 0);
          if (kD((0, IE.K)(ED)) <= aD) return 1;
          const {
            text: TD,
            rows: vD,
            rowHeight: nD
          } = this.wrapLines(DD, ED, aD / mD), sD = TD.split("\n"), ID = DD => (DD + 1) * nD * mD, uD = DD => "" !== DD.trim(), yD = vD.findIndex(uD), SD = [...vD].reverse().findIndex(uD), CD = ID(vD.length - 2 * yD) > cD + .8 * this.fontSize, FD = ID(vD.length - 2 * SD - 2) > cD - .2 * this.fontSize;
          if (vD.length === sD.length || !CD && !FD) return 1;
          const jD = sD.map((DD => DD.trim()));
          return 1 === new Set(jD.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * aD / kD(TD), cD / ID(sD.length)))
        },
        drawLines: function(DD, ED, aD, cD, mD, kD, TD) {
          const vD = aD + mD,
            nD = cD + kD;
          let sD, ID = cD + kD / 2 + TD / 2;
          "right" === this.align ? (sD = vD, DD.textAlign = "right") : "left" === this.align ? (sD = aD, DD.textAlign = "left") : (sD = aD + mD / 2, DD.textAlign = "center");
          const {
            rows: uD,
            rowHeight: yD
          } = this.wrapLines(DD, ED, mD), SD = yD * (uD.length - 1), CD = SD / 2;
          let FD = cD;
          "top" === this.vAlign ? ID = cD + TD : "bottom" === this.vAlign ? (ID = nD - SD, FD = nD) : (FD = cD + kD / 2, ID -= CD), uD.forEach((ED => {
            ED = ED.trim(), DD.fillText(ED, sD, ID), ID += yD
          })), this.debug && (DD.lineWidth = 3, DD.strokeStyle = "#00909e", DD.strokeRect(aD, cD, mD, kD), DD.lineWidth = 2, DD.strokeStyle = "#f6d743", DD.beginPath(), DD.moveTo(sD, cD), DD.lineTo(sD, nD), DD.stroke(), DD.strokeStyle = "#ff6363", DD.beginPath(), DD.moveTo(aD, FD), DD.lineTo(vD, FD), DD.stroke());
          return {
            height: SD + yD
          }
        },
        wrapLines: function(DD, ED, aD) {
          for (const TD of ED) {
            DD.measureText(TD).width >= aD && (ED = ED.replace(TD, ""))
          }
          ED = (0, IE.K)(ED);
          const cD = [],
            mD = ED.split("\n"),
            kD = this.justify ? DD.measureText("\u200a").width : 0;
          return mD.forEach((ED => {
            let mD = DD.measureText(ED).width;
            if (mD <= aD) cD.push(ED);
            else {
              let TD = ED;
              const vD = aD;
              let nD, sD, ID;
              for (mD = DD.measureText(TD).width; mD > vD;) {
                for (nD = 0, sD = 0, ID = ""; sD < vD;) nD++, ID = TD.substr(0, nD), sD = DD.measureText(ID).width;
                nD--, ID = ID.substr(0, nD);
                const ED = nD;
                if (" " !== TD.substr(nD, 1)) {
                  for (;
                    " " !== TD.substr(nD, 1) && 0 !== nD;) nD--;
                  0 === nD && (nD = ED), ID = TD.substr(0, nD)
                }
                ID = this.justify ? this.justifyLine(DD, ID, kD, "\u200a", aD) : ID, TD = TD.substr(nD), mD = DD.measureText(TD).width, cD.push(ID)
              }
              mD > 0 && cD.push(TD)
            }
          })), {
            text: ED,
            rows: cD,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(DD, ED)
          }
        },
        getTextHeight: function(DD, ED) {
          const aD = DD.textBaseline;
          DD.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: cD
          } = DD.measureText(ED);
          return DD.textBaseline = aD, cD
        },
        justifyLine: function(DD, ED, aD, cD, mD) {
          const kD = ED.trim(),
            TD = DD.measureText(kD).width,
            vD = kD.split(/\s+/).length - 1,
            nD = Math.floor((mD - TD) / aD);
          if (vD <= 0 || nD <= 0) return kD;
          const sD = Math.floor(nD / vD);
          let ID = nD - vD * sD,
            uD = [];
          for (let yD = 0; yD < sD; yD++) uD.push(cD);
          uD = uD.join("");
          return kD.replace(/\s+/g, (DD => {
            const ED = ID > 0 ? uD + cD : uD;
            return ID--, DD + ED
          }))
        }
      },
      FE = 256,
      jE = 1024,
      VE = {
        width: 1,
        height: 7 / 8
      };
    var eE = aD(8445);
    const bE = {
      leaderboard: ""
    };
    var WE = aD(42456),
      wE = aD(42379);
    const ME = 2048,
      AE = 256,
      PE = 10,
      NE = 4,
      GE = 65536,
      tE = new TextDecoder;
    let KE = WE.s,
      HE = -1;
    const QE = new Map,
      rE = new Map;
    let qE = 0;
    const BE = new TextEncoder;

    function JE(DD, ED) {
      const aD = BE.encode(JSON.stringify(ED)),
        cD = new Uint8Array(aD.length + 1);
      return cD[0] = DD, cD.set(aD, 1), cD
    }
    const RE = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Pv: null,
        hideNameSeed: null
      },
      XE = [JE(wE.b.Nametag, RE), JE(wE.b.Nametag, {
        ...RE,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), JE(wE.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...cD.e.map(((DD, ED) => JE(wE.b.Board, {
        shared: {
          text: "Ag",
          textSize: ED
        },
        w: 0,
        h: 0
      })))];

    function oE(DD) {
      WE.i.load().then((() => {
        if (DD()) return;
        const ED = "undefined" === typeof document ? (0, TD.g)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        ED && function(DD) {
          const ED = XE.map((ED => UE(ED, DD)));
          ZE(XE[0], pE())
        }(ED.canvas)
      }))
    }
    let LE = WE.z;

    function xE() {
      QE.clear(), rE.clear()
    }

    function iE(DD, ED) {
      const aD = DD.get(ED);
      return void 0 !== aD && (DD.delete(ED), DD.set(ED, aD)), aD
    }

    function zE(DD, ED, aD) {
      DD.set(ED, aD), DD.size > AE && DD.delete(DD.keys().next().value)
    }

    function fE(DD, ED) {
      const {
        rest: aD,
        health: cD
      } = function(DD) {
        const ED = DD.lastIndexOf(fD) + fD.length,
          aD = DD.indexOf(",", ED),
          cD = DD.slice(ED, aD),
          mD = "null" === cD ? null : Number(cD);
        return ED < fD.length || aD < 0 || Number.isNaN(mD) ? {
          rest: DD,
          health: zD(JSON.parse(DD).health)
        } : {
          rest: DD.slice(0, ED) + DD.slice(aD),
          health: zD(mD)
        }
      }(DD);
      let mD = iE(QE, aD);
      return void 0 === mD && (mD = sE(JSON.parse(DD), ED, KE), zE(QE, aD, mD)), {
        layout: mD,
        health: cD
      }
    }

    function lE(DD, ED, aD) {
      if (DD === wE.b.Nametag) {
        const {
          layout: DD,
          health: cD
        } = fE(ED, aD);
        return DD && {
          width: DD.width,
          height: DD.height,
          draw: ED => {
            DD.draw(ED, cD)
          }
        }
      }
      if (DD === wE.b.MultilineText) {
        var mD;
        const DD = JSON.parse(ED),
          cD = JSON.stringify(null !== (mD = DD.box) && void 0 !== mD ? mD : null),
          kD = "number" === typeof DD.shown ? DD.shown : null;
        let TD = iE(rE, cD);
        void 0 === TD && (TD = oD(DD.box, aD, KE), zE(rE, cD, TD));
        const vD = null === kD ? null : Math.min(Math.max(0, Math.floor(kD)), TD.chars),
          nD = TD;
        return {
          width: nD.width,
          height: nD.height,
          draw: DD => {
            nD.draw(DD, vD)
          }
        }
      }
      if (DD === wE.b.Board) return function(DD, ED) {
        var aD;
        if (!ED.canSeePlayerWrittenText) return null;
        const {
          shared: mD,
          w: kD = 0,
          h: TD = 0
        } = DD, vD = !kD;
        let nD;
        if (vD) {
          var sD, ID;
          nD = null !== (sD = null === mD || void 0 === mD || null === (ID = mD.text) || void 0 === ID ? void 0 : ID.toString()) && void 0 !== sD ? sD : ""
        } else {
          if ("string" !== typeof(null === mD || void 0 === mD ? void 0 : mD.text)) return null;
          nD = mD.text
        }
        if ("" === nD.trim()) return null;
        const uD = null !== (aD = null === mD || void 0 === mD ? void 0 : mD.textSize) && void 0 !== aD ? aD : 0,
          yD = cD.e[uD].ingameFontSize;
        let SD = VE,
          CD = FE;
        vD || (nD = (0, cD.r)(nD, uD, kD, TD), SD = (0, cD.A)(kD, TD), CD = Math.min(FE, jE / Math.max(SD.width, SD.height)));
        const FD = Math.round(CD * SD.width),
          jD = Math.round(CD * SD.height),
          VD = CD / FE;
        return {
          width: FD,
          height: jD,
          draw: DD => {
            CE.fontSize = yD * VD, CE.fontWeight = "bold", CE.font = "'Jetbrains Mono', monospace";
            const ED = vD ? 1 : CE.shrinkToFit(DD, nD, FD, jD),
              aD = VD * ED;
            CE.fontSize = yD * aD, CE.drawText(DD, nD, 0, (-10 - 7 * uD) * aD, FD, jD)
          }
        }
      }(JSON.parse(ED), KE);
      if (DD === wE.b.Leaderboard) return function(DD, ED, aD) {
        var cD;
        const mD = (0, eE.m)(DD.opts, bE),
          kD = (0, eE.e)(mD, aD),
          TD = {
            top: (0, eE.i)(mD, (0, eE.n)(DD.top)),
            around: null !== (cD = DD.around) && void 0 !== cD ? cD : null,
            showPlayerText: ED.canSeePlayerWrittenText,
            localPlayerDbId: ED.localPlayerDbId
          };
        return {
          width: kD.pixelWidth,
          height: kD.pixelHeight,
          draw: DD => {
            const {
              a: ED,
              d: aD
            } = DD.getTransform();
            (0, eE.d)(DD, Math.round(kD.pixelWidth * ED), Math.round(kD.pixelHeight * aD), kD, mD, TD)
          }
        }
      }(JSON.parse(ED), KE, ME);
      throw new Error(`unknown text plane kind ${DD}`)
    }

    function hE(DD, ED) {
      qE < PE && (qE++, console.warn(`[bloxd-wasm-client] ${DD}`, ED))
    }
    const YE = 2 ** Math.floor(Math.log2(ME));

    function UE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (DD.length < 2) return [0, 0];
        const nD = (0, TD.c)(ED);
        if (!nD) return [0, 0];
        const sD = LE();
        sD !== HE && (HE = sD, xE());
        const [ID] = DD, uD = tE.decode(DD.subarray(1));
        ID !== wE.b.Board && ID !== wE.b.Leaderboard || (KE.boardDrawn(uD, ID === wE.b.Leaderboard), KE.canSeePlayerWrittenText && KE.glyphsShown(uD));
        const yD = ID === wE.b.Leaderboard && (0, kD.n)("boards") ? performance.now() : null;
        let SD;
        nD.save();
        try {
          SD = lE(ID, uD, nD)
        } finally {
          nD.restore()
        }
        if (null === SD || !(SD.width > 0 && SD.height > 0)) return [0, 0];
        const CD = Math.min(1, ME / SD.width, ME / SD.height),
          FD = DD => cD ? function(DD) {
            const ED = 2 ** Math.ceil(Math.log2(DD));
            return Math.min(YE, ED - DD > DD - ED / 2 ? ED / 2 : ED)
          }(DD) : Math.min(ME, Math.ceil(DD * CD)),
          [jD, VD] = [FD(SD.width), FD(SD.height)];
        ! function(DD, ED, aD, cD, mD) {
          const kD = Math.max(DD.width, aD),
            TD = Math.max(DD.height, cD),
            vD = mD || kD * TD > Math.max(NE * aD * cD, GE),
            [nD, sD] = vD ? [aD, cD] : [kD, TD];
          nD === DD.width && sD === DD.height ? ED.clearRect(0, 0, nD, sD) : (DD.width = nD, DD.height = sD)
        }(ED, nD, jD, VD, aD), nD.save();
        try {
          const [DD, ED] = cD ? [jD / SD.width, VD / SD.height] : [CD, CD];
          1 === DD && 1 === ED || nD.scale(DD, ED), SD.draw(nD)
        } finally {
          nD.restore()
        }
        if (null !== yD) try {
          (0, mD.p)(uD, jD, VD, performance.now() - yD)
        } catch (vD) {
          hE("could not count a leaderboard raster", vD)
        }
        return [jD, VD]
      } catch (vD) {
        hE("could not raster a text plane", vD);
        try {
          ED.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function pE() {
      return LE() >>> 0
    }
    let gE = null;

    function ZE(DD, ED) {
      try {
        if (ED !== pE() || ED !== HE >>> 0) return null;
        if (gE ??= (0, TD.g)(1, 1), !gE) return null;
        const {
          layout: aD,
          health: cD
        } = fE(tE.decode(DD.subarray(1)), gE);
        if (!aD || aD.width > ME || aD.height > ME) return null;
        const mD = aD.bar(cD, gE);
        return mD && Uint32Array.of(mD.top, mD.rows, mD.split, mD.fill, mD.back)
      } catch (aD) {
        return hE("could not work out a health bar", aD), null
      }
    }
    UE.barRows = ZE, UE.textStamp = pE
  },
  10494: (DD, ED, aD) => {
    function cD(DD) {
      let ED = kD[DD];
      const aD = DD.split(" ");
      if (aD.splice(aD.length - 2, 2), aD.length > 0) {
        const DD = aD.join(" "),
          cD = mD[DD];
        cD && (ED = cD)
      }
      return ED
    }
    aD.d(ED, {
      d: () => kD,
      f: () => cD
    });
    const mD = {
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
      kD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42448: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => ID,
      E: () => uD,
      H: () => bD,
      I: () => VD,
      M: () => eD,
      N: () => wD,
      e: () => mD,
      f: () => CD,
      j: () => TD,
      l: () => FD,
      n: () => WD,
      r: () => yD,
      u: () => MD,
      x: () => kD
    });
    var cD = aD(2722);
    const mD = [{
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

    function kD(DD) {
      return (0, cD.o)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function TD(DD, ED) {
      const {
        numLines: aD,
        charsPerLine: cD
      } = mD[ED];
      return PD(DD, aD, cD, !1)
    }
    const vD = 7 / 8,
      nD = .25,
      sD = 8;

    function ID(DD, ED) {
      return {
        width: Math.min(DD, sD) - 2 * nD,
        height: Math.min(ED, sD) - 2 * nD
      }
    }

    function uD(DD, ED, aD) {
      const cD = ID(DD, ED),
        {
          numLines: kD,
          charsPerLine: TD
        } = mD[aD];
      return {
        numLines: Math.max(1, Math.floor(kD / vD * cD.height)),
        charsPerLine: Math.max(1, Math.floor(TD * cD.width))
      }
    }

    function yD(DD, ED, aD, cD) {
      const {
        numLines: mD,
        charsPerLine: kD
      } = uD(aD, cD, ED);
      return PD(DD, mD, kD, !1)
    }
    const SD = Math.max(...mD.map(((DD, ED) => {
        const {
          numLines: aD,
          charsPerLine: cD
        } = uD(sD, sD, ED);
        return aD * (3 * cD + 1)
      }))),
      CD = (Math.max(17e3, SD + 1e3), 32e3);

    function FD(DD) {
      return DD.slice(0, CD)
    }
    const jD = 512e3,
      VD = 64,
      eD = jD;

    function bD(DD) {
      const ED = Math.max(0, eD - DD);
      return Math.min(jD, ED)
    }

    function WD(DD, ED) {
      return DD.slice(0, bD(ED))
    }
    const wD = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      zu: {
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

    function MD(DD, ED) {
      const {
        numLines: aD,
        charsPerLine: cD
      } = wD[ED];
      return PD(DD, aD, cD, !1)
    }

    function AD(DD, ED) {
      var aD;
      return (null !== (aD = DD.codePointAt(ED)) && void 0 !== aD ? aD : 0) > 65535
    }

    function PD(DD, ED, aD, cD, mD) {
      (mD || cD) && (DD = DD.slice(0, null !== mD && void 0 !== mD ? mD : ED * aD));
      const kD = DD.split("\n");
      if (kD.length > ED && kD.splice(ED, kD.length - ED), !cD)
        for (let TD = 0; TD < kD.length; TD++) {
          const DD = kD[TD];
          if (DD.length > aD) {
            const cD = aD > 1 && AD(DD, aD - 1) ? aD - 1 : aD;
            kD[TD] = DD.substring(0, cD), kD.length < ED && kD.splice(TD + 1, 0, DD.substring(cD))
          }
        }
      return kD.join("\n")
    }
  },
  42397: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      i: () => FD,
      k: () => CD,
      o: () => uD
    });
    var cD = aD(40229);
    const mD = !1,
      kD = 12e3,
      TD = 101,
      vD = cD.e,
      nD = (() => {
        const DD = (kD / 1e3) ** (1 / (TD - 2)),
          ED = 1e3 / vD,
          aD = [0, 0];
        for (let cD = 2; cD <= TD; cD++) aD.push(aD[cD - 1] + Math.round(ED * DD ** (cD - 2)) * vD);
        return aD
      })();

    function sD(DD) {
      return DD < TD ? nD[DD + 1] - nD[DD] : kD
    }

    function ID(DD) {
      return DD <= TD ? nD[Math.max(DD, 1)] : nD[TD] + (DD - TD) * kD
    }

    function uD(DD) {
      let ED;
      if (DD >= nD[TD]) ED = TD + Math.floor((DD - nD[TD]) / kD);
      else
        for (ED = 1; nD[ED + 1] <= DD;) ED++;
      return {
        level: ED,
        xpIntoLevel: DD - ID(ED),
        xpForNextLevel: sD(ED)
      }
    }
    const yD = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      SD = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function CD(DD) {
      return SD[function(DD) {
        var ED;
        return (null !== (ED = yD.findLast((ED => {
          let [, aD] = ED;
          return DD >= aD
        }))) && void 0 !== ED ? ED : yD[0])[0]
      }(DD)]
    }
    const FD = "trophy"
  },
  10491: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      e: () => mD
    });
    const cD = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      mD = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  40229: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = 10
  },
  8619: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42483: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42487: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);