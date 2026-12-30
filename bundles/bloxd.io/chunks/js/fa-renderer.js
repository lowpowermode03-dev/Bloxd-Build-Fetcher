/*! For license information please see damc28.fa-renderer.ebb8abce.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11164: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      FontAwesomeIcon: () => Ew
    });
    var sw = xw(11161),
      Kw = xw(8708),
      ow = xw.n(Kw),
      vw = xw(66);

    function Ow(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Ww(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != typeof ww || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != typeof sw) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == typeof dw ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Sw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Cw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Sw(Object(xw), !0).forEach((function(dw) {
          Ww(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Sw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Hw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || Dw(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Ow(ww)
      }(ww) || function(ww) {
        if ("undefined" != typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || Dw(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mw(ww) {
      return mw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, mw(ww)
    }

    function Dw(ww, dw) {
      if (ww) {
        if ("string" == typeof ww) return Ow(ww, dw);
        var xw = {}.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? Ow(ww, dw) : void 0
      }
    }
    var Yw;
    try {
      var tw = xw(11173);
      Yw = tw.version
    } catch (Jw) {
      Yw = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Mw(ww) {
      var dw = ww.beat,
        xw = ww.fade,
        sw = ww.beatFade,
        Kw = ww.bounce,
        ow = ww.shake,
        vw = ww.flash,
        Ow = ww.spin,
        Sw = ww.spinPulse,
        Cw = ww.spinReverse,
        bw = ww.pulse,
        mw = ww.fixedWidth,
        Dw = ww.inverse,
        tw = ww.border,
        Mw = ww.listItem,
        nw = ww.flip,
        Vw = ww.size,
        Iw = ww.rotation,
        Nw = ww.pull,
        Pw = ww.swapOpacity,
        yw = ww.rotateBy,
        Ew = ww.widthAuto,
        fw = function(ww, dw) {
          for (var xw = Hw(ww.split("-"), 2), sw = xw[0], Kw = xw[1], ow = Hw(dw.split("-"), 2), vw = ow[0], Ow = ow[1], Ww = sw.split("."), Sw = vw.split("."), Cw = 0; Cw < Math.max(Ww.length, Sw.length); Cw++) {
            var bw = Ww[Cw] || "0",
              mw = Sw[Cw] || "0",
              Dw = parseInt(bw, 10),
              Yw = parseInt(mw, 10);
            if (Dw !== Yw) return Dw > Yw
          }
          for (var tw = 0; tw < Math.max(Ww.length, Sw.length); tw++) {
            var Mw = Ww[tw] || "0",
              nw = Sw[tw] || "0";
            if (Mw !== nw && Mw.length !== nw.length) return Mw.length < nw.length
          }
          return !(Kw && !Ow)
        }(Yw, "7.0.0"),
        Jw = Ww(Ww(Ww(Ww(Ww(Ww({
          "fa-beat": dw,
          "fa-fade": xw,
          "fa-beat-fade": sw,
          "fa-bounce": Kw,
          "fa-shake": ow,
          "fa-flash": vw,
          "fa-spin": Ow,
          "fa-spin-reverse": Cw,
          "fa-spin-pulse": Sw,
          "fa-pulse": bw,
          "fa-fw": mw,
          "fa-inverse": Dw,
          "fa-border": tw,
          "fa-li": Mw,
          "fa-flip": !0 === nw,
          "fa-flip-horizontal": "horizontal" === nw || "both" === nw,
          "fa-flip-vertical": "vertical" === nw || "both" === nw
        }, "fa-".concat(Vw), "undefined" !== typeof Vw && null !== Vw), "fa-rotate-".concat(Iw), "undefined" !== typeof Iw && null !== Iw && 0 !== Iw), "fa-pull-".concat(Nw), "undefined" !== typeof Nw && null !== Nw), "fa-swap-opacity", Pw), "fa-rotate-by", fw && yw), "fa-width-auto", fw && Ew);
      return Object.keys(Jw).map((function(ww) {
        return Jw[ww] ? ww : null
      })).filter((function(ww) {
        return ww
      }))
    }

    function nw(ww) {
      return dw = ww, (dw -= 0) === dw ? ww : (ww = ww.replace(/[\-_\s]+(.)?/g, (function(ww, dw) {
        return dw ? dw.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ww.substr(1);
      var dw
    }
    var Vw = ["style"];
    var Iw = !1;
    try {
      Iw = !0
    } catch (Jw) {}

    function Nw(ww) {
      return ww && "object" === mw(ww) && ww.prefix && ww.iconName && ww.icon ? ww : sw.parse.icon ? sw.parse.icon(ww) : null === ww ? null : ww && "object" === mw(ww) && ww.prefix && ww.iconName ? ww : Array.isArray(ww) && 2 === ww.length ? {
        prefix: ww[0],
        iconName: ww[1]
      } : "string" === typeof ww ? {
        prefix: "fas",
        iconName: ww
      } : void 0
    }

    function Pw(ww, dw) {
      return Array.isArray(dw) && dw.length > 0 || !Array.isArray(dw) && dw ? Ww({}, ww, dw) : {}
    }
    var yw = {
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
      Ew = vw.forwardRef((function(ww, dw) {
        var xw = Cw(Cw({}, yw), ww),
          Kw = xw.icon,
          ow = xw.mask,
          vw = xw.symbol,
          Ow = xw.className,
          Ww = xw.title,
          Sw = xw.titleId,
          Hw = xw.maskId,
          mw = Nw(Kw),
          Dw = Pw("classes", [].concat(bw(Mw(xw)), bw((Ow || "").split(" ")))),
          Yw = Pw("transform", "string" === typeof xw.transform ? sw.parse.transform(xw.transform) : xw.transform),
          tw = Pw("mask", Nw(ow)),
          nw = (0, sw.icon)(mw, Cw(Cw(Cw(Cw({}, Dw), Yw), tw), {}, {
            symbol: vw,
            title: Ww,
            titleId: Sw,
            maskId: Hw
          }));
        if (!nw) return function() {
          var ww;
          !Iw && console && "function" === typeof console.error && (ww = console).error.apply(ww, arguments)
        }("Could not find icon", mw), null;
        var Vw = nw.abstract,
          Ew = {
            ref: dw
          };
        return Object.keys(xw).forEach((function(ww) {
          yw.hasOwnProperty(ww) || (Ew[ww] = xw[ww])
        })), fw(Vw[0], Ew)
      }));
    Ew.displayName = "FontAwesomeIcon", Ew.propTypes = {
      beat: ow().bool,
      border: ow().bool,
      beatFade: ow().bool,
      bounce: ow().bool,
      className: ow().string,
      fade: ow().bool,
      flash: ow().bool,
      mask: ow().oneOfType([ow().object, ow().array, ow().string]),
      maskId: ow().string,
      fixedWidth: ow().bool,
      inverse: ow().bool,
      flip: ow().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: ow().oneOfType([ow().object, ow().array, ow().string]),
      listItem: ow().bool,
      pull: ow().oneOf(["right", "left"]),
      pulse: ow().bool,
      rotation: ow().oneOf([0, 90, 180, 270]),
      rotateBy: ow().bool,
      shake: ow().bool,
      size: ow().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: ow().bool,
      spinPulse: ow().bool,
      spinReverse: ow().bool,
      symbol: ow().oneOfType([ow().bool, ow().string]),
      title: ow().string,
      titleId: ow().string,
      transform: ow().oneOfType([ow().string, ow().object]),
      swapOpacity: ow().bool,
      widthAuto: ow().bool
    };
    var fw = function ww(dw, xw) {
      var sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof xw) return xw;
      var Kw = (xw.children || []).map((function(xw) {
          return ww(dw, xw)
        })),
        ow = Object.keys(xw.attributes || {}).reduce((function(ww, dw) {
          var sw = xw.attributes[dw];
          switch (dw) {
            case "class":
              ww.attrs.className = sw, delete xw.attributes.class;
              break;
            case "style":
              ww.attrs.style = sw.split(";").map((function(ww) {
                return ww.trim()
              })).filter((function(ww) {
                return ww
              })).reduce((function(ww, dw) {
                var xw, sw = dw.indexOf(":"),
                  Kw = nw(dw.slice(0, sw)),
                  ow = dw.slice(sw + 1).trim();
                return Kw.startsWith("webkit") ? ww[(xw = Kw, xw.charAt(0).toUpperCase() + xw.slice(1))] = ow : ww[Kw] = ow, ww
              }), {});
              break;
            default:
              0 === dw.indexOf("aria-") || 0 === dw.indexOf("data-") ? ww.attrs[dw.toLowerCase()] = sw : ww.attrs[nw(dw)] = sw
          }
          return ww
        }), {
          attrs: {}
        }),
        vw = sw.style,
        Ow = void 0 === vw ? {} : vw,
        Ww = function(ww, dw) {
          if (null == ww) return {};
          var xw, sw, Kw = function(ww, dw) {
            if (null == ww) return {};
            var xw = {};
            for (var sw in ww)
              if ({}.hasOwnProperty.call(ww, sw)) {
                if (-1 !== dw.indexOf(sw)) continue;
                xw[sw] = ww[sw]
              } return xw
          }(ww, dw);
          if (Object.getOwnPropertySymbols) {
            var ow = Object.getOwnPropertySymbols(ww);
            for (sw = 0; sw < ow.length; sw++) xw = ow[sw], -1 === dw.indexOf(xw) && {}.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
          }
          return Kw
        }(sw, Vw);
      return ow.attrs.style = Cw(Cw({}, ow.attrs.style), Ow), dw.apply(void 0, [xw.tag, Cw(Cw({}, ow.attrs), Ww)].concat(bw(Kw)))
    }.bind(null, vw.createElement)
  },
  8716: (ww, dw, xw) => {
    var sw = xw(8718);

    function Kw() {}

    function ow() {}
    ow.resetWarningCache = Kw, ww.exports = function() {
      function ww(ww, dw, xw, Kw, ow, vw) {
        if (vw !== sw) {
          var Ow = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ow.name = "Invariant Violation", Ow
        }
      }

      function dw() {
        return ww
      }
      ww.isRequired = ww;
      var xw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: dw,
        element: ww,
        elementType: ww,
        instanceOf: dw,
        node: ww,
        objectOf: dw,
        oneOf: dw,
        oneOfType: dw,
        shape: dw,
        exact: dw,
        checkPropTypes: ow,
        resetWarningCache: Kw
      };
      return xw.PropTypes = xw, xw
    }
  },
  8708: (ww, dw, xw) => {
    ww.exports = xw(8716)()
  },
  8718: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11161: (ww, dw, xw) => {
    function sw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Kw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Hw(sw.key), sw)
      }
    }

    function ow(ww, dw) {
      var xw = "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
      if (!xw) {
        if (Array.isArray(ww) || (xw = mw(ww)) || dw && ww && "number" == typeof ww.length) {
          xw && (ww = xw);
          var sw = 0,
            Kw = function() {};
          return {
            s: Kw,
            n: function() {
              return sw >= ww.length ? {
                done: !0
              } : {
                done: !1,
                value: ww[sw++]
              }
            },
            e: function(ww) {
              throw ww
            },
            f: Kw
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ow, vw = !0,
        Ow = !1;
      return {
        s: function() {
          xw = xw.call(ww)
        },
        n: function() {
          var ww = xw.next();
          return vw = ww.done, ww
        },
        e: function(ww) {
          Ow = !0, ow = ww
        },
        f: function() {
          try {
            vw || null == xw.return || xw.return()
          } finally {
            if (Ow) throw ow
          }
        }
      }
    }

    function vw(ww, dw, xw) {
      return (dw = Hw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Ow(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Ww(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Ow(Object(xw), !0).forEach((function(dw) {
          vw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Ow(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Sw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || mw(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return sw(ww)
      }(ww) || function(ww) {
        if ("undefined" != typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || mw(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hw(ww) {
      var dw = function(ww, dw) {
        if ("object" != typeof ww || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != typeof sw) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == typeof dw ? dw : dw + ""
    }

    function bw(ww) {
      return bw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, bw(ww)
    }

    function mw(ww, dw) {
      if (ww) {
        if ("string" == typeof ww) return sw(ww, dw);
        var xw = {}.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? sw(ww, dw) : void 0
      }
    }
    xw.r(dw), xw.d(dw, {
      api: () => gx,
      config: () => WK,
      counter: () => cK,
      dom: () => CK,
      findIconDefinition: () => bK,
      icon: () => DK,
      layer: () => YK,
      library: () => SK,
      noAuto: () => OK,
      parse: () => HK,
      text: () => tK,
      toHtml: () => mK
    });
    var Dw = function() {},
      Yw = {},
      tw = {},
      Mw = null,
      nw = {
        mark: Dw,
        measure: Dw
      };
    try {
      "undefined" !== typeof window && (Yw = window), "undefined" !== typeof document && (tw = document), "undefined" !== typeof MutationObserver && (Mw = MutationObserver), "undefined" !== typeof performance && (nw = performance)
    } catch (zw) {}
    var Vw, Iw, Nw = (Yw.navigator || {}).userAgent,
      Pw = void 0 === Nw ? "" : Nw,
      yw = Yw,
      Ew = tw,
      fw = Mw,
      Jw = nw,
      pw = (yw.document, !!Ew.documentElement && !!Ew.head && "function" === typeof Ew.addEventListener && "function" === typeof Ew.createElement),
      Tw = ~Pw.indexOf("MSIE") || ~Pw.indexOf("Trident/"),
      Uw = {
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
      iw = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      aw = "classic",
      Aw = "duotone",
      jw = "sharp",
      hw = "sharp-duotone",
      qw = "chisel",
      uw = "etch",
      rw = "graphite",
      lw = "jelly",
      kw = "jelly-duo",
      Qw = "jelly-fill",
      Rw = "notdog",
      zw = "notdog-duo",
      ew = "slab",
      Gw = "slab-press",
      Fw = "thumbprint",
      Zw = "utility",
      Xw = "utility-duo",
      Bw = "utility-fill",
      Lw = "whiteboard",
      gw = [aw, Aw, jw, hw, qw, uw, rw, lw, kw, Qw, Rw, zw, ew, Gw, Fw, Zw, Xw, Bw, Lw],
      wd = (vw(vw(vw(vw(vw(vw(vw(vw(vw(vw(Vw = {}, aw, "Classic"), Aw, "Duotone"), jw, "Sharp"), hw, "Sharp Duotone"), qw, "Chisel"), uw, "Etch"), rw, "Graphite"), lw, "Jelly"), kw, "Jelly Duo"), Qw, "Jelly Fill"), vw(vw(vw(vw(vw(vw(vw(vw(vw(Vw, Rw, "Notdog"), zw, "Notdog Duo"), ew, "Slab"), Gw, "Slab Press"), Fw, "Thumbprint"), Zw, "Utility"), Xw, "Utility Duo"), Bw, "Utility Fill"), Lw, "Whiteboard"), new Map([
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
      dd = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      xd = {
        fak: "kit",
        "fa-kit": "kit"
      },
      sd = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Kd = (vw(vw({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      od = {
        "kit-duotone": "fakd"
      },
      vd = "duotone-group",
      Od = "swap-opacity",
      Wd = "primary",
      Sd = "secondary",
      Cd = (vw(vw(vw(vw(vw(vw(vw(vw(vw(vw(Iw = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), vw(vw(vw(vw(vw(vw(vw(vw(vw(Iw, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), vw(vw({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Hd = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      bd = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      md = bd.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Dd = [].concat(Cw(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", vd, Od, Wd, Sd]).concat(bd.map((function(ww) {
        return "".concat(ww, "x")
      }))).concat(md.map((function(ww) {
        return "w-".concat(ww)
      }))),
      Yd = "___FONT_AWESOME___",
      td = "svg-inline--fa",
      cd = "data-fa-i2svg",
      Md = "data-fa-pseudo-element",
      nd = "data-prefix",
      Vd = "data-icon",
      Id = "fontawesome-i2svg",
      Nd = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Pd = ["::before", "::after", ":before", ":after"],
      yd = function() {
        try {
          return !0
        } catch (ww) {
          return !1
        }
      }();

    function Ed(ww) {
      return new Proxy(ww, {
        get: function(ww, dw) {
          return dw in ww ? ww[dw] : ww[aw]
        }
      })
    }
    var fd = Ww({}, Uw);
    fd[aw] = Ww(Ww(Ww(Ww({}, {
      "fa-duotone": "duotone"
    }), Uw[aw]), xd), sd);
    var Jd = Ed(fd),
      pd = Ww({}, {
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
    pd[aw] = Ww(Ww(Ww(Ww({}, {
      duotone: "fad"
    }), pd[aw]), Kd), od);
    var Td = Ed(pd),
      Ud = Ww({}, Cd);
    Ud[aw] = Ww(Ww({}, Ud[aw]), {
      fak: "fa-kit"
    });
    var Ad = Ed(Ud),
      jd = Ww({}, {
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
    jd[aw] = Ww(Ww({}, jd[aw]), {
      "fa-kit": "fak"
    });
    Ed(jd);
    var hd = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      qd = "fa-layers-text",
      ud = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      rd = (Ed(Ww({}, {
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
      ld = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      kd = [].concat(Cw(["kit"]), Cw(Dd)),
      Qd = yw.FontAwesomeConfig || {};
    if (Ew && "function" === typeof Ew.querySelector) {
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
      ].forEach((function(ww) {
        var dw = Sw(ww, 2),
          xw = dw[0],
          sw = dw[1],
          Kw = function(ww) {
            return "" === ww || "false" !== ww && ("true" === ww || ww)
          }(function(ww) {
            var dw = Ew.querySelector("script[" + ww + "]");
            if (dw) return dw.getAttribute(ww)
          }(xw));
        void 0 !== Kw && null !== Kw && (Qd[sw] = Kw)
      }))
    }
    var Rd = {
      styleDefault: "solid",
      familyDefault: aw,
      cssPrefix: "fa",
      replacementClass: td,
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
    Qd.familyPrefix && (Qd.cssPrefix = Qd.familyPrefix);
    var zd = Ww(Ww({}, Rd), Qd);
    zd.autoReplaceSvg || (zd.observeMutations = !1);
    var ed = {};
    Object.keys(Rd).forEach((function(ww) {
      Object.defineProperty(ed, ww, {
        enumerable: !0,
        set: function(dw) {
          zd[ww] = dw, Gd.forEach((function(ww) {
            return ww(ed)
          }))
        },
        get: function() {
          return zd[ww]
        }
      })
    })), Object.defineProperty(ed, "familyPrefix", {
      enumerable: !0,
      set: function(ww) {
        zd.cssPrefix = ww, Gd.forEach((function(ww) {
          return ww(ed)
        }))
      },
      get: function() {
        return zd.cssPrefix
      }
    }), yw.FontAwesomeConfig = ed;
    var Gd = [];
    var Fd = 16,
      Zd = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Xd() {
      for (var ww = 12, dw = ""; ww-- > 0;) dw += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return dw
    }

    function Bd(ww) {
      for (var dw = [], xw = (ww || []).length >>> 0; xw--;) dw[xw] = ww[xw];
      return dw
    }

    function Ld(ww) {
      return ww.classList ? Bd(ww.classList) : (ww.getAttribute("class") || "").split(" ").filter((function(ww) {
        return ww
      }))
    }

    function gd(ww) {
      return "".concat(ww).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function wx(ww) {
      return Object.keys(ww || {}).reduce((function(dw, xw) {
        return dw + "".concat(xw, ": ").concat(ww[xw].trim(), ";")
      }), "")
    }

    function dx(ww) {
      return ww.size !== Zd.size || ww.x !== Zd.x || ww.y !== Zd.y || ww.rotate !== Zd.rotate || ww.flipX || ww.flipY
    }

    function xx() {
      var ww = "fa",
        dw = td,
        xw = ed.cssPrefix,
        sw = ed.replacementClass,
        Kw = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (xw !== ww || sw !== dw) {
        var ow = new RegExp("\\.".concat(ww, "\\-"), "g"),
          vw = new RegExp("\\--".concat(ww, "\\-"), "g"),
          Ow = new RegExp("\\.".concat(dw), "g");
        Kw = Kw.replace(ow, ".".concat(xw, "-")).replace(vw, "--".concat(xw, "-")).replace(Ow, ".".concat(sw))
      }
      return Kw
    }
    var sx = !1;

    function Kx() {
      ed.autoAddCss && !sx && (! function(ww) {
        if (ww && pw) {
          var dw = Ew.createElement("style");
          dw.setAttribute("type", "text/css"), dw.innerHTML = ww;
          for (var xw = Ew.head.childNodes, sw = null, Kw = xw.length - 1; Kw > -1; Kw--) {
            var ow = xw[Kw],
              vw = (ow.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(vw) > -1 && (sw = ow)
          }
          Ew.head.insertBefore(dw, sw)
        }
      }(xx()), sx = !0)
    }
    var ox = {
        mixout: function() {
          return {
            dom: {
              css: xx,
              insertCss: Kx
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Kx()
            },
            beforeI2svg: function() {
              Kx()
            }
          }
        }
      },
      vx = yw || {};
    vx[Yd] || (vx[Yd] = {}), vx[Yd].styles || (vx[Yd].styles = {}), vx[Yd].hooks || (vx[Yd].hooks = {}), vx[Yd].shims || (vx[Yd].shims = []);
    var Ox = vx[Yd],
      Wx = [],
      Sx = function() {
        Ew.removeEventListener("DOMContentLoaded", Sx), Cx = 1, Wx.map((function(ww) {
          return ww()
        }))
      },
      Cx = !1;

    function Hx(ww) {
      var dw = ww.tag,
        xw = ww.attributes,
        sw = void 0 === xw ? {} : xw,
        Kw = ww.children,
        ow = void 0 === Kw ? [] : Kw;
      return "string" === typeof ww ? gd(ww) : "<".concat(dw, " ").concat(function(ww) {
        return Object.keys(ww || {}).reduce((function(dw, xw) {
          return dw + "".concat(xw, '="').concat(gd(ww[xw]), '" ')
        }), "").trim()
      }(sw), ">").concat(ow.map(Hx).join(""), "</").concat(dw, ">")
    }

    function bx(ww, dw, xw) {
      if (ww && ww[dw] && ww[dw][xw]) return {
        prefix: dw,
        iconName: xw,
        icon: ww[dw][xw]
      }
    }
    pw && ((Cx = (Ew.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Ew.readyState)) || Ew.addEventListener("DOMContentLoaded", Sx));
    var mx = function(ww, dw, xw, sw) {
      var Kw, ow, vw, Ow = Object.keys(ww),
        Ww = Ow.length,
        Sw = void 0 !== sw ? function(ww, dw) {
          return function(xw, sw, Kw, ow) {
            return ww.call(dw, xw, sw, Kw, ow)
          }
        }(dw, sw) : dw;
      for (void 0 === xw ? (Kw = 1, vw = ww[Ow[0]]) : (Kw = 0, vw = xw); Kw < Ww; Kw++) vw = Sw(vw, ww[ow = Ow[Kw]], ow, ww);
      return vw
    };

    function Dx(ww) {
      return 1 !== Cw(ww).length ? null : ww.codePointAt(0).toString(16)
    }

    function Yx(ww) {
      return Object.keys(ww).reduce((function(dw, xw) {
        var sw = ww[xw];
        return !!sw.icon ? dw[sw.iconName] = sw.icon : dw[xw] = sw, dw
      }), {})
    }

    function tx(ww, dw) {
      var xw = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        sw = void 0 !== xw && xw,
        Kw = Yx(dw);
      "function" !== typeof Ox.hooks.addPack || sw ? Ox.styles[ww] = Ww(Ww({}, Ox.styles[ww] || {}), Kw) : Ox.hooks.addPack(ww, Yx(dw)), "fas" === ww && tx("fa", dw)
    }
    var cx = Ox.styles,
      Mx = Ox.shims,
      nx = Object.keys(Ad),
      Vx = nx.reduce((function(ww, dw) {
        return ww[dw] = Object.keys(Ad[dw]), ww
      }), {}),
      Ix = null,
      Nx = {},
      Px = {},
      yx = {},
      Ex = {},
      fx = {};

    function Jx(ww, dw) {
      var xw, sw = dw.split("-"),
        Kw = sw[0],
        ow = sw.slice(1).join("-");
      return Kw !== ww || "" === ow || (xw = ow, ~kd.indexOf(xw)) ? null : ow
    }
    var px, Tx = function() {
      var ww = function(ww) {
        return mx(cx, (function(dw, xw, sw) {
          return dw[sw] = mx(xw, ww, {}), dw
        }), {})
      };
      Nx = ww((function(ww, dw, xw) {
        (dw[3] && (ww[dw[3]] = xw), dw[2]) && dw[2].filter((function(ww) {
          return "number" === typeof ww
        })).forEach((function(dw) {
          ww[dw.toString(16)] = xw
        }));
        return ww
      })), Px = ww((function(ww, dw, xw) {
        (ww[xw] = xw, dw[2]) && dw[2].filter((function(ww) {
          return "string" === typeof ww
        })).forEach((function(dw) {
          ww[dw] = xw
        }));
        return ww
      })), fx = ww((function(ww, dw, xw) {
        var sw = dw[2];
        return ww[xw] = xw, sw.forEach((function(dw) {
          ww[dw] = xw
        })), ww
      }));
      var dw = "far" in cx || ed.autoFetchSvg,
        xw = mx(Mx, (function(ww, xw) {
          var sw = xw[0],
            Kw = xw[1],
            ow = xw[2];
          return "far" !== Kw || dw || (Kw = "fas"), "string" === typeof sw && (ww.names[sw] = {
            prefix: Kw,
            iconName: ow
          }), "number" === typeof sw && (ww.unicodes[sw.toString(16)] = {
            prefix: Kw,
            iconName: ow
          }), ww
        }), {
          names: {},
          unicodes: {}
        });
      yx = xw.names, Ex = xw.unicodes, Ix = jx(ed.styleDefault, {
        family: ed.familyDefault
      })
    };

    function Ux(ww, dw) {
      return (Nx[ww] || {})[dw]
    }

    function ix(ww, dw) {
      return (fx[ww] || {})[dw]
    }

    function ax(ww) {
      return yx[ww] || {
        prefix: null,
        iconName: null
      }
    }

    function Ax() {
      return Ix
    }
    px = function(ww) {
      Ix = jx(ww.styleDefault, {
        family: ed.familyDefault
      })
    }, Gd.push(px), Tx();

    function jx(ww) {
      var dw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        xw = void 0 === dw ? aw : dw,
        sw = Jd[xw][ww];
      if (xw === Aw && !ww) return "fad";
      var Kw = Td[xw][ww] || Td[xw][sw],
        ow = ww in Ox.styles ? ww : null;
      return Kw || ow || null
    }

    function hx(ww) {
      return ww.sort().filter((function(ww, dw, xw) {
        return xw.indexOf(ww) === dw
      }))
    }
    var qx = Hd.concat(dd);

    function ux(ww) {
      var dw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        xw = void 0 !== dw && dw,
        sw = null,
        Kw = hx(ww.filter((function(ww) {
          return qx.includes(ww)
        }))),
        ow = hx(ww.filter((function(ww) {
          return !qx.includes(ww)
        }))),
        vw = Sw(Kw.filter((function(ww) {
          return sw = ww, !iw.includes(ww)
        })), 1)[0],
        Ow = void 0 === vw ? null : vw,
        Cw = function(ww) {
          var dw = aw,
            xw = nx.reduce((function(ww, dw) {
              return ww[dw] = "".concat(ed.cssPrefix, "-").concat(dw), ww
            }), {});
          return gw.forEach((function(sw) {
            (ww.includes(xw[sw]) || ww.some((function(ww) {
              return Vx[sw].includes(ww)
            }))) && (dw = sw)
          })), dw
        }(Kw),
        Hw = Ww(Ww({}, function(ww) {
          var dw = [],
            xw = null;
          return ww.forEach((function(ww) {
            var sw = Jx(ed.cssPrefix, ww);
            sw ? xw = sw : ww && dw.push(ww)
          })), {
            iconName: xw,
            rest: dw
          }
        }(ow)), {}, {
          prefix: jx(Ow, {
            family: Cw
          })
        });
      return Ww(Ww(Ww({}, Hw), function(ww) {
        var dw = ww.values,
          xw = ww.family,
          sw = ww.canonical,
          Kw = ww.givenPrefix,
          ow = void 0 === Kw ? "" : Kw,
          vw = ww.styles,
          Ow = void 0 === vw ? {} : vw,
          Ww = ww.config,
          Sw = void 0 === Ww ? {} : Ww,
          Cw = xw === Aw,
          Hw = dw.includes("fa-duotone") || dw.includes("fad"),
          bw = "duotone" === Sw.familyDefault,
          mw = "fad" === sw.prefix || "fa-duotone" === sw.prefix;
        !Cw && (Hw || bw || mw) && (sw.prefix = "fad");
        (dw.includes("fa-brands") || dw.includes("fab")) && (sw.prefix = "fab");
        if (!sw.prefix && rx.includes(xw)) {
          if (Object.keys(Ow).find((function(ww) {
              return lx.includes(ww)
            })) || Sw.autoFetchSvg) {
            var Dw = wd.get(xw).defaultShortPrefixId;
            sw.prefix = Dw, sw.iconName = ix(sw.prefix, sw.iconName) || sw.iconName
          }
        }
        "fa" !== sw.prefix && "fa" !== ow || (sw.prefix = Ax() || "fas");
        return sw
      }({
        values: ww,
        family: Cw,
        styles: cx,
        config: ed,
        canonical: Hw,
        givenPrefix: sw
      })), function(ww, dw, xw) {
        var sw = xw.prefix,
          Kw = xw.iconName;
        if (ww || !sw || !Kw) return {
          prefix: sw,
          iconName: Kw
        };
        var ow = "fa" === dw ? ax(Kw) : {},
          vw = ix(sw, Kw);
        Kw = ow.iconName || vw || Kw, "far" !== (sw = ow.prefix || sw) || cx.far || !cx.fas || ed.autoFetchSvg || (sw = "fas");
        return {
          prefix: sw,
          iconName: Kw
        }
      }(xw, sw, Hw))
    }
    var rx = gw.filter((function(ww) {
        return ww !== aw || ww !== Aw
      })),
      lx = Object.keys(Cd).filter((function(ww) {
        return ww !== aw
      })).map((function(ww) {
        return Object.keys(Cd[ww])
      })).flat();
    var kx = function() {
        return function(ww, dw, xw) {
          return dw && Kw(ww.prototype, dw), xw && Kw(ww, xw), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), ww
        }((function ww() {
          ! function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, ww), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ww = this, dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
            var Kw = xw.reduce(this._pullDefinitions, {});
            Object.keys(Kw).forEach((function(dw) {
              ww.definitions[dw] = Ww(Ww({}, ww.definitions[dw] || {}), Kw[dw]), tx(dw, Kw[dw]);
              var xw = Ad[aw][dw];
              xw && tx(xw, Kw[dw]), Tx()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ww, dw) {
            var xw = dw.prefix && dw.iconName && dw.icon ? {
              0: dw
            } : dw;
            return Object.keys(xw).map((function(dw) {
              var sw = xw[dw],
                Kw = sw.prefix,
                ow = sw.iconName,
                vw = sw.icon,
                Ow = vw[2];
              ww[Kw] || (ww[Kw] = {}), Ow.length > 0 && Ow.forEach((function(dw) {
                "string" === typeof dw && (ww[Kw][dw] = vw)
              })), ww[Kw][ow] = vw
            })), ww
          }
        }])
      }(),
      Qx = [],
      Rx = {},
      zx = {},
      ex = Object.keys(zx);

    function Gx(ww, dw) {
      for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw];
      return (Rx[ww] || []).forEach((function(ww) {
        dw = ww.apply(null, [dw].concat(sw))
      })), dw
    }

    function Fx(ww) {
      for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
      (Rx[ww] || []).forEach((function(ww) {
        ww.apply(null, xw)
      }))
    }

    function Zx() {
      var ww = arguments[0],
        dw = Array.prototype.slice.call(arguments, 1);
      return zx[ww] ? zx[ww].apply(null, dw) : void 0
    }

    function Xx(ww) {
      "fa" === ww.prefix && (ww.prefix = "fas");
      var dw = ww.iconName,
        xw = ww.prefix || Ax();
      if (dw) return dw = ix(xw, dw) || dw, bx(Bx.definitions, xw, dw) || bx(Ox.styles, xw, dw)
    }
    var Bx = new kx,
      Lx = {
        i2svg: function() {
          var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pw ? (Fx("beforeI2svg", ww), Zx("pseudoElements2svg", ww), Zx("i2svg", ww)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ww, dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xw = dw.autoReplaceSvgRoot;
          !1 === ed.autoReplaceSvg && (ed.autoReplaceSvg = !0), ed.observeMutations = !0, ww = function() {
            ws({
              autoReplaceSvgRoot: xw
            }), Fx("watch", dw)
          }, pw && (Cx ? setTimeout(ww, 0) : Wx.push(ww))
        }
      },
      gx = {
        noAuto: function() {
          ed.autoReplaceSvg = !1, ed.observeMutations = !1, Fx("noAuto")
        },
        config: ed,
        dom: Lx,
        parse: {
          icon: function(ww) {
            if (null === ww) return null;
            if ("object" === bw(ww) && ww.prefix && ww.iconName) return {
              prefix: ww.prefix,
              iconName: ix(ww.prefix, ww.iconName) || ww.iconName
            };
            if (Array.isArray(ww) && 2 === ww.length) {
              var dw = 0 === ww[1].indexOf("fa-") ? ww[1].slice(3) : ww[1],
                xw = jx(ww[0]);
              return {
                prefix: xw,
                iconName: ix(xw, dw) || dw
              }
            }
            if ("string" === typeof ww && (ww.indexOf("".concat(ed.cssPrefix, "-")) > -1 || ww.match(hd))) {
              var sw = ux(ww.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: sw.prefix || Ax(),
                iconName: ix(sw.prefix, sw.iconName) || sw.iconName
              }
            }
            if ("string" === typeof ww) {
              var Kw = Ax();
              return {
                prefix: Kw,
                iconName: ix(Kw, ww) || ww
              }
            }
          }
        },
        library: Bx,
        findIconDefinition: Xx,
        toHtml: Hx
      },
      ws = function() {
        var ww = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          dw = void 0 === ww ? Ew : ww;
        (Object.keys(Ox.styles).length > 0 || ed.autoFetchSvg) && pw && ed.autoReplaceSvg && gx.dom.i2svg({
          node: dw
        })
      };

    function ds(ww, dw) {
      return Object.defineProperty(ww, "abstract", {
        get: dw
      }), Object.defineProperty(ww, "html", {
        get: function() {
          return ww.abstract.map((function(ww) {
            return Hx(ww)
          }))
        }
      }), Object.defineProperty(ww, "node", {
        get: function() {
          if (pw) {
            var dw = Ew.createElement("div");
            return dw.innerHTML = ww.html, dw.children
          }
        }
      }), ww
    }

    function xs(ww) {
      var dw = ww.icons,
        xw = dw.main,
        sw = dw.mask,
        Kw = ww.prefix,
        ow = ww.iconName,
        vw = ww.transform,
        Ow = ww.symbol,
        Sw = ww.maskId,
        Cw = ww.extra,
        Hw = ww.watchable,
        bw = void 0 !== Hw && Hw,
        mw = sw.found ? sw : xw,
        Dw = mw.width,
        Yw = mw.height,
        tw = [ed.replacementClass, ow ? "".concat(ed.cssPrefix, "-").concat(ow) : ""].filter((function(ww) {
          return -1 === Cw.classes.indexOf(ww)
        })).filter((function(ww) {
          return "" !== ww || !!ww
        })).concat(Cw.classes).join(" "),
        Mw = {
          children: [],
          attributes: Ww(Ww({}, Cw.attributes), {}, {
            "data-prefix": Kw,
            "data-icon": ow,
            class: tw,
            role: Cw.attributes.role || "img",
            viewBox: "0 0 ".concat(Dw, " ").concat(Yw)
          })
        };
      (function(ww) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(dw) {
          return dw in ww
        }))
      })(Cw.attributes) || Cw.attributes["aria-hidden"] || (Mw.attributes["aria-hidden"] = "true"), bw && (Mw.attributes[cd] = "");
      var nw = Ww(Ww({}, Mw), {}, {
          prefix: Kw,
          iconName: ow,
          main: xw,
          mask: sw,
          maskId: Sw,
          transform: vw,
          symbol: Ow,
          styles: Ww({}, Cw.styles)
        }),
        Vw = sw.found && xw.found ? Zx("generateAbstractMask", nw) || {
          children: [],
          attributes: {}
        } : Zx("generateAbstractIcon", nw) || {
          children: [],
          attributes: {}
        },
        Iw = Vw.children,
        Nw = Vw.attributes;
      return nw.children = Iw, nw.attributes = Nw, Ow ? function(ww) {
        var dw = ww.prefix,
          xw = ww.iconName,
          sw = ww.children,
          Kw = ww.attributes,
          ow = ww.symbol,
          vw = !0 === ow ? "".concat(dw, "-").concat(ed.cssPrefix, "-").concat(xw) : ow;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Ww(Ww({}, Kw), {}, {
              id: vw
            }),
            children: sw
          }]
        }]
      }(nw) : function(ww) {
        var dw = ww.children,
          xw = ww.main,
          sw = ww.mask,
          Kw = ww.attributes,
          ow = ww.styles,
          vw = ww.transform;
        if (dx(vw) && xw.found && !sw.found) {
          var Ow = {
            x: xw.width / xw.height / 2,
            y: .5
          };
          Kw.style = wx(Ww(Ww({}, ow), {}, {
            "transform-origin": "".concat(Ow.x + vw.x / 16, "em ").concat(Ow.y + vw.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Kw,
          children: dw
        }]
      }(nw)
    }

    function ss(ww) {
      var dw = ww.content,
        xw = ww.width,
        sw = ww.height,
        Kw = ww.transform,
        ow = ww.extra,
        vw = ww.watchable,
        Ow = void 0 !== vw && vw,
        Sw = Ww(Ww({}, ow.attributes), {}, {
          class: ow.classes.join(" ")
        });
      Ow && (Sw[cd] = "");
      var Cw = Ww({}, ow.styles);
      dx(Kw) && (Cw.transform = function(ww) {
        var dw = ww.transform,
          xw = ww.width,
          sw = void 0 === xw ? 16 : xw,
          Kw = ww.height,
          ow = void 0 === Kw ? 16 : Kw,
          vw = ww.startCentered,
          Ow = void 0 !== vw && vw,
          Ww = "";
        return Ww += Ow && Tw ? "translate(".concat(dw.x / Fd - sw / 2, "em, ").concat(dw.y / Fd - ow / 2, "em) ") : Ow ? "translate(calc(-50% + ".concat(dw.x / Fd, "em), calc(-50% + ").concat(dw.y / Fd, "em)) ") : "translate(".concat(dw.x / Fd, "em, ").concat(dw.y / Fd, "em) "), Ww += "scale(".concat(dw.size / Fd * (dw.flipX ? -1 : 1), ", ").concat(dw.size / Fd * (dw.flipY ? -1 : 1), ") "), Ww + "rotate(".concat(dw.rotate, "deg) ")
      }({
        transform: Kw,
        startCentered: !0,
        width: xw,
        height: sw
      }), Cw["-webkit-transform"] = Cw.transform);
      var Hw = wx(Cw);
      Hw.length > 0 && (Sw.style = Hw);
      var bw = [];
      return bw.push({
        tag: "span",
        attributes: Sw,
        children: [dw]
      }), bw
    }
    var Ks = Ox.styles;

    function os(ww) {
      var dw = ww[0],
        xw = ww[1],
        sw = Sw(ww.slice(4), 1)[0];
      return {
        found: !0,
        width: dw,
        height: xw,
        icon: Array.isArray(sw) ? {
          tag: "g",
          attributes: {
            class: "".concat(ed.cssPrefix, "-").concat(ld.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(ed.cssPrefix, "-").concat(ld.SECONDARY),
              fill: "currentColor",
              d: sw[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(ed.cssPrefix, "-").concat(ld.PRIMARY),
              fill: "currentColor",
              d: sw[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: sw
          }
        }
      }
    }
    var vs = {
      found: !1,
      width: 512,
      height: 512
    };

    function Os(ww, dw) {
      var xw = dw;
      return "fa" === dw && null !== ed.styleDefault && (dw = Ax()), new Promise((function(sw, Kw) {
        if ("fa" === xw) {
          var ow = ax(ww) || {};
          ww = ow.iconName || ww, dw = ow.prefix || dw
        }
        if (ww && dw && Ks[dw] && Ks[dw][ww]) return sw(os(Ks[dw][ww]));
        ! function(ww, dw) {
          yd || ed.showMissingIcons || !ww || console.error('Icon with name "'.concat(ww, '" and prefix "').concat(dw, '" is missing.'))
        }(ww, dw), sw(Ww(Ww({}, vs), {}, {
          icon: ed.showMissingIcons && ww && Zx("missingIconAbstract") || {}
        }))
      }))
    }
    var Ws = function() {},
      Ss = ed.measurePerformance && Jw && Jw.mark && Jw.measure ? Jw : {
        mark: Ws,
        measure: Ws
      },
      Cs = 'FA "7.2.0"',
      Hs = function(ww) {
        Ss.mark("".concat(Cs, " ").concat(ww, " ends")), Ss.measure("".concat(Cs, " ").concat(ww), "".concat(Cs, " ").concat(ww, " begins"), "".concat(Cs, " ").concat(ww, " ends"))
      },
      bs = function(ww) {
        return Ss.mark("".concat(Cs, " ").concat(ww, " begins")),
          function() {
            return Hs(ww)
          }
      },
      ms = function() {};

    function Ds(ww) {
      return "string" === typeof(ww.getAttribute ? ww.getAttribute(cd) : null)
    }

    function Ys(ww) {
      return Ew.createElementNS("http://www.w3.org/2000/svg", ww)
    }

    function ts(ww) {
      return Ew.createElement(ww)
    }

    function cs(ww) {
      var dw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        xw = void 0 === dw ? "svg" === ww.tag ? Ys : ts : dw;
      if ("string" === typeof ww) return Ew.createTextNode(ww);
      var sw = xw(ww.tag);
      return Object.keys(ww.attributes || []).forEach((function(dw) {
        sw.setAttribute(dw, ww.attributes[dw])
      })), (ww.children || []).forEach((function(ww) {
        sw.appendChild(cs(ww, {
          ceFn: xw
        }))
      })), sw
    }
    var Ms = {
      replace: function(ww) {
        var dw = ww[0];
        if (dw.parentNode)
          if (ww[1].forEach((function(ww) {
              dw.parentNode.insertBefore(cs(ww), dw)
            })), null === dw.getAttribute(cd) && ed.keepOriginalSource) {
            var xw = Ew.createComment(function(ww) {
              var dw = " ".concat(ww.outerHTML, " ");
              return "".concat(dw, "Font Awesome fontawesome.com ")
            }(dw));
            dw.parentNode.replaceChild(xw, dw)
          } else dw.remove()
      },
      nest: function(ww) {
        var dw = ww[0],
          xw = ww[1];
        if (~Ld(dw).indexOf(ed.replacementClass)) return Ms.replace(ww);
        var sw = new RegExp("".concat(ed.cssPrefix, "-.*"));
        if (delete xw[0].attributes.id, xw[0].attributes.class) {
          var Kw = xw[0].attributes.class.split(" ").reduce((function(ww, dw) {
            return dw === ed.replacementClass || dw.match(sw) ? ww.toSvg.push(dw) : ww.toNode.push(dw), ww
          }), {
            toNode: [],
            toSvg: []
          });
          xw[0].attributes.class = Kw.toSvg.join(" "), 0 === Kw.toNode.length ? dw.removeAttribute("class") : dw.setAttribute("class", Kw.toNode.join(" "))
        }
        var ow = xw.map((function(ww) {
          return Hx(ww)
        })).join("\n");
        dw.setAttribute(cd, ""), dw.innerHTML = ow
      }
    };

    function ns(ww) {
      ww()
    }

    function Vs(ww, dw) {
      var xw = "function" === typeof dw ? dw : ms;
      if (0 === ww.length) xw();
      else {
        var sw = ns;
        "async" === ed.mutateApproach && (sw = yw.requestAnimationFrame || ns), sw((function() {
          var dw = !0 === ed.autoReplaceSvg ? Ms.replace : Ms[ed.autoReplaceSvg] || Ms.replace,
            sw = bs("mutate");
          ww.map(dw), sw(), xw()
        }))
      }
    }
    var Is = !1;

    function Ns() {
      Is = !0
    }

    function Ps() {
      Is = !1
    }
    var ys = null;

    function Es(ww) {
      if (fw && ed.observeMutations) {
        var dw = ww.treeCallback,
          xw = void 0 === dw ? ms : dw,
          sw = ww.nodeCallback,
          Kw = void 0 === sw ? ms : sw,
          ow = ww.pseudoElementsCallback,
          vw = void 0 === ow ? ms : ow,
          Ow = ww.observeMutationsRoot,
          Ww = void 0 === Ow ? Ew : Ow;
        ys = new fw((function(ww) {
          if (!Is) {
            var dw = Ax();
            Bd(ww).forEach((function(ww) {
              if ("childList" === ww.type && ww.addedNodes.length > 0 && !Ds(ww.addedNodes[0]) && (ed.searchPseudoElements && vw(ww.target), xw(ww.target)), "attributes" === ww.type && ww.target.parentNode && ed.searchPseudoElements && vw([ww.target], !0), "attributes" === ww.type && Ds(ww.target) && ~rd.indexOf(ww.attributeName))
                if ("class" === ww.attributeName && function(ww) {
                    var dw = ww.getAttribute ? ww.getAttribute(nd) : null,
                      xw = ww.getAttribute ? ww.getAttribute(Vd) : null;
                    return dw && xw
                  }(ww.target)) {
                  var sw = ux(Ld(ww.target)),
                    ow = sw.prefix,
                    Ow = sw.iconName;
                  ww.target.setAttribute(nd, ow || dw), Ow && ww.target.setAttribute(Vd, Ow)
                } else(Ww = ww.target) && Ww.classList && Ww.classList.contains && Ww.classList.contains(ed.replacementClass) && Kw(ww.target);
              var Ww
            }))
          }
        })), pw && ys.observe(Ww, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function fs(ww) {
      var dw, xw, sw = ww.getAttribute("data-prefix"),
        Kw = ww.getAttribute("data-icon"),
        ow = void 0 !== ww.innerText ? ww.innerText.trim() : "",
        vw = ux(Ld(ww));
      return vw.prefix || (vw.prefix = Ax()), sw && Kw && (vw.prefix = sw, vw.iconName = Kw), vw.iconName && vw.prefix || (vw.prefix && ow.length > 0 && (vw.iconName = (dw = vw.prefix, xw = ww.innerText, (Px[dw] || {})[xw] || Ux(vw.prefix, Dx(ww.innerText)))), !vw.iconName && ed.autoFetchSvg && ww.firstChild && ww.firstChild.nodeType === Node.TEXT_NODE && (vw.iconName = ww.firstChild.data)), vw
    }

    function ps(ww) {
      var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        xw = fs(ww),
        sw = xw.iconName,
        Kw = xw.prefix,
        ow = xw.rest,
        vw = function(ww) {
          return Bd(ww.attributes).reduce((function(ww, dw) {
            return "class" !== ww.name && "style" !== ww.name && (ww[dw.name] = dw.value), ww
          }), {})
        }(ww),
        Ow = Gx("parseNodeAttributes", {}, ww),
        Sw = dw.styleParser ? function(ww) {
          var dw = ww.getAttribute("style"),
            xw = [];
          return dw && (xw = dw.split(";").reduce((function(ww, dw) {
            var xw = dw.split(":"),
              sw = xw[0],
              Kw = xw.slice(1);
            return sw && Kw.length > 0 && (ww[sw] = Kw.join(":").trim()), ww
          }), {})), xw
        }(ww) : [];
      return Ww({
        iconName: sw,
        prefix: Kw,
        transform: Zd,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: ow,
          styles: Sw,
          attributes: vw
        }
      }, Ow)
    }
    var Ts = Ox.styles;

    function Us(ww) {
      var dw = "nest" === ed.autoReplaceSvg ? ps(ww, {
        styleParser: !1
      }) : ps(ww);
      return ~dw.extra.classes.indexOf(qd) ? Zx("generateLayersText", ww, dw) : Zx("generateSvgReplacementMutation", ww, dw)
    }

    function as(ww) {
      var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!pw) return Promise.resolve();
      var xw = Ew.documentElement.classList,
        sw = function(ww) {
          return xw.add("".concat(Id, "-").concat(ww))
        },
        Kw = function(ww) {
          return xw.remove("".concat(Id, "-").concat(ww))
        },
        ow = ed.autoFetchSvg ? [].concat(Cw(dd), Cw(Hd)) : iw.concat(Object.keys(Ts));
      ow.includes("fa") || ow.push("fa");
      var vw = [".".concat(qd, ":not([").concat(cd, "])")].concat(ow.map((function(ww) {
        return ".".concat(ww, ":not([").concat(cd, "])")
      }))).join(", ");
      if (0 === vw.length) return Promise.resolve();
      var Ow = [];
      try {
        Ow = Bd(ww.querySelectorAll(vw))
      } catch (Hw) {}
      if (!(Ow.length > 0)) return Promise.resolve();
      sw("pending"), Kw("complete");
      var Ww = bs("onTree"),
        Sw = Ow.reduce((function(ww, dw) {
          try {
            var xw = Us(dw);
            xw && ww.push(xw)
          } catch (Hw) {
            yd || "MissingIcon" === Hw.name && console.error(Hw)
          }
          return ww
        }), []);
      return new Promise((function(ww, xw) {
        Promise.all(Sw).then((function(xw) {
          Vs(xw, (function() {
            sw("active"), sw("complete"), Kw("pending"), "function" === typeof dw && dw(), Ww(), ww()
          }))
        })).catch((function(ww) {
          Ww(), xw(ww)
        }))
      }))
    }

    function As(ww) {
      var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Us(ww).then((function(ww) {
        ww && Vs([ww], dw)
      }))
    }
    var hs = function(ww) {
        var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xw = dw.transform,
          sw = void 0 === xw ? Zd : xw,
          Kw = dw.symbol,
          ow = void 0 !== Kw && Kw,
          vw = dw.mask,
          Ow = void 0 === vw ? null : vw,
          Sw = dw.maskId,
          Cw = void 0 === Sw ? null : Sw,
          Hw = dw.classes,
          bw = void 0 === Hw ? [] : Hw,
          mw = dw.attributes,
          Dw = void 0 === mw ? {} : mw,
          Yw = dw.styles,
          tw = void 0 === Yw ? {} : Yw;
        if (ww) {
          var Mw = ww.prefix,
            nw = ww.iconName,
            Vw = ww.icon;
          return ds(Ww({
            type: "icon"
          }, ww), (function() {
            return Fx("beforeDOMElementCreation", {
              iconDefinition: ww,
              params: dw
            }), xs({
              icons: {
                main: os(Vw),
                mask: Ow ? os(Ow.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Mw,
              iconName: nw,
              transform: Ww(Ww({}, Zd), sw),
              symbol: ow,
              maskId: Cw,
              extra: {
                attributes: Dw,
                styles: tw,
                classes: bw
              }
            })
          }))
        }
      },
      qs = {
        mixout: function() {
          return {
            icon: (ww = hs, function(dw) {
              var xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                sw = (dw || {}).icon ? dw : Xx(dw || {}),
                Kw = xw.mask;
              return Kw && (Kw = (Kw || {}).icon ? Kw : Xx(Kw || {})), ww(sw, Ww(Ww({}, xw), {}, {
                mask: Kw
              }))
            })
          };
          var ww
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ww) {
              return ww.treeCallback = as, ww.nodeCallback = As, ww
            }
          }
        },
        provides: function(ww) {
          ww.i2svg = function(ww) {
            var dw = ww.node,
              xw = void 0 === dw ? Ew : dw,
              sw = ww.callback;
            return as(xw, void 0 === sw ? function() {} : sw)
          }, ww.generateSvgReplacementMutation = function(ww, dw) {
            var xw = dw.iconName,
              sw = dw.prefix,
              Kw = dw.transform,
              ow = dw.symbol,
              vw = dw.mask,
              Ow = dw.maskId,
              Ww = dw.extra;
            return new Promise((function(dw, Cw) {
              Promise.all([Os(xw, sw), vw.iconName ? Os(vw.iconName, vw.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(vw) {
                var Cw = Sw(vw, 2),
                  Hw = Cw[0],
                  bw = Cw[1];
                dw([ww, xs({
                  icons: {
                    main: Hw,
                    mask: bw
                  },
                  prefix: sw,
                  iconName: xw,
                  transform: Kw,
                  symbol: ow,
                  maskId: Ow,
                  extra: Ww,
                  watchable: !0
                })])
              })).catch(Cw)
            }))
          }, ww.generateAbstractIcon = function(ww) {
            var dw, xw = ww.children,
              sw = ww.attributes,
              Kw = ww.main,
              ow = ww.transform,
              vw = wx(ww.styles);
            return vw.length > 0 && (sw.style = vw), dx(ow) && (dw = Zx("generateAbstractTransformGrouping", {
              main: Kw,
              transform: ow,
              containerWidth: Kw.width,
              iconWidth: Kw.width
            })), xw.push(dw || Kw.icon), {
              children: xw,
              attributes: sw
            }
          }
        }
      },
      us = {
        mixout: function() {
          return {
            layer: function(ww) {
              var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xw = dw.classes,
                sw = void 0 === xw ? [] : xw;
              return ds({
                type: "layer"
              }, (function() {
                Fx("beforeDOMElementCreation", {
                  assembler: ww,
                  params: dw
                });
                var xw = [];
                return ww((function(ww) {
                  Array.isArray(ww) ? ww.map((function(ww) {
                    xw = xw.concat(ww.abstract)
                  })) : xw = xw.concat(ww.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(ed.cssPrefix, "-layers")].concat(Cw(sw)).join(" ")
                  },
                  children: xw
                }]
              }))
            }
          }
        }
      },
      rs = {
        mixout: function() {
          return {
            counter: function(ww) {
              var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xw = dw.title,
                sw = void 0 === xw ? null : xw,
                Kw = dw.classes,
                ow = void 0 === Kw ? [] : Kw,
                vw = dw.attributes,
                Ow = void 0 === vw ? {} : vw,
                Sw = dw.styles,
                Hw = void 0 === Sw ? {} : Sw;
              return ds({
                type: "counter",
                content: ww
              }, (function() {
                return Fx("beforeDOMElementCreation", {
                    content: ww,
                    params: dw
                  }),
                  function(ww) {
                    var dw = ww.content,
                      xw = ww.extra,
                      sw = Ww(Ww({}, xw.attributes), {}, {
                        class: xw.classes.join(" ")
                      }),
                      Kw = wx(xw.styles);
                    Kw.length > 0 && (sw.style = Kw);
                    var ow = [];
                    return ow.push({
                      tag: "span",
                      attributes: sw,
                      children: [dw]
                    }), ow
                  }({
                    content: ww.toString(),
                    title: sw,
                    extra: {
                      attributes: Ow,
                      styles: Hw,
                      classes: ["".concat(ed.cssPrefix, "-layers-counter")].concat(Cw(ow))
                    }
                  })
              }))
            }
          }
        }
      },
      ls = {
        mixout: function() {
          return {
            text: function(ww) {
              var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xw = dw.transform,
                sw = void 0 === xw ? Zd : xw,
                Kw = dw.classes,
                ow = void 0 === Kw ? [] : Kw,
                vw = dw.attributes,
                Ow = void 0 === vw ? {} : vw,
                Sw = dw.styles,
                Hw = void 0 === Sw ? {} : Sw;
              return ds({
                type: "text",
                content: ww
              }, (function() {
                return Fx("beforeDOMElementCreation", {
                  content: ww,
                  params: dw
                }), ss({
                  content: ww,
                  transform: Ww(Ww({}, Zd), sw),
                  extra: {
                    attributes: Ow,
                    styles: Hw,
                    classes: ["".concat(ed.cssPrefix, "-layers-text")].concat(Cw(ow))
                  }
                })
              }))
            }
          }
        },
        provides: function(ww) {
          ww.generateLayersText = function(ww, dw) {
            var xw = dw.transform,
              sw = dw.extra,
              Kw = null,
              ow = null;
            if (Tw) {
              var vw = parseInt(getComputedStyle(ww).fontSize, 10),
                Ow = ww.getBoundingClientRect();
              Kw = Ow.width / vw, ow = Ow.height / vw
            }
            return Promise.resolve([ww, ss({
              content: ww.innerHTML,
              width: Kw,
              height: ow,
              transform: xw,
              extra: sw,
              watchable: !0
            })])
          }
        }
      },
      ks = new RegExp('"', "ug"),
      Qs = [1105920, 1112319],
      Rs = Ww(Ww(Ww(Ww({}, {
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
      zs = Object.keys(Rs).reduce((function(ww, dw) {
        return ww[dw.toLowerCase()] = Rs[dw], ww
      }), {}),
      es = Object.keys(zs).reduce((function(ww, dw) {
        var xw = zs[dw];
        return ww[dw] = xw[900] || Cw(Object.entries(xw))[0][1], ww
      }), {});

    function Gs(ww, dw) {
      var xw = "".concat("data-fa-pseudo-element-pending").concat(dw.replace(":", "-"));
      return new Promise((function(sw, Kw) {
        if (null !== ww.getAttribute(xw)) return sw();
        var ow = Bd(ww.children).filter((function(ww) {
            return ww.getAttribute(Md) === dw
          }))[0],
          vw = yw.getComputedStyle(ww, dw),
          Ow = vw.getPropertyValue("font-family"),
          Sw = Ow.match(ud),
          Hw = vw.getPropertyValue("font-weight"),
          bw = vw.getPropertyValue("content");
        if (ow && !Sw) return ww.removeChild(ow), sw();
        if (Sw && "none" !== bw && "" !== bw) {
          var mw = vw.getPropertyValue("content"),
            Dw = function(ww, dw) {
              var xw = ww.replace(/^['"]|['"]$/g, "").toLowerCase(),
                sw = parseInt(dw),
                Kw = isNaN(sw) ? "normal" : sw;
              return (zs[xw] || {})[Kw] || es[xw]
            }(Ow, Hw),
            Yw = function(ww) {
              return Dx(Cw(ww.replace(ks, ""))[0] || "")
            }(mw),
            tw = Sw[0].startsWith("FontAwesome"),
            Mw = function(ww) {
              var dw = ww.getPropertyValue("font-feature-settings").includes("ss01"),
                xw = ww.getPropertyValue("content").replace(ks, ""),
                sw = xw.codePointAt(0),
                Kw = sw >= Qs[0] && sw <= Qs[1],
                ow = 2 === xw.length && xw[0] === xw[1];
              return Kw || ow || dw
            }(vw),
            nw = Ux(Dw, Yw),
            Vw = nw;
          if (tw) {
            var Iw = function(ww) {
              var dw = Ex[ww],
                xw = Ux("fas", ww);
              return dw || (xw ? {
                prefix: "fas",
                iconName: xw
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Yw);
            Iw.iconName && Iw.prefix && (nw = Iw.iconName, Dw = Iw.prefix)
          }
          if (!nw || Mw || ow && ow.getAttribute(nd) === Dw && ow.getAttribute(Vd) === Vw) sw();
          else {
            ww.setAttribute(xw, Vw), ow && ww.removeChild(ow);
            var Nw = {
                iconName: null,
                prefix: null,
                transform: Zd,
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
              Pw = Nw.extra;
            Pw.attributes[Md] = dw, Os(nw, Dw).then((function(Kw) {
              var ow = xs(Ww(Ww({}, Nw), {}, {
                  icons: {
                    main: Kw,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Dw,
                  iconName: Vw,
                  extra: Pw,
                  watchable: !0
                })),
                vw = Ew.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === dw ? ww.insertBefore(vw, ww.firstChild) : ww.appendChild(vw), vw.outerHTML = ow.map((function(ww) {
                return Hx(ww)
              })).join("\n"), ww.removeAttribute(xw), sw()
            })).catch(Kw)
          }
        } else sw()
      }))
    }

    function Fs(ww) {
      return Promise.all([Gs(ww, "::before"), Gs(ww, "::after")])
    }

    function Zs(ww) {
      return ww.parentNode !== document.head && !~Nd.indexOf(ww.tagName.toUpperCase()) && !ww.getAttribute(Md) && (!ww.parentNode || "svg" !== ww.parentNode.tagName)
    }
    var Xs = function(ww) {
        return !!ww && Pd.some((function(dw) {
          return ww.includes(dw)
        }))
      },
      Bs = function(ww) {
        if (!ww) return [];
        var dw = new Set,
          xw = ww.split(/,(?![^()]*\))/).map((function(ww) {
            return ww.trim()
          }));
        xw = xw.flatMap((function(ww) {
          return ww.includes("(") ? ww : ww.split(",").map((function(ww) {
            return ww.trim()
          }))
        }));
        var sw, Kw = ow(xw);
        try {
          for (Kw.s(); !(sw = Kw.n()).done;) {
            var vw = sw.value;
            if (Xs(vw)) {
              var Ow = Pd.reduce((function(ww, dw) {
                return ww.replace(dw, "")
              }), vw);
              "" !== Ow && "*" !== Ow && dw.add(Ow)
            }
          }
        } catch (Ww) {
          Kw.e(Ww)
        } finally {
          Kw.f()
        }
        return dw
      };

    function Ls(ww) {
      if (pw) {
        var dw;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) dw = ww;
        else if (ed.searchPseudoElementsFullScan) dw = ww.querySelectorAll("*");
        else {
          var xw, sw = new Set,
            Kw = ow(document.styleSheets);
          try {
            for (Kw.s(); !(xw = Kw.n()).done;) {
              var vw = xw.value;
              try {
                var Ow, Ww = ow(vw.cssRules);
                try {
                  for (Ww.s(); !(Ow = Ww.n()).done;) {
                    var Sw, Cw = Ow.value,
                      Hw = ow(Bs(Cw.selectorText));
                    try {
                      for (Hw.s(); !(Sw = Hw.n()).done;) {
                        var bw = Sw.value;
                        sw.add(bw)
                      }
                    } catch (Dw) {
                      Hw.e(Dw)
                    } finally {
                      Hw.f()
                    }
                  }
                } catch (Dw) {
                  Ww.e(Dw)
                } finally {
                  Ww.f()
                }
              } catch (Yw) {
                ed.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(vw.href, " (").concat(Yw.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Dw) {
            Kw.e(Dw)
          } finally {
            Kw.f()
          }
          if (!sw.size) return;
          var mw = Array.from(sw).join(", ");
          try {
            dw = ww.querySelectorAll(mw)
          } catch (tw) {}
        }
        return new Promise((function(ww, xw) {
          var sw = Bd(dw).filter(Zs).map(Fs),
            Kw = bs("searchPseudoElements");
          Ns(), Promise.all(sw).then((function() {
            Kw(), Ps(), ww()
          })).catch((function() {
            Kw(), Ps(), xw()
          }))
        }))
      }
    }
    var gs = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ww) {
              return ww.pseudoElementsCallback = Ls, ww
            }
          }
        },
        provides: function(ww) {
          ww.pseudoElements2svg = function(ww) {
            var dw = ww.node,
              xw = void 0 === dw ? Ew : dw;
            ed.searchPseudoElements && Ls(xw)
          }
        }
      },
      wK = !1,
      dK = function(ww) {
        return ww.toLowerCase().split(" ").reduce((function(ww, dw) {
          var xw = dw.toLowerCase().split("-"),
            sw = xw[0],
            Kw = xw.slice(1).join("-");
          if (sw && "h" === Kw) return ww.flipX = !0, ww;
          if (sw && "v" === Kw) return ww.flipY = !0, ww;
          if (Kw = parseFloat(Kw), isNaN(Kw)) return ww;
          switch (sw) {
            case "grow":
              ww.size = ww.size + Kw;
              break;
            case "shrink":
              ww.size = ww.size - Kw;
              break;
            case "left":
              ww.x = ww.x - Kw;
              break;
            case "right":
              ww.x = ww.x + Kw;
              break;
            case "up":
              ww.y = ww.y - Kw;
              break;
            case "down":
              ww.y = ww.y + Kw;
              break;
            case "rotate":
              ww.rotate = ww.rotate + Kw
          }
          return ww
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      xK = {
        mixout: function() {
          return {
            parse: {
              transform: function(ww) {
                return dK(ww)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ww, dw) {
              var xw = dw.getAttribute("data-fa-transform");
              return xw && (ww.transform = dK(xw)), ww
            }
          }
        },
        provides: function(ww) {
          ww.generateAbstractTransformGrouping = function(ww) {
            var dw = ww.main,
              xw = ww.transform,
              sw = ww.containerWidth,
              Kw = ww.iconWidth,
              ow = {
                transform: "translate(".concat(sw / 2, " 256)")
              },
              vw = "translate(".concat(32 * xw.x, ", ").concat(32 * xw.y, ") "),
              Ow = "scale(".concat(xw.size / 16 * (xw.flipX ? -1 : 1), ", ").concat(xw.size / 16 * (xw.flipY ? -1 : 1), ") "),
              Sw = "rotate(".concat(xw.rotate, " 0 0)"),
              Cw = {
                outer: ow,
                inner: {
                  transform: "".concat(vw, " ").concat(Ow, " ").concat(Sw)
                },
                path: {
                  transform: "translate(".concat(Kw / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Ww({}, Cw.outer),
              children: [{
                tag: "g",
                attributes: Ww({}, Cw.inner),
                children: [{
                  tag: dw.icon.tag,
                  children: dw.icon.children,
                  attributes: Ww(Ww({}, dw.icon.attributes), Cw.path)
                }]
              }]
            }
          }
        }
      },
      sK = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function KK(ww) {
      var dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ww.attributes && (ww.attributes.fill || dw) && (ww.attributes.fill = "black"), ww
    }
    var oK = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ww, dw) {
              var xw = dw.getAttribute("data-fa-mask"),
                sw = xw ? ux(xw.split(" ").map((function(ww) {
                  return ww.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return sw.prefix || (sw.prefix = Ax()), ww.mask = sw, ww.maskId = dw.getAttribute("data-fa-mask-id"), ww
            }
          }
        },
        provides: function(ww) {
          ww.generateAbstractMask = function(ww) {
            var dw, xw = ww.children,
              sw = ww.attributes,
              Kw = ww.main,
              ow = ww.mask,
              vw = ww.maskId,
              Ow = ww.transform,
              Sw = Kw.width,
              Cw = Kw.icon,
              Hw = ow.width,
              bw = ow.icon,
              mw = function(ww) {
                var dw = ww.transform,
                  xw = ww.containerWidth,
                  sw = ww.iconWidth,
                  Kw = {
                    transform: "translate(".concat(xw / 2, " 256)")
                  },
                  ow = "translate(".concat(32 * dw.x, ", ").concat(32 * dw.y, ") "),
                  vw = "scale(".concat(dw.size / 16 * (dw.flipX ? -1 : 1), ", ").concat(dw.size / 16 * (dw.flipY ? -1 : 1), ") "),
                  Ow = "rotate(".concat(dw.rotate, " 0 0)");
                return {
                  outer: Kw,
                  inner: {
                    transform: "".concat(ow, " ").concat(vw, " ").concat(Ow)
                  },
                  path: {
                    transform: "translate(".concat(sw / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Ow,
                containerWidth: Hw,
                iconWidth: Sw
              }),
              Dw = {
                tag: "rect",
                attributes: Ww(Ww({}, sK), {}, {
                  fill: "white"
                })
              },
              Yw = Cw.children ? {
                children: Cw.children.map(KK)
              } : {},
              tw = {
                tag: "g",
                attributes: Ww({}, mw.inner),
                children: [KK(Ww({
                  tag: Cw.tag,
                  attributes: Ww(Ww({}, Cw.attributes), mw.path)
                }, Yw))]
              },
              Mw = {
                tag: "g",
                attributes: Ww({}, mw.outer),
                children: [tw]
              },
              nw = "mask-".concat(vw || Xd()),
              Vw = "clip-".concat(vw || Xd()),
              Iw = {
                tag: "mask",
                attributes: Ww(Ww({}, sK), {}, {
                  id: nw,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Dw, Mw]
              },
              Nw = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Vw
                  },
                  children: (dw = bw, "g" === dw.tag ? dw.children : [dw])
                }, Iw]
              };
            return xw.push(Nw, {
              tag: "rect",
              attributes: Ww({
                fill: "currentColor",
                "clip-path": "url(#".concat(Vw, ")"),
                mask: "url(#".concat(nw, ")")
              }, sK)
            }), {
              children: xw,
              attributes: sw
            }
          }
        }
      },
      vK = {
        provides: function(ww) {
          var dw = !1;
          yw.matchMedia && (dw = yw.matchMedia("(prefers-reduced-motion: reduce)").matches), ww.missingIconAbstract = function() {
            var ww = [],
              xw = {
                fill: "currentColor"
              },
              sw = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ww.push({
              tag: "path",
              attributes: Ww(Ww({}, xw), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Kw = Ww(Ww({}, sw), {}, {
                attributeName: "opacity"
              }),
              ow = {
                tag: "circle",
                attributes: Ww(Ww({}, xw), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return dw || ow.children.push({
              tag: "animate",
              attributes: Ww(Ww({}, sw), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Ww(Ww({}, Kw), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ww.push(ow), ww.push({
              tag: "path",
              attributes: Ww(Ww({}, xw), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: dw ? [] : [{
                tag: "animate",
                attributes: Ww(Ww({}, Kw), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), dw || ww.push({
              tag: "path",
              attributes: Ww(Ww({}, xw), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Ww(Ww({}, Kw), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ww
            }
          }
        }
      };
    ! function(ww, dw) {
      var xw = dw.mixoutsTo;
      Qx = ww, Rx = {}, Object.keys(zx).forEach((function(ww) {
        -1 === ex.indexOf(ww) && delete zx[ww]
      })), Qx.forEach((function(ww) {
        var dw = ww.mixout ? ww.mixout() : {};
        if (Object.keys(dw).forEach((function(ww) {
            "function" === typeof dw[ww] && (xw[ww] = dw[ww]), "object" === bw(dw[ww]) && Object.keys(dw[ww]).forEach((function(sw) {
              xw[ww] || (xw[ww] = {}), xw[ww][sw] = dw[ww][sw]
            }))
          })), ww.hooks) {
          var sw = ww.hooks();
          Object.keys(sw).forEach((function(ww) {
            Rx[ww] || (Rx[ww] = []), Rx[ww].push(sw[ww])
          }))
        }
        ww.provides && ww.provides(zx)
      }))
    }([ox, qs, us, rs, ls, gs, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Ns(), wK = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Es(Gx("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            ys && ys.disconnect()
          },
          watch: function(ww) {
            var dw = ww.observeMutationsRoot;
            wK ? Ps() : Es(Gx("mutationObserverCallbacks", {
              observeMutationsRoot: dw
            }))
          }
        }
      }
    }, xK, oK, vK, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ww, dw) {
            var xw = dw.getAttribute("data-fa-symbol"),
              sw = null !== xw && ("" === xw || xw);
            return ww.symbol = sw, ww
          }
        }
      }
    }], {
      mixoutsTo: gx
    });
    var OK = gx.noAuto,
      WK = gx.config,
      SK = gx.library,
      CK = gx.dom,
      HK = gx.parse,
      bK = gx.findIconDefinition,
      mK = gx.toHtml,
      DK = gx.icon,
      YK = gx.layer,
      tK = gx.text,
      cK = gx.counter
  },
  11173: ww => {
    ww.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);