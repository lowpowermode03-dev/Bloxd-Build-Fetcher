export const id = 35;
export const ids = [35];
export const modules = {
  65917: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Lt
    });
    var kt = Bt(10212);
    const St = 1e3 / 3;

    function Nt(tt, rt, Bt) {
      if ("parenthetical-seconds" === rt) return ` (${tt}s)`;
      const kt = `${Math.floor(tt/60)}:${(tt%60).toString().padStart(2,"0")}`;
      return Bt ? `${Bt}${kt}` : kt
    }

    function gt(tt, rt, Bt, St, Nt) {
      var gt;
      const Lt = {
        ...St.baseNametag
      };
      Lt.content = [...null !== (gt = St.baseNametag.content) && void 0 !== gt ? gt : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,kt.c)(Nt)}`
      }], tt.setOtherEntitySetting(rt, Bt, "nameTagInfo", Lt)
    }
    const Lt = function(tt, rt, Bt, kt) {
      let Lt, {
        localPlayerId: Yt
      } = kt;
      const Dt = new Map,
        dt = new Map;
      let xt = 0,
        nt = 0;
      return {
        onCreate: tt => {
          Lt = tt
        },
        kn: tt => {
          const rt = Date.now();
          for (const [kt, St] of Dt) {
            const tt = Math.floor((rt - St.startTime) / 1e3),
              gt = Math.max(0, St.remainingSeconds - tt);
            if (gt === St.lastRenderedSecond) continue;
            St.lastRenderedSecond = gt;
            const dt = {
                str: Nt(gt, St.format, St.prefix),
                style: St.style
              },
              xt = {
                ...St.baseNametag
              };
            var Bt;
            if ("content" === St.location) xt.content = [...null !== (Bt = St.baseNametag.content) && void 0 !== Bt ? Bt : [], dt];
            else xt.subtitle = [dt];
            Lt.setOtherEntitySetting(Yt, kt, "nameTagInfo", xt), gt <= 0 && Dt.delete(kt)
          }
          if (dt.size > 0 && rt - xt >= St) {
            xt = rt, nt = (nt + 1) % 3;
            let tt = 0;
            for (const [Bt, kt] of dt) {
              if (tt++ % 3 !== nt) continue;
              const St = Math.floor((rt - kt.startTime) / 1e3);
              if (St === kt.lastRenderedSecond) continue;
              kt.lastRenderedSecond = St;
              const Nt = kt.accumulatedIncome + kt.incomePerSecond * BigInt(St);
              gt(Lt, Yt, Bt, kt, Nt)
            }
          }
        },
        onReceivedMessageFromServer: (tt, rt) => {
          if ("startCountdown" === tt) Dt.set(rt.eId, {
            baseNametag: rt.baseNametag,
            remainingSeconds: rt.remainingSeconds,
            startTime: Date.now(),
            format: rt.format,
            location: rt.location,
            prefix: rt.prefix,
            style: rt.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === tt) Dt.delete(rt.eId);
          else if ("startIncomeTicking" === tt) {
            const tt = {
              baseNametag: rt.baseNametag,
              accumulatedIncome: BigInt(rt.accumulatedIncome),
              incomePerSecond: BigInt(rt.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            dt.set(rt.eId, tt), gt(Lt, Yt, rt.eId, tt, tt.accumulatedIncome)
          } else "stopIncomeTicking" === tt && dt.delete(rt.eId) && Lt.setOtherEntitySetting(Yt, rt.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (tt, rt, Bt, kt, St, Nt) => {
          if (Nt && "Mesh" === Lt.getEntityType(Nt)) {
            const rt = Lt.getEntityName(Nt);
            "Upgrades" === rt ? Lt.openShop(tt, !1, "Upgrades") : "Items" === rt ? Lt.openShop(tt, !1, "Items") : "Prestige" === rt ? Lt.openShop(tt, !1, "Prestige") : "Collections" === rt ? Lt.openShop(tt, !1, "Collections") : "Base Skins" === rt ? Lt.openShop(tt, !1, "Base Skins") : "Gauntlet" === rt ? Lt.openShop(tt, !1, "Gauntlet") : "Diamond Shop" === rt && Lt.openShop(tt, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10212: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      f: () => gt
    });
    const kt = [{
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

    function St(tt) {
      let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const rt = tt < 0 ? "-" : "",
            Bt = Math.abs(tt);
          return Bt >= 10 ? `${rt}${Bt.toFixed(1).replace(/\.0$/,"")}` : `${rt}${Bt.toFixed(2).replace(/\.?0+$/,"")}`
        }
        rt = BigInt(Math.floor(tt))
      } else rt = tt;
      const St = rt < 0n ? -rt : rt,
        Nt = rt < 0n ? "-" : "",
        gt = St.toString();
      if (gt.length <= Bt) return `${Nt}${gt}`;
      const Lt = 3 * Math.floor((gt.length - 1) / 3);
      if (Lt < 3) return `${Nt}${gt}`;
      if (Lt > 3 * kt.length) {
        const tt = gt[0],
          rt = gt.slice(1, 3).replace(/0+$/, "");
        return `${Nt}${rt?`${tt}.${rt}`:tt}e${gt.length-1}`
      }
      const {
        threshold: Yt,
        suffix: Dt
      } = kt[kt.length - Lt / 3], dt = St / Yt, xt = Number(1000n * (St % Yt) / Yt), nt = Number(dt) + xt / 1e3;
      let Ut;
      return Ut = nt >= 100 ? Math.floor(nt).toString() : nt >= 10 ? nt.toFixed(1).replace(/\.0$/, "") : nt.toFixed(2).replace(/\.?0+$/, ""), `${Nt}${Ut}${Dt}`
    }
    const Nt = kt.map((tt => {
      let {
        threshold: rt,
        suffix: Bt
      } = tt;
      return {
        threshold: Number(rt),
        suffix: Bt
      }
    })).filter((tt => {
      let {
        threshold: rt
      } = tt;
      return Number.isFinite(rt)
    }));

    function gt(tt) {
      const rt = Math.abs(tt),
        Bt = tt < 0 ? "-" : "";
      for (const {
          threshold: kt,
          suffix: St
        }
        of Nt)
        if (rt >= kt) {
          const tt = rt / kt;
          if (tt >= 1e3) return `${Bt}${rt.toExponential(2).replace("e+","e")}`;
          let Nt;
          return Nt = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${Bt}${Nt}${St}`
        } return `${Bt}${rt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);