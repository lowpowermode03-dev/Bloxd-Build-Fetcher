export const id = 26;
export const ids = [26];
export const modules = {
  66544: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => xm
    });
    var dm = Um(1321);
    const xm = function(mm, Hm, Um) {
      let xm;
      return {
        onCreate: mm => {
          xm = mm
        },
        onPlayerClick: (mm, Hm, Um, Am, Dm, Bm) => {
          Hm || "Workbench" !== xm.getMetaInfo(Bm).rootName || dm.d.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);