/*! For license information please see 49qi7v.fa-renderer.dfa1204f.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11406: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      FontAwesomeIcon: () => LK
    });
    var pK = iK(11398),
      aK = iK(8815),
      AK = iK.n(aK),
      XK = iK(59);

    function VK(KK, wK) {
      (null == wK || wK > KK.length) && (wK = KK.length);
      for (var iK = 0, pK = Array(wK); iK < wK; iK++) pK[iK] = KK[iK];
      return pK
    }

    function rK(KK, wK, iK) {
      return (wK = function(KK) {
        var wK = function(KK, wK) {
          if ("object" != typeof KK || !KK) return KK;
          var iK = KK[Symbol.toPrimitive];
          if (void 0 !== iK) {
            var pK = iK.call(KK, wK || "default");
            if ("object" != typeof pK) return pK;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wK ? String : Number)(KK)
        }(KK, "string");
        return "symbol" == typeof wK ? wK : wK + ""
      }(wK)) in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function QK(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function WK(KK) {
      for (var wK = 1; wK < arguments.length; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? QK(Object(iK), !0).forEach((function(wK) {
          rK(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : QK(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }

    function UK(KK, wK) {
      return function(KK) {
        if (Array.isArray(KK)) return KK
      }(KK) || function(KK, wK) {
        var iK = null == KK ? null : "undefined" != typeof Symbol && KK[Symbol.iterator] || KK["@@iterator"];
        if (null != iK) {
          var pK, aK, AK, XK, VK = [],
            rK = !0,
            QK = !1;
          try {
            if (AK = (iK = iK.call(KK)).next, 0 === wK) {
              if (Object(iK) !== iK) return;
              rK = !1
            } else
              for (; !(rK = (pK = AK.call(iK)).done) && (VK.push(pK.value), VK.length !== wK); rK = !0);
          } catch (KK) {
            QK = !0, aK = KK
          } finally {
            try {
              if (!rK && null != iK.return && (XK = iK.return(), Object(XK) !== XK)) return
            } finally {
              if (QK) throw aK
            }
          }
          return VK
        }
      }(KK, wK) || jK(KK, wK) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vK(KK) {
      return function(KK) {
        if (Array.isArray(KK)) return VK(KK)
      }(KK) || function(KK) {
        if ("undefined" != typeof Symbol && null != KK[Symbol.iterator] || null != KK["@@iterator"]) return Array.from(KK)
      }(KK) || jK(KK) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sK(KK) {
      return sK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
        return typeof KK
      } : function(KK) {
        return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
      }, sK(KK)
    }

    function jK(KK, wK) {
      if (KK) {
        if ("string" == typeof KK) return VK(KK, wK);
        var iK = {}.toString.call(KK).slice(8, -1);
        return "Object" === iK && KK.constructor && (iK = KK.constructor.name), "Map" === iK || "Set" === iK ? Array.from(KK) : "Arguments" === iK || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iK) ? VK(KK, wK) : void 0
      }
    }
    var tK;
    try {
      var RK = iK(11410);
      tK = RK.version
    } catch (hK) {
      tK = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function cK(KK) {
      var wK = KK.beat,
        iK = KK.fade,
        pK = KK.beatFade,
        aK = KK.bounce,
        AK = KK.shake,
        XK = KK.flash,
        VK = KK.spin,
        QK = KK.spinPulse,
        WK = KK.spinReverse,
        vK = KK.pulse,
        sK = KK.fixedWidth,
        jK = KK.inverse,
        RK = KK.border,
        cK = KK.listItem,
        PK = KK.flip,
        uK = KK.size,
        YK = KK.rotation,
        qK = KK.pull,
        gK = KK.swapOpacity,
        IK = KK.rotateBy,
        LK = KK.widthAuto,
        HK = function(KK, wK) {
          for (var iK = UK(KK.split("-"), 2), pK = iK[0], aK = iK[1], AK = UK(wK.split("-"), 2), XK = AK[0], VK = AK[1], rK = pK.split("."), QK = XK.split("."), WK = 0; WK < Math.max(rK.length, QK.length); WK++) {
            var vK = rK[WK] || "0",
              sK = QK[WK] || "0",
              jK = parseInt(vK, 10),
              tK = parseInt(sK, 10);
            if (jK !== tK) return jK > tK
          }
          for (var RK = 0; RK < Math.max(rK.length, QK.length); RK++) {
            var cK = rK[RK] || "0",
              PK = QK[RK] || "0";
            if (cK !== PK && cK.length !== PK.length) return cK.length < PK.length
          }
          return !(aK && !VK)
        }(tK, "7.0.0"),
        hK = rK(rK(rK(rK(rK(rK({
          "fa-beat": wK,
          "fa-fade": iK,
          "fa-beat-fade": pK,
          "fa-bounce": aK,
          "fa-shake": AK,
          "fa-flash": XK,
          "fa-spin": VK,
          "fa-spin-reverse": WK,
          "fa-spin-pulse": QK,
          "fa-pulse": vK,
          "fa-fw": sK,
          "fa-inverse": jK,
          "fa-border": RK,
          "fa-li": cK,
          "fa-flip": !0 === PK,
          "fa-flip-horizontal": "horizontal" === PK || "both" === PK,
          "fa-flip-vertical": "vertical" === PK || "both" === PK
        }, "fa-".concat(uK), "undefined" !== typeof uK && null !== uK), "fa-rotate-".concat(YK), "undefined" !== typeof YK && null !== YK && 0 !== YK), "fa-pull-".concat(qK), "undefined" !== typeof qK && null !== qK), "fa-swap-opacity", gK), "fa-rotate-by", HK && IK), "fa-width-auto", HK && LK);
      return Object.keys(hK).map((function(KK) {
        return hK[KK] ? KK : null
      })).filter((function(KK) {
        return KK
      }))
    }

    function PK(KK) {
      return wK = KK, (wK -= 0) === wK ? KK : (KK = KK.replace(/[\-_\s]+(.)?/g, (function(KK, wK) {
        return wK ? wK.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + KK.substr(1);
      var wK
    }
    var uK = ["style"];
    var YK = !1;
    try {
      YK = !0
    } catch (hK) {}

    function qK(KK) {
      return KK && "object" === sK(KK) && KK.prefix && KK.iconName && KK.icon ? KK : pK.parse.icon ? pK.parse.icon(KK) : null === KK ? null : KK && "object" === sK(KK) && KK.prefix && KK.iconName ? KK : Array.isArray(KK) && 2 === KK.length ? {
        prefix: KK[0],
        iconName: KK[1]
      } : "string" === typeof KK ? {
        prefix: "fas",
        iconName: KK
      } : void 0
    }

    function gK(KK, wK) {
      return Array.isArray(wK) && wK.length > 0 || !Array.isArray(wK) && wK ? rK({}, KK, wK) : {}
    }
    var IK = {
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
      LK = XK.forwardRef((function(KK, wK) {
        var iK = WK(WK({}, IK), KK),
          aK = iK.icon,
          AK = iK.mask,
          XK = iK.symbol,
          VK = iK.className,
          rK = iK.title,
          QK = iK.titleId,
          UK = iK.maskId,
          sK = qK(aK),
          jK = gK("classes", [].concat(vK(cK(iK)), vK((VK || "").split(" ")))),
          tK = gK("transform", "string" === typeof iK.transform ? pK.parse.transform(iK.transform) : iK.transform),
          RK = gK("mask", qK(AK)),
          PK = (0, pK.icon)(sK, WK(WK(WK(WK({}, jK), tK), RK), {}, {
            symbol: XK,
            title: rK,
            titleId: QK,
            maskId: UK
          }));
        if (!PK) return function() {
          var KK;
          !YK && console && "function" === typeof console.error && (KK = console).error.apply(KK, arguments)
        }("Could not find icon", sK), null;
        var uK = PK.abstract,
          LK = {
            ref: wK
          };
        return Object.keys(iK).forEach((function(KK) {
          IK.hasOwnProperty(KK) || (LK[KK] = iK[KK])
        })), HK(uK[0], LK)
      }));
    LK.displayName = "FontAwesomeIcon", LK.propTypes = {
      beat: AK().bool,
      border: AK().bool,
      beatFade: AK().bool,
      bounce: AK().bool,
      className: AK().string,
      fade: AK().bool,
      flash: AK().bool,
      mask: AK().oneOfType([AK().object, AK().array, AK().string]),
      maskId: AK().string,
      fixedWidth: AK().bool,
      inverse: AK().bool,
      flip: AK().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: AK().oneOfType([AK().object, AK().array, AK().string]),
      listItem: AK().bool,
      pull: AK().oneOf(["right", "left"]),
      pulse: AK().bool,
      rotation: AK().oneOf([0, 90, 180, 270]),
      rotateBy: AK().bool,
      shake: AK().bool,
      size: AK().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: AK().bool,
      spinPulse: AK().bool,
      spinReverse: AK().bool,
      symbol: AK().oneOfType([AK().bool, AK().string]),
      title: AK().string,
      titleId: AK().string,
      transform: AK().oneOfType([AK().string, AK().object]),
      swapOpacity: AK().bool,
      widthAuto: AK().bool
    };
    var HK = function KK(wK, iK) {
      var pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof iK) return iK;
      var aK = (iK.children || []).map((function(iK) {
          return KK(wK, iK)
        })),
        AK = Object.keys(iK.attributes || {}).reduce((function(KK, wK) {
          var pK = iK.attributes[wK];
          switch (wK) {
            case "class":
              KK.attrs.className = pK, delete iK.attributes.class;
              break;
            case "style":
              KK.attrs.style = pK.split(";").map((function(KK) {
                return KK.trim()
              })).filter((function(KK) {
                return KK
              })).reduce((function(KK, wK) {
                var iK, pK = wK.indexOf(":"),
                  aK = PK(wK.slice(0, pK)),
                  AK = wK.slice(pK + 1).trim();
                return aK.startsWith("webkit") ? KK[(iK = aK, iK.charAt(0).toUpperCase() + iK.slice(1))] = AK : KK[aK] = AK, KK
              }), {});
              break;
            default:
              0 === wK.indexOf("aria-") || 0 === wK.indexOf("data-") ? KK.attrs[wK.toLowerCase()] = pK : KK.attrs[PK(wK)] = pK
          }
          return KK
        }), {
          attrs: {}
        }),
        XK = pK.style,
        VK = void 0 === XK ? {} : XK,
        rK = function(KK, wK) {
          if (null == KK) return {};
          var iK, pK, aK = function(KK, wK) {
            if (null == KK) return {};
            var iK = {};
            for (var pK in KK)
              if ({}.hasOwnProperty.call(KK, pK)) {
                if (-1 !== wK.indexOf(pK)) continue;
                iK[pK] = KK[pK]
              } return iK
          }(KK, wK);
          if (Object.getOwnPropertySymbols) {
            var AK = Object.getOwnPropertySymbols(KK);
            for (pK = 0; pK < AK.length; pK++) iK = AK[pK], -1 === wK.indexOf(iK) && {}.propertyIsEnumerable.call(KK, iK) && (aK[iK] = KK[iK])
          }
          return aK
        }(pK, uK);
      return AK.attrs.style = WK(WK({}, AK.attrs.style), VK), wK.apply(void 0, [iK.tag, WK(WK({}, AK.attrs), rK)].concat(vK(aK)))
    }.bind(null, XK.createElement)
  },
  8823: (KK, wK, iK) => {
    var pK = iK(8829);

    function aK() {}

    function AK() {}
    AK.resetWarningCache = aK, KK.exports = function() {
      function KK(KK, wK, iK, aK, AK, XK) {
        if (XK !== pK) {
          var VK = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw VK.name = "Invariant Violation", VK
        }
      }

      function wK() {
        return KK
      }
      KK.isRequired = KK;
      var iK = {
        array: KK,
        bigint: KK,
        bool: KK,
        func: KK,
        number: KK,
        object: KK,
        string: KK,
        symbol: KK,
        any: KK,
        arrayOf: wK,
        element: KK,
        elementType: KK,
        instanceOf: wK,
        node: KK,
        objectOf: wK,
        oneOf: wK,
        oneOfType: wK,
        shape: wK,
        exact: wK,
        checkPropTypes: AK,
        resetWarningCache: aK
      };
      return iK.PropTypes = iK, iK
    }
  },
  8815: (KK, wK, iK) => {
    KK.exports = iK(8823)()
  },
  8829: KK => {
    KK.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11398: (KK, wK, iK) => {
    function pK(KK, wK) {
      (null == wK || wK > KK.length) && (wK = KK.length);
      for (var iK = 0, pK = Array(wK); iK < wK; iK++) pK[iK] = KK[iK];
      return pK
    }

    function aK(KK, wK) {
      for (var iK = 0; iK < wK.length; iK++) {
        var pK = wK[iK];
        pK.enumerable = pK.enumerable || !1, pK.configurable = !0, "value" in pK && (pK.writable = !0), Object.defineProperty(KK, UK(pK.key), pK)
      }
    }

    function AK(KK, wK) {
      var iK = "undefined" != typeof Symbol && KK[Symbol.iterator] || KK["@@iterator"];
      if (!iK) {
        if (Array.isArray(KK) || (iK = sK(KK)) || wK && KK && "number" == typeof KK.length) {
          iK && (KK = iK);
          var pK = 0,
            aK = function() {};
          return {
            s: aK,
            n: function() {
              return pK >= KK.length ? {
                done: !0
              } : {
                done: !1,
                value: KK[pK++]
              }
            },
            e: function(KK) {
              throw KK
            },
            f: aK
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var AK, XK = !0,
        VK = !1;
      return {
        s: function() {
          iK = iK.call(KK)
        },
        n: function() {
          var KK = iK.next();
          return XK = KK.done, KK
        },
        e: function(KK) {
          VK = !0, AK = KK
        },
        f: function() {
          try {
            XK || null == iK.return || iK.return()
          } finally {
            if (VK) throw AK
          }
        }
      }
    }

    function XK(KK, wK, iK) {
      return (wK = UK(wK)) in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function VK(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function rK(KK) {
      for (var wK = 1; wK < arguments.length; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? VK(Object(iK), !0).forEach((function(wK) {
          XK(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : VK(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }

    function QK(KK, wK) {
      return function(KK) {
        if (Array.isArray(KK)) return KK
      }(KK) || function(KK, wK) {
        var iK = null == KK ? null : "undefined" != typeof Symbol && KK[Symbol.iterator] || KK["@@iterator"];
        if (null != iK) {
          var pK, aK, AK, XK, VK = [],
            rK = !0,
            QK = !1;
          try {
            if (AK = (iK = iK.call(KK)).next, 0 === wK) {
              if (Object(iK) !== iK) return;
              rK = !1
            } else
              for (; !(rK = (pK = AK.call(iK)).done) && (VK.push(pK.value), VK.length !== wK); rK = !0);
          } catch (KK) {
            QK = !0, aK = KK
          } finally {
            try {
              if (!rK && null != iK.return && (XK = iK.return(), Object(XK) !== XK)) return
            } finally {
              if (QK) throw aK
            }
          }
          return VK
        }
      }(KK, wK) || sK(KK, wK) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WK(KK) {
      return function(KK) {
        if (Array.isArray(KK)) return pK(KK)
      }(KK) || function(KK) {
        if ("undefined" != typeof Symbol && null != KK[Symbol.iterator] || null != KK["@@iterator"]) return Array.from(KK)
      }(KK) || sK(KK) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UK(KK) {
      var wK = function(KK, wK) {
        if ("object" != typeof KK || !KK) return KK;
        var iK = KK[Symbol.toPrimitive];
        if (void 0 !== iK) {
          var pK = iK.call(KK, wK || "default");
          if ("object" != typeof pK) return pK;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wK ? String : Number)(KK)
      }(KK, "string");
      return "symbol" == typeof wK ? wK : wK + ""
    }

    function vK(KK) {
      return vK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
        return typeof KK
      } : function(KK) {
        return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
      }, vK(KK)
    }

    function sK(KK, wK) {
      if (KK) {
        if ("string" == typeof KK) return pK(KK, wK);
        var iK = {}.toString.call(KK).slice(8, -1);
        return "Object" === iK && KK.constructor && (iK = KK.constructor.name), "Map" === iK || "Set" === iK ? Array.from(KK) : "Arguments" === iK || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iK) ? pK(KK, wK) : void 0
      }
    }
    iK.r(wK), iK.d(wK, {
      api: () => Bi,
      config: () => Xa,
      counter: () => ta,
      dom: () => ra,
      findIconDefinition: () => Wa,
      icon: () => va,
      layer: () => sa,
      library: () => Va,
      noAuto: () => Aa,
      parse: () => Qa,
      text: () => ja,
      toHtml: () => Ua
    });
    var jK = function() {},
      tK = {},
      RK = {},
      cK = null,
      PK = {
        mark: jK,
        measure: jK
      };
    try {
      "undefined" !== typeof window && (tK = window), "undefined" !== typeof document && (RK = document), "undefined" !== typeof MutationObserver && (cK = MutationObserver), "undefined" !== typeof performance && (PK = performance)
    } catch (zK) {}
    var uK, YK, qK = (tK.navigator || {}).userAgent,
      gK = void 0 === qK ? "" : qK,
      IK = tK,
      LK = RK,
      HK = cK,
      hK = PK,
      NK = (IK.document, !!LK.documentElement && !!LK.head && "function" === typeof LK.addEventListener && "function" === typeof LK.createElement),
      bK = ~gK.indexOf("MSIE") || ~gK.indexOf("Trident/"),
      CK = {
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
      DK = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      JK = "classic",
      MK = "duotone",
      OK = "sharp",
      dK = "sharp-duotone",
      fK = "chisel",
      eK = "etch",
      oK = "graphite",
      FK = "jelly",
      ZK = "jelly-duo",
      xK = "jelly-fill",
      yK = "notdog",
      zK = "notdog-duo",
      SK = "slab",
      mK = "slab-press",
      TK = "thumbprint",
      GK = "utility",
      EK = "utility-duo",
      kK = "utility-fill",
      lK = "whiteboard",
      nK = [JK, MK, OK, dK, fK, eK, oK, FK, ZK, xK, yK, zK, SK, mK, TK, GK, EK, kK, lK],
      BK = (XK(XK(XK(XK(XK(XK(XK(XK(XK(XK(uK = {}, JK, "Classic"), MK, "Duotone"), OK, "Sharp"), dK, "Sharp Duotone"), fK, "Chisel"), eK, "Etch"), oK, "Graphite"), FK, "Jelly"), ZK, "Jelly Duo"), xK, "Jelly Fill"), XK(XK(XK(XK(XK(XK(XK(XK(XK(uK, yK, "Notdog"), zK, "Notdog Duo"), SK, "Slab"), mK, "Slab Press"), TK, "Thumbprint"), GK, "Utility"), EK, "Utility Duo"), kK, "Utility Fill"), lK, "Whiteboard"), new Map([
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
      Kw = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      ww = {
        fak: "kit",
        "fa-kit": "kit"
      },
      iw = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      pw = (XK(XK({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      aw = {
        "kit-duotone": "fakd"
      },
      Aw = "duotone-group",
      Xw = "swap-opacity",
      Vw = "primary",
      rw = "secondary",
      Qw = (XK(XK(XK(XK(XK(XK(XK(XK(XK(XK(YK = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), XK(XK(XK(XK(XK(XK(XK(XK(XK(YK, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), XK(XK({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Ww = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Uw = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      vw = Uw.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      sw = [].concat(WK(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Aw, Xw, Vw, rw]).concat(Uw.map((function(KK) {
        return "".concat(KK, "x")
      }))).concat(vw.map((function(KK) {
        return "w-".concat(KK)
      }))),
      jw = "___FONT_AWESOME___",
      tw = "svg-inline--fa",
      Rw = "data-fa-i2svg",
      Pw = "data-fa-pseudo-element",
      uw = "data-prefix",
      Yw = "data-icon",
      qw = "fontawesome-i2svg",
      gw = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Iw = ["::before", "::after", ":before", ":after"],
      Lw = function() {
        try {
          return !0
        } catch (KK) {
          return !1
        }
      }();

    function Hw(KK) {
      return new Proxy(KK, {
        get: function(KK, wK) {
          return wK in KK ? KK[wK] : KK[JK]
        }
      })
    }
    var hw = rK({}, CK);
    hw[JK] = rK(rK(rK(rK({}, {
      "fa-duotone": "duotone"
    }), CK[JK]), ww), iw);
    var Nw = Hw(hw),
      bw = rK({}, {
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
    bw[JK] = rK(rK(rK(rK({}, {
      duotone: "fad"
    }), bw[JK]), pw), aw);
    var Cw = Hw(bw),
      Dw = rK({}, Qw);
    Dw[JK] = rK(rK({}, Dw[JK]), {
      fak: "fa-kit"
    });
    var Jw = Hw(Dw),
      Mw = rK({}, {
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
    Mw[JK] = rK(rK({}, Mw[JK]), {
      "fa-kit": "fak"
    });
    Hw(Mw);
    var Ow = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      dw = "fa-layers-text",
      fw = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      ew = (Hw(rK({}, {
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
      ow = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Fw = [].concat(WK(["kit"]), WK(sw)),
      Zw = IK.FontAwesomeConfig || {};
    if (LK && "function" === typeof LK.querySelector) {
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
      ].forEach((function(KK) {
        var wK = QK(KK, 2),
          iK = wK[0],
          pK = wK[1],
          aK = function(KK) {
            return "" === KK || "false" !== KK && ("true" === KK || KK)
          }(function(KK) {
            var wK = LK.querySelector("script[" + KK + "]");
            if (wK) return wK.getAttribute(KK)
          }(iK));
        void 0 !== aK && null !== aK && (Zw[pK] = aK)
      }))
    }
    var xw = {
      styleDefault: "solid",
      familyDefault: JK,
      cssPrefix: "fa",
      replacementClass: tw,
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
    Zw.familyPrefix && (Zw.cssPrefix = Zw.familyPrefix);
    var yw = rK(rK({}, xw), Zw);
    yw.autoReplaceSvg || (yw.observeMutations = !1);
    var zw = {};
    Object.keys(xw).forEach((function(KK) {
      Object.defineProperty(zw, KK, {
        enumerable: !0,
        set: function(wK) {
          yw[KK] = wK, Sw.forEach((function(KK) {
            return KK(zw)
          }))
        },
        get: function() {
          return yw[KK]
        }
      })
    })), Object.defineProperty(zw, "familyPrefix", {
      enumerable: !0,
      set: function(KK) {
        yw.cssPrefix = KK, Sw.forEach((function(KK) {
          return KK(zw)
        }))
      },
      get: function() {
        return yw.cssPrefix
      }
    }), IK.FontAwesomeConfig = zw;
    var Sw = [];
    var mw = 16,
      Tw = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Gw() {
      for (var KK = 12, wK = ""; KK-- > 0;) wK += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return wK
    }

    function Ew(KK) {
      for (var wK = [], iK = (KK || []).length >>> 0; iK--;) wK[iK] = KK[iK];
      return wK
    }

    function kw(KK) {
      return KK.classList ? Ew(KK.classList) : (KK.getAttribute("class") || "").split(" ").filter((function(KK) {
        return KK
      }))
    }

    function lw(KK) {
      return "".concat(KK).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function nw(KK) {
      return Object.keys(KK || {}).reduce((function(wK, iK) {
        return wK + "".concat(iK, ": ").concat(KK[iK].trim(), ";")
      }), "")
    }

    function Bw(KK) {
      return KK.size !== Tw.size || KK.x !== Tw.x || KK.y !== Tw.y || KK.rotate !== Tw.rotate || KK.flipX || KK.flipY
    }

    function Ki() {
      var KK = "fa",
        wK = tw,
        iK = zw.cssPrefix,
        pK = zw.replacementClass,
        aK = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (iK !== KK || pK !== wK) {
        var AK = new RegExp("\\.".concat(KK, "\\-"), "g"),
          XK = new RegExp("\\--".concat(KK, "\\-"), "g"),
          VK = new RegExp("\\.".concat(wK), "g");
        aK = aK.replace(AK, ".".concat(iK, "-")).replace(XK, "--".concat(iK, "-")).replace(VK, ".".concat(pK))
      }
      return aK
    }
    var wi = !1;

    function ii() {
      zw.autoAddCss && !wi && (! function(KK) {
        if (KK && NK) {
          var wK = LK.createElement("style");
          wK.setAttribute("type", "text/css"), wK.innerHTML = KK;
          for (var iK = LK.head.childNodes, pK = null, aK = iK.length - 1; aK > -1; aK--) {
            var AK = iK[aK],
              XK = (AK.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(XK) > -1 && (pK = AK)
          }
          LK.head.insertBefore(wK, pK)
        }
      }(Ki()), wi = !0)
    }
    var ai = {
        mixout: function() {
          return {
            dom: {
              css: Ki,
              insertCss: ii
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              ii()
            },
            beforeI2svg: function() {
              ii()
            }
          }
        }
      },
      Ai = IK || {};
    Ai[jw] || (Ai[jw] = {}), Ai[jw].styles || (Ai[jw].styles = {}), Ai[jw].hooks || (Ai[jw].hooks = {}), Ai[jw].shims || (Ai[jw].shims = []);
    var Xi = Ai[jw],
      Vi = [],
      ri = function() {
        LK.removeEventListener("DOMContentLoaded", ri), Qi = 1, Vi.map((function(KK) {
          return KK()
        }))
      },
      Qi = !1;

    function Wi(KK) {
      var wK = KK.tag,
        iK = KK.attributes,
        pK = void 0 === iK ? {} : iK,
        aK = KK.children,
        AK = void 0 === aK ? [] : aK;
      return "string" === typeof KK ? lw(KK) : "<".concat(wK, " ").concat(function(KK) {
        return Object.keys(KK || {}).reduce((function(wK, iK) {
          return wK + "".concat(iK, '="').concat(lw(KK[iK]), '" ')
        }), "").trim()
      }(pK), ">").concat(AK.map(Wi).join(""), "</").concat(wK, ">")
    }

    function Ui(KK, wK, iK) {
      if (KK && KK[wK] && KK[wK][iK]) return {
        prefix: wK,
        iconName: iK,
        icon: KK[wK][iK]
      }
    }
    NK && ((Qi = (LK.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(LK.readyState)) || LK.addEventListener("DOMContentLoaded", ri));
    var vi = function(KK, wK, iK, pK) {
      var aK, AK, XK, VK = Object.keys(KK),
        rK = VK.length,
        QK = void 0 !== pK ? function(KK, wK) {
          return function(iK, pK, aK, AK) {
            return KK.call(wK, iK, pK, aK, AK)
          }
        }(wK, pK) : wK;
      for (void 0 === iK ? (aK = 1, XK = KK[VK[0]]) : (aK = 0, XK = iK); aK < rK; aK++) XK = QK(XK, KK[AK = VK[aK]], AK, KK);
      return XK
    };

    function si(KK) {
      return 1 !== WK(KK).length ? null : KK.codePointAt(0).toString(16)
    }

    function ji(KK) {
      return Object.keys(KK).reduce((function(wK, iK) {
        var pK = KK[iK];
        return !!pK.icon ? wK[pK.iconName] = pK.icon : wK[iK] = pK, wK
      }), {})
    }

    function ti(KK, wK) {
      var iK = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        pK = void 0 !== iK && iK,
        aK = ji(wK);
      "function" !== typeof Xi.hooks.addPack || pK ? Xi.styles[KK] = rK(rK({}, Xi.styles[KK] || {}), aK) : Xi.hooks.addPack(KK, ji(wK)), "fas" === KK && ti("fa", wK)
    }
    var Ri = Xi.styles,
      ci = Xi.shims,
      Pi = Object.keys(Jw),
      ui = Pi.reduce((function(KK, wK) {
        return KK[wK] = Object.keys(Jw[wK]), KK
      }), {}),
      Yi = null,
      qi = {},
      gi = {},
      Ii = {},
      Li = {},
      Hi = {};

    function Ni(KK, wK) {
      var iK, pK = wK.split("-"),
        aK = pK[0],
        AK = pK.slice(1).join("-");
      return aK !== KK || "" === AK || (iK = AK, ~Fw.indexOf(iK)) ? null : AK
    }
    var bi, Ci = function() {
      var KK = function(KK) {
        return vi(Ri, (function(wK, iK, pK) {
          return wK[pK] = vi(iK, KK, {}), wK
        }), {})
      };
      qi = KK((function(KK, wK, iK) {
        (wK[3] && (KK[wK[3]] = iK), wK[2]) && wK[2].filter((function(KK) {
          return "number" === typeof KK
        })).forEach((function(wK) {
          KK[wK.toString(16)] = iK
        }));
        return KK
      })), gi = KK((function(KK, wK, iK) {
        (KK[iK] = iK, wK[2]) && wK[2].filter((function(KK) {
          return "string" === typeof KK
        })).forEach((function(wK) {
          KK[wK] = iK
        }));
        return KK
      })), Hi = KK((function(KK, wK, iK) {
        var pK = wK[2];
        return KK[iK] = iK, pK.forEach((function(wK) {
          KK[wK] = iK
        })), KK
      }));
      var wK = "far" in Ri || zw.autoFetchSvg,
        iK = vi(ci, (function(KK, iK) {
          var pK = iK[0],
            aK = iK[1],
            AK = iK[2];
          return "far" !== aK || wK || (aK = "fas"), "string" === typeof pK && (KK.names[pK] = {
            prefix: aK,
            iconName: AK
          }), "number" === typeof pK && (KK.unicodes[pK.toString(16)] = {
            prefix: aK,
            iconName: AK
          }), KK
        }), {
          names: {},
          unicodes: {}
        });
      Ii = iK.names, Li = iK.unicodes, Yi = di(zw.styleDefault, {
        family: zw.familyDefault
      })
    };

    function Di(KK, wK) {
      return (qi[KK] || {})[wK]
    }

    function Ji(KK, wK) {
      return (Hi[KK] || {})[wK]
    }

    function Mi(KK) {
      return Ii[KK] || {
        prefix: null,
        iconName: null
      }
    }

    function Oi() {
      return Yi
    }
    bi = function(KK) {
      Yi = di(KK.styleDefault, {
        family: zw.familyDefault
      })
    }, Sw.push(bi), Ci();

    function di(KK) {
      var wK = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        iK = void 0 === wK ? JK : wK,
        pK = Nw[iK][KK];
      if (iK === MK && !KK) return "fad";
      var aK = Cw[iK][KK] || Cw[iK][pK],
        AK = KK in Xi.styles ? KK : null;
      return aK || AK || null
    }

    function fi(KK) {
      return KK.sort().filter((function(KK, wK, iK) {
        return iK.indexOf(KK) === wK
      }))
    }
    var ei = Ww.concat(Kw);

    function oi(KK) {
      var wK = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        iK = void 0 !== wK && wK,
        pK = null,
        aK = fi(KK.filter((function(KK) {
          return ei.includes(KK)
        }))),
        AK = fi(KK.filter((function(KK) {
          return !ei.includes(KK)
        }))),
        XK = QK(aK.filter((function(KK) {
          return pK = KK, !DK.includes(KK)
        })), 1)[0],
        VK = void 0 === XK ? null : XK,
        WK = function(KK) {
          var wK = JK,
            iK = Pi.reduce((function(KK, wK) {
              return KK[wK] = "".concat(zw.cssPrefix, "-").concat(wK), KK
            }), {});
          return nK.forEach((function(pK) {
            (KK.includes(iK[pK]) || KK.some((function(KK) {
              return ui[pK].includes(KK)
            }))) && (wK = pK)
          })), wK
        }(aK),
        UK = rK(rK({}, function(KK) {
          var wK = [],
            iK = null;
          return KK.forEach((function(KK) {
            var pK = Ni(zw.cssPrefix, KK);
            pK ? iK = pK : KK && wK.push(KK)
          })), {
            iconName: iK,
            rest: wK
          }
        }(AK)), {}, {
          prefix: di(VK, {
            family: WK
          })
        });
      return rK(rK(rK({}, UK), function(KK) {
        var wK = KK.values,
          iK = KK.family,
          pK = KK.canonical,
          aK = KK.givenPrefix,
          AK = void 0 === aK ? "" : aK,
          XK = KK.styles,
          VK = void 0 === XK ? {} : XK,
          rK = KK.config,
          QK = void 0 === rK ? {} : rK,
          WK = iK === MK,
          UK = wK.includes("fa-duotone") || wK.includes("fad"),
          vK = "duotone" === QK.familyDefault,
          sK = "fad" === pK.prefix || "fa-duotone" === pK.prefix;
        !WK && (UK || vK || sK) && (pK.prefix = "fad");
        (wK.includes("fa-brands") || wK.includes("fab")) && (pK.prefix = "fab");
        if (!pK.prefix && Fi.includes(iK)) {
          if (Object.keys(VK).find((function(KK) {
              return Zi.includes(KK)
            })) || QK.autoFetchSvg) {
            var jK = BK.get(iK).defaultShortPrefixId;
            pK.prefix = jK, pK.iconName = Ji(pK.prefix, pK.iconName) || pK.iconName
          }
        }
        "fa" !== pK.prefix && "fa" !== AK || (pK.prefix = Oi() || "fas");
        return pK
      }({
        values: KK,
        family: WK,
        styles: Ri,
        config: zw,
        canonical: UK,
        givenPrefix: pK
      })), function(KK, wK, iK) {
        var pK = iK.prefix,
          aK = iK.iconName;
        if (KK || !pK || !aK) return {
          prefix: pK,
          iconName: aK
        };
        var AK = "fa" === wK ? Mi(aK) : {},
          XK = Ji(pK, aK);
        aK = AK.iconName || XK || aK, "far" !== (pK = AK.prefix || pK) || Ri.far || !Ri.fas || zw.autoFetchSvg || (pK = "fas");
        return {
          prefix: pK,
          iconName: aK
        }
      }(iK, pK, UK))
    }
    var Fi = nK.filter((function(KK) {
        return KK !== JK || KK !== MK
      })),
      Zi = Object.keys(Qw).filter((function(KK) {
        return KK !== JK
      })).map((function(KK) {
        return Object.keys(Qw[KK])
      })).flat();
    var xi = function() {
        return function(KK, wK, iK) {
          return wK && aK(KK.prototype, wK), iK && aK(KK, iK), Object.defineProperty(KK, "prototype", {
            writable: !1
          }), KK
        }((function KK() {
          ! function(KK, wK) {
            if (!(KK instanceof wK)) throw new TypeError("Cannot call a class as a function")
          }(this, KK), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var KK = this, wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
            var aK = iK.reduce(this._pullDefinitions, {});
            Object.keys(aK).forEach((function(wK) {
              KK.definitions[wK] = rK(rK({}, KK.definitions[wK] || {}), aK[wK]), ti(wK, aK[wK]);
              var iK = Jw[JK][wK];
              iK && ti(iK, aK[wK]), Ci()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(KK, wK) {
            var iK = wK.prefix && wK.iconName && wK.icon ? {
              0: wK
            } : wK;
            return Object.keys(iK).map((function(wK) {
              var pK = iK[wK],
                aK = pK.prefix,
                AK = pK.iconName,
                XK = pK.icon,
                VK = XK[2];
              KK[aK] || (KK[aK] = {}), VK.length > 0 && VK.forEach((function(wK) {
                "string" === typeof wK && (KK[aK][wK] = XK)
              })), KK[aK][AK] = XK
            })), KK
          }
        }])
      }(),
      yi = [],
      zi = {},
      Si = {},
      mi = Object.keys(Si);

    function Ti(KK, wK) {
      for (var iK = arguments.length, pK = new Array(iK > 2 ? iK - 2 : 0), aK = 2; aK < iK; aK++) pK[aK - 2] = arguments[aK];
      return (zi[KK] || []).forEach((function(KK) {
        wK = KK.apply(null, [wK].concat(pK))
      })), wK
    }

    function Gi(KK) {
      for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
      (zi[KK] || []).forEach((function(KK) {
        KK.apply(null, iK)
      }))
    }

    function Ei() {
      var KK = arguments[0],
        wK = Array.prototype.slice.call(arguments, 1);
      return Si[KK] ? Si[KK].apply(null, wK) : void 0
    }

    function ki(KK) {
      "fa" === KK.prefix && (KK.prefix = "fas");
      var wK = KK.iconName,
        iK = KK.prefix || Oi();
      if (wK) return wK = Ji(iK, wK) || wK, Ui(li.definitions, iK, wK) || Ui(Xi.styles, iK, wK)
    }
    var li = new xi,
      ni = {
        i2svg: function() {
          var KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return NK ? (Gi("beforeI2svg", KK), Ei("pseudoElements2svg", KK), Ei("i2svg", KK)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var KK, wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            iK = wK.autoReplaceSvgRoot;
          !1 === zw.autoReplaceSvg && (zw.autoReplaceSvg = !0), zw.observeMutations = !0, KK = function() {
            Kp({
              autoReplaceSvgRoot: iK
            }), Gi("watch", wK)
          }, NK && (Qi ? setTimeout(KK, 0) : Vi.push(KK))
        }
      },
      Bi = {
        noAuto: function() {
          zw.autoReplaceSvg = !1, zw.observeMutations = !1, Gi("noAuto")
        },
        config: zw,
        dom: ni,
        parse: {
          icon: function(KK) {
            if (null === KK) return null;
            if ("object" === vK(KK) && KK.prefix && KK.iconName) return {
              prefix: KK.prefix,
              iconName: Ji(KK.prefix, KK.iconName) || KK.iconName
            };
            if (Array.isArray(KK) && 2 === KK.length) {
              var wK = 0 === KK[1].indexOf("fa-") ? KK[1].slice(3) : KK[1],
                iK = di(KK[0]);
              return {
                prefix: iK,
                iconName: Ji(iK, wK) || wK
              }
            }
            if ("string" === typeof KK && (KK.indexOf("".concat(zw.cssPrefix, "-")) > -1 || KK.match(Ow))) {
              var pK = oi(KK.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: pK.prefix || Oi(),
                iconName: Ji(pK.prefix, pK.iconName) || pK.iconName
              }
            }
            if ("string" === typeof KK) {
              var aK = Oi();
              return {
                prefix: aK,
                iconName: Ji(aK, KK) || KK
              }
            }
          }
        },
        library: li,
        findIconDefinition: ki,
        toHtml: Wi
      },
      Kp = function() {
        var KK = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          wK = void 0 === KK ? LK : KK;
        (Object.keys(Xi.styles).length > 0 || zw.autoFetchSvg) && NK && zw.autoReplaceSvg && Bi.dom.i2svg({
          node: wK
        })
      };

    function wp(KK, wK) {
      return Object.defineProperty(KK, "abstract", {
        get: wK
      }), Object.defineProperty(KK, "html", {
        get: function() {
          return KK.abstract.map((function(KK) {
            return Wi(KK)
          }))
        }
      }), Object.defineProperty(KK, "node", {
        get: function() {
          if (NK) {
            var wK = LK.createElement("div");
            return wK.innerHTML = KK.html, wK.children
          }
        }
      }), KK
    }

    function ip(KK) {
      var wK = KK.icons,
        iK = wK.main,
        pK = wK.mask,
        aK = KK.prefix,
        AK = KK.iconName,
        XK = KK.transform,
        VK = KK.symbol,
        QK = KK.maskId,
        WK = KK.extra,
        UK = KK.watchable,
        vK = void 0 !== UK && UK,
        sK = pK.found ? pK : iK,
        jK = sK.width,
        tK = sK.height,
        RK = [zw.replacementClass, AK ? "".concat(zw.cssPrefix, "-").concat(AK) : ""].filter((function(KK) {
          return -1 === WK.classes.indexOf(KK)
        })).filter((function(KK) {
          return "" !== KK || !!KK
        })).concat(WK.classes).join(" "),
        cK = {
          children: [],
          attributes: rK(rK({}, WK.attributes), {}, {
            "data-prefix": aK,
            "data-icon": AK,
            class: RK,
            role: WK.attributes.role || "img",
            viewBox: "0 0 ".concat(jK, " ").concat(tK)
          })
        };
      (function(KK) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(wK) {
          return wK in KK
        }))
      })(WK.attributes) || WK.attributes["aria-hidden"] || (cK.attributes["aria-hidden"] = "true"), vK && (cK.attributes[Rw] = "");
      var PK = rK(rK({}, cK), {}, {
          prefix: aK,
          iconName: AK,
          main: iK,
          mask: pK,
          maskId: QK,
          transform: XK,
          symbol: VK,
          styles: rK({}, WK.styles)
        }),
        uK = pK.found && iK.found ? Ei("generateAbstractMask", PK) || {
          children: [],
          attributes: {}
        } : Ei("generateAbstractIcon", PK) || {
          children: [],
          attributes: {}
        },
        YK = uK.children,
        qK = uK.attributes;
      return PK.children = YK, PK.attributes = qK, VK ? function(KK) {
        var wK = KK.prefix,
          iK = KK.iconName,
          pK = KK.children,
          aK = KK.attributes,
          AK = KK.symbol,
          XK = !0 === AK ? "".concat(wK, "-").concat(zw.cssPrefix, "-").concat(iK) : AK;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: rK(rK({}, aK), {}, {
              id: XK
            }),
            children: pK
          }]
        }]
      }(PK) : function(KK) {
        var wK = KK.children,
          iK = KK.main,
          pK = KK.mask,
          aK = KK.attributes,
          AK = KK.styles,
          XK = KK.transform;
        if (Bw(XK) && iK.found && !pK.found) {
          var VK = {
            x: iK.width / iK.height / 2,
            y: .5
          };
          aK.style = nw(rK(rK({}, AK), {}, {
            "transform-origin": "".concat(VK.x + XK.x / 16, "em ").concat(VK.y + XK.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: aK,
          children: wK
        }]
      }(PK)
    }

    function pp(KK) {
      var wK = KK.content,
        iK = KK.width,
        pK = KK.height,
        aK = KK.transform,
        AK = KK.extra,
        XK = KK.watchable,
        VK = void 0 !== XK && XK,
        QK = rK(rK({}, AK.attributes), {}, {
          class: AK.classes.join(" ")
        });
      VK && (QK[Rw] = "");
      var WK = rK({}, AK.styles);
      Bw(aK) && (WK.transform = function(KK) {
        var wK = KK.transform,
          iK = KK.width,
          pK = void 0 === iK ? 16 : iK,
          aK = KK.height,
          AK = void 0 === aK ? 16 : aK,
          XK = KK.startCentered,
          VK = void 0 !== XK && XK,
          rK = "";
        return rK += VK && bK ? "translate(".concat(wK.x / mw - pK / 2, "em, ").concat(wK.y / mw - AK / 2, "em) ") : VK ? "translate(calc(-50% + ".concat(wK.x / mw, "em), calc(-50% + ").concat(wK.y / mw, "em)) ") : "translate(".concat(wK.x / mw, "em, ").concat(wK.y / mw, "em) "), rK += "scale(".concat(wK.size / mw * (wK.flipX ? -1 : 1), ", ").concat(wK.size / mw * (wK.flipY ? -1 : 1), ") "), rK + "rotate(".concat(wK.rotate, "deg) ")
      }({
        transform: aK,
        startCentered: !0,
        width: iK,
        height: pK
      }), WK["-webkit-transform"] = WK.transform);
      var UK = nw(WK);
      UK.length > 0 && (QK.style = UK);
      var vK = [];
      return vK.push({
        tag: "span",
        attributes: QK,
        children: [wK]
      }), vK
    }
    var ap = Xi.styles;

    function Ap(KK) {
      var wK = KK[0],
        iK = KK[1],
        pK = QK(KK.slice(4), 1)[0];
      return {
        found: !0,
        width: wK,
        height: iK,
        icon: Array.isArray(pK) ? {
          tag: "g",
          attributes: {
            class: "".concat(zw.cssPrefix, "-").concat(ow.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(zw.cssPrefix, "-").concat(ow.SECONDARY),
              fill: "currentColor",
              d: pK[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(zw.cssPrefix, "-").concat(ow.PRIMARY),
              fill: "currentColor",
              d: pK[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: pK
          }
        }
      }
    }
    var Xp = {
      found: !1,
      width: 512,
      height: 512
    };

    function Vp(KK, wK) {
      var iK = wK;
      return "fa" === wK && null !== zw.styleDefault && (wK = Oi()), new Promise((function(pK, aK) {
        if ("fa" === iK) {
          var AK = Mi(KK) || {};
          KK = AK.iconName || KK, wK = AK.prefix || wK
        }
        if (KK && wK && ap[wK] && ap[wK][KK]) return pK(Ap(ap[wK][KK]));
        ! function(KK, wK) {
          Lw || zw.showMissingIcons || !KK || console.error('Icon with name "'.concat(KK, '" and prefix "').concat(wK, '" is missing.'))
        }(KK, wK), pK(rK(rK({}, Xp), {}, {
          icon: zw.showMissingIcons && KK && Ei("missingIconAbstract") || {}
        }))
      }))
    }
    var rp = function() {},
      Qp = zw.measurePerformance && hK && hK.mark && hK.measure ? hK : {
        mark: rp,
        measure: rp
      },
      Wp = 'FA "7.2.0"',
      Up = function(KK) {
        Qp.mark("".concat(Wp, " ").concat(KK, " ends")), Qp.measure("".concat(Wp, " ").concat(KK), "".concat(Wp, " ").concat(KK, " begins"), "".concat(Wp, " ").concat(KK, " ends"))
      },
      vp = function(KK) {
        return Qp.mark("".concat(Wp, " ").concat(KK, " begins")),
          function() {
            return Up(KK)
          }
      },
      sp = function() {};

    function jp(KK) {
      return "string" === typeof(KK.getAttribute ? KK.getAttribute(Rw) : null)
    }

    function tp(KK) {
      return LK.createElementNS("http://www.w3.org/2000/svg", KK)
    }

    function Rp(KK) {
      return LK.createElement(KK)
    }

    function cp(KK) {
      var wK = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        iK = void 0 === wK ? "svg" === KK.tag ? tp : Rp : wK;
      if ("string" === typeof KK) return LK.createTextNode(KK);
      var pK = iK(KK.tag);
      return Object.keys(KK.attributes || []).forEach((function(wK) {
        pK.setAttribute(wK, KK.attributes[wK])
      })), (KK.children || []).forEach((function(KK) {
        pK.appendChild(cp(KK, {
          ceFn: iK
        }))
      })), pK
    }
    var Pp = {
      replace: function(KK) {
        var wK = KK[0];
        if (wK.parentNode)
          if (KK[1].forEach((function(KK) {
              wK.parentNode.insertBefore(cp(KK), wK)
            })), null === wK.getAttribute(Rw) && zw.keepOriginalSource) {
            var iK = LK.createComment(function(KK) {
              var wK = " ".concat(KK.outerHTML, " ");
              return "".concat(wK, "Font Awesome fontawesome.com ")
            }(wK));
            wK.parentNode.replaceChild(iK, wK)
          } else wK.remove()
      },
      nest: function(KK) {
        var wK = KK[0],
          iK = KK[1];
        if (~kw(wK).indexOf(zw.replacementClass)) return Pp.replace(KK);
        var pK = new RegExp("".concat(zw.cssPrefix, "-.*"));
        if (delete iK[0].attributes.id, iK[0].attributes.class) {
          var aK = iK[0].attributes.class.split(" ").reduce((function(KK, wK) {
            return wK === zw.replacementClass || wK.match(pK) ? KK.toSvg.push(wK) : KK.toNode.push(wK), KK
          }), {
            toNode: [],
            toSvg: []
          });
          iK[0].attributes.class = aK.toSvg.join(" "), 0 === aK.toNode.length ? wK.removeAttribute("class") : wK.setAttribute("class", aK.toNode.join(" "))
        }
        var AK = iK.map((function(KK) {
          return Wi(KK)
        })).join("\n");
        wK.setAttribute(Rw, ""), wK.innerHTML = AK
      }
    };

    function Yp(KK) {
      KK()
    }

    function qp(KK, wK) {
      var iK = "function" === typeof wK ? wK : sp;
      if (0 === KK.length) iK();
      else {
        var pK = Yp;
        "async" === zw.mutateApproach && (pK = IK.requestAnimationFrame || Yp), pK((function() {
          var wK = !0 === zw.autoReplaceSvg ? Pp.replace : Pp[zw.autoReplaceSvg] || Pp.replace,
            pK = vp("mutate");
          KK.map(wK), pK(), iK()
        }))
      }
    }
    var gp = !1;

    function Ip() {
      gp = !0
    }

    function Lp() {
      gp = !1
    }
    var Hp = null;

    function hp(KK) {
      if (HK && zw.observeMutations) {
        var wK = KK.treeCallback,
          iK = void 0 === wK ? sp : wK,
          pK = KK.nodeCallback,
          aK = void 0 === pK ? sp : pK,
          AK = KK.pseudoElementsCallback,
          XK = void 0 === AK ? sp : AK,
          VK = KK.observeMutationsRoot,
          rK = void 0 === VK ? LK : VK;
        Hp = new HK((function(KK) {
          if (!gp) {
            var wK = Oi();
            Ew(KK).forEach((function(KK) {
              if ("childList" === KK.type && KK.addedNodes.length > 0 && !jp(KK.addedNodes[0]) && (zw.searchPseudoElements && XK(KK.target), iK(KK.target)), "attributes" === KK.type && KK.target.parentNode && zw.searchPseudoElements && XK([KK.target], !0), "attributes" === KK.type && jp(KK.target) && ~ew.indexOf(KK.attributeName))
                if ("class" === KK.attributeName && function(KK) {
                    var wK = KK.getAttribute ? KK.getAttribute(uw) : null,
                      iK = KK.getAttribute ? KK.getAttribute(Yw) : null;
                    return wK && iK
                  }(KK.target)) {
                  var pK = oi(kw(KK.target)),
                    AK = pK.prefix,
                    VK = pK.iconName;
                  KK.target.setAttribute(uw, AK || wK), VK && KK.target.setAttribute(Yw, VK)
                } else(rK = KK.target) && rK.classList && rK.classList.contains && rK.classList.contains(zw.replacementClass) && aK(KK.target);
              var rK
            }))
          }
        })), NK && Hp.observe(rK, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Np(KK) {
      var wK, iK, pK = KK.getAttribute("data-prefix"),
        aK = KK.getAttribute("data-icon"),
        AK = void 0 !== KK.innerText ? KK.innerText.trim() : "",
        XK = oi(kw(KK));
      return XK.prefix || (XK.prefix = Oi()), pK && aK && (XK.prefix = pK, XK.iconName = aK), XK.iconName && XK.prefix || (XK.prefix && AK.length > 0 && (XK.iconName = (wK = XK.prefix, iK = KK.innerText, (gi[wK] || {})[iK] || Di(XK.prefix, si(KK.innerText)))), !XK.iconName && zw.autoFetchSvg && KK.firstChild && KK.firstChild.nodeType === Node.TEXT_NODE && (XK.iconName = KK.firstChild.data)), XK
    }

    function bp(KK) {
      var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        iK = Np(KK),
        pK = iK.iconName,
        aK = iK.prefix,
        AK = iK.rest,
        XK = function(KK) {
          return Ew(KK.attributes).reduce((function(KK, wK) {
            return "class" !== KK.name && "style" !== KK.name && (KK[wK.name] = wK.value), KK
          }), {})
        }(KK),
        VK = Ti("parseNodeAttributes", {}, KK),
        QK = wK.styleParser ? function(KK) {
          var wK = KK.getAttribute("style"),
            iK = [];
          return wK && (iK = wK.split(";").reduce((function(KK, wK) {
            var iK = wK.split(":"),
              pK = iK[0],
              aK = iK.slice(1);
            return pK && aK.length > 0 && (KK[pK] = aK.join(":").trim()), KK
          }), {})), iK
        }(KK) : [];
      return rK({
        iconName: pK,
        prefix: aK,
        transform: Tw,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: AK,
          styles: QK,
          attributes: XK
        }
      }, VK)
    }
    var Cp = Xi.styles;

    function Dp(KK) {
      var wK = "nest" === zw.autoReplaceSvg ? bp(KK, {
        styleParser: !1
      }) : bp(KK);
      return ~wK.extra.classes.indexOf(dw) ? Ei("generateLayersText", KK, wK) : Ei("generateSvgReplacementMutation", KK, wK)
    }

    function Jp(KK) {
      var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!NK) return Promise.resolve();
      var iK = LK.documentElement.classList,
        pK = function(KK) {
          return iK.add("".concat(qw, "-").concat(KK))
        },
        aK = function(KK) {
          return iK.remove("".concat(qw, "-").concat(KK))
        },
        AK = zw.autoFetchSvg ? [].concat(WK(Kw), WK(Ww)) : DK.concat(Object.keys(Cp));
      AK.includes("fa") || AK.push("fa");
      var XK = [".".concat(dw, ":not([").concat(Rw, "])")].concat(AK.map((function(KK) {
        return ".".concat(KK, ":not([").concat(Rw, "])")
      }))).join(", ");
      if (0 === XK.length) return Promise.resolve();
      var VK = [];
      try {
        VK = Ew(KK.querySelectorAll(XK))
      } catch (UK) {}
      if (!(VK.length > 0)) return Promise.resolve();
      pK("pending"), aK("complete");
      var rK = vp("onTree"),
        QK = VK.reduce((function(KK, wK) {
          try {
            var iK = Dp(wK);
            iK && KK.push(iK)
          } catch (UK) {
            Lw || "MissingIcon" === UK.name && console.error(UK)
          }
          return KK
        }), []);
      return new Promise((function(KK, iK) {
        Promise.all(QK).then((function(iK) {
          qp(iK, (function() {
            pK("active"), pK("complete"), aK("pending"), "function" === typeof wK && wK(), rK(), KK()
          }))
        })).catch((function(KK) {
          rK(), iK(KK)
        }))
      }))
    }

    function Mp(KK) {
      var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Dp(KK).then((function(KK) {
        KK && qp([KK], wK)
      }))
    }
    var Op = function(KK) {
        var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iK = wK.transform,
          pK = void 0 === iK ? Tw : iK,
          aK = wK.symbol,
          AK = void 0 !== aK && aK,
          XK = wK.mask,
          VK = void 0 === XK ? null : XK,
          QK = wK.maskId,
          WK = void 0 === QK ? null : QK,
          UK = wK.classes,
          vK = void 0 === UK ? [] : UK,
          sK = wK.attributes,
          jK = void 0 === sK ? {} : sK,
          tK = wK.styles,
          RK = void 0 === tK ? {} : tK;
        if (KK) {
          var cK = KK.prefix,
            PK = KK.iconName,
            uK = KK.icon;
          return wp(rK({
            type: "icon"
          }, KK), (function() {
            return Gi("beforeDOMElementCreation", {
              iconDefinition: KK,
              params: wK
            }), ip({
              icons: {
                main: Ap(uK),
                mask: VK ? Ap(VK.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: cK,
              iconName: PK,
              transform: rK(rK({}, Tw), pK),
              symbol: AK,
              maskId: WK,
              extra: {
                attributes: jK,
                styles: RK,
                classes: vK
              }
            })
          }))
        }
      },
      dp = {
        mixout: function() {
          return {
            icon: (KK = Op, function(wK) {
              var iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                pK = (wK || {}).icon ? wK : ki(wK || {}),
                aK = iK.mask;
              return aK && (aK = (aK || {}).icon ? aK : ki(aK || {})), KK(pK, rK(rK({}, iK), {}, {
                mask: aK
              }))
            })
          };
          var KK
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(KK) {
              return KK.treeCallback = Jp, KK.nodeCallback = Mp, KK
            }
          }
        },
        provides: function(KK) {
          KK.i2svg = function(KK) {
            var wK = KK.node,
              iK = void 0 === wK ? LK : wK,
              pK = KK.callback;
            return Jp(iK, void 0 === pK ? function() {} : pK)
          }, KK.generateSvgReplacementMutation = function(KK, wK) {
            var iK = wK.iconName,
              pK = wK.prefix,
              aK = wK.transform,
              AK = wK.symbol,
              XK = wK.mask,
              VK = wK.maskId,
              rK = wK.extra;
            return new Promise((function(wK, WK) {
              Promise.all([Vp(iK, pK), XK.iconName ? Vp(XK.iconName, XK.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(XK) {
                var WK = QK(XK, 2),
                  UK = WK[0],
                  vK = WK[1];
                wK([KK, ip({
                  icons: {
                    main: UK,
                    mask: vK
                  },
                  prefix: pK,
                  iconName: iK,
                  transform: aK,
                  symbol: AK,
                  maskId: VK,
                  extra: rK,
                  watchable: !0
                })])
              })).catch(WK)
            }))
          }, KK.generateAbstractIcon = function(KK) {
            var wK, iK = KK.children,
              pK = KK.attributes,
              aK = KK.main,
              AK = KK.transform,
              XK = nw(KK.styles);
            return XK.length > 0 && (pK.style = XK), Bw(AK) && (wK = Ei("generateAbstractTransformGrouping", {
              main: aK,
              transform: AK,
              containerWidth: aK.width,
              iconWidth: aK.width
            })), iK.push(wK || aK.icon), {
              children: iK,
              attributes: pK
            }
          }
        }
      },
      fp = {
        mixout: function() {
          return {
            layer: function(KK) {
              var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                iK = wK.classes,
                pK = void 0 === iK ? [] : iK;
              return wp({
                type: "layer"
              }, (function() {
                Gi("beforeDOMElementCreation", {
                  assembler: KK,
                  params: wK
                });
                var iK = [];
                return KK((function(KK) {
                  Array.isArray(KK) ? KK.map((function(KK) {
                    iK = iK.concat(KK.abstract)
                  })) : iK = iK.concat(KK.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(zw.cssPrefix, "-layers")].concat(WK(pK)).join(" ")
                  },
                  children: iK
                }]
              }))
            }
          }
        }
      },
      ep = {
        mixout: function() {
          return {
            counter: function(KK) {
              var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                iK = wK.title,
                pK = void 0 === iK ? null : iK,
                aK = wK.classes,
                AK = void 0 === aK ? [] : aK,
                XK = wK.attributes,
                VK = void 0 === XK ? {} : XK,
                QK = wK.styles,
                UK = void 0 === QK ? {} : QK;
              return wp({
                type: "counter",
                content: KK
              }, (function() {
                return Gi("beforeDOMElementCreation", {
                    content: KK,
                    params: wK
                  }),
                  function(KK) {
                    var wK = KK.content,
                      iK = KK.extra,
                      pK = rK(rK({}, iK.attributes), {}, {
                        class: iK.classes.join(" ")
                      }),
                      aK = nw(iK.styles);
                    aK.length > 0 && (pK.style = aK);
                    var AK = [];
                    return AK.push({
                      tag: "span",
                      attributes: pK,
                      children: [wK]
                    }), AK
                  }({
                    content: KK.toString(),
                    title: pK,
                    extra: {
                      attributes: VK,
                      styles: UK,
                      classes: ["".concat(zw.cssPrefix, "-layers-counter")].concat(WK(AK))
                    }
                  })
              }))
            }
          }
        }
      },
      op = {
        mixout: function() {
          return {
            text: function(KK) {
              var wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                iK = wK.transform,
                pK = void 0 === iK ? Tw : iK,
                aK = wK.classes,
                AK = void 0 === aK ? [] : aK,
                XK = wK.attributes,
                VK = void 0 === XK ? {} : XK,
                QK = wK.styles,
                UK = void 0 === QK ? {} : QK;
              return wp({
                type: "text",
                content: KK
              }, (function() {
                return Gi("beforeDOMElementCreation", {
                  content: KK,
                  params: wK
                }), pp({
                  content: KK,
                  transform: rK(rK({}, Tw), pK),
                  extra: {
                    attributes: VK,
                    styles: UK,
                    classes: ["".concat(zw.cssPrefix, "-layers-text")].concat(WK(AK))
                  }
                })
              }))
            }
          }
        },
        provides: function(KK) {
          KK.generateLayersText = function(KK, wK) {
            var iK = wK.transform,
              pK = wK.extra,
              aK = null,
              AK = null;
            if (bK) {
              var XK = parseInt(getComputedStyle(KK).fontSize, 10),
                VK = KK.getBoundingClientRect();
              aK = VK.width / XK, AK = VK.height / XK
            }
            return Promise.resolve([KK, pp({
              content: KK.innerHTML,
              width: aK,
              height: AK,
              transform: iK,
              extra: pK,
              watchable: !0
            })])
          }
        }
      },
      Fp = new RegExp('"', "ug"),
      Zp = [1105920, 1112319],
      xp = rK(rK(rK(rK({}, {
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
      yp = Object.keys(xp).reduce((function(KK, wK) {
        return KK[wK.toLowerCase()] = xp[wK], KK
      }), {}),
      zp = Object.keys(yp).reduce((function(KK, wK) {
        var iK = yp[wK];
        return KK[wK] = iK[900] || WK(Object.entries(iK))[0][1], KK
      }), {});

    function Sp(KK, wK) {
      var iK = "".concat("data-fa-pseudo-element-pending").concat(wK.replace(":", "-"));
      return new Promise((function(pK, aK) {
        if (null !== KK.getAttribute(iK)) return pK();
        var AK = Ew(KK.children).filter((function(KK) {
            return KK.getAttribute(Pw) === wK
          }))[0],
          XK = IK.getComputedStyle(KK, wK),
          VK = XK.getPropertyValue("font-family"),
          QK = VK.match(fw),
          UK = XK.getPropertyValue("font-weight"),
          vK = XK.getPropertyValue("content");
        if (AK && !QK) return KK.removeChild(AK), pK();
        if (QK && "none" !== vK && "" !== vK) {
          var sK = XK.getPropertyValue("content"),
            jK = function(KK, wK) {
              var iK = KK.replace(/^['"]|['"]$/g, "").toLowerCase(),
                pK = parseInt(wK),
                aK = isNaN(pK) ? "normal" : pK;
              return (yp[iK] || {})[aK] || zp[iK]
            }(VK, UK),
            tK = function(KK) {
              return si(WK(KK.replace(Fp, ""))[0] || "")
            }(sK),
            RK = QK[0].startsWith("FontAwesome"),
            cK = function(KK) {
              var wK = KK.getPropertyValue("font-feature-settings").includes("ss01"),
                iK = KK.getPropertyValue("content").replace(Fp, ""),
                pK = iK.codePointAt(0),
                aK = pK >= Zp[0] && pK <= Zp[1],
                AK = 2 === iK.length && iK[0] === iK[1];
              return aK || AK || wK
            }(XK),
            PK = Di(jK, tK),
            uK = PK;
          if (RK) {
            var YK = function(KK) {
              var wK = Li[KK],
                iK = Di("fas", KK);
              return wK || (iK ? {
                prefix: "fas",
                iconName: iK
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(tK);
            YK.iconName && YK.prefix && (PK = YK.iconName, jK = YK.prefix)
          }
          if (!PK || cK || AK && AK.getAttribute(uw) === jK && AK.getAttribute(Yw) === uK) pK();
          else {
            KK.setAttribute(iK, uK), AK && KK.removeChild(AK);
            var qK = {
                iconName: null,
                prefix: null,
                transform: Tw,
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
              gK = qK.extra;
            gK.attributes[Pw] = wK, Vp(PK, jK).then((function(aK) {
              var AK = ip(rK(rK({}, qK), {}, {
                  icons: {
                    main: aK,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: jK,
                  iconName: uK,
                  extra: gK,
                  watchable: !0
                })),
                XK = LK.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === wK ? KK.insertBefore(XK, KK.firstChild) : KK.appendChild(XK), XK.outerHTML = AK.map((function(KK) {
                return Wi(KK)
              })).join("\n"), KK.removeAttribute(iK), pK()
            })).catch(aK)
          }
        } else pK()
      }))
    }

    function mp(KK) {
      return Promise.all([Sp(KK, "::before"), Sp(KK, "::after")])
    }

    function Tp(KK) {
      return KK.parentNode !== document.head && !~gw.indexOf(KK.tagName.toUpperCase()) && !KK.getAttribute(Pw) && (!KK.parentNode || "svg" !== KK.parentNode.tagName)
    }
    var Gp = function(KK) {
        return !!KK && Iw.some((function(wK) {
          return KK.includes(wK)
        }))
      },
      Ep = function(KK) {
        if (!KK) return [];
        var wK = new Set,
          iK = KK.split(/,(?![^()]*\))/).map((function(KK) {
            return KK.trim()
          }));
        iK = iK.flatMap((function(KK) {
          return KK.includes("(") ? KK : KK.split(",").map((function(KK) {
            return KK.trim()
          }))
        }));
        var pK, aK = AK(iK);
        try {
          for (aK.s(); !(pK = aK.n()).done;) {
            var XK = pK.value;
            if (Gp(XK)) {
              var VK = Iw.reduce((function(KK, wK) {
                return KK.replace(wK, "")
              }), XK);
              "" !== VK && "*" !== VK && wK.add(VK)
            }
          }
        } catch (rK) {
          aK.e(rK)
        } finally {
          aK.f()
        }
        return wK
      };

    function kp(KK) {
      if (NK) {
        var wK;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) wK = KK;
        else if (zw.searchPseudoElementsFullScan) wK = KK.querySelectorAll("*");
        else {
          var iK, pK = new Set,
            aK = AK(document.styleSheets);
          try {
            for (aK.s(); !(iK = aK.n()).done;) {
              var XK = iK.value;
              try {
                var VK, rK = AK(XK.cssRules);
                try {
                  for (rK.s(); !(VK = rK.n()).done;) {
                    var QK, WK = VK.value,
                      UK = AK(Ep(WK.selectorText));
                    try {
                      for (UK.s(); !(QK = UK.n()).done;) {
                        var vK = QK.value;
                        pK.add(vK)
                      }
                    } catch (jK) {
                      UK.e(jK)
                    } finally {
                      UK.f()
                    }
                  }
                } catch (jK) {
                  rK.e(jK)
                } finally {
                  rK.f()
                }
              } catch (tK) {
                zw.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(XK.href, " (").concat(tK.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (jK) {
            aK.e(jK)
          } finally {
            aK.f()
          }
          if (!pK.size) return;
          var sK = Array.from(pK).join(", ");
          try {
            wK = KK.querySelectorAll(sK)
          } catch (RK) {}
        }
        return new Promise((function(KK, iK) {
          var pK = Ew(wK).filter(Tp).map(mp),
            aK = vp("searchPseudoElements");
          Ip(), Promise.all(pK).then((function() {
            aK(), Lp(), KK()
          })).catch((function() {
            aK(), Lp(), iK()
          }))
        }))
      }
    }
    var lp = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(KK) {
              return KK.pseudoElementsCallback = kp, KK
            }
          }
        },
        provides: function(KK) {
          KK.pseudoElements2svg = function(KK) {
            var wK = KK.node,
              iK = void 0 === wK ? LK : wK;
            zw.searchPseudoElements && kp(iK)
          }
        }
      },
      np = !1,
      Bp = function(KK) {
        return KK.toLowerCase().split(" ").reduce((function(KK, wK) {
          var iK = wK.toLowerCase().split("-"),
            pK = iK[0],
            aK = iK.slice(1).join("-");
          if (pK && "h" === aK) return KK.flipX = !0, KK;
          if (pK && "v" === aK) return KK.flipY = !0, KK;
          if (aK = parseFloat(aK), isNaN(aK)) return KK;
          switch (pK) {
            case "grow":
              KK.size = KK.size + aK;
              break;
            case "shrink":
              KK.size = KK.size - aK;
              break;
            case "left":
              KK.x = KK.x - aK;
              break;
            case "right":
              KK.x = KK.x + aK;
              break;
            case "up":
              KK.y = KK.y - aK;
              break;
            case "down":
              KK.y = KK.y + aK;
              break;
            case "rotate":
              KK.rotate = KK.rotate + aK
          }
          return KK
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Ka = {
        mixout: function() {
          return {
            parse: {
              transform: function(KK) {
                return Bp(KK)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(KK, wK) {
              var iK = wK.getAttribute("data-fa-transform");
              return iK && (KK.transform = Bp(iK)), KK
            }
          }
        },
        provides: function(KK) {
          KK.generateAbstractTransformGrouping = function(KK) {
            var wK = KK.main,
              iK = KK.transform,
              pK = KK.containerWidth,
              aK = KK.iconWidth,
              AK = {
                transform: "translate(".concat(pK / 2, " 256)")
              },
              XK = "translate(".concat(32 * iK.x, ", ").concat(32 * iK.y, ") "),
              VK = "scale(".concat(iK.size / 16 * (iK.flipX ? -1 : 1), ", ").concat(iK.size / 16 * (iK.flipY ? -1 : 1), ") "),
              QK = "rotate(".concat(iK.rotate, " 0 0)"),
              WK = {
                outer: AK,
                inner: {
                  transform: "".concat(XK, " ").concat(VK, " ").concat(QK)
                },
                path: {
                  transform: "translate(".concat(aK / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: rK({}, WK.outer),
              children: [{
                tag: "g",
                attributes: rK({}, WK.inner),
                children: [{
                  tag: wK.icon.tag,
                  children: wK.icon.children,
                  attributes: rK(rK({}, wK.icon.attributes), WK.path)
                }]
              }]
            }
          }
        }
      },
      wa = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function ia(KK) {
      var wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return KK.attributes && (KK.attributes.fill || wK) && (KK.attributes.fill = "black"), KK
    }
    var pa = {
        hooks: function() {
          return {
            parseNodeAttributes: function(KK, wK) {
              var iK = wK.getAttribute("data-fa-mask"),
                pK = iK ? oi(iK.split(" ").map((function(KK) {
                  return KK.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return pK.prefix || (pK.prefix = Oi()), KK.mask = pK, KK.maskId = wK.getAttribute("data-fa-mask-id"), KK
            }
          }
        },
        provides: function(KK) {
          KK.generateAbstractMask = function(KK) {
            var wK, iK = KK.children,
              pK = KK.attributes,
              aK = KK.main,
              AK = KK.mask,
              XK = KK.maskId,
              VK = KK.transform,
              QK = aK.width,
              WK = aK.icon,
              UK = AK.width,
              vK = AK.icon,
              sK = function(KK) {
                var wK = KK.transform,
                  iK = KK.containerWidth,
                  pK = KK.iconWidth,
                  aK = {
                    transform: "translate(".concat(iK / 2, " 256)")
                  },
                  AK = "translate(".concat(32 * wK.x, ", ").concat(32 * wK.y, ") "),
                  XK = "scale(".concat(wK.size / 16 * (wK.flipX ? -1 : 1), ", ").concat(wK.size / 16 * (wK.flipY ? -1 : 1), ") "),
                  VK = "rotate(".concat(wK.rotate, " 0 0)");
                return {
                  outer: aK,
                  inner: {
                    transform: "".concat(AK, " ").concat(XK, " ").concat(VK)
                  },
                  path: {
                    transform: "translate(".concat(pK / 2 * -1, " -256)")
                  }
                }
              }({
                transform: VK,
                containerWidth: UK,
                iconWidth: QK
              }),
              jK = {
                tag: "rect",
                attributes: rK(rK({}, wa), {}, {
                  fill: "white"
                })
              },
              tK = WK.children ? {
                children: WK.children.map(ia)
              } : {},
              RK = {
                tag: "g",
                attributes: rK({}, sK.inner),
                children: [ia(rK({
                  tag: WK.tag,
                  attributes: rK(rK({}, WK.attributes), sK.path)
                }, tK))]
              },
              cK = {
                tag: "g",
                attributes: rK({}, sK.outer),
                children: [RK]
              },
              PK = "mask-".concat(XK || Gw()),
              uK = "clip-".concat(XK || Gw()),
              YK = {
                tag: "mask",
                attributes: rK(rK({}, wa), {}, {
                  id: PK,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [jK, cK]
              },
              qK = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: uK
                  },
                  children: (wK = vK, "g" === wK.tag ? wK.children : [wK])
                }, YK]
              };
            return iK.push(qK, {
              tag: "rect",
              attributes: rK({
                fill: "currentColor",
                "clip-path": "url(#".concat(uK, ")"),
                mask: "url(#".concat(PK, ")")
              }, wa)
            }), {
              children: iK,
              attributes: pK
            }
          }
        }
      },
      aa = {
        provides: function(KK) {
          var wK = !1;
          IK.matchMedia && (wK = IK.matchMedia("(prefers-reduced-motion: reduce)").matches), KK.missingIconAbstract = function() {
            var KK = [],
              iK = {
                fill: "currentColor"
              },
              pK = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            KK.push({
              tag: "path",
              attributes: rK(rK({}, iK), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var aK = rK(rK({}, pK), {}, {
                attributeName: "opacity"
              }),
              AK = {
                tag: "circle",
                attributes: rK(rK({}, iK), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return wK || AK.children.push({
              tag: "animate",
              attributes: rK(rK({}, pK), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: rK(rK({}, aK), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), KK.push(AK), KK.push({
              tag: "path",
              attributes: rK(rK({}, iK), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: wK ? [] : [{
                tag: "animate",
                attributes: rK(rK({}, aK), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), wK || KK.push({
              tag: "path",
              attributes: rK(rK({}, iK), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: rK(rK({}, aK), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: KK
            }
          }
        }
      };
    ! function(KK, wK) {
      var iK = wK.mixoutsTo;
      yi = KK, zi = {}, Object.keys(Si).forEach((function(KK) {
        -1 === mi.indexOf(KK) && delete Si[KK]
      })), yi.forEach((function(KK) {
        var wK = KK.mixout ? KK.mixout() : {};
        if (Object.keys(wK).forEach((function(KK) {
            "function" === typeof wK[KK] && (iK[KK] = wK[KK]), "object" === vK(wK[KK]) && Object.keys(wK[KK]).forEach((function(pK) {
              iK[KK] || (iK[KK] = {}), iK[KK][pK] = wK[KK][pK]
            }))
          })), KK.hooks) {
          var pK = KK.hooks();
          Object.keys(pK).forEach((function(KK) {
            zi[KK] || (zi[KK] = []), zi[KK].push(pK[KK])
          }))
        }
        KK.provides && KK.provides(Si)
      }))
    }([ai, dp, fp, ep, op, lp, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Ip(), np = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            hp(Ti("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Hp && Hp.disconnect()
          },
          watch: function(KK) {
            var wK = KK.observeMutationsRoot;
            np ? Lp() : hp(Ti("mutationObserverCallbacks", {
              observeMutationsRoot: wK
            }))
          }
        }
      }
    }, Ka, pa, aa, {
      hooks: function() {
        return {
          parseNodeAttributes: function(KK, wK) {
            var iK = wK.getAttribute("data-fa-symbol"),
              pK = null !== iK && ("" === iK || iK);
            return KK.symbol = pK, KK
          }
        }
      }
    }], {
      mixoutsTo: Bi
    });
    var Aa = Bi.noAuto,
      Xa = Bi.config,
      Va = Bi.library,
      ra = Bi.dom,
      Qa = Bi.parse,
      Wa = Bi.findIconDefinition,
      Ua = Bi.toHtml,
      va = Bi.icon,
      sa = Bi.layer,
      ja = Bi.text,
      ta = Bi.counter
  },
  11410: KK => {
    KK.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);