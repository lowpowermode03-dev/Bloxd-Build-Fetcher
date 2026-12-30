export const id = 35;
export const ids = [35];
export const modules = {
  66765: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Bm
    });
    var dm = Um(10687);
    const xm = 1e3 / 3;

    function Am(mm, Hm, Um) {
      if ("parenthetical-seconds" === Hm) return ` (${mm}s)`;
      const dm = `${Math.floor(mm/60)}:${(mm%60).toString().padStart(2,"0")}`;
      return Um ? `${Um}${dm}` : dm
    }

    function Dm(mm, Hm, Um, xm, Am) {
      var Dm;
      const Bm = {
        ...xm.baseNametag
      };
      Bm.content = [...null !== (Dm = xm.baseNametag.content) && void 0 !== Dm ? Dm : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,dm.c)(Am)}`
      }], mm.setOtherEntitySetting(Hm, Um, "nameTagInfo", Bm)
    }
    const Bm = function(mm, Hm, Um, dm) {
      let Bm, {
        localPlayerId: Pm
      } = dm;
      const Lm = new Map,
        Fm = new Map;
      let hm = 0,
        bm = 0;
      return {
        onCreate: mm => {
          Bm = mm
        },
        Rb: mm => {
          const Hm = Date.now();
          for (const [dm, xm] of Lm) {
            const mm = Math.floor((Hm - xm.startTime) / 1e3),
              Dm = Math.max(0, xm.remainingSeconds - mm);
            if (Dm === xm.lastRenderedSecond) continue;
            xm.lastRenderedSecond = Dm;
            const Fm = {
                str: Am(Dm, xm.format, xm.prefix),
                style: xm.style
              },
              hm = {
                ...xm.baseNametag
              };
            var Um;
            if ("content" === xm.location) hm.content = [...null !== (Um = xm.baseNametag.content) && void 0 !== Um ? Um : [], Fm];
            else hm.subtitle = [Fm];
            Bm.setOtherEntitySetting(Pm, dm, "nameTagInfo", hm), Dm <= 0 && Lm.delete(dm)
          }
          if (Fm.size > 0 && Hm - hm >= xm) {
            hm = Hm, bm = (bm + 1) % 3;
            let mm = 0;
            for (const [Um, dm] of Fm) {
              if (mm++ % 3 !== bm) continue;
              const xm = Math.floor((Hm - dm.startTime) / 1e3);
              if (xm === dm.lastRenderedSecond) continue;
              dm.lastRenderedSecond = xm;
              const Am = dm.accumulatedIncome + dm.incomePerSecond * BigInt(xm);
              Dm(Bm, Pm, Um, dm, Am)
            }
          }
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          if ("startCountdown" === mm) Lm.set(Hm.eId, {
            baseNametag: Hm.baseNametag,
            remainingSeconds: Hm.remainingSeconds,
            startTime: Date.now(),
            format: Hm.format,
            location: Hm.location,
            prefix: Hm.prefix,
            style: Hm.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === mm) Lm.delete(Hm.eId);
          else if ("startIncomeTicking" === mm) {
            const mm = {
              baseNametag: Hm.baseNametag,
              accumulatedIncome: BigInt(Hm.accumulatedIncome),
              incomePerSecond: BigInt(Hm.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Fm.set(Hm.eId, mm), Dm(Bm, Pm, Hm.eId, mm, mm.accumulatedIncome)
          } else "stopIncomeTicking" === mm && Fm.delete(Hm.eId) && Bm.setOtherEntitySetting(Pm, Hm.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (mm, Hm, Um, dm, xm, Am) => {
          if (Am && "Mesh" === Bm.getEntityType(Am)) {
            const Hm = Bm.getEntityName(Am);
            "Upgrades" === Hm ? Bm.openShop(mm, !1, "Upgrades") : "Items" === Hm ? Bm.openShop(mm, !1, "Items") : "Prestige" === Hm ? Bm.openShop(mm, !1, "Prestige") : "Collections" === Hm ? Bm.openShop(mm, !1, "Collections") : "Base Skins" === Hm ? Bm.openShop(mm, !1, "Base Skins") : "Gauntlet" === Hm ? Bm.openShop(mm, !1, "Gauntlet") : "Diamond Shop" === Hm && Bm.openShop(mm, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10687: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Dm
    });
    const dm = [{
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

    function xm(mm) {
      let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof mm) {
        if (!Number.isFinite(mm)) return "0";
        if (Math.abs(mm) < 100) {
          const Hm = mm < 0 ? "-" : "",
            Um = Math.abs(mm);
          return Um >= 10 ? `${Hm}${Um.toFixed(1).replace(/\.0$/,"")}` : `${Hm}${Um.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Hm = BigInt(Math.floor(mm))
      } else Hm = mm;
      const xm = Hm < 0n ? -Hm : Hm,
        Am = Hm < 0n ? "-" : "",
        Dm = xm.toString();
      if (Dm.length <= Um) return `${Am}${Dm}`;
      const Bm = 3 * Math.floor((Dm.length - 1) / 3);
      if (Bm < 3) return `${Am}${Dm}`;
      if (Bm > 3 * dm.length) {
        const mm = Dm[0],
          Hm = Dm.slice(1, 3).replace(/0+$/, "");
        return `${Am}${Hm?`${mm}.${Hm}`:mm}e${Dm.length-1}`
      }
      const {
        threshold: Pm,
        suffix: Lm
      } = dm[dm.length - Bm / 3], Fm = xm / Pm, hm = Number(1000n * (xm % Pm) / Pm), bm = Number(Fm) + hm / 1e3;
      let am;
      return am = bm >= 100 ? Math.floor(bm).toString() : bm >= 10 ? bm.toFixed(1).replace(/\.0$/, "") : bm.toFixed(2).replace(/\.?0+$/, ""), `${Am}${am}${Lm}`
    }
    const Am = dm.map((mm => {
      let {
        threshold: Hm,
        suffix: Um
      } = mm;
      return {
        threshold: Number(Hm),
        suffix: Um
      }
    })).filter((mm => {
      let {
        threshold: Hm
      } = mm;
      return Number.isFinite(Hm)
    }));

    function Dm(mm) {
      const Hm = Math.abs(mm),
        Um = mm < 0 ? "-" : "";
      for (const {
          threshold: dm,
          suffix: xm
        }
        of Am)
        if (Hm >= dm) {
          const mm = Hm / dm;
          if (mm >= 1e3) return `${Um}${Hm.toExponential(2).replace("e+","e")}`;
          let Am;
          return Am = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Um}${Am}${xm}`
        } return `${Um}${Hm}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);