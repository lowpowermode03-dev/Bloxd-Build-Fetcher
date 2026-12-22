export const id = 10;
export const ids = [10];
export const modules = {
  65354: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => ck
    });
    var Qk = Gk(65363),
      hk = Gk(65372);
    const ck = function(kk, mk, Gk) {
      let ck;
      const xk = new hk.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Gk&&void 0!==Gk?Gk:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, Qk.c)()
        },
        onCreate: kk => {
          ck = kk, xk.open(ck)
        },
        onClose: () => {
          xk.close()
        },
        onReceivedMessageFromServer: (kk, mk) => {
          xk.fj(kk, mk)
        },
        onPlayerAltAction: (kk, mk, Gk, Qk, hk, xk) => {
          ((kk, mk) => {
            if (!mk || "Mesh" !== ck.getEntityType(mk)) return;
            const Gk = ck.getEntityName(mk);
            "Upgrades" === Gk ? ck.openShop(kk, !1, "Upgrades") : "Items" === Gk && ck.openShop(kk, !1, "Recommended")
          })(kk, xk)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);