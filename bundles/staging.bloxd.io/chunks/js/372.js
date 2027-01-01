export const id = 372;
export const ids = [372];
export const modules = {
  55739: (CC, FC, zC) => {
    zC.d(FC, {
      collectImportedWorldCodePluginNames: () => pC
    });
    var IC = zC(5094),
      wC = zC(43269),
      cC = zC(55442),
      gC = zC.n(cC);

    function yC(CC) {
      const FC = CC.importClause;
      if (!FC) return !0;
      if (FC.isTypeOnly) return !1;
      const zC = FC.namedBindings;
      return !(zC && !gC().isNamespaceImport(zC)) || (!!FC.name || zC.elements.some((CC => !CC.isTypeOnly)))
    }

    function kC(CC) {
      return !CC.isTypeOnly && (!CC.exportClause || !gC().isNamedExports(CC.exportClause) || (0 === CC.exportClause.elements.length || CC.exportClause.elements.some((CC => !CC.isTypeOnly))))
    }

    function GC(CC) {
      return gC().isImportDeclaration(CC) && gC().isStringLiteral(CC.moduleSpecifier) && yC(CC) || gC().isExportDeclaration(CC) && CC.moduleSpecifier && gC().isStringLiteral(CC.moduleSpecifier) && kC(CC) ? CC.moduleSpecifier.text : gC().isImportEqualsDeclaration(CC) && !CC.isTypeOnly && gC().isExternalModuleReference(CC.moduleReference) && CC.moduleReference.expression && gC().isStringLiteral(CC.moduleReference.expression) ? CC.moduleReference.expression.text : gC().isCallExpression(CC) && gC().isIdentifier(CC.expression) && "require" === CC.expression.text && 1 === CC.arguments.length && gC().isStringLiteral(CC.arguments[0]) ? CC.arguments[0].text : void 0
    }

    function vC(CC, FC, zC) {
      if (!FC.startsWith("./") && !FC.startsWith("../")) return;
      const wC = ((CC.includes("/") ? CC.slice(0, CC.lastIndexOf("/") + 1) : "") + FC).split("/"),
        cC = [];
      for (const IC of wC)
        if ("" !== IC && "." !== IC)
          if (".." !== IC) cC.push(IC);
          else {
            if (0 === cC.length) return;
            cC.pop()
          } const gC = cC.join("/");
      for (const yC of [gC, `${gC}.ts`, `${gC}.js`])
        if (yC in zC && !(0, IC.o)(yC)) return yC
    }

    function pC(CC) {
      const FC = new Set,
        zC = (0, wC.c)(CC);
      if (!zC) return [];
      const IC = [zC],
        cC = new Set;
      for (; IC.length > 0;) {
        const zC = IC.pop();
        if (!zC || cC.has(zC)) continue;
        cC.add(zC);
        const yC = gC().createSourceFile(zC, CC[zC], gC().ScriptTarget.Latest, !1),
          kC = yC => {
            const pC = GC(yC),
              nC = pC ? (0, wC.s)(pC) : null;
            if (nC) FC.add(nC);
            else if (pC) {
              const FC = vC(zC, pC, CC);
              FC && !cC.has(FC) && IC.push(FC)
            }
            gC().forEachChild(yC, kC)
          };
        kC(yC)
      }
      return [...FC].sort()
    }
  },
  55484: CC => {
    function FC(CC) {
      var FC = new Error("Cannot find module '" + CC + "'");
      throw FC.code = "MODULE_NOT_FOUND", FC
    }
    FC.keys = () => [], FC.resolve = FC, FC.id = 55484, CC.exports = FC
  },
  55466: () => {},
  55448: () => {},
  55488: () => {},
  55459: () => {},
  55454: () => {},
  55444: () => {},
  55475: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);