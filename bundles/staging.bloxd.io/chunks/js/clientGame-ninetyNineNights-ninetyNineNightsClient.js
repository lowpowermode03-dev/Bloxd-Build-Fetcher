export const id = 26;
export const ids = [26];
export const modules = {
  65876: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => hk
    });
    var Qk = Gk(1298);
    const hk = function(kk, mk, Gk) {
      let hk;
      return {
        onCreate: kk => {
          hk = kk
        },
        onPlayerClick: (kk, mk, Gk, ck, xk, Hk) => {
          mk || "Workbench" !== hk.getMetaInfo(Hk).rootName || Qk.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);