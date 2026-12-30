export const id = 366;
export const ids = [366];
export const modules = {
  55456: (mm, Hm, Um) => {
    function dm() {
      return dm = Object.assign ? Object.assign.bind() : function(mm) {
        for (var Hm = 1; Hm < arguments.length; Hm++) {
          var Um = arguments[Hm];
          for (var dm in Um)({}).hasOwnProperty.call(Um, dm) && (mm[dm] = Um[dm])
        }
        return mm
      }, dm.apply(null, arguments)
    }
    Um.d(Hm, {
      d: () => bm,
      f: () => Bm
    });
    var xm = !1;
    try {
      xm = "undefined" !== typeof localStorage
    } catch (km) {}
    var Am = "undefined" !== typeof process,
      Dm = xm && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Am && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(mm) {
        return ""
      };

    function Bm(mm, Hm, Um, xm, Am) {
      void 0 === xm && (xm = {});
      var Dm = dm({}, Fm(Um), xm),
        Bm = function(mm, Hm, Um, xm, Am) {
          var Dm = [].concat(Hm),
            Bm = am(mm, Um, xm),
            Pm = Bm.compilerHost,
            Lm = Bm.updateFile,
            Fm = Bm.deleteFile,
            hm = new Map,
            bm = 0,
            km = dm({}, Pm, {
              getProjectVersion: function() {
                return bm.toString()
              },
              getCompilationSettings: function() {
                return Um
              },
              getCustomTransformers: function() {
                return Am
              },
              getScriptFileNames: function() {
                return Dm.slice()
              },
              getScriptSnapshot: function(Hm) {
                var Um = mm.readFile(Hm);
                if (Um && "string" === typeof Um) return xm.ScriptSnapshot.fromString(Um)
              },
              getScriptVersion: function(mm) {
                return hm.get(mm) || "0"
              },
              writeFile: mm.writeFile
            }),
            Rm = {
              languageServiceHost: km,
              updateFile: function(mm) {
                bm++, hm.set(mm.fileName, bm.toString()), Dm.includes(mm.fileName) || Dm.push(mm.fileName), Lm(mm)
              },
              deleteFile: function(mm) {
                bm++, hm.set(mm.fileName, bm.toString());
                var Hm = Dm.indexOf(mm.fileName); - 1 !== Hm && Dm.splice(Hm, 1), Fm(mm)
              }
            };
          return Rm
        }(mm, Hm, Dm, Um, Am),
        Pm = Bm.languageServiceHost,
        Lm = Bm.updateFile,
        hm = Bm.deleteFile,
        bm = Um.createLanguageService(Pm),
        km = bm.getCompilerOptionsDiagnostics();
      if (km.length) {
        var Rm = am(mm, xm, Um);
        throw new Error(Um.formatDiagnostics(km, Rm.compilerHost))
      }
      return {
        name: "vfs",
        sys: mm,
        languageService: bm,
        getSourceFile: function(mm) {
          var Hm;
          return null == (Hm = bm.getProgram()) ? void 0 : Hm.getSourceFile(mm)
        },
        createFile: function(mm, Hm) {
          Lm(Um.createSourceFile(mm, Hm, Dm.target, !1))
        },
        updateFile: function(mm, Hm, dm) {
          var xm = bm.getProgram().getSourceFile(mm);
          if (!xm) throw new Error("Did not find a source file for " + mm);
          var Am = xm.text,
            Dm = null != dm ? dm : Um.createTextSpan(0, Am.length),
            Bm = Am.slice(0, Dm.start) + Hm + Am.slice(Dm.start + Dm.length),
            Pm = Um.updateSourceFile(xm, Bm, {
              span: Dm,
              newLength: Hm.length
            });
          Lm(Pm)
        },
        deleteFile: function(mm) {
          var Hm = bm.getProgram().getSourceFile(mm);
          Hm && hm(Hm)
        }
      }
    }

    function Pm(mm) {
      throw new Error("Method '" + mm + "' is not implemented.")
    }

    function Lm(mm, Hm) {
      return function() {
        for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
        var Am = Hm.apply(void 0, dm),
          Bm = "string" === typeof Am ? Am.slice(0, 80) + "..." : Am;
        return Dm.apply(void 0, ["> " + mm].concat(dm)), Dm("< " + Bm), Am
      }
    }
    var Fm = function(mm) {
        return dm({}, mm.getDefaultCompilerOptions(), {
          jsx: mm.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: mm.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, mm.versionMajorMinor && Number(mm.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: mm.ModuleResolutionKind.NodeJs
        })
      },
      hm = function(mm) {
        return mm.replace("/", "/lib.").toLowerCase()
      };

    function bm(mm) {
      return {
        args: [],
        createDirectory: function() {
          return Pm("createDirectory")
        },
        directoryExists: Lm("directoryExists", (function(Hm) {
          return Array.from(mm.keys()).some((function(mm) {
            return mm.startsWith(Hm)
          }))
        })),
        exit: function() {
          return Pm("exit")
        },
        fileExists: Lm("fileExists", (function(Hm) {
          return mm.has(Hm) || mm.has(hm(Hm))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Pm("getExecutingFilePath")
        },
        readDirectory: Lm("readDirectory", (function(Hm) {
          return "/" === Hm ? Array.from(mm.keys()) : []
        })),
        readFile: Lm("readFile", (function(Hm) {
          var Um;
          return null != (Um = mm.get(Hm)) ? Um : mm.get(hm(Hm))
        })),
        resolvePath: function(mm) {
          return mm
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Pm("write")
        },
        writeFile: function(Hm, Um) {
          mm.set(Hm, Um)
        },
        deleteFile: function(Hm) {
          mm.delete(Hm)
        }
      }
    }

    function am(mm, Hm, Um) {
      var xm = new Map;
      return {
        compilerHost: dm({}, mm, {
          getCanonicalFileName: function(mm) {
            return mm
          },
          getDefaultLibFileName: function() {
            return "/" + Um.getDefaultLibFileName(Hm)
          },
          getNewLine: function() {
            return mm.newLine
          },
          getSourceFile: function(dm, Am) {
            var Dm, Bm;
            return xm.get(dm) || (Bm = Um.createSourceFile(dm, mm.readFile(dm), null != (Dm = null != Am ? Am : Hm.target) ? Dm : Fm(Um).target, !1), xm.set(Bm.fileName, Bm), Bm)
          },
          useCaseSensitiveFileNames: function() {
            return mm.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Hm) {
          var Um = xm.has(Hm.fileName);
          return mm.writeFile(Hm.fileName, Hm.text), xm.set(Hm.fileName, Hm), Um
        },
        deleteFile: function(Hm) {
          var Um = xm.has(Hm.fileName);
          return xm.delete(Hm.fileName), mm.deleteFile(Hm.fileName), Um
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);