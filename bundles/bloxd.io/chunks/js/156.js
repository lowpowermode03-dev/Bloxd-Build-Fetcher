export const id = 156;
export const ids = [156];
export const modules = {
  8919: (CC, FC) => {
    FC.e = function(CC, FC) {
      if (CC && FC) {
        var zC = Array.isArray(FC) ? FC : FC.split(","),
          IC = CC.name || "",
          wC = (CC.type || "").toLowerCase(),
          cC = wC.replace(/\/.*$/, "");
        return zC.some((function(CC) {
          var FC = CC.trim().toLowerCase();
          return "." === FC.charAt(0) ? IC.toLowerCase().endsWith(FC) : FC.endsWith("/*") ? cC === FC.replace(/\/.*$/, "") : wC === FC
        }))
      }
      return !0
    }
  },
  8895: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => uF
    });
    var IC = zC(81),
      wC = zC(8902),
      cC = zC.n(wC);

    function gC(CC, FC, zC, IC) {
      return new(zC || (zC = Promise))((function(wC, cC) {
        function gC(CC) {
          try {
            kC(IC.next(CC))
          } catch (FC) {
            cC(FC)
          }
        }

        function yC(CC) {
          try {
            kC(IC.throw(CC))
          } catch (FC) {
            cC(FC)
          }
        }

        function kC(CC) {
          var FC;
          CC.done ? wC(CC.value) : (FC = CC.value, FC instanceof zC ? FC : new zC((function(CC) {
            CC(FC)
          }))).then(gC, yC)
        }
        kC((IC = IC.apply(CC, FC || [])).next())
      }))
    }

    function yC(CC, FC) {
      var zC, IC, wC, cC, gC = {
        label: 0,
        sent: function() {
          if (1 & wC[0]) throw wC[1];
          return wC[1]
        },
        trys: [],
        ops: []
      };
      return cC = {
        next: yC(0),
        throw: yC(1),
        return: yC(2)
      }, "function" === typeof Symbol && (cC[Symbol.iterator] = function() {
        return this
      }), cC;

      function yC(CC) {
        return function(FC) {
          return kC([CC, FC])
        }
      }

      function kC(yC) {
        if (zC) throw new TypeError("Generator is already executing.");
        for (; cC && (cC = 0, yC[0] && (gC = 0)), gC;) try {
          if (zC = 1, IC && (wC = 2 & yC[0] ? IC.return : yC[0] ? IC.throw || ((wC = IC.return) && wC.call(IC), 0) : IC.next) && !(wC = wC.call(IC, yC[1])).done) return wC;
          switch (IC = 0, wC && (yC = [2 & yC[0], wC.value]), yC[0]) {
            case 0:
            case 1:
              wC = yC;
              break;
            case 4:
              return gC.label++, {
                value: yC[1],
                done: !1
              };
            case 5:
              gC.label++, IC = yC[1], yC = [0];
              continue;
            case 7:
              yC = gC.ops.pop(), gC.trys.pop();
              continue;
            default:
              if (!(wC = (wC = gC.trys).length > 0 && wC[wC.length - 1]) && (6 === yC[0] || 2 === yC[0])) {
                gC = 0;
                continue
              }
              if (3 === yC[0] && (!wC || yC[1] > wC[0] && yC[1] < wC[3])) {
                gC.label = yC[1];
                break
              }
              if (6 === yC[0] && gC.label < wC[1]) {
                gC.label = wC[1], wC = yC;
                break
              }
              if (wC && gC.label < wC[2]) {
                gC.label = wC[2], gC.ops.push(yC);
                break
              }
              wC[2] && gC.ops.pop(), gC.trys.pop();
              continue
          }
          yC = FC.call(CC, gC)
        } catch (kC) {
          yC = [6, kC], IC = 0
        } finally {
          zC = wC = 0
        }
        if (5 & yC[0]) throw yC[1];
        return {
          value: yC[0] ? yC[1] : void 0,
          done: !0
        }
      }
    }
    Object.create;

    function kC(CC, FC) {
      var zC = "function" === typeof Symbol && CC[Symbol.iterator];
      if (!zC) return CC;
      var IC, wC, cC = zC.call(CC),
        gC = [];
      try {
        for (;
          (void 0 === FC || FC-- > 0) && !(IC = cC.next()).done;) gC.push(IC.value)
      } catch (yC) {
        wC = {
          error: yC
        }
      } finally {
        try {
          IC && !IC.done && (zC = cC.return) && zC.call(cC)
        } finally {
          if (wC) throw wC.error
        }
      }
      return gC
    }

    function GC(CC, FC, zC) {
      if (zC || 2 === arguments.length)
        for (var IC, wC = 0, cC = FC.length; wC < cC; wC++) !IC && wC in FC || (IC || (IC = Array.prototype.slice.call(FC, 0, wC)), IC[wC] = FC[wC]);
      return CC.concat(IC || Array.prototype.slice.call(FC))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var vC = new Map([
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
      ["ty", "application/vnd.ms-outlook"]
    ]);

    function pC(CC, FC) {
      var zC = nC(CC);
      if ("string" !== typeof zC.path) {
        var IC = CC.webkitRelativePath;
        Object.defineProperty(zC, "path", {
          value: "string" === typeof FC ? FC : "string" === typeof IC && IC.length > 0 ? IC : CC.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return zC
    }

    function nC(CC) {
      var FC = CC.name;
      if (FC && -1 !== FC.lastIndexOf(".") && !CC.type) {
        var zC = FC.split(".").pop().toLowerCase(),
          IC = vC.get(zC);
        IC && Object.defineProperty(CC, "type", {
          value: IC,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return CC
    }
    var MC = [".DS_Store", "Thumbs.db"];

    function NC(CC) {
      return iC(CC) && iC(CC.target)
    }

    function iC(CC) {
      return "object" === typeof CC && null !== CC
    }

    function tC(CC) {
      return SC(CC.target.files).map((function(CC) {
        return pC(CC)
      }))
    }

    function JC(CC) {
      return gC(this, void 0, void 0, (function() {
        return yC(this, (function(FC) {
          switch (FC.label) {
            case 0:
              return [4, Promise.all(CC.map((function(CC) {
                return CC.getFile()
              })))];
            case 1:
              return [2, FC.sent().map((function(CC) {
                return pC(CC)
              }))]
          }
        }))
      }))
    }

    function fC(CC, FC) {
      return gC(this, void 0, void 0, (function() {
        var zC;
        return yC(this, (function(IC) {
          switch (IC.label) {
            case 0:
              return CC.items ? (zC = SC(CC.items).filter((function(CC) {
                return "file" === CC.kind
              })), "drop" !== FC ? [2, zC] : [4, Promise.all(zC.map(PC))]) : [3, 2];
            case 1:
              return [2, UC(WC(IC.sent()))];
            case 2:
              return [2, UC(SC(CC.files).map((function(CC) {
                return pC(CC)
              })))]
          }
        }))
      }))
    }

    function UC(CC) {
      return CC.filter((function(CC) {
        return -1 === MC.indexOf(CC.name)
      }))
    }

    function SC(CC) {
      if (null === CC) return [];
      for (var FC = [], zC = 0; zC < CC.length; zC++) {
        var IC = CC[zC];
        FC.push(IC)
      }
      return FC
    }

    function PC(CC) {
      if ("function" !== typeof CC.webkitGetAsEntry) return VC(CC);
      var FC = CC.webkitGetAsEntry();
      return FC && FC.isDirectory ? HC(FC) : VC(CC)
    }

    function WC(CC) {
      return CC.reduce((function(CC, FC) {
        return GC(GC([], kC(CC), !1), kC(Array.isArray(FC) ? WC(FC) : [FC]), !1)
      }), [])
    }

    function VC(CC) {
      var FC = CC.getAsFile();
      if (!FC) return Promise.reject("".concat(CC, " is not a File"));
      var zC = pC(FC);
      return Promise.resolve(zC)
    }

    function aC(CC) {
      return gC(this, void 0, void 0, (function() {
        return yC(this, (function(FC) {
          return [2, CC.isDirectory ? HC(CC) : RC(CC)]
        }))
      }))
    }

    function HC(CC) {
      var FC = CC.createReader();
      return new Promise((function(CC, zC) {
        var IC = [];
        ! function wC() {
          var cC = this;
          FC.readEntries((function(FC) {
            return gC(cC, void 0, void 0, (function() {
              var cC, gC, kC;
              return yC(this, (function(yC) {
                switch (yC.label) {
                  case 0:
                    if (FC.length) return [3, 5];
                    yC.label = 1;
                  case 1:
                    return yC.trys.push([1, 3, , 4]), [4, Promise.all(IC)];
                  case 2:
                    return cC = yC.sent(), CC(cC), [3, 4];
                  case 3:
                    return gC = yC.sent(), zC(gC), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    kC = Promise.all(FC.map(aC)), IC.push(kC), wC(), yC.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(CC) {
            zC(CC)
          }))
        }()
      }))
    }

    function RC(CC) {
      return gC(this, void 0, void 0, (function() {
        return yC(this, (function(FC) {
          return [2, new Promise((function(FC, zC) {
            CC.file((function(zC) {
              var IC = pC(zC, CC.fullPath);
              FC(IC)
            }), (function(CC) {
              zC(CC)
            }))
          }))]
        }))
      }))
    }
    var OC = zC(8919);

    function bC(CC) {
      return EC(CC) || ZC(CC) || hC(CC) || xC()
    }

    function xC() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function ZC(CC) {
      if ("undefined" !== typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
    }

    function EC(CC) {
      if (Array.isArray(CC)) return TC(CC)
    }

    function QC(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function DC(CC) {
      for (var FC = 1; FC < arguments.length; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? QC(Object(zC), !0).forEach((function(FC) {
          uC(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : QC(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }

    function uC(CC, FC, zC) {
      return FC in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function qC(CC, FC) {
      return XC(CC) || BC(CC, FC) || hC(CC, FC) || dC()
    }

    function dC() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function hC(CC, FC) {
      if (CC) {
        if ("string" === typeof CC) return TC(CC, FC);
        var zC = Object.prototype.toString.call(CC).slice(8, -1);
        return "Object" === zC && CC.constructor && (zC = CC.constructor.name), "Map" === zC || "Set" === zC ? Array.from(CC) : "Arguments" === zC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(zC) ? TC(CC, FC) : void 0
      }
    }

    function TC(CC, FC) {
      (null == FC || FC > CC.length) && (FC = CC.length);
      for (var zC = 0, IC = new Array(FC); zC < FC; zC++) IC[zC] = CC[zC];
      return IC
    }

    function BC(CC, FC) {
      var zC = null == CC ? null : "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (null != zC) {
        var IC, wC, cC = [],
          gC = !0,
          yC = !1;
        try {
          for (zC = zC.call(CC); !(gC = (IC = zC.next()).done) && (cC.push(IC.value), !FC || cC.length !== FC); gC = !0);
        } catch (kC) {
          yC = !0, wC = kC
        } finally {
          try {
            gC || null == zC.return || zC.return()
          } finally {
            if (yC) throw wC
          }
        }
        return cC
      }
    }

    function XC(CC) {
      if (Array.isArray(CC)) return CC
    }
    var mC = "file-invalid-type",
      LC = "file-too-large",
      lC = "file-too-small",
      eC = "too-many-files",
      sC = function(CC) {
        CC = Array.isArray(CC) && 1 === CC.length ? CC[0] : CC;
        var FC = Array.isArray(CC) ? "one of ".concat(CC.join(", ")) : CC;
        return {
          code: mC,
          message: "File type must be ".concat(FC)
        }
      },
      jC = function(CC) {
        return {
          code: LC,
          message: "File is larger than ".concat(CC, " ").concat(1 === CC ? "byte" : "bytes")
        }
      },
      KC = function(CC) {
        return {
          code: lC,
          message: "File is smaller than ".concat(CC, " ").concat(1 === CC ? "byte" : "bytes")
        }
      },
      YC = {
        code: eC,
        message: "Too many files"
      };

    function rC(CC, FC) {
      var zC = "application/x-moz-file" === CC.type || (0, OC.e)(CC, FC);
      return [zC, zC ? null : sC(FC)]
    }

    function AC(CC, FC, zC) {
      if (oC(CC.size))
        if (oC(FC) && oC(zC)) {
          if (CC.size > zC) return [!1, jC(zC)];
          if (CC.size < FC) return [!1, KC(FC)]
        } else {
          if (oC(FC) && CC.size < FC) return [!1, KC(FC)];
          if (oC(zC) && CC.size > zC) return [!1, jC(zC)]
        } return [!0, null]
    }

    function oC(CC) {
      return void 0 !== CC && null !== CC
    }

    function CF(CC) {
      var FC = CC.files,
        zC = CC.accept,
        IC = CC.minSize,
        wC = CC.maxSize,
        cC = CC.multiple,
        gC = CC.maxFiles,
        yC = CC.validator;
      return !(!cC && FC.length > 1 || cC && gC >= 1 && FC.length > gC) && FC.every((function(CC) {
        var FC = qC(rC(CC, zC), 1)[0],
          cC = qC(AC(CC, IC, wC), 1)[0],
          gC = yC ? yC(CC) : null;
        return FC && cC && !gC
      }))
    }

    function FF(CC) {
      return "function" === typeof CC.isPropagationStopped ? CC.isPropagationStopped() : "undefined" !== typeof CC.cancelBubble && CC.cancelBubble
    }

    function zF(CC) {
      return CC.dataTransfer ? Array.prototype.some.call(CC.dataTransfer.types, (function(CC) {
        return "Files" === CC || "application/x-moz-file" === CC
      })) : !!CC.target && !!CC.target.files
    }

    function IF(CC) {
      CC.preventDefault()
    }

    function wF(CC) {
      return -1 !== CC.indexOf("MSIE") || -1 !== CC.indexOf("Trident/")
    }

    function cF(CC) {
      return -1 !== CC.indexOf("Edge/")
    }

    function gF() {
      var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
      return wF(CC) || cF(CC)
    }

    function yF() {
      for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
      return function(CC) {
        for (var zC = arguments.length, IC = new Array(zC > 1 ? zC - 1 : 0), wC = 1; wC < zC; wC++) IC[wC - 1] = arguments[wC];
        return FC.some((function(FC) {
          return !FF(CC) && FC && FC.apply(void 0, [CC].concat(IC)), FF(CC)
        }))
      }
    }

    function kF(CC) {
      return oC(CC) ? [{
        description: "Files",
        accept: Object.entries(CC).filter((function(CC) {
          var FC = qC(CC, 2),
            zC = FC[0],
            IC = FC[1],
            wC = !0;
          return pF(zC) || (console.warn('Skipped "'.concat(zC, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), wC = !1), Array.isArray(IC) && IC.every(nF) || (console.warn('Skipped "'.concat(zC, '" because an invalid file extension was provided.')), wC = !1), wC
        })).reduce((function(CC, FC) {
          var zC = qC(FC, 2),
            IC = zC[0],
            wC = zC[1];
          return DC(DC({}, CC), {}, uC({}, IC, wC))
        }), {})
      }] : CC
    }

    function GF(CC) {
      if (oC(CC)) return Object.entries(CC).reduce((function(CC, FC) {
        var zC = qC(FC, 2),
          IC = zC[0],
          wC = zC[1];
        return [].concat(bC(CC), [IC], bC(wC))
      }), []).filter((function(CC) {
        return pF(CC) || nF(CC)
      })).join(",")
    }

    function vF(CC) {
      return CC instanceof DOMException && ("SecurityError" === CC.name || CC.code === CC.SECURITY_ERR)
    }

    function pF(CC) {
      return "audio/*" === CC || "video/*" === CC || "image/*" === CC || "text/*" === CC || /\w+\/[-+.\w]+/g.test(CC)
    }

    function nF(CC) {
      return /^.*\.[\w]+$/.test(CC)
    }
    var MF = ["children"],
      NF = ["open"],
      iF = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      tF = ["refKey", "onChange", "onClick"];

    function JF() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function fF(CC) {
      if ("undefined" !== typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
    }

    function UF(CC) {
      if (Array.isArray(CC)) return VF(CC)
    }

    function SF(CC, FC) {
      return HF(CC) || aF(CC, FC) || WF(CC, FC) || PF()
    }

    function PF() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function WF(CC, FC) {
      if (CC) {
        if ("string" === typeof CC) return VF(CC, FC);
        var zC = Object.prototype.toString.call(CC).slice(8, -1);
        return "Object" === zC && CC.constructor && (zC = CC.constructor.name), "Map" === zC || "Set" === zC ? Array.from(CC) : "Arguments" === zC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(zC) ? VF(CC, FC) : void 0
      }
    }

    function VF(CC, FC) {
      (null == FC || FC > CC.length) && (FC = CC.length);
      for (var zC = 0, IC = new Array(FC); zC < FC; zC++) IC[zC] = CC[zC];
      return IC
    }

    function aF(CC, FC) {
      var zC = null == CC ? null : "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (null != zC) {
        var IC, wC, cC = [],
          gC = !0,
          yC = !1;
        try {
          for (zC = zC.call(CC); !(gC = (IC = zC.next()).done) && (cC.push(IC.value), !FC || cC.length !== FC); gC = !0);
        } catch (kC) {
          yC = !0, wC = kC
        } finally {
          try {
            gC || null == zC.return || zC.return()
          } finally {
            if (yC) throw wC
          }
        }
        return cC
      }
    }

    function HF(CC) {
      if (Array.isArray(CC)) return CC
    }

    function RF(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function OF(CC) {
      for (var FC = 1; FC < arguments.length; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? RF(Object(zC), !0).forEach((function(FC) {
          bF(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : RF(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }

    function bF(CC, FC, zC) {
      return FC in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function xF(CC, FC) {
      if (null == CC) return {};
      var zC, IC, wC = ZF(CC, FC);
      if (Object.getOwnPropertySymbols) {
        var cC = Object.getOwnPropertySymbols(CC);
        for (IC = 0; IC < cC.length; IC++) zC = cC[IC], FC.indexOf(zC) >= 0 || Object.prototype.propertyIsEnumerable.call(CC, zC) && (wC[zC] = CC[zC])
      }
      return wC
    }

    function ZF(CC, FC) {
      if (null == CC) return {};
      var zC, IC, wC = {},
        cC = Object.keys(CC);
      for (IC = 0; IC < cC.length; IC++) zC = cC[IC], FC.indexOf(zC) >= 0 || (wC[zC] = CC[zC]);
      return wC
    }
    var EF = (0, IC.forwardRef)((function(CC, FC) {
      var zC = CC.children,
        wC = uF(xF(CC, MF)),
        cC = wC.open,
        gC = xF(wC, NF);
      return (0, IC.useImperativeHandle)(FC, (function() {
        return {
          open: cC
        }
      }), [cC]), IC.createElement(IC.Fragment, null, zC(OF(OF({}, gC), {}, {
        open: cC
      })))
    }));
    EF.displayName = "Dropzone";
    var QF = {
      disabled: !1,
      getFilesFromEvent: function(CC) {
        return gC(this, void 0, void 0, (function() {
          return yC(this, (function(FC) {
            return iC(CC) && iC(CC.dataTransfer) ? [2, fC(CC.dataTransfer, CC.type)] : NC(CC) ? [2, tC(CC)] : Array.isArray(CC) && CC.every((function(CC) {
              return "getFile" in CC && "function" === typeof CC.getFile
            })) ? [2, JC(CC)] : [2, []]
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
    EF.defaultProps = QF, EF.propTypes = {
      children: cC().func,
      accept: cC().objectOf(cC().arrayOf(cC().string)),
      multiple: cC().bool,
      preventDropOnDocument: cC().bool,
      noClick: cC().bool,
      noKeyboard: cC().bool,
      noDrag: cC().bool,
      noDragEventsBubbling: cC().bool,
      minSize: cC().number,
      maxSize: cC().number,
      maxFiles: cC().number,
      disabled: cC().bool,
      getFilesFromEvent: cC().func,
      onFileDialogCancel: cC().func,
      onFileDialogOpen: cC().func,
      useFsAccessApi: cC().bool,
      autoFocus: cC().bool,
      onDragEnter: cC().func,
      onDragLeave: cC().func,
      onDragOver: cC().func,
      onDrop: cC().func,
      onDropAccepted: cC().func,
      onDropRejected: cC().func,
      onError: cC().func,
      validator: cC().func
    };
    var DF = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function uF() {
      var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        FC = OF(OF({}, QF), CC),
        zC = FC.accept,
        wC = FC.disabled,
        cC = FC.getFilesFromEvent,
        gC = FC.maxSize,
        yC = FC.minSize,
        kC = FC.multiple,
        GC = FC.maxFiles,
        vC = FC.onDragEnter,
        pC = FC.onDragLeave,
        nC = FC.onDragOver,
        MC = FC.onDrop,
        NC = FC.onDropAccepted,
        iC = FC.onDropRejected,
        tC = FC.onFileDialogCancel,
        JC = FC.onFileDialogOpen,
        fC = FC.useFsAccessApi,
        UC = FC.autoFocus,
        SC = FC.preventDropOnDocument,
        PC = FC.noClick,
        WC = FC.noKeyboard,
        VC = FC.noDrag,
        aC = FC.noDragEventsBubbling,
        HC = FC.onError,
        RC = FC.validator,
        OC = (0, IC.useMemo)((function() {
          return GF(zC)
        }), [zC]),
        bC = (0, IC.useMemo)((function() {
          return kF(zC)
        }), [zC]),
        xC = (0, IC.useMemo)((function() {
          return "function" === typeof JC ? JC : dF
        }), [JC]),
        ZC = (0, IC.useMemo)((function() {
          return "function" === typeof tC ? tC : dF
        }), [tC]),
        EC = (0, IC.useRef)(null),
        QC = (0, IC.useRef)(null),
        DC = SF((0, IC.useReducer)(qF, DF), 2),
        uC = DC[0],
        qC = DC[1],
        dC = uC.isFocused,
        hC = uC.isFileDialogActive,
        TC = (0, IC.useRef)("undefined" !== typeof window && window.isSecureContext && fC && "showOpenFilePicker" in window),
        BC = function() {
          !TC.current && hC && setTimeout((function() {
            QC.current && (QC.current.files.length || (qC({
              type: "closeDialog"
            }), ZC()))
          }), 300)
        };
      (0, IC.useEffect)((function() {
        return window.addEventListener("focus", BC, !1),
          function() {
            window.removeEventListener("focus", BC, !1)
          }
      }), [QC, hC, ZC, TC]);
      var XC = (0, IC.useRef)([]),
        mC = function(CC) {
          EC.current && EC.current.contains(CC.target) || (CC.preventDefault(), XC.current = [])
        };
      (0, IC.useEffect)((function() {
        return SC && (document.addEventListener("dragover", IF, !1), document.addEventListener("drop", mC, !1)),
          function() {
            SC && (document.removeEventListener("dragover", IF), document.removeEventListener("drop", mC))
          }
      }), [EC, SC]), (0, IC.useEffect)((function() {
        return !wC && UC && EC.current && EC.current.focus(),
          function() {}
      }), [EC, UC, wC]);
      var LC = (0, IC.useCallback)((function(CC) {
          HC ? HC(CC) : console.error(CC)
        }), [HC]),
        lC = (0, IC.useCallback)((function(CC) {
          var FC;
          CC.preventDefault(), CC.persist(), VF(CC), XC.current = [].concat(UF(FC = XC.current) || fF(FC) || WF(FC) || JF(), [CC.target]), zF(CC) && Promise.resolve(cC(CC)).then((function(FC) {
            if (!FF(CC) || aC) {
              var zC = FC.length,
                IC = zC > 0 && CF({
                  files: FC,
                  accept: OC,
                  minSize: yC,
                  maxSize: gC,
                  multiple: kC,
                  maxFiles: GC,
                  validator: RC
                });
              qC({
                isDragAccept: IC,
                isDragReject: zC > 0 && !IC,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), vC && vC(CC)
            }
          })).catch((function(CC) {
            return LC(CC)
          }))
        }), [cC, vC, LC, aC, OC, yC, gC, kC, GC, RC]),
        eC = (0, IC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), VF(CC);
          var FC = zF(CC);
          if (FC && CC.dataTransfer) try {
            CC.dataTransfer.dropEffect = "copy"
          } catch (zC) {}
          return FC && nC && nC(CC), !1
        }), [nC, aC]),
        sC = (0, IC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), VF(CC);
          var FC = XC.current.filter((function(CC) {
              return EC.current && EC.current.contains(CC)
            })),
            zC = FC.indexOf(CC.target); - 1 !== zC && FC.splice(zC, 1), XC.current = FC, FC.length > 0 || (qC({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), zF(CC) && pC && pC(CC))
        }), [EC, pC, aC]),
        jC = (0, IC.useCallback)((function(CC, FC) {
          var zC = [],
            IC = [];
          CC.forEach((function(CC) {
            var FC = SF(rC(CC, OC), 2),
              wC = FC[0],
              cC = FC[1],
              kC = SF(AC(CC, yC, gC), 2),
              GC = kC[0],
              vC = kC[1],
              pC = RC ? RC(CC) : null;
            if (wC && GC && !pC) zC.push(CC);
            else {
              var nC = [cC, vC];
              pC && (nC = nC.concat(pC)), IC.push({
                file: CC,
                errors: nC.filter((function(CC) {
                  return CC
                }))
              })
            }
          })), (!kC && zC.length > 1 || kC && GC >= 1 && zC.length > GC) && (zC.forEach((function(CC) {
            IC.push({
              file: CC,
              errors: [YC]
            })
          })), zC.splice(0)), qC({
            acceptedFiles: zC,
            fileRejections: IC,
            type: "setFiles"
          }), MC && MC(zC, IC, FC), IC.length > 0 && iC && iC(IC, FC), zC.length > 0 && NC && NC(zC, FC)
        }), [qC, kC, OC, yC, gC, GC, MC, NC, iC, RC]),
        KC = (0, IC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), VF(CC), XC.current = [], zF(CC) && Promise.resolve(cC(CC)).then((function(FC) {
            FF(CC) && !aC || jC(FC, CC)
          })).catch((function(CC) {
            return LC(CC)
          })), qC({
            type: "reset"
          })
        }), [cC, jC, LC, aC]),
        oC = (0, IC.useCallback)((function() {
          if (TC.current) {
            qC({
              type: "openDialog"
            }), xC();
            var CC = {
              multiple: kC,
              types: bC
            };
            window.showOpenFilePicker(CC).then((function(CC) {
              return cC(CC)
            })).then((function(CC) {
              jC(CC, null), qC({
                type: "closeDialog"
              })
            })).catch((function(CC) {
              var FC;
              (FC = CC) instanceof DOMException && ("AbortError" === FC.name || FC.code === FC.ABORT_ERR) ? (ZC(CC), qC({
                type: "closeDialog"
              })) : vF(CC) ? (TC.current = !1, QC.current ? (QC.current.value = null, QC.current.click()) : LC(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : LC(CC)
            }))
          } else QC.current && (qC({
            type: "openDialog"
          }), xC(), QC.current.value = null, QC.current.click())
        }), [qC, xC, ZC, fC, jC, LC, bC, kC]),
        wF = (0, IC.useCallback)((function(CC) {
          EC.current && EC.current.isEqualNode(CC.target) && (" " !== CC.key && "Enter" !== CC.key && 32 !== CC.keyCode && 13 !== CC.keyCode || (CC.preventDefault(), oC()))
        }), [EC, oC]),
        cF = (0, IC.useCallback)((function() {
          qC({
            type: "focus"
          })
        }), []),
        pF = (0, IC.useCallback)((function() {
          qC({
            type: "blur"
          })
        }), []),
        nF = (0, IC.useCallback)((function() {
          PC || (gF() ? setTimeout(oC, 0) : oC())
        }), [PC, oC]),
        MF = function(CC) {
          return wC ? null : CC
        },
        NF = function(CC) {
          return WC ? null : MF(CC)
        },
        PF = function(CC) {
          return VC ? null : MF(CC)
        },
        VF = function(CC) {
          aC && CC.stopPropagation()
        },
        aF = (0, IC.useMemo)((function() {
          return function() {
            var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              FC = CC.refKey,
              zC = void 0 === FC ? "ref" : FC,
              IC = CC.role,
              cC = CC.onKeyDown,
              gC = CC.onFocus,
              yC = CC.onBlur,
              kC = CC.onClick,
              GC = CC.onDragEnter,
              vC = CC.onDragOver,
              pC = CC.onDragLeave,
              nC = CC.onDrop,
              MC = xF(CC, iF);
            return OF(OF(bF({
              onKeyDown: NF(yF(cC, wF)),
              onFocus: NF(yF(gC, cF)),
              onBlur: NF(yF(yC, pF)),
              onClick: MF(yF(kC, nF)),
              onDragEnter: PF(yF(GC, lC)),
              onDragOver: PF(yF(vC, eC)),
              onDragLeave: PF(yF(pC, sC)),
              onDrop: PF(yF(nC, KC)),
              role: "string" === typeof IC && "" !== IC ? IC : "presentation"
            }, zC, EC), wC || WC ? {} : {
              tabIndex: 0
            }), MC)
          }
        }), [EC, wF, cF, pF, nF, lC, eC, sC, KC, WC, VC, wC]),
        HF = (0, IC.useCallback)((function(CC) {
          CC.stopPropagation()
        }), []),
        RF = (0, IC.useMemo)((function() {
          return function() {
            var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              FC = CC.refKey,
              zC = void 0 === FC ? "ref" : FC,
              IC = CC.onChange,
              wC = CC.onClick,
              cC = xF(CC, tF);
            return OF(OF({}, bF({
              accept: OC,
              multiple: kC,
              type: "file",
              style: {
                display: "none"
              },
              onChange: MF(yF(IC, KC)),
              onClick: MF(yF(wC, HF)),
              tabIndex: -1
            }, zC, QC)), cC)
          }
        }), [QC, zC, kC, KC, wC]);
      return OF(OF({}, uC), {}, {
        isFocused: dC && !wC,
        getRootProps: aF,
        getInputProps: RF,
        rootRef: EC,
        inputRef: QC,
        open: MF(oC)
      })
    }

    function qF(CC, FC) {
      switch (FC.type) {
        case "focus":
          return OF(OF({}, CC), {}, {
            isFocused: !0
          });
        case "blur":
          return OF(OF({}, CC), {}, {
            isFocused: !1
          });
        case "openDialog":
          return OF(OF({}, DF), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return OF(OF({}, CC), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return OF(OF({}, CC), {}, {
            isDragActive: FC.isDragActive,
            isDragAccept: FC.isDragAccept,
            isDragReject: FC.isDragReject
          });
        case "setFiles":
          return OF(OF({}, CC), {}, {
            acceptedFiles: FC.acceptedFiles,
            fileRejections: FC.fileRejections
          });
        case "reset":
          return OF({}, DF);
        default:
          return CC
      }
    }

    function dF() {}
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);