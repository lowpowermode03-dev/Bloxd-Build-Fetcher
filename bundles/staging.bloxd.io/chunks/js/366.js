export const id = 366;
export const ids = [366];
export const modules = {
  55318: (hh, bh, Bh) => {
    function xh() {
      return xh = Object.assign ? Object.assign.bind() : function(hh) {
        for (var bh = 1; bh < arguments.length; bh++) {
          var Bh = arguments[bh];
          for (var xh in Bh)({}).hasOwnProperty.call(Bh, xh) && (hh[xh] = Bh[xh])
        }
        return hh
      }, xh.apply(null, arguments)
    }
    Bh.d(bh, {
      c: () => Wh,
      e: () => vh
    });
    var Vh = !1;
    try {
      Vh = "undefined" !== typeof localStorage
    } catch (Hh) {}
    var kh = "undefined" !== typeof process,
      Oh = Vh && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || kh && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(hh) {
        return ""
      };

    function vh(hh, bh, Bh, Vh, kh) {
      void 0 === Vh && (Vh = {});
      var Oh = xh({}, nh(Bh), Vh),
        vh = function(hh, bh, Bh, Vh, kh) {
          var Oh = [].concat(bh),
            vh = Th(hh, Bh, Vh),
            Zh = vh.compilerHost,
            Rh = vh.updateFile,
            nh = vh.deleteFile,
            oh = new Map,
            Wh = 0,
            Hh = xh({}, Zh, {
              getProjectVersion: function() {
                return Wh.toString()
              },
              getCompilationSettings: function() {
                return Bh
              },
              getCustomTransformers: function() {
                return kh
              },
              getScriptFileNames: function() {
                return Oh.slice()
              },
              getScriptSnapshot: function(bh) {
                var Bh = hh.readFile(bh);
                if (Bh && "string" === typeof Bh) return Vh.ScriptSnapshot.fromString(Bh)
              },
              getScriptVersion: function(hh) {
                return oh.get(hh) || "0"
              },
              writeFile: hh.writeFile
            }),
            th = {
              languageServiceHost: Hh,
              updateFile: function(hh) {
                Wh++, oh.set(hh.fileName, Wh.toString()), Oh.includes(hh.fileName) || Oh.push(hh.fileName), Rh(hh)
              },
              deleteFile: function(hh) {
                Wh++, oh.set(hh.fileName, Wh.toString());
                var bh = Oh.indexOf(hh.fileName); - 1 !== bh && Oh.splice(bh, 1), nh(hh)
              }
            };
          return th
        }(hh, bh, Oh, Bh, kh),
        Zh = vh.languageServiceHost,
        Rh = vh.updateFile,
        oh = vh.deleteFile,
        Wh = Bh.createLanguageService(Zh),
        Hh = Wh.getCompilerOptionsDiagnostics();
      if (Hh.length) {
        var th = Th(hh, Vh, Bh);
        throw new Error(Bh.formatDiagnostics(Hh, th.compilerHost))
      }
      return {
        name: "vfs",
        sys: hh,
        languageService: Wh,
        getSourceFile: function(hh) {
          var bh;
          return null == (bh = Wh.getProgram()) ? void 0 : bh.getSourceFile(hh)
        },
        createFile: function(hh, bh) {
          Rh(Bh.createSourceFile(hh, bh, Oh.target, !1))
        },
        updateFile: function(hh, bh, xh) {
          var Vh = Wh.getProgram().getSourceFile(hh);
          if (!Vh) throw new Error("Did not find a source file for " + hh);
          var kh = Vh.text,
            Oh = null != xh ? xh : Bh.createTextSpan(0, kh.length),
            vh = kh.slice(0, Oh.start) + bh + kh.slice(Oh.start + Oh.length),
            Zh = Bh.updateSourceFile(Vh, vh, {
              span: Oh,
              newLength: bh.length
            });
          Rh(Zh)
        },
        deleteFile: function(hh) {
          var bh = Wh.getProgram().getSourceFile(hh);
          bh && oh(bh)
        }
      }
    }

    function Zh(hh) {
      throw new Error("Method '" + hh + "' is not implemented.")
    }

    function Rh(hh, bh) {
      return function() {
        for (var Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
        var kh = bh.apply(void 0, xh),
          vh = "string" === typeof kh ? kh.slice(0, 80) + "..." : kh;
        return Oh.apply(void 0, ["> " + hh].concat(xh)), Oh("< " + vh), kh
      }
    }
    var nh = function(hh) {
        return xh({}, hh.getDefaultCompilerOptions(), {
          jsx: hh.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: hh.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, hh.versionMajorMinor && Number(hh.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: hh.ModuleResolutionKind.NodeJs
        })
      },
      oh = function(hh) {
        return hh.replace("/", "/lib.").toLowerCase()
      };

    function Wh(hh) {
      return {
        args: [],
        createDirectory: function() {
          return Zh("createDirectory")
        },
        directoryExists: Rh("directoryExists", (function(bh) {
          return Array.from(hh.keys()).some((function(hh) {
            return hh.startsWith(bh)
          }))
        })),
        exit: function() {
          return Zh("exit")
        },
        fileExists: Rh("fileExists", (function(bh) {
          return hh.has(bh) || hh.has(oh(bh))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Zh("getExecutingFilePath")
        },
        readDirectory: Rh("readDirectory", (function(bh) {
          return "/" === bh ? Array.from(hh.keys()) : []
        })),
        readFile: Rh("readFile", (function(bh) {
          var Bh;
          return null != (Bh = hh.get(bh)) ? Bh : hh.get(oh(bh))
        })),
        resolvePath: function(hh) {
          return hh
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Zh("write")
        },
        writeFile: function(bh, Bh) {
          hh.set(bh, Bh)
        },
        deleteFile: function(bh) {
          hh.delete(bh)
        }
      }
    }

    function Th(hh, bh, Bh) {
      var Vh = new Map;
      return {
        compilerHost: xh({}, hh, {
          getCanonicalFileName: function(hh) {
            return hh
          },
          getDefaultLibFileName: function() {
            return "/" + Bh.getDefaultLibFileName(bh)
          },
          getNewLine: function() {
            return hh.newLine
          },
          getSourceFile: function(xh, kh) {
            var Oh, vh;
            return Vh.get(xh) || (vh = Bh.createSourceFile(xh, hh.readFile(xh), null != (Oh = null != kh ? kh : bh.target) ? Oh : nh(Bh).target, !1), Vh.set(vh.fileName, vh), vh)
          },
          useCaseSensitiveFileNames: function() {
            return hh.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(bh) {
          var Bh = Vh.has(bh.fileName);
          return hh.writeFile(bh.fileName, bh.text), Vh.set(bh.fileName, bh), Bh
        },
        deleteFile: function(bh) {
          var Bh = Vh.has(bh.fileName);
          return Vh.delete(bh.fileName), hh.deleteFile(bh.fileName), Bh
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);