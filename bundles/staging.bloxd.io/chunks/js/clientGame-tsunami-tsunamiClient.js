export const id = 35;
export const ids = [35];
export const modules = {
  66163: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => SI
    });
    var AI = eI(9698);
    const XI = 1e3 / 3;

    function aI(II, LI, eI) {
      if ("parenthetical-seconds" === LI) return ` (${II}s)`;
      const AI = `${Math.floor(II/60)}:${(II%60).toString().padStart(2,"0")}`;
      return eI ? `${eI}${AI}` : AI
    }

    function KI(II, LI, eI, XI, aI) {
      var KI;
      const SI = {
        ...XI.baseNametag
      };
      SI.content = [...null !== (KI = XI.baseNametag.content) && void 0 !== KI ? KI : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,AI.e)(aI)}`
      }], II.setOtherEntitySetting(LI, eI, "nameTagInfo", SI)
    }
    const SI = function(II, LI, eI, AI) {
      let SI, {
        localPlayerId: fI
      } = AI;
      const GI = new Map,
        uI = new Map;
      let yI = 0,
        TI = 0;
      return {
        onCreate: II => {
          SI = II
        },
        gy: II => {
          const LI = Date.now();
          for (const [AI, XI] of GI) {
            const II = Math.floor((LI - XI.startTime) / 1e3),
              KI = Math.max(0, XI.remainingSeconds - II);
            if (KI === XI.lastRenderedSecond) continue;
            XI.lastRenderedSecond = KI;
            const uI = {
                str: aI(KI, XI.format, XI.prefix),
                style: XI.style
              },
              yI = {
                ...XI.baseNametag
              };
            var eI;
            if ("content" === XI.location) yI.content = [...null !== (eI = XI.baseNametag.content) && void 0 !== eI ? eI : [], uI];
            else yI.subtitle = [uI];
            SI.setOtherEntitySetting(fI, AI, "nameTagInfo", yI), KI <= 0 && GI.delete(AI)
          }
          if (uI.size > 0 && LI - yI >= XI) {
            yI = LI, TI = (TI + 1) % 3;
            let II = 0;
            for (const [eI, AI] of uI) {
              if (II++ % 3 !== TI) continue;
              const XI = Math.floor((LI - AI.startTime) / 1e3);
              if (XI === AI.lastRenderedSecond) continue;
              AI.lastRenderedSecond = XI;
              const aI = AI.accumulatedIncome + AI.incomePerSecond * BigInt(XI);
              KI(SI, fI, eI, AI, aI)
            }
          }
        },
        onReceivedMessageFromServer: (II, LI) => {
          if ("startCountdown" === II) GI.set(LI.eId, {
            baseNametag: LI.baseNametag,
            remainingSeconds: LI.remainingSeconds,
            startTime: Date.now(),
            format: LI.format,
            location: LI.location,
            prefix: LI.prefix,
            style: LI.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === II) GI.delete(LI.eId);
          else if ("startIncomeTicking" === II) {
            const II = {
              baseNametag: LI.baseNametag,
              accumulatedIncome: BigInt(LI.accumulatedIncome),
              incomePerSecond: BigInt(LI.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            uI.set(LI.eId, II), KI(SI, fI, LI.eId, II, II.accumulatedIncome)
          } else "stopIncomeTicking" === II && uI.delete(LI.eId) && SI.setOtherEntitySetting(fI, LI.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (II, LI, eI, AI, XI, aI) => {
          if (aI && "Mesh" === SI.getEntityType(aI)) {
            const LI = SI.getEntityName(aI);
            "Upgrades" === LI ? SI.openShop(II, !1, "Upgrades") : "Items" === LI ? SI.openShop(II, !1, "Items") : "Prestige" === LI ? SI.openShop(II, !1, "Prestige") : "Collections" === LI ? SI.openShop(II, !1, "Collections") : "Base Skins" === LI ? SI.openShop(II, !1, "Base Skins") : "Gauntlet" === LI ? SI.openShop(II, !1, "Gauntlet") : "Diamond Shop" === LI && SI.openShop(II, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  9698: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => KI
    });
    const AI = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function XI(II) {
      let LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const LI = II < 0 ? "-" : "",
            eI = Math.abs(II);
          return eI >= 10 ? `${LI}${eI.toFixed(1).replace(/\.0$/,"")}` : `${LI}${eI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        LI = BigInt(Math.floor(II))
      } else LI = II;
      const XI = LI < 0n ? -LI : LI,
        aI = LI < 0n ? "-" : "",
        KI = XI.toString();
      if (KI.length <= eI) return `${aI}${KI}`;
      const SI = 3 * Math.floor((KI.length - 1) / 3);
      if (SI < 3) return `${aI}${KI}`;
      if (SI > 3 * AI.length) {
        const II = KI[0],
          LI = KI.slice(1, 3).replace(/0+$/, "");
        return `${aI}${LI?`${II}.${LI}`:II}e${KI.length-1}`
      }
      const {
        threshold: fI,
        suffix: GI
      } = AI[AI.length - SI / 3], uI = XI / fI, yI = Number(1000n * (XI % fI) / fI), TI = Number(uI) + yI / 1e3;
      let HI;
      return HI = TI >= 100 ? Math.floor(TI).toString() : TI >= 10 ? TI.toFixed(1).replace(/\.0$/, "") : TI.toFixed(2).replace(/\.?0+$/, ""), `${aI}${HI}${GI}`
    }
    const aI = AI.map((II => {
      let {
        threshold: LI,
        suffix: eI
      } = II;
      return {
        threshold: Number(LI),
        suffix: eI
      }
    })).filter((II => {
      let {
        threshold: LI
      } = II;
      return Number.isFinite(LI)
    }));

    function KI(II) {
      const LI = Math.abs(II),
        eI = II < 0 ? "-" : "";
      for (const {
          threshold: AI,
          suffix: XI
        }
        of aI)
        if (LI >= AI) {
          const II = LI / AI;
          if (II >= 1e3) return `${eI}${LI.toExponential(2).replace("e+","e")}`;
          let aI;
          return aI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${eI}${aI}${XI}`
        } return `${eI}${LI}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);