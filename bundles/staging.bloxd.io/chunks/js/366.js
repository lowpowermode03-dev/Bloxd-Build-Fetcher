export const id = 366;
export const ids = [366];
export const modules = {
  55210: (ww, dw, xw) => {
    function sw() {
      return sw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw)({}).hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, sw.apply(null, arguments)
    }
    xw.d(dw, {
      d: () => bw,
      e: () => Ow
    });
    var Kw = !1;
    try {
      Kw = "undefined" !== typeof localStorage
    } catch (Dw) {}
    var ow = "undefined" !== typeof process,
      vw = Kw && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ow && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ww) {
        return ""
      };

    function Ow(ww, dw, xw, Kw, ow) {
      void 0 === Kw && (Kw = {});
      var vw = sw({}, Cw(xw), Kw),
        Ow = function(ww, dw, xw, Kw, ow) {
          var vw = [].concat(dw),
            Ow = mw(ww, xw, Kw),
            Ww = Ow.compilerHost,
            Sw = Ow.updateFile,
            Cw = Ow.deleteFile,
            Hw = new Map,
            bw = 0,
            Dw = sw({}, Ww, {
              getProjectVersion: function() {
                return bw.toString()
              },
              getCompilationSettings: function() {
                return xw
              },
              getCustomTransformers: function() {
                return ow
              },
              getScriptFileNames: function() {
                return vw.slice()
              },
              getScriptSnapshot: function(dw) {
                var xw = ww.readFile(dw);
                if (xw && "string" === typeof xw) return Kw.ScriptSnapshot.fromString(xw)
              },
              getScriptVersion: function(ww) {
                return Hw.get(ww) || "0"
              },
              writeFile: ww.writeFile
            }),
            Yw = {
              languageServiceHost: Dw,
              updateFile: function(ww) {
                bw++, Hw.set(ww.fileName, bw.toString()), vw.includes(ww.fileName) || vw.push(ww.fileName), Sw(ww)
              },
              deleteFile: function(ww) {
                bw++, Hw.set(ww.fileName, bw.toString());
                var dw = vw.indexOf(ww.fileName); - 1 !== dw && vw.splice(dw, 1), Cw(ww)
              }
            };
          return Yw
        }(ww, dw, vw, xw, ow),
        Ww = Ow.languageServiceHost,
        Sw = Ow.updateFile,
        Hw = Ow.deleteFile,
        bw = xw.createLanguageService(Ww),
        Dw = bw.getCompilerOptionsDiagnostics();
      if (Dw.length) {
        var Yw = mw(ww, Kw, xw);
        throw new Error(xw.formatDiagnostics(Dw, Yw.compilerHost))
      }
      return {
        name: "vfs",
        sys: ww,
        languageService: bw,
        getSourceFile: function(ww) {
          var dw;
          return null == (dw = bw.getProgram()) ? void 0 : dw.getSourceFile(ww)
        },
        createFile: function(ww, dw) {
          Sw(xw.createSourceFile(ww, dw, vw.target, !1))
        },
        updateFile: function(ww, dw, sw) {
          var Kw = bw.getProgram().getSourceFile(ww);
          if (!Kw) throw new Error("Did not find a source file for " + ww);
          var ow = Kw.text,
            vw = null != sw ? sw : xw.createTextSpan(0, ow.length),
            Ow = ow.slice(0, vw.start) + dw + ow.slice(vw.start + vw.length),
            Ww = xw.updateSourceFile(Kw, Ow, {
              span: vw,
              newLength: dw.length
            });
          Sw(Ww)
        },
        deleteFile: function(ww) {
          var dw = bw.getProgram().getSourceFile(ww);
          dw && Hw(dw)
        }
      }
    }

    function Ww(ww) {
      throw new Error("Method '" + ww + "' is not implemented.")
    }

    function Sw(ww, dw) {
      return function() {
        for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        var ow = dw.apply(void 0, sw),
          Ow = "string" === typeof ow ? ow.slice(0, 80) + "..." : ow;
        return vw.apply(void 0, ["> " + ww].concat(sw)), vw("< " + Ow), ow
      }
    }
    var Cw = function(ww) {
        return sw({}, ww.getDefaultCompilerOptions(), {
          jsx: ww.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ww.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ww.versionMajorMinor && Number(ww.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ww.ModuleResolutionKind.NodeJs
        })
      },
      Hw = function(ww) {
        return ww.replace("/", "/lib.").toLowerCase()
      };

    function bw(ww) {
      return {
        args: [],
        createDirectory: function() {
          return Ww("createDirectory")
        },
        directoryExists: Sw("directoryExists", (function(dw) {
          return Array.from(ww.keys()).some((function(ww) {
            return ww.startsWith(dw)
          }))
        })),
        exit: function() {
          return Ww("exit")
        },
        fileExists: Sw("fileExists", (function(dw) {
          return ww.has(dw) || ww.has(Hw(dw))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Ww("getExecutingFilePath")
        },
        readDirectory: Sw("readDirectory", (function(dw) {
          return "/" === dw ? Array.from(ww.keys()) : []
        })),
        readFile: Sw("readFile", (function(dw) {
          var xw;
          return null != (xw = ww.get(dw)) ? xw : ww.get(Hw(dw))
        })),
        resolvePath: function(ww) {
          return ww
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Ww("write")
        },
        writeFile: function(dw, xw) {
          ww.set(dw, xw)
        },
        deleteFile: function(dw) {
          ww.delete(dw)
        }
      }
    }

    function mw(ww, dw, xw) {
      var Kw = new Map;
      return {
        compilerHost: sw({}, ww, {
          getCanonicalFileName: function(ww) {
            return ww
          },
          getDefaultLibFileName: function() {
            return "/" + xw.getDefaultLibFileName(dw)
          },
          getNewLine: function() {
            return ww.newLine
          },
          getSourceFile: function(sw, ow) {
            var vw, Ow;
            return Kw.get(sw) || (Ow = xw.createSourceFile(sw, ww.readFile(sw), null != (vw = null != ow ? ow : dw.target) ? vw : Cw(xw).target, !1), Kw.set(Ow.fileName, Ow), Ow)
          },
          useCaseSensitiveFileNames: function() {
            return ww.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(dw) {
          var xw = Kw.has(dw.fileName);
          return ww.writeFile(dw.fileName, dw.text), Kw.set(dw.fileName, dw), xw
        },
        deleteFile: function(dw) {
          var xw = Kw.has(dw.fileName);
          return Kw.delete(dw.fileName), ww.deleteFile(dw.fileName), xw
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);