export const id = 362;
export const ids = [362];
export const modules = {
  54825: (ii, ui, Ui) => {
    function ei() {
      return ei = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui)({}).hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, ei.apply(null, arguments)
    }
    Ui.d(ui, {
      e: () => Pi,
      i: () => li
    });
    var Ri = !1;
    try {
      Ri = "undefined" !== typeof localStorage
    } catch (Zi) {}
    var Wi = "undefined" !== typeof process,
      mi = Ri && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Wi && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ii) {
        return ""
      };

    function li(ii, ui, Ui, Ri, Wi) {
      void 0 === Ri && (Ri = {});
      var mi = ei({}, vi(Ui), Ri),
        li = function(ii, ui, Ui, Ri, Wi) {
          var mi = [].concat(ui),
            li = Di(ii, Ui, Ri),
            Gi = li.compilerHost,
            Ii = li.updateFile,
            vi = li.deleteFile,
            Si = new Map,
            Pi = 0,
            Zi = ei({}, Gi, {
              getProjectVersion: function() {
                return Pi.toString()
              },
              getCompilationSettings: function() {
                return Ui
              },
              getCustomTransformers: function() {
                return Wi
              },
              getScriptFileNames: function() {
                return mi.slice()
              },
              getScriptSnapshot: function(ui) {
                var Ui = ii.readFile(ui);
                if (Ui && "string" === typeof Ui) return Ri.ScriptSnapshot.fromString(Ui)
              },
              getScriptVersion: function(ii) {
                return Si.get(ii) || "0"
              },
              writeFile: ii.writeFile
            }),
            Xi = {
              languageServiceHost: Zi,
              updateFile: function(ii) {
                Pi++, Si.set(ii.fileName, Pi.toString()), mi.includes(ii.fileName) || mi.push(ii.fileName), Ii(ii)
              },
              deleteFile: function(ii) {
                Pi++, Si.set(ii.fileName, Pi.toString());
                var ui = mi.indexOf(ii.fileName); - 1 !== ui && mi.splice(ui, 1), vi(ii)
              }
            };
          return Xi
        }(ii, ui, mi, Ui, Wi),
        Gi = li.languageServiceHost,
        Ii = li.updateFile,
        Si = li.deleteFile,
        Pi = Ui.createLanguageService(Gi),
        Zi = Pi.getCompilerOptionsDiagnostics();
      if (Zi.length) {
        var Xi = Di(ii, Ri, Ui);
        throw new Error(Ui.formatDiagnostics(Zi, Xi.compilerHost))
      }
      return {
        name: "vfs",
        sys: ii,
        languageService: Pi,
        getSourceFile: function(ii) {
          var ui;
          return null == (ui = Pi.getProgram()) ? void 0 : ui.getSourceFile(ii)
        },
        createFile: function(ii, ui) {
          Ii(Ui.createSourceFile(ii, ui, mi.target, !1))
        },
        updateFile: function(ii, ui, ei) {
          var Ri = Pi.getProgram().getSourceFile(ii);
          if (!Ri) throw new Error("Did not find a source file for " + ii);
          var Wi = Ri.text,
            mi = null != ei ? ei : Ui.createTextSpan(0, Wi.length),
            li = Wi.slice(0, mi.start) + ui + Wi.slice(mi.start + mi.length),
            Gi = Ui.updateSourceFile(Ri, li, {
              span: mi,
              newLength: ui.length
            });
          Ii(Gi)
        },
        deleteFile: function(ii) {
          var ui = Pi.getProgram().getSourceFile(ii);
          ui && Si(ui)
        }
      }
    }

    function Gi(ii) {
      throw new Error("Method '" + ii + "' is not implemented.")
    }

    function Ii(ii, ui) {
      return function() {
        for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        var Wi = ui.apply(void 0, ei),
          li = "string" === typeof Wi ? Wi.slice(0, 80) + "..." : Wi;
        return mi.apply(void 0, ["> " + ii].concat(ei)), mi("< " + li), Wi
      }
    }
    var vi = function(ii) {
        return ei({}, ii.getDefaultCompilerOptions(), {
          jsx: ii.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ii.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ii.versionMajorMinor && Number(ii.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ii.ModuleResolutionKind.NodeJs
        })
      },
      Si = function(ii) {
        return ii.replace("/", "/lib.").toLowerCase()
      };

    function Pi(ii) {
      return {
        args: [],
        createDirectory: function() {
          return Gi("createDirectory")
        },
        directoryExists: Ii("directoryExists", (function(ui) {
          return Array.from(ii.keys()).some((function(ii) {
            return ii.startsWith(ui)
          }))
        })),
        exit: function() {
          return Gi("exit")
        },
        fileExists: Ii("fileExists", (function(ui) {
          return ii.has(ui) || ii.has(Si(ui))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Gi("getExecutingFilePath")
        },
        readDirectory: Ii("readDirectory", (function(ui) {
          return "/" === ui ? Array.from(ii.keys()) : []
        })),
        readFile: Ii("readFile", (function(ui) {
          var Ui;
          return null != (Ui = ii.get(ui)) ? Ui : ii.get(Si(ui))
        })),
        resolvePath: function(ii) {
          return ii
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Gi("write")
        },
        writeFile: function(ui, Ui) {
          ii.set(ui, Ui)
        },
        deleteFile: function(ui) {
          ii.delete(ui)
        }
      }
    }

    function Di(ii, ui, Ui) {
      var Ri = new Map;
      return {
        compilerHost: ei({}, ii, {
          getCanonicalFileName: function(ii) {
            return ii
          },
          getDefaultLibFileName: function() {
            return "/" + Ui.getDefaultLibFileName(ui)
          },
          getNewLine: function() {
            return ii.newLine
          },
          getSourceFile: function(ei, Wi) {
            var mi, li;
            return Ri.get(ei) || (li = Ui.createSourceFile(ei, ii.readFile(ei), null != (mi = null != Wi ? Wi : ui.target) ? mi : vi(Ui).target, !1), Ri.set(li.fileName, li), li)
          },
          useCaseSensitiveFileNames: function() {
            return ii.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(ui) {
          var Ui = Ri.has(ui.fileName);
          return ii.writeFile(ui.fileName, ui.text), Ri.set(ui.fileName, ui), Ui
        },
        deleteFile: function(ui) {
          var Ui = Ri.has(ui.fileName);
          return Ri.delete(ui.fileName), ii.deleteFile(ui.fileName), Ui
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);