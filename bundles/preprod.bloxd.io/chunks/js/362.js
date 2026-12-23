export const id = 362;
export const ids = [362];
export const modules = {
  54812: (VV, GV, FV) => {
    FV.d(GV, {
      collectImportedWorldCodePluginNames: () => IV
    });
    var kV = FV(4299),
      iV = FV(42531),
      lV = FV(54545),
      fV = FV.n(lV);

    function KV(VV) {
      return fV().isImportDeclaration(VV) && fV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
        const GV = VV.importClause;
        if (!GV) return !0;
        if (GV.isTypeOnly) return !1;
        const FV = GV.namedBindings;
        return !(FV && !fV().isNamespaceImport(FV)) || !!GV.name || FV.elements.some((VV => !VV.isTypeOnly))
      }(VV) || fV().isExportDeclaration(VV) && VV.moduleSpecifier && fV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
        return !VV.isTypeOnly && (!VV.exportClause || !fV().isNamedExports(VV.exportClause) || 0 === VV.exportClause.elements.length || VV.exportClause.elements.some((VV => !VV.isTypeOnly)))
      }(VV) ? VV.moduleSpecifier.text : fV().isImportEqualsDeclaration(VV) && !VV.isTypeOnly && fV().isExternalModuleReference(VV.moduleReference) && VV.moduleReference.expression && fV().isStringLiteral(VV.moduleReference.expression) ? VV.moduleReference.expression.text : fV().isCallExpression(VV) && fV().isIdentifier(VV.expression) && "require" === VV.expression.text && 1 === VV.arguments.length && fV().isStringLiteral(VV.arguments[0]) ? VV.arguments[0].text : void 0
    }

    function yV(VV, GV, FV) {
      if (!GV.startsWith("./") && !GV.startsWith("../")) return;
      const iV = ((VV.includes("/") ? VV.slice(0, VV.lastIndexOf("/") + 1) : "") + GV).split("/"),
        lV = [];
      for (const kV of iV)
        if ("" !== kV && "." !== kV)
          if (".." !== kV) lV.push(kV);
          else {
            if (0 === lV.length) return;
            lV.pop()
          } const fV = lV.join("/");
      for (const KV of [fV, `${fV}.ts`, `${fV}.js`])
        if (KV in FV && !(0, kV.p)(KV)) return KV
    }

    function IV(VV) {
      const GV = new Set,
        FV = (0, iV.d)(VV);
      if (!FV) return [];
      const kV = [FV],
        lV = new Set;
      for (; kV.length > 0;) {
        const FV = kV.pop();
        if (!FV || lV.has(FV)) continue;
        lV.add(FV);
        const IV = fV().createSourceFile(FV, VV[FV], fV().ScriptTarget.Latest, !1),
          dV = IV => {
            const XV = KV(IV),
              MV = XV ? (0, iV.r)(XV) : null;
            if (MV) GV.add(MV);
            else if (XV) {
              const GV = yV(FV, XV, VV);
              GV && !lV.has(GV) && kV.push(GV)
            }
            fV().forEachChild(IV, dV)
          };
        dV(IV)
      }
      return [...GV].sort()
    }
  },
  54588: VV => {
    function GV(VV) {
      var GV = new Error("Cannot find module '" + VV + "'");
      throw GV.code = "MODULE_NOT_FOUND", GV
    }
    GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
  },
  54578: () => {},
  54554: () => {},
  54596: () => {},
  54569: () => {},
  54561: () => {},
  54551: () => {},
  54584: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);