export const id = 35;
export const ids = [35];
export const modules = {
  66769: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => vh
    });
    var xh = Bh(10503);
    const Vh = 1e3 / 3;

    function kh(hh, bh, Bh) {
      if ("parenthetical-seconds" === bh) return ` (${hh}s)`;
      const xh = `${Math.floor(hh/60)}:${(hh%60).toString().padStart(2,"0")}`;
      return Bh ? `${Bh}${xh}` : xh
    }

    function Oh(hh, bh, Bh, Vh, kh) {
      var Oh;
      const vh = {
        ...Vh.baseNametag
      };
      vh.content = [...null !== (Oh = Vh.baseNametag.content) && void 0 !== Oh ? Oh : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,xh.d)(kh)}`
      }], hh.setOtherEntitySetting(bh, Bh, "nameTagInfo", vh)
    }
    const vh = function(hh, bh, Bh, xh) {
      let vh, {
        localPlayerId: Zh
      } = xh;
      const Rh = new Map,
        nh = new Map;
      let oh = 0,
        Wh = 0;
      return {
        onCreate: hh => {
          vh = hh
        },
        pW: hh => {
          const bh = Date.now();
          for (const [xh, Vh] of Rh) {
            const hh = Math.floor((bh - Vh.startTime) / 1e3),
              Oh = Math.max(0, Vh.remainingSeconds - hh);
            if (Oh === Vh.lastRenderedSecond) continue;
            Vh.lastRenderedSecond = Oh;
            const nh = {
                str: kh(Oh, Vh.format, Vh.prefix),
                style: Vh.style
              },
              oh = {
                ...Vh.baseNametag
              };
            var Bh;
            if ("content" === Vh.location) oh.content = [...null !== (Bh = Vh.baseNametag.content) && void 0 !== Bh ? Bh : [], nh];
            else oh.subtitle = [nh];
            vh.setOtherEntitySetting(Zh, xh, "nameTagInfo", oh), Oh <= 0 && Rh.delete(xh)
          }
          if (nh.size > 0 && bh - oh >= Vh) {
            oh = bh, Wh = (Wh + 1) % 3;
            let hh = 0;
            for (const [Bh, xh] of nh) {
              if (hh++ % 3 !== Wh) continue;
              const Vh = Math.floor((bh - xh.startTime) / 1e3);
              if (Vh === xh.lastRenderedSecond) continue;
              xh.lastRenderedSecond = Vh;
              const kh = xh.accumulatedIncome + xh.incomePerSecond * BigInt(Vh);
              Oh(vh, Zh, Bh, xh, kh)
            }
          }
        },
        onReceivedMessageFromServer: (hh, bh) => {
          if ("startCountdown" === hh) Rh.set(bh.eId, {
            baseNametag: bh.baseNametag,
            remainingSeconds: bh.remainingSeconds,
            startTime: Date.now(),
            format: bh.format,
            location: bh.location,
            prefix: bh.prefix,
            style: bh.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === hh) Rh.delete(bh.eId);
          else if ("startIncomeTicking" === hh) {
            const hh = {
              baseNametag: bh.baseNametag,
              accumulatedIncome: BigInt(bh.accumulatedIncome),
              incomePerSecond: BigInt(bh.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            nh.set(bh.eId, hh), Oh(vh, Zh, bh.eId, hh, hh.accumulatedIncome)
          } else "stopIncomeTicking" === hh && nh.delete(bh.eId) && vh.setOtherEntitySetting(Zh, bh.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (hh, bh, Bh, xh, Vh, kh) => {
          if (kh && "Mesh" === vh.getEntityType(kh)) {
            const bh = vh.getEntityName(kh);
            "Upgrades" === bh ? vh.openShop(hh, !1, "Upgrades") : "Items" === bh ? vh.openShop(hh, !1, "Items") : "Prestige" === bh ? vh.openShop(hh, !1, "Prestige") : "Collections" === bh ? vh.openShop(hh, !1, "Collections") : "Base Skins" === bh ? vh.openShop(hh, !1, "Base Skins") : "Gauntlet" === bh ? vh.openShop(hh, !1, "Gauntlet") : "Diamond Shop" === bh && vh.openShop(hh, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  10503: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      h: () => Oh
    });
    const xh = [{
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

    function Vh(hh) {
      let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof hh) {
        if (!Number.isFinite(hh)) return "0";
        if (Math.abs(hh) < 100) {
          const bh = hh < 0 ? "-" : "",
            Bh = Math.abs(hh);
          return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
        }
        bh = BigInt(Math.floor(hh))
      } else bh = hh;
      const Vh = bh < 0n ? -bh : bh,
        kh = bh < 0n ? "-" : "",
        Oh = Vh.toString();
      if (Oh.length <= Bh) return `${kh}${Oh}`;
      const vh = 3 * Math.floor((Oh.length - 1) / 3);
      if (vh < 3) return `${kh}${Oh}`;
      if (vh > 3 * xh.length) {
        const hh = Oh[0],
          bh = Oh.slice(1, 3).replace(/0+$/, "");
        return `${kh}${bh?`${hh}.${bh}`:hh}e${Oh.length-1}`
      }
      const {
        threshold: Zh,
        suffix: Rh
      } = xh[xh.length - vh / 3], nh = Vh / Zh, oh = Number(1000n * (Vh % Zh) / Zh), Wh = Number(nh) + oh / 1e3;
      let Th;
      return Th = Wh >= 100 ? Math.floor(Wh).toString() : Wh >= 10 ? Wh.toFixed(1).replace(/\.0$/, "") : Wh.toFixed(2).replace(/\.?0+$/, ""), `${kh}${Th}${Rh}`
    }
    const kh = xh.map((hh => {
      let {
        threshold: bh,
        suffix: Bh
      } = hh;
      return {
        threshold: Number(bh),
        suffix: Bh
      }
    })).filter((hh => {
      let {
        threshold: bh
      } = hh;
      return Number.isFinite(bh)
    }));

    function Oh(hh) {
      const bh = Math.abs(hh),
        Bh = hh < 0 ? "-" : "";
      for (const {
          threshold: xh,
          suffix: Vh
        }
        of kh)
        if (bh >= xh) {
          const hh = bh / xh;
          if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
          let kh;
          return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
        } return `${Bh}${bh}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);