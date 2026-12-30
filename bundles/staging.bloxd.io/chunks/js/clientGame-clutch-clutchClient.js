export const id = 16;
export const ids = [16];
export const modules = {
  66300: (mm, Hm, Um) => {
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
          Dm && "Mesh" === dm.getEntityType(Dm) && "Quartermaster" === dm.getEntityName(Dm) && dm.openShop(mm, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);