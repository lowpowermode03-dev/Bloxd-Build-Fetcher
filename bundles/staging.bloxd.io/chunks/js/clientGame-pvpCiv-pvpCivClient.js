export const id = 29;
export const ids = [29];
export const modules = {
  65912: (FF, LF, yF) => {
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
          null !== ZF && "Mesh" === EF.getEntityType(ZF) && "Weaponmaster" === EF.getEntityName(ZF) && EF.openShop(FF, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);