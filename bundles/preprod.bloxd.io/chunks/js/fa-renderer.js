/*! For license information please see 6mv4m.fa-renderer.72b2bb37.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10303: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      FontAwesomeIcon: () => hE
    });
    var uE = XE(10298),
      OE = XE(8044),
      pE = XE.n(OE),
      lE = XE(86);

    function UE(EE, mE) {
      (null == mE || mE > EE.length) && (mE = EE.length);
      for (var XE = 0, uE = Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
      return uE
    }

    function DE(EE, mE, XE) {
      return (mE = function(EE) {
        var mE = function(EE, mE) {
          if ("object" != typeof EE || !EE) return EE;
          var XE = EE[Symbol.toPrimitive];
          if (void 0 !== XE) {
            var uE = XE.call(EE, mE || "default");
            if ("object" != typeof uE) return uE;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === mE ? String : Number)(EE)
        }(EE, "string");
        return "symbol" == typeof mE ? mE : mE + ""
      }(mE)) in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function qE(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function CE(EE) {
      for (var mE = 1; mE < arguments.length; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? qE(Object(XE), !0).forEach((function(mE) {
          DE(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : qE(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }

    function IE(EE, mE) {
      return function(EE) {
        if (Array.isArray(EE)) return EE
      }(EE) || function(EE, mE) {
        var XE = null == EE ? null : "undefined" != typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
        if (null != XE) {
          var uE, OE, pE, lE, UE = [],
            DE = !0,
            qE = !1;
          try {
            if (pE = (XE = XE.call(EE)).next, 0 === mE) {
              if (Object(XE) !== XE) return;
              DE = !1
            } else
              for (; !(DE = (uE = pE.call(XE)).done) && (UE.push(uE.value), UE.length !== mE); DE = !0);
          } catch (EE) {
            qE = !0, OE = EE
          } finally {
            try {
              if (!DE && null != XE.return && (lE = XE.return(), Object(lE) !== lE)) return
            } finally {
              if (qE) throw OE
            }
          }
          return UE
        }
      }(EE, mE) || ME(EE, mE) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cE(EE) {
      return function(EE) {
        if (Array.isArray(EE)) return UE(EE)
      }(EE) || function(EE) {
        if ("undefined" != typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
      }(EE) || ME(EE) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LE(EE) {
      return LE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
        return typeof EE
      } : function(EE) {
        return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
      }, LE(EE)
    }

    function ME(EE, mE) {
      if (EE) {
        if ("string" == typeof EE) return UE(EE, mE);
        var XE = {}.toString.call(EE).slice(8, -1);
        return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? UE(EE, mE) : void 0
      }
    }
    var eE;
    try {
      var AE = XE(10305);
      eE = AE.version
    } catch (zE) {
      eE = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function PE(EE) {
      var mE = EE.beat,
        XE = EE.fade,
        uE = EE.beatFade,
        OE = EE.bounce,
        pE = EE.shake,
        lE = EE.flash,
        UE = EE.spin,
        qE = EE.spinPulse,
        CE = EE.spinReverse,
        cE = EE.pulse,
        LE = EE.fixedWidth,
        ME = EE.inverse,
        AE = EE.border,
        PE = EE.listItem,
        oE = EE.flip,
        JE = EE.size,
        TE = EE.rotation,
        yE = EE.pull,
        bE = EE.swapOpacity,
        HE = EE.rotateBy,
        hE = EE.widthAuto,
        jE = function(EE, mE) {
          for (var XE = IE(EE.split("-"), 2), uE = XE[0], OE = XE[1], pE = IE(mE.split("-"), 2), lE = pE[0], UE = pE[1], DE = uE.split("."), qE = lE.split("."), CE = 0; CE < Math.max(DE.length, qE.length); CE++) {
            var cE = DE[CE] || "0",
              LE = qE[CE] || "0",
              ME = parseInt(cE, 10),
              eE = parseInt(LE, 10);
            if (ME !== eE) return ME > eE
          }
          for (var AE = 0; AE < Math.max(DE.length, qE.length); AE++) {
            var PE = DE[AE] || "0",
              oE = qE[AE] || "0";
            if (PE !== oE && PE.length !== oE.length) return PE.length < oE.length
          }
          return !(OE && !UE)
        }(eE, "7.0.0"),
        zE = DE(DE(DE(DE(DE(DE({
          "fa-beat": mE,
          "fa-fade": XE,
          "fa-beat-fade": uE,
          "fa-bounce": OE,
          "fa-shake": pE,
          "fa-flash": lE,
          "fa-spin": UE,
          "fa-spin-reverse": CE,
          "fa-spin-pulse": qE,
          "fa-pulse": cE,
          "fa-fw": LE,
          "fa-inverse": ME,
          "fa-border": AE,
          "fa-li": PE,
          "fa-flip": !0 === oE,
          "fa-flip-horizontal": "horizontal" === oE || "both" === oE,
          "fa-flip-vertical": "vertical" === oE || "both" === oE
        }, "fa-".concat(JE), "undefined" !== typeof JE && null !== JE), "fa-rotate-".concat(TE), "undefined" !== typeof TE && null !== TE && 0 !== TE), "fa-pull-".concat(yE), "undefined" !== typeof yE && null !== yE), "fa-swap-opacity", bE), "fa-rotate-by", jE && HE), "fa-width-auto", jE && hE);
      return Object.keys(zE).map((function(EE) {
        return zE[EE] ? EE : null
      })).filter((function(EE) {
        return EE
      }))
    }

    function oE(EE) {
      return mE = EE, (mE -= 0) === mE ? EE : (EE = EE.replace(/[\-_\s]+(.)?/g, (function(EE, mE) {
        return mE ? mE.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + EE.substr(1);
      var mE
    }
    var JE = ["style"];
    var TE = !1;
    try {
      TE = !0
    } catch (zE) {}

    function yE(EE) {
      return EE && "object" === LE(EE) && EE.prefix && EE.iconName && EE.icon ? EE : uE.parse.icon ? uE.parse.icon(EE) : null === EE ? null : EE && "object" === LE(EE) && EE.prefix && EE.iconName ? EE : Array.isArray(EE) && 2 === EE.length ? {
        prefix: EE[0],
        iconName: EE[1]
      } : "string" === typeof EE ? {
        prefix: "fas",
        iconName: EE
      } : void 0
    }

    function bE(EE, mE) {
      return Array.isArray(mE) && mE.length > 0 || !Array.isArray(mE) && mE ? DE({}, EE, mE) : {}
    }
    var HE = {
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
      hE = lE.forwardRef((function(EE, mE) {
        var XE = CE(CE({}, HE), EE),
          OE = XE.icon,
          pE = XE.mask,
          lE = XE.symbol,
          UE = XE.className,
          DE = XE.title,
          qE = XE.titleId,
          IE = XE.maskId,
          LE = yE(OE),
          ME = bE("classes", [].concat(cE(PE(XE)), cE((UE || "").split(" ")))),
          eE = bE("transform", "string" === typeof XE.transform ? uE.parse.transform(XE.transform) : XE.transform),
          AE = bE("mask", yE(pE)),
          oE = (0, uE.icon)(LE, CE(CE(CE(CE({}, ME), eE), AE), {}, {
            symbol: lE,
            title: DE,
            titleId: qE,
            maskId: IE
          }));
        if (!oE) return function() {
          var EE;
          !TE && console && "function" === typeof console.error && (EE = console).error.apply(EE, arguments)
        }("Could not find icon", LE), null;
        var JE = oE.abstract,
          hE = {
            ref: mE
          };
        return Object.keys(XE).forEach((function(EE) {
          HE.hasOwnProperty(EE) || (hE[EE] = XE[EE])
        })), jE(JE[0], hE)
      }));
    hE.displayName = "FontAwesomeIcon", hE.propTypes = {
      beat: pE().bool,
      border: pE().bool,
      beatFade: pE().bool,
      bounce: pE().bool,
      className: pE().string,
      fade: pE().bool,
      flash: pE().bool,
      mask: pE().oneOfType([pE().object, pE().array, pE().string]),
      maskId: pE().string,
      fixedWidth: pE().bool,
      inverse: pE().bool,
      flip: pE().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: pE().oneOfType([pE().object, pE().array, pE().string]),
      listItem: pE().bool,
      pull: pE().oneOf(["right", "left"]),
      pulse: pE().bool,
      rotation: pE().oneOf([0, 90, 180, 270]),
      rotateBy: pE().bool,
      shake: pE().bool,
      size: pE().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: pE().bool,
      spinPulse: pE().bool,
      spinReverse: pE().bool,
      symbol: pE().oneOfType([pE().bool, pE().string]),
      title: pE().string,
      titleId: pE().string,
      transform: pE().oneOfType([pE().string, pE().object]),
      swapOpacity: pE().bool,
      widthAuto: pE().bool
    };
    var jE = function EE(mE, XE) {
      var uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof XE) return XE;
      var OE = (XE.children || []).map((function(XE) {
          return EE(mE, XE)
        })),
        pE = Object.keys(XE.attributes || {}).reduce((function(EE, mE) {
          var uE = XE.attributes[mE];
          switch (mE) {
            case "class":
              EE.attrs.className = uE, delete XE.attributes.class;
              break;
            case "style":
              EE.attrs.style = uE.split(";").map((function(EE) {
                return EE.trim()
              })).filter((function(EE) {
                return EE
              })).reduce((function(EE, mE) {
                var XE, uE = mE.indexOf(":"),
                  OE = oE(mE.slice(0, uE)),
                  pE = mE.slice(uE + 1).trim();
                return OE.startsWith("webkit") ? EE[(XE = OE, XE.charAt(0).toUpperCase() + XE.slice(1))] = pE : EE[OE] = pE, EE
              }), {});
              break;
            default:
              0 === mE.indexOf("aria-") || 0 === mE.indexOf("data-") ? EE.attrs[mE.toLowerCase()] = uE : EE.attrs[oE(mE)] = uE
          }
          return EE
        }), {
          attrs: {}
        }),
        lE = uE.style,
        UE = void 0 === lE ? {} : lE,
        DE = function(EE, mE) {
          if (null == EE) return {};
          var XE, uE, OE = function(EE, mE) {
            if (null == EE) return {};
            var XE = {};
            for (var uE in EE)
              if ({}.hasOwnProperty.call(EE, uE)) {
                if (-1 !== mE.indexOf(uE)) continue;
                XE[uE] = EE[uE]
              } return XE
          }(EE, mE);
          if (Object.getOwnPropertySymbols) {
            var pE = Object.getOwnPropertySymbols(EE);
            for (uE = 0; uE < pE.length; uE++) XE = pE[uE], -1 === mE.indexOf(XE) && {}.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
          }
          return OE
        }(uE, JE);
      return pE.attrs.style = CE(CE({}, pE.attrs.style), UE), mE.apply(void 0, [XE.tag, CE(CE({}, pE.attrs), DE)].concat(cE(OE)))
    }.bind(null, lE.createElement)
  },
  8052: (EE, mE, XE) => {
    var uE = XE(8061);

    function OE() {}

    function pE() {}
    pE.resetWarningCache = OE, EE.exports = function() {
      function EE(EE, mE, XE, OE, pE, lE) {
        if (lE !== uE) {
          var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw UE.name = "Invariant Violation", UE
        }
      }

      function mE() {
        return EE
      }
      EE.isRequired = EE;
      var XE = {
        array: EE,
        bigint: EE,
        bool: EE,
        func: EE,
        number: EE,
        object: EE,
        string: EE,
        symbol: EE,
        any: EE,
        arrayOf: mE,
        element: EE,
        elementType: EE,
        instanceOf: mE,
        node: EE,
        objectOf: mE,
        oneOf: mE,
        oneOfType: mE,
        shape: mE,
        exact: mE,
        checkPropTypes: pE,
        resetWarningCache: OE
      };
      return XE.PropTypes = XE, XE
    }
  },
  8044: (EE, mE, XE) => {
    EE.exports = XE(8052)()
  },
  8061: EE => {
    EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10298: (EE, mE, XE) => {
    function uE(EE, mE) {
      (null == mE || mE > EE.length) && (mE = EE.length);
      for (var XE = 0, uE = Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
      return uE
    }

    function OE(EE, mE) {
      for (var XE = 0; XE < mE.length; XE++) {
        var uE = mE[XE];
        uE.enumerable = uE.enumerable || !1, uE.configurable = !0, "value" in uE && (uE.writable = !0), Object.defineProperty(EE, IE(uE.key), uE)
      }
    }

    function pE(EE, mE) {
      var XE = "undefined" != typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
      if (!XE) {
        if (Array.isArray(EE) || (XE = LE(EE)) || mE && EE && "number" == typeof EE.length) {
          XE && (EE = XE);
          var uE = 0,
            OE = function() {};
          return {
            s: OE,
            n: function() {
              return uE >= EE.length ? {
                done: !0
              } : {
                done: !1,
                value: EE[uE++]
              }
            },
            e: function(EE) {
              throw EE
            },
            f: OE
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var pE, lE = !0,
        UE = !1;
      return {
        s: function() {
          XE = XE.call(EE)
        },
        n: function() {
          var EE = XE.next();
          return lE = EE.done, EE
        },
        e: function(EE) {
          UE = !0, pE = EE
        },
        f: function() {
          try {
            lE || null == XE.return || XE.return()
          } finally {
            if (UE) throw pE
          }
        }
      }
    }

    function lE(EE, mE, XE) {
      return (mE = IE(mE)) in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function UE(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function DE(EE) {
      for (var mE = 1; mE < arguments.length; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? UE(Object(XE), !0).forEach((function(mE) {
          lE(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : UE(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }

    function qE(EE, mE) {
      return function(EE) {
        if (Array.isArray(EE)) return EE
      }(EE) || function(EE, mE) {
        var XE = null == EE ? null : "undefined" != typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
        if (null != XE) {
          var uE, OE, pE, lE, UE = [],
            DE = !0,
            qE = !1;
          try {
            if (pE = (XE = XE.call(EE)).next, 0 === mE) {
              if (Object(XE) !== XE) return;
              DE = !1
            } else
              for (; !(DE = (uE = pE.call(XE)).done) && (UE.push(uE.value), UE.length !== mE); DE = !0);
          } catch (EE) {
            qE = !0, OE = EE
          } finally {
            try {
              if (!DE && null != XE.return && (lE = XE.return(), Object(lE) !== lE)) return
            } finally {
              if (qE) throw OE
            }
          }
          return UE
        }
      }(EE, mE) || LE(EE, mE) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CE(EE) {
      return function(EE) {
        if (Array.isArray(EE)) return uE(EE)
      }(EE) || function(EE) {
        if ("undefined" != typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
      }(EE) || LE(EE) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IE(EE) {
      var mE = function(EE, mE) {
        if ("object" != typeof EE || !EE) return EE;
        var XE = EE[Symbol.toPrimitive];
        if (void 0 !== XE) {
          var uE = XE.call(EE, mE || "default");
          if ("object" != typeof uE) return uE;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === mE ? String : Number)(EE)
      }(EE, "string");
      return "symbol" == typeof mE ? mE : mE + ""
    }

    function cE(EE) {
      return cE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
        return typeof EE
      } : function(EE) {
        return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
      }, cE(EE)
    }

    function LE(EE, mE) {
      if (EE) {
        if ("string" == typeof EE) return uE(EE, mE);
        var XE = {}.toString.call(EE).slice(8, -1);
        return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? uE(EE, mE) : void 0
      }
    }
    XE.r(mE), XE.d(mE, {
      api: () => dX,
      config: () => uO,
      counter: () => cO,
      dom: () => pO,
      findIconDefinition: () => UO,
      icon: () => qO,
      layer: () => CO,
      library: () => OO,
      noAuto: () => XO,
      parse: () => lO,
      text: () => IO,
      toHtml: () => DO
    });
    var ME = function() {},
      eE = {},
      AE = {},
      PE = null,
      oE = {
        mark: ME,
        measure: ME
      };
    try {
      "undefined" !== typeof window && (eE = window), "undefined" !== typeof document && (AE = document), "undefined" !== typeof MutationObserver && (PE = MutationObserver), "undefined" !== typeof performance && (oE = performance)
    } catch (vE) {}
    var JE, TE, yE = (eE.navigator || {}).userAgent,
      bE = void 0 === yE ? "" : yE,
      HE = eE,
      hE = AE,
      jE = PE,
      zE = oE,
      QE = (HE.document, !!hE.documentElement && !!hE.head && "function" === typeof hE.addEventListener && "function" === typeof hE.createElement),
      SE = ~bE.indexOf("MSIE") || ~bE.indexOf("Trident/"),
      iE = {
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
      sE = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      RE = "classic",
      BE = "duotone",
      fE = "sharp",
      KE = "sharp-duotone",
      gE = "chisel",
      WE = "etch",
      xE = "graphite",
      NE = "jelly",
      FE = "jelly-duo",
      wE = "jelly-fill",
      GE = "notdog",
      vE = "notdog-duo",
      nE = "slab",
      VE = "slab-press",
      YE = "thumbprint",
      kE = "utility",
      rE = "utility-duo",
      ZE = "utility-fill",
      dE = "whiteboard",
      aE = [RE, BE, fE, KE, gE, WE, xE, NE, FE, wE, GE, vE, nE, VE, YE, kE, rE, ZE, dE],
      tE = (lE(lE(lE(lE(lE(lE(lE(lE(lE(lE(JE = {}, RE, "Classic"), BE, "Duotone"), fE, "Sharp"), KE, "Sharp Duotone"), gE, "Chisel"), WE, "Etch"), xE, "Graphite"), NE, "Jelly"), FE, "Jelly Duo"), wE, "Jelly Fill"), lE(lE(lE(lE(lE(lE(lE(lE(lE(JE, GE, "Notdog"), vE, "Notdog Duo"), nE, "Slab"), VE, "Slab Press"), YE, "Thumbprint"), kE, "Utility"), rE, "Utility Duo"), ZE, "Utility Fill"), dE, "Whiteboard"), new Map([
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
      Em = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      mm = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Xm = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      um = (lE(lE({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Om = {
        "kit-duotone": "fakd"
      },
      pm = "duotone-group",
      lm = "swap-opacity",
      Um = "primary",
      Dm = "secondary",
      qm = (lE(lE(lE(lE(lE(lE(lE(lE(lE(lE(TE = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), lE(lE(lE(lE(lE(lE(lE(lE(lE(TE, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), lE(lE({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Cm = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Im = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      cm = Im.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Lm = [].concat(CE(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", pm, lm, Um, Dm]).concat(Im.map((function(EE) {
        return "".concat(EE, "x")
      }))).concat(cm.map((function(EE) {
        return "w-".concat(EE)
      }))),
      Mm = "___FONT_AWESOME___",
      em = "svg-inline--fa",
      Am = "data-fa-i2svg",
      Pm = "data-fa-pseudo-element",
      om = "data-prefix",
      Jm = "data-icon",
      Tm = "fontawesome-i2svg",
      ym = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      bm = ["::before", "::after", ":before", ":after"],
      Hm = function() {
        try {
          return !0
        } catch (EE) {
          return !1
        }
      }();

    function hm(EE) {
      return new Proxy(EE, {
        get: function(EE, mE) {
          return mE in EE ? EE[mE] : EE[RE]
        }
      })
    }
    var jm = DE({}, iE);
    jm[RE] = DE(DE(DE(DE({}, {
      "fa-duotone": "duotone"
    }), iE[RE]), mm), Xm);
    var zm = hm(jm),
      Qm = DE({}, {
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
    Qm[RE] = DE(DE(DE(DE({}, {
      duotone: "fad"
    }), Qm[RE]), um), Om);
    var Sm = hm(Qm),
      im = DE({}, qm);
    im[RE] = DE(DE({}, im[RE]), {
      fak: "fa-kit"
    });
    var sm = hm(im),
      Rm = DE({}, {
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
    Rm[RE] = DE(DE({}, Rm[RE]), {
      "fa-kit": "fak"
    });
    hm(Rm);
    var Bm = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      fm = "fa-layers-text",
      Km = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      gm = (hm(DE({}, {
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
      Wm = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      xm = [].concat(CE(["kit"]), CE(Lm)),
      Nm = HE.FontAwesomeConfig || {};
    if (hE && "function" === typeof hE.querySelector) {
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
      ].forEach((function(EE) {
        var mE = qE(EE, 2),
          XE = mE[0],
          uE = mE[1],
          OE = function(EE) {
            return "" === EE || "false" !== EE && ("true" === EE || EE)
          }(function(EE) {
            var mE = hE.querySelector("script[" + EE + "]");
            if (mE) return mE.getAttribute(EE)
          }(XE));
        void 0 !== OE && null !== OE && (Nm[uE] = OE)
      }))
    }
    var Fm = {
      styleDefault: "solid",
      familyDefault: RE,
      cssPrefix: "fa",
      replacementClass: em,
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
    Nm.familyPrefix && (Nm.cssPrefix = Nm.familyPrefix);
    var wm = DE(DE({}, Fm), Nm);
    wm.autoReplaceSvg || (wm.observeMutations = !1);
    var Gm = {};
    Object.keys(Fm).forEach((function(EE) {
      Object.defineProperty(Gm, EE, {
        enumerable: !0,
        set: function(mE) {
          wm[EE] = mE, nm.forEach((function(EE) {
            return EE(Gm)
          }))
        },
        get: function() {
          return wm[EE]
        }
      })
    })), Object.defineProperty(Gm, "familyPrefix", {
      enumerable: !0,
      set: function(EE) {
        wm.cssPrefix = EE, nm.forEach((function(EE) {
          return EE(Gm)
        }))
      },
      get: function() {
        return wm.cssPrefix
      }
    }), HE.FontAwesomeConfig = Gm;
    var nm = [];
    var Vm = 16,
      Ym = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function km() {
      for (var EE = 12, mE = ""; EE-- > 0;) mE += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return mE
    }

    function rm(EE) {
      for (var mE = [], XE = (EE || []).length >>> 0; XE--;) mE[XE] = EE[XE];
      return mE
    }

    function Zm(EE) {
      return EE.classList ? rm(EE.classList) : (EE.getAttribute("class") || "").split(" ").filter((function(EE) {
        return EE
      }))
    }

    function dm(EE) {
      return "".concat(EE).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function am(EE) {
      return Object.keys(EE || {}).reduce((function(mE, XE) {
        return mE + "".concat(XE, ": ").concat(EE[XE].trim(), ";")
      }), "")
    }

    function tm(EE) {
      return EE.size !== Ym.size || EE.x !== Ym.x || EE.y !== Ym.y || EE.rotate !== Ym.rotate || EE.flipX || EE.flipY
    }

    function EX() {
      var EE = "fa",
        mE = em,
        XE = Gm.cssPrefix,
        uE = Gm.replacementClass,
        OE = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (XE !== EE || uE !== mE) {
        var pE = new RegExp("\\.".concat(EE, "\\-"), "g"),
          lE = new RegExp("\\--".concat(EE, "\\-"), "g"),
          UE = new RegExp("\\.".concat(mE), "g");
        OE = OE.replace(pE, ".".concat(XE, "-")).replace(lE, "--".concat(XE, "-")).replace(UE, ".".concat(uE))
      }
      return OE
    }
    var mX = !1;

    function XX() {
      Gm.autoAddCss && !mX && (! function(EE) {
        if (EE && QE) {
          var mE = hE.createElement("style");
          mE.setAttribute("type", "text/css"), mE.innerHTML = EE;
          for (var XE = hE.head.childNodes, uE = null, OE = XE.length - 1; OE > -1; OE--) {
            var pE = XE[OE],
              lE = (pE.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(lE) > -1 && (uE = pE)
          }
          hE.head.insertBefore(mE, uE)
        }
      }(EX()), mX = !0)
    }
    var uX = {
        mixout: function() {
          return {
            dom: {
              css: EX,
              insertCss: XX
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              XX()
            },
            beforeI2svg: function() {
              XX()
            }
          }
        }
      },
      OX = HE || {};
    OX[Mm] || (OX[Mm] = {}), OX[Mm].styles || (OX[Mm].styles = {}), OX[Mm].hooks || (OX[Mm].hooks = {}), OX[Mm].shims || (OX[Mm].shims = []);
    var pX = OX[Mm],
      lX = [],
      UX = function() {
        hE.removeEventListener("DOMContentLoaded", UX), DX = 1, lX.map((function(EE) {
          return EE()
        }))
      },
      DX = !1;

    function qX(EE) {
      var mE = EE.tag,
        XE = EE.attributes,
        uE = void 0 === XE ? {} : XE,
        OE = EE.children,
        pE = void 0 === OE ? [] : OE;
      return "string" === typeof EE ? dm(EE) : "<".concat(mE, " ").concat(function(EE) {
        return Object.keys(EE || {}).reduce((function(mE, XE) {
          return mE + "".concat(XE, '="').concat(dm(EE[XE]), '" ')
        }), "").trim()
      }(uE), ">").concat(pE.map(qX).join(""), "</").concat(mE, ">")
    }

    function CX(EE, mE, XE) {
      if (EE && EE[mE] && EE[mE][XE]) return {
        prefix: mE,
        iconName: XE,
        icon: EE[mE][XE]
      }
    }
    QE && ((DX = (hE.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(hE.readyState)) || hE.addEventListener("DOMContentLoaded", UX));
    var IX = function(EE, mE, XE, uE) {
      var OE, pE, lE, UE = Object.keys(EE),
        DE = UE.length,
        qE = void 0 !== uE ? function(EE, mE) {
          return function(XE, uE, OE, pE) {
            return EE.call(mE, XE, uE, OE, pE)
          }
        }(mE, uE) : mE;
      for (void 0 === XE ? (OE = 1, lE = EE[UE[0]]) : (OE = 0, lE = XE); OE < DE; OE++) lE = qE(lE, EE[pE = UE[OE]], pE, EE);
      return lE
    };

    function cX(EE) {
      return 1 !== CE(EE).length ? null : EE.codePointAt(0).toString(16)
    }

    function LX(EE) {
      return Object.keys(EE).reduce((function(mE, XE) {
        var uE = EE[XE];
        return !!uE.icon ? mE[uE.iconName] = uE.icon : mE[XE] = uE, mE
      }), {})
    }

    function MX(EE, mE) {
      var XE = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        uE = void 0 !== XE && XE,
        OE = LX(mE);
      "function" !== typeof pX.hooks.addPack || uE ? pX.styles[EE] = DE(DE({}, pX.styles[EE] || {}), OE) : pX.hooks.addPack(EE, LX(mE)), "fas" === EE && MX("fa", mE)
    }
    var eX = pX.styles,
      AX = pX.shims,
      PX = Object.keys(sm),
      oX = PX.reduce((function(EE, mE) {
        return EE[mE] = Object.keys(sm[mE]), EE
      }), {}),
      JX = null,
      TX = {},
      yX = {},
      bX = {},
      HX = {},
      hX = {};

    function jX(EE, mE) {
      var XE, uE = mE.split("-"),
        OE = uE[0],
        pE = uE.slice(1).join("-");
      return OE !== EE || "" === pE || (XE = pE, ~xm.indexOf(XE)) ? null : pE
    }
    var zX, QX = function() {
      var EE = function(EE) {
        return IX(eX, (function(mE, XE, uE) {
          return mE[uE] = IX(XE, EE, {}), mE
        }), {})
      };
      TX = EE((function(EE, mE, XE) {
        (mE[3] && (EE[mE[3]] = XE), mE[2]) && mE[2].filter((function(EE) {
          return "number" === typeof EE
        })).forEach((function(mE) {
          EE[mE.toString(16)] = XE
        }));
        return EE
      })), yX = EE((function(EE, mE, XE) {
        (EE[XE] = XE, mE[2]) && mE[2].filter((function(EE) {
          return "string" === typeof EE
        })).forEach((function(mE) {
          EE[mE] = XE
        }));
        return EE
      })), hX = EE((function(EE, mE, XE) {
        var uE = mE[2];
        return EE[XE] = XE, uE.forEach((function(mE) {
          EE[mE] = XE
        })), EE
      }));
      var mE = "far" in eX || Gm.autoFetchSvg,
        XE = IX(AX, (function(EE, XE) {
          var uE = XE[0],
            OE = XE[1],
            pE = XE[2];
          return "far" !== OE || mE || (OE = "fas"), "string" === typeof uE && (EE.names[uE] = {
            prefix: OE,
            iconName: pE
          }), "number" === typeof uE && (EE.unicodes[uE.toString(16)] = {
            prefix: OE,
            iconName: pE
          }), EE
        }), {
          names: {},
          unicodes: {}
        });
      bX = XE.names, HX = XE.unicodes, JX = BX(Gm.styleDefault, {
        family: Gm.familyDefault
      })
    };

    function SX(EE, mE) {
      return (TX[EE] || {})[mE]
    }

    function iX(EE, mE) {
      return (hX[EE] || {})[mE]
    }

    function sX(EE) {
      return bX[EE] || {
        prefix: null,
        iconName: null
      }
    }

    function RX() {
      return JX
    }
    zX = function(EE) {
      JX = BX(EE.styleDefault, {
        family: Gm.familyDefault
      })
    }, nm.push(zX), QX();

    function BX(EE) {
      var mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        XE = void 0 === mE ? RE : mE,
        uE = zm[XE][EE];
      if (XE === BE && !EE) return "fad";
      var OE = Sm[XE][EE] || Sm[XE][uE],
        pE = EE in pX.styles ? EE : null;
      return OE || pE || null
    }

    function fX(EE) {
      return EE.sort().filter((function(EE, mE, XE) {
        return XE.indexOf(EE) === mE
      }))
    }
    var KX = Cm.concat(Em);

    function gX(EE) {
      var mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        XE = void 0 !== mE && mE,
        uE = null,
        OE = fX(EE.filter((function(EE) {
          return KX.includes(EE)
        }))),
        pE = fX(EE.filter((function(EE) {
          return !KX.includes(EE)
        }))),
        lE = qE(OE.filter((function(EE) {
          return uE = EE, !sE.includes(EE)
        })), 1)[0],
        UE = void 0 === lE ? null : lE,
        CE = function(EE) {
          var mE = RE,
            XE = PX.reduce((function(EE, mE) {
              return EE[mE] = "".concat(Gm.cssPrefix, "-").concat(mE), EE
            }), {});
          return aE.forEach((function(uE) {
            (EE.includes(XE[uE]) || EE.some((function(EE) {
              return oX[uE].includes(EE)
            }))) && (mE = uE)
          })), mE
        }(OE),
        IE = DE(DE({}, function(EE) {
          var mE = [],
            XE = null;
          return EE.forEach((function(EE) {
            var uE = jX(Gm.cssPrefix, EE);
            uE ? XE = uE : EE && mE.push(EE)
          })), {
            iconName: XE,
            rest: mE
          }
        }(pE)), {}, {
          prefix: BX(UE, {
            family: CE
          })
        });
      return DE(DE(DE({}, IE), function(EE) {
        var mE = EE.values,
          XE = EE.family,
          uE = EE.canonical,
          OE = EE.givenPrefix,
          pE = void 0 === OE ? "" : OE,
          lE = EE.styles,
          UE = void 0 === lE ? {} : lE,
          DE = EE.config,
          qE = void 0 === DE ? {} : DE,
          CE = XE === BE,
          IE = mE.includes("fa-duotone") || mE.includes("fad"),
          cE = "duotone" === qE.familyDefault,
          LE = "fad" === uE.prefix || "fa-duotone" === uE.prefix;
        !CE && (IE || cE || LE) && (uE.prefix = "fad");
        (mE.includes("fa-brands") || mE.includes("fab")) && (uE.prefix = "fab");
        if (!uE.prefix && WX.includes(XE)) {
          if (Object.keys(UE).find((function(EE) {
              return xX.includes(EE)
            })) || qE.autoFetchSvg) {
            var ME = tE.get(XE).defaultShortPrefixId;
            uE.prefix = ME, uE.iconName = iX(uE.prefix, uE.iconName) || uE.iconName
          }
        }
        "fa" !== uE.prefix && "fa" !== pE || (uE.prefix = RX() || "fas");
        return uE
      }({
        values: EE,
        family: CE,
        styles: eX,
        config: Gm,
        canonical: IE,
        givenPrefix: uE
      })), function(EE, mE, XE) {
        var uE = XE.prefix,
          OE = XE.iconName;
        if (EE || !uE || !OE) return {
          prefix: uE,
          iconName: OE
        };
        var pE = "fa" === mE ? sX(OE) : {},
          lE = iX(uE, OE);
        OE = pE.iconName || lE || OE, "far" !== (uE = pE.prefix || uE) || eX.far || !eX.fas || Gm.autoFetchSvg || (uE = "fas");
        return {
          prefix: uE,
          iconName: OE
        }
      }(XE, uE, IE))
    }
    var WX = aE.filter((function(EE) {
        return EE !== RE || EE !== BE
      })),
      xX = Object.keys(qm).filter((function(EE) {
        return EE !== RE
      })).map((function(EE) {
        return Object.keys(qm[EE])
      })).flat();
    var NX = function() {
        return function(EE, mE, XE) {
          return mE && OE(EE.prototype, mE), XE && OE(EE, XE), Object.defineProperty(EE, "prototype", {
            writable: !1
          }), EE
        }((function EE() {
          ! function(EE, mE) {
            if (!(EE instanceof mE)) throw new TypeError("Cannot call a class as a function")
          }(this, EE), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var EE = this, mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
            var OE = XE.reduce(this._pullDefinitions, {});
            Object.keys(OE).forEach((function(mE) {
              EE.definitions[mE] = DE(DE({}, EE.definitions[mE] || {}), OE[mE]), MX(mE, OE[mE]);
              var XE = sm[RE][mE];
              XE && MX(XE, OE[mE]), QX()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(EE, mE) {
            var XE = mE.prefix && mE.iconName && mE.icon ? {
              0: mE
            } : mE;
            return Object.keys(XE).map((function(mE) {
              var uE = XE[mE],
                OE = uE.prefix,
                pE = uE.iconName,
                lE = uE.icon,
                UE = lE[2];
              EE[OE] || (EE[OE] = {}), UE.length > 0 && UE.forEach((function(mE) {
                "string" === typeof mE && (EE[OE][mE] = lE)
              })), EE[OE][pE] = lE
            })), EE
          }
        }])
      }(),
      FX = [],
      wX = {},
      GX = {},
      vX = Object.keys(GX);

    function nX(EE, mE) {
      for (var XE = arguments.length, uE = new Array(XE > 2 ? XE - 2 : 0), OE = 2; OE < XE; OE++) uE[OE - 2] = arguments[OE];
      return (wX[EE] || []).forEach((function(EE) {
        mE = EE.apply(null, [mE].concat(uE))
      })), mE
    }

    function VX(EE) {
      for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
      (wX[EE] || []).forEach((function(EE) {
        EE.apply(null, XE)
      }))
    }

    function YX() {
      var EE = arguments[0],
        mE = Array.prototype.slice.call(arguments, 1);
      return GX[EE] ? GX[EE].apply(null, mE) : void 0
    }

    function kX(EE) {
      "fa" === EE.prefix && (EE.prefix = "fas");
      var mE = EE.iconName,
        XE = EE.prefix || RX();
      if (mE) return mE = iX(XE, mE) || mE, CX(rX.definitions, XE, mE) || CX(pX.styles, XE, mE)
    }
    var rX = new NX,
      ZX = {
        i2svg: function() {
          var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return QE ? (VX("beforeI2svg", EE), YX("pseudoElements2svg", EE), YX("i2svg", EE)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var EE, mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XE = mE.autoReplaceSvgRoot;
          !1 === Gm.autoReplaceSvg && (Gm.autoReplaceSvg = !0), Gm.observeMutations = !0, EE = function() {
            aX({
              autoReplaceSvgRoot: XE
            }), VX("watch", mE)
          }, QE && (DX ? setTimeout(EE, 0) : lX.push(EE))
        }
      },
      dX = {
        noAuto: function() {
          Gm.autoReplaceSvg = !1, Gm.observeMutations = !1, VX("noAuto")
        },
        config: Gm,
        dom: ZX,
        parse: {
          icon: function(EE) {
            if (null === EE) return null;
            if ("object" === cE(EE) && EE.prefix && EE.iconName) return {
              prefix: EE.prefix,
              iconName: iX(EE.prefix, EE.iconName) || EE.iconName
            };
            if (Array.isArray(EE) && 2 === EE.length) {
              var mE = 0 === EE[1].indexOf("fa-") ? EE[1].slice(3) : EE[1],
                XE = BX(EE[0]);
              return {
                prefix: XE,
                iconName: iX(XE, mE) || mE
              }
            }
            if ("string" === typeof EE && (EE.indexOf("".concat(Gm.cssPrefix, "-")) > -1 || EE.match(Bm))) {
              var uE = gX(EE.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: uE.prefix || RX(),
                iconName: iX(uE.prefix, uE.iconName) || uE.iconName
              }
            }
            if ("string" === typeof EE) {
              var OE = RX();
              return {
                prefix: OE,
                iconName: iX(OE, EE) || EE
              }
            }
          }
        },
        library: rX,
        findIconDefinition: kX,
        toHtml: qX
      },
      aX = function() {
        var EE = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          mE = void 0 === EE ? hE : EE;
        (Object.keys(pX.styles).length > 0 || Gm.autoFetchSvg) && QE && Gm.autoReplaceSvg && dX.dom.i2svg({
          node: mE
        })
      };

    function tX(EE, mE) {
      return Object.defineProperty(EE, "abstract", {
        get: mE
      }), Object.defineProperty(EE, "html", {
        get: function() {
          return EE.abstract.map((function(EE) {
            return qX(EE)
          }))
        }
      }), Object.defineProperty(EE, "node", {
        get: function() {
          if (QE) {
            var mE = hE.createElement("div");
            return mE.innerHTML = EE.html, mE.children
          }
        }
      }), EE
    }

    function Eu(EE) {
      var mE = EE.icons,
        XE = mE.main,
        uE = mE.mask,
        OE = EE.prefix,
        pE = EE.iconName,
        lE = EE.transform,
        UE = EE.symbol,
        qE = EE.maskId,
        CE = EE.extra,
        IE = EE.watchable,
        cE = void 0 !== IE && IE,
        LE = uE.found ? uE : XE,
        ME = LE.width,
        eE = LE.height,
        AE = [Gm.replacementClass, pE ? "".concat(Gm.cssPrefix, "-").concat(pE) : ""].filter((function(EE) {
          return -1 === CE.classes.indexOf(EE)
        })).filter((function(EE) {
          return "" !== EE || !!EE
        })).concat(CE.classes).join(" "),
        PE = {
          children: [],
          attributes: DE(DE({}, CE.attributes), {}, {
            "data-prefix": OE,
            "data-icon": pE,
            class: AE,
            role: CE.attributes.role || "img",
            viewBox: "0 0 ".concat(ME, " ").concat(eE)
          })
        };
      (function(EE) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(mE) {
          return mE in EE
        }))
      })(CE.attributes) || CE.attributes["aria-hidden"] || (PE.attributes["aria-hidden"] = "true"), cE && (PE.attributes[Am] = "");
      var oE = DE(DE({}, PE), {}, {
          prefix: OE,
          iconName: pE,
          main: XE,
          mask: uE,
          maskId: qE,
          transform: lE,
          symbol: UE,
          styles: DE({}, CE.styles)
        }),
        JE = uE.found && XE.found ? YX("generateAbstractMask", oE) || {
          children: [],
          attributes: {}
        } : YX("generateAbstractIcon", oE) || {
          children: [],
          attributes: {}
        },
        TE = JE.children,
        yE = JE.attributes;
      return oE.children = TE, oE.attributes = yE, UE ? function(EE) {
        var mE = EE.prefix,
          XE = EE.iconName,
          uE = EE.children,
          OE = EE.attributes,
          pE = EE.symbol,
          lE = !0 === pE ? "".concat(mE, "-").concat(Gm.cssPrefix, "-").concat(XE) : pE;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: DE(DE({}, OE), {}, {
              id: lE
            }),
            children: uE
          }]
        }]
      }(oE) : function(EE) {
        var mE = EE.children,
          XE = EE.main,
          uE = EE.mask,
          OE = EE.attributes,
          pE = EE.styles,
          lE = EE.transform;
        if (tm(lE) && XE.found && !uE.found) {
          var UE = {
            x: XE.width / XE.height / 2,
            y: .5
          };
          OE.style = am(DE(DE({}, pE), {}, {
            "transform-origin": "".concat(UE.x + lE.x / 16, "em ").concat(UE.y + lE.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: OE,
          children: mE
        }]
      }(oE)
    }

    function mu(EE) {
      var mE = EE.content,
        XE = EE.width,
        uE = EE.height,
        OE = EE.transform,
        pE = EE.extra,
        lE = EE.watchable,
        UE = void 0 !== lE && lE,
        qE = DE(DE({}, pE.attributes), {}, {
          class: pE.classes.join(" ")
        });
      UE && (qE[Am] = "");
      var CE = DE({}, pE.styles);
      tm(OE) && (CE.transform = function(EE) {
        var mE = EE.transform,
          XE = EE.width,
          uE = void 0 === XE ? 16 : XE,
          OE = EE.height,
          pE = void 0 === OE ? 16 : OE,
          lE = EE.startCentered,
          UE = void 0 !== lE && lE,
          DE = "";
        return DE += UE && SE ? "translate(".concat(mE.x / Vm - uE / 2, "em, ").concat(mE.y / Vm - pE / 2, "em) ") : UE ? "translate(calc(-50% + ".concat(mE.x / Vm, "em), calc(-50% + ").concat(mE.y / Vm, "em)) ") : "translate(".concat(mE.x / Vm, "em, ").concat(mE.y / Vm, "em) "), DE += "scale(".concat(mE.size / Vm * (mE.flipX ? -1 : 1), ", ").concat(mE.size / Vm * (mE.flipY ? -1 : 1), ") "), DE + "rotate(".concat(mE.rotate, "deg) ")
      }({
        transform: OE,
        startCentered: !0,
        width: XE,
        height: uE
      }), CE["-webkit-transform"] = CE.transform);
      var IE = am(CE);
      IE.length > 0 && (qE.style = IE);
      var cE = [];
      return cE.push({
        tag: "span",
        attributes: qE,
        children: [mE]
      }), cE
    }
    var Xu = pX.styles;

    function uu(EE) {
      var mE = EE[0],
        XE = EE[1],
        uE = qE(EE.slice(4), 1)[0];
      return {
        found: !0,
        width: mE,
        height: XE,
        icon: Array.isArray(uE) ? {
          tag: "g",
          attributes: {
            class: "".concat(Gm.cssPrefix, "-").concat(Wm.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Gm.cssPrefix, "-").concat(Wm.SECONDARY),
              fill: "currentColor",
              d: uE[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Gm.cssPrefix, "-").concat(Wm.PRIMARY),
              fill: "currentColor",
              d: uE[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: uE
          }
        }
      }
    }
    var Ou = {
      found: !1,
      width: 512,
      height: 512
    };

    function pu(EE, mE) {
      var XE = mE;
      return "fa" === mE && null !== Gm.styleDefault && (mE = RX()), new Promise((function(uE, OE) {
        if ("fa" === XE) {
          var pE = sX(EE) || {};
          EE = pE.iconName || EE, mE = pE.prefix || mE
        }
        if (EE && mE && Xu[mE] && Xu[mE][EE]) return uE(uu(Xu[mE][EE]));
        ! function(EE, mE) {
          Hm || Gm.showMissingIcons || !EE || console.error('Icon with name "'.concat(EE, '" and prefix "').concat(mE, '" is missing.'))
        }(EE, mE), uE(DE(DE({}, Ou), {}, {
          icon: Gm.showMissingIcons && EE && YX("missingIconAbstract") || {}
        }))
      }))
    }
    var lu = function() {},
      Uu = Gm.measurePerformance && zE && zE.mark && zE.measure ? zE : {
        mark: lu,
        measure: lu
      },
      Du = 'FA "7.2.0"',
      qu = function(EE) {
        Uu.mark("".concat(Du, " ").concat(EE, " ends")), Uu.measure("".concat(Du, " ").concat(EE), "".concat(Du, " ").concat(EE, " begins"), "".concat(Du, " ").concat(EE, " ends"))
      },
      Cu = function(EE) {
        return Uu.mark("".concat(Du, " ").concat(EE, " begins")),
          function() {
            return qu(EE)
          }
      },
      Iu = function() {};

    function cu(EE) {
      return "string" === typeof(EE.getAttribute ? EE.getAttribute(Am) : null)
    }

    function Lu(EE) {
      return hE.createElementNS("http://www.w3.org/2000/svg", EE)
    }

    function Mu(EE) {
      return hE.createElement(EE)
    }

    function eu(EE) {
      var mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        XE = void 0 === mE ? "svg" === EE.tag ? Lu : Mu : mE;
      if ("string" === typeof EE) return hE.createTextNode(EE);
      var uE = XE(EE.tag);
      return Object.keys(EE.attributes || []).forEach((function(mE) {
        uE.setAttribute(mE, EE.attributes[mE])
      })), (EE.children || []).forEach((function(EE) {
        uE.appendChild(eu(EE, {
          ceFn: XE
        }))
      })), uE
    }
    var Au = {
      replace: function(EE) {
        var mE = EE[0];
        if (mE.parentNode)
          if (EE[1].forEach((function(EE) {
              mE.parentNode.insertBefore(eu(EE), mE)
            })), null === mE.getAttribute(Am) && Gm.keepOriginalSource) {
            var XE = hE.createComment(function(EE) {
              var mE = " ".concat(EE.outerHTML, " ");
              return "".concat(mE, "Font Awesome fontawesome.com ")
            }(mE));
            mE.parentNode.replaceChild(XE, mE)
          } else mE.remove()
      },
      nest: function(EE) {
        var mE = EE[0],
          XE = EE[1];
        if (~Zm(mE).indexOf(Gm.replacementClass)) return Au.replace(EE);
        var uE = new RegExp("".concat(Gm.cssPrefix, "-.*"));
        if (delete XE[0].attributes.id, XE[0].attributes.class) {
          var OE = XE[0].attributes.class.split(" ").reduce((function(EE, mE) {
            return mE === Gm.replacementClass || mE.match(uE) ? EE.toSvg.push(mE) : EE.toNode.push(mE), EE
          }), {
            toNode: [],
            toSvg: []
          });
          XE[0].attributes.class = OE.toSvg.join(" "), 0 === OE.toNode.length ? mE.removeAttribute("class") : mE.setAttribute("class", OE.toNode.join(" "))
        }
        var pE = XE.map((function(EE) {
          return qX(EE)
        })).join("\n");
        mE.setAttribute(Am, ""), mE.innerHTML = pE
      }
    };

    function Pu(EE) {
      EE()
    }

    function ou(EE, mE) {
      var XE = "function" === typeof mE ? mE : Iu;
      if (0 === EE.length) XE();
      else {
        var uE = Pu;
        "async" === Gm.mutateApproach && (uE = HE.requestAnimationFrame || Pu), uE((function() {
          var mE = !0 === Gm.autoReplaceSvg ? Au.replace : Au[Gm.autoReplaceSvg] || Au.replace,
            uE = Cu("mutate");
          EE.map(mE), uE(), XE()
        }))
      }
    }
    var Ju = !1;

    function Tu() {
      Ju = !0
    }

    function yu() {
      Ju = !1
    }
    var bu = null;

    function Hu(EE) {
      if (jE && Gm.observeMutations) {
        var mE = EE.treeCallback,
          XE = void 0 === mE ? Iu : mE,
          uE = EE.nodeCallback,
          OE = void 0 === uE ? Iu : uE,
          pE = EE.pseudoElementsCallback,
          lE = void 0 === pE ? Iu : pE,
          UE = EE.observeMutationsRoot,
          DE = void 0 === UE ? hE : UE;
        bu = new jE((function(EE) {
          if (!Ju) {
            var mE = RX();
            rm(EE).forEach((function(EE) {
              if ("childList" === EE.type && EE.addedNodes.length > 0 && !cu(EE.addedNodes[0]) && (Gm.searchPseudoElements && lE(EE.target), XE(EE.target)), "attributes" === EE.type && EE.target.parentNode && Gm.searchPseudoElements && lE([EE.target], !0), "attributes" === EE.type && cu(EE.target) && ~gm.indexOf(EE.attributeName))
                if ("class" === EE.attributeName && function(EE) {
                    var mE = EE.getAttribute ? EE.getAttribute(om) : null,
                      XE = EE.getAttribute ? EE.getAttribute(Jm) : null;
                    return mE && XE
                  }(EE.target)) {
                  var uE = gX(Zm(EE.target)),
                    pE = uE.prefix,
                    UE = uE.iconName;
                  EE.target.setAttribute(om, pE || mE), UE && EE.target.setAttribute(Jm, UE)
                } else(DE = EE.target) && DE.classList && DE.classList.contains && DE.classList.contains(Gm.replacementClass) && OE(EE.target);
              var DE
            }))
          }
        })), QE && bu.observe(DE, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function hu(EE) {
      var mE, XE, uE = EE.getAttribute("data-prefix"),
        OE = EE.getAttribute("data-icon"),
        pE = void 0 !== EE.innerText ? EE.innerText.trim() : "",
        lE = gX(Zm(EE));
      return lE.prefix || (lE.prefix = RX()), uE && OE && (lE.prefix = uE, lE.iconName = OE), lE.iconName && lE.prefix || (lE.prefix && pE.length > 0 && (lE.iconName = (mE = lE.prefix, XE = EE.innerText, (yX[mE] || {})[XE] || SX(lE.prefix, cX(EE.innerText)))), !lE.iconName && Gm.autoFetchSvg && EE.firstChild && EE.firstChild.nodeType === Node.TEXT_NODE && (lE.iconName = EE.firstChild.data)), lE
    }

    function ju(EE) {
      var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        XE = hu(EE),
        uE = XE.iconName,
        OE = XE.prefix,
        pE = XE.rest,
        lE = function(EE) {
          return rm(EE.attributes).reduce((function(EE, mE) {
            return "class" !== EE.name && "style" !== EE.name && (EE[mE.name] = mE.value), EE
          }), {})
        }(EE),
        UE = nX("parseNodeAttributes", {}, EE),
        qE = mE.styleParser ? function(EE) {
          var mE = EE.getAttribute("style"),
            XE = [];
          return mE && (XE = mE.split(";").reduce((function(EE, mE) {
            var XE = mE.split(":"),
              uE = XE[0],
              OE = XE.slice(1);
            return uE && OE.length > 0 && (EE[uE] = OE.join(":").trim()), EE
          }), {})), XE
        }(EE) : [];
      return DE({
        iconName: uE,
        prefix: OE,
        transform: Ym,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: pE,
          styles: qE,
          attributes: lE
        }
      }, UE)
    }
    var zu = pX.styles;

    function Qu(EE) {
      var mE = "nest" === Gm.autoReplaceSvg ? ju(EE, {
        styleParser: !1
      }) : ju(EE);
      return ~mE.extra.classes.indexOf(fm) ? YX("generateLayersText", EE, mE) : YX("generateSvgReplacementMutation", EE, mE)
    }

    function Su(EE) {
      var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!QE) return Promise.resolve();
      var XE = hE.documentElement.classList,
        uE = function(EE) {
          return XE.add("".concat(Tm, "-").concat(EE))
        },
        OE = function(EE) {
          return XE.remove("".concat(Tm, "-").concat(EE))
        },
        pE = Gm.autoFetchSvg ? [].concat(CE(Em), CE(Cm)) : sE.concat(Object.keys(zu));
      pE.includes("fa") || pE.push("fa");
      var lE = [".".concat(fm, ":not([").concat(Am, "])")].concat(pE.map((function(EE) {
        return ".".concat(EE, ":not([").concat(Am, "])")
      }))).join(", ");
      if (0 === lE.length) return Promise.resolve();
      var UE = [];
      try {
        UE = rm(EE.querySelectorAll(lE))
      } catch (IE) {}
      if (!(UE.length > 0)) return Promise.resolve();
      uE("pending"), OE("complete");
      var DE = Cu("onTree"),
        qE = UE.reduce((function(EE, mE) {
          try {
            var XE = Qu(mE);
            XE && EE.push(XE)
          } catch (IE) {
            Hm || "MissingIcon" === IE.name && console.error(IE)
          }
          return EE
        }), []);
      return new Promise((function(EE, XE) {
        Promise.all(qE).then((function(XE) {
          ou(XE, (function() {
            uE("active"), uE("complete"), OE("pending"), "function" === typeof mE && mE(), DE(), EE()
          }))
        })).catch((function(EE) {
          DE(), XE(EE)
        }))
      }))
    }

    function iu(EE) {
      var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Qu(EE).then((function(EE) {
        EE && ou([EE], mE)
      }))
    }
    var su = function(EE) {
        var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          XE = mE.transform,
          uE = void 0 === XE ? Ym : XE,
          OE = mE.symbol,
          pE = void 0 !== OE && OE,
          lE = mE.mask,
          UE = void 0 === lE ? null : lE,
          qE = mE.maskId,
          CE = void 0 === qE ? null : qE,
          IE = mE.classes,
          cE = void 0 === IE ? [] : IE,
          LE = mE.attributes,
          ME = void 0 === LE ? {} : LE,
          eE = mE.styles,
          AE = void 0 === eE ? {} : eE;
        if (EE) {
          var PE = EE.prefix,
            oE = EE.iconName,
            JE = EE.icon;
          return tX(DE({
            type: "icon"
          }, EE), (function() {
            return VX("beforeDOMElementCreation", {
              iconDefinition: EE,
              params: mE
            }), Eu({
              icons: {
                main: uu(JE),
                mask: UE ? uu(UE.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: PE,
              iconName: oE,
              transform: DE(DE({}, Ym), uE),
              symbol: pE,
              maskId: CE,
              extra: {
                attributes: ME,
                styles: AE,
                classes: cE
              }
            })
          }))
        }
      },
      Ru = {
        mixout: function() {
          return {
            icon: (EE = su, function(mE) {
              var XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                uE = (mE || {}).icon ? mE : kX(mE || {}),
                OE = XE.mask;
              return OE && (OE = (OE || {}).icon ? OE : kX(OE || {})), EE(uE, DE(DE({}, XE), {}, {
                mask: OE
              }))
            })
          };
          var EE
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(EE) {
              return EE.treeCallback = Su, EE.nodeCallback = iu, EE
            }
          }
        },
        provides: function(EE) {
          EE.i2svg = function(EE) {
            var mE = EE.node,
              XE = void 0 === mE ? hE : mE,
              uE = EE.callback;
            return Su(XE, void 0 === uE ? function() {} : uE)
          }, EE.generateSvgReplacementMutation = function(EE, mE) {
            var XE = mE.iconName,
              uE = mE.prefix,
              OE = mE.transform,
              pE = mE.symbol,
              lE = mE.mask,
              UE = mE.maskId,
              DE = mE.extra;
            return new Promise((function(mE, CE) {
              Promise.all([pu(XE, uE), lE.iconName ? pu(lE.iconName, lE.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(lE) {
                var CE = qE(lE, 2),
                  IE = CE[0],
                  cE = CE[1];
                mE([EE, Eu({
                  icons: {
                    main: IE,
                    mask: cE
                  },
                  prefix: uE,
                  iconName: XE,
                  transform: OE,
                  symbol: pE,
                  maskId: UE,
                  extra: DE,
                  watchable: !0
                })])
              })).catch(CE)
            }))
          }, EE.generateAbstractIcon = function(EE) {
            var mE, XE = EE.children,
              uE = EE.attributes,
              OE = EE.main,
              pE = EE.transform,
              lE = am(EE.styles);
            return lE.length > 0 && (uE.style = lE), tm(pE) && (mE = YX("generateAbstractTransformGrouping", {
              main: OE,
              transform: pE,
              containerWidth: OE.width,
              iconWidth: OE.width
            })), XE.push(mE || OE.icon), {
              children: XE,
              attributes: uE
            }
          }
        }
      },
      Bu = {
        mixout: function() {
          return {
            layer: function(EE) {
              var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                XE = mE.classes,
                uE = void 0 === XE ? [] : XE;
              return tX({
                type: "layer"
              }, (function() {
                VX("beforeDOMElementCreation", {
                  assembler: EE,
                  params: mE
                });
                var XE = [];
                return EE((function(EE) {
                  Array.isArray(EE) ? EE.map((function(EE) {
                    XE = XE.concat(EE.abstract)
                  })) : XE = XE.concat(EE.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Gm.cssPrefix, "-layers")].concat(CE(uE)).join(" ")
                  },
                  children: XE
                }]
              }))
            }
          }
        }
      },
      fu = {
        mixout: function() {
          return {
            counter: function(EE) {
              var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                XE = mE.title,
                uE = void 0 === XE ? null : XE,
                OE = mE.classes,
                pE = void 0 === OE ? [] : OE,
                lE = mE.attributes,
                UE = void 0 === lE ? {} : lE,
                qE = mE.styles,
                IE = void 0 === qE ? {} : qE;
              return tX({
                type: "counter",
                content: EE
              }, (function() {
                return VX("beforeDOMElementCreation", {
                    content: EE,
                    params: mE
                  }),
                  function(EE) {
                    var mE = EE.content,
                      XE = EE.extra,
                      uE = DE(DE({}, XE.attributes), {}, {
                        class: XE.classes.join(" ")
                      }),
                      OE = am(XE.styles);
                    OE.length > 0 && (uE.style = OE);
                    var pE = [];
                    return pE.push({
                      tag: "span",
                      attributes: uE,
                      children: [mE]
                    }), pE
                  }({
                    content: EE.toString(),
                    title: uE,
                    extra: {
                      attributes: UE,
                      styles: IE,
                      classes: ["".concat(Gm.cssPrefix, "-layers-counter")].concat(CE(pE))
                    }
                  })
              }))
            }
          }
        }
      },
      Ku = {
        mixout: function() {
          return {
            text: function(EE) {
              var mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                XE = mE.transform,
                uE = void 0 === XE ? Ym : XE,
                OE = mE.classes,
                pE = void 0 === OE ? [] : OE,
                lE = mE.attributes,
                UE = void 0 === lE ? {} : lE,
                qE = mE.styles,
                IE = void 0 === qE ? {} : qE;
              return tX({
                type: "text",
                content: EE
              }, (function() {
                return VX("beforeDOMElementCreation", {
                  content: EE,
                  params: mE
                }), mu({
                  content: EE,
                  transform: DE(DE({}, Ym), uE),
                  extra: {
                    attributes: UE,
                    styles: IE,
                    classes: ["".concat(Gm.cssPrefix, "-layers-text")].concat(CE(pE))
                  }
                })
              }))
            }
          }
        },
        provides: function(EE) {
          EE.generateLayersText = function(EE, mE) {
            var XE = mE.transform,
              uE = mE.extra,
              OE = null,
              pE = null;
            if (SE) {
              var lE = parseInt(getComputedStyle(EE).fontSize, 10),
                UE = EE.getBoundingClientRect();
              OE = UE.width / lE, pE = UE.height / lE
            }
            return Promise.resolve([EE, mu({
              content: EE.innerHTML,
              width: OE,
              height: pE,
              transform: XE,
              extra: uE,
              watchable: !0
            })])
          }
        }
      },
      gu = new RegExp('"', "ug"),
      Wu = [1105920, 1112319],
      xu = DE(DE(DE(DE({}, {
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
      Nu = Object.keys(xu).reduce((function(EE, mE) {
        return EE[mE.toLowerCase()] = xu[mE], EE
      }), {}),
      Fu = Object.keys(Nu).reduce((function(EE, mE) {
        var XE = Nu[mE];
        return EE[mE] = XE[900] || CE(Object.entries(XE))[0][1], EE
      }), {});

    function wu(EE, mE) {
      var XE = "".concat("data-fa-pseudo-element-pending").concat(mE.replace(":", "-"));
      return new Promise((function(uE, OE) {
        if (null !== EE.getAttribute(XE)) return uE();
        var pE = rm(EE.children).filter((function(EE) {
            return EE.getAttribute(Pm) === mE
          }))[0],
          lE = HE.getComputedStyle(EE, mE),
          UE = lE.getPropertyValue("font-family"),
          qE = UE.match(Km),
          IE = lE.getPropertyValue("font-weight"),
          cE = lE.getPropertyValue("content");
        if (pE && !qE) return EE.removeChild(pE), uE();
        if (qE && "none" !== cE && "" !== cE) {
          var LE = lE.getPropertyValue("content"),
            ME = function(EE, mE) {
              var XE = EE.replace(/^['"]|['"]$/g, "").toLowerCase(),
                uE = parseInt(mE),
                OE = isNaN(uE) ? "normal" : uE;
              return (Nu[XE] || {})[OE] || Fu[XE]
            }(UE, IE),
            eE = function(EE) {
              return cX(CE(EE.replace(gu, ""))[0] || "")
            }(LE),
            AE = qE[0].startsWith("FontAwesome"),
            PE = function(EE) {
              var mE = EE.getPropertyValue("font-feature-settings").includes("ss01"),
                XE = EE.getPropertyValue("content").replace(gu, ""),
                uE = XE.codePointAt(0),
                OE = uE >= Wu[0] && uE <= Wu[1],
                pE = 2 === XE.length && XE[0] === XE[1];
              return OE || pE || mE
            }(lE),
            oE = SX(ME, eE),
            JE = oE;
          if (AE) {
            var TE = function(EE) {
              var mE = HX[EE],
                XE = SX("fas", EE);
              return mE || (XE ? {
                prefix: "fas",
                iconName: XE
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(eE);
            TE.iconName && TE.prefix && (oE = TE.iconName, ME = TE.prefix)
          }
          if (!oE || PE || pE && pE.getAttribute(om) === ME && pE.getAttribute(Jm) === JE) uE();
          else {
            EE.setAttribute(XE, JE), pE && EE.removeChild(pE);
            var yE = {
                iconName: null,
                prefix: null,
                transform: Ym,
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
              bE = yE.extra;
            bE.attributes[Pm] = mE, pu(oE, ME).then((function(OE) {
              var pE = Eu(DE(DE({}, yE), {}, {
                  icons: {
                    main: OE,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: ME,
                  iconName: JE,
                  extra: bE,
                  watchable: !0
                })),
                lE = hE.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === mE ? EE.insertBefore(lE, EE.firstChild) : EE.appendChild(lE), lE.outerHTML = pE.map((function(EE) {
                return qX(EE)
              })).join("\n"), EE.removeAttribute(XE), uE()
            })).catch(OE)
          }
        } else uE()
      }))
    }

    function Gu(EE) {
      return Promise.all([wu(EE, "::before"), wu(EE, "::after")])
    }

    function vu(EE) {
      return EE.parentNode !== document.head && !~ym.indexOf(EE.tagName.toUpperCase()) && !EE.getAttribute(Pm) && (!EE.parentNode || "svg" !== EE.parentNode.tagName)
    }
    var nu = function(EE) {
        return !!EE && bm.some((function(mE) {
          return EE.includes(mE)
        }))
      },
      Vu = function(EE) {
        if (!EE) return [];
        var mE = new Set,
          XE = EE.split(/,(?![^()]*\))/).map((function(EE) {
            return EE.trim()
          }));
        XE = XE.flatMap((function(EE) {
          return EE.includes("(") ? EE : EE.split(",").map((function(EE) {
            return EE.trim()
          }))
        }));
        var uE, OE = pE(XE);
        try {
          for (OE.s(); !(uE = OE.n()).done;) {
            var lE = uE.value;
            if (nu(lE)) {
              var UE = bm.reduce((function(EE, mE) {
                return EE.replace(mE, "")
              }), lE);
              "" !== UE && "*" !== UE && mE.add(UE)
            }
          }
        } catch (DE) {
          OE.e(DE)
        } finally {
          OE.f()
        }
        return mE
      };

    function Yu(EE) {
      if (QE) {
        var mE;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) mE = EE;
        else if (Gm.searchPseudoElementsFullScan) mE = EE.querySelectorAll("*");
        else {
          var XE, uE = new Set,
            OE = pE(document.styleSheets);
          try {
            for (OE.s(); !(XE = OE.n()).done;) {
              var lE = XE.value;
              try {
                var UE, DE = pE(lE.cssRules);
                try {
                  for (DE.s(); !(UE = DE.n()).done;) {
                    var qE, CE = UE.value,
                      IE = pE(Vu(CE.selectorText));
                    try {
                      for (IE.s(); !(qE = IE.n()).done;) {
                        var cE = qE.value;
                        uE.add(cE)
                      }
                    } catch (ME) {
                      IE.e(ME)
                    } finally {
                      IE.f()
                    }
                  }
                } catch (ME) {
                  DE.e(ME)
                } finally {
                  DE.f()
                }
              } catch (eE) {
                Gm.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(lE.href, " (").concat(eE.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (ME) {
            OE.e(ME)
          } finally {
            OE.f()
          }
          if (!uE.size) return;
          var LE = Array.from(uE).join(", ");
          try {
            mE = EE.querySelectorAll(LE)
          } catch (AE) {}
        }
        return new Promise((function(EE, XE) {
          var uE = rm(mE).filter(vu).map(Gu),
            OE = Cu("searchPseudoElements");
          Tu(), Promise.all(uE).then((function() {
            OE(), yu(), EE()
          })).catch((function() {
            OE(), yu(), XE()
          }))
        }))
      }
    }
    var ku = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(EE) {
              return EE.pseudoElementsCallback = Yu, EE
            }
          }
        },
        provides: function(EE) {
          EE.pseudoElements2svg = function(EE) {
            var mE = EE.node,
              XE = void 0 === mE ? hE : mE;
            Gm.searchPseudoElements && Yu(XE)
          }
        }
      },
      ru = !1,
      Zu = function(EE) {
        return EE.toLowerCase().split(" ").reduce((function(EE, mE) {
          var XE = mE.toLowerCase().split("-"),
            uE = XE[0],
            OE = XE.slice(1).join("-");
          if (uE && "h" === OE) return EE.flipX = !0, EE;
          if (uE && "v" === OE) return EE.flipY = !0, EE;
          if (OE = parseFloat(OE), isNaN(OE)) return EE;
          switch (uE) {
            case "grow":
              EE.size = EE.size + OE;
              break;
            case "shrink":
              EE.size = EE.size - OE;
              break;
            case "left":
              EE.x = EE.x - OE;
              break;
            case "right":
              EE.x = EE.x + OE;
              break;
            case "up":
              EE.y = EE.y - OE;
              break;
            case "down":
              EE.y = EE.y + OE;
              break;
            case "rotate":
              EE.rotate = EE.rotate + OE
          }
          return EE
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      du = {
        mixout: function() {
          return {
            parse: {
              transform: function(EE) {
                return Zu(EE)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(EE, mE) {
              var XE = mE.getAttribute("data-fa-transform");
              return XE && (EE.transform = Zu(XE)), EE
            }
          }
        },
        provides: function(EE) {
          EE.generateAbstractTransformGrouping = function(EE) {
            var mE = EE.main,
              XE = EE.transform,
              uE = EE.containerWidth,
              OE = EE.iconWidth,
              pE = {
                transform: "translate(".concat(uE / 2, " 256)")
              },
              lE = "translate(".concat(32 * XE.x, ", ").concat(32 * XE.y, ") "),
              UE = "scale(".concat(XE.size / 16 * (XE.flipX ? -1 : 1), ", ").concat(XE.size / 16 * (XE.flipY ? -1 : 1), ") "),
              qE = "rotate(".concat(XE.rotate, " 0 0)"),
              CE = {
                outer: pE,
                inner: {
                  transform: "".concat(lE, " ").concat(UE, " ").concat(qE)
                },
                path: {
                  transform: "translate(".concat(OE / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: DE({}, CE.outer),
              children: [{
                tag: "g",
                attributes: DE({}, CE.inner),
                children: [{
                  tag: mE.icon.tag,
                  children: mE.icon.children,
                  attributes: DE(DE({}, mE.icon.attributes), CE.path)
                }]
              }]
            }
          }
        }
      },
      au = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function tu(EE) {
      var mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return EE.attributes && (EE.attributes.fill || mE) && (EE.attributes.fill = "black"), EE
    }
    var EO = {
        hooks: function() {
          return {
            parseNodeAttributes: function(EE, mE) {
              var XE = mE.getAttribute("data-fa-mask"),
                uE = XE ? gX(XE.split(" ").map((function(EE) {
                  return EE.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return uE.prefix || (uE.prefix = RX()), EE.mask = uE, EE.maskId = mE.getAttribute("data-fa-mask-id"), EE
            }
          }
        },
        provides: function(EE) {
          EE.generateAbstractMask = function(EE) {
            var mE, XE = EE.children,
              uE = EE.attributes,
              OE = EE.main,
              pE = EE.mask,
              lE = EE.maskId,
              UE = EE.transform,
              qE = OE.width,
              CE = OE.icon,
              IE = pE.width,
              cE = pE.icon,
              LE = function(EE) {
                var mE = EE.transform,
                  XE = EE.containerWidth,
                  uE = EE.iconWidth,
                  OE = {
                    transform: "translate(".concat(XE / 2, " 256)")
                  },
                  pE = "translate(".concat(32 * mE.x, ", ").concat(32 * mE.y, ") "),
                  lE = "scale(".concat(mE.size / 16 * (mE.flipX ? -1 : 1), ", ").concat(mE.size / 16 * (mE.flipY ? -1 : 1), ") "),
                  UE = "rotate(".concat(mE.rotate, " 0 0)");
                return {
                  outer: OE,
                  inner: {
                    transform: "".concat(pE, " ").concat(lE, " ").concat(UE)
                  },
                  path: {
                    transform: "translate(".concat(uE / 2 * -1, " -256)")
                  }
                }
              }({
                transform: UE,
                containerWidth: IE,
                iconWidth: qE
              }),
              ME = {
                tag: "rect",
                attributes: DE(DE({}, au), {}, {
                  fill: "white"
                })
              },
              eE = CE.children ? {
                children: CE.children.map(tu)
              } : {},
              AE = {
                tag: "g",
                attributes: DE({}, LE.inner),
                children: [tu(DE({
                  tag: CE.tag,
                  attributes: DE(DE({}, CE.attributes), LE.path)
                }, eE))]
              },
              PE = {
                tag: "g",
                attributes: DE({}, LE.outer),
                children: [AE]
              },
              oE = "mask-".concat(lE || km()),
              JE = "clip-".concat(lE || km()),
              TE = {
                tag: "mask",
                attributes: DE(DE({}, au), {}, {
                  id: oE,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [ME, PE]
              },
              yE = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: JE
                  },
                  children: (mE = cE, "g" === mE.tag ? mE.children : [mE])
                }, TE]
              };
            return XE.push(yE, {
              tag: "rect",
              attributes: DE({
                fill: "currentColor",
                "clip-path": "url(#".concat(JE, ")"),
                mask: "url(#".concat(oE, ")")
              }, au)
            }), {
              children: XE,
              attributes: uE
            }
          }
        }
      },
      mO = {
        provides: function(EE) {
          var mE = !1;
          HE.matchMedia && (mE = HE.matchMedia("(prefers-reduced-motion: reduce)").matches), EE.missingIconAbstract = function() {
            var EE = [],
              XE = {
                fill: "currentColor"
              },
              uE = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            EE.push({
              tag: "path",
              attributes: DE(DE({}, XE), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var OE = DE(DE({}, uE), {}, {
                attributeName: "opacity"
              }),
              pE = {
                tag: "circle",
                attributes: DE(DE({}, XE), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return mE || pE.children.push({
              tag: "animate",
              attributes: DE(DE({}, uE), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: DE(DE({}, OE), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), EE.push(pE), EE.push({
              tag: "path",
              attributes: DE(DE({}, XE), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: mE ? [] : [{
                tag: "animate",
                attributes: DE(DE({}, OE), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), mE || EE.push({
              tag: "path",
              attributes: DE(DE({}, XE), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: DE(DE({}, OE), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: EE
            }
          }
        }
      };
    ! function(EE, mE) {
      var XE = mE.mixoutsTo;
      FX = EE, wX = {}, Object.keys(GX).forEach((function(EE) {
        -1 === vX.indexOf(EE) && delete GX[EE]
      })), FX.forEach((function(EE) {
        var mE = EE.mixout ? EE.mixout() : {};
        if (Object.keys(mE).forEach((function(EE) {
            "function" === typeof mE[EE] && (XE[EE] = mE[EE]), "object" === cE(mE[EE]) && Object.keys(mE[EE]).forEach((function(uE) {
              XE[EE] || (XE[EE] = {}), XE[EE][uE] = mE[EE][uE]
            }))
          })), EE.hooks) {
          var uE = EE.hooks();
          Object.keys(uE).forEach((function(EE) {
            wX[EE] || (wX[EE] = []), wX[EE].push(uE[EE])
          }))
        }
        EE.provides && EE.provides(GX)
      }))
    }([uX, Ru, Bu, fu, Ku, ku, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Tu(), ru = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Hu(nX("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            bu && bu.disconnect()
          },
          watch: function(EE) {
            var mE = EE.observeMutationsRoot;
            ru ? yu() : Hu(nX("mutationObserverCallbacks", {
              observeMutationsRoot: mE
            }))
          }
        }
      }
    }, du, EO, mO, {
      hooks: function() {
        return {
          parseNodeAttributes: function(EE, mE) {
            var XE = mE.getAttribute("data-fa-symbol"),
              uE = null !== XE && ("" === XE || XE);
            return EE.symbol = uE, EE
          }
        }
      }
    }], {
      mixoutsTo: dX
    });
    var XO = dX.noAuto,
      uO = dX.config,
      OO = dX.library,
      pO = dX.dom,
      lO = dX.parse,
      UO = dX.findIconDefinition,
      DO = dX.toHtml,
      qO = dX.icon,
      CO = dX.layer,
      IO = dX.text,
      cO = dX.counter
  },
  10305: EE => {
    EE.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);