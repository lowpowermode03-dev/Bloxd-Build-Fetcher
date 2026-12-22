export const id = 151;
export const ids = [151];
export const modules = {
  8016: (kk, mk) => {
    mk.d = function(kk, mk) {
      if (kk && mk) {
        var Gk = Array.isArray(mk) ? mk : mk.split(","),
          Qk = kk.name || "",
          hk = (kk.type || "").toLowerCase(),
          ck = hk.replace(/\/.*$/, "");
        return Gk.some((function(kk) {
          var mk = kk.trim().toLowerCase();
          return "." === mk.charAt(0) ? Qk.toLowerCase().endsWith(mk) : mk.endsWith("/*") ? ck === mk.replace(/\/.*$/, "") : hk === mk
        }))
      }
      return !0
    }
  },
  7991: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => em
    });
    var Qk = Gk(68),
      hk = Gk(7997),
      ck = Gk.n(hk);

    function xk(kk, mk, Gk, Qk) {
      return new(Gk || (Gk = Promise))((function(hk, ck) {
        function xk(kk) {
          try {
            Jk(Qk.next(kk))
          } catch (mk) {
            ck(mk)
          }
        }

        function Hk(kk) {
          try {
            Jk(Qk.throw(kk))
          } catch (mk) {
            ck(mk)
          }
        }

        function Jk(kk) {
          var mk;
          kk.done ? hk(kk.value) : (mk = kk.value, mk instanceof Gk ? mk : new Gk((function(kk) {
            kk(mk)
          }))).then(xk, Hk)
        }
        Jk((Qk = Qk.apply(kk, mk || [])).next())
      }))
    }

    function Hk(kk, mk) {
      var Gk, Qk, hk, ck, xk = {
        label: 0,
        sent: function() {
          if (1 & hk[0]) throw hk[1];
          return hk[1]
        },
        trys: [],
        ops: []
      };
      return ck = {
        next: Hk(0),
        throw: Hk(1),
        return: Hk(2)
      }, "function" === typeof Symbol && (ck[Symbol.iterator] = function() {
        return this
      }), ck;

      function Hk(Hk) {
        return function(Jk) {
          return function(Hk) {
            if (Gk) throw new TypeError("Generator is already executing.");
            for (; ck && (ck = 0, Hk[0] && (xk = 0)), xk;) try {
              if (Gk = 1, Qk && (hk = 2 & Hk[0] ? Qk.return : Hk[0] ? Qk.throw || ((hk = Qk.return) && hk.call(Qk), 0) : Qk.next) && !(hk = hk.call(Qk, Hk[1])).done) return hk;
              switch (Qk = 0, hk && (Hk = [2 & Hk[0], hk.value]), Hk[0]) {
                case 0:
                case 1:
                  hk = Hk;
                  break;
                case 4:
                  return xk.label++, {
                    value: Hk[1],
                    done: !1
                  };
                case 5:
                  xk.label++, Qk = Hk[1], Hk = [0];
                  continue;
                case 7:
                  Hk = xk.ops.pop(), xk.trys.pop();
                  continue;
                default:
                  if (!(hk = (hk = xk.trys).length > 0 && hk[hk.length - 1]) && (6 === Hk[0] || 2 === Hk[0])) {
                    xk = 0;
                    continue
                  }
                  if (3 === Hk[0] && (!hk || Hk[1] > hk[0] && Hk[1] < hk[3])) {
                    xk.label = Hk[1];
                    break
                  }
                  if (6 === Hk[0] && xk.label < hk[1]) {
                    xk.label = hk[1], hk = Hk;
                    break
                  }
                  if (hk && xk.label < hk[2]) {
                    xk.label = hk[2], xk.ops.push(Hk);
                    break
                  }
                  hk[2] && xk.ops.pop(), xk.trys.pop();
                  continue
              }
              Hk = mk.call(kk, xk)
            } catch (Jk) {
              Hk = [6, Jk], Qk = 0
            } finally {
              Gk = hk = 0
            }
            if (5 & Hk[0]) throw Hk[1];
            return {
              value: Hk[0] ? Hk[1] : void 0,
              done: !0
            }
          }([Hk, Jk])
        }
      }
    }
    Object.create;

    function Jk(kk, mk) {
      var Gk = "function" === typeof Symbol && kk[Symbol.iterator];
      if (!Gk) return kk;
      var Qk, hk, ck = Gk.call(kk),
        xk = [];
      try {
        for (;
          (void 0 === mk || mk-- > 0) && !(Qk = ck.next()).done;) xk.push(Qk.value)
      } catch (Hk) {
        hk = {
          error: Hk
        }
      } finally {
        try {
          Qk && !Qk.done && (Gk = ck.return) && Gk.call(ck)
        } finally {
          if (hk) throw hk.error
        }
      }
      return xk
    }

    function dk(kk, mk, Gk) {
      if (Gk || 2 === arguments.length)
        for (var Qk, hk = 0, ck = mk.length; hk < ck; hk++) !Qk && hk in mk || (Qk || (Qk = Array.prototype.slice.call(mk, 0, hk)), Qk[hk] = mk[hk]);
      return kk.concat(Qk || Array.prototype.slice.call(mk))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Zk = new Map([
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
      ["ej", "application/vnd.ms-outlook"]
    ]);

    function jk(kk, mk) {
      var Gk = function(kk) {
        var mk = kk.name;
        if (mk && -1 !== mk.lastIndexOf(".") && !kk.type) {
          var Gk = mk.split(".").pop().toLowerCase(),
            Qk = Zk.get(Gk);
          Qk && Object.defineProperty(kk, "type", {
            value: Qk,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return kk
      }(kk);
      if ("string" !== typeof Gk.path) {
        var Qk = kk.webkitRelativePath;
        Object.defineProperty(Gk, "path", {
          value: "string" === typeof mk ? mk : "string" === typeof Qk && Qk.length > 0 ? Qk : kk.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Gk
    }
    var Mk = [".DS_Store", "Thumbs.db"];

    function nk(kk) {
      return "object" === typeof kk && null !== kk
    }

    function ek(kk) {
      return lk(kk.target.files).map((function(kk) {
        return jk(kk)
      }))
    }

    function Xk(kk) {
      return xk(this, void 0, void 0, (function() {
        return Hk(this, (function(mk) {
          switch (mk.label) {
            case 0:
              return [4, Promise.all(kk.map((function(kk) {
                return kk.getFile()
              })))];
            case 1:
              return [2, mk.sent().map((function(kk) {
                return jk(kk)
              }))]
          }
        }))
      }))
    }

    function Uk(kk, mk) {
      return xk(this, void 0, void 0, (function() {
        var Gk;
        return Hk(this, (function(Qk) {
          switch (Qk.label) {
            case 0:
              return kk.items ? (Gk = lk(kk.items).filter((function(kk) {
                return "file" === kk.kind
              })), "drop" !== mk ? [2, Gk] : [4, Promise.all(Gk.map(pk))]) : [3, 2];
            case 1:
              return [2, gk(qk(Qk.sent()))];
            case 2:
              return [2, gk(lk(kk.files).map((function(kk) {
                return jk(kk)
              })))]
          }
        }))
      }))
    }

    function gk(kk) {
      return kk.filter((function(kk) {
        return -1 === Mk.indexOf(kk.name)
      }))
    }

    function lk(kk) {
      if (null === kk) return [];
      for (var mk = [], Gk = 0; Gk < kk.length; Gk++) {
        var Qk = kk[Gk];
        mk.push(Qk)
      }
      return mk
    }

    function pk(kk) {
      if ("function" !== typeof kk.webkitGetAsEntry) return Ck(kk);
      var mk = kk.webkitGetAsEntry();
      return mk && mk.isDirectory ? Pk(mk) : Ck(kk)
    }

    function qk(kk) {
      return kk.reduce((function(kk, mk) {
        return dk(dk([], Jk(kk), !1), Jk(Array.isArray(mk) ? qk(mk) : [mk]), !1)
      }), [])
    }

    function Ck(kk) {
      var mk = kk.getAsFile();
      if (!mk) return Promise.reject("".concat(kk, " is not a File"));
      var Gk = jk(mk);
      return Promise.resolve(Gk)
    }

    function Rk(kk) {
      return xk(this, void 0, void 0, (function() {
        return Hk(this, (function(mk) {
          return [2, kk.isDirectory ? Pk(kk) : Lk(kk)]
        }))
      }))
    }

    function Pk(kk) {
      var mk = kk.createReader();
      return new Promise((function(kk, Gk) {
        var Qk = [];
        ! function hk() {
          var ck = this;
          mk.readEntries((function(mk) {
            return xk(ck, void 0, void 0, (function() {
              var ck, xk, Jk;
              return Hk(this, (function(Hk) {
                switch (Hk.label) {
                  case 0:
                    if (mk.length) return [3, 5];
                    Hk.label = 1;
                  case 1:
                    return Hk.trys.push([1, 3, , 4]), [4, Promise.all(Qk)];
                  case 2:
                    return ck = Hk.sent(), kk(ck), [3, 4];
                  case 3:
                    return xk = Hk.sent(), Gk(xk), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Jk = Promise.all(mk.map(Rk)), Qk.push(Jk), hk(), Hk.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(kk) {
            Gk(kk)
          }))
        }()
      }))
    }

    function Lk(kk) {
      return xk(this, void 0, void 0, (function() {
        return Hk(this, (function(mk) {
          return [2, new Promise((function(mk, Gk) {
            kk.file((function(Gk) {
              var Qk = jk(Gk, kk.fullPath);
              mk(Qk)
            }), (function(kk) {
              Gk(kk)
            }))
          }))]
        }))
      }))
    }
    var ik = Gk(8016);

    function Ik(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return ak(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Dk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tk(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function vk(kk) {
      for (var mk = 1; mk < arguments.length; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? Tk(Object(Gk), !0).forEach((function(mk) {
          Sk(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Tk(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }

    function Sk(kk, mk, Gk) {
      return mk in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function uk(kk, mk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, mk) {
        var Gk = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null == Gk) return;
        var Qk, hk, ck = [],
          xk = !0,
          Hk = !1;
        try {
          for (Gk = Gk.call(kk); !(xk = (Qk = Gk.next()).done) && (ck.push(Qk.value), !mk || ck.length !== mk); xk = !0);
        } catch (Jk) {
          Hk = !0, hk = Jk
        } finally {
          try {
            xk || null == Gk.return || Gk.return()
          } finally {
            if (Hk) throw hk
          }
        }
        return ck
      }(kk, mk) || Dk(kk, mk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dk(kk, mk) {
      if (kk) {
        if ("string" === typeof kk) return ak(kk, mk);
        var Gk = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Gk && kk.constructor && (Gk = kk.constructor.name), "Map" === Gk || "Set" === Gk ? Array.from(kk) : "Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk) ? ak(kk, mk) : void 0
      }
    }

    function ak(kk, mk) {
      (null == mk || mk > kk.length) && (mk = kk.length);
      for (var Gk = 0, Qk = new Array(mk); Gk < mk; Gk++) Qk[Gk] = kk[Gk];
      return Qk
    }
    var wk = "file-invalid-type",
      Ek = "file-too-large",
      Yk = "file-too-small",
      Ok = "too-many-files",
      Kk = function(kk) {
        kk = Array.isArray(kk) && 1 === kk.length ? kk[0] : kk;
        var mk = Array.isArray(kk) ? "one of ".concat(kk.join(", ")) : kk;
        return {
          code: wk,
          message: "File type must be ".concat(mk)
        }
      },
      bk = function(kk) {
        return {
          code: Ek,
          message: "File is larger than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
        }
      },
      tk = function(kk) {
        return {
          code: Yk,
          message: "File is smaller than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
        }
      },
      Bk = {
        code: Ok,
        message: "Too many files"
      };

    function Nk(kk, mk) {
      var Gk = "application/x-moz-file" === kk.type || (0, ik.d)(kk, mk);
      return [Gk, Gk ? null : Kk(mk)]
    }

    function Wk(kk, mk, Gk) {
      if (Vk(kk.size))
        if (Vk(mk) && Vk(Gk)) {
          if (kk.size > Gk) return [!1, bk(Gk)];
          if (kk.size < mk) return [!1, tk(mk)]
        } else {
          if (Vk(mk) && kk.size < mk) return [!1, tk(mk)];
          if (Vk(Gk) && kk.size > Gk) return [!1, bk(Gk)]
        } return [!0, null]
    }

    function Vk(kk) {
      return void 0 !== kk && null !== kk
    }

    function zk(kk) {
      return "function" === typeof kk.isPropagationStopped ? kk.isPropagationStopped() : "undefined" !== typeof kk.cancelBubble && kk.cancelBubble
    }

    function Ak(kk) {
      return kk.dataTransfer ? Array.prototype.some.call(kk.dataTransfer.types, (function(kk) {
        return "Files" === kk || "application/x-moz-file" === kk
      })) : !!kk.target && !!kk.target.files
    }

    function yk(kk) {
      kk.preventDefault()
    }

    function Fk() {
      for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
      return function(kk) {
        for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
        return mk.some((function(mk) {
          return !zk(kk) && mk && mk.apply(void 0, [kk].concat(Qk)), zk(kk)
        }))
      }
    }

    function fk(kk) {
      return "audio/*" === kk || "video/*" === kk || "image/*" === kk || "text/*" === kk || /\w+\/[-+.\w]+/g.test(kk)
    }

    function rk(kk) {
      return /^.*\.[\w]+$/.test(kk)
    }
    var sk = ["children"],
      km = ["open"],
      mm = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      Gm = ["refKey", "onChange", "onClick"];

    function Qm(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return xm(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || cm(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hm(kk, mk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, mk) {
        var Gk = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null == Gk) return;
        var Qk, hk, ck = [],
          xk = !0,
          Hk = !1;
        try {
          for (Gk = Gk.call(kk); !(xk = (Qk = Gk.next()).done) && (ck.push(Qk.value), !mk || ck.length !== mk); xk = !0);
        } catch (Jk) {
          Hk = !0, hk = Jk
        } finally {
          try {
            xk || null == Gk.return || Gk.return()
          } finally {
            if (Hk) throw hk
          }
        }
        return ck
      }(kk, mk) || cm(kk, mk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cm(kk, mk) {
      if (kk) {
        if ("string" === typeof kk) return xm(kk, mk);
        var Gk = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Gk && kk.constructor && (Gk = kk.constructor.name), "Map" === Gk || "Set" === Gk ? Array.from(kk) : "Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk) ? xm(kk, mk) : void 0
      }
    }

    function xm(kk, mk) {
      (null == mk || mk > kk.length) && (mk = kk.length);
      for (var Gk = 0, Qk = new Array(mk); Gk < mk; Gk++) Qk[Gk] = kk[Gk];
      return Qk
    }

    function Hm(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function Jm(kk) {
      for (var mk = 1; mk < arguments.length; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? Hm(Object(Gk), !0).forEach((function(mk) {
          dm(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Hm(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }

    function dm(kk, mk, Gk) {
      return mk in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function Zm(kk, mk) {
      if (null == kk) return {};
      var Gk, Qk, hk = function(kk, mk) {
        if (null == kk) return {};
        var Gk, Qk, hk = {},
          ck = Object.keys(kk);
        for (Qk = 0; Qk < ck.length; Qk++) Gk = ck[Qk], mk.indexOf(Gk) >= 0 || (hk[Gk] = kk[Gk]);
        return hk
      }(kk, mk);
      if (Object.getOwnPropertySymbols) {
        var ck = Object.getOwnPropertySymbols(kk);
        for (Qk = 0; Qk < ck.length; Qk++) Gk = ck[Qk], mk.indexOf(Gk) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Gk) && (hk[Gk] = kk[Gk])
      }
      return hk
    }
    var jm = (0, Qk.forwardRef)((function(kk, mk) {
      var Gk = kk.children,
        hk = em(Zm(kk, sk)),
        ck = hk.open,
        xk = Zm(hk, km);
      return (0, Qk.useImperativeHandle)(mk, (function() {
        return {
          open: ck
        }
      }), [ck]), Qk.createElement(Qk.Fragment, null, Gk(Jm(Jm({}, xk), {}, {
        open: ck
      })))
    }));
    jm.displayName = "Dropzone";
    var Mm = {
      disabled: !1,
      getFilesFromEvent: function(kk) {
        return xk(this, void 0, void 0, (function() {
          return Hk(this, (function(mk) {
            return nk(kk) && nk(kk.dataTransfer) ? [2, Uk(kk.dataTransfer, kk.type)] : function(kk) {
              return nk(kk) && nk(kk.target)
            }(kk) ? [2, ek(kk)] : Array.isArray(kk) && kk.every((function(kk) {
              return "getFile" in kk && "function" === typeof kk.getFile
            })) ? [2, Xk(kk)] : [2, []]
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
    jm.defaultProps = Mm, jm.propTypes = {
      children: ck().func,
      accept: ck().objectOf(ck().arrayOf(ck().string)),
      multiple: ck().bool,
      preventDropOnDocument: ck().bool,
      noClick: ck().bool,
      noKeyboard: ck().bool,
      noDrag: ck().bool,
      noDragEventsBubbling: ck().bool,
      minSize: ck().number,
      maxSize: ck().number,
      maxFiles: ck().number,
      disabled: ck().bool,
      getFilesFromEvent: ck().func,
      onFileDialogCancel: ck().func,
      onFileDialogOpen: ck().func,
      useFsAccessApi: ck().bool,
      autoFocus: ck().bool,
      onDragEnter: ck().func,
      onDragLeave: ck().func,
      onDragOver: ck().func,
      onDrop: ck().func,
      onDropAccepted: ck().func,
      onDropRejected: ck().func,
      onError: ck().func,
      validator: ck().func
    };
    var nm = {
      bD: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function em() {
      var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        mk = Jm(Jm({}, Mm), kk),
        Gk = mk.accept,
        hk = mk.disabled,
        ck = mk.getFilesFromEvent,
        xk = mk.maxSize,
        Hk = mk.minSize,
        Jk = mk.multiple,
        dk = mk.maxFiles,
        Zk = mk.onDragEnter,
        jk = mk.onDragLeave,
        Mk = mk.onDragOver,
        nk = mk.onDrop,
        ek = mk.onDropAccepted,
        Xk = mk.onDropRejected,
        Uk = mk.onFileDialogCancel,
        gk = mk.onFileDialogOpen,
        lk = mk.useFsAccessApi,
        pk = mk.autoFocus,
        qk = mk.preventDropOnDocument,
        Ck = mk.noClick,
        Rk = mk.noKeyboard,
        Pk = mk.noDrag,
        Lk = mk.noDragEventsBubbling,
        ik = mk.onError,
        Tk = mk.validator,
        Dk = (0, Qk.useMemo)((function() {
          return function(kk) {
            if (Vk(kk)) return Object.entries(kk).reduce((function(kk, mk) {
              var Gk = uk(mk, 2),
                Qk = Gk[0],
                hk = Gk[1];
              return [].concat(Ik(kk), [Qk], Ik(hk))
            }), []).filter((function(kk) {
              return fk(kk) || rk(kk)
            })).join(",")
          }(Gk)
        }), [Gk]),
        ak = (0, Qk.useMemo)((function() {
          return function(kk) {
            return Vk(kk) ? [{
              description: "Files",
              accept: Object.entries(kk).filter((function(kk) {
                var mk = uk(kk, 2),
                  Gk = mk[0],
                  Qk = mk[1],
                  hk = !0;
                return fk(Gk) || (console.warn('Skipped "'.concat(Gk, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), hk = !1), Array.isArray(Qk) && Qk.every(rk) || (console.warn('Skipped "'.concat(Gk, '" because an invalid file extension was provided.')), hk = !1), hk
              })).reduce((function(kk, mk) {
                var Gk = uk(mk, 2),
                  Qk = Gk[0],
                  hk = Gk[1];
                return vk(vk({}, kk), {}, Sk({}, Qk, hk))
              }), {})
            }] : kk
          }(Gk)
        }), [Gk]),
        wk = (0, Qk.useMemo)((function() {
          return "function" === typeof gk ? gk : Um
        }), [gk]),
        Ek = (0, Qk.useMemo)((function() {
          return "function" === typeof Uk ? Uk : Um
        }), [Uk]),
        Yk = (0, Qk.useRef)(null),
        Ok = (0, Qk.useRef)(null),
        Kk = hm((0, Qk.useReducer)(Xm, nm), 2),
        bk = Kk[0],
        tk = Kk[1],
        sk = bk.bD,
        km = bk.isFileDialogActive,
        cm = (0, Qk.useRef)("undefined" !== typeof window && window.isSecureContext && lk && "showOpenFilePicker" in window),
        xm = function() {
          !cm.current && km && setTimeout((function() {
            Ok.current && (Ok.current.files.length || (tk({
              type: "closeDialog"
            }), Ek()))
          }), 300)
        };
      (0, Qk.useEffect)((function() {
        return window.addEventListener("focus", xm, !1),
          function() {
            window.removeEventListener("focus", xm, !1)
          }
      }), [Ok, km, Ek, cm]);
      var Hm = (0, Qk.useRef)([]),
        jm = function(kk) {
          Yk.current && Yk.current.contains(kk.target) || (kk.preventDefault(), Hm.current = [])
        };
      (0, Qk.useEffect)((function() {
        return qk && (document.addEventListener("dragover", yk, !1), document.addEventListener("drop", jm, !1)),
          function() {
            qk && (document.removeEventListener("dragover", yk), document.removeEventListener("drop", jm))
          }
      }), [Yk, qk]), (0, Qk.useEffect)((function() {
        return !hk && pk && Yk.current && Yk.current.focus(),
          function() {}
      }), [Yk, pk, hk]);
      var em = (0, Qk.useCallback)((function(kk) {
          ik ? ik(kk) : console.error(kk)
        }), [ik]),
        gm = (0, Qk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), um(kk), Hm.current = [].concat(Qm(Hm.current), [kk.target]), Ak(kk) && Promise.resolve(ck(kk)).then((function(mk) {
            if (!zk(kk) || Lk) {
              var Gk = mk.length,
                Qk = Gk > 0 && function(kk) {
                  var mk = kk.files,
                    Gk = kk.accept,
                    Qk = kk.minSize,
                    hk = kk.maxSize,
                    ck = kk.multiple,
                    xk = kk.maxFiles,
                    Hk = kk.validator;
                  return !(!ck && mk.length > 1 || ck && xk >= 1 && mk.length > xk) && mk.every((function(kk) {
                    var mk = uk(Nk(kk, Gk), 1)[0],
                      ck = uk(Wk(kk, Qk, hk), 1)[0],
                      xk = Hk ? Hk(kk) : null;
                    return mk && ck && !xk
                  }))
                }({
                  files: mk,
                  accept: Dk,
                  minSize: Hk,
                  maxSize: xk,
                  multiple: Jk,
                  maxFiles: dk,
                  validator: Tk
                });
              tk({
                isDragAccept: Qk,
                isDragReject: Gk > 0 && !Qk,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Zk && Zk(kk)
            }
          })).catch((function(kk) {
            return em(kk)
          }))
        }), [ck, Zk, em, Lk, Dk, Hk, xk, Jk, dk, Tk]),
        lm = (0, Qk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), um(kk);
          var mk = Ak(kk);
          if (mk && kk.dataTransfer) try {
            kk.dataTransfer.dropEffect = "copy"
          } catch (Gk) {}
          return mk && Mk && Mk(kk), !1
        }), [Mk, Lk]),
        pm = (0, Qk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), um(kk);
          var mk = Hm.current.filter((function(kk) {
              return Yk.current && Yk.current.contains(kk)
            })),
            Gk = mk.indexOf(kk.target); - 1 !== Gk && mk.splice(Gk, 1), Hm.current = mk, mk.length > 0 || (tk({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ak(kk) && jk && jk(kk))
        }), [Yk, jk, Lk]),
        qm = (0, Qk.useCallback)((function(kk, mk) {
          var Gk = [],
            Qk = [];
          kk.forEach((function(kk) {
            var mk = hm(Nk(kk, Dk), 2),
              hk = mk[0],
              ck = mk[1],
              Jk = hm(Wk(kk, Hk, xk), 2),
              dk = Jk[0],
              Zk = Jk[1],
              jk = Tk ? Tk(kk) : null;
            if (hk && dk && !jk) Gk.push(kk);
            else {
              var Mk = [ck, Zk];
              jk && (Mk = Mk.concat(jk)), Qk.push({
                file: kk,
                errors: Mk.filter((function(kk) {
                  return kk
                }))
              })
            }
          })), (!Jk && Gk.length > 1 || Jk && dk >= 1 && Gk.length > dk) && (Gk.forEach((function(kk) {
            Qk.push({
              file: kk,
              errors: [Bk]
            })
          })), Gk.splice(0)), tk({
            acceptedFiles: Gk,
            fileRejections: Qk,
            type: "setFiles"
          }), nk && nk(Gk, Qk, mk), Qk.length > 0 && Xk && Xk(Qk, mk), Gk.length > 0 && ek && ek(Gk, mk)
        }), [tk, Jk, Dk, Hk, xk, dk, nk, ek, Xk, Tk]),
        Cm = (0, Qk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), um(kk), Hm.current = [], Ak(kk) && Promise.resolve(ck(kk)).then((function(mk) {
            zk(kk) && !Lk || qm(mk, kk)
          })).catch((function(kk) {
            return em(kk)
          })), tk({
            type: "reset"
          })
        }), [ck, qm, em, Lk]),
        om = (0, Qk.useCallback)((function() {
          if (cm.current) {
            tk({
              type: "openDialog"
            }), wk();
            var kk = {
              multiple: Jk,
              types: ak
            };
            window.showOpenFilePicker(kk).then((function(kk) {
              return ck(kk)
            })).then((function(kk) {
              qm(kk, null), tk({
                type: "closeDialog"
              })
            })).catch((function(kk) {
              var mk;
              (mk = kk) instanceof DOMException && ("AbortError" === mk.name || mk.code === mk.ABORT_ERR) ? (Ek(kk), tk({
                type: "closeDialog"
              })) : ! function(kk) {
                return kk instanceof DOMException && ("SecurityError" === kk.name || kk.code === kk.SECURITY_ERR)
              }(kk) ? em(kk) : (cm.current = !1, Ok.current ? (Ok.current.value = null, Ok.current.click()) : em(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Ok.current && (tk({
            type: "openDialog"
          }), wk(), Ok.current.value = null, Ok.current.click())
        }), [tk, wk, Ek, lk, qm, em, ak, Jk]),
        Rm = (0, Qk.useCallback)((function(kk) {
          Yk.current && Yk.current.isEqualNode(kk.target) && (" " !== kk.key && "Enter" !== kk.key && 32 !== kk.keyCode && 13 !== kk.keyCode || (kk.preventDefault(), om()))
        }), [Yk, om]),
        Pm = (0, Qk.useCallback)((function() {
          tk({
            type: "focus"
          })
        }), []),
        Lm = (0, Qk.useCallback)((function() {
          tk({
            type: "blur"
          })
        }), []),
        im = (0, Qk.useCallback)((function() {
          Ck || (! function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(kk) {
              return -1 !== kk.indexOf("MSIE") || -1 !== kk.indexOf("Trident/")
            }(kk) || function(kk) {
              return -1 !== kk.indexOf("Edge/")
            }(kk)
          }() ? om() : setTimeout(om, 0))
        }), [Ck, om]),
        Im = function(kk) {
          return hk ? null : kk
        },
        Tm = function(kk) {
          return Rk ? null : Im(kk)
        },
        Sm = function(kk) {
          return Pk ? null : Im(kk)
        },
        um = function(kk) {
          Lk && kk.stopPropagation()
        },
        Dm = (0, Qk.useMemo)((function() {
          return function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              mk = kk.refKey,
              Gk = void 0 === mk ? "ref" : mk,
              Qk = kk.role,
              ck = kk.onKeyDown,
              xk = kk.onFocus,
              Hk = kk.onBlur,
              Jk = kk.onClick,
              dk = kk.onDragEnter,
              Zk = kk.onDragOver,
              jk = kk.onDragLeave,
              Mk = kk.onDrop,
              nk = Zm(kk, mm);
            return Jm(Jm(dm({
              onKeyDown: Tm(Fk(ck, Rm)),
              onFocus: Tm(Fk(xk, Pm)),
              onBlur: Tm(Fk(Hk, Lm)),
              onClick: Im(Fk(Jk, im)),
              onDragEnter: Sm(Fk(dk, gm)),
              onDragOver: Sm(Fk(Zk, lm)),
              onDragLeave: Sm(Fk(jk, pm)),
              onDrop: Sm(Fk(Mk, Cm)),
              role: "string" === typeof Qk && "" !== Qk ? Qk : "presentation"
            }, Gk, Yk), hk || Rk ? {} : {
              tabIndex: 0
            }), nk)
          }
        }), [Yk, Rm, Pm, Lm, im, gm, lm, pm, Cm, Rk, Pk, hk]),
        am = (0, Qk.useCallback)((function(kk) {
          kk.stopPropagation()
        }), []),
        wm = (0, Qk.useMemo)((function() {
          return function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              mk = kk.refKey,
              Gk = void 0 === mk ? "ref" : mk,
              Qk = kk.onChange,
              hk = kk.onClick,
              ck = Zm(kk, Gm);
            return Jm(Jm({}, dm({
              accept: Dk,
              multiple: Jk,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Im(Fk(Qk, Cm)),
              onClick: Im(Fk(hk, am)),
              tabIndex: -1
            }, Gk, Ok)), ck)
          }
        }), [Ok, Gk, Jk, Cm, hk]);
      return Jm(Jm({}, bk), {}, {
        bD: sk && !hk,
        getRootProps: Dm,
        getInputProps: wm,
        rootRef: Yk,
        inputRef: Ok,
        open: Im(om)
      })
    }

    function Xm(kk, mk) {
      switch (mk.type) {
        case "focus":
          return Jm(Jm({}, kk), {}, {
            bD: !0
          });
        case "blur":
          return Jm(Jm({}, kk), {}, {
            bD: !1
          });
        case "openDialog":
          return Jm(Jm({}, nm), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Jm(Jm({}, kk), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Jm(Jm({}, kk), {}, {
            isDragActive: mk.isDragActive,
            isDragAccept: mk.isDragAccept,
            isDragReject: mk.isDragReject
          });
        case "setFiles":
          return Jm(Jm({}, kk), {}, {
            acceptedFiles: mk.acceptedFiles,
            fileRejections: mk.fileRejections
          });
        case "reset":
          return Jm({}, nm);
        default:
          return kk
      }
    }

    function Um() {}
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);