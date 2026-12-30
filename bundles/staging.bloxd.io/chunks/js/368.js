export const id = 368;
export const ids = [368];
export const modules = {
  55161: (mm, xm, Qm) => {
    function am() {
      return am = Object.assign ? Object.assign.bind() : function(mm) {
        for (var xm = 1; xm < arguments.length; xm++) {
          var Qm = arguments[xm];
          for (var am in Qm)({}).hasOwnProperty.call(Qm, am) && (mm[am] = Qm[am])
        }
        return mm
      }, am.apply(null, arguments)
    }
    Qm.d(xm, {
      e: () => em,
      g: () => gm
    });
    var Xm = !1;
    try {
      Xm = "undefined" !== typeof localStorage
    } catch (bm) {}
    var Om = "undefined" !== typeof process,
      nm = Xm && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Om && {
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

    function gm(mm, xm, Qm, Xm, Om) {
      void 0 === Xm && (Xm = {});
      var nm = am({}, Km(Qm), Xm),
        gm = function(mm, xm, Qm, Xm, Om) {
          var nm = [].concat(xm),
            gm = Fm(mm, Qm, Xm),
            Ym = gm.compilerHost,
            cm = gm.updateFile,
            Km = gm.deleteFile,
            ym = new Map,
            em = 0,
            bm = am({}, Ym, {
              getProjectVersion: function() {
                return em.toString()
              },
              getCompilationSettings: function() {
                return Qm
              },
              getCustomTransformers: function() {
                return Om
              },
              getScriptFileNames: function() {
                return nm.slice()
              },
              getScriptSnapshot: function(xm) {
                var Qm = mm.readFile(xm);
                if (Qm && "string" === typeof Qm) return Xm.ScriptSnapshot.fromString(Qm)
              },
              getScriptVersion: function(mm) {
                return ym.get(mm) || "0"
              },
              writeFile: mm.writeFile
            }),
            Vm = {
              languageServiceHost: bm,
              updateFile: function(mm) {
                em++, ym.set(mm.fileName, em.toString()), nm.includes(mm.fileName) || nm.push(mm.fileName), cm(mm)
              },
              deleteFile: function(mm) {
                em++, ym.set(mm.fileName, em.toString());
                var xm = nm.indexOf(mm.fileName); - 1 !== xm && nm.splice(xm, 1), Km(mm)
              }
            };
          return Vm
        }(mm, xm, nm, Qm, Om),
        Ym = gm.languageServiceHost,
        cm = gm.updateFile,
        ym = gm.deleteFile,
        em = Qm.createLanguageService(Ym),
        bm = em.getCompilerOptionsDiagnostics();
      if (bm.length) {
        var Vm = Fm(mm, Xm, Qm);
        throw new Error(Qm.formatDiagnostics(bm, Vm.compilerHost))
      }
      return {
        name: "vfs",
        sys: mm,
        languageService: em,
        getSourceFile: function(mm) {
          var xm;
          return null == (xm = em.getProgram()) ? void 0 : xm.getSourceFile(mm)
        },
        createFile: function(mm, xm) {
          cm(Qm.createSourceFile(mm, xm, nm.target, !1))
        },
        updateFile: function(mm, xm, am) {
          var Xm = em.getProgram().getSourceFile(mm);
          if (!Xm) throw new Error("Did not find a source file for " + mm);
          var Om = Xm.text,
            nm = null != am ? am : Qm.createTextSpan(0, Om.length),
            gm = Om.slice(0, nm.start) + xm + Om.slice(nm.start + nm.length),
            Ym = Qm.updateSourceFile(Xm, gm, {
              span: nm,
              newLength: xm.length
            });
          cm(Ym)
        },
        deleteFile: function(mm) {
          var xm = em.getProgram().getSourceFile(mm);
          xm && ym(xm)
        }
      }
    }

    function Ym(mm) {
      throw new Error("Method '" + mm + "' is not implemented.")
    }

    function cm(mm, xm) {
      return function() {
        for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
        var Om = xm.apply(void 0, am),
          gm = "string" === typeof Om ? Om.slice(0, 80) + "..." : Om;
        return nm.apply(void 0, ["> " + mm].concat(am)), nm("< " + gm), Om
      }
    }
    var Km = function(mm) {
        return am({}, mm.getDefaultCompilerOptions(), {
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
      ym = function(mm) {
        return mm.replace("/", "/lib.").toLowerCase()
      };

    function em(mm) {
      return {
        args: [],
        createDirectory: function() {
          return Ym("createDirectory")
        },
        directoryExists: cm("directoryExists", (function(xm) {
          return Array.from(mm.keys()).some((function(mm) {
            return mm.startsWith(xm)
          }))
        })),
        exit: function() {
          return Ym("exit")
        },
        fileExists: cm("fileExists", (function(xm) {
          return mm.has(xm) || mm.has(ym(xm))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Ym("getExecutingFilePath")
        },
        readDirectory: cm("readDirectory", (function(xm) {
          return "/" === xm ? Array.from(mm.keys()) : []
        })),
        readFile: cm("readFile", (function(xm) {
          var Qm;
          return null != (Qm = mm.get(xm)) ? Qm : mm.get(ym(xm))
        })),
        resolvePath: function(mm) {
          return mm
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Ym("write")
        },
        writeFile: function(xm, Qm) {
          mm.set(xm, Qm)
        },
        deleteFile: function(xm) {
          mm.delete(xm)
        }
      }
    }

    function Fm(mm, xm, Qm) {
      var Xm = new Map;
      return {
        compilerHost: am({}, mm, {
          getCanonicalFileName: function(mm) {
            return mm
          },
          getDefaultLibFileName: function() {
            return "/" + Qm.getDefaultLibFileName(xm)
          },
          getNewLine: function() {
            return mm.newLine
          },
          getSourceFile: function(am, Om) {
            var nm, gm;
            return Xm.get(am) || (gm = Qm.createSourceFile(am, mm.readFile(am), null != (nm = null != Om ? Om : xm.target) ? nm : Km(Qm).target, !1), Xm.set(gm.fileName, gm), gm)
          },
          useCaseSensitiveFileNames: function() {
            return mm.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(xm) {
          var Qm = Xm.has(xm.fileName);
          return mm.writeFile(xm.fileName, xm.text), Xm.set(xm.fileName, xm), Qm
        },
        deleteFile: function(xm) {
          var Qm = Xm.has(xm.fileName);
          return Xm.delete(xm.fileName), mm.deleteFile(xm.fileName), Qm
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);