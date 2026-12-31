export const id = 372;
export const ids = [372];
export const modules = {
  56154: (UU, pU, aU) => {
    aU.d(pU, {
      collectImportedWorldCodePluginNames: () => vU
    });
    var EU = aU(5091),
      cU = aU(43535),
      XU = aU(55810),
      dU = aU.n(XU);

    function HU(UU) {
      const pU = UU.importClause;
      if (!pU) return !0;
      if (pU.isTypeOnly) return !1;
      const aU = pU.namedBindings;
      return !(aU && !dU().isNamespaceImport(aU)) || (!!pU.name || aU.elements.some((UU => !UU.isTypeOnly)))
    }

    function sU(UU) {
      return !UU.isTypeOnly && (!UU.exportClause || !dU().isNamedExports(UU.exportClause) || (0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly))))
    }

    function hU(UU) {
      return dU().isImportDeclaration(UU) && dU().isStringLiteral(UU.moduleSpecifier) && HU(UU) || dU().isExportDeclaration(UU) && UU.moduleSpecifier && dU().isStringLiteral(UU.moduleSpecifier) && sU(UU) ? UU.moduleSpecifier.text : dU().isImportEqualsDeclaration(UU) && !UU.isTypeOnly && dU().isExternalModuleReference(UU.moduleReference) && UU.moduleReference.expression && dU().isStringLiteral(UU.moduleReference.expression) ? UU.moduleReference.expression.text : dU().isCallExpression(UU) && dU().isIdentifier(UU.expression) && "require" === UU.expression.text && 1 === UU.arguments.length && dU().isStringLiteral(UU.arguments[0]) ? UU.arguments[0].text : void 0
    }

    function DU(UU, pU, aU) {
      if (!pU.startsWith("./") && !pU.startsWith("../")) return;
      const cU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + pU).split("/"),
        XU = [];
      for (const EU of cU)
        if ("" !== EU && "." !== EU)
          if (".." !== EU) XU.push(EU);
          else {
            if (0 === XU.length) return;
            XU.pop()
          } const dU = XU.join("/");
      for (const HU of [dU, `${dU}.ts`, `${dU}.js`])
        if (HU in aU && !(0, EU.s)(HU)) return HU
    }

    function vU(UU) {
      const pU = new Set,
        aU = (0, cU.d)(UU);
      if (!aU) return [];
      const EU = [aU],
        XU = new Set;
      for (; EU.length > 0;) {
        const aU = EU.pop();
        if (!aU || XU.has(aU)) continue;
        XU.add(aU);
        const HU = dU().createSourceFile(aU, UU[aU], dU().ScriptTarget.Latest, !1),
          sU = HU => {
            const vU = hU(HU),
              AU = vU ? (0, cU.u)(vU) : null;
            if (AU) pU.add(AU);
            else if (vU) {
              const pU = DU(aU, vU, UU);
              pU && !XU.has(pU) && EU.push(pU)
            }
            dU().forEachChild(HU, sU)
          };
        sU(HU)
      }
      return [...pU].sort()
    }
  },
  55852: UU => {
    function pU(UU) {
      var pU = new Error("Cannot find module '" + UU + "'");
      throw pU.code = "MODULE_NOT_FOUND", pU
    }
    pU.keys = () => [], pU.resolve = pU, pU.id = 55852, UU.exports = pU
  },
  55836: () => {},
  55819: () => {},
  55861: () => {},
  55829: () => {},
  55827: () => {},
  55812: () => {},
  55844: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);