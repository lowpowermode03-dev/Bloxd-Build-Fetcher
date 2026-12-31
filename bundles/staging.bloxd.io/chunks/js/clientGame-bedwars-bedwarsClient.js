export const id = 10;
export const ids = [10];
export const modules = {
  66650: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => XU
    });
    var EU = aU(66659),
      cU = aU(66668);
    const XU = function(UU, pU, aU) {
      let XU;
      const dU = new cU.b({
          wallet: !0,
          mapImageDir: "bedwars",
          boardTitleKey: `mode_${null!==aU&&void 0!==aU?aU:"4v4v4v4"}`,
          noTierLossKey: "nothingLost",
          matchEvents: !1
        }),
        HU = (UU, pU) => {
          if (!pU || "Mesh" !== XU.getEntityType(pU)) return;
          const aU = XU.getEntityName(pU);
          "Upgrades" === aU ? XU.openShop(UU, !1, "Upgrades") : "Items" === aU && XU.openShop(UU, !1, "Recommended")
        };
      return {
        plugins: {
          placeAgainstBeds: (0, EU.d)()
        },
        onCreate: UU => {
          XU = UU, dU.open(XU)
        },
        onClose: () => {
          dU.close()
        },
        onReceivedMessageFromServer: (UU, pU) => {
          dU.bA(UU, pU)
        },
        onPlayerAltAction: (UU, pU, aU, EU, cU, XU) => {
          HU(UU, XU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);