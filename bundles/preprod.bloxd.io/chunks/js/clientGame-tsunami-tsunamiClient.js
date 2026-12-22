export const id = 35;
export const ids = [35];
export const modules = {
  66076: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Hk
    });
    var Qk = Gk(9928);
    const hk = 1e3 / 3;

    function ck(kk, mk, Gk) {
      if ("parenthetical-seconds" === mk) return ` (${kk}s)`;
      const Qk = `${Math.floor(kk/60)}:${(kk%60).toString().padStart(2,"0")}`;
      return Gk ? `${Gk}${Qk}` : Qk
    }

    function xk(kk, mk, Gk, hk, ck) {
      var xk;
      const Hk = {
        ...hk.baseNametag
      };
      Hk.content = [...null !== (xk = hk.baseNametag.content) && void 0 !== xk ? xk : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Qk.d)(ck)}`
      }], kk.setOtherEntitySetting(mk, Gk, "nameTagInfo", Hk)
    }
    const Hk = function(kk, mk, Gk, Qk) {
      let Hk, {
        localPlayerId: Jk
      } = Qk;
      const dk = new Map,
        Zk = new Map;
      let jk = 0,
        Mk = 0;
      return {
        onCreate: kk => {
          Hk = kk
        },
        kM: kk => {
          const mk = Date.now();
          for (const [Qk, hk] of dk) {
            const kk = Math.floor((mk - hk.startTime) / 1e3),
              xk = Math.max(0, hk.remainingSeconds - kk);
            if (xk === hk.lastRenderedSecond) continue;
            hk.lastRenderedSecond = xk;
            const Zk = {
                str: ck(xk, hk.format, hk.prefix),
                style: hk.style
              },
              jk = {
                ...hk.baseNametag
              };
            var Gk;
            if ("content" === hk.location) jk.content = [...null !== (Gk = hk.baseNametag.content) && void 0 !== Gk ? Gk : [], Zk];
            else jk.subtitle = [Zk];
            Hk.setOtherEntitySetting(Jk, Qk, "nameTagInfo", jk), xk <= 0 && dk.delete(Qk)
          }
          if (Zk.size > 0 && mk - jk >= hk) {
            jk = mk, Mk = (Mk + 1) % 3;
            let kk = 0;
            for (const [Gk, Qk] of Zk) {
              if (kk++ % 3 !== Mk) continue;
              const hk = Math.floor((mk - Qk.startTime) / 1e3);
              if (hk === Qk.lastRenderedSecond) continue;
              Qk.lastRenderedSecond = hk;
              const ck = Qk.accumulatedIncome + Qk.incomePerSecond * BigInt(hk);
              xk(Hk, Jk, Gk, Qk, ck)
            }
          }
        },
        onReceivedMessageFromServer: (kk, mk) => {
          if ("startCountdown" === kk) dk.set(mk.eId, {
            baseNametag: mk.baseNametag,
            remainingSeconds: mk.remainingSeconds,
            startTime: Date.now(),
            format: mk.format,
            location: mk.location,
            prefix: mk.prefix,
            style: mk.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === kk) dk.delete(mk.eId);
          else if ("startIncomeTicking" === kk) {
            const kk = {
              baseNametag: mk.baseNametag,
              accumulatedIncome: BigInt(mk.accumulatedIncome),
              incomePerSecond: BigInt(mk.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Zk.set(mk.eId, kk), xk(Hk, Jk, mk.eId, kk, kk.accumulatedIncome)
          } else "stopIncomeTicking" === kk && Zk.delete(mk.eId) && Hk.setOtherEntitySetting(Jk, mk.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (kk, mk, Gk, Qk, hk, ck) => {
          if (ck && "Mesh" === Hk.getEntityType(ck)) {
            const mk = Hk.getEntityName(ck);
            "Upgrades" === mk ? Hk.openShop(kk, !1, "Upgrades") : "Items" === mk ? Hk.openShop(kk, !1, "Items") : "Prestige" === mk ? Hk.openShop(kk, !1, "Prestige") : "Collections" === mk ? Hk.openShop(kk, !1, "Collections") : "Base Skins" === mk ? Hk.openShop(kk, !1, "Base Skins") : "Gauntlet" === mk ? Hk.openShop(kk, !1, "Gauntlet") : "Diamond Shop" === mk && Hk.openShop(kk, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  9928: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => xk
    });
    const Qk = [{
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

    function hk(kk) {
      let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const mk = kk < 0 ? "-" : "",
            Gk = Math.abs(kk);
          return Gk >= 10 ? `${mk}${Gk.toFixed(1).replace(/\.0$/,"")}` : `${mk}${Gk.toFixed(2).replace(/\.?0+$/,"")}`
        }
        mk = BigInt(Math.floor(kk))
      } else mk = kk;
      const hk = mk < 0n ? -mk : mk,
        ck = mk < 0n ? "-" : "",
        xk = hk.toString();
      if (xk.length <= Gk) return `${ck}${xk}`;
      const Hk = 3 * Math.floor((xk.length - 1) / 3);
      if (Hk < 3) return `${ck}${xk}`;
      if (Hk > 3 * Qk.length) {
        const kk = xk[0],
          mk = xk.slice(1, 3).replace(/0+$/, "");
        return `${ck}${mk?`${kk}.${mk}`:kk}e${xk.length-1}`
      }
      const {
        threshold: Jk,
        suffix: dk
      } = Qk[Qk.length - Hk / 3], Zk = hk / Jk, jk = Number(1000n * (hk % Jk) / Jk), Mk = Number(Zk) + jk / 1e3;
      let nk;
      return nk = Mk >= 100 ? Math.floor(Mk).toString() : Mk >= 10 ? Mk.toFixed(1).replace(/\.0$/, "") : Mk.toFixed(2).replace(/\.?0+$/, ""), `${ck}${nk}${dk}`
    }
    const ck = Qk.map((kk => {
      let {
        threshold: mk,
        suffix: Gk
      } = kk;
      return {
        threshold: Number(mk),
        suffix: Gk
      }
    })).filter((kk => {
      let {
        threshold: mk
      } = kk;
      return Number.isFinite(mk)
    }));

    function xk(kk) {
      const mk = Math.abs(kk),
        Gk = kk < 0 ? "-" : "";
      for (const {
          threshold: Qk,
          suffix: hk
        }
        of ck)
        if (mk >= Qk) {
          const kk = mk / Qk;
          if (kk >= 1e3) return `${Gk}${mk.toExponential(2).replace("e+","e")}`;
          let ck;
          return ck = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Gk}${ck}${hk}`
        } return `${Gk}${mk}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);