export const id = 156;
export const ids = [156];
export const modules = {
  8777: (DD, ED) => {
    ED.d = function(DD, ED) {
      if (DD && ED) {
        var aD = Array.isArray(ED) ? ED : ED.split(","),
          cD = DD.name || "",
          mD = (DD.type || "").toLowerCase(),
          kD = mD.replace(/\/.*$/, "");
        return aD.some((function(DD) {
          var ED = DD.trim().toLowerCase();
          return "." === ED.charAt(0) ? cD.toLowerCase().endsWith(ED) : ED.endsWith("/*") ? kD === ED.replace(/\/.*$/, "") : mD === ED
        }))
      }
      return !0
    }
  },
  8762: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => SE
    });
    var cD = aD(70),
      mD = aD(8768),
      kD = aD.n(mD);

    function TD(DD, ED, aD, cD) {
      return new(aD || (aD = Promise))((function(mD, kD) {
        function TD(DD) {
          try {
            nD(cD.next(DD))
          } catch (ED) {
            kD(ED)
          }
        }

        function vD(DD) {
          try {
            nD(cD.throw(DD))
          } catch (ED) {
            kD(ED)
          }
        }

        function nD(DD) {
          var ED;
          DD.done ? mD(DD.value) : (ED = DD.value, ED instanceof aD ? ED : new aD((function(DD) {
            DD(ED)
          }))).then(TD, vD)
        }
        nD((cD = cD.apply(DD, ED || [])).next())
      }))
    }

    function vD(DD, ED) {
      var aD, cD, mD, kD, TD = {
        label: 0,
        sent: function() {
          if (1 & mD[0]) throw mD[1];
          return mD[1]
        },
        trys: [],
        ops: []
      };
      return kD = {
        next: vD(0),
        throw: vD(1),
        return: vD(2)
      }, "function" === typeof Symbol && (kD[Symbol.iterator] = function() {
        return this
      }), kD;

      function vD(vD) {
        return function(nD) {
          return function(vD) {
            if (aD) throw new TypeError("Generator is already executing.");
            for (; kD && (kD = 0, vD[0] && (TD = 0)), TD;) try {
              if (aD = 1, cD && (mD = 2 & vD[0] ? cD.return : vD[0] ? cD.throw || ((mD = cD.return) && mD.call(cD), 0) : cD.next) && !(mD = mD.call(cD, vD[1])).done) return mD;
              switch (cD = 0, mD && (vD = [2 & vD[0], mD.value]), vD[0]) {
                case 0:
                case 1:
                  mD = vD;
                  break;
                case 4:
                  return TD.label++, {
                    value: vD[1],
                    done: !1
                  };
                case 5:
                  TD.label++, cD = vD[1], vD = [0];
                  continue;
                case 7:
                  vD = TD.ops.pop(), TD.trys.pop();
                  continue;
                default:
                  if (!(mD = (mD = TD.trys).length > 0 && mD[mD.length - 1]) && (6 === vD[0] || 2 === vD[0])) {
                    TD = 0;
                    continue
                  }
                  if (3 === vD[0] && (!mD || vD[1] > mD[0] && vD[1] < mD[3])) {
                    TD.label = vD[1];
                    break
                  }
                  if (6 === vD[0] && TD.label < mD[1]) {
                    TD.label = mD[1], mD = vD;
                    break
                  }
                  if (mD && TD.label < mD[2]) {
                    TD.label = mD[2], TD.ops.push(vD);
                    break
                  }
                  mD[2] && TD.ops.pop(), TD.trys.pop();
                  continue
              }
              vD = ED.call(DD, TD)
            } catch (nD) {
              vD = [6, nD], cD = 0
            } finally {
              aD = mD = 0
            }
            if (5 & vD[0]) throw vD[1];
            return {
              value: vD[0] ? vD[1] : void 0,
              done: !0
            }
          }([vD, nD])
        }
      }
    }
    Object.create;

    function nD(DD, ED) {
      var aD = "function" === typeof Symbol && DD[Symbol.iterator];
      if (!aD) return DD;
      var cD, mD, kD = aD.call(DD),
        TD = [];
      try {
        for (;
          (void 0 === ED || ED-- > 0) && !(cD = kD.next()).done;) TD.push(cD.value)
      } catch (vD) {
        mD = {
          error: vD
        }
      } finally {
        try {
          cD && !cD.done && (aD = kD.return) && aD.call(kD)
        } finally {
          if (mD) throw mD.error
        }
      }
      return TD
    }

    function sD(DD, ED, aD) {
      if (aD || 2 === arguments.length)
        for (var cD, mD = 0, kD = ED.length; mD < kD; mD++) !cD && mD in ED || (cD || (cD = Array.prototype.slice.call(ED, 0, mD)), cD[mD] = ED[mD]);
      return DD.concat(cD || Array.prototype.slice.call(ED))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var ID = new Map([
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
      ["eu", "application/vnd.ms-outlook"]
    ]);

    function uD(DD, ED) {
      var aD = function(DD) {
        var ED = DD.name;
        if (ED && -1 !== ED.lastIndexOf(".") && !DD.type) {
          var aD = ED.split(".").pop().toLowerCase(),
            cD = ID.get(aD);
          cD && Object.defineProperty(DD, "type", {
            value: cD,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return DD
      }(DD);
      if ("string" !== typeof aD.path) {
        var cD = DD.webkitRelativePath;
        Object.defineProperty(aD, "path", {
          value: "string" === typeof ED ? ED : "string" === typeof cD && cD.length > 0 ? cD : DD.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return aD
    }
    var yD = [".DS_Store", "Thumbs.db"];

    function SD(DD) {
      return "object" === typeof DD && null !== DD
    }

    function CD(DD) {
      return eD(DD.target.files).map((function(DD) {
        return uD(DD)
      }))
    }

    function FD(DD) {
      return TD(this, void 0, void 0, (function() {
        return vD(this, (function(ED) {
          switch (ED.label) {
            case 0:
              return [4, Promise.all(DD.map((function(DD) {
                return DD.getFile()
              })))];
            case 1:
              return [2, ED.sent().map((function(DD) {
                return uD(DD)
              }))]
          }
        }))
      }))
    }

    function jD(DD, ED) {
      return TD(this, void 0, void 0, (function() {
        var aD;
        return vD(this, (function(cD) {
          switch (cD.label) {
            case 0:
              return DD.items ? (aD = eD(DD.items).filter((function(DD) {
                return "file" === DD.kind
              })), "drop" !== ED ? [2, aD] : [4, Promise.all(aD.map(bD))]) : [3, 2];
            case 1:
              return [2, VD(WD(cD.sent()))];
            case 2:
              return [2, VD(eD(DD.files).map((function(DD) {
                return uD(DD)
              })))]
          }
        }))
      }))
    }

    function VD(DD) {
      return DD.filter((function(DD) {
        return -1 === yD.indexOf(DD.name)
      }))
    }

    function eD(DD) {
      if (null === DD) return [];
      for (var ED = [], aD = 0; aD < DD.length; aD++) {
        var cD = DD[aD];
        ED.push(cD)
      }
      return ED
    }

    function bD(DD) {
      if ("function" !== typeof DD.webkitGetAsEntry) return wD(DD);
      var ED = DD.webkitGetAsEntry();
      return ED && ED.isDirectory ? AD(ED) : wD(DD)
    }

    function WD(DD) {
      return DD.reduce((function(DD, ED) {
        return sD(sD([], nD(DD), !1), nD(Array.isArray(ED) ? WD(ED) : [ED]), !1)
      }), [])
    }

    function wD(DD) {
      var ED = DD.getAsFile();
      if (!ED) return Promise.reject("".concat(DD, " is not a File"));
      var aD = uD(ED);
      return Promise.resolve(aD)
    }

    function MD(DD) {
      return TD(this, void 0, void 0, (function() {
        return vD(this, (function(ED) {
          return [2, DD.isDirectory ? AD(DD) : PD(DD)]
        }))
      }))
    }

    function AD(DD) {
      var ED = DD.createReader();
      return new Promise((function(DD, aD) {
        var cD = [];
        ! function mD() {
          var kD = this;
          ED.readEntries((function(ED) {
            return TD(kD, void 0, void 0, (function() {
              var kD, TD, nD;
              return vD(this, (function(vD) {
                switch (vD.label) {
                  case 0:
                    if (ED.length) return [3, 5];
                    vD.label = 1;
                  case 1:
                    return vD.trys.push([1, 3, , 4]), [4, Promise.all(cD)];
                  case 2:
                    return kD = vD.sent(), DD(kD), [3, 4];
                  case 3:
                    return TD = vD.sent(), aD(TD), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    nD = Promise.all(ED.map(MD)), cD.push(nD), mD(), vD.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(DD) {
            aD(DD)
          }))
        }()
      }))
    }

    function PD(DD) {
      return TD(this, void 0, void 0, (function() {
        return vD(this, (function(ED) {
          return [2, new Promise((function(ED, aD) {
            DD.file((function(aD) {
              var cD = uD(aD, DD.fullPath);
              ED(cD)
            }), (function(DD) {
              aD(DD)
            }))
          }))]
        }))
      }))
    }
    var ND = aD(8777);

    function GD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return qD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || rD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function KD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? tD(Object(aD), !0).forEach((function(ED) {
          HD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : tD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function HD(DD, ED, aD) {
      return ED in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function QD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null == aD) return;
        var cD, mD, kD = [],
          TD = !0,
          vD = !1;
        try {
          for (aD = aD.call(DD); !(TD = (cD = aD.next()).done) && (kD.push(cD.value), !ED || kD.length !== ED); TD = !0);
        } catch (nD) {
          vD = !0, mD = nD
        } finally {
          try {
            TD || null == aD.return || aD.return()
          } finally {
            if (vD) throw mD
          }
        }
        return kD
      }(DD, ED) || rD(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rD(DD, ED) {
      if (DD) {
        if ("string" === typeof DD) return qD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? qD(DD, ED) : void 0
      }
    }

    function qD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    var BD = "file-invalid-type",
      JD = "file-too-large",
      RD = "file-too-small",
      XD = "too-many-files",
      oD = function(DD) {
        DD = Array.isArray(DD) && 1 === DD.length ? DD[0] : DD;
        var ED = Array.isArray(DD) ? "one of ".concat(DD.join(", ")) : DD;
        return {
          code: BD,
          message: "File type must be ".concat(ED)
        }
      },
      LD = function(DD) {
        return {
          code: JD,
          message: "File is larger than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
        }
      },
      xD = function(DD) {
        return {
          code: RD,
          message: "File is smaller than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
        }
      },
      iD = {
        code: XD,
        message: "Too many files"
      };

    function zD(DD, ED) {
      var aD = "application/x-moz-file" === DD.type || (0, ND.d)(DD, ED);
      return [aD, aD ? null : oD(ED)]
    }

    function fD(DD, ED, aD) {
      if (lD(DD.size))
        if (lD(ED) && lD(aD)) {
          if (DD.size > aD) return [!1, LD(aD)];
          if (DD.size < ED) return [!1, xD(ED)]
        } else {
          if (lD(ED) && DD.size < ED) return [!1, xD(ED)];
          if (lD(aD) && DD.size > aD) return [!1, LD(aD)]
        } return [!0, null]
    }

    function lD(DD) {
      return void 0 !== DD && null !== DD
    }

    function hD(DD) {
      return "function" === typeof DD.isPropagationStopped ? DD.isPropagationStopped() : "undefined" !== typeof DD.cancelBubble && DD.cancelBubble
    }

    function YD(DD) {
      return DD.dataTransfer ? Array.prototype.some.call(DD.dataTransfer.types, (function(DD) {
        return "Files" === DD || "application/x-moz-file" === DD
      })) : !!DD.target && !!DD.target.files
    }

    function UD(DD) {
      DD.preventDefault()
    }

    function pD() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      return function(DD) {
        for (var aD = arguments.length, cD = new Array(aD > 1 ? aD - 1 : 0), mD = 1; mD < aD; mD++) cD[mD - 1] = arguments[mD];
        return ED.some((function(ED) {
          return !hD(DD) && ED && ED.apply(void 0, [DD].concat(cD)), hD(DD)
        }))
      }
    }

    function gD(DD) {
      return "audio/*" === DD || "video/*" === DD || "image/*" === DD || "text/*" === DD || /\w+\/[-+.\w]+/g.test(DD)
    }

    function ZD(DD) {
      return /^.*\.[\w]+$/.test(DD)
    }
    var OD = ["children"],
      dD = ["open"],
      DE = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      EE = ["refKey", "onChange", "onClick"];

    function aE(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return kE(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || mE(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cE(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null == aD) return;
        var cD, mD, kD = [],
          TD = !0,
          vD = !1;
        try {
          for (aD = aD.call(DD); !(TD = (cD = aD.next()).done) && (kD.push(cD.value), !ED || kD.length !== ED); TD = !0);
        } catch (nD) {
          vD = !0, mD = nD
        } finally {
          try {
            TD || null == aD.return || aD.return()
          } finally {
            if (vD) throw mD
          }
        }
        return kD
      }(DD, ED) || mE(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mE(DD, ED) {
      if (DD) {
        if ("string" === typeof DD) return kE(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? kE(DD, ED) : void 0
      }
    }

    function kE(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function TE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function vE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? TE(Object(aD), !0).forEach((function(ED) {
          nE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : TE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function nE(DD, ED, aD) {
      return ED in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function sE(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD, cD, mD = {},
          kD = Object.keys(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || (mD[aD] = DD[aD]);
        return mD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    var IE = (0, cD.forwardRef)((function(DD, ED) {
      var aD = DD.children,
        mD = SE(sE(DD, OD)),
        kD = mD.open,
        TD = sE(mD, dD);
      return (0, cD.useImperativeHandle)(ED, (function() {
        return {
          open: kD
        }
      }), [kD]), cD.createElement(cD.Fragment, null, aD(vE(vE({}, TD), {}, {
        open: kD
      })))
    }));
    IE.displayName = "Dropzone";
    var uE = {
      disabled: !1,
      getFilesFromEvent: function(DD) {
        return TD(this, void 0, void 0, (function() {
          return vD(this, (function(ED) {
            return SD(DD) && SD(DD.dataTransfer) ? [2, jD(DD.dataTransfer, DD.type)] : function(DD) {
              return SD(DD) && SD(DD.target)
            }(DD) ? [2, CD(DD)] : Array.isArray(DD) && DD.every((function(DD) {
              return "getFile" in DD && "function" === typeof DD.getFile
            })) ? [2, FD(DD)] : [2, []]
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
    IE.defaultProps = uE, IE.propTypes = {
      children: kD().func,
      accept: kD().objectOf(kD().arrayOf(kD().string)),
      multiple: kD().bool,
      preventDropOnDocument: kD().bool,
      noClick: kD().bool,
      noKeyboard: kD().bool,
      noDrag: kD().bool,
      noDragEventsBubbling: kD().bool,
      minSize: kD().number,
      maxSize: kD().number,
      maxFiles: kD().number,
      disabled: kD().bool,
      getFilesFromEvent: kD().func,
      onFileDialogCancel: kD().func,
      onFileDialogOpen: kD().func,
      useFsAccessApi: kD().bool,
      autoFocus: kD().bool,
      onDragEnter: kD().func,
      onDragLeave: kD().func,
      onDragOver: kD().func,
      onDrop: kD().func,
      onDropAccepted: kD().func,
      onDropRejected: kD().func,
      onError: kD().func,
      validator: kD().func
    };
    var yE = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function SE() {
      var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ED = vE(vE({}, uE), DD),
        aD = ED.accept,
        mD = ED.disabled,
        kD = ED.getFilesFromEvent,
        TD = ED.maxSize,
        vD = ED.minSize,
        nD = ED.multiple,
        sD = ED.maxFiles,
        ID = ED.onDragEnter,
        uD = ED.onDragLeave,
        yD = ED.onDragOver,
        SD = ED.onDrop,
        CD = ED.onDropAccepted,
        FD = ED.onDropRejected,
        jD = ED.onFileDialogCancel,
        VD = ED.onFileDialogOpen,
        eD = ED.useFsAccessApi,
        bD = ED.autoFocus,
        WD = ED.preventDropOnDocument,
        wD = ED.noClick,
        MD = ED.noKeyboard,
        AD = ED.noDrag,
        PD = ED.noDragEventsBubbling,
        ND = ED.onError,
        tD = ED.validator,
        rD = (0, cD.useMemo)((function() {
          return function(DD) {
            if (lD(DD)) return Object.entries(DD).reduce((function(DD, ED) {
              var aD = QD(ED, 2),
                cD = aD[0],
                mD = aD[1];
              return [].concat(GD(DD), [cD], GD(mD))
            }), []).filter((function(DD) {
              return gD(DD) || ZD(DD)
            })).join(",")
          }(aD)
        }), [aD]),
        qD = (0, cD.useMemo)((function() {
          return function(DD) {
            return lD(DD) ? [{
              description: "Files",
              accept: Object.entries(DD).filter((function(DD) {
                var ED = QD(DD, 2),
                  aD = ED[0],
                  cD = ED[1],
                  mD = !0;
                return gD(aD) || (console.warn('Skipped "'.concat(aD, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), mD = !1), Array.isArray(cD) && cD.every(ZD) || (console.warn('Skipped "'.concat(aD, '" because an invalid file extension was provided.')), mD = !1), mD
              })).reduce((function(DD, ED) {
                var aD = QD(ED, 2),
                  cD = aD[0],
                  mD = aD[1];
                return KD(KD({}, DD), {}, HD({}, cD, mD))
              }), {})
            }] : DD
          }(aD)
        }), [aD]),
        BD = (0, cD.useMemo)((function() {
          return "function" === typeof VD ? VD : FE
        }), [VD]),
        JD = (0, cD.useMemo)((function() {
          return "function" === typeof jD ? jD : FE
        }), [jD]),
        RD = (0, cD.useRef)(null),
        XD = (0, cD.useRef)(null),
        oD = cE((0, cD.useReducer)(CE, yE), 2),
        LD = oD[0],
        xD = oD[1],
        OD = LD.isFocused,
        dD = LD.isFileDialogActive,
        mE = (0, cD.useRef)("undefined" !== typeof window && window.isSecureContext && eD && "showOpenFilePicker" in window),
        kE = function() {
          !mE.current && dD && setTimeout((function() {
            XD.current && (XD.current.files.length || (xD({
              type: "closeDialog"
            }), JD()))
          }), 300)
        };
      (0, cD.useEffect)((function() {
        return window.addEventListener("focus", kE, !1),
          function() {
            window.removeEventListener("focus", kE, !1)
          }
      }), [XD, dD, JD, mE]);
      var TE = (0, cD.useRef)([]),
        IE = function(DD) {
          RD.current && RD.current.contains(DD.target) || (DD.preventDefault(), TE.current = [])
        };
      (0, cD.useEffect)((function() {
        return WD && (document.addEventListener("dragover", UD, !1), document.addEventListener("drop", IE, !1)),
          function() {
            WD && (document.removeEventListener("dragover", UD), document.removeEventListener("drop", IE))
          }
      }), [RD, WD]), (0, cD.useEffect)((function() {
        return !mD && bD && RD.current && RD.current.focus(),
          function() {}
      }), [RD, bD, mD]);
      var SE = (0, cD.useCallback)((function(DD) {
          ND ? ND(DD) : console.error(DD)
        }), [ND]),
        jE = (0, cD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), HE(DD), TE.current = [].concat(aE(TE.current), [DD.target]), YD(DD) && Promise.resolve(kD(DD)).then((function(ED) {
            if (!hD(DD) || PD) {
              var aD = ED.length,
                cD = aD > 0 && function(DD) {
                  var ED = DD.files,
                    aD = DD.accept,
                    cD = DD.minSize,
                    mD = DD.maxSize,
                    kD = DD.multiple,
                    TD = DD.maxFiles,
                    vD = DD.validator;
                  return !(!kD && ED.length > 1 || kD && TD >= 1 && ED.length > TD) && ED.every((function(DD) {
                    var ED = QD(zD(DD, aD), 1)[0],
                      kD = QD(fD(DD, cD, mD), 1)[0],
                      TD = vD ? vD(DD) : null;
                    return ED && kD && !TD
                  }))
                }({
                  files: ED,
                  accept: rD,
                  minSize: vD,
                  maxSize: TD,
                  multiple: nD,
                  maxFiles: sD,
                  validator: tD
                });
              xD({
                isDragAccept: cD,
                isDragReject: aD > 0 && !cD,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), ID && ID(DD)
            }
          })).catch((function(DD) {
            return SE(DD)
          }))
        }), [kD, ID, SE, PD, rD, vD, TD, nD, sD, tD]),
        VE = (0, cD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), HE(DD);
          var ED = YD(DD);
          if (ED && DD.dataTransfer) try {
            DD.dataTransfer.dropEffect = "copy"
          } catch (aD) {}
          return ED && yD && yD(DD), !1
        }), [yD, PD]),
        eE = (0, cD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), HE(DD);
          var ED = TE.current.filter((function(DD) {
              return RD.current && RD.current.contains(DD)
            })),
            aD = ED.indexOf(DD.target); - 1 !== aD && ED.splice(aD, 1), TE.current = ED, ED.length > 0 || (xD({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), YD(DD) && uD && uD(DD))
        }), [RD, uD, PD]),
        bE = (0, cD.useCallback)((function(DD, ED) {
          var aD = [],
            cD = [];
          DD.forEach((function(DD) {
            var ED = cE(zD(DD, rD), 2),
              mD = ED[0],
              kD = ED[1],
              nD = cE(fD(DD, vD, TD), 2),
              sD = nD[0],
              ID = nD[1],
              uD = tD ? tD(DD) : null;
            if (mD && sD && !uD) aD.push(DD);
            else {
              var yD = [kD, ID];
              uD && (yD = yD.concat(uD)), cD.push({
                file: DD,
                errors: yD.filter((function(DD) {
                  return DD
                }))
              })
            }
          })), (!nD && aD.length > 1 || nD && sD >= 1 && aD.length > sD) && (aD.forEach((function(DD) {
            cD.push({
              file: DD,
              errors: [iD]
            })
          })), aD.splice(0)), xD({
            acceptedFiles: aD,
            fileRejections: cD,
            type: "setFiles"
          }), SD && SD(aD, cD, ED), cD.length > 0 && FD && FD(cD, ED), aD.length > 0 && CD && CD(aD, ED)
        }), [xD, nD, rD, vD, TD, sD, SD, CD, FD, tD]),
        WE = (0, cD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), HE(DD), TE.current = [], YD(DD) && Promise.resolve(kD(DD)).then((function(ED) {
            hD(DD) && !PD || bE(ED, DD)
          })).catch((function(DD) {
            return SE(DD)
          })), xD({
            type: "reset"
          })
        }), [kD, bE, SE, PD]),
        wE = (0, cD.useCallback)((function() {
          if (mE.current) {
            xD({
              type: "openDialog"
            }), BD();
            var DD = {
              multiple: nD,
              types: qD
            };
            window.showOpenFilePicker(DD).then((function(DD) {
              return kD(DD)
            })).then((function(DD) {
              bE(DD, null), xD({
                type: "closeDialog"
              })
            })).catch((function(DD) {
              var ED;
              (ED = DD) instanceof DOMException && ("AbortError" === ED.name || ED.code === ED.ABORT_ERR) ? (JD(DD), xD({
                type: "closeDialog"
              })) : ! function(DD) {
                return DD instanceof DOMException && ("SecurityError" === DD.name || DD.code === DD.SECURITY_ERR)
              }(DD) ? SE(DD) : (mE.current = !1, XD.current ? (XD.current.value = null, XD.current.click()) : SE(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else XD.current && (xD({
            type: "openDialog"
          }), BD(), XD.current.value = null, XD.current.click())
        }), [xD, BD, JD, eD, bE, SE, qD, nD]),
        ME = (0, cD.useCallback)((function(DD) {
          RD.current && RD.current.isEqualNode(DD.target) && (" " !== DD.key && "Enter" !== DD.key && 32 !== DD.keyCode && 13 !== DD.keyCode || (DD.preventDefault(), wE()))
        }), [RD, wE]),
        AE = (0, cD.useCallback)((function() {
          xD({
            type: "focus"
          })
        }), []),
        PE = (0, cD.useCallback)((function() {
          xD({
            type: "blur"
          })
        }), []),
        NE = (0, cD.useCallback)((function() {
          wD || (! function() {
            var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(DD) {
              return -1 !== DD.indexOf("MSIE") || -1 !== DD.indexOf("Trident/")
            }(DD) || function(DD) {
              return -1 !== DD.indexOf("Edge/")
            }(DD)
          }() ? wE() : setTimeout(wE, 0))
        }), [wD, wE]),
        GE = function(DD) {
          return mD ? null : DD
        },
        tE = function(DD) {
          return MD ? null : GE(DD)
        },
        KE = function(DD) {
          return AD ? null : GE(DD)
        },
        HE = function(DD) {
          PD && DD.stopPropagation()
        },
        QE = (0, cD.useMemo)((function() {
          return function() {
            var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ED = DD.refKey,
              aD = void 0 === ED ? "ref" : ED,
              cD = DD.role,
              kD = DD.onKeyDown,
              TD = DD.onFocus,
              vD = DD.onBlur,
              nD = DD.onClick,
              sD = DD.onDragEnter,
              ID = DD.onDragOver,
              uD = DD.onDragLeave,
              yD = DD.onDrop,
              SD = sE(DD, DE);
            return vE(vE(nE({
              onKeyDown: tE(pD(kD, ME)),
              onFocus: tE(pD(TD, AE)),
              onBlur: tE(pD(vD, PE)),
              onClick: GE(pD(nD, NE)),
              onDragEnter: KE(pD(sD, jE)),
              onDragOver: KE(pD(ID, VE)),
              onDragLeave: KE(pD(uD, eE)),
              onDrop: KE(pD(yD, WE)),
              role: "string" === typeof cD && "" !== cD ? cD : "presentation"
            }, aD, RD), mD || MD ? {} : {
              tabIndex: 0
            }), SD)
          }
        }), [RD, ME, AE, PE, NE, jE, VE, eE, WE, MD, AD, mD]),
        rE = (0, cD.useCallback)((function(DD) {
          DD.stopPropagation()
        }), []),
        qE = (0, cD.useMemo)((function() {
          return function() {
            var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ED = DD.refKey,
              aD = void 0 === ED ? "ref" : ED,
              cD = DD.onChange,
              mD = DD.onClick,
              kD = sE(DD, EE);
            return vE(vE({}, nE({
              accept: rD,
              multiple: nD,
              type: "file",
              style: {
                display: "none"
              },
              onChange: GE(pD(cD, WE)),
              onClick: GE(pD(mD, rE)),
              tabIndex: -1
            }, aD, XD)), kD)
          }
        }), [XD, aD, nD, WE, mD]);
      return vE(vE({}, LD), {}, {
        isFocused: OD && !mD,
        getRootProps: QE,
        getInputProps: qE,
        rootRef: RD,
        inputRef: XD,
        open: GE(wE)
      })
    }

    function CE(DD, ED) {
      switch (ED.type) {
        case "focus":
          return vE(vE({}, DD), {}, {
            isFocused: !0
          });
        case "blur":
          return vE(vE({}, DD), {}, {
            isFocused: !1
          });
        case "openDialog":
          return vE(vE({}, yE), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return vE(vE({}, DD), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return vE(vE({}, DD), {}, {
            isDragActive: ED.isDragActive,
            isDragAccept: ED.isDragAccept,
            isDragReject: ED.isDragReject
          });
        case "setFiles":
          return vE(vE({}, DD), {}, {
            acceptedFiles: ED.acceptedFiles,
            fileRejections: ED.fileRejections
          });
        case "reset":
          return vE({}, yE);
        default:
          return DD
      }
    }

    function FE() {}
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);