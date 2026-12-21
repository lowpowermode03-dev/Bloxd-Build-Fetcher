export const id = 26;
export const ids = [26];
export const modules = {
  64966: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => OE
    });
    var uE = XE(1394);
    const OE = function(EE, mE, XE) {
      let OE;
      return {
        onCreate: EE => {
          OE = EE
        },
        onPlayerClick: (EE, mE, XE, pE, lE, UE) => {
          mE || "Workbench" !== OE.getMetaInfo(UE).rootName || uE.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);