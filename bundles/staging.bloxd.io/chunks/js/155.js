export const id = 155;
export const ids = [155];
export const modules = {
  8836: (KK, wK) => {
    wK.b = function(KK, wK) {
      if (KK && wK) {
        var iK = Array.isArray(wK) ? wK : wK.split(","),
          pK = KK.name || "",
          aK = (KK.type || "").toLowerCase(),
          AK = aK.replace(/\/.*$/, "");
        return iK.some((function(KK) {
          var wK = KK.trim().toLowerCase();
          return "." === wK.charAt(0) ? pK.toLowerCase().endsWith(wK) : wK.endsWith("/*") ? AK === wK.replace(/\/.*$/, "") : aK === wK
        }))
      }
      return !0
    }
  },
  8810: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => sw
    });
    var pK = iK(59),
      aK = iK(8815),
      AK = iK.n(aK);

    function XK(KK, wK, iK, pK) {
      return new(iK || (iK = Promise))((function(aK, AK) {
        function XK(KK) {
          try {
            rK(pK.next(KK))
          } catch (wK) {
            AK(wK)
          }
        }

        function VK(KK) {
          try {
            rK(pK.throw(KK))
          } catch (wK) {
            AK(wK)
          }
        }

        function rK(KK) {
          var wK;
          KK.done ? aK(KK.value) : (wK = KK.value, wK instanceof iK ? wK : new iK((function(KK) {
            KK(wK)
          }))).then(XK, VK)
        }
        rK((pK = pK.apply(KK, wK || [])).next())
      }))
    }

    function VK(KK, wK) {
      var iK, pK, aK, AK, XK = {
        label: 0,
        sent: function() {
          if (1 & aK[0]) throw aK[1];
          return aK[1]
        },
        trys: [],
        ops: []
      };
      return AK = {
        next: VK(0),
        throw: VK(1),
        return: VK(2)
      }, "function" === typeof Symbol && (AK[Symbol.iterator] = function() {
        return this
      }), AK;

      function VK(VK) {
        return function(rK) {
          return function(VK) {
            if (iK) throw new TypeError("Generator is already executing.");
            for (; AK && (AK = 0, VK[0] && (XK = 0)), XK;) try {
              if (iK = 1, pK && (aK = 2 & VK[0] ? pK.return : VK[0] ? pK.throw || ((aK = pK.return) && aK.call(pK), 0) : pK.next) && !(aK = aK.call(pK, VK[1])).done) return aK;
              switch (pK = 0, aK && (VK = [2 & VK[0], aK.value]), VK[0]) {
                case 0:
                case 1:
                  aK = VK;
                  break;
                case 4:
                  return XK.label++, {
                    value: VK[1],
                    done: !1
                  };
                case 5:
                  XK.label++, pK = VK[1], VK = [0];
                  continue;
                case 7:
                  VK = XK.ops.pop(), XK.trys.pop();
                  continue;
                default:
                  if (!(aK = (aK = XK.trys).length > 0 && aK[aK.length - 1]) && (6 === VK[0] || 2 === VK[0])) {
                    XK = 0;
                    continue
                  }
                  if (3 === VK[0] && (!aK || VK[1] > aK[0] && VK[1] < aK[3])) {
                    XK.label = VK[1];
                    break
                  }
                  if (6 === VK[0] && XK.label < aK[1]) {
                    XK.label = aK[1], aK = VK;
                    break
                  }
                  if (aK && XK.label < aK[2]) {
                    XK.label = aK[2], XK.ops.push(VK);
                    break
                  }
                  aK[2] && XK.ops.pop(), XK.trys.pop();
                  continue
              }
              VK = wK.call(KK, XK)
            } catch (rK) {
              VK = [6, rK], pK = 0
            } finally {
              iK = aK = 0
            }
            if (5 & VK[0]) throw VK[1];
            return {
              value: VK[0] ? VK[1] : void 0,
              done: !0
            }
          }([VK, rK])
        }
      }
    }
    Object.create;

    function rK(KK, wK) {
      var iK = "function" === typeof Symbol && KK[Symbol.iterator];
      if (!iK) return KK;
      var pK, aK, AK = iK.call(KK),
        XK = [];
      try {
        for (;
          (void 0 === wK || wK-- > 0) && !(pK = AK.next()).done;) XK.push(pK.value)
      } catch (VK) {
        aK = {
          error: VK
        }
      } finally {
        try {
          pK && !pK.done && (iK = AK.return) && iK.call(AK)
        } finally {
          if (aK) throw aK.error
        }
      }
      return XK
    }

    function QK(KK, wK, iK) {
      if (iK || 2 === arguments.length)
        for (var pK, aK = 0, AK = wK.length; aK < AK; aK++) !pK && aK in wK || (pK || (pK = Array.prototype.slice.call(wK, 0, aK)), pK[aK] = wK[aK]);
      return KK.concat(pK || Array.prototype.slice.call(wK))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var WK = new Map([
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
      ["EX", "application/vnd.ms-outlook"]
    ]);

    function UK(KK, wK) {
      var iK = function(KK) {
        var wK = KK.name;
        if (wK && -1 !== wK.lastIndexOf(".") && !KK.type) {
          var iK = wK.split(".").pop().toLowerCase(),
            pK = WK.get(iK);
          pK && Object.defineProperty(KK, "type", {
            value: pK,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return KK
      }(KK);
      if ("string" !== typeof iK.path) {
        var pK = KK.webkitRelativePath;
        Object.defineProperty(iK, "path", {
          value: "string" === typeof wK ? wK : "string" === typeof pK && pK.length > 0 ? pK : KK.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return iK
    }
    var vK = [".DS_Store", "Thumbs.db"];

    function sK(KK) {
      return "object" === typeof KK && null !== KK
    }

    function jK(KK) {
      return PK(KK.target.files).map((function(KK) {
        return UK(KK)
      }))
    }

    function tK(KK) {
      return XK(this, void 0, void 0, (function() {
        return VK(this, (function(wK) {
          switch (wK.label) {
            case 0:
              return [4, Promise.all(KK.map((function(KK) {
                return KK.getFile()
              })))];
            case 1:
              return [2, wK.sent().map((function(KK) {
                return UK(KK)
              }))]
          }
        }))
      }))
    }

    function RK(KK, wK) {
      return XK(this, void 0, void 0, (function() {
        var iK;
        return VK(this, (function(pK) {
          switch (pK.label) {
            case 0:
              return KK.items ? (iK = PK(KK.items).filter((function(KK) {
                return "file" === KK.kind
              })), "drop" !== wK ? [2, iK] : [4, Promise.all(iK.map(uK))]) : [3, 2];
            case 1:
              return [2, cK(YK(pK.sent()))];
            case 2:
              return [2, cK(PK(KK.files).map((function(KK) {
                return UK(KK)
              })))]
          }
        }))
      }))
    }

    function cK(KK) {
      return KK.filter((function(KK) {
        return -1 === vK.indexOf(KK.name)
      }))
    }

    function PK(KK) {
      if (null === KK) return [];
      for (var wK = [], iK = 0; iK < KK.length; iK++) {
        var pK = KK[iK];
        wK.push(pK)
      }
      return wK
    }

    function uK(KK) {
      if ("function" !== typeof KK.webkitGetAsEntry) return qK(KK);
      var wK = KK.webkitGetAsEntry();
      return wK && wK.isDirectory ? IK(wK) : qK(KK)
    }

    function YK(KK) {
      return KK.reduce((function(KK, wK) {
        return QK(QK([], rK(KK), !1), rK(Array.isArray(wK) ? YK(wK) : [wK]), !1)
      }), [])
    }

    function qK(KK) {
      var wK = KK.getAsFile();
      if (!wK) return Promise.reject("".concat(KK, " is not a File"));
      var iK = UK(wK);
      return Promise.resolve(iK)
    }

    function gK(KK) {
      return XK(this, void 0, void 0, (function() {
        return VK(this, (function(wK) {
          return [2, KK.isDirectory ? IK(KK) : LK(KK)]
        }))
      }))
    }

    function IK(KK) {
      var wK = KK.createReader();
      return new Promise((function(KK, iK) {
        var pK = [];
        ! function aK() {
          var AK = this;
          wK.readEntries((function(wK) {
            return XK(AK, void 0, void 0, (function() {
              var AK, XK, rK;
              return VK(this, (function(VK) {
                switch (VK.label) {
                  case 0:
                    if (wK.length) return [3, 5];
                    VK.label = 1;
                  case 1:
                    return VK.trys.push([1, 3, , 4]), [4, Promise.all(pK)];
                  case 2:
                    return AK = VK.sent(), KK(AK), [3, 4];
                  case 3:
                    return XK = VK.sent(), iK(XK), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    rK = Promise.all(wK.map(gK)), pK.push(rK), aK(), VK.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(KK) {
            iK(KK)
          }))
        }()
      }))
    }

    function LK(KK) {
      return XK(this, void 0, void 0, (function() {
        return VK(this, (function(wK) {
          return [2, new Promise((function(wK, iK) {
            KK.file((function(iK) {
              var pK = UK(iK, KK.fullPath);
              wK(pK)
            }), (function(KK) {
              iK(KK)
            }))
          }))]
        }))
      }))
    }
    var HK = iK(8836);

    function hK(KK) {
      return function(KK) {
        if (Array.isArray(KK)) return MK(KK)
      }(KK) || function(KK) {
        if ("undefined" !== typeof Symbol && null != KK[Symbol.iterator] || null != KK["@@iterator"]) return Array.from(KK)
      }(KK) || JK(KK) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NK(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function bK(KK) {
      for (var wK = 1; wK < arguments.length; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? NK(Object(iK), !0).forEach((function(wK) {
          CK(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : NK(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }

    function CK(KK, wK, iK) {
      return wK in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function DK(KK, wK) {
      return function(KK) {
        if (Array.isArray(KK)) return KK
      }(KK) || function(KK, wK) {
        var iK = null == KK ? null : "undefined" !== typeof Symbol && KK[Symbol.iterator] || KK["@@iterator"];
        if (null == iK) return;
        var pK, aK, AK = [],
          XK = !0,
          VK = !1;
        try {
          for (iK = iK.call(KK); !(XK = (pK = iK.next()).done) && (AK.push(pK.value), !wK || AK.length !== wK); XK = !0);
        } catch (rK) {
          VK = !0, aK = rK
        } finally {
          try {
            XK || null == iK.return || iK.return()
          } finally {
            if (VK) throw aK
          }
        }
        return AK
      }(KK, wK) || JK(KK, wK) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function JK(KK, wK) {
      if (KK) {
        if ("string" === typeof KK) return MK(KK, wK);
        var iK = Object.prototype.toString.call(KK).slice(8, -1);
        return "Object" === iK && KK.constructor && (iK = KK.constructor.name), "Map" === iK || "Set" === iK ? Array.from(KK) : "Arguments" === iK || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iK) ? MK(KK, wK) : void 0
      }
    }

    function MK(KK, wK) {
      (null == wK || wK > KK.length) && (wK = KK.length);
      for (var iK = 0, pK = new Array(wK); iK < wK; iK++) pK[iK] = KK[iK];
      return pK
    }
    var OK = "file-invalid-type",
      dK = "file-too-large",
      fK = "file-too-small",
      eK = "too-many-files",
      oK = function(KK) {
        KK = Array.isArray(KK) && 1 === KK.length ? KK[0] : KK;
        var wK = Array.isArray(KK) ? "one of ".concat(KK.join(", ")) : KK;
        return {
          code: OK,
          message: "File type must be ".concat(wK)
        }
      },
      FK = function(KK) {
        return {
          code: dK,
          message: "File is larger than ".concat(KK, " ").concat(1 === KK ? "byte" : "bytes")
        }
      },
      ZK = function(KK) {
        return {
          code: fK,
          message: "File is smaller than ".concat(KK, " ").concat(1 === KK ? "byte" : "bytes")
        }
      },
      xK = {
        code: eK,
        message: "Too many files"
      };

    function yK(KK, wK) {
      var iK = "application/x-moz-file" === KK.type || (0, HK.b)(KK, wK);
      return [iK, iK ? null : oK(wK)]
    }

    function zK(KK, wK, iK) {
      if (SK(KK.size))
        if (SK(wK) && SK(iK)) {
          if (KK.size > iK) return [!1, FK(iK)];
          if (KK.size < wK) return [!1, ZK(wK)]
        } else {
          if (SK(wK) && KK.size < wK) return [!1, ZK(wK)];
          if (SK(iK) && KK.size > iK) return [!1, FK(iK)]
        } return [!0, null]
    }

    function SK(KK) {
      return void 0 !== KK && null !== KK
    }

    function mK(KK) {
      return "function" === typeof KK.isPropagationStopped ? KK.isPropagationStopped() : "undefined" !== typeof KK.cancelBubble && KK.cancelBubble
    }

    function TK(KK) {
      return KK.dataTransfer ? Array.prototype.some.call(KK.dataTransfer.types, (function(KK) {
        return "Files" === KK || "application/x-moz-file" === KK
      })) : !!KK.target && !!KK.target.files
    }

    function GK(KK) {
      KK.preventDefault()
    }

    function EK() {
      for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
      return function(KK) {
        for (var iK = arguments.length, pK = new Array(iK > 1 ? iK - 1 : 0), aK = 1; aK < iK; aK++) pK[aK - 1] = arguments[aK];
        return wK.some((function(wK) {
          return !mK(KK) && wK && wK.apply(void 0, [KK].concat(pK)), mK(KK)
        }))
      }
    }

    function kK(KK) {
      return "audio/*" === KK || "video/*" === KK || "image/*" === KK || "text/*" === KK || /\w+\/[-+.\w]+/g.test(KK)
    }

    function lK(KK) {
      return /^.*\.[\w]+$/.test(KK)
    }
    var nK = ["children"],
      BK = ["open"],
      Kw = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      ww = ["refKey", "onChange", "onClick"];

    function iw(KK) {
      return function(KK) {
        if (Array.isArray(KK)) return Aw(KK)
      }(KK) || function(KK) {
        if ("undefined" !== typeof Symbol && null != KK[Symbol.iterator] || null != KK["@@iterator"]) return Array.from(KK)
      }(KK) || aw(KK) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pw(KK, wK) {
      return function(KK) {
        if (Array.isArray(KK)) return KK
      }(KK) || function(KK, wK) {
        var iK = null == KK ? null : "undefined" !== typeof Symbol && KK[Symbol.iterator] || KK["@@iterator"];
        if (null == iK) return;
        var pK, aK, AK = [],
          XK = !0,
          VK = !1;
        try {
          for (iK = iK.call(KK); !(XK = (pK = iK.next()).done) && (AK.push(pK.value), !wK || AK.length !== wK); XK = !0);
        } catch (rK) {
          VK = !0, aK = rK
        } finally {
          try {
            XK || null == iK.return || iK.return()
          } finally {
            if (VK) throw aK
          }
        }
        return AK
      }(KK, wK) || aw(KK, wK) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aw(KK, wK) {
      if (KK) {
        if ("string" === typeof KK) return Aw(KK, wK);
        var iK = Object.prototype.toString.call(KK).slice(8, -1);
        return "Object" === iK && KK.constructor && (iK = KK.constructor.name), "Map" === iK || "Set" === iK ? Array.from(KK) : "Arguments" === iK || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iK) ? Aw(KK, wK) : void 0
      }
    }

    function Aw(KK, wK) {
      (null == wK || wK > KK.length) && (wK = KK.length);
      for (var iK = 0, pK = new Array(wK); iK < wK; iK++) pK[iK] = KK[iK];
      return pK
    }

    function Xw(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function Vw(KK) {
      for (var wK = 1; wK < arguments.length; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? Xw(Object(iK), !0).forEach((function(wK) {
          rw(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : Xw(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }

    function rw(KK, wK, iK) {
      return wK in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function Qw(KK, wK) {
      if (null == KK) return {};
      var iK, pK, aK = function(KK, wK) {
        if (null == KK) return {};
        var iK, pK, aK = {},
          AK = Object.keys(KK);
        for (pK = 0; pK < AK.length; pK++) iK = AK[pK], wK.indexOf(iK) >= 0 || (aK[iK] = KK[iK]);
        return aK
      }(KK, wK);
      if (Object.getOwnPropertySymbols) {
        var AK = Object.getOwnPropertySymbols(KK);
        for (pK = 0; pK < AK.length; pK++) iK = AK[pK], wK.indexOf(iK) >= 0 || Object.prototype.propertyIsEnumerable.call(KK, iK) && (aK[iK] = KK[iK])
      }
      return aK
    }
    var Ww = (0, pK.forwardRef)((function(KK, wK) {
      var iK = KK.children,
        aK = sw(Qw(KK, nK)),
        AK = aK.open,
        XK = Qw(aK, BK);
      return (0, pK.useImperativeHandle)(wK, (function() {
        return {
          open: AK
        }
      }), [AK]), pK.createElement(pK.Fragment, null, iK(Vw(Vw({}, XK), {}, {
        open: AK
      })))
    }));
    Ww.displayName = "Dropzone";
    var Uw = {
      disabled: !1,
      getFilesFromEvent: function(KK) {
        return XK(this, void 0, void 0, (function() {
          return VK(this, (function(wK) {
            return sK(KK) && sK(KK.dataTransfer) ? [2, RK(KK.dataTransfer, KK.type)] : function(KK) {
              return sK(KK) && sK(KK.target)
            }(KK) ? [2, jK(KK)] : Array.isArray(KK) && KK.every((function(KK) {
              return "getFile" in KK && "function" === typeof KK.getFile
            })) ? [2, tK(KK)] : [2, []]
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
    Ww.defaultProps = Uw, Ww.propTypes = {
      children: AK().func,
      accept: AK().objectOf(AK().arrayOf(AK().string)),
      multiple: AK().bool,
      preventDropOnDocument: AK().bool,
      noClick: AK().bool,
      noKeyboard: AK().bool,
      noDrag: AK().bool,
      noDragEventsBubbling: AK().bool,
      minSize: AK().number,
      maxSize: AK().number,
      maxFiles: AK().number,
      disabled: AK().bool,
      getFilesFromEvent: AK().func,
      onFileDialogCancel: AK().func,
      onFileDialogOpen: AK().func,
      useFsAccessApi: AK().bool,
      autoFocus: AK().bool,
      onDragEnter: AK().func,
      onDragLeave: AK().func,
      onDragOver: AK().func,
      onDrop: AK().func,
      onDropAccepted: AK().func,
      onDropRejected: AK().func,
      onError: AK().func,
      validator: AK().func
    };
    var vw = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function sw() {
      var KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        wK = Vw(Vw({}, Uw), KK),
        iK = wK.accept,
        aK = wK.disabled,
        AK = wK.getFilesFromEvent,
        XK = wK.maxSize,
        VK = wK.minSize,
        rK = wK.multiple,
        QK = wK.maxFiles,
        WK = wK.onDragEnter,
        UK = wK.onDragLeave,
        vK = wK.onDragOver,
        sK = wK.onDrop,
        jK = wK.onDropAccepted,
        tK = wK.onDropRejected,
        RK = wK.onFileDialogCancel,
        cK = wK.onFileDialogOpen,
        PK = wK.useFsAccessApi,
        uK = wK.autoFocus,
        YK = wK.preventDropOnDocument,
        qK = wK.noClick,
        gK = wK.noKeyboard,
        IK = wK.noDrag,
        LK = wK.noDragEventsBubbling,
        HK = wK.onError,
        NK = wK.validator,
        JK = (0, pK.useMemo)((function() {
          return function(KK) {
            if (SK(KK)) return Object.entries(KK).reduce((function(KK, wK) {
              var iK = DK(wK, 2),
                pK = iK[0],
                aK = iK[1];
              return [].concat(hK(KK), [pK], hK(aK))
            }), []).filter((function(KK) {
              return kK(KK) || lK(KK)
            })).join(",")
          }(iK)
        }), [iK]),
        MK = (0, pK.useMemo)((function() {
          return function(KK) {
            return SK(KK) ? [{
              description: "Files",
              accept: Object.entries(KK).filter((function(KK) {
                var wK = DK(KK, 2),
                  iK = wK[0],
                  pK = wK[1],
                  aK = !0;
                return kK(iK) || (console.warn('Skipped "'.concat(iK, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), aK = !1), Array.isArray(pK) && pK.every(lK) || (console.warn('Skipped "'.concat(iK, '" because an invalid file extension was provided.')), aK = !1), aK
              })).reduce((function(KK, wK) {
                var iK = DK(wK, 2),
                  pK = iK[0],
                  aK = iK[1];
                return bK(bK({}, KK), {}, CK({}, pK, aK))
              }), {})
            }] : KK
          }(iK)
        }), [iK]),
        OK = (0, pK.useMemo)((function() {
          return "function" === typeof cK ? cK : tw
        }), [cK]),
        dK = (0, pK.useMemo)((function() {
          return "function" === typeof RK ? RK : tw
        }), [RK]),
        fK = (0, pK.useRef)(null),
        eK = (0, pK.useRef)(null),
        oK = pw((0, pK.useReducer)(jw, vw), 2),
        FK = oK[0],
        ZK = oK[1],
        nK = FK.isFocused,
        BK = FK.isFileDialogActive,
        aw = (0, pK.useRef)("undefined" !== typeof window && window.isSecureContext && PK && "showOpenFilePicker" in window),
        Aw = function() {
          !aw.current && BK && setTimeout((function() {
            eK.current && (eK.current.files.length || (ZK({
              type: "closeDialog"
            }), dK()))
          }), 300)
        };
      (0, pK.useEffect)((function() {
        return window.addEventListener("focus", Aw, !1),
          function() {
            window.removeEventListener("focus", Aw, !1)
          }
      }), [eK, BK, dK, aw]);
      var Xw = (0, pK.useRef)([]),
        Ww = function(KK) {
          fK.current && fK.current.contains(KK.target) || (KK.preventDefault(), Xw.current = [])
        };
      (0, pK.useEffect)((function() {
        return YK && (document.addEventListener("dragover", GK, !1), document.addEventListener("drop", Ww, !1)),
          function() {
            YK && (document.removeEventListener("dragover", GK), document.removeEventListener("drop", Ww))
          }
      }), [fK, YK]), (0, pK.useEffect)((function() {
        return !aK && uK && fK.current && fK.current.focus(),
          function() {}
      }), [fK, uK, aK]);
      var sw = (0, pK.useCallback)((function(KK) {
          HK ? HK(KK) : console.error(KK)
        }), [HK]),
        Rw = (0, pK.useCallback)((function(KK) {
          KK.preventDefault(), KK.persist(), Dw(KK), Xw.current = [].concat(iw(Xw.current), [KK.target]), TK(KK) && Promise.resolve(AK(KK)).then((function(wK) {
            if (!mK(KK) || LK) {
              var iK = wK.length,
                pK = iK > 0 && function(KK) {
                  var wK = KK.files,
                    iK = KK.accept,
                    pK = KK.minSize,
                    aK = KK.maxSize,
                    AK = KK.multiple,
                    XK = KK.maxFiles,
                    VK = KK.validator;
                  return !(!AK && wK.length > 1 || AK && XK >= 1 && wK.length > XK) && wK.every((function(KK) {
                    var wK = DK(yK(KK, iK), 1)[0],
                      AK = DK(zK(KK, pK, aK), 1)[0],
                      XK = VK ? VK(KK) : null;
                    return wK && AK && !XK
                  }))
                }({
                  files: wK,
                  accept: JK,
                  minSize: VK,
                  maxSize: XK,
                  multiple: rK,
                  maxFiles: QK,
                  validator: NK
                });
              ZK({
                isDragAccept: pK,
                isDragReject: iK > 0 && !pK,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), WK && WK(KK)
            }
          })).catch((function(KK) {
            return sw(KK)
          }))
        }), [AK, WK, sw, LK, JK, VK, XK, rK, QK, NK]),
        Pw = (0, pK.useCallback)((function(KK) {
          KK.preventDefault(), KK.persist(), Dw(KK);
          var wK = TK(KK);
          if (wK && KK.dataTransfer) try {
            KK.dataTransfer.dropEffect = "copy"
          } catch (iK) {}
          return wK && vK && vK(KK), !1
        }), [vK, LK]),
        uw = (0, pK.useCallback)((function(KK) {
          KK.preventDefault(), KK.persist(), Dw(KK);
          var wK = Xw.current.filter((function(KK) {
              return fK.current && fK.current.contains(KK)
            })),
            iK = wK.indexOf(KK.target); - 1 !== iK && wK.splice(iK, 1), Xw.current = wK, wK.length > 0 || (ZK({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), TK(KK) && UK && UK(KK))
        }), [fK, UK, LK]),
        Yw = (0, pK.useCallback)((function(KK, wK) {
          var iK = [],
            pK = [];
          KK.forEach((function(KK) {
            var wK = pw(yK(KK, JK), 2),
              aK = wK[0],
              AK = wK[1],
              rK = pw(zK(KK, VK, XK), 2),
              QK = rK[0],
              WK = rK[1],
              UK = NK ? NK(KK) : null;
            if (aK && QK && !UK) iK.push(KK);
            else {
              var vK = [AK, WK];
              UK && (vK = vK.concat(UK)), pK.push({
                file: KK,
                errors: vK.filter((function(KK) {
                  return KK
                }))
              })
            }
          })), (!rK && iK.length > 1 || rK && QK >= 1 && iK.length > QK) && (iK.forEach((function(KK) {
            pK.push({
              file: KK,
              errors: [xK]
            })
          })), iK.splice(0)), ZK({
            acceptedFiles: iK,
            fileRejections: pK,
            type: "setFiles"
          }), sK && sK(iK, pK, wK), pK.length > 0 && tK && tK(pK, wK), iK.length > 0 && jK && jK(iK, wK)
        }), [ZK, rK, JK, VK, XK, QK, sK, jK, tK, NK]),
        qw = (0, pK.useCallback)((function(KK) {
          KK.preventDefault(), KK.persist(), Dw(KK), Xw.current = [], TK(KK) && Promise.resolve(AK(KK)).then((function(wK) {
            mK(KK) && !LK || Yw(wK, KK)
          })).catch((function(KK) {
            return sw(KK)
          })), ZK({
            type: "reset"
          })
        }), [AK, Yw, sw, LK]),
        gw = (0, pK.useCallback)((function() {
          if (aw.current) {
            ZK({
              type: "openDialog"
            }), OK();
            var KK = {
              multiple: rK,
              types: MK
            };
            window.showOpenFilePicker(KK).then((function(KK) {
              return AK(KK)
            })).then((function(KK) {
              Yw(KK, null), ZK({
                type: "closeDialog"
              })
            })).catch((function(KK) {
              var wK;
              (wK = KK) instanceof DOMException && ("AbortError" === wK.name || wK.code === wK.ABORT_ERR) ? (dK(KK), ZK({
                type: "closeDialog"
              })) : ! function(KK) {
                return KK instanceof DOMException && ("SecurityError" === KK.name || KK.code === KK.SECURITY_ERR)
              }(KK) ? sw(KK) : (aw.current = !1, eK.current ? (eK.current.value = null, eK.current.click()) : sw(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else eK.current && (ZK({
            type: "openDialog"
          }), OK(), eK.current.value = null, eK.current.click())
        }), [ZK, OK, dK, PK, Yw, sw, MK, rK]),
        Iw = (0, pK.useCallback)((function(KK) {
          fK.current && fK.current.isEqualNode(KK.target) && (" " !== KK.key && "Enter" !== KK.key && 32 !== KK.keyCode && 13 !== KK.keyCode || (KK.preventDefault(), gw()))
        }), [fK, gw]),
        Lw = (0, pK.useCallback)((function() {
          ZK({
            type: "focus"
          })
        }), []),
        Hw = (0, pK.useCallback)((function() {
          ZK({
            type: "blur"
          })
        }), []),
        hw = (0, pK.useCallback)((function() {
          qK || (! function() {
            var KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(KK) {
              return -1 !== KK.indexOf("MSIE") || -1 !== KK.indexOf("Trident/")
            }(KK) || function(KK) {
              return -1 !== KK.indexOf("Edge/")
            }(KK)
          }() ? gw() : setTimeout(gw, 0))
        }), [qK, gw]),
        Nw = function(KK) {
          return aK ? null : KK
        },
        bw = function(KK) {
          return gK ? null : Nw(KK)
        },
        Cw = function(KK) {
          return IK ? null : Nw(KK)
        },
        Dw = function(KK) {
          LK && KK.stopPropagation()
        },
        Jw = (0, pK.useMemo)((function() {
          return function() {
            var KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              wK = KK.refKey,
              iK = void 0 === wK ? "ref" : wK,
              pK = KK.role,
              AK = KK.onKeyDown,
              XK = KK.onFocus,
              VK = KK.onBlur,
              rK = KK.onClick,
              QK = KK.onDragEnter,
              WK = KK.onDragOver,
              UK = KK.onDragLeave,
              vK = KK.onDrop,
              sK = Qw(KK, Kw);
            return Vw(Vw(rw({
              onKeyDown: bw(EK(AK, Iw)),
              onFocus: bw(EK(XK, Lw)),
              onBlur: bw(EK(VK, Hw)),
              onClick: Nw(EK(rK, hw)),
              onDragEnter: Cw(EK(QK, Rw)),
              onDragOver: Cw(EK(WK, Pw)),
              onDragLeave: Cw(EK(UK, uw)),
              onDrop: Cw(EK(vK, qw)),
              role: "string" === typeof pK && "" !== pK ? pK : "presentation"
            }, iK, fK), aK || gK ? {} : {
              tabIndex: 0
            }), sK)
          }
        }), [fK, Iw, Lw, Hw, hw, Rw, Pw, uw, qw, gK, IK, aK]),
        Mw = (0, pK.useCallback)((function(KK) {
          KK.stopPropagation()
        }), []),
        Ow = (0, pK.useMemo)((function() {
          return function() {
            var KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              wK = KK.refKey,
              iK = void 0 === wK ? "ref" : wK,
              pK = KK.onChange,
              aK = KK.onClick,
              AK = Qw(KK, ww);
            return Vw(Vw({}, rw({
              accept: JK,
              multiple: rK,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Nw(EK(pK, qw)),
              onClick: Nw(EK(aK, Mw)),
              tabIndex: -1
            }, iK, eK)), AK)
          }
        }), [eK, iK, rK, qw, aK]);
      return Vw(Vw({}, FK), {}, {
        isFocused: nK && !aK,
        getRootProps: Jw,
        getInputProps: Ow,
        rootRef: fK,
        inputRef: eK,
        open: Nw(gw)
      })
    }

    function jw(KK, wK) {
      switch (wK.type) {
        case "focus":
          return Vw(Vw({}, KK), {}, {
            isFocused: !0
          });
        case "blur":
          return Vw(Vw({}, KK), {}, {
            isFocused: !1
          });
        case "openDialog":
          return Vw(Vw({}, vw), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Vw(Vw({}, KK), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Vw(Vw({}, KK), {}, {
            isDragActive: wK.isDragActive,
            isDragAccept: wK.isDragAccept,
            isDragReject: wK.isDragReject
          });
        case "setFiles":
          return Vw(Vw({}, KK), {}, {
            acceptedFiles: wK.acceptedFiles,
            fileRejections: wK.fileRejections
          });
        case "reset":
          return Vw({}, vw);
        default:
          return KK
      }
    }

    function tw() {}
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);