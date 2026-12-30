export const id = 155;
export const ids = [155];
export const modules = {
  8720: (ww, dw) => {
    dw.b = function(ww, dw) {
      if (ww && dw) {
        var xw = Array.isArray(dw) ? dw : dw.split(","),
          sw = ww.name || "",
          Kw = (ww.type || "").toLowerCase(),
          ow = Kw.replace(/\/.*$/, "");
        return xw.some((function(ww) {
          var dw = ww.trim().toLowerCase();
          return "." === dw.charAt(0) ? sw.toLowerCase().endsWith(dw) : dw.endsWith("/*") ? ow === dw.replace(/\/.*$/, "") : Kw === dw
        }))
      }
      return !0
    }
  },
  8704: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dd
    });
    var sw = xw(66),
      Kw = xw(8708),
      ow = xw.n(Kw);

    function vw(ww, dw, xw, sw) {
      return new(xw || (xw = Promise))((function(Kw, ow) {
        function vw(ww) {
          try {
            Ww(sw.next(ww))
          } catch (dw) {
            ow(dw)
          }
        }

        function Ow(ww) {
          try {
            Ww(sw.throw(ww))
          } catch (dw) {
            ow(dw)
          }
        }

        function Ww(ww) {
          var dw;
          ww.done ? Kw(ww.value) : (dw = ww.value, dw instanceof xw ? dw : new xw((function(ww) {
            ww(dw)
          }))).then(vw, Ow)
        }
        Ww((sw = sw.apply(ww, dw || [])).next())
      }))
    }

    function Ow(ww, dw) {
      var xw, sw, Kw, ow, vw = {
        label: 0,
        sent: function() {
          if (1 & Kw[0]) throw Kw[1];
          return Kw[1]
        },
        trys: [],
        ops: []
      };
      return ow = {
        next: Ow(0),
        throw: Ow(1),
        return: Ow(2)
      }, "function" === typeof Symbol && (ow[Symbol.iterator] = function() {
        return this
      }), ow;

      function Ow(Ow) {
        return function(Ww) {
          return function(Ow) {
            if (xw) throw new TypeError("Generator is already executing.");
            for (; ow && (ow = 0, Ow[0] && (vw = 0)), vw;) try {
              if (xw = 1, sw && (Kw = 2 & Ow[0] ? sw.return : Ow[0] ? sw.throw || ((Kw = sw.return) && Kw.call(sw), 0) : sw.next) && !(Kw = Kw.call(sw, Ow[1])).done) return Kw;
              switch (sw = 0, Kw && (Ow = [2 & Ow[0], Kw.value]), Ow[0]) {
                case 0:
                case 1:
                  Kw = Ow;
                  break;
                case 4:
                  return vw.label++, {
                    value: Ow[1],
                    done: !1
                  };
                case 5:
                  vw.label++, sw = Ow[1], Ow = [0];
                  continue;
                case 7:
                  Ow = vw.ops.pop(), vw.trys.pop();
                  continue;
                default:
                  if (!(Kw = (Kw = vw.trys).length > 0 && Kw[Kw.length - 1]) && (6 === Ow[0] || 2 === Ow[0])) {
                    vw = 0;
                    continue
                  }
                  if (3 === Ow[0] && (!Kw || Ow[1] > Kw[0] && Ow[1] < Kw[3])) {
                    vw.label = Ow[1];
                    break
                  }
                  if (6 === Ow[0] && vw.label < Kw[1]) {
                    vw.label = Kw[1], Kw = Ow;
                    break
                  }
                  if (Kw && vw.label < Kw[2]) {
                    vw.label = Kw[2], vw.ops.push(Ow);
                    break
                  }
                  Kw[2] && vw.ops.pop(), vw.trys.pop();
                  continue
              }
              Ow = dw.call(ww, vw)
            } catch (Ww) {
              Ow = [6, Ww], sw = 0
            } finally {
              xw = Kw = 0
            }
            if (5 & Ow[0]) throw Ow[1];
            return {
              value: Ow[0] ? Ow[1] : void 0,
              done: !0
            }
          }([Ow, Ww])
        }
      }
    }
    Object.create;

    function Ww(ww, dw) {
      var xw = "function" === typeof Symbol && ww[Symbol.iterator];
      if (!xw) return ww;
      var sw, Kw, ow = xw.call(ww),
        vw = [];
      try {
        for (;
          (void 0 === dw || dw-- > 0) && !(sw = ow.next()).done;) vw.push(sw.value)
      } catch (Ow) {
        Kw = {
          error: Ow
        }
      } finally {
        try {
          sw && !sw.done && (xw = ow.return) && xw.call(ow)
        } finally {
          if (Kw) throw Kw.error
        }
      }
      return vw
    }

    function Sw(ww, dw, xw) {
      if (xw || 2 === arguments.length)
        for (var sw, Kw = 0, ow = dw.length; Kw < ow; Kw++) !sw && Kw in dw || (sw || (sw = Array.prototype.slice.call(dw, 0, Kw)), sw[Kw] = dw[Kw]);
      return ww.concat(sw || Array.prototype.slice.call(dw))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Cw = new Map([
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
      ["yO", "application/vnd.ms-outlook"]
    ]);

    function Hw(ww, dw) {
      var xw = function(ww) {
        var dw = ww.name;
        if (dw && -1 !== dw.lastIndexOf(".") && !ww.type) {
          var xw = dw.split(".").pop().toLowerCase(),
            sw = Cw.get(xw);
          sw && Object.defineProperty(ww, "type", {
            value: sw,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ww
      }(ww);
      if ("string" !== typeof xw.path) {
        var sw = ww.webkitRelativePath;
        Object.defineProperty(xw, "path", {
          value: "string" === typeof dw ? dw : "string" === typeof sw && sw.length > 0 ? sw : ww.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return xw
    }
    var bw = [".DS_Store", "Thumbs.db"];

    function mw(ww) {
      return "object" === typeof ww && null !== ww
    }

    function Dw(ww) {
      return nw(ww.target.files).map((function(ww) {
        return Hw(ww)
      }))
    }

    function Yw(ww) {
      return vw(this, void 0, void 0, (function() {
        return Ow(this, (function(dw) {
          switch (dw.label) {
            case 0:
              return [4, Promise.all(ww.map((function(ww) {
                return ww.getFile()
              })))];
            case 1:
              return [2, dw.sent().map((function(ww) {
                return Hw(ww)
              }))]
          }
        }))
      }))
    }

    function tw(ww, dw) {
      return vw(this, void 0, void 0, (function() {
        var xw;
        return Ow(this, (function(sw) {
          switch (sw.label) {
            case 0:
              return ww.items ? (xw = nw(ww.items).filter((function(ww) {
                return "file" === ww.kind
              })), "drop" !== dw ? [2, xw] : [4, Promise.all(xw.map(Vw))]) : [3, 2];
            case 1:
              return [2, Mw(Iw(sw.sent()))];
            case 2:
              return [2, Mw(nw(ww.files).map((function(ww) {
                return Hw(ww)
              })))]
          }
        }))
      }))
    }

    function Mw(ww) {
      return ww.filter((function(ww) {
        return -1 === bw.indexOf(ww.name)
      }))
    }

    function nw(ww) {
      if (null === ww) return [];
      for (var dw = [], xw = 0; xw < ww.length; xw++) {
        var sw = ww[xw];
        dw.push(sw)
      }
      return dw
    }

    function Vw(ww) {
      if ("function" !== typeof ww.webkitGetAsEntry) return Nw(ww);
      var dw = ww.webkitGetAsEntry();
      return dw && dw.isDirectory ? yw(dw) : Nw(ww)
    }

    function Iw(ww) {
      return ww.reduce((function(ww, dw) {
        return Sw(Sw([], Ww(ww), !1), Ww(Array.isArray(dw) ? Iw(dw) : [dw]), !1)
      }), [])
    }

    function Nw(ww) {
      var dw = ww.getAsFile();
      if (!dw) return Promise.reject("".concat(ww, " is not a File"));
      var xw = Hw(dw);
      return Promise.resolve(xw)
    }

    function Pw(ww) {
      return vw(this, void 0, void 0, (function() {
        return Ow(this, (function(dw) {
          return [2, ww.isDirectory ? yw(ww) : Ew(ww)]
        }))
      }))
    }

    function yw(ww) {
      var dw = ww.createReader();
      return new Promise((function(ww, xw) {
        var sw = [];
        ! function Kw() {
          var ow = this;
          dw.readEntries((function(dw) {
            return vw(ow, void 0, void 0, (function() {
              var ow, vw, Ww;
              return Ow(this, (function(Ow) {
                switch (Ow.label) {
                  case 0:
                    if (dw.length) return [3, 5];
                    Ow.label = 1;
                  case 1:
                    return Ow.trys.push([1, 3, , 4]), [4, Promise.all(sw)];
                  case 2:
                    return ow = Ow.sent(), ww(ow), [3, 4];
                  case 3:
                    return vw = Ow.sent(), xw(vw), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Ww = Promise.all(dw.map(Pw)), sw.push(Ww), Kw(), Ow.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ww) {
            xw(ww)
          }))
        }()
      }))
    }

    function Ew(ww) {
      return vw(this, void 0, void 0, (function() {
        return Ow(this, (function(dw) {
          return [2, new Promise((function(dw, xw) {
            ww.file((function(xw) {
              var sw = Hw(xw, ww.fullPath);
              dw(sw)
            }), (function(ww) {
              xw(ww)
            }))
          }))]
        }))
      }))
    }
    var fw = xw(8720);

    function Jw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Aw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || aw(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Tw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? pw(Object(xw), !0).forEach((function(dw) {
          Uw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : pw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Uw(ww, dw, xw) {
      return dw in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function iw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null == xw) return;
        var sw, Kw, ow = [],
          vw = !0,
          Ow = !1;
        try {
          for (xw = xw.call(ww); !(vw = (sw = xw.next()).done) && (ow.push(sw.value), !dw || ow.length !== dw); vw = !0);
        } catch (Ww) {
          Ow = !0, Kw = Ww
        } finally {
          try {
            vw || null == xw.return || xw.return()
          } finally {
            if (Ow) throw Kw
          }
        }
        return ow
      }(ww, dw) || aw(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aw(ww, dw) {
      if (ww) {
        if ("string" === typeof ww) return Aw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? Aw(ww, dw) : void 0
      }
    }

    function Aw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    var jw = "file-invalid-type",
      hw = "file-too-large",
      qw = "file-too-small",
      uw = "too-many-files",
      rw = function(ww) {
        ww = Array.isArray(ww) && 1 === ww.length ? ww[0] : ww;
        var dw = Array.isArray(ww) ? "one of ".concat(ww.join(", ")) : ww;
        return {
          code: jw,
          message: "File type must be ".concat(dw)
        }
      },
      lw = function(ww) {
        return {
          code: hw,
          message: "File is larger than ".concat(ww, " ").concat(1 === ww ? "byte" : "bytes")
        }
      },
      kw = function(ww) {
        return {
          code: qw,
          message: "File is smaller than ".concat(ww, " ").concat(1 === ww ? "byte" : "bytes")
        }
      },
      Qw = {
        code: uw,
        message: "Too many files"
      };

    function Rw(ww, dw) {
      var xw = "application/x-moz-file" === ww.type || (0, fw.b)(ww, dw);
      return [xw, xw ? null : rw(dw)]
    }

    function zw(ww, dw, xw) {
      if (ew(ww.size))
        if (ew(dw) && ew(xw)) {
          if (ww.size > xw) return [!1, lw(xw)];
          if (ww.size < dw) return [!1, kw(dw)]
        } else {
          if (ew(dw) && ww.size < dw) return [!1, kw(dw)];
          if (ew(xw) && ww.size > xw) return [!1, lw(xw)]
        } return [!0, null]
    }

    function ew(ww) {
      return void 0 !== ww && null !== ww
    }

    function Gw(ww) {
      return "function" === typeof ww.isPropagationStopped ? ww.isPropagationStopped() : "undefined" !== typeof ww.cancelBubble && ww.cancelBubble
    }

    function Fw(ww) {
      return ww.dataTransfer ? Array.prototype.some.call(ww.dataTransfer.types, (function(ww) {
        return "Files" === ww || "application/x-moz-file" === ww
      })) : !!ww.target && !!ww.target.files
    }

    function Zw(ww) {
      ww.preventDefault()
    }

    function Xw() {
      for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
      return function(ww) {
        for (var xw = arguments.length, sw = new Array(xw > 1 ? xw - 1 : 0), Kw = 1; Kw < xw; Kw++) sw[Kw - 1] = arguments[Kw];
        return dw.some((function(dw) {
          return !Gw(ww) && dw && dw.apply(void 0, [ww].concat(sw)), Gw(ww)
        }))
      }
    }

    function Bw(ww) {
      return "audio/*" === ww || "video/*" === ww || "image/*" === ww || "text/*" === ww || /\w+\/[-+.\w]+/g.test(ww)
    }

    function Lw(ww) {
      return /^.*\.[\w]+$/.test(ww)
    }
    var gw = ["children"],
      wd = ["open"],
      dd = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      xd = ["refKey", "onChange", "onClick"];

    function sd(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return vd(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || od(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kd(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null == xw) return;
        var sw, Kw, ow = [],
          vw = !0,
          Ow = !1;
        try {
          for (xw = xw.call(ww); !(vw = (sw = xw.next()).done) && (ow.push(sw.value), !dw || ow.length !== dw); vw = !0);
        } catch (Ww) {
          Ow = !0, Kw = Ww
        } finally {
          try {
            vw || null == xw.return || xw.return()
          } finally {
            if (Ow) throw Kw
          }
        }
        return ow
      }(ww, dw) || od(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function od(ww, dw) {
      if (ww) {
        if ("string" === typeof ww) return vd(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? vd(ww, dw) : void 0
      }
    }

    function vd(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Od(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Wd(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Od(Object(xw), !0).forEach((function(dw) {
          Sd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Od(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Sd(ww, dw, xw) {
      return dw in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Cd(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw, sw, Kw = {},
          ow = Object.keys(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || (Kw[xw] = ww[xw]);
        return Kw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    var Hd = (0, sw.forwardRef)((function(ww, dw) {
      var xw = ww.children,
        Kw = Dd(Cd(ww, gw)),
        ow = Kw.open,
        vw = Cd(Kw, wd);
      return (0, sw.useImperativeHandle)(dw, (function() {
        return {
          open: ow
        }
      }), [ow]), sw.createElement(sw.Fragment, null, xw(Wd(Wd({}, vw), {}, {
        open: ow
      })))
    }));
    Hd.displayName = "Dropzone";
    var bd = {
      disabled: !1,
      getFilesFromEvent: function(ww) {
        return vw(this, void 0, void 0, (function() {
          return Ow(this, (function(dw) {
            return mw(ww) && mw(ww.dataTransfer) ? [2, tw(ww.dataTransfer, ww.type)] : function(ww) {
              return mw(ww) && mw(ww.target)
            }(ww) ? [2, Dw(ww)] : Array.isArray(ww) && ww.every((function(ww) {
              return "getFile" in ww && "function" === typeof ww.getFile
            })) ? [2, Yw(ww)] : [2, []]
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
    Hd.defaultProps = bd, Hd.propTypes = {
      children: ow().func,
      accept: ow().objectOf(ow().arrayOf(ow().string)),
      multiple: ow().bool,
      preventDropOnDocument: ow().bool,
      noClick: ow().bool,
      noKeyboard: ow().bool,
      noDrag: ow().bool,
      noDragEventsBubbling: ow().bool,
      minSize: ow().number,
      maxSize: ow().number,
      maxFiles: ow().number,
      disabled: ow().bool,
      getFilesFromEvent: ow().func,
      onFileDialogCancel: ow().func,
      onFileDialogOpen: ow().func,
      useFsAccessApi: ow().bool,
      autoFocus: ow().bool,
      onDragEnter: ow().func,
      onDragLeave: ow().func,
      onDragOver: ow().func,
      onDrop: ow().func,
      onDropAccepted: ow().func,
      onDropRejected: ow().func,
      onError: ow().func,
      validator: ow().func
    };
    var md = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Dd() {
      var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        dw = Wd(Wd({}, bd), ww),
        xw = dw.accept,
        Kw = dw.disabled,
        ow = dw.getFilesFromEvent,
        vw = dw.maxSize,
        Ow = dw.minSize,
        Ww = dw.multiple,
        Sw = dw.maxFiles,
        Cw = dw.onDragEnter,
        Hw = dw.onDragLeave,
        bw = dw.onDragOver,
        mw = dw.onDrop,
        Dw = dw.onDropAccepted,
        Yw = dw.onDropRejected,
        tw = dw.onFileDialogCancel,
        Mw = dw.onFileDialogOpen,
        nw = dw.useFsAccessApi,
        Vw = dw.autoFocus,
        Iw = dw.preventDropOnDocument,
        Nw = dw.noClick,
        Pw = dw.noKeyboard,
        yw = dw.noDrag,
        Ew = dw.noDragEventsBubbling,
        fw = dw.onError,
        pw = dw.validator,
        aw = (0, sw.useMemo)((function() {
          return function(ww) {
            if (ew(ww)) return Object.entries(ww).reduce((function(ww, dw) {
              var xw = iw(dw, 2),
                sw = xw[0],
                Kw = xw[1];
              return [].concat(Jw(ww), [sw], Jw(Kw))
            }), []).filter((function(ww) {
              return Bw(ww) || Lw(ww)
            })).join(",")
          }(xw)
        }), [xw]),
        Aw = (0, sw.useMemo)((function() {
          return function(ww) {
            return ew(ww) ? [{
              description: "Files",
              accept: Object.entries(ww).filter((function(ww) {
                var dw = iw(ww, 2),
                  xw = dw[0],
                  sw = dw[1],
                  Kw = !0;
                return Bw(xw) || (console.warn('Skipped "'.concat(xw, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Kw = !1), Array.isArray(sw) && sw.every(Lw) || (console.warn('Skipped "'.concat(xw, '" because an invalid file extension was provided.')), Kw = !1), Kw
              })).reduce((function(ww, dw) {
                var xw = iw(dw, 2),
                  sw = xw[0],
                  Kw = xw[1];
                return Tw(Tw({}, ww), {}, Uw({}, sw, Kw))
              }), {})
            }] : ww
          }(xw)
        }), [xw]),
        jw = (0, sw.useMemo)((function() {
          return "function" === typeof Mw ? Mw : td
        }), [Mw]),
        hw = (0, sw.useMemo)((function() {
          return "function" === typeof tw ? tw : td
        }), [tw]),
        qw = (0, sw.useRef)(null),
        uw = (0, sw.useRef)(null),
        rw = Kd((0, sw.useReducer)(Yd, md), 2),
        lw = rw[0],
        kw = rw[1],
        gw = lw.isFocused,
        wd = lw.isFileDialogActive,
        od = (0, sw.useRef)("undefined" !== typeof window && window.isSecureContext && nw && "showOpenFilePicker" in window),
        vd = function() {
          !od.current && wd && setTimeout((function() {
            uw.current && (uw.current.files.length || (kw({
              type: "closeDialog"
            }), hw()))
          }), 300)
        };
      (0, sw.useEffect)((function() {
        return window.addEventListener("focus", vd, !1),
          function() {
            window.removeEventListener("focus", vd, !1)
          }
      }), [uw, wd, hw, od]);
      var Od = (0, sw.useRef)([]),
        Hd = function(ww) {
          qw.current && qw.current.contains(ww.target) || (ww.preventDefault(), Od.current = [])
        };
      (0, sw.useEffect)((function() {
        return Iw && (document.addEventListener("dragover", Zw, !1), document.addEventListener("drop", Hd, !1)),
          function() {
            Iw && (document.removeEventListener("dragover", Zw), document.removeEventListener("drop", Hd))
          }
      }), [qw, Iw]), (0, sw.useEffect)((function() {
        return !Kw && Vw && qw.current && qw.current.focus(),
          function() {}
      }), [qw, Vw, Kw]);
      var Dd = (0, sw.useCallback)((function(ww) {
          fw ? fw(ww) : console.error(ww)
        }), [fw]),
        cd = (0, sw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), Ud(ww), Od.current = [].concat(sd(Od.current), [ww.target]), Fw(ww) && Promise.resolve(ow(ww)).then((function(dw) {
            if (!Gw(ww) || Ew) {
              var xw = dw.length,
                sw = xw > 0 && function(ww) {
                  var dw = ww.files,
                    xw = ww.accept,
                    sw = ww.minSize,
                    Kw = ww.maxSize,
                    ow = ww.multiple,
                    vw = ww.maxFiles,
                    Ow = ww.validator;
                  return !(!ow && dw.length > 1 || ow && vw >= 1 && dw.length > vw) && dw.every((function(ww) {
                    var dw = iw(Rw(ww, xw), 1)[0],
                      ow = iw(zw(ww, sw, Kw), 1)[0],
                      vw = Ow ? Ow(ww) : null;
                    return dw && ow && !vw
                  }))
                }({
                  files: dw,
                  accept: aw,
                  minSize: Ow,
                  maxSize: vw,
                  multiple: Ww,
                  maxFiles: Sw,
                  validator: pw
                });
              kw({
                isDragAccept: sw,
                isDragReject: xw > 0 && !sw,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Cw && Cw(ww)
            }
          })).catch((function(ww) {
            return Dd(ww)
          }))
        }), [ow, Cw, Dd, Ew, aw, Ow, vw, Ww, Sw, pw]),
        Md = (0, sw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), Ud(ww);
          var dw = Fw(ww);
          if (dw && ww.dataTransfer) try {
            ww.dataTransfer.dropEffect = "copy"
          } catch (xw) {}
          return dw && bw && bw(ww), !1
        }), [bw, Ew]),
        nd = (0, sw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), Ud(ww);
          var dw = Od.current.filter((function(ww) {
              return qw.current && qw.current.contains(ww)
            })),
            xw = dw.indexOf(ww.target); - 1 !== xw && dw.splice(xw, 1), Od.current = dw, dw.length > 0 || (kw({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Fw(ww) && Hw && Hw(ww))
        }), [qw, Hw, Ew]),
        Vd = (0, sw.useCallback)((function(ww, dw) {
          var xw = [],
            sw = [];
          ww.forEach((function(ww) {
            var dw = Kd(Rw(ww, aw), 2),
              Kw = dw[0],
              ow = dw[1],
              Ww = Kd(zw(ww, Ow, vw), 2),
              Sw = Ww[0],
              Cw = Ww[1],
              Hw = pw ? pw(ww) : null;
            if (Kw && Sw && !Hw) xw.push(ww);
            else {
              var bw = [ow, Cw];
              Hw && (bw = bw.concat(Hw)), sw.push({
                file: ww,
                errors: bw.filter((function(ww) {
                  return ww
                }))
              })
            }
          })), (!Ww && xw.length > 1 || Ww && Sw >= 1 && xw.length > Sw) && (xw.forEach((function(ww) {
            sw.push({
              file: ww,
              errors: [Qw]
            })
          })), xw.splice(0)), kw({
            acceptedFiles: xw,
            fileRejections: sw,
            type: "setFiles"
          }), mw && mw(xw, sw, dw), sw.length > 0 && Yw && Yw(sw, dw), xw.length > 0 && Dw && Dw(xw, dw)
        }), [kw, Ww, aw, Ow, vw, Sw, mw, Dw, Yw, pw]),
        Id = (0, sw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), Ud(ww), Od.current = [], Fw(ww) && Promise.resolve(ow(ww)).then((function(dw) {
            Gw(ww) && !Ew || Vd(dw, ww)
          })).catch((function(ww) {
            return Dd(ww)
          })), kw({
            type: "reset"
          })
        }), [ow, Vd, Dd, Ew]),
        Nd = (0, sw.useCallback)((function() {
          if (od.current) {
            kw({
              type: "openDialog"
            }), jw();
            var ww = {
              multiple: Ww,
              types: Aw
            };
            window.showOpenFilePicker(ww).then((function(ww) {
              return ow(ww)
            })).then((function(ww) {
              Vd(ww, null), kw({
                type: "closeDialog"
              })
            })).catch((function(ww) {
              var dw;
              (dw = ww) instanceof DOMException && ("AbortError" === dw.name || dw.code === dw.ABORT_ERR) ? (hw(ww), kw({
                type: "closeDialog"
              })) : ! function(ww) {
                return ww instanceof DOMException && ("SecurityError" === ww.name || ww.code === ww.SECURITY_ERR)
              }(ww) ? Dd(ww) : (od.current = !1, uw.current ? (uw.current.value = null, uw.current.click()) : Dd(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else uw.current && (kw({
            type: "openDialog"
          }), jw(), uw.current.value = null, uw.current.click())
        }), [kw, jw, hw, nw, Vd, Dd, Aw, Ww]),
        Pd = (0, sw.useCallback)((function(ww) {
          qw.current && qw.current.isEqualNode(ww.target) && (" " !== ww.key && "Enter" !== ww.key && 32 !== ww.keyCode && 13 !== ww.keyCode || (ww.preventDefault(), Nd()))
        }), [qw, Nd]),
        yd = (0, sw.useCallback)((function() {
          kw({
            type: "focus"
          })
        }), []),
        Ed = (0, sw.useCallback)((function() {
          kw({
            type: "blur"
          })
        }), []),
        fd = (0, sw.useCallback)((function() {
          Nw || (! function() {
            var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ww) {
              return -1 !== ww.indexOf("MSIE") || -1 !== ww.indexOf("Trident/")
            }(ww) || function(ww) {
              return -1 !== ww.indexOf("Edge/")
            }(ww)
          }() ? Nd() : setTimeout(Nd, 0))
        }), [Nw, Nd]),
        Jd = function(ww) {
          return Kw ? null : ww
        },
        pd = function(ww) {
          return Pw ? null : Jd(ww)
        },
        Td = function(ww) {
          return yw ? null : Jd(ww)
        },
        Ud = function(ww) {
          Ew && ww.stopPropagation()
        },
        Ad = (0, sw.useMemo)((function() {
          return function() {
            var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              dw = ww.refKey,
              xw = void 0 === dw ? "ref" : dw,
              sw = ww.role,
              ow = ww.onKeyDown,
              vw = ww.onFocus,
              Ow = ww.onBlur,
              Ww = ww.onClick,
              Sw = ww.onDragEnter,
              Cw = ww.onDragOver,
              Hw = ww.onDragLeave,
              bw = ww.onDrop,
              mw = Cd(ww, dd);
            return Wd(Wd(Sd({
              onKeyDown: pd(Xw(ow, Pd)),
              onFocus: pd(Xw(vw, yd)),
              onBlur: pd(Xw(Ow, Ed)),
              onClick: Jd(Xw(Ww, fd)),
              onDragEnter: Td(Xw(Sw, cd)),
              onDragOver: Td(Xw(Cw, Md)),
              onDragLeave: Td(Xw(Hw, nd)),
              onDrop: Td(Xw(bw, Id)),
              role: "string" === typeof sw && "" !== sw ? sw : "presentation"
            }, xw, qw), Kw || Pw ? {} : {
              tabIndex: 0
            }), mw)
          }
        }), [qw, Pd, yd, Ed, fd, cd, Md, nd, Id, Pw, yw, Kw]),
        jd = (0, sw.useCallback)((function(ww) {
          ww.stopPropagation()
        }), []),
        hd = (0, sw.useMemo)((function() {
          return function() {
            var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              dw = ww.refKey,
              xw = void 0 === dw ? "ref" : dw,
              sw = ww.onChange,
              Kw = ww.onClick,
              ow = Cd(ww, xd);
            return Wd(Wd({}, Sd({
              accept: aw,
              multiple: Ww,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Jd(Xw(sw, Id)),
              onClick: Jd(Xw(Kw, jd)),
              tabIndex: -1
            }, xw, uw)), ow)
          }
        }), [uw, xw, Ww, Id, Kw]);
      return Wd(Wd({}, lw), {}, {
        isFocused: gw && !Kw,
        getRootProps: Ad,
        getInputProps: hd,
        rootRef: qw,
        inputRef: uw,
        open: Jd(Nd)
      })
    }

    function Yd(ww, dw) {
      switch (dw.type) {
        case "focus":
          return Wd(Wd({}, ww), {}, {
            isFocused: !0
          });
        case "blur":
          return Wd(Wd({}, ww), {}, {
            isFocused: !1
          });
        case "openDialog":
          return Wd(Wd({}, md), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Wd(Wd({}, ww), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Wd(Wd({}, ww), {}, {
            isDragActive: dw.isDragActive,
            isDragAccept: dw.isDragAccept,
            isDragReject: dw.isDragReject
          });
        case "setFiles":
          return Wd(Wd({}, ww), {}, {
            acceptedFiles: dw.acceptedFiles,
            fileRejections: dw.fileRejections
          });
        case "reset":
          return Wd({}, md);
        default:
          return ww
      }
    }

    function td() {}
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);