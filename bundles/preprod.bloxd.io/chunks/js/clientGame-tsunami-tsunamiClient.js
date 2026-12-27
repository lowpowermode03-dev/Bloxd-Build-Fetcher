export const id = 35;
export const ids = [35];
export const modules = {
  66820: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => yZ
    });
    var aZ = QZ(10445);
    const sZ = 1e3 / 3;

    function GZ(ZZ, fZ, QZ) {
      if ("parenthetical-seconds" === fZ) return ` (${ZZ}s)`;
      const aZ = `${Math.floor(ZZ/60)}:${(ZZ%60).toString().padStart(2,"0")}`;
      return QZ ? `${QZ}${aZ}` : aZ
    }

    function pZ(ZZ, fZ, QZ, sZ, GZ) {
      var pZ;
      const yZ = {
        ...sZ.baseNametag
      };
      yZ.content = [...null !== (pZ = sZ.baseNametag.content) && void 0 !== pZ ? pZ : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,aZ.d)(GZ)}`
      }], ZZ.setOtherEntitySetting(fZ, QZ, "nameTagInfo", yZ)
    }
    const yZ = function(ZZ, fZ, QZ, aZ) {
      let yZ, {
        localPlayerId: rZ
      } = aZ;
      const NZ = new Map,
        gZ = new Map;
      let IZ = 0,
        CZ = 0;
      return {
        onCreate: ZZ => {
          yZ = ZZ
        },
        oC: ZZ => {
          const fZ = Date.now();
          for (const [aZ, sZ] of NZ) {
            const ZZ = Math.floor((fZ - sZ.startTime) / 1e3),
              pZ = Math.max(0, sZ.remainingSeconds - ZZ);
            if (pZ === sZ.lastRenderedSecond) continue;
            sZ.lastRenderedSecond = pZ;
            const gZ = {
                str: GZ(pZ, sZ.format, sZ.prefix),
                style: sZ.style
              },
              IZ = {
                ...sZ.baseNametag
              };
            var QZ;
            if ("content" === sZ.location) IZ.content = [...null !== (QZ = sZ.baseNametag.content) && void 0 !== QZ ? QZ : [], gZ];
            else IZ.subtitle = [gZ];
            yZ.setOtherEntitySetting(rZ, aZ, "nameTagInfo", IZ), pZ <= 0 && NZ.delete(aZ)
          }
          if (gZ.size > 0 && fZ - IZ >= sZ) {
            IZ = fZ, CZ = (CZ + 1) % 3;
            let ZZ = 0;
            for (const [QZ, aZ] of gZ) {
              if (ZZ++ % 3 !== CZ) continue;
              const sZ = Math.floor((fZ - aZ.startTime) / 1e3);
              if (sZ === aZ.lastRenderedSecond) continue;
              aZ.lastRenderedSecond = sZ;
              const GZ = aZ.accumulatedIncome + aZ.incomePerSecond * BigInt(sZ);
              pZ(yZ, rZ, QZ, aZ, GZ)
            }
          }
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          if ("startCountdown" === ZZ) NZ.set(fZ.eId, {
            baseNametag: fZ.baseNametag,
            remainingSeconds: fZ.remainingSeconds,
            startTime: Date.now(),
            format: fZ.format,
            location: fZ.location,
            prefix: fZ.prefix,
            style: fZ.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ZZ) NZ.delete(fZ.eId);
          else if ("startIncomeTicking" === ZZ) {
            const ZZ = {
              baseNametag: fZ.baseNametag,
              accumulatedIncome: BigInt(fZ.accumulatedIncome),
              incomePerSecond: BigInt(fZ.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            gZ.set(fZ.eId, ZZ), pZ(yZ, rZ, fZ.eId, ZZ, ZZ.accumulatedIncome)
          } else "stopIncomeTicking" === ZZ && gZ.delete(fZ.eId) && yZ.setOtherEntitySetting(rZ, fZ.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ZZ, fZ, QZ, aZ, sZ, GZ) => {
          if (GZ && "Mesh" === yZ.getEntityType(GZ)) {
            const fZ = yZ.getEntityName(GZ);
            "Upgrades" === fZ ? yZ.openShop(ZZ, !1, "Upgrades") : "Items" === fZ ? yZ.openShop(ZZ, !1, "Items") : "Prestige" === fZ ? yZ.openShop(ZZ, !1, "Prestige") : "Collections" === fZ ? yZ.openShop(ZZ, !1, "Collections") : "Base Skins" === fZ ? yZ.openShop(ZZ, !1, "Base Skins") : "Gauntlet" === fZ ? yZ.openShop(ZZ, !1, "Gauntlet") : "Diamond Shop" === fZ && yZ.openShop(ZZ, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => pZ
    });
    const aZ = [{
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

    function sZ(ZZ) {
      let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ZZ) {
        if (!Number.isFinite(ZZ)) return "0";
        if (Math.abs(ZZ) < 100) {
          const fZ = ZZ < 0 ? "-" : "",
            QZ = Math.abs(ZZ);
          return QZ >= 10 ? `${fZ}${QZ.toFixed(1).replace(/\.0$/,"")}` : `${fZ}${QZ.toFixed(2).replace(/\.?0+$/,"")}`
        }
        fZ = BigInt(Math.floor(ZZ))
      } else fZ = ZZ;
      const sZ = fZ < 0n ? -fZ : fZ,
        GZ = fZ < 0n ? "-" : "",
        pZ = sZ.toString();
      if (pZ.length <= QZ) return `${GZ}${pZ}`;
      const yZ = 3 * Math.floor((pZ.length - 1) / 3);
      if (yZ < 3) return `${GZ}${pZ}`;
      if (yZ > 3 * aZ.length) {
        const ZZ = pZ[0],
          fZ = pZ.slice(1, 3).replace(/0+$/, "");
        return `${GZ}${fZ?`${ZZ}.${fZ}`:ZZ}e${pZ.length-1}`
      }
      const {
        threshold: rZ,
        suffix: NZ
      } = aZ[aZ.length - yZ / 3], gZ = sZ / rZ, IZ = Number(1000n * (sZ % rZ) / rZ), CZ = Number(gZ) + IZ / 1e3;
      let KZ;
      return KZ = CZ >= 100 ? Math.floor(CZ).toString() : CZ >= 10 ? CZ.toFixed(1).replace(/\.0$/, "") : CZ.toFixed(2).replace(/\.?0+$/, ""), `${GZ}${KZ}${NZ}`
    }
    const GZ = aZ.map((ZZ => {
      let {
        threshold: fZ,
        suffix: QZ
      } = ZZ;
      return {
        threshold: Number(fZ),
        suffix: QZ
      }
    })).filter((ZZ => {
      let {
        threshold: fZ
      } = ZZ;
      return Number.isFinite(fZ)
    }));

    function pZ(ZZ) {
      const fZ = Math.abs(ZZ),
        QZ = ZZ < 0 ? "-" : "";
      for (const {
          threshold: aZ,
          suffix: sZ
        }
        of GZ)
        if (fZ >= aZ) {
          const ZZ = fZ / aZ;
          if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
          let GZ;
          return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
        } return `${QZ}${fZ}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);