export const id = 361;
export const ids = [361];
export const modules = {
  54757: (II, LI, eI) => {
    function AI() {
      return AI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI)({}).hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, AI.apply(null, arguments)
    }
    eI.d(LI, {
      b: () => TI,
      f: () => SI
    });
    var XI = !1;
    try {
      XI = "undefined" !== typeof localStorage
    } catch (vI) {}
    var aI = "undefined" !== typeof process,
      KI = XI && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || aI && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(II) {
        return ""
      };

    function SI(II, LI, eI, XI, aI) {
      void 0 === XI && (XI = {});
      var KI = AI({}, uI(eI), XI),
        SI = function(II, LI, eI, XI, aI) {
          var KI = [].concat(LI),
            SI = HI(II, eI, XI),
            fI = SI.compilerHost,
            GI = SI.updateFile,
            uI = SI.deleteFile,
            yI = new Map,
            TI = 0,
            vI = AI({}, fI, {
              getProjectVersion: function() {
                return TI.toString()
              },
              getCompilationSettings: function() {
                return eI
              },
              getCustomTransformers: function() {
                return aI
              },
              getScriptFileNames: function() {
                return KI.slice()
              },
              getScriptSnapshot: function(LI) {
                var eI = II.readFile(LI);
                if (eI && "string" === typeof eI) return XI.ScriptSnapshot.fromString(eI)
              },
              getScriptVersion: function(II) {
                return yI.get(II) || "0"
              },
              writeFile: II.writeFile
            }),
            cI = {
              languageServiceHost: vI,
              updateFile: function(II) {
                TI++, yI.set(II.fileName, TI.toString()), KI.includes(II.fileName) || KI.push(II.fileName), GI(II)
              },
              deleteFile: function(II) {
                TI++, yI.set(II.fileName, TI.toString());
                var LI = KI.indexOf(II.fileName); - 1 !== LI && KI.splice(LI, 1), uI(II)
              }
            };
          return cI
        }(II, LI, KI, eI, aI),
        fI = SI.languageServiceHost,
        GI = SI.updateFile,
        yI = SI.deleteFile,
        TI = eI.createLanguageService(fI),
        vI = TI.getCompilerOptionsDiagnostics();
      if (vI.length) {
        var cI = HI(II, XI, eI);
        throw new Error(eI.formatDiagnostics(vI, cI.compilerHost))
      }
      return {
        name: "vfs",
        sys: II,
        languageService: TI,
        getSourceFile: function(II) {
          var LI;
          return null == (LI = TI.getProgram()) ? void 0 : LI.getSourceFile(II)
        },
        createFile: function(II, LI) {
          GI(eI.createSourceFile(II, LI, KI.target, !1))
        },
        updateFile: function(II, LI, AI) {
          var XI = TI.getProgram().getSourceFile(II);
          if (!XI) throw new Error("Did not find a source file for " + II);
          var aI = XI.text,
            KI = null != AI ? AI : eI.createTextSpan(0, aI.length),
            SI = aI.slice(0, KI.start) + LI + aI.slice(KI.start + KI.length),
            fI = eI.updateSourceFile(XI, SI, {
              span: KI,
              newLength: LI.length
            });
          GI(fI)
        },
        deleteFile: function(II) {
          var LI = TI.getProgram().getSourceFile(II);
          LI && yI(LI)
        }
      }
    }

    function fI(II) {
      throw new Error("Method '" + II + "' is not implemented.")
    }

    function GI(II, LI) {
      return function() {
        for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        var aI = LI.apply(void 0, AI),
          SI = "string" === typeof aI ? aI.slice(0, 80) + "..." : aI;
        return KI.apply(void 0, ["> " + II].concat(AI)), KI("< " + SI), aI
      }
    }
    var uI = function(II) {
        return AI({}, II.getDefaultCompilerOptions(), {
          jsx: II.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: II.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, II.versionMajorMinor && Number(II.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: II.ModuleResolutionKind.NodeJs
        })
      },
      yI = function(II) {
        return II.replace("/", "/lib.").toLowerCase()
      };

    function TI(II) {
      return {
        args: [],
        createDirectory: function() {
          return fI("createDirectory")
        },
        directoryExists: GI("directoryExists", (function(LI) {
          return Array.from(II.keys()).some((function(II) {
            return II.startsWith(LI)
          }))
        })),
        exit: function() {
          return fI("exit")
        },
        fileExists: GI("fileExists", (function(LI) {
          return II.has(LI) || II.has(yI(LI))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return fI("getExecutingFilePath")
        },
        readDirectory: GI("readDirectory", (function(LI) {
          return "/" === LI ? Array.from(II.keys()) : []
        })),
        readFile: GI("readFile", (function(LI) {
          var eI;
          return null != (eI = II.get(LI)) ? eI : II.get(yI(LI))
        })),
        resolvePath: function(II) {
          return II
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return fI("write")
        },
        writeFile: function(LI, eI) {
          II.set(LI, eI)
        },
        deleteFile: function(LI) {
          II.delete(LI)
        }
      }
    }

    function HI(II, LI, eI) {
      var XI = new Map;
      return {
        compilerHost: AI({}, II, {
          getCanonicalFileName: function(II) {
            return II
          },
          getDefaultLibFileName: function() {
            return "/" + eI.getDefaultLibFileName(LI)
          },
          getNewLine: function() {
            return II.newLine
          },
          getSourceFile: function(AI, aI) {
            var KI, SI;
            return XI.get(AI) || (SI = eI.createSourceFile(AI, II.readFile(AI), null != (KI = null != aI ? aI : LI.target) ? KI : uI(eI).target, !1), XI.set(SI.fileName, SI), SI)
          },
          useCaseSensitiveFileNames: function() {
            return II.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(LI) {
          var eI = XI.has(LI.fileName);
          return II.writeFile(LI.fileName, LI.text), XI.set(LI.fileName, LI), eI
        },
        deleteFile: function(LI) {
          var eI = XI.has(LI.fileName);
          return XI.delete(LI.fileName), II.deleteFile(LI.fileName), eI
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);