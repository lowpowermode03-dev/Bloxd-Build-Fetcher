export const id = 35;
export const ids = [35];
export const modules = {
  66704: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => yC
    });
    var IC = zC(10923);
    const wC = 1e3 / 3;

    function cC(CC, FC, zC) {
      if ("parenthetical-seconds" === FC) return ` (${CC}s)`;
      const IC = `${Math.floor(CC/60)}:${(CC%60).toString().padStart(2,"0")}`;
      return zC ? `${zC}${IC}` : IC
    }

    function gC(CC, FC, zC, wC, cC) {
      var gC;
      const yC = {
        ...wC.baseNametag
      };
      yC.content = [...null !== (gC = wC.baseNametag.content) && void 0 !== gC ? gC : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,IC.b)(cC)}`
      }], CC.setOtherEntitySetting(FC, zC, "nameTagInfo", yC)
    }
    const yC = function(CC, FC, zC, IC) {
      let yC, {
        localPlayerId: kC
      } = IC;
      const GC = new Map,
        vC = new Map;
      let pC = 0,
        nC = 0;
      return {
        onCreate: CC => {
          yC = CC
        },
        tn: CC => {
          const FC = Date.now();
          for (const [IC, wC] of GC) {
            const CC = Math.floor((FC - wC.startTime) / 1e3),
              gC = Math.max(0, wC.remainingSeconds - CC);
            if (gC === wC.lastRenderedSecond) continue;
            wC.lastRenderedSecond = gC;
            const vC = {
                str: cC(gC, wC.format, wC.prefix),
                style: wC.style
              },
              pC = {
                ...wC.baseNametag
              };
            var zC;
            if ("content" === wC.location) pC.content = [...null !== (zC = wC.baseNametag.content) && void 0 !== zC ? zC : [], vC];
            else pC.subtitle = [vC];
            yC.setOtherEntitySetting(kC, IC, "nameTagInfo", pC), gC <= 0 && GC.delete(IC)
          }
          if (vC.size > 0 && FC - pC >= wC) {
            pC = FC, nC = (nC + 1) % 3;
            let CC = 0;
            for (const [zC, IC] of vC) {
              if (CC++ % 3 !== nC) continue;
              const wC = Math.floor((FC - IC.startTime) / 1e3);
              if (wC === IC.lastRenderedSecond) continue;
              IC.lastRenderedSecond = wC;
              const cC = IC.accumulatedIncome + IC.incomePerSecond * BigInt(wC);
              gC(yC, kC, zC, IC, cC)
            }
          }
        },
        onReceivedMessageFromServer: (CC, FC) => {
          if ("startCountdown" === CC) GC.set(FC.eId, {
            baseNametag: FC.baseNametag,
            remainingSeconds: FC.remainingSeconds,
            startTime: Date.now(),
            format: FC.format,
            location: FC.location,
            prefix: FC.prefix,
            style: FC.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === CC) GC.delete(FC.eId);
          else if ("startIncomeTicking" === CC) {
            const CC = {
              baseNametag: FC.baseNametag,
              accumulatedIncome: BigInt(FC.accumulatedIncome),
              incomePerSecond: BigInt(FC.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            vC.set(FC.eId, CC), gC(yC, kC, FC.eId, CC, CC.accumulatedIncome)
          } else "stopIncomeTicking" === CC && vC.delete(FC.eId) && yC.setOtherEntitySetting(kC, FC.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (CC, FC, zC, IC, wC, cC) => {
          if (cC && "Mesh" === yC.getEntityType(cC)) {
            const FC = yC.getEntityName(cC);
            "Upgrades" === FC ? yC.openShop(CC, !1, "Upgrades") : "Items" === FC ? yC.openShop(CC, !1, "Items") : "Prestige" === FC ? yC.openShop(CC, !1, "Prestige") : "Collections" === FC ? yC.openShop(CC, !1, "Collections") : "Base Skins" === FC ? yC.openShop(CC, !1, "Base Skins") : "Gauntlet" === FC ? yC.openShop(CC, !1, "Gauntlet") : "Diamond Shop" === FC && yC.openShop(CC, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10923: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => gC
    });
    const IC = [{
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

    function wC(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof CC) {
        if (!Number.isFinite(CC)) return "0";
        if (Math.abs(CC) < 100) {
          const FC = CC < 0 ? "-" : "",
            zC = Math.abs(CC);
          return zC >= 10 ? `${FC}${zC.toFixed(1).replace(/\.0$/,"")}` : `${FC}${zC.toFixed(2).replace(/\.?0+$/,"")}`
        }
        FC = BigInt(Math.floor(CC))
      } else FC = CC;
      const wC = FC < 0n ? -FC : FC,
        cC = FC < 0n ? "-" : "",
        gC = wC.toString();
      if (gC.length <= zC) return `${cC}${gC}`;
      const yC = 3 * Math.floor((gC.length - 1) / 3);
      if (yC < 3) return `${cC}${gC}`;
      if (yC > 3 * IC.length) {
        const CC = gC[0],
          FC = gC.slice(1, 3).replace(/0+$/, "");
        return `${cC}${FC?`${CC}.${FC}`:CC}e${gC.length-1}`
      }
      const {
        threshold: kC,
        suffix: GC
      } = IC[IC.length - yC / 3], vC = wC / kC, pC = Number(1000n * (wC % kC) / kC), nC = Number(vC) + pC / 1e3;
      let MC;
      return MC = nC >= 100 ? Math.floor(nC).toString() : nC >= 10 ? nC.toFixed(1).replace(/\.0$/, "") : nC.toFixed(2).replace(/\.?0+$/, ""), `${cC}${MC}${GC}`
    }
    const cC = IC.map((CC => {
      let {
        threshold: FC,
        suffix: zC
      } = CC;
      return {
        threshold: Number(FC),
        suffix: zC
      }
    })).filter((CC => {
      let {
        threshold: FC
      } = CC;
      return Number.isFinite(FC)
    }));

    function gC(CC) {
      const FC = Math.abs(CC),
        zC = CC < 0 ? "-" : "";
      for (const {
          threshold: IC,
          suffix: wC
        }
        of cC)
        if (FC >= IC) {
          const CC = FC / IC;
          if (CC >= 1e3) return `${zC}${FC.toExponential(2).replace("e+","e")}`;
          let cC;
          return cC = CC >= 100 ? Math.floor(CC).toString() : CC >= 10 ? CC.toFixed(1).replace(/\.0$/, "") : CC.toFixed(2).replace(/\.?0+$/, ""), `${zC}${cC}${wC}`
        } return `${zC}${FC}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);