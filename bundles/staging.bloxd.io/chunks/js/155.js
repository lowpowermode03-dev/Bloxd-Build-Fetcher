export const id = 155;
export const ids = [155];
export const modules = {
  8582: (hh, bh) => {
    bh.b = function(hh, bh) {
      if (hh && bh) {
        var Bh = Array.isArray(bh) ? bh : bh.split(","),
          xh = hh.name || "",
          Vh = (hh.type || "").toLowerCase(),
          kh = Vh.replace(/\/.*$/, "");
        return Bh.some((function(hh) {
          var bh = hh.trim().toLowerCase();
          return "." === bh.charAt(0) ? xh.toLowerCase().endsWith(bh) : bh.endsWith("/*") ? kh === bh.replace(/\/.*$/, "") : Vh === bh
        }))
      }
      return !0
    }
  },
  8563: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Tb
    });
    var xh = Bh(52),
      Vh = Bh(8568),
      kh = Bh.n(Vh);

    function Oh(hh, bh, Bh, xh) {
      return new(Bh || (Bh = Promise))((function(Vh, kh) {
        function Oh(hh) {
          try {
            Zh(xh.next(hh))
          } catch (bh) {
            kh(bh)
          }
        }

        function vh(hh) {
          try {
            Zh(xh.throw(hh))
          } catch (bh) {
            kh(bh)
          }
        }

        function Zh(hh) {
          var bh;
          hh.done ? Vh(hh.value) : (bh = hh.value, bh instanceof Bh ? bh : new Bh((function(hh) {
            hh(bh)
          }))).then(Oh, vh)
        }
        Zh((xh = xh.apply(hh, bh || [])).next())
      }))
    }

    function vh(hh, bh) {
      var Bh, xh, Vh, kh, Oh = {
        label: 0,
        sent: function() {
          if (1 & Vh[0]) throw Vh[1];
          return Vh[1]
        },
        trys: [],
        ops: []
      };
      return kh = {
        next: vh(0),
        throw: vh(1),
        return: vh(2)
      }, "function" === typeof Symbol && (kh[Symbol.iterator] = function() {
        return this
      }), kh;

      function vh(vh) {
        return function(Zh) {
          return function(vh) {
            if (Bh) throw new TypeError("Generator is already executing.");
            for (; kh && (kh = 0, vh[0] && (Oh = 0)), Oh;) try {
              if (Bh = 1, xh && (Vh = 2 & vh[0] ? xh.return : vh[0] ? xh.throw || ((Vh = xh.return) && Vh.call(xh), 0) : xh.next) && !(Vh = Vh.call(xh, vh[1])).done) return Vh;
              switch (xh = 0, Vh && (vh = [2 & vh[0], Vh.value]), vh[0]) {
                case 0:
                case 1:
                  Vh = vh;
                  break;
                case 4:
                  return Oh.label++, {
                    value: vh[1],
                    done: !1
                  };
                case 5:
                  Oh.label++, xh = vh[1], vh = [0];
                  continue;
                case 7:
                  vh = Oh.ops.pop(), Oh.trys.pop();
                  continue;
                default:
                  if (!(Vh = (Vh = Oh.trys).length > 0 && Vh[Vh.length - 1]) && (6 === vh[0] || 2 === vh[0])) {
                    Oh = 0;
                    continue
                  }
                  if (3 === vh[0] && (!Vh || vh[1] > Vh[0] && vh[1] < Vh[3])) {
                    Oh.label = vh[1];
                    break
                  }
                  if (6 === vh[0] && Oh.label < Vh[1]) {
                    Oh.label = Vh[1], Vh = vh;
                    break
                  }
                  if (Vh && Oh.label < Vh[2]) {
                    Oh.label = Vh[2], Oh.ops.push(vh);
                    break
                  }
                  Vh[2] && Oh.ops.pop(), Oh.trys.pop();
                  continue
              }
              vh = bh.call(hh, Oh)
            } catch (Zh) {
              vh = [6, Zh], xh = 0
            } finally {
              Bh = Vh = 0
            }
            if (5 & vh[0]) throw vh[1];
            return {
              value: vh[0] ? vh[1] : void 0,
              done: !0
            }
          }([vh, Zh])
        }
      }
    }
    Object.create;

    function Zh(hh, bh) {
      var Bh = "function" === typeof Symbol && hh[Symbol.iterator];
      if (!Bh) return hh;
      var xh, Vh, kh = Bh.call(hh),
        Oh = [];
      try {
        for (;
          (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
      } catch (vh) {
        Vh = {
          error: vh
        }
      } finally {
        try {
          xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
        } finally {
          if (Vh) throw Vh.error
        }
      }
      return Oh
    }

    function Rh(hh, bh, Bh) {
      if (Bh || 2 === arguments.length)
        for (var xh, Vh = 0, kh = bh.length; Vh < kh; Vh++) !xh && Vh in bh || (xh || (xh = Array.prototype.slice.call(bh, 0, Vh)), xh[Vh] = bh[Vh]);
      return hh.concat(xh || Array.prototype.slice.call(bh))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var nh = new Map([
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
      ["kv", "application/vnd.ms-outlook"]
    ]);

    function oh(hh, bh) {
      var Bh = function(hh) {
        var bh = hh.name;
        if (bh && -1 !== bh.lastIndexOf(".") && !hh.type) {
          var Bh = bh.split(".").pop().toLowerCase(),
            xh = nh.get(Bh);
          xh && Object.defineProperty(hh, "type", {
            value: xh,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return hh
      }(hh);
      if ("string" !== typeof Bh.path) {
        var xh = hh.webkitRelativePath;
        Object.defineProperty(Bh, "path", {
          value: "string" === typeof bh ? bh : "string" === typeof xh && xh.length > 0 ? xh : hh.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Bh
    }
    var Wh = [".DS_Store", "Thumbs.db"];

    function Th(hh) {
      return "object" === typeof hh && null !== hh
    }

    function Hh(hh) {
      return Kh(hh.target.files).map((function(hh) {
        return oh(hh)
      }))
    }

    function th(hh) {
      return Oh(this, void 0, void 0, (function() {
        return vh(this, (function(bh) {
          switch (bh.label) {
            case 0:
              return [4, Promise.all(hh.map((function(hh) {
                return hh.getFile()
              })))];
            case 1:
              return [2, bh.sent().map((function(hh) {
                return oh(hh)
              }))]
          }
        }))
      }))
    }

    function fh(hh, bh) {
      return Oh(this, void 0, void 0, (function() {
        var Bh;
        return vh(this, (function(xh) {
          switch (xh.label) {
            case 0:
              return hh.items ? (Bh = Kh(hh.items).filter((function(hh) {
                return "file" === hh.kind
              })), "drop" !== bh ? [2, Bh] : [4, Promise.all(Bh.map(mh))]) : [3, 2];
            case 1:
              return [2, Xh(wh(xh.sent()))];
            case 2:
              return [2, Xh(Kh(hh.files).map((function(hh) {
                return oh(hh)
              })))]
          }
        }))
      }))
    }

    function Xh(hh) {
      return hh.filter((function(hh) {
        return -1 === Wh.indexOf(hh.name)
      }))
    }

    function Kh(hh) {
      if (null === hh) return [];
      for (var bh = [], Bh = 0; Bh < hh.length; Bh++) {
        var xh = hh[Bh];
        bh.push(xh)
      }
      return bh
    }

    function mh(hh) {
      if ("function" !== typeof hh.webkitGetAsEntry) return lh(hh);
      var bh = hh.webkitGetAsEntry();
      return bh && bh.isDirectory ? ih(bh) : lh(hh)
    }

    function wh(hh) {
      return hh.reduce((function(hh, bh) {
        return Rh(Rh([], Zh(hh), !1), Zh(Array.isArray(bh) ? wh(bh) : [bh]), !1)
      }), [])
    }

    function lh(hh) {
      var bh = hh.getAsFile();
      if (!bh) return Promise.reject("".concat(hh, " is not a File"));
      var Bh = oh(bh);
      return Promise.resolve(Bh)
    }

    function Ch(hh) {
      return Oh(this, void 0, void 0, (function() {
        return vh(this, (function(bh) {
          return [2, hh.isDirectory ? ih(hh) : Yh(hh)]
        }))
      }))
    }

    function ih(hh) {
      var bh = hh.createReader();
      return new Promise((function(hh, Bh) {
        var xh = [];
        ! function Vh() {
          var kh = this;
          bh.readEntries((function(bh) {
            return Oh(kh, void 0, void 0, (function() {
              var kh, Oh, Zh;
              return vh(this, (function(vh) {
                switch (vh.label) {
                  case 0:
                    if (bh.length) return [3, 5];
                    vh.label = 1;
                  case 1:
                    return vh.trys.push([1, 3, , 4]), [4, Promise.all(xh)];
                  case 2:
                    return kh = vh.sent(), hh(kh), [3, 4];
                  case 3:
                    return Oh = vh.sent(), Bh(Oh), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Zh = Promise.all(bh.map(Ch)), xh.push(Zh), Vh(), vh.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(hh) {
            Bh(hh)
          }))
        }()
      }))
    }

    function Yh(hh) {
      return Oh(this, void 0, void 0, (function() {
        return vh(this, (function(bh) {
          return [2, new Promise((function(bh, Bh) {
            hh.file((function(Bh) {
              var xh = oh(Bh, hh.fullPath);
              bh(xh)
            }), (function(hh) {
              Bh(hh)
            }))
          }))]
        }))
      }))
    }
    var Qh = Bh(8582);

    function Lh(hh) {
      return function(hh) {
        if (Array.isArray(hh)) return ah(hh)
      }(hh) || function(hh) {
        if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
      }(hh) || Sh(hh) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ph(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function dh(hh) {
      for (var bh = 1; bh < arguments.length; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? ph(Object(Bh), !0).forEach((function(bh) {
          Ih(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : ph(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }

    function Ih(hh, bh, Bh) {
      return bh in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function Jh(hh, bh) {
      return function(hh) {
        if (Array.isArray(hh)) return hh
      }(hh) || function(hh, bh) {
        var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
        if (null == Bh) return;
        var xh, Vh, kh = [],
          Oh = !0,
          vh = !1;
        try {
          for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
        } catch (Zh) {
          vh = !0, Vh = Zh
        } finally {
          try {
            Oh || null == Bh.return || Bh.return()
          } finally {
            if (vh) throw Vh
          }
        }
        return kh
      }(hh, bh) || Sh(hh, bh) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Sh(hh, bh) {
      if (hh) {
        if ("string" === typeof hh) return ah(hh, bh);
        var Bh = Object.prototype.toString.call(hh).slice(8, -1);
        return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? ah(hh, bh) : void 0
      }
    }

    function ah(hh, bh) {
      (null == bh || bh > hh.length) && (bh = hh.length);
      for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
      return xh
    }
    var Nh = "file-invalid-type",
      gh = "file-too-large",
      Fh = "file-too-small",
      sh = "too-many-files",
      qh = function(hh) {
        hh = Array.isArray(hh) && 1 === hh.length ? hh[0] : hh;
        var bh = Array.isArray(hh) ? "one of ".concat(hh.join(", ")) : hh;
        return {
          code: Nh,
          message: "File type must be ".concat(bh)
        }
      },
      zh = function(hh) {
        return {
          code: gh,
          message: "File is larger than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
        }
      },
      ch = function(hh) {
        return {
          code: Fh,
          message: "File is smaller than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
        }
      },
      Dh = {
        code: sh,
        message: "Too many files"
      };

    function jh(hh, bh) {
      var Bh = "application/x-moz-file" === hh.type || (0, Qh.b)(hh, bh);
      return [Bh, Bh ? null : qh(bh)]
    }

    function eh(hh, bh, Bh) {
      if (Gh(hh.size))
        if (Gh(bh) && Gh(Bh)) {
          if (hh.size > Bh) return [!1, zh(Bh)];
          if (hh.size < bh) return [!1, ch(bh)]
        } else {
          if (Gh(bh) && hh.size < bh) return [!1, ch(bh)];
          if (Gh(Bh) && hh.size > Bh) return [!1, zh(Bh)]
        } return [!0, null]
    }

    function Gh(hh) {
      return void 0 !== hh && null !== hh
    }

    function yh(hh) {
      return "function" === typeof hh.isPropagationStopped ? hh.isPropagationStopped() : "undefined" !== typeof hh.cancelBubble && hh.cancelBubble
    }

    function Ph(hh) {
      return hh.dataTransfer ? Array.prototype.some.call(hh.dataTransfer.types, (function(hh) {
        return "Files" === hh || "application/x-moz-file" === hh
      })) : !!hh.target && !!hh.target.files
    }

    function rh(hh) {
      hh.preventDefault()
    }

    function Uh() {
      for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
      return function(hh) {
        for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
        return bh.some((function(bh) {
          return !yh(hh) && bh && bh.apply(void 0, [hh].concat(xh)), yh(hh)
        }))
      }
    }

    function Ah(hh) {
      return "audio/*" === hh || "video/*" === hh || "image/*" === hh || "text/*" === hh || /\w+\/[-+.\w]+/g.test(hh)
    }

    function Mh(hh) {
      return /^.*\.[\w]+$/.test(hh)
    }
    var Eh = ["children"],
      uh = ["open"],
      hb = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      bb = ["refKey", "onChange", "onClick"];

    function Bb(hh) {
      return function(hh) {
        if (Array.isArray(hh)) return kb(hh)
      }(hh) || function(hh) {
        if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
      }(hh) || Vb(hh) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xb(hh, bh) {
      return function(hh) {
        if (Array.isArray(hh)) return hh
      }(hh) || function(hh, bh) {
        var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
        if (null == Bh) return;
        var xh, Vh, kh = [],
          Oh = !0,
          vh = !1;
        try {
          for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
        } catch (Zh) {
          vh = !0, Vh = Zh
        } finally {
          try {
            Oh || null == Bh.return || Bh.return()
          } finally {
            if (vh) throw Vh
          }
        }
        return kh
      }(hh, bh) || Vb(hh, bh) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Vb(hh, bh) {
      if (hh) {
        if ("string" === typeof hh) return kb(hh, bh);
        var Bh = Object.prototype.toString.call(hh).slice(8, -1);
        return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? kb(hh, bh) : void 0
      }
    }

    function kb(hh, bh) {
      (null == bh || bh > hh.length) && (bh = hh.length);
      for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
      return xh
    }

    function Ob(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function vb(hh) {
      for (var bh = 1; bh < arguments.length; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? Ob(Object(Bh), !0).forEach((function(bh) {
          Zb(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Ob(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }

    function Zb(hh, bh, Bh) {
      return bh in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function Rb(hh, bh) {
      if (null == hh) return {};
      var Bh, xh, Vh = function(hh, bh) {
        if (null == hh) return {};
        var Bh, xh, Vh = {},
          kh = Object.keys(hh);
        for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || (Vh[Bh] = hh[Bh]);
        return Vh
      }(hh, bh);
      if (Object.getOwnPropertySymbols) {
        var kh = Object.getOwnPropertySymbols(hh);
        for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || Object.prototype.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
      }
      return Vh
    }
    var nb = (0, xh.forwardRef)((function(hh, bh) {
      var Bh = hh.children,
        Vh = Tb(Rb(hh, Eh)),
        kh = Vh.open,
        Oh = Rb(Vh, uh);
      return (0, xh.useImperativeHandle)(bh, (function() {
        return {
          open: kh
        }
      }), [kh]), xh.createElement(xh.Fragment, null, Bh(vb(vb({}, Oh), {}, {
        open: kh
      })))
    }));
    nb.displayName = "Dropzone";
    var ob = {
      disabled: !1,
      getFilesFromEvent: function(hh) {
        return Oh(this, void 0, void 0, (function() {
          return vh(this, (function(bh) {
            return Th(hh) && Th(hh.dataTransfer) ? [2, fh(hh.dataTransfer, hh.type)] : function(hh) {
              return Th(hh) && Th(hh.target)
            }(hh) ? [2, Hh(hh)] : Array.isArray(hh) && hh.every((function(hh) {
              return "getFile" in hh && "function" === typeof hh.getFile
            })) ? [2, th(hh)] : [2, []]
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
    nb.defaultProps = ob, nb.propTypes = {
      children: kh().func,
      accept: kh().objectOf(kh().arrayOf(kh().string)),
      multiple: kh().bool,
      preventDropOnDocument: kh().bool,
      noClick: kh().bool,
      noKeyboard: kh().bool,
      noDrag: kh().bool,
      noDragEventsBubbling: kh().bool,
      minSize: kh().number,
      maxSize: kh().number,
      maxFiles: kh().number,
      disabled: kh().bool,
      getFilesFromEvent: kh().func,
      onFileDialogCancel: kh().func,
      onFileDialogOpen: kh().func,
      useFsAccessApi: kh().bool,
      autoFocus: kh().bool,
      onDragEnter: kh().func,
      onDragLeave: kh().func,
      onDragOver: kh().func,
      onDrop: kh().func,
      onDropAccepted: kh().func,
      onDropRejected: kh().func,
      onError: kh().func,
      validator: kh().func
    };
    var Wb = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Tb() {
      var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        bh = vb(vb({}, ob), hh),
        Bh = bh.accept,
        Vh = bh.disabled,
        kh = bh.getFilesFromEvent,
        Oh = bh.maxSize,
        vh = bh.minSize,
        Zh = bh.multiple,
        Rh = bh.maxFiles,
        nh = bh.onDragEnter,
        oh = bh.onDragLeave,
        Wh = bh.onDragOver,
        Th = bh.onDrop,
        Hh = bh.onDropAccepted,
        th = bh.onDropRejected,
        fh = bh.onFileDialogCancel,
        Xh = bh.onFileDialogOpen,
        Kh = bh.useFsAccessApi,
        mh = bh.autoFocus,
        wh = bh.preventDropOnDocument,
        lh = bh.noClick,
        Ch = bh.noKeyboard,
        ih = bh.noDrag,
        Yh = bh.noDragEventsBubbling,
        Qh = bh.onError,
        ph = bh.validator,
        Sh = (0, xh.useMemo)((function() {
          return function(hh) {
            if (Gh(hh)) return Object.entries(hh).reduce((function(hh, bh) {
              var Bh = Jh(bh, 2),
                xh = Bh[0],
                Vh = Bh[1];
              return [].concat(Lh(hh), [xh], Lh(Vh))
            }), []).filter((function(hh) {
              return Ah(hh) || Mh(hh)
            })).join(",")
          }(Bh)
        }), [Bh]),
        ah = (0, xh.useMemo)((function() {
          return function(hh) {
            return Gh(hh) ? [{
              description: "Files",
              accept: Object.entries(hh).filter((function(hh) {
                var bh = Jh(hh, 2),
                  Bh = bh[0],
                  xh = bh[1],
                  Vh = !0;
                return Ah(Bh) || (console.warn('Skipped "'.concat(Bh, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Vh = !1), Array.isArray(xh) && xh.every(Mh) || (console.warn('Skipped "'.concat(Bh, '" because an invalid file extension was provided.')), Vh = !1), Vh
              })).reduce((function(hh, bh) {
                var Bh = Jh(bh, 2),
                  xh = Bh[0],
                  Vh = Bh[1];
                return dh(dh({}, hh), {}, Ih({}, xh, Vh))
              }), {})
            }] : hh
          }(Bh)
        }), [Bh]),
        Nh = (0, xh.useMemo)((function() {
          return "function" === typeof Xh ? Xh : tb
        }), [Xh]),
        gh = (0, xh.useMemo)((function() {
          return "function" === typeof fh ? fh : tb
        }), [fh]),
        Fh = (0, xh.useRef)(null),
        sh = (0, xh.useRef)(null),
        qh = xb((0, xh.useReducer)(Hb, Wb), 2),
        zh = qh[0],
        ch = qh[1],
        Eh = zh.isFocused,
        uh = zh.isFileDialogActive,
        Vb = (0, xh.useRef)("undefined" !== typeof window && window.isSecureContext && Kh && "showOpenFilePicker" in window),
        kb = function() {
          !Vb.current && uh && setTimeout((function() {
            sh.current && (sh.current.files.length || (ch({
              type: "closeDialog"
            }), gh()))
          }), 300)
        };
      (0, xh.useEffect)((function() {
        return window.addEventListener("focus", kb, !1),
          function() {
            window.removeEventListener("focus", kb, !1)
          }
      }), [sh, uh, gh, Vb]);
      var Ob = (0, xh.useRef)([]),
        nb = function(hh) {
          Fh.current && Fh.current.contains(hh.target) || (hh.preventDefault(), Ob.current = [])
        };
      (0, xh.useEffect)((function() {
        return wh && (document.addEventListener("dragover", rh, !1), document.addEventListener("drop", nb, !1)),
          function() {
            wh && (document.removeEventListener("dragover", rh), document.removeEventListener("drop", nb))
          }
      }), [Fh, wh]), (0, xh.useEffect)((function() {
        return !Vh && mh && Fh.current && Fh.current.focus(),
          function() {}
      }), [Fh, mh, Vh]);
      var Tb = (0, xh.useCallback)((function(hh) {
          Qh ? Qh(hh) : console.error(hh)
        }), [Qh]),
        fb = (0, xh.useCallback)((function(hh) {
          hh.preventDefault(), hh.persist(), Ib(hh), Ob.current = [].concat(Bb(Ob.current), [hh.target]), Ph(hh) && Promise.resolve(kh(hh)).then((function(bh) {
            if (!yh(hh) || Yh) {
              var Bh = bh.length,
                xh = Bh > 0 && function(hh) {
                  var bh = hh.files,
                    Bh = hh.accept,
                    xh = hh.minSize,
                    Vh = hh.maxSize,
                    kh = hh.multiple,
                    Oh = hh.maxFiles,
                    vh = hh.validator;
                  return !(!kh && bh.length > 1 || kh && Oh >= 1 && bh.length > Oh) && bh.every((function(hh) {
                    var bh = Jh(jh(hh, Bh), 1)[0],
                      kh = Jh(eh(hh, xh, Vh), 1)[0],
                      Oh = vh ? vh(hh) : null;
                    return bh && kh && !Oh
                  }))
                }({
                  files: bh,
                  accept: Sh,
                  minSize: vh,
                  maxSize: Oh,
                  multiple: Zh,
                  maxFiles: Rh,
                  validator: ph
                });
              ch({
                isDragAccept: xh,
                isDragReject: Bh > 0 && !xh,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), nh && nh(hh)
            }
          })).catch((function(hh) {
            return Tb(hh)
          }))
        }), [kh, nh, Tb, Yh, Sh, vh, Oh, Zh, Rh, ph]),
        Xb = (0, xh.useCallback)((function(hh) {
          hh.preventDefault(), hh.persist(), Ib(hh);
          var bh = Ph(hh);
          if (bh && hh.dataTransfer) try {
            hh.dataTransfer.dropEffect = "copy"
          } catch (Bh) {}
          return bh && Wh && Wh(hh), !1
        }), [Wh, Yh]),
        Kb = (0, xh.useCallback)((function(hh) {
          hh.preventDefault(), hh.persist(), Ib(hh);
          var bh = Ob.current.filter((function(hh) {
              return Fh.current && Fh.current.contains(hh)
            })),
            Bh = bh.indexOf(hh.target); - 1 !== Bh && bh.splice(Bh, 1), Ob.current = bh, bh.length > 0 || (ch({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ph(hh) && oh && oh(hh))
        }), [Fh, oh, Yh]),
        mb = (0, xh.useCallback)((function(hh, bh) {
          var Bh = [],
            xh = [];
          hh.forEach((function(hh) {
            var bh = xb(jh(hh, Sh), 2),
              Vh = bh[0],
              kh = bh[1],
              Zh = xb(eh(hh, vh, Oh), 2),
              Rh = Zh[0],
              nh = Zh[1],
              oh = ph ? ph(hh) : null;
            if (Vh && Rh && !oh) Bh.push(hh);
            else {
              var Wh = [kh, nh];
              oh && (Wh = Wh.concat(oh)), xh.push({
                file: hh,
                errors: Wh.filter((function(hh) {
                  return hh
                }))
              })
            }
          })), (!Zh && Bh.length > 1 || Zh && Rh >= 1 && Bh.length > Rh) && (Bh.forEach((function(hh) {
            xh.push({
              file: hh,
              errors: [Dh]
            })
          })), Bh.splice(0)), ch({
            acceptedFiles: Bh,
            fileRejections: xh,
            type: "setFiles"
          }), Th && Th(Bh, xh, bh), xh.length > 0 && th && th(xh, bh), Bh.length > 0 && Hh && Hh(Bh, bh)
        }), [ch, Zh, Sh, vh, Oh, Rh, Th, Hh, th, ph]),
        wb = (0, xh.useCallback)((function(hh) {
          hh.preventDefault(), hh.persist(), Ib(hh), Ob.current = [], Ph(hh) && Promise.resolve(kh(hh)).then((function(bh) {
            yh(hh) && !Yh || mb(bh, hh)
          })).catch((function(hh) {
            return Tb(hh)
          })), ch({
            type: "reset"
          })
        }), [kh, mb, Tb, Yh]),
        lb = (0, xh.useCallback)((function() {
          if (Vb.current) {
            ch({
              type: "openDialog"
            }), Nh();
            var hh = {
              multiple: Zh,
              types: ah
            };
            window.showOpenFilePicker(hh).then((function(hh) {
              return kh(hh)
            })).then((function(hh) {
              mb(hh, null), ch({
                type: "closeDialog"
              })
            })).catch((function(hh) {
              var bh;
              (bh = hh) instanceof DOMException && ("AbortError" === bh.name || bh.code === bh.ABORT_ERR) ? (gh(hh), ch({
                type: "closeDialog"
              })) : ! function(hh) {
                return hh instanceof DOMException && ("SecurityError" === hh.name || hh.code === hh.SECURITY_ERR)
              }(hh) ? Tb(hh) : (Vb.current = !1, sh.current ? (sh.current.value = null, sh.current.click()) : Tb(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else sh.current && (ch({
            type: "openDialog"
          }), Nh(), sh.current.value = null, sh.current.click())
        }), [ch, Nh, gh, Kh, mb, Tb, ah, Zh]),
        Cb = (0, xh.useCallback)((function(hh) {
          Fh.current && Fh.current.isEqualNode(hh.target) && (" " !== hh.key && "Enter" !== hh.key && 32 !== hh.keyCode && 13 !== hh.keyCode || (hh.preventDefault(), lb()))
        }), [Fh, lb]),
        ib = (0, xh.useCallback)((function() {
          ch({
            type: "focus"
          })
        }), []),
        Yb = (0, xh.useCallback)((function() {
          ch({
            type: "blur"
          })
        }), []),
        Qb = (0, xh.useCallback)((function() {
          lh || (! function() {
            var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(hh) {
              return -1 !== hh.indexOf("MSIE") || -1 !== hh.indexOf("Trident/")
            }(hh) || function(hh) {
              return -1 !== hh.indexOf("Edge/")
            }(hh)
          }() ? lb() : setTimeout(lb, 0))
        }), [lh, lb]),
        Lb = function(hh) {
          return Vh ? null : hh
        },
        pb = function(hh) {
          return Ch ? null : Lb(hh)
        },
        db = function(hh) {
          return ih ? null : Lb(hh)
        },
        Ib = function(hh) {
          Yh && hh.stopPropagation()
        },
        Jb = (0, xh.useMemo)((function() {
          return function() {
            var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              bh = hh.refKey,
              Bh = void 0 === bh ? "ref" : bh,
              xh = hh.role,
              kh = hh.onKeyDown,
              Oh = hh.onFocus,
              vh = hh.onBlur,
              Zh = hh.onClick,
              Rh = hh.onDragEnter,
              nh = hh.onDragOver,
              oh = hh.onDragLeave,
              Wh = hh.onDrop,
              Th = Rb(hh, hb);
            return vb(vb(Zb({
              onKeyDown: pb(Uh(kh, Cb)),
              onFocus: pb(Uh(Oh, ib)),
              onBlur: pb(Uh(vh, Yb)),
              onClick: Lb(Uh(Zh, Qb)),
              onDragEnter: db(Uh(Rh, fb)),
              onDragOver: db(Uh(nh, Xb)),
              onDragLeave: db(Uh(oh, Kb)),
              onDrop: db(Uh(Wh, wb)),
              role: "string" === typeof xh && "" !== xh ? xh : "presentation"
            }, Bh, Fh), Vh || Ch ? {} : {
              tabIndex: 0
            }), Th)
          }
        }), [Fh, Cb, ib, Yb, Qb, fb, Xb, Kb, wb, Ch, ih, Vh]),
        Sb = (0, xh.useCallback)((function(hh) {
          hh.stopPropagation()
        }), []),
        ab = (0, xh.useMemo)((function() {
          return function() {
            var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              bh = hh.refKey,
              Bh = void 0 === bh ? "ref" : bh,
              xh = hh.onChange,
              Vh = hh.onClick,
              kh = Rb(hh, bb);
            return vb(vb({}, Zb({
              accept: Sh,
              multiple: Zh,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Lb(Uh(xh, wb)),
              onClick: Lb(Uh(Vh, Sb)),
              tabIndex: -1
            }, Bh, sh)), kh)
          }
        }), [sh, Bh, Zh, wb, Vh]);
      return vb(vb({}, zh), {}, {
        isFocused: Eh && !Vh,
        getRootProps: Jb,
        getInputProps: ab,
        rootRef: Fh,
        inputRef: sh,
        open: Lb(lb)
      })
    }

    function Hb(hh, bh) {
      switch (bh.type) {
        case "focus":
          return vb(vb({}, hh), {}, {
            isFocused: !0
          });
        case "blur":
          return vb(vb({}, hh), {}, {
            isFocused: !1
          });
        case "openDialog":
          return vb(vb({}, Wb), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return vb(vb({}, hh), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return vb(vb({}, hh), {}, {
            isDragActive: bh.isDragActive,
            isDragAccept: bh.isDragAccept,
            isDragReject: bh.isDragReject
          });
        case "setFiles":
          return vb(vb({}, hh), {}, {
            acceptedFiles: bh.acceptedFiles,
            fileRejections: bh.fileRejections
          });
        case "reset":
          return vb({}, Wb);
        default:
          return hh
      }
    }

    function tb() {}
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);