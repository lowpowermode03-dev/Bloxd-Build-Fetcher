export const id = 155;
export const ids = [155];
export const modules = {
  8348: (ii, ui) => {
    ui.d = function(ii, ui) {
      if (ii && ui) {
        var Ui = Array.isArray(ui) ? ui : ui.split(","),
          ei = ii.name || "",
          Ri = (ii.type || "").toLowerCase(),
          Wi = Ri.replace(/\/.*$/, "");
        return Ui.some((function(ii) {
          var ui = ii.trim().toLowerCase();
          return "." === ui.charAt(0) ? ei.toLowerCase().endsWith(ui) : ui.endsWith("/*") ? Wi === ui.replace(/\/.*$/, "") : Ri === ui
        }))
      }
      return !0
    }
  },
  8324: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Xu
    });
    var ei = Ui(80),
      Ri = Ui(8330),
      Wi = Ui.n(Ri);

    function mi(ii, ui, Ui, ei) {
      return new(Ui || (Ui = Promise))((function(Ri, Wi) {
        function mi(ii) {
          try {
            Gi(ei.next(ii))
          } catch (ui) {
            Wi(ui)
          }
        }

        function li(ii) {
          try {
            Gi(ei.throw(ii))
          } catch (ui) {
            Wi(ui)
          }
        }

        function Gi(ii) {
          var ui;
          ii.done ? Ri(ii.value) : (ui = ii.value, ui instanceof Ui ? ui : new Ui((function(ii) {
            ii(ui)
          }))).then(mi, li)
        }
        Gi((ei = ei.apply(ii, ui || [])).next())
      }))
    }

    function li(ii, ui) {
      var Ui, ei, Ri, Wi, mi = {
        label: 0,
        sent: function() {
          if (1 & Ri[0]) throw Ri[1];
          return Ri[1]
        },
        trys: [],
        ops: []
      };
      return Wi = {
        next: li(0),
        throw: li(1),
        return: li(2)
      }, "function" === typeof Symbol && (Wi[Symbol.iterator] = function() {
        return this
      }), Wi;

      function li(li) {
        return function(Gi) {
          return function(li) {
            if (Ui) throw new TypeError("Generator is already executing.");
            for (; Wi && (Wi = 0, li[0] && (mi = 0)), mi;) try {
              if (Ui = 1, ei && (Ri = 2 & li[0] ? ei.return : li[0] ? ei.throw || ((Ri = ei.return) && Ri.call(ei), 0) : ei.next) && !(Ri = Ri.call(ei, li[1])).done) return Ri;
              switch (ei = 0, Ri && (li = [2 & li[0], Ri.value]), li[0]) {
                case 0:
                case 1:
                  Ri = li;
                  break;
                case 4:
                  return mi.label++, {
                    value: li[1],
                    done: !1
                  };
                case 5:
                  mi.label++, ei = li[1], li = [0];
                  continue;
                case 7:
                  li = mi.ops.pop(), mi.trys.pop();
                  continue;
                default:
                  if (!(Ri = (Ri = mi.trys).length > 0 && Ri[Ri.length - 1]) && (6 === li[0] || 2 === li[0])) {
                    mi = 0;
                    continue
                  }
                  if (3 === li[0] && (!Ri || li[1] > Ri[0] && li[1] < Ri[3])) {
                    mi.label = li[1];
                    break
                  }
                  if (6 === li[0] && mi.label < Ri[1]) {
                    mi.label = Ri[1], Ri = li;
                    break
                  }
                  if (Ri && mi.label < Ri[2]) {
                    mi.label = Ri[2], mi.ops.push(li);
                    break
                  }
                  Ri[2] && mi.ops.pop(), mi.trys.pop();
                  continue
              }
              li = ui.call(ii, mi)
            } catch (Gi) {
              li = [6, Gi], ei = 0
            } finally {
              Ui = Ri = 0
            }
            if (5 & li[0]) throw li[1];
            return {
              value: li[0] ? li[1] : void 0,
              done: !0
            }
          }([li, Gi])
        }
      }
    }
    Object.create;

    function Gi(ii, ui) {
      var Ui = "function" === typeof Symbol && ii[Symbol.iterator];
      if (!Ui) return ii;
      var ei, Ri, Wi = Ui.call(ii),
        mi = [];
      try {
        for (;
          (void 0 === ui || ui-- > 0) && !(ei = Wi.next()).done;) mi.push(ei.value)
      } catch (li) {
        Ri = {
          error: li
        }
      } finally {
        try {
          ei && !ei.done && (Ui = Wi.return) && Ui.call(Wi)
        } finally {
          if (Ri) throw Ri.error
        }
      }
      return mi
    }

    function Ii(ii, ui, Ui) {
      if (Ui || 2 === arguments.length)
        for (var ei, Ri = 0, Wi = ui.length; Ri < Wi; Ri++) !ei && Ri in ui || (ei || (ei = Array.prototype.slice.call(ui, 0, Ri)), ei[Ri] = ui[Ri]);
      return ii.concat(ei || Array.prototype.slice.call(ui))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var vi = new Map([
      ["aac", "audio/aac"],
      ["abw", "application/x-abiword"],
      ["arc", "application/x-freearc"],
      ["avif", "image/avif"],
      ["avi", "video/x-msvideo"],
      ["azw", "application/vnd.amazon.ebook"],
      ["bin", "application/octet-stream"],
      ["bmp", "image/bmp"],
      ["bz", "application/x-bzip"],
      ["bz2", "application/x-bzip2"],
      ["cda", "application/x-cdf"],
      ["csh", "application/x-csh"],
      ["css", "text/css"],
      ["csv", "text/csv"],
      ["doc", "application/msword"],
      ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
      ["eot", "application/vnd.ms-fontobject"],
      ["epub", "application/epub+zip"],
      ["gz", "application/gzip"],
      ["gif", "image/gif"],
      ["heic", "image/heic"],
      ["heif", "image/heif"],
      ["htm", "text/html"],
      ["html", "text/html"],
      ["ico", "image/vnd.microsoft.icon"],
      ["ics", "text/calendar"],
      ["jar", "application/java-archive"],
      ["jpeg", "image/jpeg"],
      ["jpg", "image/jpeg"],
      ["js", "text/javascript"],
      ["json", "application/json"],
      ["jsonld", "application/ld+json"],
      ["mid", "audio/midi"],
      ["midi", "audio/midi"],
      ["mjs", "text/javascript"],
      ["mp3", "audio/mpeg"],
      ["mp4", "video/mp4"],
      ["mpeg", "video/mpeg"],
      ["mpkg", "application/vnd.apple.installer+xml"],
      ["odp", "application/vnd.oasis.opendocument.presentation"],
      ["ods", "application/vnd.oasis.opendocument.spreadsheet"],
      ["odt", "application/vnd.oasis.opendocument.text"],
      ["oga", "audio/ogg"],
      ["ogv", "video/ogg"],
      ["ogx", "application/ogg"],
      ["opus", "audio/opus"],
      ["otf", "font/otf"],
      ["png", "image/png"],
      ["pdf", "application/pdf"],
      ["php", "application/x-httpd-php"],
      ["ppt", "application/vnd.ms-powerpoint"],
      ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
      ["rar", "application/vnd.rar"],
      ["rtf", "application/rtf"],
      ["sh", "application/x-sh"],
      ["svg", "image/svg+xml"],
      ["swf", "application/x-shockwave-flash"],
      ["tar", "application/x-tar"],
      ["tif", "image/tiff"],
      ["tiff", "image/tiff"],
      ["ts", "video/mp2t"],
      ["ttf", "font/ttf"],
      ["txt", "text/plain"],
      ["vsd", "application/vnd.visio"],
      ["wav", "audio/wav"],
      ["weba", "audio/webm"],
      ["webm", "video/webm"],
      ["webp", "image/webp"],
      ["woff", "font/woff"],
      ["woff2", "font/woff2"],
      ["xhtml", "application/xhtml+xml"],
      ["xls", "application/vnd.ms-excel"],
      ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
      ["xml", "application/xml"],
      ["xul", "application/vnd.mozilla.xul+xml"],
      ["zip", "application/zip"],
      ["7z", "application/x-7z-compressed"],
      ["mkv", "video/x-matroska"],
      ["mov", "video/quicktime"],
      ["Bv", "application/vnd.ms-outlook"]
    ]);

    function Si(ii, ui) {
      var Ui = function(ii) {
        var ui = ii.name;
        if (ui && -1 !== ui.lastIndexOf(".") && !ii.type) {
          var Ui = ui.split(".").pop().toLowerCase(),
            ei = vi.get(Ui);
          ei && Object.defineProperty(ii, "type", {
            value: ei,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ii
      }(ii);
      if ("string" !== typeof Ui.path) {
        var ei = ii.webkitRelativePath;
        Object.defineProperty(Ui, "path", {
          value: "string" === typeof ui ? ui : "string" === typeof ei && ei.length > 0 ? ei : ii.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Ui
    }
    var Pi = [".DS_Store", "Thumbs.db"];

    function Di(ii) {
      return "object" === typeof ii && null !== ii
    }

    function Zi(ii) {
      return Yi(ii.target.files).map((function(ii) {
        return Si(ii)
      }))
    }

    function Xi(ii) {
      return mi(this, void 0, void 0, (function() {
        return li(this, (function(ui) {
          switch (ui.label) {
            case 0:
              return [4, Promise.all(ii.map((function(ii) {
                return ii.getFile()
              })))];
            case 1:
              return [2, ui.sent().map((function(ii) {
                return Si(ii)
              }))]
          }
        }))
      }))
    }

    function Qi(ii, ui) {
      return mi(this, void 0, void 0, (function() {
        var Ui;
        return li(this, (function(ei) {
          switch (ei.label) {
            case 0:
              return ii.items ? (Ui = Yi(ii.items).filter((function(ii) {
                return "file" === ii.kind
              })), "drop" !== ui ? [2, Ui] : [4, Promise.all(Ui.map(di))]) : [3, 2];
            case 1:
              return [2, zi(si(ei.sent()))];
            case 2:
              return [2, zi(Yi(ii.files).map((function(ii) {
                return Si(ii)
              })))]
          }
        }))
      }))
    }

    function zi(ii) {
      return ii.filter((function(ii) {
        return -1 === Pi.indexOf(ii.name)
      }))
    }

    function Yi(ii) {
      if (null === ii) return [];
      for (var ui = [], Ui = 0; Ui < ii.length; Ui++) {
        var ei = ii[Ui];
        ui.push(ei)
      }
      return ui
    }

    function di(ii) {
      if ("function" !== typeof ii.webkitGetAsEntry) return Oi(ii);
      var ui = ii.webkitGetAsEntry();
      return ui && ui.isDirectory ? Ti(ui) : Oi(ii)
    }

    function si(ii) {
      return ii.reduce((function(ii, ui) {
        return Ii(Ii([], Gi(ii), !1), Gi(Array.isArray(ui) ? si(ui) : [ui]), !1)
      }), [])
    }

    function Oi(ii) {
      var ui = ii.getAsFile();
      if (!ui) return Promise.reject("".concat(ii, " is not a File"));
      var Ui = Si(ui);
      return Promise.resolve(Ui)
    }

    function ti(ii) {
      return mi(this, void 0, void 0, (function() {
        return li(this, (function(ui) {
          return [2, ii.isDirectory ? Ti(ii) : qi(ii)]
        }))
      }))
    }

    function Ti(ii) {
      var ui = ii.createReader();
      return new Promise((function(ii, Ui) {
        var ei = [];
        ! function Ri() {
          var Wi = this;
          ui.readEntries((function(ui) {
            return mi(Wi, void 0, void 0, (function() {
              var Wi, mi, Gi;
              return li(this, (function(li) {
                switch (li.label) {
                  case 0:
                    if (ui.length) return [3, 5];
                    li.label = 1;
                  case 1:
                    return li.trys.push([1, 3, , 4]), [4, Promise.all(ei)];
                  case 2:
                    return Wi = li.sent(), ii(Wi), [3, 4];
                  case 3:
                    return mi = li.sent(), Ui(mi), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Gi = Promise.all(ui.map(ti)), ei.push(Gi), Ri(), li.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ii) {
            Ui(ii)
          }))
        }()
      }))
    }

    function qi(ii) {
      return mi(this, void 0, void 0, (function() {
        return li(this, (function(ui) {
          return [2, new Promise((function(ui, Ui) {
            ii.file((function(Ui) {
              var ei = Si(Ui, ii.fullPath);
              ui(ei)
            }), (function(ii) {
              Ui(ii)
            }))
          }))]
        }))
      }))
    }
    var gi = Ui(8348);

    function ri(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return Ei(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || Hi(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ki(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ji(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? ki(Object(Ui), !0).forEach((function(ui) {
          ni(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ki(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ni(ii, ui, Ui) {
      return ui in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Vi(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" !== typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null == Ui) return;
        var ei, Ri, Wi = [],
          mi = !0,
          li = !1;
        try {
          for (Ui = Ui.call(ii); !(mi = (ei = Ui.next()).done) && (Wi.push(ei.value), !ui || Wi.length !== ui); mi = !0);
        } catch (Gi) {
          li = !0, Ri = Gi
        } finally {
          try {
            mi || null == Ui.return || Ui.return()
          } finally {
            if (li) throw Ri
          }
        }
        return Wi
      }(ii, ui) || Hi(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hi(ii, ui) {
      if (ii) {
        if ("string" === typeof ii) return Ei(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? Ei(ii, ui) : void 0
      }
    }

    function Ei(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    var fi = "file-invalid-type",
      Ni = "file-too-large",
      yi = "file-too-small",
      Ki = "too-many-files",
      ci = function(ii) {
        ii = Array.isArray(ii) && 1 === ii.length ? ii[0] : ii;
        var ui = Array.isArray(ii) ? "one of ".concat(ii.join(", ")) : ii;
        return {
          code: fi,
          message: "File type must be ".concat(ui)
        }
      },
      oi = function(ii) {
        return {
          code: Ni,
          message: "File is larger than ".concat(ii, " ").concat(1 === ii ? "byte" : "bytes")
        }
      },
      Fi = function(ii) {
        return {
          code: yi,
          message: "File is smaller than ".concat(ii, " ").concat(1 === ii ? "byte" : "bytes")
        }
      },
      xi = {
        code: Ki,
        message: "Too many files"
      };

    function ai(ii, ui) {
      var Ui = "application/x-moz-file" === ii.type || (0, gi.d)(ii, ui);
      return [Ui, Ui ? null : ci(ui)]
    }

    function Ai(ii, ui, Ui) {
      if (Mi(ii.size))
        if (Mi(ui) && Mi(Ui)) {
          if (ii.size > Ui) return [!1, oi(Ui)];
          if (ii.size < ui) return [!1, Fi(ui)]
        } else {
          if (Mi(ui) && ii.size < ui) return [!1, Fi(ui)];
          if (Mi(Ui) && ii.size > Ui) return [!1, oi(Ui)]
        } return [!0, null]
    }

    function Mi(ii) {
      return void 0 !== ii && null !== ii
    }

    function bi(ii) {
      return "function" === typeof ii.isPropagationStopped ? ii.isPropagationStopped() : "undefined" !== typeof ii.cancelBubble && ii.cancelBubble
    }

    function Ji(ii) {
      return ii.dataTransfer ? Array.prototype.some.call(ii.dataTransfer.types, (function(ii) {
        return "Files" === ii || "application/x-moz-file" === ii
      })) : !!ii.target && !!ii.target.files
    }

    function wi(ii) {
      ii.preventDefault()
    }

    function Bi() {
      for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
      return function(ii) {
        for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
        return ui.some((function(ui) {
          return !bi(ii) && ui && ui.apply(void 0, [ii].concat(ei)), bi(ii)
        }))
      }
    }

    function Li(ii) {
      return "audio/*" === ii || "video/*" === ii || "image/*" === ii || "text/*" === ii || /\w+\/[-+.\w]+/g.test(ii)
    }

    function Ci(ii) {
      return /^.*\.[\w]+$/.test(ii)
    }
    var iu = ["children"],
      uu = ["open"],
      Uu = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      eu = ["refKey", "onChange", "onClick"];

    function Ru(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return lu(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || mu(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Wu(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" !== typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null == Ui) return;
        var ei, Ri, Wi = [],
          mi = !0,
          li = !1;
        try {
          for (Ui = Ui.call(ii); !(mi = (ei = Ui.next()).done) && (Wi.push(ei.value), !ui || Wi.length !== ui); mi = !0);
        } catch (Gi) {
          li = !0, Ri = Gi
        } finally {
          try {
            mi || null == Ui.return || Ui.return()
          } finally {
            if (li) throw Ri
          }
        }
        return Wi
      }(ii, ui) || mu(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mu(ii, ui) {
      if (ii) {
        if ("string" === typeof ii) return lu(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? lu(ii, ui) : void 0
      }
    }

    function lu(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Gu(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Iu(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Gu(Object(Ui), !0).forEach((function(ui) {
          vu(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Gu(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function vu(ii, ui, Ui) {
      return ui in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Su(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui, ei, Ri = {},
          Wi = Object.keys(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || (Ri[Ui] = ii[Ui]);
        return Ri
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    var Pu = (0, ei.forwardRef)((function(ii, ui) {
      var Ui = ii.children,
        Ri = Xu(Su(ii, iu)),
        Wi = Ri.open,
        mi = Su(Ri, uu);
      return (0, ei.useImperativeHandle)(ui, (function() {
        return {
          open: Wi
        }
      }), [Wi]), ei.createElement(ei.Fragment, null, Ui(Iu(Iu({}, mi), {}, {
        open: Wi
      })))
    }));
    Pu.displayName = "Dropzone";
    var Du = {
      disabled: !1,
      getFilesFromEvent: function(ii) {
        return mi(this, void 0, void 0, (function() {
          return li(this, (function(ui) {
            return Di(ii) && Di(ii.dataTransfer) ? [2, Qi(ii.dataTransfer, ii.type)] : function(ii) {
              return Di(ii) && Di(ii.target)
            }(ii) ? [2, Zi(ii)] : Array.isArray(ii) && ii.every((function(ii) {
              return "getFile" in ii && "function" === typeof ii.getFile
            })) ? [2, Xi(ii)] : [2, []]
          }))
        }))
      },
      maxSize: 1 / 0,
      minSize: 0,
      multiple: !0,
      maxFiles: 0,
      preventDropOnDocument: !0,
      noClick: !1,
      noKeyboard: !1,
      noDrag: !1,
      noDragEventsBubbling: !1,
      validator: null,
      useFsAccessApi: !0,
      autoFocus: !1
    };
    Pu.defaultProps = Du, Pu.propTypes = {
      children: Wi().func,
      accept: Wi().objectOf(Wi().arrayOf(Wi().string)),
      multiple: Wi().bool,
      preventDropOnDocument: Wi().bool,
      noClick: Wi().bool,
      noKeyboard: Wi().bool,
      noDrag: Wi().bool,
      noDragEventsBubbling: Wi().bool,
      minSize: Wi().number,
      maxSize: Wi().number,
      maxFiles: Wi().number,
      disabled: Wi().bool,
      getFilesFromEvent: Wi().func,
      onFileDialogCancel: Wi().func,
      onFileDialogOpen: Wi().func,
      useFsAccessApi: Wi().bool,
      autoFocus: Wi().bool,
      onDragEnter: Wi().func,
      onDragLeave: Wi().func,
      onDragOver: Wi().func,
      onDrop: Wi().func,
      onDropAccepted: Wi().func,
      onDropRejected: Wi().func,
      onError: Wi().func,
      validator: Wi().func
    };
    var Zu = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Xu() {
      var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ui = Iu(Iu({}, Du), ii),
        Ui = ui.accept,
        Ri = ui.disabled,
        Wi = ui.getFilesFromEvent,
        mi = ui.maxSize,
        li = ui.minSize,
        Gi = ui.multiple,
        Ii = ui.maxFiles,
        vi = ui.onDragEnter,
        Si = ui.onDragLeave,
        Pi = ui.onDragOver,
        Di = ui.onDrop,
        Zi = ui.onDropAccepted,
        Xi = ui.onDropRejected,
        Qi = ui.onFileDialogCancel,
        zi = ui.onFileDialogOpen,
        Yi = ui.useFsAccessApi,
        di = ui.autoFocus,
        si = ui.preventDropOnDocument,
        Oi = ui.noClick,
        ti = ui.noKeyboard,
        Ti = ui.noDrag,
        qi = ui.noDragEventsBubbling,
        gi = ui.onError,
        ki = ui.validator,
        Hi = (0, ei.useMemo)((function() {
          return function(ii) {
            if (Mi(ii)) return Object.entries(ii).reduce((function(ii, ui) {
              var Ui = Vi(ui, 2),
                ei = Ui[0],
                Ri = Ui[1];
              return [].concat(ri(ii), [ei], ri(Ri))
            }), []).filter((function(ii) {
              return Li(ii) || Ci(ii)
            })).join(",")
          }(Ui)
        }), [Ui]),
        Ei = (0, ei.useMemo)((function() {
          return function(ii) {
            return Mi(ii) ? [{
              description: "Files",
              accept: Object.entries(ii).filter((function(ii) {
                var ui = Vi(ii, 2),
                  Ui = ui[0],
                  ei = ui[1],
                  Ri = !0;
                return Li(Ui) || (console.warn('Skipped "'.concat(Ui, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Ri = !1), Array.isArray(ei) && ei.every(Ci) || (console.warn('Skipped "'.concat(Ui, '" because an invalid file extension was provided.')), Ri = !1), Ri
              })).reduce((function(ii, ui) {
                var Ui = Vi(ui, 2),
                  ei = Ui[0],
                  Ri = Ui[1];
                return ji(ji({}, ii), {}, ni({}, ei, Ri))
              }), {})
            }] : ii
          }(Ui)
        }), [Ui]),
        fi = (0, ei.useMemo)((function() {
          return "function" === typeof zi ? zi : zu
        }), [zi]),
        Ni = (0, ei.useMemo)((function() {
          return "function" === typeof Qi ? Qi : zu
        }), [Qi]),
        yi = (0, ei.useRef)(null),
        Ki = (0, ei.useRef)(null),
        ci = Wu((0, ei.useReducer)(Qu, Zu), 2),
        oi = ci[0],
        Fi = ci[1],
        iu = oi.isFocused,
        uu = oi.isFileDialogActive,
        mu = (0, ei.useRef)("undefined" !== typeof window && window.isSecureContext && Yi && "showOpenFilePicker" in window),
        lu = function() {
          !mu.current && uu && setTimeout((function() {
            Ki.current && (Ki.current.files.length || (Fi({
              type: "closeDialog"
            }), Ni()))
          }), 300)
        };
      (0, ei.useEffect)((function() {
        return window.addEventListener("focus", lu, !1),
          function() {
            window.removeEventListener("focus", lu, !1)
          }
      }), [Ki, uu, Ni, mu]);
      var Gu = (0, ei.useRef)([]),
        Pu = function(ii) {
          yi.current && yi.current.contains(ii.target) || (ii.preventDefault(), Gu.current = [])
        };
      (0, ei.useEffect)((function() {
        return si && (document.addEventListener("dragover", wi, !1), document.addEventListener("drop", Pu, !1)),
          function() {
            si && (document.removeEventListener("dragover", wi), document.removeEventListener("drop", Pu))
          }
      }), [yi, si]), (0, ei.useEffect)((function() {
        return !Ri && di && yi.current && yi.current.focus(),
          function() {}
      }), [yi, di, Ri]);
      var Xu = (0, ei.useCallback)((function(ii) {
          gi ? gi(ii) : console.error(ii)
        }), [gi]),
        Yu = (0, ei.useCallback)((function(ii) {
          ii.preventDefault(), ii.persist(), Vu(ii), Gu.current = [].concat(Ru(Gu.current), [ii.target]), Ji(ii) && Promise.resolve(Wi(ii)).then((function(ui) {
            if (!bi(ii) || qi) {
              var Ui = ui.length,
                ei = Ui > 0 && function(ii) {
                  var ui = ii.files,
                    Ui = ii.accept,
                    ei = ii.minSize,
                    Ri = ii.maxSize,
                    Wi = ii.multiple,
                    mi = ii.maxFiles,
                    li = ii.validator;
                  return !(!Wi && ui.length > 1 || Wi && mi >= 1 && ui.length > mi) && ui.every((function(ii) {
                    var ui = Vi(ai(ii, Ui), 1)[0],
                      Wi = Vi(Ai(ii, ei, Ri), 1)[0],
                      mi = li ? li(ii) : null;
                    return ui && Wi && !mi
                  }))
                }({
                  files: ui,
                  accept: Hi,
                  minSize: li,
                  maxSize: mi,
                  multiple: Gi,
                  maxFiles: Ii,
                  validator: ki
                });
              Fi({
                isDragAccept: ei,
                isDragReject: Ui > 0 && !ei,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), vi && vi(ii)
            }
          })).catch((function(ii) {
            return Xu(ii)
          }))
        }), [Wi, vi, Xu, qi, Hi, li, mi, Gi, Ii, ki]),
        du = (0, ei.useCallback)((function(ii) {
          ii.preventDefault(), ii.persist(), Vu(ii);
          var ui = Ji(ii);
          if (ui && ii.dataTransfer) try {
            ii.dataTransfer.dropEffect = "copy"
          } catch (Ui) {}
          return ui && Pi && Pi(ii), !1
        }), [Pi, qi]),
        su = (0, ei.useCallback)((function(ii) {
          ii.preventDefault(), ii.persist(), Vu(ii);
          var ui = Gu.current.filter((function(ii) {
              return yi.current && yi.current.contains(ii)
            })),
            Ui = ui.indexOf(ii.target); - 1 !== Ui && ui.splice(Ui, 1), Gu.current = ui, ui.length > 0 || (Fi({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ji(ii) && Si && Si(ii))
        }), [yi, Si, qi]),
        Ou = (0, ei.useCallback)((function(ii, ui) {
          var Ui = [],
            ei = [];
          ii.forEach((function(ii) {
            var ui = Wu(ai(ii, Hi), 2),
              Ri = ui[0],
              Wi = ui[1],
              Gi = Wu(Ai(ii, li, mi), 2),
              Ii = Gi[0],
              vi = Gi[1],
              Si = ki ? ki(ii) : null;
            if (Ri && Ii && !Si) Ui.push(ii);
            else {
              var Pi = [Wi, vi];
              Si && (Pi = Pi.concat(Si)), ei.push({
                file: ii,
                errors: Pi.filter((function(ii) {
                  return ii
                }))
              })
            }
          })), (!Gi && Ui.length > 1 || Gi && Ii >= 1 && Ui.length > Ii) && (Ui.forEach((function(ii) {
            ei.push({
              file: ii,
              errors: [xi]
            })
          })), Ui.splice(0)), Fi({
            acceptedFiles: Ui,
            fileRejections: ei,
            type: "setFiles"
          }), Di && Di(Ui, ei, ui), ei.length > 0 && Xi && Xi(ei, ui), Ui.length > 0 && Zi && Zi(Ui, ui)
        }), [Fi, Gi, Hi, li, mi, Ii, Di, Zi, Xi, ki]),
        tu = (0, ei.useCallback)((function(ii) {
          ii.preventDefault(), ii.persist(), Vu(ii), Gu.current = [], Ji(ii) && Promise.resolve(Wi(ii)).then((function(ui) {
            bi(ii) && !qi || Ou(ui, ii)
          })).catch((function(ii) {
            return Xu(ii)
          })), Fi({
            type: "reset"
          })
        }), [Wi, Ou, Xu, qi]),
        Tu = (0, ei.useCallback)((function() {
          if (mu.current) {
            Fi({
              type: "openDialog"
            }), fi();
            var ii = {
              multiple: Gi,
              types: Ei
            };
            window.showOpenFilePicker(ii).then((function(ii) {
              return Wi(ii)
            })).then((function(ii) {
              Ou(ii, null), Fi({
                type: "closeDialog"
              })
            })).catch((function(ii) {
              var ui;
              (ui = ii) instanceof DOMException && ("AbortError" === ui.name || ui.code === ui.ABORT_ERR) ? (Ni(ii), Fi({
                type: "closeDialog"
              })) : ! function(ii) {
                return ii instanceof DOMException && ("SecurityError" === ii.name || ii.code === ii.SECURITY_ERR)
              }(ii) ? Xu(ii) : (mu.current = !1, Ki.current ? (Ki.current.value = null, Ki.current.click()) : Xu(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Ki.current && (Fi({
            type: "openDialog"
          }), fi(), Ki.current.value = null, Ki.current.click())
        }), [Fi, fi, Ni, Yi, Ou, Xu, Ei, Gi]),
        qu = (0, ei.useCallback)((function(ii) {
          yi.current && yi.current.isEqualNode(ii.target) && (" " !== ii.key && "Enter" !== ii.key && 32 !== ii.keyCode && 13 !== ii.keyCode || (ii.preventDefault(), Tu()))
        }), [yi, Tu]),
        hu = (0, ei.useCallback)((function() {
          Fi({
            type: "focus"
          })
        }), []),
        gu = (0, ei.useCallback)((function() {
          Fi({
            type: "blur"
          })
        }), []),
        ru = (0, ei.useCallback)((function() {
          Oi || (! function() {
            var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ii) {
              return -1 !== ii.indexOf("MSIE") || -1 !== ii.indexOf("Trident/")
            }(ii) || function(ii) {
              return -1 !== ii.indexOf("Edge/")
            }(ii)
          }() ? Tu() : setTimeout(Tu, 0))
        }), [Oi, Tu]),
        ku = function(ii) {
          return Ri ? null : ii
        },
        ju = function(ii) {
          return ti ? null : ku(ii)
        },
        nu = function(ii) {
          return Ti ? null : ku(ii)
        },
        Vu = function(ii) {
          qi && ii.stopPropagation()
        },
        Hu = (0, ei.useMemo)((function() {
          return function() {
            var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ui = ii.refKey,
              Ui = void 0 === ui ? "ref" : ui,
              ei = ii.role,
              Wi = ii.onKeyDown,
              mi = ii.onFocus,
              li = ii.onBlur,
              Gi = ii.onClick,
              Ii = ii.onDragEnter,
              vi = ii.onDragOver,
              Si = ii.onDragLeave,
              Pi = ii.onDrop,
              Di = Su(ii, Uu);
            return Iu(Iu(vu({
              onKeyDown: ju(Bi(Wi, qu)),
              onFocus: ju(Bi(mi, hu)),
              onBlur: ju(Bi(li, gu)),
              onClick: ku(Bi(Gi, ru)),
              onDragEnter: nu(Bi(Ii, Yu)),
              onDragOver: nu(Bi(vi, du)),
              onDragLeave: nu(Bi(Si, su)),
              onDrop: nu(Bi(Pi, tu)),
              role: "string" === typeof ei && "" !== ei ? ei : "presentation"
            }, Ui, yi), Ri || ti ? {} : {
              tabIndex: 0
            }), Di)
          }
        }), [yi, qu, hu, gu, ru, Yu, du, su, tu, ti, Ti, Ri]),
        Eu = (0, ei.useCallback)((function(ii) {
          ii.stopPropagation()
        }), []),
        fu = (0, ei.useMemo)((function() {
          return function() {
            var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ui = ii.refKey,
              Ui = void 0 === ui ? "ref" : ui,
              ei = ii.onChange,
              Ri = ii.onClick,
              Wi = Su(ii, eu);
            return Iu(Iu({}, vu({
              accept: Hi,
              multiple: Gi,
              type: "file",
              style: {
                display: "none"
              },
              onChange: ku(Bi(ei, tu)),
              onClick: ku(Bi(Ri, Eu)),
              tabIndex: -1
            }, Ui, Ki)), Wi)
          }
        }), [Ki, Ui, Gi, tu, Ri]);
      return Iu(Iu({}, oi), {}, {
        isFocused: iu && !Ri,
        getRootProps: Hu,
        getInputProps: fu,
        rootRef: yi,
        inputRef: Ki,
        open: ku(Tu)
      })
    }

    function Qu(ii, ui) {
      switch (ui.type) {
        case "focus":
          return Iu(Iu({}, ii), {}, {
            isFocused: !0
          });
        case "blur":
          return Iu(Iu({}, ii), {}, {
            isFocused: !1
          });
        case "openDialog":
          return Iu(Iu({}, Zu), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Iu(Iu({}, ii), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Iu(Iu({}, ii), {}, {
            isDragActive: ui.isDragActive,
            isDragAccept: ui.isDragAccept,
            isDragReject: ui.isDragReject
          });
        case "setFiles":
          return Iu(Iu({}, ii), {}, {
            acceptedFiles: ui.acceptedFiles,
            fileRejections: ui.fileRejections
          });
        case "reset":
          return Iu({}, Zu);
        default:
          return ii
      }
    }

    function zu() {}
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);