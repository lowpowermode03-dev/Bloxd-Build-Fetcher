export const id = 35;
export const ids = [35];
export const modules = {
  65959: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => KV
    });
    var kV = FV(9974);
    const iV = 1e3 / 3;

    function lV(VV, GV, FV) {
      if ("parenthetical-seconds" === GV) return ` (${VV}s)`;
      const kV = `${Math.floor(VV/60)}:${(VV%60).toString().padStart(2,"0")}`;
      return FV ? `${FV}${kV}` : kV
    }

    function fV(VV, GV, FV, iV, lV) {
      var fV;
      const KV = {
        ...iV.baseNametag
      };
      KV.content = [...null !== (fV = iV.baseNametag.content) && void 0 !== fV ? fV : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,kV.b)(lV)}`
      }], VV.setOtherEntitySetting(GV, FV, "nameTagInfo", KV)
    }
    const KV = function(VV, GV, FV, kV) {
      let KV, {
        localPlayerId: yV
      } = kV;
      const IV = new Map,
        dV = new Map;
      let XV = 0,
        MV = 0;
      return {
        onCreate: VV => {
          KV = VV
        },
        PX: VV => {
          const GV = Date.now();
          for (const [kV, iV] of IV) {
            const VV = Math.floor((GV - iV.startTime) / 1e3),
              fV = Math.max(0, iV.remainingSeconds - VV);
            if (fV === iV.lastRenderedSecond) continue;
            iV.lastRenderedSecond = fV;
            const dV = {
                str: lV(fV, iV.format, iV.prefix),
                style: iV.style
              },
              XV = {
                ...iV.baseNametag
              };
            var FV;
            if ("content" === iV.location) XV.content = [...null !== (FV = iV.baseNametag.content) && void 0 !== FV ? FV : [], dV];
            else XV.subtitle = [dV];
            KV.setOtherEntitySetting(yV, kV, "nameTagInfo", XV), fV <= 0 && IV.delete(kV)
          }
          if (dV.size > 0 && GV - XV >= iV) {
            XV = GV, MV = (MV + 1) % 3;
            let VV = 0;
            for (const [FV, kV] of dV) {
              if (VV++ % 3 !== MV) continue;
              const iV = Math.floor((GV - kV.startTime) / 1e3);
              if (iV === kV.lastRenderedSecond) continue;
              kV.lastRenderedSecond = iV;
              const lV = kV.accumulatedIncome + kV.incomePerSecond * BigInt(iV);
              fV(KV, yV, FV, kV, lV)
            }
          }
        },
        onReceivedMessageFromServer: (VV, GV) => {
          if ("startCountdown" === VV) IV.set(GV.eId, {
            baseNametag: GV.baseNametag,
            remainingSeconds: GV.remainingSeconds,
            startTime: Date.now(),
            format: GV.format,
            location: GV.location,
            prefix: GV.prefix,
            style: GV.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === VV) IV.delete(GV.eId);
          else if ("startIncomeTicking" === VV) {
            const VV = {
              baseNametag: GV.baseNametag,
              accumulatedIncome: BigInt(GV.accumulatedIncome),
              incomePerSecond: BigInt(GV.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            dV.set(GV.eId, VV), fV(KV, yV, GV.eId, VV, VV.accumulatedIncome)
          } else "stopIncomeTicking" === VV && dV.delete(GV.eId) && KV.setOtherEntitySetting(yV, GV.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (VV, GV, FV, kV, iV, lV) => {
          if (lV && "Mesh" === KV.getEntityType(lV)) {
            const GV = KV.getEntityName(lV);
            "Upgrades" === GV ? KV.openShop(VV, !1, "Upgrades") : "Items" === GV ? KV.openShop(VV, !1, "Items") : "Prestige" === GV ? KV.openShop(VV, !1, "Prestige") : "Collections" === GV ? KV.openShop(VV, !1, "Collections") : "Base Skins" === GV ? KV.openShop(VV, !1, "Base Skins") : "Gauntlet" === GV ? KV.openShop(VV, !1, "Gauntlet") : "Diamond Shop" === GV && KV.openShop(VV, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  9974: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      f: () => fV
    });
    const kV = [{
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

    function iV(VV) {
      let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof VV) {
        if (!Number.isFinite(VV)) return "0";
        if (Math.abs(VV) < 100) {
          const GV = VV < 0 ? "-" : "",
            FV = Math.abs(VV);
          return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
        }
        GV = BigInt(Math.floor(VV))
      } else GV = VV;
      const iV = GV < 0n ? -GV : GV,
        lV = GV < 0n ? "-" : "",
        fV = iV.toString();
      if (fV.length <= FV) return `${lV}${fV}`;
      const KV = 3 * Math.floor((fV.length - 1) / 3);
      if (KV < 3) return `${lV}${fV}`;
      if (KV > 3 * kV.length) {
        const VV = fV[0],
          GV = fV.slice(1, 3).replace(/0+$/, "");
        return `${lV}${GV?`${VV}.${GV}`:VV}e${fV.length-1}`
      }
      const {
        threshold: yV,
        suffix: IV
      } = kV[kV.length - KV / 3], dV = iV / yV, XV = Number(1000n * (iV % yV) / yV), MV = Number(dV) + XV / 1e3;
      let LV;
      return LV = MV >= 100 ? Math.floor(MV).toString() : MV >= 10 ? MV.toFixed(1).replace(/\.0$/, "") : MV.toFixed(2).replace(/\.?0+$/, ""), `${lV}${LV}${IV}`
    }
    const lV = kV.map((VV => {
      let {
        threshold: GV,
        suffix: FV
      } = VV;
      return {
        threshold: Number(GV),
        suffix: FV
      }
    })).filter((VV => {
      let {
        threshold: GV
      } = VV;
      return Number.isFinite(GV)
    }));

    function fV(VV) {
      const GV = Math.abs(VV),
        FV = VV < 0 ? "-" : "";
      for (const {
          threshold: kV,
          suffix: iV
        }
        of lV)
        if (GV >= kV) {
          const VV = GV / kV;
          if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
          let lV;
          return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
        } return `${FV}${GV}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);