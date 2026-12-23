export const id = 360;
export const ids = [360];
export const modules = {
  54531: (VV, GV, FV) => {
    function kV() {
      return kV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV)({}).hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, kV.apply(null, arguments)
    }
    FV.d(GV, {
      d: () => MV,
      g: () => KV
    });
    var iV = !1;
    try {
      iV = "undefined" !== typeof localStorage
    } catch (jV) {}
    var lV = "undefined" !== typeof process,
      fV = iV && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || lV && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(VV) {
        return ""
      };

    function KV(VV, GV, FV, iV, lV) {
      void 0 === iV && (iV = {});
      var fV = kV({}, dV(FV), iV),
        KV = function(VV, GV, FV, iV, lV) {
          var fV = [].concat(GV),
            KV = LV(VV, FV, iV),
            yV = KV.compilerHost,
            IV = KV.updateFile,
            dV = KV.deleteFile,
            XV = new Map,
            MV = 0,
            jV = kV({}, yV, {
              getProjectVersion: function() {
                return MV.toString()
              },
              getCompilationSettings: function() {
                return FV
              },
              getCustomTransformers: function() {
                return lV
              },
              getScriptFileNames: function() {
                return fV.slice()
              },
              getScriptSnapshot: function(GV) {
                var FV = VV.readFile(GV);
                if (FV && "string" === typeof FV) return iV.ScriptSnapshot.fromString(FV)
              },
              getScriptVersion: function(VV) {
                return XV.get(VV) || "0"
              },
              writeFile: VV.writeFile
            }),
            RV = {
              languageServiceHost: jV,
              updateFile: function(VV) {
                MV++, XV.set(VV.fileName, MV.toString()), fV.includes(VV.fileName) || fV.push(VV.fileName), IV(VV)
              },
              deleteFile: function(VV) {
                MV++, XV.set(VV.fileName, MV.toString());
                var GV = fV.indexOf(VV.fileName); - 1 !== GV && fV.splice(GV, 1), dV(VV)
              }
            };
          return RV
        }(VV, GV, fV, FV, lV),
        yV = KV.languageServiceHost,
        IV = KV.updateFile,
        XV = KV.deleteFile,
        MV = FV.createLanguageService(yV),
        jV = MV.getCompilerOptionsDiagnostics();
      if (jV.length) {
        var RV = LV(VV, iV, FV);
        throw new Error(FV.formatDiagnostics(jV, RV.compilerHost))
      }
      return {
        name: "vfs",
        sys: VV,
        languageService: MV,
        getSourceFile: function(VV) {
          var GV;
          return null == (GV = MV.getProgram()) ? void 0 : GV.getSourceFile(VV)
        },
        createFile: function(VV, GV) {
          IV(FV.createSourceFile(VV, GV, fV.target, !1))
        },
        updateFile: function(VV, GV, kV) {
          var iV = MV.getProgram().getSourceFile(VV);
          if (!iV) throw new Error("Did not find a source file for " + VV);
          var lV = iV.text,
            fV = null != kV ? kV : FV.createTextSpan(0, lV.length),
            KV = lV.slice(0, fV.start) + GV + lV.slice(fV.start + fV.length),
            yV = FV.updateSourceFile(iV, KV, {
              span: fV,
              newLength: GV.length
            });
          IV(yV)
        },
        deleteFile: function(VV) {
          var GV = MV.getProgram().getSourceFile(VV);
          GV && XV(GV)
        }
      }
    }

    function yV(VV) {
      throw new Error("Method '" + VV + "' is not implemented.")
    }

    function IV(VV, GV) {
      return function() {
        for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        var lV = GV.apply(void 0, kV),
          KV = "string" === typeof lV ? lV.slice(0, 80) + "..." : lV;
        return fV.apply(void 0, ["> " + VV].concat(kV)), fV("< " + KV), lV
      }
    }
    var dV = function(VV) {
        return kV({}, VV.getDefaultCompilerOptions(), {
          jsx: VV.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: VV.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, VV.versionMajorMinor && Number(VV.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: VV.ModuleResolutionKind.NodeJs
        })
      },
      XV = function(VV) {
        return VV.replace("/", "/lib.").toLowerCase()
      };

    function MV(VV) {
      return {
        args: [],
        createDirectory: function() {
          return yV("createDirectory")
        },
        directoryExists: IV("directoryExists", (function(GV) {
          return Array.from(VV.keys()).some((function(VV) {
            return VV.startsWith(GV)
          }))
        })),
        exit: function() {
          return yV("exit")
        },
        fileExists: IV("fileExists", (function(GV) {
          return VV.has(GV) || VV.has(XV(GV))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return yV("getExecutingFilePath")
        },
        readDirectory: IV("readDirectory", (function(GV) {
          return "/" === GV ? Array.from(VV.keys()) : []
        })),
        readFile: IV("readFile", (function(GV) {
          var FV;
          return null != (FV = VV.get(GV)) ? FV : VV.get(XV(GV))
        })),
        resolvePath: function(VV) {
          return VV
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return yV("write")
        },
        writeFile: function(GV, FV) {
          VV.set(GV, FV)
        },
        deleteFile: function(GV) {
          VV.delete(GV)
        }
      }
    }

    function LV(VV, GV, FV) {
      var iV = new Map;
      return {
        compilerHost: kV({}, VV, {
          getCanonicalFileName: function(VV) {
            return VV
          },
          getDefaultLibFileName: function() {
            return "/" + FV.getDefaultLibFileName(GV)
          },
          getNewLine: function() {
            return VV.newLine
          },
          getSourceFile: function(kV, lV) {
            var fV, KV;
            return iV.get(kV) || (KV = FV.createSourceFile(kV, VV.readFile(kV), null != (fV = null != lV ? lV : GV.target) ? fV : dV(FV).target, !1), iV.set(KV.fileName, KV), KV)
          },
          useCaseSensitiveFileNames: function() {
            return VV.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(GV) {
          var FV = iV.has(GV.fileName);
          return VV.writeFile(GV.fileName, GV.text), iV.set(GV.fileName, GV), FV
        },
        deleteFile: function(GV) {
          var FV = iV.has(GV.fileName);
          return iV.delete(GV.fileName), VV.deleteFile(GV.fileName), FV
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);