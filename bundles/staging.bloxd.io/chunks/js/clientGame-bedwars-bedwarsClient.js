export const id = 10;
export const ids = [10];
export const modules = {
  65322: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => UF
    });
    var EF = yF(65324),
      VF = yF(65333);
    const UF = function(FF, LF, yF) {
      let UF;
      const ZF = new VF.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==yF&&void 0!==yF?yF:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, EF.d)()
        },
        onCreate: FF => {
          UF = FF, ZF.open(UF)
        },
        onClose: () => {
          ZF.close()
        },
        onReceivedMessageFromServer: (FF, LF) => {
          ZF.Ir(FF, LF)
        },
        onPlayerAltAction: (FF, LF, yF, EF, VF, ZF) => {
          ((FF, LF) => {
            if (!LF || "Mesh" !== UF.getEntityType(LF)) return;
            const yF = UF.getEntityName(LF);
            "Upgrades" === yF ? UF.openShop(FF, !1, "Upgrades") : "Items" === yF && UF.openShop(FF, !1, "Recommended")
          })(FF, ZF)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);