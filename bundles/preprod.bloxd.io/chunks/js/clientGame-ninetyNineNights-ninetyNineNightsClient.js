export const id = 26;
export const ids = [26];
export const modules = {
  66537: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Vh
    });
    var xh = Bh(1334);
    const Vh = function(hh, bh, Bh) {
      let Vh;
      return {
        onCreate: hh => {
          Vh = hh
        },
        onPlayerClick: (hh, bh, Bh, kh, Oh, vh) => {
          bh || "Workbench" !== Vh.getMetaInfo(vh).rootName || xh.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);