export const id = 368;
export const ids = [368];
export const modules = {
  55597: (DD, ED, aD) => {
    function cD() {
      return cD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD)({}).hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, cD.apply(null, arguments)
    }
    aD.d(ED, {
      b: () => yD,
      f: () => vD
    });
    var mD = !1;
    try {
      mD = "undefined" !== typeof localStorage
    } catch (CD) {}
    var kD = "undefined" !== typeof process,
      TD = mD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || kD && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(DD) {
        return ""
      };

    function vD(DD, ED, aD, mD, kD) {
      void 0 === mD && (mD = {});
      var TD = cD({}, ID(aD), mD),
        vD = function(DD, ED, aD, mD, kD) {
          var TD = [].concat(ED),
            vD = SD(DD, aD, mD),
            nD = vD.compilerHost,
            sD = vD.updateFile,
            ID = vD.deleteFile,
            uD = new Map,
            yD = 0,
            CD = cD({}, nD, {
              getProjectVersion: function() {
                return yD.toString()
              },
              getCompilationSettings: function() {
                return aD
              },
              getCustomTransformers: function() {
                return kD
              },
              getScriptFileNames: function() {
                return TD.slice()
              },
              getScriptSnapshot: function(ED) {
                var aD = DD.readFile(ED);
                if (aD && "string" === typeof aD) return mD.ScriptSnapshot.fromString(aD)
              },
              getScriptVersion: function(DD) {
                return uD.get(DD) || "0"
              },
              writeFile: DD.writeFile
            }),
            FD = {
              languageServiceHost: CD,
              updateFile: function(DD) {
                yD++, uD.set(DD.fileName, yD.toString()), TD.includes(DD.fileName) || TD.push(DD.fileName), sD(DD)
              },
              deleteFile: function(DD) {
                yD++, uD.set(DD.fileName, yD.toString());
                var ED = TD.indexOf(DD.fileName); - 1 !== ED && TD.splice(ED, 1), ID(DD)
              }
            };
          return FD
        }(DD, ED, TD, aD, kD),
        nD = vD.languageServiceHost,
        sD = vD.updateFile,
        uD = vD.deleteFile,
        yD = aD.createLanguageService(nD),
        CD = yD.getCompilerOptionsDiagnostics();
      if (CD.length) {
        var FD = SD(DD, mD, aD);
        throw new Error(aD.formatDiagnostics(CD, FD.compilerHost))
      }
      return {
        name: "vfs",
        sys: DD,
        languageService: yD,
        getSourceFile: function(DD) {
          var ED;
          return null == (ED = yD.getProgram()) ? void 0 : ED.getSourceFile(DD)
        },
        createFile: function(DD, ED) {
          sD(aD.createSourceFile(DD, ED, TD.target, !1))
        },
        updateFile: function(DD, ED, cD) {
          var mD = yD.getProgram().getSourceFile(DD);
          if (!mD) throw new Error("Did not find a source file for " + DD);
          var kD = mD.text,
            TD = null != cD ? cD : aD.createTextSpan(0, kD.length),
            vD = kD.slice(0, TD.start) + ED + kD.slice(TD.start + TD.length),
            nD = aD.updateSourceFile(mD, vD, {
              span: TD,
              newLength: ED.length
            });
          sD(nD)
        },
        deleteFile: function(DD) {
          var ED = yD.getProgram().getSourceFile(DD);
          ED && uD(ED)
        }
      }
    }

    function nD(DD) {
      throw new Error("Method '" + DD + "' is not implemented.")
    }

    function sD(DD, ED) {
      return function() {
        for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        var kD = ED.apply(void 0, cD),
          vD = "string" === typeof kD ? kD.slice(0, 80) + "..." : kD;
        return TD.apply(void 0, ["> " + DD].concat(cD)), TD("< " + vD), kD
      }
    }
    var ID = function(DD) {
        return cD({}, DD.getDefaultCompilerOptions(), {
          jsx: DD.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: DD.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, DD.versionMajorMinor && Number(DD.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: DD.ModuleResolutionKind.NodeJs
        })
      },
      uD = function(DD) {
        return DD.replace("/", "/lib.").toLowerCase()
      };

    function yD(DD) {
      return {
        args: [],
        createDirectory: function() {
          return nD("createDirectory")
        },
        directoryExists: sD("directoryExists", (function(ED) {
          return Array.from(DD.keys()).some((function(DD) {
            return DD.startsWith(ED)
          }))
        })),
        exit: function() {
          return nD("exit")
        },
        fileExists: sD("fileExists", (function(ED) {
          return DD.has(ED) || DD.has(uD(ED))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return nD("getExecutingFilePath")
        },
        readDirectory: sD("readDirectory", (function(ED) {
          return "/" === ED ? Array.from(DD.keys()) : []
        })),
        readFile: sD("readFile", (function(ED) {
          var aD;
          return null != (aD = DD.get(ED)) ? aD : DD.get(uD(ED))
        })),
        resolvePath: function(DD) {
          return DD
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return nD("write")
        },
        writeFile: function(ED, aD) {
          DD.set(ED, aD)
        },
        deleteFile: function(ED) {
          DD.delete(ED)
        }
      }
    }

    function SD(DD, ED, aD) {
      var mD = new Map;
      return {
        compilerHost: cD({}, DD, {
          getCanonicalFileName: function(DD) {
            return DD
          },
          getDefaultLibFileName: function() {
            return "/" + aD.getDefaultLibFileName(ED)
          },
          getNewLine: function() {
            return DD.newLine
          },
          getSourceFile: function(cD, kD) {
            var TD, vD;
            return mD.get(cD) || (vD = aD.createSourceFile(cD, DD.readFile(cD), null != (TD = null != kD ? kD : ED.target) ? TD : ID(aD).target, !1), mD.set(vD.fileName, vD), vD)
          },
          useCaseSensitiveFileNames: function() {
            return DD.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(ED) {
          var aD = mD.has(ED.fileName);
          return DD.writeFile(ED.fileName, ED.text), mD.set(ED.fileName, ED), aD
        },
        deleteFile: function(ED) {
          var aD = mD.has(ED.fileName);
          return mD.delete(ED.fileName), DD.deleteFile(ED.fileName), aD
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);