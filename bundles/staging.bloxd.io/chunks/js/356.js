export const id = 356;
export const ids = [356];
export const modules = {
  54382: (EE, mE, XE) => {
    XE.d(mE, {
      collectImportedWorldCodePluginNames: () => qE
    });
    var uE = XE(4243),
      OE = XE(42124),
      pE = XE(54087),
      lE = XE.n(pE);

    function UE(EE) {
      return lE().isImportDeclaration(EE) && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
        const mE = EE.importClause;
        if (!mE) return !0;
        if (mE.isTypeOnly) return !1;
        const XE = mE.namedBindings;
        return !(XE && !lE().isNamespaceImport(XE)) || !!mE.name || XE.elements.some((EE => !EE.isTypeOnly))
      }(EE) || lE().isExportDeclaration(EE) && EE.moduleSpecifier && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
        return !EE.isTypeOnly && (!EE.exportClause || !lE().isNamedExports(EE.exportClause) || 0 === EE.exportClause.elements.length || EE.exportClause.elements.some((EE => !EE.isTypeOnly)))
      }(EE) ? EE.moduleSpecifier.text : lE().isImportEqualsDeclaration(EE) && !EE.isTypeOnly && lE().isExternalModuleReference(EE.moduleReference) && EE.moduleReference.expression && lE().isStringLiteral(EE.moduleReference.expression) ? EE.moduleReference.expression.text : lE().isCallExpression(EE) && lE().isIdentifier(EE.expression) && "require" === EE.expression.text && 1 === EE.arguments.length && lE().isStringLiteral(EE.arguments[0]) ? EE.arguments[0].text : void 0
    }

    function DE(EE, mE, XE) {
      if (!mE.startsWith("./") && !mE.startsWith("../")) return;
      const OE = ((EE.includes("/") ? EE.slice(0, EE.lastIndexOf("/") + 1) : "") + mE).split("/"),
        pE = [];
      for (const uE of OE)
        if ("" !== uE && "." !== uE)
          if (".." !== uE) pE.push(uE);
          else {
            if (0 === pE.length) return;
            pE.pop()
          } const lE = pE.join("/");
      for (const UE of [lE, `${lE}.ts`, `${lE}.js`])
        if (UE in XE && !(0, uE.o)(UE)) return UE
    }

    function qE(EE) {
      const mE = new Set,
        XE = (0, OE.c)(EE);
      if (!XE) return [];
      const uE = [XE],
        pE = new Set;
      for (; uE.length > 0;) {
        const XE = uE.pop();
        if (!XE || pE.has(XE)) continue;
        pE.add(XE);
        const qE = lE().createSourceFile(XE, EE[XE], lE().ScriptTarget.Latest, !1),
          CE = qE => {
            const IE = UE(qE),
              cE = IE ? (0, OE.r)(IE) : null;
            if (cE) mE.add(cE);
            else if (IE) {
              const mE = DE(XE, IE, EE);
              mE && !pE.has(mE) && uE.push(mE)
            }
            lE().forEachChild(qE, CE)
          };
        CE(qE)
      }
      return [...mE].sort()
    }
  },
  54129: EE => {
    function mE(EE) {
      var mE = new Error("Cannot find module '" + EE + "'");
      throw mE.code = "MODULE_NOT_FOUND", mE
    }
    mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
  },
  54118: () => {},
  54103: () => {},
  54136: () => {},
  54114: () => {},
  54107: () => {},
  54094: () => {},
  54123: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);