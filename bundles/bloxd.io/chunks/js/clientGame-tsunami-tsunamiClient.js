export const id = 35;
export const ids = [35];
export const modules = {
  66074: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => li
    });
    var ei = Ui(10232);
    const Ri = 1e3 / 3;

    function Wi(ii, ui, Ui) {
      if ("parenthetical-seconds" === ui) return ` (${ii}s)`;
      const ei = `${Math.floor(ii/60)}:${(ii%60).toString().padStart(2,"0")}`;
      return Ui ? `${Ui}${ei}` : ei
    }

    function mi(ii, ui, Ui, Ri, Wi) {
      var mi;
      const li = {
        ...Ri.baseNametag
      };
      li.content = [...null !== (mi = Ri.baseNametag.content) && void 0 !== mi ? mi : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,ei.b)(Wi)}`
      }], ii.setOtherEntitySetting(ui, Ui, "nameTagInfo", li)
    }
    const li = function(ii, ui, Ui, ei) {
      let li, {
        localPlayerId: Gi
      } = ei;
      const Ii = new Map,
        vi = new Map;
      let Si = 0,
        Pi = 0;
      return {
        onCreate: ii => {
          li = ii
        },
        xS: ii => {
          const ui = Date.now();
          for (const [ei, Ri] of Ii) {
            const ii = Math.floor((ui - Ri.startTime) / 1e3),
              mi = Math.max(0, Ri.remainingSeconds - ii);
            if (mi === Ri.lastRenderedSecond) continue;
            Ri.lastRenderedSecond = mi;
            const vi = {
                str: Wi(mi, Ri.format, Ri.prefix),
                style: Ri.style
              },
              Si = {
                ...Ri.baseNametag
              };
            var Ui;
            if ("content" === Ri.location) Si.content = [...null !== (Ui = Ri.baseNametag.content) && void 0 !== Ui ? Ui : [], vi];
            else Si.subtitle = [vi];
            li.setOtherEntitySetting(Gi, ei, "nameTagInfo", Si), mi <= 0 && Ii.delete(ei)
          }
          if (vi.size > 0 && ui - Si >= Ri) {
            Si = ui, Pi = (Pi + 1) % 3;
            let ii = 0;
            for (const [Ui, ei] of vi) {
              if (ii++ % 3 !== Pi) continue;
              const Ri = Math.floor((ui - ei.startTime) / 1e3);
              if (Ri === ei.lastRenderedSecond) continue;
              ei.lastRenderedSecond = Ri;
              const Wi = ei.accumulatedIncome + ei.incomePerSecond * BigInt(Ri);
              mi(li, Gi, Ui, ei, Wi)
            }
          }
        },
        onReceivedMessageFromServer: (ii, ui) => {
          if ("startCountdown" === ii) Ii.set(ui.eId, {
            baseNametag: ui.baseNametag,
            remainingSeconds: ui.remainingSeconds,
            startTime: Date.now(),
            format: ui.format,
            location: ui.location,
            prefix: ui.prefix,
            style: ui.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ii) Ii.delete(ui.eId);
          else if ("startIncomeTicking" === ii) {
            const ii = {
              baseNametag: ui.baseNametag,
              accumulatedIncome: BigInt(ui.accumulatedIncome),
              incomePerSecond: BigInt(ui.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            vi.set(ui.eId, ii), mi(li, Gi, ui.eId, ii, ii.accumulatedIncome)
          } else "stopIncomeTicking" === ii && vi.delete(ui.eId) && li.setOtherEntitySetting(Gi, ui.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ii, ui, Ui, ei, Ri, Wi) => {
          if (Wi && "Mesh" === li.getEntityType(Wi)) {
            const ui = li.getEntityName(Wi);
            "Upgrades" === ui ? li.openShop(ii, !1, "Upgrades") : "Items" === ui ? li.openShop(ii, !1, "Items") : "Prestige" === ui ? li.openShop(ii, !1, "Prestige") : "Collections" === ui ? li.openShop(ii, !1, "Collections") : "Base Skins" === ui ? li.openShop(ii, !1, "Base Skins") : "Gauntlet" === ui ? li.openShop(ii, !1, "Gauntlet") : "Diamond Shop" === ui && li.openShop(ii, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10232: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => mi
    });
    const ei = [{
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

    function Ri(ii) {
      let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ii) {
        if (!Number.isFinite(ii)) return "0";
        if (Math.abs(ii) < 100) {
          const ui = ii < 0 ? "-" : "",
            Ui = Math.abs(ii);
          return Ui >= 10 ? `${ui}${Ui.toFixed(1).replace(/\.0$/,"")}` : `${ui}${Ui.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ui = BigInt(Math.floor(ii))
      } else ui = ii;
      const Ri = ui < 0n ? -ui : ui,
        Wi = ui < 0n ? "-" : "",
        mi = Ri.toString();
      if (mi.length <= Ui) return `${Wi}${mi}`;
      const li = 3 * Math.floor((mi.length - 1) / 3);
      if (li < 3) return `${Wi}${mi}`;
      if (li > 3 * ei.length) {
        const ii = mi[0],
          ui = mi.slice(1, 3).replace(/0+$/, "");
        return `${Wi}${ui?`${ii}.${ui}`:ii}e${mi.length-1}`
      }
      const {
        threshold: Gi,
        suffix: Ii
      } = ei[ei.length - li / 3], vi = Ri / Gi, Si = Number(1000n * (Ri % Gi) / Gi), Pi = Number(vi) + Si / 1e3;
      let Di;
      return Di = Pi >= 100 ? Math.floor(Pi).toString() : Pi >= 10 ? Pi.toFixed(1).replace(/\.0$/, "") : Pi.toFixed(2).replace(/\.?0+$/, ""), `${Wi}${Di}${Ii}`
    }
    const Wi = ei.map((ii => {
      let {
        threshold: ui,
        suffix: Ui
      } = ii;
      return {
        threshold: Number(ui),
        suffix: Ui
      }
    })).filter((ii => {
      let {
        threshold: ui
      } = ii;
      return Number.isFinite(ui)
    }));

    function mi(ii) {
      const ui = Math.abs(ii),
        Ui = ii < 0 ? "-" : "";
      for (const {
          threshold: ei,
          suffix: Ri
        }
        of Wi)
        if (ui >= ei) {
          const ii = ui / ei;
          if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
          let Wi;
          return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
        } return `${Ui}${ui}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);