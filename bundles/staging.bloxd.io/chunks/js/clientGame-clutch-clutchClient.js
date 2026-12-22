export const id = 16;
export const ids = [16];
export const modules = {
  65535: (FF, LF, yF) => {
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
          ZF && "Mesh" === EF.getEntityType(ZF) && "Quartermaster" === EF.getEntityName(ZF) && EF.openShop(FF, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);