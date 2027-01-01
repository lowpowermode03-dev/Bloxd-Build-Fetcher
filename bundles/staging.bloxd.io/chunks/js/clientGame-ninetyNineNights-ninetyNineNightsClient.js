export const id = 26;
export const ids = [26];
export const modules = {
  66480: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => wC
    });
    var IC = zC(1426);
    const wC = function(CC, FC, zC) {
      let wC;
      return {
        onCreate: CC => {
          wC = CC
        },
        onPlayerClick: (CC, FC, zC, cC, gC, yC) => {
          FC || "Workbench" !== wC.getMetaInfo(yC).rootName || IC.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);