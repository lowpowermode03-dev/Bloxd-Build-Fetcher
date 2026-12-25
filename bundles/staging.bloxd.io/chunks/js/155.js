export const id = 155;
export const ids = [155];
export const modules = {
  8294: (tt, rt) => {
    rt.d = function(tt, rt) {
      if (tt && rt) {
        var Bt = Array.isArray(rt) ? rt : rt.split(","),
          kt = tt.name || "",
          St = (tt.type || "").toLowerCase(),
          Nt = St.replace(/\/.*$/, "");
        return Bt.some((function(tt) {
          var rt = tt.trim().toLowerCase();
          return "." === rt.charAt(0) ? kt.toLowerCase().endsWith(rt) : rt.endsWith("/*") ? Nt === rt.replace(/\/.*$/, "") : St === rt
        }))
      }
      return !0
    }
  },
  8263: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Mr
    });
    var kt = Bt(69),
      St = Bt(8271),
      Nt = Bt.n(St);

    function gt(tt, rt, Bt, kt) {
      return new(Bt || (Bt = Promise))((function(St, Nt) {
        function gt(tt) {
          try {
            Yt(kt.next(tt))
          } catch (rt) {
            Nt(rt)
          }
        }

        function Lt(tt) {
          try {
            Yt(kt.throw(tt))
          } catch (rt) {
            Nt(rt)
          }
        }

        function Yt(tt) {
          var rt;
          tt.done ? St(tt.value) : (rt = tt.value, rt instanceof Bt ? rt : new Bt((function(tt) {
            tt(rt)
          }))).then(gt, Lt)
        }
        Yt((kt = kt.apply(tt, rt || [])).next())
      }))
    }

    function Lt(tt, rt) {
      var Bt, kt, St, Nt, gt = {
        label: 0,
        sent: function() {
          if (1 & St[0]) throw St[1];
          return St[1]
        },
        trys: [],
        ops: []
      };
      return Nt = {
        next: Lt(0),
        throw: Lt(1),
        return: Lt(2)
      }, "function" === typeof Symbol && (Nt[Symbol.iterator] = function() {
        return this
      }), Nt;

      function Lt(Lt) {
        return function(Yt) {
          return function(Lt) {
            if (Bt) throw new TypeError("Generator is already executing.");
            for (; Nt && (Nt = 0, Lt[0] && (gt = 0)), gt;) try {
              if (Bt = 1, kt && (St = 2 & Lt[0] ? kt.return : Lt[0] ? kt.throw || ((St = kt.return) && St.call(kt), 0) : kt.next) && !(St = St.call(kt, Lt[1])).done) return St;
              switch (kt = 0, St && (Lt = [2 & Lt[0], St.value]), Lt[0]) {
                case 0:
                case 1:
                  St = Lt;
                  break;
                case 4:
                  return gt.label++, {
                    value: Lt[1],
                    done: !1
                  };
                case 5:
                  gt.label++, kt = Lt[1], Lt = [0];
                  continue;
                case 7:
                  Lt = gt.ops.pop(), gt.trys.pop();
                  continue;
                default:
                  if (!(St = (St = gt.trys).length > 0 && St[St.length - 1]) && (6 === Lt[0] || 2 === Lt[0])) {
                    gt = 0;
                    continue
                  }
                  if (3 === Lt[0] && (!St || Lt[1] > St[0] && Lt[1] < St[3])) {
                    gt.label = Lt[1];
                    break
                  }
                  if (6 === Lt[0] && gt.label < St[1]) {
                    gt.label = St[1], St = Lt;
                    break
                  }
                  if (St && gt.label < St[2]) {
                    gt.label = St[2], gt.ops.push(Lt);
                    break
                  }
                  St[2] && gt.ops.pop(), gt.trys.pop();
                  continue
              }
              Lt = rt.call(tt, gt)
            } catch (Yt) {
              Lt = [6, Yt], kt = 0
            } finally {
              Bt = St = 0
            }
            if (5 & Lt[0]) throw Lt[1];
            return {
              value: Lt[0] ? Lt[1] : void 0,
              done: !0
            }
          }([Lt, Yt])
        }
      }
    }
    Object.create;

    function Yt(tt, rt) {
      var Bt = "function" === typeof Symbol && tt[Symbol.iterator];
      if (!Bt) return tt;
      var kt, St, Nt = Bt.call(tt),
        gt = [];
      try {
        for (;
          (void 0 === rt || rt-- > 0) && !(kt = Nt.next()).done;) gt.push(kt.value)
      } catch (Lt) {
        St = {
          error: Lt
        }
      } finally {
        try {
          kt && !kt.done && (Bt = Nt.return) && Bt.call(Nt)
        } finally {
          if (St) throw St.error
        }
      }
      return gt
    }

    function Dt(tt, rt, Bt) {
      if (Bt || 2 === arguments.length)
        for (var kt, St = 0, Nt = rt.length; St < Nt; St++) !kt && St in rt || (kt || (kt = Array.prototype.slice.call(rt, 0, St)), kt[St] = rt[St]);
      return tt.concat(kt || Array.prototype.slice.call(rt))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var dt = new Map([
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
      ["Lx", "application/vnd.ms-outlook"]
    ]);

    function xt(tt, rt) {
      var Bt = function(tt) {
        var rt = tt.name;
        if (rt && -1 !== rt.lastIndexOf(".") && !tt.type) {
          var Bt = rt.split(".").pop().toLowerCase(),
            kt = dt.get(Bt);
          kt && Object.defineProperty(tt, "type", {
            value: kt,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return tt
      }(tt);
      if ("string" !== typeof Bt.path) {
        var kt = tt.webkitRelativePath;
        Object.defineProperty(Bt, "path", {
          value: "string" === typeof rt ? rt : "string" === typeof kt && kt.length > 0 ? kt : tt.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Bt
    }
    var nt = [".DS_Store", "Thumbs.db"];

    function Ut(tt) {
      return "object" === typeof tt && null !== tt
    }

    function Mt(tt) {
      return Kt(tt.target.files).map((function(tt) {
        return xt(tt)
      }))
    }

    function it(tt) {
      return gt(this, void 0, void 0, (function() {
        return Lt(this, (function(rt) {
          switch (rt.label) {
            case 0:
              return [4, Promise.all(tt.map((function(tt) {
                return tt.getFile()
              })))];
            case 1:
              return [2, rt.sent().map((function(tt) {
                return xt(tt)
              }))]
          }
        }))
      }))
    }

    function Wt(tt, rt) {
      return gt(this, void 0, void 0, (function() {
        var Bt;
        return Lt(this, (function(kt) {
          switch (kt.label) {
            case 0:
              return tt.items ? (Bt = Kt(tt.items).filter((function(tt) {
                return "file" === tt.kind
              })), "drop" !== rt ? [2, Bt] : [4, Promise.all(Bt.map(Zt))]) : [3, 2];
            case 1:
              return [2, ft(Xt(kt.sent()))];
            case 2:
              return [2, ft(Kt(tt.files).map((function(tt) {
                return xt(tt)
              })))]
          }
        }))
      }))
    }

    function ft(tt) {
      return tt.filter((function(tt) {
        return -1 === nt.indexOf(tt.name)
      }))
    }

    function Kt(tt) {
      if (null === tt) return [];
      for (var rt = [], Bt = 0; Bt < tt.length; Bt++) {
        var kt = tt[Bt];
        rt.push(kt)
      }
      return rt
    }

    function Zt(tt) {
      if ("function" !== typeof tt.webkitGetAsEntry) return Qt(tt);
      var rt = tt.webkitGetAsEntry();
      return rt && rt.isDirectory ? ht(rt) : Qt(tt)
    }

    function Xt(tt) {
      return tt.reduce((function(tt, rt) {
        return Dt(Dt([], Yt(tt), !1), Yt(Array.isArray(rt) ? Xt(rt) : [rt]), !1)
      }), [])
    }

    function Qt(tt) {
      var rt = tt.getAsFile();
      if (!rt) return Promise.reject("".concat(tt, " is not a File"));
      var Bt = xt(rt);
      return Promise.resolve(Bt)
    }

    function wt(tt) {
      return gt(this, void 0, void 0, (function() {
        return Lt(this, (function(rt) {
          return [2, tt.isDirectory ? ht(tt) : Ot(tt)]
        }))
      }))
    }

    function ht(tt) {
      var rt = tt.createReader();
      return new Promise((function(tt, Bt) {
        var kt = [];
        ! function St() {
          var Nt = this;
          rt.readEntries((function(rt) {
            return gt(Nt, void 0, void 0, (function() {
              var Nt, gt, Yt;
              return Lt(this, (function(Lt) {
                switch (Lt.label) {
                  case 0:
                    if (rt.length) return [3, 5];
                    Lt.label = 1;
                  case 1:
                    return Lt.trys.push([1, 3, , 4]), [4, Promise.all(kt)];
                  case 2:
                    return Nt = Lt.sent(), tt(Nt), [3, 4];
                  case 3:
                    return gt = Lt.sent(), Bt(gt), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Yt = Promise.all(rt.map(wt)), kt.push(Yt), St(), Lt.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(tt) {
            Bt(tt)
          }))
        }()
      }))
    }

    function Ot(tt) {
      return gt(this, void 0, void 0, (function() {
        return Lt(this, (function(rt) {
          return [2, new Promise((function(rt, Bt) {
            tt.file((function(Bt) {
              var kt = xt(Bt, tt.fullPath);
              rt(kt)
            }), (function(tt) {
              Bt(tt)
            }))
          }))]
        }))
      }))
    }
    var jt = Bt(8294);

    function Pt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return pt(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Ft(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ct(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function bt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? ct(Object(Bt), !0).forEach((function(rt) {
          mt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ct(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function mt(tt, rt, Bt) {
      return rt in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function yt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null == Bt) return;
        var kt, St, Nt = [],
          gt = !0,
          Lt = !1;
        try {
          for (Bt = Bt.call(tt); !(gt = (kt = Bt.next()).done) && (Nt.push(kt.value), !rt || Nt.length !== rt); gt = !0);
        } catch (Yt) {
          Lt = !0, St = Yt
        } finally {
          try {
            gt || null == Bt.return || Bt.return()
          } finally {
            if (Lt) throw St
          }
        }
        return Nt
      }(tt, rt) || Ft(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ft(tt, rt) {
      if (tt) {
        if ("string" === typeof tt) return pt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? pt(tt, rt) : void 0
      }
    }

    function pt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    var st = "file-invalid-type",
      Ct = "file-too-large",
      Vt = "file-too-small",
      Tt = "too-many-files",
      ut = function(tt) {
        tt = Array.isArray(tt) && 1 === tt.length ? tt[0] : tt;
        var rt = Array.isArray(tt) ? "one of ".concat(tt.join(", ")) : tt;
        return {
          code: st,
          message: "File type must be ".concat(rt)
        }
      },
      Jt = function(tt) {
        return {
          code: Ct,
          message: "File is larger than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
        }
      },
      At = function(tt) {
        return {
          code: Vt,
          message: "File is smaller than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
        }
      },
      qt = {
        code: Tt,
        message: "Too many files"
      };

    function zt(tt, rt) {
      var Bt = "application/x-moz-file" === tt.type || (0, jt.d)(tt, rt);
      return [Bt, Bt ? null : ut(rt)]
    }

    function lt(tt, rt, Bt) {
      if (ot(tt.size))
        if (ot(rt) && ot(Bt)) {
          if (tt.size > Bt) return [!1, Jt(Bt)];
          if (tt.size < rt) return [!1, At(rt)]
        } else {
          if (ot(rt) && tt.size < rt) return [!1, At(rt)];
          if (ot(Bt) && tt.size > Bt) return [!1, Jt(Bt)]
        } return [!0, null]
    }

    function ot(tt) {
      return void 0 !== tt && null !== tt
    }

    function et(tt) {
      return "function" === typeof tt.isPropagationStopped ? tt.isPropagationStopped() : "undefined" !== typeof tt.cancelBubble && tt.cancelBubble
    }

    function Ht(tt) {
      return tt.dataTransfer ? Array.prototype.some.call(tt.dataTransfer.types, (function(tt) {
        return "Files" === tt || "application/x-moz-file" === tt
      })) : !!tt.target && !!tt.target.files
    }

    function vt(tt) {
      tt.preventDefault()
    }

    function It() {
      for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
      return function(tt) {
        for (var Bt = arguments.length, kt = new Array(Bt > 1 ? Bt - 1 : 0), St = 1; St < Bt; St++) kt[St - 1] = arguments[St];
        return rt.some((function(rt) {
          return !et(tt) && rt && rt.apply(void 0, [tt].concat(kt)), et(tt)
        }))
      }
    }

    function Gt(tt) {
      return "audio/*" === tt || "video/*" === tt || "image/*" === tt || "text/*" === tt || /\w+\/[-+.\w]+/g.test(tt)
    }

    function Rt(tt) {
      return /^.*\.[\w]+$/.test(tt)
    }
    var Et = ["children"],
      tr = ["open"],
      rr = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      Br = ["refKey", "onChange", "onClick"];

    function kr(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return gr(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Nr(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Sr(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null == Bt) return;
        var kt, St, Nt = [],
          gt = !0,
          Lt = !1;
        try {
          for (Bt = Bt.call(tt); !(gt = (kt = Bt.next()).done) && (Nt.push(kt.value), !rt || Nt.length !== rt); gt = !0);
        } catch (Yt) {
          Lt = !0, St = Yt
        } finally {
          try {
            gt || null == Bt.return || Bt.return()
          } finally {
            if (Lt) throw St
          }
        }
        return Nt
      }(tt, rt) || Nr(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Nr(tt, rt) {
      if (tt) {
        if ("string" === typeof tt) return gr(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? gr(tt, rt) : void 0
      }
    }

    function gr(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Lr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Yr(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Lr(Object(Bt), !0).forEach((function(rt) {
          Dr(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Lr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Dr(tt, rt, Bt) {
      return rt in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function dr(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt, kt, St = {},
          Nt = Object.keys(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || (St[Bt] = tt[Bt]);
        return St
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    var xr = (0, kt.forwardRef)((function(tt, rt) {
      var Bt = tt.children,
        St = Mr(dr(tt, Et)),
        Nt = St.open,
        gt = dr(St, tr);
      return (0, kt.useImperativeHandle)(rt, (function() {
        return {
          open: Nt
        }
      }), [Nt]), kt.createElement(kt.Fragment, null, Bt(Yr(Yr({}, gt), {}, {
        open: Nt
      })))
    }));
    xr.displayName = "Dropzone";
    var nr = {
      disabled: !1,
      getFilesFromEvent: function(tt) {
        return gt(this, void 0, void 0, (function() {
          return Lt(this, (function(rt) {
            return Ut(tt) && Ut(tt.dataTransfer) ? [2, Wt(tt.dataTransfer, tt.type)] : function(tt) {
              return Ut(tt) && Ut(tt.target)
            }(tt) ? [2, Mt(tt)] : Array.isArray(tt) && tt.every((function(tt) {
              return "getFile" in tt && "function" === typeof tt.getFile
            })) ? [2, it(tt)] : [2, []]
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
    xr.defaultProps = nr, xr.propTypes = {
      children: Nt().func,
      accept: Nt().objectOf(Nt().arrayOf(Nt().string)),
      multiple: Nt().bool,
      preventDropOnDocument: Nt().bool,
      noClick: Nt().bool,
      noKeyboard: Nt().bool,
      noDrag: Nt().bool,
      noDragEventsBubbling: Nt().bool,
      minSize: Nt().number,
      maxSize: Nt().number,
      maxFiles: Nt().number,
      disabled: Nt().bool,
      getFilesFromEvent: Nt().func,
      onFileDialogCancel: Nt().func,
      onFileDialogOpen: Nt().func,
      useFsAccessApi: Nt().bool,
      autoFocus: Nt().bool,
      onDragEnter: Nt().func,
      onDragLeave: Nt().func,
      onDragOver: Nt().func,
      onDrop: Nt().func,
      onDropAccepted: Nt().func,
      onDropRejected: Nt().func,
      onError: Nt().func,
      validator: Nt().func
    };
    var Ur = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Mr() {
      var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        rt = Yr(Yr({}, nr), tt),
        Bt = rt.accept,
        St = rt.disabled,
        Nt = rt.getFilesFromEvent,
        gt = rt.maxSize,
        Lt = rt.minSize,
        Yt = rt.multiple,
        Dt = rt.maxFiles,
        dt = rt.onDragEnter,
        xt = rt.onDragLeave,
        nt = rt.onDragOver,
        Ut = rt.onDrop,
        Mt = rt.onDropAccepted,
        it = rt.onDropRejected,
        Wt = rt.onFileDialogCancel,
        ft = rt.onFileDialogOpen,
        Kt = rt.useFsAccessApi,
        Zt = rt.autoFocus,
        Xt = rt.preventDropOnDocument,
        Qt = rt.noClick,
        wt = rt.noKeyboard,
        ht = rt.noDrag,
        Ot = rt.noDragEventsBubbling,
        jt = rt.onError,
        ct = rt.validator,
        Ft = (0, kt.useMemo)((function() {
          return function(tt) {
            if (ot(tt)) return Object.entries(tt).reduce((function(tt, rt) {
              var Bt = yt(rt, 2),
                kt = Bt[0],
                St = Bt[1];
              return [].concat(Pt(tt), [kt], Pt(St))
            }), []).filter((function(tt) {
              return Gt(tt) || Rt(tt)
            })).join(",")
          }(Bt)
        }), [Bt]),
        pt = (0, kt.useMemo)((function() {
          return function(tt) {
            return ot(tt) ? [{
              description: "Files",
              accept: Object.entries(tt).filter((function(tt) {
                var rt = yt(tt, 2),
                  Bt = rt[0],
                  kt = rt[1],
                  St = !0;
                return Gt(Bt) || (console.warn('Skipped "'.concat(Bt, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), St = !1), Array.isArray(kt) && kt.every(Rt) || (console.warn('Skipped "'.concat(Bt, '" because an invalid file extension was provided.')), St = !1), St
              })).reduce((function(tt, rt) {
                var Bt = yt(rt, 2),
                  kt = Bt[0],
                  St = Bt[1];
                return bt(bt({}, tt), {}, mt({}, kt, St))
              }), {})
            }] : tt
          }(Bt)
        }), [Bt]),
        st = (0, kt.useMemo)((function() {
          return "function" === typeof ft ? ft : Wr
        }), [ft]),
        Ct = (0, kt.useMemo)((function() {
          return "function" === typeof Wt ? Wt : Wr
        }), [Wt]),
        Vt = (0, kt.useRef)(null),
        Tt = (0, kt.useRef)(null),
        ut = Sr((0, kt.useReducer)(ir, Ur), 2),
        Jt = ut[0],
        At = ut[1],
        Et = Jt.isFocused,
        tr = Jt.isFileDialogActive,
        Nr = (0, kt.useRef)("undefined" !== typeof window && window.isSecureContext && Kt && "showOpenFilePicker" in window),
        gr = function() {
          !Nr.current && tr && setTimeout((function() {
            Tt.current && (Tt.current.files.length || (At({
              type: "closeDialog"
            }), Ct()))
          }), 300)
        };
      (0, kt.useEffect)((function() {
        return window.addEventListener("focus", gr, !1),
          function() {
            window.removeEventListener("focus", gr, !1)
          }
      }), [Tt, tr, Ct, Nr]);
      var Lr = (0, kt.useRef)([]),
        xr = function(tt) {
          Vt.current && Vt.current.contains(tt.target) || (tt.preventDefault(), Lr.current = [])
        };
      (0, kt.useEffect)((function() {
        return Xt && (document.addEventListener("dragover", vt, !1), document.addEventListener("drop", xr, !1)),
          function() {
            Xt && (document.removeEventListener("dragover", vt), document.removeEventListener("drop", xr))
          }
      }), [Vt, Xt]), (0, kt.useEffect)((function() {
        return !St && Zt && Vt.current && Vt.current.focus(),
          function() {}
      }), [Vt, Zt, St]);
      var Mr = (0, kt.useCallback)((function(tt) {
          jt ? jt(tt) : console.error(tt)
        }), [jt]),
        fr = (0, kt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), yr(tt), Lr.current = [].concat(kr(Lr.current), [tt.target]), Ht(tt) && Promise.resolve(Nt(tt)).then((function(rt) {
            if (!et(tt) || Ot) {
              var Bt = rt.length,
                kt = Bt > 0 && function(tt) {
                  var rt = tt.files,
                    Bt = tt.accept,
                    kt = tt.minSize,
                    St = tt.maxSize,
                    Nt = tt.multiple,
                    gt = tt.maxFiles,
                    Lt = tt.validator;
                  return !(!Nt && rt.length > 1 || Nt && gt >= 1 && rt.length > gt) && rt.every((function(tt) {
                    var rt = yt(zt(tt, Bt), 1)[0],
                      Nt = yt(lt(tt, kt, St), 1)[0],
                      gt = Lt ? Lt(tt) : null;
                    return rt && Nt && !gt
                  }))
                }({
                  files: rt,
                  accept: Ft,
                  minSize: Lt,
                  maxSize: gt,
                  multiple: Yt,
                  maxFiles: Dt,
                  validator: ct
                });
              At({
                isDragAccept: kt,
                isDragReject: Bt > 0 && !kt,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), dt && dt(tt)
            }
          })).catch((function(tt) {
            return Mr(tt)
          }))
        }), [Nt, dt, Mr, Ot, Ft, Lt, gt, Yt, Dt, ct]),
        Kr = (0, kt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), yr(tt);
          var rt = Ht(tt);
          if (rt && tt.dataTransfer) try {
            tt.dataTransfer.dropEffect = "copy"
          } catch (Bt) {}
          return rt && nt && nt(tt), !1
        }), [nt, Ot]),
        Zr = (0, kt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), yr(tt);
          var rt = Lr.current.filter((function(tt) {
              return Vt.current && Vt.current.contains(tt)
            })),
            Bt = rt.indexOf(tt.target); - 1 !== Bt && rt.splice(Bt, 1), Lr.current = rt, rt.length > 0 || (At({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ht(tt) && xt && xt(tt))
        }), [Vt, xt, Ot]),
        Xr = (0, kt.useCallback)((function(tt, rt) {
          var Bt = [],
            kt = [];
          tt.forEach((function(tt) {
            var rt = Sr(zt(tt, Ft), 2),
              St = rt[0],
              Nt = rt[1],
              Yt = Sr(lt(tt, Lt, gt), 2),
              Dt = Yt[0],
              dt = Yt[1],
              xt = ct ? ct(tt) : null;
            if (St && Dt && !xt) Bt.push(tt);
            else {
              var nt = [Nt, dt];
              xt && (nt = nt.concat(xt)), kt.push({
                file: tt,
                errors: nt.filter((function(tt) {
                  return tt
                }))
              })
            }
          })), (!Yt && Bt.length > 1 || Yt && Dt >= 1 && Bt.length > Dt) && (Bt.forEach((function(tt) {
            kt.push({
              file: tt,
              errors: [qt]
            })
          })), Bt.splice(0)), At({
            acceptedFiles: Bt,
            fileRejections: kt,
            type: "setFiles"
          }), Ut && Ut(Bt, kt, rt), kt.length > 0 && it && it(kt, rt), Bt.length > 0 && Mt && Mt(Bt, rt)
        }), [At, Yt, Ft, Lt, gt, Dt, Ut, Mt, it, ct]),
        Qr = (0, kt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), yr(tt), Lr.current = [], Ht(tt) && Promise.resolve(Nt(tt)).then((function(rt) {
            et(tt) && !Ot || Xr(rt, tt)
          })).catch((function(tt) {
            return Mr(tt)
          })), At({
            type: "reset"
          })
        }), [Nt, Xr, Mr, Ot]),
        wr = (0, kt.useCallback)((function() {
          if (Nr.current) {
            At({
              type: "openDialog"
            }), st();
            var tt = {
              multiple: Yt,
              types: pt
            };
            window.showOpenFilePicker(tt).then((function(tt) {
              return Nt(tt)
            })).then((function(tt) {
              Xr(tt, null), At({
                type: "closeDialog"
              })
            })).catch((function(tt) {
              var rt;
              (rt = tt) instanceof DOMException && ("AbortError" === rt.name || rt.code === rt.ABORT_ERR) ? (Ct(tt), At({
                type: "closeDialog"
              })) : ! function(tt) {
                return tt instanceof DOMException && ("SecurityError" === tt.name || tt.code === tt.SECURITY_ERR)
              }(tt) ? Mr(tt) : (Nr.current = !1, Tt.current ? (Tt.current.value = null, Tt.current.click()) : Mr(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Tt.current && (At({
            type: "openDialog"
          }), st(), Tt.current.value = null, Tt.current.click())
        }), [At, st, Ct, Kt, Xr, Mr, pt, Yt]),
        hr = (0, kt.useCallback)((function(tt) {
          Vt.current && Vt.current.isEqualNode(tt.target) && (" " !== tt.key && "Enter" !== tt.key && 32 !== tt.keyCode && 13 !== tt.keyCode || (tt.preventDefault(), wr()))
        }), [Vt, wr]),
        Or = (0, kt.useCallback)((function() {
          At({
            type: "focus"
          })
        }), []),
        jr = (0, kt.useCallback)((function() {
          At({
            type: "blur"
          })
        }), []),
        Pr = (0, kt.useCallback)((function() {
          Qt || (! function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(tt) {
              return -1 !== tt.indexOf("MSIE") || -1 !== tt.indexOf("Trident/")
            }(tt) || function(tt) {
              return -1 !== tt.indexOf("Edge/")
            }(tt)
          }() ? wr() : setTimeout(wr, 0))
        }), [Qt, wr]),
        cr = function(tt) {
          return St ? null : tt
        },
        br = function(tt) {
          return wt ? null : cr(tt)
        },
        mr = function(tt) {
          return ht ? null : cr(tt)
        },
        yr = function(tt) {
          Ot && tt.stopPropagation()
        },
        Fr = (0, kt.useMemo)((function() {
          return function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              rt = tt.refKey,
              Bt = void 0 === rt ? "ref" : rt,
              kt = tt.role,
              Nt = tt.onKeyDown,
              gt = tt.onFocus,
              Lt = tt.onBlur,
              Yt = tt.onClick,
              Dt = tt.onDragEnter,
              dt = tt.onDragOver,
              xt = tt.onDragLeave,
              nt = tt.onDrop,
              Ut = dr(tt, rr);
            return Yr(Yr(Dr({
              onKeyDown: br(It(Nt, hr)),
              onFocus: br(It(gt, Or)),
              onBlur: br(It(Lt, jr)),
              onClick: cr(It(Yt, Pr)),
              onDragEnter: mr(It(Dt, fr)),
              onDragOver: mr(It(dt, Kr)),
              onDragLeave: mr(It(xt, Zr)),
              onDrop: mr(It(nt, Qr)),
              role: "string" === typeof kt && "" !== kt ? kt : "presentation"
            }, Bt, Vt), St || wt ? {} : {
              tabIndex: 0
            }), Ut)
          }
        }), [Vt, hr, Or, jr, Pr, fr, Kr, Zr, Qr, wt, ht, St]),
        pr = (0, kt.useCallback)((function(tt) {
          tt.stopPropagation()
        }), []),
        ar = (0, kt.useMemo)((function() {
          return function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              rt = tt.refKey,
              Bt = void 0 === rt ? "ref" : rt,
              kt = tt.onChange,
              St = tt.onClick,
              Nt = dr(tt, Br);
            return Yr(Yr({}, Dr({
              accept: Ft,
              multiple: Yt,
              type: "file",
              style: {
                display: "none"
              },
              onChange: cr(It(kt, Qr)),
              onClick: cr(It(St, pr)),
              tabIndex: -1
            }, Bt, Tt)), Nt)
          }
        }), [Tt, Bt, Yt, Qr, St]);
      return Yr(Yr({}, Jt), {}, {
        isFocused: Et && !St,
        getRootProps: Fr,
        getInputProps: ar,
        rootRef: Vt,
        inputRef: Tt,
        open: cr(wr)
      })
    }

    function ir(tt, rt) {
      switch (rt.type) {
        case "focus":
          return Yr(Yr({}, tt), {}, {
            isFocused: !0
          });
        case "blur":
          return Yr(Yr({}, tt), {}, {
            isFocused: !1
          });
        case "openDialog":
          return Yr(Yr({}, Ur), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Yr(Yr({}, tt), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Yr(Yr({}, tt), {}, {
            isDragActive: rt.isDragActive,
            isDragAccept: rt.isDragAccept,
            isDragReject: rt.isDragReject
          });
        case "setFiles":
          return Yr(Yr({}, tt), {}, {
            acceptedFiles: rt.acceptedFiles,
            fileRejections: rt.fileRejections
          });
        case "reset":
          return Yr({}, Ur);
        default:
          return tt
      }
    }

    function Wr() {}
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);