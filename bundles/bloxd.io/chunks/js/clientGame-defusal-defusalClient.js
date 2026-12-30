export const id = 19;
export const ids = [19];
export const modules = {
  66430: (mm, Hm, Um) => {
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
          Dm && "Mesh" === dm.getEntityType(Dm) && dm.openShop(mm, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);