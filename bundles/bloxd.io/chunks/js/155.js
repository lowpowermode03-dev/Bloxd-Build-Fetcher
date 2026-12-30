export const id = 155;
export const ids = [155];
export const modules = {
  8796: (mm, Hm) => {
    Hm.e = function(mm, Hm) {
      if (mm && Hm) {
        var Um = Array.isArray(Hm) ? Hm : Hm.split(","),
          dm = mm.name || "",
          xm = (mm.type || "").toLowerCase(),
          Am = xm.replace(/\/.*$/, "");
        return Um.some((function(mm) {
          var Hm = mm.trim().toLowerCase();
          return "." === Hm.charAt(0) ? dm.toLowerCase().endsWith(Hm) : Hm.endsWith("/*") ? Am === Hm.replace(/\/.*$/, "") : xm === Hm
        }))
      }
      return !0
    }
  },
  8769: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => kH
    });
    var dm = Um(50),
      xm = Um(8775),
      Am = Um.n(xm);

    function Dm(mm, Hm, Um, dm) {
      return new(Um || (Um = Promise))((function(xm, Am) {
        function Dm(mm) {
          try {
            Pm(dm.next(mm))
          } catch (Hm) {
            Am(Hm)
          }
        }

        function Bm(mm) {
          try {
            Pm(dm.throw(mm))
          } catch (Hm) {
            Am(Hm)
          }
        }

        function Pm(mm) {
          var Hm;
          mm.done ? xm(mm.value) : (Hm = mm.value, Hm instanceof Um ? Hm : new Um((function(mm) {
            mm(Hm)
          }))).then(Dm, Bm)
        }
        Pm((dm = dm.apply(mm, Hm || [])).next())
      }))
    }

    function Bm(mm, Hm) {
      var Um, dm, xm, Am, Dm = {
        label: 0,
        sent: function() {
          if (1 & xm[0]) throw xm[1];
          return xm[1]
        },
        trys: [],
        ops: []
      };
      return Am = {
        next: Bm(0),
        throw: Bm(1),
        return: Bm(2)
      }, "function" === typeof Symbol && (Am[Symbol.iterator] = function() {
        return this
      }), Am;

      function Bm(Bm) {
        return function(Pm) {
          return function(Bm) {
            if (Um) throw new TypeError("Generator is already executing.");
            for (; Am && (Am = 0, Bm[0] && (Dm = 0)), Dm;) try {
              if (Um = 1, dm && (xm = 2 & Bm[0] ? dm.return : Bm[0] ? dm.throw || ((xm = dm.return) && xm.call(dm), 0) : dm.next) && !(xm = xm.call(dm, Bm[1])).done) return xm;
              switch (dm = 0, xm && (Bm = [2 & Bm[0], xm.value]), Bm[0]) {
                case 0:
                case 1:
                  xm = Bm;
                  break;
                case 4:
                  return Dm.label++, {
                    value: Bm[1],
                    done: !1
                  };
                case 5:
                  Dm.label++, dm = Bm[1], Bm = [0];
                  continue;
                case 7:
                  Bm = Dm.ops.pop(), Dm.trys.pop();
                  continue;
                default:
                  if (!(xm = (xm = Dm.trys).length > 0 && xm[xm.length - 1]) && (6 === Bm[0] || 2 === Bm[0])) {
                    Dm = 0;
                    continue
                  }
                  if (3 === Bm[0] && (!xm || Bm[1] > xm[0] && Bm[1] < xm[3])) {
                    Dm.label = Bm[1];
                    break
                  }
                  if (6 === Bm[0] && Dm.label < xm[1]) {
                    Dm.label = xm[1], xm = Bm;
                    break
                  }
                  if (xm && Dm.label < xm[2]) {
                    Dm.label = xm[2], Dm.ops.push(Bm);
                    break
                  }
                  xm[2] && Dm.ops.pop(), Dm.trys.pop();
                  continue
              }
              Bm = Hm.call(mm, Dm)
            } catch (Pm) {
              Bm = [6, Pm], dm = 0
            } finally {
              Um = xm = 0
            }
            if (5 & Bm[0]) throw Bm[1];
            return {
              value: Bm[0] ? Bm[1] : void 0,
              done: !0
            }
          }([Bm, Pm])
        }
      }
    }
    Object.create;

    function Pm(mm, Hm) {
      var Um = "function" === typeof Symbol && mm[Symbol.iterator];
      if (!Um) return mm;
      var dm, xm, Am = Um.call(mm),
        Dm = [];
      try {
        for (;
          (void 0 === Hm || Hm-- > 0) && !(dm = Am.next()).done;) Dm.push(dm.value)
      } catch (Bm) {
        xm = {
          error: Bm
        }
      } finally {
        try {
          dm && !dm.done && (Um = Am.return) && Um.call(Am)
        } finally {
          if (xm) throw xm.error
        }
      }
      return Dm
    }

    function Lm(mm, Hm, Um) {
      if (Um || 2 === arguments.length)
        for (var dm, xm = 0, Am = Hm.length; xm < Am; xm++) !dm && xm in Hm || (dm || (dm = Array.prototype.slice.call(Hm, 0, xm)), dm[xm] = Hm[xm]);
      return mm.concat(dm || Array.prototype.slice.call(Hm))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Fm = new Map([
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
      ["BB", "application/vnd.ms-outlook"]
    ]);

    function hm(mm, Hm) {
      var Um = function(mm) {
        var Hm = mm.name;
        if (Hm && -1 !== Hm.lastIndexOf(".") && !mm.type) {
          var Um = Hm.split(".").pop().toLowerCase(),
            dm = Fm.get(Um);
          dm && Object.defineProperty(mm, "type", {
            value: dm,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return mm
      }(mm);
      if ("string" !== typeof Um.path) {
        var dm = mm.webkitRelativePath;
        Object.defineProperty(Um, "path", {
          value: "string" === typeof Hm ? Hm : "string" === typeof dm && dm.length > 0 ? dm : mm.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Um
    }
    var bm = [".DS_Store", "Thumbs.db"];

    function am(mm) {
      return "object" === typeof mm && null !== mm
    }

    function km(mm) {
      return Nm(mm.target.files).map((function(mm) {
        return hm(mm)
      }))
    }

    function Rm(mm) {
      return Dm(this, void 0, void 0, (function() {
        return Bm(this, (function(Hm) {
          switch (Hm.label) {
            case 0:
              return [4, Promise.all(mm.map((function(mm) {
                return mm.getFile()
              })))];
            case 1:
              return [2, Hm.sent().map((function(mm) {
                return hm(mm)
              }))]
          }
        }))
      }))
    }

    function lm(mm, Hm) {
      return Dm(this, void 0, void 0, (function() {
        var Um;
        return Bm(this, (function(dm) {
          switch (dm.label) {
            case 0:
              return mm.items ? (Um = Nm(mm.items).filter((function(mm) {
                return "file" === mm.kind
              })), "drop" !== Hm ? [2, Um] : [4, Promise.all(Um.map(sm))]) : [3, 2];
            case 1:
              return [2, Im(pm(dm.sent()))];
            case 2:
              return [2, Im(Nm(mm.files).map((function(mm) {
                return hm(mm)
              })))]
          }
        }))
      }))
    }

    function Im(mm) {
      return mm.filter((function(mm) {
        return -1 === bm.indexOf(mm.name)
      }))
    }

    function Nm(mm) {
      if (null === mm) return [];
      for (var Hm = [], Um = 0; Um < mm.length; Um++) {
        var dm = mm[Um];
        Hm.push(dm)
      }
      return Hm
    }

    function sm(mm) {
      if ("function" !== typeof mm.webkitGetAsEntry) return Mm(mm);
      var Hm = mm.webkitGetAsEntry();
      return Hm && Hm.isDirectory ? Qm(Hm) : Mm(mm)
    }

    function pm(mm) {
      return mm.reduce((function(mm, Hm) {
        return Lm(Lm([], Pm(mm), !1), Pm(Array.isArray(Hm) ? pm(Hm) : [Hm]), !1)
      }), [])
    }

    function Mm(mm) {
      var Hm = mm.getAsFile();
      if (!Hm) return Promise.reject("".concat(mm, " is not a File"));
      var Um = hm(Hm);
      return Promise.resolve(Um)
    }

    function Km(mm) {
      return Dm(this, void 0, void 0, (function() {
        return Bm(this, (function(Hm) {
          return [2, mm.isDirectory ? Qm(mm) : qm(mm)]
        }))
      }))
    }

    function Qm(mm) {
      var Hm = mm.createReader();
      return new Promise((function(mm, Um) {
        var dm = [];
        ! function xm() {
          var Am = this;
          Hm.readEntries((function(Hm) {
            return Dm(Am, void 0, void 0, (function() {
              var Am, Dm, Pm;
              return Bm(this, (function(Bm) {
                switch (Bm.label) {
                  case 0:
                    if (Hm.length) return [3, 5];
                    Bm.label = 1;
                  case 1:
                    return Bm.trys.push([1, 3, , 4]), [4, Promise.all(dm)];
                  case 2:
                    return Am = Bm.sent(), mm(Am), [3, 4];
                  case 3:
                    return Dm = Bm.sent(), Um(Dm), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Pm = Promise.all(Hm.map(Km)), dm.push(Pm), xm(), Bm.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(mm) {
            Um(mm)
          }))
        }()
      }))
    }

    function qm(mm) {
      return Dm(this, void 0, void 0, (function() {
        return Bm(this, (function(Hm) {
          return [2, new Promise((function(Hm, Um) {
            mm.file((function(Um) {
              var dm = hm(Um, mm.fullPath);
              Hm(dm)
            }), (function(mm) {
              Um(mm)
            }))
          }))]
        }))
      }))
    }
    var cm = Um(8796);

    function Xm(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return om(mm)
      }(mm) || function(mm) {
        if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || nm(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tm(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function jm(mm) {
      for (var Hm = 1; Hm < arguments.length; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? tm(Object(Um), !0).forEach((function(Hm) {
          Zm(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : tm(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }

    function Zm(mm, Hm, Um) {
      return Hm in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function Cm(mm, Hm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, Hm) {
        var Um = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null == Um) return;
        var dm, xm, Am = [],
          Dm = !0,
          Bm = !1;
        try {
          for (Um = Um.call(mm); !(Dm = (dm = Um.next()).done) && (Am.push(dm.value), !Hm || Am.length !== Hm); Dm = !0);
        } catch (Pm) {
          Bm = !0, xm = Pm
        } finally {
          try {
            Dm || null == Um.return || Um.return()
          } finally {
            if (Bm) throw xm
          }
        }
        return Am
      }(mm, Hm) || nm(mm, Hm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nm(mm, Hm) {
      if (mm) {
        if ("string" === typeof mm) return om(mm, Hm);
        var Um = Object.prototype.toString.call(mm).slice(8, -1);
        return "Object" === Um && mm.constructor && (Um = mm.constructor.name), "Map" === Um || "Set" === Um ? Array.from(mm) : "Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um) ? om(mm, Hm) : void 0
      }
    }

    function om(mm, Hm) {
      (null == Hm || Hm > mm.length) && (Hm = mm.length);
      for (var Um = 0, dm = new Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
      return dm
    }
    var zm = "file-invalid-type",
      Jm = "file-too-large",
      um = "file-too-small",
      Tm = "too-many-files",
      em = function(mm) {
        mm = Array.isArray(mm) && 1 === mm.length ? mm[0] : mm;
        var Hm = Array.isArray(mm) ? "one of ".concat(mm.join(", ")) : mm;
        return {
          code: zm,
          message: "File type must be ".concat(Hm)
        }
      },
      Sm = function(mm) {
        return {
          code: Jm,
          message: "File is larger than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
        }
      },
      rm = function(mm) {
        return {
          code: um,
          message: "File is smaller than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
        }
      },
      gm = {
        code: Tm,
        message: "Too many files"
      };

    function ym(mm, Hm) {
      var Um = "application/x-moz-file" === mm.type || (0, cm.e)(mm, Hm);
      return [Um, Um ? null : em(Hm)]
    }

    function Em(mm, Hm, Um) {
      if (Vm(mm.size))
        if (Vm(Hm) && Vm(Um)) {
          if (mm.size > Um) return [!1, Sm(Um)];
          if (mm.size < Hm) return [!1, rm(Hm)]
        } else {
          if (Vm(Hm) && mm.size < Hm) return [!1, rm(Hm)];
          if (Vm(Um) && mm.size > Um) return [!1, Sm(Um)]
        } return [!0, null]
    }

    function Vm(mm) {
      return void 0 !== mm && null !== mm
    }

    function Wm(mm) {
      return "function" === typeof mm.isPropagationStopped ? mm.isPropagationStopped() : "undefined" !== typeof mm.cancelBubble && mm.cancelBubble
    }

    function Om(mm) {
      return mm.dataTransfer ? Array.prototype.some.call(mm.dataTransfer.types, (function(mm) {
        return "Files" === mm || "application/x-moz-file" === mm
      })) : !!mm.target && !!mm.target.files
    }

    function fm(mm) {
      mm.preventDefault()
    }

    function Gm() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      return function(mm) {
        for (var Um = arguments.length, dm = new Array(Um > 1 ? Um - 1 : 0), xm = 1; xm < Um; xm++) dm[xm - 1] = arguments[xm];
        return Hm.some((function(Hm) {
          return !Wm(mm) && Hm && Hm.apply(void 0, [mm].concat(dm)), Wm(mm)
        }))
      }
    }

    function wm(mm) {
      return "audio/*" === mm || "video/*" === mm || "image/*" === mm || "text/*" === mm || /\w+\/[-+.\w]+/g.test(mm)
    }

    function Ym(mm) {
      return /^.*\.[\w]+$/.test(mm)
    }
    var im = ["children"],
      mH = ["open"],
      HH = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      UH = ["refKey", "onChange", "onClick"];

    function dH(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return DH(mm)
      }(mm) || function(mm) {
        if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || AH(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xH(mm, Hm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, Hm) {
        var Um = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null == Um) return;
        var dm, xm, Am = [],
          Dm = !0,
          Bm = !1;
        try {
          for (Um = Um.call(mm); !(Dm = (dm = Um.next()).done) && (Am.push(dm.value), !Hm || Am.length !== Hm); Dm = !0);
        } catch (Pm) {
          Bm = !0, xm = Pm
        } finally {
          try {
            Dm || null == Um.return || Um.return()
          } finally {
            if (Bm) throw xm
          }
        }
        return Am
      }(mm, Hm) || AH(mm, Hm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AH(mm, Hm) {
      if (mm) {
        if ("string" === typeof mm) return DH(mm, Hm);
        var Um = Object.prototype.toString.call(mm).slice(8, -1);
        return "Object" === Um && mm.constructor && (Um = mm.constructor.name), "Map" === Um || "Set" === Um ? Array.from(mm) : "Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um) ? DH(mm, Hm) : void 0
      }
    }

    function DH(mm, Hm) {
      (null == Hm || Hm > mm.length) && (Hm = mm.length);
      for (var Um = 0, dm = new Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
      return dm
    }

    function BH(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function PH(mm) {
      for (var Hm = 1; Hm < arguments.length; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? BH(Object(Um), !0).forEach((function(Hm) {
          LH(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : BH(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }

    function LH(mm, Hm, Um) {
      return Hm in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function FH(mm, Hm) {
      if (null == mm) return {};
      var Um, dm, xm = function(mm, Hm) {
        if (null == mm) return {};
        var Um, dm, xm = {},
          Am = Object.keys(mm);
        for (dm = 0; dm < Am.length; dm++) Um = Am[dm], Hm.indexOf(Um) >= 0 || (xm[Um] = mm[Um]);
        return xm
      }(mm, Hm);
      if (Object.getOwnPropertySymbols) {
        var Am = Object.getOwnPropertySymbols(mm);
        for (dm = 0; dm < Am.length; dm++) Um = Am[dm], Hm.indexOf(Um) >= 0 || Object.prototype.propertyIsEnumerable.call(mm, Um) && (xm[Um] = mm[Um])
      }
      return xm
    }
    var hH = (0, dm.forwardRef)((function(mm, Hm) {
      var Um = mm.children,
        xm = kH(FH(mm, im)),
        Am = xm.open,
        Dm = FH(xm, mH);
      return (0, dm.useImperativeHandle)(Hm, (function() {
        return {
          open: Am
        }
      }), [Am]), dm.createElement(dm.Fragment, null, Um(PH(PH({}, Dm), {}, {
        open: Am
      })))
    }));
    hH.displayName = "Dropzone";
    var bH = {
      disabled: !1,
      getFilesFromEvent: function(mm) {
        return Dm(this, void 0, void 0, (function() {
          return Bm(this, (function(Hm) {
            return am(mm) && am(mm.dataTransfer) ? [2, lm(mm.dataTransfer, mm.type)] : function(mm) {
              return am(mm) && am(mm.target)
            }(mm) ? [2, km(mm)] : Array.isArray(mm) && mm.every((function(mm) {
              return "getFile" in mm && "function" === typeof mm.getFile
            })) ? [2, Rm(mm)] : [2, []]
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
    hH.defaultProps = bH, hH.propTypes = {
      children: Am().func,
      accept: Am().objectOf(Am().arrayOf(Am().string)),
      multiple: Am().bool,
      preventDropOnDocument: Am().bool,
      noClick: Am().bool,
      noKeyboard: Am().bool,
      noDrag: Am().bool,
      noDragEventsBubbling: Am().bool,
      minSize: Am().number,
      maxSize: Am().number,
      maxFiles: Am().number,
      disabled: Am().bool,
      getFilesFromEvent: Am().func,
      onFileDialogCancel: Am().func,
      onFileDialogOpen: Am().func,
      useFsAccessApi: Am().bool,
      autoFocus: Am().bool,
      onDragEnter: Am().func,
      onDragLeave: Am().func,
      onDragOver: Am().func,
      onDrop: Am().func,
      onDropAccepted: Am().func,
      onDropRejected: Am().func,
      onError: Am().func,
      validator: Am().func
    };
    var aH = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function kH() {
      var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Hm = PH(PH({}, bH), mm),
        Um = Hm.accept,
        xm = Hm.disabled,
        Am = Hm.getFilesFromEvent,
        Dm = Hm.maxSize,
        Bm = Hm.minSize,
        Pm = Hm.multiple,
        Lm = Hm.maxFiles,
        Fm = Hm.onDragEnter,
        hm = Hm.onDragLeave,
        bm = Hm.onDragOver,
        am = Hm.onDrop,
        km = Hm.onDropAccepted,
        Rm = Hm.onDropRejected,
        lm = Hm.onFileDialogCancel,
        Im = Hm.onFileDialogOpen,
        Nm = Hm.useFsAccessApi,
        sm = Hm.autoFocus,
        pm = Hm.preventDropOnDocument,
        Mm = Hm.noClick,
        Km = Hm.noKeyboard,
        Qm = Hm.noDrag,
        qm = Hm.noDragEventsBubbling,
        cm = Hm.onError,
        tm = Hm.validator,
        nm = (0, dm.useMemo)((function() {
          return function(mm) {
            if (Vm(mm)) return Object.entries(mm).reduce((function(mm, Hm) {
              var Um = Cm(Hm, 2),
                dm = Um[0],
                xm = Um[1];
              return [].concat(Xm(mm), [dm], Xm(xm))
            }), []).filter((function(mm) {
              return wm(mm) || Ym(mm)
            })).join(",")
          }(Um)
        }), [Um]),
        om = (0, dm.useMemo)((function() {
          return function(mm) {
            return Vm(mm) ? [{
              description: "Files",
              accept: Object.entries(mm).filter((function(mm) {
                var Hm = Cm(mm, 2),
                  Um = Hm[0],
                  dm = Hm[1],
                  xm = !0;
                return wm(Um) || (console.warn('Skipped "'.concat(Um, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), xm = !1), Array.isArray(dm) && dm.every(Ym) || (console.warn('Skipped "'.concat(Um, '" because an invalid file extension was provided.')), xm = !1), xm
              })).reduce((function(mm, Hm) {
                var Um = Cm(Hm, 2),
                  dm = Um[0],
                  xm = Um[1];
                return jm(jm({}, mm), {}, Zm({}, dm, xm))
              }), {})
            }] : mm
          }(Um)
        }), [Um]),
        zm = (0, dm.useMemo)((function() {
          return "function" === typeof Im ? Im : lH
        }), [Im]),
        Jm = (0, dm.useMemo)((function() {
          return "function" === typeof lm ? lm : lH
        }), [lm]),
        um = (0, dm.useRef)(null),
        Tm = (0, dm.useRef)(null),
        em = xH((0, dm.useReducer)(RH, aH), 2),
        Sm = em[0],
        rm = em[1],
        im = Sm.isFocused,
        mH = Sm.isFileDialogActive,
        AH = (0, dm.useRef)("undefined" !== typeof window && window.isSecureContext && Nm && "showOpenFilePicker" in window),
        DH = function() {
          !AH.current && mH && setTimeout((function() {
            Tm.current && (Tm.current.files.length || (rm({
              type: "closeDialog"
            }), Jm()))
          }), 300)
        };
      (0, dm.useEffect)((function() {
        return window.addEventListener("focus", DH, !1),
          function() {
            window.removeEventListener("focus", DH, !1)
          }
      }), [Tm, mH, Jm, AH]);
      var BH = (0, dm.useRef)([]),
        hH = function(mm) {
          um.current && um.current.contains(mm.target) || (mm.preventDefault(), BH.current = [])
        };
      (0, dm.useEffect)((function() {
        return pm && (document.addEventListener("dragover", fm, !1), document.addEventListener("drop", hH, !1)),
          function() {
            pm && (document.removeEventListener("dragover", fm), document.removeEventListener("drop", hH))
          }
      }), [um, pm]), (0, dm.useEffect)((function() {
        return !xm && sm && um.current && um.current.focus(),
          function() {}
      }), [um, sm, xm]);
      var kH = (0, dm.useCallback)((function(mm) {
          cm ? cm(mm) : console.error(mm)
        }), [cm]),
        IH = (0, dm.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), ZH(mm), BH.current = [].concat(dH(BH.current), [mm.target]), Om(mm) && Promise.resolve(Am(mm)).then((function(Hm) {
            if (!Wm(mm) || qm) {
              var Um = Hm.length,
                dm = Um > 0 && function(mm) {
                  var Hm = mm.files,
                    Um = mm.accept,
                    dm = mm.minSize,
                    xm = mm.maxSize,
                    Am = mm.multiple,
                    Dm = mm.maxFiles,
                    Bm = mm.validator;
                  return !(!Am && Hm.length > 1 || Am && Dm >= 1 && Hm.length > Dm) && Hm.every((function(mm) {
                    var Hm = Cm(ym(mm, Um), 1)[0],
                      Am = Cm(Em(mm, dm, xm), 1)[0],
                      Dm = Bm ? Bm(mm) : null;
                    return Hm && Am && !Dm
                  }))
                }({
                  files: Hm,
                  accept: nm,
                  minSize: Bm,
                  maxSize: Dm,
                  multiple: Pm,
                  maxFiles: Lm,
                  validator: tm
                });
              rm({
                isDragAccept: dm,
                isDragReject: Um > 0 && !dm,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Fm && Fm(mm)
            }
          })).catch((function(mm) {
            return kH(mm)
          }))
        }), [Am, Fm, kH, qm, nm, Bm, Dm, Pm, Lm, tm]),
        NH = (0, dm.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), ZH(mm);
          var Hm = Om(mm);
          if (Hm && mm.dataTransfer) try {
            mm.dataTransfer.dropEffect = "copy"
          } catch (Um) {}
          return Hm && bm && bm(mm), !1
        }), [bm, qm]),
        sH = (0, dm.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), ZH(mm);
          var Hm = BH.current.filter((function(mm) {
              return um.current && um.current.contains(mm)
            })),
            Um = Hm.indexOf(mm.target); - 1 !== Um && Hm.splice(Um, 1), BH.current = Hm, Hm.length > 0 || (rm({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Om(mm) && hm && hm(mm))
        }), [um, hm, qm]),
        pH = (0, dm.useCallback)((function(mm, Hm) {
          var Um = [],
            dm = [];
          mm.forEach((function(mm) {
            var Hm = xH(ym(mm, nm), 2),
              xm = Hm[0],
              Am = Hm[1],
              Pm = xH(Em(mm, Bm, Dm), 2),
              Lm = Pm[0],
              Fm = Pm[1],
              hm = tm ? tm(mm) : null;
            if (xm && Lm && !hm) Um.push(mm);
            else {
              var bm = [Am, Fm];
              hm && (bm = bm.concat(hm)), dm.push({
                file: mm,
                errors: bm.filter((function(mm) {
                  return mm
                }))
              })
            }
          })), (!Pm && Um.length > 1 || Pm && Lm >= 1 && Um.length > Lm) && (Um.forEach((function(mm) {
            dm.push({
              file: mm,
              errors: [gm]
            })
          })), Um.splice(0)), rm({
            acceptedFiles: Um,
            fileRejections: dm,
            type: "setFiles"
          }), am && am(Um, dm, Hm), dm.length > 0 && Rm && Rm(dm, Hm), Um.length > 0 && km && km(Um, Hm)
        }), [rm, Pm, nm, Bm, Dm, Lm, am, km, Rm, tm]),
        MH = (0, dm.useCallback)((function(mm) {
          mm.preventDefault(), mm.persist(), ZH(mm), BH.current = [], Om(mm) && Promise.resolve(Am(mm)).then((function(Hm) {
            Wm(mm) && !qm || pH(Hm, mm)
          })).catch((function(mm) {
            return kH(mm)
          })), rm({
            type: "reset"
          })
        }), [Am, pH, kH, qm]),
        KH = (0, dm.useCallback)((function() {
          if (AH.current) {
            rm({
              type: "openDialog"
            }), zm();
            var mm = {
              multiple: Pm,
              types: om
            };
            window.showOpenFilePicker(mm).then((function(mm) {
              return Am(mm)
            })).then((function(mm) {
              pH(mm, null), rm({
                type: "closeDialog"
              })
            })).catch((function(mm) {
              var Hm;
              (Hm = mm) instanceof DOMException && ("AbortError" === Hm.name || Hm.code === Hm.ABORT_ERR) ? (Jm(mm), rm({
                type: "closeDialog"
              })) : ! function(mm) {
                return mm instanceof DOMException && ("SecurityError" === mm.name || mm.code === mm.SECURITY_ERR)
              }(mm) ? kH(mm) : (AH.current = !1, Tm.current ? (Tm.current.value = null, Tm.current.click()) : kH(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Tm.current && (rm({
            type: "openDialog"
          }), zm(), Tm.current.value = null, Tm.current.click())
        }), [rm, zm, Jm, Nm, pH, kH, om, Pm]),
        QH = (0, dm.useCallback)((function(mm) {
          um.current && um.current.isEqualNode(mm.target) && (" " !== mm.key && "Enter" !== mm.key && 32 !== mm.keyCode && 13 !== mm.keyCode || (mm.preventDefault(), KH()))
        }), [um, KH]),
        qH = (0, dm.useCallback)((function() {
          rm({
            type: "focus"
          })
        }), []),
        cH = (0, dm.useCallback)((function() {
          rm({
            type: "blur"
          })
        }), []),
        vH = (0, dm.useCallback)((function() {
          Mm || (! function() {
            var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(mm) {
              return -1 !== mm.indexOf("MSIE") || -1 !== mm.indexOf("Trident/")
            }(mm) || function(mm) {
              return -1 !== mm.indexOf("Edge/")
            }(mm)
          }() ? KH() : setTimeout(KH, 0))
        }), [Mm, KH]),
        XH = function(mm) {
          return xm ? null : mm
        },
        tH = function(mm) {
          return Km ? null : XH(mm)
        },
        jH = function(mm) {
          return Qm ? null : XH(mm)
        },
        ZH = function(mm) {
          qm && mm.stopPropagation()
        },
        CH = (0, dm.useMemo)((function() {
          return function() {
            var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Hm = mm.refKey,
              Um = void 0 === Hm ? "ref" : Hm,
              dm = mm.role,
              Am = mm.onKeyDown,
              Dm = mm.onFocus,
              Bm = mm.onBlur,
              Pm = mm.onClick,
              Lm = mm.onDragEnter,
              Fm = mm.onDragOver,
              hm = mm.onDragLeave,
              bm = mm.onDrop,
              am = FH(mm, HH);
            return PH(PH(LH({
              onKeyDown: tH(Gm(Am, QH)),
              onFocus: tH(Gm(Dm, qH)),
              onBlur: tH(Gm(Bm, cH)),
              onClick: XH(Gm(Pm, vH)),
              onDragEnter: jH(Gm(Lm, IH)),
              onDragOver: jH(Gm(Fm, NH)),
              onDragLeave: jH(Gm(hm, sH)),
              onDrop: jH(Gm(bm, MH)),
              role: "string" === typeof dm && "" !== dm ? dm : "presentation"
            }, Um, um), xm || Km ? {} : {
              tabIndex: 0
            }), am)
          }
        }), [um, QH, qH, cH, vH, IH, NH, sH, MH, Km, Qm, xm]),
        nH = (0, dm.useCallback)((function(mm) {
          mm.stopPropagation()
        }), []),
        oH = (0, dm.useMemo)((function() {
          return function() {
            var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Hm = mm.refKey,
              Um = void 0 === Hm ? "ref" : Hm,
              dm = mm.onChange,
              xm = mm.onClick,
              Am = FH(mm, UH);
            return PH(PH({}, LH({
              accept: nm,
              multiple: Pm,
              type: "file",
              style: {
                display: "none"
              },
              onChange: XH(Gm(dm, MH)),
              onClick: XH(Gm(xm, nH)),
              tabIndex: -1
            }, Um, Tm)), Am)
          }
        }), [Tm, Um, Pm, MH, xm]);
      return PH(PH({}, Sm), {}, {
        isFocused: im && !xm,
        getRootProps: CH,
        getInputProps: oH,
        rootRef: um,
        inputRef: Tm,
        open: XH(KH)
      })
    }

    function RH(mm, Hm) {
      switch (Hm.type) {
        case "focus":
          return PH(PH({}, mm), {}, {
            isFocused: !0
          });
        case "blur":
          return PH(PH({}, mm), {}, {
            isFocused: !1
          });
        case "openDialog":
          return PH(PH({}, aH), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return PH(PH({}, mm), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return PH(PH({}, mm), {}, {
            isDragActive: Hm.isDragActive,
            isDragAccept: Hm.isDragAccept,
            isDragReject: Hm.isDragReject
          });
        case "setFiles":
          return PH(PH({}, mm), {}, {
            acceptedFiles: Hm.acceptedFiles,
            fileRejections: Hm.fileRejections
          });
        case "reset":
          return PH({}, aH);
        default:
          return mm
      }
    }

    function lH() {}
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);