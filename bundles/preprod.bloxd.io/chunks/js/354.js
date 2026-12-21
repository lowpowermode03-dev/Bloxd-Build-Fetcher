export const id = 354;
export const ids = [354];
export const modules = {
  54076: (EE, mE, XE) => {
    function uE() {
      return uE = Object.assign ? Object.assign.bind() : function(EE) {
        for (var mE = 1; mE < arguments.length; mE++) {
          var XE = arguments[mE];
          for (var uE in XE)({}).hasOwnProperty.call(XE, uE) && (EE[uE] = XE[uE])
        }
        return EE
      }, uE.apply(null, arguments)
    }
    XE.d(mE, {
      c: () => cE,
      g: () => UE
    });
    var OE = !1;
    try {
      OE = "undefined" !== typeof localStorage
    } catch (ME) {}
    var pE = "undefined" !== typeof process,
      lE = OE && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || pE && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(EE) {
        return ""
      };

    function UE(EE, mE, XE, OE, pE) {
      void 0 === OE && (OE = {});
      var lE = uE({}, CE(XE), OE),
        UE = function(EE, mE, XE, OE, pE) {
          var lE = [].concat(mE),
            UE = LE(EE, XE, OE),
            DE = UE.compilerHost,
            qE = UE.updateFile,
            CE = UE.deleteFile,
            IE = new Map,
            cE = 0,
            ME = uE({}, DE, {
              getProjectVersion: function() {
                return cE.toString()
              },
              getCompilationSettings: function() {
                return XE
              },
              getCustomTransformers: function() {
                return pE
              },
              getScriptFileNames: function() {
                return lE.slice()
              },
              getScriptSnapshot: function(mE) {
                var XE = EE.readFile(mE);
                if (XE && "string" === typeof XE) return OE.ScriptSnapshot.fromString(XE)
              },
              getScriptVersion: function(EE) {
                return IE.get(EE) || "0"
              },
              writeFile: EE.writeFile
            }),
            eE = {
              languageServiceHost: ME,
              updateFile: function(EE) {
                cE++, IE.set(EE.fileName, cE.toString()), lE.includes(EE.fileName) || lE.push(EE.fileName), qE(EE)
              },
              deleteFile: function(EE) {
                cE++, IE.set(EE.fileName, cE.toString());
                var mE = lE.indexOf(EE.fileName); - 1 !== mE && lE.splice(mE, 1), CE(EE)
              }
            };
          return eE
        }(EE, mE, lE, XE, pE),
        DE = UE.languageServiceHost,
        qE = UE.updateFile,
        IE = UE.deleteFile,
        cE = XE.createLanguageService(DE),
        ME = cE.getCompilerOptionsDiagnostics();
      if (ME.length) {
        var eE = LE(EE, OE, XE);
        throw new Error(XE.formatDiagnostics(ME, eE.compilerHost))
      }
      return {
        name: "vfs",
        sys: EE,
        languageService: cE,
        getSourceFile: function(EE) {
          var mE;
          return null == (mE = cE.getProgram()) ? void 0 : mE.getSourceFile(EE)
        },
        createFile: function(EE, mE) {
          qE(XE.createSourceFile(EE, mE, lE.target, !1))
        },
        updateFile: function(EE, mE, uE) {
          var OE = cE.getProgram().getSourceFile(EE);
          if (!OE) throw new Error("Did not find a source file for " + EE);
          var pE = OE.text,
            lE = null != uE ? uE : XE.createTextSpan(0, pE.length),
            UE = pE.slice(0, lE.start) + mE + pE.slice(lE.start + lE.length),
            DE = XE.updateSourceFile(OE, UE, {
              span: lE,
              newLength: mE.length
            });
          qE(DE)
        },
        deleteFile: function(EE) {
          var mE = cE.getProgram().getSourceFile(EE);
          mE && IE(mE)
        }
      }
    }

    function DE(EE) {
      throw new Error("Method '" + EE + "' is not implemented.")
    }

    function qE(EE, mE) {
      return function() {
        for (var XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
        var pE = mE.apply(void 0, uE),
          UE = "string" === typeof pE ? pE.slice(0, 80) + "..." : pE;
        return lE.apply(void 0, ["> " + EE].concat(uE)), lE("< " + UE), pE
      }
    }
    var CE = function(EE) {
        return uE({}, EE.getDefaultCompilerOptions(), {
          jsx: EE.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: EE.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, EE.versionMajorMinor && Number(EE.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: EE.ModuleResolutionKind.NodeJs
        })
      },
      IE = function(EE) {
        return EE.replace("/", "/lib.").toLowerCase()
      };

    function cE(EE) {
      return {
        args: [],
        createDirectory: function() {
          return DE("createDirectory")
        },
        directoryExists: qE("directoryExists", (function(mE) {
          return Array.from(EE.keys()).some((function(EE) {
            return EE.startsWith(mE)
          }))
        })),
        exit: function() {
          return DE("exit")
        },
        fileExists: qE("fileExists", (function(mE) {
          return EE.has(mE) || EE.has(IE(mE))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return DE("getExecutingFilePath")
        },
        readDirectory: qE("readDirectory", (function(mE) {
          return "/" === mE ? Array.from(EE.keys()) : []
        })),
        readFile: qE("readFile", (function(mE) {
          var XE;
          return null != (XE = EE.get(mE)) ? XE : EE.get(IE(mE))
        })),
        resolvePath: function(EE) {
          return EE
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return DE("write")
        },
        writeFile: function(mE, XE) {
          EE.set(mE, XE)
        },
        deleteFile: function(mE) {
          EE.delete(mE)
        }
      }
    }

    function LE(EE, mE, XE) {
      var OE = new Map;
      return {
        compilerHost: uE({}, EE, {
          getCanonicalFileName: function(EE) {
            return EE
          },
          getDefaultLibFileName: function() {
            return "/" + XE.getDefaultLibFileName(mE)
          },
          getNewLine: function() {
            return EE.newLine
          },
          getSourceFile: function(uE, pE) {
            var lE, UE;
            return OE.get(uE) || (UE = XE.createSourceFile(uE, EE.readFile(uE), null != (lE = null != pE ? pE : mE.target) ? lE : CE(XE).target, !1), OE.set(UE.fileName, UE), UE)
          },
          useCaseSensitiveFileNames: function() {
            return EE.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(mE) {
          var XE = OE.has(mE.fileName);
          return EE.writeFile(mE.fileName, mE.text), OE.set(mE.fileName, mE), XE
        },
        deleteFile: function(mE) {
          var XE = OE.has(mE.fileName);
          return OE.delete(mE.fileName), EE.deleteFile(mE.fileName), XE
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);