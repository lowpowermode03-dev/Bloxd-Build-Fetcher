export const id = 11;
export const ids = [11];
export const modules = {
  65443: (FF, LF, yF) => {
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
          ZF && "Mesh" === EF.getEntityType(ZF) && ("Permanent Upgrades" === EF.getEntityName(ZF) ? EF.openShop(FF, !1, "Upgrades") : "Items" === EF.getEntityName(ZF) ? EF.openShop(FF, !1, "Items") : "Prestige" === EF.getEntityName(ZF) && EF.openShop(FF, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);