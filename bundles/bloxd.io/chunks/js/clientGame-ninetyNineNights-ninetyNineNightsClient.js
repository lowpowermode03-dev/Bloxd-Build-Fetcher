export const id = 26;
export const ids = [26];
export const modules = {
  67201: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => cU
    });
    var EU = aU(1428);
    const cU = function(UU, pU, aU) {
      let cU;
      return {
        onCreate: UU => {
          cU = UU
        },
        onPlayerClick: (UU, pU, aU, XU, dU, HU) => {
          pU || "Workbench" !== cU.getMetaInfo(HU).rootName || EU.d.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);