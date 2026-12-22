export const id = 32;
export const ids = [32];
export const modules = {
  65939: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => EF
    });
    const EF = function() {
      let FF;
      return {
        onCreate: LF => {
          FF = LF
        },
        onPlayerAltAction: (LF, yF, EF, VF, UF, ZF) => {
          if (!ZF || "Mesh" !== FF.getEntityType(ZF)) return;
          const pF = FF.getEntityName(ZF);
          "Perks" === pF ? FF.openShop(LF, !1, "Perks") : "Returning Bonus" === pF && FF.openShop(LF, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);