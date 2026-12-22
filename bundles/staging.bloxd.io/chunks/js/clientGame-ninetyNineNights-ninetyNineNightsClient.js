export const id = 26;
export const ids = [26];
export const modules = {
  65963: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => XI
    });
    var AI = eI(1315);
    const XI = function(II, LI, eI) {
      let XI;
      return {
        onCreate: II => {
          XI = II
        },
        onPlayerClick: (II, LI, eI, aI, KI, SI) => {
          LI || "Workbench" !== XI.getMetaInfo(SI).rootName || AI.h.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);