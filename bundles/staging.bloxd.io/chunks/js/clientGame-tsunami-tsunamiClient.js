export const id = 35;
export const ids = [35];
export const modules = {
  66044: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => pF
    });
    var EF = yF(9862);
    const VF = 1e3 / 3;

    function UF(FF, LF, yF) {
      if ("parenthetical-seconds" === LF) return ` (${FF}s)`;
      const EF = `${Math.floor(FF/60)}:${(FF%60).toString().padStart(2,"0")}`;
      return yF ? `${yF}${EF}` : EF
    }

    function ZF(FF, LF, yF, VF, UF) {
      var ZF;
      const pF = {
        ...VF.baseNametag
      };
      pF.content = [...null !== (ZF = VF.baseNametag.content) && void 0 !== ZF ? ZF : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,EF.b)(UF)}`
      }], FF.setOtherEntitySetting(LF, yF, "nameTagInfo", pF)
    }
    const pF = function(FF, LF, yF, EF) {
      let pF, {
        localPlayerId: uF
      } = EF;
      const HF = new Map,
        NF = new Map;
      let rF = 0,
        AF = 0;
      return {
        onCreate: FF => {
          pF = FF
        },
        Kr: FF => {
          const LF = Date.now();
          for (const [EF, VF] of HF) {
            const FF = Math.floor((LF - VF.startTime) / 1e3),
              ZF = Math.max(0, VF.remainingSeconds - FF);
            if (ZF === VF.lastRenderedSecond) continue;
            VF.lastRenderedSecond = ZF;
            const NF = {
                str: UF(ZF, VF.format, VF.prefix),
                style: VF.style
              },
              rF = {
                ...VF.baseNametag
              };
            var yF;
            if ("content" === VF.location) rF.content = [...null !== (yF = VF.baseNametag.content) && void 0 !== yF ? yF : [], NF];
            else rF.subtitle = [NF];
            pF.setOtherEntitySetting(uF, EF, "nameTagInfo", rF), ZF <= 0 && HF.delete(EF)
          }
          if (NF.size > 0 && LF - rF >= VF) {
            rF = LF, AF = (AF + 1) % 3;
            let FF = 0;
            for (const [yF, EF] of NF) {
              if (FF++ % 3 !== AF) continue;
              const VF = Math.floor((LF - EF.startTime) / 1e3);
              if (VF === EF.lastRenderedSecond) continue;
              EF.lastRenderedSecond = VF;
              const UF = EF.accumulatedIncome + EF.incomePerSecond * BigInt(VF);
              ZF(pF, uF, yF, EF, UF)
            }
          }
        },
        onReceivedMessageFromServer: (FF, LF) => {
          if ("startCountdown" === FF) HF.set(LF.eId, {
            baseNametag: LF.baseNametag,
            remainingSeconds: LF.remainingSeconds,
            startTime: Date.now(),
            format: LF.format,
            location: LF.location,
            prefix: LF.prefix,
            style: LF.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === FF) HF.delete(LF.eId);
          else if ("startIncomeTicking" === FF) {
            const FF = {
              baseNametag: LF.baseNametag,
              accumulatedIncome: BigInt(LF.accumulatedIncome),
              incomePerSecond: BigInt(LF.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            NF.set(LF.eId, FF), ZF(pF, uF, LF.eId, FF, FF.accumulatedIncome)
          } else "stopIncomeTicking" === FF && NF.delete(LF.eId) && pF.setOtherEntitySetting(uF, LF.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (FF, LF, yF, EF, VF, UF) => {
          if (UF && "Mesh" === pF.getEntityType(UF)) {
            const LF = pF.getEntityName(UF);
            "Upgrades" === LF ? pF.openShop(FF, !1, "Upgrades") : "Items" === LF ? pF.openShop(FF, !1, "Items") : "Prestige" === LF ? pF.openShop(FF, !1, "Prestige") : "Collections" === LF ? pF.openShop(FF, !1, "Collections") : "Base Skins" === LF ? pF.openShop(FF, !1, "Base Skins") : "Gauntlet" === LF ? pF.openShop(FF, !1, "Gauntlet") : "Diamond Shop" === LF && pF.openShop(FF, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  9862: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      f: () => ZF
    });
    const EF = [{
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

    function VF(FF) {
      let LF, yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const LF = FF < 0 ? "-" : "",
            yF = Math.abs(FF);
          return yF >= 10 ? `${LF}${yF.toFixed(1).replace(/\.0$/,"")}` : `${LF}${yF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        LF = BigInt(Math.floor(FF))
      } else LF = FF;
      const VF = LF < 0n ? -LF : LF,
        UF = LF < 0n ? "-" : "",
        ZF = VF.toString();
      if (ZF.length <= yF) return `${UF}${ZF}`;
      const pF = 3 * Math.floor((ZF.length - 1) / 3);
      if (pF < 3) return `${UF}${ZF}`;
      if (pF > 3 * EF.length) {
        const FF = ZF[0],
          LF = ZF.slice(1, 3).replace(/0+$/, "");
        return `${UF}${LF?`${FF}.${LF}`:FF}e${ZF.length-1}`
      }
      const {
        threshold: uF,
        suffix: HF
      } = EF[EF.length - pF / 3], NF = VF / uF, rF = Number(1000n * (VF % uF) / uF), AF = Number(NF) + rF / 1e3;
      let CF;
      return CF = AF >= 100 ? Math.floor(AF).toString() : AF >= 10 ? AF.toFixed(1).replace(/\.0$/, "") : AF.toFixed(2).replace(/\.?0+$/, ""), `${UF}${CF}${HF}`
    }
    const UF = EF.map((FF => {
      let {
        threshold: LF,
        suffix: yF
      } = FF;
      return {
        threshold: Number(LF),
        suffix: yF
      }
    })).filter((FF => {
      let {
        threshold: LF
      } = FF;
      return Number.isFinite(LF)
    }));

    function ZF(FF) {
      const LF = Math.abs(FF),
        yF = FF < 0 ? "-" : "";
      for (const {
          threshold: EF,
          suffix: VF
        }
        of UF)
        if (LF >= EF) {
          const FF = LF / EF;
          if (FF >= 1e3) return `${yF}${LF.toExponential(2).replace("e+","e")}`;
          let UF;
          return UF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${yF}${UF}${VF}`
        } return `${yF}${LF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);