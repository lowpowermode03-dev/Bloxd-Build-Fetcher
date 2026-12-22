export const id = 363;
export const ids = [363];
export const modules = {
  55062: (II, LI, eI) => {
    eI.d(LI, {
      collectImportedWorldCodePluginNames: () => GI
    });
    var AI = eI(4122),
      XI = eI(42546),
      aI = eI(54767),
      KI = eI.n(aI);

    function SI(II) {
      return KI().isImportDeclaration(II) && KI().isStringLiteral(II.moduleSpecifier) && function(II) {
        const LI = II.importClause;
        if (!LI) return !0;
        if (LI.isTypeOnly) return !1;
        const eI = LI.namedBindings;
        return !(eI && !KI().isNamespaceImport(eI)) || !!LI.name || eI.elements.some((II => !II.isTypeOnly))
      }(II) || KI().isExportDeclaration(II) && II.moduleSpecifier && KI().isStringLiteral(II.moduleSpecifier) && function(II) {
        return !II.isTypeOnly && (!II.exportClause || !KI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
      }(II) ? II.moduleSpecifier.text : KI().isImportEqualsDeclaration(II) && !II.isTypeOnly && KI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && KI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : KI().isCallExpression(II) && KI().isIdentifier(II.expression) && "require" === II.expression.text && 1 === II.arguments.length && KI().isStringLiteral(II.arguments[0]) ? II.arguments[0].text : void 0
    }

    function fI(II, LI, eI) {
      if (!LI.startsWith("./") && !LI.startsWith("../")) return;
      const XI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + LI).split("/"),
        aI = [];
      for (const AI of XI)
        if ("" !== AI && "." !== AI)
          if (".." !== AI) aI.push(AI);
          else {
            if (0 === aI.length) return;
            aI.pop()
          } const KI = aI.join("/");
      for (const SI of [KI, `${KI}.ts`, `${KI}.js`])
        if (SI in eI && !(0, AI.q)(SI)) return SI
    }

    function GI(II) {
      const LI = new Set,
        eI = (0, XI.d)(II);
      if (!eI) return [];
      const AI = [eI],
        aI = new Set;
      for (; AI.length > 0;) {
        const eI = AI.pop();
        if (!eI || aI.has(eI)) continue;
        aI.add(eI);
        const GI = KI().createSourceFile(eI, II[eI], KI().ScriptTarget.Latest, !1),
          uI = GI => {
            const yI = SI(GI),
              TI = yI ? (0, XI.n)(yI) : null;
            if (TI) LI.add(TI);
            else if (yI) {
              const LI = fI(eI, yI, II);
              LI && !aI.has(LI) && AI.push(LI)
            }
            KI().forEachChild(GI, uI)
          };
        uI(GI)
      }
      return [...LI].sort()
    }
  },
  54809: II => {
    function LI(II) {
      var LI = new Error("Cannot find module '" + II + "'");
      throw LI.code = "MODULE_NOT_FOUND", LI
    }
    LI.keys = () => [], LI.resolve = LI, LI.id = 54809, II.exports = LI
  },
  54796: () => {},
  54779: () => {},
  54818: () => {},
  54792: () => {},
  54784: () => {},
  54776: () => {},
  54804: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);