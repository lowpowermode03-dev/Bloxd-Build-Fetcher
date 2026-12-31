export const id = 156;
export const ids = [156];
export const modules = {
  8869: (UU, pU) => {
    pU.c = function(UU, pU) {
      if (UU && pU) {
        var aU = Array.isArray(pU) ? pU : pU.split(","),
          EU = UU.name || "",
          cU = (UU.type || "").toLowerCase(),
          XU = cU.replace(/\/.*$/, "");
        return aU.some((function(UU) {
          var pU = UU.trim().toLowerCase();
          return "." === pU.charAt(0) ? EU.toLowerCase().endsWith(pU) : pU.endsWith("/*") ? XU === pU.replace(/\/.*$/, "") : cU === pU
        }))
      }
      return !0
    }
  },
  8840: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => Np
    });
    var EU = aU(76),
      cU = aU(8846),
      XU = aU.n(cU);

    function dU(UU, pU, aU, EU) {
      return new(aU || (aU = Promise))((function(cU, XU) {
        function dU(UU) {
          try {
            sU(EU.next(UU))
          } catch (pU) {
            XU(pU)
          }
        }

        function HU(UU) {
          try {
            sU(EU.throw(UU))
          } catch (pU) {
            XU(pU)
          }
        }

        function sU(UU) {
          var pU;
          UU.done ? cU(UU.value) : (pU = UU.value, pU instanceof aU ? pU : new aU((function(UU) {
            UU(pU)
          }))).then(dU, HU)
        }
        sU((EU = EU.apply(UU, pU || [])).next())
      }))
    }

    function HU(UU, pU) {
      var aU, EU, cU, XU, dU = {
        label: 0,
        sent: function() {
          if (1 & cU[0]) throw cU[1];
          return cU[1]
        },
        trys: [],
        ops: []
      };
      return XU = {
        next: HU(0),
        throw: HU(1),
        return: HU(2)
      }, "function" === typeof Symbol && (XU[Symbol.iterator] = function() {
        return this
      }), XU;

      function HU(UU) {
        return function(pU) {
          return sU([UU, pU])
        }
      }

      function sU(HU) {
        if (aU) throw new TypeError("Generator is already executing.");
        for (; XU && (XU = 0, HU[0] && (dU = 0)), dU;) try {
          if (aU = 1, EU && (cU = 2 & HU[0] ? EU.return : HU[0] ? EU.throw || ((cU = EU.return) && cU.call(EU), 0) : EU.next) && !(cU = cU.call(EU, HU[1])).done) return cU;
          switch (EU = 0, cU && (HU = [2 & HU[0], cU.value]), HU[0]) {
            case 0:
            case 1:
              cU = HU;
              break;
            case 4:
              return dU.label++, {
                value: HU[1],
                done: !1
              };
            case 5:
              dU.label++, EU = HU[1], HU = [0];
              continue;
            case 7:
              HU = dU.ops.pop(), dU.trys.pop();
              continue;
            default:
              if (!(cU = (cU = dU.trys).length > 0 && cU[cU.length - 1]) && (6 === HU[0] || 2 === HU[0])) {
                dU = 0;
                continue
              }
              if (3 === HU[0] && (!cU || HU[1] > cU[0] && HU[1] < cU[3])) {
                dU.label = HU[1];
                break
              }
              if (6 === HU[0] && dU.label < cU[1]) {
                dU.label = cU[1], cU = HU;
                break
              }
              if (cU && dU.label < cU[2]) {
                dU.label = cU[2], dU.ops.push(HU);
                break
              }
              cU[2] && dU.ops.pop(), dU.trys.pop();
              continue
          }
          HU = pU.call(UU, dU)
        } catch (sU) {
          HU = [6, sU], EU = 0
        } finally {
          aU = cU = 0
        }
        if (5 & HU[0]) throw HU[1];
        return {
          value: HU[0] ? HU[1] : void 0,
          done: !0
        }
      }
    }
    Object.create;

    function sU(UU, pU) {
      var aU = "function" === typeof Symbol && UU[Symbol.iterator];
      if (!aU) return UU;
      var EU, cU, XU = aU.call(UU),
        dU = [];
      try {
        for (;
          (void 0 === pU || pU-- > 0) && !(EU = XU.next()).done;) dU.push(EU.value)
      } catch (HU) {
        cU = {
          error: HU
        }
      } finally {
        try {
          EU && !EU.done && (aU = XU.return) && aU.call(XU)
        } finally {
          if (cU) throw cU.error
        }
      }
      return dU
    }

    function hU(UU, pU, aU) {
      if (aU || 2 === arguments.length)
        for (var EU, cU = 0, XU = pU.length; cU < XU; cU++) !EU && cU in pU || (EU || (EU = Array.prototype.slice.call(pU, 0, cU)), EU[cU] = pU[cU]);
      return UU.concat(EU || Array.prototype.slice.call(pU))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var DU = new Map([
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
      ["KH", "application/vnd.ms-outlook"]
    ]);

    function vU(UU, pU) {
      var aU = AU(UU);
      if ("string" !== typeof aU.path) {
        var EU = UU.webkitRelativePath;
        Object.defineProperty(aU, "path", {
          value: "string" === typeof pU ? pU : "string" === typeof EU && EU.length > 0 ? EU : UU.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return aU
    }

    function AU(UU) {
      var pU = UU.name;
      if (pU && -1 !== pU.lastIndexOf(".") && !UU.type) {
        var aU = pU.split(".").pop().toLowerCase(),
          EU = DU.get(aU);
        EU && Object.defineProperty(UU, "type", {
          value: EU,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return UU
    }
    var nU = [".DS_Store", "Thumbs.db"];

    function MU(UU) {
      return KU(UU) && KU(UU.target)
    }

    function KU(UU) {
      return "object" === typeof UU && null !== UU
    }

    function VU(UU) {
      return TU(UU.target.files).map((function(UU) {
        return vU(UU)
      }))
    }

    function bU(UU) {
      return dU(this, void 0, void 0, (function() {
        return HU(this, (function(pU) {
          switch (pU.label) {
            case 0:
              return [4, Promise.all(UU.map((function(UU) {
                return UU.getFile()
              })))];
            case 1:
              return [2, pU.sent().map((function(UU) {
                return vU(UU)
              }))]
          }
        }))
      }))
    }

    function CU(UU, pU) {
      return dU(this, void 0, void 0, (function() {
        var aU;
        return HU(this, (function(EU) {
          switch (EU.label) {
            case 0:
              return UU.items ? (aU = TU(UU.items).filter((function(UU) {
                return "file" === UU.kind
              })), "drop" !== pU ? [2, aU] : [4, Promise.all(aU.map(fU))]) : [3, 2];
            case 1:
              return [2, rU(WU(EU.sent()))];
            case 2:
              return [2, rU(TU(UU.files).map((function(UU) {
                return vU(UU)
              })))]
          }
        }))
      }))
    }

    function rU(UU) {
      return UU.filter((function(UU) {
        return -1 === nU.indexOf(UU.name)
      }))
    }

    function TU(UU) {
      if (null === UU) return [];
      for (var pU = [], aU = 0; aU < UU.length; aU++) {
        var EU = UU[aU];
        pU.push(EU)
      }
      return pU
    }

    function fU(UU) {
      if ("function" !== typeof UU.webkitGetAsEntry) return qU(UU);
      var pU = UU.webkitGetAsEntry();
      return pU && pU.isDirectory ? RU(pU) : qU(UU)
    }

    function WU(UU) {
      return UU.reduce((function(UU, pU) {
        return hU(hU([], sU(UU), !1), sU(Array.isArray(pU) ? WU(pU) : [pU]), !1)
      }), [])
    }

    function qU(UU) {
      var pU = UU.getAsFile();
      if (!pU) return Promise.reject("".concat(UU, " is not a File"));
      var aU = vU(pU);
      return Promise.resolve(aU)
    }

    function lU(UU) {
      return dU(this, void 0, void 0, (function() {
        return HU(this, (function(pU) {
          return [2, UU.isDirectory ? RU(UU) : FU(UU)]
        }))
      }))
    }

    function RU(UU) {
      var pU = UU.createReader();
      return new Promise((function(UU, aU) {
        var EU = [];
        ! function cU() {
          var XU = this;
          pU.readEntries((function(pU) {
            return dU(XU, void 0, void 0, (function() {
              var XU, dU, sU;
              return HU(this, (function(HU) {
                switch (HU.label) {
                  case 0:
                    if (pU.length) return [3, 5];
                    HU.label = 1;
                  case 1:
                    return HU.trys.push([1, 3, , 4]), [4, Promise.all(EU)];
                  case 2:
                    return XU = HU.sent(), UU(XU), [3, 4];
                  case 3:
                    return dU = HU.sent(), aU(dU), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    sU = Promise.all(pU.map(lU)), EU.push(sU), cU(), HU.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(UU) {
            aU(UU)
          }))
        }()
      }))
    }

    function FU(UU) {
      return dU(this, void 0, void 0, (function() {
        return HU(this, (function(pU) {
          return [2, new Promise((function(pU, aU) {
            UU.file((function(aU) {
              var EU = vU(aU, UU.fullPath);
              pU(EU)
            }), (function(UU) {
              aU(UU)
            }))
          }))]
        }))
      }))
    }
    var PU = aU(8869);

    function IU(UU) {
      return zU(UU) || xU(UU) || GU(UU) || ZU()
    }

    function ZU() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function xU(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function zU(UU) {
      if (Array.isArray(UU)) return SU(UU)
    }

    function BU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function uU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? BU(Object(aU), !0).forEach((function(pU) {
          YU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : BU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function YU(UU, pU, aU) {
      return pU in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function NU(UU, pU) {
      return jU(UU) || iU(UU, pU) || GU(UU, pU) || LU()
    }

    function LU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function GU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return SU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? SU(UU, pU) : void 0
      }
    }

    function SU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function iU(UU, pU) {
      var aU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU = [],
          dU = !0,
          HU = !1;
        try {
          for (aU = aU.call(UU); !(dU = (EU = aU.next()).done) && (XU.push(EU.value), !pU || XU.length !== pU); dU = !0);
        } catch (sU) {
          HU = !0, cU = sU
        } finally {
          try {
            dU || null == aU.return || aU.return()
          } finally {
            if (HU) throw cU
          }
        }
        return XU
      }
    }

    function jU(UU) {
      if (Array.isArray(UU)) return UU
    }
    var eU = "file-invalid-type",
      QU = "file-too-large",
      tU = "file-too-small",
      JU = "too-many-files",
      yU = function(UU) {
        UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
        var pU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
        return {
          code: eU,
          message: "File type must be ".concat(pU)
        }
      },
      kU = function(UU) {
        return {
          code: QU,
          message: "File is larger than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
        }
      },
      oU = function(UU) {
        return {
          code: tU,
          message: "File is smaller than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
        }
      },
      gU = {
        code: JU,
        message: "Too many files"
      };

    function mU(UU, pU) {
      var aU = "application/x-moz-file" === UU.type || (0, PU.c)(UU, pU);
      return [aU, aU ? null : yU(pU)]
    }

    function wU(UU, pU, aU) {
      if (OU(UU.size))
        if (OU(pU) && OU(aU)) {
          if (UU.size > aU) return [!1, kU(aU)];
          if (UU.size < pU) return [!1, oU(pU)]
        } else {
          if (OU(pU) && UU.size < pU) return [!1, oU(pU)];
          if (OU(aU) && UU.size > aU) return [!1, kU(aU)]
        } return [!0, null]
    }

    function OU(UU) {
      return void 0 !== UU && null !== UU
    }

    function Up(UU) {
      var pU = UU.files,
        aU = UU.accept,
        EU = UU.minSize,
        cU = UU.maxSize,
        XU = UU.multiple,
        dU = UU.maxFiles,
        HU = UU.validator;
      return !(!XU && pU.length > 1 || XU && dU >= 1 && pU.length > dU) && pU.every((function(UU) {
        var pU = NU(mU(UU, aU), 1)[0],
          XU = NU(wU(UU, EU, cU), 1)[0],
          dU = HU ? HU(UU) : null;
        return pU && XU && !dU
      }))
    }

    function pp(UU) {
      return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
    }

    function ap(UU) {
      return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
        return "Files" === UU || "application/x-moz-file" === UU
      })) : !!UU.target && !!UU.target.files
    }

    function Ep(UU) {
      UU.preventDefault()
    }

    function cp(UU) {
      return -1 !== UU.indexOf("MSIE") || -1 !== UU.indexOf("Trident/")
    }

    function Xp(UU) {
      return -1 !== UU.indexOf("Edge/")
    }

    function dp() {
      var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
      return cp(UU) || Xp(UU)
    }

    function Hp() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      return function(UU) {
        for (var aU = arguments.length, EU = new Array(aU > 1 ? aU - 1 : 0), cU = 1; cU < aU; cU++) EU[cU - 1] = arguments[cU];
        return pU.some((function(pU) {
          return !pp(UU) && pU && pU.apply(void 0, [UU].concat(EU)), pp(UU)
        }))
      }
    }

    function sp(UU) {
      return OU(UU) ? [{
        description: "Files",
        accept: Object.entries(UU).filter((function(UU) {
          var pU = NU(UU, 2),
            aU = pU[0],
            EU = pU[1],
            cU = !0;
          return vp(aU) || (console.warn('Skipped "'.concat(aU, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), cU = !1), Array.isArray(EU) && EU.every(Ap) || (console.warn('Skipped "'.concat(aU, '" because an invalid file extension was provided.')), cU = !1), cU
        })).reduce((function(UU, pU) {
          var aU = NU(pU, 2),
            EU = aU[0],
            cU = aU[1];
          return uU(uU({}, UU), {}, YU({}, EU, cU))
        }), {})
      }] : UU
    }

    function hp(UU) {
      if (OU(UU)) return Object.entries(UU).reduce((function(UU, pU) {
        var aU = NU(pU, 2),
          EU = aU[0],
          cU = aU[1];
        return [].concat(IU(UU), [EU], IU(cU))
      }), []).filter((function(UU) {
        return vp(UU) || Ap(UU)
      })).join(",")
    }

    function Dp(UU) {
      return UU instanceof DOMException && ("SecurityError" === UU.name || UU.code === UU.SECURITY_ERR)
    }

    function vp(UU) {
      return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
    }

    function Ap(UU) {
      return /^.*\.[\w]+$/.test(UU)
    }
    var np = ["children"],
      Mp = ["open"],
      Kp = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      Vp = ["refKey", "onChange", "onClick"];

    function bp() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function Cp(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function rp(UU) {
      if (Array.isArray(UU)) return qp(UU)
    }

    function Tp(UU, pU) {
      return Rp(UU) || lp(UU, pU) || Wp(UU, pU) || fp()
    }

    function fp() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function Wp(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return qp(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? qp(UU, pU) : void 0
      }
    }

    function qp(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function lp(UU, pU) {
      var aU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU = [],
          dU = !0,
          HU = !1;
        try {
          for (aU = aU.call(UU); !(dU = (EU = aU.next()).done) && (XU.push(EU.value), !pU || XU.length !== pU); dU = !0);
        } catch (sU) {
          HU = !0, cU = sU
        } finally {
          try {
            dU || null == aU.return || aU.return()
          } finally {
            if (HU) throw cU
          }
        }
        return XU
      }
    }

    function Rp(UU) {
      if (Array.isArray(UU)) return UU
    }

    function Fp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Pp(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? Fp(Object(aU), !0).forEach((function(pU) {
          Ip(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Fp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function Ip(UU, pU, aU) {
      return pU in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Zp(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = xp(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function xp(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = {},
        XU = Object.keys(UU);
      for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || (cU[aU] = UU[aU]);
      return cU
    }
    var zp = (0, EU.forwardRef)((function(UU, pU) {
      var aU = UU.children,
        cU = Np(Zp(UU, np)),
        XU = cU.open,
        dU = Zp(cU, Mp);
      return (0, EU.useImperativeHandle)(pU, (function() {
        return {
          open: XU
        }
      }), [XU]), EU.createElement(EU.Fragment, null, aU(Pp(Pp({}, dU), {}, {
        open: XU
      })))
    }));
    zp.displayName = "Dropzone";
    var Bp = {
      disabled: !1,
      getFilesFromEvent: function(UU) {
        return dU(this, void 0, void 0, (function() {
          return HU(this, (function(pU) {
            return KU(UU) && KU(UU.dataTransfer) ? [2, CU(UU.dataTransfer, UU.type)] : MU(UU) ? [2, VU(UU)] : Array.isArray(UU) && UU.every((function(UU) {
              return "getFile" in UU && "function" === typeof UU.getFile
            })) ? [2, bU(UU)] : [2, []]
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
    zp.defaultProps = Bp, zp.propTypes = {
      children: XU().func,
      accept: XU().objectOf(XU().arrayOf(XU().string)),
      multiple: XU().bool,
      preventDropOnDocument: XU().bool,
      noClick: XU().bool,
      noKeyboard: XU().bool,
      noDrag: XU().bool,
      noDragEventsBubbling: XU().bool,
      minSize: XU().number,
      maxSize: XU().number,
      maxFiles: XU().number,
      disabled: XU().bool,
      getFilesFromEvent: XU().func,
      onFileDialogCancel: XU().func,
      onFileDialogOpen: XU().func,
      useFsAccessApi: XU().bool,
      autoFocus: XU().bool,
      onDragEnter: XU().func,
      onDragLeave: XU().func,
      onDragOver: XU().func,
      onDrop: XU().func,
      onDropAccepted: XU().func,
      onDropRejected: XU().func,
      onError: XU().func,
      validator: XU().func
    };
    var Yp = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Np() {
      var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        pU = Pp(Pp({}, Bp), UU),
        aU = pU.accept,
        cU = pU.disabled,
        XU = pU.getFilesFromEvent,
        dU = pU.maxSize,
        HU = pU.minSize,
        sU = pU.multiple,
        hU = pU.maxFiles,
        DU = pU.onDragEnter,
        vU = pU.onDragLeave,
        AU = pU.onDragOver,
        nU = pU.onDrop,
        MU = pU.onDropAccepted,
        KU = pU.onDropRejected,
        VU = pU.onFileDialogCancel,
        bU = pU.onFileDialogOpen,
        CU = pU.useFsAccessApi,
        rU = pU.autoFocus,
        TU = pU.preventDropOnDocument,
        fU = pU.noClick,
        WU = pU.noKeyboard,
        qU = pU.noDrag,
        lU = pU.noDragEventsBubbling,
        RU = pU.onError,
        FU = pU.validator,
        PU = (0, EU.useMemo)((function() {
          return hp(aU)
        }), [aU]),
        IU = (0, EU.useMemo)((function() {
          return sp(aU)
        }), [aU]),
        ZU = (0, EU.useMemo)((function() {
          return "function" === typeof bU ? bU : Gp
        }), [bU]),
        xU = (0, EU.useMemo)((function() {
          return "function" === typeof VU ? VU : Gp
        }), [VU]),
        zU = (0, EU.useRef)(null),
        BU = (0, EU.useRef)(null),
        uU = Tp((0, EU.useReducer)(Lp, Yp), 2),
        YU = uU[0],
        NU = uU[1],
        LU = YU.isFocused,
        GU = YU.isFileDialogActive,
        SU = (0, EU.useRef)("undefined" !== typeof window && window.isSecureContext && CU && "showOpenFilePicker" in window),
        iU = function() {
          !SU.current && GU && setTimeout((function() {
            BU.current && (BU.current.files.length || (NU({
              type: "closeDialog"
            }), xU()))
          }), 300)
        };
      (0, EU.useEffect)((function() {
        return window.addEventListener("focus", iU, !1),
          function() {
            window.removeEventListener("focus", iU, !1)
          }
      }), [BU, GU, xU, SU]);
      var jU = (0, EU.useRef)([]),
        eU = function(UU) {
          zU.current && zU.current.contains(UU.target) || (UU.preventDefault(), jU.current = [])
        };
      (0, EU.useEffect)((function() {
        return TU && (document.addEventListener("dragover", Ep, !1), document.addEventListener("drop", eU, !1)),
          function() {
            TU && (document.removeEventListener("dragover", Ep), document.removeEventListener("drop", eU))
          }
      }), [zU, TU]), (0, EU.useEffect)((function() {
        return !cU && rU && zU.current && zU.current.focus(),
          function() {}
      }), [zU, rU, cU]);
      var QU = (0, EU.useCallback)((function(UU) {
          RU ? RU(UU) : console.error(UU)
        }), [RU]),
        tU = (0, EU.useCallback)((function(UU) {
          var pU;
          UU.preventDefault(), UU.persist(), qp(UU), jU.current = [].concat(rp(pU = jU.current) || Cp(pU) || Wp(pU) || bp(), [UU.target]), ap(UU) && Promise.resolve(XU(UU)).then((function(pU) {
            if (!pp(UU) || lU) {
              var aU = pU.length,
                EU = aU > 0 && Up({
                  files: pU,
                  accept: PU,
                  minSize: HU,
                  maxSize: dU,
                  multiple: sU,
                  maxFiles: hU,
                  validator: FU
                });
              NU({
                isDragAccept: EU,
                isDragReject: aU > 0 && !EU,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), DU && DU(UU)
            }
          })).catch((function(UU) {
            return QU(UU)
          }))
        }), [XU, DU, QU, lU, PU, HU, dU, sU, hU, FU]),
        JU = (0, EU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), qp(UU);
          var pU = ap(UU);
          if (pU && UU.dataTransfer) try {
            UU.dataTransfer.dropEffect = "copy"
          } catch (aU) {}
          return pU && AU && AU(UU), !1
        }), [AU, lU]),
        yU = (0, EU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), qp(UU);
          var pU = jU.current.filter((function(UU) {
              return zU.current && zU.current.contains(UU)
            })),
            aU = pU.indexOf(UU.target); - 1 !== aU && pU.splice(aU, 1), jU.current = pU, pU.length > 0 || (NU({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), ap(UU) && vU && vU(UU))
        }), [zU, vU, lU]),
        kU = (0, EU.useCallback)((function(UU, pU) {
          var aU = [],
            EU = [];
          UU.forEach((function(UU) {
            var pU = Tp(mU(UU, PU), 2),
              cU = pU[0],
              XU = pU[1],
              sU = Tp(wU(UU, HU, dU), 2),
              hU = sU[0],
              DU = sU[1],
              vU = FU ? FU(UU) : null;
            if (cU && hU && !vU) aU.push(UU);
            else {
              var AU = [XU, DU];
              vU && (AU = AU.concat(vU)), EU.push({
                file: UU,
                errors: AU.filter((function(UU) {
                  return UU
                }))
              })
            }
          })), (!sU && aU.length > 1 || sU && hU >= 1 && aU.length > hU) && (aU.forEach((function(UU) {
            EU.push({
              file: UU,
              errors: [gU]
            })
          })), aU.splice(0)), NU({
            acceptedFiles: aU,
            fileRejections: EU,
            type: "setFiles"
          }), nU && nU(aU, EU, pU), EU.length > 0 && KU && KU(EU, pU), aU.length > 0 && MU && MU(aU, pU)
        }), [NU, sU, PU, HU, dU, hU, nU, MU, KU, FU]),
        oU = (0, EU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), qp(UU), jU.current = [], ap(UU) && Promise.resolve(XU(UU)).then((function(pU) {
            pp(UU) && !lU || kU(pU, UU)
          })).catch((function(UU) {
            return QU(UU)
          })), NU({
            type: "reset"
          })
        }), [XU, kU, QU, lU]),
        OU = (0, EU.useCallback)((function() {
          if (SU.current) {
            NU({
              type: "openDialog"
            }), ZU();
            var UU = {
              multiple: sU,
              types: IU
            };
            window.showOpenFilePicker(UU).then((function(UU) {
              return XU(UU)
            })).then((function(UU) {
              kU(UU, null), NU({
                type: "closeDialog"
              })
            })).catch((function(UU) {
              var pU;
              (pU = UU) instanceof DOMException && ("AbortError" === pU.name || pU.code === pU.ABORT_ERR) ? (xU(UU), NU({
                type: "closeDialog"
              })) : Dp(UU) ? (SU.current = !1, BU.current ? (BU.current.value = null, BU.current.click()) : QU(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : QU(UU)
            }))
          } else BU.current && (NU({
            type: "openDialog"
          }), ZU(), BU.current.value = null, BU.current.click())
        }), [NU, ZU, xU, CU, kU, QU, IU, sU]),
        cp = (0, EU.useCallback)((function(UU) {
          zU.current && zU.current.isEqualNode(UU.target) && (" " !== UU.key && "Enter" !== UU.key && 32 !== UU.keyCode && 13 !== UU.keyCode || (UU.preventDefault(), OU()))
        }), [zU, OU]),
        Xp = (0, EU.useCallback)((function() {
          NU({
            type: "focus"
          })
        }), []),
        vp = (0, EU.useCallback)((function() {
          NU({
            type: "blur"
          })
        }), []),
        Ap = (0, EU.useCallback)((function() {
          fU || (dp() ? setTimeout(OU, 0) : OU())
        }), [fU, OU]),
        np = function(UU) {
          return cU ? null : UU
        },
        Mp = function(UU) {
          return WU ? null : np(UU)
        },
        fp = function(UU) {
          return qU ? null : np(UU)
        },
        qp = function(UU) {
          lU && UU.stopPropagation()
        },
        lp = (0, EU.useMemo)((function() {
          return function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              pU = UU.refKey,
              aU = void 0 === pU ? "ref" : pU,
              EU = UU.role,
              XU = UU.onKeyDown,
              dU = UU.onFocus,
              HU = UU.onBlur,
              sU = UU.onClick,
              hU = UU.onDragEnter,
              DU = UU.onDragOver,
              vU = UU.onDragLeave,
              AU = UU.onDrop,
              nU = Zp(UU, Kp);
            return Pp(Pp(Ip({
              onKeyDown: Mp(Hp(XU, cp)),
              onFocus: Mp(Hp(dU, Xp)),
              onBlur: Mp(Hp(HU, vp)),
              onClick: np(Hp(sU, Ap)),
              onDragEnter: fp(Hp(hU, tU)),
              onDragOver: fp(Hp(DU, JU)),
              onDragLeave: fp(Hp(vU, yU)),
              onDrop: fp(Hp(AU, oU)),
              role: "string" === typeof EU && "" !== EU ? EU : "presentation"
            }, aU, zU), cU || WU ? {} : {
              tabIndex: 0
            }), nU)
          }
        }), [zU, cp, Xp, vp, Ap, tU, JU, yU, oU, WU, qU, cU]),
        Rp = (0, EU.useCallback)((function(UU) {
          UU.stopPropagation()
        }), []),
        Fp = (0, EU.useMemo)((function() {
          return function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              pU = UU.refKey,
              aU = void 0 === pU ? "ref" : pU,
              EU = UU.onChange,
              cU = UU.onClick,
              XU = Zp(UU, Vp);
            return Pp(Pp({}, Ip({
              accept: PU,
              multiple: sU,
              type: "file",
              style: {
                display: "none"
              },
              onChange: np(Hp(EU, oU)),
              onClick: np(Hp(cU, Rp)),
              tabIndex: -1
            }, aU, BU)), XU)
          }
        }), [BU, aU, sU, oU, cU]);
      return Pp(Pp({}, YU), {}, {
        isFocused: LU && !cU,
        getRootProps: lp,
        getInputProps: Fp,
        rootRef: zU,
        inputRef: BU,
        open: np(OU)
      })
    }

    function Lp(UU, pU) {
      switch (pU.type) {
        case "focus":
          return Pp(Pp({}, UU), {}, {
            isFocused: !0
          });
        case "blur":
          return Pp(Pp({}, UU), {}, {
            isFocused: !1
          });
        case "openDialog":
          return Pp(Pp({}, Yp), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Pp(Pp({}, UU), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Pp(Pp({}, UU), {}, {
            isDragActive: pU.isDragActive,
            isDragAccept: pU.isDragAccept,
            isDragReject: pU.isDragReject
          });
        case "setFiles":
          return Pp(Pp({}, UU), {}, {
            acceptedFiles: pU.acceptedFiles,
            fileRejections: pU.fileRejections
          });
        case "reset":
          return Pp({}, Yp);
        default:
          return UU
      }
    }

    function Gp() {}
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);