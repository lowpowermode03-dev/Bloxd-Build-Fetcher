export const id = 150;
export const ids = [150];
export const modules = {
  8065: (EE, mE) => {
    mE.b = function(EE, mE) {
      if (EE && mE) {
        var XE = Array.isArray(mE) ? mE : mE.split(","),
          uE = EE.name || "",
          OE = (EE.type || "").toLowerCase(),
          pE = OE.replace(/\/.*$/, "");
        return XE.some((function(EE) {
          var mE = EE.trim().toLowerCase();
          return "." === mE.charAt(0) ? uE.toLowerCase().endsWith(mE) : mE.endsWith("/*") ? pE === mE.replace(/\/.*$/, "") : OE === mE
        }))
      }
      return !0
    }
  },
  8038: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => Lm
    });
    var uE = XE(86),
      OE = XE(8044),
      pE = XE.n(OE);

    function lE(EE, mE, XE, uE) {
      return new(XE || (XE = Promise))((function(OE, pE) {
        function lE(EE) {
          try {
            DE(uE.next(EE))
          } catch (mE) {
            pE(mE)
          }
        }

        function UE(EE) {
          try {
            DE(uE.throw(EE))
          } catch (mE) {
            pE(mE)
          }
        }

        function DE(EE) {
          var mE;
          EE.done ? OE(EE.value) : (mE = EE.value, mE instanceof XE ? mE : new XE((function(EE) {
            EE(mE)
          }))).then(lE, UE)
        }
        DE((uE = uE.apply(EE, mE || [])).next())
      }))
    }

    function UE(EE, mE) {
      var XE, uE, OE, pE, lE = {
        label: 0,
        sent: function() {
          if (1 & OE[0]) throw OE[1];
          return OE[1]
        },
        trys: [],
        ops: []
      };
      return pE = {
        next: UE(0),
        throw: UE(1),
        return: UE(2)
      }, "function" === typeof Symbol && (pE[Symbol.iterator] = function() {
        return this
      }), pE;

      function UE(UE) {
        return function(DE) {
          return function(UE) {
            if (XE) throw new TypeError("Generator is already executing.");
            for (; pE && (pE = 0, UE[0] && (lE = 0)), lE;) try {
              if (XE = 1, uE && (OE = 2 & UE[0] ? uE.return : UE[0] ? uE.throw || ((OE = uE.return) && OE.call(uE), 0) : uE.next) && !(OE = OE.call(uE, UE[1])).done) return OE;
              switch (uE = 0, OE && (UE = [2 & UE[0], OE.value]), UE[0]) {
                case 0:
                case 1:
                  OE = UE;
                  break;
                case 4:
                  return lE.label++, {
                    value: UE[1],
                    done: !1
                  };
                case 5:
                  lE.label++, uE = UE[1], UE = [0];
                  continue;
                case 7:
                  UE = lE.ops.pop(), lE.trys.pop();
                  continue;
                default:
                  if (!(OE = (OE = lE.trys).length > 0 && OE[OE.length - 1]) && (6 === UE[0] || 2 === UE[0])) {
                    lE = 0;
                    continue
                  }
                  if (3 === UE[0] && (!OE || UE[1] > OE[0] && UE[1] < OE[3])) {
                    lE.label = UE[1];
                    break
                  }
                  if (6 === UE[0] && lE.label < OE[1]) {
                    lE.label = OE[1], OE = UE;
                    break
                  }
                  if (OE && lE.label < OE[2]) {
                    lE.label = OE[2], lE.ops.push(UE);
                    break
                  }
                  OE[2] && lE.ops.pop(), lE.trys.pop();
                  continue
              }
              UE = mE.call(EE, lE)
            } catch (DE) {
              UE = [6, DE], uE = 0
            } finally {
              XE = OE = 0
            }
            if (5 & UE[0]) throw UE[1];
            return {
              value: UE[0] ? UE[1] : void 0,
              done: !0
            }
          }([UE, DE])
        }
      }
    }
    Object.create;

    function DE(EE, mE) {
      var XE = "function" === typeof Symbol && EE[Symbol.iterator];
      if (!XE) return EE;
      var uE, OE, pE = XE.call(EE),
        lE = [];
      try {
        for (;
          (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
      } catch (UE) {
        OE = {
          error: UE
        }
      } finally {
        try {
          uE && !uE.done && (XE = pE.return) && XE.call(pE)
        } finally {
          if (OE) throw OE.error
        }
      }
      return lE
    }

    function qE(EE, mE, XE) {
      if (XE || 2 === arguments.length)
        for (var uE, OE = 0, pE = mE.length; OE < pE; OE++) !uE && OE in mE || (uE || (uE = Array.prototype.slice.call(mE, 0, OE)), uE[OE] = mE[OE]);
      return EE.concat(uE || Array.prototype.slice.call(mE))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var CE = new Map([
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
      ["iD", "application/vnd.ms-outlook"]
    ]);

    function IE(EE, mE) {
      var XE = function(EE) {
        var mE = EE.name;
        if (mE && -1 !== mE.lastIndexOf(".") && !EE.type) {
          var XE = mE.split(".").pop().toLowerCase(),
            uE = CE.get(XE);
          uE && Object.defineProperty(EE, "type", {
            value: uE,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return EE
      }(EE);
      if ("string" !== typeof XE.path) {
        var uE = EE.webkitRelativePath;
        Object.defineProperty(XE, "path", {
          value: "string" === typeof mE ? mE : "string" === typeof uE && uE.length > 0 ? uE : EE.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return XE
    }
    var cE = [".DS_Store", "Thumbs.db"];

    function LE(EE) {
      return "object" === typeof EE && null !== EE
    }

    function ME(EE) {
      return oE(EE.target.files).map((function(EE) {
        return IE(EE)
      }))
    }

    function eE(EE) {
      return lE(this, void 0, void 0, (function() {
        return UE(this, (function(mE) {
          switch (mE.label) {
            case 0:
              return [4, Promise.all(EE.map((function(EE) {
                return EE.getFile()
              })))];
            case 1:
              return [2, mE.sent().map((function(EE) {
                return IE(EE)
              }))]
          }
        }))
      }))
    }

    function AE(EE, mE) {
      return lE(this, void 0, void 0, (function() {
        var XE;
        return UE(this, (function(uE) {
          switch (uE.label) {
            case 0:
              return EE.items ? (XE = oE(EE.items).filter((function(EE) {
                return "file" === EE.kind
              })), "drop" !== mE ? [2, XE] : [4, Promise.all(XE.map(JE))]) : [3, 2];
            case 1:
              return [2, PE(TE(uE.sent()))];
            case 2:
              return [2, PE(oE(EE.files).map((function(EE) {
                return IE(EE)
              })))]
          }
        }))
      }))
    }

    function PE(EE) {
      return EE.filter((function(EE) {
        return -1 === cE.indexOf(EE.name)
      }))
    }

    function oE(EE) {
      if (null === EE) return [];
      for (var mE = [], XE = 0; XE < EE.length; XE++) {
        var uE = EE[XE];
        mE.push(uE)
      }
      return mE
    }

    function JE(EE) {
      if ("function" !== typeof EE.webkitGetAsEntry) return yE(EE);
      var mE = EE.webkitGetAsEntry();
      return mE && mE.isDirectory ? HE(mE) : yE(EE)
    }

    function TE(EE) {
      return EE.reduce((function(EE, mE) {
        return qE(qE([], DE(EE), !1), DE(Array.isArray(mE) ? TE(mE) : [mE]), !1)
      }), [])
    }

    function yE(EE) {
      var mE = EE.getAsFile();
      if (!mE) return Promise.reject("".concat(EE, " is not a File"));
      var XE = IE(mE);
      return Promise.resolve(XE)
    }

    function bE(EE) {
      return lE(this, void 0, void 0, (function() {
        return UE(this, (function(mE) {
          return [2, EE.isDirectory ? HE(EE) : hE(EE)]
        }))
      }))
    }

    function HE(EE) {
      var mE = EE.createReader();
      return new Promise((function(EE, XE) {
        var uE = [];
        ! function OE() {
          var pE = this;
          mE.readEntries((function(mE) {
            return lE(pE, void 0, void 0, (function() {
              var pE, lE, DE;
              return UE(this, (function(UE) {
                switch (UE.label) {
                  case 0:
                    if (mE.length) return [3, 5];
                    UE.label = 1;
                  case 1:
                    return UE.trys.push([1, 3, , 4]), [4, Promise.all(uE)];
                  case 2:
                    return pE = UE.sent(), EE(pE), [3, 4];
                  case 3:
                    return lE = UE.sent(), XE(lE), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    DE = Promise.all(mE.map(bE)), uE.push(DE), OE(), UE.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(EE) {
            XE(EE)
          }))
        }()
      }))
    }

    function hE(EE) {
      return lE(this, void 0, void 0, (function() {
        return UE(this, (function(mE) {
          return [2, new Promise((function(mE, XE) {
            EE.file((function(XE) {
              var uE = IE(XE, EE.fullPath);
              mE(uE)
            }), (function(EE) {
              XE(EE)
            }))
          }))]
        }))
      }))
    }
    var jE = XE(8065);

    function zE(EE) {
      return function(EE) {
        if (Array.isArray(EE)) return BE(EE)
      }(EE) || function(EE) {
        if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
      }(EE) || RE(EE) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QE(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function SE(EE) {
      for (var mE = 1; mE < arguments.length; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? QE(Object(XE), !0).forEach((function(mE) {
          iE(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : QE(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }

    function iE(EE, mE, XE) {
      return mE in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function sE(EE, mE) {
      return function(EE) {
        if (Array.isArray(EE)) return EE
      }(EE) || function(EE, mE) {
        var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
        if (null == XE) return;
        var uE, OE, pE = [],
          lE = !0,
          UE = !1;
        try {
          for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
        } catch (DE) {
          UE = !0, OE = DE
        } finally {
          try {
            lE || null == XE.return || XE.return()
          } finally {
            if (UE) throw OE
          }
        }
        return pE
      }(EE, mE) || RE(EE, mE) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function RE(EE, mE) {
      if (EE) {
        if ("string" === typeof EE) return BE(EE, mE);
        var XE = Object.prototype.toString.call(EE).slice(8, -1);
        return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? BE(EE, mE) : void 0
      }
    }

    function BE(EE, mE) {
      (null == mE || mE > EE.length) && (mE = EE.length);
      for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
      return uE
    }
    var fE = "file-invalid-type",
      KE = "file-too-large",
      gE = "file-too-small",
      WE = "too-many-files",
      xE = function(EE) {
        EE = Array.isArray(EE) && 1 === EE.length ? EE[0] : EE;
        var mE = Array.isArray(EE) ? "one of ".concat(EE.join(", ")) : EE;
        return {
          code: fE,
          message: "File type must be ".concat(mE)
        }
      },
      NE = function(EE) {
        return {
          code: KE,
          message: "File is larger than ".concat(EE, " ").concat(1 === EE ? "byte" : "bytes")
        }
      },
      FE = function(EE) {
        return {
          code: gE,
          message: "File is smaller than ".concat(EE, " ").concat(1 === EE ? "byte" : "bytes")
        }
      },
      wE = {
        code: WE,
        message: "Too many files"
      };

    function GE(EE, mE) {
      var XE = "application/x-moz-file" === EE.type || (0, jE.b)(EE, mE);
      return [XE, XE ? null : xE(mE)]
    }

    function vE(EE, mE, XE) {
      if (nE(EE.size))
        if (nE(mE) && nE(XE)) {
          if (EE.size > XE) return [!1, NE(XE)];
          if (EE.size < mE) return [!1, FE(mE)]
        } else {
          if (nE(mE) && EE.size < mE) return [!1, FE(mE)];
          if (nE(XE) && EE.size > XE) return [!1, NE(XE)]
        } return [!0, null]
    }

    function nE(EE) {
      return void 0 !== EE && null !== EE
    }

    function VE(EE) {
      return "function" === typeof EE.isPropagationStopped ? EE.isPropagationStopped() : "undefined" !== typeof EE.cancelBubble && EE.cancelBubble
    }

    function YE(EE) {
      return EE.dataTransfer ? Array.prototype.some.call(EE.dataTransfer.types, (function(EE) {
        return "Files" === EE || "application/x-moz-file" === EE
      })) : !!EE.target && !!EE.target.files
    }

    function kE(EE) {
      EE.preventDefault()
    }

    function rE() {
      for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
      return function(EE) {
        for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
        return mE.some((function(mE) {
          return !VE(EE) && mE && mE.apply(void 0, [EE].concat(uE)), VE(EE)
        }))
      }
    }

    function ZE(EE) {
      return "audio/*" === EE || "video/*" === EE || "image/*" === EE || "text/*" === EE || /\w+\/[-+.\w]+/g.test(EE)
    }

    function dE(EE) {
      return /^.*\.[\w]+$/.test(EE)
    }
    var aE = ["children"],
      tE = ["open"],
      Em = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      mm = ["refKey", "onChange", "onClick"];

    function Xm(EE) {
      return function(EE) {
        if (Array.isArray(EE)) return pm(EE)
      }(EE) || function(EE) {
        if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
      }(EE) || Om(EE) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function um(EE, mE) {
      return function(EE) {
        if (Array.isArray(EE)) return EE
      }(EE) || function(EE, mE) {
        var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
        if (null == XE) return;
        var uE, OE, pE = [],
          lE = !0,
          UE = !1;
        try {
          for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
        } catch (DE) {
          UE = !0, OE = DE
        } finally {
          try {
            lE || null == XE.return || XE.return()
          } finally {
            if (UE) throw OE
          }
        }
        return pE
      }(EE, mE) || Om(EE, mE) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Om(EE, mE) {
      if (EE) {
        if ("string" === typeof EE) return pm(EE, mE);
        var XE = Object.prototype.toString.call(EE).slice(8, -1);
        return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? pm(EE, mE) : void 0
      }
    }

    function pm(EE, mE) {
      (null == mE || mE > EE.length) && (mE = EE.length);
      for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
      return uE
    }

    function lm(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function Um(EE) {
      for (var mE = 1; mE < arguments.length; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? lm(Object(XE), !0).forEach((function(mE) {
          Dm(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : lm(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }

    function Dm(EE, mE, XE) {
      return mE in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function qm(EE, mE) {
      if (null == EE) return {};
      var XE, uE, OE = function(EE, mE) {
        if (null == EE) return {};
        var XE, uE, OE = {},
          pE = Object.keys(EE);
        for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || (OE[XE] = EE[XE]);
        return OE
      }(EE, mE);
      if (Object.getOwnPropertySymbols) {
        var pE = Object.getOwnPropertySymbols(EE);
        for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || Object.prototype.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
      }
      return OE
    }
    var Cm = (0, uE.forwardRef)((function(EE, mE) {
      var XE = EE.children,
        OE = Lm(qm(EE, aE)),
        pE = OE.open,
        lE = qm(OE, tE);
      return (0, uE.useImperativeHandle)(mE, (function() {
        return {
          open: pE
        }
      }), [pE]), uE.createElement(uE.Fragment, null, XE(Um(Um({}, lE), {}, {
        open: pE
      })))
    }));
    Cm.displayName = "Dropzone";
    var Im = {
      disabled: !1,
      getFilesFromEvent: function(EE) {
        return lE(this, void 0, void 0, (function() {
          return UE(this, (function(mE) {
            return LE(EE) && LE(EE.dataTransfer) ? [2, AE(EE.dataTransfer, EE.type)] : function(EE) {
              return LE(EE) && LE(EE.target)
            }(EE) ? [2, ME(EE)] : Array.isArray(EE) && EE.every((function(EE) {
              return "getFile" in EE && "function" === typeof EE.getFile
            })) ? [2, eE(EE)] : [2, []]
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
    Cm.defaultProps = Im, Cm.propTypes = {
      children: pE().func,
      accept: pE().objectOf(pE().arrayOf(pE().string)),
      multiple: pE().bool,
      preventDropOnDocument: pE().bool,
      noClick: pE().bool,
      noKeyboard: pE().bool,
      noDrag: pE().bool,
      noDragEventsBubbling: pE().bool,
      minSize: pE().number,
      maxSize: pE().number,
      maxFiles: pE().number,
      disabled: pE().bool,
      getFilesFromEvent: pE().func,
      onFileDialogCancel: pE().func,
      onFileDialogOpen: pE().func,
      useFsAccessApi: pE().bool,
      autoFocus: pE().bool,
      onDragEnter: pE().func,
      onDragLeave: pE().func,
      onDragOver: pE().func,
      onDrop: pE().func,
      onDropAccepted: pE().func,
      onDropRejected: pE().func,
      onError: pE().func,
      validator: pE().func
    };
    var cm = {
      aK: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Lm() {
      var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        mE = Um(Um({}, Im), EE),
        XE = mE.accept,
        OE = mE.disabled,
        pE = mE.getFilesFromEvent,
        lE = mE.maxSize,
        UE = mE.minSize,
        DE = mE.multiple,
        qE = mE.maxFiles,
        CE = mE.onDragEnter,
        IE = mE.onDragLeave,
        cE = mE.onDragOver,
        LE = mE.onDrop,
        ME = mE.onDropAccepted,
        eE = mE.onDropRejected,
        AE = mE.onFileDialogCancel,
        PE = mE.onFileDialogOpen,
        oE = mE.useFsAccessApi,
        JE = mE.autoFocus,
        TE = mE.preventDropOnDocument,
        yE = mE.noClick,
        bE = mE.noKeyboard,
        HE = mE.noDrag,
        hE = mE.noDragEventsBubbling,
        jE = mE.onError,
        QE = mE.validator,
        RE = (0, uE.useMemo)((function() {
          return function(EE) {
            if (nE(EE)) return Object.entries(EE).reduce((function(EE, mE) {
              var XE = sE(mE, 2),
                uE = XE[0],
                OE = XE[1];
              return [].concat(zE(EE), [uE], zE(OE))
            }), []).filter((function(EE) {
              return ZE(EE) || dE(EE)
            })).join(",")
          }(XE)
        }), [XE]),
        BE = (0, uE.useMemo)((function() {
          return function(EE) {
            return nE(EE) ? [{
              description: "Files",
              accept: Object.entries(EE).filter((function(EE) {
                var mE = sE(EE, 2),
                  XE = mE[0],
                  uE = mE[1],
                  OE = !0;
                return ZE(XE) || (console.warn('Skipped "'.concat(XE, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), OE = !1), Array.isArray(uE) && uE.every(dE) || (console.warn('Skipped "'.concat(XE, '" because an invalid file extension was provided.')), OE = !1), OE
              })).reduce((function(EE, mE) {
                var XE = sE(mE, 2),
                  uE = XE[0],
                  OE = XE[1];
                return SE(SE({}, EE), {}, iE({}, uE, OE))
              }), {})
            }] : EE
          }(XE)
        }), [XE]),
        fE = (0, uE.useMemo)((function() {
          return "function" === typeof PE ? PE : em
        }), [PE]),
        KE = (0, uE.useMemo)((function() {
          return "function" === typeof AE ? AE : em
        }), [AE]),
        gE = (0, uE.useRef)(null),
        WE = (0, uE.useRef)(null),
        xE = um((0, uE.useReducer)(Mm, cm), 2),
        NE = xE[0],
        FE = xE[1],
        aE = NE.aK,
        tE = NE.isFileDialogActive,
        Om = (0, uE.useRef)("undefined" !== typeof window && window.isSecureContext && oE && "showOpenFilePicker" in window),
        pm = function() {
          !Om.current && tE && setTimeout((function() {
            WE.current && (WE.current.files.length || (FE({
              type: "closeDialog"
            }), KE()))
          }), 300)
        };
      (0, uE.useEffect)((function() {
        return window.addEventListener("focus", pm, !1),
          function() {
            window.removeEventListener("focus", pm, !1)
          }
      }), [WE, tE, KE, Om]);
      var lm = (0, uE.useRef)([]),
        Cm = function(EE) {
          gE.current && gE.current.contains(EE.target) || (EE.preventDefault(), lm.current = [])
        };
      (0, uE.useEffect)((function() {
        return TE && (document.addEventListener("dragover", kE, !1), document.addEventListener("drop", Cm, !1)),
          function() {
            TE && (document.removeEventListener("dragover", kE), document.removeEventListener("drop", Cm))
          }
      }), [gE, TE]), (0, uE.useEffect)((function() {
        return !OE && JE && gE.current && gE.current.focus(),
          function() {}
      }), [gE, JE, OE]);
      var Lm = (0, uE.useCallback)((function(EE) {
          jE ? jE(EE) : console.error(EE)
        }), [jE]),
        Am = (0, uE.useCallback)((function(EE) {
          EE.preventDefault(), EE.persist(), im(EE), lm.current = [].concat(Xm(lm.current), [EE.target]), YE(EE) && Promise.resolve(pE(EE)).then((function(mE) {
            if (!VE(EE) || hE) {
              var XE = mE.length,
                uE = XE > 0 && function(EE) {
                  var mE = EE.files,
                    XE = EE.accept,
                    uE = EE.minSize,
                    OE = EE.maxSize,
                    pE = EE.multiple,
                    lE = EE.maxFiles,
                    UE = EE.validator;
                  return !(!pE && mE.length > 1 || pE && lE >= 1 && mE.length > lE) && mE.every((function(EE) {
                    var mE = sE(GE(EE, XE), 1)[0],
                      pE = sE(vE(EE, uE, OE), 1)[0],
                      lE = UE ? UE(EE) : null;
                    return mE && pE && !lE
                  }))
                }({
                  files: mE,
                  accept: RE,
                  minSize: UE,
                  maxSize: lE,
                  multiple: DE,
                  maxFiles: qE,
                  validator: QE
                });
              FE({
                isDragAccept: uE,
                isDragReject: XE > 0 && !uE,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), CE && CE(EE)
            }
          })).catch((function(EE) {
            return Lm(EE)
          }))
        }), [pE, CE, Lm, hE, RE, UE, lE, DE, qE, QE]),
        Pm = (0, uE.useCallback)((function(EE) {
          EE.preventDefault(), EE.persist(), im(EE);
          var mE = YE(EE);
          if (mE && EE.dataTransfer) try {
            EE.dataTransfer.dropEffect = "copy"
          } catch (XE) {}
          return mE && cE && cE(EE), !1
        }), [cE, hE]),
        om = (0, uE.useCallback)((function(EE) {
          EE.preventDefault(), EE.persist(), im(EE);
          var mE = lm.current.filter((function(EE) {
              return gE.current && gE.current.contains(EE)
            })),
            XE = mE.indexOf(EE.target); - 1 !== XE && mE.splice(XE, 1), lm.current = mE, mE.length > 0 || (FE({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), YE(EE) && IE && IE(EE))
        }), [gE, IE, hE]),
        Jm = (0, uE.useCallback)((function(EE, mE) {
          var XE = [],
            uE = [];
          EE.forEach((function(EE) {
            var mE = um(GE(EE, RE), 2),
              OE = mE[0],
              pE = mE[1],
              DE = um(vE(EE, UE, lE), 2),
              qE = DE[0],
              CE = DE[1],
              IE = QE ? QE(EE) : null;
            if (OE && qE && !IE) XE.push(EE);
            else {
              var cE = [pE, CE];
              IE && (cE = cE.concat(IE)), uE.push({
                file: EE,
                errors: cE.filter((function(EE) {
                  return EE
                }))
              })
            }
          })), (!DE && XE.length > 1 || DE && qE >= 1 && XE.length > qE) && (XE.forEach((function(EE) {
            uE.push({
              file: EE,
              errors: [wE]
            })
          })), XE.splice(0)), FE({
            acceptedFiles: XE,
            fileRejections: uE,
            type: "setFiles"
          }), LE && LE(XE, uE, mE), uE.length > 0 && eE && eE(uE, mE), XE.length > 0 && ME && ME(XE, mE)
        }), [FE, DE, RE, UE, lE, qE, LE, ME, eE, QE]),
        Tm = (0, uE.useCallback)((function(EE) {
          EE.preventDefault(), EE.persist(), im(EE), lm.current = [], YE(EE) && Promise.resolve(pE(EE)).then((function(mE) {
            VE(EE) && !hE || Jm(mE, EE)
          })).catch((function(EE) {
            return Lm(EE)
          })), FE({
            type: "reset"
          })
        }), [pE, Jm, Lm, hE]),
        ym = (0, uE.useCallback)((function() {
          if (Om.current) {
            FE({
              type: "openDialog"
            }), fE();
            var EE = {
              multiple: DE,
              types: BE
            };
            window.showOpenFilePicker(EE).then((function(EE) {
              return pE(EE)
            })).then((function(EE) {
              Jm(EE, null), FE({
                type: "closeDialog"
              })
            })).catch((function(EE) {
              var mE;
              (mE = EE) instanceof DOMException && ("AbortError" === mE.name || mE.code === mE.ABORT_ERR) ? (KE(EE), FE({
                type: "closeDialog"
              })) : ! function(EE) {
                return EE instanceof DOMException && ("SecurityError" === EE.name || EE.code === EE.SECURITY_ERR)
              }(EE) ? Lm(EE) : (Om.current = !1, WE.current ? (WE.current.value = null, WE.current.click()) : Lm(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else WE.current && (FE({
            type: "openDialog"
          }), fE(), WE.current.value = null, WE.current.click())
        }), [FE, fE, KE, oE, Jm, Lm, BE, DE]),
        bm = (0, uE.useCallback)((function(EE) {
          gE.current && gE.current.isEqualNode(EE.target) && (" " !== EE.key && "Enter" !== EE.key && 32 !== EE.keyCode && 13 !== EE.keyCode || (EE.preventDefault(), ym()))
        }), [gE, ym]),
        Hm = (0, uE.useCallback)((function() {
          FE({
            type: "focus"
          })
        }), []),
        hm = (0, uE.useCallback)((function() {
          FE({
            type: "blur"
          })
        }), []),
        jm = (0, uE.useCallback)((function() {
          yE || (! function() {
            var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(EE) {
              return -1 !== EE.indexOf("MSIE") || -1 !== EE.indexOf("Trident/")
            }(EE) || function(EE) {
              return -1 !== EE.indexOf("Edge/")
            }(EE)
          }() ? ym() : setTimeout(ym, 0))
        }), [yE, ym]),
        zm = function(EE) {
          return OE ? null : EE
        },
        Qm = function(EE) {
          return bE ? null : zm(EE)
        },
        Sm = function(EE) {
          return HE ? null : zm(EE)
        },
        im = function(EE) {
          hE && EE.stopPropagation()
        },
        sm = (0, uE.useMemo)((function() {
          return function() {
            var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              mE = EE.refKey,
              XE = void 0 === mE ? "ref" : mE,
              uE = EE.role,
              pE = EE.onKeyDown,
              lE = EE.onFocus,
              UE = EE.onBlur,
              DE = EE.onClick,
              qE = EE.onDragEnter,
              CE = EE.onDragOver,
              IE = EE.onDragLeave,
              cE = EE.onDrop,
              LE = qm(EE, Em);
            return Um(Um(Dm({
              onKeyDown: Qm(rE(pE, bm)),
              onFocus: Qm(rE(lE, Hm)),
              onBlur: Qm(rE(UE, hm)),
              onClick: zm(rE(DE, jm)),
              onDragEnter: Sm(rE(qE, Am)),
              onDragOver: Sm(rE(CE, Pm)),
              onDragLeave: Sm(rE(IE, om)),
              onDrop: Sm(rE(cE, Tm)),
              role: "string" === typeof uE && "" !== uE ? uE : "presentation"
            }, XE, gE), OE || bE ? {} : {
              tabIndex: 0
            }), LE)
          }
        }), [gE, bm, Hm, hm, jm, Am, Pm, om, Tm, bE, HE, OE]),
        Rm = (0, uE.useCallback)((function(EE) {
          EE.stopPropagation()
        }), []),
        Bm = (0, uE.useMemo)((function() {
          return function() {
            var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              mE = EE.refKey,
              XE = void 0 === mE ? "ref" : mE,
              uE = EE.onChange,
              OE = EE.onClick,
              pE = qm(EE, mm);
            return Um(Um({}, Dm({
              accept: RE,
              multiple: DE,
              type: "file",
              style: {
                display: "none"
              },
              onChange: zm(rE(uE, Tm)),
              onClick: zm(rE(OE, Rm)),
              tabIndex: -1
            }, XE, WE)), pE)
          }
        }), [WE, XE, DE, Tm, OE]);
      return Um(Um({}, NE), {}, {
        aK: aE && !OE,
        getRootProps: sm,
        getInputProps: Bm,
        rootRef: gE,
        inputRef: WE,
        open: zm(ym)
      })
    }

    function Mm(EE, mE) {
      switch (mE.type) {
        case "focus":
          return Um(Um({}, EE), {}, {
            aK: !0
          });
        case "blur":
          return Um(Um({}, EE), {}, {
            aK: !1
          });
        case "openDialog":
          return Um(Um({}, cm), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Um(Um({}, EE), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Um(Um({}, EE), {}, {
            isDragActive: mE.isDragActive,
            isDragAccept: mE.isDragAccept,
            isDragReject: mE.isDragReject
          });
        case "setFiles":
          return Um(Um({}, EE), {}, {
            acceptedFiles: mE.acceptedFiles,
            fileRejections: mE.fileRejections
          });
        case "reset":
          return Um({}, cm);
        default:
          return EE
      }
    }

    function em() {}
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);