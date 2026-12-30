export const id = 370;
export const ids = [370];
export const modules = {
  55905: (DD, ED, aD) => {
    aD.d(ED, {
      collectImportedWorldCodePluginNames: () => sD
    });
    var cD = aD(4958),
      mD = aD(43290),
      kD = aD(55606),
      TD = aD.n(kD);

    function vD(DD) {
      return TD().isImportDeclaration(DD) && TD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
        const ED = DD.importClause;
        if (!ED) return !0;
        if (ED.isTypeOnly) return !1;
        const aD = ED.namedBindings;
        return !(aD && !TD().isNamespaceImport(aD)) || !!ED.name || aD.elements.some((DD => !DD.isTypeOnly))
      }(DD) || TD().isExportDeclaration(DD) && DD.moduleSpecifier && TD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
        return !DD.isTypeOnly && (!DD.exportClause || !TD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
      }(DD) ? DD.moduleSpecifier.text : TD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && TD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && TD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : TD().isCallExpression(DD) && TD().isIdentifier(DD.expression) && "require" === DD.expression.text && 1 === DD.arguments.length && TD().isStringLiteral(DD.arguments[0]) ? DD.arguments[0].text : void 0
    }

    function nD(DD, ED, aD) {
      if (!ED.startsWith("./") && !ED.startsWith("../")) return;
      const mD = ((DD.includes("/") ? DD.slice(0, DD.lastIndexOf("/") + 1) : "") + ED).split("/"),
        kD = [];
      for (const cD of mD)
        if ("" !== cD && "." !== cD)
          if (".." !== cD) kD.push(cD);
          else {
            if (0 === kD.length) return;
            kD.pop()
          } const TD = kD.join("/");
      for (const vD of [TD, `${TD}.ts`, `${TD}.js`])
        if (vD in aD && !(0, cD.n)(vD)) return vD
    }

    function sD(DD) {
      const ED = new Set,
        aD = (0, mD.c)(DD);
      if (!aD) return [];
      const cD = [aD],
        kD = new Set;
      for (; cD.length > 0;) {
        const aD = cD.pop();
        if (!aD || kD.has(aD)) continue;
        kD.add(aD);
        const sD = TD().createSourceFile(aD, DD[aD], TD().ScriptTarget.Latest, !1),
          ID = sD => {
            const uD = vD(sD),
              yD = uD ? (0, mD.q)(uD) : null;
            if (yD) ED.add(yD);
            else if (uD) {
              const ED = nD(aD, uD, DD);
              ED && !kD.has(ED) && cD.push(ED)
            }
            TD().forEachChild(sD, ID)
          };
        ID(sD)
      }
      return [...ED].sort()
    }
  },
  55635: DD => {
    function ED(DD) {
      var ED = new Error("Cannot find module '" + DD + "'");
      throw ED.code = "MODULE_NOT_FOUND", ED
    }
    ED.keys = () => [], ED.resolve = ED, ED.id = 55635, DD.exports = ED
  },
  55628: () => {},
  55617: () => {},
  55642: () => {},
  55624: () => {},
  55622: () => {},
  55612: () => {},
  55632: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);