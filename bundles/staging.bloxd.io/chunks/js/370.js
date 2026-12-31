export const id = 370;
export const ids = [370];
export const modules = {
  55793: (UU, pU, aU) => {
    function EU() {
      return EU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU)({}).hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, EU.apply(null, arguments)
    }
    aU.d(pU, {
      b: () => AU,
      c: () => HU
    });
    var cU = !1;
    try {
      cU = "undefined" !== typeof localStorage
    } catch (KU) {}
    var XU = "undefined" !== typeof process,
      dU = cU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || XU && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(UU) {
        return ""
      };

    function HU(UU, pU, aU, cU, XU) {
      void 0 === cU && (cU = {});
      var dU = EU({}, DU(aU), cU),
        HU = MU(UU, pU, dU, aU, XU),
        sU = HU.languageServiceHost,
        hU = HU.updateFile,
        vU = HU.deleteFile,
        AU = aU.createLanguageService(sU),
        KU = AU.getCompilerOptionsDiagnostics();
      if (KU.length) {
        var VU = nU(UU, cU, aU);
        throw new Error(aU.formatDiagnostics(KU, VU.compilerHost))
      }
      return {
        name: "vfs",
        sys: UU,
        languageService: AU,
        getSourceFile: function(UU) {
          var pU;
          return null == (pU = AU.getProgram()) ? void 0 : pU.getSourceFile(UU)
        },
        createFile: function(UU, pU) {
          hU(aU.createSourceFile(UU, pU, dU.target, !1))
        },
        updateFile: function(UU, pU, EU) {
          var cU = AU.getProgram().getSourceFile(UU);
          if (!cU) throw new Error("Did not find a source file for " + UU);
          var XU = cU.text,
            dU = null != EU ? EU : aU.createTextSpan(0, XU.length),
            HU = XU.slice(0, dU.start) + pU + XU.slice(dU.start + dU.length),
            sU = aU.updateSourceFile(cU, HU, {
              span: dU,
              newLength: pU.length
            });
          hU(sU)
        },
        deleteFile: function(UU) {
          var pU = AU.getProgram().getSourceFile(UU);
          pU && vU(pU)
        }
      }
    }

    function sU(UU) {
      throw new Error("Method '" + UU + "' is not implemented.")
    }

    function hU(UU, pU) {
      return function() {
        for (var aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
        var XU = pU.apply(void 0, EU),
          HU = "string" === typeof XU ? XU.slice(0, 80) + "..." : XU;
        return dU.apply(void 0, ["> " + UU].concat(EU)), dU("< " + HU), XU
      }
    }
    var DU = function(UU) {
        return EU({}, UU.getDefaultCompilerOptions(), {
          jsx: UU.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: UU.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, UU.versionMajorMinor && Number(UU.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: UU.ModuleResolutionKind.NodeJs
        })
      },
      vU = function(UU) {
        return UU.replace("/", "/lib.").toLowerCase()
      };

    function AU(UU) {
      return {
        args: [],
        createDirectory: function() {
          return sU("createDirectory")
        },
        directoryExists: hU("directoryExists", (function(pU) {
          return Array.from(UU.keys()).some((function(UU) {
            return UU.startsWith(pU)
          }))
        })),
        exit: function() {
          return sU("exit")
        },
        fileExists: hU("fileExists", (function(pU) {
          return UU.has(pU) || UU.has(vU(pU))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return sU("getExecutingFilePath")
        },
        readDirectory: hU("readDirectory", (function(pU) {
          return "/" === pU ? Array.from(UU.keys()) : []
        })),
        readFile: hU("readFile", (function(pU) {
          var aU;
          return null != (aU = UU.get(pU)) ? aU : UU.get(vU(pU))
        })),
        resolvePath: function(UU) {
          return UU
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return sU("write")
        },
        writeFile: function(pU, aU) {
          UU.set(pU, aU)
        },
        deleteFile: function(pU) {
          UU.delete(pU)
        }
      }
    }

    function nU(UU, pU, aU) {
      var cU = new Map;
      return {
        compilerHost: EU({}, UU, {
          getCanonicalFileName: function(UU) {
            return UU
          },
          getDefaultLibFileName: function() {
            return "/" + aU.getDefaultLibFileName(pU)
          },
          getNewLine: function() {
            return UU.newLine
          },
          getSourceFile: function(EU, XU) {
            var dU, HU;
            return cU.get(EU) || (HU = aU.createSourceFile(EU, UU.readFile(EU), null != (dU = null != XU ? XU : pU.target) ? dU : DU(aU).target, !1), cU.set(HU.fileName, HU), HU)
          },
          useCaseSensitiveFileNames: function() {
            return UU.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(pU) {
          var aU = cU.has(pU.fileName);
          return UU.writeFile(pU.fileName, pU.text), cU.set(pU.fileName, pU), aU
        },
        deleteFile: function(pU) {
          var aU = cU.has(pU.fileName);
          return cU.delete(pU.fileName), UU.deleteFile(pU.fileName), aU
        }
      }
    }

    function MU(UU, pU, aU, cU, XU) {
      var dU = [].concat(pU),
        HU = nU(UU, aU, cU),
        sU = HU.compilerHost,
        hU = HU.updateFile,
        DU = HU.deleteFile,
        vU = new Map,
        AU = 0;
      return {
        languageServiceHost: EU({}, sU, {
          getProjectVersion: function() {
            return AU.toString()
          },
          getCompilationSettings: function() {
            return aU
          },
          getCustomTransformers: function() {
            return XU
          },
          getScriptFileNames: function() {
            return dU.slice()
          },
          getScriptSnapshot: function(pU) {
            var aU = UU.readFile(pU);
            if (aU && "string" === typeof aU) return cU.ScriptSnapshot.fromString(aU)
          },
          getScriptVersion: function(UU) {
            return vU.get(UU) || "0"
          },
          writeFile: UU.writeFile
        }),
        updateFile: function(UU) {
          AU++, vU.set(UU.fileName, AU.toString()), dU.includes(UU.fileName) || dU.push(UU.fileName), hU(UU)
        },
        deleteFile: function(UU) {
          AU++, vU.set(UU.fileName, AU.toString());
          var pU = dU.indexOf(UU.fileName); - 1 !== pU && dU.splice(pU, 1), DU(UU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);