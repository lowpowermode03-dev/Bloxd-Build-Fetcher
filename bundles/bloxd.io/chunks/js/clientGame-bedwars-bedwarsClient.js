export const id = 10;
export const ids = [10];
export const modules = {
  65663: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => ow
    });
    var sw = xw(65670),
      Kw = xw(65672);
    const ow = function(ww, dw, xw) {
      let ow;
      const vw = new Kw.d({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==xw&&void 0!==xw?xw:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, sw.b)()
        },
        onCreate: ww => {
          ow = ww, vw.open(ow)
        },
        onClose: () => {
          vw.close()
        },
        onReceivedMessageFromServer: (ww, dw) => {
          vw.qb(ww, dw)
        },
        onPlayerAltAction: (ww, dw, xw, sw, Kw, vw) => {
          ((ww, dw) => {
            if (!dw || "Mesh" !== ow.getEntityType(dw)) return;
            const xw = ow.getEntityName(dw);
            "Upgrades" === xw ? ow.openShop(ww, !1, "Upgrades") : "Items" === xw && ow.openShop(ww, !1, "Recommended")
          })(ww, vw)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);