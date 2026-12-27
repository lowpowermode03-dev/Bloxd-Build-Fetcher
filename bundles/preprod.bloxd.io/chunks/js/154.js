export const id = 154;
export const ids = [154];
export const modules = {
  8575: (ZZ, fZ) => {
    fZ.e = function(ZZ, fZ) {
      if (ZZ && fZ) {
        var QZ = Array.isArray(fZ) ? fZ : fZ.split(","),
          aZ = ZZ.name || "",
          sZ = (ZZ.type || "").toLowerCase(),
          GZ = sZ.replace(/\/.*$/, "");
        return QZ.some((function(ZZ) {
          var fZ = ZZ.trim().toLowerCase();
          return "." === fZ.charAt(0) ? aZ.toLowerCase().endsWith(fZ) : fZ.endsWith("/*") ? GZ === fZ.replace(/\/.*$/, "") : sZ === fZ
        }))
      }
      return !0
    }
  },
  8552: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => Kf
    });
    var aZ = QZ(74),
      sZ = QZ(8558),
      GZ = QZ.n(sZ);

    function pZ(ZZ, fZ, QZ, aZ) {
      return new(QZ || (QZ = Promise))((function(sZ, GZ) {
        function pZ(ZZ) {
          try {
            rZ(aZ.next(ZZ))
          } catch (fZ) {
            GZ(fZ)
          }
        }

        function yZ(ZZ) {
          try {
            rZ(aZ.throw(ZZ))
          } catch (fZ) {
            GZ(fZ)
          }
        }

        function rZ(ZZ) {
          var fZ;
          ZZ.done ? sZ(ZZ.value) : (fZ = ZZ.value, fZ instanceof QZ ? fZ : new QZ((function(ZZ) {
            ZZ(fZ)
          }))).then(pZ, yZ)
        }
        rZ((aZ = aZ.apply(ZZ, fZ || [])).next())
      }))
    }

    function yZ(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ = {
        label: 0,
        sent: function() {
          if (1 & sZ[0]) throw sZ[1];
          return sZ[1]
        },
        trys: [],
        ops: []
      };
      return GZ = {
        next: yZ(0),
        throw: yZ(1),
        return: yZ(2)
      }, "function" === typeof Symbol && (GZ[Symbol.iterator] = function() {
        return this
      }), GZ;

      function yZ(yZ) {
        return function(rZ) {
          return function(yZ) {
            if (QZ) throw new TypeError("Generator is already executing.");
            for (; GZ && (GZ = 0, yZ[0] && (pZ = 0)), pZ;) try {
              if (QZ = 1, aZ && (sZ = 2 & yZ[0] ? aZ.return : yZ[0] ? aZ.throw || ((sZ = aZ.return) && sZ.call(aZ), 0) : aZ.next) && !(sZ = sZ.call(aZ, yZ[1])).done) return sZ;
              switch (aZ = 0, sZ && (yZ = [2 & yZ[0], sZ.value]), yZ[0]) {
                case 0:
                case 1:
                  sZ = yZ;
                  break;
                case 4:
                  return pZ.label++, {
                    value: yZ[1],
                    done: !1
                  };
                case 5:
                  pZ.label++, aZ = yZ[1], yZ = [0];
                  continue;
                case 7:
                  yZ = pZ.ops.pop(), pZ.trys.pop();
                  continue;
                default:
                  if (!(sZ = (sZ = pZ.trys).length > 0 && sZ[sZ.length - 1]) && (6 === yZ[0] || 2 === yZ[0])) {
                    pZ = 0;
                    continue
                  }
                  if (3 === yZ[0] && (!sZ || yZ[1] > sZ[0] && yZ[1] < sZ[3])) {
                    pZ.label = yZ[1];
                    break
                  }
                  if (6 === yZ[0] && pZ.label < sZ[1]) {
                    pZ.label = sZ[1], sZ = yZ;
                    break
                  }
                  if (sZ && pZ.label < sZ[2]) {
                    pZ.label = sZ[2], pZ.ops.push(yZ);
                    break
                  }
                  sZ[2] && pZ.ops.pop(), pZ.trys.pop();
                  continue
              }
              yZ = fZ.call(ZZ, pZ)
            } catch (rZ) {
              yZ = [6, rZ], aZ = 0
            } finally {
              QZ = sZ = 0
            }
            if (5 & yZ[0]) throw yZ[1];
            return {
              value: yZ[0] ? yZ[1] : void 0,
              done: !0
            }
          }([yZ, rZ])
        }
      }
    }
    Object.create;

    function rZ(ZZ, fZ) {
      var QZ = "function" === typeof Symbol && ZZ[Symbol.iterator];
      if (!QZ) return ZZ;
      var aZ, sZ, GZ = QZ.call(ZZ),
        pZ = [];
      try {
        for (;
          (void 0 === fZ || fZ-- > 0) && !(aZ = GZ.next()).done;) pZ.push(aZ.value)
      } catch (yZ) {
        sZ = {
          error: yZ
        }
      } finally {
        try {
          aZ && !aZ.done && (QZ = GZ.return) && QZ.call(GZ)
        } finally {
          if (sZ) throw sZ.error
        }
      }
      return pZ
    }

    function NZ(ZZ, fZ, QZ) {
      if (QZ || 2 === arguments.length)
        for (var aZ, sZ = 0, GZ = fZ.length; sZ < GZ; sZ++) !aZ && sZ in fZ || (aZ || (aZ = Array.prototype.slice.call(fZ, 0, sZ)), aZ[sZ] = fZ[sZ]);
      return ZZ.concat(aZ || Array.prototype.slice.call(fZ))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var gZ = new Map([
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
      ["hg", "application/vnd.ms-outlook"]
    ]);

    function IZ(ZZ, fZ) {
      var QZ = function(ZZ) {
        var fZ = ZZ.name;
        if (fZ && -1 !== fZ.lastIndexOf(".") && !ZZ.type) {
          var QZ = fZ.split(".").pop().toLowerCase(),
            aZ = gZ.get(QZ);
          aZ && Object.defineProperty(ZZ, "type", {
            value: aZ,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ZZ
      }(ZZ);
      if ("string" !== typeof QZ.path) {
        var aZ = ZZ.webkitRelativePath;
        Object.defineProperty(QZ, "path", {
          value: "string" === typeof fZ ? fZ : "string" === typeof aZ && aZ.length > 0 ? aZ : ZZ.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return QZ
    }
    var CZ = [".DS_Store", "Thumbs.db"];

    function KZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ
    }

    function vZ(ZZ) {
      return hZ(ZZ.target.files).map((function(ZZ) {
        return IZ(ZZ)
      }))
    }

    function uZ(ZZ) {
      return pZ(this, void 0, void 0, (function() {
        return yZ(this, (function(fZ) {
          switch (fZ.label) {
            case 0:
              return [4, Promise.all(ZZ.map((function(ZZ) {
                return ZZ.getFile()
              })))];
            case 1:
              return [2, fZ.sent().map((function(ZZ) {
                return IZ(ZZ)
              }))]
          }
        }))
      }))
    }

    function qZ(ZZ, fZ) {
      return pZ(this, void 0, void 0, (function() {
        var QZ;
        return yZ(this, (function(aZ) {
          switch (aZ.label) {
            case 0:
              return ZZ.items ? (QZ = hZ(ZZ.items).filter((function(ZZ) {
                return "file" === ZZ.kind
              })), "drop" !== fZ ? [2, QZ] : [4, Promise.all(QZ.map(oZ))]) : [3, 2];
            case 1:
              return [2, zZ(nZ(aZ.sent()))];
            case 2:
              return [2, zZ(hZ(ZZ.files).map((function(ZZ) {
                return IZ(ZZ)
              })))]
          }
        }))
      }))
    }

    function zZ(ZZ) {
      return ZZ.filter((function(ZZ) {
        return -1 === CZ.indexOf(ZZ.name)
      }))
    }

    function hZ(ZZ) {
      if (null === ZZ) return [];
      for (var fZ = [], QZ = 0; QZ < ZZ.length; QZ++) {
        var aZ = ZZ[QZ];
        fZ.push(aZ)
      }
      return fZ
    }

    function oZ(ZZ) {
      if ("function" !== typeof ZZ.webkitGetAsEntry) return JZ(ZZ);
      var fZ = ZZ.webkitGetAsEntry();
      return fZ && fZ.isDirectory ? bZ(fZ) : JZ(ZZ)
    }

    function nZ(ZZ) {
      return ZZ.reduce((function(ZZ, fZ) {
        return NZ(NZ([], rZ(ZZ), !1), rZ(Array.isArray(fZ) ? nZ(fZ) : [fZ]), !1)
      }), [])
    }

    function JZ(ZZ) {
      var fZ = ZZ.getAsFile();
      if (!fZ) return Promise.reject("".concat(ZZ, " is not a File"));
      var QZ = IZ(fZ);
      return Promise.resolve(QZ)
    }

    function cZ(ZZ) {
      return pZ(this, void 0, void 0, (function() {
        return yZ(this, (function(fZ) {
          return [2, ZZ.isDirectory ? bZ(ZZ) : AZ(ZZ)]
        }))
      }))
    }

    function bZ(ZZ) {
      var fZ = ZZ.createReader();
      return new Promise((function(ZZ, QZ) {
        var aZ = [];
        ! function sZ() {
          var GZ = this;
          fZ.readEntries((function(fZ) {
            return pZ(GZ, void 0, void 0, (function() {
              var GZ, pZ, rZ;
              return yZ(this, (function(yZ) {
                switch (yZ.label) {
                  case 0:
                    if (fZ.length) return [3, 5];
                    yZ.label = 1;
                  case 1:
                    return yZ.trys.push([1, 3, , 4]), [4, Promise.all(aZ)];
                  case 2:
                    return GZ = yZ.sent(), ZZ(GZ), [3, 4];
                  case 3:
                    return pZ = yZ.sent(), QZ(pZ), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    rZ = Promise.all(fZ.map(cZ)), aZ.push(rZ), sZ(), yZ.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ZZ) {
            QZ(ZZ)
          }))
        }()
      }))
    }

    function AZ(ZZ) {
      return pZ(this, void 0, void 0, (function() {
        return yZ(this, (function(fZ) {
          return [2, new Promise((function(fZ, QZ) {
            ZZ.file((function(QZ) {
              var aZ = IZ(QZ, ZZ.fullPath);
              fZ(aZ)
            }), (function(ZZ) {
              QZ(ZZ)
            }))
          }))]
        }))
      }))
    }
    var WZ = QZ(8575);

    function SZ(ZZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return EZ(ZZ)
      }(ZZ) || function(ZZ) {
        if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
      }(ZZ) || dZ(ZZ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LZ(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function eZ(ZZ) {
      for (var fZ = 1; fZ < arguments.length; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? LZ(Object(QZ), !0).forEach((function(fZ) {
          MZ(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : LZ(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }

    function MZ(ZZ, fZ, QZ) {
      return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function XZ(ZZ, fZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return ZZ
      }(ZZ) || function(ZZ, fZ) {
        var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
        if (null == QZ) return;
        var aZ, sZ, GZ = [],
          pZ = !0,
          yZ = !1;
        try {
          for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
        } catch (rZ) {
          yZ = !0, sZ = rZ
        } finally {
          try {
            pZ || null == QZ.return || QZ.return()
          } finally {
            if (yZ) throw sZ
          }
        }
        return GZ
      }(ZZ, fZ) || dZ(ZZ, fZ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dZ(ZZ, fZ) {
      if (ZZ) {
        if ("string" === typeof ZZ) return EZ(ZZ, fZ);
        var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
        return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? EZ(ZZ, fZ) : void 0
      }
    }

    function EZ(ZZ, fZ) {
      (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
      for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
      return aZ
    }
    var tZ = "file-invalid-type",
      iZ = "file-too-large",
      HZ = "file-too-small",
      PZ = "too-many-files",
      UZ = function(ZZ) {
        ZZ = Array.isArray(ZZ) && 1 === ZZ.length ? ZZ[0] : ZZ;
        var fZ = Array.isArray(ZZ) ? "one of ".concat(ZZ.join(", ")) : ZZ;
        return {
          code: tZ,
          message: "File type must be ".concat(fZ)
        }
      },
      kZ = function(ZZ) {
        return {
          code: iZ,
          message: "File is larger than ".concat(ZZ, " ").concat(1 === ZZ ? "byte" : "bytes")
        }
      },
      VZ = function(ZZ) {
        return {
          code: HZ,
          message: "File is smaller than ".concat(ZZ, " ").concat(1 === ZZ ? "byte" : "bytes")
        }
      },
      DZ = {
        code: PZ,
        message: "Too many files"
      };

    function YZ(ZZ, fZ) {
      var QZ = "application/x-moz-file" === ZZ.type || (0, WZ.e)(ZZ, fZ);
      return [QZ, QZ ? null : UZ(fZ)]
    }

    function OZ(ZZ, fZ, QZ) {
      if (FZ(ZZ.size))
        if (FZ(fZ) && FZ(QZ)) {
          if (ZZ.size > QZ) return [!1, kZ(QZ)];
          if (ZZ.size < fZ) return [!1, VZ(fZ)]
        } else {
          if (FZ(fZ) && ZZ.size < fZ) return [!1, VZ(fZ)];
          if (FZ(QZ) && ZZ.size > QZ) return [!1, kZ(QZ)]
        } return [!0, null]
    }

    function FZ(ZZ) {
      return void 0 !== ZZ && null !== ZZ
    }

    function TZ(ZZ) {
      return "function" === typeof ZZ.isPropagationStopped ? ZZ.isPropagationStopped() : "undefined" !== typeof ZZ.cancelBubble && ZZ.cancelBubble
    }

    function RZ(ZZ) {
      return ZZ.dataTransfer ? Array.prototype.some.call(ZZ.dataTransfer.types, (function(ZZ) {
        return "Files" === ZZ || "application/x-moz-file" === ZZ
      })) : !!ZZ.target && !!ZZ.target.files
    }

    function mZ(ZZ) {
      ZZ.preventDefault()
    }

    function lZ() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      return function(ZZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
        return fZ.some((function(fZ) {
          return !TZ(ZZ) && fZ && fZ.apply(void 0, [ZZ].concat(aZ)), TZ(ZZ)
        }))
      }
    }

    function xZ(ZZ) {
      return "audio/*" === ZZ || "video/*" === ZZ || "image/*" === ZZ || "text/*" === ZZ || /\w+\/[-+.\w]+/g.test(ZZ)
    }

    function wZ(ZZ) {
      return /^.*\.[\w]+$/.test(ZZ)
    }
    var jZ = ["children"],
      BZ = ["open"],
      Zf = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      ff = ["refKey", "onChange", "onClick"];

    function Qf(ZZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return Gf(ZZ)
      }(ZZ) || function(ZZ) {
        if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
      }(ZZ) || sf(ZZ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function af(ZZ, fZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return ZZ
      }(ZZ) || function(ZZ, fZ) {
        var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
        if (null == QZ) return;
        var aZ, sZ, GZ = [],
          pZ = !0,
          yZ = !1;
        try {
          for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
        } catch (rZ) {
          yZ = !0, sZ = rZ
        } finally {
          try {
            pZ || null == QZ.return || QZ.return()
          } finally {
            if (yZ) throw sZ
          }
        }
        return GZ
      }(ZZ, fZ) || sf(ZZ, fZ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sf(ZZ, fZ) {
      if (ZZ) {
        if ("string" === typeof ZZ) return Gf(ZZ, fZ);
        var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
        return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? Gf(ZZ, fZ) : void 0
      }
    }

    function Gf(ZZ, fZ) {
      (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
      for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
      return aZ
    }

    function pf(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function yf(ZZ) {
      for (var fZ = 1; fZ < arguments.length; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? pf(Object(QZ), !0).forEach((function(fZ) {
          rf(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : pf(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }

    function rf(ZZ, fZ, QZ) {
      return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function Nf(ZZ, fZ) {
      if (null == ZZ) return {};
      var QZ, aZ, sZ = function(ZZ, fZ) {
        if (null == ZZ) return {};
        var QZ, aZ, sZ = {},
          GZ = Object.keys(ZZ);
        for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || (sZ[QZ] = ZZ[QZ]);
        return sZ
      }(ZZ, fZ);
      if (Object.getOwnPropertySymbols) {
        var GZ = Object.getOwnPropertySymbols(ZZ);
        for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || Object.prototype.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
      }
      return sZ
    }
    var gf = (0, aZ.forwardRef)((function(ZZ, fZ) {
      var QZ = ZZ.children,
        sZ = Kf(Nf(ZZ, jZ)),
        GZ = sZ.open,
        pZ = Nf(sZ, BZ);
      return (0, aZ.useImperativeHandle)(fZ, (function() {
        return {
          open: GZ
        }
      }), [GZ]), aZ.createElement(aZ.Fragment, null, QZ(yf(yf({}, pZ), {}, {
        open: GZ
      })))
    }));
    gf.displayName = "Dropzone";
    var If = {
      disabled: !1,
      getFilesFromEvent: function(ZZ) {
        return pZ(this, void 0, void 0, (function() {
          return yZ(this, (function(fZ) {
            return KZ(ZZ) && KZ(ZZ.dataTransfer) ? [2, qZ(ZZ.dataTransfer, ZZ.type)] : function(ZZ) {
              return KZ(ZZ) && KZ(ZZ.target)
            }(ZZ) ? [2, vZ(ZZ)] : Array.isArray(ZZ) && ZZ.every((function(ZZ) {
              return "getFile" in ZZ && "function" === typeof ZZ.getFile
            })) ? [2, uZ(ZZ)] : [2, []]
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
    gf.defaultProps = If, gf.propTypes = {
      children: GZ().func,
      accept: GZ().objectOf(GZ().arrayOf(GZ().string)),
      multiple: GZ().bool,
      preventDropOnDocument: GZ().bool,
      noClick: GZ().bool,
      noKeyboard: GZ().bool,
      noDrag: GZ().bool,
      noDragEventsBubbling: GZ().bool,
      minSize: GZ().number,
      maxSize: GZ().number,
      maxFiles: GZ().number,
      disabled: GZ().bool,
      getFilesFromEvent: GZ().func,
      onFileDialogCancel: GZ().func,
      onFileDialogOpen: GZ().func,
      useFsAccessApi: GZ().bool,
      autoFocus: GZ().bool,
      onDragEnter: GZ().func,
      onDragLeave: GZ().func,
      onDragOver: GZ().func,
      onDrop: GZ().func,
      onDropAccepted: GZ().func,
      onDropRejected: GZ().func,
      onError: GZ().func,
      validator: GZ().func
    };
    var Cf = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Kf() {
      var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        fZ = yf(yf({}, If), ZZ),
        QZ = fZ.accept,
        sZ = fZ.disabled,
        GZ = fZ.getFilesFromEvent,
        pZ = fZ.maxSize,
        yZ = fZ.minSize,
        rZ = fZ.multiple,
        NZ = fZ.maxFiles,
        gZ = fZ.onDragEnter,
        IZ = fZ.onDragLeave,
        CZ = fZ.onDragOver,
        KZ = fZ.onDrop,
        vZ = fZ.onDropAccepted,
        uZ = fZ.onDropRejected,
        qZ = fZ.onFileDialogCancel,
        zZ = fZ.onFileDialogOpen,
        hZ = fZ.useFsAccessApi,
        oZ = fZ.autoFocus,
        nZ = fZ.preventDropOnDocument,
        JZ = fZ.noClick,
        cZ = fZ.noKeyboard,
        bZ = fZ.noDrag,
        AZ = fZ.noDragEventsBubbling,
        WZ = fZ.onError,
        LZ = fZ.validator,
        dZ = (0, aZ.useMemo)((function() {
          return function(ZZ) {
            if (FZ(ZZ)) return Object.entries(ZZ).reduce((function(ZZ, fZ) {
              var QZ = XZ(fZ, 2),
                aZ = QZ[0],
                sZ = QZ[1];
              return [].concat(SZ(ZZ), [aZ], SZ(sZ))
            }), []).filter((function(ZZ) {
              return xZ(ZZ) || wZ(ZZ)
            })).join(",")
          }(QZ)
        }), [QZ]),
        EZ = (0, aZ.useMemo)((function() {
          return function(ZZ) {
            return FZ(ZZ) ? [{
              description: "Files",
              accept: Object.entries(ZZ).filter((function(ZZ) {
                var fZ = XZ(ZZ, 2),
                  QZ = fZ[0],
                  aZ = fZ[1],
                  sZ = !0;
                return xZ(QZ) || (console.warn('Skipped "'.concat(QZ, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), sZ = !1), Array.isArray(aZ) && aZ.every(wZ) || (console.warn('Skipped "'.concat(QZ, '" because an invalid file extension was provided.')), sZ = !1), sZ
              })).reduce((function(ZZ, fZ) {
                var QZ = XZ(fZ, 2),
                  aZ = QZ[0],
                  sZ = QZ[1];
                return eZ(eZ({}, ZZ), {}, MZ({}, aZ, sZ))
              }), {})
            }] : ZZ
          }(QZ)
        }), [QZ]),
        tZ = (0, aZ.useMemo)((function() {
          return "function" === typeof zZ ? zZ : uf
        }), [zZ]),
        iZ = (0, aZ.useMemo)((function() {
          return "function" === typeof qZ ? qZ : uf
        }), [qZ]),
        HZ = (0, aZ.useRef)(null),
        PZ = (0, aZ.useRef)(null),
        UZ = af((0, aZ.useReducer)(vf, Cf), 2),
        kZ = UZ[0],
        VZ = UZ[1],
        jZ = kZ.isFocused,
        BZ = kZ.isFileDialogActive,
        sf = (0, aZ.useRef)("undefined" !== typeof window && window.isSecureContext && hZ && "showOpenFilePicker" in window),
        Gf = function() {
          !sf.current && BZ && setTimeout((function() {
            PZ.current && (PZ.current.files.length || (VZ({
              type: "closeDialog"
            }), iZ()))
          }), 300)
        };
      (0, aZ.useEffect)((function() {
        return window.addEventListener("focus", Gf, !1),
          function() {
            window.removeEventListener("focus", Gf, !1)
          }
      }), [PZ, BZ, iZ, sf]);
      var pf = (0, aZ.useRef)([]),
        gf = function(ZZ) {
          HZ.current && HZ.current.contains(ZZ.target) || (ZZ.preventDefault(), pf.current = [])
        };
      (0, aZ.useEffect)((function() {
        return nZ && (document.addEventListener("dragover", mZ, !1), document.addEventListener("drop", gf, !1)),
          function() {
            nZ && (document.removeEventListener("dragover", mZ), document.removeEventListener("drop", gf))
          }
      }), [HZ, nZ]), (0, aZ.useEffect)((function() {
        return !sZ && oZ && HZ.current && HZ.current.focus(),
          function() {}
      }), [HZ, oZ, sZ]);
      var Kf = (0, aZ.useCallback)((function(ZZ) {
          WZ ? WZ(ZZ) : console.error(ZZ)
        }), [WZ]),
        qf = (0, aZ.useCallback)((function(ZZ) {
          ZZ.preventDefault(), ZZ.persist(), Xf(ZZ), pf.current = [].concat(Qf(pf.current), [ZZ.target]), RZ(ZZ) && Promise.resolve(GZ(ZZ)).then((function(fZ) {
            if (!TZ(ZZ) || AZ) {
              var QZ = fZ.length,
                aZ = QZ > 0 && function(ZZ) {
                  var fZ = ZZ.files,
                    QZ = ZZ.accept,
                    aZ = ZZ.minSize,
                    sZ = ZZ.maxSize,
                    GZ = ZZ.multiple,
                    pZ = ZZ.maxFiles,
                    yZ = ZZ.validator;
                  return !(!GZ && fZ.length > 1 || GZ && pZ >= 1 && fZ.length > pZ) && fZ.every((function(ZZ) {
                    var fZ = XZ(YZ(ZZ, QZ), 1)[0],
                      GZ = XZ(OZ(ZZ, aZ, sZ), 1)[0],
                      pZ = yZ ? yZ(ZZ) : null;
                    return fZ && GZ && !pZ
                  }))
                }({
                  files: fZ,
                  accept: dZ,
                  minSize: yZ,
                  maxSize: pZ,
                  multiple: rZ,
                  maxFiles: NZ,
                  validator: LZ
                });
              VZ({
                isDragAccept: aZ,
                isDragReject: QZ > 0 && !aZ,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), gZ && gZ(ZZ)
            }
          })).catch((function(ZZ) {
            return Kf(ZZ)
          }))
        }), [GZ, gZ, Kf, AZ, dZ, yZ, pZ, rZ, NZ, LZ]),
        zf = (0, aZ.useCallback)((function(ZZ) {
          ZZ.preventDefault(), ZZ.persist(), Xf(ZZ);
          var fZ = RZ(ZZ);
          if (fZ && ZZ.dataTransfer) try {
            ZZ.dataTransfer.dropEffect = "copy"
          } catch (QZ) {}
          return fZ && CZ && CZ(ZZ), !1
        }), [CZ, AZ]),
        hf = (0, aZ.useCallback)((function(ZZ) {
          ZZ.preventDefault(), ZZ.persist(), Xf(ZZ);
          var fZ = pf.current.filter((function(ZZ) {
              return HZ.current && HZ.current.contains(ZZ)
            })),
            QZ = fZ.indexOf(ZZ.target); - 1 !== QZ && fZ.splice(QZ, 1), pf.current = fZ, fZ.length > 0 || (VZ({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), RZ(ZZ) && IZ && IZ(ZZ))
        }), [HZ, IZ, AZ]),
        of = (0, aZ.useCallback)((function(ZZ, fZ) {
          var QZ = [],
            aZ = [];
          ZZ.forEach((function(ZZ) {
            var fZ = af(YZ(ZZ, dZ), 2),
              sZ = fZ[0],
              GZ = fZ[1],
              rZ = af(OZ(ZZ, yZ, pZ), 2),
              NZ = rZ[0],
              gZ = rZ[1],
              IZ = LZ ? LZ(ZZ) : null;
            if (sZ && NZ && !IZ) QZ.push(ZZ);
            else {
              var CZ = [GZ, gZ];
              IZ && (CZ = CZ.concat(IZ)), aZ.push({
                file: ZZ,
                errors: CZ.filter((function(ZZ) {
                  return ZZ
                }))
              })
            }
          })), (!rZ && QZ.length > 1 || rZ && NZ >= 1 && QZ.length > NZ) && (QZ.forEach((function(ZZ) {
            aZ.push({
              file: ZZ,
              errors: [DZ]
            })
          })), QZ.splice(0)), VZ({
            acceptedFiles: QZ,
            fileRejections: aZ,
            type: "setFiles"
          }), KZ && KZ(QZ, aZ, fZ), aZ.length > 0 && uZ && uZ(aZ, fZ), QZ.length > 0 && vZ && vZ(QZ, fZ)
        }), [VZ, rZ, dZ, yZ, pZ, NZ, KZ, vZ, uZ, LZ]),
        nf = (0, aZ.useCallback)((function(ZZ) {
          ZZ.preventDefault(), ZZ.persist(), Xf(ZZ), pf.current = [], RZ(ZZ) && Promise.resolve(GZ(ZZ)).then((function(fZ) {
            TZ(ZZ) && !AZ || of(fZ, ZZ)
          })).catch((function(ZZ) {
            return Kf(ZZ)
          })), VZ({
            type: "reset"
          })
        }), [GZ, of, Kf, AZ]),
        Jf = (0, aZ.useCallback)((function() {
          if (sf.current) {
            VZ({
              type: "openDialog"
            }), tZ();
            var ZZ = {
              multiple: rZ,
              types: EZ
            };
            window.showOpenFilePicker(ZZ).then((function(ZZ) {
              return GZ(ZZ)
            })).then((function(ZZ) {
              of(ZZ, null), VZ({
                type: "closeDialog"
              })
            })).catch((function(ZZ) {
              var fZ;
              (fZ = ZZ) instanceof DOMException && ("AbortError" === fZ.name || fZ.code === fZ.ABORT_ERR) ? (iZ(ZZ), VZ({
                type: "closeDialog"
              })) : ! function(ZZ) {
                return ZZ instanceof DOMException && ("SecurityError" === ZZ.name || ZZ.code === ZZ.SECURITY_ERR)
              }(ZZ) ? Kf(ZZ) : (sf.current = !1, PZ.current ? (PZ.current.value = null, PZ.current.click()) : Kf(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else PZ.current && (VZ({
            type: "openDialog"
          }), tZ(), PZ.current.value = null, PZ.current.click())
        }), [VZ, tZ, iZ, hZ, of, Kf, EZ, rZ]),
        bf = (0, aZ.useCallback)((function(ZZ) {
          HZ.current && HZ.current.isEqualNode(ZZ.target) && (" " !== ZZ.key && "Enter" !== ZZ.key && 32 !== ZZ.keyCode && 13 !== ZZ.keyCode || (ZZ.preventDefault(), Jf()))
        }), [HZ, Jf]),
        Af = (0, aZ.useCallback)((function() {
          VZ({
            type: "focus"
          })
        }), []),
        Wf = (0, aZ.useCallback)((function() {
          VZ({
            type: "blur"
          })
        }), []),
        Sf = (0, aZ.useCallback)((function() {
          JZ || (! function() {
            var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ZZ) {
              return -1 !== ZZ.indexOf("MSIE") || -1 !== ZZ.indexOf("Trident/")
            }(ZZ) || function(ZZ) {
              return -1 !== ZZ.indexOf("Edge/")
            }(ZZ)
          }() ? Jf() : setTimeout(Jf, 0))
        }), [JZ, Jf]),
        Lf = function(ZZ) {
          return sZ ? null : ZZ
        },
        ef = function(ZZ) {
          return cZ ? null : Lf(ZZ)
        },
        Mf = function(ZZ) {
          return bZ ? null : Lf(ZZ)
        },
        Xf = function(ZZ) {
          AZ && ZZ.stopPropagation()
        },
        df = (0, aZ.useMemo)((function() {
          return function() {
            var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              fZ = ZZ.refKey,
              QZ = void 0 === fZ ? "ref" : fZ,
              aZ = ZZ.role,
              GZ = ZZ.onKeyDown,
              pZ = ZZ.onFocus,
              yZ = ZZ.onBlur,
              rZ = ZZ.onClick,
              NZ = ZZ.onDragEnter,
              gZ = ZZ.onDragOver,
              IZ = ZZ.onDragLeave,
              CZ = ZZ.onDrop,
              KZ = Nf(ZZ, Zf);
            return yf(yf(rf({
              onKeyDown: ef(lZ(GZ, bf)),
              onFocus: ef(lZ(pZ, Af)),
              onBlur: ef(lZ(yZ, Wf)),
              onClick: Lf(lZ(rZ, Sf)),
              onDragEnter: Mf(lZ(NZ, qf)),
              onDragOver: Mf(lZ(gZ, zf)),
              onDragLeave: Mf(lZ(IZ, hf)),
              onDrop: Mf(lZ(CZ, nf)),
              role: "string" === typeof aZ && "" !== aZ ? aZ : "presentation"
            }, QZ, HZ), sZ || cZ ? {} : {
              tabIndex: 0
            }), KZ)
          }
        }), [HZ, bf, Af, Wf, Sf, qf, zf, hf, nf, cZ, bZ, sZ]),
        Ef = (0, aZ.useCallback)((function(ZZ) {
          ZZ.stopPropagation()
        }), []),
        tf = (0, aZ.useMemo)((function() {
          return function() {
            var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              fZ = ZZ.refKey,
              QZ = void 0 === fZ ? "ref" : fZ,
              aZ = ZZ.onChange,
              sZ = ZZ.onClick,
              GZ = Nf(ZZ, ff);
            return yf(yf({}, rf({
              accept: dZ,
              multiple: rZ,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Lf(lZ(aZ, nf)),
              onClick: Lf(lZ(sZ, Ef)),
              tabIndex: -1
            }, QZ, PZ)), GZ)
          }
        }), [PZ, QZ, rZ, nf, sZ]);
      return yf(yf({}, kZ), {}, {
        isFocused: jZ && !sZ,
        getRootProps: df,
        getInputProps: tf,
        rootRef: HZ,
        inputRef: PZ,
        open: Lf(Jf)
      })
    }

    function vf(ZZ, fZ) {
      switch (fZ.type) {
        case "focus":
          return yf(yf({}, ZZ), {}, {
            isFocused: !0
          });
        case "blur":
          return yf(yf({}, ZZ), {}, {
            isFocused: !1
          });
        case "openDialog":
          return yf(yf({}, Cf), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return yf(yf({}, ZZ), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return yf(yf({}, ZZ), {}, {
            isDragActive: fZ.isDragActive,
            isDragAccept: fZ.isDragAccept,
            isDragReject: fZ.isDragReject
          });
        case "setFiles":
          return yf(yf({}, ZZ), {}, {
            acceptedFiles: fZ.acceptedFiles,
            fileRejections: fZ.fileRejections
          });
        case "reset":
          return yf({}, Cf);
        default:
          return ZZ
      }
    }

    function uf() {}
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);