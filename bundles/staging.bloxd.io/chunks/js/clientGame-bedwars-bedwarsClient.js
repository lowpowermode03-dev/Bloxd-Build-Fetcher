export const id = 10;
export const ids = [10];
export const modules = {
  66267: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => kD
    });
    var cD = aD(66272),
      mD = aD(66277);
    const kD = function(DD, ED, aD) {
      let kD;
      const TD = new mD.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==aD&&void 0!==aD?aD:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, cD.b)()
        },
        onCreate: DD => {
          kD = DD, TD.open(kD)
        },
        onClose: () => {
          TD.close()
        },
        onReceivedMessageFromServer: (DD, ED) => {
          TD.Wy(DD, ED)
        },
        onPlayerAltAction: (DD, ED, aD, cD, mD, TD) => {
          ((DD, ED) => {
            if (!ED || "Mesh" !== kD.getEntityType(ED)) return;
            const aD = kD.getEntityName(ED);
            "Upgrades" === aD ? kD.openShop(DD, !1, "Upgrades") : "Items" === aD && kD.openShop(DD, !1, "Recommended")
          })(DD, TD)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);