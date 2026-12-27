export const id = 8;
export const ids = [8];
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
  8258: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startBoardRasterDebug: () => uZ
    });
    var aZ = QZ(8263);
    const sZ = 6e4,
      GZ = 5,
      pZ = [...aZ.b.values(), aZ.f];
    var yZ = QZ(2275);
    const rZ = 1e3,
      NZ = [];
    let gZ = 0,
      IZ = 0,
      CZ = 0,
      KZ = 0,
      vZ = !1;

    function uZ() {
      (0, yZ.m)() && (0, yZ.s)((() => {
        zZ(), hZ()
      })), KZ = Date.now(), document.addEventListener("visibilitychange", (() => {
        vZ ||= document.hidden
      })), setInterval(qZ, rZ)
    }

    function qZ() {
      const ZZ = Date.now(),
        fZ = Math.max(0, ZZ - KZ);
      KZ = ZZ;
      const QZ = vZ || document.hidden;
      if (vZ = document.hidden, null === (0, aZ.i)()) return zZ(), void(0, aZ.g)();
      IZ += fZ, QZ && (CZ += fZ), IZ >= sZ && zZ()
    }

    function zZ() {
      const ZZ = (0, aZ.m)();
      if (0 === ZZ.size && (0 === IZ || CZ >= IZ)) return IZ = 0, void(CZ = 0);
      const fZ = function(ZZ) {
        let {
          minute: fZ,
          hubMs: QZ,
          hiddenMs: aZ,
          counts: sZ
        } = ZZ;
        const GZ = [`boards v1 min=${fZ} hubS=${Math.round(QZ/1e3)} hidS=${Math.round(aZ/1e3)}`];
        for (const yZ of pZ) {
          const ZZ = sZ.get(yZ);
          if (void 0 === ZZ || 0 === ZZ.rasters) continue;
          const fZ = (ZZ.pixels / 1e6).toFixed(1);
          GZ.push(`${yZ}=${ZZ.rasters}/${ZZ.first}/${ZZ.same}/${ZZ.top}/${ZZ.around}/${ZZ.opts}/${fZ}/${Math.round(ZZ.ms)}`)
        }
        return 1 === GZ.length && GZ.push("none"), GZ.join(" ")
      }({
        minute: gZ,
        hubMs: IZ,
        hiddenMs: CZ,
        counts: ZZ
      });
      gZ++, IZ = 0, CZ = 0, (0, yZ.m)() ? (NZ.push(fZ), NZ.length >= GZ && hZ()) : (0, yZ.i)("boards", fZ)
    }

    function hZ() {
      for (const ZZ of NZ.splice(0))(0, yZ.i)("boards", ZZ)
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
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);