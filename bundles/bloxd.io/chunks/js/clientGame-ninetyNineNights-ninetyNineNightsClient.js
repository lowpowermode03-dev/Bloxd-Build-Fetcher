export const id = 26;
export const ids = [26];
export const modules = {
  65699: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => St
    });
    var kt = Bt(1316);
    const St = function(tt, rt, Bt) {
      let St;
      return {
        onCreate: tt => {
          St = tt
        },
        onPlayerClick: (tt, rt, Bt, Nt, gt, Lt) => {
          rt || "Workbench" !== St.getMetaInfo(Lt).rootName || kt.g.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);