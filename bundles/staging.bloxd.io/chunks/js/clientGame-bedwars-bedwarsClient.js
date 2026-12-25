export const id = 10;
export const ids = [10];
export const modules = {
  65204: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Nt
    });
    var kt = Bt(65208),
      St = Bt(65216);
    const Nt = function(tt, rt, Bt) {
      let Nt;
      const gt = new St.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Bt&&void 0!==Bt?Bt:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, kt.d)()
        },
        onCreate: tt => {
          Nt = tt, gt.open(Nt)
        },
        onClose: () => {
          gt.close()
        },
        onReceivedMessageFromServer: (tt, rt) => {
          gt.rn(tt, rt)
        },
        onPlayerAltAction: (tt, rt, Bt, kt, St, gt) => {
          ((tt, rt) => {
            if (!rt || "Mesh" !== Nt.getEntityType(rt)) return;
            const Bt = Nt.getEntityName(rt);
            "Upgrades" === Bt ? Nt.openShop(tt, !1, "Upgrades") : "Items" === Bt && Nt.openShop(tt, !1, "Recommended")
          })(tt, gt)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);