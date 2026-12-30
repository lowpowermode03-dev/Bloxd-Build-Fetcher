export const id = 35;
export const ids = [35];
export const modules = {
  66979: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => vD
    });
    var cD = aD(10724);
    const mD = 1e3 / 3;

    function kD(DD, ED, aD) {
      if ("parenthetical-seconds" === ED) return ` (${DD}s)`;
      const cD = `${Math.floor(DD/60)}:${(DD%60).toString().padStart(2,"0")}`;
      return aD ? `${aD}${cD}` : cD
    }

    function TD(DD, ED, aD, mD, kD) {
      var TD;
      const vD = {
        ...mD.baseNametag
      };
      vD.content = [...null !== (TD = mD.baseNametag.content) && void 0 !== TD ? TD : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,cD.b)(kD)}`
      }], DD.setOtherEntitySetting(ED, aD, "nameTagInfo", vD)
    }
    const vD = function(DD, ED, aD, cD) {
      let vD, {
        localPlayerId: nD
      } = cD;
      const sD = new Map,
        ID = new Map;
      let uD = 0,
        yD = 0;
      return {
        onCreate: DD => {
          vD = DD
        },
        My: DD => {
          const ED = Date.now();
          for (const [cD, mD] of sD) {
            const DD = Math.floor((ED - mD.startTime) / 1e3),
              TD = Math.max(0, mD.remainingSeconds - DD);
            if (TD === mD.lastRenderedSecond) continue;
            mD.lastRenderedSecond = TD;
            const ID = {
                str: kD(TD, mD.format, mD.prefix),
                style: mD.style
              },
              uD = {
                ...mD.baseNametag
              };
            var aD;
            if ("content" === mD.location) uD.content = [...null !== (aD = mD.baseNametag.content) && void 0 !== aD ? aD : [], ID];
            else uD.subtitle = [ID];
            vD.setOtherEntitySetting(nD, cD, "nameTagInfo", uD), TD <= 0 && sD.delete(cD)
          }
          if (ID.size > 0 && ED - uD >= mD) {
            uD = ED, yD = (yD + 1) % 3;
            let DD = 0;
            for (const [aD, cD] of ID) {
              if (DD++ % 3 !== yD) continue;
              const mD = Math.floor((ED - cD.startTime) / 1e3);
              if (mD === cD.lastRenderedSecond) continue;
              cD.lastRenderedSecond = mD;
              const kD = cD.accumulatedIncome + cD.incomePerSecond * BigInt(mD);
              TD(vD, nD, aD, cD, kD)
            }
          }
        },
        onReceivedMessageFromServer: (DD, ED) => {
          if ("startCountdown" === DD) sD.set(ED.eId, {
            baseNametag: ED.baseNametag,
            remainingSeconds: ED.remainingSeconds,
            startTime: Date.now(),
            format: ED.format,
            location: ED.location,
            prefix: ED.prefix,
            style: ED.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === DD) sD.delete(ED.eId);
          else if ("startIncomeTicking" === DD) {
            const DD = {
              baseNametag: ED.baseNametag,
              accumulatedIncome: BigInt(ED.accumulatedIncome),
              incomePerSecond: BigInt(ED.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            ID.set(ED.eId, DD), TD(vD, nD, ED.eId, DD, DD.accumulatedIncome)
          } else "stopIncomeTicking" === DD && ID.delete(ED.eId) && vD.setOtherEntitySetting(nD, ED.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (DD, ED, aD, cD, mD, kD) => {
          if (kD && "Mesh" === vD.getEntityType(kD)) {
            const ED = vD.getEntityName(kD);
            "Upgrades" === ED ? vD.openShop(DD, !1, "Upgrades") : "Items" === ED ? vD.openShop(DD, !1, "Items") : "Prestige" === ED ? vD.openShop(DD, !1, "Prestige") : "Collections" === ED ? vD.openShop(DD, !1, "Collections") : "Base Skins" === ED ? vD.openShop(DD, !1, "Base Skins") : "Gauntlet" === ED ? vD.openShop(DD, !1, "Gauntlet") : "Diamond Shop" === ED && vD.openShop(DD, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10724: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => TD
    });
    const cD = [{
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

    function mD(DD) {
      let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof DD) {
        if (!Number.isFinite(DD)) return "0";
        if (Math.abs(DD) < 100) {
          const ED = DD < 0 ? "-" : "",
            aD = Math.abs(DD);
          return aD >= 10 ? `${ED}${aD.toFixed(1).replace(/\.0$/,"")}` : `${ED}${aD.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ED = BigInt(Math.floor(DD))
      } else ED = DD;
      const mD = ED < 0n ? -ED : ED,
        kD = ED < 0n ? "-" : "",
        TD = mD.toString();
      if (TD.length <= aD) return `${kD}${TD}`;
      const vD = 3 * Math.floor((TD.length - 1) / 3);
      if (vD < 3) return `${kD}${TD}`;
      if (vD > 3 * cD.length) {
        const DD = TD[0],
          ED = TD.slice(1, 3).replace(/0+$/, "");
        return `${kD}${ED?`${DD}.${ED}`:DD}e${TD.length-1}`
      }
      const {
        threshold: nD,
        suffix: sD
      } = cD[cD.length - vD / 3], ID = mD / nD, uD = Number(1000n * (mD % nD) / nD), yD = Number(ID) + uD / 1e3;
      let SD;
      return SD = yD >= 100 ? Math.floor(yD).toString() : yD >= 10 ? yD.toFixed(1).replace(/\.0$/, "") : yD.toFixed(2).replace(/\.?0+$/, ""), `${kD}${SD}${sD}`
    }
    const kD = cD.map((DD => {
      let {
        threshold: ED,
        suffix: aD
      } = DD;
      return {
        threshold: Number(ED),
        suffix: aD
      }
    })).filter((DD => {
      let {
        threshold: ED
      } = DD;
      return Number.isFinite(ED)
    }));

    function TD(DD) {
      const ED = Math.abs(DD),
        aD = DD < 0 ? "-" : "";
      for (const {
          threshold: cD,
          suffix: mD
        }
        of kD)
        if (ED >= cD) {
          const DD = ED / cD;
          if (DD >= 1e3) return `${aD}${ED.toExponential(2).replace("e+","e")}`;
          let kD;
          return kD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${aD}${kD}${mD}`
        } return `${aD}${ED}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);