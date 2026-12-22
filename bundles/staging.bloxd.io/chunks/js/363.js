export const id = 363;
export const ids = [363];
export const modules = {
  54976: (FF, LF, yF) => {
    yF.d(LF, {
      collectImportedWorldCodePluginNames: () => HF
    });
    var EF = yF(4220),
      VF = yF(42617),
      UF = yF(54702),
      ZF = yF.n(UF);

    function pF(FF) {
      return ZF().isImportDeclaration(FF) && ZF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
        const LF = FF.importClause;
        if (!LF) return !0;
        if (LF.isTypeOnly) return !1;
        const yF = LF.namedBindings;
        return !(yF && !ZF().isNamespaceImport(yF)) || !!LF.name || yF.elements.some((FF => !FF.isTypeOnly))
      }(FF) || ZF().isExportDeclaration(FF) && FF.moduleSpecifier && ZF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
        return !FF.isTypeOnly && (!FF.exportClause || !ZF().isNamedExports(FF.exportClause) || 0 === FF.exportClause.elements.length || FF.exportClause.elements.some((FF => !FF.isTypeOnly)))
      }(FF) ? FF.moduleSpecifier.text : ZF().isImportEqualsDeclaration(FF) && !FF.isTypeOnly && ZF().isExternalModuleReference(FF.moduleReference) && FF.moduleReference.expression && ZF().isStringLiteral(FF.moduleReference.expression) ? FF.moduleReference.expression.text : ZF().isCallExpression(FF) && ZF().isIdentifier(FF.expression) && "require" === FF.expression.text && 1 === FF.arguments.length && ZF().isStringLiteral(FF.arguments[0]) ? FF.arguments[0].text : void 0
    }

    function uF(FF, LF, yF) {
      if (!LF.startsWith("./") && !LF.startsWith("../")) return;
      const VF = ((FF.includes("/") ? FF.slice(0, FF.lastIndexOf("/") + 1) : "") + LF).split("/"),
        UF = [];
      for (const EF of VF)
        if ("" !== EF && "." !== EF)
          if (".." !== EF) UF.push(EF);
          else {
            if (0 === UF.length) return;
            UF.pop()
          } const ZF = UF.join("/");
      for (const pF of [ZF, `${ZF}.ts`, `${ZF}.js`])
        if (pF in yF && !(0, EF.q)(pF)) return pF
    }

    function HF(FF) {
      const LF = new Set,
        yF = (0, VF.d)(FF);
      if (!yF) return [];
      const EF = [yF],
        UF = new Set;
      for (; EF.length > 0;) {
        const yF = EF.pop();
        if (!yF || UF.has(yF)) continue;
        UF.add(yF);
        const HF = ZF().createSourceFile(yF, FF[yF], ZF().ScriptTarget.Latest, !1),
          NF = HF => {
            const rF = pF(HF),
              AF = rF ? (0, VF.r)(rF) : null;
            if (AF) LF.add(AF);
            else if (rF) {
              const LF = uF(yF, rF, FF);
              LF && !UF.has(LF) && EF.push(LF)
            }
            ZF().forEachChild(HF, NF)
          };
        NF(HF)
      }
      return [...LF].sort()
    }
  },
  54739: FF => {
    function LF(FF) {
      var LF = new Error("Cannot find module '" + FF + "'");
      throw LF.code = "MODULE_NOT_FOUND", LF
    }
    LF.keys = () => [], LF.resolve = LF, LF.id = 54739, FF.exports = LF
  },
  54727: () => {},
  54706: () => {},
  54745: () => {},
  54720: () => {},
  54714: () => {},
  54704: () => {},
  54733: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);