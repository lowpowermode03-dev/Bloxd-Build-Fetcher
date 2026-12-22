export const id = 151;
export const ids = [151];
export const modules = {
  7988: (FF, LF) => {
    LF.c = function(FF, LF) {
      if (FF && LF) {
        var yF = Array.isArray(LF) ? LF : LF.split(","),
          EF = FF.name || "",
          VF = (FF.type || "").toLowerCase(),
          UF = VF.replace(/\/.*$/, "");
        return yF.some((function(FF) {
          var LF = FF.trim().toLowerCase();
          return "." === LF.charAt(0) ? EF.toLowerCase().endsWith(LF) : LF.endsWith("/*") ? UF === LF.replace(/\/.*$/, "") : VF === LF
        }))
      }
      return !0
    }
  },
  7965: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => CL
    });
    var EF = yF(70),
      VF = yF(7971),
      UF = yF.n(VF);

    function ZF(FF, LF, yF, EF) {
      return new(yF || (yF = Promise))((function(VF, UF) {
        function ZF(FF) {
          try {
            uF(EF.next(FF))
          } catch (LF) {
            UF(LF)
          }
        }

        function pF(FF) {
          try {
            uF(EF.throw(FF))
          } catch (LF) {
            UF(LF)
          }
        }

        function uF(FF) {
          var LF;
          FF.done ? VF(FF.value) : (LF = FF.value, LF instanceof yF ? LF : new yF((function(FF) {
            FF(LF)
          }))).then(ZF, pF)
        }
        uF((EF = EF.apply(FF, LF || [])).next())
      }))
    }

    function pF(FF, LF) {
      var yF, EF, VF, UF, ZF = {
        label: 0,
        sent: function() {
          if (1 & VF[0]) throw VF[1];
          return VF[1]
        },
        trys: [],
        ops: []
      };
      return UF = {
        next: pF(0),
        throw: pF(1),
        return: pF(2)
      }, "function" === typeof Symbol && (UF[Symbol.iterator] = function() {
        return this
      }), UF;

      function pF(pF) {
        return function(uF) {
          return function(pF) {
            if (yF) throw new TypeError("Generator is already executing.");
            for (; UF && (UF = 0, pF[0] && (ZF = 0)), ZF;) try {
              if (yF = 1, EF && (VF = 2 & pF[0] ? EF.return : pF[0] ? EF.throw || ((VF = EF.return) && VF.call(EF), 0) : EF.next) && !(VF = VF.call(EF, pF[1])).done) return VF;
              switch (EF = 0, VF && (pF = [2 & pF[0], VF.value]), pF[0]) {
                case 0:
                case 1:
                  VF = pF;
                  break;
                case 4:
                  return ZF.label++, {
                    value: pF[1],
                    done: !1
                  };
                case 5:
                  ZF.label++, EF = pF[1], pF = [0];
                  continue;
                case 7:
                  pF = ZF.ops.pop(), ZF.trys.pop();
                  continue;
                default:
                  if (!(VF = (VF = ZF.trys).length > 0 && VF[VF.length - 1]) && (6 === pF[0] || 2 === pF[0])) {
                    ZF = 0;
                    continue
                  }
                  if (3 === pF[0] && (!VF || pF[1] > VF[0] && pF[1] < VF[3])) {
                    ZF.label = pF[1];
                    break
                  }
                  if (6 === pF[0] && ZF.label < VF[1]) {
                    ZF.label = VF[1], VF = pF;
                    break
                  }
                  if (VF && ZF.label < VF[2]) {
                    ZF.label = VF[2], ZF.ops.push(pF);
                    break
                  }
                  VF[2] && ZF.ops.pop(), ZF.trys.pop();
                  continue
              }
              pF = LF.call(FF, ZF)
            } catch (uF) {
              pF = [6, uF], EF = 0
            } finally {
              yF = VF = 0
            }
            if (5 & pF[0]) throw pF[1];
            return {
              value: pF[0] ? pF[1] : void 0,
              done: !0
            }
          }([pF, uF])
        }
      }
    }
    Object.create;

    function uF(FF, LF) {
      var yF = "function" === typeof Symbol && FF[Symbol.iterator];
      if (!yF) return FF;
      var EF, VF, UF = yF.call(FF),
        ZF = [];
      try {
        for (;
          (void 0 === LF || LF-- > 0) && !(EF = UF.next()).done;) ZF.push(EF.value)
      } catch (pF) {
        VF = {
          error: pF
        }
      } finally {
        try {
          EF && !EF.done && (yF = UF.return) && yF.call(UF)
        } finally {
          if (VF) throw VF.error
        }
      }
      return ZF
    }

    function HF(FF, LF, yF) {
      if (yF || 2 === arguments.length)
        for (var EF, VF = 0, UF = LF.length; VF < UF; VF++) !EF && VF in LF || (EF || (EF = Array.prototype.slice.call(LF, 0, VF)), EF[VF] = LF[VF]);
      return FF.concat(EF || Array.prototype.slice.call(LF))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var NF = new Map([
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
      ["xN", "application/vnd.ms-outlook"]
    ]);

    function rF(FF, LF) {
      var yF = function(FF) {
        var LF = FF.name;
        if (LF && -1 !== LF.lastIndexOf(".") && !FF.type) {
          var yF = LF.split(".").pop().toLowerCase(),
            EF = NF.get(yF);
          EF && Object.defineProperty(FF, "type", {
            value: EF,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return FF
      }(FF);
      if ("string" !== typeof yF.path) {
        var EF = FF.webkitRelativePath;
        Object.defineProperty(yF, "path", {
          value: "string" === typeof LF ? LF : "string" === typeof EF && EF.length > 0 ? EF : FF.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return yF
    }
    var AF = [".DS_Store", "Thumbs.db"];

    function CF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function JF(FF) {
      return vF(FF.target.files).map((function(FF) {
        return rF(FF)
      }))
    }

    function GF(FF) {
      return ZF(this, void 0, void 0, (function() {
        return pF(this, (function(LF) {
          switch (LF.label) {
            case 0:
              return [4, Promise.all(FF.map((function(FF) {
                return FF.getFile()
              })))];
            case 1:
              return [2, LF.sent().map((function(FF) {
                return rF(FF)
              }))]
          }
        }))
      }))
    }

    function eF(FF, LF) {
      return ZF(this, void 0, void 0, (function() {
        var yF;
        return pF(this, (function(EF) {
          switch (EF.label) {
            case 0:
              return FF.items ? (yF = vF(FF.items).filter((function(FF) {
                return "file" === FF.kind
              })), "drop" !== LF ? [2, yF] : [4, Promise.all(yF.map(QF))]) : [3, 2];
            case 1:
              return [2, bF(MF(EF.sent()))];
            case 2:
              return [2, bF(vF(FF.files).map((function(FF) {
                return rF(FF)
              })))]
          }
        }))
      }))
    }

    function bF(FF) {
      return FF.filter((function(FF) {
        return -1 === AF.indexOf(FF.name)
      }))
    }

    function vF(FF) {
      if (null === FF) return [];
      for (var LF = [], yF = 0; yF < FF.length; yF++) {
        var EF = FF[yF];
        LF.push(EF)
      }
      return LF
    }

    function QF(FF) {
      if ("function" !== typeof FF.webkitGetAsEntry) return wF(FF);
      var LF = FF.webkitGetAsEntry();
      return LF && LF.isDirectory ? RF(LF) : wF(FF)
    }

    function MF(FF) {
      return FF.reduce((function(FF, LF) {
        return HF(HF([], uF(FF), !1), uF(Array.isArray(LF) ? MF(LF) : [LF]), !1)
      }), [])
    }

    function wF(FF) {
      var LF = FF.getAsFile();
      if (!LF) return Promise.reject("".concat(FF, " is not a File"));
      var yF = rF(LF);
      return Promise.resolve(yF)
    }

    function aF(FF) {
      return ZF(this, void 0, void 0, (function() {
        return pF(this, (function(LF) {
          return [2, FF.isDirectory ? RF(FF) : qF(FF)]
        }))
      }))
    }

    function RF(FF) {
      var LF = FF.createReader();
      return new Promise((function(FF, yF) {
        var EF = [];
        ! function VF() {
          var UF = this;
          LF.readEntries((function(LF) {
            return ZF(UF, void 0, void 0, (function() {
              var UF, ZF, uF;
              return pF(this, (function(pF) {
                switch (pF.label) {
                  case 0:
                    if (LF.length) return [3, 5];
                    pF.label = 1;
                  case 1:
                    return pF.trys.push([1, 3, , 4]), [4, Promise.all(EF)];
                  case 2:
                    return UF = pF.sent(), FF(UF), [3, 4];
                  case 3:
                    return ZF = pF.sent(), yF(ZF), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    uF = Promise.all(LF.map(aF)), EF.push(uF), VF(), pF.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(FF) {
            yF(FF)
          }))
        }()
      }))
    }

    function qF(FF) {
      return ZF(this, void 0, void 0, (function() {
        return pF(this, (function(LF) {
          return [2, new Promise((function(LF, yF) {
            FF.file((function(yF) {
              var EF = rF(yF, FF.fullPath);
              LF(EF)
            }), (function(FF) {
              yF(FF)
            }))
          }))]
        }))
      }))
    }
    var gF = yF(7988);

    function fF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return IF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || nF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tF(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function XF(FF) {
      for (var LF = 1; LF < arguments.length; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? tF(Object(yF), !0).forEach((function(LF) {
          kF(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : tF(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }

    function kF(FF, LF, yF) {
      return LF in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function PF(FF, LF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, LF) {
        var yF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null == yF) return;
        var EF, VF, UF = [],
          ZF = !0,
          pF = !1;
        try {
          for (yF = yF.call(FF); !(ZF = (EF = yF.next()).done) && (UF.push(EF.value), !LF || UF.length !== LF); ZF = !0);
        } catch (uF) {
          pF = !0, VF = uF
        } finally {
          try {
            ZF || null == yF.return || yF.return()
          } finally {
            if (pF) throw VF
          }
        }
        return UF
      }(FF, LF) || nF(FF, LF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nF(FF, LF) {
      if (FF) {
        if ("string" === typeof FF) return IF(FF, LF);
        var yF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === yF && FF.constructor && (yF = FF.constructor.name), "Map" === yF || "Set" === yF ? Array.from(FF) : "Arguments" === yF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yF) ? IF(FF, LF) : void 0
      }
    }

    function IF(FF, LF) {
      (null == LF || LF > FF.length) && (LF = FF.length);
      for (var yF = 0, EF = new Array(LF); yF < LF; yF++) EF[yF] = FF[yF];
      return EF
    }
    var DF = "file-invalid-type",
      WF = "file-too-large",
      KF = "file-too-small",
      cF = "too-many-files",
      mF = function(FF) {
        FF = Array.isArray(FF) && 1 === FF.length ? FF[0] : FF;
        var LF = Array.isArray(FF) ? "one of ".concat(FF.join(", ")) : FF;
        return {
          code: DF,
          message: "File type must be ".concat(LF)
        }
      },
      hF = function(FF) {
        return {
          code: WF,
          message: "File is larger than ".concat(FF, " ").concat(1 === FF ? "byte" : "bytes")
        }
      },
      zF = function(FF) {
        return {
          code: KF,
          message: "File is smaller than ".concat(FF, " ").concat(1 === FF ? "byte" : "bytes")
        }
      },
      BF = {
        code: cF,
        message: "Too many files"
      };

    function oF(FF, LF) {
      var yF = "application/x-moz-file" === FF.type || (0, gF.c)(FF, LF);
      return [yF, yF ? null : mF(LF)]
    }

    function sF(FF, LF, yF) {
      if (SF(FF.size))
        if (SF(LF) && SF(yF)) {
          if (FF.size > yF) return [!1, hF(yF)];
          if (FF.size < LF) return [!1, zF(LF)]
        } else {
          if (SF(LF) && FF.size < LF) return [!1, zF(LF)];
          if (SF(yF) && FF.size > yF) return [!1, hF(yF)]
        } return [!0, null]
    }

    function SF(FF) {
      return void 0 !== FF && null !== FF
    }

    function lF(FF) {
      return "function" === typeof FF.isPropagationStopped ? FF.isPropagationStopped() : "undefined" !== typeof FF.cancelBubble && FF.cancelBubble
    }

    function OF(FF) {
      return FF.dataTransfer ? Array.prototype.some.call(FF.dataTransfer.types, (function(FF) {
        return "Files" === FF || "application/x-moz-file" === FF
      })) : !!FF.target && !!FF.target.files
    }

    function jF(FF) {
      FF.preventDefault()
    }

    function YF() {
      for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
      return function(FF) {
        for (var yF = arguments.length, EF = new Array(yF > 1 ? yF - 1 : 0), VF = 1; VF < yF; VF++) EF[VF - 1] = arguments[VF];
        return LF.some((function(LF) {
          return !lF(FF) && LF && LF.apply(void 0, [FF].concat(EF)), lF(FF)
        }))
      }
    }

    function xF(FF) {
      return "audio/*" === FF || "video/*" === FF || "image/*" === FF || "text/*" === FF || /\w+\/[-+.\w]+/g.test(FF)
    }

    function TF(FF) {
      return /^.*\.[\w]+$/.test(FF)
    }
    var iF = ["children"],
      dF = ["open"],
      FL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      LL = ["refKey", "onChange", "onClick"];

    function yL(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return UL(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || VL(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function EL(FF, LF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, LF) {
        var yF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null == yF) return;
        var EF, VF, UF = [],
          ZF = !0,
          pF = !1;
        try {
          for (yF = yF.call(FF); !(ZF = (EF = yF.next()).done) && (UF.push(EF.value), !LF || UF.length !== LF); ZF = !0);
        } catch (uF) {
          pF = !0, VF = uF
        } finally {
          try {
            ZF || null == yF.return || yF.return()
          } finally {
            if (pF) throw VF
          }
        }
        return UF
      }(FF, LF) || VL(FF, LF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VL(FF, LF) {
      if (FF) {
        if ("string" === typeof FF) return UL(FF, LF);
        var yF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === yF && FF.constructor && (yF = FF.constructor.name), "Map" === yF || "Set" === yF ? Array.from(FF) : "Arguments" === yF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yF) ? UL(FF, LF) : void 0
      }
    }

    function UL(FF, LF) {
      (null == LF || LF > FF.length) && (LF = FF.length);
      for (var yF = 0, EF = new Array(LF); yF < LF; yF++) EF[yF] = FF[yF];
      return EF
    }

    function ZL(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function pL(FF) {
      for (var LF = 1; LF < arguments.length; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? ZL(Object(yF), !0).forEach((function(LF) {
          uL(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : ZL(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }

    function uL(FF, LF, yF) {
      return LF in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function HL(FF, LF) {
      if (null == FF) return {};
      var yF, EF, VF = function(FF, LF) {
        if (null == FF) return {};
        var yF, EF, VF = {},
          UF = Object.keys(FF);
        for (EF = 0; EF < UF.length; EF++) yF = UF[EF], LF.indexOf(yF) >= 0 || (VF[yF] = FF[yF]);
        return VF
      }(FF, LF);
      if (Object.getOwnPropertySymbols) {
        var UF = Object.getOwnPropertySymbols(FF);
        for (EF = 0; EF < UF.length; EF++) yF = UF[EF], LF.indexOf(yF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, yF) && (VF[yF] = FF[yF])
      }
      return VF
    }
    var NL = (0, EF.forwardRef)((function(FF, LF) {
      var yF = FF.children,
        VF = CL(HL(FF, iF)),
        UF = VF.open,
        ZF = HL(VF, dF);
      return (0, EF.useImperativeHandle)(LF, (function() {
        return {
          open: UF
        }
      }), [UF]), EF.createElement(EF.Fragment, null, yF(pL(pL({}, ZF), {}, {
        open: UF
      })))
    }));
    NL.displayName = "Dropzone";
    var rL = {
      disabled: !1,
      getFilesFromEvent: function(FF) {
        return ZF(this, void 0, void 0, (function() {
          return pF(this, (function(LF) {
            return CF(FF) && CF(FF.dataTransfer) ? [2, eF(FF.dataTransfer, FF.type)] : function(FF) {
              return CF(FF) && CF(FF.target)
            }(FF) ? [2, JF(FF)] : Array.isArray(FF) && FF.every((function(FF) {
              return "getFile" in FF && "function" === typeof FF.getFile
            })) ? [2, GF(FF)] : [2, []]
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
    NL.defaultProps = rL, NL.propTypes = {
      children: UF().func,
      accept: UF().objectOf(UF().arrayOf(UF().string)),
      multiple: UF().bool,
      preventDropOnDocument: UF().bool,
      noClick: UF().bool,
      noKeyboard: UF().bool,
      noDrag: UF().bool,
      noDragEventsBubbling: UF().bool,
      minSize: UF().number,
      maxSize: UF().number,
      maxFiles: UF().number,
      disabled: UF().bool,
      getFilesFromEvent: UF().func,
      onFileDialogCancel: UF().func,
      onFileDialogOpen: UF().func,
      useFsAccessApi: UF().bool,
      autoFocus: UF().bool,
      onDragEnter: UF().func,
      onDragLeave: UF().func,
      onDragOver: UF().func,
      onDrop: UF().func,
      onDropAccepted: UF().func,
      onDropRejected: UF().func,
      onError: UF().func,
      validator: UF().func
    };
    var AL = {
      nD: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function CL() {
      var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        LF = pL(pL({}, rL), FF),
        yF = LF.accept,
        VF = LF.disabled,
        UF = LF.getFilesFromEvent,
        ZF = LF.maxSize,
        pF = LF.minSize,
        uF = LF.multiple,
        HF = LF.maxFiles,
        NF = LF.onDragEnter,
        rF = LF.onDragLeave,
        AF = LF.onDragOver,
        CF = LF.onDrop,
        JF = LF.onDropAccepted,
        GF = LF.onDropRejected,
        eF = LF.onFileDialogCancel,
        bF = LF.onFileDialogOpen,
        vF = LF.useFsAccessApi,
        QF = LF.autoFocus,
        MF = LF.preventDropOnDocument,
        wF = LF.noClick,
        aF = LF.noKeyboard,
        RF = LF.noDrag,
        qF = LF.noDragEventsBubbling,
        gF = LF.onError,
        tF = LF.validator,
        nF = (0, EF.useMemo)((function() {
          return function(FF) {
            if (SF(FF)) return Object.entries(FF).reduce((function(FF, LF) {
              var yF = PF(LF, 2),
                EF = yF[0],
                VF = yF[1];
              return [].concat(fF(FF), [EF], fF(VF))
            }), []).filter((function(FF) {
              return xF(FF) || TF(FF)
            })).join(",")
          }(yF)
        }), [yF]),
        IF = (0, EF.useMemo)((function() {
          return function(FF) {
            return SF(FF) ? [{
              description: "Files",
              accept: Object.entries(FF).filter((function(FF) {
                var LF = PF(FF, 2),
                  yF = LF[0],
                  EF = LF[1],
                  VF = !0;
                return xF(yF) || (console.warn('Skipped "'.concat(yF, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), VF = !1), Array.isArray(EF) && EF.every(TF) || (console.warn('Skipped "'.concat(yF, '" because an invalid file extension was provided.')), VF = !1), VF
              })).reduce((function(FF, LF) {
                var yF = PF(LF, 2),
                  EF = yF[0],
                  VF = yF[1];
                return XF(XF({}, FF), {}, kF({}, EF, VF))
              }), {})
            }] : FF
          }(yF)
        }), [yF]),
        DF = (0, EF.useMemo)((function() {
          return "function" === typeof bF ? bF : GL
        }), [bF]),
        WF = (0, EF.useMemo)((function() {
          return "function" === typeof eF ? eF : GL
        }), [eF]),
        KF = (0, EF.useRef)(null),
        cF = (0, EF.useRef)(null),
        mF = EL((0, EF.useReducer)(JL, AL), 2),
        hF = mF[0],
        zF = mF[1],
        iF = hF.nD,
        dF = hF.isFileDialogActive,
        VL = (0, EF.useRef)("undefined" !== typeof window && window.isSecureContext && vF && "showOpenFilePicker" in window),
        UL = function() {
          !VL.current && dF && setTimeout((function() {
            cF.current && (cF.current.files.length || (zF({
              type: "closeDialog"
            }), WF()))
          }), 300)
        };
      (0, EF.useEffect)((function() {
        return window.addEventListener("focus", UL, !1),
          function() {
            window.removeEventListener("focus", UL, !1)
          }
      }), [cF, dF, WF, VL]);
      var ZL = (0, EF.useRef)([]),
        NL = function(FF) {
          KF.current && KF.current.contains(FF.target) || (FF.preventDefault(), ZL.current = [])
        };
      (0, EF.useEffect)((function() {
        return MF && (document.addEventListener("dragover", jF, !1), document.addEventListener("drop", NL, !1)),
          function() {
            MF && (document.removeEventListener("dragover", jF), document.removeEventListener("drop", NL))
          }
      }), [KF, MF]), (0, EF.useEffect)((function() {
        return !VF && QF && KF.current && KF.current.focus(),
          function() {}
      }), [KF, QF, VF]);
      var CL = (0, EF.useCallback)((function(FF) {
          gF ? gF(FF) : console.error(FF)
        }), [gF]),
        eL = (0, EF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), kL(FF), ZL.current = [].concat(yL(ZL.current), [FF.target]), OF(FF) && Promise.resolve(UF(FF)).then((function(LF) {
            if (!lF(FF) || qF) {
              var yF = LF.length,
                EF = yF > 0 && function(FF) {
                  var LF = FF.files,
                    yF = FF.accept,
                    EF = FF.minSize,
                    VF = FF.maxSize,
                    UF = FF.multiple,
                    ZF = FF.maxFiles,
                    pF = FF.validator;
                  return !(!UF && LF.length > 1 || UF && ZF >= 1 && LF.length > ZF) && LF.every((function(FF) {
                    var LF = PF(oF(FF, yF), 1)[0],
                      UF = PF(sF(FF, EF, VF), 1)[0],
                      ZF = pF ? pF(FF) : null;
                    return LF && UF && !ZF
                  }))
                }({
                  files: LF,
                  accept: nF,
                  minSize: pF,
                  maxSize: ZF,
                  multiple: uF,
                  maxFiles: HF,
                  validator: tF
                });
              zF({
                isDragAccept: EF,
                isDragReject: yF > 0 && !EF,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), NF && NF(FF)
            }
          })).catch((function(FF) {
            return CL(FF)
          }))
        }), [UF, NF, CL, qF, nF, pF, ZF, uF, HF, tF]),
        bL = (0, EF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), kL(FF);
          var LF = OF(FF);
          if (LF && FF.dataTransfer) try {
            FF.dataTransfer.dropEffect = "copy"
          } catch (yF) {}
          return LF && AF && AF(FF), !1
        }), [AF, qF]),
        vL = (0, EF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), kL(FF);
          var LF = ZL.current.filter((function(FF) {
              return KF.current && KF.current.contains(FF)
            })),
            yF = LF.indexOf(FF.target); - 1 !== yF && LF.splice(yF, 1), ZL.current = LF, LF.length > 0 || (zF({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), OF(FF) && rF && rF(FF))
        }), [KF, rF, qF]),
        QL = (0, EF.useCallback)((function(FF, LF) {
          var yF = [],
            EF = [];
          FF.forEach((function(FF) {
            var LF = EL(oF(FF, nF), 2),
              VF = LF[0],
              UF = LF[1],
              uF = EL(sF(FF, pF, ZF), 2),
              HF = uF[0],
              NF = uF[1],
              rF = tF ? tF(FF) : null;
            if (VF && HF && !rF) yF.push(FF);
            else {
              var AF = [UF, NF];
              rF && (AF = AF.concat(rF)), EF.push({
                file: FF,
                errors: AF.filter((function(FF) {
                  return FF
                }))
              })
            }
          })), (!uF && yF.length > 1 || uF && HF >= 1 && yF.length > HF) && (yF.forEach((function(FF) {
            EF.push({
              file: FF,
              errors: [BF]
            })
          })), yF.splice(0)), zF({
            acceptedFiles: yF,
            fileRejections: EF,
            type: "setFiles"
          }), CF && CF(yF, EF, LF), EF.length > 0 && GF && GF(EF, LF), yF.length > 0 && JF && JF(yF, LF)
        }), [zF, uF, nF, pF, ZF, HF, CF, JF, GF, tF]),
        ML = (0, EF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), kL(FF), ZL.current = [], OF(FF) && Promise.resolve(UF(FF)).then((function(LF) {
            lF(FF) && !qF || QL(LF, FF)
          })).catch((function(FF) {
            return CL(FF)
          })), zF({
            type: "reset"
          })
        }), [UF, QL, CL, qF]),
        wL = (0, EF.useCallback)((function() {
          if (VL.current) {
            zF({
              type: "openDialog"
            }), DF();
            var FF = {
              multiple: uF,
              types: IF
            };
            window.showOpenFilePicker(FF).then((function(FF) {
              return UF(FF)
            })).then((function(FF) {
              QL(FF, null), zF({
                type: "closeDialog"
              })
            })).catch((function(FF) {
              var LF;
              (LF = FF) instanceof DOMException && ("AbortError" === LF.name || LF.code === LF.ABORT_ERR) ? (WF(FF), zF({
                type: "closeDialog"
              })) : ! function(FF) {
                return FF instanceof DOMException && ("SecurityError" === FF.name || FF.code === FF.SECURITY_ERR)
              }(FF) ? CL(FF) : (VL.current = !1, cF.current ? (cF.current.value = null, cF.current.click()) : CL(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else cF.current && (zF({
            type: "openDialog"
          }), DF(), cF.current.value = null, cF.current.click())
        }), [zF, DF, WF, vF, QL, CL, IF, uF]),
        aL = (0, EF.useCallback)((function(FF) {
          KF.current && KF.current.isEqualNode(FF.target) && (" " !== FF.key && "Enter" !== FF.key && 32 !== FF.keyCode && 13 !== FF.keyCode || (FF.preventDefault(), wL()))
        }), [KF, wL]),
        RL = (0, EF.useCallback)((function() {
          zF({
            type: "focus"
          })
        }), []),
        qL = (0, EF.useCallback)((function() {
          zF({
            type: "blur"
          })
        }), []),
        gL = (0, EF.useCallback)((function() {
          wF || (! function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(FF) {
              return -1 !== FF.indexOf("MSIE") || -1 !== FF.indexOf("Trident/")
            }(FF) || function(FF) {
              return -1 !== FF.indexOf("Edge/")
            }(FF)
          }() ? wL() : setTimeout(wL, 0))
        }), [wF, wL]),
        fL = function(FF) {
          return VF ? null : FF
        },
        tL = function(FF) {
          return aF ? null : fL(FF)
        },
        XL = function(FF) {
          return RF ? null : fL(FF)
        },
        kL = function(FF) {
          qF && FF.stopPropagation()
        },
        PL = (0, EF.useMemo)((function() {
          return function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              LF = FF.refKey,
              yF = void 0 === LF ? "ref" : LF,
              EF = FF.role,
              UF = FF.onKeyDown,
              ZF = FF.onFocus,
              pF = FF.onBlur,
              uF = FF.onClick,
              HF = FF.onDragEnter,
              NF = FF.onDragOver,
              rF = FF.onDragLeave,
              AF = FF.onDrop,
              CF = HL(FF, FL);
            return pL(pL(uL({
              onKeyDown: tL(YF(UF, aL)),
              onFocus: tL(YF(ZF, RL)),
              onBlur: tL(YF(pF, qL)),
              onClick: fL(YF(uF, gL)),
              onDragEnter: XL(YF(HF, eL)),
              onDragOver: XL(YF(NF, bL)),
              onDragLeave: XL(YF(rF, vL)),
              onDrop: XL(YF(AF, ML)),
              role: "string" === typeof EF && "" !== EF ? EF : "presentation"
            }, yF, KF), VF || aF ? {} : {
              tabIndex: 0
            }), CF)
          }
        }), [KF, aL, RL, qL, gL, eL, bL, vL, ML, aF, RF, VF]),
        nL = (0, EF.useCallback)((function(FF) {
          FF.stopPropagation()
        }), []),
        IL = (0, EF.useMemo)((function() {
          return function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              LF = FF.refKey,
              yF = void 0 === LF ? "ref" : LF,
              EF = FF.onChange,
              VF = FF.onClick,
              UF = HL(FF, LL);
            return pL(pL({}, uL({
              accept: nF,
              multiple: uF,
              type: "file",
              style: {
                display: "none"
              },
              onChange: fL(YF(EF, ML)),
              onClick: fL(YF(VF, nL)),
              tabIndex: -1
            }, yF, cF)), UF)
          }
        }), [cF, yF, uF, ML, VF]);
      return pL(pL({}, hF), {}, {
        nD: iF && !VF,
        getRootProps: PL,
        getInputProps: IL,
        rootRef: KF,
        inputRef: cF,
        open: fL(wL)
      })
    }

    function JL(FF, LF) {
      switch (LF.type) {
        case "focus":
          return pL(pL({}, FF), {}, {
            nD: !0
          });
        case "blur":
          return pL(pL({}, FF), {}, {
            nD: !1
          });
        case "openDialog":
          return pL(pL({}, AL), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return pL(pL({}, FF), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return pL(pL({}, FF), {}, {
            isDragActive: LF.isDragActive,
            isDragAccept: LF.isDragAccept,
            isDragReject: LF.isDragReject
          });
        case "setFiles":
          return pL(pL({}, FF), {}, {
            acceptedFiles: LF.acceptedFiles,
            fileRejections: LF.fileRejections
          });
        case "reset":
          return pL({}, AL);
        default:
          return FF
      }
    }

    function GL() {}
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);