export const id = 10;
export const ids = [10];
export const modules = {
  66064: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => AK
    });
    var pK = iK(66072),
      aK = iK(66079);
    const AK = function(KK, wK, iK) {
      let AK;
      const XK = new aK.e({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==iK&&void 0!==iK?iK:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, pK.b)()
        },
        onCreate: KK => {
          AK = KK, XK.open(AK)
        },
        onClose: () => {
          XK.close()
        },
        onReceivedMessageFromServer: (KK, wK) => {
          XK.BU(KK, wK)
        },
        onPlayerAltAction: (KK, wK, iK, pK, aK, XK) => {
          ((KK, wK) => {
            if (!wK || "Mesh" !== AK.getEntityType(wK)) return;
            const iK = AK.getEntityName(wK);
            "Upgrades" === iK ? AK.openShop(KK, !1, "Upgrades") : "Items" === iK && AK.openShop(KK, !1, "Recommended")
          })(KK, XK)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);