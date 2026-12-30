export const id = 26;
export const ids = [26];
export const modules = {
  66567: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => aK
    });
    var pK = iK(1342);
    const aK = function(KK, wK, iK) {
      let aK;
      return {
        onCreate: KK => {
          aK = KK
        },
        onPlayerClick: (KK, wK, iK, AK, XK, VK) => {
          wK || "Workbench" !== aK.getMetaInfo(VK).rootName || pK.h.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);