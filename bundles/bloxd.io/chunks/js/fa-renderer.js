/*! For license information please see teh2lt.fa-renderer.4291b4ab.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10571: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      FontAwesomeIcon: () => AV
    });
    var kV = FV(10565),
      iV = FV(8078),
      lV = FV.n(iV),
      fV = FV(76);

    function KV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function yV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != typeof VV || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != typeof kV) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == typeof GV ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function IV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function dV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? IV(Object(FV), !0).forEach((function(GV) {
          yV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : IV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function XV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || jV(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return KV(VV)
      }(VV) || function(VV) {
        if ("undefined" != typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || jV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LV(VV) {
      return LV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, LV(VV)
    }

    function jV(VV, GV) {
      if (VV) {
        if ("string" == typeof VV) return KV(VV, GV);
        var FV = {}.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? KV(VV, GV) : void 0
      }
    }
    var RV;
    try {
      var eV = FV(10573);
      RV = eV.version
    } catch (cV) {
      RV = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function gV(VV) {
      var GV = VV.beat,
        FV = VV.fade,
        kV = VV.beatFade,
        iV = VV.bounce,
        lV = VV.shake,
        fV = VV.flash,
        KV = VV.spin,
        IV = VV.spinPulse,
        dV = VV.spinReverse,
        MV = VV.pulse,
        LV = VV.fixedWidth,
        jV = VV.inverse,
        eV = VV.border,
        gV = VV.listItem,
        YV = VV.flip,
        wV = VV.size,
        oV = VV.rotation,
        OV = VV.pull,
        tV = VV.swapOpacity,
        qV = VV.rotateBy,
        AV = VV.widthAuto,
        TV = function(VV, GV) {
          for (var FV = XV(VV.split("-"), 2), kV = FV[0], iV = FV[1], lV = XV(GV.split("-"), 2), fV = lV[0], KV = lV[1], yV = kV.split("."), IV = fV.split("."), dV = 0; dV < Math.max(yV.length, IV.length); dV++) {
            var MV = yV[dV] || "0",
              LV = IV[dV] || "0",
              jV = parseInt(MV, 10),
              RV = parseInt(LV, 10);
            if (jV !== RV) return jV > RV
          }
          for (var eV = 0; eV < Math.max(yV.length, IV.length); eV++) {
            var gV = yV[eV] || "0",
              YV = IV[eV] || "0";
            if (gV !== YV && gV.length !== YV.length) return gV.length < YV.length
          }
          return !(iV && !KV)
        }(RV, "7.0.0"),
        cV = yV(yV(yV(yV(yV(yV({
          "fa-beat": GV,
          "fa-fade": FV,
          "fa-beat-fade": kV,
          "fa-bounce": iV,
          "fa-shake": lV,
          "fa-flash": fV,
          "fa-spin": KV,
          "fa-spin-reverse": dV,
          "fa-spin-pulse": IV,
          "fa-pulse": MV,
          "fa-fw": LV,
          "fa-inverse": jV,
          "fa-border": eV,
          "fa-li": gV,
          "fa-flip": !0 === YV,
          "fa-flip-horizontal": "horizontal" === YV || "both" === YV,
          "fa-flip-vertical": "vertical" === YV || "both" === YV
        }, "fa-".concat(wV), "undefined" !== typeof wV && null !== wV), "fa-rotate-".concat(oV), "undefined" !== typeof oV && null !== oV && 0 !== oV), "fa-pull-".concat(OV), "undefined" !== typeof OV && null !== OV), "fa-swap-opacity", tV), "fa-rotate-by", TV && qV), "fa-width-auto", TV && AV);
      return Object.keys(cV).map((function(VV) {
        return cV[VV] ? VV : null
      })).filter((function(VV) {
        return VV
      }))
    }

    function YV(VV) {
      return GV = VV, (GV -= 0) === GV ? VV : (VV = VV.replace(/[\-_\s]+(.)?/g, (function(VV, GV) {
        return GV ? GV.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + VV.substr(1);
      var GV
    }
    var wV = ["style"];
    var oV = !1;
    try {
      oV = !0
    } catch (cV) {}

    function OV(VV) {
      return VV && "object" === LV(VV) && VV.prefix && VV.iconName && VV.icon ? VV : kV.parse.icon ? kV.parse.icon(VV) : null === VV ? null : VV && "object" === LV(VV) && VV.prefix && VV.iconName ? VV : Array.isArray(VV) && 2 === VV.length ? {
        prefix: VV[0],
        iconName: VV[1]
      } : "string" === typeof VV ? {
        prefix: "fas",
        iconName: VV
      } : void 0
    }

    function tV(VV, GV) {
      return Array.isArray(GV) && GV.length > 0 || !Array.isArray(GV) && GV ? yV({}, VV, GV) : {}
    }
    var qV = {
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
      AV = fV.forwardRef((function(VV, GV) {
        var FV = dV(dV({}, qV), VV),
          iV = FV.icon,
          lV = FV.mask,
          fV = FV.symbol,
          KV = FV.className,
          yV = FV.title,
          IV = FV.titleId,
          XV = FV.maskId,
          LV = OV(iV),
          jV = tV("classes", [].concat(MV(gV(FV)), MV((KV || "").split(" ")))),
          RV = tV("transform", "string" === typeof FV.transform ? kV.parse.transform(FV.transform) : FV.transform),
          eV = tV("mask", OV(lV)),
          YV = (0, kV.icon)(LV, dV(dV(dV(dV({}, jV), RV), eV), {}, {
            symbol: fV,
            title: yV,
            titleId: IV,
            maskId: XV
          }));
        if (!YV) return function() {
          var VV;
          !oV && console && "function" === typeof console.error && (VV = console).error.apply(VV, arguments)
        }("Could not find icon", LV), null;
        var wV = YV.abstract,
          AV = {
            ref: GV
          };
        return Object.keys(FV).forEach((function(VV) {
          qV.hasOwnProperty(VV) || (AV[VV] = FV[VV])
        })), TV(wV[0], AV)
      }));
    AV.displayName = "FontAwesomeIcon", AV.propTypes = {
      beat: lV().bool,
      border: lV().bool,
      beatFade: lV().bool,
      bounce: lV().bool,
      className: lV().string,
      fade: lV().bool,
      flash: lV().bool,
      mask: lV().oneOfType([lV().object, lV().array, lV().string]),
      maskId: lV().string,
      fixedWidth: lV().bool,
      inverse: lV().bool,
      flip: lV().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: lV().oneOfType([lV().object, lV().array, lV().string]),
      listItem: lV().bool,
      pull: lV().oneOf(["right", "left"]),
      pulse: lV().bool,
      rotation: lV().oneOf([0, 90, 180, 270]),
      rotateBy: lV().bool,
      shake: lV().bool,
      size: lV().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: lV().bool,
      spinPulse: lV().bool,
      spinReverse: lV().bool,
      symbol: lV().oneOfType([lV().bool, lV().string]),
      title: lV().string,
      titleId: lV().string,
      transform: lV().oneOfType([lV().string, lV().object]),
      swapOpacity: lV().bool,
      widthAuto: lV().bool
    };
    var TV = function VV(GV, FV) {
      var kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof FV) return FV;
      var iV = (FV.children || []).map((function(FV) {
          return VV(GV, FV)
        })),
        lV = Object.keys(FV.attributes || {}).reduce((function(VV, GV) {
          var kV = FV.attributes[GV];
          switch (GV) {
            case "class":
              VV.attrs.className = kV, delete FV.attributes.class;
              break;
            case "style":
              VV.attrs.style = kV.split(";").map((function(VV) {
                return VV.trim()
              })).filter((function(VV) {
                return VV
              })).reduce((function(VV, GV) {
                var FV, kV = GV.indexOf(":"),
                  iV = YV(GV.slice(0, kV)),
                  lV = GV.slice(kV + 1).trim();
                return iV.startsWith("webkit") ? VV[(FV = iV, FV.charAt(0).toUpperCase() + FV.slice(1))] = lV : VV[iV] = lV, VV
              }), {});
              break;
            default:
              0 === GV.indexOf("aria-") || 0 === GV.indexOf("data-") ? VV.attrs[GV.toLowerCase()] = kV : VV.attrs[YV(GV)] = kV
          }
          return VV
        }), {
          attrs: {}
        }),
        fV = kV.style,
        KV = void 0 === fV ? {} : fV,
        yV = function(VV, GV) {
          if (null == VV) return {};
          var FV, kV, iV = function(VV, GV) {
            if (null == VV) return {};
            var FV = {};
            for (var kV in VV)
              if ({}.hasOwnProperty.call(VV, kV)) {
                if (-1 !== GV.indexOf(kV)) continue;
                FV[kV] = VV[kV]
              } return FV
          }(VV, GV);
          if (Object.getOwnPropertySymbols) {
            var lV = Object.getOwnPropertySymbols(VV);
            for (kV = 0; kV < lV.length; kV++) FV = lV[kV], -1 === GV.indexOf(FV) && {}.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
          }
          return iV
        }(kV, wV);
      return lV.attrs.style = dV(dV({}, lV.attrs.style), KV), GV.apply(void 0, [FV.tag, dV(dV({}, lV.attrs), yV)].concat(MV(iV)))
    }.bind(null, fV.createElement)
  },
  8082: (VV, GV, FV) => {
    var kV = FV(8090);

    function iV() {}

    function lV() {}
    lV.resetWarningCache = iV, VV.exports = function() {
      function VV(VV, GV, FV, iV, lV, fV) {
        if (fV !== kV) {
          var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KV.name = "Invariant Violation", KV
        }
      }

      function GV() {
        return VV
      }
      VV.isRequired = VV;
      var FV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: GV,
        element: VV,
        elementType: VV,
        instanceOf: GV,
        node: VV,
        objectOf: GV,
        oneOf: GV,
        oneOfType: GV,
        shape: GV,
        exact: GV,
        checkPropTypes: lV,
        resetWarningCache: iV
      };
      return FV.PropTypes = FV, FV
    }
  },
  8078: (VV, GV, FV) => {
    VV.exports = FV(8082)()
  },
  8090: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10565: (VV, GV, FV) => {
    function kV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function iV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, XV(kV.key), kV)
      }
    }

    function lV(VV, GV) {
      var FV = "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
      if (!FV) {
        if (Array.isArray(VV) || (FV = LV(VV)) || GV && VV && "number" == typeof VV.length) {
          FV && (VV = FV);
          var kV = 0,
            iV = function() {};
          return {
            s: iV,
            n: function() {
              return kV >= VV.length ? {
                done: !0
              } : {
                done: !1,
                value: VV[kV++]
              }
            },
            e: function(VV) {
              throw VV
            },
            f: iV
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var lV, fV = !0,
        KV = !1;
      return {
        s: function() {
          FV = FV.call(VV)
        },
        n: function() {
          var VV = FV.next();
          return fV = VV.done, VV
        },
        e: function(VV) {
          KV = !0, lV = VV
        },
        f: function() {
          try {
            fV || null == FV.return || FV.return()
          } finally {
            if (KV) throw lV
          }
        }
      }
    }

    function fV(VV, GV, FV) {
      return (GV = XV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function KV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function yV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? KV(Object(FV), !0).forEach((function(GV) {
          fV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : KV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function IV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || LV(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return kV(VV)
      }(VV) || function(VV) {
        if ("undefined" != typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || LV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XV(VV) {
      var GV = function(VV, GV) {
        if ("object" != typeof VV || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != typeof kV) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == typeof GV ? GV : GV + ""
    }

    function MV(VV) {
      return MV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, MV(VV)
    }

    function LV(VV, GV) {
      if (VV) {
        if ("string" == typeof VV) return kV(VV, GV);
        var FV = {}.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? kV(VV, GV) : void 0
      }
    }
    FV.r(GV), FV.d(GV, {
      api: () => zF,
      config: () => ki,
      counter: () => Mi,
      dom: () => li,
      findIconDefinition: () => Ki,
      icon: () => Ii,
      layer: () => di,
      library: () => ii,
      noAuto: () => Fi,
      parse: () => fi,
      text: () => Xi,
      toHtml: () => yi
    });
    var jV = function() {},
      RV = {},
      eV = {},
      gV = null,
      YV = {
        mark: jV,
        measure: jV
      };
    try {
      "undefined" !== typeof window && (RV = window), "undefined" !== typeof document && (eV = document), "undefined" !== typeof MutationObserver && (gV = MutationObserver), "undefined" !== typeof performance && (YV = performance)
    } catch (PV) {}
    var wV, oV, OV = (RV.navigator || {}).userAgent,
      tV = void 0 === OV ? "" : OV,
      qV = RV,
      AV = eV,
      TV = gV,
      cV = YV,
      pV = (qV.document, !!AV.documentElement && !!AV.head && "function" === typeof AV.addEventListener && "function" === typeof AV.createElement),
      aV = ~tV.indexOf("MSIE") || ~tV.indexOf("Trident/"),
      BV = {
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
      mV = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      DV = "classic",
      CV = "duotone",
      UV = "sharp",
      JV = "sharp-duotone",
      EV = "chisel",
      uV = "etch",
      rV = "graphite",
      ZV = "jelly",
      WV = "jelly-duo",
      vV = "jelly-fill",
      SV = "notdog",
      PV = "notdog-duo",
      HV = "slab",
      nV = "slab-press",
      xV = "thumbprint",
      sV = "utility",
      NV = "utility-duo",
      zV = "utility-fill",
      bV = "whiteboard",
      hV = [DV, CV, UV, JV, EV, uV, rV, ZV, WV, vV, SV, PV, HV, nV, xV, sV, NV, zV, bV],
      QV = (fV(fV(fV(fV(fV(fV(fV(fV(fV(fV(wV = {}, DV, "Classic"), CV, "Duotone"), UV, "Sharp"), JV, "Sharp Duotone"), EV, "Chisel"), uV, "Etch"), rV, "Graphite"), ZV, "Jelly"), WV, "Jelly Duo"), vV, "Jelly Fill"), fV(fV(fV(fV(fV(fV(fV(fV(fV(wV, SV, "Notdog"), PV, "Notdog Duo"), HV, "Slab"), nV, "Slab Press"), xV, "Thumbprint"), sV, "Utility"), NV, "Utility Duo"), zV, "Utility Fill"), bV, "Whiteboard"), new Map([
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
      VG = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      GG = {
        fak: "kit",
        "fa-kit": "kit"
      },
      FG = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      kG = (fV(fV({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      iG = {
        "kit-duotone": "fakd"
      },
      lG = "duotone-group",
      fG = "swap-opacity",
      KG = "primary",
      yG = "secondary",
      IG = (fV(fV(fV(fV(fV(fV(fV(fV(fV(fV(oV = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), fV(fV(fV(fV(fV(fV(fV(fV(fV(oV, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), fV(fV({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      dG = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      XG = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      MG = XG.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      LG = [].concat(dV(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", lG, fG, KG, yG]).concat(XG.map((function(VV) {
        return "".concat(VV, "x")
      }))).concat(MG.map((function(VV) {
        return "w-".concat(VV)
      }))),
      jG = "___FONT_AWESOME___",
      RG = "svg-inline--fa",
      eG = "data-fa-i2svg",
      gG = "data-fa-pseudo-element",
      YG = "data-prefix",
      wG = "data-icon",
      oG = "fontawesome-i2svg",
      OG = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      tG = ["::before", "::after", ":before", ":after"],
      qG = function() {
        try {
          return !0
        } catch (VV) {
          return !1
        }
      }();

    function AG(VV) {
      return new Proxy(VV, {
        get: function(VV, GV) {
          return GV in VV ? VV[GV] : VV[DV]
        }
      })
    }
    var TG = yV({}, BV);
    TG[DV] = yV(yV(yV(yV({}, {
      "fa-duotone": "duotone"
    }), BV[DV]), GG), FG);
    var cG = AG(TG),
      pG = yV({}, {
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
    pG[DV] = yV(yV(yV(yV({}, {
      duotone: "fad"
    }), pG[DV]), kG), iG);
    var aG = AG(pG),
      BG = yV({}, IG);
    BG[DV] = yV(yV({}, BG[DV]), {
      fak: "fa-kit"
    });
    var mG = AG(BG),
      DG = yV({}, {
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
    DG[DV] = yV(yV({}, DG[DV]), {
      "fa-kit": "fak"
    });
    AG(DG);
    var CG = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      UG = "fa-layers-text",
      JG = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      EG = (AG(yV({}, {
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
      uG = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      rG = [].concat(dV(["kit"]), dV(LG)),
      ZG = qV.FontAwesomeConfig || {};
    if (AV && "function" === typeof AV.querySelector) {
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
      ].forEach((function(VV) {
        var GV = IV(VV, 2),
          FV = GV[0],
          kV = GV[1],
          iV = function(VV) {
            return "" === VV || "false" !== VV && ("true" === VV || VV)
          }(function(VV) {
            var GV = AV.querySelector("script[" + VV + "]");
            if (GV) return GV.getAttribute(VV)
          }(FV));
        void 0 !== iV && null !== iV && (ZG[kV] = iV)
      }))
    }
    var WG = {
      styleDefault: "solid",
      familyDefault: DV,
      cssPrefix: "fa",
      replacementClass: RG,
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
    ZG.familyPrefix && (ZG.cssPrefix = ZG.familyPrefix);
    var vG = yV(yV({}, WG), ZG);
    vG.autoReplaceSvg || (vG.observeMutations = !1);
    var SG = {};
    Object.keys(WG).forEach((function(VV) {
      Object.defineProperty(SG, VV, {
        enumerable: !0,
        set: function(GV) {
          vG[VV] = GV, PG.forEach((function(VV) {
            return VV(SG)
          }))
        },
        get: function() {
          return vG[VV]
        }
      })
    })), Object.defineProperty(SG, "familyPrefix", {
      enumerable: !0,
      set: function(VV) {
        vG.cssPrefix = VV, PG.forEach((function(VV) {
          return VV(SG)
        }))
      },
      get: function() {
        return vG.cssPrefix
      }
    }), qV.FontAwesomeConfig = SG;
    var PG = [];
    var HG = 16,
      nG = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function xG() {
      for (var VV = 12, GV = ""; VV-- > 0;) GV += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return GV
    }

    function sG(VV) {
      for (var GV = [], FV = (VV || []).length >>> 0; FV--;) GV[FV] = VV[FV];
      return GV
    }

    function NG(VV) {
      return VV.classList ? sG(VV.classList) : (VV.getAttribute("class") || "").split(" ").filter((function(VV) {
        return VV
      }))
    }

    function zG(VV) {
      return "".concat(VV).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function bG(VV) {
      return Object.keys(VV || {}).reduce((function(GV, FV) {
        return GV + "".concat(FV, ": ").concat(VV[FV].trim(), ";")
      }), "")
    }

    function hG(VV) {
      return VV.size !== nG.size || VV.x !== nG.x || VV.y !== nG.y || VV.rotate !== nG.rotate || VV.flipX || VV.flipY
    }

    function QG() {
      var VV = "fa",
        GV = RG,
        FV = SG.cssPrefix,
        kV = SG.replacementClass,
        iV = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (FV !== VV || kV !== GV) {
        var lV = new RegExp("\\.".concat(VV, "\\-"), "g"),
          fV = new RegExp("\\--".concat(VV, "\\-"), "g"),
          KV = new RegExp("\\.".concat(GV), "g");
        iV = iV.replace(lV, ".".concat(FV, "-")).replace(fV, "--".concat(FV, "-")).replace(KV, ".".concat(kV))
      }
      return iV
    }
    var VF = !1;

    function GF() {
      SG.autoAddCss && !VF && (! function(VV) {
        if (VV && pV) {
          var GV = AV.createElement("style");
          GV.setAttribute("type", "text/css"), GV.innerHTML = VV;
          for (var FV = AV.head.childNodes, kV = null, iV = FV.length - 1; iV > -1; iV--) {
            var lV = FV[iV],
              fV = (lV.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(fV) > -1 && (kV = lV)
          }
          AV.head.insertBefore(GV, kV)
        }
      }(QG()), VF = !0)
    }
    var FF = {
        mixout: function() {
          return {
            dom: {
              css: QG,
              insertCss: GF
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              GF()
            },
            beforeI2svg: function() {
              GF()
            }
          }
        }
      },
      kF = qV || {};
    kF[jG] || (kF[jG] = {}), kF[jG].styles || (kF[jG].styles = {}), kF[jG].hooks || (kF[jG].hooks = {}), kF[jG].shims || (kF[jG].shims = []);
    var iF = kF[jG],
      lF = [],
      fF = function() {
        AV.removeEventListener("DOMContentLoaded", fF), KF = 1, lF.map((function(VV) {
          return VV()
        }))
      },
      KF = !1;

    function yF(VV) {
      var GV = VV.tag,
        FV = VV.attributes,
        kV = void 0 === FV ? {} : FV,
        iV = VV.children,
        lV = void 0 === iV ? [] : iV;
      return "string" === typeof VV ? zG(VV) : "<".concat(GV, " ").concat(function(VV) {
        return Object.keys(VV || {}).reduce((function(GV, FV) {
          return GV + "".concat(FV, '="').concat(zG(VV[FV]), '" ')
        }), "").trim()
      }(kV), ">").concat(lV.map(yF).join(""), "</").concat(GV, ">")
    }

    function IF(VV, GV, FV) {
      if (VV && VV[GV] && VV[GV][FV]) return {
        prefix: GV,
        iconName: FV,
        icon: VV[GV][FV]
      }
    }
    pV && ((KF = (AV.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(AV.readyState)) || AV.addEventListener("DOMContentLoaded", fF));
    var dF = function(VV, GV, FV, kV) {
      var iV, lV, fV, KV = Object.keys(VV),
        yV = KV.length,
        IV = void 0 !== kV ? function(VV, GV) {
          return function(FV, kV, iV, lV) {
            return VV.call(GV, FV, kV, iV, lV)
          }
        }(GV, kV) : GV;
      for (void 0 === FV ? (iV = 1, fV = VV[KV[0]]) : (iV = 0, fV = FV); iV < yV; iV++) fV = IV(fV, VV[lV = KV[iV]], lV, VV);
      return fV
    };

    function XF(VV) {
      return 1 !== dV(VV).length ? null : VV.codePointAt(0).toString(16)
    }

    function MF(VV) {
      return Object.keys(VV).reduce((function(GV, FV) {
        var kV = VV[FV];
        return !!kV.icon ? GV[kV.iconName] = kV.icon : GV[FV] = kV, GV
      }), {})
    }

    function LF(VV, GV) {
      var FV = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        kV = void 0 !== FV && FV,
        iV = MF(GV);
      "function" !== typeof iF.hooks.addPack || kV ? iF.styles[VV] = yV(yV({}, iF.styles[VV] || {}), iV) : iF.hooks.addPack(VV, MF(GV)), "fas" === VV && LF("fa", GV)
    }
    var jF = iF.styles,
      RF = iF.shims,
      eF = Object.keys(mG),
      gF = eF.reduce((function(VV, GV) {
        return VV[GV] = Object.keys(mG[GV]), VV
      }), {}),
      YF = null,
      wF = {},
      oF = {},
      OF = {},
      tF = {},
      qF = {};

    function AF(VV, GV) {
      var FV, kV = GV.split("-"),
        iV = kV[0],
        lV = kV.slice(1).join("-");
      return iV !== VV || "" === lV || (FV = lV, ~rG.indexOf(FV)) ? null : lV
    }
    var TF, cF = function() {
      var VV = function(VV) {
        return dF(jF, (function(GV, FV, kV) {
          return GV[kV] = dF(FV, VV, {}), GV
        }), {})
      };
      wF = VV((function(VV, GV, FV) {
        (GV[3] && (VV[GV[3]] = FV), GV[2]) && GV[2].filter((function(VV) {
          return "number" === typeof VV
        })).forEach((function(GV) {
          VV[GV.toString(16)] = FV
        }));
        return VV
      })), oF = VV((function(VV, GV, FV) {
        (VV[FV] = FV, GV[2]) && GV[2].filter((function(VV) {
          return "string" === typeof VV
        })).forEach((function(GV) {
          VV[GV] = FV
        }));
        return VV
      })), qF = VV((function(VV, GV, FV) {
        var kV = GV[2];
        return VV[FV] = FV, kV.forEach((function(GV) {
          VV[GV] = FV
        })), VV
      }));
      var GV = "far" in jF || SG.autoFetchSvg,
        FV = dF(RF, (function(VV, FV) {
          var kV = FV[0],
            iV = FV[1],
            lV = FV[2];
          return "far" !== iV || GV || (iV = "fas"), "string" === typeof kV && (VV.names[kV] = {
            prefix: iV,
            iconName: lV
          }), "number" === typeof kV && (VV.unicodes[kV.toString(16)] = {
            prefix: iV,
            iconName: lV
          }), VV
        }), {
          names: {},
          unicodes: {}
        });
      OF = FV.names, tF = FV.unicodes, YF = DF(SG.styleDefault, {
        family: SG.familyDefault
      })
    };

    function pF(VV, GV) {
      return (wF[VV] || {})[GV]
    }

    function aF(VV, GV) {
      return (qF[VV] || {})[GV]
    }

    function BF(VV) {
      return OF[VV] || {
        prefix: null,
        iconName: null
      }
    }

    function mF() {
      return YF
    }
    TF = function(VV) {
      YF = DF(VV.styleDefault, {
        family: SG.familyDefault
      })
    }, PG.push(TF), cF();

    function DF(VV) {
      var GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        FV = void 0 === GV ? DV : GV,
        kV = cG[FV][VV];
      if (FV === CV && !VV) return "fad";
      var iV = aG[FV][VV] || aG[FV][kV],
        lV = VV in iF.styles ? VV : null;
      return iV || lV || null
    }

    function CF(VV) {
      return VV.sort().filter((function(VV, GV, FV) {
        return FV.indexOf(VV) === GV
      }))
    }
    var UF = dG.concat(VG);

    function JF(VV) {
      var GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        FV = void 0 !== GV && GV,
        kV = null,
        iV = CF(VV.filter((function(VV) {
          return UF.includes(VV)
        }))),
        lV = CF(VV.filter((function(VV) {
          return !UF.includes(VV)
        }))),
        fV = IV(iV.filter((function(VV) {
          return kV = VV, !mV.includes(VV)
        })), 1)[0],
        KV = void 0 === fV ? null : fV,
        dV = function(VV) {
          var GV = DV,
            FV = eF.reduce((function(VV, GV) {
              return VV[GV] = "".concat(SG.cssPrefix, "-").concat(GV), VV
            }), {});
          return hV.forEach((function(kV) {
            (VV.includes(FV[kV]) || VV.some((function(VV) {
              return gF[kV].includes(VV)
            }))) && (GV = kV)
          })), GV
        }(iV),
        XV = yV(yV({}, function(VV) {
          var GV = [],
            FV = null;
          return VV.forEach((function(VV) {
            var kV = AF(SG.cssPrefix, VV);
            kV ? FV = kV : VV && GV.push(VV)
          })), {
            iconName: FV,
            rest: GV
          }
        }(lV)), {}, {
          prefix: DF(KV, {
            family: dV
          })
        });
      return yV(yV(yV({}, XV), function(VV) {
        var GV = VV.values,
          FV = VV.family,
          kV = VV.canonical,
          iV = VV.givenPrefix,
          lV = void 0 === iV ? "" : iV,
          fV = VV.styles,
          KV = void 0 === fV ? {} : fV,
          yV = VV.config,
          IV = void 0 === yV ? {} : yV,
          dV = FV === CV,
          XV = GV.includes("fa-duotone") || GV.includes("fad"),
          MV = "duotone" === IV.familyDefault,
          LV = "fad" === kV.prefix || "fa-duotone" === kV.prefix;
        !dV && (XV || MV || LV) && (kV.prefix = "fad");
        (GV.includes("fa-brands") || GV.includes("fab")) && (kV.prefix = "fab");
        if (!kV.prefix && EF.includes(FV)) {
          if (Object.keys(KV).find((function(VV) {
              return uF.includes(VV)
            })) || IV.autoFetchSvg) {
            var jV = QV.get(FV).defaultShortPrefixId;
            kV.prefix = jV, kV.iconName = aF(kV.prefix, kV.iconName) || kV.iconName
          }
        }
        "fa" !== kV.prefix && "fa" !== lV || (kV.prefix = mF() || "fas");
        return kV
      }({
        values: VV,
        family: dV,
        styles: jF,
        config: SG,
        canonical: XV,
        givenPrefix: kV
      })), function(VV, GV, FV) {
        var kV = FV.prefix,
          iV = FV.iconName;
        if (VV || !kV || !iV) return {
          prefix: kV,
          iconName: iV
        };
        var lV = "fa" === GV ? BF(iV) : {},
          fV = aF(kV, iV);
        iV = lV.iconName || fV || iV, "far" !== (kV = lV.prefix || kV) || jF.far || !jF.fas || SG.autoFetchSvg || (kV = "fas");
        return {
          prefix: kV,
          iconName: iV
        }
      }(FV, kV, XV))
    }
    var EF = hV.filter((function(VV) {
        return VV !== DV || VV !== CV
      })),
      uF = Object.keys(IG).filter((function(VV) {
        return VV !== DV
      })).map((function(VV) {
        return Object.keys(IG[VV])
      })).flat();
    var rF = function() {
        return function(VV, GV, FV) {
          return GV && iV(VV.prototype, GV), FV && iV(VV, FV), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), VV
        }((function VV() {
          ! function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, VV), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var VV = this, GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
            var iV = FV.reduce(this._pullDefinitions, {});
            Object.keys(iV).forEach((function(GV) {
              VV.definitions[GV] = yV(yV({}, VV.definitions[GV] || {}), iV[GV]), LF(GV, iV[GV]);
              var FV = mG[DV][GV];
              FV && LF(FV, iV[GV]), cF()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(VV, GV) {
            var FV = GV.prefix && GV.iconName && GV.icon ? {
              0: GV
            } : GV;
            return Object.keys(FV).map((function(GV) {
              var kV = FV[GV],
                iV = kV.prefix,
                lV = kV.iconName,
                fV = kV.icon,
                KV = fV[2];
              VV[iV] || (VV[iV] = {}), KV.length > 0 && KV.forEach((function(GV) {
                "string" === typeof GV && (VV[iV][GV] = fV)
              })), VV[iV][lV] = fV
            })), VV
          }
        }])
      }(),
      ZF = [],
      WF = {},
      vF = {},
      SF = Object.keys(vF);

    function PF(VV, GV) {
      for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV];
      return (WF[VV] || []).forEach((function(VV) {
        GV = VV.apply(null, [GV].concat(kV))
      })), GV
    }

    function HF(VV) {
      for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
      (WF[VV] || []).forEach((function(VV) {
        VV.apply(null, FV)
      }))
    }

    function nF() {
      var VV = arguments[0],
        GV = Array.prototype.slice.call(arguments, 1);
      return vF[VV] ? vF[VV].apply(null, GV) : void 0
    }

    function xF(VV) {
      "fa" === VV.prefix && (VV.prefix = "fas");
      var GV = VV.iconName,
        FV = VV.prefix || mF();
      if (GV) return GV = aF(FV, GV) || GV, IF(sF.definitions, FV, GV) || IF(iF.styles, FV, GV)
    }
    var sF = new rF,
      NF = {
        i2svg: function() {
          var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pV ? (HF("beforeI2svg", VV), nF("pseudoElements2svg", VV), nF("i2svg", VV)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var VV, GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            FV = GV.autoReplaceSvgRoot;
          !1 === SG.autoReplaceSvg && (SG.autoReplaceSvg = !0), SG.observeMutations = !0, VV = function() {
            bF({
              autoReplaceSvgRoot: FV
            }), HF("watch", GV)
          }, pV && (KF ? setTimeout(VV, 0) : lF.push(VV))
        }
      },
      zF = {
        noAuto: function() {
          SG.autoReplaceSvg = !1, SG.observeMutations = !1, HF("noAuto")
        },
        config: SG,
        dom: NF,
        parse: {
          icon: function(VV) {
            if (null === VV) return null;
            if ("object" === MV(VV) && VV.prefix && VV.iconName) return {
              prefix: VV.prefix,
              iconName: aF(VV.prefix, VV.iconName) || VV.iconName
            };
            if (Array.isArray(VV) && 2 === VV.length) {
              var GV = 0 === VV[1].indexOf("fa-") ? VV[1].slice(3) : VV[1],
                FV = DF(VV[0]);
              return {
                prefix: FV,
                iconName: aF(FV, GV) || GV
              }
            }
            if ("string" === typeof VV && (VV.indexOf("".concat(SG.cssPrefix, "-")) > -1 || VV.match(CG))) {
              var kV = JF(VV.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: kV.prefix || mF(),
                iconName: aF(kV.prefix, kV.iconName) || kV.iconName
              }
            }
            if ("string" === typeof VV) {
              var iV = mF();
              return {
                prefix: iV,
                iconName: aF(iV, VV) || VV
              }
            }
          }
        },
        library: sF,
        findIconDefinition: xF,
        toHtml: yF
      },
      bF = function() {
        var VV = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          GV = void 0 === VV ? AV : VV;
        (Object.keys(iF.styles).length > 0 || SG.autoFetchSvg) && pV && SG.autoReplaceSvg && zF.dom.i2svg({
          node: GV
        })
      };

    function hF(VV, GV) {
      return Object.defineProperty(VV, "abstract", {
        get: GV
      }), Object.defineProperty(VV, "html", {
        get: function() {
          return VV.abstract.map((function(VV) {
            return yF(VV)
          }))
        }
      }), Object.defineProperty(VV, "node", {
        get: function() {
          if (pV) {
            var GV = AV.createElement("div");
            return GV.innerHTML = VV.html, GV.children
          }
        }
      }), VV
    }

    function QF(VV) {
      var GV = VV.icons,
        FV = GV.main,
        kV = GV.mask,
        iV = VV.prefix,
        lV = VV.iconName,
        fV = VV.transform,
        KV = VV.symbol,
        IV = VV.maskId,
        dV = VV.extra,
        XV = VV.watchable,
        MV = void 0 !== XV && XV,
        LV = kV.found ? kV : FV,
        jV = LV.width,
        RV = LV.height,
        eV = [SG.replacementClass, lV ? "".concat(SG.cssPrefix, "-").concat(lV) : ""].filter((function(VV) {
          return -1 === dV.classes.indexOf(VV)
        })).filter((function(VV) {
          return "" !== VV || !!VV
        })).concat(dV.classes).join(" "),
        gV = {
          children: [],
          attributes: yV(yV({}, dV.attributes), {}, {
            "data-prefix": iV,
            "data-icon": lV,
            class: eV,
            role: dV.attributes.role || "img",
            viewBox: "0 0 ".concat(jV, " ").concat(RV)
          })
        };
      (function(VV) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(GV) {
          return GV in VV
        }))
      })(dV.attributes) || dV.attributes["aria-hidden"] || (gV.attributes["aria-hidden"] = "true"), MV && (gV.attributes[eG] = "");
      var YV = yV(yV({}, gV), {}, {
          prefix: iV,
          iconName: lV,
          main: FV,
          mask: kV,
          maskId: IV,
          transform: fV,
          symbol: KV,
          styles: yV({}, dV.styles)
        }),
        wV = kV.found && FV.found ? nF("generateAbstractMask", YV) || {
          children: [],
          attributes: {}
        } : nF("generateAbstractIcon", YV) || {
          children: [],
          attributes: {}
        },
        oV = wV.children,
        OV = wV.attributes;
      return YV.children = oV, YV.attributes = OV, KV ? function(VV) {
        var GV = VV.prefix,
          FV = VV.iconName,
          kV = VV.children,
          iV = VV.attributes,
          lV = VV.symbol,
          fV = !0 === lV ? "".concat(GV, "-").concat(SG.cssPrefix, "-").concat(FV) : lV;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: yV(yV({}, iV), {}, {
              id: fV
            }),
            children: kV
          }]
        }]
      }(YV) : function(VV) {
        var GV = VV.children,
          FV = VV.main,
          kV = VV.mask,
          iV = VV.attributes,
          lV = VV.styles,
          fV = VV.transform;
        if (hG(fV) && FV.found && !kV.found) {
          var KV = {
            x: FV.width / FV.height / 2,
            y: .5
          };
          iV.style = bG(yV(yV({}, lV), {}, {
            "transform-origin": "".concat(KV.x + fV.x / 16, "em ").concat(KV.y + fV.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: iV,
          children: GV
        }]
      }(YV)
    }

    function Vk(VV) {
      var GV = VV.content,
        FV = VV.width,
        kV = VV.height,
        iV = VV.transform,
        lV = VV.extra,
        fV = VV.watchable,
        KV = void 0 !== fV && fV,
        IV = yV(yV({}, lV.attributes), {}, {
          class: lV.classes.join(" ")
        });
      KV && (IV[eG] = "");
      var dV = yV({}, lV.styles);
      hG(iV) && (dV.transform = function(VV) {
        var GV = VV.transform,
          FV = VV.width,
          kV = void 0 === FV ? 16 : FV,
          iV = VV.height,
          lV = void 0 === iV ? 16 : iV,
          fV = VV.startCentered,
          KV = void 0 !== fV && fV,
          yV = "";
        return yV += KV && aV ? "translate(".concat(GV.x / HG - kV / 2, "em, ").concat(GV.y / HG - lV / 2, "em) ") : KV ? "translate(calc(-50% + ".concat(GV.x / HG, "em), calc(-50% + ").concat(GV.y / HG, "em)) ") : "translate(".concat(GV.x / HG, "em, ").concat(GV.y / HG, "em) "), yV += "scale(".concat(GV.size / HG * (GV.flipX ? -1 : 1), ", ").concat(GV.size / HG * (GV.flipY ? -1 : 1), ") "), yV + "rotate(".concat(GV.rotate, "deg) ")
      }({
        transform: iV,
        startCentered: !0,
        width: FV,
        height: kV
      }), dV["-webkit-transform"] = dV.transform);
      var XV = bG(dV);
      XV.length > 0 && (IV.style = XV);
      var MV = [];
      return MV.push({
        tag: "span",
        attributes: IV,
        children: [GV]
      }), MV
    }
    var Gk = iF.styles;

    function Fk(VV) {
      var GV = VV[0],
        FV = VV[1],
        kV = IV(VV.slice(4), 1)[0];
      return {
        found: !0,
        width: GV,
        height: FV,
        icon: Array.isArray(kV) ? {
          tag: "g",
          attributes: {
            class: "".concat(SG.cssPrefix, "-").concat(uG.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(SG.cssPrefix, "-").concat(uG.SECONDARY),
              fill: "currentColor",
              d: kV[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(SG.cssPrefix, "-").concat(uG.PRIMARY),
              fill: "currentColor",
              d: kV[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: kV
          }
        }
      }
    }
    var kk = {
      found: !1,
      width: 512,
      height: 512
    };

    function ik(VV, GV) {
      var FV = GV;
      return "fa" === GV && null !== SG.styleDefault && (GV = mF()), new Promise((function(kV, iV) {
        if ("fa" === FV) {
          var lV = BF(VV) || {};
          VV = lV.iconName || VV, GV = lV.prefix || GV
        }
        if (VV && GV && Gk[GV] && Gk[GV][VV]) return kV(Fk(Gk[GV][VV]));
        ! function(VV, GV) {
          qG || SG.showMissingIcons || !VV || console.error('Icon with name "'.concat(VV, '" and prefix "').concat(GV, '" is missing.'))
        }(VV, GV), kV(yV(yV({}, kk), {}, {
          icon: SG.showMissingIcons && VV && nF("missingIconAbstract") || {}
        }))
      }))
    }
    var lk = function() {},
      fk = SG.measurePerformance && cV && cV.mark && cV.measure ? cV : {
        mark: lk,
        measure: lk
      },
      Kk = 'FA "7.2.0"',
      yk = function(VV) {
        fk.mark("".concat(Kk, " ").concat(VV, " ends")), fk.measure("".concat(Kk, " ").concat(VV), "".concat(Kk, " ").concat(VV, " begins"), "".concat(Kk, " ").concat(VV, " ends"))
      },
      Ik = function(VV) {
        return fk.mark("".concat(Kk, " ").concat(VV, " begins")),
          function() {
            return yk(VV)
          }
      },
      dk = function() {};

    function Xk(VV) {
      return "string" === typeof(VV.getAttribute ? VV.getAttribute(eG) : null)
    }

    function Mk(VV) {
      return AV.createElementNS("http://www.w3.org/2000/svg", VV)
    }

    function Lk(VV) {
      return AV.createElement(VV)
    }

    function jk(VV) {
      var GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        FV = void 0 === GV ? "svg" === VV.tag ? Mk : Lk : GV;
      if ("string" === typeof VV) return AV.createTextNode(VV);
      var kV = FV(VV.tag);
      return Object.keys(VV.attributes || []).forEach((function(GV) {
        kV.setAttribute(GV, VV.attributes[GV])
      })), (VV.children || []).forEach((function(VV) {
        kV.appendChild(jk(VV, {
          ceFn: FV
        }))
      })), kV
    }
    var Rk = {
      replace: function(VV) {
        var GV = VV[0];
        if (GV.parentNode)
          if (VV[1].forEach((function(VV) {
              GV.parentNode.insertBefore(jk(VV), GV)
            })), null === GV.getAttribute(eG) && SG.keepOriginalSource) {
            var FV = AV.createComment(function(VV) {
              var GV = " ".concat(VV.outerHTML, " ");
              return "".concat(GV, "Font Awesome fontawesome.com ")
            }(GV));
            GV.parentNode.replaceChild(FV, GV)
          } else GV.remove()
      },
      nest: function(VV) {
        var GV = VV[0],
          FV = VV[1];
        if (~NG(GV).indexOf(SG.replacementClass)) return Rk.replace(VV);
        var kV = new RegExp("".concat(SG.cssPrefix, "-.*"));
        if (delete FV[0].attributes.id, FV[0].attributes.class) {
          var iV = FV[0].attributes.class.split(" ").reduce((function(VV, GV) {
            return GV === SG.replacementClass || GV.match(kV) ? VV.toSvg.push(GV) : VV.toNode.push(GV), VV
          }), {
            toNode: [],
            toSvg: []
          });
          FV[0].attributes.class = iV.toSvg.join(" "), 0 === iV.toNode.length ? GV.removeAttribute("class") : GV.setAttribute("class", iV.toNode.join(" "))
        }
        var lV = FV.map((function(VV) {
          return yF(VV)
        })).join("\n");
        GV.setAttribute(eG, ""), GV.innerHTML = lV
      }
    };

    function ek(VV) {
      VV()
    }

    function gk(VV, GV) {
      var FV = "function" === typeof GV ? GV : dk;
      if (0 === VV.length) FV();
      else {
        var kV = ek;
        "async" === SG.mutateApproach && (kV = qV.requestAnimationFrame || ek), kV((function() {
          var GV = !0 === SG.autoReplaceSvg ? Rk.replace : Rk[SG.autoReplaceSvg] || Rk.replace,
            kV = Ik("mutate");
          VV.map(GV), kV(), FV()
        }))
      }
    }
    var Yk = !1;

    function wk() {
      Yk = !0
    }

    function Ok() {
      Yk = !1
    }
    var tk = null;

    function qk(VV) {
      if (TV && SG.observeMutations) {
        var GV = VV.treeCallback,
          FV = void 0 === GV ? dk : GV,
          kV = VV.nodeCallback,
          iV = void 0 === kV ? dk : kV,
          lV = VV.pseudoElementsCallback,
          fV = void 0 === lV ? dk : lV,
          KV = VV.observeMutationsRoot,
          yV = void 0 === KV ? AV : KV;
        tk = new TV((function(VV) {
          if (!Yk) {
            var GV = mF();
            sG(VV).forEach((function(VV) {
              if ("childList" === VV.type && VV.addedNodes.length > 0 && !Xk(VV.addedNodes[0]) && (SG.searchPseudoElements && fV(VV.target), FV(VV.target)), "attributes" === VV.type && VV.target.parentNode && SG.searchPseudoElements && fV([VV.target], !0), "attributes" === VV.type && Xk(VV.target) && ~EG.indexOf(VV.attributeName))
                if ("class" === VV.attributeName && function(VV) {
                    var GV = VV.getAttribute ? VV.getAttribute(YG) : null,
                      FV = VV.getAttribute ? VV.getAttribute(wG) : null;
                    return GV && FV
                  }(VV.target)) {
                  var kV = JF(NG(VV.target)),
                    lV = kV.prefix,
                    KV = kV.iconName;
                  VV.target.setAttribute(YG, lV || GV), KV && VV.target.setAttribute(wG, KV)
                } else(yV = VV.target) && yV.classList && yV.classList.contains && yV.classList.contains(SG.replacementClass) && iV(VV.target);
              var yV
            }))
          }
        })), pV && tk.observe(yV, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Ak(VV) {
      var GV, FV, kV = VV.getAttribute("data-prefix"),
        iV = VV.getAttribute("data-icon"),
        lV = void 0 !== VV.innerText ? VV.innerText.trim() : "",
        fV = JF(NG(VV));
      return fV.prefix || (fV.prefix = mF()), kV && iV && (fV.prefix = kV, fV.iconName = iV), fV.iconName && fV.prefix || (fV.prefix && lV.length > 0 && (fV.iconName = (GV = fV.prefix, FV = VV.innerText, (oF[GV] || {})[FV] || pF(fV.prefix, XF(VV.innerText)))), !fV.iconName && SG.autoFetchSvg && VV.firstChild && VV.firstChild.nodeType === Node.TEXT_NODE && (fV.iconName = VV.firstChild.data)), fV
    }

    function Tk(VV) {
      var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        FV = Ak(VV),
        kV = FV.iconName,
        iV = FV.prefix,
        lV = FV.rest,
        fV = function(VV) {
          return sG(VV.attributes).reduce((function(VV, GV) {
            return "class" !== VV.name && "style" !== VV.name && (VV[GV.name] = GV.value), VV
          }), {})
        }(VV),
        KV = PF("parseNodeAttributes", {}, VV),
        IV = GV.styleParser ? function(VV) {
          var GV = VV.getAttribute("style"),
            FV = [];
          return GV && (FV = GV.split(";").reduce((function(VV, GV) {
            var FV = GV.split(":"),
              kV = FV[0],
              iV = FV.slice(1);
            return kV && iV.length > 0 && (VV[kV] = iV.join(":").trim()), VV
          }), {})), FV
        }(VV) : [];
      return yV({
        iconName: kV,
        prefix: iV,
        transform: nG,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: lV,
          styles: IV,
          attributes: fV
        }
      }, KV)
    }
    var ck = iF.styles;

    function pk(VV) {
      var GV = "nest" === SG.autoReplaceSvg ? Tk(VV, {
        styleParser: !1
      }) : Tk(VV);
      return ~GV.extra.classes.indexOf(UG) ? nF("generateLayersText", VV, GV) : nF("generateSvgReplacementMutation", VV, GV)
    }

    function ak(VV) {
      var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!pV) return Promise.resolve();
      var FV = AV.documentElement.classList,
        kV = function(VV) {
          return FV.add("".concat(oG, "-").concat(VV))
        },
        iV = function(VV) {
          return FV.remove("".concat(oG, "-").concat(VV))
        },
        lV = SG.autoFetchSvg ? [].concat(dV(VG), dV(dG)) : mV.concat(Object.keys(ck));
      lV.includes("fa") || lV.push("fa");
      var fV = [".".concat(UG, ":not([").concat(eG, "])")].concat(lV.map((function(VV) {
        return ".".concat(VV, ":not([").concat(eG, "])")
      }))).join(", ");
      if (0 === fV.length) return Promise.resolve();
      var KV = [];
      try {
        KV = sG(VV.querySelectorAll(fV))
      } catch (XV) {}
      if (!(KV.length > 0)) return Promise.resolve();
      kV("pending"), iV("complete");
      var yV = Ik("onTree"),
        IV = KV.reduce((function(VV, GV) {
          try {
            var FV = pk(GV);
            FV && VV.push(FV)
          } catch (XV) {
            qG || "MissingIcon" === XV.name && console.error(XV)
          }
          return VV
        }), []);
      return new Promise((function(VV, FV) {
        Promise.all(IV).then((function(FV) {
          gk(FV, (function() {
            kV("active"), kV("complete"), iV("pending"), "function" === typeof GV && GV(), yV(), VV()
          }))
        })).catch((function(VV) {
          yV(), FV(VV)
        }))
      }))
    }

    function Bk(VV) {
      var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      pk(VV).then((function(VV) {
        VV && gk([VV], GV)
      }))
    }
    var mk = function(VV) {
        var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = GV.transform,
          kV = void 0 === FV ? nG : FV,
          iV = GV.symbol,
          lV = void 0 !== iV && iV,
          fV = GV.mask,
          KV = void 0 === fV ? null : fV,
          IV = GV.maskId,
          dV = void 0 === IV ? null : IV,
          XV = GV.classes,
          MV = void 0 === XV ? [] : XV,
          LV = GV.attributes,
          jV = void 0 === LV ? {} : LV,
          RV = GV.styles,
          eV = void 0 === RV ? {} : RV;
        if (VV) {
          var gV = VV.prefix,
            YV = VV.iconName,
            wV = VV.icon;
          return hF(yV({
            type: "icon"
          }, VV), (function() {
            return HF("beforeDOMElementCreation", {
              iconDefinition: VV,
              params: GV
            }), QF({
              icons: {
                main: Fk(wV),
                mask: KV ? Fk(KV.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: gV,
              iconName: YV,
              transform: yV(yV({}, nG), kV),
              symbol: lV,
              maskId: dV,
              extra: {
                attributes: jV,
                styles: eV,
                classes: MV
              }
            })
          }))
        }
      },
      Dk = {
        mixout: function() {
          return {
            icon: (VV = mk, function(GV) {
              var FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                kV = (GV || {}).icon ? GV : xF(GV || {}),
                iV = FV.mask;
              return iV && (iV = (iV || {}).icon ? iV : xF(iV || {})), VV(kV, yV(yV({}, FV), {}, {
                mask: iV
              }))
            })
          };
          var VV
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(VV) {
              return VV.treeCallback = ak, VV.nodeCallback = Bk, VV
            }
          }
        },
        provides: function(VV) {
          VV.i2svg = function(VV) {
            var GV = VV.node,
              FV = void 0 === GV ? AV : GV,
              kV = VV.callback;
            return ak(FV, void 0 === kV ? function() {} : kV)
          }, VV.generateSvgReplacementMutation = function(VV, GV) {
            var FV = GV.iconName,
              kV = GV.prefix,
              iV = GV.transform,
              lV = GV.symbol,
              fV = GV.mask,
              KV = GV.maskId,
              yV = GV.extra;
            return new Promise((function(GV, dV) {
              Promise.all([ik(FV, kV), fV.iconName ? ik(fV.iconName, fV.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(fV) {
                var dV = IV(fV, 2),
                  XV = dV[0],
                  MV = dV[1];
                GV([VV, QF({
                  icons: {
                    main: XV,
                    mask: MV
                  },
                  prefix: kV,
                  iconName: FV,
                  transform: iV,
                  symbol: lV,
                  maskId: KV,
                  extra: yV,
                  watchable: !0
                })])
              })).catch(dV)
            }))
          }, VV.generateAbstractIcon = function(VV) {
            var GV, FV = VV.children,
              kV = VV.attributes,
              iV = VV.main,
              lV = VV.transform,
              fV = bG(VV.styles);
            return fV.length > 0 && (kV.style = fV), hG(lV) && (GV = nF("generateAbstractTransformGrouping", {
              main: iV,
              transform: lV,
              containerWidth: iV.width,
              iconWidth: iV.width
            })), FV.push(GV || iV.icon), {
              children: FV,
              attributes: kV
            }
          }
        }
      },
      Ck = {
        mixout: function() {
          return {
            layer: function(VV) {
              var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FV = GV.classes,
                kV = void 0 === FV ? [] : FV;
              return hF({
                type: "layer"
              }, (function() {
                HF("beforeDOMElementCreation", {
                  assembler: VV,
                  params: GV
                });
                var FV = [];
                return VV((function(VV) {
                  Array.isArray(VV) ? VV.map((function(VV) {
                    FV = FV.concat(VV.abstract)
                  })) : FV = FV.concat(VV.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(SG.cssPrefix, "-layers")].concat(dV(kV)).join(" ")
                  },
                  children: FV
                }]
              }))
            }
          }
        }
      },
      Uk = {
        mixout: function() {
          return {
            counter: function(VV) {
              var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FV = GV.title,
                kV = void 0 === FV ? null : FV,
                iV = GV.classes,
                lV = void 0 === iV ? [] : iV,
                fV = GV.attributes,
                KV = void 0 === fV ? {} : fV,
                IV = GV.styles,
                XV = void 0 === IV ? {} : IV;
              return hF({
                type: "counter",
                content: VV
              }, (function() {
                return HF("beforeDOMElementCreation", {
                    content: VV,
                    params: GV
                  }),
                  function(VV) {
                    var GV = VV.content,
                      FV = VV.extra,
                      kV = yV(yV({}, FV.attributes), {}, {
                        class: FV.classes.join(" ")
                      }),
                      iV = bG(FV.styles);
                    iV.length > 0 && (kV.style = iV);
                    var lV = [];
                    return lV.push({
                      tag: "span",
                      attributes: kV,
                      children: [GV]
                    }), lV
                  }({
                    content: VV.toString(),
                    title: kV,
                    extra: {
                      attributes: KV,
                      styles: XV,
                      classes: ["".concat(SG.cssPrefix, "-layers-counter")].concat(dV(lV))
                    }
                  })
              }))
            }
          }
        }
      },
      Jk = {
        mixout: function() {
          return {
            text: function(VV) {
              var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                FV = GV.transform,
                kV = void 0 === FV ? nG : FV,
                iV = GV.classes,
                lV = void 0 === iV ? [] : iV,
                fV = GV.attributes,
                KV = void 0 === fV ? {} : fV,
                IV = GV.styles,
                XV = void 0 === IV ? {} : IV;
              return hF({
                type: "text",
                content: VV
              }, (function() {
                return HF("beforeDOMElementCreation", {
                  content: VV,
                  params: GV
                }), Vk({
                  content: VV,
                  transform: yV(yV({}, nG), kV),
                  extra: {
                    attributes: KV,
                    styles: XV,
                    classes: ["".concat(SG.cssPrefix, "-layers-text")].concat(dV(lV))
                  }
                })
              }))
            }
          }
        },
        provides: function(VV) {
          VV.generateLayersText = function(VV, GV) {
            var FV = GV.transform,
              kV = GV.extra,
              iV = null,
              lV = null;
            if (aV) {
              var fV = parseInt(getComputedStyle(VV).fontSize, 10),
                KV = VV.getBoundingClientRect();
              iV = KV.width / fV, lV = KV.height / fV
            }
            return Promise.resolve([VV, Vk({
              content: VV.innerHTML,
              width: iV,
              height: lV,
              transform: FV,
              extra: kV,
              watchable: !0
            })])
          }
        }
      },
      Ek = new RegExp('"', "ug"),
      uk = [1105920, 1112319],
      rk = yV(yV(yV(yV({}, {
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
      Zk = Object.keys(rk).reduce((function(VV, GV) {
        return VV[GV.toLowerCase()] = rk[GV], VV
      }), {}),
      Wk = Object.keys(Zk).reduce((function(VV, GV) {
        var FV = Zk[GV];
        return VV[GV] = FV[900] || dV(Object.entries(FV))[0][1], VV
      }), {});

    function vk(VV, GV) {
      var FV = "".concat("data-fa-pseudo-element-pending").concat(GV.replace(":", "-"));
      return new Promise((function(kV, iV) {
        if (null !== VV.getAttribute(FV)) return kV();
        var lV = sG(VV.children).filter((function(VV) {
            return VV.getAttribute(gG) === GV
          }))[0],
          fV = qV.getComputedStyle(VV, GV),
          KV = fV.getPropertyValue("font-family"),
          IV = KV.match(JG),
          XV = fV.getPropertyValue("font-weight"),
          MV = fV.getPropertyValue("content");
        if (lV && !IV) return VV.removeChild(lV), kV();
        if (IV && "none" !== MV && "" !== MV) {
          var LV = fV.getPropertyValue("content"),
            jV = function(VV, GV) {
              var FV = VV.replace(/^['"]|['"]$/g, "").toLowerCase(),
                kV = parseInt(GV),
                iV = isNaN(kV) ? "normal" : kV;
              return (Zk[FV] || {})[iV] || Wk[FV]
            }(KV, XV),
            RV = function(VV) {
              return XF(dV(VV.replace(Ek, ""))[0] || "")
            }(LV),
            eV = IV[0].startsWith("FontAwesome"),
            gV = function(VV) {
              var GV = VV.getPropertyValue("font-feature-settings").includes("ss01"),
                FV = VV.getPropertyValue("content").replace(Ek, ""),
                kV = FV.codePointAt(0),
                iV = kV >= uk[0] && kV <= uk[1],
                lV = 2 === FV.length && FV[0] === FV[1];
              return iV || lV || GV
            }(fV),
            YV = pF(jV, RV),
            wV = YV;
          if (eV) {
            var oV = function(VV) {
              var GV = tF[VV],
                FV = pF("fas", VV);
              return GV || (FV ? {
                prefix: "fas",
                iconName: FV
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(RV);
            oV.iconName && oV.prefix && (YV = oV.iconName, jV = oV.prefix)
          }
          if (!YV || gV || lV && lV.getAttribute(YG) === jV && lV.getAttribute(wG) === wV) kV();
          else {
            VV.setAttribute(FV, wV), lV && VV.removeChild(lV);
            var OV = {
                iconName: null,
                prefix: null,
                transform: nG,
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
              tV = OV.extra;
            tV.attributes[gG] = GV, ik(YV, jV).then((function(iV) {
              var lV = QF(yV(yV({}, OV), {}, {
                  icons: {
                    main: iV,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: jV,
                  iconName: wV,
                  extra: tV,
                  watchable: !0
                })),
                fV = AV.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === GV ? VV.insertBefore(fV, VV.firstChild) : VV.appendChild(fV), fV.outerHTML = lV.map((function(VV) {
                return yF(VV)
              })).join("\n"), VV.removeAttribute(FV), kV()
            })).catch(iV)
          }
        } else kV()
      }))
    }

    function Sk(VV) {
      return Promise.all([vk(VV, "::before"), vk(VV, "::after")])
    }

    function Pk(VV) {
      return VV.parentNode !== document.head && !~OG.indexOf(VV.tagName.toUpperCase()) && !VV.getAttribute(gG) && (!VV.parentNode || "svg" !== VV.parentNode.tagName)
    }
    var Hk = function(VV) {
        return !!VV && tG.some((function(GV) {
          return VV.includes(GV)
        }))
      },
      nk = function(VV) {
        if (!VV) return [];
        var GV = new Set,
          FV = VV.split(/,(?![^()]*\))/).map((function(VV) {
            return VV.trim()
          }));
        FV = FV.flatMap((function(VV) {
          return VV.includes("(") ? VV : VV.split(",").map((function(VV) {
            return VV.trim()
          }))
        }));
        var kV, iV = lV(FV);
        try {
          for (iV.s(); !(kV = iV.n()).done;) {
            var fV = kV.value;
            if (Hk(fV)) {
              var KV = tG.reduce((function(VV, GV) {
                return VV.replace(GV, "")
              }), fV);
              "" !== KV && "*" !== KV && GV.add(KV)
            }
          }
        } catch (yV) {
          iV.e(yV)
        } finally {
          iV.f()
        }
        return GV
      };

    function xk(VV) {
      if (pV) {
        var GV;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) GV = VV;
        else if (SG.searchPseudoElementsFullScan) GV = VV.querySelectorAll("*");
        else {
          var FV, kV = new Set,
            iV = lV(document.styleSheets);
          try {
            for (iV.s(); !(FV = iV.n()).done;) {
              var fV = FV.value;
              try {
                var KV, yV = lV(fV.cssRules);
                try {
                  for (yV.s(); !(KV = yV.n()).done;) {
                    var IV, dV = KV.value,
                      XV = lV(nk(dV.selectorText));
                    try {
                      for (XV.s(); !(IV = XV.n()).done;) {
                        var MV = IV.value;
                        kV.add(MV)
                      }
                    } catch (jV) {
                      XV.e(jV)
                    } finally {
                      XV.f()
                    }
                  }
                } catch (jV) {
                  yV.e(jV)
                } finally {
                  yV.f()
                }
              } catch (RV) {
                SG.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(fV.href, " (").concat(RV.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (jV) {
            iV.e(jV)
          } finally {
            iV.f()
          }
          if (!kV.size) return;
          var LV = Array.from(kV).join(", ");
          try {
            GV = VV.querySelectorAll(LV)
          } catch (eV) {}
        }
        return new Promise((function(VV, FV) {
          var kV = sG(GV).filter(Pk).map(Sk),
            iV = Ik("searchPseudoElements");
          wk(), Promise.all(kV).then((function() {
            iV(), Ok(), VV()
          })).catch((function() {
            iV(), Ok(), FV()
          }))
        }))
      }
    }
    var sk = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(VV) {
              return VV.pseudoElementsCallback = xk, VV
            }
          }
        },
        provides: function(VV) {
          VV.pseudoElements2svg = function(VV) {
            var GV = VV.node,
              FV = void 0 === GV ? AV : GV;
            SG.searchPseudoElements && xk(FV)
          }
        }
      },
      Nk = !1,
      zk = function(VV) {
        return VV.toLowerCase().split(" ").reduce((function(VV, GV) {
          var FV = GV.toLowerCase().split("-"),
            kV = FV[0],
            iV = FV.slice(1).join("-");
          if (kV && "h" === iV) return VV.flipX = !0, VV;
          if (kV && "v" === iV) return VV.flipY = !0, VV;
          if (iV = parseFloat(iV), isNaN(iV)) return VV;
          switch (kV) {
            case "grow":
              VV.size = VV.size + iV;
              break;
            case "shrink":
              VV.size = VV.size - iV;
              break;
            case "left":
              VV.x = VV.x - iV;
              break;
            case "right":
              VV.x = VV.x + iV;
              break;
            case "up":
              VV.y = VV.y - iV;
              break;
            case "down":
              VV.y = VV.y + iV;
              break;
            case "rotate":
              VV.rotate = VV.rotate + iV
          }
          return VV
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      bk = {
        mixout: function() {
          return {
            parse: {
              transform: function(VV) {
                return zk(VV)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(VV, GV) {
              var FV = GV.getAttribute("data-fa-transform");
              return FV && (VV.transform = zk(FV)), VV
            }
          }
        },
        provides: function(VV) {
          VV.generateAbstractTransformGrouping = function(VV) {
            var GV = VV.main,
              FV = VV.transform,
              kV = VV.containerWidth,
              iV = VV.iconWidth,
              lV = {
                transform: "translate(".concat(kV / 2, " 256)")
              },
              fV = "translate(".concat(32 * FV.x, ", ").concat(32 * FV.y, ") "),
              KV = "scale(".concat(FV.size / 16 * (FV.flipX ? -1 : 1), ", ").concat(FV.size / 16 * (FV.flipY ? -1 : 1), ") "),
              IV = "rotate(".concat(FV.rotate, " 0 0)"),
              dV = {
                outer: lV,
                inner: {
                  transform: "".concat(fV, " ").concat(KV, " ").concat(IV)
                },
                path: {
                  transform: "translate(".concat(iV / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: yV({}, dV.outer),
              children: [{
                tag: "g",
                attributes: yV({}, dV.inner),
                children: [{
                  tag: GV.icon.tag,
                  children: GV.icon.children,
                  attributes: yV(yV({}, GV.icon.attributes), dV.path)
                }]
              }]
            }
          }
        }
      },
      hk = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Qk(VV) {
      var GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return VV.attributes && (VV.attributes.fill || GV) && (VV.attributes.fill = "black"), VV
    }
    var Vi = {
        hooks: function() {
          return {
            parseNodeAttributes: function(VV, GV) {
              var FV = GV.getAttribute("data-fa-mask"),
                kV = FV ? JF(FV.split(" ").map((function(VV) {
                  return VV.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return kV.prefix || (kV.prefix = mF()), VV.mask = kV, VV.maskId = GV.getAttribute("data-fa-mask-id"), VV
            }
          }
        },
        provides: function(VV) {
          VV.generateAbstractMask = function(VV) {
            var GV, FV = VV.children,
              kV = VV.attributes,
              iV = VV.main,
              lV = VV.mask,
              fV = VV.maskId,
              KV = VV.transform,
              IV = iV.width,
              dV = iV.icon,
              XV = lV.width,
              MV = lV.icon,
              LV = function(VV) {
                var GV = VV.transform,
                  FV = VV.containerWidth,
                  kV = VV.iconWidth,
                  iV = {
                    transform: "translate(".concat(FV / 2, " 256)")
                  },
                  lV = "translate(".concat(32 * GV.x, ", ").concat(32 * GV.y, ") "),
                  fV = "scale(".concat(GV.size / 16 * (GV.flipX ? -1 : 1), ", ").concat(GV.size / 16 * (GV.flipY ? -1 : 1), ") "),
                  KV = "rotate(".concat(GV.rotate, " 0 0)");
                return {
                  outer: iV,
                  inner: {
                    transform: "".concat(lV, " ").concat(fV, " ").concat(KV)
                  },
                  path: {
                    transform: "translate(".concat(kV / 2 * -1, " -256)")
                  }
                }
              }({
                transform: KV,
                containerWidth: XV,
                iconWidth: IV
              }),
              jV = {
                tag: "rect",
                attributes: yV(yV({}, hk), {}, {
                  fill: "white"
                })
              },
              RV = dV.children ? {
                children: dV.children.map(Qk)
              } : {},
              eV = {
                tag: "g",
                attributes: yV({}, LV.inner),
                children: [Qk(yV({
                  tag: dV.tag,
                  attributes: yV(yV({}, dV.attributes), LV.path)
                }, RV))]
              },
              gV = {
                tag: "g",
                attributes: yV({}, LV.outer),
                children: [eV]
              },
              YV = "mask-".concat(fV || xG()),
              wV = "clip-".concat(fV || xG()),
              oV = {
                tag: "mask",
                attributes: yV(yV({}, hk), {}, {
                  id: YV,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [jV, gV]
              },
              OV = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: wV
                  },
                  children: (GV = MV, "g" === GV.tag ? GV.children : [GV])
                }, oV]
              };
            return FV.push(OV, {
              tag: "rect",
              attributes: yV({
                fill: "currentColor",
                "clip-path": "url(#".concat(wV, ")"),
                mask: "url(#".concat(YV, ")")
              }, hk)
            }), {
              children: FV,
              attributes: kV
            }
          }
        }
      },
      Gi = {
        provides: function(VV) {
          var GV = !1;
          qV.matchMedia && (GV = qV.matchMedia("(prefers-reduced-motion: reduce)").matches), VV.missingIconAbstract = function() {
            var VV = [],
              FV = {
                fill: "currentColor"
              },
              kV = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            VV.push({
              tag: "path",
              attributes: yV(yV({}, FV), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var iV = yV(yV({}, kV), {}, {
                attributeName: "opacity"
              }),
              lV = {
                tag: "circle",
                attributes: yV(yV({}, FV), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return GV || lV.children.push({
              tag: "animate",
              attributes: yV(yV({}, kV), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: yV(yV({}, iV), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), VV.push(lV), VV.push({
              tag: "path",
              attributes: yV(yV({}, FV), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: GV ? [] : [{
                tag: "animate",
                attributes: yV(yV({}, iV), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), GV || VV.push({
              tag: "path",
              attributes: yV(yV({}, FV), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: yV(yV({}, iV), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: VV
            }
          }
        }
      };
    ! function(VV, GV) {
      var FV = GV.mixoutsTo;
      ZF = VV, WF = {}, Object.keys(vF).forEach((function(VV) {
        -1 === SF.indexOf(VV) && delete vF[VV]
      })), ZF.forEach((function(VV) {
        var GV = VV.mixout ? VV.mixout() : {};
        if (Object.keys(GV).forEach((function(VV) {
            "function" === typeof GV[VV] && (FV[VV] = GV[VV]), "object" === MV(GV[VV]) && Object.keys(GV[VV]).forEach((function(kV) {
              FV[VV] || (FV[VV] = {}), FV[VV][kV] = GV[VV][kV]
            }))
          })), VV.hooks) {
          var kV = VV.hooks();
          Object.keys(kV).forEach((function(VV) {
            WF[VV] || (WF[VV] = []), WF[VV].push(kV[VV])
          }))
        }
        VV.provides && VV.provides(vF)
      }))
    }([FF, Dk, Ck, Uk, Jk, sk, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              wk(), Nk = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            qk(PF("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            tk && tk.disconnect()
          },
          watch: function(VV) {
            var GV = VV.observeMutationsRoot;
            Nk ? Ok() : qk(PF("mutationObserverCallbacks", {
              observeMutationsRoot: GV
            }))
          }
        }
      }
    }, bk, Vi, Gi, {
      hooks: function() {
        return {
          parseNodeAttributes: function(VV, GV) {
            var FV = GV.getAttribute("data-fa-symbol"),
              kV = null !== FV && ("" === FV || FV);
            return VV.symbol = kV, VV
          }
        }
      }
    }], {
      mixoutsTo: zF
    });
    var Fi = zF.noAuto,
      ki = zF.config,
      ii = zF.library,
      li = zF.dom,
      fi = zF.parse,
      Ki = zF.findIconDefinition,
      yi = zF.toHtml,
      Ii = zF.icon,
      di = zF.layer,
      Xi = zF.text,
      Mi = zF.counter
  },
  10573: VV => {
    VV.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);