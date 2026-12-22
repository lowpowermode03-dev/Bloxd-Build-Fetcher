export const id = 19;
export const ids = [19];
export const modules = {
  65669: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => EF
    });
    const EF = function(FF, LF, yF) {
      let EF;
      return {
        onCreate: FF => {
          EF = FF
        },
        onPlayerAltAction: (FF, LF, yF, VF, UF, ZF) => {
          ZF && "Mesh" === EF.getEntityType(ZF) && EF.openShop(FF, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);