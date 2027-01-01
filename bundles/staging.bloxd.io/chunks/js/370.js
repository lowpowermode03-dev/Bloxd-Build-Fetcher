export const id = 370;
export const ids = [370];
export const modules = {
  55427: (CC, FC, zC) => {
    function IC() {
      return IC = Object.assign ? Object.assign.bind() : function(CC) {
        for (var FC = 1; FC < arguments.length; FC++) {
          var zC = arguments[FC];
          for (var IC in zC)({}).hasOwnProperty.call(zC, IC) && (CC[IC] = zC[IC])
        }
        return CC
      }, IC.apply(null, arguments)
    }
    zC.d(FC, {
      e: () => nC,
      h: () => yC
    });
    var wC = !1;
    try {
      wC = "undefined" !== typeof localStorage
    } catch (iC) {}
    var cC = "undefined" !== typeof process,
      gC = wC && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || cC && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(CC) {
        return ""
      };

    function yC(CC, FC, zC, wC, cC) {
      void 0 === wC && (wC = {});
      var gC = IC({}, vC(zC), wC),
        yC = NC(CC, FC, gC, zC, cC),
        kC = yC.languageServiceHost,
        GC = yC.updateFile,
        pC = yC.deleteFile,
        nC = zC.createLanguageService(kC),
        iC = nC.getCompilerOptionsDiagnostics();
      if (iC.length) {
        var tC = MC(CC, wC, zC);
        throw new Error(zC.formatDiagnostics(iC, tC.compilerHost))
      }
      return {
        name: "vfs",
        sys: CC,
        languageService: nC,
        getSourceFile: function(CC) {
          var FC;
          return null == (FC = nC.getProgram()) ? void 0 : FC.getSourceFile(CC)
        },
        createFile: function(CC, FC) {
          GC(zC.createSourceFile(CC, FC, gC.target, !1))
        },
        updateFile: function(CC, FC, IC) {
          var wC = nC.getProgram().getSourceFile(CC);
          if (!wC) throw new Error("Did not find a source file for " + CC);
          var cC = wC.text,
            gC = null != IC ? IC : zC.createTextSpan(0, cC.length),
            yC = cC.slice(0, gC.start) + FC + cC.slice(gC.start + gC.length),
            kC = zC.updateSourceFile(wC, yC, {
              span: gC,
              newLength: FC.length
            });
          GC(kC)
        },
        deleteFile: function(CC) {
          var FC = nC.getProgram().getSourceFile(CC);
          FC && pC(FC)
        }
      }
    }

    function kC(CC) {
      throw new Error("Method '" + CC + "' is not implemented.")
    }

    function GC(CC, FC) {
      return function() {
        for (var zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
        var cC = FC.apply(void 0, IC),
          yC = "string" === typeof cC ? cC.slice(0, 80) + "..." : cC;
        return gC.apply(void 0, ["> " + CC].concat(IC)), gC("< " + yC), cC
      }
    }
    var vC = function(CC) {
        return IC({}, CC.getDefaultCompilerOptions(), {
          jsx: CC.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: CC.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, CC.versionMajorMinor && Number(CC.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: CC.ModuleResolutionKind.NodeJs
        })
      },
      pC = function(CC) {
        return CC.replace("/", "/lib.").toLowerCase()
      };

    function nC(CC) {
      return {
        args: [],
        createDirectory: function() {
          return kC("createDirectory")
        },
        directoryExists: GC("directoryExists", (function(FC) {
          return Array.from(CC.keys()).some((function(CC) {
            return CC.startsWith(FC)
          }))
        })),
        exit: function() {
          return kC("exit")
        },
        fileExists: GC("fileExists", (function(FC) {
          return CC.has(FC) || CC.has(pC(FC))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return kC("getExecutingFilePath")
        },
        readDirectory: GC("readDirectory", (function(FC) {
          return "/" === FC ? Array.from(CC.keys()) : []
        })),
        readFile: GC("readFile", (function(FC) {
          var zC;
          return null != (zC = CC.get(FC)) ? zC : CC.get(pC(FC))
        })),
        resolvePath: function(CC) {
          return CC
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return kC("write")
        },
        writeFile: function(FC, zC) {
          CC.set(FC, zC)
        },
        deleteFile: function(FC) {
          CC.delete(FC)
        }
      }
    }

    function MC(CC, FC, zC) {
      var wC = new Map;
      return {
        compilerHost: IC({}, CC, {
          getCanonicalFileName: function(CC) {
            return CC
          },
          getDefaultLibFileName: function() {
            return "/" + zC.getDefaultLibFileName(FC)
          },
          getNewLine: function() {
            return CC.newLine
          },
          getSourceFile: function(IC, cC) {
            var gC, yC;
            return wC.get(IC) || (yC = zC.createSourceFile(IC, CC.readFile(IC), null != (gC = null != cC ? cC : FC.target) ? gC : vC(zC).target, !1), wC.set(yC.fileName, yC), yC)
          },
          useCaseSensitiveFileNames: function() {
            return CC.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(FC) {
          var zC = wC.has(FC.fileName);
          return CC.writeFile(FC.fileName, FC.text), wC.set(FC.fileName, FC), zC
        },
        deleteFile: function(FC) {
          var zC = wC.has(FC.fileName);
          return wC.delete(FC.fileName), CC.deleteFile(FC.fileName), zC
        }
      }
    }

    function NC(CC, FC, zC, wC, cC) {
      var gC = [].concat(FC),
        yC = MC(CC, zC, wC),
        kC = yC.compilerHost,
        GC = yC.updateFile,
        vC = yC.deleteFile,
        pC = new Map,
        nC = 0;
      return {
        languageServiceHost: IC({}, kC, {
          getProjectVersion: function() {
            return nC.toString()
          },
          getCompilationSettings: function() {
            return zC
          },
          getCustomTransformers: function() {
            return cC
          },
          getScriptFileNames: function() {
            return gC.slice()
          },
          getScriptSnapshot: function(FC) {
            var zC = CC.readFile(FC);
            if (zC && "string" === typeof zC) return wC.ScriptSnapshot.fromString(zC)
          },
          getScriptVersion: function(CC) {
            return pC.get(CC) || "0"
          },
          writeFile: CC.writeFile
        }),
        updateFile: function(CC) {
          nC++, pC.set(CC.fileName, nC.toString()), gC.includes(CC.fileName) || gC.push(CC.fileName), GC(CC)
        },
        deleteFile: function(CC) {
          nC++, pC.set(CC.fileName, nC.toString());
          var FC = gC.indexOf(CC.fileName); - 1 !== FC && gC.splice(FC, 1), vC(CC)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);