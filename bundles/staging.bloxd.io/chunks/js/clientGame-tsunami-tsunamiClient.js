export const id = 35;
export const ids = [35];
export const modules = {
  66357: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Ow
    });
    var sw = xw(10608);
    const Kw = 1e3 / 3;

    function ow(ww, dw, xw) {
      if ("parenthetical-seconds" === dw) return ` (${ww}s)`;
      const sw = `${Math.floor(ww/60)}:${(ww%60).toString().padStart(2,"0")}`;
      return xw ? `${xw}${sw}` : sw
    }

    function vw(ww, dw, xw, Kw, ow) {
      var vw;
      const Ow = {
        ...Kw.baseNametag
      };
      Ow.content = [...null !== (vw = Kw.baseNametag.content) && void 0 !== vw ? vw : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,sw.b)(ow)}`
      }], ww.setOtherEntitySetting(dw, xw, "nameTagInfo", Ow)
    }
    const Ow = function(ww, dw, xw, sw) {
      let Ow, {
        localPlayerId: Ww
      } = sw;
      const Sw = new Map,
        Cw = new Map;
      let Hw = 0,
        bw = 0;
      return {
        onCreate: ww => {
          Ow = ww
        },
        rb: ww => {
          const dw = Date.now();
          for (const [sw, Kw] of Sw) {
            const ww = Math.floor((dw - Kw.startTime) / 1e3),
              vw = Math.max(0, Kw.remainingSeconds - ww);
            if (vw === Kw.lastRenderedSecond) continue;
            Kw.lastRenderedSecond = vw;
            const Cw = {
                str: ow(vw, Kw.format, Kw.prefix),
                style: Kw.style
              },
              Hw = {
                ...Kw.baseNametag
              };
            var xw;
            if ("content" === Kw.location) Hw.content = [...null !== (xw = Kw.baseNametag.content) && void 0 !== xw ? xw : [], Cw];
            else Hw.subtitle = [Cw];
            Ow.setOtherEntitySetting(Ww, sw, "nameTagInfo", Hw), vw <= 0 && Sw.delete(sw)
          }
          if (Cw.size > 0 && dw - Hw >= Kw) {
            Hw = dw, bw = (bw + 1) % 3;
            let ww = 0;
            for (const [xw, sw] of Cw) {
              if (ww++ % 3 !== bw) continue;
              const Kw = Math.floor((dw - sw.startTime) / 1e3);
              if (Kw === sw.lastRenderedSecond) continue;
              sw.lastRenderedSecond = Kw;
              const ow = sw.accumulatedIncome + sw.incomePerSecond * BigInt(Kw);
              vw(Ow, Ww, xw, sw, ow)
            }
          }
        },
        onReceivedMessageFromServer: (ww, dw) => {
          if ("startCountdown" === ww) Sw.set(dw.eId, {
            baseNametag: dw.baseNametag,
            remainingSeconds: dw.remainingSeconds,
            startTime: Date.now(),
            format: dw.format,
            location: dw.location,
            prefix: dw.prefix,
            style: dw.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ww) Sw.delete(dw.eId);
          else if ("startIncomeTicking" === ww) {
            const ww = {
              baseNametag: dw.baseNametag,
              accumulatedIncome: BigInt(dw.accumulatedIncome),
              incomePerSecond: BigInt(dw.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Cw.set(dw.eId, ww), vw(Ow, Ww, dw.eId, ww, ww.accumulatedIncome)
          } else "stopIncomeTicking" === ww && Cw.delete(dw.eId) && Ow.setOtherEntitySetting(Ww, dw.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ww, dw, xw, sw, Kw, ow) => {
          if (ow && "Mesh" === Ow.getEntityType(ow)) {
            const dw = Ow.getEntityName(ow);
            "Upgrades" === dw ? Ow.openShop(ww, !1, "Upgrades") : "Items" === dw ? Ow.openShop(ww, !1, "Items") : "Prestige" === dw ? Ow.openShop(ww, !1, "Prestige") : "Collections" === dw ? Ow.openShop(ww, !1, "Collections") : "Base Skins" === dw ? Ow.openShop(ww, !1, "Base Skins") : "Gauntlet" === dw ? Ow.openShop(ww, !1, "Gauntlet") : "Diamond Shop" === dw && Ow.openShop(ww, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10608: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      c: () => vw
    });
    const sw = [{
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

    function Kw(ww) {
      let dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ww) {
        if (!Number.isFinite(ww)) return "0";
        if (Math.abs(ww) < 100) {
          const dw = ww < 0 ? "-" : "",
            xw = Math.abs(ww);
          return xw >= 10 ? `${dw}${xw.toFixed(1).replace(/\.0$/,"")}` : `${dw}${xw.toFixed(2).replace(/\.?0+$/,"")}`
        }
        dw = BigInt(Math.floor(ww))
      } else dw = ww;
      const Kw = dw < 0n ? -dw : dw,
        ow = dw < 0n ? "-" : "",
        vw = Kw.toString();
      if (vw.length <= xw) return `${ow}${vw}`;
      const Ow = 3 * Math.floor((vw.length - 1) / 3);
      if (Ow < 3) return `${ow}${vw}`;
      if (Ow > 3 * sw.length) {
        const ww = vw[0],
          dw = vw.slice(1, 3).replace(/0+$/, "");
        return `${ow}${dw?`${ww}.${dw}`:ww}e${vw.length-1}`
      }
      const {
        threshold: Ww,
        suffix: Sw
      } = sw[sw.length - Ow / 3], Cw = Kw / Ww, Hw = Number(1000n * (Kw % Ww) / Ww), bw = Number(Cw) + Hw / 1e3;
      let mw;
      return mw = bw >= 100 ? Math.floor(bw).toString() : bw >= 10 ? bw.toFixed(1).replace(/\.0$/, "") : bw.toFixed(2).replace(/\.?0+$/, ""), `${ow}${mw}${Sw}`
    }
    const ow = sw.map((ww => {
      let {
        threshold: dw,
        suffix: xw
      } = ww;
      return {
        threshold: Number(dw),
        suffix: xw
      }
    })).filter((ww => {
      let {
        threshold: dw
      } = ww;
      return Number.isFinite(dw)
    }));

    function vw(ww) {
      const dw = Math.abs(ww),
        xw = ww < 0 ? "-" : "";
      for (const {
          threshold: sw,
          suffix: Kw
        }
        of ow)
        if (dw >= sw) {
          const ww = dw / sw;
          if (ww >= 1e3) return `${xw}${dw.toExponential(2).replace("e+","e")}`;
          let ow;
          return ow = ww >= 100 ? Math.floor(ww).toString() : ww >= 10 ? ww.toFixed(1).replace(/\.0$/, "") : ww.toFixed(2).replace(/\.?0+$/, ""), `${xw}${ow}${Kw}`
        } return `${xw}${dw}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);