/*! For license information please see 72s1ex.fa-renderer.0441351d.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10328: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      FontAwesomeIcon: () => mI
    });
    var AI = eI(10321),
      XI = eI(7870),
      aI = eI.n(XI),
      KI = eI(73);

    function SI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function fI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != typeof II || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != typeof AI) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == typeof LI ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function GI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function uI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? GI(Object(eI), !0).forEach((function(LI) {
          fI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : GI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function yI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || vI(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TI(II) {
      return function(II) {
        if (Array.isArray(II)) return SI(II)
      }(II) || function(II) {
        if ("undefined" != typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || vI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HI(II) {
      return HI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, HI(II)
    }

    function vI(II, LI) {
      if (II) {
        if ("string" == typeof II) return SI(II, LI);
        var eI = {}.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? SI(II, LI) : void 0
      }
    }
    var cI;
    try {
      var JI = eI(10335);
      cI = JI.version
    } catch (sI) {
      cI = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function BI(II) {
      var LI = II.beat,
        eI = II.fade,
        AI = II.beatFade,
        XI = II.bounce,
        aI = II.shake,
        KI = II.flash,
        SI = II.spin,
        GI = II.spinPulse,
        uI = II.spinReverse,
        TI = II.pulse,
        HI = II.fixedWidth,
        vI = II.inverse,
        JI = II.border,
        BI = II.listItem,
        hI = II.flip,
        pI = II.size,
        zI = II.rotation,
        dI = II.pull,
        CI = II.swapOpacity,
        wI = II.rotateBy,
        mI = II.widthAuto,
        UI = function(II, LI) {
          for (var eI = yI(II.split("-"), 2), AI = eI[0], XI = eI[1], aI = yI(LI.split("-"), 2), KI = aI[0], SI = aI[1], fI = AI.split("."), GI = KI.split("."), uI = 0; uI < Math.max(fI.length, GI.length); uI++) {
            var TI = fI[uI] || "0",
              HI = GI[uI] || "0",
              vI = parseInt(TI, 10),
              cI = parseInt(HI, 10);
            if (vI !== cI) return vI > cI
          }
          for (var JI = 0; JI < Math.max(fI.length, GI.length); JI++) {
            var BI = fI[JI] || "0",
              hI = GI[JI] || "0";
            if (BI !== hI && BI.length !== hI.length) return BI.length < hI.length
          }
          return !(XI && !SI)
        }(cI, "7.0.0"),
        sI = fI(fI(fI(fI(fI(fI({
          "fa-beat": LI,
          "fa-fade": eI,
          "fa-beat-fade": AI,
          "fa-bounce": XI,
          "fa-shake": aI,
          "fa-flash": KI,
          "fa-spin": SI,
          "fa-spin-reverse": uI,
          "fa-spin-pulse": GI,
          "fa-pulse": TI,
          "fa-fw": HI,
          "fa-inverse": vI,
          "fa-border": JI,
          "fa-li": BI,
          "fa-flip": !0 === hI,
          "fa-flip-horizontal": "horizontal" === hI || "both" === hI,
          "fa-flip-vertical": "vertical" === hI || "both" === hI
        }, "fa-".concat(pI), "undefined" !== typeof pI && null !== pI), "fa-rotate-".concat(zI), "undefined" !== typeof zI && null !== zI && 0 !== zI), "fa-pull-".concat(dI), "undefined" !== typeof dI && null !== dI), "fa-swap-opacity", CI), "fa-rotate-by", UI && wI), "fa-width-auto", UI && mI);
      return Object.keys(sI).map((function(II) {
        return sI[II] ? II : null
      })).filter((function(II) {
        return II
      }))
    }

    function hI(II) {
      return LI = II, (LI -= 0) === LI ? II : (II = II.replace(/[\-_\s]+(.)?/g, (function(II, LI) {
        return LI ? LI.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + II.substr(1);
      var LI
    }
    var pI = ["style"];
    var zI = !1;
    try {
      zI = !0
    } catch (sI) {}

    function dI(II) {
      return II && "object" === HI(II) && II.prefix && II.iconName && II.icon ? II : AI.parse.icon ? AI.parse.icon(II) : null === II ? null : II && "object" === HI(II) && II.prefix && II.iconName ? II : Array.isArray(II) && 2 === II.length ? {
        prefix: II[0],
        iconName: II[1]
      } : "string" === typeof II ? {
        prefix: "fas",
        iconName: II
      } : void 0
    }

    function CI(II, LI) {
      return Array.isArray(LI) && LI.length > 0 || !Array.isArray(LI) && LI ? fI({}, II, LI) : {}
    }
    var wI = {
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
      mI = KI.forwardRef((function(II, LI) {
        var eI = uI(uI({}, wI), II),
          XI = eI.icon,
          aI = eI.mask,
          KI = eI.symbol,
          SI = eI.className,
          fI = eI.title,
          GI = eI.titleId,
          yI = eI.maskId,
          HI = dI(XI),
          vI = CI("classes", [].concat(TI(BI(eI)), TI((SI || "").split(" ")))),
          cI = CI("transform", "string" === typeof eI.transform ? AI.parse.transform(eI.transform) : eI.transform),
          JI = CI("mask", dI(aI)),
          hI = (0, AI.icon)(HI, uI(uI(uI(uI({}, vI), cI), JI), {}, {
            symbol: KI,
            title: fI,
            titleId: GI,
            maskId: yI
          }));
        if (!hI) return function() {
          var II;
          !zI && console && "function" === typeof console.error && (II = console).error.apply(II, arguments)
        }("Could not find icon", HI), null;
        var pI = hI.abstract,
          mI = {
            ref: LI
          };
        return Object.keys(eI).forEach((function(II) {
          wI.hasOwnProperty(II) || (mI[II] = eI[II])
        })), UI(pI[0], mI)
      }));
    mI.displayName = "FontAwesomeIcon", mI.propTypes = {
      beat: aI().bool,
      border: aI().bool,
      beatFade: aI().bool,
      bounce: aI().bool,
      className: aI().string,
      fade: aI().bool,
      flash: aI().bool,
      mask: aI().oneOfType([aI().object, aI().array, aI().string]),
      maskId: aI().string,
      fixedWidth: aI().bool,
      inverse: aI().bool,
      flip: aI().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: aI().oneOfType([aI().object, aI().array, aI().string]),
      listItem: aI().bool,
      pull: aI().oneOf(["right", "left"]),
      pulse: aI().bool,
      rotation: aI().oneOf([0, 90, 180, 270]),
      rotateBy: aI().bool,
      shake: aI().bool,
      size: aI().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: aI().bool,
      spinPulse: aI().bool,
      spinReverse: aI().bool,
      symbol: aI().oneOfType([aI().bool, aI().string]),
      title: aI().string,
      titleId: aI().string,
      transform: aI().oneOfType([aI().string, aI().object]),
      swapOpacity: aI().bool,
      widthAuto: aI().bool
    };
    var UI = function II(LI, eI) {
      var AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof eI) return eI;
      var XI = (eI.children || []).map((function(eI) {
          return II(LI, eI)
        })),
        aI = Object.keys(eI.attributes || {}).reduce((function(II, LI) {
          var AI = eI.attributes[LI];
          switch (LI) {
            case "class":
              II.attrs.className = AI, delete eI.attributes.class;
              break;
            case "style":
              II.attrs.style = AI.split(";").map((function(II) {
                return II.trim()
              })).filter((function(II) {
                return II
              })).reduce((function(II, LI) {
                var eI, AI = LI.indexOf(":"),
                  XI = hI(LI.slice(0, AI)),
                  aI = LI.slice(AI + 1).trim();
                return XI.startsWith("webkit") ? II[(eI = XI, eI.charAt(0).toUpperCase() + eI.slice(1))] = aI : II[XI] = aI, II
              }), {});
              break;
            default:
              0 === LI.indexOf("aria-") || 0 === LI.indexOf("data-") ? II.attrs[LI.toLowerCase()] = AI : II.attrs[hI(LI)] = AI
          }
          return II
        }), {
          attrs: {}
        }),
        KI = AI.style,
        SI = void 0 === KI ? {} : KI,
        fI = function(II, LI) {
          if (null == II) return {};
          var eI, AI, XI = function(II, LI) {
            if (null == II) return {};
            var eI = {};
            for (var AI in II)
              if ({}.hasOwnProperty.call(II, AI)) {
                if (-1 !== LI.indexOf(AI)) continue;
                eI[AI] = II[AI]
              } return eI
          }(II, LI);
          if (Object.getOwnPropertySymbols) {
            var aI = Object.getOwnPropertySymbols(II);
            for (AI = 0; AI < aI.length; AI++) eI = aI[AI], -1 === LI.indexOf(eI) && {}.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
          }
          return XI
        }(AI, pI);
      return aI.attrs.style = uI(uI({}, aI.attrs.style), SI), LI.apply(void 0, [eI.tag, uI(uI({}, aI.attrs), fI)].concat(TI(XI)))
    }.bind(null, KI.createElement)
  },
  7876: (II, LI, eI) => {
    var AI = eI(7884);

    function XI() {}

    function aI() {}
    aI.resetWarningCache = XI, II.exports = function() {
      function II(II, LI, eI, XI, aI, KI) {
        if (KI !== AI) {
          var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SI.name = "Invariant Violation", SI
        }
      }

      function LI() {
        return II
      }
      II.isRequired = II;
      var eI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: LI,
        element: II,
        elementType: II,
        instanceOf: LI,
        node: II,
        objectOf: LI,
        oneOf: LI,
        oneOfType: LI,
        shape: LI,
        exact: LI,
        checkPropTypes: aI,
        resetWarningCache: XI
      };
      return eI.PropTypes = eI, eI
    }
  },
  7870: (II, LI, eI) => {
    II.exports = eI(7876)()
  },
  7884: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10321: (II, LI, eI) => {
    function AI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function XI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, yI(AI.key), AI)
      }
    }

    function aI(II, LI) {
      var eI = "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
      if (!eI) {
        if (Array.isArray(II) || (eI = HI(II)) || LI && II && "number" == typeof II.length) {
          eI && (II = eI);
          var AI = 0,
            XI = function() {};
          return {
            s: XI,
            n: function() {
              return AI >= II.length ? {
                done: !0
              } : {
                done: !1,
                value: II[AI++]
              }
            },
            e: function(II) {
              throw II
            },
            f: XI
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var aI, KI = !0,
        SI = !1;
      return {
        s: function() {
          eI = eI.call(II)
        },
        n: function() {
          var II = eI.next();
          return KI = II.done, II
        },
        e: function(II) {
          SI = !0, aI = II
        },
        f: function() {
          try {
            KI || null == eI.return || eI.return()
          } finally {
            if (SI) throw aI
          }
        }
      }
    }

    function KI(II, LI, eI) {
      return (LI = yI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function SI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function fI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? SI(Object(eI), !0).forEach((function(LI) {
          KI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : SI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function GI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || HI(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uI(II) {
      return function(II) {
        if (Array.isArray(II)) return AI(II)
      }(II) || function(II) {
        if ("undefined" != typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || HI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yI(II) {
      var LI = function(II, LI) {
        if ("object" != typeof II || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != typeof AI) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == typeof LI ? LI : LI + ""
    }

    function TI(II) {
      return TI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, TI(II)
    }

    function HI(II, LI) {
      if (II) {
        if ("string" == typeof II) return AI(II, LI);
        var eI = {}.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? AI(II, LI) : void 0
      }
    }
    eI.r(LI), eI.d(LI, {
      api: () => Pe,
      config: () => eX,
      counter: () => yX,
      dom: () => XX,
      findIconDefinition: () => KX,
      icon: () => fX,
      layer: () => GX,
      library: () => AX,
      noAuto: () => LX,
      parse: () => aX,
      text: () => uX,
      toHtml: () => SX
    });
    var vI = function() {},
      cI = {},
      JI = {},
      BI = null,
      hI = {
        mark: vI,
        measure: vI
      };
    try {
      "undefined" !== typeof window && (cI = window), "undefined" !== typeof document && (JI = document), "undefined" !== typeof MutationObserver && (BI = MutationObserver), "undefined" !== typeof performance && (hI = performance)
    } catch (YI) {}
    var pI, zI, dI = (cI.navigator || {}).userAgent,
      CI = void 0 === dI ? "" : dI,
      wI = cI,
      mI = JI,
      UI = BI,
      sI = hI,
      WI = (wI.document, !!mI.documentElement && !!mI.head && "function" === typeof mI.addEventListener && "function" === typeof mI.createElement),
      FI = ~CI.indexOf("MSIE") || ~CI.indexOf("Trident/"),
      lI = {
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
      nI = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      DI = "classic",
      OI = "duotone",
      MI = "sharp",
      NI = "sharp-duotone",
      ZI = "chisel",
      jI = "etch",
      QI = "graphite",
      iI = "jelly",
      VI = "jelly-duo",
      EI = "jelly-fill",
      xI = "notdog",
      YI = "notdog-duo",
      rI = "slab",
      RI = "slab-press",
      qI = "thumbprint",
      tI = "utility",
      gI = "utility-duo",
      PI = "utility-fill",
      bI = "whiteboard",
      kI = [DI, OI, MI, NI, ZI, jI, QI, iI, VI, EI, xI, YI, rI, RI, qI, tI, gI, PI, bI],
      oI = (KI(KI(KI(KI(KI(KI(KI(KI(KI(KI(pI = {}, DI, "Classic"), OI, "Duotone"), MI, "Sharp"), NI, "Sharp Duotone"), ZI, "Chisel"), jI, "Etch"), QI, "Graphite"), iI, "Jelly"), VI, "Jelly Duo"), EI, "Jelly Fill"), KI(KI(KI(KI(KI(KI(KI(KI(KI(pI, xI, "Notdog"), YI, "Notdog Duo"), rI, "Slab"), RI, "Slab Press"), qI, "Thumbprint"), tI, "Utility"), gI, "Utility Duo"), PI, "Utility Fill"), bI, "Whiteboard"), new Map([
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
      IL = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      LL = {
        fak: "kit",
        "fa-kit": "kit"
      },
      eL = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      AL = (KI(KI({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      XL = {
        "kit-duotone": "fakd"
      },
      aL = "duotone-group",
      KL = "swap-opacity",
      SL = "primary",
      fL = "secondary",
      GL = (KI(KI(KI(KI(KI(KI(KI(KI(KI(KI(zI = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), KI(KI(KI(KI(KI(KI(KI(KI(KI(zI, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), KI(KI({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      uL = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      yL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      TL = yL.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      HL = [].concat(uI(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", aL, KL, SL, fL]).concat(yL.map((function(II) {
        return "".concat(II, "x")
      }))).concat(TL.map((function(II) {
        return "w-".concat(II)
      }))),
      vL = "___FONT_AWESOME___",
      cL = "svg-inline--fa",
      JL = "data-fa-i2svg",
      BL = "data-fa-pseudo-element",
      hL = "data-prefix",
      pL = "data-icon",
      zL = "fontawesome-i2svg",
      dL = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      CL = ["::before", "::after", ":before", ":after"],
      wL = function() {
        try {
          return !0
        } catch (II) {
          return !1
        }
      }();

    function mL(II) {
      return new Proxy(II, {
        get: function(II, LI) {
          return LI in II ? II[LI] : II[DI]
        }
      })
    }
    var UL = fI({}, lI);
    UL[DI] = fI(fI(fI(fI({}, {
      "fa-duotone": "duotone"
    }), lI[DI]), LL), eL);
    var sL = mL(UL),
      WL = fI({}, {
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
    WL[DI] = fI(fI(fI(fI({}, {
      duotone: "fad"
    }), WL[DI]), AL), XL);
    var FL = mL(WL),
      lL = fI({}, GL);
    lL[DI] = fI(fI({}, lL[DI]), {
      fak: "fa-kit"
    });
    var nL = mL(lL),
      DL = fI({}, {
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
    DL[DI] = fI(fI({}, DL[DI]), {
      "fa-kit": "fak"
    });
    mL(DL);
    var OL = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      ML = "fa-layers-text",
      NL = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      ZL = (mL(fI({}, {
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
      jL = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      QL = [].concat(uI(["kit"]), uI(HL)),
      iL = wI.FontAwesomeConfig || {};
    if (mI && "function" === typeof mI.querySelector) {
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
      ].forEach((function(II) {
        var LI = GI(II, 2),
          eI = LI[0],
          AI = LI[1],
          XI = function(II) {
            return "" === II || "false" !== II && ("true" === II || II)
          }(function(II) {
            var LI = mI.querySelector("script[" + II + "]");
            if (LI) return LI.getAttribute(II)
          }(eI));
        void 0 !== XI && null !== XI && (iL[AI] = XI)
      }))
    }
    var VL = {
      styleDefault: "solid",
      familyDefault: DI,
      cssPrefix: "fa",
      replacementClass: cL,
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
    iL.familyPrefix && (iL.cssPrefix = iL.familyPrefix);
    var EL = fI(fI({}, VL), iL);
    EL.autoReplaceSvg || (EL.observeMutations = !1);
    var xL = {};
    Object.keys(VL).forEach((function(II) {
      Object.defineProperty(xL, II, {
        enumerable: !0,
        set: function(LI) {
          EL[II] = LI, YL.forEach((function(II) {
            return II(xL)
          }))
        },
        get: function() {
          return EL[II]
        }
      })
    })), Object.defineProperty(xL, "familyPrefix", {
      enumerable: !0,
      set: function(II) {
        EL.cssPrefix = II, YL.forEach((function(II) {
          return II(xL)
        }))
      },
      get: function() {
        return EL.cssPrefix
      }
    }), wI.FontAwesomeConfig = xL;
    var YL = [];
    var rL = 16,
      RL = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function qL() {
      for (var II = 12, LI = ""; II-- > 0;) LI += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return LI
    }

    function tL(II) {
      for (var LI = [], eI = (II || []).length >>> 0; eI--;) LI[eI] = II[eI];
      return LI
    }

    function gL(II) {
      return II.classList ? tL(II.classList) : (II.getAttribute("class") || "").split(" ").filter((function(II) {
        return II
      }))
    }

    function PL(II) {
      return "".concat(II).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function bL(II) {
      return Object.keys(II || {}).reduce((function(LI, eI) {
        return LI + "".concat(eI, ": ").concat(II[eI].trim(), ";")
      }), "")
    }

    function kL(II) {
      return II.size !== RL.size || II.x !== RL.x || II.y !== RL.y || II.rotate !== RL.rotate || II.flipX || II.flipY
    }

    function oL() {
      var II = "fa",
        LI = cL,
        eI = xL.cssPrefix,
        AI = xL.replacementClass,
        XI = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (eI !== II || AI !== LI) {
        var aI = new RegExp("\\.".concat(II, "\\-"), "g"),
          KI = new RegExp("\\--".concat(II, "\\-"), "g"),
          SI = new RegExp("\\.".concat(LI), "g");
        XI = XI.replace(aI, ".".concat(eI, "-")).replace(KI, "--".concat(eI, "-")).replace(SI, ".".concat(AI))
      }
      return XI
    }
    var Ie = !1;

    function Le() {
      xL.autoAddCss && !Ie && (! function(II) {
        if (II && WI) {
          var LI = mI.createElement("style");
          LI.setAttribute("type", "text/css"), LI.innerHTML = II;
          for (var eI = mI.head.childNodes, AI = null, XI = eI.length - 1; XI > -1; XI--) {
            var aI = eI[XI],
              KI = (aI.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(KI) > -1 && (AI = aI)
          }
          mI.head.insertBefore(LI, AI)
        }
      }(oL()), Ie = !0)
    }
    var ee = {
        mixout: function() {
          return {
            dom: {
              css: oL,
              insertCss: Le
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Le()
            },
            beforeI2svg: function() {
              Le()
            }
          }
        }
      },
      Ae = wI || {};
    Ae[vL] || (Ae[vL] = {}), Ae[vL].styles || (Ae[vL].styles = {}), Ae[vL].hooks || (Ae[vL].hooks = {}), Ae[vL].shims || (Ae[vL].shims = []);
    var Xe = Ae[vL],
      ae = [],
      Ke = function() {
        mI.removeEventListener("DOMContentLoaded", Ke), Se = 1, ae.map((function(II) {
          return II()
        }))
      },
      Se = !1;

    function fe(II) {
      var LI = II.tag,
        eI = II.attributes,
        AI = void 0 === eI ? {} : eI,
        XI = II.children,
        aI = void 0 === XI ? [] : XI;
      return "string" === typeof II ? PL(II) : "<".concat(LI, " ").concat(function(II) {
        return Object.keys(II || {}).reduce((function(LI, eI) {
          return LI + "".concat(eI, '="').concat(PL(II[eI]), '" ')
        }), "").trim()
      }(AI), ">").concat(aI.map(fe).join(""), "</").concat(LI, ">")
    }

    function Ge(II, LI, eI) {
      if (II && II[LI] && II[LI][eI]) return {
        prefix: LI,
        iconName: eI,
        icon: II[LI][eI]
      }
    }
    WI && ((Se = (mI.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(mI.readyState)) || mI.addEventListener("DOMContentLoaded", Ke));
    var ue = function(II, LI, eI, AI) {
      var XI, aI, KI, SI = Object.keys(II),
        fI = SI.length,
        GI = void 0 !== AI ? function(II, LI) {
          return function(eI, AI, XI, aI) {
            return II.call(LI, eI, AI, XI, aI)
          }
        }(LI, AI) : LI;
      for (void 0 === eI ? (XI = 1, KI = II[SI[0]]) : (XI = 0, KI = eI); XI < fI; XI++) KI = GI(KI, II[aI = SI[XI]], aI, II);
      return KI
    };

    function ye(II) {
      return 1 !== uI(II).length ? null : II.codePointAt(0).toString(16)
    }

    function Te(II) {
      return Object.keys(II).reduce((function(LI, eI) {
        var AI = II[eI];
        return !!AI.icon ? LI[AI.iconName] = AI.icon : LI[eI] = AI, LI
      }), {})
    }

    function He(II, LI) {
      var eI = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        AI = void 0 !== eI && eI,
        XI = Te(LI);
      "function" !== typeof Xe.hooks.addPack || AI ? Xe.styles[II] = fI(fI({}, Xe.styles[II] || {}), XI) : Xe.hooks.addPack(II, Te(LI)), "fas" === II && He("fa", LI)
    }
    var ve = Xe.styles,
      ce = Xe.shims,
      Je = Object.keys(nL),
      Be = Je.reduce((function(II, LI) {
        return II[LI] = Object.keys(nL[LI]), II
      }), {}),
      he = null,
      pe = {},
      ze = {},
      de = {},
      Ce = {},
      we = {};

    function me(II, LI) {
      var eI, AI = LI.split("-"),
        XI = AI[0],
        aI = AI.slice(1).join("-");
      return XI !== II || "" === aI || (eI = aI, ~QL.indexOf(eI)) ? null : aI
    }
    var Ue, se = function() {
      var II = function(II) {
        return ue(ve, (function(LI, eI, AI) {
          return LI[AI] = ue(eI, II, {}), LI
        }), {})
      };
      pe = II((function(II, LI, eI) {
        (LI[3] && (II[LI[3]] = eI), LI[2]) && LI[2].filter((function(II) {
          return "number" === typeof II
        })).forEach((function(LI) {
          II[LI.toString(16)] = eI
        }));
        return II
      })), ze = II((function(II, LI, eI) {
        (II[eI] = eI, LI[2]) && LI[2].filter((function(II) {
          return "string" === typeof II
        })).forEach((function(LI) {
          II[LI] = eI
        }));
        return II
      })), we = II((function(II, LI, eI) {
        var AI = LI[2];
        return II[eI] = eI, AI.forEach((function(LI) {
          II[LI] = eI
        })), II
      }));
      var LI = "far" in ve || xL.autoFetchSvg,
        eI = ue(ce, (function(II, eI) {
          var AI = eI[0],
            XI = eI[1],
            aI = eI[2];
          return "far" !== XI || LI || (XI = "fas"), "string" === typeof AI && (II.names[AI] = {
            prefix: XI,
            iconName: aI
          }), "number" === typeof AI && (II.unicodes[AI.toString(16)] = {
            prefix: XI,
            iconName: aI
          }), II
        }), {
          names: {},
          unicodes: {}
        });
      de = eI.names, Ce = eI.unicodes, he = De(xL.styleDefault, {
        family: xL.familyDefault
      })
    };

    function We(II, LI) {
      return (pe[II] || {})[LI]
    }

    function Fe(II, LI) {
      return (we[II] || {})[LI]
    }

    function le(II) {
      return de[II] || {
        prefix: null,
        iconName: null
      }
    }

    function ne() {
      return he
    }
    Ue = function(II) {
      he = De(II.styleDefault, {
        family: xL.familyDefault
      })
    }, YL.push(Ue), se();

    function De(II) {
      var LI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        eI = void 0 === LI ? DI : LI,
        AI = sL[eI][II];
      if (eI === OI && !II) return "fad";
      var XI = FL[eI][II] || FL[eI][AI],
        aI = II in Xe.styles ? II : null;
      return XI || aI || null
    }

    function Oe(II) {
      return II.sort().filter((function(II, LI, eI) {
        return eI.indexOf(II) === LI
      }))
    }
    var Me = uL.concat(IL);

    function Ne(II) {
      var LI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        eI = void 0 !== LI && LI,
        AI = null,
        XI = Oe(II.filter((function(II) {
          return Me.includes(II)
        }))),
        aI = Oe(II.filter((function(II) {
          return !Me.includes(II)
        }))),
        KI = GI(XI.filter((function(II) {
          return AI = II, !nI.includes(II)
        })), 1)[0],
        SI = void 0 === KI ? null : KI,
        uI = function(II) {
          var LI = DI,
            eI = Je.reduce((function(II, LI) {
              return II[LI] = "".concat(xL.cssPrefix, "-").concat(LI), II
            }), {});
          return kI.forEach((function(AI) {
            (II.includes(eI[AI]) || II.some((function(II) {
              return Be[AI].includes(II)
            }))) && (LI = AI)
          })), LI
        }(XI),
        yI = fI(fI({}, function(II) {
          var LI = [],
            eI = null;
          return II.forEach((function(II) {
            var AI = me(xL.cssPrefix, II);
            AI ? eI = AI : II && LI.push(II)
          })), {
            iconName: eI,
            rest: LI
          }
        }(aI)), {}, {
          prefix: De(SI, {
            family: uI
          })
        });
      return fI(fI(fI({}, yI), function(II) {
        var LI = II.values,
          eI = II.family,
          AI = II.canonical,
          XI = II.givenPrefix,
          aI = void 0 === XI ? "" : XI,
          KI = II.styles,
          SI = void 0 === KI ? {} : KI,
          fI = II.config,
          GI = void 0 === fI ? {} : fI,
          uI = eI === OI,
          yI = LI.includes("fa-duotone") || LI.includes("fad"),
          TI = "duotone" === GI.familyDefault,
          HI = "fad" === AI.prefix || "fa-duotone" === AI.prefix;
        !uI && (yI || TI || HI) && (AI.prefix = "fad");
        (LI.includes("fa-brands") || LI.includes("fab")) && (AI.prefix = "fab");
        if (!AI.prefix && Ze.includes(eI)) {
          if (Object.keys(SI).find((function(II) {
              return je.includes(II)
            })) || GI.autoFetchSvg) {
            var vI = oI.get(eI).defaultShortPrefixId;
            AI.prefix = vI, AI.iconName = Fe(AI.prefix, AI.iconName) || AI.iconName
          }
        }
        "fa" !== AI.prefix && "fa" !== aI || (AI.prefix = ne() || "fas");
        return AI
      }({
        values: II,
        family: uI,
        styles: ve,
        config: xL,
        canonical: yI,
        givenPrefix: AI
      })), function(II, LI, eI) {
        var AI = eI.prefix,
          XI = eI.iconName;
        if (II || !AI || !XI) return {
          prefix: AI,
          iconName: XI
        };
        var aI = "fa" === LI ? le(XI) : {},
          KI = Fe(AI, XI);
        XI = aI.iconName || KI || XI, "far" !== (AI = aI.prefix || AI) || ve.far || !ve.fas || xL.autoFetchSvg || (AI = "fas");
        return {
          prefix: AI,
          iconName: XI
        }
      }(eI, AI, yI))
    }
    var Ze = kI.filter((function(II) {
        return II !== DI || II !== OI
      })),
      je = Object.keys(GL).filter((function(II) {
        return II !== DI
      })).map((function(II) {
        return Object.keys(GL[II])
      })).flat();
    var Qe = function() {
        return function(II, LI, eI) {
          return LI && XI(II.prototype, LI), eI && XI(II, eI), Object.defineProperty(II, "prototype", {
            writable: !1
          }), II
        }((function II() {
          ! function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, II), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var II = this, LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
            var XI = eI.reduce(this._pullDefinitions, {});
            Object.keys(XI).forEach((function(LI) {
              II.definitions[LI] = fI(fI({}, II.definitions[LI] || {}), XI[LI]), He(LI, XI[LI]);
              var eI = nL[DI][LI];
              eI && He(eI, XI[LI]), se()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(II, LI) {
            var eI = LI.prefix && LI.iconName && LI.icon ? {
              0: LI
            } : LI;
            return Object.keys(eI).map((function(LI) {
              var AI = eI[LI],
                XI = AI.prefix,
                aI = AI.iconName,
                KI = AI.icon,
                SI = KI[2];
              II[XI] || (II[XI] = {}), SI.length > 0 && SI.forEach((function(LI) {
                "string" === typeof LI && (II[XI][LI] = KI)
              })), II[XI][aI] = KI
            })), II
          }
        }])
      }(),
      ie = [],
      Ve = {},
      Ee = {},
      xe = Object.keys(Ee);

    function Ye(II, LI) {
      for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI];
      return (Ve[II] || []).forEach((function(II) {
        LI = II.apply(null, [LI].concat(AI))
      })), LI
    }

    function re(II) {
      for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
      (Ve[II] || []).forEach((function(II) {
        II.apply(null, eI)
      }))
    }

    function Re() {
      var II = arguments[0],
        LI = Array.prototype.slice.call(arguments, 1);
      return Ee[II] ? Ee[II].apply(null, LI) : void 0
    }

    function qe(II) {
      "fa" === II.prefix && (II.prefix = "fas");
      var LI = II.iconName,
        eI = II.prefix || ne();
      if (LI) return LI = Fe(eI, LI) || LI, Ge(te.definitions, eI, LI) || Ge(Xe.styles, eI, LI)
    }
    var te = new Qe,
      ge = {
        i2svg: function() {
          var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return WI ? (re("beforeI2svg", II), Re("pseudoElements2svg", II), Re("i2svg", II)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var II, LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            eI = LI.autoReplaceSvgRoot;
          !1 === xL.autoReplaceSvg && (xL.autoReplaceSvg = !0), xL.observeMutations = !0, II = function() {
            be({
              autoReplaceSvgRoot: eI
            }), re("watch", LI)
          }, WI && (Se ? setTimeout(II, 0) : ae.push(II))
        }
      },
      Pe = {
        noAuto: function() {
          xL.autoReplaceSvg = !1, xL.observeMutations = !1, re("noAuto")
        },
        config: xL,
        dom: ge,
        parse: {
          icon: function(II) {
            if (null === II) return null;
            if ("object" === TI(II) && II.prefix && II.iconName) return {
              prefix: II.prefix,
              iconName: Fe(II.prefix, II.iconName) || II.iconName
            };
            if (Array.isArray(II) && 2 === II.length) {
              var LI = 0 === II[1].indexOf("fa-") ? II[1].slice(3) : II[1],
                eI = De(II[0]);
              return {
                prefix: eI,
                iconName: Fe(eI, LI) || LI
              }
            }
            if ("string" === typeof II && (II.indexOf("".concat(xL.cssPrefix, "-")) > -1 || II.match(OL))) {
              var AI = Ne(II.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: AI.prefix || ne(),
                iconName: Fe(AI.prefix, AI.iconName) || AI.iconName
              }
            }
            if ("string" === typeof II) {
              var XI = ne();
              return {
                prefix: XI,
                iconName: Fe(XI, II) || II
              }
            }
          }
        },
        library: te,
        findIconDefinition: qe,
        toHtml: fe
      },
      be = function() {
        var II = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          LI = void 0 === II ? mI : II;
        (Object.keys(Xe.styles).length > 0 || xL.autoFetchSvg) && WI && xL.autoReplaceSvg && Pe.dom.i2svg({
          node: LI
        })
      };

    function ke(II, LI) {
      return Object.defineProperty(II, "abstract", {
        get: LI
      }), Object.defineProperty(II, "html", {
        get: function() {
          return II.abstract.map((function(II) {
            return fe(II)
          }))
        }
      }), Object.defineProperty(II, "node", {
        get: function() {
          if (WI) {
            var LI = mI.createElement("div");
            return LI.innerHTML = II.html, LI.children
          }
        }
      }), II
    }

    function oe(II) {
      var LI = II.icons,
        eI = LI.main,
        AI = LI.mask,
        XI = II.prefix,
        aI = II.iconName,
        KI = II.transform,
        SI = II.symbol,
        GI = II.maskId,
        uI = II.extra,
        yI = II.watchable,
        TI = void 0 !== yI && yI,
        HI = AI.found ? AI : eI,
        vI = HI.width,
        cI = HI.height,
        JI = [xL.replacementClass, aI ? "".concat(xL.cssPrefix, "-").concat(aI) : ""].filter((function(II) {
          return -1 === uI.classes.indexOf(II)
        })).filter((function(II) {
          return "" !== II || !!II
        })).concat(uI.classes).join(" "),
        BI = {
          children: [],
          attributes: fI(fI({}, uI.attributes), {}, {
            "data-prefix": XI,
            "data-icon": aI,
            class: JI,
            role: uI.attributes.role || "img",
            viewBox: "0 0 ".concat(vI, " ").concat(cI)
          })
        };
      (function(II) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(LI) {
          return LI in II
        }))
      })(uI.attributes) || uI.attributes["aria-hidden"] || (BI.attributes["aria-hidden"] = "true"), TI && (BI.attributes[JL] = "");
      var hI = fI(fI({}, BI), {}, {
          prefix: XI,
          iconName: aI,
          main: eI,
          mask: AI,
          maskId: GI,
          transform: KI,
          symbol: SI,
          styles: fI({}, uI.styles)
        }),
        pI = AI.found && eI.found ? Re("generateAbstractMask", hI) || {
          children: [],
          attributes: {}
        } : Re("generateAbstractIcon", hI) || {
          children: [],
          attributes: {}
        },
        zI = pI.children,
        dI = pI.attributes;
      return hI.children = zI, hI.attributes = dI, SI ? function(II) {
        var LI = II.prefix,
          eI = II.iconName,
          AI = II.children,
          XI = II.attributes,
          aI = II.symbol,
          KI = !0 === aI ? "".concat(LI, "-").concat(xL.cssPrefix, "-").concat(eI) : aI;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: fI(fI({}, XI), {}, {
              id: KI
            }),
            children: AI
          }]
        }]
      }(hI) : function(II) {
        var LI = II.children,
          eI = II.main,
          AI = II.mask,
          XI = II.attributes,
          aI = II.styles,
          KI = II.transform;
        if (kL(KI) && eI.found && !AI.found) {
          var SI = {
            x: eI.width / eI.height / 2,
            y: .5
          };
          XI.style = bL(fI(fI({}, aI), {}, {
            "transform-origin": "".concat(SI.x + KI.x / 16, "em ").concat(SI.y + KI.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: XI,
          children: LI
        }]
      }(hI)
    }

    function IA(II) {
      var LI = II.content,
        eI = II.width,
        AI = II.height,
        XI = II.transform,
        aI = II.extra,
        KI = II.watchable,
        SI = void 0 !== KI && KI,
        GI = fI(fI({}, aI.attributes), {}, {
          class: aI.classes.join(" ")
        });
      SI && (GI[JL] = "");
      var uI = fI({}, aI.styles);
      kL(XI) && (uI.transform = function(II) {
        var LI = II.transform,
          eI = II.width,
          AI = void 0 === eI ? 16 : eI,
          XI = II.height,
          aI = void 0 === XI ? 16 : XI,
          KI = II.startCentered,
          SI = void 0 !== KI && KI,
          fI = "";
        return fI += SI && FI ? "translate(".concat(LI.x / rL - AI / 2, "em, ").concat(LI.y / rL - aI / 2, "em) ") : SI ? "translate(calc(-50% + ".concat(LI.x / rL, "em), calc(-50% + ").concat(LI.y / rL, "em)) ") : "translate(".concat(LI.x / rL, "em, ").concat(LI.y / rL, "em) "), fI += "scale(".concat(LI.size / rL * (LI.flipX ? -1 : 1), ", ").concat(LI.size / rL * (LI.flipY ? -1 : 1), ") "), fI + "rotate(".concat(LI.rotate, "deg) ")
      }({
        transform: XI,
        startCentered: !0,
        width: eI,
        height: AI
      }), uI["-webkit-transform"] = uI.transform);
      var yI = bL(uI);
      yI.length > 0 && (GI.style = yI);
      var TI = [];
      return TI.push({
        tag: "span",
        attributes: GI,
        children: [LI]
      }), TI
    }
    var LA = Xe.styles;

    function eA(II) {
      var LI = II[0],
        eI = II[1],
        AI = GI(II.slice(4), 1)[0];
      return {
        found: !0,
        width: LI,
        height: eI,
        icon: Array.isArray(AI) ? {
          tag: "g",
          attributes: {
            class: "".concat(xL.cssPrefix, "-").concat(jL.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(xL.cssPrefix, "-").concat(jL.SECONDARY),
              fill: "currentColor",
              d: AI[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(xL.cssPrefix, "-").concat(jL.PRIMARY),
              fill: "currentColor",
              d: AI[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: AI
          }
        }
      }
    }
    var AA = {
      found: !1,
      width: 512,
      height: 512
    };

    function XA(II, LI) {
      var eI = LI;
      return "fa" === LI && null !== xL.styleDefault && (LI = ne()), new Promise((function(AI, XI) {
        if ("fa" === eI) {
          var aI = le(II) || {};
          II = aI.iconName || II, LI = aI.prefix || LI
        }
        if (II && LI && LA[LI] && LA[LI][II]) return AI(eA(LA[LI][II]));
        ! function(II, LI) {
          wL || xL.showMissingIcons || !II || console.error('Icon with name "'.concat(II, '" and prefix "').concat(LI, '" is missing.'))
        }(II, LI), AI(fI(fI({}, AA), {}, {
          icon: xL.showMissingIcons && II && Re("missingIconAbstract") || {}
        }))
      }))
    }
    var aA = function() {},
      KA = xL.measurePerformance && sI && sI.mark && sI.measure ? sI : {
        mark: aA,
        measure: aA
      },
      SA = 'FA "7.2.0"',
      fA = function(II) {
        KA.mark("".concat(SA, " ").concat(II, " ends")), KA.measure("".concat(SA, " ").concat(II), "".concat(SA, " ").concat(II, " begins"), "".concat(SA, " ").concat(II, " ends"))
      },
      GA = function(II) {
        return KA.mark("".concat(SA, " ").concat(II, " begins")),
          function() {
            return fA(II)
          }
      },
      uA = function() {};

    function yA(II) {
      return "string" === typeof(II.getAttribute ? II.getAttribute(JL) : null)
    }

    function TA(II) {
      return mI.createElementNS("http://www.w3.org/2000/svg", II)
    }

    function HA(II) {
      return mI.createElement(II)
    }

    function vA(II) {
      var LI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        eI = void 0 === LI ? "svg" === II.tag ? TA : HA : LI;
      if ("string" === typeof II) return mI.createTextNode(II);
      var AI = eI(II.tag);
      return Object.keys(II.attributes || []).forEach((function(LI) {
        AI.setAttribute(LI, II.attributes[LI])
      })), (II.children || []).forEach((function(II) {
        AI.appendChild(vA(II, {
          ceFn: eI
        }))
      })), AI
    }
    var cA = {
      replace: function(II) {
        var LI = II[0];
        if (LI.parentNode)
          if (II[1].forEach((function(II) {
              LI.parentNode.insertBefore(vA(II), LI)
            })), null === LI.getAttribute(JL) && xL.keepOriginalSource) {
            var eI = mI.createComment(function(II) {
              var LI = " ".concat(II.outerHTML, " ");
              return "".concat(LI, "Font Awesome fontawesome.com ")
            }(LI));
            LI.parentNode.replaceChild(eI, LI)
          } else LI.remove()
      },
      nest: function(II) {
        var LI = II[0],
          eI = II[1];
        if (~gL(LI).indexOf(xL.replacementClass)) return cA.replace(II);
        var AI = new RegExp("".concat(xL.cssPrefix, "-.*"));
        if (delete eI[0].attributes.id, eI[0].attributes.class) {
          var XI = eI[0].attributes.class.split(" ").reduce((function(II, LI) {
            return LI === xL.replacementClass || LI.match(AI) ? II.toSvg.push(LI) : II.toNode.push(LI), II
          }), {
            toNode: [],
            toSvg: []
          });
          eI[0].attributes.class = XI.toSvg.join(" "), 0 === XI.toNode.length ? LI.removeAttribute("class") : LI.setAttribute("class", XI.toNode.join(" "))
        }
        var aI = eI.map((function(II) {
          return fe(II)
        })).join("\n");
        LI.setAttribute(JL, ""), LI.innerHTML = aI
      }
    };

    function JA(II) {
      II()
    }

    function BA(II, LI) {
      var eI = "function" === typeof LI ? LI : uA;
      if (0 === II.length) eI();
      else {
        var AI = JA;
        "async" === xL.mutateApproach && (AI = wI.requestAnimationFrame || JA), AI((function() {
          var LI = !0 === xL.autoReplaceSvg ? cA.replace : cA[xL.autoReplaceSvg] || cA.replace,
            AI = GA("mutate");
          II.map(LI), AI(), eI()
        }))
      }
    }
    var hA = !1;

    function pA() {
      hA = !0
    }

    function zA() {
      hA = !1
    }
    var dA = null;

    function CA(II) {
      if (UI && xL.observeMutations) {
        var LI = II.treeCallback,
          eI = void 0 === LI ? uA : LI,
          AI = II.nodeCallback,
          XI = void 0 === AI ? uA : AI,
          aI = II.pseudoElementsCallback,
          KI = void 0 === aI ? uA : aI,
          SI = II.observeMutationsRoot,
          fI = void 0 === SI ? mI : SI;
        dA = new UI((function(II) {
          if (!hA) {
            var LI = ne();
            tL(II).forEach((function(II) {
              if ("childList" === II.type && II.addedNodes.length > 0 && !yA(II.addedNodes[0]) && (xL.searchPseudoElements && KI(II.target), eI(II.target)), "attributes" === II.type && II.target.parentNode && xL.searchPseudoElements && KI([II.target], !0), "attributes" === II.type && yA(II.target) && ~ZL.indexOf(II.attributeName))
                if ("class" === II.attributeName && function(II) {
                    var LI = II.getAttribute ? II.getAttribute(hL) : null,
                      eI = II.getAttribute ? II.getAttribute(pL) : null;
                    return LI && eI
                  }(II.target)) {
                  var AI = Ne(gL(II.target)),
                    aI = AI.prefix,
                    SI = AI.iconName;
                  II.target.setAttribute(hL, aI || LI), SI && II.target.setAttribute(pL, SI)
                } else(fI = II.target) && fI.classList && fI.classList.contains && fI.classList.contains(xL.replacementClass) && XI(II.target);
              var fI
            }))
          }
        })), WI && dA.observe(fI, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function wA(II) {
      var LI, eI, AI = II.getAttribute("data-prefix"),
        XI = II.getAttribute("data-icon"),
        aI = void 0 !== II.innerText ? II.innerText.trim() : "",
        KI = Ne(gL(II));
      return KI.prefix || (KI.prefix = ne()), AI && XI && (KI.prefix = AI, KI.iconName = XI), KI.iconName && KI.prefix || (KI.prefix && aI.length > 0 && (KI.iconName = (LI = KI.prefix, eI = II.innerText, (ze[LI] || {})[eI] || We(KI.prefix, ye(II.innerText)))), !KI.iconName && xL.autoFetchSvg && II.firstChild && II.firstChild.nodeType === Node.TEXT_NODE && (KI.iconName = II.firstChild.data)), KI
    }

    function mA(II) {
      var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        eI = wA(II),
        AI = eI.iconName,
        XI = eI.prefix,
        aI = eI.rest,
        KI = function(II) {
          return tL(II.attributes).reduce((function(II, LI) {
            return "class" !== II.name && "style" !== II.name && (II[LI.name] = LI.value), II
          }), {})
        }(II),
        SI = Ye("parseNodeAttributes", {}, II),
        GI = LI.styleParser ? function(II) {
          var LI = II.getAttribute("style"),
            eI = [];
          return LI && (eI = LI.split(";").reduce((function(II, LI) {
            var eI = LI.split(":"),
              AI = eI[0],
              XI = eI.slice(1);
            return AI && XI.length > 0 && (II[AI] = XI.join(":").trim()), II
          }), {})), eI
        }(II) : [];
      return fI({
        iconName: AI,
        prefix: XI,
        transform: RL,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: aI,
          styles: GI,
          attributes: KI
        }
      }, SI)
    }
    var UA = Xe.styles;

    function sA(II) {
      var LI = "nest" === xL.autoReplaceSvg ? mA(II, {
        styleParser: !1
      }) : mA(II);
      return ~LI.extra.classes.indexOf(ML) ? Re("generateLayersText", II, LI) : Re("generateSvgReplacementMutation", II, LI)
    }

    function WA(II) {
      var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!WI) return Promise.resolve();
      var eI = mI.documentElement.classList,
        AI = function(II) {
          return eI.add("".concat(zL, "-").concat(II))
        },
        XI = function(II) {
          return eI.remove("".concat(zL, "-").concat(II))
        },
        aI = xL.autoFetchSvg ? [].concat(uI(IL), uI(uL)) : nI.concat(Object.keys(UA));
      aI.includes("fa") || aI.push("fa");
      var KI = [".".concat(ML, ":not([").concat(JL, "])")].concat(aI.map((function(II) {
        return ".".concat(II, ":not([").concat(JL, "])")
      }))).join(", ");
      if (0 === KI.length) return Promise.resolve();
      var SI = [];
      try {
        SI = tL(II.querySelectorAll(KI))
      } catch (yI) {}
      if (!(SI.length > 0)) return Promise.resolve();
      AI("pending"), XI("complete");
      var fI = GA("onTree"),
        GI = SI.reduce((function(II, LI) {
          try {
            var eI = sA(LI);
            eI && II.push(eI)
          } catch (yI) {
            wL || "MissingIcon" === yI.name && console.error(yI)
          }
          return II
        }), []);
      return new Promise((function(II, eI) {
        Promise.all(GI).then((function(eI) {
          BA(eI, (function() {
            AI("active"), AI("complete"), XI("pending"), "function" === typeof LI && LI(), fI(), II()
          }))
        })).catch((function(II) {
          fI(), eI(II)
        }))
      }))
    }

    function FA(II) {
      var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      sA(II).then((function(II) {
        II && BA([II], LI)
      }))
    }
    var lA = function(II) {
        var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eI = LI.transform,
          AI = void 0 === eI ? RL : eI,
          XI = LI.symbol,
          aI = void 0 !== XI && XI,
          KI = LI.mask,
          SI = void 0 === KI ? null : KI,
          GI = LI.maskId,
          uI = void 0 === GI ? null : GI,
          yI = LI.classes,
          TI = void 0 === yI ? [] : yI,
          HI = LI.attributes,
          vI = void 0 === HI ? {} : HI,
          cI = LI.styles,
          JI = void 0 === cI ? {} : cI;
        if (II) {
          var BI = II.prefix,
            hI = II.iconName,
            pI = II.icon;
          return ke(fI({
            type: "icon"
          }, II), (function() {
            return re("beforeDOMElementCreation", {
              iconDefinition: II,
              params: LI
            }), oe({
              icons: {
                main: eA(pI),
                mask: SI ? eA(SI.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: BI,
              iconName: hI,
              transform: fI(fI({}, RL), AI),
              symbol: aI,
              maskId: uI,
              extra: {
                attributes: vI,
                styles: JI,
                classes: TI
              }
            })
          }))
        }
      },
      nA = {
        mixout: function() {
          return {
            icon: (II = lA, function(LI) {
              var eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                AI = (LI || {}).icon ? LI : qe(LI || {}),
                XI = eI.mask;
              return XI && (XI = (XI || {}).icon ? XI : qe(XI || {})), II(AI, fI(fI({}, eI), {}, {
                mask: XI
              }))
            })
          };
          var II
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(II) {
              return II.treeCallback = WA, II.nodeCallback = FA, II
            }
          }
        },
        provides: function(II) {
          II.i2svg = function(II) {
            var LI = II.node,
              eI = void 0 === LI ? mI : LI,
              AI = II.callback;
            return WA(eI, void 0 === AI ? function() {} : AI)
          }, II.generateSvgReplacementMutation = function(II, LI) {
            var eI = LI.iconName,
              AI = LI.prefix,
              XI = LI.transform,
              aI = LI.symbol,
              KI = LI.mask,
              SI = LI.maskId,
              fI = LI.extra;
            return new Promise((function(LI, uI) {
              Promise.all([XA(eI, AI), KI.iconName ? XA(KI.iconName, KI.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(KI) {
                var uI = GI(KI, 2),
                  yI = uI[0],
                  TI = uI[1];
                LI([II, oe({
                  icons: {
                    main: yI,
                    mask: TI
                  },
                  prefix: AI,
                  iconName: eI,
                  transform: XI,
                  symbol: aI,
                  maskId: SI,
                  extra: fI,
                  watchable: !0
                })])
              })).catch(uI)
            }))
          }, II.generateAbstractIcon = function(II) {
            var LI, eI = II.children,
              AI = II.attributes,
              XI = II.main,
              aI = II.transform,
              KI = bL(II.styles);
            return KI.length > 0 && (AI.style = KI), kL(aI) && (LI = Re("generateAbstractTransformGrouping", {
              main: XI,
              transform: aI,
              containerWidth: XI.width,
              iconWidth: XI.width
            })), eI.push(LI || XI.icon), {
              children: eI,
              attributes: AI
            }
          }
        }
      },
      DA = {
        mixout: function() {
          return {
            layer: function(II) {
              var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eI = LI.classes,
                AI = void 0 === eI ? [] : eI;
              return ke({
                type: "layer"
              }, (function() {
                re("beforeDOMElementCreation", {
                  assembler: II,
                  params: LI
                });
                var eI = [];
                return II((function(II) {
                  Array.isArray(II) ? II.map((function(II) {
                    eI = eI.concat(II.abstract)
                  })) : eI = eI.concat(II.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(xL.cssPrefix, "-layers")].concat(uI(AI)).join(" ")
                  },
                  children: eI
                }]
              }))
            }
          }
        }
      },
      OA = {
        mixout: function() {
          return {
            counter: function(II) {
              var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eI = LI.title,
                AI = void 0 === eI ? null : eI,
                XI = LI.classes,
                aI = void 0 === XI ? [] : XI,
                KI = LI.attributes,
                SI = void 0 === KI ? {} : KI,
                GI = LI.styles,
                yI = void 0 === GI ? {} : GI;
              return ke({
                type: "counter",
                content: II
              }, (function() {
                return re("beforeDOMElementCreation", {
                    content: II,
                    params: LI
                  }),
                  function(II) {
                    var LI = II.content,
                      eI = II.extra,
                      AI = fI(fI({}, eI.attributes), {}, {
                        class: eI.classes.join(" ")
                      }),
                      XI = bL(eI.styles);
                    XI.length > 0 && (AI.style = XI);
                    var aI = [];
                    return aI.push({
                      tag: "span",
                      attributes: AI,
                      children: [LI]
                    }), aI
                  }({
                    content: II.toString(),
                    title: AI,
                    extra: {
                      attributes: SI,
                      styles: yI,
                      classes: ["".concat(xL.cssPrefix, "-layers-counter")].concat(uI(aI))
                    }
                  })
              }))
            }
          }
        }
      },
      MA = {
        mixout: function() {
          return {
            text: function(II) {
              var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eI = LI.transform,
                AI = void 0 === eI ? RL : eI,
                XI = LI.classes,
                aI = void 0 === XI ? [] : XI,
                KI = LI.attributes,
                SI = void 0 === KI ? {} : KI,
                GI = LI.styles,
                yI = void 0 === GI ? {} : GI;
              return ke({
                type: "text",
                content: II
              }, (function() {
                return re("beforeDOMElementCreation", {
                  content: II,
                  params: LI
                }), IA({
                  content: II,
                  transform: fI(fI({}, RL), AI),
                  extra: {
                    attributes: SI,
                    styles: yI,
                    classes: ["".concat(xL.cssPrefix, "-layers-text")].concat(uI(aI))
                  }
                })
              }))
            }
          }
        },
        provides: function(II) {
          II.generateLayersText = function(II, LI) {
            var eI = LI.transform,
              AI = LI.extra,
              XI = null,
              aI = null;
            if (FI) {
              var KI = parseInt(getComputedStyle(II).fontSize, 10),
                SI = II.getBoundingClientRect();
              XI = SI.width / KI, aI = SI.height / KI
            }
            return Promise.resolve([II, IA({
              content: II.innerHTML,
              width: XI,
              height: aI,
              transform: eI,
              extra: AI,
              watchable: !0
            })])
          }
        }
      },
      NA = new RegExp('"', "ug"),
      ZA = [1105920, 1112319],
      jA = fI(fI(fI(fI({}, {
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
      QA = Object.keys(jA).reduce((function(II, LI) {
        return II[LI.toLowerCase()] = jA[LI], II
      }), {}),
      iA = Object.keys(QA).reduce((function(II, LI) {
        var eI = QA[LI];
        return II[LI] = eI[900] || uI(Object.entries(eI))[0][1], II
      }), {});

    function VA(II, LI) {
      var eI = "".concat("data-fa-pseudo-element-pending").concat(LI.replace(":", "-"));
      return new Promise((function(AI, XI) {
        if (null !== II.getAttribute(eI)) return AI();
        var aI = tL(II.children).filter((function(II) {
            return II.getAttribute(BL) === LI
          }))[0],
          KI = wI.getComputedStyle(II, LI),
          SI = KI.getPropertyValue("font-family"),
          GI = SI.match(NL),
          yI = KI.getPropertyValue("font-weight"),
          TI = KI.getPropertyValue("content");
        if (aI && !GI) return II.removeChild(aI), AI();
        if (GI && "none" !== TI && "" !== TI) {
          var HI = KI.getPropertyValue("content"),
            vI = function(II, LI) {
              var eI = II.replace(/^['"]|['"]$/g, "").toLowerCase(),
                AI = parseInt(LI),
                XI = isNaN(AI) ? "normal" : AI;
              return (QA[eI] || {})[XI] || iA[eI]
            }(SI, yI),
            cI = function(II) {
              return ye(uI(II.replace(NA, ""))[0] || "")
            }(HI),
            JI = GI[0].startsWith("FontAwesome"),
            BI = function(II) {
              var LI = II.getPropertyValue("font-feature-settings").includes("ss01"),
                eI = II.getPropertyValue("content").replace(NA, ""),
                AI = eI.codePointAt(0),
                XI = AI >= ZA[0] && AI <= ZA[1],
                aI = 2 === eI.length && eI[0] === eI[1];
              return XI || aI || LI
            }(KI),
            hI = We(vI, cI),
            pI = hI;
          if (JI) {
            var zI = function(II) {
              var LI = Ce[II],
                eI = We("fas", II);
              return LI || (eI ? {
                prefix: "fas",
                iconName: eI
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(cI);
            zI.iconName && zI.prefix && (hI = zI.iconName, vI = zI.prefix)
          }
          if (!hI || BI || aI && aI.getAttribute(hL) === vI && aI.getAttribute(pL) === pI) AI();
          else {
            II.setAttribute(eI, pI), aI && II.removeChild(aI);
            var dI = {
                iconName: null,
                prefix: null,
                transform: RL,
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
              CI = dI.extra;
            CI.attributes[BL] = LI, XA(hI, vI).then((function(XI) {
              var aI = oe(fI(fI({}, dI), {}, {
                  icons: {
                    main: XI,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: vI,
                  iconName: pI,
                  extra: CI,
                  watchable: !0
                })),
                KI = mI.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === LI ? II.insertBefore(KI, II.firstChild) : II.appendChild(KI), KI.outerHTML = aI.map((function(II) {
                return fe(II)
              })).join("\n"), II.removeAttribute(eI), AI()
            })).catch(XI)
          }
        } else AI()
      }))
    }

    function EA(II) {
      return Promise.all([VA(II, "::before"), VA(II, "::after")])
    }

    function xA(II) {
      return II.parentNode !== document.head && !~dL.indexOf(II.tagName.toUpperCase()) && !II.getAttribute(BL) && (!II.parentNode || "svg" !== II.parentNode.tagName)
    }
    var YA = function(II) {
        return !!II && CL.some((function(LI) {
          return II.includes(LI)
        }))
      },
      rA = function(II) {
        if (!II) return [];
        var LI = new Set,
          eI = II.split(/,(?![^()]*\))/).map((function(II) {
            return II.trim()
          }));
        eI = eI.flatMap((function(II) {
          return II.includes("(") ? II : II.split(",").map((function(II) {
            return II.trim()
          }))
        }));
        var AI, XI = aI(eI);
        try {
          for (XI.s(); !(AI = XI.n()).done;) {
            var KI = AI.value;
            if (YA(KI)) {
              var SI = CL.reduce((function(II, LI) {
                return II.replace(LI, "")
              }), KI);
              "" !== SI && "*" !== SI && LI.add(SI)
            }
          }
        } catch (fI) {
          XI.e(fI)
        } finally {
          XI.f()
        }
        return LI
      };

    function RA(II) {
      if (WI) {
        var LI;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) LI = II;
        else if (xL.searchPseudoElementsFullScan) LI = II.querySelectorAll("*");
        else {
          var eI, AI = new Set,
            XI = aI(document.styleSheets);
          try {
            for (XI.s(); !(eI = XI.n()).done;) {
              var KI = eI.value;
              try {
                var SI, fI = aI(KI.cssRules);
                try {
                  for (fI.s(); !(SI = fI.n()).done;) {
                    var GI, uI = SI.value,
                      yI = aI(rA(uI.selectorText));
                    try {
                      for (yI.s(); !(GI = yI.n()).done;) {
                        var TI = GI.value;
                        AI.add(TI)
                      }
                    } catch (vI) {
                      yI.e(vI)
                    } finally {
                      yI.f()
                    }
                  }
                } catch (vI) {
                  fI.e(vI)
                } finally {
                  fI.f()
                }
              } catch (cI) {
                xL.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(KI.href, " (").concat(cI.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (vI) {
            XI.e(vI)
          } finally {
            XI.f()
          }
          if (!AI.size) return;
          var HI = Array.from(AI).join(", ");
          try {
            LI = II.querySelectorAll(HI)
          } catch (JI) {}
        }
        return new Promise((function(II, eI) {
          var AI = tL(LI).filter(xA).map(EA),
            XI = GA("searchPseudoElements");
          pA(), Promise.all(AI).then((function() {
            XI(), zA(), II()
          })).catch((function() {
            XI(), zA(), eI()
          }))
        }))
      }
    }
    var qA = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(II) {
              return II.pseudoElementsCallback = RA, II
            }
          }
        },
        provides: function(II) {
          II.pseudoElements2svg = function(II) {
            var LI = II.node,
              eI = void 0 === LI ? mI : LI;
            xL.searchPseudoElements && RA(eI)
          }
        }
      },
      tA = !1,
      gA = function(II) {
        return II.toLowerCase().split(" ").reduce((function(II, LI) {
          var eI = LI.toLowerCase().split("-"),
            AI = eI[0],
            XI = eI.slice(1).join("-");
          if (AI && "h" === XI) return II.flipX = !0, II;
          if (AI && "v" === XI) return II.flipY = !0, II;
          if (XI = parseFloat(XI), isNaN(XI)) return II;
          switch (AI) {
            case "grow":
              II.size = II.size + XI;
              break;
            case "shrink":
              II.size = II.size - XI;
              break;
            case "left":
              II.x = II.x - XI;
              break;
            case "right":
              II.x = II.x + XI;
              break;
            case "up":
              II.y = II.y - XI;
              break;
            case "down":
              II.y = II.y + XI;
              break;
            case "rotate":
              II.rotate = II.rotate + XI
          }
          return II
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      PA = {
        mixout: function() {
          return {
            parse: {
              transform: function(II) {
                return gA(II)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(II, LI) {
              var eI = LI.getAttribute("data-fa-transform");
              return eI && (II.transform = gA(eI)), II
            }
          }
        },
        provides: function(II) {
          II.generateAbstractTransformGrouping = function(II) {
            var LI = II.main,
              eI = II.transform,
              AI = II.containerWidth,
              XI = II.iconWidth,
              aI = {
                transform: "translate(".concat(AI / 2, " 256)")
              },
              KI = "translate(".concat(32 * eI.x, ", ").concat(32 * eI.y, ") "),
              SI = "scale(".concat(eI.size / 16 * (eI.flipX ? -1 : 1), ", ").concat(eI.size / 16 * (eI.flipY ? -1 : 1), ") "),
              GI = "rotate(".concat(eI.rotate, " 0 0)"),
              uI = {
                outer: aI,
                inner: {
                  transform: "".concat(KI, " ").concat(SI, " ").concat(GI)
                },
                path: {
                  transform: "translate(".concat(XI / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: fI({}, uI.outer),
              children: [{
                tag: "g",
                attributes: fI({}, uI.inner),
                children: [{
                  tag: LI.icon.tag,
                  children: LI.icon.children,
                  attributes: fI(fI({}, LI.icon.attributes), uI.path)
                }]
              }]
            }
          }
        }
      },
      bA = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function kA(II) {
      var LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return II.attributes && (II.attributes.fill || LI) && (II.attributes.fill = "black"), II
    }
    var oA = {
        hooks: function() {
          return {
            parseNodeAttributes: function(II, LI) {
              var eI = LI.getAttribute("data-fa-mask"),
                AI = eI ? Ne(eI.split(" ").map((function(II) {
                  return II.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return AI.prefix || (AI.prefix = ne()), II.mask = AI, II.maskId = LI.getAttribute("data-fa-mask-id"), II
            }
          }
        },
        provides: function(II) {
          II.generateAbstractMask = function(II) {
            var LI, eI = II.children,
              AI = II.attributes,
              XI = II.main,
              aI = II.mask,
              KI = II.maskId,
              SI = II.transform,
              GI = XI.width,
              uI = XI.icon,
              yI = aI.width,
              TI = aI.icon,
              HI = function(II) {
                var LI = II.transform,
                  eI = II.containerWidth,
                  AI = II.iconWidth,
                  XI = {
                    transform: "translate(".concat(eI / 2, " 256)")
                  },
                  aI = "translate(".concat(32 * LI.x, ", ").concat(32 * LI.y, ") "),
                  KI = "scale(".concat(LI.size / 16 * (LI.flipX ? -1 : 1), ", ").concat(LI.size / 16 * (LI.flipY ? -1 : 1), ") "),
                  SI = "rotate(".concat(LI.rotate, " 0 0)");
                return {
                  outer: XI,
                  inner: {
                    transform: "".concat(aI, " ").concat(KI, " ").concat(SI)
                  },
                  path: {
                    transform: "translate(".concat(AI / 2 * -1, " -256)")
                  }
                }
              }({
                transform: SI,
                containerWidth: yI,
                iconWidth: GI
              }),
              vI = {
                tag: "rect",
                attributes: fI(fI({}, bA), {}, {
                  fill: "white"
                })
              },
              cI = uI.children ? {
                children: uI.children.map(kA)
              } : {},
              JI = {
                tag: "g",
                attributes: fI({}, HI.inner),
                children: [kA(fI({
                  tag: uI.tag,
                  attributes: fI(fI({}, uI.attributes), HI.path)
                }, cI))]
              },
              BI = {
                tag: "g",
                attributes: fI({}, HI.outer),
                children: [JI]
              },
              hI = "mask-".concat(KI || qL()),
              pI = "clip-".concat(KI || qL()),
              zI = {
                tag: "mask",
                attributes: fI(fI({}, bA), {}, {
                  id: hI,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [vI, BI]
              },
              dI = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: pI
                  },
                  children: (LI = TI, "g" === LI.tag ? LI.children : [LI])
                }, zI]
              };
            return eI.push(dI, {
              tag: "rect",
              attributes: fI({
                fill: "currentColor",
                "clip-path": "url(#".concat(pI, ")"),
                mask: "url(#".concat(hI, ")")
              }, bA)
            }), {
              children: eI,
              attributes: AI
            }
          }
        }
      },
      IX = {
        provides: function(II) {
          var LI = !1;
          wI.matchMedia && (LI = wI.matchMedia("(prefers-reduced-motion: reduce)").matches), II.missingIconAbstract = function() {
            var II = [],
              eI = {
                fill: "currentColor"
              },
              AI = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            II.push({
              tag: "path",
              attributes: fI(fI({}, eI), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var XI = fI(fI({}, AI), {}, {
                attributeName: "opacity"
              }),
              aI = {
                tag: "circle",
                attributes: fI(fI({}, eI), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return LI || aI.children.push({
              tag: "animate",
              attributes: fI(fI({}, AI), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: fI(fI({}, XI), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), II.push(aI), II.push({
              tag: "path",
              attributes: fI(fI({}, eI), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: LI ? [] : [{
                tag: "animate",
                attributes: fI(fI({}, XI), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), LI || II.push({
              tag: "path",
              attributes: fI(fI({}, eI), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: fI(fI({}, XI), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: II
            }
          }
        }
      };
    ! function(II, LI) {
      var eI = LI.mixoutsTo;
      ie = II, Ve = {}, Object.keys(Ee).forEach((function(II) {
        -1 === xe.indexOf(II) && delete Ee[II]
      })), ie.forEach((function(II) {
        var LI = II.mixout ? II.mixout() : {};
        if (Object.keys(LI).forEach((function(II) {
            "function" === typeof LI[II] && (eI[II] = LI[II]), "object" === TI(LI[II]) && Object.keys(LI[II]).forEach((function(AI) {
              eI[II] || (eI[II] = {}), eI[II][AI] = LI[II][AI]
            }))
          })), II.hooks) {
          var AI = II.hooks();
          Object.keys(AI).forEach((function(II) {
            Ve[II] || (Ve[II] = []), Ve[II].push(AI[II])
          }))
        }
        II.provides && II.provides(Ee)
      }))
    }([ee, nA, DA, OA, MA, qA, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              pA(), tA = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            CA(Ye("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            dA && dA.disconnect()
          },
          watch: function(II) {
            var LI = II.observeMutationsRoot;
            tA ? zA() : CA(Ye("mutationObserverCallbacks", {
              observeMutationsRoot: LI
            }))
          }
        }
      }
    }, PA, oA, IX, {
      hooks: function() {
        return {
          parseNodeAttributes: function(II, LI) {
            var eI = LI.getAttribute("data-fa-symbol"),
              AI = null !== eI && ("" === eI || eI);
            return II.symbol = AI, II
          }
        }
      }
    }], {
      mixoutsTo: Pe
    });
    var LX = Pe.noAuto,
      eX = Pe.config,
      AX = Pe.library,
      XX = Pe.dom,
      aX = Pe.parse,
      KX = Pe.findIconDefinition,
      SX = Pe.toHtml,
      fX = Pe.icon,
      GX = Pe.layer,
      uX = Pe.text,
      yX = Pe.counter
  },
  10335: II => {
    II.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);