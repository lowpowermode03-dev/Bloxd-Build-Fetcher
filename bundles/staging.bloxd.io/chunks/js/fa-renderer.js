/*! For license information please see emduab.fa-renderer.642e4be2.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11440: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      FontAwesomeIcon: () => LU
    });
    var EU = aU(11438),
      cU = aU(8846),
      XU = aU.n(cU),
      dU = aU(76);

    function HU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function sU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function hU(UU) {
      if (Array.isArray(UU)) return HU(UU)
    }

    function DU(UU, pU, aU) {
      return (pU = WU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function vU(UU) {
      if ("undefined" != typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function AU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function nU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function MU() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function KU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function VU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? KU(Object(aU), !0).forEach((function(pU) {
          DU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : KU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function bU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = CU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], -1 === pU.indexOf(aU) && {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function CU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if ({}.hasOwnProperty.call(UU, EU)) {
          if (-1 !== pU.indexOf(EU)) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function rU(UU, pU) {
      return sU(UU) || AU(UU, pU) || lU(UU, pU) || nU()
    }

    function TU(UU) {
      return hU(UU) || vU(UU) || lU(UU) || MU()
    }

    function fU(UU, pU) {
      if ("object" != typeof UU || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != typeof EU) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function WU(UU) {
      var pU = fU(UU, "string");
      return "symbol" == typeof pU ? pU : pU + ""
    }

    function qU(UU) {
      return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, qU(UU)
    }

    function lU(UU, pU) {
      if (UU) {
        if ("string" == typeof UU) return HU(UU, pU);
        var aU = {}.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? HU(UU, pU) : void 0
      }
    }
    var RU;
    try {
      var FU = aU(11443);
      RU = FU.version
    } catch (SU) {
      RU = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function PU(UU) {
      var pU = UU.beat,
        aU = UU.fade,
        EU = UU.beatFade,
        cU = UU.bounce,
        XU = UU.shake,
        dU = UU.flash,
        HU = UU.spin,
        sU = UU.spinPulse,
        hU = UU.spinReverse,
        vU = UU.pulse,
        AU = UU.fixedWidth,
        nU = UU.inverse,
        MU = UU.border,
        KU = UU.listItem,
        VU = UU.flip,
        bU = UU.size,
        CU = UU.rotation,
        rU = UU.pull,
        TU = UU.swapOpacity,
        fU = UU.rotateBy,
        WU = UU.widthAuto,
        qU = IU(RU, "7.0.0"),
        lU = DU(DU(DU(DU(DU(DU({
          "fa-beat": pU,
          "fa-fade": aU,
          "fa-beat-fade": EU,
          "fa-bounce": cU,
          "fa-shake": XU,
          "fa-flash": dU,
          "fa-spin": HU,
          "fa-spin-reverse": hU,
          "fa-spin-pulse": sU,
          "fa-pulse": vU,
          "fa-fw": AU,
          "fa-inverse": nU,
          "fa-border": MU,
          "fa-li": KU,
          "fa-flip": !0 === VU,
          "fa-flip-horizontal": "horizontal" === VU || "both" === VU,
          "fa-flip-vertical": "vertical" === VU || "both" === VU
        }, "fa-".concat(bU), "undefined" !== typeof bU && null !== bU), "fa-rotate-".concat(CU), "undefined" !== typeof CU && null !== CU && 0 !== CU), "fa-pull-".concat(rU), "undefined" !== typeof rU && null !== rU), "fa-swap-opacity", TU), "fa-rotate-by", qU && fU), "fa-width-auto", qU && WU);
      return Object.keys(lU).map((function(UU) {
        return lU[UU] ? UU : null
      })).filter((function(UU) {
        return UU
      }))
    }

    function IU(UU, pU) {
      for (var aU = rU(UU.split("-"), 2), EU = aU[0], cU = aU[1], XU = rU(pU.split("-"), 2), dU = XU[0], HU = XU[1], sU = EU.split("."), hU = dU.split("."), DU = 0; DU < Math.max(sU.length, hU.length); DU++) {
        var vU = sU[DU] || "0",
          AU = hU[DU] || "0",
          nU = parseInt(vU, 10),
          MU = parseInt(AU, 10);
        if (nU !== MU) return nU > MU
      }
      for (var KU = 0; KU < Math.max(sU.length, hU.length); KU++) {
        var VU = sU[KU] || "0",
          bU = hU[KU] || "0";
        if (VU !== bU && VU.length !== bU.length) return VU.length < bU.length
      }
      return !(cU && !HU)
    }

    function ZU(UU) {
      return pU = UU, (pU -= 0) === pU ? UU : (UU = UU.replace(/[\-_\s]+(.)?/g, (function(UU, pU) {
        return pU ? pU.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + UU.substr(1);
      var pU
    }
    var xU = ["style"];
    var zU = !1;
    try {
      zU = !0
    } catch (SU) {}

    function BU() {
      var UU;
      !zU && console && "function" === typeof console.error && (UU = console).error.apply(UU, arguments)
    }

    function uU(UU) {
      return UU && "object" === qU(UU) && UU.prefix && UU.iconName && UU.icon ? UU : EU.parse.icon ? EU.parse.icon(UU) : null === UU ? null : UU && "object" === qU(UU) && UU.prefix && UU.iconName ? UU : Array.isArray(UU) && 2 === UU.length ? {
        prefix: UU[0],
        iconName: UU[1]
      } : "string" === typeof UU ? {
        prefix: "fas",
        iconName: UU
      } : void 0
    }

    function YU(UU, pU) {
      return Array.isArray(pU) && pU.length > 0 || !Array.isArray(pU) && pU ? DU({}, UU, pU) : {}
    }
    var NU = {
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
      LU = dU.forwardRef((function(UU, pU) {
        var aU = VU(VU({}, NU), UU),
          cU = aU.icon,
          XU = aU.mask,
          dU = aU.symbol,
          HU = aU.className,
          sU = aU.title,
          hU = aU.titleId,
          DU = aU.maskId,
          vU = uU(cU),
          AU = YU("classes", [].concat(TU(PU(aU)), TU((HU || "").split(" ")))),
          nU = YU("transform", "string" === typeof aU.transform ? EU.parse.transform(aU.transform) : aU.transform),
          MU = YU("mask", uU(XU)),
          KU = (0, EU.icon)(vU, VU(VU(VU(VU({}, AU), nU), MU), {}, {
            symbol: dU,
            title: sU,
            titleId: hU,
            maskId: DU
          }));
        if (!KU) return BU("Could not find icon", vU), null;
        var bU = KU.abstract,
          CU = {
            ref: pU
          };
        return Object.keys(aU).forEach((function(UU) {
          NU.hasOwnProperty(UU) || (CU[UU] = aU[UU])
        })), GU(bU[0], CU)
      }));
    LU.displayName = "FontAwesomeIcon", LU.propTypes = {
      beat: XU().bool,
      border: XU().bool,
      beatFade: XU().bool,
      bounce: XU().bool,
      className: XU().string,
      fade: XU().bool,
      flash: XU().bool,
      mask: XU().oneOfType([XU().object, XU().array, XU().string]),
      maskId: XU().string,
      fixedWidth: XU().bool,
      inverse: XU().bool,
      flip: XU().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: XU().oneOfType([XU().object, XU().array, XU().string]),
      listItem: XU().bool,
      pull: XU().oneOf(["right", "left"]),
      pulse: XU().bool,
      rotation: XU().oneOf([0, 90, 180, 270]),
      rotateBy: XU().bool,
      shake: XU().bool,
      size: XU().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: XU().bool,
      spinPulse: XU().bool,
      spinReverse: XU().bool,
      symbol: XU().oneOfType([XU().bool, XU().string]),
      title: XU().string,
      titleId: XU().string,
      transform: XU().oneOfType([XU().string, XU().object]),
      swapOpacity: XU().bool,
      widthAuto: XU().bool
    };
    var GU = function UU(pU, aU) {
      var EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof aU) return aU;
      var cU = (aU.children || []).map((function(aU) {
          return UU(pU, aU)
        })),
        XU = Object.keys(aU.attributes || {}).reduce((function(UU, pU) {
          var EU = aU.attributes[pU];
          switch (pU) {
            case "class":
              UU.attrs.className = EU, delete aU.attributes.class;
              break;
            case "style":
              UU.attrs.style = EU.split(";").map((function(UU) {
                return UU.trim()
              })).filter((function(UU) {
                return UU
              })).reduce((function(UU, pU) {
                var aU, EU = pU.indexOf(":"),
                  cU = ZU(pU.slice(0, EU)),
                  XU = pU.slice(EU + 1).trim();
                return cU.startsWith("webkit") ? UU[(aU = cU, aU.charAt(0).toUpperCase() + aU.slice(1))] = XU : UU[cU] = XU, UU
              }), {});
              break;
            default:
              0 === pU.indexOf("aria-") || 0 === pU.indexOf("data-") ? UU.attrs[pU.toLowerCase()] = EU : UU.attrs[ZU(pU)] = EU
          }
          return UU
        }), {
          attrs: {}
        }),
        dU = EU.style,
        HU = void 0 === dU ? {} : dU,
        sU = bU(EU, xU);
      return XU.attrs.style = VU(VU({}, XU.attrs.style), HU), pU.apply(void 0, [aU.tag, VU(VU({}, XU.attrs), sU)].concat(TU(cU)))
    }.bind(null, dU.createElement)
  },
  8855: (UU, pU, aU) => {
    var EU = aU(8862);

    function cU() {}

    function XU() {}
    XU.resetWarningCache = cU, UU.exports = function() {
      function UU(UU, pU, aU, cU, XU, dU) {
        if (dU !== EU) {
          var HU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw HU.name = "Invariant Violation", HU
        }
      }

      function pU() {
        return UU
      }
      UU.isRequired = UU;
      var aU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: pU,
        element: UU,
        elementType: UU,
        instanceOf: pU,
        node: UU,
        objectOf: pU,
        oneOf: pU,
        oneOfType: pU,
        shape: pU,
        exact: pU,
        checkPropTypes: XU,
        resetWarningCache: cU
      };
      return aU.PropTypes = aU, aU
    }
  },
  8846: (UU, pU, aU) => {
    UU.exports = aU(8855)()
  },
  8862: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11438: (UU, pU, aU) => {
    function EU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function cU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function XU(UU) {
      if (Array.isArray(UU)) return EU(UU)
    }

    function dU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function HU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, TU(EU.key), EU)
      }
    }

    function sU(UU, pU, aU) {
      return pU && HU(UU.prototype, pU), aU && HU(UU, aU), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), UU
    }

    function hU(UU, pU) {
      var aU = "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (!aU) {
        if (Array.isArray(UU) || (aU = WU(UU)) || pU && UU && "number" == typeof UU.length) {
          aU && (UU = aU);
          var EU = 0,
            cU = function() {};
          return {
            s: cU,
            n: function() {
              return EU >= UU.length ? {
                done: !0
              } : {
                done: !1,
                value: UU[EU++]
              }
            },
            e: function(UU) {
              throw UU
            },
            f: cU
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var XU, dU = !0,
        HU = !1;
      return {
        s: function() {
          aU = aU.call(UU)
        },
        n: function() {
          var UU = aU.next();
          return dU = UU.done, UU
        },
        e: function(UU) {
          HU = !0, XU = UU
        },
        f: function() {
          try {
            dU || null == aU.return || aU.return()
          } finally {
            if (HU) throw XU
          }
        }
      }
    }

    function DU(UU, pU, aU) {
      return (pU = TU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function vU(UU) {
      if ("undefined" != typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function AU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function nU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function MU() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function KU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function VU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? KU(Object(aU), !0).forEach((function(pU) {
          DU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : KU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function bU(UU, pU) {
      return cU(UU) || AU(UU, pU) || WU(UU, pU) || nU()
    }

    function CU(UU) {
      return XU(UU) || vU(UU) || WU(UU) || MU()
    }

    function rU(UU, pU) {
      if ("object" != typeof UU || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != typeof EU) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function TU(UU) {
      var pU = rU(UU, "string");
      return "symbol" == typeof pU ? pU : pU + ""
    }

    function fU(UU) {
      return fU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, fU(UU)
    }

    function WU(UU, pU) {
      if (UU) {
        if ("string" == typeof UU) return EU(UU, pU);
        var aU = {}.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? EU(UU, pU) : void 0
      }
    }
    aU.r(pU), aU.d(pU, {
      api: () => CE,
      config: () => Lc,
      counter: () => yc,
      dom: () => Sc,
      findIconDefinition: () => jc,
      icon: () => Qc,
      layer: () => tc,
      library: () => Gc,
      noAuto: () => Nc,
      parse: () => ic,
      text: () => Jc,
      toHtml: () => ec
    });
    var qU = function() {},
      lU = {},
      RU = {},
      FU = null,
      PU = {
        mark: qU,
        measure: qU
      };
    try {
      "undefined" !== typeof window && (lU = window), "undefined" !== typeof document && (RU = document), "undefined" !== typeof MutationObserver && (FU = MutationObserver), "undefined" !== typeof performance && (PU = performance)
    } catch (OU) {}
    var IU, ZU, xU = (lU.navigator || {}).userAgent,
      zU = void 0 === xU ? "" : xU,
      BU = lU,
      uU = RU,
      YU = FU,
      NU = PU,
      LU = (BU.document, !!uU.documentElement && !!uU.head && "function" === typeof uU.addEventListener && "function" === typeof uU.createElement),
      GU = ~zU.indexOf("MSIE") || ~zU.indexOf("Trident/"),
      SU = {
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
      iU = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      jU = "classic",
      eU = "duotone",
      QU = "sharp",
      tU = "sharp-duotone",
      JU = "chisel",
      yU = "etch",
      kU = "graphite",
      oU = "jelly",
      gU = "jelly-duo",
      mU = "jelly-fill",
      wU = "notdog",
      OU = "notdog-duo",
      Up = "slab",
      pp = "slab-press",
      ap = "thumbprint",
      Ep = "utility",
      cp = "utility-duo",
      Xp = "utility-fill",
      dp = "whiteboard",
      Hp = [jU, eU, QU, tU, JU, yU, kU, oU, gU, mU, wU, OU, Up, pp, ap, Ep, cp, Xp, dp],
      sp = (DU(DU(DU(DU(DU(DU(DU(DU(DU(DU(IU = {}, jU, "Classic"), eU, "Duotone"), QU, "Sharp"), tU, "Sharp Duotone"), JU, "Chisel"), yU, "Etch"), kU, "Graphite"), oU, "Jelly"), gU, "Jelly Duo"), mU, "Jelly Fill"), DU(DU(DU(DU(DU(DU(DU(DU(DU(IU, wU, "Notdog"), OU, "Notdog Duo"), Up, "Slab"), pp, "Slab Press"), ap, "Thumbprint"), Ep, "Utility"), cp, "Utility Duo"), Xp, "Utility Fill"), dp, "Whiteboard"), new Map([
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
      hp = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      Dp = {
        fak: "kit",
        "fa-kit": "kit"
      },
      vp = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Ap = (DU(DU({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      np = {
        "kit-duotone": "fakd"
      },
      Mp = "duotone-group",
      Kp = "swap-opacity",
      Vp = "primary",
      bp = "secondary",
      Cp = (DU(DU(DU(DU(DU(DU(DU(DU(DU(DU(ZU = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), DU(DU(DU(DU(DU(DU(DU(DU(DU(ZU, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), DU(DU({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      rp = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Tp = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      fp = Tp.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Wp = [].concat(CU(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Mp, Kp, Vp, bp]).concat(Tp.map((function(UU) {
        return "".concat(UU, "x")
      }))).concat(fp.map((function(UU) {
        return "w-".concat(UU)
      }))),
      qp = "___FONT_AWESOME___",
      lp = "svg-inline--fa",
      Rp = "data-fa-i2svg",
      Fp = "data-fa-pseudo-element",
      Pp = "data-prefix",
      Ip = "data-icon",
      Zp = "fontawesome-i2svg",
      xp = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      zp = ["::before", "::after", ":before", ":after"],
      Bp = function() {
        try {
          return !0
        } catch (UU) {
          return !1
        }
      }();

    function Yp(UU) {
      return new Proxy(UU, {
        get: function(UU, pU) {
          return pU in UU ? UU[pU] : UU[jU]
        }
      })
    }
    var Np = VU({}, SU);
    Np[jU] = VU(VU(VU(VU({}, {
      "fa-duotone": "duotone"
    }), SU[jU]), Dp), vp);
    var Lp = Yp(Np),
      Gp = VU({}, {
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
    Gp[jU] = VU(VU(VU(VU({}, {
      duotone: "fad"
    }), Gp[jU]), Ap), np);
    var Sp = Yp(Gp),
      ip = VU({}, Cp);
    ip[jU] = VU(VU({}, ip[jU]), {
      fak: "fa-kit"
    });
    var jp = Yp(ip),
      ep = VU({}, {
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
    ep[jU] = VU(VU({}, ep[jU]), {
      "fa-kit": "fak"
    });
    Yp(ep);
    var Qp = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      tp = "fa-layers-text",
      Jp = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      yp = (Yp(VU({}, {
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
      kp = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      op = [].concat(CU(["kit"]), CU(Wp)),
      gp = BU.FontAwesomeConfig || {};

    function mp(UU) {
      var pU = uU.querySelector("script[" + UU + "]");
      if (pU) return pU.getAttribute(UU)
    }

    function wp(UU) {
      return "" === UU || "false" !== UU && ("true" === UU || UU)
    }
    if (uU && "function" === typeof uU.querySelector) {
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
      ].forEach((function(UU) {
        var pU = bU(UU, 2),
          aU = pU[0],
          EU = pU[1],
          cU = wp(mp(aU));
        void 0 !== cU && null !== cU && (gp[EU] = cU)
      }))
    }
    var Op = {
      styleDefault: "solid",
      familyDefault: jU,
      cssPrefix: "fa",
      replacementClass: lp,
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
    gp.familyPrefix && (gp.cssPrefix = gp.familyPrefix);
    var Ua = VU(VU({}, Op), gp);
    Ua.autoReplaceSvg || (Ua.observeMutations = !1);
    var pa = {};
    Object.keys(Op).forEach((function(UU) {
      Object.defineProperty(pa, UU, {
        enumerable: !0,
        set: function(pU) {
          Ua[UU] = pU, aa.forEach((function(UU) {
            return UU(pa)
          }))
        },
        get: function() {
          return Ua[UU]
        }
      })
    })), Object.defineProperty(pa, "familyPrefix", {
      enumerable: !0,
      set: function(UU) {
        Ua.cssPrefix = UU, aa.forEach((function(UU) {
          return UU(pa)
        }))
      },
      get: function() {
        return Ua.cssPrefix
      }
    }), BU.FontAwesomeConfig = pa;
    var aa = [];
    var Ea = 16,
      ca = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Xa(UU) {
      if (UU && LU) {
        var pU = uU.createElement("style");
        pU.setAttribute("type", "text/css"), pU.innerHTML = UU;
        for (var aU = uU.head.childNodes, EU = null, cU = aU.length - 1; cU > -1; cU--) {
          var XU = aU[cU],
            dU = (XU.tagName || "").toUpperCase();
          ["STYLE", "LINK"].indexOf(dU) > -1 && (EU = XU)
        }
        return uU.head.insertBefore(pU, EU), UU
      }
    }

    function da() {
      for (var UU = 12, pU = ""; UU-- > 0;) pU += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return pU
    }

    function Ha(UU) {
      for (var pU = [], aU = (UU || []).length >>> 0; aU--;) pU[aU] = UU[aU];
      return pU
    }

    function sa(UU) {
      return UU.classList ? Ha(UU.classList) : (UU.getAttribute("class") || "").split(" ").filter((function(UU) {
        return UU
      }))
    }

    function ha(UU) {
      return "".concat(UU).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Da(UU) {
      return Object.keys(UU || {}).reduce((function(pU, aU) {
        return pU + "".concat(aU, '="').concat(ha(UU[aU]), '" ')
      }), "").trim()
    }

    function va(UU) {
      return Object.keys(UU || {}).reduce((function(pU, aU) {
        return pU + "".concat(aU, ": ").concat(UU[aU].trim(), ";")
      }), "")
    }

    function Aa(UU) {
      return UU.size !== ca.size || UU.x !== ca.x || UU.y !== ca.y || UU.rotate !== ca.rotate || UU.flipX || UU.flipY
    }

    function na(UU) {
      var pU = UU.transform,
        aU = UU.containerWidth,
        EU = UU.iconWidth,
        cU = {
          transform: "translate(".concat(aU / 2, " 256)")
        },
        XU = "translate(".concat(32 * pU.x, ", ").concat(32 * pU.y, ") "),
        dU = "scale(".concat(pU.size / 16 * (pU.flipX ? -1 : 1), ", ").concat(pU.size / 16 * (pU.flipY ? -1 : 1), ") "),
        HU = "rotate(".concat(pU.rotate, " 0 0)");
      return {
        outer: cU,
        inner: {
          transform: "".concat(XU, " ").concat(dU, " ").concat(HU)
        },
        path: {
          transform: "translate(".concat(EU / 2 * -1, " -256)")
        }
      }
    }

    function Ma(UU) {
      var pU = UU.transform,
        aU = UU.width,
        EU = void 0 === aU ? 16 : aU,
        cU = UU.height,
        XU = void 0 === cU ? 16 : cU,
        dU = UU.startCentered,
        HU = void 0 !== dU && dU,
        sU = "";
      return sU += HU && GU ? "translate(".concat(pU.x / Ea - EU / 2, "em, ").concat(pU.y / Ea - XU / 2, "em) ") : HU ? "translate(calc(-50% + ".concat(pU.x / Ea, "em), calc(-50% + ").concat(pU.y / Ea, "em)) ") : "translate(".concat(pU.x / Ea, "em, ").concat(pU.y / Ea, "em) "), sU += "scale(".concat(pU.size / Ea * (pU.flipX ? -1 : 1), ", ").concat(pU.size / Ea * (pU.flipY ? -1 : 1), ") "), sU += "rotate(".concat(pU.rotate, "deg) ")
    }

    function Ka() {
      var UU = "fa",
        pU = lp,
        aU = pa.cssPrefix,
        EU = pa.replacementClass,
        cU = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (aU !== UU || EU !== pU) {
        var XU = new RegExp("\\.".concat(UU, "\\-"), "g"),
          dU = new RegExp("\\--".concat(UU, "\\-"), "g"),
          HU = new RegExp("\\.".concat(pU), "g");
        cU = cU.replace(XU, ".".concat(aU, "-")).replace(dU, "--".concat(aU, "-")).replace(HU, ".".concat(EU))
      }
      return cU
    }
    var Va = !1;

    function ba() {
      pa.autoAddCss && !Va && (Xa(Ka()), Va = !0)
    }
    var Ca = {
        mixout: function() {
          return {
            dom: {
              css: Ka,
              insertCss: ba
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              ba()
            },
            beforeI2svg: function() {
              ba()
            }
          }
        }
      },
      ra = BU || {};
    ra[qp] || (ra[qp] = {}), ra[qp].styles || (ra[qp].styles = {}), ra[qp].hooks || (ra[qp].hooks = {}), ra[qp].shims || (ra[qp].shims = []);
    var Ta = ra[qp],
      fa = [],
      Wa = function() {
        uU.removeEventListener("DOMContentLoaded", Wa), qa = 1, fa.map((function(UU) {
          return UU()
        }))
      },
      qa = !1;

    function la(UU) {
      var pU = UU.tag,
        aU = UU.attributes,
        EU = void 0 === aU ? {} : aU,
        cU = UU.children,
        XU = void 0 === cU ? [] : cU;
      return "string" === typeof UU ? ha(UU) : "<".concat(pU, " ").concat(Da(EU), ">").concat(XU.map(la).join(""), "</").concat(pU, ">")
    }

    function Ra(UU, pU, aU) {
      if (UU && UU[pU] && UU[pU][aU]) return {
        prefix: pU,
        iconName: aU,
        icon: UU[pU][aU]
      }
    }
    LU && ((qa = (uU.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(uU.readyState)) || uU.addEventListener("DOMContentLoaded", Wa));
    var Fa = function(UU, pU) {
        return function(aU, EU, cU, XU) {
          return UU.call(pU, aU, EU, cU, XU)
        }
      },
      Pa = function(UU, pU, aU, EU) {
        var cU, XU, dU, HU = Object.keys(UU),
          sU = HU.length,
          hU = void 0 !== EU ? Fa(pU, EU) : pU;
        for (void 0 === aU ? (cU = 1, dU = UU[HU[0]]) : (cU = 0, dU = aU); cU < sU; cU++) dU = hU(dU, UU[XU = HU[cU]], XU, UU);
        return dU
      };

    function Ia(UU) {
      return 1 !== CU(UU).length ? null : UU.codePointAt(0).toString(16)
    }

    function Za(UU) {
      return Object.keys(UU).reduce((function(pU, aU) {
        var EU = UU[aU];
        return !!EU.icon ? pU[EU.iconName] = EU.icon : pU[aU] = EU, pU
      }), {})
    }

    function xa(UU, pU) {
      var aU = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        EU = void 0 !== aU && aU,
        cU = Za(pU);
      "function" !== typeof Ta.hooks.addPack || EU ? Ta.styles[UU] = VU(VU({}, Ta.styles[UU] || {}), cU) : Ta.hooks.addPack(UU, Za(pU)), "fas" === UU && xa("fa", pU)
    }
    var za = Ta.styles,
      Ba = Ta.shims,
      ua = Object.keys(jp),
      Ya = ua.reduce((function(UU, pU) {
        return UU[pU] = Object.keys(jp[pU]), UU
      }), {}),
      Na = null,
      La = {},
      Ga = {},
      Sa = {},
      ia = {},
      ja = {};

    function ea(UU, pU) {
      var aU, EU = pU.split("-"),
        cU = EU[0],
        XU = EU.slice(1).join("-");
      return cU !== UU || "" === XU || (aU = XU, ~op.indexOf(aU)) ? null : XU
    }
    var Qa, ta = function() {
      var UU = function(UU) {
        return Pa(za, (function(pU, aU, EU) {
          return pU[EU] = Pa(aU, UU, {}), pU
        }), {})
      };
      La = UU((function(UU, pU, aU) {
        (pU[3] && (UU[pU[3]] = aU), pU[2]) && pU[2].filter((function(UU) {
          return "number" === typeof UU
        })).forEach((function(pU) {
          UU[pU.toString(16)] = aU
        }));
        return UU
      })), Ga = UU((function(UU, pU, aU) {
        (UU[aU] = aU, pU[2]) && pU[2].filter((function(UU) {
          return "string" === typeof UU
        })).forEach((function(pU) {
          UU[pU] = aU
        }));
        return UU
      })), ja = UU((function(UU, pU, aU) {
        var EU = pU[2];
        return UU[aU] = aU, EU.forEach((function(pU) {
          UU[pU] = aU
        })), UU
      }));
      var pU = "far" in za || pa.autoFetchSvg,
        aU = Pa(Ba, (function(UU, aU) {
          var EU = aU[0],
            cU = aU[1],
            XU = aU[2];
          return "far" !== cU || pU || (cU = "fas"), "string" === typeof EU && (UU.names[EU] = {
            prefix: cU,
            iconName: XU
          }), "number" === typeof EU && (UU.unicodes[EU.toString(16)] = {
            prefix: cU,
            iconName: XU
          }), UU
        }), {
          names: {},
          unicodes: {}
        });
      Sa = aU.names, ia = aU.unicodes, Na = wa(pa.styleDefault, {
        family: pa.familyDefault
      })
    };

    function Ja(UU, pU) {
      return (La[UU] || {})[pU]
    }

    function ya(UU, pU) {
      return (ja[UU] || {})[pU]
    }

    function ka(UU) {
      return Sa[UU] || {
        prefix: null,
        iconName: null
      }
    }

    function oa(UU) {
      var pU = ia[UU],
        aU = Ja("fas", UU);
      return pU || (aU ? {
        prefix: "fas",
        iconName: aU
      } : null) || {
        prefix: null,
        iconName: null
      }
    }

    function ga() {
      return Na
    }
    Qa = function(UU) {
      Na = wa(UU.styleDefault, {
        family: pa.familyDefault
      })
    }, aa.push(Qa), ta();

    function ma(UU) {
      var pU = jU,
        aU = ua.reduce((function(UU, pU) {
          return UU[pU] = "".concat(pa.cssPrefix, "-").concat(pU), UU
        }), {});
      return Hp.forEach((function(EU) {
        (UU.includes(aU[EU]) || UU.some((function(UU) {
          return Ya[EU].includes(UU)
        }))) && (pU = EU)
      })), pU
    }

    function wa(UU) {
      var pU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        aU = void 0 === pU ? jU : pU,
        EU = Lp[aU][UU];
      if (aU === eU && !UU) return "fad";
      var cU = Sp[aU][UU] || Sp[aU][EU],
        XU = UU in Ta.styles ? UU : null;
      return cU || XU || null
    }

    function Oa(UU) {
      var pU = [],
        aU = null;
      return UU.forEach((function(UU) {
        var EU = ea(pa.cssPrefix, UU);
        EU ? aU = EU : UU && pU.push(UU)
      })), {
        iconName: aU,
        rest: pU
      }
    }

    function UE(UU) {
      return UU.sort().filter((function(UU, pU, aU) {
        return aU.indexOf(UU) === pU
      }))
    }
    var pE = rp.concat(hp);

    function aE(UU) {
      var pU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        aU = void 0 !== pU && pU,
        EU = null,
        cU = UE(UU.filter((function(UU) {
          return pE.includes(UU)
        }))),
        XU = UE(UU.filter((function(UU) {
          return !pE.includes(UU)
        }))),
        dU = bU(cU.filter((function(UU) {
          return EU = UU, !iU.includes(UU)
        })), 1)[0],
        HU = void 0 === dU ? null : dU,
        sU = ma(cU),
        hU = VU(VU({}, Oa(XU)), {}, {
          prefix: wa(HU, {
            family: sU
          })
        });
      return VU(VU(VU({}, hU), dE({
        values: UU,
        family: sU,
        styles: za,
        config: pa,
        canonical: hU,
        givenPrefix: EU
      })), EE(aU, EU, hU))
    }

    function EE(UU, pU, aU) {
      var EU = aU.prefix,
        cU = aU.iconName;
      if (UU || !EU || !cU) return {
        prefix: EU,
        iconName: cU
      };
      var XU = "fa" === pU ? ka(cU) : {},
        dU = ya(EU, cU);
      return cU = XU.iconName || dU || cU, "far" !== (EU = XU.prefix || EU) || za.far || !za.fas || pa.autoFetchSvg || (EU = "fas"), {
        prefix: EU,
        iconName: cU
      }
    }
    var cE = Hp.filter((function(UU) {
        return UU !== jU || UU !== eU
      })),
      XE = Object.keys(Cp).filter((function(UU) {
        return UU !== jU
      })).map((function(UU) {
        return Object.keys(Cp[UU])
      })).flat();

    function dE(UU) {
      var pU = UU.values,
        aU = UU.family,
        EU = UU.canonical,
        cU = UU.givenPrefix,
        XU = void 0 === cU ? "" : cU,
        dU = UU.styles,
        HU = void 0 === dU ? {} : dU,
        sU = UU.config,
        hU = void 0 === sU ? {} : sU,
        DU = aU === eU,
        vU = pU.includes("fa-duotone") || pU.includes("fad"),
        AU = "duotone" === hU.familyDefault,
        nU = "fad" === EU.prefix || "fa-duotone" === EU.prefix;
      if ((!DU && (vU || AU || nU) && (EU.prefix = "fad"), (pU.includes("fa-brands") || pU.includes("fab")) && (EU.prefix = "fab"), !EU.prefix && cE.includes(aU)) && (Object.keys(HU).find((function(UU) {
          return XE.includes(UU)
        })) || hU.autoFetchSvg)) {
        var MU = sp.get(aU).defaultShortPrefixId;
        EU.prefix = MU, EU.iconName = ya(EU.prefix, EU.iconName) || EU.iconName
      }
      return "fa" !== EU.prefix && "fa" !== XU || (EU.prefix = ga() || "fas"), EU
    }
    var HE = function() {
        return sU((function UU() {
          dU(this, UU), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var UU = this, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
            var cU = aU.reduce(this._pullDefinitions, {});
            Object.keys(cU).forEach((function(pU) {
              UU.definitions[pU] = VU(VU({}, UU.definitions[pU] || {}), cU[pU]), xa(pU, cU[pU]);
              var aU = jp[jU][pU];
              aU && xa(aU, cU[pU]), ta()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(UU, pU) {
            var aU = pU.prefix && pU.iconName && pU.icon ? {
              0: pU
            } : pU;
            return Object.keys(aU).map((function(pU) {
              var EU = aU[pU],
                cU = EU.prefix,
                XU = EU.iconName,
                dU = EU.icon,
                HU = dU[2];
              UU[cU] || (UU[cU] = {}), HU.length > 0 && HU.forEach((function(pU) {
                "string" === typeof pU && (UU[cU][pU] = dU)
              })), UU[cU][XU] = dU
            })), UU
          }
        }])
      }(),
      sE = [],
      hE = {},
      DE = {},
      vE = Object.keys(DE);

    function AE(UU, pU) {
      for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU];
      return (hE[UU] || []).forEach((function(UU) {
        pU = UU.apply(null, [pU].concat(EU))
      })), pU
    }

    function nE(UU) {
      for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
      (hE[UU] || []).forEach((function(UU) {
        UU.apply(null, aU)
      }))
    }

    function ME() {
      var UU = arguments[0],
        pU = Array.prototype.slice.call(arguments, 1);
      return DE[UU] ? DE[UU].apply(null, pU) : void 0
    }

    function KE(UU) {
      "fa" === UU.prefix && (UU.prefix = "fas");
      var pU = UU.iconName,
        aU = UU.prefix || ga();
      if (pU) return pU = ya(aU, pU) || pU, Ra(VE.definitions, aU, pU) || Ra(Ta.styles, aU, pU)
    }
    var VE = new HE,
      bE = {
        i2svg: function() {
          var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LU ? (nE("beforeI2svg", UU), ME("pseudoElements2svg", UU), ME("i2svg", UU)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var UU, pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            aU = pU.autoReplaceSvgRoot;
          !1 === pa.autoReplaceSvg && (pa.autoReplaceSvg = !0), pa.observeMutations = !0, UU = function() {
            rE({
              autoReplaceSvgRoot: aU
            }), nE("watch", pU)
          }, LU && (qa ? setTimeout(UU, 0) : fa.push(UU))
        }
      },
      CE = {
        noAuto: function() {
          pa.autoReplaceSvg = !1, pa.observeMutations = !1, nE("noAuto")
        },
        config: pa,
        dom: bE,
        parse: {
          icon: function(UU) {
            if (null === UU) return null;
            if ("object" === fU(UU) && UU.prefix && UU.iconName) return {
              prefix: UU.prefix,
              iconName: ya(UU.prefix, UU.iconName) || UU.iconName
            };
            if (Array.isArray(UU) && 2 === UU.length) {
              var pU = 0 === UU[1].indexOf("fa-") ? UU[1].slice(3) : UU[1],
                aU = wa(UU[0]);
              return {
                prefix: aU,
                iconName: ya(aU, pU) || pU
              }
            }
            if ("string" === typeof UU && (UU.indexOf("".concat(pa.cssPrefix, "-")) > -1 || UU.match(Qp))) {
              var EU = aE(UU.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: EU.prefix || ga(),
                iconName: ya(EU.prefix, EU.iconName) || EU.iconName
              }
            }
            if ("string" === typeof UU) {
              var cU = ga();
              return {
                prefix: cU,
                iconName: ya(cU, UU) || UU
              }
            }
          }
        },
        library: VE,
        findIconDefinition: KE,
        toHtml: la
      },
      rE = function() {
        var UU = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          pU = void 0 === UU ? uU : UU;
        (Object.keys(Ta.styles).length > 0 || pa.autoFetchSvg) && LU && pa.autoReplaceSvg && CE.dom.i2svg({
          node: pU
        })
      };

    function TE(UU, pU) {
      return Object.defineProperty(UU, "abstract", {
        get: pU
      }), Object.defineProperty(UU, "html", {
        get: function() {
          return UU.abstract.map((function(UU) {
            return la(UU)
          }))
        }
      }), Object.defineProperty(UU, "node", {
        get: function() {
          if (LU) {
            var pU = uU.createElement("div");
            return pU.innerHTML = UU.html, pU.children
          }
        }
      }), UU
    }

    function fE(UU) {
      var pU = UU.children,
        aU = UU.main,
        EU = UU.mask,
        cU = UU.attributes,
        XU = UU.styles,
        dU = UU.transform;
      if (Aa(dU) && aU.found && !EU.found) {
        var HU = {
          x: aU.width / aU.height / 2,
          y: .5
        };
        cU.style = va(VU(VU({}, XU), {}, {
          "transform-origin": "".concat(HU.x + dU.x / 16, "em ").concat(HU.y + dU.y / 16, "em")
        }))
      }
      return [{
        tag: "svg",
        attributes: cU,
        children: pU
      }]
    }

    function WE(UU) {
      var pU = UU.prefix,
        aU = UU.iconName,
        EU = UU.children,
        cU = UU.attributes,
        XU = UU.symbol,
        dU = !0 === XU ? "".concat(pU, "-").concat(pa.cssPrefix, "-").concat(aU) : XU;
      return [{
        tag: "svg",
        attributes: {
          style: "display: none;"
        },
        children: [{
          tag: "symbol",
          attributes: VU(VU({}, cU), {}, {
            id: dU
          }),
          children: EU
        }]
      }]
    }

    function qE(UU) {
      return ["aria-label", "aria-labelledby", "title", "role"].some((function(pU) {
        return pU in UU
      }))
    }

    function lE(UU) {
      var pU = UU.icons,
        aU = pU.main,
        EU = pU.mask,
        cU = UU.prefix,
        XU = UU.iconName,
        dU = UU.transform,
        HU = UU.symbol,
        sU = UU.maskId,
        hU = UU.extra,
        DU = UU.watchable,
        vU = void 0 !== DU && DU,
        AU = EU.found ? EU : aU,
        nU = AU.width,
        MU = AU.height,
        KU = [pa.replacementClass, XU ? "".concat(pa.cssPrefix, "-").concat(XU) : ""].filter((function(UU) {
          return -1 === hU.classes.indexOf(UU)
        })).filter((function(UU) {
          return "" !== UU || !!UU
        })).concat(hU.classes).join(" "),
        bU = {
          children: [],
          attributes: VU(VU({}, hU.attributes), {}, {
            "data-prefix": cU,
            "data-icon": XU,
            class: KU,
            role: hU.attributes.role || "img",
            viewBox: "0 0 ".concat(nU, " ").concat(MU)
          })
        };
      qE(hU.attributes) || hU.attributes["aria-hidden"] || (bU.attributes["aria-hidden"] = "true"), vU && (bU.attributes[Rp] = "");
      var CU = VU(VU({}, bU), {}, {
          prefix: cU,
          iconName: XU,
          main: aU,
          mask: EU,
          maskId: sU,
          transform: dU,
          symbol: HU,
          styles: VU({}, hU.styles)
        }),
        rU = EU.found && aU.found ? ME("generateAbstractMask", CU) || {
          children: [],
          attributes: {}
        } : ME("generateAbstractIcon", CU) || {
          children: [],
          attributes: {}
        },
        TU = rU.children,
        fU = rU.attributes;
      return CU.children = TU, CU.attributes = fU, HU ? WE(CU) : fE(CU)
    }

    function RE(UU) {
      var pU = UU.content,
        aU = UU.width,
        EU = UU.height,
        cU = UU.transform,
        XU = UU.extra,
        dU = UU.watchable,
        HU = void 0 !== dU && dU,
        sU = VU(VU({}, XU.attributes), {}, {
          class: XU.classes.join(" ")
        });
      HU && (sU[Rp] = "");
      var hU = VU({}, XU.styles);
      Aa(cU) && (hU.transform = Ma({
        transform: cU,
        startCentered: !0,
        width: aU,
        height: EU
      }), hU["-webkit-transform"] = hU.transform);
      var DU = va(hU);
      DU.length > 0 && (sU.style = DU);
      var vU = [];
      return vU.push({
        tag: "span",
        attributes: sU,
        children: [pU]
      }), vU
    }

    function FE(UU) {
      var pU = UU.content,
        aU = UU.extra,
        EU = VU(VU({}, aU.attributes), {}, {
          class: aU.classes.join(" ")
        }),
        cU = va(aU.styles);
      cU.length > 0 && (EU.style = cU);
      var XU = [];
      return XU.push({
        tag: "span",
        attributes: EU,
        children: [pU]
      }), XU
    }
    var PE = Ta.styles;

    function IE(UU) {
      var pU = UU[0],
        aU = UU[1],
        EU = bU(UU.slice(4), 1)[0];
      return {
        found: !0,
        width: pU,
        height: aU,
        icon: Array.isArray(EU) ? {
          tag: "g",
          attributes: {
            class: "".concat(pa.cssPrefix, "-").concat(kp.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(pa.cssPrefix, "-").concat(kp.SECONDARY),
              fill: "currentColor",
              d: EU[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(pa.cssPrefix, "-").concat(kp.PRIMARY),
              fill: "currentColor",
              d: EU[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: EU
          }
        }
      }
    }
    var ZE = {
      found: !1,
      width: 512,
      height: 512
    };

    function xE(UU, pU) {
      Bp || pa.showMissingIcons || !UU || console.error('Icon with name "'.concat(UU, '" and prefix "').concat(pU, '" is missing.'))
    }

    function zE(UU, pU) {
      var aU = pU;
      return "fa" === pU && null !== pa.styleDefault && (pU = ga()), new Promise((function(EU, cU) {
        if ("fa" === aU) {
          var XU = ka(UU) || {};
          UU = XU.iconName || UU, pU = XU.prefix || pU
        }
        if (UU && pU && PE[pU] && PE[pU][UU]) return EU(IE(PE[pU][UU]));
        xE(UU, pU), EU(VU(VU({}, ZE), {}, {
          icon: pa.showMissingIcons && UU && ME("missingIconAbstract") || {}
        }))
      }))
    }
    var BE = function() {},
      uE = pa.measurePerformance && NU && NU.mark && NU.measure ? NU : {
        mark: BE,
        measure: BE
      },
      YE = 'FA "7.2.0"',
      NE = function(UU) {
        uE.mark("".concat(YE, " ").concat(UU, " ends")), uE.measure("".concat(YE, " ").concat(UU), "".concat(YE, " ").concat(UU, " begins"), "".concat(YE, " ").concat(UU, " ends"))
      },
      LE = function(UU) {
        return uE.mark("".concat(YE, " ").concat(UU, " begins")),
          function() {
            return NE(UU)
          }
      },
      GE = function() {};

    function SE(UU) {
      return "string" === typeof(UU.getAttribute ? UU.getAttribute(Rp) : null)
    }

    function iE(UU) {
      var pU = UU.getAttribute ? UU.getAttribute(Pp) : null,
        aU = UU.getAttribute ? UU.getAttribute(Ip) : null;
      return pU && aU
    }

    function jE(UU) {
      return uU.createElementNS("http://www.w3.org/2000/svg", UU)
    }

    function eE(UU) {
      return uU.createElement(UU)
    }

    function QE(UU) {
      var pU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        aU = void 0 === pU ? "svg" === UU.tag ? jE : eE : pU;
      if ("string" === typeof UU) return uU.createTextNode(UU);
      var EU = aU(UU.tag);
      return Object.keys(UU.attributes || []).forEach((function(pU) {
        EU.setAttribute(pU, UU.attributes[pU])
      })), (UU.children || []).forEach((function(UU) {
        EU.appendChild(QE(UU, {
          ceFn: aU
        }))
      })), EU
    }

    function tE(UU) {
      var pU = " ".concat(UU.outerHTML, " ");
      return pU = "".concat(pU, "Font Awesome fontawesome.com ")
    }
    var JE = {
      replace: function(UU) {
        var pU = UU[0];
        if (pU.parentNode)
          if (UU[1].forEach((function(UU) {
              pU.parentNode.insertBefore(QE(UU), pU)
            })), null === pU.getAttribute(Rp) && pa.keepOriginalSource) {
            var aU = uU.createComment(tE(pU));
            pU.parentNode.replaceChild(aU, pU)
          } else pU.remove()
      },
      nest: function(UU) {
        var pU = UU[0],
          aU = UU[1];
        if (~sa(pU).indexOf(pa.replacementClass)) return JE.replace(UU);
        var EU = new RegExp("".concat(pa.cssPrefix, "-.*"));
        if (delete aU[0].attributes.id, aU[0].attributes.class) {
          var cU = aU[0].attributes.class.split(" ").reduce((function(UU, pU) {
            return pU === pa.replacementClass || pU.match(EU) ? UU.toSvg.push(pU) : UU.toNode.push(pU), UU
          }), {
            toNode: [],
            toSvg: []
          });
          aU[0].attributes.class = cU.toSvg.join(" "), 0 === cU.toNode.length ? pU.removeAttribute("class") : pU.setAttribute("class", cU.toNode.join(" "))
        }
        var XU = aU.map((function(UU) {
          return la(UU)
        })).join("\n");
        pU.setAttribute(Rp, ""), pU.innerHTML = XU
      }
    };

    function yE(UU) {
      UU()
    }

    function kE(UU, pU) {
      var aU = "function" === typeof pU ? pU : GE;
      if (0 === UU.length) aU();
      else {
        var EU = yE;
        "async" === pa.mutateApproach && (EU = BU.requestAnimationFrame || yE), EU((function() {
          var pU = !0 === pa.autoReplaceSvg ? JE.replace : JE[pa.autoReplaceSvg] || JE.replace,
            EU = LE("mutate");
          UU.map(pU), EU(), aU()
        }))
      }
    }
    var oE = !1;

    function gE() {
      oE = !0
    }

    function mE() {
      oE = !1
    }
    var wE = null;

    function OE(UU) {
      if (YU && pa.observeMutations) {
        var pU = UU.treeCallback,
          aU = void 0 === pU ? GE : pU,
          EU = UU.nodeCallback,
          cU = void 0 === EU ? GE : EU,
          XU = UU.pseudoElementsCallback,
          dU = void 0 === XU ? GE : XU,
          HU = UU.observeMutationsRoot,
          sU = void 0 === HU ? uU : HU;
        wE = new YU((function(UU) {
          if (!oE) {
            var pU = ga();
            Ha(UU).forEach((function(UU) {
              if ("childList" === UU.type && UU.addedNodes.length > 0 && !SE(UU.addedNodes[0]) && (pa.searchPseudoElements && dU(UU.target), aU(UU.target)), "attributes" === UU.type && UU.target.parentNode && pa.searchPseudoElements && dU([UU.target], !0), "attributes" === UU.type && SE(UU.target) && ~yp.indexOf(UU.attributeName))
                if ("class" === UU.attributeName && iE(UU.target)) {
                  var EU = aE(sa(UU.target)),
                    XU = EU.prefix,
                    HU = EU.iconName;
                  UU.target.setAttribute(Pp, XU || pU), HU && UU.target.setAttribute(Ip, HU)
                } else(sU = UU.target) && sU.classList && sU.classList.contains && sU.classList.contains(pa.replacementClass) && cU(UU.target);
              var sU
            }))
          }
        })), LU && wE.observe(sU, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Uc(UU) {
      var pU = UU.getAttribute("style"),
        aU = [];
      return pU && (aU = pU.split(";").reduce((function(UU, pU) {
        var aU = pU.split(":"),
          EU = aU[0],
          cU = aU.slice(1);
        return EU && cU.length > 0 && (UU[EU] = cU.join(":").trim()), UU
      }), {})), aU
    }

    function pc(UU) {
      var pU, aU, EU = UU.getAttribute("data-prefix"),
        cU = UU.getAttribute("data-icon"),
        XU = void 0 !== UU.innerText ? UU.innerText.trim() : "",
        dU = aE(sa(UU));
      return dU.prefix || (dU.prefix = ga()), EU && cU && (dU.prefix = EU, dU.iconName = cU), dU.iconName && dU.prefix || (dU.prefix && XU.length > 0 && (dU.iconName = (pU = dU.prefix, aU = UU.innerText, (Ga[pU] || {})[aU] || Ja(dU.prefix, Ia(UU.innerText)))), !dU.iconName && pa.autoFetchSvg && UU.firstChild && UU.firstChild.nodeType === Node.TEXT_NODE && (dU.iconName = UU.firstChild.data)), dU
    }

    function ac(UU) {
      return Ha(UU.attributes).reduce((function(UU, pU) {
        return "class" !== UU.name && "style" !== UU.name && (UU[pU.name] = pU.value), UU
      }), {})
    }

    function Ec(UU) {
      var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        aU = pc(UU),
        EU = aU.iconName,
        cU = aU.prefix,
        XU = aU.rest,
        dU = ac(UU),
        HU = AE("parseNodeAttributes", {}, UU),
        sU = pU.styleParser ? Uc(UU) : [];
      return VU({
        iconName: EU,
        prefix: cU,
        transform: ca,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: XU,
          styles: sU,
          attributes: dU
        }
      }, HU)
    }
    var cc = Ta.styles;

    function Xc(UU) {
      var pU = "nest" === pa.autoReplaceSvg ? Ec(UU, {
        styleParser: !1
      }) : Ec(UU);
      return ~pU.extra.classes.indexOf(tp) ? ME("generateLayersText", UU, pU) : ME("generateSvgReplacementMutation", UU, pU)
    }

    function dc(UU) {
      var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!LU) return Promise.resolve();
      var aU = uU.documentElement.classList,
        EU = function(UU) {
          return aU.add("".concat(Zp, "-").concat(UU))
        },
        cU = function(UU) {
          return aU.remove("".concat(Zp, "-").concat(UU))
        },
        XU = pa.autoFetchSvg ? [].concat(CU(hp), CU(rp)) : iU.concat(Object.keys(cc));
      XU.includes("fa") || XU.push("fa");
      var dU = [".".concat(tp, ":not([").concat(Rp, "])")].concat(XU.map((function(UU) {
        return ".".concat(UU, ":not([").concat(Rp, "])")
      }))).join(", ");
      if (0 === dU.length) return Promise.resolve();
      var HU = [];
      try {
        HU = Ha(UU.querySelectorAll(dU))
      } catch (DU) {}
      if (!(HU.length > 0)) return Promise.resolve();
      EU("pending"), cU("complete");
      var sU = LE("onTree"),
        hU = HU.reduce((function(UU, pU) {
          try {
            var aU = Xc(pU);
            aU && UU.push(aU)
          } catch (DU) {
            Bp || "MissingIcon" === DU.name && console.error(DU)
          }
          return UU
        }), []);
      return new Promise((function(UU, aU) {
        Promise.all(hU).then((function(aU) {
          kE(aU, (function() {
            EU("active"), EU("complete"), cU("pending"), "function" === typeof pU && pU(), sU(), UU()
          }))
        })).catch((function(UU) {
          sU(), aU(UU)
        }))
      }))
    }

    function Hc(UU) {
      var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Xc(UU).then((function(UU) {
        UU && kE([UU], pU)
      }))
    }
    var sc = function(UU) {
        var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aU = pU.transform,
          EU = void 0 === aU ? ca : aU,
          cU = pU.symbol,
          XU = void 0 !== cU && cU,
          dU = pU.mask,
          HU = void 0 === dU ? null : dU,
          sU = pU.maskId,
          hU = void 0 === sU ? null : sU,
          DU = pU.classes,
          vU = void 0 === DU ? [] : DU,
          AU = pU.attributes,
          nU = void 0 === AU ? {} : AU,
          MU = pU.styles,
          KU = void 0 === MU ? {} : MU;
        if (UU) {
          var bU = UU.prefix,
            CU = UU.iconName,
            rU = UU.icon;
          return TE(VU({
            type: "icon"
          }, UU), (function() {
            return nE("beforeDOMElementCreation", {
              iconDefinition: UU,
              params: pU
            }), lE({
              icons: {
                main: IE(rU),
                mask: HU ? IE(HU.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: bU,
              iconName: CU,
              transform: VU(VU({}, ca), EU),
              symbol: XU,
              maskId: hU,
              extra: {
                attributes: nU,
                styles: KU,
                classes: vU
              }
            })
          }))
        }
      },
      hc = {
        mixout: function() {
          return {
            icon: (UU = sc, function(pU) {
              var aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                EU = (pU || {}).icon ? pU : KE(pU || {}),
                cU = aU.mask;
              return cU && (cU = (cU || {}).icon ? cU : KE(cU || {})), UU(EU, VU(VU({}, aU), {}, {
                mask: cU
              }))
            })
          };
          var UU
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(UU) {
              return UU.treeCallback = dc, UU.nodeCallback = Hc, UU
            }
          }
        },
        provides: function(UU) {
          UU.i2svg = function(UU) {
            var pU = UU.node,
              aU = void 0 === pU ? uU : pU,
              EU = UU.callback;
            return dc(aU, void 0 === EU ? function() {} : EU)
          }, UU.generateSvgReplacementMutation = function(UU, pU) {
            var aU = pU.iconName,
              EU = pU.prefix,
              cU = pU.transform,
              XU = pU.symbol,
              dU = pU.mask,
              HU = pU.maskId,
              sU = pU.extra;
            return new Promise((function(pU, hU) {
              Promise.all([zE(aU, EU), dU.iconName ? zE(dU.iconName, dU.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(dU) {
                var hU = bU(dU, 2),
                  DU = hU[0],
                  vU = hU[1];
                pU([UU, lE({
                  icons: {
                    main: DU,
                    mask: vU
                  },
                  prefix: EU,
                  iconName: aU,
                  transform: cU,
                  symbol: XU,
                  maskId: HU,
                  extra: sU,
                  watchable: !0
                })])
              })).catch(hU)
            }))
          }, UU.generateAbstractIcon = function(UU) {
            var pU, aU = UU.children,
              EU = UU.attributes,
              cU = UU.main,
              XU = UU.transform,
              dU = va(UU.styles);
            return dU.length > 0 && (EU.style = dU), Aa(XU) && (pU = ME("generateAbstractTransformGrouping", {
              main: cU,
              transform: XU,
              containerWidth: cU.width,
              iconWidth: cU.width
            })), aU.push(pU || cU.icon), {
              children: aU,
              attributes: EU
            }
          }
        }
      },
      Dc = {
        mixout: function() {
          return {
            layer: function(UU) {
              var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aU = pU.classes,
                EU = void 0 === aU ? [] : aU;
              return TE({
                type: "layer"
              }, (function() {
                nE("beforeDOMElementCreation", {
                  assembler: UU,
                  params: pU
                });
                var aU = [];
                return UU((function(UU) {
                  Array.isArray(UU) ? UU.map((function(UU) {
                    aU = aU.concat(UU.abstract)
                  })) : aU = aU.concat(UU.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(pa.cssPrefix, "-layers")].concat(CU(EU)).join(" ")
                  },
                  children: aU
                }]
              }))
            }
          }
        }
      },
      vc = {
        mixout: function() {
          return {
            counter: function(UU) {
              var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aU = pU.title,
                EU = void 0 === aU ? null : aU,
                cU = pU.classes,
                XU = void 0 === cU ? [] : cU,
                dU = pU.attributes,
                HU = void 0 === dU ? {} : dU,
                sU = pU.styles,
                hU = void 0 === sU ? {} : sU;
              return TE({
                type: "counter",
                content: UU
              }, (function() {
                return nE("beforeDOMElementCreation", {
                  content: UU,
                  params: pU
                }), FE({
                  content: UU.toString(),
                  title: EU,
                  extra: {
                    attributes: HU,
                    styles: hU,
                    classes: ["".concat(pa.cssPrefix, "-layers-counter")].concat(CU(XU))
                  }
                })
              }))
            }
          }
        }
      },
      Ac = {
        mixout: function() {
          return {
            text: function(UU) {
              var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aU = pU.transform,
                EU = void 0 === aU ? ca : aU,
                cU = pU.classes,
                XU = void 0 === cU ? [] : cU,
                dU = pU.attributes,
                HU = void 0 === dU ? {} : dU,
                sU = pU.styles,
                hU = void 0 === sU ? {} : sU;
              return TE({
                type: "text",
                content: UU
              }, (function() {
                return nE("beforeDOMElementCreation", {
                  content: UU,
                  params: pU
                }), RE({
                  content: UU,
                  transform: VU(VU({}, ca), EU),
                  extra: {
                    attributes: HU,
                    styles: hU,
                    classes: ["".concat(pa.cssPrefix, "-layers-text")].concat(CU(XU))
                  }
                })
              }))
            }
          }
        },
        provides: function(UU) {
          UU.generateLayersText = function(UU, pU) {
            var aU = pU.transform,
              EU = pU.extra,
              cU = null,
              XU = null;
            if (GU) {
              var dU = parseInt(getComputedStyle(UU).fontSize, 10),
                HU = UU.getBoundingClientRect();
              cU = HU.width / dU, XU = HU.height / dU
            }
            return Promise.resolve([UU, RE({
              content: UU.innerHTML,
              width: cU,
              height: XU,
              transform: aU,
              extra: EU,
              watchable: !0
            })])
          }
        }
      },
      nc = new RegExp('"', "ug"),
      Mc = [1105920, 1112319],
      Kc = VU(VU(VU(VU({}, {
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
      Vc = Object.keys(Kc).reduce((function(UU, pU) {
        return UU[pU.toLowerCase()] = Kc[pU], UU
      }), {}),
      bc = Object.keys(Vc).reduce((function(UU, pU) {
        var aU = Vc[pU];
        return UU[pU] = aU[900] || CU(Object.entries(aU))[0][1], UU
      }), {});

    function Cc(UU) {
      return Ia(CU(UU.replace(nc, ""))[0] || "")
    }

    function rc(UU) {
      var pU = UU.getPropertyValue("font-feature-settings").includes("ss01"),
        aU = UU.getPropertyValue("content").replace(nc, ""),
        EU = aU.codePointAt(0),
        cU = EU >= Mc[0] && EU <= Mc[1],
        XU = 2 === aU.length && aU[0] === aU[1];
      return cU || XU || pU
    }

    function Tc(UU, pU) {
      var aU = UU.replace(/^['"]|['"]$/g, "").toLowerCase(),
        EU = parseInt(pU),
        cU = isNaN(EU) ? "normal" : EU;
      return (Vc[aU] || {})[cU] || bc[aU]
    }

    function fc(UU, pU) {
      var aU = "".concat("data-fa-pseudo-element-pending").concat(pU.replace(":", "-"));
      return new Promise((function(EU, cU) {
        if (null !== UU.getAttribute(aU)) return EU();
        var XU = Ha(UU.children).filter((function(UU) {
            return UU.getAttribute(Fp) === pU
          }))[0],
          dU = BU.getComputedStyle(UU, pU),
          HU = dU.getPropertyValue("font-family"),
          sU = HU.match(Jp),
          hU = dU.getPropertyValue("font-weight"),
          DU = dU.getPropertyValue("content");
        if (XU && !sU) return UU.removeChild(XU), EU();
        if (sU && "none" !== DU && "" !== DU) {
          var vU = dU.getPropertyValue("content"),
            AU = Tc(HU, hU),
            nU = Cc(vU),
            MU = sU[0].startsWith("FontAwesome"),
            KU = rc(dU),
            bU = Ja(AU, nU),
            CU = bU;
          if (MU) {
            var rU = oa(nU);
            rU.iconName && rU.prefix && (bU = rU.iconName, AU = rU.prefix)
          }
          if (!bU || KU || XU && XU.getAttribute(Pp) === AU && XU.getAttribute(Ip) === CU) EU();
          else {
            UU.setAttribute(aU, CU), XU && UU.removeChild(XU);
            var TU = {
                iconName: null,
                prefix: null,
                transform: ca,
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
              fU = TU.extra;
            fU.attributes[Fp] = pU, zE(bU, AU).then((function(cU) {
              var XU = lE(VU(VU({}, TU), {}, {
                  icons: {
                    main: cU,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: AU,
                  iconName: CU,
                  extra: fU,
                  watchable: !0
                })),
                dU = uU.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === pU ? UU.insertBefore(dU, UU.firstChild) : UU.appendChild(dU), dU.outerHTML = XU.map((function(UU) {
                return la(UU)
              })).join("\n"), UU.removeAttribute(aU), EU()
            })).catch(cU)
          }
        } else EU()
      }))
    }

    function Wc(UU) {
      return Promise.all([fc(UU, "::before"), fc(UU, "::after")])
    }

    function qc(UU) {
      return UU.parentNode !== document.head && !~xp.indexOf(UU.tagName.toUpperCase()) && !UU.getAttribute(Fp) && (!UU.parentNode || "svg" !== UU.parentNode.tagName)
    }
    var lc = function(UU) {
        return !!UU && zp.some((function(pU) {
          return UU.includes(pU)
        }))
      },
      Rc = function(UU) {
        if (!UU) return [];
        var pU = new Set,
          aU = UU.split(/,(?![^()]*\))/).map((function(UU) {
            return UU.trim()
          }));
        aU = aU.flatMap((function(UU) {
          return UU.includes("(") ? UU : UU.split(",").map((function(UU) {
            return UU.trim()
          }))
        }));
        var EU, cU = hU(aU);
        try {
          for (cU.s(); !(EU = cU.n()).done;) {
            var XU = EU.value;
            if (lc(XU)) {
              var dU = zp.reduce((function(UU, pU) {
                return UU.replace(pU, "")
              }), XU);
              "" !== dU && "*" !== dU && pU.add(dU)
            }
          }
        } catch (HU) {
          cU.e(HU)
        } finally {
          cU.f()
        }
        return pU
      };

    function Fc(UU) {
      if (LU) {
        var pU;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) pU = UU;
        else if (pa.searchPseudoElementsFullScan) pU = UU.querySelectorAll("*");
        else {
          var aU, EU = new Set,
            cU = hU(document.styleSheets);
          try {
            for (cU.s(); !(aU = cU.n()).done;) {
              var XU = aU.value;
              try {
                var dU, HU = hU(XU.cssRules);
                try {
                  for (HU.s(); !(dU = HU.n()).done;) {
                    var sU, DU = dU.value,
                      vU = hU(Rc(DU.selectorText));
                    try {
                      for (vU.s(); !(sU = vU.n()).done;) {
                        var AU = sU.value;
                        EU.add(AU)
                      }
                    } catch (MU) {
                      vU.e(MU)
                    } finally {
                      vU.f()
                    }
                  }
                } catch (MU) {
                  HU.e(MU)
                } finally {
                  HU.f()
                }
              } catch (KU) {
                pa.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(XU.href, " (").concat(KU.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (MU) {
            cU.e(MU)
          } finally {
            cU.f()
          }
          if (!EU.size) return;
          var nU = Array.from(EU).join(", ");
          try {
            pU = UU.querySelectorAll(nU)
          } catch (VU) {}
        }
        return new Promise((function(UU, aU) {
          var EU = Ha(pU).filter(qc).map(Wc),
            cU = LE("searchPseudoElements");
          gE(), Promise.all(EU).then((function() {
            cU(), mE(), UU()
          })).catch((function() {
            cU(), mE(), aU()
          }))
        }))
      }
    }
    var Pc = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(UU) {
              return UU.pseudoElementsCallback = Fc, UU
            }
          }
        },
        provides: function(UU) {
          UU.pseudoElements2svg = function(UU) {
            var pU = UU.node,
              aU = void 0 === pU ? uU : pU;
            pa.searchPseudoElements && Fc(aU)
          }
        }
      },
      Ic = !1,
      Zc = function(UU) {
        return UU.toLowerCase().split(" ").reduce((function(UU, pU) {
          var aU = pU.toLowerCase().split("-"),
            EU = aU[0],
            cU = aU.slice(1).join("-");
          if (EU && "h" === cU) return UU.flipX = !0, UU;
          if (EU && "v" === cU) return UU.flipY = !0, UU;
          if (cU = parseFloat(cU), isNaN(cU)) return UU;
          switch (EU) {
            case "grow":
              UU.size = UU.size + cU;
              break;
            case "shrink":
              UU.size = UU.size - cU;
              break;
            case "left":
              UU.x = UU.x - cU;
              break;
            case "right":
              UU.x = UU.x + cU;
              break;
            case "up":
              UU.y = UU.y - cU;
              break;
            case "down":
              UU.y = UU.y + cU;
              break;
            case "rotate":
              UU.rotate = UU.rotate + cU
          }
          return UU
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      xc = {
        mixout: function() {
          return {
            parse: {
              transform: function(UU) {
                return Zc(UU)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(UU, pU) {
              var aU = pU.getAttribute("data-fa-transform");
              return aU && (UU.transform = Zc(aU)), UU
            }
          }
        },
        provides: function(UU) {
          UU.generateAbstractTransformGrouping = function(UU) {
            var pU = UU.main,
              aU = UU.transform,
              EU = UU.containerWidth,
              cU = UU.iconWidth,
              XU = {
                transform: "translate(".concat(EU / 2, " 256)")
              },
              dU = "translate(".concat(32 * aU.x, ", ").concat(32 * aU.y, ") "),
              HU = "scale(".concat(aU.size / 16 * (aU.flipX ? -1 : 1), ", ").concat(aU.size / 16 * (aU.flipY ? -1 : 1), ") "),
              sU = "rotate(".concat(aU.rotate, " 0 0)"),
              hU = {
                outer: XU,
                inner: {
                  transform: "".concat(dU, " ").concat(HU, " ").concat(sU)
                },
                path: {
                  transform: "translate(".concat(cU / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: VU({}, hU.outer),
              children: [{
                tag: "g",
                attributes: VU({}, hU.inner),
                children: [{
                  tag: pU.icon.tag,
                  children: pU.icon.children,
                  attributes: VU(VU({}, pU.icon.attributes), hU.path)
                }]
              }]
            }
          }
        }
      },
      zc = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Bc(UU) {
      var pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return UU.attributes && (UU.attributes.fill || pU) && (UU.attributes.fill = "black"), UU
    }
    var uc = {
        hooks: function() {
          return {
            parseNodeAttributes: function(UU, pU) {
              var aU = pU.getAttribute("data-fa-mask"),
                EU = aU ? aE(aU.split(" ").map((function(UU) {
                  return UU.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return EU.prefix || (EU.prefix = ga()), UU.mask = EU, UU.maskId = pU.getAttribute("data-fa-mask-id"), UU
            }
          }
        },
        provides: function(UU) {
          UU.generateAbstractMask = function(UU) {
            var pU, aU = UU.children,
              EU = UU.attributes,
              cU = UU.main,
              XU = UU.mask,
              dU = UU.maskId,
              HU = UU.transform,
              sU = cU.width,
              hU = cU.icon,
              DU = XU.width,
              vU = XU.icon,
              AU = na({
                transform: HU,
                containerWidth: DU,
                iconWidth: sU
              }),
              nU = {
                tag: "rect",
                attributes: VU(VU({}, zc), {}, {
                  fill: "white"
                })
              },
              MU = hU.children ? {
                children: hU.children.map(Bc)
              } : {},
              KU = {
                tag: "g",
                attributes: VU({}, AU.inner),
                children: [Bc(VU({
                  tag: hU.tag,
                  attributes: VU(VU({}, hU.attributes), AU.path)
                }, MU))]
              },
              bU = {
                tag: "g",
                attributes: VU({}, AU.outer),
                children: [KU]
              },
              CU = "mask-".concat(dU || da()),
              rU = "clip-".concat(dU || da()),
              TU = {
                tag: "mask",
                attributes: VU(VU({}, zc), {}, {
                  id: CU,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [nU, bU]
              },
              fU = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: rU
                  },
                  children: (pU = vU, "g" === pU.tag ? pU.children : [pU])
                }, TU]
              };
            return aU.push(fU, {
              tag: "rect",
              attributes: VU({
                fill: "currentColor",
                "clip-path": "url(#".concat(rU, ")"),
                mask: "url(#".concat(CU, ")")
              }, zc)
            }), {
              children: aU,
              attributes: EU
            }
          }
        }
      },
      Yc = {
        provides: function(UU) {
          var pU = !1;
          BU.matchMedia && (pU = BU.matchMedia("(prefers-reduced-motion: reduce)").matches), UU.missingIconAbstract = function() {
            var UU = [],
              aU = {
                fill: "currentColor"
              },
              EU = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            UU.push({
              tag: "path",
              attributes: VU(VU({}, aU), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var cU = VU(VU({}, EU), {}, {
                attributeName: "opacity"
              }),
              XU = {
                tag: "circle",
                attributes: VU(VU({}, aU), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return pU || XU.children.push({
              tag: "animate",
              attributes: VU(VU({}, EU), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: VU(VU({}, cU), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), UU.push(XU), UU.push({
              tag: "path",
              attributes: VU(VU({}, aU), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: pU ? [] : [{
                tag: "animate",
                attributes: VU(VU({}, cU), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), pU || UU.push({
              tag: "path",
              attributes: VU(VU({}, aU), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: VU(VU({}, cU), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: UU
            }
          }
        }
      };
    ! function(UU, pU) {
      var aU = pU.mixoutsTo;
      sE = UU, hE = {}, Object.keys(DE).forEach((function(UU) {
        -1 === vE.indexOf(UU) && delete DE[UU]
      })), sE.forEach((function(UU) {
        var pU = UU.mixout ? UU.mixout() : {};
        if (Object.keys(pU).forEach((function(UU) {
            "function" === typeof pU[UU] && (aU[UU] = pU[UU]), "object" === fU(pU[UU]) && Object.keys(pU[UU]).forEach((function(EU) {
              aU[UU] || (aU[UU] = {}), aU[UU][EU] = pU[UU][EU]
            }))
          })), UU.hooks) {
          var EU = UU.hooks();
          Object.keys(EU).forEach((function(UU) {
            hE[UU] || (hE[UU] = []), hE[UU].push(EU[UU])
          }))
        }
        UU.provides && UU.provides(DE)
      }))
    }([Ca, hc, Dc, vc, Ac, Pc, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              gE(), Ic = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            OE(AE("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            wE && wE.disconnect()
          },
          watch: function(UU) {
            var pU = UU.observeMutationsRoot;
            Ic ? mE() : OE(AE("mutationObserverCallbacks", {
              observeMutationsRoot: pU
            }))
          }
        }
      }
    }, xc, uc, Yc, {
      hooks: function() {
        return {
          parseNodeAttributes: function(UU, pU) {
            var aU = pU.getAttribute("data-fa-symbol"),
              EU = null !== aU && ("" === aU || aU);
            return UU.symbol = EU, UU
          }
        }
      }
    }], {
      mixoutsTo: CE
    });
    var Nc = CE.noAuto,
      Lc = CE.config,
      Gc = CE.library,
      Sc = CE.dom,
      ic = CE.parse,
      jc = CE.findIconDefinition,
      ec = CE.toHtml,
      Qc = CE.icon,
      tc = CE.layer,
      Jc = CE.text,
      yc = CE.counter
  },
  11443: UU => {
    UU.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);