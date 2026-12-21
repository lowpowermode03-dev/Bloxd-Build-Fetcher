export const id = 35;
export const ids = [35];
export const modules = {
  65181: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => UE
    });
    var uE = XE(38871);
    const OE = 1e3 / 3;

    function pE(EE, mE, XE) {
      if ("parenthetical-seconds" === mE) return ` (${EE}s)`;
      const uE = `${Math.floor(EE/60)}:${(EE%60).toString().padStart(2,"0")}`;
      return XE ? `${XE}${uE}` : uE
    }

    function lE(EE, mE, XE, OE, pE) {
      var lE;
      const UE = {
        ...OE.baseNametag
      };
      UE.content = [...null !== (lE = OE.baseNametag.content) && void 0 !== lE ? lE : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,uE.b)(pE)}`
      }], EE.setOtherEntitySetting(mE, XE, "nameTagInfo", UE)
    }
    const UE = function(EE, mE, XE, uE) {
      let UE, {
        localPlayerId: DE
      } = uE;
      const qE = new Map,
        CE = new Map;
      let IE = 0,
        cE = 0;
      return {
        onCreate: EE => {
          UE = EE
        },
        KI: EE => {
          const mE = Date.now();
          for (const [uE, OE] of qE) {
            const EE = Math.floor((mE - OE.startTime) / 1e3),
              lE = Math.max(0, OE.remainingSeconds - EE);
            if (lE === OE.lastRenderedSecond) continue;
            OE.lastRenderedSecond = lE;
            const CE = {
                str: pE(lE, OE.format, OE.prefix),
                style: OE.style
              },
              IE = {
                ...OE.baseNametag
              };
            var XE;
            if ("content" === OE.location) IE.content = [...null !== (XE = OE.baseNametag.content) && void 0 !== XE ? XE : [], CE];
            else IE.subtitle = [CE];
            UE.setOtherEntitySetting(DE, uE, "nameTagInfo", IE), lE <= 0 && qE.delete(uE)
          }
          if (CE.size > 0 && mE - IE >= OE) {
            IE = mE, cE = (cE + 1) % 3;
            let EE = 0;
            for (const [XE, uE] of CE) {
              if (EE++ % 3 !== cE) continue;
              const OE = Math.floor((mE - uE.startTime) / 1e3);
              if (OE === uE.lastRenderedSecond) continue;
              uE.lastRenderedSecond = OE;
              const pE = uE.accumulatedIncome + uE.incomePerSecond * BigInt(OE);
              lE(UE, DE, XE, uE, pE)
            }
          }
        },
        onReceivedMessageFromServer: (EE, mE) => {
          if ("startCountdown" === EE) qE.set(mE.eId, {
            baseNametag: mE.baseNametag,
            remainingSeconds: mE.remainingSeconds,
            startTime: Date.now(),
            format: mE.format,
            location: mE.location,
            prefix: mE.prefix,
            style: mE.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === EE) qE.delete(mE.eId);
          else if ("startIncomeTicking" === EE) {
            const EE = {
              baseNametag: mE.baseNametag,
              accumulatedIncome: BigInt(mE.accumulatedIncome),
              incomePerSecond: BigInt(mE.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            CE.set(mE.eId, EE), lE(UE, DE, mE.eId, EE, EE.accumulatedIncome)
          } else "stopIncomeTicking" === EE && CE.delete(mE.eId) && UE.setOtherEntitySetting(DE, mE.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (EE, mE, XE, uE, OE, pE) => {
          if (pE && "Mesh" === UE.getEntityType(pE)) {
            const mE = UE.getEntityName(pE);
            "Upgrades" === mE ? UE.openShop(EE, !1, "Upgrades") : "Items" === mE ? UE.openShop(EE, !1, "Items") : "Prestige" === mE ? UE.openShop(EE, !1, "Prestige") : "Collections" === mE ? UE.openShop(EE, !1, "Collections") : "Base Skins" === mE ? UE.openShop(EE, !1, "Base Skins") : "Gauntlet" === mE ? UE.openShop(EE, !1, "Gauntlet") : "Diamond Shop" === mE && UE.openShop(EE, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38871: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => lE
    });
    const uE = [{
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

    function OE(EE) {
      let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof EE) {
        if (!Number.isFinite(EE)) return "0";
        if (Math.abs(EE) < 100) {
          const mE = EE < 0 ? "-" : "",
            XE = Math.abs(EE);
          return XE >= 10 ? `${mE}${XE.toFixed(1).replace(/\.0$/,"")}` : `${mE}${XE.toFixed(2).replace(/\.?0+$/,"")}`
        }
        mE = BigInt(Math.floor(EE))
      } else mE = EE;
      const OE = mE < 0n ? -mE : mE,
        pE = mE < 0n ? "-" : "",
        lE = OE.toString();
      if (lE.length <= XE) return `${pE}${lE}`;
      const UE = 3 * Math.floor((lE.length - 1) / 3);
      if (UE < 3) return `${pE}${lE}`;
      if (UE > 3 * uE.length) {
        const EE = lE[0],
          mE = lE.slice(1, 3).replace(/0+$/, "");
        return `${pE}${mE?`${EE}.${mE}`:EE}e${lE.length-1}`
      }
      const {
        threshold: DE,
        suffix: qE
      } = uE[uE.length - UE / 3], CE = OE / DE, IE = Number(1000n * (OE % DE) / DE), cE = Number(CE) + IE / 1e3;
      let LE;
      return LE = cE >= 100 ? Math.floor(cE).toString() : cE >= 10 ? cE.toFixed(1).replace(/\.0$/, "") : cE.toFixed(2).replace(/\.?0+$/, ""), `${pE}${LE}${qE}`
    }
    const pE = uE.map((EE => {
      let {
        threshold: mE,
        suffix: XE
      } = EE;
      return {
        threshold: Number(mE),
        suffix: XE
      }
    })).filter((EE => {
      let {
        threshold: mE
      } = EE;
      return Number.isFinite(mE)
    }));

    function lE(EE) {
      const mE = Math.abs(EE),
        XE = EE < 0 ? "-" : "";
      for (const {
          threshold: uE,
          suffix: OE
        }
        of pE)
        if (mE >= uE) {
          const EE = mE / uE;
          if (EE >= 1e3) return `${XE}${mE.toExponential(2).replace("e+","e")}`;
          let pE;
          return pE = EE >= 100 ? Math.floor(EE).toString() : EE >= 10 ? EE.toFixed(1).replace(/\.0$/, "") : EE.toFixed(2).replace(/\.?0+$/, ""), `${XE}${pE}${OE}`
        } return `${XE}${mE}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);