export const id = 361;
export const ids = [361];
export const modules = {
  54684: (FF, LF, yF) => {
    function EF() {
      return EF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var LF = 1; LF < arguments.length; LF++) {
          var yF = arguments[LF];
          for (var EF in yF)({}).hasOwnProperty.call(yF, EF) && (FF[EF] = yF[EF])
        }
        return FF
      }, EF.apply(null, arguments)
    }
    yF.d(LF, {
      d: () => AF,
      g: () => pF
    });
    var VF = !1;
    try {
      VF = "undefined" !== typeof localStorage
    } catch (JF) {}
    var UF = "undefined" !== typeof process,
      ZF = VF && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || UF && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(FF) {
        return ""
      };

    function pF(FF, LF, yF, VF, UF) {
      void 0 === VF && (VF = {});
      var ZF = EF({}, NF(yF), VF),
        pF = function(FF, LF, yF, VF, UF) {
          var ZF = [].concat(LF),
            pF = CF(FF, yF, VF),
            uF = pF.compilerHost,
            HF = pF.updateFile,
            NF = pF.deleteFile,
            rF = new Map,
            AF = 0,
            JF = EF({}, uF, {
              getProjectVersion: function() {
                return AF.toString()
              },
              getCompilationSettings: function() {
                return yF
              },
              getCustomTransformers: function() {
                return UF
              },
              getScriptFileNames: function() {
                return ZF.slice()
              },
              getScriptSnapshot: function(LF) {
                var yF = FF.readFile(LF);
                if (yF && "string" === typeof yF) return VF.ScriptSnapshot.fromString(yF)
              },
              getScriptVersion: function(FF) {
                return rF.get(FF) || "0"
              },
              writeFile: FF.writeFile
            }),
            GF = {
              languageServiceHost: JF,
              updateFile: function(FF) {
                AF++, rF.set(FF.fileName, AF.toString()), ZF.includes(FF.fileName) || ZF.push(FF.fileName), HF(FF)
              },
              deleteFile: function(FF) {
                AF++, rF.set(FF.fileName, AF.toString());
                var LF = ZF.indexOf(FF.fileName); - 1 !== LF && ZF.splice(LF, 1), NF(FF)
              }
            };
          return GF
        }(FF, LF, ZF, yF, UF),
        uF = pF.languageServiceHost,
        HF = pF.updateFile,
        rF = pF.deleteFile,
        AF = yF.createLanguageService(uF),
        JF = AF.getCompilerOptionsDiagnostics();
      if (JF.length) {
        var GF = CF(FF, VF, yF);
        throw new Error(yF.formatDiagnostics(JF, GF.compilerHost))
      }
      return {
        name: "vfs",
        sys: FF,
        languageService: AF,
        getSourceFile: function(FF) {
          var LF;
          return null == (LF = AF.getProgram()) ? void 0 : LF.getSourceFile(FF)
        },
        createFile: function(FF, LF) {
          HF(yF.createSourceFile(FF, LF, ZF.target, !1))
        },
        updateFile: function(FF, LF, EF) {
          var VF = AF.getProgram().getSourceFile(FF);
          if (!VF) throw new Error("Did not find a source file for " + FF);
          var UF = VF.text,
            ZF = null != EF ? EF : yF.createTextSpan(0, UF.length),
            pF = UF.slice(0, ZF.start) + LF + UF.slice(ZF.start + ZF.length),
            uF = yF.updateSourceFile(VF, pF, {
              span: ZF,
              newLength: LF.length
            });
          HF(uF)
        },
        deleteFile: function(FF) {
          var LF = AF.getProgram().getSourceFile(FF);
          LF && rF(LF)
        }
      }
    }

    function uF(FF) {
      throw new Error("Method '" + FF + "' is not implemented.")
    }

    function HF(FF, LF) {
      return function() {
        for (var yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
        var UF = LF.apply(void 0, EF),
          pF = "string" === typeof UF ? UF.slice(0, 80) + "..." : UF;
        return ZF.apply(void 0, ["> " + FF].concat(EF)), ZF("< " + pF), UF
      }
    }
    var NF = function(FF) {
        return EF({}, FF.getDefaultCompilerOptions(), {
          jsx: FF.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: FF.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, FF.versionMajorMinor && Number(FF.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: FF.ModuleResolutionKind.NodeJs
        })
      },
      rF = function(FF) {
        return FF.replace("/", "/lib.").toLowerCase()
      };

    function AF(FF) {
      return {
        args: [],
        createDirectory: function() {
          return uF("createDirectory")
        },
        directoryExists: HF("directoryExists", (function(LF) {
          return Array.from(FF.keys()).some((function(FF) {
            return FF.startsWith(LF)
          }))
        })),
        exit: function() {
          return uF("exit")
        },
        fileExists: HF("fileExists", (function(LF) {
          return FF.has(LF) || FF.has(rF(LF))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return uF("getExecutingFilePath")
        },
        readDirectory: HF("readDirectory", (function(LF) {
          return "/" === LF ? Array.from(FF.keys()) : []
        })),
        readFile: HF("readFile", (function(LF) {
          var yF;
          return null != (yF = FF.get(LF)) ? yF : FF.get(rF(LF))
        })),
        resolvePath: function(FF) {
          return FF
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return uF("write")
        },
        writeFile: function(LF, yF) {
          FF.set(LF, yF)
        },
        deleteFile: function(LF) {
          FF.delete(LF)
        }
      }
    }

    function CF(FF, LF, yF) {
      var VF = new Map;
      return {
        compilerHost: EF({}, FF, {
          getCanonicalFileName: function(FF) {
            return FF
          },
          getDefaultLibFileName: function() {
            return "/" + yF.getDefaultLibFileName(LF)
          },
          getNewLine: function() {
            return FF.newLine
          },
          getSourceFile: function(EF, UF) {
            var ZF, pF;
            return VF.get(EF) || (pF = yF.createSourceFile(EF, FF.readFile(EF), null != (ZF = null != UF ? UF : LF.target) ? ZF : NF(yF).target, !1), VF.set(pF.fileName, pF), pF)
          },
          useCaseSensitiveFileNames: function() {
            return FF.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(LF) {
          var yF = VF.has(LF.fileName);
          return FF.writeFile(LF.fileName, LF.text), VF.set(LF.fileName, LF), yF
        },
        deleteFile: function(LF) {
          var yF = VF.has(LF.fileName);
          return VF.delete(LF.fileName), FF.deleteFile(LF.fileName), yF
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);