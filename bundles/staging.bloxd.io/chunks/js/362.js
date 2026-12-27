export const id = 362;
export const ids = [362];
export const modules = {
  55184: (ZZ, fZ, QZ) => {
    function aZ() {
      return aZ = Object.assign ? Object.assign.bind() : function(ZZ) {
        for (var fZ = 1; fZ < arguments.length; fZ++) {
          var QZ = arguments[fZ];
          for (var aZ in QZ)({}).hasOwnProperty.call(QZ, aZ) && (ZZ[aZ] = QZ[aZ])
        }
        return ZZ
      }, aZ.apply(null, arguments)
    }
    QZ.d(fZ, {
      e: () => CZ,
      f: () => yZ
    });
    var sZ = !1;
    try {
      sZ = "undefined" !== typeof localStorage
    } catch (vZ) {}
    var GZ = "undefined" !== typeof process,
      pZ = sZ && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || GZ && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ZZ) {
        return ""
      };

    function yZ(ZZ, fZ, QZ, sZ, GZ) {
      void 0 === sZ && (sZ = {});
      var pZ = aZ({}, gZ(QZ), sZ),
        yZ = function(ZZ, fZ, QZ, sZ, GZ) {
          var pZ = [].concat(fZ),
            yZ = KZ(ZZ, QZ, sZ),
            rZ = yZ.compilerHost,
            NZ = yZ.updateFile,
            gZ = yZ.deleteFile,
            IZ = new Map,
            CZ = 0,
            vZ = aZ({}, rZ, {
              getProjectVersion: function() {
                return CZ.toString()
              },
              getCompilationSettings: function() {
                return QZ
              },
              getCustomTransformers: function() {
                return GZ
              },
              getScriptFileNames: function() {
                return pZ.slice()
              },
              getScriptSnapshot: function(fZ) {
                var QZ = ZZ.readFile(fZ);
                if (QZ && "string" === typeof QZ) return sZ.ScriptSnapshot.fromString(QZ)
              },
              getScriptVersion: function(ZZ) {
                return IZ.get(ZZ) || "0"
              },
              writeFile: ZZ.writeFile
            }),
            uZ = {
              languageServiceHost: vZ,
              updateFile: function(ZZ) {
                CZ++, IZ.set(ZZ.fileName, CZ.toString()), pZ.includes(ZZ.fileName) || pZ.push(ZZ.fileName), NZ(ZZ)
              },
              deleteFile: function(ZZ) {
                CZ++, IZ.set(ZZ.fileName, CZ.toString());
                var fZ = pZ.indexOf(ZZ.fileName); - 1 !== fZ && pZ.splice(fZ, 1), gZ(ZZ)
              }
            };
          return uZ
        }(ZZ, fZ, pZ, QZ, GZ),
        rZ = yZ.languageServiceHost,
        NZ = yZ.updateFile,
        IZ = yZ.deleteFile,
        CZ = QZ.createLanguageService(rZ),
        vZ = CZ.getCompilerOptionsDiagnostics();
      if (vZ.length) {
        var uZ = KZ(ZZ, sZ, QZ);
        throw new Error(QZ.formatDiagnostics(vZ, uZ.compilerHost))
      }
      return {
        name: "vfs",
        sys: ZZ,
        languageService: CZ,
        getSourceFile: function(ZZ) {
          var fZ;
          return null == (fZ = CZ.getProgram()) ? void 0 : fZ.getSourceFile(ZZ)
        },
        createFile: function(ZZ, fZ) {
          NZ(QZ.createSourceFile(ZZ, fZ, pZ.target, !1))
        },
        updateFile: function(ZZ, fZ, aZ) {
          var sZ = CZ.getProgram().getSourceFile(ZZ);
          if (!sZ) throw new Error("Did not find a source file for " + ZZ);
          var GZ = sZ.text,
            pZ = null != aZ ? aZ : QZ.createTextSpan(0, GZ.length),
            yZ = GZ.slice(0, pZ.start) + fZ + GZ.slice(pZ.start + pZ.length),
            rZ = QZ.updateSourceFile(sZ, yZ, {
              span: pZ,
              newLength: fZ.length
            });
          NZ(rZ)
        },
        deleteFile: function(ZZ) {
          var fZ = CZ.getProgram().getSourceFile(ZZ);
          fZ && IZ(fZ)
        }
      }
    }

    function rZ(ZZ) {
      throw new Error("Method '" + ZZ + "' is not implemented.")
    }

    function NZ(ZZ, fZ) {
      return function() {
        for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
        var GZ = fZ.apply(void 0, aZ),
          yZ = "string" === typeof GZ ? GZ.slice(0, 80) + "..." : GZ;
        return pZ.apply(void 0, ["> " + ZZ].concat(aZ)), pZ("< " + yZ), GZ
      }
    }
    var gZ = function(ZZ) {
        return aZ({}, ZZ.getDefaultCompilerOptions(), {
          jsx: ZZ.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ZZ.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ZZ.versionMajorMinor && Number(ZZ.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ZZ.ModuleResolutionKind.NodeJs
        })
      },
      IZ = function(ZZ) {
        return ZZ.replace("/", "/lib.").toLowerCase()
      };

    function CZ(ZZ) {
      return {
        args: [],
        createDirectory: function() {
          return rZ("createDirectory")
        },
        directoryExists: NZ("directoryExists", (function(fZ) {
          return Array.from(ZZ.keys()).some((function(ZZ) {
            return ZZ.startsWith(fZ)
          }))
        })),
        exit: function() {
          return rZ("exit")
        },
        fileExists: NZ("fileExists", (function(fZ) {
          return ZZ.has(fZ) || ZZ.has(IZ(fZ))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return rZ("getExecutingFilePath")
        },
        readDirectory: NZ("readDirectory", (function(fZ) {
          return "/" === fZ ? Array.from(ZZ.keys()) : []
        })),
        readFile: NZ("readFile", (function(fZ) {
          var QZ;
          return null != (QZ = ZZ.get(fZ)) ? QZ : ZZ.get(IZ(fZ))
        })),
        resolvePath: function(ZZ) {
          return ZZ
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return rZ("write")
        },
        writeFile: function(fZ, QZ) {
          ZZ.set(fZ, QZ)
        },
        deleteFile: function(fZ) {
          ZZ.delete(fZ)
        }
      }
    }

    function KZ(ZZ, fZ, QZ) {
      var sZ = new Map;
      return {
        compilerHost: aZ({}, ZZ, {
          getCanonicalFileName: function(ZZ) {
            return ZZ
          },
          getDefaultLibFileName: function() {
            return "/" + QZ.getDefaultLibFileName(fZ)
          },
          getNewLine: function() {
            return ZZ.newLine
          },
          getSourceFile: function(aZ, GZ) {
            var pZ, yZ;
            return sZ.get(aZ) || (yZ = QZ.createSourceFile(aZ, ZZ.readFile(aZ), null != (pZ = null != GZ ? GZ : fZ.target) ? pZ : gZ(QZ).target, !1), sZ.set(yZ.fileName, yZ), yZ)
          },
          useCaseSensitiveFileNames: function() {
            return ZZ.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(fZ) {
          var QZ = sZ.has(fZ.fileName);
          return ZZ.writeFile(fZ.fileName, fZ.text), sZ.set(fZ.fileName, fZ), QZ
        },
        deleteFile: function(fZ) {
          var QZ = sZ.has(fZ.fileName);
          return sZ.delete(fZ.fileName), ZZ.deleteFile(fZ.fileName), QZ
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);