export const id = 10;
export const ids = [10];
export const modules = {
  66099: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Am
    });
    var dm = Um(66106),
      xm = Um(66113);
    const Am = function(mm, Hm, Um) {
      let Am;
      const Dm = new xm.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Um&&void 0!==Um?Um:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, dm.b)()
        },
        onCreate: mm => {
          Am = mm, Dm.open(Am)
        },
        onClose: () => {
          Dm.close()
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          Dm.ab(mm, Hm)
        },
        onPlayerAltAction: (mm, Hm, Um, dm, xm, Dm) => {
          ((mm, Hm) => {
            if (!Hm || "Mesh" !== Am.getEntityType(Hm)) return;
            const Um = Am.getEntityName(Hm);
            "Upgrades" === Um ? Am.openShop(mm, !1, "Upgrades") : "Items" === Um && Am.openShop(mm, !1, "Recommended")
          })(mm, Dm)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);