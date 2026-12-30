/*! For license information please see 1snwdh.fa-renderer.98b85851.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11299: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      FontAwesomeIcon: () => PD
    });
    var cD = aD(11293),
      mD = aD(8768),
      kD = aD.n(mD),
      TD = aD(70);

    function vD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function nD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != typeof DD || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != typeof cD) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == typeof ED ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function sD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function ID(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? sD(Object(aD), !0).forEach((function(ED) {
          nD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : sD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function uD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || CD(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return vD(DD)
      }(DD) || function(DD) {
        if ("undefined" != typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || CD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SD(DD) {
      return SD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, SD(DD)
    }

    function CD(DD, ED) {
      if (DD) {
        if ("string" == typeof DD) return vD(DD, ED);
        var aD = {}.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? vD(DD, ED) : void 0
      }
    }
    var FD;
    try {
      var jD = aD(11303);
      FD = jD.version
    } catch (GD) {
      FD = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function VD(DD) {
      var ED = DD.beat,
        aD = DD.fade,
        cD = DD.beatFade,
        mD = DD.bounce,
        kD = DD.shake,
        TD = DD.flash,
        vD = DD.spin,
        sD = DD.spinPulse,
        ID = DD.spinReverse,
        yD = DD.pulse,
        SD = DD.fixedWidth,
        CD = DD.inverse,
        jD = DD.border,
        VD = DD.listItem,
        eD = DD.flip,
        bD = DD.size,
        WD = DD.rotation,
        wD = DD.pull,
        MD = DD.swapOpacity,
        AD = DD.rotateBy,
        PD = DD.widthAuto,
        ND = function(DD, ED) {
          for (var aD = uD(DD.split("-"), 2), cD = aD[0], mD = aD[1], kD = uD(ED.split("-"), 2), TD = kD[0], vD = kD[1], nD = cD.split("."), sD = TD.split("."), ID = 0; ID < Math.max(nD.length, sD.length); ID++) {
            var yD = nD[ID] || "0",
              SD = sD[ID] || "0",
              CD = parseInt(yD, 10),
              FD = parseInt(SD, 10);
            if (CD !== FD) return CD > FD
          }
          for (var jD = 0; jD < Math.max(nD.length, sD.length); jD++) {
            var VD = nD[jD] || "0",
              eD = sD[jD] || "0";
            if (VD !== eD && VD.length !== eD.length) return VD.length < eD.length
          }
          return !(mD && !vD)
        }(FD, "7.0.0"),
        GD = nD(nD(nD(nD(nD(nD({
          "fa-beat": ED,
          "fa-fade": aD,
          "fa-beat-fade": cD,
          "fa-bounce": mD,
          "fa-shake": kD,
          "fa-flash": TD,
          "fa-spin": vD,
          "fa-spin-reverse": ID,
          "fa-spin-pulse": sD,
          "fa-pulse": yD,
          "fa-fw": SD,
          "fa-inverse": CD,
          "fa-border": jD,
          "fa-li": VD,
          "fa-flip": !0 === eD,
          "fa-flip-horizontal": "horizontal" === eD || "both" === eD,
          "fa-flip-vertical": "vertical" === eD || "both" === eD
        }, "fa-".concat(bD), "undefined" !== typeof bD && null !== bD), "fa-rotate-".concat(WD), "undefined" !== typeof WD && null !== WD && 0 !== WD), "fa-pull-".concat(wD), "undefined" !== typeof wD && null !== wD), "fa-swap-opacity", MD), "fa-rotate-by", ND && AD), "fa-width-auto", ND && PD);
      return Object.keys(GD).map((function(DD) {
        return GD[DD] ? DD : null
      })).filter((function(DD) {
        return DD
      }))
    }

    function eD(DD) {
      return ED = DD, (ED -= 0) === ED ? DD : (DD = DD.replace(/[\-_\s]+(.)?/g, (function(DD, ED) {
        return ED ? ED.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + DD.substr(1);
      var ED
    }
    var bD = ["style"];
    var WD = !1;
    try {
      WD = !0
    } catch (GD) {}

    function wD(DD) {
      return DD && "object" === SD(DD) && DD.prefix && DD.iconName && DD.icon ? DD : cD.parse.icon ? cD.parse.icon(DD) : null === DD ? null : DD && "object" === SD(DD) && DD.prefix && DD.iconName ? DD : Array.isArray(DD) && 2 === DD.length ? {
        prefix: DD[0],
        iconName: DD[1]
      } : "string" === typeof DD ? {
        prefix: "fas",
        iconName: DD
      } : void 0
    }

    function MD(DD, ED) {
      return Array.isArray(ED) && ED.length > 0 || !Array.isArray(ED) && ED ? nD({}, DD, ED) : {}
    }
    var AD = {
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
      PD = TD.forwardRef((function(DD, ED) {
        var aD = ID(ID({}, AD), DD),
          mD = aD.icon,
          kD = aD.mask,
          TD = aD.symbol,
          vD = aD.className,
          nD = aD.title,
          sD = aD.titleId,
          uD = aD.maskId,
          SD = wD(mD),
          CD = MD("classes", [].concat(yD(VD(aD)), yD((vD || "").split(" ")))),
          FD = MD("transform", "string" === typeof aD.transform ? cD.parse.transform(aD.transform) : aD.transform),
          jD = MD("mask", wD(kD)),
          eD = (0, cD.icon)(SD, ID(ID(ID(ID({}, CD), FD), jD), {}, {
            symbol: TD,
            title: nD,
            titleId: sD,
            maskId: uD
          }));
        if (!eD) return function() {
          var DD;
          !WD && console && "function" === typeof console.error && (DD = console).error.apply(DD, arguments)
        }("Could not find icon", SD), null;
        var bD = eD.abstract,
          PD = {
            ref: ED
          };
        return Object.keys(aD).forEach((function(DD) {
          AD.hasOwnProperty(DD) || (PD[DD] = aD[DD])
        })), ND(bD[0], PD)
      }));
    PD.displayName = "FontAwesomeIcon", PD.propTypes = {
      beat: kD().bool,
      border: kD().bool,
      beatFade: kD().bool,
      bounce: kD().bool,
      className: kD().string,
      fade: kD().bool,
      flash: kD().bool,
      mask: kD().oneOfType([kD().object, kD().array, kD().string]),
      maskId: kD().string,
      fixedWidth: kD().bool,
      inverse: kD().bool,
      flip: kD().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: kD().oneOfType([kD().object, kD().array, kD().string]),
      listItem: kD().bool,
      pull: kD().oneOf(["right", "left"]),
      pulse: kD().bool,
      rotation: kD().oneOf([0, 90, 180, 270]),
      rotateBy: kD().bool,
      shake: kD().bool,
      size: kD().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: kD().bool,
      spinPulse: kD().bool,
      spinReverse: kD().bool,
      symbol: kD().oneOfType([kD().bool, kD().string]),
      title: kD().string,
      titleId: kD().string,
      transform: kD().oneOfType([kD().string, kD().object]),
      swapOpacity: kD().bool,
      widthAuto: kD().bool
    };
    var ND = function DD(ED, aD) {
      var cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof aD) return aD;
      var mD = (aD.children || []).map((function(aD) {
          return DD(ED, aD)
        })),
        kD = Object.keys(aD.attributes || {}).reduce((function(DD, ED) {
          var cD = aD.attributes[ED];
          switch (ED) {
            case "class":
              DD.attrs.className = cD, delete aD.attributes.class;
              break;
            case "style":
              DD.attrs.style = cD.split(";").map((function(DD) {
                return DD.trim()
              })).filter((function(DD) {
                return DD
              })).reduce((function(DD, ED) {
                var aD, cD = ED.indexOf(":"),
                  mD = eD(ED.slice(0, cD)),
                  kD = ED.slice(cD + 1).trim();
                return mD.startsWith("webkit") ? DD[(aD = mD, aD.charAt(0).toUpperCase() + aD.slice(1))] = kD : DD[mD] = kD, DD
              }), {});
              break;
            default:
              0 === ED.indexOf("aria-") || 0 === ED.indexOf("data-") ? DD.attrs[ED.toLowerCase()] = cD : DD.attrs[eD(ED)] = cD
          }
          return DD
        }), {
          attrs: {}
        }),
        TD = cD.style,
        vD = void 0 === TD ? {} : TD,
        nD = function(DD, ED) {
          if (null == DD) return {};
          var aD, cD, mD = function(DD, ED) {
            if (null == DD) return {};
            var aD = {};
            for (var cD in DD)
              if ({}.hasOwnProperty.call(DD, cD)) {
                if (-1 !== ED.indexOf(cD)) continue;
                aD[cD] = DD[cD]
              } return aD
          }(DD, ED);
          if (Object.getOwnPropertySymbols) {
            var kD = Object.getOwnPropertySymbols(DD);
            for (cD = 0; cD < kD.length; cD++) aD = kD[cD], -1 === ED.indexOf(aD) && {}.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
          }
          return mD
        }(cD, bD);
      return kD.attrs.style = ID(ID({}, kD.attrs.style), vD), ED.apply(void 0, [aD.tag, ID(ID({}, kD.attrs), nD)].concat(yD(mD)))
    }.bind(null, TD.createElement)
  },
  8770: (DD, ED, aD) => {
    var cD = aD(8775);

    function mD() {}

    function kD() {}
    kD.resetWarningCache = mD, DD.exports = function() {
      function DD(DD, ED, aD, mD, kD, TD) {
        if (TD !== cD) {
          var vD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vD.name = "Invariant Violation", vD
        }
      }

      function ED() {
        return DD
      }
      DD.isRequired = DD;
      var aD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: ED,
        element: DD,
        elementType: DD,
        instanceOf: ED,
        node: DD,
        objectOf: ED,
        oneOf: ED,
        oneOfType: ED,
        shape: ED,
        exact: ED,
        checkPropTypes: kD,
        resetWarningCache: mD
      };
      return aD.PropTypes = aD, aD
    }
  },
  8768: (DD, ED, aD) => {
    DD.exports = aD(8770)()
  },
  8775: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11293: (DD, ED, aD) => {
    function cD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function mD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, uD(cD.key), cD)
      }
    }

    function kD(DD, ED) {
      var aD = "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
      if (!aD) {
        if (Array.isArray(DD) || (aD = SD(DD)) || ED && DD && "number" == typeof DD.length) {
          aD && (DD = aD);
          var cD = 0,
            mD = function() {};
          return {
            s: mD,
            n: function() {
              return cD >= DD.length ? {
                done: !0
              } : {
                done: !1,
                value: DD[cD++]
              }
            },
            e: function(DD) {
              throw DD
            },
            f: mD
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var kD, TD = !0,
        vD = !1;
      return {
        s: function() {
          aD = aD.call(DD)
        },
        n: function() {
          var DD = aD.next();
          return TD = DD.done, DD
        },
        e: function(DD) {
          vD = !0, kD = DD
        },
        f: function() {
          try {
            TD || null == aD.return || aD.return()
          } finally {
            if (vD) throw kD
          }
        }
      }
    }

    function TD(DD, ED, aD) {
      return (ED = uD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function vD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function nD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? vD(Object(aD), !0).forEach((function(ED) {
          TD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : vD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function sD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || SD(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ID(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return cD(DD)
      }(DD) || function(DD) {
        if ("undefined" != typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || SD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uD(DD) {
      var ED = function(DD, ED) {
        if ("object" != typeof DD || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != typeof cD) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == typeof ED ? ED : ED + ""
    }

    function yD(DD) {
      return yD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, yD(DD)
    }

    function SD(DD, ED) {
      if (DD) {
        if ("string" == typeof DD) return cD(DD, ED);
        var aD = {}.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? cD(DD, ED) : void 0
      }
    }
    aD.r(ED), aD.d(ED, {
      api: () => ga,
      config: () => am,
      counter: () => ym,
      dom: () => mm,
      findIconDefinition: () => Tm,
      icon: () => sm,
      layer: () => Im,
      library: () => cm,
      noAuto: () => Em,
      parse: () => km,
      text: () => um,
      toHtml: () => nm
    });
    var CD = function() {},
      FD = {},
      jD = {},
      VD = null,
      eD = {
        mark: CD,
        measure: CD
      };
    try {
      "undefined" !== typeof window && (FD = window), "undefined" !== typeof document && (jD = document), "undefined" !== typeof MutationObserver && (VD = MutationObserver), "undefined" !== typeof performance && (eD = performance)
    } catch (fD) {}
    var bD, WD, wD = (FD.navigator || {}).userAgent,
      MD = void 0 === wD ? "" : wD,
      AD = FD,
      PD = jD,
      ND = VD,
      GD = eD,
      tD = (AD.document, !!PD.documentElement && !!PD.head && "function" === typeof PD.addEventListener && "function" === typeof PD.createElement),
      KD = ~MD.indexOf("MSIE") || ~MD.indexOf("Trident/"),
      HD = {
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
      QD = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      rD = "classic",
      qD = "duotone",
      BD = "sharp",
      JD = "sharp-duotone",
      RD = "chisel",
      XD = "etch",
      oD = "graphite",
      LD = "jelly",
      xD = "jelly-duo",
      iD = "jelly-fill",
      zD = "notdog",
      fD = "notdog-duo",
      lD = "slab",
      hD = "slab-press",
      YD = "thumbprint",
      UD = "utility",
      pD = "utility-duo",
      gD = "utility-fill",
      ZD = "whiteboard",
      OD = [rD, qD, BD, JD, RD, XD, oD, LD, xD, iD, zD, fD, lD, hD, YD, UD, pD, gD, ZD],
      dD = (TD(TD(TD(TD(TD(TD(TD(TD(TD(TD(bD = {}, rD, "Classic"), qD, "Duotone"), BD, "Sharp"), JD, "Sharp Duotone"), RD, "Chisel"), XD, "Etch"), oD, "Graphite"), LD, "Jelly"), xD, "Jelly Duo"), iD, "Jelly Fill"), TD(TD(TD(TD(TD(TD(TD(TD(TD(bD, zD, "Notdog"), fD, "Notdog Duo"), lD, "Slab"), hD, "Slab Press"), YD, "Thumbprint"), UD, "Utility"), pD, "Utility Duo"), gD, "Utility Fill"), ZD, "Whiteboard"), new Map([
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
      DE = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      EE = {
        fak: "kit",
        "fa-kit": "kit"
      },
      aE = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      cE = (TD(TD({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      mE = {
        "kit-duotone": "fakd"
      },
      kE = "duotone-group",
      TE = "swap-opacity",
      vE = "primary",
      nE = "secondary",
      sE = (TD(TD(TD(TD(TD(TD(TD(TD(TD(TD(WD = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), TD(TD(TD(TD(TD(TD(TD(TD(TD(WD, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), TD(TD({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      IE = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      uE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      yE = uE.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      SE = [].concat(ID(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", kE, TE, vE, nE]).concat(uE.map((function(DD) {
        return "".concat(DD, "x")
      }))).concat(yE.map((function(DD) {
        return "w-".concat(DD)
      }))),
      CE = "___FONT_AWESOME___",
      FE = "svg-inline--fa",
      jE = "data-fa-i2svg",
      VE = "data-fa-pseudo-element",
      eE = "data-prefix",
      bE = "data-icon",
      WE = "fontawesome-i2svg",
      wE = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      ME = ["::before", "::after", ":before", ":after"],
      AE = function() {
        try {
          return !0
        } catch (DD) {
          return !1
        }
      }();

    function PE(DD) {
      return new Proxy(DD, {
        get: function(DD, ED) {
          return ED in DD ? DD[ED] : DD[rD]
        }
      })
    }
    var NE = nD({}, HD);
    NE[rD] = nD(nD(nD(nD({}, {
      "fa-duotone": "duotone"
    }), HD[rD]), EE), aE);
    var GE = PE(NE),
      tE = nD({}, {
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
    tE[rD] = nD(nD(nD(nD({}, {
      duotone: "fad"
    }), tE[rD]), cE), mE);
    var KE = PE(tE),
      HE = nD({}, sE);
    HE[rD] = nD(nD({}, HE[rD]), {
      fak: "fa-kit"
    });
    var QE = PE(HE),
      rE = nD({}, {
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
    rE[rD] = nD(nD({}, rE[rD]), {
      "fa-kit": "fak"
    });
    PE(rE);
    var qE = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      BE = "fa-layers-text",
      JE = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      RE = (PE(nD({}, {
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
      XE = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      oE = [].concat(ID(["kit"]), ID(SE)),
      LE = AD.FontAwesomeConfig || {};
    if (PD && "function" === typeof PD.querySelector) {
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
      ].forEach((function(DD) {
        var ED = sD(DD, 2),
          aD = ED[0],
          cD = ED[1],
          mD = function(DD) {
            return "" === DD || "false" !== DD && ("true" === DD || DD)
          }(function(DD) {
            var ED = PD.querySelector("script[" + DD + "]");
            if (ED) return ED.getAttribute(DD)
          }(aD));
        void 0 !== mD && null !== mD && (LE[cD] = mD)
      }))
    }
    var xE = {
      styleDefault: "solid",
      familyDefault: rD,
      cssPrefix: "fa",
      replacementClass: FE,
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
    LE.familyPrefix && (LE.cssPrefix = LE.familyPrefix);
    var iE = nD(nD({}, xE), LE);
    iE.autoReplaceSvg || (iE.observeMutations = !1);
    var zE = {};
    Object.keys(xE).forEach((function(DD) {
      Object.defineProperty(zE, DD, {
        enumerable: !0,
        set: function(ED) {
          iE[DD] = ED, fE.forEach((function(DD) {
            return DD(zE)
          }))
        },
        get: function() {
          return iE[DD]
        }
      })
    })), Object.defineProperty(zE, "familyPrefix", {
      enumerable: !0,
      set: function(DD) {
        iE.cssPrefix = DD, fE.forEach((function(DD) {
          return DD(zE)
        }))
      },
      get: function() {
        return iE.cssPrefix
      }
    }), AD.FontAwesomeConfig = zE;
    var fE = [];
    var lE = 16,
      hE = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function YE() {
      for (var DD = 12, ED = ""; DD-- > 0;) ED += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return ED
    }

    function UE(DD) {
      for (var ED = [], aD = (DD || []).length >>> 0; aD--;) ED[aD] = DD[aD];
      return ED
    }

    function pE(DD) {
      return DD.classList ? UE(DD.classList) : (DD.getAttribute("class") || "").split(" ").filter((function(DD) {
        return DD
      }))
    }

    function gE(DD) {
      return "".concat(DD).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function ZE(DD) {
      return Object.keys(DD || {}).reduce((function(ED, aD) {
        return ED + "".concat(aD, ": ").concat(DD[aD].trim(), ";")
      }), "")
    }

    function OE(DD) {
      return DD.size !== hE.size || DD.x !== hE.x || DD.y !== hE.y || DD.rotate !== hE.rotate || DD.flipX || DD.flipY
    }

    function dE() {
      var DD = "fa",
        ED = FE,
        aD = zE.cssPrefix,
        cD = zE.replacementClass,
        mD = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (aD !== DD || cD !== ED) {
        var kD = new RegExp("\\.".concat(DD, "\\-"), "g"),
          TD = new RegExp("\\--".concat(DD, "\\-"), "g"),
          vD = new RegExp("\\.".concat(ED), "g");
        mD = mD.replace(kD, ".".concat(aD, "-")).replace(TD, "--".concat(aD, "-")).replace(vD, ".".concat(cD))
      }
      return mD
    }
    var Da = !1;

    function Ea() {
      zE.autoAddCss && !Da && (! function(DD) {
        if (DD && tD) {
          var ED = PD.createElement("style");
          ED.setAttribute("type", "text/css"), ED.innerHTML = DD;
          for (var aD = PD.head.childNodes, cD = null, mD = aD.length - 1; mD > -1; mD--) {
            var kD = aD[mD],
              TD = (kD.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(TD) > -1 && (cD = kD)
          }
          PD.head.insertBefore(ED, cD)
        }
      }(dE()), Da = !0)
    }
    var aa = {
        mixout: function() {
          return {
            dom: {
              css: dE,
              insertCss: Ea
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Ea()
            },
            beforeI2svg: function() {
              Ea()
            }
          }
        }
      },
      ca = AD || {};
    ca[CE] || (ca[CE] = {}), ca[CE].styles || (ca[CE].styles = {}), ca[CE].hooks || (ca[CE].hooks = {}), ca[CE].shims || (ca[CE].shims = []);
    var ma = ca[CE],
      ka = [],
      Ta = function() {
        PD.removeEventListener("DOMContentLoaded", Ta), va = 1, ka.map((function(DD) {
          return DD()
        }))
      },
      va = !1;

    function na(DD) {
      var ED = DD.tag,
        aD = DD.attributes,
        cD = void 0 === aD ? {} : aD,
        mD = DD.children,
        kD = void 0 === mD ? [] : mD;
      return "string" === typeof DD ? gE(DD) : "<".concat(ED, " ").concat(function(DD) {
        return Object.keys(DD || {}).reduce((function(ED, aD) {
          return ED + "".concat(aD, '="').concat(gE(DD[aD]), '" ')
        }), "").trim()
      }(cD), ">").concat(kD.map(na).join(""), "</").concat(ED, ">")
    }

    function sa(DD, ED, aD) {
      if (DD && DD[ED] && DD[ED][aD]) return {
        prefix: ED,
        iconName: aD,
        icon: DD[ED][aD]
      }
    }
    tD && ((va = (PD.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(PD.readyState)) || PD.addEventListener("DOMContentLoaded", Ta));
    var Ia = function(DD, ED, aD, cD) {
      var mD, kD, TD, vD = Object.keys(DD),
        nD = vD.length,
        sD = void 0 !== cD ? function(DD, ED) {
          return function(aD, cD, mD, kD) {
            return DD.call(ED, aD, cD, mD, kD)
          }
        }(ED, cD) : ED;
      for (void 0 === aD ? (mD = 1, TD = DD[vD[0]]) : (mD = 0, TD = aD); mD < nD; mD++) TD = sD(TD, DD[kD = vD[mD]], kD, DD);
      return TD
    };

    function ua(DD) {
      return 1 !== ID(DD).length ? null : DD.codePointAt(0).toString(16)
    }

    function ya(DD) {
      return Object.keys(DD).reduce((function(ED, aD) {
        var cD = DD[aD];
        return !!cD.icon ? ED[cD.iconName] = cD.icon : ED[aD] = cD, ED
      }), {})
    }

    function Sa(DD, ED) {
      var aD = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        cD = void 0 !== aD && aD,
        mD = ya(ED);
      "function" !== typeof ma.hooks.addPack || cD ? ma.styles[DD] = nD(nD({}, ma.styles[DD] || {}), mD) : ma.hooks.addPack(DD, ya(ED)), "fas" === DD && Sa("fa", ED)
    }
    var Ca = ma.styles,
      Fa = ma.shims,
      ja = Object.keys(QE),
      Va = ja.reduce((function(DD, ED) {
        return DD[ED] = Object.keys(QE[ED]), DD
      }), {}),
      ea = null,
      ba = {},
      Wa = {},
      wa = {},
      Ma = {},
      Aa = {};

    function Pa(DD, ED) {
      var aD, cD = ED.split("-"),
        mD = cD[0],
        kD = cD.slice(1).join("-");
      return mD !== DD || "" === kD || (aD = kD, ~oE.indexOf(aD)) ? null : kD
    }
    var Na, Ga = function() {
      var DD = function(DD) {
        return Ia(Ca, (function(ED, aD, cD) {
          return ED[cD] = Ia(aD, DD, {}), ED
        }), {})
      };
      ba = DD((function(DD, ED, aD) {
        (ED[3] && (DD[ED[3]] = aD), ED[2]) && ED[2].filter((function(DD) {
          return "number" === typeof DD
        })).forEach((function(ED) {
          DD[ED.toString(16)] = aD
        }));
        return DD
      })), Wa = DD((function(DD, ED, aD) {
        (DD[aD] = aD, ED[2]) && ED[2].filter((function(DD) {
          return "string" === typeof DD
        })).forEach((function(ED) {
          DD[ED] = aD
        }));
        return DD
      })), Aa = DD((function(DD, ED, aD) {
        var cD = ED[2];
        return DD[aD] = aD, cD.forEach((function(ED) {
          DD[ED] = aD
        })), DD
      }));
      var ED = "far" in Ca || zE.autoFetchSvg,
        aD = Ia(Fa, (function(DD, aD) {
          var cD = aD[0],
            mD = aD[1],
            kD = aD[2];
          return "far" !== mD || ED || (mD = "fas"), "string" === typeof cD && (DD.names[cD] = {
            prefix: mD,
            iconName: kD
          }), "number" === typeof cD && (DD.unicodes[cD.toString(16)] = {
            prefix: mD,
            iconName: kD
          }), DD
        }), {
          names: {},
          unicodes: {}
        });
      wa = aD.names, Ma = aD.unicodes, ea = ra(zE.styleDefault, {
        family: zE.familyDefault
      })
    };

    function ta(DD, ED) {
      return (ba[DD] || {})[ED]
    }

    function Ka(DD, ED) {
      return (Aa[DD] || {})[ED]
    }

    function Ha(DD) {
      return wa[DD] || {
        prefix: null,
        iconName: null
      }
    }

    function Qa() {
      return ea
    }
    Na = function(DD) {
      ea = ra(DD.styleDefault, {
        family: zE.familyDefault
      })
    }, fE.push(Na), Ga();

    function ra(DD) {
      var ED = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        aD = void 0 === ED ? rD : ED,
        cD = GE[aD][DD];
      if (aD === qD && !DD) return "fad";
      var mD = KE[aD][DD] || KE[aD][cD],
        kD = DD in ma.styles ? DD : null;
      return mD || kD || null
    }

    function qa(DD) {
      return DD.sort().filter((function(DD, ED, aD) {
        return aD.indexOf(DD) === ED
      }))
    }
    var Ba = IE.concat(DE);

    function Ja(DD) {
      var ED = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        aD = void 0 !== ED && ED,
        cD = null,
        mD = qa(DD.filter((function(DD) {
          return Ba.includes(DD)
        }))),
        kD = qa(DD.filter((function(DD) {
          return !Ba.includes(DD)
        }))),
        TD = sD(mD.filter((function(DD) {
          return cD = DD, !QD.includes(DD)
        })), 1)[0],
        vD = void 0 === TD ? null : TD,
        ID = function(DD) {
          var ED = rD,
            aD = ja.reduce((function(DD, ED) {
              return DD[ED] = "".concat(zE.cssPrefix, "-").concat(ED), DD
            }), {});
          return OD.forEach((function(cD) {
            (DD.includes(aD[cD]) || DD.some((function(DD) {
              return Va[cD].includes(DD)
            }))) && (ED = cD)
          })), ED
        }(mD),
        uD = nD(nD({}, function(DD) {
          var ED = [],
            aD = null;
          return DD.forEach((function(DD) {
            var cD = Pa(zE.cssPrefix, DD);
            cD ? aD = cD : DD && ED.push(DD)
          })), {
            iconName: aD,
            rest: ED
          }
        }(kD)), {}, {
          prefix: ra(vD, {
            family: ID
          })
        });
      return nD(nD(nD({}, uD), function(DD) {
        var ED = DD.values,
          aD = DD.family,
          cD = DD.canonical,
          mD = DD.givenPrefix,
          kD = void 0 === mD ? "" : mD,
          TD = DD.styles,
          vD = void 0 === TD ? {} : TD,
          nD = DD.config,
          sD = void 0 === nD ? {} : nD,
          ID = aD === qD,
          uD = ED.includes("fa-duotone") || ED.includes("fad"),
          yD = "duotone" === sD.familyDefault,
          SD = "fad" === cD.prefix || "fa-duotone" === cD.prefix;
        !ID && (uD || yD || SD) && (cD.prefix = "fad");
        (ED.includes("fa-brands") || ED.includes("fab")) && (cD.prefix = "fab");
        if (!cD.prefix && Ra.includes(aD)) {
          if (Object.keys(vD).find((function(DD) {
              return Xa.includes(DD)
            })) || sD.autoFetchSvg) {
            var CD = dD.get(aD).defaultShortPrefixId;
            cD.prefix = CD, cD.iconName = Ka(cD.prefix, cD.iconName) || cD.iconName
          }
        }
        "fa" !== cD.prefix && "fa" !== kD || (cD.prefix = Qa() || "fas");
        return cD
      }({
        values: DD,
        family: ID,
        styles: Ca,
        config: zE,
        canonical: uD,
        givenPrefix: cD
      })), function(DD, ED, aD) {
        var cD = aD.prefix,
          mD = aD.iconName;
        if (DD || !cD || !mD) return {
          prefix: cD,
          iconName: mD
        };
        var kD = "fa" === ED ? Ha(mD) : {},
          TD = Ka(cD, mD);
        mD = kD.iconName || TD || mD, "far" !== (cD = kD.prefix || cD) || Ca.far || !Ca.fas || zE.autoFetchSvg || (cD = "fas");
        return {
          prefix: cD,
          iconName: mD
        }
      }(aD, cD, uD))
    }
    var Ra = OD.filter((function(DD) {
        return DD !== rD || DD !== qD
      })),
      Xa = Object.keys(sE).filter((function(DD) {
        return DD !== rD
      })).map((function(DD) {
        return Object.keys(sE[DD])
      })).flat();
    var oa = function() {
        return function(DD, ED, aD) {
          return ED && mD(DD.prototype, ED), aD && mD(DD, aD), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), DD
        }((function DD() {
          ! function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, DD), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var DD = this, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
            var mD = aD.reduce(this._pullDefinitions, {});
            Object.keys(mD).forEach((function(ED) {
              DD.definitions[ED] = nD(nD({}, DD.definitions[ED] || {}), mD[ED]), Sa(ED, mD[ED]);
              var aD = QE[rD][ED];
              aD && Sa(aD, mD[ED]), Ga()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(DD, ED) {
            var aD = ED.prefix && ED.iconName && ED.icon ? {
              0: ED
            } : ED;
            return Object.keys(aD).map((function(ED) {
              var cD = aD[ED],
                mD = cD.prefix,
                kD = cD.iconName,
                TD = cD.icon,
                vD = TD[2];
              DD[mD] || (DD[mD] = {}), vD.length > 0 && vD.forEach((function(ED) {
                "string" === typeof ED && (DD[mD][ED] = TD)
              })), DD[mD][kD] = TD
            })), DD
          }
        }])
      }(),
      La = [],
      xa = {},
      ia = {},
      za = Object.keys(ia);

    function fa(DD, ED) {
      for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD];
      return (xa[DD] || []).forEach((function(DD) {
        ED = DD.apply(null, [ED].concat(cD))
      })), ED
    }

    function la(DD) {
      for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
      (xa[DD] || []).forEach((function(DD) {
        DD.apply(null, aD)
      }))
    }

    function ha() {
      var DD = arguments[0],
        ED = Array.prototype.slice.call(arguments, 1);
      return ia[DD] ? ia[DD].apply(null, ED) : void 0
    }

    function Ya(DD) {
      "fa" === DD.prefix && (DD.prefix = "fas");
      var ED = DD.iconName,
        aD = DD.prefix || Qa();
      if (ED) return ED = Ka(aD, ED) || ED, sa(Ua.definitions, aD, ED) || sa(ma.styles, aD, ED)
    }
    var Ua = new oa,
      pa = {
        i2svg: function() {
          var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return tD ? (la("beforeI2svg", DD), ha("pseudoElements2svg", DD), ha("i2svg", DD)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var DD, ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            aD = ED.autoReplaceSvgRoot;
          !1 === zE.autoReplaceSvg && (zE.autoReplaceSvg = !0), zE.observeMutations = !0, DD = function() {
            Za({
              autoReplaceSvgRoot: aD
            }), la("watch", ED)
          }, tD && (va ? setTimeout(DD, 0) : ka.push(DD))
        }
      },
      ga = {
        noAuto: function() {
          zE.autoReplaceSvg = !1, zE.observeMutations = !1, la("noAuto")
        },
        config: zE,
        dom: pa,
        parse: {
          icon: function(DD) {
            if (null === DD) return null;
            if ("object" === yD(DD) && DD.prefix && DD.iconName) return {
              prefix: DD.prefix,
              iconName: Ka(DD.prefix, DD.iconName) || DD.iconName
            };
            if (Array.isArray(DD) && 2 === DD.length) {
              var ED = 0 === DD[1].indexOf("fa-") ? DD[1].slice(3) : DD[1],
                aD = ra(DD[0]);
              return {
                prefix: aD,
                iconName: Ka(aD, ED) || ED
              }
            }
            if ("string" === typeof DD && (DD.indexOf("".concat(zE.cssPrefix, "-")) > -1 || DD.match(qE))) {
              var cD = Ja(DD.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: cD.prefix || Qa(),
                iconName: Ka(cD.prefix, cD.iconName) || cD.iconName
              }
            }
            if ("string" === typeof DD) {
              var mD = Qa();
              return {
                prefix: mD,
                iconName: Ka(mD, DD) || DD
              }
            }
          }
        },
        library: Ua,
        findIconDefinition: Ya,
        toHtml: na
      },
      Za = function() {
        var DD = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          ED = void 0 === DD ? PD : DD;
        (Object.keys(ma.styles).length > 0 || zE.autoFetchSvg) && tD && zE.autoReplaceSvg && ga.dom.i2svg({
          node: ED
        })
      };

    function Oa(DD, ED) {
      return Object.defineProperty(DD, "abstract", {
        get: ED
      }), Object.defineProperty(DD, "html", {
        get: function() {
          return DD.abstract.map((function(DD) {
            return na(DD)
          }))
        }
      }), Object.defineProperty(DD, "node", {
        get: function() {
          if (tD) {
            var ED = PD.createElement("div");
            return ED.innerHTML = DD.html, ED.children
          }
        }
      }), DD
    }

    function da(DD) {
      var ED = DD.icons,
        aD = ED.main,
        cD = ED.mask,
        mD = DD.prefix,
        kD = DD.iconName,
        TD = DD.transform,
        vD = DD.symbol,
        sD = DD.maskId,
        ID = DD.extra,
        uD = DD.watchable,
        yD = void 0 !== uD && uD,
        SD = cD.found ? cD : aD,
        CD = SD.width,
        FD = SD.height,
        jD = [zE.replacementClass, kD ? "".concat(zE.cssPrefix, "-").concat(kD) : ""].filter((function(DD) {
          return -1 === ID.classes.indexOf(DD)
        })).filter((function(DD) {
          return "" !== DD || !!DD
        })).concat(ID.classes).join(" "),
        VD = {
          children: [],
          attributes: nD(nD({}, ID.attributes), {}, {
            "data-prefix": mD,
            "data-icon": kD,
            class: jD,
            role: ID.attributes.role || "img",
            viewBox: "0 0 ".concat(CD, " ").concat(FD)
          })
        };
      (function(DD) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(ED) {
          return ED in DD
        }))
      })(ID.attributes) || ID.attributes["aria-hidden"] || (VD.attributes["aria-hidden"] = "true"), yD && (VD.attributes[jE] = "");
      var eD = nD(nD({}, VD), {}, {
          prefix: mD,
          iconName: kD,
          main: aD,
          mask: cD,
          maskId: sD,
          transform: TD,
          symbol: vD,
          styles: nD({}, ID.styles)
        }),
        bD = cD.found && aD.found ? ha("generateAbstractMask", eD) || {
          children: [],
          attributes: {}
        } : ha("generateAbstractIcon", eD) || {
          children: [],
          attributes: {}
        },
        WD = bD.children,
        wD = bD.attributes;
      return eD.children = WD, eD.attributes = wD, vD ? function(DD) {
        var ED = DD.prefix,
          aD = DD.iconName,
          cD = DD.children,
          mD = DD.attributes,
          kD = DD.symbol,
          TD = !0 === kD ? "".concat(ED, "-").concat(zE.cssPrefix, "-").concat(aD) : kD;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: nD(nD({}, mD), {}, {
              id: TD
            }),
            children: cD
          }]
        }]
      }(eD) : function(DD) {
        var ED = DD.children,
          aD = DD.main,
          cD = DD.mask,
          mD = DD.attributes,
          kD = DD.styles,
          TD = DD.transform;
        if (OE(TD) && aD.found && !cD.found) {
          var vD = {
            x: aD.width / aD.height / 2,
            y: .5
          };
          mD.style = ZE(nD(nD({}, kD), {}, {
            "transform-origin": "".concat(vD.x + TD.x / 16, "em ").concat(vD.y + TD.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: mD,
          children: ED
        }]
      }(eD)
    }

    function Dc(DD) {
      var ED = DD.content,
        aD = DD.width,
        cD = DD.height,
        mD = DD.transform,
        kD = DD.extra,
        TD = DD.watchable,
        vD = void 0 !== TD && TD,
        sD = nD(nD({}, kD.attributes), {}, {
          class: kD.classes.join(" ")
        });
      vD && (sD[jE] = "");
      var ID = nD({}, kD.styles);
      OE(mD) && (ID.transform = function(DD) {
        var ED = DD.transform,
          aD = DD.width,
          cD = void 0 === aD ? 16 : aD,
          mD = DD.height,
          kD = void 0 === mD ? 16 : mD,
          TD = DD.startCentered,
          vD = void 0 !== TD && TD,
          nD = "";
        return nD += vD && KD ? "translate(".concat(ED.x / lE - cD / 2, "em, ").concat(ED.y / lE - kD / 2, "em) ") : vD ? "translate(calc(-50% + ".concat(ED.x / lE, "em), calc(-50% + ").concat(ED.y / lE, "em)) ") : "translate(".concat(ED.x / lE, "em, ").concat(ED.y / lE, "em) "), nD += "scale(".concat(ED.size / lE * (ED.flipX ? -1 : 1), ", ").concat(ED.size / lE * (ED.flipY ? -1 : 1), ") "), nD + "rotate(".concat(ED.rotate, "deg) ")
      }({
        transform: mD,
        startCentered: !0,
        width: aD,
        height: cD
      }), ID["-webkit-transform"] = ID.transform);
      var uD = ZE(ID);
      uD.length > 0 && (sD.style = uD);
      var yD = [];
      return yD.push({
        tag: "span",
        attributes: sD,
        children: [ED]
      }), yD
    }
    var Ec = ma.styles;

    function ac(DD) {
      var ED = DD[0],
        aD = DD[1],
        cD = sD(DD.slice(4), 1)[0];
      return {
        found: !0,
        width: ED,
        height: aD,
        icon: Array.isArray(cD) ? {
          tag: "g",
          attributes: {
            class: "".concat(zE.cssPrefix, "-").concat(XE.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(zE.cssPrefix, "-").concat(XE.SECONDARY),
              fill: "currentColor",
              d: cD[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(zE.cssPrefix, "-").concat(XE.PRIMARY),
              fill: "currentColor",
              d: cD[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: cD
          }
        }
      }
    }
    var cc = {
      found: !1,
      width: 512,
      height: 512
    };

    function mc(DD, ED) {
      var aD = ED;
      return "fa" === ED && null !== zE.styleDefault && (ED = Qa()), new Promise((function(cD, mD) {
        if ("fa" === aD) {
          var kD = Ha(DD) || {};
          DD = kD.iconName || DD, ED = kD.prefix || ED
        }
        if (DD && ED && Ec[ED] && Ec[ED][DD]) return cD(ac(Ec[ED][DD]));
        ! function(DD, ED) {
          AE || zE.showMissingIcons || !DD || console.error('Icon with name "'.concat(DD, '" and prefix "').concat(ED, '" is missing.'))
        }(DD, ED), cD(nD(nD({}, cc), {}, {
          icon: zE.showMissingIcons && DD && ha("missingIconAbstract") || {}
        }))
      }))
    }
    var kc = function() {},
      Tc = zE.measurePerformance && GD && GD.mark && GD.measure ? GD : {
        mark: kc,
        measure: kc
      },
      vc = 'FA "7.2.0"',
      nc = function(DD) {
        Tc.mark("".concat(vc, " ").concat(DD, " ends")), Tc.measure("".concat(vc, " ").concat(DD), "".concat(vc, " ").concat(DD, " begins"), "".concat(vc, " ").concat(DD, " ends"))
      },
      sc = function(DD) {
        return Tc.mark("".concat(vc, " ").concat(DD, " begins")),
          function() {
            return nc(DD)
          }
      },
      Ic = function() {};

    function uc(DD) {
      return "string" === typeof(DD.getAttribute ? DD.getAttribute(jE) : null)
    }

    function yc(DD) {
      return PD.createElementNS("http://www.w3.org/2000/svg", DD)
    }

    function Sc(DD) {
      return PD.createElement(DD)
    }

    function Cc(DD) {
      var ED = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        aD = void 0 === ED ? "svg" === DD.tag ? yc : Sc : ED;
      if ("string" === typeof DD) return PD.createTextNode(DD);
      var cD = aD(DD.tag);
      return Object.keys(DD.attributes || []).forEach((function(ED) {
        cD.setAttribute(ED, DD.attributes[ED])
      })), (DD.children || []).forEach((function(DD) {
        cD.appendChild(Cc(DD, {
          ceFn: aD
        }))
      })), cD
    }
    var Fc = {
      replace: function(DD) {
        var ED = DD[0];
        if (ED.parentNode)
          if (DD[1].forEach((function(DD) {
              ED.parentNode.insertBefore(Cc(DD), ED)
            })), null === ED.getAttribute(jE) && zE.keepOriginalSource) {
            var aD = PD.createComment(function(DD) {
              var ED = " ".concat(DD.outerHTML, " ");
              return "".concat(ED, "Font Awesome fontawesome.com ")
            }(ED));
            ED.parentNode.replaceChild(aD, ED)
          } else ED.remove()
      },
      nest: function(DD) {
        var ED = DD[0],
          aD = DD[1];
        if (~pE(ED).indexOf(zE.replacementClass)) return Fc.replace(DD);
        var cD = new RegExp("".concat(zE.cssPrefix, "-.*"));
        if (delete aD[0].attributes.id, aD[0].attributes.class) {
          var mD = aD[0].attributes.class.split(" ").reduce((function(DD, ED) {
            return ED === zE.replacementClass || ED.match(cD) ? DD.toSvg.push(ED) : DD.toNode.push(ED), DD
          }), {
            toNode: [],
            toSvg: []
          });
          aD[0].attributes.class = mD.toSvg.join(" "), 0 === mD.toNode.length ? ED.removeAttribute("class") : ED.setAttribute("class", mD.toNode.join(" "))
        }
        var kD = aD.map((function(DD) {
          return na(DD)
        })).join("\n");
        ED.setAttribute(jE, ""), ED.innerHTML = kD
      }
    };

    function jc(DD) {
      DD()
    }

    function Vc(DD, ED) {
      var aD = "function" === typeof ED ? ED : Ic;
      if (0 === DD.length) aD();
      else {
        var cD = jc;
        "async" === zE.mutateApproach && (cD = AD.requestAnimationFrame || jc), cD((function() {
          var ED = !0 === zE.autoReplaceSvg ? Fc.replace : Fc[zE.autoReplaceSvg] || Fc.replace,
            cD = sc("mutate");
          DD.map(ED), cD(), aD()
        }))
      }
    }
    var ec = !1;

    function bc() {
      ec = !0
    }

    function Wc() {
      ec = !1
    }
    var wc = null;

    function Mc(DD) {
      if (ND && zE.observeMutations) {
        var ED = DD.treeCallback,
          aD = void 0 === ED ? Ic : ED,
          cD = DD.nodeCallback,
          mD = void 0 === cD ? Ic : cD,
          kD = DD.pseudoElementsCallback,
          TD = void 0 === kD ? Ic : kD,
          vD = DD.observeMutationsRoot,
          nD = void 0 === vD ? PD : vD;
        wc = new ND((function(DD) {
          if (!ec) {
            var ED = Qa();
            UE(DD).forEach((function(DD) {
              if ("childList" === DD.type && DD.addedNodes.length > 0 && !uc(DD.addedNodes[0]) && (zE.searchPseudoElements && TD(DD.target), aD(DD.target)), "attributes" === DD.type && DD.target.parentNode && zE.searchPseudoElements && TD([DD.target], !0), "attributes" === DD.type && uc(DD.target) && ~RE.indexOf(DD.attributeName))
                if ("class" === DD.attributeName && function(DD) {
                    var ED = DD.getAttribute ? DD.getAttribute(eE) : null,
                      aD = DD.getAttribute ? DD.getAttribute(bE) : null;
                    return ED && aD
                  }(DD.target)) {
                  var cD = Ja(pE(DD.target)),
                    kD = cD.prefix,
                    vD = cD.iconName;
                  DD.target.setAttribute(eE, kD || ED), vD && DD.target.setAttribute(bE, vD)
                } else(nD = DD.target) && nD.classList && nD.classList.contains && nD.classList.contains(zE.replacementClass) && mD(DD.target);
              var nD
            }))
          }
        })), tD && wc.observe(nD, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Ac(DD) {
      var ED, aD, cD = DD.getAttribute("data-prefix"),
        mD = DD.getAttribute("data-icon"),
        kD = void 0 !== DD.innerText ? DD.innerText.trim() : "",
        TD = Ja(pE(DD));
      return TD.prefix || (TD.prefix = Qa()), cD && mD && (TD.prefix = cD, TD.iconName = mD), TD.iconName && TD.prefix || (TD.prefix && kD.length > 0 && (TD.iconName = (ED = TD.prefix, aD = DD.innerText, (Wa[ED] || {})[aD] || ta(TD.prefix, ua(DD.innerText)))), !TD.iconName && zE.autoFetchSvg && DD.firstChild && DD.firstChild.nodeType === Node.TEXT_NODE && (TD.iconName = DD.firstChild.data)), TD
    }

    function Pc(DD) {
      var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        aD = Ac(DD),
        cD = aD.iconName,
        mD = aD.prefix,
        kD = aD.rest,
        TD = function(DD) {
          return UE(DD.attributes).reduce((function(DD, ED) {
            return "class" !== DD.name && "style" !== DD.name && (DD[ED.name] = ED.value), DD
          }), {})
        }(DD),
        vD = fa("parseNodeAttributes", {}, DD),
        sD = ED.styleParser ? function(DD) {
          var ED = DD.getAttribute("style"),
            aD = [];
          return ED && (aD = ED.split(";").reduce((function(DD, ED) {
            var aD = ED.split(":"),
              cD = aD[0],
              mD = aD.slice(1);
            return cD && mD.length > 0 && (DD[cD] = mD.join(":").trim()), DD
          }), {})), aD
        }(DD) : [];
      return nD({
        iconName: cD,
        prefix: mD,
        transform: hE,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: kD,
          styles: sD,
          attributes: TD
        }
      }, vD)
    }
    var Nc = ma.styles;

    function Gc(DD) {
      var ED = "nest" === zE.autoReplaceSvg ? Pc(DD, {
        styleParser: !1
      }) : Pc(DD);
      return ~ED.extra.classes.indexOf(BE) ? ha("generateLayersText", DD, ED) : ha("generateSvgReplacementMutation", DD, ED)
    }

    function tc(DD) {
      var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!tD) return Promise.resolve();
      var aD = PD.documentElement.classList,
        cD = function(DD) {
          return aD.add("".concat(WE, "-").concat(DD))
        },
        mD = function(DD) {
          return aD.remove("".concat(WE, "-").concat(DD))
        },
        kD = zE.autoFetchSvg ? [].concat(ID(DE), ID(IE)) : QD.concat(Object.keys(Nc));
      kD.includes("fa") || kD.push("fa");
      var TD = [".".concat(BE, ":not([").concat(jE, "])")].concat(kD.map((function(DD) {
        return ".".concat(DD, ":not([").concat(jE, "])")
      }))).join(", ");
      if (0 === TD.length) return Promise.resolve();
      var vD = [];
      try {
        vD = UE(DD.querySelectorAll(TD))
      } catch (uD) {}
      if (!(vD.length > 0)) return Promise.resolve();
      cD("pending"), mD("complete");
      var nD = sc("onTree"),
        sD = vD.reduce((function(DD, ED) {
          try {
            var aD = Gc(ED);
            aD && DD.push(aD)
          } catch (uD) {
            AE || "MissingIcon" === uD.name && console.error(uD)
          }
          return DD
        }), []);
      return new Promise((function(DD, aD) {
        Promise.all(sD).then((function(aD) {
          Vc(aD, (function() {
            cD("active"), cD("complete"), mD("pending"), "function" === typeof ED && ED(), nD(), DD()
          }))
        })).catch((function(DD) {
          nD(), aD(DD)
        }))
      }))
    }

    function Kc(DD) {
      var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Gc(DD).then((function(DD) {
        DD && Vc([DD], ED)
      }))
    }
    var Hc = function(DD) {
        var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aD = ED.transform,
          cD = void 0 === aD ? hE : aD,
          mD = ED.symbol,
          kD = void 0 !== mD && mD,
          TD = ED.mask,
          vD = void 0 === TD ? null : TD,
          sD = ED.maskId,
          ID = void 0 === sD ? null : sD,
          uD = ED.classes,
          yD = void 0 === uD ? [] : uD,
          SD = ED.attributes,
          CD = void 0 === SD ? {} : SD,
          FD = ED.styles,
          jD = void 0 === FD ? {} : FD;
        if (DD) {
          var VD = DD.prefix,
            eD = DD.iconName,
            bD = DD.icon;
          return Oa(nD({
            type: "icon"
          }, DD), (function() {
            return la("beforeDOMElementCreation", {
              iconDefinition: DD,
              params: ED
            }), da({
              icons: {
                main: ac(bD),
                mask: vD ? ac(vD.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: VD,
              iconName: eD,
              transform: nD(nD({}, hE), cD),
              symbol: kD,
              maskId: ID,
              extra: {
                attributes: CD,
                styles: jD,
                classes: yD
              }
            })
          }))
        }
      },
      Qc = {
        mixout: function() {
          return {
            icon: (DD = Hc, function(ED) {
              var aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                cD = (ED || {}).icon ? ED : Ya(ED || {}),
                mD = aD.mask;
              return mD && (mD = (mD || {}).icon ? mD : Ya(mD || {})), DD(cD, nD(nD({}, aD), {}, {
                mask: mD
              }))
            })
          };
          var DD
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(DD) {
              return DD.treeCallback = tc, DD.nodeCallback = Kc, DD
            }
          }
        },
        provides: function(DD) {
          DD.i2svg = function(DD) {
            var ED = DD.node,
              aD = void 0 === ED ? PD : ED,
              cD = DD.callback;
            return tc(aD, void 0 === cD ? function() {} : cD)
          }, DD.generateSvgReplacementMutation = function(DD, ED) {
            var aD = ED.iconName,
              cD = ED.prefix,
              mD = ED.transform,
              kD = ED.symbol,
              TD = ED.mask,
              vD = ED.maskId,
              nD = ED.extra;
            return new Promise((function(ED, ID) {
              Promise.all([mc(aD, cD), TD.iconName ? mc(TD.iconName, TD.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(TD) {
                var ID = sD(TD, 2),
                  uD = ID[0],
                  yD = ID[1];
                ED([DD, da({
                  icons: {
                    main: uD,
                    mask: yD
                  },
                  prefix: cD,
                  iconName: aD,
                  transform: mD,
                  symbol: kD,
                  maskId: vD,
                  extra: nD,
                  watchable: !0
                })])
              })).catch(ID)
            }))
          }, DD.generateAbstractIcon = function(DD) {
            var ED, aD = DD.children,
              cD = DD.attributes,
              mD = DD.main,
              kD = DD.transform,
              TD = ZE(DD.styles);
            return TD.length > 0 && (cD.style = TD), OE(kD) && (ED = ha("generateAbstractTransformGrouping", {
              main: mD,
              transform: kD,
              containerWidth: mD.width,
              iconWidth: mD.width
            })), aD.push(ED || mD.icon), {
              children: aD,
              attributes: cD
            }
          }
        }
      },
      rc = {
        mixout: function() {
          return {
            layer: function(DD) {
              var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aD = ED.classes,
                cD = void 0 === aD ? [] : aD;
              return Oa({
                type: "layer"
              }, (function() {
                la("beforeDOMElementCreation", {
                  assembler: DD,
                  params: ED
                });
                var aD = [];
                return DD((function(DD) {
                  Array.isArray(DD) ? DD.map((function(DD) {
                    aD = aD.concat(DD.abstract)
                  })) : aD = aD.concat(DD.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(zE.cssPrefix, "-layers")].concat(ID(cD)).join(" ")
                  },
                  children: aD
                }]
              }))
            }
          }
        }
      },
      qc = {
        mixout: function() {
          return {
            counter: function(DD) {
              var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aD = ED.title,
                cD = void 0 === aD ? null : aD,
                mD = ED.classes,
                kD = void 0 === mD ? [] : mD,
                TD = ED.attributes,
                vD = void 0 === TD ? {} : TD,
                sD = ED.styles,
                uD = void 0 === sD ? {} : sD;
              return Oa({
                type: "counter",
                content: DD
              }, (function() {
                return la("beforeDOMElementCreation", {
                    content: DD,
                    params: ED
                  }),
                  function(DD) {
                    var ED = DD.content,
                      aD = DD.extra,
                      cD = nD(nD({}, aD.attributes), {}, {
                        class: aD.classes.join(" ")
                      }),
                      mD = ZE(aD.styles);
                    mD.length > 0 && (cD.style = mD);
                    var kD = [];
                    return kD.push({
                      tag: "span",
                      attributes: cD,
                      children: [ED]
                    }), kD
                  }({
                    content: DD.toString(),
                    title: cD,
                    extra: {
                      attributes: vD,
                      styles: uD,
                      classes: ["".concat(zE.cssPrefix, "-layers-counter")].concat(ID(kD))
                    }
                  })
              }))
            }
          }
        }
      },
      Bc = {
        mixout: function() {
          return {
            text: function(DD) {
              var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aD = ED.transform,
                cD = void 0 === aD ? hE : aD,
                mD = ED.classes,
                kD = void 0 === mD ? [] : mD,
                TD = ED.attributes,
                vD = void 0 === TD ? {} : TD,
                sD = ED.styles,
                uD = void 0 === sD ? {} : sD;
              return Oa({
                type: "text",
                content: DD
              }, (function() {
                return la("beforeDOMElementCreation", {
                  content: DD,
                  params: ED
                }), Dc({
                  content: DD,
                  transform: nD(nD({}, hE), cD),
                  extra: {
                    attributes: vD,
                    styles: uD,
                    classes: ["".concat(zE.cssPrefix, "-layers-text")].concat(ID(kD))
                  }
                })
              }))
            }
          }
        },
        provides: function(DD) {
          DD.generateLayersText = function(DD, ED) {
            var aD = ED.transform,
              cD = ED.extra,
              mD = null,
              kD = null;
            if (KD) {
              var TD = parseInt(getComputedStyle(DD).fontSize, 10),
                vD = DD.getBoundingClientRect();
              mD = vD.width / TD, kD = vD.height / TD
            }
            return Promise.resolve([DD, Dc({
              content: DD.innerHTML,
              width: mD,
              height: kD,
              transform: aD,
              extra: cD,
              watchable: !0
            })])
          }
        }
      },
      Jc = new RegExp('"', "ug"),
      Rc = [1105920, 1112319],
      Xc = nD(nD(nD(nD({}, {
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
      oc = Object.keys(Xc).reduce((function(DD, ED) {
        return DD[ED.toLowerCase()] = Xc[ED], DD
      }), {}),
      Lc = Object.keys(oc).reduce((function(DD, ED) {
        var aD = oc[ED];
        return DD[ED] = aD[900] || ID(Object.entries(aD))[0][1], DD
      }), {});

    function xc(DD, ED) {
      var aD = "".concat("data-fa-pseudo-element-pending").concat(ED.replace(":", "-"));
      return new Promise((function(cD, mD) {
        if (null !== DD.getAttribute(aD)) return cD();
        var kD = UE(DD.children).filter((function(DD) {
            return DD.getAttribute(VE) === ED
          }))[0],
          TD = AD.getComputedStyle(DD, ED),
          vD = TD.getPropertyValue("font-family"),
          sD = vD.match(JE),
          uD = TD.getPropertyValue("font-weight"),
          yD = TD.getPropertyValue("content");
        if (kD && !sD) return DD.removeChild(kD), cD();
        if (sD && "none" !== yD && "" !== yD) {
          var SD = TD.getPropertyValue("content"),
            CD = function(DD, ED) {
              var aD = DD.replace(/^['"]|['"]$/g, "").toLowerCase(),
                cD = parseInt(ED),
                mD = isNaN(cD) ? "normal" : cD;
              return (oc[aD] || {})[mD] || Lc[aD]
            }(vD, uD),
            FD = function(DD) {
              return ua(ID(DD.replace(Jc, ""))[0] || "")
            }(SD),
            jD = sD[0].startsWith("FontAwesome"),
            VD = function(DD) {
              var ED = DD.getPropertyValue("font-feature-settings").includes("ss01"),
                aD = DD.getPropertyValue("content").replace(Jc, ""),
                cD = aD.codePointAt(0),
                mD = cD >= Rc[0] && cD <= Rc[1],
                kD = 2 === aD.length && aD[0] === aD[1];
              return mD || kD || ED
            }(TD),
            eD = ta(CD, FD),
            bD = eD;
          if (jD) {
            var WD = function(DD) {
              var ED = Ma[DD],
                aD = ta("fas", DD);
              return ED || (aD ? {
                prefix: "fas",
                iconName: aD
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(FD);
            WD.iconName && WD.prefix && (eD = WD.iconName, CD = WD.prefix)
          }
          if (!eD || VD || kD && kD.getAttribute(eE) === CD && kD.getAttribute(bE) === bD) cD();
          else {
            DD.setAttribute(aD, bD), kD && DD.removeChild(kD);
            var wD = {
                iconName: null,
                prefix: null,
                transform: hE,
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
              MD = wD.extra;
            MD.attributes[VE] = ED, mc(eD, CD).then((function(mD) {
              var kD = da(nD(nD({}, wD), {}, {
                  icons: {
                    main: mD,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: CD,
                  iconName: bD,
                  extra: MD,
                  watchable: !0
                })),
                TD = PD.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === ED ? DD.insertBefore(TD, DD.firstChild) : DD.appendChild(TD), TD.outerHTML = kD.map((function(DD) {
                return na(DD)
              })).join("\n"), DD.removeAttribute(aD), cD()
            })).catch(mD)
          }
        } else cD()
      }))
    }

    function ic(DD) {
      return Promise.all([xc(DD, "::before"), xc(DD, "::after")])
    }

    function zc(DD) {
      return DD.parentNode !== document.head && !~wE.indexOf(DD.tagName.toUpperCase()) && !DD.getAttribute(VE) && (!DD.parentNode || "svg" !== DD.parentNode.tagName)
    }
    var fc = function(DD) {
        return !!DD && ME.some((function(ED) {
          return DD.includes(ED)
        }))
      },
      lc = function(DD) {
        if (!DD) return [];
        var ED = new Set,
          aD = DD.split(/,(?![^()]*\))/).map((function(DD) {
            return DD.trim()
          }));
        aD = aD.flatMap((function(DD) {
          return DD.includes("(") ? DD : DD.split(",").map((function(DD) {
            return DD.trim()
          }))
        }));
        var cD, mD = kD(aD);
        try {
          for (mD.s(); !(cD = mD.n()).done;) {
            var TD = cD.value;
            if (fc(TD)) {
              var vD = ME.reduce((function(DD, ED) {
                return DD.replace(ED, "")
              }), TD);
              "" !== vD && "*" !== vD && ED.add(vD)
            }
          }
        } catch (nD) {
          mD.e(nD)
        } finally {
          mD.f()
        }
        return ED
      };

    function hc(DD) {
      if (tD) {
        var ED;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) ED = DD;
        else if (zE.searchPseudoElementsFullScan) ED = DD.querySelectorAll("*");
        else {
          var aD, cD = new Set,
            mD = kD(document.styleSheets);
          try {
            for (mD.s(); !(aD = mD.n()).done;) {
              var TD = aD.value;
              try {
                var vD, nD = kD(TD.cssRules);
                try {
                  for (nD.s(); !(vD = nD.n()).done;) {
                    var sD, ID = vD.value,
                      uD = kD(lc(ID.selectorText));
                    try {
                      for (uD.s(); !(sD = uD.n()).done;) {
                        var yD = sD.value;
                        cD.add(yD)
                      }
                    } catch (CD) {
                      uD.e(CD)
                    } finally {
                      uD.f()
                    }
                  }
                } catch (CD) {
                  nD.e(CD)
                } finally {
                  nD.f()
                }
              } catch (FD) {
                zE.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(TD.href, " (").concat(FD.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (CD) {
            mD.e(CD)
          } finally {
            mD.f()
          }
          if (!cD.size) return;
          var SD = Array.from(cD).join(", ");
          try {
            ED = DD.querySelectorAll(SD)
          } catch (jD) {}
        }
        return new Promise((function(DD, aD) {
          var cD = UE(ED).filter(zc).map(ic),
            mD = sc("searchPseudoElements");
          bc(), Promise.all(cD).then((function() {
            mD(), Wc(), DD()
          })).catch((function() {
            mD(), Wc(), aD()
          }))
        }))
      }
    }
    var Yc = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(DD) {
              return DD.pseudoElementsCallback = hc, DD
            }
          }
        },
        provides: function(DD) {
          DD.pseudoElements2svg = function(DD) {
            var ED = DD.node,
              aD = void 0 === ED ? PD : ED;
            zE.searchPseudoElements && hc(aD)
          }
        }
      },
      Uc = !1,
      pc = function(DD) {
        return DD.toLowerCase().split(" ").reduce((function(DD, ED) {
          var aD = ED.toLowerCase().split("-"),
            cD = aD[0],
            mD = aD.slice(1).join("-");
          if (cD && "h" === mD) return DD.flipX = !0, DD;
          if (cD && "v" === mD) return DD.flipY = !0, DD;
          if (mD = parseFloat(mD), isNaN(mD)) return DD;
          switch (cD) {
            case "grow":
              DD.size = DD.size + mD;
              break;
            case "shrink":
              DD.size = DD.size - mD;
              break;
            case "left":
              DD.x = DD.x - mD;
              break;
            case "right":
              DD.x = DD.x + mD;
              break;
            case "up":
              DD.y = DD.y - mD;
              break;
            case "down":
              DD.y = DD.y + mD;
              break;
            case "rotate":
              DD.rotate = DD.rotate + mD
          }
          return DD
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      gc = {
        mixout: function() {
          return {
            parse: {
              transform: function(DD) {
                return pc(DD)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(DD, ED) {
              var aD = ED.getAttribute("data-fa-transform");
              return aD && (DD.transform = pc(aD)), DD
            }
          }
        },
        provides: function(DD) {
          DD.generateAbstractTransformGrouping = function(DD) {
            var ED = DD.main,
              aD = DD.transform,
              cD = DD.containerWidth,
              mD = DD.iconWidth,
              kD = {
                transform: "translate(".concat(cD / 2, " 256)")
              },
              TD = "translate(".concat(32 * aD.x, ", ").concat(32 * aD.y, ") "),
              vD = "scale(".concat(aD.size / 16 * (aD.flipX ? -1 : 1), ", ").concat(aD.size / 16 * (aD.flipY ? -1 : 1), ") "),
              sD = "rotate(".concat(aD.rotate, " 0 0)"),
              ID = {
                outer: kD,
                inner: {
                  transform: "".concat(TD, " ").concat(vD, " ").concat(sD)
                },
                path: {
                  transform: "translate(".concat(mD / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: nD({}, ID.outer),
              children: [{
                tag: "g",
                attributes: nD({}, ID.inner),
                children: [{
                  tag: ED.icon.tag,
                  children: ED.icon.children,
                  attributes: nD(nD({}, ED.icon.attributes), ID.path)
                }]
              }]
            }
          }
        }
      },
      Zc = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Oc(DD) {
      var ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return DD.attributes && (DD.attributes.fill || ED) && (DD.attributes.fill = "black"), DD
    }
    var dc = {
        hooks: function() {
          return {
            parseNodeAttributes: function(DD, ED) {
              var aD = ED.getAttribute("data-fa-mask"),
                cD = aD ? Ja(aD.split(" ").map((function(DD) {
                  return DD.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return cD.prefix || (cD.prefix = Qa()), DD.mask = cD, DD.maskId = ED.getAttribute("data-fa-mask-id"), DD
            }
          }
        },
        provides: function(DD) {
          DD.generateAbstractMask = function(DD) {
            var ED, aD = DD.children,
              cD = DD.attributes,
              mD = DD.main,
              kD = DD.mask,
              TD = DD.maskId,
              vD = DD.transform,
              sD = mD.width,
              ID = mD.icon,
              uD = kD.width,
              yD = kD.icon,
              SD = function(DD) {
                var ED = DD.transform,
                  aD = DD.containerWidth,
                  cD = DD.iconWidth,
                  mD = {
                    transform: "translate(".concat(aD / 2, " 256)")
                  },
                  kD = "translate(".concat(32 * ED.x, ", ").concat(32 * ED.y, ") "),
                  TD = "scale(".concat(ED.size / 16 * (ED.flipX ? -1 : 1), ", ").concat(ED.size / 16 * (ED.flipY ? -1 : 1), ") "),
                  vD = "rotate(".concat(ED.rotate, " 0 0)");
                return {
                  outer: mD,
                  inner: {
                    transform: "".concat(kD, " ").concat(TD, " ").concat(vD)
                  },
                  path: {
                    transform: "translate(".concat(cD / 2 * -1, " -256)")
                  }
                }
              }({
                transform: vD,
                containerWidth: uD,
                iconWidth: sD
              }),
              CD = {
                tag: "rect",
                attributes: nD(nD({}, Zc), {}, {
                  fill: "white"
                })
              },
              FD = ID.children ? {
                children: ID.children.map(Oc)
              } : {},
              jD = {
                tag: "g",
                attributes: nD({}, SD.inner),
                children: [Oc(nD({
                  tag: ID.tag,
                  attributes: nD(nD({}, ID.attributes), SD.path)
                }, FD))]
              },
              VD = {
                tag: "g",
                attributes: nD({}, SD.outer),
                children: [jD]
              },
              eD = "mask-".concat(TD || YE()),
              bD = "clip-".concat(TD || YE()),
              WD = {
                tag: "mask",
                attributes: nD(nD({}, Zc), {}, {
                  id: eD,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [CD, VD]
              },
              wD = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: bD
                  },
                  children: (ED = yD, "g" === ED.tag ? ED.children : [ED])
                }, WD]
              };
            return aD.push(wD, {
              tag: "rect",
              attributes: nD({
                fill: "currentColor",
                "clip-path": "url(#".concat(bD, ")"),
                mask: "url(#".concat(eD, ")")
              }, Zc)
            }), {
              children: aD,
              attributes: cD
            }
          }
        }
      },
      Dm = {
        provides: function(DD) {
          var ED = !1;
          AD.matchMedia && (ED = AD.matchMedia("(prefers-reduced-motion: reduce)").matches), DD.missingIconAbstract = function() {
            var DD = [],
              aD = {
                fill: "currentColor"
              },
              cD = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            DD.push({
              tag: "path",
              attributes: nD(nD({}, aD), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var mD = nD(nD({}, cD), {}, {
                attributeName: "opacity"
              }),
              kD = {
                tag: "circle",
                attributes: nD(nD({}, aD), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return ED || kD.children.push({
              tag: "animate",
              attributes: nD(nD({}, cD), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: nD(nD({}, mD), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), DD.push(kD), DD.push({
              tag: "path",
              attributes: nD(nD({}, aD), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: ED ? [] : [{
                tag: "animate",
                attributes: nD(nD({}, mD), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), ED || DD.push({
              tag: "path",
              attributes: nD(nD({}, aD), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: nD(nD({}, mD), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: DD
            }
          }
        }
      };
    ! function(DD, ED) {
      var aD = ED.mixoutsTo;
      La = DD, xa = {}, Object.keys(ia).forEach((function(DD) {
        -1 === za.indexOf(DD) && delete ia[DD]
      })), La.forEach((function(DD) {
        var ED = DD.mixout ? DD.mixout() : {};
        if (Object.keys(ED).forEach((function(DD) {
            "function" === typeof ED[DD] && (aD[DD] = ED[DD]), "object" === yD(ED[DD]) && Object.keys(ED[DD]).forEach((function(cD) {
              aD[DD] || (aD[DD] = {}), aD[DD][cD] = ED[DD][cD]
            }))
          })), DD.hooks) {
          var cD = DD.hooks();
          Object.keys(cD).forEach((function(DD) {
            xa[DD] || (xa[DD] = []), xa[DD].push(cD[DD])
          }))
        }
        DD.provides && DD.provides(ia)
      }))
    }([aa, Qc, rc, qc, Bc, Yc, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              bc(), Uc = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Mc(fa("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            wc && wc.disconnect()
          },
          watch: function(DD) {
            var ED = DD.observeMutationsRoot;
            Uc ? Wc() : Mc(fa("mutationObserverCallbacks", {
              observeMutationsRoot: ED
            }))
          }
        }
      }
    }, gc, dc, Dm, {
      hooks: function() {
        return {
          parseNodeAttributes: function(DD, ED) {
            var aD = ED.getAttribute("data-fa-symbol"),
              cD = null !== aD && ("" === aD || aD);
            return DD.symbol = cD, DD
          }
        }
      }
    }], {
      mixoutsTo: ga
    });
    var Em = ga.noAuto,
      am = ga.config,
      cm = ga.library,
      mm = ga.dom,
      km = ga.parse,
      Tm = ga.findIconDefinition,
      nm = ga.toHtml,
      sm = ga.icon,
      Im = ga.layer,
      um = ga.text,
      ym = ga.counter
  },
  11303: DD => {
    DD.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);