export const id = 18;
export const ids = [18];
export const modules = {
  64827: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => OE
    });
    const uE = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      OE = function(EE, mE, XE) {
        let OE;
        return {
          onCreate: EE => {
            OE = EE
          },
          onPlayerAltAction: (EE, mE, XE, pE, lE, UE) => {
            uE.some((EE => EE[0] === mE && EE[2] === pE)) && OE.openShop(EE, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);