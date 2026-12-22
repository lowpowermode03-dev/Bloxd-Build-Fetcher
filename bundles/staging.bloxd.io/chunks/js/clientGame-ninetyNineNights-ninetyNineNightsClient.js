export const id = 26;
export const ids = [26];
export const modules = {
  65826: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => VF
    });
    var EF = yF(1309);
    const VF = function(FF, LF, yF) {
      let VF;
      return {
        onCreate: FF => {
          VF = FF
        },
        onPlayerClick: (FF, LF, yF, UF, ZF, pF) => {
          LF || "Workbench" !== VF.getMetaInfo(pF).rootName || EF.e.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);