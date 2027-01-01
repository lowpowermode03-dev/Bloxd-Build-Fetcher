export const id = 10;
export const ids = [10];
export const modules = {
  65978: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => cC
    });
    var IC = zC(65987),
      wC = zC(65991);
    const cC = function(CC, FC, zC) {
      let cC;
      const gC = new wC.e({
          wallet: !0,
          mapImageDir: "bedwars",
          boardTitleKey: `mode_${null!==zC&&void 0!==zC?zC:"4v4v4v4"}`,
          noTierLossKey: "nothingLost",
          matchEvents: !1
        }),
        yC = (CC, FC) => {
          if (!FC || "Mesh" !== cC.getEntityType(FC)) return;
          const zC = cC.getEntityName(FC);
          "Upgrades" === zC ? cC.openShop(CC, !1, "Upgrades") : "Items" === zC && cC.openShop(CC, !1, "Recommended")
        };
      return {
        plugins: {
          placeAgainstBeds: (0, IC.b)()
        },
        onCreate: CC => {
          cC = CC, gC.open(cC)
        },
        onClose: () => {
          gC.close()
        },
        onReceivedMessageFromServer: (CC, FC) => {
          gC.Mn(CC, FC)
        },
        onPlayerAltAction: (CC, FC, zC, IC, wC, cC) => {
          yC(CC, cC)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);