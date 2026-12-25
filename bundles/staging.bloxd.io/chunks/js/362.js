export const id = 362;
export const ids = [362];
export const modules = {
  54675: (tt, rt, Bt) => {
    function kt() {
      return kt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt)({}).hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, kt.apply(null, arguments)
    }
    Bt.d(rt, {
      b: () => nt,
      c: () => Lt
    });
    var St = !1;
    try {
      St = "undefined" !== typeof localStorage
    } catch (Mt) {}
    var Nt = "undefined" !== typeof process,
      gt = St && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Nt && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(tt) {
        return ""
      };

    function Lt(tt, rt, Bt, St, Nt) {
      void 0 === St && (St = {});
      var gt = kt({}, dt(Bt), St),
        Lt = function(tt, rt, Bt, St, Nt) {
          var gt = [].concat(rt),
            Lt = Ut(tt, Bt, St),
            Yt = Lt.compilerHost,
            Dt = Lt.updateFile,
            dt = Lt.deleteFile,
            xt = new Map,
            nt = 0,
            Mt = kt({}, Yt, {
              getProjectVersion: function() {
                return nt.toString()
              },
              getCompilationSettings: function() {
                return Bt
              },
              getCustomTransformers: function() {
                return Nt
              },
              getScriptFileNames: function() {
                return gt.slice()
              },
              getScriptSnapshot: function(rt) {
                var Bt = tt.readFile(rt);
                if (Bt && "string" === typeof Bt) return St.ScriptSnapshot.fromString(Bt)
              },
              getScriptVersion: function(tt) {
                return xt.get(tt) || "0"
              },
              writeFile: tt.writeFile
            }),
            it = {
              languageServiceHost: Mt,
              updateFile: function(tt) {
                nt++, xt.set(tt.fileName, nt.toString()), gt.includes(tt.fileName) || gt.push(tt.fileName), Dt(tt)
              },
              deleteFile: function(tt) {
                nt++, xt.set(tt.fileName, nt.toString());
                var rt = gt.indexOf(tt.fileName); - 1 !== rt && gt.splice(rt, 1), dt(tt)
              }
            };
          return it
        }(tt, rt, gt, Bt, Nt),
        Yt = Lt.languageServiceHost,
        Dt = Lt.updateFile,
        xt = Lt.deleteFile,
        nt = Bt.createLanguageService(Yt),
        Mt = nt.getCompilerOptionsDiagnostics();
      if (Mt.length) {
        var it = Ut(tt, St, Bt);
        throw new Error(Bt.formatDiagnostics(Mt, it.compilerHost))
      }
      return {
        name: "vfs",
        sys: tt,
        languageService: nt,
        getSourceFile: function(tt) {
          var rt;
          return null == (rt = nt.getProgram()) ? void 0 : rt.getSourceFile(tt)
        },
        createFile: function(tt, rt) {
          Dt(Bt.createSourceFile(tt, rt, gt.target, !1))
        },
        updateFile: function(tt, rt, kt) {
          var St = nt.getProgram().getSourceFile(tt);
          if (!St) throw new Error("Did not find a source file for " + tt);
          var Nt = St.text,
            gt = null != kt ? kt : Bt.createTextSpan(0, Nt.length),
            Lt = Nt.slice(0, gt.start) + rt + Nt.slice(gt.start + gt.length),
            Yt = Bt.updateSourceFile(St, Lt, {
              span: gt,
              newLength: rt.length
            });
          Dt(Yt)
        },
        deleteFile: function(tt) {
          var rt = nt.getProgram().getSourceFile(tt);
          rt && xt(rt)
        }
      }
    }

    function Yt(tt) {
      throw new Error("Method '" + tt + "' is not implemented.")
    }

    function Dt(tt, rt) {
      return function() {
        for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        var Nt = rt.apply(void 0, kt),
          Lt = "string" === typeof Nt ? Nt.slice(0, 80) + "..." : Nt;
        return gt.apply(void 0, ["> " + tt].concat(kt)), gt("< " + Lt), Nt
      }
    }
    var dt = function(tt) {
        return kt({}, tt.getDefaultCompilerOptions(), {
          jsx: tt.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: tt.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, tt.versionMajorMinor && Number(tt.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: tt.ModuleResolutionKind.NodeJs
        })
      },
      xt = function(tt) {
        return tt.replace("/", "/lib.").toLowerCase()
      };

    function nt(tt) {
      return {
        args: [],
        createDirectory: function() {
          return Yt("createDirectory")
        },
        directoryExists: Dt("directoryExists", (function(rt) {
          return Array.from(tt.keys()).some((function(tt) {
            return tt.startsWith(rt)
          }))
        })),
        exit: function() {
          return Yt("exit")
        },
        fileExists: Dt("fileExists", (function(rt) {
          return tt.has(rt) || tt.has(xt(rt))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Yt("getExecutingFilePath")
        },
        readDirectory: Dt("readDirectory", (function(rt) {
          return "/" === rt ? Array.from(tt.keys()) : []
        })),
        readFile: Dt("readFile", (function(rt) {
          var Bt;
          return null != (Bt = tt.get(rt)) ? Bt : tt.get(xt(rt))
        })),
        resolvePath: function(tt) {
          return tt
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Yt("write")
        },
        writeFile: function(rt, Bt) {
          tt.set(rt, Bt)
        },
        deleteFile: function(rt) {
          tt.delete(rt)
        }
      }
    }

    function Ut(tt, rt, Bt) {
      var St = new Map;
      return {
        compilerHost: kt({}, tt, {
          getCanonicalFileName: function(tt) {
            return tt
          },
          getDefaultLibFileName: function() {
            return "/" + Bt.getDefaultLibFileName(rt)
          },
          getNewLine: function() {
            return tt.newLine
          },
          getSourceFile: function(kt, Nt) {
            var gt, Lt;
            return St.get(kt) || (Lt = Bt.createSourceFile(kt, tt.readFile(kt), null != (gt = null != Nt ? Nt : rt.target) ? gt : dt(Bt).target, !1), St.set(Lt.fileName, Lt), Lt)
          },
          useCaseSensitiveFileNames: function() {
            return tt.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(rt) {
          var Bt = St.has(rt.fileName);
          return tt.writeFile(rt.fileName, rt.text), St.set(rt.fileName, rt), Bt
        },
        deleteFile: function(rt) {
          var Bt = St.has(rt.fileName);
          return St.delete(rt.fileName), tt.deleteFile(rt.fileName), Bt
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);