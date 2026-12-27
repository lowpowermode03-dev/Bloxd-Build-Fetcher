export const id = 364;
export const ids = [364];
export const modules = {
  55499: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      collectImportedWorldCodePluginNames: () => NZ
    });
    var aZ = QZ(4571),
      sZ = QZ(43066),
      GZ = QZ(55206),
      pZ = QZ.n(GZ);

    function yZ(ZZ) {
      return pZ().isImportDeclaration(ZZ) && pZ().isStringLiteral(ZZ.moduleSpecifier) && function(ZZ) {
        const fZ = ZZ.importClause;
        if (!fZ) return !0;
        if (fZ.isTypeOnly) return !1;
        const QZ = fZ.namedBindings;
        return !(QZ && !pZ().isNamespaceImport(QZ)) || !!fZ.name || QZ.elements.some((ZZ => !ZZ.isTypeOnly))
      }(ZZ) || pZ().isExportDeclaration(ZZ) && ZZ.moduleSpecifier && pZ().isStringLiteral(ZZ.moduleSpecifier) && function(ZZ) {
        return !ZZ.isTypeOnly && (!ZZ.exportClause || !pZ().isNamedExports(ZZ.exportClause) || 0 === ZZ.exportClause.elements.length || ZZ.exportClause.elements.some((ZZ => !ZZ.isTypeOnly)))
      }(ZZ) ? ZZ.moduleSpecifier.text : pZ().isImportEqualsDeclaration(ZZ) && !ZZ.isTypeOnly && pZ().isExternalModuleReference(ZZ.moduleReference) && ZZ.moduleReference.expression && pZ().isStringLiteral(ZZ.moduleReference.expression) ? ZZ.moduleReference.expression.text : pZ().isCallExpression(ZZ) && pZ().isIdentifier(ZZ.expression) && "require" === ZZ.expression.text && 1 === ZZ.arguments.length && pZ().isStringLiteral(ZZ.arguments[0]) ? ZZ.arguments[0].text : void 0
    }

    function rZ(ZZ, fZ, QZ) {
      if (!fZ.startsWith("./") && !fZ.startsWith("../")) return;
      const sZ = ((ZZ.includes("/") ? ZZ.slice(0, ZZ.lastIndexOf("/") + 1) : "") + fZ).split("/"),
        GZ = [];
      for (const aZ of sZ)
        if ("" !== aZ && "." !== aZ)
          if (".." !== aZ) GZ.push(aZ);
          else {
            if (0 === GZ.length) return;
            GZ.pop()
          } const pZ = GZ.join("/");
      for (const yZ of [pZ, `${pZ}.ts`, `${pZ}.js`])
        if (yZ in QZ && !(0, aZ.m)(yZ)) return yZ
    }

    function NZ(ZZ) {
      const fZ = new Set,
        QZ = (0, sZ.c)(ZZ);
      if (!QZ) return [];
      const aZ = [QZ],
        GZ = new Set;
      for (; aZ.length > 0;) {
        const QZ = aZ.pop();
        if (!QZ || GZ.has(QZ)) continue;
        GZ.add(QZ);
        const NZ = pZ().createSourceFile(QZ, ZZ[QZ], pZ().ScriptTarget.Latest, !1),
          gZ = NZ => {
            const IZ = yZ(NZ),
              CZ = IZ ? (0, sZ.n)(IZ) : null;
            if (CZ) fZ.add(CZ);
            else if (IZ) {
              const fZ = rZ(QZ, IZ, ZZ);
              fZ && !GZ.has(fZ) && aZ.push(fZ)
            }
            pZ().forEachChild(NZ, gZ)
          };
        gZ(NZ)
      }
      return [...fZ].sort()
    }
  },
  55247: ZZ => {
    function fZ(ZZ) {
      var fZ = new Error("Cannot find module '" + ZZ + "'");
      throw fZ.code = "MODULE_NOT_FOUND", fZ
    }
    fZ.keys = () => [], fZ.resolve = fZ, fZ.id = 55247, ZZ.exports = fZ
  },
  55230: () => {},
  55216: () => {},
  55251: () => {},
  55222: () => {},
  55220: () => {},
  55209: () => {},
  55239: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);