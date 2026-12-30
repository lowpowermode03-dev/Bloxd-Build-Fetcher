export const id = 29;
export const ids = [29];
export const modules = {
  66638: (mm, Hm, Um) => {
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
          null !== Dm && "Mesh" === dm.getEntityType(Dm) && "Weaponmaster" === dm.getEntityName(Dm) && dm.openShop(mm, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);