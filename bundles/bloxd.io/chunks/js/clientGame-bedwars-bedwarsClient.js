export const id = 10;
export const ids = [10];
export const modules = {
  64453: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => pE
    });
    var uE = XE(64459),
      OE = XE(64468);
    const pE = function(EE, mE, XE) {
      let pE;
      const lE = new OE.e({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==XE&&void 0!==XE?XE:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, uE.d)()
        },
        onCreate: EE => {
          pE = EE, lE.open(pE)
        },
        onClose: () => {
          lE.close()
        },
        onReceivedMessageFromServer: (EE, mE) => {
          lE.RI(EE, mE)
        },
        onPlayerAltAction: (EE, mE, XE, uE, OE, lE) => {
          ((EE, mE) => {
            if (!mE || "Mesh" !== pE.getEntityType(mE)) return;
            const XE = pE.getEntityName(mE);
            "Upgrades" === XE ? pE.openShop(EE, !1, "Upgrades") : "Items" === XE && pE.openShop(EE, !1, "Recommended")
          })(EE, lE)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);