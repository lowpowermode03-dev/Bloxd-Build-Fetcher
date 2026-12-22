export const id = 10;
export const ids = [10];
export const modules = {
  65415: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => aI
    });
    var AI = eI(65422),
      XI = eI(65427);
    const aI = function(II, LI, eI) {
      let aI;
      const KI = new XI.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==eI&&void 0!==eI?eI:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, AI.e)()
        },
        onCreate: II => {
          aI = II, KI.open(aI)
        },
        onClose: () => {
          KI.close()
        },
        onReceivedMessageFromServer: (II, LI) => {
          KI.Ry(II, LI)
        },
        onPlayerAltAction: (II, LI, eI, AI, XI, KI) => {
          ((II, LI) => {
            if (!LI || "Mesh" !== aI.getEntityType(LI)) return;
            const eI = aI.getEntityName(LI);
            "Upgrades" === eI ? aI.openShop(II, !1, "Upgrades") : "Items" === eI && aI.openShop(II, !1, "Recommended")
          })(II, KI)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);