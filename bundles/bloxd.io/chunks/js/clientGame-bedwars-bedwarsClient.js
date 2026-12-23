export const id = 10;
export const ids = [10];
export const modules = {
  65240: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => lV
    });
    var kV = FV(65248),
      iV = FV(65257);
    const lV = function(VV, GV, FV) {
      let lV;
      const fV = new iV.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==FV&&void 0!==FV?FV:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, kV.d)()
        },
        onCreate: VV => {
          lV = VV, fV.open(lV)
        },
        onClose: () => {
          fV.close()
        },
        onReceivedMessageFromServer: (VV, GV) => {
          fV.WX(VV, GV)
        },
        onPlayerAltAction: (VV, GV, FV, kV, iV, fV) => {
          ((VV, GV) => {
            if (!GV || "Mesh" !== lV.getEntityType(GV)) return;
            const FV = lV.getEntityName(GV);
            "Upgrades" === FV ? lV.openShop(VV, !1, "Upgrades") : "Items" === FV && lV.openShop(VV, !1, "Recommended")
          })(VV, fV)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);