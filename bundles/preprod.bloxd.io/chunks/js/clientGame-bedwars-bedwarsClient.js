export const id = 10;
export const ids = [10];
export const modules = {
  65818: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Om
    });
    var am = Qm(65822),
      Xm = Qm(65831);
    const Om = function(mm, xm, Qm) {
      let Om;
      const nm = new Xm.d({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Qm&&void 0!==Qm?Qm:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, am.c)()
        },
        onCreate: mm => {
          Om = mm, nm.open(Om)
        },
        onClose: () => {
          nm.close()
        },
        onReceivedMessageFromServer: (mm, xm) => {
          nm.Dy(mm, xm)
        },
        onPlayerAltAction: (mm, xm, Qm, am, Xm, nm) => {
          ((mm, xm) => {
            if (!xm || "Mesh" !== Om.getEntityType(xm)) return;
            const Qm = Om.getEntityName(xm);
            "Upgrades" === Qm ? Om.openShop(mm, !1, "Upgrades") : "Items" === Qm && Om.openShop(mm, !1, "Recommended")
          })(mm, nm)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);