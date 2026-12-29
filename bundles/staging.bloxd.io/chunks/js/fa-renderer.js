/*! For license information please see vzkonn.fa-renderer.982b8910.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11097: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      FontAwesomeIcon: () => Yh
    });
    var xh = Bh(11094),
      Vh = Bh(8568),
      kh = Bh.n(Vh),
      Oh = Bh(52);

    function vh(hh, bh) {
      (null == bh || bh > hh.length) && (bh = hh.length);
      for (var Bh = 0, xh = Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
      return xh
    }

    function Zh(hh, bh, Bh) {
      return (bh = function(hh) {
        var bh = function(hh, bh) {
          if ("object" != typeof hh || !hh) return hh;
          var Bh = hh[Symbol.toPrimitive];
          if (void 0 !== Bh) {
            var xh = Bh.call(hh, bh || "default");
            if ("object" != typeof xh) return xh;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === bh ? String : Number)(hh)
        }(hh, "string");
        return "symbol" == typeof bh ? bh : bh + ""
      }(bh)) in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function Rh(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function nh(hh) {
      for (var bh = 1; bh < arguments.length; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? Rh(Object(Bh), !0).forEach((function(bh) {
          Zh(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Rh(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }

    function oh(hh, bh) {
      return function(hh) {
        if (Array.isArray(hh)) return hh
      }(hh) || function(hh, bh) {
        var Bh = null == hh ? null : "undefined" != typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
        if (null != Bh) {
          var xh, Vh, kh, Oh, vh = [],
            Zh = !0,
            Rh = !1;
          try {
            if (kh = (Bh = Bh.call(hh)).next, 0 === bh) {
              if (Object(Bh) !== Bh) return;
              Zh = !1
            } else
              for (; !(Zh = (xh = kh.call(Bh)).done) && (vh.push(xh.value), vh.length !== bh); Zh = !0);
          } catch (hh) {
            Rh = !0, Vh = hh
          } finally {
            try {
              if (!Zh && null != Bh.return && (Oh = Bh.return(), Object(Oh) !== Oh)) return
            } finally {
              if (Rh) throw Vh
            }
          }
          return vh
        }
      }(hh, bh) || Hh(hh, bh) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Wh(hh) {
      return function(hh) {
        if (Array.isArray(hh)) return vh(hh)
      }(hh) || function(hh) {
        if ("undefined" != typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
      }(hh) || Hh(hh) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Th(hh) {
      return Th = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
        return typeof hh
      } : function(hh) {
        return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
      }, Th(hh)
    }

    function Hh(hh, bh) {
      if (hh) {
        if ("string" == typeof hh) return vh(hh, bh);
        var Bh = {}.toString.call(hh).slice(8, -1);
        return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? vh(hh, bh) : void 0
      }
    }
    var th;
    try {
      var fh = Bh(11102);
      th = fh.version
    } catch (Lh) {
      th = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Xh(hh) {
      var bh = hh.beat,
        Bh = hh.fade,
        xh = hh.beatFade,
        Vh = hh.bounce,
        kh = hh.shake,
        Oh = hh.flash,
        vh = hh.spin,
        Rh = hh.spinPulse,
        nh = hh.spinReverse,
        Wh = hh.pulse,
        Th = hh.fixedWidth,
        Hh = hh.inverse,
        fh = hh.border,
        Xh = hh.listItem,
        Kh = hh.flip,
        mh = hh.size,
        wh = hh.rotation,
        lh = hh.pull,
        Ch = hh.swapOpacity,
        ih = hh.rotateBy,
        Yh = hh.widthAuto,
        Qh = function(hh, bh) {
          for (var Bh = oh(hh.split("-"), 2), xh = Bh[0], Vh = Bh[1], kh = oh(bh.split("-"), 2), Oh = kh[0], vh = kh[1], Zh = xh.split("."), Rh = Oh.split("."), nh = 0; nh < Math.max(Zh.length, Rh.length); nh++) {
            var Wh = Zh[nh] || "0",
              Th = Rh[nh] || "0",
              Hh = parseInt(Wh, 10),
              th = parseInt(Th, 10);
            if (Hh !== th) return Hh > th
          }
          for (var fh = 0; fh < Math.max(Zh.length, Rh.length); fh++) {
            var Xh = Zh[fh] || "0",
              Kh = Rh[fh] || "0";
            if (Xh !== Kh && Xh.length !== Kh.length) return Xh.length < Kh.length
          }
          return !(Vh && !vh)
        }(th, "7.0.0"),
        Lh = Zh(Zh(Zh(Zh(Zh(Zh({
          "fa-beat": bh,
          "fa-fade": Bh,
          "fa-beat-fade": xh,
          "fa-bounce": Vh,
          "fa-shake": kh,
          "fa-flash": Oh,
          "fa-spin": vh,
          "fa-spin-reverse": nh,
          "fa-spin-pulse": Rh,
          "fa-pulse": Wh,
          "fa-fw": Th,
          "fa-inverse": Hh,
          "fa-border": fh,
          "fa-li": Xh,
          "fa-flip": !0 === Kh,
          "fa-flip-horizontal": "horizontal" === Kh || "both" === Kh,
          "fa-flip-vertical": "vertical" === Kh || "both" === Kh
        }, "fa-".concat(mh), "undefined" !== typeof mh && null !== mh), "fa-rotate-".concat(wh), "undefined" !== typeof wh && null !== wh && 0 !== wh), "fa-pull-".concat(lh), "undefined" !== typeof lh && null !== lh), "fa-swap-opacity", Ch), "fa-rotate-by", Qh && ih), "fa-width-auto", Qh && Yh);
      return Object.keys(Lh).map((function(hh) {
        return Lh[hh] ? hh : null
      })).filter((function(hh) {
        return hh
      }))
    }

    function Kh(hh) {
      return bh = hh, (bh -= 0) === bh ? hh : (hh = hh.replace(/[\-_\s]+(.)?/g, (function(hh, bh) {
        return bh ? bh.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + hh.substr(1);
      var bh
    }
    var mh = ["style"];
    var wh = !1;
    try {
      wh = !0
    } catch (Lh) {}

    function lh(hh) {
      return hh && "object" === Th(hh) && hh.prefix && hh.iconName && hh.icon ? hh : xh.parse.icon ? xh.parse.icon(hh) : null === hh ? null : hh && "object" === Th(hh) && hh.prefix && hh.iconName ? hh : Array.isArray(hh) && 2 === hh.length ? {
        prefix: hh[0],
        iconName: hh[1]
      } : "string" === typeof hh ? {
        prefix: "fas",
        iconName: hh
      } : void 0
    }

    function Ch(hh, bh) {
      return Array.isArray(bh) && bh.length > 0 || !Array.isArray(bh) && bh ? Zh({}, hh, bh) : {}
    }
    var ih = {
        border: !1,
        className: "",
        mask: null,
        maskId: null,
        fixedWidth: !1,
        inverse: !1,
        flip: !1,
        icon: null,
        listItem: !1,
        pull: null,
        pulse: !1,
        rotation: null,
        rotateBy: !1,
        size: null,
        spin: !1,
        spinPulse: !1,
        spinReverse: !1,
        beat: !1,
        fade: !1,
        beatFade: !1,
        bounce: !1,
        shake: !1,
        symbol: !1,
        title: "",
        titleId: null,
        transform: null,
        swapOpacity: !1,
        widthAuto: !1
      },
      Yh = Oh.forwardRef((function(hh, bh) {
        var Bh = nh(nh({}, ih), hh),
          Vh = Bh.icon,
          kh = Bh.mask,
          Oh = Bh.symbol,
          vh = Bh.className,
          Zh = Bh.title,
          Rh = Bh.titleId,
          oh = Bh.maskId,
          Th = lh(Vh),
          Hh = Ch("classes", [].concat(Wh(Xh(Bh)), Wh((vh || "").split(" ")))),
          th = Ch("transform", "string" === typeof Bh.transform ? xh.parse.transform(Bh.transform) : Bh.transform),
          fh = Ch("mask", lh(kh)),
          Kh = (0, xh.icon)(Th, nh(nh(nh(nh({}, Hh), th), fh), {}, {
            symbol: Oh,
            title: Zh,
            titleId: Rh,
            maskId: oh
          }));
        if (!Kh) return function() {
          var hh;
          !wh && console && "function" === typeof console.error && (hh = console).error.apply(hh, arguments)
        }("Could not find icon", Th), null;
        var mh = Kh.abstract,
          Yh = {
            ref: bh
          };
        return Object.keys(Bh).forEach((function(hh) {
          ih.hasOwnProperty(hh) || (Yh[hh] = Bh[hh])
        })), Qh(mh[0], Yh)
      }));
    Yh.displayName = "FontAwesomeIcon", Yh.propTypes = {
      beat: kh().bool,
      border: kh().bool,
      beatFade: kh().bool,
      bounce: kh().bool,
      className: kh().string,
      fade: kh().bool,
      flash: kh().bool,
      mask: kh().oneOfType([kh().object, kh().array, kh().string]),
      maskId: kh().string,
      fixedWidth: kh().bool,
      inverse: kh().bool,
      flip: kh().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: kh().oneOfType([kh().object, kh().array, kh().string]),
      listItem: kh().bool,
      pull: kh().oneOf(["right", "left"]),
      pulse: kh().bool,
      rotation: kh().oneOf([0, 90, 180, 270]),
      rotateBy: kh().bool,
      shake: kh().bool,
      size: kh().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: kh().bool,
      spinPulse: kh().bool,
      spinReverse: kh().bool,
      symbol: kh().oneOfType([kh().bool, kh().string]),
      title: kh().string,
      titleId: kh().string,
      transform: kh().oneOfType([kh().string, kh().object]),
      swapOpacity: kh().bool,
      widthAuto: kh().bool
    };
    var Qh = function hh(bh, Bh) {
      var xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Bh) return Bh;
      var Vh = (Bh.children || []).map((function(Bh) {
          return hh(bh, Bh)
        })),
        kh = Object.keys(Bh.attributes || {}).reduce((function(hh, bh) {
          var xh = Bh.attributes[bh];
          switch (bh) {
            case "class":
              hh.attrs.className = xh, delete Bh.attributes.class;
              break;
            case "style":
              hh.attrs.style = xh.split(";").map((function(hh) {
                return hh.trim()
              })).filter((function(hh) {
                return hh
              })).reduce((function(hh, bh) {
                var Bh, xh = bh.indexOf(":"),
                  Vh = Kh(bh.slice(0, xh)),
                  kh = bh.slice(xh + 1).trim();
                return Vh.startsWith("webkit") ? hh[(Bh = Vh, Bh.charAt(0).toUpperCase() + Bh.slice(1))] = kh : hh[Vh] = kh, hh
              }), {});
              break;
            default:
              0 === bh.indexOf("aria-") || 0 === bh.indexOf("data-") ? hh.attrs[bh.toLowerCase()] = xh : hh.attrs[Kh(bh)] = xh
          }
          return hh
        }), {
          attrs: {}
        }),
        Oh = xh.style,
        vh = void 0 === Oh ? {} : Oh,
        Zh = function(hh, bh) {
          if (null == hh) return {};
          var Bh, xh, Vh = function(hh, bh) {
            if (null == hh) return {};
            var Bh = {};
            for (var xh in hh)
              if ({}.hasOwnProperty.call(hh, xh)) {
                if (-1 !== bh.indexOf(xh)) continue;
                Bh[xh] = hh[xh]
              } return Bh
          }(hh, bh);
          if (Object.getOwnPropertySymbols) {
            var kh = Object.getOwnPropertySymbols(hh);
            for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], -1 === bh.indexOf(Bh) && {}.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
          }
          return Vh
        }(xh, mh);
      return kh.attrs.style = nh(nh({}, kh.attrs.style), vh), bh.apply(void 0, [Bh.tag, nh(nh({}, kh.attrs), Zh)].concat(Wh(Vh)))
    }.bind(null, Oh.createElement)
  },
  8573: (hh, bh, Bh) => {
    var xh = Bh(8578);

    function Vh() {}

    function kh() {}
    kh.resetWarningCache = Vh, hh.exports = function() {
      function hh(hh, bh, Bh, Vh, kh, Oh) {
        if (Oh !== xh) {
          var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vh.name = "Invariant Violation", vh
        }
      }

      function bh() {
        return hh
      }
      hh.isRequired = hh;
      var Bh = {
        array: hh,
        bigint: hh,
        bool: hh,
        func: hh,
        number: hh,
        object: hh,
        string: hh,
        symbol: hh,
        any: hh,
        arrayOf: bh,
        element: hh,
        elementType: hh,
        instanceOf: bh,
        node: hh,
        objectOf: bh,
        oneOf: bh,
        oneOfType: bh,
        shape: bh,
        exact: bh,
        checkPropTypes: kh,
        resetWarningCache: Vh
      };
      return Bh.PropTypes = Bh, Bh
    }
  },
  8568: (hh, bh, Bh) => {
    hh.exports = Bh(8573)()
  },
  8578: hh => {
    hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11094: (hh, bh, Bh) => {
    function xh(hh, bh) {
      (null == bh || bh > hh.length) && (bh = hh.length);
      for (var Bh = 0, xh = Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
      return xh
    }

    function Vh(hh, bh) {
      for (var Bh = 0; Bh < bh.length; Bh++) {
        var xh = bh[Bh];
        xh.enumerable = xh.enumerable || !1, xh.configurable = !0, "value" in xh && (xh.writable = !0), Object.defineProperty(hh, oh(xh.key), xh)
      }
    }

    function kh(hh, bh) {
      var Bh = "undefined" != typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
      if (!Bh) {
        if (Array.isArray(hh) || (Bh = Th(hh)) || bh && hh && "number" == typeof hh.length) {
          Bh && (hh = Bh);
          var xh = 0,
            Vh = function() {};
          return {
            s: Vh,
            n: function() {
              return xh >= hh.length ? {
                done: !0
              } : {
                done: !1,
                value: hh[xh++]
              }
            },
            e: function(hh) {
              throw hh
            },
            f: Vh
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var kh, Oh = !0,
        vh = !1;
      return {
        s: function() {
          Bh = Bh.call(hh)
        },
        n: function() {
          var hh = Bh.next();
          return Oh = hh.done, hh
        },
        e: function(hh) {
          vh = !0, kh = hh
        },
        f: function() {
          try {
            Oh || null == Bh.return || Bh.return()
          } finally {
            if (vh) throw kh
          }
        }
      }
    }

    function Oh(hh, bh, Bh) {
      return (bh = oh(bh)) in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function vh(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function Zh(hh) {
      for (var bh = 1; bh < arguments.length; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? vh(Object(Bh), !0).forEach((function(bh) {
          Oh(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : vh(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }

    function Rh(hh, bh) {
      return function(hh) {
        if (Array.isArray(hh)) return hh
      }(hh) || function(hh, bh) {
        var Bh = null == hh ? null : "undefined" != typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
        if (null != Bh) {
          var xh, Vh, kh, Oh, vh = [],
            Zh = !0,
            Rh = !1;
          try {
            if (kh = (Bh = Bh.call(hh)).next, 0 === bh) {
              if (Object(Bh) !== Bh) return;
              Zh = !1
            } else
              for (; !(Zh = (xh = kh.call(Bh)).done) && (vh.push(xh.value), vh.length !== bh); Zh = !0);
          } catch (hh) {
            Rh = !0, Vh = hh
          } finally {
            try {
              if (!Zh && null != Bh.return && (Oh = Bh.return(), Object(Oh) !== Oh)) return
            } finally {
              if (Rh) throw Vh
            }
          }
          return vh
        }
      }(hh, bh) || Th(hh, bh) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nh(hh) {
      return function(hh) {
        if (Array.isArray(hh)) return xh(hh)
      }(hh) || function(hh) {
        if ("undefined" != typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
      }(hh) || Th(hh) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oh(hh) {
      var bh = function(hh, bh) {
        if ("object" != typeof hh || !hh) return hh;
        var Bh = hh[Symbol.toPrimitive];
        if (void 0 !== Bh) {
          var xh = Bh.call(hh, bh || "default");
          if ("object" != typeof xh) return xh;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === bh ? String : Number)(hh)
      }(hh, "string");
      return "symbol" == typeof bh ? bh : bh + ""
    }

    function Wh(hh) {
      return Wh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
        return typeof hh
      } : function(hh) {
        return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
      }, Wh(hh)
    }

    function Th(hh, bh) {
      if (hh) {
        if ("string" == typeof hh) return xh(hh, bh);
        var Bh = {}.toString.call(hh).slice(8, -1);
        return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? xh(hh, bh) : void 0
      }
    }
    Bh.r(bh), Bh.d(bh, {
      api: () => AB,
      config: () => BV,
      counter: () => oV,
      dom: () => VV,
      findIconDefinition: () => OV,
      icon: () => ZV,
      layer: () => RV,
      library: () => xV,
      noAuto: () => bV,
      parse: () => kV,
      text: () => nV,
      toHtml: () => vV
    });
    var Hh = function() {},
      th = {},
      fh = {},
      Xh = null,
      Kh = {
        mark: Hh,
        measure: Hh
      };
    try {
      "undefined" !== typeof window && (th = window), "undefined" !== typeof document && (fh = document), "undefined" !== typeof MutationObserver && (Xh = MutationObserver), "undefined" !== typeof performance && (Kh = performance)
    } catch (eh) {}
    var mh, wh, lh = (th.navigator || {}).userAgent,
      Ch = void 0 === lh ? "" : lh,
      ih = th,
      Yh = fh,
      Qh = Xh,
      Lh = Kh,
      ph = (ih.document, !!Yh.documentElement && !!Yh.head && "function" === typeof Yh.addEventListener && "function" === typeof Yh.createElement),
      dh = ~Ch.indexOf("MSIE") || ~Ch.indexOf("Trident/"),
      Ih = {
        classic: {
          fa: "solid",
          fas: "solid",
          "fa-solid": "solid",
          far: "regular",
          "fa-regular": "regular",
          fal: "light",
          "fa-light": "light",
          fat: "thin",
          "fa-thin": "thin",
          fab: "brands",
          "fa-brands": "brands"
        },
        duotone: {
          fa: "solid",
          fad: "solid",
          "fa-solid": "solid",
          "fa-duotone": "solid",
          fadr: "regular",
          "fa-regular": "regular",
          fadl: "light",
          "fa-light": "light",
          fadt: "thin",
          "fa-thin": "thin"
        },
        sharp: {
          fa: "solid",
          fass: "solid",
          "fa-solid": "solid",
          fasr: "regular",
          "fa-regular": "regular",
          fasl: "light",
          "fa-light": "light",
          fast: "thin",
          "fa-thin": "thin"
        },
        "sharp-duotone": {
          fa: "solid",
          fasds: "solid",
          "fa-solid": "solid",
          fasdr: "regular",
          "fa-regular": "regular",
          fasdl: "light",
          "fa-light": "light",
          fasdt: "thin",
          "fa-thin": "thin"
        },
        slab: {
          "fa-regular": "regular",
          faslr: "regular"
        },
        "slab-press": {
          "fa-regular": "regular",
          faslpr: "regular"
        },
        thumbprint: {
          "fa-light": "light",
          fatl: "light"
        },
        whiteboard: {
          "fa-semibold": "semibold",
          fawsb: "semibold"
        },
        notdog: {
          "fa-solid": "solid",
          fans: "solid"
        },
        "notdog-duo": {
          "fa-solid": "solid",
          fands: "solid"
        },
        etch: {
          "fa-solid": "solid",
          faes: "solid"
        },
        graphite: {
          "fa-thin": "thin",
          fagt: "thin"
        },
        jelly: {
          "fa-regular": "regular",
          fajr: "regular"
        },
        "jelly-fill": {
          "fa-regular": "regular",
          fajfr: "regular"
        },
        "jelly-duo": {
          "fa-regular": "regular",
          fajdr: "regular"
        },
        chisel: {
          "fa-regular": "regular",
          facr: "regular"
        },
        utility: {
          "fa-semibold": "semibold",
          fausb: "semibold"
        },
        "utility-duo": {
          "fa-semibold": "semibold",
          faudsb: "semibold"
        },
        "utility-fill": {
          "fa-semibold": "semibold",
          faufsb: "semibold"
        }
      },
      Jh = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Sh = "classic",
      ah = "duotone",
      Nh = "sharp",
      gh = "sharp-duotone",
      Fh = "chisel",
      sh = "etch",
      qh = "graphite",
      zh = "jelly",
      ch = "jelly-duo",
      Dh = "jelly-fill",
      jh = "notdog",
      eh = "notdog-duo",
      Gh = "slab",
      yh = "slab-press",
      Ph = "thumbprint",
      rh = "utility",
      Uh = "utility-duo",
      Ah = "utility-fill",
      Mh = "whiteboard",
      Eh = [Sh, ah, Nh, gh, Fh, sh, qh, zh, ch, Dh, jh, eh, Gh, yh, Ph, rh, Uh, Ah, Mh],
      uh = (Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(mh = {}, Sh, "Classic"), ah, "Duotone"), Nh, "Sharp"), gh, "Sharp Duotone"), Fh, "Chisel"), sh, "Etch"), qh, "Graphite"), zh, "Jelly"), ch, "Jelly Duo"), Dh, "Jelly Fill"), Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(mh, jh, "Notdog"), eh, "Notdog Duo"), Gh, "Slab"), yh, "Slab Press"), Ph, "Thumbprint"), rh, "Utility"), Uh, "Utility Duo"), Ah, "Utility Fill"), Mh, "Whiteboard"), new Map([
        ["classic", {
          defaultShortPrefixId: "fas",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin", "brands"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["duotone", {
          defaultShortPrefixId: "fad",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp", {
          defaultShortPrefixId: "fass",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp-duotone", {
          defaultShortPrefixId: "fasds",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["chisel", {
          defaultShortPrefixId: "facr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["etch", {
          defaultShortPrefixId: "faes",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["graphite", {
          defaultShortPrefixId: "fagt",
          defaultStyleId: "thin",
          styleIds: ["thin"],
          futureStyleIds: [],
          defaultFontWeight: 100
        }],
        ["jelly", {
          defaultShortPrefixId: "fajr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-duo", {
          defaultShortPrefixId: "fajdr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-fill", {
          defaultShortPrefixId: "fajfr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["notdog", {
          defaultShortPrefixId: "fans",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["notdog-duo", {
          defaultShortPrefixId: "fands",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["slab", {
          defaultShortPrefixId: "faslr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["slab-press", {
          defaultShortPrefixId: "faslpr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["thumbprint", {
          defaultShortPrefixId: "fatl",
          defaultStyleId: "light",
          styleIds: ["light"],
          futureStyleIds: [],
          defaultFontWeight: 300
        }],
        ["utility", {
          defaultShortPrefixId: "fausb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-duo", {
          defaultShortPrefixId: "faudsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-fill", {
          defaultShortPrefixId: "faufsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["whiteboard", {
          defaultShortPrefixId: "fawsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }]
      ])),
      hb = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      bb = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Bb = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      xb = (Oh(Oh({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Vb = {
        "kit-duotone": "fakd"
      },
      kb = "duotone-group",
      Ob = "swap-opacity",
      vb = "primary",
      Zb = "secondary",
      Rb = (Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(wh = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(Oh(wh, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Oh(Oh({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        classic: {
          fab: "fa-brands",
          fad: "fa-duotone",
          fal: "fa-light",
          far: "fa-regular",
          fas: "fa-solid",
          fat: "fa-thin"
        },
        duotone: {
          fadr: "fa-regular",
          fadl: "fa-light",
          fadt: "fa-thin"
        },
        sharp: {
          fass: "fa-solid",
          fasr: "fa-regular",
          fasl: "fa-light",
          fast: "fa-thin"
        },
        "sharp-duotone": {
          fasds: "fa-solid",
          fasdr: "fa-regular",
          fasdl: "fa-light",
          fasdt: "fa-thin"
        },
        slab: {
          faslr: "fa-regular"
        },
        "slab-press": {
          faslpr: "fa-regular"
        },
        whiteboard: {
          fawsb: "fa-semibold"
        },
        thumbprint: {
          fatl: "fa-light"
        },
        notdog: {
          fans: "fa-solid"
        },
        "notdog-duo": {
          fands: "fa-solid"
        },
        etch: {
          faes: "fa-solid"
        },
        graphite: {
          fagt: "fa-thin"
        },
        jelly: {
          fajr: "fa-regular"
        },
        "jelly-fill": {
          fajfr: "fa-regular"
        },
        "jelly-duo": {
          fajdr: "fa-regular"
        },
        chisel: {
          facr: "fa-regular"
        },
        utility: {
          fausb: "fa-semibold"
        },
        "utility-duo": {
          faudsb: "fa-semibold"
        },
        "utility-fill": {
          faufsb: "fa-semibold"
        }
      }),
      nb = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      ob = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Wb = ob.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Tb = [].concat(nh(Object.keys({
        classic: ["fas", "far", "fal", "fat", "fad"],
        duotone: ["fadr", "fadl", "fadt"],
        sharp: ["fass", "fasr", "fasl", "fast"],
        "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"],
        slab: ["faslr"],
        "slab-press": ["faslpr"],
        whiteboard: ["fawsb"],
        thumbprint: ["fatl"],
        notdog: ["fans"],
        "notdog-duo": ["fands"],
        etch: ["faes"],
        graphite: ["fagt"],
        jelly: ["fajr"],
        "jelly-fill": ["fajfr"],
        "jelly-duo": ["fajdr"],
        chisel: ["facr"],
        utility: ["fausb"],
        "utility-duo": ["faudsb"],
        "utility-fill": ["faufsb"]
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", kb, Ob, vb, Zb]).concat(ob.map((function(hh) {
        return "".concat(hh, "x")
      }))).concat(Wb.map((function(hh) {
        return "w-".concat(hh)
      }))),
      Hb = "___FONT_AWESOME___",
      tb = "svg-inline--fa",
      fb = "data-fa-i2svg",
      Xb = "data-fa-pseudo-element",
      Kb = "data-prefix",
      mb = "data-icon",
      wb = "fontawesome-i2svg",
      lb = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Cb = ["::before", "::after", ":before", ":after"],
      ib = function() {
        try {
          return !0
        } catch (hh) {
          return !1
        }
      }();

    function Yb(hh) {
      return new Proxy(hh, {
        get: function(hh, bh) {
          return bh in hh ? hh[bh] : hh[Sh]
        }
      })
    }
    var Qb = Zh({}, Ih);
    Qb[Sh] = Zh(Zh(Zh(Zh({}, {
      "fa-duotone": "duotone"
    }), Ih[Sh]), bb), Bb);
    var Lb = Yb(Qb),
      pb = Zh({}, {
        chisel: {
          regular: "facr"
        },
        classic: {
          brands: "fab",
          light: "fal",
          regular: "far",
          solid: "fas",
          thin: "fat"
        },
        duotone: {
          light: "fadl",
          regular: "fadr",
          solid: "fad",
          thin: "fadt"
        },
        etch: {
          solid: "faes"
        },
        graphite: {
          thin: "fagt"
        },
        jelly: {
          regular: "fajr"
        },
        "jelly-duo": {
          regular: "fajdr"
        },
        "jelly-fill": {
          regular: "fajfr"
        },
        notdog: {
          solid: "fans"
        },
        "notdog-duo": {
          solid: "fands"
        },
        sharp: {
          light: "fasl",
          regular: "fasr",
          solid: "fass",
          thin: "fast"
        },
        "sharp-duotone": {
          light: "fasdl",
          regular: "fasdr",
          solid: "fasds",
          thin: "fasdt"
        },
        slab: {
          regular: "faslr"
        },
        "slab-press": {
          regular: "faslpr"
        },
        thumbprint: {
          light: "fatl"
        },
        utility: {
          semibold: "fausb"
        },
        "utility-duo": {
          semibold: "faudsb"
        },
        "utility-fill": {
          semibold: "faufsb"
        },
        whiteboard: {
          semibold: "fawsb"
        }
      });
    pb[Sh] = Zh(Zh(Zh(Zh({}, {
      duotone: "fad"
    }), pb[Sh]), xb), Vb);
    var db = Yb(pb),
      Ib = Zh({}, Rb);
    Ib[Sh] = Zh(Zh({}, Ib[Sh]), {
      fak: "fa-kit"
    });
    var Jb = Yb(Ib),
      Sb = Zh({}, {
        classic: {
          "fa-brands": "fab",
          "fa-duotone": "fad",
          "fa-light": "fal",
          "fa-regular": "far",
          "fa-solid": "fas",
          "fa-thin": "fat"
        },
        duotone: {
          "fa-regular": "fadr",
          "fa-light": "fadl",
          "fa-thin": "fadt"
        },
        sharp: {
          "fa-solid": "fass",
          "fa-regular": "fasr",
          "fa-light": "fasl",
          "fa-thin": "fast"
        },
        "sharp-duotone": {
          "fa-solid": "fasds",
          "fa-regular": "fasdr",
          "fa-light": "fasdl",
          "fa-thin": "fasdt"
        },
        slab: {
          "fa-regular": "faslr"
        },
        "slab-press": {
          "fa-regular": "faslpr"
        },
        whiteboard: {
          "fa-semibold": "fawsb"
        },
        thumbprint: {
          "fa-light": "fatl"
        },
        notdog: {
          "fa-solid": "fans"
        },
        "notdog-duo": {
          "fa-solid": "fands"
        },
        etch: {
          "fa-solid": "faes"
        },
        graphite: {
          "fa-thin": "fagt"
        },
        jelly: {
          "fa-regular": "fajr"
        },
        "jelly-fill": {
          "fa-regular": "fajfr"
        },
        "jelly-duo": {
          "fa-regular": "fajdr"
        },
        chisel: {
          "fa-regular": "facr"
        },
        utility: {
          "fa-semibold": "fausb"
        },
        "utility-duo": {
          "fa-semibold": "faudsb"
        },
        "utility-fill": {
          "fa-semibold": "faufsb"
        }
      });
    Sb[Sh] = Zh(Zh({}, Sb[Sh]), {
      "fa-kit": "fak"
    });
    Yb(Sb);
    var ab = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Nb = "fa-layers-text",
      gb = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Fb = (Yb(Zh({}, {
        classic: {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        duotone: {
          900: "fad",
          400: "fadr",
          300: "fadl",
          100: "fadt"
        },
        sharp: {
          900: "fass",
          400: "fasr",
          300: "fasl",
          100: "fast"
        },
        "sharp-duotone": {
          900: "fasds",
          400: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        slab: {
          400: "faslr"
        },
        "slab-press": {
          400: "faslpr"
        },
        whiteboard: {
          600: "fawsb"
        },
        thumbprint: {
          300: "fatl"
        },
        notdog: {
          900: "fans"
        },
        "notdog-duo": {
          900: "fands"
        },
        etch: {
          900: "faes"
        },
        graphite: {
          100: "fagt"
        },
        chisel: {
          400: "facr"
        },
        jelly: {
          400: "fajr"
        },
        "jelly-fill": {
          400: "fajfr"
        },
        "jelly-duo": {
          400: "fajdr"
        },
        utility: {
          600: "fausb"
        },
        "utility-duo": {
          600: "faudsb"
        },
        "utility-fill": {
          600: "faufsb"
        }
      })), ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"]),
      sb = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      qb = [].concat(nh(["kit"]), nh(Tb)),
      zb = ih.FontAwesomeConfig || {};
    if (Yh && "function" === typeof Yh.querySelector) {
      [
        ["data-family-prefix", "familyPrefix"],
        ["data-css-prefix", "cssPrefix"],
        ["data-family-default", "familyDefault"],
        ["data-style-default", "styleDefault"],
        ["data-replacement-class", "replacementClass"],
        ["data-auto-replace-svg", "autoReplaceSvg"],
        ["data-auto-add-css", "autoAddCss"],
        ["data-search-pseudo-elements", "searchPseudoElements"],
        ["data-search-pseudo-elements-warnings", "searchPseudoElementsWarnings"],
        ["data-search-pseudo-elements-full-scan", "searchPseudoElementsFullScan"],
        ["data-observe-mutations", "observeMutations"],
        ["data-mutate-approach", "mutateApproach"],
        ["data-keep-original-source", "keepOriginalSource"],
        ["data-measure-performance", "measurePerformance"],
        ["data-show-missing-icons", "showMissingIcons"]
      ].forEach((function(hh) {
        var bh = Rh(hh, 2),
          Bh = bh[0],
          xh = bh[1],
          Vh = function(hh) {
            return "" === hh || "false" !== hh && ("true" === hh || hh)
          }(function(hh) {
            var bh = Yh.querySelector("script[" + hh + "]");
            if (bh) return bh.getAttribute(hh)
          }(Bh));
        void 0 !== Vh && null !== Vh && (zb[xh] = Vh)
      }))
    }
    var cb = {
      styleDefault: "solid",
      familyDefault: Sh,
      cssPrefix: "fa",
      replacementClass: tb,
      autoReplaceSvg: !0,
      autoAddCss: !0,
      searchPseudoElements: !1,
      searchPseudoElementsWarnings: !0,
      searchPseudoElementsFullScan: !1,
      observeMutations: !0,
      mutateApproach: "async",
      keepOriginalSource: !0,
      measurePerformance: !1,
      showMissingIcons: !0
    };
    zb.familyPrefix && (zb.cssPrefix = zb.familyPrefix);
    var Db = Zh(Zh({}, cb), zb);
    Db.autoReplaceSvg || (Db.observeMutations = !1);
    var jb = {};
    Object.keys(cb).forEach((function(hh) {
      Object.defineProperty(jb, hh, {
        enumerable: !0,
        set: function(bh) {
          Db[hh] = bh, eb.forEach((function(hh) {
            return hh(jb)
          }))
        },
        get: function() {
          return Db[hh]
        }
      })
    })), Object.defineProperty(jb, "familyPrefix", {
      enumerable: !0,
      set: function(hh) {
        Db.cssPrefix = hh, eb.forEach((function(hh) {
          return hh(jb)
        }))
      },
      get: function() {
        return Db.cssPrefix
      }
    }), ih.FontAwesomeConfig = jb;
    var eb = [];
    var Gb = 16,
      yb = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Pb() {
      for (var hh = 12, bh = ""; hh-- > 0;) bh += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return bh
    }

    function rb(hh) {
      for (var bh = [], Bh = (hh || []).length >>> 0; Bh--;) bh[Bh] = hh[Bh];
      return bh
    }

    function Ub(hh) {
      return hh.classList ? rb(hh.classList) : (hh.getAttribute("class") || "").split(" ").filter((function(hh) {
        return hh
      }))
    }

    function Ab(hh) {
      return "".concat(hh).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Mb(hh) {
      return Object.keys(hh || {}).reduce((function(bh, Bh) {
        return bh + "".concat(Bh, ": ").concat(hh[Bh].trim(), ";")
      }), "")
    }

    function Eb(hh) {
      return hh.size !== yb.size || hh.x !== yb.x || hh.y !== yb.y || hh.rotate !== yb.rotate || hh.flipX || hh.flipY
    }

    function ub() {
      var hh = "fa",
        bh = tb,
        Bh = jb.cssPrefix,
        xh = jb.replacementClass,
        Vh = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Bh !== hh || xh !== bh) {
        var kh = new RegExp("\\.".concat(hh, "\\-"), "g"),
          Oh = new RegExp("\\--".concat(hh, "\\-"), "g"),
          vh = new RegExp("\\.".concat(bh), "g");
        Vh = Vh.replace(kh, ".".concat(Bh, "-")).replace(Oh, "--".concat(Bh, "-")).replace(vh, ".".concat(xh))
      }
      return Vh
    }
    var hB = !1;

    function bB() {
      jb.autoAddCss && !hB && (! function(hh) {
        if (hh && ph) {
          var bh = Yh.createElement("style");
          bh.setAttribute("type", "text/css"), bh.innerHTML = hh;
          for (var Bh = Yh.head.childNodes, xh = null, Vh = Bh.length - 1; Vh > -1; Vh--) {
            var kh = Bh[Vh],
              Oh = (kh.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Oh) > -1 && (xh = kh)
          }
          Yh.head.insertBefore(bh, xh)
        }
      }(ub()), hB = !0)
    }
    var BB = {
        mixout: function() {
          return {
            dom: {
              css: ub,
              insertCss: bB
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              bB()
            },
            beforeI2svg: function() {
              bB()
            }
          }
        }
      },
      xB = ih || {};
    xB[Hb] || (xB[Hb] = {}), xB[Hb].styles || (xB[Hb].styles = {}), xB[Hb].hooks || (xB[Hb].hooks = {}), xB[Hb].shims || (xB[Hb].shims = []);
    var VB = xB[Hb],
      kB = [],
      OB = function() {
        Yh.removeEventListener("DOMContentLoaded", OB), vB = 1, kB.map((function(hh) {
          return hh()
        }))
      },
      vB = !1;

    function ZB(hh) {
      var bh = hh.tag,
        Bh = hh.attributes,
        xh = void 0 === Bh ? {} : Bh,
        Vh = hh.children,
        kh = void 0 === Vh ? [] : Vh;
      return "string" === typeof hh ? Ab(hh) : "<".concat(bh, " ").concat(function(hh) {
        return Object.keys(hh || {}).reduce((function(bh, Bh) {
          return bh + "".concat(Bh, '="').concat(Ab(hh[Bh]), '" ')
        }), "").trim()
      }(xh), ">").concat(kh.map(ZB).join(""), "</").concat(bh, ">")
    }

    function RB(hh, bh, Bh) {
      if (hh && hh[bh] && hh[bh][Bh]) return {
        prefix: bh,
        iconName: Bh,
        icon: hh[bh][Bh]
      }
    }
    ph && ((vB = (Yh.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Yh.readyState)) || Yh.addEventListener("DOMContentLoaded", OB));
    var nB = function(hh, bh, Bh, xh) {
      var Vh, kh, Oh, vh = Object.keys(hh),
        Zh = vh.length,
        Rh = void 0 !== xh ? function(hh, bh) {
          return function(Bh, xh, Vh, kh) {
            return hh.call(bh, Bh, xh, Vh, kh)
          }
        }(bh, xh) : bh;
      for (void 0 === Bh ? (Vh = 1, Oh = hh[vh[0]]) : (Vh = 0, Oh = Bh); Vh < Zh; Vh++) Oh = Rh(Oh, hh[kh = vh[Vh]], kh, hh);
      return Oh
    };

    function oB(hh) {
      return 1 !== nh(hh).length ? null : hh.codePointAt(0).toString(16)
    }

    function WB(hh) {
      return Object.keys(hh).reduce((function(bh, Bh) {
        var xh = hh[Bh];
        return !!xh.icon ? bh[xh.iconName] = xh.icon : bh[Bh] = xh, bh
      }), {})
    }

    function TB(hh, bh) {
      var Bh = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        xh = void 0 !== Bh && Bh,
        Vh = WB(bh);
      "function" !== typeof VB.hooks.addPack || xh ? VB.styles[hh] = Zh(Zh({}, VB.styles[hh] || {}), Vh) : VB.hooks.addPack(hh, WB(bh)), "fas" === hh && TB("fa", bh)
    }
    var HB = VB.styles,
      tB = VB.shims,
      fB = Object.keys(Jb),
      XB = fB.reduce((function(hh, bh) {
        return hh[bh] = Object.keys(Jb[bh]), hh
      }), {}),
      KB = null,
      mB = {},
      wB = {},
      lB = {},
      CB = {},
      iB = {};

    function YB(hh, bh) {
      var Bh, xh = bh.split("-"),
        Vh = xh[0],
        kh = xh.slice(1).join("-");
      return Vh !== hh || "" === kh || (Bh = kh, ~qb.indexOf(Bh)) ? null : kh
    }
    var QB, LB = function() {
      var hh = function(hh) {
        return nB(HB, (function(bh, Bh, xh) {
          return bh[xh] = nB(Bh, hh, {}), bh
        }), {})
      };
      mB = hh((function(hh, bh, Bh) {
        (bh[3] && (hh[bh[3]] = Bh), bh[2]) && bh[2].filter((function(hh) {
          return "number" === typeof hh
        })).forEach((function(bh) {
          hh[bh.toString(16)] = Bh
        }));
        return hh
      })), wB = hh((function(hh, bh, Bh) {
        (hh[Bh] = Bh, bh[2]) && bh[2].filter((function(hh) {
          return "string" === typeof hh
        })).forEach((function(bh) {
          hh[bh] = Bh
        }));
        return hh
      })), iB = hh((function(hh, bh, Bh) {
        var xh = bh[2];
        return hh[Bh] = Bh, xh.forEach((function(bh) {
          hh[bh] = Bh
        })), hh
      }));
      var bh = "far" in HB || jb.autoFetchSvg,
        Bh = nB(tB, (function(hh, Bh) {
          var xh = Bh[0],
            Vh = Bh[1],
            kh = Bh[2];
          return "far" !== Vh || bh || (Vh = "fas"), "string" === typeof xh && (hh.names[xh] = {
            prefix: Vh,
            iconName: kh
          }), "number" === typeof xh && (hh.unicodes[xh.toString(16)] = {
            prefix: Vh,
            iconName: kh
          }), hh
        }), {
          names: {},
          unicodes: {}
        });
      lB = Bh.names, CB = Bh.unicodes, KB = SB(jb.styleDefault, {
        family: jb.familyDefault
      })
    };

    function pB(hh, bh) {
      return (mB[hh] || {})[bh]
    }

    function dB(hh, bh) {
      return (iB[hh] || {})[bh]
    }

    function IB(hh) {
      return lB[hh] || {
        prefix: null,
        iconName: null
      }
    }

    function JB() {
      return KB
    }
    QB = function(hh) {
      KB = SB(hh.styleDefault, {
        family: jb.familyDefault
      })
    }, eb.push(QB), LB();

    function SB(hh) {
      var bh = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Bh = void 0 === bh ? Sh : bh,
        xh = Lb[Bh][hh];
      if (Bh === ah && !hh) return "fad";
      var Vh = db[Bh][hh] || db[Bh][xh],
        kh = hh in VB.styles ? hh : null;
      return Vh || kh || null
    }

    function aB(hh) {
      return hh.sort().filter((function(hh, bh, Bh) {
        return Bh.indexOf(hh) === bh
      }))
    }
    var NB = nb.concat(hb);

    function gB(hh) {
      var bh = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Bh = void 0 !== bh && bh,
        xh = null,
        Vh = aB(hh.filter((function(hh) {
          return NB.includes(hh)
        }))),
        kh = aB(hh.filter((function(hh) {
          return !NB.includes(hh)
        }))),
        Oh = Rh(Vh.filter((function(hh) {
          return xh = hh, !Jh.includes(hh)
        })), 1)[0],
        vh = void 0 === Oh ? null : Oh,
        nh = function(hh) {
          var bh = Sh,
            Bh = fB.reduce((function(hh, bh) {
              return hh[bh] = "".concat(jb.cssPrefix, "-").concat(bh), hh
            }), {});
          return Eh.forEach((function(xh) {
            (hh.includes(Bh[xh]) || hh.some((function(hh) {
              return XB[xh].includes(hh)
            }))) && (bh = xh)
          })), bh
        }(Vh),
        oh = Zh(Zh({}, function(hh) {
          var bh = [],
            Bh = null;
          return hh.forEach((function(hh) {
            var xh = YB(jb.cssPrefix, hh);
            xh ? Bh = xh : hh && bh.push(hh)
          })), {
            iconName: Bh,
            rest: bh
          }
        }(kh)), {}, {
          prefix: SB(vh, {
            family: nh
          })
        });
      return Zh(Zh(Zh({}, oh), function(hh) {
        var bh = hh.values,
          Bh = hh.family,
          xh = hh.canonical,
          Vh = hh.givenPrefix,
          kh = void 0 === Vh ? "" : Vh,
          Oh = hh.styles,
          vh = void 0 === Oh ? {} : Oh,
          Zh = hh.config,
          Rh = void 0 === Zh ? {} : Zh,
          nh = Bh === ah,
          oh = bh.includes("fa-duotone") || bh.includes("fad"),
          Wh = "duotone" === Rh.familyDefault,
          Th = "fad" === xh.prefix || "fa-duotone" === xh.prefix;
        !nh && (oh || Wh || Th) && (xh.prefix = "fad");
        (bh.includes("fa-brands") || bh.includes("fab")) && (xh.prefix = "fab");
        if (!xh.prefix && FB.includes(Bh)) {
          if (Object.keys(vh).find((function(hh) {
              return sB.includes(hh)
            })) || Rh.autoFetchSvg) {
            var Hh = uh.get(Bh).defaultShortPrefixId;
            xh.prefix = Hh, xh.iconName = dB(xh.prefix, xh.iconName) || xh.iconName
          }
        }
        "fa" !== xh.prefix && "fa" !== kh || (xh.prefix = JB() || "fas");
        return xh
      }({
        values: hh,
        family: nh,
        styles: HB,
        config: jb,
        canonical: oh,
        givenPrefix: xh
      })), function(hh, bh, Bh) {
        var xh = Bh.prefix,
          Vh = Bh.iconName;
        if (hh || !xh || !Vh) return {
          prefix: xh,
          iconName: Vh
        };
        var kh = "fa" === bh ? IB(Vh) : {},
          Oh = dB(xh, Vh);
        Vh = kh.iconName || Oh || Vh, "far" !== (xh = kh.prefix || xh) || HB.far || !HB.fas || jb.autoFetchSvg || (xh = "fas");
        return {
          prefix: xh,
          iconName: Vh
        }
      }(Bh, xh, oh))
    }
    var FB = Eh.filter((function(hh) {
        return hh !== Sh || hh !== ah
      })),
      sB = Object.keys(Rb).filter((function(hh) {
        return hh !== Sh
      })).map((function(hh) {
        return Object.keys(Rb[hh])
      })).flat();
    var qB = function() {
        return function(hh, bh, Bh) {
          return bh && Vh(hh.prototype, bh), Bh && Vh(hh, Bh), Object.defineProperty(hh, "prototype", {
            writable: !1
          }), hh
        }((function hh() {
          ! function(hh, bh) {
            if (!(hh instanceof bh)) throw new TypeError("Cannot call a class as a function")
          }(this, hh), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var hh = this, bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
            var Vh = Bh.reduce(this._pullDefinitions, {});
            Object.keys(Vh).forEach((function(bh) {
              hh.definitions[bh] = Zh(Zh({}, hh.definitions[bh] || {}), Vh[bh]), TB(bh, Vh[bh]);
              var Bh = Jb[Sh][bh];
              Bh && TB(Bh, Vh[bh]), LB()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(hh, bh) {
            var Bh = bh.prefix && bh.iconName && bh.icon ? {
              0: bh
            } : bh;
            return Object.keys(Bh).map((function(bh) {
              var xh = Bh[bh],
                Vh = xh.prefix,
                kh = xh.iconName,
                Oh = xh.icon,
                vh = Oh[2];
              hh[Vh] || (hh[Vh] = {}), vh.length > 0 && vh.forEach((function(bh) {
                "string" === typeof bh && (hh[Vh][bh] = Oh)
              })), hh[Vh][kh] = Oh
            })), hh
          }
        }])
      }(),
      zB = [],
      cB = {},
      DB = {},
      jB = Object.keys(DB);

    function eB(hh, bh) {
      for (var Bh = arguments.length, xh = new Array(Bh > 2 ? Bh - 2 : 0), Vh = 2; Vh < Bh; Vh++) xh[Vh - 2] = arguments[Vh];
      return (cB[hh] || []).forEach((function(hh) {
        bh = hh.apply(null, [bh].concat(xh))
      })), bh
    }

    function GB(hh) {
      for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
      (cB[hh] || []).forEach((function(hh) {
        hh.apply(null, Bh)
      }))
    }

    function yB() {
      var hh = arguments[0],
        bh = Array.prototype.slice.call(arguments, 1);
      return DB[hh] ? DB[hh].apply(null, bh) : void 0
    }

    function PB(hh) {
      "fa" === hh.prefix && (hh.prefix = "fas");
      var bh = hh.iconName,
        Bh = hh.prefix || JB();
      if (bh) return bh = dB(Bh, bh) || bh, RB(rB.definitions, Bh, bh) || RB(VB.styles, Bh, bh)
    }
    var rB = new qB,
      UB = {
        i2svg: function() {
          var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ph ? (GB("beforeI2svg", hh), yB("pseudoElements2svg", hh), yB("i2svg", hh)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var hh, bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Bh = bh.autoReplaceSvgRoot;
          !1 === jb.autoReplaceSvg && (jb.autoReplaceSvg = !0), jb.observeMutations = !0, hh = function() {
            MB({
              autoReplaceSvgRoot: Bh
            }), GB("watch", bh)
          }, ph && (vB ? setTimeout(hh, 0) : kB.push(hh))
        }
      },
      AB = {
        noAuto: function() {
          jb.autoReplaceSvg = !1, jb.observeMutations = !1, GB("noAuto")
        },
        config: jb,
        dom: UB,
        parse: {
          icon: function(hh) {
            if (null === hh) return null;
            if ("object" === Wh(hh) && hh.prefix && hh.iconName) return {
              prefix: hh.prefix,
              iconName: dB(hh.prefix, hh.iconName) || hh.iconName
            };
            if (Array.isArray(hh) && 2 === hh.length) {
              var bh = 0 === hh[1].indexOf("fa-") ? hh[1].slice(3) : hh[1],
                Bh = SB(hh[0]);
              return {
                prefix: Bh,
                iconName: dB(Bh, bh) || bh
              }
            }
            if ("string" === typeof hh && (hh.indexOf("".concat(jb.cssPrefix, "-")) > -1 || hh.match(ab))) {
              var xh = gB(hh.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: xh.prefix || JB(),
                iconName: dB(xh.prefix, xh.iconName) || xh.iconName
              }
            }
            if ("string" === typeof hh) {
              var Vh = JB();
              return {
                prefix: Vh,
                iconName: dB(Vh, hh) || hh
              }
            }
          }
        },
        library: rB,
        findIconDefinition: PB,
        toHtml: ZB
      },
      MB = function() {
        var hh = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          bh = void 0 === hh ? Yh : hh;
        (Object.keys(VB.styles).length > 0 || jb.autoFetchSvg) && ph && jb.autoReplaceSvg && AB.dom.i2svg({
          node: bh
        })
      };

    function EB(hh, bh) {
      return Object.defineProperty(hh, "abstract", {
        get: bh
      }), Object.defineProperty(hh, "html", {
        get: function() {
          return hh.abstract.map((function(hh) {
            return ZB(hh)
          }))
        }
      }), Object.defineProperty(hh, "node", {
        get: function() {
          if (ph) {
            var bh = Yh.createElement("div");
            return bh.innerHTML = hh.html, bh.children
          }
        }
      }), hh
    }

    function uB(hh) {
      var bh = hh.icons,
        Bh = bh.main,
        xh = bh.mask,
        Vh = hh.prefix,
        kh = hh.iconName,
        Oh = hh.transform,
        vh = hh.symbol,
        Rh = hh.maskId,
        nh = hh.extra,
        oh = hh.watchable,
        Wh = void 0 !== oh && oh,
        Th = xh.found ? xh : Bh,
        Hh = Th.width,
        th = Th.height,
        fh = [jb.replacementClass, kh ? "".concat(jb.cssPrefix, "-").concat(kh) : ""].filter((function(hh) {
          return -1 === nh.classes.indexOf(hh)
        })).filter((function(hh) {
          return "" !== hh || !!hh
        })).concat(nh.classes).join(" "),
        Xh = {
          children: [],
          attributes: Zh(Zh({}, nh.attributes), {}, {
            "data-prefix": Vh,
            "data-icon": kh,
            class: fh,
            role: nh.attributes.role || "img",
            viewBox: "0 0 ".concat(Hh, " ").concat(th)
          })
        };
      (function(hh) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(bh) {
          return bh in hh
        }))
      })(nh.attributes) || nh.attributes["aria-hidden"] || (Xh.attributes["aria-hidden"] = "true"), Wh && (Xh.attributes[fb] = "");
      var Kh = Zh(Zh({}, Xh), {}, {
          prefix: Vh,
          iconName: kh,
          main: Bh,
          mask: xh,
          maskId: Rh,
          transform: Oh,
          symbol: vh,
          styles: Zh({}, nh.styles)
        }),
        mh = xh.found && Bh.found ? yB("generateAbstractMask", Kh) || {
          children: [],
          attributes: {}
        } : yB("generateAbstractIcon", Kh) || {
          children: [],
          attributes: {}
        },
        wh = mh.children,
        lh = mh.attributes;
      return Kh.children = wh, Kh.attributes = lh, vh ? function(hh) {
        var bh = hh.prefix,
          Bh = hh.iconName,
          xh = hh.children,
          Vh = hh.attributes,
          kh = hh.symbol,
          Oh = !0 === kh ? "".concat(bh, "-").concat(jb.cssPrefix, "-").concat(Bh) : kh;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Zh(Zh({}, Vh), {}, {
              id: Oh
            }),
            children: xh
          }]
        }]
      }(Kh) : function(hh) {
        var bh = hh.children,
          Bh = hh.main,
          xh = hh.mask,
          Vh = hh.attributes,
          kh = hh.styles,
          Oh = hh.transform;
        if (Eb(Oh) && Bh.found && !xh.found) {
          var vh = {
            x: Bh.width / Bh.height / 2,
            y: .5
          };
          Vh.style = Mb(Zh(Zh({}, kh), {}, {
            "transform-origin": "".concat(vh.x + Oh.x / 16, "em ").concat(vh.y + Oh.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Vh,
          children: bh
        }]
      }(Kh)
    }

    function hx(hh) {
      var bh = hh.content,
        Bh = hh.width,
        xh = hh.height,
        Vh = hh.transform,
        kh = hh.extra,
        Oh = hh.watchable,
        vh = void 0 !== Oh && Oh,
        Rh = Zh(Zh({}, kh.attributes), {}, {
          class: kh.classes.join(" ")
        });
      vh && (Rh[fb] = "");
      var nh = Zh({}, kh.styles);
      Eb(Vh) && (nh.transform = function(hh) {
        var bh = hh.transform,
          Bh = hh.width,
          xh = void 0 === Bh ? 16 : Bh,
          Vh = hh.height,
          kh = void 0 === Vh ? 16 : Vh,
          Oh = hh.startCentered,
          vh = void 0 !== Oh && Oh,
          Zh = "";
        return Zh += vh && dh ? "translate(".concat(bh.x / Gb - xh / 2, "em, ").concat(bh.y / Gb - kh / 2, "em) ") : vh ? "translate(calc(-50% + ".concat(bh.x / Gb, "em), calc(-50% + ").concat(bh.y / Gb, "em)) ") : "translate(".concat(bh.x / Gb, "em, ").concat(bh.y / Gb, "em) "), Zh += "scale(".concat(bh.size / Gb * (bh.flipX ? -1 : 1), ", ").concat(bh.size / Gb * (bh.flipY ? -1 : 1), ") "), Zh + "rotate(".concat(bh.rotate, "deg) ")
      }({
        transform: Vh,
        startCentered: !0,
        width: Bh,
        height: xh
      }), nh["-webkit-transform"] = nh.transform);
      var oh = Mb(nh);
      oh.length > 0 && (Rh.style = oh);
      var Wh = [];
      return Wh.push({
        tag: "span",
        attributes: Rh,
        children: [bh]
      }), Wh
    }
    var bx = VB.styles;

    function Bx(hh) {
      var bh = hh[0],
        Bh = hh[1],
        xh = Rh(hh.slice(4), 1)[0];
      return {
        found: !0,
        width: bh,
        height: Bh,
        icon: Array.isArray(xh) ? {
          tag: "g",
          attributes: {
            class: "".concat(jb.cssPrefix, "-").concat(sb.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(jb.cssPrefix, "-").concat(sb.SECONDARY),
              fill: "currentColor",
              d: xh[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(jb.cssPrefix, "-").concat(sb.PRIMARY),
              fill: "currentColor",
              d: xh[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: xh
          }
        }
      }
    }
    var xx = {
      found: !1,
      width: 512,
      height: 512
    };

    function Vx(hh, bh) {
      var Bh = bh;
      return "fa" === bh && null !== jb.styleDefault && (bh = JB()), new Promise((function(xh, Vh) {
        if ("fa" === Bh) {
          var kh = IB(hh) || {};
          hh = kh.iconName || hh, bh = kh.prefix || bh
        }
        if (hh && bh && bx[bh] && bx[bh][hh]) return xh(Bx(bx[bh][hh]));
        ! function(hh, bh) {
          ib || jb.showMissingIcons || !hh || console.error('Icon with name "'.concat(hh, '" and prefix "').concat(bh, '" is missing.'))
        }(hh, bh), xh(Zh(Zh({}, xx), {}, {
          icon: jb.showMissingIcons && hh && yB("missingIconAbstract") || {}
        }))
      }))
    }
    var kx = function() {},
      Ox = jb.measurePerformance && Lh && Lh.mark && Lh.measure ? Lh : {
        mark: kx,
        measure: kx
      },
      vx = 'FA "7.2.0"',
      Zx = function(hh) {
        Ox.mark("".concat(vx, " ").concat(hh, " ends")), Ox.measure("".concat(vx, " ").concat(hh), "".concat(vx, " ").concat(hh, " begins"), "".concat(vx, " ").concat(hh, " ends"))
      },
      Rx = function(hh) {
        return Ox.mark("".concat(vx, " ").concat(hh, " begins")),
          function() {
            return Zx(hh)
          }
      },
      nx = function() {};

    function ox(hh) {
      return "string" === typeof(hh.getAttribute ? hh.getAttribute(fb) : null)
    }

    function Wx(hh) {
      return Yh.createElementNS("http://www.w3.org/2000/svg", hh)
    }

    function Tx(hh) {
      return Yh.createElement(hh)
    }

    function Hx(hh) {
      var bh = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Bh = void 0 === bh ? "svg" === hh.tag ? Wx : Tx : bh;
      if ("string" === typeof hh) return Yh.createTextNode(hh);
      var xh = Bh(hh.tag);
      return Object.keys(hh.attributes || []).forEach((function(bh) {
        xh.setAttribute(bh, hh.attributes[bh])
      })), (hh.children || []).forEach((function(hh) {
        xh.appendChild(Hx(hh, {
          ceFn: Bh
        }))
      })), xh
    }
    var tx = {
      replace: function(hh) {
        var bh = hh[0];
        if (bh.parentNode)
          if (hh[1].forEach((function(hh) {
              bh.parentNode.insertBefore(Hx(hh), bh)
            })), null === bh.getAttribute(fb) && jb.keepOriginalSource) {
            var Bh = Yh.createComment(function(hh) {
              var bh = " ".concat(hh.outerHTML, " ");
              return "".concat(bh, "Font Awesome fontawesome.com ")
            }(bh));
            bh.parentNode.replaceChild(Bh, bh)
          } else bh.remove()
      },
      nest: function(hh) {
        var bh = hh[0],
          Bh = hh[1];
        if (~Ub(bh).indexOf(jb.replacementClass)) return tx.replace(hh);
        var xh = new RegExp("".concat(jb.cssPrefix, "-.*"));
        if (delete Bh[0].attributes.id, Bh[0].attributes.class) {
          var Vh = Bh[0].attributes.class.split(" ").reduce((function(hh, bh) {
            return bh === jb.replacementClass || bh.match(xh) ? hh.toSvg.push(bh) : hh.toNode.push(bh), hh
          }), {
            toNode: [],
            toSvg: []
          });
          Bh[0].attributes.class = Vh.toSvg.join(" "), 0 === Vh.toNode.length ? bh.removeAttribute("class") : bh.setAttribute("class", Vh.toNode.join(" "))
        }
        var kh = Bh.map((function(hh) {
          return ZB(hh)
        })).join("\n");
        bh.setAttribute(fb, ""), bh.innerHTML = kh
      }
    };

    function fx(hh) {
      hh()
    }

    function Xx(hh, bh) {
      var Bh = "function" === typeof bh ? bh : nx;
      if (0 === hh.length) Bh();
      else {
        var xh = fx;
        "async" === jb.mutateApproach && (xh = ih.requestAnimationFrame || fx), xh((function() {
          var bh = !0 === jb.autoReplaceSvg ? tx.replace : tx[jb.autoReplaceSvg] || tx.replace,
            xh = Rx("mutate");
          hh.map(bh), xh(), Bh()
        }))
      }
    }
    var Kx = !1;

    function mx() {
      Kx = !0
    }

    function wx() {
      Kx = !1
    }
    var lx = null;

    function Cx(hh) {
      if (Qh && jb.observeMutations) {
        var bh = hh.treeCallback,
          Bh = void 0 === bh ? nx : bh,
          xh = hh.nodeCallback,
          Vh = void 0 === xh ? nx : xh,
          kh = hh.pseudoElementsCallback,
          Oh = void 0 === kh ? nx : kh,
          vh = hh.observeMutationsRoot,
          Zh = void 0 === vh ? Yh : vh;
        lx = new Qh((function(hh) {
          if (!Kx) {
            var bh = JB();
            rb(hh).forEach((function(hh) {
              if ("childList" === hh.type && hh.addedNodes.length > 0 && !ox(hh.addedNodes[0]) && (jb.searchPseudoElements && Oh(hh.target), Bh(hh.target)), "attributes" === hh.type && hh.target.parentNode && jb.searchPseudoElements && Oh([hh.target], !0), "attributes" === hh.type && ox(hh.target) && ~Fb.indexOf(hh.attributeName))
                if ("class" === hh.attributeName && function(hh) {
                    var bh = hh.getAttribute ? hh.getAttribute(Kb) : null,
                      Bh = hh.getAttribute ? hh.getAttribute(mb) : null;
                    return bh && Bh
                  }(hh.target)) {
                  var xh = gB(Ub(hh.target)),
                    kh = xh.prefix,
                    vh = xh.iconName;
                  hh.target.setAttribute(Kb, kh || bh), vh && hh.target.setAttribute(mb, vh)
                } else(Zh = hh.target) && Zh.classList && Zh.classList.contains && Zh.classList.contains(jb.replacementClass) && Vh(hh.target);
              var Zh
            }))
          }
        })), ph && lx.observe(Zh, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function ix(hh) {
      var bh, Bh, xh = hh.getAttribute("data-prefix"),
        Vh = hh.getAttribute("data-icon"),
        kh = void 0 !== hh.innerText ? hh.innerText.trim() : "",
        Oh = gB(Ub(hh));
      return Oh.prefix || (Oh.prefix = JB()), xh && Vh && (Oh.prefix = xh, Oh.iconName = Vh), Oh.iconName && Oh.prefix || (Oh.prefix && kh.length > 0 && (Oh.iconName = (bh = Oh.prefix, Bh = hh.innerText, (wB[bh] || {})[Bh] || pB(Oh.prefix, oB(hh.innerText)))), !Oh.iconName && jb.autoFetchSvg && hh.firstChild && hh.firstChild.nodeType === Node.TEXT_NODE && (Oh.iconName = hh.firstChild.data)), Oh
    }

    function Yx(hh) {
      var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Bh = ix(hh),
        xh = Bh.iconName,
        Vh = Bh.prefix,
        kh = Bh.rest,
        Oh = function(hh) {
          return rb(hh.attributes).reduce((function(hh, bh) {
            return "class" !== hh.name && "style" !== hh.name && (hh[bh.name] = bh.value), hh
          }), {})
        }(hh),
        vh = eB("parseNodeAttributes", {}, hh),
        Rh = bh.styleParser ? function(hh) {
          var bh = hh.getAttribute("style"),
            Bh = [];
          return bh && (Bh = bh.split(";").reduce((function(hh, bh) {
            var Bh = bh.split(":"),
              xh = Bh[0],
              Vh = Bh.slice(1);
            return xh && Vh.length > 0 && (hh[xh] = Vh.join(":").trim()), hh
          }), {})), Bh
        }(hh) : [];
      return Zh({
        iconName: xh,
        prefix: Vh,
        transform: yb,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: kh,
          styles: Rh,
          attributes: Oh
        }
      }, vh)
    }
    var Qx = VB.styles;

    function Lx(hh) {
      var bh = "nest" === jb.autoReplaceSvg ? Yx(hh, {
        styleParser: !1
      }) : Yx(hh);
      return ~bh.extra.classes.indexOf(Nb) ? yB("generateLayersText", hh, bh) : yB("generateSvgReplacementMutation", hh, bh)
    }

    function px(hh) {
      var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!ph) return Promise.resolve();
      var Bh = Yh.documentElement.classList,
        xh = function(hh) {
          return Bh.add("".concat(wb, "-").concat(hh))
        },
        Vh = function(hh) {
          return Bh.remove("".concat(wb, "-").concat(hh))
        },
        kh = jb.autoFetchSvg ? [].concat(nh(hb), nh(nb)) : Jh.concat(Object.keys(Qx));
      kh.includes("fa") || kh.push("fa");
      var Oh = [".".concat(Nb, ":not([").concat(fb, "])")].concat(kh.map((function(hh) {
        return ".".concat(hh, ":not([").concat(fb, "])")
      }))).join(", ");
      if (0 === Oh.length) return Promise.resolve();
      var vh = [];
      try {
        vh = rb(hh.querySelectorAll(Oh))
      } catch (oh) {}
      if (!(vh.length > 0)) return Promise.resolve();
      xh("pending"), Vh("complete");
      var Zh = Rx("onTree"),
        Rh = vh.reduce((function(hh, bh) {
          try {
            var Bh = Lx(bh);
            Bh && hh.push(Bh)
          } catch (oh) {
            ib || "MissingIcon" === oh.name && console.error(oh)
          }
          return hh
        }), []);
      return new Promise((function(hh, Bh) {
        Promise.all(Rh).then((function(Bh) {
          Xx(Bh, (function() {
            xh("active"), xh("complete"), Vh("pending"), "function" === typeof bh && bh(), Zh(), hh()
          }))
        })).catch((function(hh) {
          Zh(), Bh(hh)
        }))
      }))
    }

    function dx(hh) {
      var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Lx(hh).then((function(hh) {
        hh && Xx([hh], bh)
      }))
    }
    var Ix = function(hh) {
        var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bh = bh.transform,
          xh = void 0 === Bh ? yb : Bh,
          Vh = bh.symbol,
          kh = void 0 !== Vh && Vh,
          Oh = bh.mask,
          vh = void 0 === Oh ? null : Oh,
          Rh = bh.maskId,
          nh = void 0 === Rh ? null : Rh,
          oh = bh.classes,
          Wh = void 0 === oh ? [] : oh,
          Th = bh.attributes,
          Hh = void 0 === Th ? {} : Th,
          th = bh.styles,
          fh = void 0 === th ? {} : th;
        if (hh) {
          var Xh = hh.prefix,
            Kh = hh.iconName,
            mh = hh.icon;
          return EB(Zh({
            type: "icon"
          }, hh), (function() {
            return GB("beforeDOMElementCreation", {
              iconDefinition: hh,
              params: bh
            }), uB({
              icons: {
                main: Bx(mh),
                mask: vh ? Bx(vh.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Xh,
              iconName: Kh,
              transform: Zh(Zh({}, yb), xh),
              symbol: kh,
              maskId: nh,
              extra: {
                attributes: Hh,
                styles: fh,
                classes: Wh
              }
            })
          }))
        }
      },
      Jx = {
        mixout: function() {
          return {
            icon: (hh = Ix, function(bh) {
              var Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xh = (bh || {}).icon ? bh : PB(bh || {}),
                Vh = Bh.mask;
              return Vh && (Vh = (Vh || {}).icon ? Vh : PB(Vh || {})), hh(xh, Zh(Zh({}, Bh), {}, {
                mask: Vh
              }))
            })
          };
          var hh
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(hh) {
              return hh.treeCallback = px, hh.nodeCallback = dx, hh
            }
          }
        },
        provides: function(hh) {
          hh.i2svg = function(hh) {
            var bh = hh.node,
              Bh = void 0 === bh ? Yh : bh,
              xh = hh.callback;
            return px(Bh, void 0 === xh ? function() {} : xh)
          }, hh.generateSvgReplacementMutation = function(hh, bh) {
            var Bh = bh.iconName,
              xh = bh.prefix,
              Vh = bh.transform,
              kh = bh.symbol,
              Oh = bh.mask,
              vh = bh.maskId,
              Zh = bh.extra;
            return new Promise((function(bh, nh) {
              Promise.all([Vx(Bh, xh), Oh.iconName ? Vx(Oh.iconName, Oh.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Oh) {
                var nh = Rh(Oh, 2),
                  oh = nh[0],
                  Wh = nh[1];
                bh([hh, uB({
                  icons: {
                    main: oh,
                    mask: Wh
                  },
                  prefix: xh,
                  iconName: Bh,
                  transform: Vh,
                  symbol: kh,
                  maskId: vh,
                  extra: Zh,
                  watchable: !0
                })])
              })).catch(nh)
            }))
          }, hh.generateAbstractIcon = function(hh) {
            var bh, Bh = hh.children,
              xh = hh.attributes,
              Vh = hh.main,
              kh = hh.transform,
              Oh = Mb(hh.styles);
            return Oh.length > 0 && (xh.style = Oh), Eb(kh) && (bh = yB("generateAbstractTransformGrouping", {
              main: Vh,
              transform: kh,
              containerWidth: Vh.width,
              iconWidth: Vh.width
            })), Bh.push(bh || Vh.icon), {
              children: Bh,
              attributes: xh
            }
          }
        }
      },
      Sx = {
        mixout: function() {
          return {
            layer: function(hh) {
              var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Bh = bh.classes,
                xh = void 0 === Bh ? [] : Bh;
              return EB({
                type: "layer"
              }, (function() {
                GB("beforeDOMElementCreation", {
                  assembler: hh,
                  params: bh
                });
                var Bh = [];
                return hh((function(hh) {
                  Array.isArray(hh) ? hh.map((function(hh) {
                    Bh = Bh.concat(hh.abstract)
                  })) : Bh = Bh.concat(hh.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(jb.cssPrefix, "-layers")].concat(nh(xh)).join(" ")
                  },
                  children: Bh
                }]
              }))
            }
          }
        }
      },
      ax = {
        mixout: function() {
          return {
            counter: function(hh) {
              var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Bh = bh.title,
                xh = void 0 === Bh ? null : Bh,
                Vh = bh.classes,
                kh = void 0 === Vh ? [] : Vh,
                Oh = bh.attributes,
                vh = void 0 === Oh ? {} : Oh,
                Rh = bh.styles,
                oh = void 0 === Rh ? {} : Rh;
              return EB({
                type: "counter",
                content: hh
              }, (function() {
                return GB("beforeDOMElementCreation", {
                    content: hh,
                    params: bh
                  }),
                  function(hh) {
                    var bh = hh.content,
                      Bh = hh.extra,
                      xh = Zh(Zh({}, Bh.attributes), {}, {
                        class: Bh.classes.join(" ")
                      }),
                      Vh = Mb(Bh.styles);
                    Vh.length > 0 && (xh.style = Vh);
                    var kh = [];
                    return kh.push({
                      tag: "span",
                      attributes: xh,
                      children: [bh]
                    }), kh
                  }({
                    content: hh.toString(),
                    title: xh,
                    extra: {
                      attributes: vh,
                      styles: oh,
                      classes: ["".concat(jb.cssPrefix, "-layers-counter")].concat(nh(kh))
                    }
                  })
              }))
            }
          }
        }
      },
      Nx = {
        mixout: function() {
          return {
            text: function(hh) {
              var bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Bh = bh.transform,
                xh = void 0 === Bh ? yb : Bh,
                Vh = bh.classes,
                kh = void 0 === Vh ? [] : Vh,
                Oh = bh.attributes,
                vh = void 0 === Oh ? {} : Oh,
                Rh = bh.styles,
                oh = void 0 === Rh ? {} : Rh;
              return EB({
                type: "text",
                content: hh
              }, (function() {
                return GB("beforeDOMElementCreation", {
                  content: hh,
                  params: bh
                }), hx({
                  content: hh,
                  transform: Zh(Zh({}, yb), xh),
                  extra: {
                    attributes: vh,
                    styles: oh,
                    classes: ["".concat(jb.cssPrefix, "-layers-text")].concat(nh(kh))
                  }
                })
              }))
            }
          }
        },
        provides: function(hh) {
          hh.generateLayersText = function(hh, bh) {
            var Bh = bh.transform,
              xh = bh.extra,
              Vh = null,
              kh = null;
            if (dh) {
              var Oh = parseInt(getComputedStyle(hh).fontSize, 10),
                vh = hh.getBoundingClientRect();
              Vh = vh.width / Oh, kh = vh.height / Oh
            }
            return Promise.resolve([hh, hx({
              content: hh.innerHTML,
              width: Vh,
              height: kh,
              transform: Bh,
              extra: xh,
              watchable: !0
            })])
          }
        }
      },
      gx = new RegExp('"', "ug"),
      Fx = [1105920, 1112319],
      sx = Zh(Zh(Zh(Zh({}, {
        FontAwesome: {
          normal: "fas",
          400: "fas"
        }
      }), {
        "Font Awesome 7 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 7 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        "Font Awesome 7 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 7 Duotone": {
          900: "fad",
          400: "fadr",
          normal: "fadr",
          300: "fadl",
          100: "fadt"
        },
        "Font Awesome 7 Sharp": {
          900: "fass",
          400: "fasr",
          normal: "fasr",
          300: "fasl",
          100: "fast"
        },
        "Font Awesome 7 Sharp Duotone": {
          900: "fasds",
          400: "fasdr",
          normal: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        "Font Awesome 7 Jelly": {
          400: "fajr",
          normal: "fajr"
        },
        "Font Awesome 7 Jelly Fill": {
          400: "fajfr",
          normal: "fajfr"
        },
        "Font Awesome 7 Jelly Duo": {
          400: "fajdr",
          normal: "fajdr"
        },
        "Font Awesome 7 Slab": {
          400: "faslr",
          normal: "faslr"
        },
        "Font Awesome 7 Slab Press": {
          400: "faslpr",
          normal: "faslpr"
        },
        "Font Awesome 7 Thumbprint": {
          300: "fatl",
          normal: "fatl"
        },
        "Font Awesome 7 Notdog": {
          900: "fans",
          normal: "fans"
        },
        "Font Awesome 7 Notdog Duo": {
          900: "fands",
          normal: "fands"
        },
        "Font Awesome 7 Etch": {
          900: "faes",
          normal: "faes"
        },
        "Font Awesome 7 Graphite": {
          100: "fagt",
          normal: "fagt"
        },
        "Font Awesome 7 Chisel": {
          400: "facr",
          normal: "facr"
        },
        "Font Awesome 7 Whiteboard": {
          600: "fawsb",
          normal: "fawsb"
        },
        "Font Awesome 7 Utility": {
          600: "fausb",
          normal: "fausb"
        },
        "Font Awesome 7 Utility Duo": {
          600: "faudsb",
          normal: "faudsb"
        },
        "Font Awesome 7 Utility Fill": {
          600: "faufsb",
          normal: "faufsb"
        }
      }), {
        "Font Awesome 5 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 5 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal"
        },
        "Font Awesome 5 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 5 Duotone": {
          900: "fad"
        }
      }), {
        "Font Awesome Kit": {
          400: "fak",
          normal: "fak"
        },
        "Font Awesome Kit Duotone": {
          400: "fakd",
          normal: "fakd"
        }
      }),
      qx = Object.keys(sx).reduce((function(hh, bh) {
        return hh[bh.toLowerCase()] = sx[bh], hh
      }), {}),
      zx = Object.keys(qx).reduce((function(hh, bh) {
        var Bh = qx[bh];
        return hh[bh] = Bh[900] || nh(Object.entries(Bh))[0][1], hh
      }), {});

    function cx(hh, bh) {
      var Bh = "".concat("data-fa-pseudo-element-pending").concat(bh.replace(":", "-"));
      return new Promise((function(xh, Vh) {
        if (null !== hh.getAttribute(Bh)) return xh();
        var kh = rb(hh.children).filter((function(hh) {
            return hh.getAttribute(Xb) === bh
          }))[0],
          Oh = ih.getComputedStyle(hh, bh),
          vh = Oh.getPropertyValue("font-family"),
          Rh = vh.match(gb),
          oh = Oh.getPropertyValue("font-weight"),
          Wh = Oh.getPropertyValue("content");
        if (kh && !Rh) return hh.removeChild(kh), xh();
        if (Rh && "none" !== Wh && "" !== Wh) {
          var Th = Oh.getPropertyValue("content"),
            Hh = function(hh, bh) {
              var Bh = hh.replace(/^['"]|['"]$/g, "").toLowerCase(),
                xh = parseInt(bh),
                Vh = isNaN(xh) ? "normal" : xh;
              return (qx[Bh] || {})[Vh] || zx[Bh]
            }(vh, oh),
            th = function(hh) {
              return oB(nh(hh.replace(gx, ""))[0] || "")
            }(Th),
            fh = Rh[0].startsWith("FontAwesome"),
            Xh = function(hh) {
              var bh = hh.getPropertyValue("font-feature-settings").includes("ss01"),
                Bh = hh.getPropertyValue("content").replace(gx, ""),
                xh = Bh.codePointAt(0),
                Vh = xh >= Fx[0] && xh <= Fx[1],
                kh = 2 === Bh.length && Bh[0] === Bh[1];
              return Vh || kh || bh
            }(Oh),
            Kh = pB(Hh, th),
            mh = Kh;
          if (fh) {
            var wh = function(hh) {
              var bh = CB[hh],
                Bh = pB("fas", hh);
              return bh || (Bh ? {
                prefix: "fas",
                iconName: Bh
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(th);
            wh.iconName && wh.prefix && (Kh = wh.iconName, Hh = wh.prefix)
          }
          if (!Kh || Xh || kh && kh.getAttribute(Kb) === Hh && kh.getAttribute(mb) === mh) xh();
          else {
            hh.setAttribute(Bh, mh), kh && hh.removeChild(kh);
            var lh = {
                iconName: null,
                prefix: null,
                transform: yb,
                symbol: !1,
                mask: {
                  iconName: null,
                  prefix: null,
                  rest: []
                },
                maskId: null,
                extra: {
                  classes: [],
                  styles: {},
                  attributes: {}
                }
              },
              Ch = lh.extra;
            Ch.attributes[Xb] = bh, Vx(Kh, Hh).then((function(Vh) {
              var kh = uB(Zh(Zh({}, lh), {}, {
                  icons: {
                    main: Vh,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Hh,
                  iconName: mh,
                  extra: Ch,
                  watchable: !0
                })),
                Oh = Yh.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === bh ? hh.insertBefore(Oh, hh.firstChild) : hh.appendChild(Oh), Oh.outerHTML = kh.map((function(hh) {
                return ZB(hh)
              })).join("\n"), hh.removeAttribute(Bh), xh()
            })).catch(Vh)
          }
        } else xh()
      }))
    }

    function Dx(hh) {
      return Promise.all([cx(hh, "::before"), cx(hh, "::after")])
    }

    function jx(hh) {
      return hh.parentNode !== document.head && !~lb.indexOf(hh.tagName.toUpperCase()) && !hh.getAttribute(Xb) && (!hh.parentNode || "svg" !== hh.parentNode.tagName)
    }
    var ex = function(hh) {
        return !!hh && Cb.some((function(bh) {
          return hh.includes(bh)
        }))
      },
      Gx = function(hh) {
        if (!hh) return [];
        var bh = new Set,
          Bh = hh.split(/,(?![^()]*\))/).map((function(hh) {
            return hh.trim()
          }));
        Bh = Bh.flatMap((function(hh) {
          return hh.includes("(") ? hh : hh.split(",").map((function(hh) {
            return hh.trim()
          }))
        }));
        var xh, Vh = kh(Bh);
        try {
          for (Vh.s(); !(xh = Vh.n()).done;) {
            var Oh = xh.value;
            if (ex(Oh)) {
              var vh = Cb.reduce((function(hh, bh) {
                return hh.replace(bh, "")
              }), Oh);
              "" !== vh && "*" !== vh && bh.add(vh)
            }
          }
        } catch (Zh) {
          Vh.e(Zh)
        } finally {
          Vh.f()
        }
        return bh
      };

    function yx(hh) {
      if (ph) {
        var bh;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) bh = hh;
        else if (jb.searchPseudoElementsFullScan) bh = hh.querySelectorAll("*");
        else {
          var Bh, xh = new Set,
            Vh = kh(document.styleSheets);
          try {
            for (Vh.s(); !(Bh = Vh.n()).done;) {
              var Oh = Bh.value;
              try {
                var vh, Zh = kh(Oh.cssRules);
                try {
                  for (Zh.s(); !(vh = Zh.n()).done;) {
                    var Rh, nh = vh.value,
                      oh = kh(Gx(nh.selectorText));
                    try {
                      for (oh.s(); !(Rh = oh.n()).done;) {
                        var Wh = Rh.value;
                        xh.add(Wh)
                      }
                    } catch (Hh) {
                      oh.e(Hh)
                    } finally {
                      oh.f()
                    }
                  }
                } catch (Hh) {
                  Zh.e(Hh)
                } finally {
                  Zh.f()
                }
              } catch (th) {
                jb.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Oh.href, " (").concat(th.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Hh) {
            Vh.e(Hh)
          } finally {
            Vh.f()
          }
          if (!xh.size) return;
          var Th = Array.from(xh).join(", ");
          try {
            bh = hh.querySelectorAll(Th)
          } catch (fh) {}
        }
        return new Promise((function(hh, Bh) {
          var xh = rb(bh).filter(jx).map(Dx),
            Vh = Rx("searchPseudoElements");
          mx(), Promise.all(xh).then((function() {
            Vh(), wx(), hh()
          })).catch((function() {
            Vh(), wx(), Bh()
          }))
        }))
      }
    }
    var Px = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(hh) {
              return hh.pseudoElementsCallback = yx, hh
            }
          }
        },
        provides: function(hh) {
          hh.pseudoElements2svg = function(hh) {
            var bh = hh.node,
              Bh = void 0 === bh ? Yh : bh;
            jb.searchPseudoElements && yx(Bh)
          }
        }
      },
      rx = !1,
      Ux = function(hh) {
        return hh.toLowerCase().split(" ").reduce((function(hh, bh) {
          var Bh = bh.toLowerCase().split("-"),
            xh = Bh[0],
            Vh = Bh.slice(1).join("-");
          if (xh && "h" === Vh) return hh.flipX = !0, hh;
          if (xh && "v" === Vh) return hh.flipY = !0, hh;
          if (Vh = parseFloat(Vh), isNaN(Vh)) return hh;
          switch (xh) {
            case "grow":
              hh.size = hh.size + Vh;
              break;
            case "shrink":
              hh.size = hh.size - Vh;
              break;
            case "left":
              hh.x = hh.x - Vh;
              break;
            case "right":
              hh.x = hh.x + Vh;
              break;
            case "up":
              hh.y = hh.y - Vh;
              break;
            case "down":
              hh.y = hh.y + Vh;
              break;
            case "rotate":
              hh.rotate = hh.rotate + Vh
          }
          return hh
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Ax = {
        mixout: function() {
          return {
            parse: {
              transform: function(hh) {
                return Ux(hh)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(hh, bh) {
              var Bh = bh.getAttribute("data-fa-transform");
              return Bh && (hh.transform = Ux(Bh)), hh
            }
          }
        },
        provides: function(hh) {
          hh.generateAbstractTransformGrouping = function(hh) {
            var bh = hh.main,
              Bh = hh.transform,
              xh = hh.containerWidth,
              Vh = hh.iconWidth,
              kh = {
                transform: "translate(".concat(xh / 2, " 256)")
              },
              Oh = "translate(".concat(32 * Bh.x, ", ").concat(32 * Bh.y, ") "),
              vh = "scale(".concat(Bh.size / 16 * (Bh.flipX ? -1 : 1), ", ").concat(Bh.size / 16 * (Bh.flipY ? -1 : 1), ") "),
              Rh = "rotate(".concat(Bh.rotate, " 0 0)"),
              nh = {
                outer: kh,
                inner: {
                  transform: "".concat(Oh, " ").concat(vh, " ").concat(Rh)
                },
                path: {
                  transform: "translate(".concat(Vh / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Zh({}, nh.outer),
              children: [{
                tag: "g",
                attributes: Zh({}, nh.inner),
                children: [{
                  tag: bh.icon.tag,
                  children: bh.icon.children,
                  attributes: Zh(Zh({}, bh.icon.attributes), nh.path)
                }]
              }]
            }
          }
        }
      },
      Mx = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Ex(hh) {
      var bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return hh.attributes && (hh.attributes.fill || bh) && (hh.attributes.fill = "black"), hh
    }
    var ux = {
        hooks: function() {
          return {
            parseNodeAttributes: function(hh, bh) {
              var Bh = bh.getAttribute("data-fa-mask"),
                xh = Bh ? gB(Bh.split(" ").map((function(hh) {
                  return hh.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return xh.prefix || (xh.prefix = JB()), hh.mask = xh, hh.maskId = bh.getAttribute("data-fa-mask-id"), hh
            }
          }
        },
        provides: function(hh) {
          hh.generateAbstractMask = function(hh) {
            var bh, Bh = hh.children,
              xh = hh.attributes,
              Vh = hh.main,
              kh = hh.mask,
              Oh = hh.maskId,
              vh = hh.transform,
              Rh = Vh.width,
              nh = Vh.icon,
              oh = kh.width,
              Wh = kh.icon,
              Th = function(hh) {
                var bh = hh.transform,
                  Bh = hh.containerWidth,
                  xh = hh.iconWidth,
                  Vh = {
                    transform: "translate(".concat(Bh / 2, " 256)")
                  },
                  kh = "translate(".concat(32 * bh.x, ", ").concat(32 * bh.y, ") "),
                  Oh = "scale(".concat(bh.size / 16 * (bh.flipX ? -1 : 1), ", ").concat(bh.size / 16 * (bh.flipY ? -1 : 1), ") "),
                  vh = "rotate(".concat(bh.rotate, " 0 0)");
                return {
                  outer: Vh,
                  inner: {
                    transform: "".concat(kh, " ").concat(Oh, " ").concat(vh)
                  },
                  path: {
                    transform: "translate(".concat(xh / 2 * -1, " -256)")
                  }
                }
              }({
                transform: vh,
                containerWidth: oh,
                iconWidth: Rh
              }),
              Hh = {
                tag: "rect",
                attributes: Zh(Zh({}, Mx), {}, {
                  fill: "white"
                })
              },
              th = nh.children ? {
                children: nh.children.map(Ex)
              } : {},
              fh = {
                tag: "g",
                attributes: Zh({}, Th.inner),
                children: [Ex(Zh({
                  tag: nh.tag,
                  attributes: Zh(Zh({}, nh.attributes), Th.path)
                }, th))]
              },
              Xh = {
                tag: "g",
                attributes: Zh({}, Th.outer),
                children: [fh]
              },
              Kh = "mask-".concat(Oh || Pb()),
              mh = "clip-".concat(Oh || Pb()),
              wh = {
                tag: "mask",
                attributes: Zh(Zh({}, Mx), {}, {
                  id: Kh,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Hh, Xh]
              },
              lh = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: mh
                  },
                  children: (bh = Wh, "g" === bh.tag ? bh.children : [bh])
                }, wh]
              };
            return Bh.push(lh, {
              tag: "rect",
              attributes: Zh({
                fill: "currentColor",
                "clip-path": "url(#".concat(mh, ")"),
                mask: "url(#".concat(Kh, ")")
              }, Mx)
            }), {
              children: Bh,
              attributes: xh
            }
          }
        }
      },
      hV = {
        provides: function(hh) {
          var bh = !1;
          ih.matchMedia && (bh = ih.matchMedia("(prefers-reduced-motion: reduce)").matches), hh.missingIconAbstract = function() {
            var hh = [],
              Bh = {
                fill: "currentColor"
              },
              xh = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            hh.push({
              tag: "path",
              attributes: Zh(Zh({}, Bh), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Vh = Zh(Zh({}, xh), {}, {
                attributeName: "opacity"
              }),
              kh = {
                tag: "circle",
                attributes: Zh(Zh({}, Bh), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return bh || kh.children.push({
              tag: "animate",
              attributes: Zh(Zh({}, xh), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Zh(Zh({}, Vh), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), hh.push(kh), hh.push({
              tag: "path",
              attributes: Zh(Zh({}, Bh), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: bh ? [] : [{
                tag: "animate",
                attributes: Zh(Zh({}, Vh), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), bh || hh.push({
              tag: "path",
              attributes: Zh(Zh({}, Bh), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Zh(Zh({}, Vh), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: hh
            }
          }
        }
      };
    ! function(hh, bh) {
      var Bh = bh.mixoutsTo;
      zB = hh, cB = {}, Object.keys(DB).forEach((function(hh) {
        -1 === jB.indexOf(hh) && delete DB[hh]
      })), zB.forEach((function(hh) {
        var bh = hh.mixout ? hh.mixout() : {};
        if (Object.keys(bh).forEach((function(hh) {
            "function" === typeof bh[hh] && (Bh[hh] = bh[hh]), "object" === Wh(bh[hh]) && Object.keys(bh[hh]).forEach((function(xh) {
              Bh[hh] || (Bh[hh] = {}), Bh[hh][xh] = bh[hh][xh]
            }))
          })), hh.hooks) {
          var xh = hh.hooks();
          Object.keys(xh).forEach((function(hh) {
            cB[hh] || (cB[hh] = []), cB[hh].push(xh[hh])
          }))
        }
        hh.provides && hh.provides(DB)
      }))
    }([BB, Jx, Sx, ax, Nx, Px, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              mx(), rx = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Cx(eB("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            lx && lx.disconnect()
          },
          watch: function(hh) {
            var bh = hh.observeMutationsRoot;
            rx ? wx() : Cx(eB("mutationObserverCallbacks", {
              observeMutationsRoot: bh
            }))
          }
        }
      }
    }, Ax, ux, hV, {
      hooks: function() {
        return {
          parseNodeAttributes: function(hh, bh) {
            var Bh = bh.getAttribute("data-fa-symbol"),
              xh = null !== Bh && ("" === Bh || Bh);
            return hh.symbol = xh, hh
          }
        }
      }
    }], {
      mixoutsTo: AB
    });
    var bV = AB.noAuto,
      BV = AB.config,
      xV = AB.library,
      VV = AB.dom,
      kV = AB.parse,
      OV = AB.findIconDefinition,
      vV = AB.toHtml,
      ZV = AB.icon,
      RV = AB.layer,
      nV = AB.text,
      oV = AB.counter
  },
  11102: hh => {
    hh.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);