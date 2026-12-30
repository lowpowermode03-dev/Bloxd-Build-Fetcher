export const id = 35;
export const ids = [35];
export const modules = {
  66517: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => gm
    });
    var am = Qm(10667);
    const Xm = 1e3 / 3;

    function Om(mm, xm, Qm) {
      if ("parenthetical-seconds" === xm) return ` (${mm}s)`;
      const am = `${Math.floor(mm/60)}:${(mm%60).toString().padStart(2,"0")}`;
      return Qm ? `${Qm}${am}` : am
    }

    function nm(mm, xm, Qm, Xm, Om) {
      var nm;
      const gm = {
        ...Xm.baseNametag
      };
      gm.content = [...null !== (nm = Xm.baseNametag.content) && void 0 !== nm ? nm : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,am.d)(Om)}`
      }], mm.setOtherEntitySetting(xm, Qm, "nameTagInfo", gm)
    }
    const gm = function(mm, xm, Qm, am) {
      let gm, {
        localPlayerId: Ym
      } = am;
      const cm = new Map,
        Km = new Map;
      let ym = 0,
        em = 0;
      return {
        onCreate: mm => {
          gm = mm
        },
        Py: mm => {
          const xm = Date.now();
          for (const [am, Xm] of cm) {
            const mm = Math.floor((xm - Xm.startTime) / 1e3),
              nm = Math.max(0, Xm.remainingSeconds - mm);
            if (nm === Xm.lastRenderedSecond) continue;
            Xm.lastRenderedSecond = nm;
            const Km = {
                str: Om(nm, Xm.format, Xm.prefix),
                style: Xm.style
              },
              ym = {
                ...Xm.baseNametag
              };
            var Qm;
            if ("content" === Xm.location) ym.content = [...null !== (Qm = Xm.baseNametag.content) && void 0 !== Qm ? Qm : [], Km];
            else ym.subtitle = [Km];
            gm.setOtherEntitySetting(Ym, am, "nameTagInfo", ym), nm <= 0 && cm.delete(am)
          }
          if (Km.size > 0 && xm - ym >= Xm) {
            ym = xm, em = (em + 1) % 3;
            let mm = 0;
            for (const [Qm, am] of Km) {
              if (mm++ % 3 !== em) continue;
              const Xm = Math.floor((xm - am.startTime) / 1e3);
              if (Xm === am.lastRenderedSecond) continue;
              am.lastRenderedSecond = Xm;
              const Om = am.accumulatedIncome + am.incomePerSecond * BigInt(Xm);
              nm(gm, Ym, Qm, am, Om)
            }
          }
        },
        onReceivedMessageFromServer: (mm, xm) => {
          if ("startCountdown" === mm) cm.set(xm.eId, {
            baseNametag: xm.baseNametag,
            remainingSeconds: xm.remainingSeconds,
            startTime: Date.now(),
            format: xm.format,
            location: xm.location,
            prefix: xm.prefix,
            style: xm.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === mm) cm.delete(xm.eId);
          else if ("startIncomeTicking" === mm) {
            const mm = {
              baseNametag: xm.baseNametag,
              accumulatedIncome: BigInt(xm.accumulatedIncome),
              incomePerSecond: BigInt(xm.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Km.set(xm.eId, mm), nm(gm, Ym, xm.eId, mm, mm.accumulatedIncome)
          } else "stopIncomeTicking" === mm && Km.delete(xm.eId) && gm.setOtherEntitySetting(Ym, xm.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (mm, xm, Qm, am, Xm, Om) => {
          if (Om && "Mesh" === gm.getEntityType(Om)) {
            const xm = gm.getEntityName(Om);
            "Upgrades" === xm ? gm.openShop(mm, !1, "Upgrades") : "Items" === xm ? gm.openShop(mm, !1, "Items") : "Prestige" === xm ? gm.openShop(mm, !1, "Prestige") : "Collections" === xm ? gm.openShop(mm, !1, "Collections") : "Base Skins" === xm ? gm.openShop(mm, !1, "Base Skins") : "Gauntlet" === xm ? gm.openShop(mm, !1, "Gauntlet") : "Diamond Shop" === xm && gm.openShop(mm, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10667: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      f: () => nm
    });
    const am = [{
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

    function Xm(mm) {
      let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof mm) {
        if (!Number.isFinite(mm)) return "0";
        if (Math.abs(mm) < 100) {
          const xm = mm < 0 ? "-" : "",
            Qm = Math.abs(mm);
          return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
        }
        xm = BigInt(Math.floor(mm))
      } else xm = mm;
      const Xm = xm < 0n ? -xm : xm,
        Om = xm < 0n ? "-" : "",
        nm = Xm.toString();
      if (nm.length <= Qm) return `${Om}${nm}`;
      const gm = 3 * Math.floor((nm.length - 1) / 3);
      if (gm < 3) return `${Om}${nm}`;
      if (gm > 3 * am.length) {
        const mm = nm[0],
          xm = nm.slice(1, 3).replace(/0+$/, "");
        return `${Om}${xm?`${mm}.${xm}`:mm}e${nm.length-1}`
      }
      const {
        threshold: Ym,
        suffix: cm
      } = am[am.length - gm / 3], Km = Xm / Ym, ym = Number(1000n * (Xm % Ym) / Ym), em = Number(Km) + ym / 1e3;
      let Fm;
      return Fm = em >= 100 ? Math.floor(em).toString() : em >= 10 ? em.toFixed(1).replace(/\.0$/, "") : em.toFixed(2).replace(/\.?0+$/, ""), `${Om}${Fm}${cm}`
    }
    const Om = am.map((mm => {
      let {
        threshold: xm,
        suffix: Qm
      } = mm;
      return {
        threshold: Number(xm),
        suffix: Qm
      }
    })).filter((mm => {
      let {
        threshold: xm
      } = mm;
      return Number.isFinite(xm)
    }));

    function nm(mm) {
      const xm = Math.abs(mm),
        Qm = mm < 0 ? "-" : "";
      for (const {
          threshold: am,
          suffix: Xm
        }
        of Om)
        if (xm >= am) {
          const mm = xm / am;
          if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
          let Om;
          return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
        } return `${Qm}${xm}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);