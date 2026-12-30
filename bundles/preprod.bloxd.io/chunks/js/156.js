export const id = 156;
export const ids = [156];
export const modules = {
  8730: (mm, xm) => {
    xm.c = function(mm, xm) {
      if (mm && xm) {
        var Qm = Array.isArray(xm) ? xm : xm.split(","),
          am = mm.name || "",
          Xm = (mm.type || "").toLowerCase(),
          Om = Xm.replace(/\/.*$/, "");
        return Qm.some((function(mm) {
          var xm = mm.trim().toLowerCase();
          return "." === xm.charAt(0) ? am.toLowerCase().endsWith(xm) : xm.endsWith("/*") ? Om === xm.replace(/\/.*$/, "") : Xm === xm
        }))
      }
      return !0
    }
  },
  8710: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Fx
    });
    var am = Qm(54),
      Xm = Qm(8714),
      Om = Qm.n(Xm);

    function nm(mm, xm, Qm, am) {
      return new(Qm || (Qm = Promise))((function(Xm, Om) {
        function nm(mm) {
          try {
            Ym(am.next(mm))
          } catch (xm) {
            Om(xm)
          }
        }

        function gm(mm) {
          try {
            Ym(am.throw(mm))
          } catch (xm) {
            Om(xm)
          }
        }

        function Ym(mm) {
          var xm;
          mm.done ? Xm(mm.value) : (xm = mm.value, xm instanceof Qm ? xm : new Qm((function(mm) {
            mm(xm)
          }))).then(nm, gm)
        }
        Ym((am = am.apply(mm, xm || [])).next())
      }))
    }

    function gm(mm, xm) {
      var Qm, am, Xm, Om, nm = {
        label: 0,
        sent: function() {
          if (1 & Xm[0]) throw Xm[1];
          return Xm[1]
        },
        trys: [],
        ops: []
      };
      return Om = {
        next: gm(0),
        throw: gm(1),
        return: gm(2)
      }, "function" === typeof Symbol && (Om[Symbol.iterator] = function() {
        return this
      }), Om;

      function gm(gm) {
        return function(Ym) {
          return function(gm) {
            if (Qm) throw new TypeError("Generator is already executing.");
            for (; Om && (Om = 0, gm[0] && (nm = 0)), nm;) try {
              if (Qm = 1, am && (Xm = 2 & gm[0] ? am.return : gm[0] ? am.throw || ((Xm = am.return) && Xm.call(am), 0) : am.next) && !(Xm = Xm.call(am, gm[1])).done) return Xm;
              switch (am = 0, Xm && (gm = [2 & gm[0], Xm.value]), gm[0]) {
                case 0:
                case 1:
                  Xm = gm;
                  break;
                case 4:
                  return nm.label++, {
                    value: gm[1],
                    done: !1
                  };
                case 5:
                  nm.label++, am = gm[1], gm = [0];
                  continue;
                case 7:
                  gm = nm.ops.pop(), nm.trys.pop();
                  continue;
                default:
                  if (!(Xm = (Xm = nm.trys).length > 0 && Xm[Xm.length - 1]) && (6 === gm[0] || 2 === gm[0])) {
                    nm = 0;
                    continue
                  }
                  if (3 === gm[0] && (!Xm || gm[1] > Xm[0] && gm[1] < Xm[3])) {
                    nm.label = gm[1];
                    break
                  }
                  if (6 === gm[0] && nm.label < Xm[1]) {
                    nm.label = Xm[1], Xm = gm;
                    break
                  }
                  if (Xm && nm.label < Xm[2]) {
                    nm.label = Xm[2], nm.ops.push(gm);
                    break
                  }
                  Xm[2] && nm.ops.pop(), nm.trys.pop();
                  continue
              }
              gm = xm.call(mm, nm)
            } catch (Ym) {
              gm = [6, Ym], am = 0
            } finally {
              Qm = Xm = 0
            }
            if (5 & gm[0]) throw gm[1];
            return {
              value: gm[0] ? gm[1] : void 0,
              done: !0
            }
          }([gm, Ym])
        }
      }
    }
    Object.create;

    function Ym(mm, xm) {
      var Qm = "function" === typeof Symbol && mm[Symbol.iterator];
      if (!Qm) return mm;
      var am, Xm, Om = Qm.call(mm),
        nm = [];
      try {
        for (;
          (void 0 === xm || xm-- > 0) && !(am = Om.next()).done;) nm.push(am.value)
      } catch (gm) {
        Xm = {
          error: gm
        }
      } finally {
        try {
          am && !am.done && (Qm = Om.return) && Qm.call(Om)
        } finally {
          if (Xm) throw Xm.error
        }
      }
      return nm
    }

    function cm(mm, xm, Qm) {
      if (Qm || 2 === arguments.length)
        for (var am, Xm = 0, Om = xm.length; Xm < Om; Xm++) !am && Xm in xm || (am || (am = Array.prototype.slice.call(xm, 0, Xm)), am[Xm] = xm[Xm]);
      return mm.concat(am || Array.prototype.slice.call(xm))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Km = new Map([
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
      ["DK", "application/vnd.ms-outlook"]
    ]);

    function ym(mm, xm) {
      var Qm = function(mm) {
        var xm = mm.name;
        if (xm && -1 !== xm.lastIndexOf(".") && !mm.type) {
          var Qm = xm.split(".").pop().toLowerCase(),
            am = Km.get(Qm);
          am && Object.defineProperty(mm, "type", {
            value: am,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return mm
      }(mm);
      if ("string" !== typeof Qm.path) {
        var am = mm.webkitRelativePath;
        Object.defineProperty(Qm, "path", {
          value: "string" === typeof xm ? xm : "string" === typeof am && am.length > 0 ? am : mm.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Qm
    }
    var em = [".DS_Store", "Thumbs.db"];

    function Fm(mm) {
      return "object" === typeof mm && null !== mm
    }

    function bm(mm) {
      return Pm(mm.target.files).map((function(mm) {
        return ym(mm)
      }))
    }

    function Vm(mm) {
      return nm(this, void 0, void 0, (function() {
        return gm(this, (function(xm) {
          switch (xm.label) {
            case 0:
              return [4, Promise.all(mm.map((function(mm) {
                return mm.getFile()
              })))];
            case 1:
              return [2, xm.sent().map((function(mm) {
                return ym(mm)
              }))]
          }
        }))
      }))
    }

    function Dm(mm, xm) {
      return nm(this, void 0, void 0, (function() {
        var Qm;
        return gm(this, (function(am) {
          switch (am.label) {
            case 0:
              return mm.items ? (Qm = Pm(mm.items).filter((function(mm) {
                return "file" === mm.kind
              })), "drop" !== xm ? [2, Qm] : [4, Promise.all(Qm.map(tm))]) : [3, 2];
            case 1:
              return [2, um(Jm(am.sent()))];
            case 2:
              return [2, um(Pm(mm.files).map((function(mm) {
                return ym(mm)
              })))]
          }
        }))
      }))
    }

    function um(mm) {
      return mm.filter((function(mm) {
        return -1 === em.indexOf(mm.name)
      }))
    }

    function Pm(mm) {
      if (null === mm) return [];
      for (var xm = [], Qm = 0; Qm < mm.length; Qm++) {
        var am = mm[Qm];
        xm.push(am)
      }
      return xm
    }

    function tm(mm) {
      if ("function" !== typeof mm.webkitGetAsEntry) return Am(mm);
      var xm = mm.webkitGetAsEntry();
      return xm && xm.isDirectory ? km(xm) : Am(mm)
    }

    function Jm(mm) {
      return mm.reduce((function(mm, xm) {
        return cm(cm([], Ym(mm), !1), Ym(Array.isArray(xm) ? Jm(xm) : [xm]), !1)
      }), [])
    }

    function Am(mm) {
      var xm = mm.getAsFile();
      if (!xm) return Promise.reject("".concat(mm, " is not a File"));
      var Qm = ym(xm);
      return Promise.resolve(Qm)
    }

    function Zm(mm) {
      return nm(this, void 0, void 0, (function() {
        return gm(this, (function(xm) {
          return [2, mm.isDirectory ? km(mm) : om(mm)]
        }))
      }))
    }

    function km(mm) {
      var xm = mm.createReader();
      return new Promise((function(mm, Qm) {
        var am = [];
        ! function Xm() {
          var Om = this;
          xm.readEntries((function(xm) {
            return nm(Om, void 0, void 0, (function() {
              var Om, nm, Ym;
              return gm(this, (function(gm) {
                switch (gm.label) {
                  case 0:
                    if (xm.length) return [3, 5];
                    gm.label = 1;
                  case 1:
                    return gm.trys.push([1, 3, , 4]), [4, Promise.all(am)];
                  case 2:
                    return Om = gm.sent(), mm(Om), [3, 4];
                  case 3:
                    return nm = gm.sent(), Qm(nm), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Ym = Promise.all(xm.map(Zm)), am.push(Ym), Xm(), gm.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(mm) {
            Qm(mm)
          }))
        }()
      }))
    }

    function om(mm) {
      return nm(this, void 0, void 0, (function() {
        return gm(this, (function(xm) {
          return [2, new Promise((function(xm, Qm) {
            mm.file((function(Qm) {
              var am = ym(Qm, mm.fullPath);
              xm(am)
            }), (function(mm) {
              Qm(mm)
            }))
          }))]
        }))
      }))
    }
    var Sm = Qm(8730);

    function Tm(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return hm(mm)
      }(mm) || function(mm) {
        if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || fm(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rm(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function dm(mm) {
      for (var xm = 1; xm < arguments.length; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? rm(Object(Qm), !0).forEach((function(xm) {
          sm(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : rm(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }

    function sm(mm, xm, Qm) {
      return xm in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function Gm(mm, xm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, xm) {
        var Qm = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null == Qm) return;
        var am, Xm, Om = [],
          nm = !0,
          gm = !1;
        try {
          for (Qm = Qm.call(mm); !(nm = (am = Qm.next()).done) && (Om.push(am.value), !xm || Om.length !== xm); nm = !0);
        } catch (Ym) {
          gm = !0, Xm = Ym
        } finally {
          try {
            nm || null == Qm.return || Qm.return()
          } finally {
            if (gm) throw Xm
          }
        }
        return Om
      }(mm, xm) || fm(mm, xm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fm(mm, xm) {
      if (mm) {
        if ("string" === typeof mm) return hm(mm, xm);
        var Qm = Object.prototype.toString.call(mm).slice(8, -1);
        return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? hm(mm, xm) : void 0
      }
    }

    function hm(mm, xm) {
      (null == xm || xm > mm.length) && (xm = mm.length);
      for (var Qm = 0, am = new Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
      return am
    }
    var Um = "file-invalid-type",
      Nm = "file-too-large",
      wm = "file-too-small",
      Im = "too-many-files",
      Em = function(mm) {
        mm = Array.isArray(mm) && 1 === mm.length ? mm[0] : mm;
        var xm = Array.isArray(mm) ? "one of ".concat(mm.join(", ")) : mm;
        return {
          code: Um,
          message: "File type must be ".concat(xm)
        }
      },
      Bm = function(mm) {
        return {
          code: Nm,
          message: "File is larger than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
        }
      },
      pm = function(mm) {
        return {
          code: wm,
          message: "File is smaller than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
        }
      },
      lm = {
        code: Im,
        message: "Too many files"
      };

    function Mm(mm, xm) {
      var Qm = "application/x-moz-file" === mm.type || (0, Sm.c)(mm, xm);
      return [Qm, Qm ? null : Em(xm)]
    }

    function im(mm, xm, Qm) {
      if (Wm(mm.size))
        if (Wm(xm) && Wm(Qm)) {
          if (mm.size > Qm) return [!1, Bm(Qm)];
          if (mm.size < xm) return [!1, pm(xm)]
        } else {
          if (Wm(xm) && mm.size < xm) return [!1, pm(xm)];
          if (Wm(Qm) && mm.size > Qm) return [!1, Bm(Qm)]
        } return [!0, null]
    }

    function Wm(mm) {
      return void 0 !== mm && null !== mm
    }

    function jm(mm) {
      return "function" === typeof mm.isPropagationStopped ? mm.isPropagationStopped() : "undefined" !== typeof mm.cancelBubble && mm.cancelBubble
    }

    function qm(mm) {
      return mm.dataTransfer ? Array.prototype.some.call(mm.dataTransfer.types, (function(mm) {
        return "Files" === mm || "application/x-moz-file" === mm
      })) : !!mm.target && !!mm.target.files
    }

    function zm(mm) {
      mm.preventDefault()
    }

    function Lm() {
      for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
      return function(mm) {
        for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
        return xm.some((function(xm) {
          return !jm(mm) && xm && xm.apply(void 0, [mm].concat(am)), jm(mm)
        }))
      }
    }

    function Cm(mm) {
      return "audio/*" === mm || "video/*" === mm || "image/*" === mm || "text/*" === mm || /\w+\/[-+.\w]+/g.test(mm)
    }

    function Rm(mm) {
      return /^.*\.[\w]+$/.test(mm)
    }
    var Hm = ["children"],
      mx = ["open"],
      xx = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      Qx = ["refKey", "onChange", "onClick"];

    function ax(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return nx(mm)
      }(mm) || function(mm) {
        if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || Ox(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xx(mm, xm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, xm) {
        var Qm = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null == Qm) return;
        var am, Xm, Om = [],
          nm = !0,
          gm = !1;
        try {
          for (Qm = Qm.call(mm); !(nm = (am = Qm.next()).done) && (Om.push(am.value), !xm || Om.length !== xm); nm = !0);
        } catch (Ym) {
          gm = !0, Xm = Ym
        } finally {
          try {
            nm || null == Qm.return || Qm.return()
          } finally {
            if (gm) throw Xm
          }
        }
        return Om
      }(mm, xm) || Ox(mm, xm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ox(mm, xm) {
      if (mm) {
        if ("string" === typeof mm) return nx(mm, xm);
        var Qm = Object.prototype.toString.call(mm).slice(8, -1);
        return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? nx(mm, xm) : void 0
      }
    }

    function nx(mm, xm) {
      (null == xm || xm > mm.length) && (xm = mm.length);
      for (var Qm = 0, am = new Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
      return am
    }

    function gx(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function Yx(mm) {
      for (var xm = 1; xm < arguments.length; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? gx(Object(Qm), !0).forEach((function(xm) {
          vx(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gx(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }

    function vx(mm, xm, Qm) {
      return xm in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function cx(mm, xm) {
      if (null == mm) return {};
      var Qm, am, Xm = function(mm, xm) {
        if (null == mm) return {};
        var Qm, am, Xm = {},
          Om = Object.keys(mm);
        for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || (Xm[Qm] = mm[Qm]);
        return Xm
      }(mm, xm);
      if (Object.getOwnPropertySymbols) {
        var Om = Object.getOwnPropertySymbols(mm);
        for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || Object.prototype.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
      }
      return Xm
    }
    var Kx = (0, am.forwardRef)((function(mm, xm) {
      var Qm = mm.children,
        Xm = Fx(cx(mm, Hm)),
        Om = Xm.open,
        nm = cx(Xm, mx);
      return (0, am.useImperativeHandle)(xm, (function() {
        return {
          open: Om
        }
      }), [Om]), am.createElement(am.Fragment, null, Qm(Yx(Yx({}, nm), {}, {
        open: Om
      })))
    }));
    Kx.displayName = "Dropzone";
    var yx = {
      disabled: !1,
      getFilesFromEvent: function(mm) {
        return nm(this, void 0, void 0, (function() {
          return gm(this, (function(xm) {
            return Fm(mm) && Fm(mm.dataTransfer) ? [2, Dm(mm.dataTransfer, mm.type)] : function(mm) {
              return Fm(mm) && Fm(mm.target)
            }(mm) ? [2, bm(mm)] : Array.isArray(mm) && mm.every((function(mm) {
              return "getFile" in mm && "function" === typeof mm.getFile
            })) ? [2, Vm(mm)] : [2, []]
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
    Kx.defaultProps = yx, Kx.propTypes = {
      children: Om().func,
      accept: Om().objectOf(Om().arrayOf(Om().string)),
      multiple: Om().bool,
      preventDropOnDocument: Om().bool,
      noClick: Om().bool,
      noKeyboard: Om().bool,
      noDrag: Om().bool,
      noDragEventsBubbling: Om().bool,
      minSize: Om().number,
      maxSize: Om().number,
      maxFiles: Om().number,
      disabled: Om().bool,
      getFilesFromEvent: Om().func,
      onFileDialogCancel: Om().func,
      onFileDialogOpen: Om().func,
      useFsAccessApi: Om().bool,
      autoFocus: Om().bool,
      onDragEnter: Om().func,
      onDragLeave: Om().func,
      onDragOver: Om().func,
      onDrop: Om().func,
      onDropAccepted: Om().func,
      onDropRejected: Om().func,
      onError: Om().func,
      validator: Om().func
    };
    var ex = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Fx() {
      var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        xm = Yx(Yx({}, yx), mm),
        Qm = xm.accept,
        Xm = xm.disabled,
        Om = xm.getFilesFromEvent,
        nm = xm.maxSize,
        gm = xm.minSize,
        Ym = xm.multiple,
        cm = xm.maxFiles,
        Km = xm.onDragEnter,
        ym = xm.onDragLeave,
        em = xm.onDragOver,
        Fm = xm.onDrop,
        bm = xm.onDropAccepted,
        Vm = xm.onDropRejected,
        Dm = xm.onFileDialogCancel,
        um = xm.onFileDialogOpen,
        Pm = xm.useFsAccessApi,
        tm = xm.autoFocus,
        Jm = xm.preventDropOnDocument,
        Am = xm.noClick,
        Zm = xm.noKeyboard,
        km = xm.noDrag,
        om = xm.noDragEventsBubbling,
        Sm = xm.onError,
        rm = xm.validator,
        fm = (0, am.useMemo)((function() {
          return function(mm) {
            if (Wm(mm)) return Object.entries(mm).reduce((function(mm, xm) {
              var Qm = Gm(xm, 2),
                am = Qm[0],
                Xm = Qm[1];
              return [].concat(Tm(mm), [am], Tm(Xm))
            }), []).filter((function(mm) {
              return Cm(mm) || Rm(mm)
            })).join(",")
          }(Qm)
        }), [Qm]),
        hm = (0, am.useMemo)((function() {
          return function(mm) {
            return Wm(mm) ? [{
              description: "Files",
              accept: Object.entries(mm).filter((function(mm) {
                var xm = Gm(mm, 2),
                  Qm = xm[0],
                  am = xm[1],
                  Xm = !0;
                return Cm(Qm) || (console.warn('Skipped "'.concat(Qm, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Xm = !1), Array.isArray(am) && am.every(Rm) || (console.warn('Skipped "'.concat(Qm, '" because an invalid file extension was provided.')), Xm = !1), Xm
              })).reduce((function(mm, xm) {
                var Qm = Gm(xm, 2),
                  am = Qm[0],
                  Xm = Qm[1];
                return dm(dm({}, mm), {}, sm({}, am, Xm))
              }), {})
            }] : mm
          }(Qm)
        }), [Qm]),
        Um = (0, am.useMemo)((function() {
          return "function" === typeof um ? um : Vx
        }), [um]),
        Nm = (0, am.useMemo)((function() {
          return "function" === typeof Dm ? Dm : Vx
        }), [Dm]),
        wm = (0, am.useRef)(null),
        Im = (0, am.useRef)(null),
        Em = Xx((0, am.useReducer)(bx, ex), 2),
        Bm = Em[0],
        pm = Em[1],
        Hm = Bm.isFocused,
        mx = Bm.isFileDialogActive,
        Ox = (0, am.useRef)("undefined" !== typeof window && window.isSecureContext && Pm && "showOpenFilePicker" in window),
        nx = function() {
          !Ox.current && mx && setTimeout((function() {
            Im.current && (Im.current.files.length || (pm({
              type: "closeDialog"
            }), Nm()))
          }), 300)
        };
      (0, am.useEffect)((function() {
        return window.addEventListener("focus", nx, !1),
          function() {
            window.removeEventListener("focus", nx, !1)
          }
      }), [Im, mx, Nm, Ox]);
      var gx = (0, am.useRef)([]),
        Kx = function(mm) {
          wm.current && wm.current.contains(mm.target) || (mm.preventDefault(), gx.current = [])
        };
      (0, am.useEffect)((function() {
        return Jm && (document.addEventListener("dragover", zm, !1), document.addEventListener("drop", Kx, !1)),
          function() {
            Jm && (document.removeEventListener("dragover", zm), document.removeEventListener("drop", Kx))
          }
      }), [wm, Jm]), (0, am.useEffect)((function() {
        return !Xm && tm && wm.current && wm.current.focus(),
          function() {}
      }), [wm, tm, Xm]);
      var Fx = (0, am.useCallback)((function(mm) {
          Sm ? Sm(mm) : console.error(mm)
        }), [Sm]),
        Dx = (0, am.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), sx(mm), gx.current = [].concat(ax(gx.current), [mm.target]), qm(mm) && Promise.resolve(Om(mm)).then((function(xm) {
            if (!jm(mm) || om) {
              var Qm = xm.length,
                am = Qm > 0 && function(mm) {
                  var xm = mm.files,
                    Qm = mm.accept,
                    am = mm.minSize,
                    Xm = mm.maxSize,
                    Om = mm.multiple,
                    nm = mm.maxFiles,
                    gm = mm.validator;
                  return !(!Om && xm.length > 1 || Om && nm >= 1 && xm.length > nm) && xm.every((function(mm) {
                    var xm = Gm(Mm(mm, Qm), 1)[0],
                      Om = Gm(im(mm, am, Xm), 1)[0],
                      nm = gm ? gm(mm) : null;
                    return xm && Om && !nm
                  }))
                }({
                  files: xm,
                  accept: fm,
                  minSize: gm,
                  maxSize: nm,
                  multiple: Ym,
                  maxFiles: cm,
                  validator: rm
                });
              pm({
                isDragAccept: am,
                isDragReject: Qm > 0 && !am,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Km && Km(mm)
            }
          })).catch((function(mm) {
            return Fx(mm)
          }))
        }), [Om, Km, Fx, om, fm, gm, nm, Ym, cm, rm]),
        ux = (0, am.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), sx(mm);
          var xm = qm(mm);
          if (xm && mm.dataTransfer) try {
            mm.dataTransfer.dropEffect = "copy"
          } catch (Qm) {}
          return xm && em && em(mm), !1
        }), [em, om]),
        Px = (0, am.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), sx(mm);
          var xm = gx.current.filter((function(mm) {
              return wm.current && wm.current.contains(mm)
            })),
            Qm = xm.indexOf(mm.target); - 1 !== Qm && xm.splice(Qm, 1), gx.current = xm, xm.length > 0 || (pm({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), qm(mm) && ym && ym(mm))
        }), [wm, ym, om]),
        tx = (0, am.useCallback)((function(mm, xm) {
          var Qm = [],
            am = [];
          mm.forEach((function(mm) {
            var xm = Xx(Mm(mm, fm), 2),
              Xm = xm[0],
              Om = xm[1],
              Ym = Xx(im(mm, gm, nm), 2),
              cm = Ym[0],
              Km = Ym[1],
              ym = rm ? rm(mm) : null;
            if (Xm && cm && !ym) Qm.push(mm);
            else {
              var em = [Om, Km];
              ym && (em = em.concat(ym)), am.push({
                file: mm,
                errors: em.filter((function(mm) {
                  return mm
                }))
              })
            }
          })), (!Ym && Qm.length > 1 || Ym && cm >= 1 && Qm.length > cm) && (Qm.forEach((function(mm) {
            am.push({
              file: mm,
              errors: [lm]
            })
          })), Qm.splice(0)), pm({
            acceptedFiles: Qm,
            fileRejections: am,
            type: "setFiles"
          }), Fm && Fm(Qm, am, xm), am.length > 0 && Vm && Vm(am, xm), Qm.length > 0 && bm && bm(Qm, xm)
        }), [pm, Ym, fm, gm, nm, cm, Fm, bm, Vm, rm]),
        Jx = (0, am.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), sx(mm), gx.current = [], qm(mm) && Promise.resolve(Om(mm)).then((function(xm) {
            jm(mm) && !om || tx(xm, mm)
          })).catch((function(mm) {
            return Fx(mm)
          })), pm({
            type: "reset"
          })
        }), [Om, tx, Fx, om]),
        Ax = (0, am.useCallback)((function() {
          if (Ox.current) {
            pm({
              type: "openDialog"
            }), Um();
            var mm = {
              multiple: Ym,
              types: hm
            };
            window.showOpenFilePicker(mm).then((function(mm) {
              return Om(mm)
            })).then((function(mm) {
              tx(mm, null), pm({
                type: "closeDialog"
              })
            })).catch((function(mm) {
              var xm;
              (xm = mm) instanceof DOMException && ("AbortError" === xm.name || xm.code === xm.ABORT_ERR) ? (Nm(mm), pm({
                type: "closeDialog"
              })) : ! function(mm) {
                return mm instanceof DOMException && ("SecurityError" === mm.name || mm.code === mm.SECURITY_ERR)
              }(mm) ? Fx(mm) : (Ox.current = !1, Im.current ? (Im.current.value = null, Im.current.click()) : Fx(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Im.current && (pm({
            type: "openDialog"
          }), Um(), Im.current.value = null, Im.current.click())
        }), [pm, Um, Nm, Pm, tx, Fx, hm, Ym]),
        Zx = (0, am.useCallback)((function(mm) {
          wm.current && wm.current.isEqualNode(mm.target) && (" " !== mm.key && "Enter" !== mm.key && 32 !== mm.keyCode && 13 !== mm.keyCode || (mm.preventDefault(), Ax()))
        }), [wm, Ax]),
        kx = (0, am.useCallback)((function() {
          pm({
            type: "focus"
          })
        }), []),
        ox = (0, am.useCallback)((function() {
          pm({
            type: "blur"
          })
        }), []),
        Sx = (0, am.useCallback)((function() {
          Am || (! function() {
            var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(mm) {
              return -1 !== mm.indexOf("MSIE") || -1 !== mm.indexOf("Trident/")
            }(mm) || function(mm) {
              return -1 !== mm.indexOf("Edge/")
            }(mm)
          }() ? Ax() : setTimeout(Ax, 0))
        }), [Am, Ax]),
        Tx = function(mm) {
          return Xm ? null : mm
        },
        rx = function(mm) {
          return Zm ? null : Tx(mm)
        },
        dx = function(mm) {
          return km ? null : Tx(mm)
        },
        sx = function(mm) {
          om && mm.stopPropagation()
        },
        Gx = (0, am.useMemo)((function() {
          return function() {
            var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              xm = mm.refKey,
              Qm = void 0 === xm ? "ref" : xm,
              am = mm.role,
              Om = mm.onKeyDown,
              nm = mm.onFocus,
              gm = mm.onBlur,
              Ym = mm.onClick,
              cm = mm.onDragEnter,
              Km = mm.onDragOver,
              ym = mm.onDragLeave,
              em = mm.onDrop,
              Fm = cx(mm, xx);
            return Yx(Yx(vx({
              onKeyDown: rx(Lm(Om, Zx)),
              onFocus: rx(Lm(nm, kx)),
              onBlur: rx(Lm(gm, ox)),
              onClick: Tx(Lm(Ym, Sx)),
              onDragEnter: dx(Lm(cm, Dx)),
              onDragOver: dx(Lm(Km, ux)),
              onDragLeave: dx(Lm(ym, Px)),
              onDrop: dx(Lm(em, Jx)),
              role: "string" === typeof am && "" !== am ? am : "presentation"
            }, Qm, wm), Xm || Zm ? {} : {
              tabIndex: 0
            }), Fm)
          }
        }), [wm, Zx, kx, ox, Sx, Dx, ux, Px, Jx, Zm, km, Xm]),
        fx = (0, am.useCallback)((function(mm) {
          mm.stopPropagation()
        }), []),
        hx = (0, am.useMemo)((function() {
          return function() {
            var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              xm = mm.refKey,
              Qm = void 0 === xm ? "ref" : xm,
              am = mm.onChange,
              Xm = mm.onClick,
              Om = cx(mm, Qx);
            return Yx(Yx({}, vx({
              accept: fm,
              multiple: Ym,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Tx(Lm(am, Jx)),
              onClick: Tx(Lm(Xm, fx)),
              tabIndex: -1
            }, Qm, Im)), Om)
          }
        }), [Im, Qm, Ym, Jx, Xm]);
      return Yx(Yx({}, Bm), {}, {
        isFocused: Hm && !Xm,
        getRootProps: Gx,
        getInputProps: hx,
        rootRef: wm,
        inputRef: Im,
        open: Tx(Ax)
      })
    }

    function bx(mm, xm) {
      switch (xm.type) {
        case "focus":
          return Yx(Yx({}, mm), {}, {
            isFocused: !0
          });
        case "blur":
          return Yx(Yx({}, mm), {}, {
            isFocused: !1
          });
        case "openDialog":
          return Yx(Yx({}, ex), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Yx(Yx({}, mm), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Yx(Yx({}, mm), {}, {
            isDragActive: xm.isDragActive,
            isDragAccept: xm.isDragAccept,
            isDragReject: xm.isDragReject
          });
        case "setFiles":
          return Yx(Yx({}, mm), {}, {
            acceptedFiles: xm.acceptedFiles,
            fileRejections: xm.fileRejections
          });
        case "reset":
          return Yx({}, ex);
        default:
          return mm
      }
    }

    function Vx() {}
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);