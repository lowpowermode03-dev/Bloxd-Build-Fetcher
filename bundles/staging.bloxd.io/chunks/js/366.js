export const id = 366;
export const ids = [366];
export const modules = {
  55374: (KK, wK, iK) => {
    function pK() {
      return pK = Object.assign ? Object.assign.bind() : function(KK) {
        for (var wK = 1; wK < arguments.length; wK++) {
          var iK = arguments[wK];
          for (var pK in iK)({}).hasOwnProperty.call(iK, pK) && (KK[pK] = iK[pK])
        }
        return KK
      }, pK.apply(null, arguments)
    }
    iK.d(wK, {
      b: () => vK,
      e: () => VK
    });
    var aK = !1;
    try {
      aK = "undefined" !== typeof localStorage
    } catch (jK) {}
    var AK = "undefined" !== typeof process,
      XK = aK && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || AK && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(KK) {
        return ""
      };

    function VK(KK, wK, iK, aK, AK) {
      void 0 === aK && (aK = {});
      var XK = pK({}, WK(iK), aK),
        VK = function(KK, wK, iK, aK, AK) {
          var XK = [].concat(wK),
            VK = sK(KK, iK, aK),
            rK = VK.compilerHost,
            QK = VK.updateFile,
            WK = VK.deleteFile,
            UK = new Map,
            vK = 0,
            jK = pK({}, rK, {
              getProjectVersion: function() {
                return vK.toString()
              },
              getCompilationSettings: function() {
                return iK
              },
              getCustomTransformers: function() {
                return AK
              },
              getScriptFileNames: function() {
                return XK.slice()
              },
              getScriptSnapshot: function(wK) {
                var iK = KK.readFile(wK);
                if (iK && "string" === typeof iK) return aK.ScriptSnapshot.fromString(iK)
              },
              getScriptVersion: function(KK) {
                return UK.get(KK) || "0"
              },
              writeFile: KK.writeFile
            }),
            tK = {
              languageServiceHost: jK,
              updateFile: function(KK) {
                vK++, UK.set(KK.fileName, vK.toString()), XK.includes(KK.fileName) || XK.push(KK.fileName), QK(KK)
              },
              deleteFile: function(KK) {
                vK++, UK.set(KK.fileName, vK.toString());
                var wK = XK.indexOf(KK.fileName); - 1 !== wK && XK.splice(wK, 1), WK(KK)
              }
            };
          return tK
        }(KK, wK, XK, iK, AK),
        rK = VK.languageServiceHost,
        QK = VK.updateFile,
        UK = VK.deleteFile,
        vK = iK.createLanguageService(rK),
        jK = vK.getCompilerOptionsDiagnostics();
      if (jK.length) {
        var tK = sK(KK, aK, iK);
        throw new Error(iK.formatDiagnostics(jK, tK.compilerHost))
      }
      return {
        name: "vfs",
        sys: KK,
        languageService: vK,
        getSourceFile: function(KK) {
          var wK;
          return null == (wK = vK.getProgram()) ? void 0 : wK.getSourceFile(KK)
        },
        createFile: function(KK, wK) {
          QK(iK.createSourceFile(KK, wK, XK.target, !1))
        },
        updateFile: function(KK, wK, pK) {
          var aK = vK.getProgram().getSourceFile(KK);
          if (!aK) throw new Error("Did not find a source file for " + KK);
          var AK = aK.text,
            XK = null != pK ? pK : iK.createTextSpan(0, AK.length),
            VK = AK.slice(0, XK.start) + wK + AK.slice(XK.start + XK.length),
            rK = iK.updateSourceFile(aK, VK, {
              span: XK,
              newLength: wK.length
            });
          QK(rK)
        },
        deleteFile: function(KK) {
          var wK = vK.getProgram().getSourceFile(KK);
          wK && UK(wK)
        }
      }
    }

    function rK(KK) {
      throw new Error("Method '" + KK + "' is not implemented.")
    }

    function QK(KK, wK) {
      return function() {
        for (var iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
        var AK = wK.apply(void 0, pK),
          VK = "string" === typeof AK ? AK.slice(0, 80) + "..." : AK;
        return XK.apply(void 0, ["> " + KK].concat(pK)), XK("< " + VK), AK
      }
    }
    var WK = function(KK) {
        return pK({}, KK.getDefaultCompilerOptions(), {
          jsx: KK.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: KK.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, KK.versionMajorMinor && Number(KK.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: KK.ModuleResolutionKind.NodeJs
        })
      },
      UK = function(KK) {
        return KK.replace("/", "/lib.").toLowerCase()
      };

    function vK(KK) {
      return {
        args: [],
        createDirectory: function() {
          return rK("createDirectory")
        },
        directoryExists: QK("directoryExists", (function(wK) {
          return Array.from(KK.keys()).some((function(KK) {
            return KK.startsWith(wK)
          }))
        })),
        exit: function() {
          return rK("exit")
        },
        fileExists: QK("fileExists", (function(wK) {
          return KK.has(wK) || KK.has(UK(wK))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return rK("getExecutingFilePath")
        },
        readDirectory: QK("readDirectory", (function(wK) {
          return "/" === wK ? Array.from(KK.keys()) : []
        })),
        readFile: QK("readFile", (function(wK) {
          var iK;
          return null != (iK = KK.get(wK)) ? iK : KK.get(UK(wK))
        })),
        resolvePath: function(KK) {
          return KK
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return rK("write")
        },
        writeFile: function(wK, iK) {
          KK.set(wK, iK)
        },
        deleteFile: function(wK) {
          KK.delete(wK)
        }
      }
    }

    function sK(KK, wK, iK) {
      var aK = new Map;
      return {
        compilerHost: pK({}, KK, {
          getCanonicalFileName: function(KK) {
            return KK
          },
          getDefaultLibFileName: function() {
            return "/" + iK.getDefaultLibFileName(wK)
          },
          getNewLine: function() {
            return KK.newLine
          },
          getSourceFile: function(pK, AK) {
            var XK, VK;
            return aK.get(pK) || (VK = iK.createSourceFile(pK, KK.readFile(pK), null != (XK = null != AK ? AK : wK.target) ? XK : WK(iK).target, !1), aK.set(VK.fileName, VK), VK)
          },
          useCaseSensitiveFileNames: function() {
            return KK.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(wK) {
          var iK = aK.has(wK.fileName);
          return KK.writeFile(wK.fileName, wK.text), aK.set(wK.fileName, wK), iK
        },
        deleteFile: function(wK) {
          var iK = aK.has(wK.fileName);
          return aK.delete(wK.fileName), KK.deleteFile(wK.fileName), iK
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);