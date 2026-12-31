export const id = 35;
export const ids = [35];
export const modules = {
  67420: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => HU
    });
    var EU = aU(10837);
    const cU = 1e3 / 3;

    function XU(UU, pU, aU) {
      if ("parenthetical-seconds" === pU) return ` (${UU}s)`;
      const EU = `${Math.floor(UU/60)}:${(UU%60).toString().padStart(2,"0")}`;
      return aU ? `${aU}${EU}` : EU
    }

    function dU(UU, pU, aU, cU, XU) {
      var dU;
      const HU = {
        ...cU.baseNametag
      };
      HU.content = [...null !== (dU = cU.baseNametag.content) && void 0 !== dU ? dU : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,EU.e)(XU)}`
      }], UU.setOtherEntitySetting(pU, aU, "nameTagInfo", HU)
    }
    const HU = function(UU, pU, aU, EU) {
      let HU, {
        localPlayerId: sU
      } = EU;
      const hU = new Map,
        DU = new Map;
      let vU = 0,
        AU = 0;
      return {
        onCreate: UU => {
          HU = UU
        },
        rA: UU => {
          const pU = Date.now();
          for (const [EU, cU] of hU) {
            const UU = Math.floor((pU - cU.startTime) / 1e3),
              dU = Math.max(0, cU.remainingSeconds - UU);
            if (dU === cU.lastRenderedSecond) continue;
            cU.lastRenderedSecond = dU;
            const DU = {
                str: XU(dU, cU.format, cU.prefix),
                style: cU.style
              },
              vU = {
                ...cU.baseNametag
              };
            var aU;
            if ("content" === cU.location) vU.content = [...null !== (aU = cU.baseNametag.content) && void 0 !== aU ? aU : [], DU];
            else vU.subtitle = [DU];
            HU.setOtherEntitySetting(sU, EU, "nameTagInfo", vU), dU <= 0 && hU.delete(EU)
          }
          if (DU.size > 0 && pU - vU >= cU) {
            vU = pU, AU = (AU + 1) % 3;
            let UU = 0;
            for (const [aU, EU] of DU) {
              if (UU++ % 3 !== AU) continue;
              const cU = Math.floor((pU - EU.startTime) / 1e3);
              if (cU === EU.lastRenderedSecond) continue;
              EU.lastRenderedSecond = cU;
              const XU = EU.accumulatedIncome + EU.incomePerSecond * BigInt(cU);
              dU(HU, sU, aU, EU, XU)
            }
          }
        },
        onReceivedMessageFromServer: (UU, pU) => {
          if ("startCountdown" === UU) hU.set(pU.eId, {
            baseNametag: pU.baseNametag,
            remainingSeconds: pU.remainingSeconds,
            startTime: Date.now(),
            format: pU.format,
            location: pU.location,
            prefix: pU.prefix,
            style: pU.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === UU) hU.delete(pU.eId);
          else if ("startIncomeTicking" === UU) {
            const UU = {
              baseNametag: pU.baseNametag,
              accumulatedIncome: BigInt(pU.accumulatedIncome),
              incomePerSecond: BigInt(pU.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            DU.set(pU.eId, UU), dU(HU, sU, pU.eId, UU, UU.accumulatedIncome)
          } else "stopIncomeTicking" === UU && DU.delete(pU.eId) && HU.setOtherEntitySetting(sU, pU.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (UU, pU, aU, EU, cU, XU) => {
          if (XU && "Mesh" === HU.getEntityType(XU)) {
            const pU = HU.getEntityName(XU);
            "Upgrades" === pU ? HU.openShop(UU, !1, "Upgrades") : "Items" === pU ? HU.openShop(UU, !1, "Items") : "Prestige" === pU ? HU.openShop(UU, !1, "Prestige") : "Collections" === pU ? HU.openShop(UU, !1, "Collections") : "Base Skins" === pU ? HU.openShop(UU, !1, "Base Skins") : "Gauntlet" === pU ? HU.openShop(UU, !1, "Gauntlet") : "Diamond Shop" === pU && HU.openShop(UU, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10837: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => dU
    });
    const EU = [{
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

    function cU(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const pU = UU < 0 ? "-" : "",
            aU = Math.abs(UU);
          return aU >= 10 ? `${pU}${aU.toFixed(1).replace(/\.0$/,"")}` : `${pU}${aU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        pU = BigInt(Math.floor(UU))
      } else pU = UU;
      const cU = pU < 0n ? -pU : pU,
        XU = pU < 0n ? "-" : "",
        dU = cU.toString();
      if (dU.length <= aU) return `${XU}${dU}`;
      const HU = 3 * Math.floor((dU.length - 1) / 3);
      if (HU < 3) return `${XU}${dU}`;
      if (HU > 3 * EU.length) {
        const UU = dU[0],
          pU = dU.slice(1, 3).replace(/0+$/, "");
        return `${XU}${pU?`${UU}.${pU}`:UU}e${dU.length-1}`
      }
      const {
        threshold: sU,
        suffix: hU
      } = EU[EU.length - HU / 3], DU = cU / sU, vU = Number(1000n * (cU % sU) / sU), AU = Number(DU) + vU / 1e3;
      let nU;
      return nU = AU >= 100 ? Math.floor(AU).toString() : AU >= 10 ? AU.toFixed(1).replace(/\.0$/, "") : AU.toFixed(2).replace(/\.?0+$/, ""), `${XU}${nU}${hU}`
    }
    const XU = EU.map((UU => {
      let {
        threshold: pU,
        suffix: aU
      } = UU;
      return {
        threshold: Number(pU),
        suffix: aU
      }
    })).filter((UU => {
      let {
        threshold: pU
      } = UU;
      return Number.isFinite(pU)
    }));

    function dU(UU) {
      const pU = Math.abs(UU),
        aU = UU < 0 ? "-" : "";
      for (const {
          threshold: EU,
          suffix: cU
        }
        of XU)
        if (pU >= EU) {
          const UU = pU / EU;
          if (UU >= 1e3) return `${aU}${pU.toExponential(2).replace("e+","e")}`;
          let XU;
          return XU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${aU}${XU}${cU}`
        } return `${aU}${pU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);