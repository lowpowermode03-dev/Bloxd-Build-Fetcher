export const id = 18;
export const ids = [18];
export const modules = {
  65662: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => VF
    });
    const EF = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      VF = function(FF, LF, yF) {
        let VF;
        return {
          onCreate: FF => {
            VF = FF
          },
          onPlayerAltAction: (FF, LF, yF, UF, ZF, pF) => {
            EF.some((FF => FF[0] === LF && FF[2] === UF)) && VF.openShop(FF, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);