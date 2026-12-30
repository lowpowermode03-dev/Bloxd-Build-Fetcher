export const id = 35;
export const ids = [35];
export const modules = {
  66804: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => VK
    });
    var pK = iK(10827);
    const aK = 1e3 / 3;

    function AK(KK, wK, iK) {
      if ("parenthetical-seconds" === wK) return ` (${KK}s)`;
      const pK = `${Math.floor(KK/60)}:${(KK%60).toString().padStart(2,"0")}`;
      return iK ? `${iK}${pK}` : pK
    }

    function XK(KK, wK, iK, aK, AK) {
      var XK;
      const VK = {
        ...aK.baseNametag
      };
      VK.content = [...null !== (XK = aK.baseNametag.content) && void 0 !== XK ? XK : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,pK.c)(AK)}`
      }], KK.setOtherEntitySetting(wK, iK, "nameTagInfo", VK)
    }
    const VK = function(KK, wK, iK, pK) {
      let VK, {
        localPlayerId: rK
      } = pK;
      const QK = new Map,
        WK = new Map;
      let UK = 0,
        vK = 0;
      return {
        onCreate: KK => {
          VK = KK
        },
        wv: KK => {
          const wK = Date.now();
          for (const [pK, aK] of QK) {
            const KK = Math.floor((wK - aK.startTime) / 1e3),
              XK = Math.max(0, aK.remainingSeconds - KK);
            if (XK === aK.lastRenderedSecond) continue;
            aK.lastRenderedSecond = XK;
            const WK = {
                str: AK(XK, aK.format, aK.prefix),
                style: aK.style
              },
              UK = {
                ...aK.baseNametag
              };
            var iK;
            if ("content" === aK.location) UK.content = [...null !== (iK = aK.baseNametag.content) && void 0 !== iK ? iK : [], WK];
            else UK.subtitle = [WK];
            VK.setOtherEntitySetting(rK, pK, "nameTagInfo", UK), XK <= 0 && QK.delete(pK)
          }
          if (WK.size > 0 && wK - UK >= aK) {
            UK = wK, vK = (vK + 1) % 3;
            let KK = 0;
            for (const [iK, pK] of WK) {
              if (KK++ % 3 !== vK) continue;
              const aK = Math.floor((wK - pK.startTime) / 1e3);
              if (aK === pK.lastRenderedSecond) continue;
              pK.lastRenderedSecond = aK;
              const AK = pK.accumulatedIncome + pK.incomePerSecond * BigInt(aK);
              XK(VK, rK, iK, pK, AK)
            }
          }
        },
        onReceivedMessageFromServer: (KK, wK) => {
          if ("startCountdown" === KK) QK.set(wK.eId, {
            baseNametag: wK.baseNametag,
            remainingSeconds: wK.remainingSeconds,
            startTime: Date.now(),
            format: wK.format,
            location: wK.location,
            prefix: wK.prefix,
            style: wK.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === KK) QK.delete(wK.eId);
          else if ("startIncomeTicking" === KK) {
            const KK = {
              baseNametag: wK.baseNametag,
              accumulatedIncome: BigInt(wK.accumulatedIncome),
              incomePerSecond: BigInt(wK.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            WK.set(wK.eId, KK), XK(VK, rK, wK.eId, KK, KK.accumulatedIncome)
          } else "stopIncomeTicking" === KK && WK.delete(wK.eId) && VK.setOtherEntitySetting(rK, wK.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (KK, wK, iK, pK, aK, AK) => {
          if (AK && "Mesh" === VK.getEntityType(AK)) {
            const wK = VK.getEntityName(AK);
            "Upgrades" === wK ? VK.openShop(KK, !1, "Upgrades") : "Items" === wK ? VK.openShop(KK, !1, "Items") : "Prestige" === wK ? VK.openShop(KK, !1, "Prestige") : "Collections" === wK ? VK.openShop(KK, !1, "Collections") : "Base Skins" === wK ? VK.openShop(KK, !1, "Base Skins") : "Gauntlet" === wK ? VK.openShop(KK, !1, "Gauntlet") : "Diamond Shop" === wK && VK.openShop(KK, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10827: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      e: () => XK
    });
    const pK = [{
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

    function aK(KK) {
      let wK, iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof KK) {
        if (!Number.isFinite(KK)) return "0";
        if (Math.abs(KK) < 100) {
          const wK = KK < 0 ? "-" : "",
            iK = Math.abs(KK);
          return iK >= 10 ? `${wK}${iK.toFixed(1).replace(/\.0$/,"")}` : `${wK}${iK.toFixed(2).replace(/\.?0+$/,"")}`
        }
        wK = BigInt(Math.floor(KK))
      } else wK = KK;
      const aK = wK < 0n ? -wK : wK,
        AK = wK < 0n ? "-" : "",
        XK = aK.toString();
      if (XK.length <= iK) return `${AK}${XK}`;
      const VK = 3 * Math.floor((XK.length - 1) / 3);
      if (VK < 3) return `${AK}${XK}`;
      if (VK > 3 * pK.length) {
        const KK = XK[0],
          wK = XK.slice(1, 3).replace(/0+$/, "");
        return `${AK}${wK?`${KK}.${wK}`:KK}e${XK.length-1}`
      }
      const {
        threshold: rK,
        suffix: QK
      } = pK[pK.length - VK / 3], WK = aK / rK, UK = Number(1000n * (aK % rK) / rK), vK = Number(WK) + UK / 1e3;
      let sK;
      return sK = vK >= 100 ? Math.floor(vK).toString() : vK >= 10 ? vK.toFixed(1).replace(/\.0$/, "") : vK.toFixed(2).replace(/\.?0+$/, ""), `${AK}${sK}${QK}`
    }
    const AK = pK.map((KK => {
      let {
        threshold: wK,
        suffix: iK
      } = KK;
      return {
        threshold: Number(wK),
        suffix: iK
      }
    })).filter((KK => {
      let {
        threshold: wK
      } = KK;
      return Number.isFinite(wK)
    }));

    function XK(KK) {
      const wK = Math.abs(KK),
        iK = KK < 0 ? "-" : "";
      for (const {
          threshold: pK,
          suffix: aK
        }
        of AK)
        if (wK >= pK) {
          const KK = wK / pK;
          if (KK >= 1e3) return `${iK}${wK.toExponential(2).replace("e+","e")}`;
          let AK;
          return AK = KK >= 100 ? Math.floor(KK).toString() : KK >= 10 ? KK.toFixed(1).replace(/\.0$/, "") : KK.toFixed(2).replace(/\.?0+$/, ""), `${iK}${AK}${aK}`
        } return `${iK}${wK}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);