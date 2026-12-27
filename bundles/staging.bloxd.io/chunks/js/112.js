export const id = 112;
export const ids = [112, 294, 311];
export const modules = {
  8263: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      f: () => rZ,
      g: () => CZ,
      i: () => pZ,
      l: () => KZ,
      m: () => vZ
    });
    var aZ = QZ(1756),
      sZ = QZ(8271);
    const GZ = "skyblock_hub";

    function pZ() {
      var ZZ;
      const fZ = (0, aZ.e)();
      return fZ.gameNameWithVariation !== GZ || null === fZ.websocketUrl ? null : `${fZ.websocketUrl} ${null!==(ZZ=fZ.lobbyName)&&void 0!==ZZ?ZZ:""}`
    }
    const yZ = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      rZ = "other",
      NZ = new Map;
    let gZ = null,
      IZ = new Map;

    function CZ() {
      NZ.clear(), gZ = null
    }

    function KZ(ZZ, fZ, QZ, aZ) {
      var GZ, CZ;
      const KZ = pZ();
      if (null === KZ) return;
      KZ !== gZ && (NZ.clear(), gZ = KZ);
      const vZ = (0, sZ.i)(ZZ, {}),
        uZ = "string" === typeof vZ.opts ? vZ.opts : null,
        qZ = "string" === typeof vZ.top ? vZ.top : null,
        zZ = JSON.stringify(null !== (GZ = vZ.around) && void 0 !== GZ ? GZ : null),
        hZ = function(ZZ) {
          var fZ;
          const QZ = null === (fZ = (0, sZ.i)(ZZ, null)) || void 0 === fZ ? void 0 : fZ.leaderboard;
          return "string" === typeof QZ ? QZ : ""
        }(uZ),
        oZ = null !== (CZ = yZ.get(hZ)) && void 0 !== CZ ? CZ : rZ;
      let nZ = IZ.get(oZ);
      void 0 === nZ && (nZ = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, IZ.set(oZ, nZ)), nZ.rasters++, nZ.pixels += fZ * QZ, nZ.ms += aZ;
      const JZ = NZ.get(hZ);
      void 0 === JZ ? nZ.first++ : JZ.text === ZZ ? nZ.same++ : JZ.top !== qZ ? nZ.top++ : JZ.around !== zZ ? nZ.around++ : nZ.opts++, NZ.set(hZ, {
        text: ZZ,
        top: qZ,
        around: zZ
      })
    }

    function vZ() {
      const ZZ = IZ;
      return IZ = new Map, ZZ
    }
  },
  42244: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      h: () => pZ
    });
    var aZ = QZ(6711);
    let sZ = null,
      GZ = null;

    function pZ() {
      return GZ ??= QZ.e(305).then((() => QZ(42071))).then((ZZ => {
        let {
          ITEM_SPRITES: fZ,
          ITEM_SPRITES_WITHOUT_FILE: QZ,
          ITEM_FILES_WITHOUT_SPRITE: GZ
        } = ZZ;
        sZ = function(ZZ, fZ, QZ) {
          const sZ = new Set,
            GZ = (0, aZ.z)(fZ);
          let pZ = 0;
          for (const [aZ, yZ] of ZZ.entries()) aZ === GZ[pZ] ? pZ++ : sZ.add(yZ);
          if ("" !== QZ)
            for (const yZ of QZ.split(aZ.t)) sZ.add(yZ);
          return sZ
        }(fZ.split(aZ.t), QZ, GZ)
      }), (ZZ => {
        throw GZ = null, ZZ
      })), GZ
    }

    function yZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = sZ) || void 0 === QZ ? void 0 : QZ.has(ZZ)) && void 0 !== fZ && fZ
    }
  },
  8271: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      d: () => vZ,
      h: () => CZ,
      i: () => gZ,
      m: () => IZ
    });
    var aZ = QZ(3988),
      sZ = QZ(167);
    const GZ = 1024,
      pZ = 1536,
      yZ = 2 * aZ.h + 1,
      rZ = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      NZ = 1.5;

    function gZ(ZZ, fZ, QZ) {
      if ("string" !== typeof ZZ) return fZ;
      try {
        const QZ = JSON.parse(ZZ);
        return QZ && "object" === typeof QZ ? QZ : fZ
      } catch (aZ) {
        return void 0 !== QZ && console.error(`Couldn't parse ${QZ}`, aZ), fZ
      }
    }

    function IZ(ZZ) {
      return gZ(ZZ, null, "a leaderboard's rows")
    }

    function CZ(ZZ, fZ) {
      var QZ, aZ;
      return null !== fZ && void 0 !== fZ ? fZ : {
        status: null !== (QZ = ZZ.status) && void 0 !== QZ ? QZ : "loading",
        entries: null !== (aZ = ZZ.entries) && void 0 !== aZ ? aZ : []
      }
    }

    function KZ(ZZ, fZ) {
      return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0 ? ZZ : fZ
    }

    function vZ(ZZ, fZ) {
      const QZ = KZ(ZZ.size, 1);
      let aZ = KZ(ZZ.width, KZ(2.5 * QZ, 2.5)),
        sZ = KZ(ZZ.height, KZ(3.75 * QZ, 3.75));
      Number.isFinite(GZ * sZ / aZ) && Number.isFinite(pZ * aZ / sZ) || (aZ = 2.5, sZ = 3.75);
      const yZ = sZ / aZ,
        rZ = Math.max(1, Math.min(GZ, fZ / yZ));
      return {
        width: aZ,
        height: sZ,
        layoutWidth: Math.max(GZ, pZ / yZ),
        layoutHeight: Math.max(pZ, GZ * yZ),
        pixelWidth: Math.round(rZ),
        pixelHeight: Math.round(Math.max(1, Math.min(fZ, rZ * yZ)))
      }
    }

    function uZ(ZZ, fZ, QZ, pZ, gZ, IZ) {
      ZZ.setTransform(1, 0, 0, 1, 0, 0), ZZ.fillStyle = sZ.t.defaultNameTagBackground, ZZ.fillRect(0, 0, fZ, QZ), ZZ.scale(fZ / pZ.layoutWidth, QZ / pZ.layoutHeight), ZZ.translate((pZ.layoutWidth - GZ) / 2, 0),
        function(ZZ, fZ, QZ, GZ) {
          var pZ, gZ, IZ, CZ;
          const {
            top: KZ,
            around: vZ,
            showPlayerText: uZ,
            localPlayerDbId: hZ
          } = QZ, {
            whiteUiText: oZ,
            grayUiText: nZ,
            yellowUiText: JZ
          } = sZ.t;
          ZZ.textBaseline = "middle";
          const cZ = function(fZ, QZ, aZ, sZ, GZ, pZ) {
              let yZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ZZ.font = `bold ${sZ}px 'Jetbrains Mono', monospace`, ZZ.fillStyle = GZ, ZZ.textAlign = yZ;
              let rZ = fZ.replace(/[\r\n\t]/g, " ");
              if (ZZ.measureText(rZ).width > pZ) {
                for (; rZ.length > 0 && ZZ.measureText(`${rZ}\u2026`).width > pZ;) rZ = rZ.slice(0, -1);
                rZ += "\u2026"
              }
              ZZ.fillText(rZ, QZ, aZ)
            },
            bZ = fZ => {
              ZZ.fillStyle = oZ, ZZ.globalAlpha = .15, ZZ.fillRect(24, fZ, 976, 2), ZZ.globalAlpha = 1
            },
            AZ = null === hZ ? null : (0, sZ.hc)(hZ),
            WZ = ZZ => null !== AZ && ZZ.playerHash === AZ,
            SZ = qZ(KZ.entries, aZ.k),
            LZ = "ready" === KZ.status && SZ.length > 0,
            eZ = null === vZ ? [] : qZ(vZ.entries, yZ),
            MZ = SZ.some(WZ),
            XZ = null === vZ ? null : function(ZZ) {
              const fZ = ZZ;
              if (!fZ || !Number.isFinite(fZ.rank) || !Number.isFinite(fZ.tied) || !Number.isFinite(fZ.total)) return null;
              return fZ
            }(vZ.standing),
            dZ = eZ.find(WZ),
            EZ = SZ.find(WZ),
            tZ = null === XZ || void 0 === dZ ? null : {
              value: dZ.value,
              rank: XZ.rank
            },
            iZ = zZ(SZ, void 0 === EZ || EZ.value === (null === tZ || void 0 === tZ ? void 0 : tZ.value) ? tZ : null),
            HZ = zZ(eZ, tZ),
            PZ = (ZZ, fZ) => {
              const QZ = ZZ.findIndex(WZ);
              return QZ >= 0 ? fZ[QZ] : null
            },
            UZ = null !== (pZ = null !== (gZ = null === XZ || void 0 === XZ ? void 0 : XZ.rank) && void 0 !== gZ ? gZ : PZ(eZ, HZ)) && void 0 !== pZ ? pZ : PZ(SZ, iZ);
          ZZ.font = "bold 34px 'Jetbrains Mono', monospace";
          const kZ = [...LZ ? iZ : [], ...MZ ? [] : HZ],
            VZ = Math.min(280, Math.max(0, ...kZ.map((fZ => ZZ.measureText(rZ.format(fZ)).width)))),
            DZ = VZ <= 80,
            YZ = DZ ? 80 : 32 + VZ,
            OZ = DZ ? 148 : YZ + 28,
            FZ = 660 - OZ;
          cZ(`TOP ${aZ.k}  /  ALL TIME`, 24, 52, 28, nZ, 976), cZ(uZ ? String(null !== (IZ = fZ.title) && void 0 !== IZ ? IZ : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, oZ, 976), cZ("RANK", 32, 174, 28, nZ, OZ - 40), cZ("PLAYER", OZ, 174, 28, nZ, FZ), cZ(uZ ? String(null !== (CZ = fZ.scoreLabel) && void 0 !== CZ ? CZ : "Score").slice(0, 24) : "Score", 992, 174, 28, nZ, 304, "right"), bZ(202);
          const TZ = (GZ - 232) / (aZ.k + NZ + yZ),
            RZ = 208 + aZ.k * TZ,
            mZ = RZ + NZ * TZ,
            lZ = (fZ, QZ, aZ, sZ) => {
              const GZ = WZ(fZ);
              ZZ.fillStyle = GZ ? JZ : oZ, ZZ.globalAlpha = GZ ? .15 : sZ ? .035 : 0, ZZ.fillRect(24, aZ - TZ / 2 + 1, 976, TZ - 2), ZZ.globalAlpha = 1;
              const pZ = GZ ? JZ : oZ;
              cZ(rZ.format(QZ), YZ, aZ, 34, pZ, DZ ? 80 : VZ, DZ ? "center" : "right"), cZ(uZ ? String(fZ.name).slice(0, 64) : "Player", OZ, aZ, 34, pZ, FZ);
              const yZ = rZ.format(fZ.value);
              cZ(ZZ.measureText(yZ).width > 304 ? fZ.value.toExponential(6) : yZ, 992, aZ, 34, pZ, 304, "right")
            };
          if (LZ)
            for (const [aZ, sZ] of SZ.entries()) lZ(sZ, iZ[aZ], 208 + (aZ + .5) * TZ, aZ % 2 === 0);
          else {
            const ZZ = "error" === KZ.status,
              fZ = ZZ ? "Couldn't load leaderboard" : "ready" === KZ.status ? "No scores yet" : "Loading leaderboard\u2026",
              QZ = ZZ ? "Trying again shortly" : "ready" === KZ.status ? "Be the first on the board!" : "Fetching the top players",
              aZ = (208 + RZ) / 2;
            cZ(fZ, 512, aZ - 28, 40, ZZ ? sZ.t.redUiText : oZ, 960, "center"), cZ(QZ, 512, aZ + 27, 30, nZ, 960, "center")
          }
          const xZ = RZ + NZ * TZ / 2;
          if (null === UZ) bZ(xZ);
          else {
            const fZ = null === XZ ? 0 : XZ.tied - 1,
              QZ = `YOUR RANK #${rZ.format(UZ)}${null===XZ?"":` of ${rZ.format(XZ.total)}`}`;
            ZZ.font = "bold 36px 'Jetbrains Mono', monospace";
            const aZ = Math.max(20, Math.min(36, Math.floor(34560 / ZZ.measureText(QZ).width)));
            cZ(QZ, 512, xZ - (fZ > 0 ? 15 : 0), aZ, JZ, 960, "center"), fZ > 0 && cZ(`Tied with ${rZ.format(fZ)} other${1===fZ?"":"s"}`, 512, xZ + 24, 24, nZ, 960, "center")
          }
          if (null === vZ) return;
          const wZ = mZ + yZ * TZ / 2;
          if (MZ) cZ(`You're in the top ${aZ.k}!`, 512, wZ, 40, JZ, 960, "center");
          else if (0 === eZ.length) cZ("You're not on this board yet", 512, wZ, 34, nZ, 960, "center");
          else
            for (const [aZ, sZ] of eZ.entries()) lZ(sZ, HZ[aZ], mZ + (aZ + .5) * TZ, aZ % 2 === 0)
        }(ZZ, gZ, IZ, pZ.layoutHeight)
    }

    function qZ(ZZ, fZ) {
      return Array.isArray(ZZ) ? ZZ.slice(0, fZ).filter((ZZ => ZZ && Number.isFinite(ZZ.rank) && Number.isFinite(ZZ.value))) : []
    }

    function zZ(ZZ, fZ) {
      const QZ = [];
      let aZ = !1;
      return ZZ.forEach(((sZ, GZ) => {
        if (null !== fZ && sZ.value === fZ.value) return void QZ.push(fZ.rank);
        const pZ = GZ > 0 && sZ.value === ZZ[GZ - 1].value;
        pZ || (aZ = 0 === GZ && 1 !== sZ.rank), QZ.push(pZ && !aZ ? QZ[GZ - 1] : sZ.rank)
      })), QZ
    }
  },
  42150: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => cZ,
      f: () => LZ,
      i: () => eZ,
      j: () => MZ
    });
    var aZ = QZ(42155),
      sZ = QZ(11254),
      GZ = QZ(11350),
      pZ = QZ(42160),
      yZ = QZ(42165),
      rZ = QZ(42171),
      NZ = QZ(11680),
      gZ = QZ(11813),
      IZ = QZ(42178),
      CZ = QZ(12048),
      KZ = QZ(11091),
      vZ = QZ(12317),
      uZ = QZ(42183),
      qZ = QZ(42186),
      zZ = QZ(12345),
      hZ = QZ(42195),
      oZ = QZ(42200),
      nZ = QZ(167);
    const JZ = {
        redTeam: GZ.f,
        blueTeam: qZ.g,
        greenTeam: oZ.h,
        yellowTeam: zZ.g,
        cyanTeam: rZ.f,
        whiteTeam: KZ.faPlus,
        pinkTeam: gZ.g,
        grayTeam: IZ.h,
        blackTeam: uZ.d,
        orangeTeam: hZ.g,
        lilacTeam: pZ.g,
        purpleTeam: CZ.g,
        magentaTeam: yZ.d,
        brownTeam: aZ.f,
        limeTeam: sZ.faBolt,
        lightGrayTeam: NZ.e,
        lightBlueTeam: vZ.e
      },
      cZ = Object.fromEntries(Object.values(JZ).map((ZZ => [bZ(ZZ), ZZ])));

    function bZ(ZZ) {
      return `team-${ZZ.iconName}`
    }
    const AZ = new Map;
    for (const [XZ, dZ] of Object.entries(JZ)) {
      const ZZ = bZ(dZ),
        fZ = nZ.t[XZ];
      fZ && AZ.set(fZ.toLowerCase(), {
        icon: ZZ,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let WZ = !1;
    const SZ = new Set;

    function LZ(ZZ) {
      if (ZZ !== WZ) {
        WZ = ZZ;
        for (const ZZ of SZ) ZZ()
      }
    }

    function eZ(ZZ) {
      var fZ;
      return "string" === typeof ZZ && WZ && null !== (fZ = AZ.get(ZZ.toLowerCase())) && void 0 !== fZ ? fZ : null
    }

    function MZ(ZZ) {
      return SZ.add(ZZ), () => {
        SZ.delete(ZZ)
      }
    }
  },
  42136: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      c: () => NZ,
      f: () => CZ,
      j: () => IZ,
      n: () => KZ
    });
    var aZ = QZ(12434),
      sZ = QZ(10251),
      GZ = QZ(42144),
      pZ = QZ(1839);

    function yZ(ZZ) {
      const [fZ, QZ, , , aZ] = ZZ.icon;
      return {
        width: fZ,
        height: QZ,
        path: "string" === typeof aZ ? aZ : aZ.join(" ")
      }
    }
    const rZ = new Map([
      ["trophy", yZ(aZ.f)]
    ]);

    function NZ(ZZ) {
      var fZ;
      return null !== (fZ = rZ.get(ZZ)) && void 0 !== fZ ? fZ : null
    }
    const gZ = new Set(sZ.e.filter((ZZ => ZZ !== GZ.f)));

    function IZ(ZZ, fZ) {
      return gZ.has(ZZ) && !fZ(ZZ)
    }

    function CZ() {
      return void 0 !== (0, pZ.i)("brands") && void 0 !== (0, pZ.i)("solid")
    }

    function KZ(ZZ) {
      const fZ = (0, pZ.h)(ZZ, (0, pZ.k)(ZZ));
      return fZ ? yZ(fZ) : null
    }
  },
  42208: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => rZ,
      i: () => yZ,
      m: () => NZ
    });
    var aZ = QZ(2648);
    let sZ = null,
      GZ = 0;
    const pZ = new Set;

    function yZ() {
      return sZ
    }

    function rZ() {
      return GZ
    }

    function NZ(ZZ) {
      sZ = ZZ, GZ++, (0, aZ.d)();
      for (const fZ of pZ) fZ()
    }

    function gZ(ZZ) {
      pZ.add(ZZ)
    }
  },
  42237: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(42244);
    let sZ = null,
      GZ = null;

    function pZ() {
      return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
        throw sZ = null, ZZ
      })), sZ
    }

    function yZ() {
      return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
        let [fZ] = ZZ;
        return fZ
      }), (ZZ => {
        throw GZ = null, ZZ
      })), GZ
    }
  },
  42205: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => ff,
      e: () => rf,
      i: () => xZ,
      l: () => jZ,
      o: () => sf,
      p: () => BZ,
      t: () => Zf,
      v: () => If,
      z: () => wZ,
      B: () => mZ
    });
    var aZ = QZ(8407),
      sZ = QZ(10258),
      GZ = QZ(39836),
      pZ = QZ(6709),
      yZ = QZ(6704),
      rZ = QZ(1839),
      NZ = QZ(42131),
      gZ = QZ(116),
      IZ = QZ(1571),
      CZ = QZ(42150),
      KZ = QZ(42208),
      vZ = QZ(167),
      uZ = QZ(42213);
    const qZ = "Jetbrains Mono",
      zZ = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      hZ = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function oZ(ZZ) {
      return ZZ.split(",").map((ZZ => {
        const [fZ, QZ = fZ] = ZZ.slice(2).split("-");
        return [parseInt(fZ, 16), parseInt(QZ, 16)]
      }))
    }
    const nZ = {
        latin: oZ(zZ),
        rest: oZ(hZ)
      },
      JZ = new RegExp(`[${nZ.rest.map((ZZ=>{let[fZ,QZ]=ZZ;return`\\u{${fZ.toString(16)}}-\\u{${QZ.toString(16)}}`})).join("")}]`, "u");

    function cZ(ZZ) {
      return fZ => {
        console.warn(`[bloxd-wasm-client] the text font's ${ZZ} file did not load`, fZ)
      }
    }
    const bZ = ["latin", "rest"];
    const AZ = new Set,
      WZ = new Set;
    let SZ = !1;
    var LZ = QZ(42237),
      eZ = QZ(12758),
      MZ = QZ(12136),
      XZ = QZ(12332),
      dZ = QZ(12458),
      EZ = QZ(12596),
      tZ = QZ(12607),
      iZ = QZ(12630),
      HZ = QZ(42136);
    const PZ = {
        youtube: eZ.h,
        "person-military-pointing": MZ.f,
        sparkle: XZ.i,
        user: dZ.g,
        wifi: EZ.faWifi,
        wrench: tZ.g,
        zap: iZ.f,
        ...CZ.e
      },
      UZ = new Map(Object.entries(PZ).map((ZZ => {
        let [fZ, QZ] = ZZ;
        return [fZ, (0, HZ.b)(QZ)]
      })));
    let kZ = !1;
    const VZ = new Set;
    const DZ = 397,
      YZ = 1,
      OZ = {
        translate: ZZ => [ZZ],
        keyBindingText: ZZ => ZZ,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let FZ = null,
      TZ = 0,
      RZ = "none";

    function mZ() {
      return TZ
    }
    const lZ = new Set;

    function xZ(ZZ) {
      return lZ.add(ZZ), () => {
        lZ.delete(ZZ)
      }
    }

    function wZ() {
      TZ++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (AZ.clear(), WZ.clear(), SZ = !1, RZ = "all") : "none" === RZ && (RZ = "notBoards");
      for (const ZZ of lZ) ZZ()
    }(0, CZ.j)((() => {
      wZ(!1)
    })), (0, rZ.o)((() => {
      (function() {
        const ZZ = kZ;
        return kZ = !1, ZZ
      })() && wZ(!1)
    }));
    const jZ = new class {
      constructor(ZZ) {
        this.loaded = ZZ, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(qZ, `url(${(0,uZ.g)()}) format("woff2")`, {
            unicodeRange: zZ
          }).load().then((ZZ => {
            document.fonts.add(ZZ), this.land("latin")
          }), cZ("Latin"));
          const ZZ = new FontFace(qZ, `url(${(0,uZ.h)()}) format("woff2")`, {
            unicodeRange: hZ,
            display: "swap"
          });
          document.fonts.add(ZZ), ZZ.loaded.then((() => {
            this.land("rest")
          }), cZ("rest")), this.rest = ZZ, this.restWanted && ZZ.load()
        }
        return this.latin
      }
      land(ZZ) {
        this.landed.add(ZZ), this.loaded(ZZ)
      }
      drawsWithout(ZZ, fZ) {
        return !this.landed.has(ZZ) && ("latin" === ZZ || JZ.test(fZ) || fZ.includes("\\u"))
      }
      loadRest() {
        var ZZ;
        this.restWanted || (this.restWanted = !0, null === (ZZ = this.rest) || void 0 === ZZ || ZZ.load())
      }
      async untilLoadedFor(ZZ) {
        await this.load(), this.loadFor(ZZ), await document.fonts.load(`16px '${qZ}'`, ZZ).catch((fZ => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ZZ, fZ)
        }))
      }
      loadFor(ZZ) {
        !this.restWanted && JZ.test(ZZ) && this.loadRest()
      }
    }((ZZ => {
      wZ(function(ZZ) {
        return AZ.has(ZZ)
      }(ZZ))
    }));

    function BZ(ZZ) {
      Object.assign(OZ, ZZ), OZ.loadsFontRest && jZ.loadRest(), wZ(!1)
    }

    function Zf(ZZ) {
      if (ZZ === FZ) return;
      const fZ = FZ;
      FZ = ZZ,
        function(ZZ) {
          if (SZ) return !0;
          const fZ = ZZ.flatMap((ZZ => null === ZZ ? [] : [(0, vZ.hc)(ZZ)]));
          for (const QZ of WZ)
            for (const ZZ of fZ)
              if (QZ.includes(ZZ)) return !0;
          return !1
        }([fZ, ZZ]) && wZ()
    }

    function ff(ZZ) {
      if ("none" === RZ || null === ZZ) return;
      ZZ(DZ, "all" === RZ ? 0 : YZ, new Uint8Array(0)) && (RZ = "none")
    }
    const Qf = new Map,
      af = new Map;

    function sf() {
      af.clear();
      for (const [ZZ, {
          image: fZ
        }] of Qf) null !== fZ && af.set(ZZ, fZ);
      Qf.clear(), wZ(!1)
    }

    function Gf(ZZ, fZ, QZ) {
      var aZ;
      const sZ = QZ ? `${ZZ}#${QZ.join(",")}` : ZZ,
        GZ = Qf.get(sZ);
      if (GZ) return GZ.image;
      const pZ = {
        image: null !== (aZ = af.get(sZ)) && void 0 !== aZ ? aZ : null
      };
      return Qf.set(sZ, pZ), fZ().then((async ZZ => {
        if (null === ZZ) return null;
        const fZ = new Image;
        fZ.crossOrigin = "anonymous", fZ.src = ZZ, await fZ.decode();
        const aZ = await createImageBitmap(fZ);
        if (!QZ) return aZ;
        try {
          return function(ZZ, fZ) {
            let [QZ, aZ, sZ] = fZ;
            const GZ = (0, NZ.d)(ZZ.width, ZZ.height),
              {
                canvas: pZ
              } = GZ;
            return GZ.drawImage(ZZ, 0, 0), GZ.globalCompositeOperation = "multiply", GZ.fillStyle = `rgb(${QZ}, ${aZ}, ${sZ})`, GZ.fillRect(0, 0, pZ.width, pZ.height), GZ.globalCompositeOperation = "destination-in", GZ.drawImage(ZZ, 0, 0), pZ
          }(aZ, QZ)
        } finally {
          aZ.close()
        }
      })).then((ZZ => {
        Qf.get(sZ) === pZ && af.delete(sZ), ZZ !== pZ.image && (pZ.image = ZZ, wZ(!1))
      }), (fZ => {
        console.warn(`[bloxd-wasm-client] text icon ${ZZ} did not load`, fZ), Qf.get(sZ) === pZ && (Qf.delete(sZ), af.delete(sZ), null !== pZ.image && wZ(!1))
      })), pZ.image
    }(0, KZ.d)(sf);
    const pf = new Set(aZ.b),
      yf = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function rf() {
      (0, LZ.f)().catch((() => {}))
    }

    function Nf(ZZ) {
      return pf.has(ZZ) ? Gf(`icon:${ZZ}`, (async () => {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = (0, KZ.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : (await (0, LZ.d)()).ingameIconUrl(ZZ)
      })) : null
    }
    let gf = "unasked";
    const If = {
      get canSeeRealPlayerNames() {
        return gZ.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return gZ.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return FZ
      },
      shownPlayerName: ZZ => (0, IZ.h)(ZZ, OZ.hiddenNames),
      translate: (ZZ, fZ) => {
        const QZ = "object" === typeof fZ && null !== fZ ? fZ : void 0;
        return OZ.translate(ZZ, (0, IZ.k)(QZ, OZ.hiddenNames))
      },
      keyBindingText: ZZ => OZ.keyBindingText(ZZ),
      socialBadge: ZZ => OZ.socialBadge(ZZ, OZ.hiddenNames),
      iconImage: function(ZZ) {
        if (pf.has(ZZ)) return Nf(ZZ);
        if ("unasked" === gf && (gf = "loading", (0, yZ.g)().then((() => {
            gf = "in", wZ(!1)
          }), (ZZ => {
            gf = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ZZ)
          }))), "in" !== gf) return null;
        const fZ = (0, pZ.d)(ZZ),
          QZ = void 0 === fZ ? void 0 : (0, GZ.itemTypeNameOf)(fZ);
        if ("Gun" === QZ) return null;
        const aZ = (0, yZ.e)(ZZ),
          rZ = void 0 !== QZ && yf.has(QZ);
        if (rZ && void 0 === aZ) return null;
        const NZ = void 0 !== fZ && "GrayscaleArmour" === (0, GZ.itemTypeOf)(fZ) || Object.hasOwn(sZ.e, ZZ),
          gZ = null !== aZ && void 0 !== aZ ? aZ : ZZ;
        return Gf(rZ ? `block:${gZ}` : `item:${gZ}`, (async () => {
          var ZZ, fZ;
          const QZ = (0, KZ.i)(),
            aZ = await (0, LZ.f)();
          return null !== (ZZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.textureUrl(gZ)) && void 0 !== fZ ? fZ : aZ.itemSpriteUrl(gZ)) && void 0 !== ZZ ? ZZ : rZ ? null : aZ.notFoundUrl()
        }), NZ ? (0, sZ.i)(ZZ) : void 0)
      },
      effectImage: Nf,
      rankIcon: function(ZZ) {
        const fZ = UZ.get(ZZ);
        if (fZ) return fZ;
        const QZ = (0, HZ.n)(ZZ);
        return QZ ? (UZ.set(ZZ, QZ), QZ) : ((0, HZ.f)() ? VZ.has(ZZ) || (VZ.add(ZZ), console.warn(`[bloxd-wasm-client] unknown rank icon "${ZZ}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : kZ = !0, null)
      },
      isItemName: ZZ => void 0 !== (0, pZ.d)(ZZ),
      glyphsShown: ZZ => {
        jZ.loadFor(ZZ)
      },
      boardDrawn: (ZZ, fZ) => {
        ! function(ZZ, fZ, QZ) {
          for (const aZ of bZ) QZ.drawsWithout(aZ, ZZ) && AZ.add(aZ);
          !fZ || SZ || WZ.has(ZZ) || (WZ.add(ZZ), WZ.size > 64 && (WZ.clear(), SZ = !0))
        }(ZZ, fZ, jZ)
      }
    }
  },
  42213: (ZZ, fZ, QZ) => {
    function aZ() {
      return QZ(42221)
    }

    function sZ() {
      return QZ(42230)
    }

    function GZ(ZZ) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
    }
    QZ.d(fZ, {
      c: () => GZ,
      g: () => aZ,
      h: () => sZ
    })
  },
  42120: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42129: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => xf,
      f: () => Pf,
      i: () => Vf
    });
    var aZ = QZ(42202),
      sZ = QZ(8263),
      GZ = QZ(2275),
      pZ = QZ(42131);
    const yZ = 32;

    function rZ(ZZ) {
      return Array.from(ZZ).length
    }

    function NZ(ZZ) {
      const fZ = [""];
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aZ = "";
      const sZ = () => {
        fZ.push(""), QZ = 0, aZ = ""
      };
      for (const GZ of ZZ.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(GZ)) sZ();
        else if (/^\s+$/.test(GZ)) aZ += GZ;
      else if (GZ.length > 0) {
        const ZZ = Array.from(GZ);
        QZ > 0 && QZ + aZ.length + ZZ.length > yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ += aZ.length, aZ = "";
        for (const aZ of ZZ) QZ >= yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ++
      }
      return fZ[fZ.length - 1] += aZ, fZ
    }
    var gZ = QZ(450),
      IZ = QZ(481),
      CZ = QZ(2853),
      KZ = QZ(2846),
      vZ = QZ(42136);
    const uZ = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      qZ = 41;

    function zZ(ZZ) {
      return (0, CZ.j)(ZZ.size, ZZ.face)
    }

    function hZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ
    }

    function oZ(ZZ, fZ) {
      const QZ = "number" === typeof ZZ ? ZZ : "string" === typeof ZZ ? Number(ZZ.replace("px", "")) : NaN;
      return Number.isFinite(QZ) && QZ > 0 ? QZ : fZ
    }

    function nZ(ZZ) {
      return hZ(ZZ) ? ZZ : void 0
    }

    function JZ(ZZ) {
      const fZ = "number" === typeof ZZ ? gZ.w[ZZ] : ZZ;
      return "string" === typeof fZ && Object.hasOwn(gZ.i, fZ) ? gZ.i[fZ] : void 0
    }

    function cZ(ZZ, fZ) {
      return "string" === typeof ZZ ? ZZ : hZ(ZZ) ? "string" === typeof ZZ.translationKey ? fZ.translate(ZZ.translationKey, ZZ.params).map((ZZ => "string" === typeof ZZ ? ZZ : ZZ.icon)).join("") : "string" === typeof ZZ.entityName ? fZ.shownPlayerName(ZZ.entityName) : "" : void 0 === ZZ || null === ZZ ? "" : String(ZZ)
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      if (!Array.isArray(ZZ)) return [];
      const sZ = [];
      for (const gZ of ZZ) {
        var GZ, pZ, yZ, rZ, NZ;
        if (hZ(gZ) && "chatTag" in gZ) {
          sZ.push({
            kind: "rank",
            rank: gZ
          });
          continue
        }
        if (hZ(gZ) && "icon" in gZ && !("mainRGB" in gZ)) {
          const ZZ = nZ(gZ.style);
          sZ.push({
            kind: "icon",
            icon: String(gZ.icon),
            size: oZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.fontSize, uZ.DEFAULT_FONT_SIZE),
            colour: (0, IZ.uc)(ZZ),
            opacity: (0, CZ.g)(null === ZZ || void 0 === ZZ ? void 0 : ZZ.opacity)
          });
          continue
        }
        if (hZ(gZ) && (0, IZ.Sb)(gZ)) {
          const ZZ = gZ;
          sZ.push({
            kind: "bar",
            bar: ZZ,
            ...(0, CZ.p)(ZZ, fZ)
          });
          continue
        }
        let ZZ, KZ;
        hZ(gZ) && (0, IZ.Rb)(gZ) ? (ZZ = QZ.keyBindingText(String(gZ.action)), KZ = nZ(gZ.style)) : hZ(gZ) && "str" in gZ ? (ZZ = gZ.str, KZ = nZ(gZ.style)) : (ZZ = gZ, KZ = hZ(gZ) && "entityName" in gZ ? {
          color: (0, IZ.uc)(nZ(gZ.style))
        } : void 0);
        const vZ = oZ(null === (GZ = KZ) || void 0 === GZ ? void 0 : GZ.fontSize, fZ),
          qZ = null !== (pZ = (0, IZ.uc)(KZ)) && void 0 !== pZ ? pZ : aZ,
          zZ = {
            fontWeight: null === (yZ = KZ) || void 0 === yZ ? void 0 : yZ.fontWeight,
            fontStyle: null === (rZ = KZ) || void 0 === rZ ? void 0 : rZ.fontStyle
          },
          JZ = (0, CZ.g)(null === (NZ = KZ) || void 0 === NZ ? void 0 : NZ.opacity);
        if (hZ(ZZ) && "string" === typeof ZZ.translationKey) {
          const fZ = QZ.translate(ZZ.translationKey, ZZ.params);
          if (fZ.some((ZZ => "string" !== typeof ZZ))) {
            for (const ZZ of fZ) sZ.push("string" === typeof ZZ ? {
              kind: "text",
              text: ZZ,
              size: vZ,
              colour: qZ,
              face: zZ,
              opacity: JZ
            } : {
              kind: "icon",
              icon: ZZ.icon,
              size: vZ,
              opacity: JZ
            });
            continue
          }
        }
        sZ.push({
          kind: "text",
          text: cZ(ZZ, QZ),
          size: vZ,
          colour: qZ,
          face: zZ,
          opacity: JZ
        })
      }
      return sZ
    }

    function AZ(ZZ) {
      return void 0 !== ZZ && "rank" !== ZZ.kind
    }

    function WZ(ZZ, fZ) {
      const QZ = AZ(ZZ),
        aZ = AZ(fZ);
      return void 0 === ZZ && !aZ || !QZ && void 0 === fZ ? 0 : QZ !== aZ ? .5 * uZ.HORIZONTAL_PADDING : 0
    }

    function SZ(ZZ) {
      return "bar" === ZZ.kind ? ZZ.height : "rank" === ZZ.kind ? uZ.DEFAULT_FONT_SIZE : ZZ.size
    }

    function LZ(ZZ, fZ, QZ) {
      return "icon" === ZZ.kind ? ZZ.size : "bar" === ZZ.kind ? ZZ.width : "rank" === ZZ.kind ? ZZ.rank.icon === gZ.j ? KZ.b + uZ.HORIZONTAL_PADDING : function(ZZ, fZ) {
        const QZ = fZ.rankIcon(ZZ.rank.icon);
        return QZ ? qZ * (QZ.width / QZ.height) : qZ
      }(ZZ, QZ) + uZ.HORIZONTAL_PADDING : (QZ.glyphsShown(ZZ.text), fZ.font = zZ(ZZ), fZ.measureText(ZZ.text).width)
    }

    function eZ(ZZ, fZ, QZ) {
      if (0 === ZZ.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let aZ = 0;
      for (const pZ of ZZ) aZ = Math.max(aZ, SZ(pZ));
      const sZ = [];
      let GZ = WZ(void 0, ZZ[0]);
      for (let pZ = 0; pZ < ZZ.length; pZ++) {
        const aZ = GZ;
        GZ += LZ(ZZ[pZ], fZ, QZ), GZ += WZ(ZZ[pZ], ZZ[pZ + 1]), sZ.push({
          x: aZ,
          width: GZ - aZ
        })
      }
      return {
        width: GZ,
        height: aZ + uZ.VERTICAL_PADDING,
        sizes: sZ
      }
    }

    function MZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      fZ += WZ(void 0, ZZ[0]);
      for (let yZ = 0; yZ < ZZ.length; yZ++) {
        const rZ = XZ(ZZ[yZ], fZ, QZ, aZ, sZ, GZ, pZ);
        fZ += 0 === rZ ? 0 : rZ + WZ(ZZ[yZ], ZZ[yZ + 1])
      }
    }

    function XZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
      var rZ;
      if ("icon" === ZZ.kind) {
        var NZ;
        const aZ = QZ + uZ.VERTICAL_PADDING / 2,
          yZ = null !== (NZ = ZZ.opacity) && void 0 !== NZ ? NZ : 1,
          rZ = (0, vZ.c)(ZZ.icon);
        var IZ;
        if (rZ) return iZ(rZ, fZ, aZ, ZZ.size, null !== (IZ = ZZ.colour) && void 0 !== IZ ? IZ : "white", yZ, sZ), ZZ.size;
        if ((0, vZ.j)(ZZ.icon, GZ.isItemName)) {
          const QZ = GZ.rankIcon(ZZ.icon);
          var hZ;
          if (QZ) iZ(QZ, fZ, aZ, ZZ.size, null !== (hZ = ZZ.colour) && void 0 !== hZ ? hZ : "white", yZ, sZ);
          return ZZ.size
        }
        const gZ = GZ.iconImage(ZZ.icon);
        return gZ && pZ.push({
          image: gZ,
          x: fZ,
          y: aZ,
          size: ZZ.size,
          opacity: yZ
        }), ZZ.size
      }
      if ("bar" === ZZ.kind) return (0, CZ.m)(sZ, ZZ.bar, {
        x: fZ,
        y: QZ + (aZ - ZZ.height) / 2,
        width: ZZ.width,
        height: ZZ.height
      }), ZZ.width;
      if ("rank" === ZZ.kind) {
        const pZ = null !== yZ && void 0 !== yZ ? yZ : LZ(ZZ, sZ, GZ);
        return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
          var yZ, rZ;
          const {
            rank: NZ
          } = ZZ;
          if (NZ.icon === gZ.j) return void(0, KZ.g)(GZ, fZ, QZ, aZ, sZ, ((ZZ, fZ, QZ, aZ, sZ, pZ) => {
            HZ(GZ, ZZ, fZ, QZ, aZ, sZ, pZ)
          }));
          GZ.fillStyle = NZ.mainRGB, GZ.fillRect(fZ, QZ, aZ, sZ);
          const IZ = pZ.rankIcon(NZ.icon);
          if (!IZ) return;
          const CZ = qZ / IZ.height,
            vZ = fZ + (aZ - IZ.width * CZ) / 2,
            uZ = QZ + (sZ - qZ) / 2;
          HZ(GZ, new Path2D(IZ.path), vZ, uZ, CZ, (null === (yZ = NZ.nameTag) || void 0 === yZ ? void 0 : yZ.iconRGB) || "white", (null === (rZ = NZ.nameTag) || void 0 === rZ ? void 0 : rZ.iconShadowRGB) || "black")
        }(ZZ, fZ, QZ, pZ, aZ, sZ, GZ), pZ
      }
      if (0 === ZZ.text.length) return 0;
      const oZ = zZ(ZZ);
      sZ.font = oZ;
      const nZ = null !== yZ && void 0 !== yZ ? yZ : sZ.measureText(ZZ.text).width;
      return (0, CZ.u)(sZ, null !== (rZ = ZZ.opacity) && void 0 !== rZ ? rZ : 1, (() => {
        var GZ;
        ! function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          const pZ = uZ.TEXT_SHADOW_WIDTH;
          GZ.font = aZ, GZ.fillStyle = "black";
          for (const yZ of [-1, 1])
            for (const aZ of [-1, 1]) GZ.fillText(ZZ, fZ + pZ * yZ, QZ + pZ * aZ);
          GZ.fillStyle = sZ, GZ.fillText(ZZ, fZ, QZ)
        }(ZZ.text, fZ, dZ(QZ, aZ), oZ, null !== (GZ = ZZ.colour) && void 0 !== GZ ? GZ : "white", sZ)
      })), nZ
    }

    function dZ(ZZ, fZ) {
      return ZZ + fZ - uZ.VERTICAL_PADDING + 5
    }

    function EZ(ZZ, fZ, QZ, aZ) {
      const sZ = dZ(fZ, QZ);
      let GZ = fZ + QZ;
      for (const pZ of ZZ) "text" === pZ.kind && pZ.text.length > 0 && (aZ.font = zZ(pZ), GZ = Math.max(GZ, sZ + Math.ceil(aZ.measureText(pZ.text).actualBoundingBoxDescent) + uZ.TEXT_SHADOW_WIDTH + 1));
      return GZ
    }

    function tZ(ZZ, fZ) {
      for (const {
          image: QZ,
          x: aZ,
          y: sZ,
          size: GZ,
          opacity: pZ
        }
        of ZZ) fZ.imageSmoothingEnabled = !1, (0, CZ.u)(fZ, pZ, (() => {
        fZ.drawImage(QZ, aZ, sZ, GZ, GZ)
      }))
    }

    function iZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      const yZ = aZ / Math.max(ZZ.width, ZZ.height);
      (0, CZ.u)(pZ, GZ, (() => {
        HZ(pZ, new Path2D(ZZ.path), fZ + (aZ - ZZ.width * yZ) / 2, QZ + (aZ - ZZ.height * yZ) / 2, yZ, sZ, "black")
      }))
    }

    function HZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      const yZ = uZ.TEXT_SHADOW_WIDTH;
      for (const rZ of [-1, 1])
        for (const GZ of [-1, 1]) PZ(ZZ, fZ, QZ + yZ * rZ, aZ + yZ * GZ, sZ, pZ);
      PZ(ZZ, fZ, QZ, aZ, sZ, GZ)
    }

    function PZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      ZZ.save(), ZZ.translate(QZ, aZ), ZZ.scale(sZ, sZ), ZZ.fillStyle = GZ, ZZ.fill(fZ), ZZ.restore()
    }

    function UZ(ZZ, fZ, QZ) {
      const aZ = "object" === typeof ZZ && null !== ZZ ? ZZ : {},
        sZ = function(ZZ, fZ, QZ) {
          if (!Array.isArray(ZZ) || 0 === ZZ.length) return [];
          const aZ = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const GZ of bZ(ZZ, uZ.DEFAULT_FONT_SIZE, QZ)) {
            if ("text" !== GZ.kind) {
              aZ[aZ.length - 1].items.push({
                content: GZ,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === GZ.text.length) continue;
            const ZZ = aZ[aZ.length - 1].items.reduce(((ZZ, fZ) => ZZ + ("text" === fZ.content.kind ? rZ(fZ.content.text) : fZ.chars)), 0);
            NZ(GZ.text, ZZ).forEach(((ZZ, fZ) => {
              fZ > 0 && aZ.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ZZ.length > 0 && aZ[aZ.length - 1].items.push({
                content: {
                  ...GZ,
                  text: ZZ
                },
                chars: ZZ.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let sZ = uZ.VERTICAL_PADDING / 2;
          for (const GZ of aZ) {
            if (0 === GZ.items.length) continue;
            const {
              width: ZZ,
              height: aZ,
              sizes: pZ
            } = eZ(GZ.items.map((ZZ => ZZ.content)), fZ, QZ);
            GZ.items.forEach(((ZZ, fZ) => {
              ZZ.size = pZ[fZ]
            })), GZ.width = ZZ, GZ.height = aZ, GZ.y = sZ, sZ += aZ + uZ.LINE_SPACING
          }
          return aZ
        }(aZ.content, fZ, QZ);
      let GZ = 0,
        pZ = uZ.VERTICAL_PADDING,
        yZ = 0;
      for (const rZ of sZ) {
        GZ = Math.max(GZ, rZ.width + 2 * uZ.HORIZONTAL_PADDING), pZ += rZ.height + uZ.LINE_SPACING;
        for (const ZZ of rZ.items) yZ += ZZ.chars
      }
      const gZ = "string" === typeof aZ.backgroundColor ? aZ.backgroundColor : "#22283b";
      return {
        width: GZ,
        height: pZ,
        chars: yZ,
        draw: (ZZ, fZ) => {
          const aZ = [];
          if (ZZ.fillStyle = gZ, ZZ.fillRect(0, 0, GZ, pZ), null === fZ)
            for (const GZ of sZ) GZ.items.length > 0 && MZ(GZ.items.map((ZZ => ZZ.content)), 0, GZ.y, GZ.height, ZZ, QZ, aZ);
          else {
            let GZ = 0;
            for (const pZ of sZ)
              for (const sZ of pZ.items) {
                if (GZ >= fZ) break;
                XZ("text" === sZ.content.kind ? {
                  ...sZ.content,
                  text: sZ.content.text.substring(0, fZ - GZ)
                } : sZ.content, sZ.size.x, pZ.y, pZ.height, ZZ, QZ, aZ, sZ.size.width), GZ += sZ.chars
              }
          }
          tZ(aZ, ZZ)
        }
      }
    }
    const kZ = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function VZ(ZZ, fZ) {
      const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.foregroundColour;
      if ("string" === typeof QZ) return QZ;
      const aZ = [...Array.isArray(QZ) && QZ.length > 0 ? QZ : kZ].sort(((ZZ, fZ) => ZZ.healthFraction - fZ.healthFraction)),
        sZ = aZ.find((ZZ => fZ <= ZZ.healthFraction));
      return (null !== sZ && void 0 !== sZ ? sZ : aZ[aZ.length - 1]).colour
    }

    function DZ(ZZ, fZ) {
      const QZ = ["#000000", "#ffffff"].map((QZ => (fZ.fillStyle = QZ, fZ.fillStyle = ZZ, fZ.fillStyle)));
      return QZ[0] === QZ[1] && /^#[0-9a-f]{6}$/.test(QZ[0]) ? parseInt(`${QZ[0].slice(1)}ff`, 16) : null
    }

    function YZ(ZZ) {
      return "number" === typeof ZZ ? Math.max(0, Math.min(1, ZZ)) : null
    }
    const OZ = '],"health":';
    var FZ = QZ(8407),
      TZ = QZ(1573),
      RZ = QZ(2856);
    const mZ = "#22283b",
      lZ = "#1a1e2d",
      xZ = 10,
      wZ = 3,
      jZ = 3;
    var BZ = QZ(2707),
      Zf = QZ(42150);
    const ff = 64,
      Qf = 69;

    function af(ZZ) {
      return "object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ) ? void 0 : ZZ
    }
    const sf = new Set(FZ.b);

    function Gf(ZZ, fZ) {
      return "string" === typeof ZZ ? oZ(ZZ, fZ) : fZ
    }

    function pf(ZZ) {
      return Gf(ZZ.width, wZ)
    }

    function yf(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = ZZ.applyTo) && void 0 !== QZ ? QZ : "both";
      return "both" === aZ || aZ === fZ
    }

    function rf(ZZ) {
      const fZ = pf(ZZ);
      return "glow" === ZZ.style ? fZ * jZ : Math.ceil(fZ / 2) + 1
    }

    function Nf(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = null !== (aZ = af(ZZ.info)) && void 0 !== aZ ? aZ : {},
        pZ = "string" === typeof ZZ.name ? ZZ.name : "",
        yZ = GZ.subtitle;
      if (Array.isArray(GZ.content) && 0 === GZ.content.length && !(Array.isArray(yZ) && yZ.length > 0)) return null;
      const rZ = "number" === typeof ZZ.hideNameSeed ? ZZ.hideNameSeed : null,
        NZ = "" === pZ || !0 === ZZ.mesh ? pZ : (0, TZ.e)(pZ, !QZ.canSeeRealPlayerNames, rZ);
      if (!NZ && !GZ.content) return null;
      const IZ = "string" === typeof ZZ.colour ? ZZ.colour : "default",
        KZ = Object.hasOwn(gZ.s, IZ) ? gZ.s[IZ] : void 0,
        vZ = GZ.content ? bZ(GZ.content, uZ.DEFAULT_FONT_SIZE, QZ, KZ) : [{
          kind: "text",
          text: NZ,
          size: uZ.DEFAULT_FONT_SIZE,
          colour: KZ
        }],
        qZ = [],
        zZ = "boolean" === typeof ZZ.player ? ZZ.player : Array.isArray(ZZ.ranks),
        hZ = zZ ? (0, Zf.i)(GZ.backgroundColor) : null;
      hZ && qZ.push({
        kind: "rank",
        rank: hZ
      });
      for (const gZ of Array.isArray(ZZ.ranks) ? ZZ.ranks : []) {
        const ZZ = JZ(gZ);
        null !== ZZ && void 0 !== ZZ && ZZ.nameTag && ZZ.visible && qZ.push({
          kind: "rank",
          rank: ZZ
        })
      }
      qZ.push(...vZ);
      const oZ = zZ && "" !== pZ ? QZ.socialBadge(pZ) : null;
      null !== oZ && qZ.push({
        kind: "rank",
        rank: BZ.h[oZ]
      }), "number" === typeof ZZ.lg && qZ.push({
        kind: "text",
        text: ` ${ZZ.lg}m`,
        size: uZ.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const nZ = yZ ? bZ(yZ, uZ.DEFAULT_SUBTITLE_FONT_SIZE, QZ) : null,
        cZ = af(GZ.healthbar),
        AZ = af(GZ.border),
        WZ = Array.isArray(ZZ.effects) ? ZZ.effects.filter((ZZ => "string" === typeof ZZ && sf.has(ZZ))) : [],
        SZ = eZ(qZ, fZ, QZ),
        LZ = eZ(null !== nZ && void 0 !== nZ ? nZ : [], fZ, QZ),
        XZ = {
          width: uZ.EFFECT_ICON_SIZE * WZ.length,
          height: WZ.length > 0 ? uZ.EFFECT_ICON_SIZE : 0
        },
        dZ = AZ && yf(AZ, "nametag") ? rf(AZ) : 0,
        iZ = Gf(null === cZ || void 0 === cZ ? void 0 : cZ.height, xZ),
        HZ = AZ && yf(AZ, "healthbar") ? rf(AZ) : 0,
        PZ = "never" === (null !== (sZ = null === cZ || void 0 === cZ ? void 0 : cZ.display) && void 0 !== sZ ? sZ : "onDamage") ? 0 : iZ + HZ,
        UZ = Math.max(XZ.height, dZ),
        kZ = Math.max(uZ.VERTICAL_PADDING, PZ, dZ);
      let YZ = Math.max(SZ.width, LZ.width, XZ.width);
      if (AZ) {
        const ZZ = rf(AZ) + uZ.HORIZONTAL_PADDING / 2;
        YZ = Math.max(YZ, Math.max(SZ.width, LZ.width) + uZ.HORIZONTAL_PADDING + 2 * ZZ)
      }
      const OZ = SZ.height + LZ.height + UZ + kZ,
        FZ = SZ.width + uZ.HORIZONTAL_PADDING,
        wZ = LZ.width + uZ.HORIZONTAL_PADDING,
        Nf = Math.max(FZ, wZ),
        gf = (YZ - Nf) / 2,
        If = Math.max(XZ.height, dZ),
        Cf = {
          y: OZ - iZ - HZ,
          height: iZ
        },
        Kf = ZZ => ({
          filled: Math.round(Nf * ZZ),
          fill: VZ(cZ, ZZ),
          back: null === cZ || void 0 === cZ ? void 0 : cZ.backgroundColour
        });
      let vf = !1;
      const uf = ZZ => (vf &&= null !== ZZ, ZZ),
        qf = {
          ...QZ,
          iconImage: ZZ => uf(QZ.iconImage(ZZ)),
          effectImage: ZZ => uf(QZ.effectImage(ZZ))
        };
      let zf = null;
      return {
        width: YZ,
        height: OZ,
        draw: (ZZ, fZ) => {
          vf = !0;
          const QZ = [],
            aZ = {
              x: gf,
              y: If,
              width: Nf,
              height: SZ.height
            };
          if ((0, CZ.o)(ZZ, GZ.backgroundColor, aZ, mZ), MZ(qZ, (YZ - FZ) / 2 + uZ.HORIZONTAL_PADDING / 2, If, SZ.height, ZZ, qf, QZ), nZ) {
            const fZ = If + SZ.height,
              aZ = {
                x: gf,
                y: fZ,
                width: Nf,
                height: LZ.height
              };
            (0, CZ.o)(ZZ, GZ.subtitleBackgroundColor, aZ, lZ), MZ(nZ, (YZ - wZ) / 2 + uZ.HORIZONTAL_PADDING / 2, fZ, LZ.height, ZZ, qf, QZ)
          }
          let sZ = null;
          if (null !== fZ) {
            const {
              filled: QZ,
              fill: aZ,
              back: GZ
            } = Kf(fZ);
            GZ && (ZZ.fillStyle = GZ, ZZ.fillRect(gf, Cf.y, Nf, Cf.height)), ZZ.fillStyle = aZ, ZZ.fillRect(gf, Cf.y, QZ, Cf.height), sZ = {
              x: gf,
              y: Cf.y,
              width: Nf,
              height: Cf.height
            }
          }
          if (AZ) {
            const fZ = [];
            yf(AZ, "nametag") && fZ.push({
              x: gf,
              y: If,
              width: Nf,
              height: SZ.height + (nZ ? LZ.height : 0)
            }), sZ && yf(AZ, "healthbar") && fZ.push(sZ), fZ.length > 0 && function(ZZ, fZ, QZ) {
              const aZ = pf(fZ),
                sZ = aZ / 2,
                GZ = ZZ => ZZ.width > 0 && ZZ.height > 0,
                pZ = QZ.map((ZZ => ({
                  x: ZZ.x + sZ,
                  y: ZZ.y + sZ,
                  width: ZZ.width - aZ,
                  height: ZZ.height - aZ
                }))).filter(GZ);
              if (0 === pZ.length) return;
              const yZ = fZ => {
                const QZ = fZ.filter(GZ);
                if (0 !== QZ.length) {
                  ZZ.beginPath();
                  for (const fZ of QZ) ZZ.rect(fZ.x, fZ.y, fZ.width, fZ.height);
                  ZZ.stroke()
                }
              };
              if (ZZ.save(), (0, CZ.s)(ZZ, "strokeStyle", (0, CZ.i)(ZZ, fZ.colour, (0, CZ.f)(pZ), "black"), "black"), ZZ.lineWidth = aZ, ZZ.lineJoin = "round", "glow" === fZ.style) {
                var rZ;
                (0, CZ.s)(ZZ, "shadowColor", null !== (rZ = (0, RZ.g)(fZ.colour)) && void 0 !== rZ ? rZ : "black", "black"), ZZ.shadowBlur = aZ * jZ, yZ(pZ), yZ(pZ)
              } else if ("double" === fZ.style) {
                yZ(pZ);
                const ZZ = aZ + 2;
                yZ(pZ.map((fZ => ({
                  x: fZ.x + ZZ,
                  y: fZ.y + ZZ,
                  width: fZ.width - 2 * ZZ,
                  height: fZ.height - 2 * ZZ
                }))))
              } else yZ(pZ);
              ZZ.restore()
            }(ZZ, AZ, fZ)
          }
          tZ(QZ, ZZ);
          for (let GZ = 0; GZ < WZ.length; GZ++) {
            const fZ = qf.effectImage(WZ[GZ]);
            fZ && (ZZ.imageSmoothingEnabled = !1, ZZ.drawImage(fZ, 5 + Qf * GZ, 5, ff, ff))
          }
        },
        bar: (ZZ, fZ) => {
          const {
            y: QZ
          } = Cf, aZ = Math.round(gf);
          if (!vf || AZ || "never" === (null === cZ || void 0 === cZ ? void 0 : cZ.display) || Math.abs(aZ - gf) > 1e-6 || !Number.isInteger(QZ) || !Number.isInteger(OZ)) return null;
          if (iZ <= 0 || aZ > 0 || aZ + Nf < Math.ceil(YZ)) return null;
          if (zf ??= Math.max(EZ(qZ, If, SZ.height, fZ), EZ(null !== nZ && void 0 !== nZ ? nZ : [], If + SZ.height, LZ.height, fZ)), !(zf <= QZ)) return null;
          const sZ = {
            top: QZ,
            rows: iZ
          };
          if (null === ZZ) return {
            ...sZ,
            split: 0,
            fill: 0,
            back: 0
          };
          const GZ = Kf(ZZ),
            pZ = DZ(GZ.fill, fZ),
            yZ = GZ.back ? DZ(GZ.back, fZ) : 0;
          return null === pZ || null === yZ ? null : {
            ...sZ,
            split: Math.max(0, aZ + GZ.filled),
            fill: pZ,
            back: yZ
          }
        }
      }
    }
    var gf = QZ(746);

    function If(ZZ) {
      const fZ = /(\d*\.?\d+)px/.exec(ZZ);
      return fZ ? Number(fZ[1]) : null
    }

    function Cf(ZZ) {
      return ZZ.split(/[\s,]+/).pop()
    }
    let Kf = !1;
    const vf = {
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
        drawText: function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          if (sZ <= 0 || GZ <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: pZ,
            scale: yZ
          } = this.setFont(ZZ);
          if (1 !== yZ) {
            ZZ.save();
            try {
              return ZZ.scale(yZ, yZ), {
                height: this.drawLines(ZZ, fZ, QZ / yZ, aZ / yZ, sZ / yZ, GZ / yZ, pZ).height * yZ
              }
            } finally {
              ZZ.restore()
            }
          }
          return this.drawLines(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
        },
        setFont: function(ZZ) {
          const {
            fontStyle: fZ,
            fontVariant: aZ,
            fontWeight: sZ,
            fontSize: GZ,
            font: pZ
          } = this, yZ = [fZ, aZ, sZ, `${GZ}px`, pZ].filter(Boolean).join(" "), rZ = [
            [sZ, `${GZ}px`, Cf(pZ)].filter(Boolean).join(" "), `${GZ}px sans-serif`
          ], NZ = ZZ.font, gZ = function(ZZ, fZ, QZ) {
            for (const aZ of fZ) {
              ZZ.font = aZ;
              const fZ = If(ZZ.font),
                sZ = Cf(aZ);
              if (null !== fZ && Math.abs(fZ - QZ) <= .5 && ZZ.font.toLowerCase().includes(sZ.toLowerCase())) return aZ
            }
            return null
          }(ZZ, [yZ, ...rZ], GZ);
          gZ !== yZ && function(ZZ, fZ, aZ) {
            Kf || (Kf = !0, Promise.resolve().then((() => QZ(1621))).then((QZ => {
              let {
                fW: sZ
              } = QZ;
              sZ(new Error("A canvas didn't take canvasTxt's font"), {
                font: ZZ,
                ZC: fZ,
                drawnWith: null !== aZ && void 0 !== aZ ? aZ : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(yZ, NZ, gZ);
          const IZ = If(ZZ.font);
          return null === gZ && null !== IZ && IZ > 0 ? {
            contextPx: IZ,
            scale: GZ / IZ
          } : {
            contextPx: GZ,
            scale: 1
          }
        },
        shrinkToFit: function(ZZ, fZ, QZ, aZ) {
          const {
            scale: sZ
          } = this.setFont(ZZ), GZ = fZ => fZ.split("\n").reduce(((fZ, QZ) => Math.max(fZ, ZZ.measureText(QZ).width * sZ)), 0);
          if (GZ((0, gf.Q)(fZ)) <= QZ) return 1;
          const {
            text: pZ,
            rows: yZ,
            rowHeight: rZ
          } = this.wrapLines(ZZ, fZ, QZ / sZ), NZ = pZ.split("\n"), gZ = ZZ => (ZZ + 1) * rZ * sZ, IZ = ZZ => "" !== ZZ.trim(), CZ = yZ.findIndex(IZ), KZ = [...yZ].reverse().findIndex(IZ), vZ = gZ(yZ.length - 2 * CZ) > aZ + .8 * this.fontSize, uZ = gZ(yZ.length - 2 * KZ - 2) > aZ - .2 * this.fontSize;
          if (yZ.length === NZ.length || !vZ && !uZ) return 1;
          const qZ = NZ.map((ZZ => ZZ.trim()));
          return 1 === new Set(qZ.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * QZ / GZ(pZ), aZ / gZ(NZ.length)))
        },
        drawLines: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
          const yZ = QZ + sZ,
            rZ = aZ + GZ;
          let NZ, gZ = aZ + GZ / 2 + pZ / 2;
          "right" === this.align ? (NZ = yZ, ZZ.textAlign = "right") : "left" === this.align ? (NZ = QZ, ZZ.textAlign = "left") : (NZ = QZ + sZ / 2, ZZ.textAlign = "center");
          const {
            rows: IZ,
            rowHeight: CZ
          } = this.wrapLines(ZZ, fZ, sZ), KZ = CZ * (IZ.length - 1), vZ = KZ / 2;
          let uZ = aZ;
          "top" === this.vAlign ? gZ = aZ + pZ : "bottom" === this.vAlign ? (gZ = rZ - KZ, uZ = rZ) : (uZ = aZ + GZ / 2, gZ -= vZ), IZ.forEach((fZ => {
            fZ = fZ.trim(), ZZ.fillText(fZ, NZ, gZ), gZ += CZ
          })), this.debug && (ZZ.lineWidth = 3, ZZ.strokeStyle = "#00909e", ZZ.strokeRect(QZ, aZ, sZ, GZ), ZZ.lineWidth = 2, ZZ.strokeStyle = "#f6d743", ZZ.beginPath(), ZZ.moveTo(NZ, aZ), ZZ.lineTo(NZ, rZ), ZZ.stroke(), ZZ.strokeStyle = "#ff6363", ZZ.beginPath(), ZZ.moveTo(QZ, uZ), ZZ.lineTo(yZ, uZ), ZZ.stroke());
          return {
            height: KZ + CZ
          }
        },
        wrapLines: function(ZZ, fZ, QZ) {
          for (const pZ of fZ) {
            ZZ.measureText(pZ).width >= QZ && (fZ = fZ.replace(pZ, ""))
          }
          fZ = (0, gf.Q)(fZ);
          const aZ = [],
            sZ = fZ.split("\n"),
            GZ = this.justify ? ZZ.measureText("\u200a").width : 0;
          return sZ.forEach((fZ => {
            let sZ = ZZ.measureText(fZ).width;
            if (sZ <= QZ) aZ.push(fZ);
            else {
              let pZ = fZ;
              const yZ = QZ;
              let rZ, NZ, gZ;
              for (sZ = ZZ.measureText(pZ).width; sZ > yZ;) {
                for (rZ = 0, NZ = 0, gZ = ""; NZ < yZ;) rZ++, gZ = pZ.substr(0, rZ), NZ = ZZ.measureText(gZ).width;
                rZ--, gZ = gZ.substr(0, rZ);
                const fZ = rZ;
                if (" " !== pZ.substr(rZ, 1)) {
                  for (;
                    " " !== pZ.substr(rZ, 1) && 0 !== rZ;) rZ--;
                  0 === rZ && (rZ = fZ), gZ = pZ.substr(0, rZ)
                }
                gZ = this.justify ? this.justifyLine(ZZ, gZ, GZ, "\u200a", QZ) : gZ, pZ = pZ.substr(rZ), sZ = ZZ.measureText(pZ).width, aZ.push(gZ)
              }
              sZ > 0 && aZ.push(pZ)
            }
          })), {
            text: fZ,
            rows: aZ,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(ZZ, fZ)
          }
        },
        getTextHeight: function(ZZ, fZ) {
          const QZ = ZZ.textBaseline;
          ZZ.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: aZ
          } = ZZ.measureText(fZ);
          return ZZ.textBaseline = QZ, aZ
        },
        justifyLine: function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = fZ.trim(),
            pZ = ZZ.measureText(GZ).width,
            yZ = GZ.split(/\s+/).length - 1,
            rZ = Math.floor((sZ - pZ) / QZ);
          if (yZ <= 0 || rZ <= 0) return GZ;
          const NZ = Math.floor(rZ / yZ);
          let gZ = rZ - yZ * NZ,
            IZ = [];
          for (let CZ = 0; CZ < NZ; CZ++) IZ.push(aZ);
          IZ = IZ.join("");
          return GZ.replace(/\s+/g, (ZZ => {
            const fZ = gZ > 0 ? IZ + aZ : IZ;
            return gZ--, ZZ + fZ
          }))
        }
      },
      uf = 256,
      qf = 1024,
      zf = {
        width: 1,
        height: 7 / 8
      };
    var hf = QZ(8271);
    const of = {
      leaderboard: ""
    };
    var nf = QZ(42205),
      Jf = QZ(42120);
    const bf = 2048,
      Af = 256,
      Wf = 10,
      Sf = 4,
      Lf = 65536,
      ef = new TextDecoder;
    let Mf = nf.v,
      Xf = -1;
    const df = new Map,
      Ef = new Map;
    let tf = 0;
    const Hf = new TextEncoder;

    function Pf(ZZ, fZ) {
      const QZ = Hf.encode(JSON.stringify(fZ)),
        aZ = new Uint8Array(QZ.length + 1);
      return aZ[0] = ZZ, aZ.set(QZ, 1), aZ
    }
    const Uf = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        lg: null,
        hideNameSeed: null
      },
      kf = [Pf(Jf.c.Nametag, Uf), Pf(Jf.c.Nametag, {
        ...Uf,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Pf(Jf.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...aZ.b.map(((ZZ, fZ) => Pf(Jf.c.Board, {
        shared: {
          text: "Ag",
          textSize: fZ
        },
        w: 0,
        h: 0
      })))];

    function Vf(ZZ) {
      nf.l.load().then((() => {
        if (ZZ()) return;
        const fZ = "undefined" === typeof document ? (0, pZ.d)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        fZ && function(ZZ) {
          const fZ = kf.map((fZ => xf(fZ, ZZ)));
          Bf(kf[0], wf())
        }(fZ.canvas)
      }))
    }
    let Df = nf.B;

    function Yf() {
      df.clear(), Ef.clear()
    }

    function Of(ZZ, fZ) {
      const QZ = ZZ.get(fZ);
      return void 0 !== QZ && (ZZ.delete(fZ), ZZ.set(fZ, QZ)), QZ
    }

    function Ff(ZZ, fZ, QZ) {
      ZZ.set(fZ, QZ), ZZ.size > Af && ZZ.delete(ZZ.keys().next().value)
    }

    function Tf(ZZ, fZ) {
      const {
        rest: QZ,
        health: aZ
      } = function(ZZ) {
        const fZ = ZZ.lastIndexOf(OZ) + OZ.length,
          QZ = ZZ.indexOf(",", fZ),
          aZ = ZZ.slice(fZ, QZ),
          sZ = "null" === aZ ? null : Number(aZ);
        return fZ < OZ.length || QZ < 0 || Number.isNaN(sZ) ? {
          rest: ZZ,
          health: YZ(JSON.parse(ZZ).health)
        } : {
          rest: ZZ.slice(0, fZ) + ZZ.slice(QZ),
          health: YZ(sZ)
        }
      }(ZZ);
      let sZ = Of(df, QZ);
      return void 0 === sZ && (sZ = Nf(JSON.parse(ZZ), fZ, Mf), Ff(df, QZ, sZ)), {
        layout: sZ,
        health: aZ
      }
    }

    function Rf(ZZ, fZ, QZ) {
      if (ZZ === Jf.c.Nametag) {
        const {
          layout: ZZ,
          health: aZ
        } = Tf(fZ, QZ);
        return ZZ && {
          width: ZZ.width,
          height: ZZ.height,
          draw: fZ => {
            ZZ.draw(fZ, aZ)
          }
        }
      }
      if (ZZ === Jf.c.MultilineText) {
        var sZ;
        const ZZ = JSON.parse(fZ),
          aZ = JSON.stringify(null !== (sZ = ZZ.box) && void 0 !== sZ ? sZ : null),
          GZ = "number" === typeof ZZ.shown ? ZZ.shown : null;
        let pZ = Of(Ef, aZ);
        void 0 === pZ && (pZ = UZ(ZZ.box, QZ, Mf), Ff(Ef, aZ, pZ));
        const yZ = null === GZ ? null : Math.min(Math.max(0, Math.floor(GZ)), pZ.chars),
          rZ = pZ;
        return {
          width: rZ.width,
          height: rZ.height,
          draw: ZZ => {
            rZ.draw(ZZ, yZ)
          }
        }
      }
      if (ZZ === Jf.c.Board) return function(ZZ, fZ) {
        var QZ;
        if (!fZ.canSeePlayerWrittenText) return null;
        const {
          shared: sZ,
          w: GZ = 0,
          h: pZ = 0
        } = ZZ, yZ = !GZ;
        let rZ;
        if (yZ) {
          var NZ, gZ;
          rZ = null !== (NZ = null === sZ || void 0 === sZ || null === (gZ = sZ.text) || void 0 === gZ ? void 0 : gZ.toString()) && void 0 !== NZ ? NZ : ""
        } else {
          if ("string" !== typeof(null === sZ || void 0 === sZ ? void 0 : sZ.text)) return null;
          rZ = sZ.text
        }
        if ("" === rZ.trim()) return null;
        const IZ = null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.textSize) && void 0 !== QZ ? QZ : 0,
          CZ = aZ.b[IZ].ingameFontSize;
        let KZ = zf,
          vZ = uf;
        yZ || (rZ = (0, aZ.r)(rZ, IZ, GZ, pZ), KZ = (0, aZ.A)(GZ, pZ), vZ = Math.min(uf, qf / Math.max(KZ.width, KZ.height)));
        const uZ = Math.round(vZ * KZ.width),
          qZ = Math.round(vZ * KZ.height),
          zZ = vZ / uf;
        return {
          width: uZ,
          height: qZ,
          draw: ZZ => {
            vf.fontSize = CZ * zZ, vf.fontWeight = "bold", vf.font = "'Jetbrains Mono', monospace";
            const fZ = yZ ? 1 : vf.shrinkToFit(ZZ, rZ, uZ, qZ),
              QZ = zZ * fZ;
            vf.fontSize = CZ * QZ, vf.drawText(ZZ, rZ, 0, (-10 - 7 * IZ) * QZ, uZ, qZ)
          }
        }
      }(JSON.parse(fZ), Mf);
      if (ZZ === Jf.c.Leaderboard) return function(ZZ, fZ, QZ) {
        var aZ;
        const sZ = (0, hf.i)(ZZ.opts, of),
          GZ = (0, hf.d)(sZ, QZ),
          pZ = {
            top: (0, hf.h)(sZ, (0, hf.m)(ZZ.top)),
            around: null !== (aZ = ZZ.around) && void 0 !== aZ ? aZ : null,
            showPlayerText: fZ.canSeePlayerWrittenText,
            localPlayerDbId: fZ.localPlayerDbId
          };
        return {
          width: GZ.pixelWidth,
          height: GZ.pixelHeight,
          draw: ZZ => {
            const {
              a: fZ,
              d: QZ
            } = ZZ.getTransform();
            (0, hf.b)(ZZ, Math.round(GZ.pixelWidth * fZ), Math.round(GZ.pixelHeight * QZ), GZ, sZ, pZ)
          }
        }
      }(JSON.parse(fZ), Mf, bf);
      throw new Error(`unknown text plane kind ${ZZ}`)
    }

    function mf(ZZ, fZ) {
      tf < Wf && (tf++, console.warn(`[bloxd-wasm-client] ${ZZ}`, fZ))
    }
    const lf = 2 ** Math.floor(Math.log2(bf));

    function xf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ZZ.length < 2) return [0, 0];
        const rZ = (0, pZ.c)(fZ);
        if (!rZ) return [0, 0];
        const NZ = Df();
        NZ !== Xf && (Xf = NZ, Yf());
        const [gZ] = ZZ, IZ = ef.decode(ZZ.subarray(1));
        gZ !== Jf.c.Board && gZ !== Jf.c.Leaderboard || (Mf.boardDrawn(IZ, gZ === Jf.c.Leaderboard), Mf.canSeePlayerWrittenText && Mf.glyphsShown(IZ));
        const CZ = gZ === Jf.c.Leaderboard && (0, GZ.l)("boards") ? performance.now() : null;
        let KZ;
        rZ.save();
        try {
          KZ = Rf(gZ, IZ, rZ)
        } finally {
          rZ.restore()
        }
        if (null === KZ || !(KZ.width > 0 && KZ.height > 0)) return [0, 0];
        const vZ = Math.min(1, bf / KZ.width, bf / KZ.height),
          uZ = ZZ => aZ ? function(ZZ) {
            const fZ = 2 ** Math.ceil(Math.log2(ZZ));
            return Math.min(lf, fZ - ZZ > ZZ - fZ / 2 ? fZ / 2 : fZ)
          }(ZZ) : Math.min(bf, Math.ceil(ZZ * vZ)),
          [qZ, zZ] = [uZ(KZ.width), uZ(KZ.height)];
        ! function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = Math.max(ZZ.width, QZ),
            pZ = Math.max(ZZ.height, aZ),
            yZ = sZ || GZ * pZ > Math.max(Sf * QZ * aZ, Lf),
            [rZ, NZ] = yZ ? [QZ, aZ] : [GZ, pZ];
          rZ === ZZ.width && NZ === ZZ.height ? fZ.clearRect(0, 0, rZ, NZ) : (ZZ.width = rZ, ZZ.height = NZ)
        }(fZ, rZ, qZ, zZ, QZ), rZ.save();
        try {
          const [ZZ, fZ] = aZ ? [qZ / KZ.width, zZ / KZ.height] : [vZ, vZ];
          1 === ZZ && 1 === fZ || rZ.scale(ZZ, fZ), KZ.draw(rZ)
        } finally {
          rZ.restore()
        }
        if (null !== CZ) try {
          (0, sZ.l)(IZ, qZ, zZ, performance.now() - CZ)
        } catch (yZ) {
          mf("could not count a leaderboard raster", yZ)
        }
        return [qZ, zZ]
      } catch (yZ) {
        mf("could not raster a text plane", yZ);
        try {
          fZ.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function wf() {
      return Df() >>> 0
    }
    let jf = null;

    function Bf(ZZ, fZ) {
      try {
        if (fZ !== wf() || fZ !== Xf >>> 0) return null;
        if (jf ??= (0, pZ.d)(1, 1), !jf) return null;
        const {
          layout: QZ,
          health: aZ
        } = Tf(ef.decode(ZZ.subarray(1)), jf);
        if (!QZ || QZ.width > bf || QZ.height > bf) return null;
        const sZ = QZ.bar(aZ, jf);
        return sZ && Uint32Array.of(sZ.top, sZ.rows, sZ.split, sZ.fill, sZ.back)
      } catch (QZ) {
        return mf("could not work out a health bar", QZ), null
      }
    }
    xf.barRows = Bf, xf.textStamp = wf
  },
  10258: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      let fZ = GZ[ZZ];
      const QZ = ZZ.split(" ");
      if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
        const ZZ = QZ.join(" "),
          aZ = sZ[ZZ];
        aZ && (fZ = aZ)
      }
      return fZ
    }
    QZ.d(fZ, {
      e: () => GZ,
      i: () => aZ
    });
    const sZ = {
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
      GZ = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42202: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => gZ,
      E: () => IZ,
      G: () => oZ,
      J: () => zZ,
      L: () => hZ,
      P: () => JZ,
      b: () => sZ,
      f: () => vZ,
      j: () => pZ,
      m: () => uZ,
      q: () => nZ,
      r: () => CZ,
      t: () => cZ,
      w: () => GZ
    });
    var aZ = QZ(2586);
    const sZ = [{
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

    function GZ(ZZ) {
      return (0, aZ.o)(ZZ.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function pZ(ZZ, fZ) {
      const {
        numLines: QZ,
        charsPerLine: aZ
      } = sZ[fZ];
      return bZ(ZZ, QZ, aZ, !1)
    }
    const yZ = 7 / 8,
      rZ = .25,
      NZ = 8;

    function gZ(ZZ, fZ) {
      return {
        width: Math.min(ZZ, NZ) - 2 * rZ,
        height: Math.min(fZ, NZ) - 2 * rZ
      }
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = gZ(ZZ, fZ),
        {
          numLines: GZ,
          charsPerLine: pZ
        } = sZ[QZ];
      return {
        numLines: Math.max(1, Math.floor(GZ / yZ * aZ.height)),
        charsPerLine: Math.max(1, Math.floor(pZ * aZ.width))
      }
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const {
        numLines: sZ,
        charsPerLine: GZ
      } = IZ(QZ, aZ, fZ);
      return bZ(ZZ, sZ, GZ, !1)
    }
    const KZ = Math.max(...sZ.map(((ZZ, fZ) => {
        const {
          numLines: QZ,
          charsPerLine: aZ
        } = IZ(NZ, NZ, fZ);
        return QZ * (3 * aZ + 1)
      }))),
      vZ = (Math.max(17e3, KZ + 1e3), 32e3);

    function uZ(ZZ) {
      return ZZ.slice(0, vZ)
    }
    const qZ = 512e3,
      zZ = 64,
      hZ = qZ;

    function oZ(ZZ) {
      const fZ = Math.max(0, hZ - ZZ);
      return Math.min(qZ, fZ)
    }

    function nZ(ZZ, fZ) {
      return ZZ.slice(0, oZ(fZ))
    }
    const JZ = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      sg: {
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

    function cZ(ZZ, fZ) {
      const {
        numLines: QZ,
        charsPerLine: aZ
      } = JZ[fZ];
      return bZ(ZZ, QZ, aZ, !1)
    }

    function bZ(ZZ, fZ, QZ, aZ, sZ) {
      (sZ || aZ) && (ZZ = ZZ.slice(0, null !== sZ && void 0 !== sZ ? sZ : fZ * QZ));
      const GZ = ZZ.split("\n");
      if (GZ.length > fZ && GZ.splice(fZ, GZ.length - fZ), !aZ)
        for (let pZ = 0; pZ < GZ.length; pZ++) {
          const ZZ = GZ[pZ];
          ZZ.length > QZ && (GZ[pZ] = ZZ.substring(0, QZ), GZ.length < fZ && GZ.splice(pZ + 1, 0, ZZ.substring(QZ)))
        }
      return GZ.join("\n")
    }
  },
  42144: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => uZ,
      i: () => vZ,
      m: () => IZ
    });
    var aZ = QZ(39965);
    const sZ = !1,
      GZ = 12e3,
      pZ = 101,
      yZ = aZ.b,
      rZ = (() => {
        const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
          fZ = 1e3 / yZ,
          QZ = [0, 0];
        for (let aZ = 2; aZ <= pZ; aZ++) QZ.push(QZ[aZ - 1] + Math.round(fZ * ZZ ** (aZ - 2)) * yZ);
        return QZ
      })();

    function NZ(ZZ) {
      return ZZ < pZ ? rZ[ZZ + 1] - rZ[ZZ] : GZ
    }

    function gZ(ZZ) {
      return ZZ <= pZ ? rZ[Math.max(ZZ, 1)] : rZ[pZ] + (ZZ - pZ) * GZ
    }

    function IZ(ZZ) {
      let fZ;
      if (ZZ >= rZ[pZ]) fZ = pZ + Math.floor((ZZ - rZ[pZ]) / GZ);
      else
        for (fZ = 1; rZ[fZ + 1] <= ZZ;) fZ++;
      return {
        level: fZ,
        xpIntoLevel: ZZ - gZ(fZ),
        xpForNextLevel: NZ(fZ)
      }
    }
    const CZ = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      KZ = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function vZ(ZZ) {
      return KZ[function(ZZ) {
        var fZ;
        return (null !== (fZ = CZ.findLast((fZ => {
          let [, QZ] = fZ;
          return ZZ >= QZ
        }))) && void 0 !== fZ ? fZ : CZ[0])[0]
      }(ZZ)]
    }
    const uZ = "trophy"
  },
  10251: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      h: () => sZ
    });
    const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39965: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = 10
  },
  8407: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42221: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42230: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);