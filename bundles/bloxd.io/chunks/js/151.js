export const id = 151;
export const ids = [151];
export const modules = {
  7892: (II, LI) => {
    LI.b = function(II, LI) {
      if (II && LI) {
        var eI = Array.isArray(LI) ? LI : LI.split(","),
          AI = II.name || "",
          XI = (II.type || "").toLowerCase(),
          aI = XI.replace(/\/.*$/, "");
        return eI.some((function(II) {
          var LI = II.trim().toLowerCase();
          return "." === LI.charAt(0) ? AI.toLowerCase().endsWith(LI) : LI.endsWith("/*") ? aI === LI.replace(/\/.*$/, "") : XI === LI
        }))
      }
      return !0
    }
  },
  7862: (II, LI, eI) => {
    eI.d(LI, {
      e: () => HL
    });
    var AI = eI(73),
      XI = eI(7870),
      aI = eI.n(XI);

    function KI(II, LI, eI, AI) {
      return new(eI || (eI = Promise))((function(XI, aI) {
        function KI(II) {
          try {
            fI(AI.next(II))
          } catch (LI) {
            aI(LI)
          }
        }

        function SI(II) {
          try {
            fI(AI.throw(II))
          } catch (LI) {
            aI(LI)
          }
        }

        function fI(II) {
          var LI;
          II.done ? XI(II.value) : (LI = II.value, LI instanceof eI ? LI : new eI((function(II) {
            II(LI)
          }))).then(KI, SI)
        }
        fI((AI = AI.apply(II, LI || [])).next())
      }))
    }

    function SI(II, LI) {
      var eI, AI, XI, aI, KI = {
        label: 0,
        sent: function() {
          if (1 & XI[0]) throw XI[1];
          return XI[1]
        },
        trys: [],
        ops: []
      };
      return aI = {
        next: SI(0),
        throw: SI(1),
        return: SI(2)
      }, "function" === typeof Symbol && (aI[Symbol.iterator] = function() {
        return this
      }), aI;

      function SI(SI) {
        return function(fI) {
          return function(SI) {
            if (eI) throw new TypeError("Generator is already executing.");
            for (; aI && (aI = 0, SI[0] && (KI = 0)), KI;) try {
              if (eI = 1, AI && (XI = 2 & SI[0] ? AI.return : SI[0] ? AI.throw || ((XI = AI.return) && XI.call(AI), 0) : AI.next) && !(XI = XI.call(AI, SI[1])).done) return XI;
              switch (AI = 0, XI && (SI = [2 & SI[0], XI.value]), SI[0]) {
                case 0:
                case 1:
                  XI = SI;
                  break;
                case 4:
                  return KI.label++, {
                    value: SI[1],
                    done: !1
                  };
                case 5:
                  KI.label++, AI = SI[1], SI = [0];
                  continue;
                case 7:
                  SI = KI.ops.pop(), KI.trys.pop();
                  continue;
                default:
                  if (!(XI = (XI = KI.trys).length > 0 && XI[XI.length - 1]) && (6 === SI[0] || 2 === SI[0])) {
                    KI = 0;
                    continue
                  }
                  if (3 === SI[0] && (!XI || SI[1] > XI[0] && SI[1] < XI[3])) {
                    KI.label = SI[1];
                    break
                  }
                  if (6 === SI[0] && KI.label < XI[1]) {
                    KI.label = XI[1], XI = SI;
                    break
                  }
                  if (XI && KI.label < XI[2]) {
                    KI.label = XI[2], KI.ops.push(SI);
                    break
                  }
                  XI[2] && KI.ops.pop(), KI.trys.pop();
                  continue
              }
              SI = LI.call(II, KI)
            } catch (fI) {
              SI = [6, fI], AI = 0
            } finally {
              eI = XI = 0
            }
            if (5 & SI[0]) throw SI[1];
            return {
              value: SI[0] ? SI[1] : void 0,
              done: !0
            }
          }([SI, fI])
        }
      }
    }
    Object.create;

    function fI(II, LI) {
      var eI = "function" === typeof Symbol && II[Symbol.iterator];
      if (!eI) return II;
      var AI, XI, aI = eI.call(II),
        KI = [];
      try {
        for (;
          (void 0 === LI || LI-- > 0) && !(AI = aI.next()).done;) KI.push(AI.value)
      } catch (SI) {
        XI = {
          error: SI
        }
      } finally {
        try {
          AI && !AI.done && (eI = aI.return) && eI.call(aI)
        } finally {
          if (XI) throw XI.error
        }
      }
      return KI
    }

    function GI(II, LI, eI) {
      if (eI || 2 === arguments.length)
        for (var AI, XI = 0, aI = LI.length; XI < aI; XI++) !AI && XI in LI || (AI || (AI = Array.prototype.slice.call(LI, 0, XI)), AI[XI] = LI[XI]);
      return II.concat(AI || Array.prototype.slice.call(LI))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var uI = new Map([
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
      ["Xy", "application/vnd.ms-outlook"]
    ]);

    function yI(II, LI) {
      var eI = function(II) {
        var LI = II.name;
        if (LI && -1 !== LI.lastIndexOf(".") && !II.type) {
          var eI = LI.split(".").pop().toLowerCase(),
            AI = uI.get(eI);
          AI && Object.defineProperty(II, "type", {
            value: AI,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return II
      }(II);
      if ("string" !== typeof eI.path) {
        var AI = II.webkitRelativePath;
        Object.defineProperty(eI, "path", {
          value: "string" === typeof LI ? LI : "string" === typeof AI && AI.length > 0 ? AI : II.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return eI
    }
    var TI = [".DS_Store", "Thumbs.db"];

    function HI(II) {
      return "object" === typeof II && null !== II
    }

    function vI(II) {
      return hI(II.target.files).map((function(II) {
        return yI(II)
      }))
    }

    function cI(II) {
      return KI(this, void 0, void 0, (function() {
        return SI(this, (function(LI) {
          switch (LI.label) {
            case 0:
              return [4, Promise.all(II.map((function(II) {
                return II.getFile()
              })))];
            case 1:
              return [2, LI.sent().map((function(II) {
                return yI(II)
              }))]
          }
        }))
      }))
    }

    function JI(II, LI) {
      return KI(this, void 0, void 0, (function() {
        var eI;
        return SI(this, (function(AI) {
          switch (AI.label) {
            case 0:
              return II.items ? (eI = hI(II.items).filter((function(II) {
                return "file" === II.kind
              })), "drop" !== LI ? [2, eI] : [4, Promise.all(eI.map(pI))]) : [3, 2];
            case 1:
              return [2, BI(zI(AI.sent()))];
            case 2:
              return [2, BI(hI(II.files).map((function(II) {
                return yI(II)
              })))]
          }
        }))
      }))
    }

    function BI(II) {
      return II.filter((function(II) {
        return -1 === TI.indexOf(II.name)
      }))
    }

    function hI(II) {
      if (null === II) return [];
      for (var LI = [], eI = 0; eI < II.length; eI++) {
        var AI = II[eI];
        LI.push(AI)
      }
      return LI
    }

    function pI(II) {
      if ("function" !== typeof II.webkitGetAsEntry) return dI(II);
      var LI = II.webkitGetAsEntry();
      return LI && LI.isDirectory ? wI(LI) : dI(II)
    }

    function zI(II) {
      return II.reduce((function(II, LI) {
        return GI(GI([], fI(II), !1), fI(Array.isArray(LI) ? zI(LI) : [LI]), !1)
      }), [])
    }

    function dI(II) {
      var LI = II.getAsFile();
      if (!LI) return Promise.reject("".concat(II, " is not a File"));
      var eI = yI(LI);
      return Promise.resolve(eI)
    }

    function CI(II) {
      return KI(this, void 0, void 0, (function() {
        return SI(this, (function(LI) {
          return [2, II.isDirectory ? wI(II) : mI(II)]
        }))
      }))
    }

    function wI(II) {
      var LI = II.createReader();
      return new Promise((function(II, eI) {
        var AI = [];
        ! function XI() {
          var aI = this;
          LI.readEntries((function(LI) {
            return KI(aI, void 0, void 0, (function() {
              var aI, KI, fI;
              return SI(this, (function(SI) {
                switch (SI.label) {
                  case 0:
                    if (LI.length) return [3, 5];
                    SI.label = 1;
                  case 1:
                    return SI.trys.push([1, 3, , 4]), [4, Promise.all(AI)];
                  case 2:
                    return aI = SI.sent(), II(aI), [3, 4];
                  case 3:
                    return KI = SI.sent(), eI(KI), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    fI = Promise.all(LI.map(CI)), AI.push(fI), XI(), SI.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(II) {
            eI(II)
          }))
        }()
      }))
    }

    function mI(II) {
      return KI(this, void 0, void 0, (function() {
        return SI(this, (function(LI) {
          return [2, new Promise((function(LI, eI) {
            II.file((function(eI) {
              var AI = yI(eI, II.fullPath);
              LI(AI)
            }), (function(II) {
              eI(II)
            }))
          }))]
        }))
      }))
    }
    var UI = eI(7892);

    function sI(II) {
      return function(II) {
        if (Array.isArray(II)) return OI(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || DI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function FI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? WI(Object(eI), !0).forEach((function(LI) {
          lI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : WI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function lI(II, LI, eI) {
      return LI in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function nI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null == eI) return;
        var AI, XI, aI = [],
          KI = !0,
          SI = !1;
        try {
          for (eI = eI.call(II); !(KI = (AI = eI.next()).done) && (aI.push(AI.value), !LI || aI.length !== LI); KI = !0);
        } catch (fI) {
          SI = !0, XI = fI
        } finally {
          try {
            KI || null == eI.return || eI.return()
          } finally {
            if (SI) throw XI
          }
        }
        return aI
      }(II, LI) || DI(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DI(II, LI) {
      if (II) {
        if ("string" === typeof II) return OI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? OI(II, LI) : void 0
      }
    }

    function OI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    var MI = "file-invalid-type",
      NI = "file-too-large",
      ZI = "file-too-small",
      jI = "too-many-files",
      QI = function(II) {
        II = Array.isArray(II) && 1 === II.length ? II[0] : II;
        var LI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
        return {
          code: MI,
          message: "File type must be ".concat(LI)
        }
      },
      iI = function(II) {
        return {
          code: NI,
          message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
        }
      },
      VI = function(II) {
        return {
          code: ZI,
          message: "File is smaller than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
        }
      },
      EI = {
        code: jI,
        message: "Too many files"
      };

    function xI(II, LI) {
      var eI = "application/x-moz-file" === II.type || (0, UI.b)(II, LI);
      return [eI, eI ? null : QI(LI)]
    }

    function YI(II, LI, eI) {
      if (rI(II.size))
        if (rI(LI) && rI(eI)) {
          if (II.size > eI) return [!1, iI(eI)];
          if (II.size < LI) return [!1, VI(LI)]
        } else {
          if (rI(LI) && II.size < LI) return [!1, VI(LI)];
          if (rI(eI) && II.size > eI) return [!1, iI(eI)]
        } return [!0, null]
    }

    function rI(II) {
      return void 0 !== II && null !== II
    }

    function RI(II) {
      return "function" === typeof II.isPropagationStopped ? II.isPropagationStopped() : "undefined" !== typeof II.cancelBubble && II.cancelBubble
    }

    function qI(II) {
      return II.dataTransfer ? Array.prototype.some.call(II.dataTransfer.types, (function(II) {
        return "Files" === II || "application/x-moz-file" === II
      })) : !!II.target && !!II.target.files
    }

    function tI(II) {
      II.preventDefault()
    }

    function gI() {
      for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
      return function(II) {
        for (var eI = arguments.length, AI = new Array(eI > 1 ? eI - 1 : 0), XI = 1; XI < eI; XI++) AI[XI - 1] = arguments[XI];
        return LI.some((function(LI) {
          return !RI(II) && LI && LI.apply(void 0, [II].concat(AI)), RI(II)
        }))
      }
    }

    function PI(II) {
      return "audio/*" === II || "video/*" === II || "image/*" === II || "text/*" === II || /\w+\/[-+.\w]+/g.test(II)
    }

    function bI(II) {
      return /^.*\.[\w]+$/.test(II)
    }
    var kI = ["children"],
      oI = ["open"],
      IL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      LL = ["refKey", "onChange", "onClick"];

    function eL(II) {
      return function(II) {
        if (Array.isArray(II)) return aL(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || XL(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AL(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null == eI) return;
        var AI, XI, aI = [],
          KI = !0,
          SI = !1;
        try {
          for (eI = eI.call(II); !(KI = (AI = eI.next()).done) && (aI.push(AI.value), !LI || aI.length !== LI); KI = !0);
        } catch (fI) {
          SI = !0, XI = fI
        } finally {
          try {
            KI || null == eI.return || eI.return()
          } finally {
            if (SI) throw XI
          }
        }
        return aI
      }(II, LI) || XL(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XL(II, LI) {
      if (II) {
        if ("string" === typeof II) return aL(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? aL(II, LI) : void 0
      }
    }

    function aL(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function KL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function SL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? KL(Object(eI), !0).forEach((function(LI) {
          fL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : KL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function fL(II, LI, eI) {
      return LI in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function GL(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI, AI, XI = {},
          aI = Object.keys(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || (XI[eI] = II[eI]);
        return XI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    var uL = (0, AI.forwardRef)((function(II, LI) {
      var eI = II.children,
        XI = HL(GL(II, kI)),
        aI = XI.open,
        KI = GL(XI, oI);
      return (0, AI.useImperativeHandle)(LI, (function() {
        return {
          open: aI
        }
      }), [aI]), AI.createElement(AI.Fragment, null, eI(SL(SL({}, KI), {}, {
        open: aI
      })))
    }));
    uL.displayName = "Dropzone";
    var yL = {
      disabled: !1,
      getFilesFromEvent: function(II) {
        return KI(this, void 0, void 0, (function() {
          return SI(this, (function(LI) {
            return HI(II) && HI(II.dataTransfer) ? [2, JI(II.dataTransfer, II.type)] : function(II) {
              return HI(II) && HI(II.target)
            }(II) ? [2, vI(II)] : Array.isArray(II) && II.every((function(II) {
              return "getFile" in II && "function" === typeof II.getFile
            })) ? [2, cI(II)] : [2, []]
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
    uL.defaultProps = yL, uL.propTypes = {
      children: aI().func,
      accept: aI().objectOf(aI().arrayOf(aI().string)),
      multiple: aI().bool,
      preventDropOnDocument: aI().bool,
      noClick: aI().bool,
      noKeyboard: aI().bool,
      noDrag: aI().bool,
      noDragEventsBubbling: aI().bool,
      minSize: aI().number,
      maxSize: aI().number,
      maxFiles: aI().number,
      disabled: aI().bool,
      getFilesFromEvent: aI().func,
      onFileDialogCancel: aI().func,
      onFileDialogOpen: aI().func,
      useFsAccessApi: aI().bool,
      autoFocus: aI().bool,
      onDragEnter: aI().func,
      onDragLeave: aI().func,
      onDragOver: aI().func,
      onDrop: aI().func,
      onDropAccepted: aI().func,
      onDropRejected: aI().func,
      onError: aI().func,
      validator: aI().func
    };
    var TL = {
      kF: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function HL() {
      var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        LI = SL(SL({}, yL), II),
        eI = LI.accept,
        XI = LI.disabled,
        aI = LI.getFilesFromEvent,
        KI = LI.maxSize,
        SI = LI.minSize,
        fI = LI.multiple,
        GI = LI.maxFiles,
        uI = LI.onDragEnter,
        yI = LI.onDragLeave,
        TI = LI.onDragOver,
        HI = LI.onDrop,
        vI = LI.onDropAccepted,
        cI = LI.onDropRejected,
        JI = LI.onFileDialogCancel,
        BI = LI.onFileDialogOpen,
        hI = LI.useFsAccessApi,
        pI = LI.autoFocus,
        zI = LI.preventDropOnDocument,
        dI = LI.noClick,
        CI = LI.noKeyboard,
        wI = LI.noDrag,
        mI = LI.noDragEventsBubbling,
        UI = LI.onError,
        WI = LI.validator,
        DI = (0, AI.useMemo)((function() {
          return function(II) {
            if (rI(II)) return Object.entries(II).reduce((function(II, LI) {
              var eI = nI(LI, 2),
                AI = eI[0],
                XI = eI[1];
              return [].concat(sI(II), [AI], sI(XI))
            }), []).filter((function(II) {
              return PI(II) || bI(II)
            })).join(",")
          }(eI)
        }), [eI]),
        OI = (0, AI.useMemo)((function() {
          return function(II) {
            return rI(II) ? [{
              description: "Files",
              accept: Object.entries(II).filter((function(II) {
                var LI = nI(II, 2),
                  eI = LI[0],
                  AI = LI[1],
                  XI = !0;
                return PI(eI) || (console.warn('Skipped "'.concat(eI, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), XI = !1), Array.isArray(AI) && AI.every(bI) || (console.warn('Skipped "'.concat(eI, '" because an invalid file extension was provided.')), XI = !1), XI
              })).reduce((function(II, LI) {
                var eI = nI(LI, 2),
                  AI = eI[0],
                  XI = eI[1];
                return FI(FI({}, II), {}, lI({}, AI, XI))
              }), {})
            }] : II
          }(eI)
        }), [eI]),
        MI = (0, AI.useMemo)((function() {
          return "function" === typeof BI ? BI : cL
        }), [BI]),
        NI = (0, AI.useMemo)((function() {
          return "function" === typeof JI ? JI : cL
        }), [JI]),
        ZI = (0, AI.useRef)(null),
        jI = (0, AI.useRef)(null),
        QI = AL((0, AI.useReducer)(vL, TL), 2),
        iI = QI[0],
        VI = QI[1],
        kI = iI.kF,
        oI = iI.isFileDialogActive,
        XL = (0, AI.useRef)("undefined" !== typeof window && window.isSecureContext && hI && "showOpenFilePicker" in window),
        aL = function() {
          !XL.current && oI && setTimeout((function() {
            jI.current && (jI.current.files.length || (VI({
              type: "closeDialog"
            }), NI()))
          }), 300)
        };
      (0, AI.useEffect)((function() {
        return window.addEventListener("focus", aL, !1),
          function() {
            window.removeEventListener("focus", aL, !1)
          }
      }), [jI, oI, NI, XL]);
      var KL = (0, AI.useRef)([]),
        uL = function(II) {
          ZI.current && ZI.current.contains(II.target) || (II.preventDefault(), KL.current = [])
        };
      (0, AI.useEffect)((function() {
        return zI && (document.addEventListener("dragover", tI, !1), document.addEventListener("drop", uL, !1)),
          function() {
            zI && (document.removeEventListener("dragover", tI), document.removeEventListener("drop", uL))
          }
      }), [ZI, zI]), (0, AI.useEffect)((function() {
        return !XI && pI && ZI.current && ZI.current.focus(),
          function() {}
      }), [ZI, pI, XI]);
      var HL = (0, AI.useCallback)((function(II) {
          UI ? UI(II) : console.error(II)
        }), [UI]),
        JL = (0, AI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), lL(II), KL.current = [].concat(eL(KL.current), [II.target]), qI(II) && Promise.resolve(aI(II)).then((function(LI) {
            if (!RI(II) || mI) {
              var eI = LI.length,
                AI = eI > 0 && function(II) {
                  var LI = II.files,
                    eI = II.accept,
                    AI = II.minSize,
                    XI = II.maxSize,
                    aI = II.multiple,
                    KI = II.maxFiles,
                    SI = II.validator;
                  return !(!aI && LI.length > 1 || aI && KI >= 1 && LI.length > KI) && LI.every((function(II) {
                    var LI = nI(xI(II, eI), 1)[0],
                      aI = nI(YI(II, AI, XI), 1)[0],
                      KI = SI ? SI(II) : null;
                    return LI && aI && !KI
                  }))
                }({
                  files: LI,
                  accept: DI,
                  minSize: SI,
                  maxSize: KI,
                  multiple: fI,
                  maxFiles: GI,
                  validator: WI
                });
              VI({
                isDragAccept: AI,
                isDragReject: eI > 0 && !AI,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), uI && uI(II)
            }
          })).catch((function(II) {
            return HL(II)
          }))
        }), [aI, uI, HL, mI, DI, SI, KI, fI, GI, WI]),
        BL = (0, AI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), lL(II);
          var LI = qI(II);
          if (LI && II.dataTransfer) try {
            II.dataTransfer.dropEffect = "copy"
          } catch (eI) {}
          return LI && TI && TI(II), !1
        }), [TI, mI]),
        hL = (0, AI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), lL(II);
          var LI = KL.current.filter((function(II) {
              return ZI.current && ZI.current.contains(II)
            })),
            eI = LI.indexOf(II.target); - 1 !== eI && LI.splice(eI, 1), KL.current = LI, LI.length > 0 || (VI({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), qI(II) && yI && yI(II))
        }), [ZI, yI, mI]),
        pL = (0, AI.useCallback)((function(II, LI) {
          var eI = [],
            AI = [];
          II.forEach((function(II) {
            var LI = AL(xI(II, DI), 2),
              XI = LI[0],
              aI = LI[1],
              fI = AL(YI(II, SI, KI), 2),
              GI = fI[0],
              uI = fI[1],
              yI = WI ? WI(II) : null;
            if (XI && GI && !yI) eI.push(II);
            else {
              var TI = [aI, uI];
              yI && (TI = TI.concat(yI)), AI.push({
                file: II,
                errors: TI.filter((function(II) {
                  return II
                }))
              })
            }
          })), (!fI && eI.length > 1 || fI && GI >= 1 && eI.length > GI) && (eI.forEach((function(II) {
            AI.push({
              file: II,
              errors: [EI]
            })
          })), eI.splice(0)), VI({
            acceptedFiles: eI,
            fileRejections: AI,
            type: "setFiles"
          }), HI && HI(eI, AI, LI), AI.length > 0 && cI && cI(AI, LI), eI.length > 0 && vI && vI(eI, LI)
        }), [VI, fI, DI, SI, KI, GI, HI, vI, cI, WI]),
        zL = (0, AI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), lL(II), KL.current = [], qI(II) && Promise.resolve(aI(II)).then((function(LI) {
            RI(II) && !mI || pL(LI, II)
          })).catch((function(II) {
            return HL(II)
          })), VI({
            type: "reset"
          })
        }), [aI, pL, HL, mI]),
        dL = (0, AI.useCallback)((function() {
          if (XL.current) {
            VI({
              type: "openDialog"
            }), MI();
            var II = {
              multiple: fI,
              types: OI
            };
            window.showOpenFilePicker(II).then((function(II) {
              return aI(II)
            })).then((function(II) {
              pL(II, null), VI({
                type: "closeDialog"
              })
            })).catch((function(II) {
              var LI;
              (LI = II) instanceof DOMException && ("AbortError" === LI.name || LI.code === LI.ABORT_ERR) ? (NI(II), VI({
                type: "closeDialog"
              })) : ! function(II) {
                return II instanceof DOMException && ("SecurityError" === II.name || II.code === II.SECURITY_ERR)
              }(II) ? HL(II) : (XL.current = !1, jI.current ? (jI.current.value = null, jI.current.click()) : HL(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else jI.current && (VI({
            type: "openDialog"
          }), MI(), jI.current.value = null, jI.current.click())
        }), [VI, MI, NI, hI, pL, HL, OI, fI]),
        CL = (0, AI.useCallback)((function(II) {
          ZI.current && ZI.current.isEqualNode(II.target) && (" " !== II.key && "Enter" !== II.key && 32 !== II.keyCode && 13 !== II.keyCode || (II.preventDefault(), dL()))
        }), [ZI, dL]),
        wL = (0, AI.useCallback)((function() {
          VI({
            type: "focus"
          })
        }), []),
        mL = (0, AI.useCallback)((function() {
          VI({
            type: "blur"
          })
        }), []),
        UL = (0, AI.useCallback)((function() {
          dI || (! function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(II) {
              return -1 !== II.indexOf("MSIE") || -1 !== II.indexOf("Trident/")
            }(II) || function(II) {
              return -1 !== II.indexOf("Edge/")
            }(II)
          }() ? dL() : setTimeout(dL, 0))
        }), [dI, dL]),
        sL = function(II) {
          return XI ? null : II
        },
        WL = function(II) {
          return CI ? null : sL(II)
        },
        FL = function(II) {
          return wI ? null : sL(II)
        },
        lL = function(II) {
          mI && II.stopPropagation()
        },
        nL = (0, AI.useMemo)((function() {
          return function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              LI = II.refKey,
              eI = void 0 === LI ? "ref" : LI,
              AI = II.role,
              aI = II.onKeyDown,
              KI = II.onFocus,
              SI = II.onBlur,
              fI = II.onClick,
              GI = II.onDragEnter,
              uI = II.onDragOver,
              yI = II.onDragLeave,
              TI = II.onDrop,
              HI = GL(II, IL);
            return SL(SL(fL({
              onKeyDown: WL(gI(aI, CL)),
              onFocus: WL(gI(KI, wL)),
              onBlur: WL(gI(SI, mL)),
              onClick: sL(gI(fI, UL)),
              onDragEnter: FL(gI(GI, JL)),
              onDragOver: FL(gI(uI, BL)),
              onDragLeave: FL(gI(yI, hL)),
              onDrop: FL(gI(TI, zL)),
              role: "string" === typeof AI && "" !== AI ? AI : "presentation"
            }, eI, ZI), XI || CI ? {} : {
              tabIndex: 0
            }), HI)
          }
        }), [ZI, CL, wL, mL, UL, JL, BL, hL, zL, CI, wI, XI]),
        DL = (0, AI.useCallback)((function(II) {
          II.stopPropagation()
        }), []),
        OL = (0, AI.useMemo)((function() {
          return function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              LI = II.refKey,
              eI = void 0 === LI ? "ref" : LI,
              AI = II.onChange,
              XI = II.onClick,
              aI = GL(II, LL);
            return SL(SL({}, fL({
              accept: DI,
              multiple: fI,
              type: "file",
              style: {
                display: "none"
              },
              onChange: sL(gI(AI, zL)),
              onClick: sL(gI(XI, DL)),
              tabIndex: -1
            }, eI, jI)), aI)
          }
        }), [jI, eI, fI, zL, XI]);
      return SL(SL({}, iI), {}, {
        kF: kI && !XI,
        getRootProps: nL,
        getInputProps: OL,
        rootRef: ZI,
        inputRef: jI,
        open: sL(dL)
      })
    }

    function vL(II, LI) {
      switch (LI.type) {
        case "focus":
          return SL(SL({}, II), {}, {
            kF: !0
          });
        case "blur":
          return SL(SL({}, II), {}, {
            kF: !1
          });
        case "openDialog":
          return SL(SL({}, TL), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return SL(SL({}, II), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return SL(SL({}, II), {}, {
            isDragActive: LI.isDragActive,
            isDragAccept: LI.isDragAccept,
            isDragReject: LI.isDragReject
          });
        case "setFiles":
          return SL(SL({}, II), {}, {
            acceptedFiles: LI.acceptedFiles,
            fileRejections: LI.fileRejections
          });
        case "reset":
          return SL({}, TL);
        default:
          return II
      }
    }

    function cL() {}
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);