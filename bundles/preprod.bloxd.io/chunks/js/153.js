export const id = 153;
export const ids = [153];
export const modules = {
  8093: (VV, GV) => {
    GV.d = function(VV, GV) {
      if (VV && GV) {
        var FV = Array.isArray(GV) ? GV : GV.split(","),
          kV = VV.name || "",
          iV = (VV.type || "").toLowerCase(),
          lV = iV.replace(/\/.*$/, "");
        return FV.some((function(VV) {
          var GV = VV.trim().toLowerCase();
          return "." === GV.charAt(0) ? kV.toLowerCase().endsWith(GV) : GV.endsWith("/*") ? lV === GV.replace(/\/.*$/, "") : iV === GV
        }))
      }
      return !0
    }
  },
  8070: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => LG
    });
    var kV = FV(76),
      iV = FV(8078),
      lV = FV.n(iV);

    function fV(VV, GV, FV, kV) {
      return new(FV || (FV = Promise))((function(iV, lV) {
        function fV(VV) {
          try {
            yV(kV.next(VV))
          } catch (GV) {
            lV(GV)
          }
        }

        function KV(VV) {
          try {
            yV(kV.throw(VV))
          } catch (GV) {
            lV(GV)
          }
        }

        function yV(VV) {
          var GV;
          VV.done ? iV(VV.value) : (GV = VV.value, GV instanceof FV ? GV : new FV((function(VV) {
            VV(GV)
          }))).then(fV, KV)
        }
        yV((kV = kV.apply(VV, GV || [])).next())
      }))
    }

    function KV(VV, GV) {
      var FV, kV, iV, lV, fV = {
        label: 0,
        sent: function() {
          if (1 & iV[0]) throw iV[1];
          return iV[1]
        },
        trys: [],
        ops: []
      };
      return lV = {
        next: KV(0),
        throw: KV(1),
        return: KV(2)
      }, "function" === typeof Symbol && (lV[Symbol.iterator] = function() {
        return this
      }), lV;

      function KV(KV) {
        return function(yV) {
          return function(KV) {
            if (FV) throw new TypeError("Generator is already executing.");
            for (; lV && (lV = 0, KV[0] && (fV = 0)), fV;) try {
              if (FV = 1, kV && (iV = 2 & KV[0] ? kV.return : KV[0] ? kV.throw || ((iV = kV.return) && iV.call(kV), 0) : kV.next) && !(iV = iV.call(kV, KV[1])).done) return iV;
              switch (kV = 0, iV && (KV = [2 & KV[0], iV.value]), KV[0]) {
                case 0:
                case 1:
                  iV = KV;
                  break;
                case 4:
                  return fV.label++, {
                    value: KV[1],
                    done: !1
                  };
                case 5:
                  fV.label++, kV = KV[1], KV = [0];
                  continue;
                case 7:
                  KV = fV.ops.pop(), fV.trys.pop();
                  continue;
                default:
                  if (!(iV = (iV = fV.trys).length > 0 && iV[iV.length - 1]) && (6 === KV[0] || 2 === KV[0])) {
                    fV = 0;
                    continue
                  }
                  if (3 === KV[0] && (!iV || KV[1] > iV[0] && KV[1] < iV[3])) {
                    fV.label = KV[1];
                    break
                  }
                  if (6 === KV[0] && fV.label < iV[1]) {
                    fV.label = iV[1], iV = KV;
                    break
                  }
                  if (iV && fV.label < iV[2]) {
                    fV.label = iV[2], fV.ops.push(KV);
                    break
                  }
                  iV[2] && fV.ops.pop(), fV.trys.pop();
                  continue
              }
              KV = GV.call(VV, fV)
            } catch (yV) {
              KV = [6, yV], kV = 0
            } finally {
              FV = iV = 0
            }
            if (5 & KV[0]) throw KV[1];
            return {
              value: KV[0] ? KV[1] : void 0,
              done: !0
            }
          }([KV, yV])
        }
      }
    }
    Object.create;

    function yV(VV, GV) {
      var FV = "function" === typeof Symbol && VV[Symbol.iterator];
      if (!FV) return VV;
      var kV, iV, lV = FV.call(VV),
        fV = [];
      try {
        for (;
          (void 0 === GV || GV-- > 0) && !(kV = lV.next()).done;) fV.push(kV.value)
      } catch (KV) {
        iV = {
          error: KV
        }
      } finally {
        try {
          kV && !kV.done && (FV = lV.return) && FV.call(lV)
        } finally {
          if (iV) throw iV.error
        }
      }
      return fV
    }

    function IV(VV, GV, FV) {
      if (FV || 2 === arguments.length)
        for (var kV, iV = 0, lV = GV.length; iV < lV; iV++) !kV && iV in GV || (kV || (kV = Array.prototype.slice.call(GV, 0, iV)), kV[iV] = GV[iV]);
      return VV.concat(kV || Array.prototype.slice.call(GV))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var dV = new Map([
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
      ["Nd", "application/vnd.ms-outlook"]
    ]);

    function XV(VV, GV) {
      var FV = function(VV) {
        var GV = VV.name;
        if (GV && -1 !== GV.lastIndexOf(".") && !VV.type) {
          var FV = GV.split(".").pop().toLowerCase(),
            kV = dV.get(FV);
          kV && Object.defineProperty(VV, "type", {
            value: kV,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return VV
      }(VV);
      if ("string" !== typeof FV.path) {
        var kV = VV.webkitRelativePath;
        Object.defineProperty(FV, "path", {
          value: "string" === typeof GV ? GV : "string" === typeof kV && kV.length > 0 ? kV : VV.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return FV
    }
    var MV = [".DS_Store", "Thumbs.db"];

    function LV(VV) {
      return "object" === typeof VV && null !== VV
    }

    function jV(VV) {
      return YV(VV.target.files).map((function(VV) {
        return XV(VV)
      }))
    }

    function RV(VV) {
      return fV(this, void 0, void 0, (function() {
        return KV(this, (function(GV) {
          switch (GV.label) {
            case 0:
              return [4, Promise.all(VV.map((function(VV) {
                return VV.getFile()
              })))];
            case 1:
              return [2, GV.sent().map((function(VV) {
                return XV(VV)
              }))]
          }
        }))
      }))
    }

    function eV(VV, GV) {
      return fV(this, void 0, void 0, (function() {
        var FV;
        return KV(this, (function(kV) {
          switch (kV.label) {
            case 0:
              return VV.items ? (FV = YV(VV.items).filter((function(VV) {
                return "file" === VV.kind
              })), "drop" !== GV ? [2, FV] : [4, Promise.all(FV.map(wV))]) : [3, 2];
            case 1:
              return [2, gV(oV(kV.sent()))];
            case 2:
              return [2, gV(YV(VV.files).map((function(VV) {
                return XV(VV)
              })))]
          }
        }))
      }))
    }

    function gV(VV) {
      return VV.filter((function(VV) {
        return -1 === MV.indexOf(VV.name)
      }))
    }

    function YV(VV) {
      if (null === VV) return [];
      for (var GV = [], FV = 0; FV < VV.length; FV++) {
        var kV = VV[FV];
        GV.push(kV)
      }
      return GV
    }

    function wV(VV) {
      if ("function" !== typeof VV.webkitGetAsEntry) return OV(VV);
      var GV = VV.webkitGetAsEntry();
      return GV && GV.isDirectory ? qV(GV) : OV(VV)
    }

    function oV(VV) {
      return VV.reduce((function(VV, GV) {
        return IV(IV([], yV(VV), !1), yV(Array.isArray(GV) ? oV(GV) : [GV]), !1)
      }), [])
    }

    function OV(VV) {
      var GV = VV.getAsFile();
      if (!GV) return Promise.reject("".concat(VV, " is not a File"));
      var FV = XV(GV);
      return Promise.resolve(FV)
    }

    function tV(VV) {
      return fV(this, void 0, void 0, (function() {
        return KV(this, (function(GV) {
          return [2, VV.isDirectory ? qV(VV) : AV(VV)]
        }))
      }))
    }

    function qV(VV) {
      var GV = VV.createReader();
      return new Promise((function(VV, FV) {
        var kV = [];
        ! function iV() {
          var lV = this;
          GV.readEntries((function(GV) {
            return fV(lV, void 0, void 0, (function() {
              var lV, fV, yV;
              return KV(this, (function(KV) {
                switch (KV.label) {
                  case 0:
                    if (GV.length) return [3, 5];
                    KV.label = 1;
                  case 1:
                    return KV.trys.push([1, 3, , 4]), [4, Promise.all(kV)];
                  case 2:
                    return lV = KV.sent(), VV(lV), [3, 4];
                  case 3:
                    return fV = KV.sent(), FV(fV), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    yV = Promise.all(GV.map(tV)), kV.push(yV), iV(), KV.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(VV) {
            FV(VV)
          }))
        }()
      }))
    }

    function AV(VV) {
      return fV(this, void 0, void 0, (function() {
        return KV(this, (function(GV) {
          return [2, new Promise((function(GV, FV) {
            VV.file((function(FV) {
              var kV = XV(FV, VV.fullPath);
              GV(kV)
            }), (function(VV) {
              FV(VV)
            }))
          }))]
        }))
      }))
    }
    var TV = FV(8093);

    function cV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return CV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || DV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function aV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? pV(Object(FV), !0).forEach((function(GV) {
          BV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : pV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function BV(VV, GV, FV) {
      return GV in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function mV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null == FV) return;
        var kV, iV, lV = [],
          fV = !0,
          KV = !1;
        try {
          for (FV = FV.call(VV); !(fV = (kV = FV.next()).done) && (lV.push(kV.value), !GV || lV.length !== GV); fV = !0);
        } catch (yV) {
          KV = !0, iV = yV
        } finally {
          try {
            fV || null == FV.return || FV.return()
          } finally {
            if (KV) throw iV
          }
        }
        return lV
      }(VV, GV) || DV(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DV(VV, GV) {
      if (VV) {
        if ("string" === typeof VV) return CV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? CV(VV, GV) : void 0
      }
    }

    function CV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    var UV = "file-invalid-type",
      JV = "file-too-large",
      EV = "file-too-small",
      uV = "too-many-files",
      rV = function(VV) {
        VV = Array.isArray(VV) && 1 === VV.length ? VV[0] : VV;
        var GV = Array.isArray(VV) ? "one of ".concat(VV.join(", ")) : VV;
        return {
          code: UV,
          message: "File type must be ".concat(GV)
        }
      },
      ZV = function(VV) {
        return {
          code: JV,
          message: "File is larger than ".concat(VV, " ").concat(1 === VV ? "byte" : "bytes")
        }
      },
      WV = function(VV) {
        return {
          code: EV,
          message: "File is smaller than ".concat(VV, " ").concat(1 === VV ? "byte" : "bytes")
        }
      },
      vV = {
        code: uV,
        message: "Too many files"
      };

    function SV(VV, GV) {
      var FV = "application/x-moz-file" === VV.type || (0, TV.d)(VV, GV);
      return [FV, FV ? null : rV(GV)]
    }

    function PV(VV, GV, FV) {
      if (HV(VV.size))
        if (HV(GV) && HV(FV)) {
          if (VV.size > FV) return [!1, ZV(FV)];
          if (VV.size < GV) return [!1, WV(GV)]
        } else {
          if (HV(GV) && VV.size < GV) return [!1, WV(GV)];
          if (HV(FV) && VV.size > FV) return [!1, ZV(FV)]
        } return [!0, null]
    }

    function HV(VV) {
      return void 0 !== VV && null !== VV
    }

    function nV(VV) {
      return "function" === typeof VV.isPropagationStopped ? VV.isPropagationStopped() : "undefined" !== typeof VV.cancelBubble && VV.cancelBubble
    }

    function xV(VV) {
      return VV.dataTransfer ? Array.prototype.some.call(VV.dataTransfer.types, (function(VV) {
        return "Files" === VV || "application/x-moz-file" === VV
      })) : !!VV.target && !!VV.target.files
    }

    function sV(VV) {
      VV.preventDefault()
    }

    function NV() {
      for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
      return function(VV) {
        for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
        return GV.some((function(GV) {
          return !nV(VV) && GV && GV.apply(void 0, [VV].concat(kV)), nV(VV)
        }))
      }
    }

    function zV(VV) {
      return "audio/*" === VV || "video/*" === VV || "image/*" === VV || "text/*" === VV || /\w+\/[-+.\w]+/g.test(VV)
    }

    function bV(VV) {
      return /^.*\.[\w]+$/.test(VV)
    }
    var hV = ["children"],
      QV = ["open"],
      VG = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      GG = ["refKey", "onChange", "onClick"];

    function FG(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return lG(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || iG(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kG(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null == FV) return;
        var kV, iV, lV = [],
          fV = !0,
          KV = !1;
        try {
          for (FV = FV.call(VV); !(fV = (kV = FV.next()).done) && (lV.push(kV.value), !GV || lV.length !== GV); fV = !0);
        } catch (yV) {
          KV = !0, iV = yV
        } finally {
          try {
            fV || null == FV.return || FV.return()
          } finally {
            if (KV) throw iV
          }
        }
        return lV
      }(VV, GV) || iG(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iG(VV, GV) {
      if (VV) {
        if ("string" === typeof VV) return lG(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? lG(VV, GV) : void 0
      }
    }

    function lG(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function fG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function KG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? fG(Object(FV), !0).forEach((function(GV) {
          yG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : fG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function yG(VV, GV, FV) {
      return GV in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function IG(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV, kV, iV = {},
          lV = Object.keys(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || (iV[FV] = VV[FV]);
        return iV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    var dG = (0, kV.forwardRef)((function(VV, GV) {
      var FV = VV.children,
        iV = LG(IG(VV, hV)),
        lV = iV.open,
        fV = IG(iV, QV);
      return (0, kV.useImperativeHandle)(GV, (function() {
        return {
          open: lV
        }
      }), [lV]), kV.createElement(kV.Fragment, null, FV(KG(KG({}, fV), {}, {
        open: lV
      })))
    }));
    dG.displayName = "Dropzone";
    var XG = {
      disabled: !1,
      getFilesFromEvent: function(VV) {
        return fV(this, void 0, void 0, (function() {
          return KV(this, (function(GV) {
            return LV(VV) && LV(VV.dataTransfer) ? [2, eV(VV.dataTransfer, VV.type)] : function(VV) {
              return LV(VV) && LV(VV.target)
            }(VV) ? [2, jV(VV)] : Array.isArray(VV) && VV.every((function(VV) {
              return "getFile" in VV && "function" === typeof VV.getFile
            })) ? [2, RV(VV)] : [2, []]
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
    dG.defaultProps = XG, dG.propTypes = {
      children: lV().func,
      accept: lV().objectOf(lV().arrayOf(lV().string)),
      multiple: lV().bool,
      preventDropOnDocument: lV().bool,
      noClick: lV().bool,
      noKeyboard: lV().bool,
      noDrag: lV().bool,
      noDragEventsBubbling: lV().bool,
      minSize: lV().number,
      maxSize: lV().number,
      maxFiles: lV().number,
      disabled: lV().bool,
      getFilesFromEvent: lV().func,
      onFileDialogCancel: lV().func,
      onFileDialogOpen: lV().func,
      useFsAccessApi: lV().bool,
      autoFocus: lV().bool,
      onDragEnter: lV().func,
      onDragLeave: lV().func,
      onDragOver: lV().func,
      onDrop: lV().func,
      onDropAccepted: lV().func,
      onDropRejected: lV().func,
      onError: lV().func,
      validator: lV().func
    };
    var MG = {
      pC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function LG() {
      var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        GV = KG(KG({}, XG), VV),
        FV = GV.accept,
        iV = GV.disabled,
        lV = GV.getFilesFromEvent,
        fV = GV.maxSize,
        KV = GV.minSize,
        yV = GV.multiple,
        IV = GV.maxFiles,
        dV = GV.onDragEnter,
        XV = GV.onDragLeave,
        MV = GV.onDragOver,
        LV = GV.onDrop,
        jV = GV.onDropAccepted,
        RV = GV.onDropRejected,
        eV = GV.onFileDialogCancel,
        gV = GV.onFileDialogOpen,
        YV = GV.useFsAccessApi,
        wV = GV.autoFocus,
        oV = GV.preventDropOnDocument,
        OV = GV.noClick,
        tV = GV.noKeyboard,
        qV = GV.noDrag,
        AV = GV.noDragEventsBubbling,
        TV = GV.onError,
        pV = GV.validator,
        DV = (0, kV.useMemo)((function() {
          return function(VV) {
            if (HV(VV)) return Object.entries(VV).reduce((function(VV, GV) {
              var FV = mV(GV, 2),
                kV = FV[0],
                iV = FV[1];
              return [].concat(cV(VV), [kV], cV(iV))
            }), []).filter((function(VV) {
              return zV(VV) || bV(VV)
            })).join(",")
          }(FV)
        }), [FV]),
        CV = (0, kV.useMemo)((function() {
          return function(VV) {
            return HV(VV) ? [{
              description: "Files",
              accept: Object.entries(VV).filter((function(VV) {
                var GV = mV(VV, 2),
                  FV = GV[0],
                  kV = GV[1],
                  iV = !0;
                return zV(FV) || (console.warn('Skipped "'.concat(FV, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), iV = !1), Array.isArray(kV) && kV.every(bV) || (console.warn('Skipped "'.concat(FV, '" because an invalid file extension was provided.')), iV = !1), iV
              })).reduce((function(VV, GV) {
                var FV = mV(GV, 2),
                  kV = FV[0],
                  iV = FV[1];
                return aV(aV({}, VV), {}, BV({}, kV, iV))
              }), {})
            }] : VV
          }(FV)
        }), [FV]),
        UV = (0, kV.useMemo)((function() {
          return "function" === typeof gV ? gV : RG
        }), [gV]),
        JV = (0, kV.useMemo)((function() {
          return "function" === typeof eV ? eV : RG
        }), [eV]),
        EV = (0, kV.useRef)(null),
        uV = (0, kV.useRef)(null),
        rV = kG((0, kV.useReducer)(jG, MG), 2),
        ZV = rV[0],
        WV = rV[1],
        hV = ZV.pC,
        QV = ZV.isFileDialogActive,
        iG = (0, kV.useRef)("undefined" !== typeof window && window.isSecureContext && YV && "showOpenFilePicker" in window),
        lG = function() {
          !iG.current && QV && setTimeout((function() {
            uV.current && (uV.current.files.length || (WV({
              type: "closeDialog"
            }), JV()))
          }), 300)
        };
      (0, kV.useEffect)((function() {
        return window.addEventListener("focus", lG, !1),
          function() {
            window.removeEventListener("focus", lG, !1)
          }
      }), [uV, QV, JV, iG]);
      var fG = (0, kV.useRef)([]),
        dG = function(VV) {
          EV.current && EV.current.contains(VV.target) || (VV.preventDefault(), fG.current = [])
        };
      (0, kV.useEffect)((function() {
        return oV && (document.addEventListener("dragover", sV, !1), document.addEventListener("drop", dG, !1)),
          function() {
            oV && (document.removeEventListener("dragover", sV), document.removeEventListener("drop", dG))
          }
      }), [EV, oV]), (0, kV.useEffect)((function() {
        return !iV && wV && EV.current && EV.current.focus(),
          function() {}
      }), [EV, wV, iV]);
      var LG = (0, kV.useCallback)((function(VV) {
          TV ? TV(VV) : console.error(VV)
        }), [TV]),
        eG = (0, kV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), BG(VV), fG.current = [].concat(FG(fG.current), [VV.target]), xV(VV) && Promise.resolve(lV(VV)).then((function(GV) {
            if (!nV(VV) || AV) {
              var FV = GV.length,
                kV = FV > 0 && function(VV) {
                  var GV = VV.files,
                    FV = VV.accept,
                    kV = VV.minSize,
                    iV = VV.maxSize,
                    lV = VV.multiple,
                    fV = VV.maxFiles,
                    KV = VV.validator;
                  return !(!lV && GV.length > 1 || lV && fV >= 1 && GV.length > fV) && GV.every((function(VV) {
                    var GV = mV(SV(VV, FV), 1)[0],
                      lV = mV(PV(VV, kV, iV), 1)[0],
                      fV = KV ? KV(VV) : null;
                    return GV && lV && !fV
                  }))
                }({
                  files: GV,
                  accept: DV,
                  minSize: KV,
                  maxSize: fV,
                  multiple: yV,
                  maxFiles: IV,
                  validator: pV
                });
              WV({
                isDragAccept: kV,
                isDragReject: FV > 0 && !kV,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), dV && dV(VV)
            }
          })).catch((function(VV) {
            return LG(VV)
          }))
        }), [lV, dV, LG, AV, DV, KV, fV, yV, IV, pV]),
        gG = (0, kV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), BG(VV);
          var GV = xV(VV);
          if (GV && VV.dataTransfer) try {
            VV.dataTransfer.dropEffect = "copy"
          } catch (FV) {}
          return GV && MV && MV(VV), !1
        }), [MV, AV]),
        YG = (0, kV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), BG(VV);
          var GV = fG.current.filter((function(VV) {
              return EV.current && EV.current.contains(VV)
            })),
            FV = GV.indexOf(VV.target); - 1 !== FV && GV.splice(FV, 1), fG.current = GV, GV.length > 0 || (WV({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), xV(VV) && XV && XV(VV))
        }), [EV, XV, AV]),
        wG = (0, kV.useCallback)((function(VV, GV) {
          var FV = [],
            kV = [];
          VV.forEach((function(VV) {
            var GV = kG(SV(VV, DV), 2),
              iV = GV[0],
              lV = GV[1],
              yV = kG(PV(VV, KV, fV), 2),
              IV = yV[0],
              dV = yV[1],
              XV = pV ? pV(VV) : null;
            if (iV && IV && !XV) FV.push(VV);
            else {
              var MV = [lV, dV];
              XV && (MV = MV.concat(XV)), kV.push({
                file: VV,
                errors: MV.filter((function(VV) {
                  return VV
                }))
              })
            }
          })), (!yV && FV.length > 1 || yV && IV >= 1 && FV.length > IV) && (FV.forEach((function(VV) {
            kV.push({
              file: VV,
              errors: [vV]
            })
          })), FV.splice(0)), WV({
            acceptedFiles: FV,
            fileRejections: kV,
            type: "setFiles"
          }), LV && LV(FV, kV, GV), kV.length > 0 && RV && RV(kV, GV), FV.length > 0 && jV && jV(FV, GV)
        }), [WV, yV, DV, KV, fV, IV, LV, jV, RV, pV]),
        oG = (0, kV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), BG(VV), fG.current = [], xV(VV) && Promise.resolve(lV(VV)).then((function(GV) {
            nV(VV) && !AV || wG(GV, VV)
          })).catch((function(VV) {
            return LG(VV)
          })), WV({
            type: "reset"
          })
        }), [lV, wG, LG, AV]),
        OG = (0, kV.useCallback)((function() {
          if (iG.current) {
            WV({
              type: "openDialog"
            }), UV();
            var VV = {
              multiple: yV,
              types: CV
            };
            window.showOpenFilePicker(VV).then((function(VV) {
              return lV(VV)
            })).then((function(VV) {
              wG(VV, null), WV({
                type: "closeDialog"
              })
            })).catch((function(VV) {
              var GV;
              (GV = VV) instanceof DOMException && ("AbortError" === GV.name || GV.code === GV.ABORT_ERR) ? (JV(VV), WV({
                type: "closeDialog"
              })) : ! function(VV) {
                return VV instanceof DOMException && ("SecurityError" === VV.name || VV.code === VV.SECURITY_ERR)
              }(VV) ? LG(VV) : (iG.current = !1, uV.current ? (uV.current.value = null, uV.current.click()) : LG(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else uV.current && (WV({
            type: "openDialog"
          }), UV(), uV.current.value = null, uV.current.click())
        }), [WV, UV, JV, YV, wG, LG, CV, yV]),
        tG = (0, kV.useCallback)((function(VV) {
          EV.current && EV.current.isEqualNode(VV.target) && (" " !== VV.key && "Enter" !== VV.key && 32 !== VV.keyCode && 13 !== VV.keyCode || (VV.preventDefault(), OG()))
        }), [EV, OG]),
        qG = (0, kV.useCallback)((function() {
          WV({
            type: "focus"
          })
        }), []),
        AG = (0, kV.useCallback)((function() {
          WV({
            type: "blur"
          })
        }), []),
        TG = (0, kV.useCallback)((function() {
          OV || (! function() {
            var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(VV) {
              return -1 !== VV.indexOf("MSIE") || -1 !== VV.indexOf("Trident/")
            }(VV) || function(VV) {
              return -1 !== VV.indexOf("Edge/")
            }(VV)
          }() ? OG() : setTimeout(OG, 0))
        }), [OV, OG]),
        cG = function(VV) {
          return iV ? null : VV
        },
        pG = function(VV) {
          return tV ? null : cG(VV)
        },
        aG = function(VV) {
          return qV ? null : cG(VV)
        },
        BG = function(VV) {
          AV && VV.stopPropagation()
        },
        mG = (0, kV.useMemo)((function() {
          return function() {
            var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              GV = VV.refKey,
              FV = void 0 === GV ? "ref" : GV,
              kV = VV.role,
              lV = VV.onKeyDown,
              fV = VV.onFocus,
              KV = VV.onBlur,
              yV = VV.onClick,
              IV = VV.onDragEnter,
              dV = VV.onDragOver,
              XV = VV.onDragLeave,
              MV = VV.onDrop,
              LV = IG(VV, VG);
            return KG(KG(yG({
              onKeyDown: pG(NV(lV, tG)),
              onFocus: pG(NV(fV, qG)),
              onBlur: pG(NV(KV, AG)),
              onClick: cG(NV(yV, TG)),
              onDragEnter: aG(NV(IV, eG)),
              onDragOver: aG(NV(dV, gG)),
              onDragLeave: aG(NV(XV, YG)),
              onDrop: aG(NV(MV, oG)),
              role: "string" === typeof kV && "" !== kV ? kV : "presentation"
            }, FV, EV), iV || tV ? {} : {
              tabIndex: 0
            }), LV)
          }
        }), [EV, tG, qG, AG, TG, eG, gG, YG, oG, tV, qV, iV]),
        DG = (0, kV.useCallback)((function(VV) {
          VV.stopPropagation()
        }), []),
        CG = (0, kV.useMemo)((function() {
          return function() {
            var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              GV = VV.refKey,
              FV = void 0 === GV ? "ref" : GV,
              kV = VV.onChange,
              iV = VV.onClick,
              lV = IG(VV, GG);
            return KG(KG({}, yG({
              accept: DV,
              multiple: yV,
              type: "file",
              style: {
                display: "none"
              },
              onChange: cG(NV(kV, oG)),
              onClick: cG(NV(iV, DG)),
              tabIndex: -1
            }, FV, uV)), lV)
          }
        }), [uV, FV, yV, oG, iV]);
      return KG(KG({}, ZV), {}, {
        pC: hV && !iV,
        getRootProps: mG,
        getInputProps: CG,
        rootRef: EV,
        inputRef: uV,
        open: cG(OG)
      })
    }

    function jG(VV, GV) {
      switch (GV.type) {
        case "focus":
          return KG(KG({}, VV), {}, {
            pC: !0
          });
        case "blur":
          return KG(KG({}, VV), {}, {
            pC: !1
          });
        case "openDialog":
          return KG(KG({}, MG), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return KG(KG({}, VV), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return KG(KG({}, VV), {}, {
            isDragActive: GV.isDragActive,
            isDragAccept: GV.isDragAccept,
            isDragReject: GV.isDragReject
          });
        case "setFiles":
          return KG(KG({}, VV), {}, {
            acceptedFiles: GV.acceptedFiles,
            fileRejections: GV.fileRejections
          });
        case "reset":
          return KG({}, MG);
        default:
          return VV
      }
    }

    function RG() {}
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);