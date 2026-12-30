export const id = 11;
export const ids = [11];
export const modules = {
  66215: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => dm
    });
    const dm = function(mm, Hm, Um) {
      let dm;
      return {
        onCreate: mm => {
          dm = mm
        },
        onPlayerAltAction: (mm, Hm, Um, xm, Am, Dm) => {
          Dm && "Mesh" === dm.getEntityType(Dm) && ("Permanent Upgrades" === dm.getEntityName(Dm) ? dm.openShop(mm, !1, "Upgrades") : "Items" === dm.getEntityName(Dm) ? dm.openShop(mm, !1, "Items") : "Prestige" === dm.getEntityName(Dm) && dm.openShop(mm, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);