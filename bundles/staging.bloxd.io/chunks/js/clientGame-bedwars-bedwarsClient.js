export const id = 10;
export const ids = [10];
export const modules = {
  66052: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => kh
    });
    var xh = Bh(66061),
      Vh = Bh(66067);
    const kh = function(hh, bh, Bh) {
      let kh;
      const Oh = new Vh.e({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Bh&&void 0!==Bh?Bh:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, xh.e)()
        },
        onCreate: hh => {
          kh = hh, Oh.open(kh)
        },
        onClose: () => {
          Oh.close()
        },
        onReceivedMessageFromServer: (hh, bh) => {
          Oh.QW(hh, bh)
        },
        onPlayerAltAction: (hh, bh, Bh, xh, Vh, Oh) => {
          ((hh, bh) => {
            if (!bh || "Mesh" !== kh.getEntityType(bh)) return;
            const Bh = kh.getEntityName(bh);
            "Upgrades" === Bh ? kh.openShop(hh, !1, "Upgrades") : "Items" === Bh && kh.openShop(hh, !1, "Recommended")
          })(hh, Oh)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);