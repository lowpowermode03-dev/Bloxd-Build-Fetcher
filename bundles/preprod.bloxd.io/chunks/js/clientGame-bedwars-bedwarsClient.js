export const id = 10;
export const ids = [10];
export const modules = {
  66037: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => GZ
    });
    var aZ = QZ(66043),
      sZ = QZ(66047);
    const GZ = function(ZZ, fZ, QZ) {
      let GZ;
      const pZ = new sZ.e({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==QZ&&void 0!==QZ?QZ:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, aZ.d)()
        },
        onCreate: ZZ => {
          GZ = ZZ, pZ.open(GZ)
        },
        onClose: () => {
          pZ.close()
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          pZ.zC(ZZ, fZ)
        },
        onPlayerAltAction: (ZZ, fZ, QZ, aZ, sZ, pZ) => {
          ((ZZ, fZ) => {
            if (!fZ || "Mesh" !== GZ.getEntityType(fZ)) return;
            const QZ = GZ.getEntityName(fZ);
            "Upgrades" === QZ ? GZ.openShop(ZZ, !1, "Upgrades") : "Items" === QZ && GZ.openShop(ZZ, !1, "Recommended")
          })(ZZ, pZ)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);