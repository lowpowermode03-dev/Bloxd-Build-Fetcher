export const id = 10;
export const ids = [10];
export const modules = {
  65320: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Wi
    });
    var ei = Ui(65327),
      Ri = Ui(65333);
    const Wi = function(ii, ui, Ui) {
      let Wi;
      const mi = new Ri.e({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Ui&&void 0!==Ui?Ui:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, ei.c)()
        },
        onCreate: ii => {
          Wi = ii, mi.open(Wi)
        },
        onClose: () => {
          mi.close()
        },
        onReceivedMessageFromServer: (ii, ui) => {
          mi.oS(ii, ui)
        },
        onPlayerAltAction: (ii, ui, Ui, ei, Ri, mi) => {
          ((ii, ui) => {
            if (!ui || "Mesh" !== Wi.getEntityType(ui)) return;
            const Ui = Wi.getEntityName(ui);
            "Upgrades" === Ui ? Wi.openShop(ii, !1, "Upgrades") : "Items" === Ui && Wi.openShop(ii, !1, "Recommended")
          })(ii, mi)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);