export const id = 361;
export const ids = [361];
export const modules = {
  54650: (kk, mk, Gk) => {
    function Qk() {
      return Qk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var mk = 1; mk < arguments.length; mk++) {
          var Gk = arguments[mk];
          for (var Qk in Gk)({}).hasOwnProperty.call(Gk, Qk) && (kk[Qk] = Gk[Qk])
        }
        return kk
      }, Qk.apply(null, arguments)
    }
    Gk.d(mk, {
      e: () => Mk,
      f: () => Hk
    });
    var hk = !1;
    try {
      hk = "undefined" !== typeof localStorage
    } catch (ek) {}
    var ck = "undefined" !== typeof process,
      xk = hk && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ck && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(kk) {
        return ""
      };

    function Hk(kk, mk, Gk, hk, ck) {
      void 0 === hk && (hk = {});
      var xk = Qk({}, Zk(Gk), hk),
        Hk = function(kk, mk, Gk, hk, ck) {
          var xk = [].concat(mk),
            Hk = nk(kk, Gk, hk),
            Jk = Hk.compilerHost,
            dk = Hk.updateFile,
            Zk = Hk.deleteFile,
            jk = new Map,
            Mk = 0,
            ek = Qk({}, Jk, {
              getProjectVersion: function() {
                return Mk.toString()
              },
              getCompilationSettings: function() {
                return Gk
              },
              getCustomTransformers: function() {
                return ck
              },
              getScriptFileNames: function() {
                return xk.slice()
              },
              getScriptSnapshot: function(mk) {
                var Gk = kk.readFile(mk);
                if (Gk && "string" === typeof Gk) return hk.ScriptSnapshot.fromString(Gk)
              },
              getScriptVersion: function(kk) {
                return jk.get(kk) || "0"
              },
              writeFile: kk.writeFile
            }),
            Xk = {
              languageServiceHost: ek,
              updateFile: function(kk) {
                Mk++, jk.set(kk.fileName, Mk.toString()), xk.includes(kk.fileName) || xk.push(kk.fileName), dk(kk)
              },
              deleteFile: function(kk) {
                Mk++, jk.set(kk.fileName, Mk.toString());
                var mk = xk.indexOf(kk.fileName); - 1 !== mk && xk.splice(mk, 1), Zk(kk)
              }
            };
          return Xk
        }(kk, mk, xk, Gk, ck),
        Jk = Hk.languageServiceHost,
        dk = Hk.updateFile,
        jk = Hk.deleteFile,
        Mk = Gk.createLanguageService(Jk),
        ek = Mk.getCompilerOptionsDiagnostics();
      if (ek.length) {
        var Xk = nk(kk, hk, Gk);
        throw new Error(Gk.formatDiagnostics(ek, Xk.compilerHost))
      }
      return {
        name: "vfs",
        sys: kk,
        languageService: Mk,
        getSourceFile: function(kk) {
          var mk;
          return null == (mk = Mk.getProgram()) ? void 0 : mk.getSourceFile(kk)
        },
        createFile: function(kk, mk) {
          dk(Gk.createSourceFile(kk, mk, xk.target, !1))
        },
        updateFile: function(kk, mk, Qk) {
          var hk = Mk.getProgram().getSourceFile(kk);
          if (!hk) throw new Error("Did not find a source file for " + kk);
          var ck = hk.text,
            xk = null != Qk ? Qk : Gk.createTextSpan(0, ck.length),
            Hk = ck.slice(0, xk.start) + mk + ck.slice(xk.start + xk.length),
            Jk = Gk.updateSourceFile(hk, Hk, {
              span: xk,
              newLength: mk.length
            });
          dk(Jk)
        },
        deleteFile: function(kk) {
          var mk = Mk.getProgram().getSourceFile(kk);
          mk && jk(mk)
        }
      }
    }

    function Jk(kk) {
      throw new Error("Method '" + kk + "' is not implemented.")
    }

    function dk(kk, mk) {
      return function() {
        for (var Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
        var ck = mk.apply(void 0, Qk),
          Hk = "string" === typeof ck ? ck.slice(0, 80) + "..." : ck;
        return xk.apply(void 0, ["> " + kk].concat(Qk)), xk("< " + Hk), ck
      }
    }
    var Zk = function(kk) {
        return Qk({}, kk.getDefaultCompilerOptions(), {
          jsx: kk.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: kk.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, kk.versionMajorMinor && Number(kk.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: kk.ModuleResolutionKind.NodeJs
        })
      },
      jk = function(kk) {
        return kk.replace("/", "/lib.").toLowerCase()
      };

    function Mk(kk) {
      return {
        args: [],
        createDirectory: function() {
          return Jk("createDirectory")
        },
        directoryExists: dk("directoryExists", (function(mk) {
          return Array.from(kk.keys()).some((function(kk) {
            return kk.startsWith(mk)
          }))
        })),
        exit: function() {
          return Jk("exit")
        },
        fileExists: dk("fileExists", (function(mk) {
          return kk.has(mk) || kk.has(jk(mk))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Jk("getExecutingFilePath")
        },
        readDirectory: dk("readDirectory", (function(mk) {
          return "/" === mk ? Array.from(kk.keys()) : []
        })),
        readFile: dk("readFile", (function(mk) {
          var Gk;
          return null != (Gk = kk.get(mk)) ? Gk : kk.get(jk(mk))
        })),
        resolvePath: function(kk) {
          return kk
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Jk("write")
        },
        writeFile: function(mk, Gk) {
          kk.set(mk, Gk)
        },
        deleteFile: function(mk) {
          kk.delete(mk)
        }
      }
    }

    function nk(kk, mk, Gk) {
      var hk = new Map;
      return {
        compilerHost: Qk({}, kk, {
          getCanonicalFileName: function(kk) {
            return kk
          },
          getDefaultLibFileName: function() {
            return "/" + Gk.getDefaultLibFileName(mk)
          },
          getNewLine: function() {
            return kk.newLine
          },
          getSourceFile: function(Qk, ck) {
            var xk, Hk;
            return hk.get(Qk) || (Hk = Gk.createSourceFile(Qk, kk.readFile(Qk), null != (xk = null != ck ? ck : mk.target) ? xk : Zk(Gk).target, !1), hk.set(Hk.fileName, Hk), Hk)
          },
          useCaseSensitiveFileNames: function() {
            return kk.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(mk) {
          var Gk = hk.has(mk.fileName);
          return kk.writeFile(mk.fileName, mk.text), hk.set(mk.fileName, mk), Gk
        },
        deleteFile: function(mk) {
          var Gk = hk.has(mk.fileName);
          return hk.delete(mk.fileName), kk.deleteFile(mk.fileName), Gk
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);