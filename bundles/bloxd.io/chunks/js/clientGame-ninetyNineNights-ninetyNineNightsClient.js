export const id = 26;
export const ids = [26];
export const modules = {
  66746: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => mD
    });
    var cD = aD(1407);
    const mD = function(DD, ED, aD) {
      let mD;
      return {
        onCreate: DD => {
          mD = DD
        },
        onPlayerClick: (DD, ED, aD, kD, TD, vD) => {
          ED || "Workbench" !== mD.getMetaInfo(vD).rootName || cD.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);