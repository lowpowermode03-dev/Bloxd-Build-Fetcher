/*! For license information please see txy4so.fa-renderer.e43f532e.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10495: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      FontAwesomeIcon: () => qF
    });
    var EF = yF(10489),
      VF = yF(7971),
      UF = yF.n(VF),
      ZF = yF(70);

    function pF(FF, LF) {
      (null == LF || LF > FF.length) && (LF = FF.length);
      for (var yF = 0, EF = Array(LF); yF < LF; yF++) EF[yF] = FF[yF];
      return EF
    }

    function uF(FF, LF, yF) {
      return (LF = function(FF) {
        var LF = function(FF, LF) {
          if ("object" != typeof FF || !FF) return FF;
          var yF = FF[Symbol.toPrimitive];
          if (void 0 !== yF) {
            var EF = yF.call(FF, LF || "default");
            if ("object" != typeof EF) return EF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == typeof LF ? LF : LF + ""
      }(LF)) in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function HF(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function NF(FF) {
      for (var LF = 1; LF < arguments.length; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? HF(Object(yF), !0).forEach((function(LF) {
          uF(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : HF(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }

    function rF(FF, LF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, LF) {
        var yF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != yF) {
          var EF, VF, UF, ZF, pF = [],
            uF = !0,
            HF = !1;
          try {
            if (UF = (yF = yF.call(FF)).next, 0 === LF) {
              if (Object(yF) !== yF) return;
              uF = !1
            } else
              for (; !(uF = (EF = UF.call(yF)).done) && (pF.push(EF.value), pF.length !== LF); uF = !0);
          } catch (FF) {
            HF = !0, VF = FF
          } finally {
            try {
              if (!uF && null != yF.return && (ZF = yF.return(), Object(ZF) !== ZF)) return
            } finally {
              if (HF) throw VF
            }
          }
          return pF
        }
      }(FF, LF) || JF(FF, LF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return pF(FF)
      }(FF) || function(FF) {
        if ("undefined" != typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || JF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CF(FF) {
      return CF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, CF(FF)
    }

    function JF(FF, LF) {
      if (FF) {
        if ("string" == typeof FF) return pF(FF, LF);
        var yF = {}.toString.call(FF).slice(8, -1);
        return "Object" === yF && FF.constructor && (yF = FF.constructor.name), "Map" === yF || "Set" === yF ? Array.from(FF) : "Arguments" === yF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yF) ? pF(FF, LF) : void 0
      }
    }
    var GF;
    try {
      var eF = yF(10497);
      GF = eF.version
    } catch (fF) {
      GF = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function bF(FF) {
      var LF = FF.beat,
        yF = FF.fade,
        EF = FF.beatFade,
        VF = FF.bounce,
        UF = FF.shake,
        ZF = FF.flash,
        pF = FF.spin,
        HF = FF.spinPulse,
        NF = FF.spinReverse,
        AF = FF.pulse,
        CF = FF.fixedWidth,
        JF = FF.inverse,
        eF = FF.border,
        bF = FF.listItem,
        vF = FF.flip,
        QF = FF.size,
        MF = FF.rotation,
        wF = FF.pull,
        aF = FF.swapOpacity,
        RF = FF.rotateBy,
        qF = FF.widthAuto,
        gF = function(FF, LF) {
          for (var yF = rF(FF.split("-"), 2), EF = yF[0], VF = yF[1], UF = rF(LF.split("-"), 2), ZF = UF[0], pF = UF[1], uF = EF.split("."), HF = ZF.split("."), NF = 0; NF < Math.max(uF.length, HF.length); NF++) {
            var AF = uF[NF] || "0",
              CF = HF[NF] || "0",
              JF = parseInt(AF, 10),
              GF = parseInt(CF, 10);
            if (JF !== GF) return JF > GF
          }
          for (var eF = 0; eF < Math.max(uF.length, HF.length); eF++) {
            var bF = uF[eF] || "0",
              vF = HF[eF] || "0";
            if (bF !== vF && bF.length !== vF.length) return bF.length < vF.length
          }
          return !(VF && !pF)
        }(GF, "7.0.0"),
        fF = uF(uF(uF(uF(uF(uF({
          "fa-beat": LF,
          "fa-fade": yF,
          "fa-beat-fade": EF,
          "fa-bounce": VF,
          "fa-shake": UF,
          "fa-flash": ZF,
          "fa-spin": pF,
          "fa-spin-reverse": NF,
          "fa-spin-pulse": HF,
          "fa-pulse": AF,
          "fa-fw": CF,
          "fa-inverse": JF,
          "fa-border": eF,
          "fa-li": bF,
          "fa-flip": !0 === vF,
          "fa-flip-horizontal": "horizontal" === vF || "both" === vF,
          "fa-flip-vertical": "vertical" === vF || "both" === vF
        }, "fa-".concat(QF), "undefined" !== typeof QF && null !== QF), "fa-rotate-".concat(MF), "undefined" !== typeof MF && null !== MF && 0 !== MF), "fa-pull-".concat(wF), "undefined" !== typeof wF && null !== wF), "fa-swap-opacity", aF), "fa-rotate-by", gF && RF), "fa-width-auto", gF && qF);
      return Object.keys(fF).map((function(FF) {
        return fF[FF] ? FF : null
      })).filter((function(FF) {
        return FF
      }))
    }

    function vF(FF) {
      return LF = FF, (LF -= 0) === LF ? FF : (FF = FF.replace(/[\-_\s]+(.)?/g, (function(FF, LF) {
        return LF ? LF.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + FF.substr(1);
      var LF
    }
    var QF = ["style"];
    var MF = !1;
    try {
      MF = !0
    } catch (fF) {}

    function wF(FF) {
      return FF && "object" === CF(FF) && FF.prefix && FF.iconName && FF.icon ? FF : EF.parse.icon ? EF.parse.icon(FF) : null === FF ? null : FF && "object" === CF(FF) && FF.prefix && FF.iconName ? FF : Array.isArray(FF) && 2 === FF.length ? {
        prefix: FF[0],
        iconName: FF[1]
      } : "string" === typeof FF ? {
        prefix: "fas",
        iconName: FF
      } : void 0
    }

    function aF(FF, LF) {
      return Array.isArray(LF) && LF.length > 0 || !Array.isArray(LF) && LF ? uF({}, FF, LF) : {}
    }
    var RF = {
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
      qF = ZF.forwardRef((function(FF, LF) {
        var yF = NF(NF({}, RF), FF),
          VF = yF.icon,
          UF = yF.mask,
          ZF = yF.symbol,
          pF = yF.className,
          uF = yF.title,
          HF = yF.titleId,
          rF = yF.maskId,
          CF = wF(VF),
          JF = aF("classes", [].concat(AF(bF(yF)), AF((pF || "").split(" ")))),
          GF = aF("transform", "string" === typeof yF.transform ? EF.parse.transform(yF.transform) : yF.transform),
          eF = aF("mask", wF(UF)),
          vF = (0, EF.icon)(CF, NF(NF(NF(NF({}, JF), GF), eF), {}, {
            symbol: ZF,
            title: uF,
            titleId: HF,
            maskId: rF
          }));
        if (!vF) return function() {
          var FF;
          !MF && console && "function" === typeof console.error && (FF = console).error.apply(FF, arguments)
        }("Could not find icon", CF), null;
        var QF = vF.abstract,
          qF = {
            ref: LF
          };
        return Object.keys(yF).forEach((function(FF) {
          RF.hasOwnProperty(FF) || (qF[FF] = yF[FF])
        })), gF(QF[0], qF)
      }));
    qF.displayName = "FontAwesomeIcon", qF.propTypes = {
      beat: UF().bool,
      border: UF().bool,
      beatFade: UF().bool,
      bounce: UF().bool,
      className: UF().string,
      fade: UF().bool,
      flash: UF().bool,
      mask: UF().oneOfType([UF().object, UF().array, UF().string]),
      maskId: UF().string,
      fixedWidth: UF().bool,
      inverse: UF().bool,
      flip: UF().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: UF().oneOfType([UF().object, UF().array, UF().string]),
      listItem: UF().bool,
      pull: UF().oneOf(["right", "left"]),
      pulse: UF().bool,
      rotation: UF().oneOf([0, 90, 180, 270]),
      rotateBy: UF().bool,
      shake: UF().bool,
      size: UF().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: UF().bool,
      spinPulse: UF().bool,
      spinReverse: UF().bool,
      symbol: UF().oneOfType([UF().bool, UF().string]),
      title: UF().string,
      titleId: UF().string,
      transform: UF().oneOfType([UF().string, UF().object]),
      swapOpacity: UF().bool,
      widthAuto: UF().bool
    };
    var gF = function FF(LF, yF) {
      var EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof yF) return yF;
      var VF = (yF.children || []).map((function(yF) {
          return FF(LF, yF)
        })),
        UF = Object.keys(yF.attributes || {}).reduce((function(FF, LF) {
          var EF = yF.attributes[LF];
          switch (LF) {
            case "class":
              FF.attrs.className = EF, delete yF.attributes.class;
              break;
            case "style":
              FF.attrs.style = EF.split(";").map((function(FF) {
                return FF.trim()
              })).filter((function(FF) {
                return FF
              })).reduce((function(FF, LF) {
                var yF, EF = LF.indexOf(":"),
                  VF = vF(LF.slice(0, EF)),
                  UF = LF.slice(EF + 1).trim();
                return VF.startsWith("webkit") ? FF[(yF = VF, yF.charAt(0).toUpperCase() + yF.slice(1))] = UF : FF[VF] = UF, FF
              }), {});
              break;
            default:
              0 === LF.indexOf("aria-") || 0 === LF.indexOf("data-") ? FF.attrs[LF.toLowerCase()] = EF : FF.attrs[vF(LF)] = EF
          }
          return FF
        }), {
          attrs: {}
        }),
        ZF = EF.style,
        pF = void 0 === ZF ? {} : ZF,
        uF = function(FF, LF) {
          if (null == FF) return {};
          var yF, EF, VF = function(FF, LF) {
            if (null == FF) return {};
            var yF = {};
            for (var EF in FF)
              if ({}.hasOwnProperty.call(FF, EF)) {
                if (-1 !== LF.indexOf(EF)) continue;
                yF[EF] = FF[EF]
              } return yF
          }(FF, LF);
          if (Object.getOwnPropertySymbols) {
            var UF = Object.getOwnPropertySymbols(FF);
            for (EF = 0; EF < UF.length; EF++) yF = UF[EF], -1 === LF.indexOf(yF) && {}.propertyIsEnumerable.call(FF, yF) && (VF[yF] = FF[yF])
          }
          return VF
        }(EF, QF);
      return UF.attrs.style = NF(NF({}, UF.attrs.style), pF), LF.apply(void 0, [yF.tag, NF(NF({}, UF.attrs), uF)].concat(AF(VF)))
    }.bind(null, ZF.createElement)
  },
  7977: (FF, LF, yF) => {
    var EF = yF(7985);

    function VF() {}

    function UF() {}
    UF.resetWarningCache = VF, FF.exports = function() {
      function FF(FF, LF, yF, VF, UF, ZF) {
        if (ZF !== EF) {
          var pF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pF.name = "Invariant Violation", pF
        }
      }

      function LF() {
        return FF
      }
      FF.isRequired = FF;
      var yF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: LF,
        element: FF,
        elementType: FF,
        instanceOf: LF,
        node: FF,
        objectOf: LF,
        oneOf: LF,
        oneOfType: LF,
        shape: LF,
        exact: LF,
        checkPropTypes: UF,
        resetWarningCache: VF
      };
      return yF.PropTypes = yF, yF
    }
  },
  7971: (FF, LF, yF) => {
    FF.exports = yF(7977)()
  },
  7985: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10489: (FF, LF, yF) => {
    function EF(FF, LF) {
      (null == LF || LF > FF.length) && (LF = FF.length);
      for (var yF = 0, EF = Array(LF); yF < LF; yF++) EF[yF] = FF[yF];
      return EF
    }

    function VF(FF, LF) {
      for (var yF = 0; yF < LF.length; yF++) {
        var EF = LF[yF];
        EF.enumerable = EF.enumerable || !1, EF.configurable = !0, "value" in EF && (EF.writable = !0), Object.defineProperty(FF, rF(EF.key), EF)
      }
    }

    function UF(FF, LF) {
      var yF = "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
      if (!yF) {
        if (Array.isArray(FF) || (yF = CF(FF)) || LF && FF && "number" == typeof FF.length) {
          yF && (FF = yF);
          var EF = 0,
            VF = function() {};
          return {
            s: VF,
            n: function() {
              return EF >= FF.length ? {
                done: !0
              } : {
                done: !1,
                value: FF[EF++]
              }
            },
            e: function(FF) {
              throw FF
            },
            f: VF
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var UF, ZF = !0,
        pF = !1;
      return {
        s: function() {
          yF = yF.call(FF)
        },
        n: function() {
          var FF = yF.next();
          return ZF = FF.done, FF
        },
        e: function(FF) {
          pF = !0, UF = FF
        },
        f: function() {
          try {
            ZF || null == yF.return || yF.return()
          } finally {
            if (pF) throw UF
          }
        }
      }
    }

    function ZF(FF, LF, yF) {
      return (LF = rF(LF)) in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function pF(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function uF(FF) {
      for (var LF = 1; LF < arguments.length; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? pF(Object(yF), !0).forEach((function(LF) {
          ZF(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : pF(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }

    function HF(FF, LF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, LF) {
        var yF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != yF) {
          var EF, VF, UF, ZF, pF = [],
            uF = !0,
            HF = !1;
          try {
            if (UF = (yF = yF.call(FF)).next, 0 === LF) {
              if (Object(yF) !== yF) return;
              uF = !1
            } else
              for (; !(uF = (EF = UF.call(yF)).done) && (pF.push(EF.value), pF.length !== LF); uF = !0);
          } catch (FF) {
            HF = !0, VF = FF
          } finally {
            try {
              if (!uF && null != yF.return && (ZF = yF.return(), Object(ZF) !== ZF)) return
            } finally {
              if (HF) throw VF
            }
          }
          return pF
        }
      }(FF, LF) || CF(FF, LF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return EF(FF)
      }(FF) || function(FF) {
        if ("undefined" != typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || CF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rF(FF) {
      var LF = function(FF, LF) {
        if ("object" != typeof FF || !FF) return FF;
        var yF = FF[Symbol.toPrimitive];
        if (void 0 !== yF) {
          var EF = yF.call(FF, LF || "default");
          if ("object" != typeof EF) return EF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == typeof LF ? LF : LF + ""
    }

    function AF(FF) {
      return AF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, AF(FF)
    }

    function CF(FF, LF) {
      if (FF) {
        if ("string" == typeof FF) return EF(FF, LF);
        var yF = {}.toString.call(FF).slice(8, -1);
        return "Object" === yF && FF.constructor && (yF = FF.constructor.name), "Map" === yF || "Set" === yF ? Array.from(FF) : "Arguments" === yF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yF) ? EF(FF, LF) : void 0
      }
    }
    yF.r(LF), yF.d(LF, {
      api: () => xy,
      config: () => yV,
      counter: () => rV,
      dom: () => VV,
      findIconDefinition: () => ZV,
      icon: () => uV,
      layer: () => HV,
      library: () => EV,
      noAuto: () => LV,
      parse: () => UV,
      text: () => NV,
      toHtml: () => pV
    });
    var JF = function() {},
      GF = {},
      eF = {},
      bF = null,
      vF = {
        mark: JF,
        measure: JF
      };
    try {
      "undefined" !== typeof window && (GF = window), "undefined" !== typeof document && (eF = document), "undefined" !== typeof MutationObserver && (bF = MutationObserver), "undefined" !== typeof performance && (vF = performance)
    } catch (sF) {}
    var QF, MF, wF = (GF.navigator || {}).userAgent,
      aF = void 0 === wF ? "" : wF,
      RF = GF,
      qF = eF,
      gF = bF,
      fF = vF,
      tF = (RF.document, !!qF.documentElement && !!qF.head && "function" === typeof qF.addEventListener && "function" === typeof qF.createElement),
      XF = ~aF.indexOf("MSIE") || ~aF.indexOf("Trident/"),
      kF = {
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
      PF = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      nF = "classic",
      IF = "duotone",
      DF = "sharp",
      WF = "sharp-duotone",
      KF = "chisel",
      cF = "etch",
      mF = "graphite",
      hF = "jelly",
      zF = "jelly-duo",
      BF = "jelly-fill",
      oF = "notdog",
      sF = "notdog-duo",
      SF = "slab",
      lF = "slab-press",
      OF = "thumbprint",
      jF = "utility",
      YF = "utility-duo",
      xF = "utility-fill",
      TF = "whiteboard",
      iF = [nF, IF, DF, WF, KF, cF, mF, hF, zF, BF, oF, sF, SF, lF, OF, jF, YF, xF, TF],
      dF = (ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(QF = {}, nF, "Classic"), IF, "Duotone"), DF, "Sharp"), WF, "Sharp Duotone"), KF, "Chisel"), cF, "Etch"), mF, "Graphite"), hF, "Jelly"), zF, "Jelly Duo"), BF, "Jelly Fill"), ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(QF, oF, "Notdog"), sF, "Notdog Duo"), SF, "Slab"), lF, "Slab Press"), OF, "Thumbprint"), jF, "Utility"), YF, "Utility Duo"), xF, "Utility Fill"), TF, "Whiteboard"), new Map([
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
      FL = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      LL = {
        fak: "kit",
        "fa-kit": "kit"
      },
      yL = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      EL = (ZF(ZF({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      VL = {
        "kit-duotone": "fakd"
      },
      UL = "duotone-group",
      ZL = "swap-opacity",
      pL = "primary",
      uL = "secondary",
      HL = (ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(MF = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(ZF(MF, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), ZF(ZF({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      NL = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      rL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      AL = rL.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      CL = [].concat(NF(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", UL, ZL, pL, uL]).concat(rL.map((function(FF) {
        return "".concat(FF, "x")
      }))).concat(AL.map((function(FF) {
        return "w-".concat(FF)
      }))),
      JL = "___FONT_AWESOME___",
      GL = "svg-inline--fa",
      eL = "data-fa-i2svg",
      bL = "data-fa-pseudo-element",
      vL = "data-prefix",
      QL = "data-icon",
      ML = "fontawesome-i2svg",
      wL = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      aL = ["::before", "::after", ":before", ":after"],
      RL = function() {
        try {
          return !0
        } catch (FF) {
          return !1
        }
      }();

    function qL(FF) {
      return new Proxy(FF, {
        get: function(FF, LF) {
          return LF in FF ? FF[LF] : FF[nF]
        }
      })
    }
    var gL = uF({}, kF);
    gL[nF] = uF(uF(uF(uF({}, {
      "fa-duotone": "duotone"
    }), kF[nF]), LL), yL);
    var fL = qL(gL),
      tL = uF({}, {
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
    tL[nF] = uF(uF(uF(uF({}, {
      duotone: "fad"
    }), tL[nF]), EL), VL);
    var XL = qL(tL),
      kL = uF({}, HL);
    kL[nF] = uF(uF({}, kL[nF]), {
      fak: "fa-kit"
    });
    var PL = qL(kL),
      nL = uF({}, {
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
    nL[nF] = uF(uF({}, nL[nF]), {
      "fa-kit": "fak"
    });
    qL(nL);
    var IL = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      DL = "fa-layers-text",
      WL = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      KL = (qL(uF({}, {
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
      cL = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      mL = [].concat(NF(["kit"]), NF(CL)),
      hL = RF.FontAwesomeConfig || {};
    if (qF && "function" === typeof qF.querySelector) {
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
      ].forEach((function(FF) {
        var LF = HF(FF, 2),
          yF = LF[0],
          EF = LF[1],
          VF = function(FF) {
            return "" === FF || "false" !== FF && ("true" === FF || FF)
          }(function(FF) {
            var LF = qF.querySelector("script[" + FF + "]");
            if (LF) return LF.getAttribute(FF)
          }(yF));
        void 0 !== VF && null !== VF && (hL[EF] = VF)
      }))
    }
    var zL = {
      styleDefault: "solid",
      familyDefault: nF,
      cssPrefix: "fa",
      replacementClass: GL,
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
    hL.familyPrefix && (hL.cssPrefix = hL.familyPrefix);
    var BL = uF(uF({}, zL), hL);
    BL.autoReplaceSvg || (BL.observeMutations = !1);
    var oL = {};
    Object.keys(zL).forEach((function(FF) {
      Object.defineProperty(oL, FF, {
        enumerable: !0,
        set: function(LF) {
          BL[FF] = LF, sL.forEach((function(FF) {
            return FF(oL)
          }))
        },
        get: function() {
          return BL[FF]
        }
      })
    })), Object.defineProperty(oL, "familyPrefix", {
      enumerable: !0,
      set: function(FF) {
        BL.cssPrefix = FF, sL.forEach((function(FF) {
          return FF(oL)
        }))
      },
      get: function() {
        return BL.cssPrefix
      }
    }), RF.FontAwesomeConfig = oL;
    var sL = [];
    var SL = 16,
      lL = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function OL() {
      for (var FF = 12, LF = ""; FF-- > 0;) LF += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return LF
    }

    function jL(FF) {
      for (var LF = [], yF = (FF || []).length >>> 0; yF--;) LF[yF] = FF[yF];
      return LF
    }

    function YL(FF) {
      return FF.classList ? jL(FF.classList) : (FF.getAttribute("class") || "").split(" ").filter((function(FF) {
        return FF
      }))
    }

    function xL(FF) {
      return "".concat(FF).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function TL(FF) {
      return Object.keys(FF || {}).reduce((function(LF, yF) {
        return LF + "".concat(yF, ": ").concat(FF[yF].trim(), ";")
      }), "")
    }

    function iL(FF) {
      return FF.size !== lL.size || FF.x !== lL.x || FF.y !== lL.y || FF.rotate !== lL.rotate || FF.flipX || FF.flipY
    }

    function dL() {
      var FF = "fa",
        LF = GL,
        yF = oL.cssPrefix,
        EF = oL.replacementClass,
        VF = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (yF !== FF || EF !== LF) {
        var UF = new RegExp("\\.".concat(FF, "\\-"), "g"),
          ZF = new RegExp("\\--".concat(FF, "\\-"), "g"),
          pF = new RegExp("\\.".concat(LF), "g");
        VF = VF.replace(UF, ".".concat(yF, "-")).replace(ZF, "--".concat(yF, "-")).replace(pF, ".".concat(EF))
      }
      return VF
    }
    var Fy = !1;

    function Ly() {
      oL.autoAddCss && !Fy && (! function(FF) {
        if (FF && tF) {
          var LF = qF.createElement("style");
          LF.setAttribute("type", "text/css"), LF.innerHTML = FF;
          for (var yF = qF.head.childNodes, EF = null, VF = yF.length - 1; VF > -1; VF--) {
            var UF = yF[VF],
              ZF = (UF.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(ZF) > -1 && (EF = UF)
          }
          qF.head.insertBefore(LF, EF)
        }
      }(dL()), Fy = !0)
    }
    var yy = {
        mixout: function() {
          return {
            dom: {
              css: dL,
              insertCss: Ly
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Ly()
            },
            beforeI2svg: function() {
              Ly()
            }
          }
        }
      },
      Ey = RF || {};
    Ey[JL] || (Ey[JL] = {}), Ey[JL].styles || (Ey[JL].styles = {}), Ey[JL].hooks || (Ey[JL].hooks = {}), Ey[JL].shims || (Ey[JL].shims = []);
    var Vy = Ey[JL],
      Uy = [],
      Zy = function() {
        qF.removeEventListener("DOMContentLoaded", Zy), py = 1, Uy.map((function(FF) {
          return FF()
        }))
      },
      py = !1;

    function uy(FF) {
      var LF = FF.tag,
        yF = FF.attributes,
        EF = void 0 === yF ? {} : yF,
        VF = FF.children,
        UF = void 0 === VF ? [] : VF;
      return "string" === typeof FF ? xL(FF) : "<".concat(LF, " ").concat(function(FF) {
        return Object.keys(FF || {}).reduce((function(LF, yF) {
          return LF + "".concat(yF, '="').concat(xL(FF[yF]), '" ')
        }), "").trim()
      }(EF), ">").concat(UF.map(uy).join(""), "</").concat(LF, ">")
    }

    function Hy(FF, LF, yF) {
      if (FF && FF[LF] && FF[LF][yF]) return {
        prefix: LF,
        iconName: yF,
        icon: FF[LF][yF]
      }
    }
    tF && ((py = (qF.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(qF.readyState)) || qF.addEventListener("DOMContentLoaded", Zy));
    var Ny = function(FF, LF, yF, EF) {
      var VF, UF, ZF, pF = Object.keys(FF),
        uF = pF.length,
        HF = void 0 !== EF ? function(FF, LF) {
          return function(yF, EF, VF, UF) {
            return FF.call(LF, yF, EF, VF, UF)
          }
        }(LF, EF) : LF;
      for (void 0 === yF ? (VF = 1, ZF = FF[pF[0]]) : (VF = 0, ZF = yF); VF < uF; VF++) ZF = HF(ZF, FF[UF = pF[VF]], UF, FF);
      return ZF
    };

    function ry(FF) {
      return 1 !== NF(FF).length ? null : FF.codePointAt(0).toString(16)
    }

    function Ay(FF) {
      return Object.keys(FF).reduce((function(LF, yF) {
        var EF = FF[yF];
        return !!EF.icon ? LF[EF.iconName] = EF.icon : LF[yF] = EF, LF
      }), {})
    }

    function Cy(FF, LF) {
      var yF = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        EF = void 0 !== yF && yF,
        VF = Ay(LF);
      "function" !== typeof Vy.hooks.addPack || EF ? Vy.styles[FF] = uF(uF({}, Vy.styles[FF] || {}), VF) : Vy.hooks.addPack(FF, Ay(LF)), "fas" === FF && Cy("fa", LF)
    }
    var Jy = Vy.styles,
      Gy = Vy.shims,
      ey = Object.keys(PL),
      by = ey.reduce((function(FF, LF) {
        return FF[LF] = Object.keys(PL[LF]), FF
      }), {}),
      vy = null,
      Qy = {},
      My = {},
      wy = {},
      ay = {},
      Ry = {};

    function qy(FF, LF) {
      var yF, EF = LF.split("-"),
        VF = EF[0],
        UF = EF.slice(1).join("-");
      return VF !== FF || "" === UF || (yF = UF, ~mL.indexOf(yF)) ? null : UF
    }
    var gy, fy = function() {
      var FF = function(FF) {
        return Ny(Jy, (function(LF, yF, EF) {
          return LF[EF] = Ny(yF, FF, {}), LF
        }), {})
      };
      Qy = FF((function(FF, LF, yF) {
        (LF[3] && (FF[LF[3]] = yF), LF[2]) && LF[2].filter((function(FF) {
          return "number" === typeof FF
        })).forEach((function(LF) {
          FF[LF.toString(16)] = yF
        }));
        return FF
      })), My = FF((function(FF, LF, yF) {
        (FF[yF] = yF, LF[2]) && LF[2].filter((function(FF) {
          return "string" === typeof FF
        })).forEach((function(LF) {
          FF[LF] = yF
        }));
        return FF
      })), Ry = FF((function(FF, LF, yF) {
        var EF = LF[2];
        return FF[yF] = yF, EF.forEach((function(LF) {
          FF[LF] = yF
        })), FF
      }));
      var LF = "far" in Jy || oL.autoFetchSvg,
        yF = Ny(Gy, (function(FF, yF) {
          var EF = yF[0],
            VF = yF[1],
            UF = yF[2];
          return "far" !== VF || LF || (VF = "fas"), "string" === typeof EF && (FF.names[EF] = {
            prefix: VF,
            iconName: UF
          }), "number" === typeof EF && (FF.unicodes[EF.toString(16)] = {
            prefix: VF,
            iconName: UF
          }), FF
        }), {
          names: {},
          unicodes: {}
        });
      wy = yF.names, ay = yF.unicodes, vy = ny(oL.styleDefault, {
        family: oL.familyDefault
      })
    };

    function ty(FF, LF) {
      return (Qy[FF] || {})[LF]
    }

    function Xy(FF, LF) {
      return (Ry[FF] || {})[LF]
    }

    function ky(FF) {
      return wy[FF] || {
        prefix: null,
        iconName: null
      }
    }

    function Py() {
      return vy
    }
    gy = function(FF) {
      vy = ny(FF.styleDefault, {
        family: oL.familyDefault
      })
    }, sL.push(gy), fy();

    function ny(FF) {
      var LF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        yF = void 0 === LF ? nF : LF,
        EF = fL[yF][FF];
      if (yF === IF && !FF) return "fad";
      var VF = XL[yF][FF] || XL[yF][EF],
        UF = FF in Vy.styles ? FF : null;
      return VF || UF || null
    }

    function Iy(FF) {
      return FF.sort().filter((function(FF, LF, yF) {
        return yF.indexOf(FF) === LF
      }))
    }
    var Dy = NL.concat(FL);

    function Wy(FF) {
      var LF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        yF = void 0 !== LF && LF,
        EF = null,
        VF = Iy(FF.filter((function(FF) {
          return Dy.includes(FF)
        }))),
        UF = Iy(FF.filter((function(FF) {
          return !Dy.includes(FF)
        }))),
        ZF = HF(VF.filter((function(FF) {
          return EF = FF, !PF.includes(FF)
        })), 1)[0],
        pF = void 0 === ZF ? null : ZF,
        NF = function(FF) {
          var LF = nF,
            yF = ey.reduce((function(FF, LF) {
              return FF[LF] = "".concat(oL.cssPrefix, "-").concat(LF), FF
            }), {});
          return iF.forEach((function(EF) {
            (FF.includes(yF[EF]) || FF.some((function(FF) {
              return by[EF].includes(FF)
            }))) && (LF = EF)
          })), LF
        }(VF),
        rF = uF(uF({}, function(FF) {
          var LF = [],
            yF = null;
          return FF.forEach((function(FF) {
            var EF = qy(oL.cssPrefix, FF);
            EF ? yF = EF : FF && LF.push(FF)
          })), {
            iconName: yF,
            rest: LF
          }
        }(UF)), {}, {
          prefix: ny(pF, {
            family: NF
          })
        });
      return uF(uF(uF({}, rF), function(FF) {
        var LF = FF.values,
          yF = FF.family,
          EF = FF.canonical,
          VF = FF.givenPrefix,
          UF = void 0 === VF ? "" : VF,
          ZF = FF.styles,
          pF = void 0 === ZF ? {} : ZF,
          uF = FF.config,
          HF = void 0 === uF ? {} : uF,
          NF = yF === IF,
          rF = LF.includes("fa-duotone") || LF.includes("fad"),
          AF = "duotone" === HF.familyDefault,
          CF = "fad" === EF.prefix || "fa-duotone" === EF.prefix;
        !NF && (rF || AF || CF) && (EF.prefix = "fad");
        (LF.includes("fa-brands") || LF.includes("fab")) && (EF.prefix = "fab");
        if (!EF.prefix && Ky.includes(yF)) {
          if (Object.keys(pF).find((function(FF) {
              return cy.includes(FF)
            })) || HF.autoFetchSvg) {
            var JF = dF.get(yF).defaultShortPrefixId;
            EF.prefix = JF, EF.iconName = Xy(EF.prefix, EF.iconName) || EF.iconName
          }
        }
        "fa" !== EF.prefix && "fa" !== UF || (EF.prefix = Py() || "fas");
        return EF
      }({
        values: FF,
        family: NF,
        styles: Jy,
        config: oL,
        canonical: rF,
        givenPrefix: EF
      })), function(FF, LF, yF) {
        var EF = yF.prefix,
          VF = yF.iconName;
        if (FF || !EF || !VF) return {
          prefix: EF,
          iconName: VF
        };
        var UF = "fa" === LF ? ky(VF) : {},
          ZF = Xy(EF, VF);
        VF = UF.iconName || ZF || VF, "far" !== (EF = UF.prefix || EF) || Jy.far || !Jy.fas || oL.autoFetchSvg || (EF = "fas");
        return {
          prefix: EF,
          iconName: VF
        }
      }(yF, EF, rF))
    }
    var Ky = iF.filter((function(FF) {
        return FF !== nF || FF !== IF
      })),
      cy = Object.keys(HL).filter((function(FF) {
        return FF !== nF
      })).map((function(FF) {
        return Object.keys(HL[FF])
      })).flat();
    var my = function() {
        return function(FF, LF, yF) {
          return LF && VF(FF.prototype, LF), yF && VF(FF, yF), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), FF
        }((function FF() {
          ! function(FF, LF) {
            if (!(FF instanceof LF)) throw new TypeError("Cannot call a class as a function")
          }(this, FF), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var FF = this, LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
            var VF = yF.reduce(this._pullDefinitions, {});
            Object.keys(VF).forEach((function(LF) {
              FF.definitions[LF] = uF(uF({}, FF.definitions[LF] || {}), VF[LF]), Cy(LF, VF[LF]);
              var yF = PL[nF][LF];
              yF && Cy(yF, VF[LF]), fy()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(FF, LF) {
            var yF = LF.prefix && LF.iconName && LF.icon ? {
              0: LF
            } : LF;
            return Object.keys(yF).map((function(LF) {
              var EF = yF[LF],
                VF = EF.prefix,
                UF = EF.iconName,
                ZF = EF.icon,
                pF = ZF[2];
              FF[VF] || (FF[VF] = {}), pF.length > 0 && pF.forEach((function(LF) {
                "string" === typeof LF && (FF[VF][LF] = ZF)
              })), FF[VF][UF] = ZF
            })), FF
          }
        }])
      }(),
      hy = [],
      zy = {},
      By = {},
      oy = Object.keys(By);

    function sy(FF, LF) {
      for (var yF = arguments.length, EF = new Array(yF > 2 ? yF - 2 : 0), VF = 2; VF < yF; VF++) EF[VF - 2] = arguments[VF];
      return (zy[FF] || []).forEach((function(FF) {
        LF = FF.apply(null, [LF].concat(EF))
      })), LF
    }

    function Sy(FF) {
      for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
      (zy[FF] || []).forEach((function(FF) {
        FF.apply(null, yF)
      }))
    }

    function ly() {
      var FF = arguments[0],
        LF = Array.prototype.slice.call(arguments, 1);
      return By[FF] ? By[FF].apply(null, LF) : void 0
    }

    function Oy(FF) {
      "fa" === FF.prefix && (FF.prefix = "fas");
      var LF = FF.iconName,
        yF = FF.prefix || Py();
      if (LF) return LF = Xy(yF, LF) || LF, Hy(jy.definitions, yF, LF) || Hy(Vy.styles, yF, LF)
    }
    var jy = new my,
      Yy = {
        i2svg: function() {
          var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return tF ? (Sy("beforeI2svg", FF), ly("pseudoElements2svg", FF), ly("i2svg", FF)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var FF, LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            yF = LF.autoReplaceSvgRoot;
          !1 === oL.autoReplaceSvg && (oL.autoReplaceSvg = !0), oL.observeMutations = !0, FF = function() {
            Ty({
              autoReplaceSvgRoot: yF
            }), Sy("watch", LF)
          }, tF && (py ? setTimeout(FF, 0) : Uy.push(FF))
        }
      },
      xy = {
        noAuto: function() {
          oL.autoReplaceSvg = !1, oL.observeMutations = !1, Sy("noAuto")
        },
        config: oL,
        dom: Yy,
        parse: {
          icon: function(FF) {
            if (null === FF) return null;
            if ("object" === AF(FF) && FF.prefix && FF.iconName) return {
              prefix: FF.prefix,
              iconName: Xy(FF.prefix, FF.iconName) || FF.iconName
            };
            if (Array.isArray(FF) && 2 === FF.length) {
              var LF = 0 === FF[1].indexOf("fa-") ? FF[1].slice(3) : FF[1],
                yF = ny(FF[0]);
              return {
                prefix: yF,
                iconName: Xy(yF, LF) || LF
              }
            }
            if ("string" === typeof FF && (FF.indexOf("".concat(oL.cssPrefix, "-")) > -1 || FF.match(IL))) {
              var EF = Wy(FF.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: EF.prefix || Py(),
                iconName: Xy(EF.prefix, EF.iconName) || EF.iconName
              }
            }
            if ("string" === typeof FF) {
              var VF = Py();
              return {
                prefix: VF,
                iconName: Xy(VF, FF) || FF
              }
            }
          }
        },
        library: jy,
        findIconDefinition: Oy,
        toHtml: uy
      },
      Ty = function() {
        var FF = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          LF = void 0 === FF ? qF : FF;
        (Object.keys(Vy.styles).length > 0 || oL.autoFetchSvg) && tF && oL.autoReplaceSvg && xy.dom.i2svg({
          node: LF
        })
      };

    function iy(FF, LF) {
      return Object.defineProperty(FF, "abstract", {
        get: LF
      }), Object.defineProperty(FF, "html", {
        get: function() {
          return FF.abstract.map((function(FF) {
            return uy(FF)
          }))
        }
      }), Object.defineProperty(FF, "node", {
        get: function() {
          if (tF) {
            var LF = qF.createElement("div");
            return LF.innerHTML = FF.html, LF.children
          }
        }
      }), FF
    }

    function dy(FF) {
      var LF = FF.icons,
        yF = LF.main,
        EF = LF.mask,
        VF = FF.prefix,
        UF = FF.iconName,
        ZF = FF.transform,
        pF = FF.symbol,
        HF = FF.maskId,
        NF = FF.extra,
        rF = FF.watchable,
        AF = void 0 !== rF && rF,
        CF = EF.found ? EF : yF,
        JF = CF.width,
        GF = CF.height,
        eF = [oL.replacementClass, UF ? "".concat(oL.cssPrefix, "-").concat(UF) : ""].filter((function(FF) {
          return -1 === NF.classes.indexOf(FF)
        })).filter((function(FF) {
          return "" !== FF || !!FF
        })).concat(NF.classes).join(" "),
        bF = {
          children: [],
          attributes: uF(uF({}, NF.attributes), {}, {
            "data-prefix": VF,
            "data-icon": UF,
            class: eF,
            role: NF.attributes.role || "img",
            viewBox: "0 0 ".concat(JF, " ").concat(GF)
          })
        };
      (function(FF) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(LF) {
          return LF in FF
        }))
      })(NF.attributes) || NF.attributes["aria-hidden"] || (bF.attributes["aria-hidden"] = "true"), AF && (bF.attributes[eL] = "");
      var vF = uF(uF({}, bF), {}, {
          prefix: VF,
          iconName: UF,
          main: yF,
          mask: EF,
          maskId: HF,
          transform: ZF,
          symbol: pF,
          styles: uF({}, NF.styles)
        }),
        QF = EF.found && yF.found ? ly("generateAbstractMask", vF) || {
          children: [],
          attributes: {}
        } : ly("generateAbstractIcon", vF) || {
          children: [],
          attributes: {}
        },
        MF = QF.children,
        wF = QF.attributes;
      return vF.children = MF, vF.attributes = wF, pF ? function(FF) {
        var LF = FF.prefix,
          yF = FF.iconName,
          EF = FF.children,
          VF = FF.attributes,
          UF = FF.symbol,
          ZF = !0 === UF ? "".concat(LF, "-").concat(oL.cssPrefix, "-").concat(yF) : UF;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: uF(uF({}, VF), {}, {
              id: ZF
            }),
            children: EF
          }]
        }]
      }(vF) : function(FF) {
        var LF = FF.children,
          yF = FF.main,
          EF = FF.mask,
          VF = FF.attributes,
          UF = FF.styles,
          ZF = FF.transform;
        if (iL(ZF) && yF.found && !EF.found) {
          var pF = {
            x: yF.width / yF.height / 2,
            y: .5
          };
          VF.style = TL(uF(uF({}, UF), {}, {
            "transform-origin": "".concat(pF.x + ZF.x / 16, "em ").concat(pF.y + ZF.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: VF,
          children: LF
        }]
      }(vF)
    }

    function FE(FF) {
      var LF = FF.content,
        yF = FF.width,
        EF = FF.height,
        VF = FF.transform,
        UF = FF.extra,
        ZF = FF.watchable,
        pF = void 0 !== ZF && ZF,
        HF = uF(uF({}, UF.attributes), {}, {
          class: UF.classes.join(" ")
        });
      pF && (HF[eL] = "");
      var NF = uF({}, UF.styles);
      iL(VF) && (NF.transform = function(FF) {
        var LF = FF.transform,
          yF = FF.width,
          EF = void 0 === yF ? 16 : yF,
          VF = FF.height,
          UF = void 0 === VF ? 16 : VF,
          ZF = FF.startCentered,
          pF = void 0 !== ZF && ZF,
          uF = "";
        return uF += pF && XF ? "translate(".concat(LF.x / SL - EF / 2, "em, ").concat(LF.y / SL - UF / 2, "em) ") : pF ? "translate(calc(-50% + ".concat(LF.x / SL, "em), calc(-50% + ").concat(LF.y / SL, "em)) ") : "translate(".concat(LF.x / SL, "em, ").concat(LF.y / SL, "em) "), uF += "scale(".concat(LF.size / SL * (LF.flipX ? -1 : 1), ", ").concat(LF.size / SL * (LF.flipY ? -1 : 1), ") "), uF + "rotate(".concat(LF.rotate, "deg) ")
      }({
        transform: VF,
        startCentered: !0,
        width: yF,
        height: EF
      }), NF["-webkit-transform"] = NF.transform);
      var rF = TL(NF);
      rF.length > 0 && (HF.style = rF);
      var AF = [];
      return AF.push({
        tag: "span",
        attributes: HF,
        children: [LF]
      }), AF
    }
    var LE = Vy.styles;

    function yE(FF) {
      var LF = FF[0],
        yF = FF[1],
        EF = HF(FF.slice(4), 1)[0];
      return {
        found: !0,
        width: LF,
        height: yF,
        icon: Array.isArray(EF) ? {
          tag: "g",
          attributes: {
            class: "".concat(oL.cssPrefix, "-").concat(cL.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(oL.cssPrefix, "-").concat(cL.SECONDARY),
              fill: "currentColor",
              d: EF[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(oL.cssPrefix, "-").concat(cL.PRIMARY),
              fill: "currentColor",
              d: EF[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: EF
          }
        }
      }
    }
    var EE = {
      found: !1,
      width: 512,
      height: 512
    };

    function VE(FF, LF) {
      var yF = LF;
      return "fa" === LF && null !== oL.styleDefault && (LF = Py()), new Promise((function(EF, VF) {
        if ("fa" === yF) {
          var UF = ky(FF) || {};
          FF = UF.iconName || FF, LF = UF.prefix || LF
        }
        if (FF && LF && LE[LF] && LE[LF][FF]) return EF(yE(LE[LF][FF]));
        ! function(FF, LF) {
          RL || oL.showMissingIcons || !FF || console.error('Icon with name "'.concat(FF, '" and prefix "').concat(LF, '" is missing.'))
        }(FF, LF), EF(uF(uF({}, EE), {}, {
          icon: oL.showMissingIcons && FF && ly("missingIconAbstract") || {}
        }))
      }))
    }
    var UE = function() {},
      ZE = oL.measurePerformance && fF && fF.mark && fF.measure ? fF : {
        mark: UE,
        measure: UE
      },
      pE = 'FA "7.2.0"',
      uE = function(FF) {
        ZE.mark("".concat(pE, " ").concat(FF, " ends")), ZE.measure("".concat(pE, " ").concat(FF), "".concat(pE, " ").concat(FF, " begins"), "".concat(pE, " ").concat(FF, " ends"))
      },
      HE = function(FF) {
        return ZE.mark("".concat(pE, " ").concat(FF, " begins")),
          function() {
            return uE(FF)
          }
      },
      NE = function() {};

    function rE(FF) {
      return "string" === typeof(FF.getAttribute ? FF.getAttribute(eL) : null)
    }

    function AE(FF) {
      return qF.createElementNS("http://www.w3.org/2000/svg", FF)
    }

    function CE(FF) {
      return qF.createElement(FF)
    }

    function JE(FF) {
      var LF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        yF = void 0 === LF ? "svg" === FF.tag ? AE : CE : LF;
      if ("string" === typeof FF) return qF.createTextNode(FF);
      var EF = yF(FF.tag);
      return Object.keys(FF.attributes || []).forEach((function(LF) {
        EF.setAttribute(LF, FF.attributes[LF])
      })), (FF.children || []).forEach((function(FF) {
        EF.appendChild(JE(FF, {
          ceFn: yF
        }))
      })), EF
    }
    var GE = {
      replace: function(FF) {
        var LF = FF[0];
        if (LF.parentNode)
          if (FF[1].forEach((function(FF) {
              LF.parentNode.insertBefore(JE(FF), LF)
            })), null === LF.getAttribute(eL) && oL.keepOriginalSource) {
            var yF = qF.createComment(function(FF) {
              var LF = " ".concat(FF.outerHTML, " ");
              return "".concat(LF, "Font Awesome fontawesome.com ")
            }(LF));
            LF.parentNode.replaceChild(yF, LF)
          } else LF.remove()
      },
      nest: function(FF) {
        var LF = FF[0],
          yF = FF[1];
        if (~YL(LF).indexOf(oL.replacementClass)) return GE.replace(FF);
        var EF = new RegExp("".concat(oL.cssPrefix, "-.*"));
        if (delete yF[0].attributes.id, yF[0].attributes.class) {
          var VF = yF[0].attributes.class.split(" ").reduce((function(FF, LF) {
            return LF === oL.replacementClass || LF.match(EF) ? FF.toSvg.push(LF) : FF.toNode.push(LF), FF
          }), {
            toNode: [],
            toSvg: []
          });
          yF[0].attributes.class = VF.toSvg.join(" "), 0 === VF.toNode.length ? LF.removeAttribute("class") : LF.setAttribute("class", VF.toNode.join(" "))
        }
        var UF = yF.map((function(FF) {
          return uy(FF)
        })).join("\n");
        LF.setAttribute(eL, ""), LF.innerHTML = UF
      }
    };

    function eE(FF) {
      FF()
    }

    function bE(FF, LF) {
      var yF = "function" === typeof LF ? LF : NE;
      if (0 === FF.length) yF();
      else {
        var EF = eE;
        "async" === oL.mutateApproach && (EF = RF.requestAnimationFrame || eE), EF((function() {
          var LF = !0 === oL.autoReplaceSvg ? GE.replace : GE[oL.autoReplaceSvg] || GE.replace,
            EF = HE("mutate");
          FF.map(LF), EF(), yF()
        }))
      }
    }
    var vE = !1;

    function QE() {
      vE = !0
    }

    function ME() {
      vE = !1
    }
    var wE = null;

    function aE(FF) {
      if (gF && oL.observeMutations) {
        var LF = FF.treeCallback,
          yF = void 0 === LF ? NE : LF,
          EF = FF.nodeCallback,
          VF = void 0 === EF ? NE : EF,
          UF = FF.pseudoElementsCallback,
          ZF = void 0 === UF ? NE : UF,
          pF = FF.observeMutationsRoot,
          uF = void 0 === pF ? qF : pF;
        wE = new gF((function(FF) {
          if (!vE) {
            var LF = Py();
            jL(FF).forEach((function(FF) {
              if ("childList" === FF.type && FF.addedNodes.length > 0 && !rE(FF.addedNodes[0]) && (oL.searchPseudoElements && ZF(FF.target), yF(FF.target)), "attributes" === FF.type && FF.target.parentNode && oL.searchPseudoElements && ZF([FF.target], !0), "attributes" === FF.type && rE(FF.target) && ~KL.indexOf(FF.attributeName))
                if ("class" === FF.attributeName && function(FF) {
                    var LF = FF.getAttribute ? FF.getAttribute(vL) : null,
                      yF = FF.getAttribute ? FF.getAttribute(QL) : null;
                    return LF && yF
                  }(FF.target)) {
                  var EF = Wy(YL(FF.target)),
                    UF = EF.prefix,
                    pF = EF.iconName;
                  FF.target.setAttribute(vL, UF || LF), pF && FF.target.setAttribute(QL, pF)
                } else(uF = FF.target) && uF.classList && uF.classList.contains && uF.classList.contains(oL.replacementClass) && VF(FF.target);
              var uF
            }))
          }
        })), tF && wE.observe(uF, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function RE(FF) {
      var LF, yF, EF = FF.getAttribute("data-prefix"),
        VF = FF.getAttribute("data-icon"),
        UF = void 0 !== FF.innerText ? FF.innerText.trim() : "",
        ZF = Wy(YL(FF));
      return ZF.prefix || (ZF.prefix = Py()), EF && VF && (ZF.prefix = EF, ZF.iconName = VF), ZF.iconName && ZF.prefix || (ZF.prefix && UF.length > 0 && (ZF.iconName = (LF = ZF.prefix, yF = FF.innerText, (My[LF] || {})[yF] || ty(ZF.prefix, ry(FF.innerText)))), !ZF.iconName && oL.autoFetchSvg && FF.firstChild && FF.firstChild.nodeType === Node.TEXT_NODE && (ZF.iconName = FF.firstChild.data)), ZF
    }

    function qE(FF) {
      var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        yF = RE(FF),
        EF = yF.iconName,
        VF = yF.prefix,
        UF = yF.rest,
        ZF = function(FF) {
          return jL(FF.attributes).reduce((function(FF, LF) {
            return "class" !== FF.name && "style" !== FF.name && (FF[LF.name] = LF.value), FF
          }), {})
        }(FF),
        pF = sy("parseNodeAttributes", {}, FF),
        HF = LF.styleParser ? function(FF) {
          var LF = FF.getAttribute("style"),
            yF = [];
          return LF && (yF = LF.split(";").reduce((function(FF, LF) {
            var yF = LF.split(":"),
              EF = yF[0],
              VF = yF.slice(1);
            return EF && VF.length > 0 && (FF[EF] = VF.join(":").trim()), FF
          }), {})), yF
        }(FF) : [];
      return uF({
        iconName: EF,
        prefix: VF,
        transform: lL,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: UF,
          styles: HF,
          attributes: ZF
        }
      }, pF)
    }
    var gE = Vy.styles;

    function fE(FF) {
      var LF = "nest" === oL.autoReplaceSvg ? qE(FF, {
        styleParser: !1
      }) : qE(FF);
      return ~LF.extra.classes.indexOf(DL) ? ly("generateLayersText", FF, LF) : ly("generateSvgReplacementMutation", FF, LF)
    }

    function tE(FF) {
      var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!tF) return Promise.resolve();
      var yF = qF.documentElement.classList,
        EF = function(FF) {
          return yF.add("".concat(ML, "-").concat(FF))
        },
        VF = function(FF) {
          return yF.remove("".concat(ML, "-").concat(FF))
        },
        UF = oL.autoFetchSvg ? [].concat(NF(FL), NF(NL)) : PF.concat(Object.keys(gE));
      UF.includes("fa") || UF.push("fa");
      var ZF = [".".concat(DL, ":not([").concat(eL, "])")].concat(UF.map((function(FF) {
        return ".".concat(FF, ":not([").concat(eL, "])")
      }))).join(", ");
      if (0 === ZF.length) return Promise.resolve();
      var pF = [];
      try {
        pF = jL(FF.querySelectorAll(ZF))
      } catch (rF) {}
      if (!(pF.length > 0)) return Promise.resolve();
      EF("pending"), VF("complete");
      var uF = HE("onTree"),
        HF = pF.reduce((function(FF, LF) {
          try {
            var yF = fE(LF);
            yF && FF.push(yF)
          } catch (rF) {
            RL || "MissingIcon" === rF.name && console.error(rF)
          }
          return FF
        }), []);
      return new Promise((function(FF, yF) {
        Promise.all(HF).then((function(yF) {
          bE(yF, (function() {
            EF("active"), EF("complete"), VF("pending"), "function" === typeof LF && LF(), uF(), FF()
          }))
        })).catch((function(FF) {
          uF(), yF(FF)
        }))
      }))
    }

    function XE(FF) {
      var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      fE(FF).then((function(FF) {
        FF && bE([FF], LF)
      }))
    }
    var kE = function(FF) {
        var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          yF = LF.transform,
          EF = void 0 === yF ? lL : yF,
          VF = LF.symbol,
          UF = void 0 !== VF && VF,
          ZF = LF.mask,
          pF = void 0 === ZF ? null : ZF,
          HF = LF.maskId,
          NF = void 0 === HF ? null : HF,
          rF = LF.classes,
          AF = void 0 === rF ? [] : rF,
          CF = LF.attributes,
          JF = void 0 === CF ? {} : CF,
          GF = LF.styles,
          eF = void 0 === GF ? {} : GF;
        if (FF) {
          var bF = FF.prefix,
            vF = FF.iconName,
            QF = FF.icon;
          return iy(uF({
            type: "icon"
          }, FF), (function() {
            return Sy("beforeDOMElementCreation", {
              iconDefinition: FF,
              params: LF
            }), dy({
              icons: {
                main: yE(QF),
                mask: pF ? yE(pF.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: bF,
              iconName: vF,
              transform: uF(uF({}, lL), EF),
              symbol: UF,
              maskId: NF,
              extra: {
                attributes: JF,
                styles: eF,
                classes: AF
              }
            })
          }))
        }
      },
      PE = {
        mixout: function() {
          return {
            icon: (FF = kE, function(LF) {
              var yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                EF = (LF || {}).icon ? LF : Oy(LF || {}),
                VF = yF.mask;
              return VF && (VF = (VF || {}).icon ? VF : Oy(VF || {})), FF(EF, uF(uF({}, yF), {}, {
                mask: VF
              }))
            })
          };
          var FF
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(FF) {
              return FF.treeCallback = tE, FF.nodeCallback = XE, FF
            }
          }
        },
        provides: function(FF) {
          FF.i2svg = function(FF) {
            var LF = FF.node,
              yF = void 0 === LF ? qF : LF,
              EF = FF.callback;
            return tE(yF, void 0 === EF ? function() {} : EF)
          }, FF.generateSvgReplacementMutation = function(FF, LF) {
            var yF = LF.iconName,
              EF = LF.prefix,
              VF = LF.transform,
              UF = LF.symbol,
              ZF = LF.mask,
              pF = LF.maskId,
              uF = LF.extra;
            return new Promise((function(LF, NF) {
              Promise.all([VE(yF, EF), ZF.iconName ? VE(ZF.iconName, ZF.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(ZF) {
                var NF = HF(ZF, 2),
                  rF = NF[0],
                  AF = NF[1];
                LF([FF, dy({
                  icons: {
                    main: rF,
                    mask: AF
                  },
                  prefix: EF,
                  iconName: yF,
                  transform: VF,
                  symbol: UF,
                  maskId: pF,
                  extra: uF,
                  watchable: !0
                })])
              })).catch(NF)
            }))
          }, FF.generateAbstractIcon = function(FF) {
            var LF, yF = FF.children,
              EF = FF.attributes,
              VF = FF.main,
              UF = FF.transform,
              ZF = TL(FF.styles);
            return ZF.length > 0 && (EF.style = ZF), iL(UF) && (LF = ly("generateAbstractTransformGrouping", {
              main: VF,
              transform: UF,
              containerWidth: VF.width,
              iconWidth: VF.width
            })), yF.push(LF || VF.icon), {
              children: yF,
              attributes: EF
            }
          }
        }
      },
      nE = {
        mixout: function() {
          return {
            layer: function(FF) {
              var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                yF = LF.classes,
                EF = void 0 === yF ? [] : yF;
              return iy({
                type: "layer"
              }, (function() {
                Sy("beforeDOMElementCreation", {
                  assembler: FF,
                  params: LF
                });
                var yF = [];
                return FF((function(FF) {
                  Array.isArray(FF) ? FF.map((function(FF) {
                    yF = yF.concat(FF.abstract)
                  })) : yF = yF.concat(FF.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(oL.cssPrefix, "-layers")].concat(NF(EF)).join(" ")
                  },
                  children: yF
                }]
              }))
            }
          }
        }
      },
      IE = {
        mixout: function() {
          return {
            counter: function(FF) {
              var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                yF = LF.title,
                EF = void 0 === yF ? null : yF,
                VF = LF.classes,
                UF = void 0 === VF ? [] : VF,
                ZF = LF.attributes,
                pF = void 0 === ZF ? {} : ZF,
                HF = LF.styles,
                rF = void 0 === HF ? {} : HF;
              return iy({
                type: "counter",
                content: FF
              }, (function() {
                return Sy("beforeDOMElementCreation", {
                    content: FF,
                    params: LF
                  }),
                  function(FF) {
                    var LF = FF.content,
                      yF = FF.extra,
                      EF = uF(uF({}, yF.attributes), {}, {
                        class: yF.classes.join(" ")
                      }),
                      VF = TL(yF.styles);
                    VF.length > 0 && (EF.style = VF);
                    var UF = [];
                    return UF.push({
                      tag: "span",
                      attributes: EF,
                      children: [LF]
                    }), UF
                  }({
                    content: FF.toString(),
                    title: EF,
                    extra: {
                      attributes: pF,
                      styles: rF,
                      classes: ["".concat(oL.cssPrefix, "-layers-counter")].concat(NF(UF))
                    }
                  })
              }))
            }
          }
        }
      },
      DE = {
        mixout: function() {
          return {
            text: function(FF) {
              var LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                yF = LF.transform,
                EF = void 0 === yF ? lL : yF,
                VF = LF.classes,
                UF = void 0 === VF ? [] : VF,
                ZF = LF.attributes,
                pF = void 0 === ZF ? {} : ZF,
                HF = LF.styles,
                rF = void 0 === HF ? {} : HF;
              return iy({
                type: "text",
                content: FF
              }, (function() {
                return Sy("beforeDOMElementCreation", {
                  content: FF,
                  params: LF
                }), FE({
                  content: FF,
                  transform: uF(uF({}, lL), EF),
                  extra: {
                    attributes: pF,
                    styles: rF,
                    classes: ["".concat(oL.cssPrefix, "-layers-text")].concat(NF(UF))
                  }
                })
              }))
            }
          }
        },
        provides: function(FF) {
          FF.generateLayersText = function(FF, LF) {
            var yF = LF.transform,
              EF = LF.extra,
              VF = null,
              UF = null;
            if (XF) {
              var ZF = parseInt(getComputedStyle(FF).fontSize, 10),
                pF = FF.getBoundingClientRect();
              VF = pF.width / ZF, UF = pF.height / ZF
            }
            return Promise.resolve([FF, FE({
              content: FF.innerHTML,
              width: VF,
              height: UF,
              transform: yF,
              extra: EF,
              watchable: !0
            })])
          }
        }
      },
      WE = new RegExp('"', "ug"),
      KE = [1105920, 1112319],
      cE = uF(uF(uF(uF({}, {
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
      mE = Object.keys(cE).reduce((function(FF, LF) {
        return FF[LF.toLowerCase()] = cE[LF], FF
      }), {}),
      hE = Object.keys(mE).reduce((function(FF, LF) {
        var yF = mE[LF];
        return FF[LF] = yF[900] || NF(Object.entries(yF))[0][1], FF
      }), {});

    function zE(FF, LF) {
      var yF = "".concat("data-fa-pseudo-element-pending").concat(LF.replace(":", "-"));
      return new Promise((function(EF, VF) {
        if (null !== FF.getAttribute(yF)) return EF();
        var UF = jL(FF.children).filter((function(FF) {
            return FF.getAttribute(bL) === LF
          }))[0],
          ZF = RF.getComputedStyle(FF, LF),
          pF = ZF.getPropertyValue("font-family"),
          HF = pF.match(WL),
          rF = ZF.getPropertyValue("font-weight"),
          AF = ZF.getPropertyValue("content");
        if (UF && !HF) return FF.removeChild(UF), EF();
        if (HF && "none" !== AF && "" !== AF) {
          var CF = ZF.getPropertyValue("content"),
            JF = function(FF, LF) {
              var yF = FF.replace(/^['"]|['"]$/g, "").toLowerCase(),
                EF = parseInt(LF),
                VF = isNaN(EF) ? "normal" : EF;
              return (mE[yF] || {})[VF] || hE[yF]
            }(pF, rF),
            GF = function(FF) {
              return ry(NF(FF.replace(WE, ""))[0] || "")
            }(CF),
            eF = HF[0].startsWith("FontAwesome"),
            bF = function(FF) {
              var LF = FF.getPropertyValue("font-feature-settings").includes("ss01"),
                yF = FF.getPropertyValue("content").replace(WE, ""),
                EF = yF.codePointAt(0),
                VF = EF >= KE[0] && EF <= KE[1],
                UF = 2 === yF.length && yF[0] === yF[1];
              return VF || UF || LF
            }(ZF),
            vF = ty(JF, GF),
            QF = vF;
          if (eF) {
            var MF = function(FF) {
              var LF = ay[FF],
                yF = ty("fas", FF);
              return LF || (yF ? {
                prefix: "fas",
                iconName: yF
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(GF);
            MF.iconName && MF.prefix && (vF = MF.iconName, JF = MF.prefix)
          }
          if (!vF || bF || UF && UF.getAttribute(vL) === JF && UF.getAttribute(QL) === QF) EF();
          else {
            FF.setAttribute(yF, QF), UF && FF.removeChild(UF);
            var wF = {
                iconName: null,
                prefix: null,
                transform: lL,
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
              aF = wF.extra;
            aF.attributes[bL] = LF, VE(vF, JF).then((function(VF) {
              var UF = dy(uF(uF({}, wF), {}, {
                  icons: {
                    main: VF,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: JF,
                  iconName: QF,
                  extra: aF,
                  watchable: !0
                })),
                ZF = qF.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === LF ? FF.insertBefore(ZF, FF.firstChild) : FF.appendChild(ZF), ZF.outerHTML = UF.map((function(FF) {
                return uy(FF)
              })).join("\n"), FF.removeAttribute(yF), EF()
            })).catch(VF)
          }
        } else EF()
      }))
    }

    function BE(FF) {
      return Promise.all([zE(FF, "::before"), zE(FF, "::after")])
    }

    function oE(FF) {
      return FF.parentNode !== document.head && !~wL.indexOf(FF.tagName.toUpperCase()) && !FF.getAttribute(bL) && (!FF.parentNode || "svg" !== FF.parentNode.tagName)
    }
    var sE = function(FF) {
        return !!FF && aL.some((function(LF) {
          return FF.includes(LF)
        }))
      },
      SE = function(FF) {
        if (!FF) return [];
        var LF = new Set,
          yF = FF.split(/,(?![^()]*\))/).map((function(FF) {
            return FF.trim()
          }));
        yF = yF.flatMap((function(FF) {
          return FF.includes("(") ? FF : FF.split(",").map((function(FF) {
            return FF.trim()
          }))
        }));
        var EF, VF = UF(yF);
        try {
          for (VF.s(); !(EF = VF.n()).done;) {
            var ZF = EF.value;
            if (sE(ZF)) {
              var pF = aL.reduce((function(FF, LF) {
                return FF.replace(LF, "")
              }), ZF);
              "" !== pF && "*" !== pF && LF.add(pF)
            }
          }
        } catch (uF) {
          VF.e(uF)
        } finally {
          VF.f()
        }
        return LF
      };

    function lE(FF) {
      if (tF) {
        var LF;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) LF = FF;
        else if (oL.searchPseudoElementsFullScan) LF = FF.querySelectorAll("*");
        else {
          var yF, EF = new Set,
            VF = UF(document.styleSheets);
          try {
            for (VF.s(); !(yF = VF.n()).done;) {
              var ZF = yF.value;
              try {
                var pF, uF = UF(ZF.cssRules);
                try {
                  for (uF.s(); !(pF = uF.n()).done;) {
                    var HF, NF = pF.value,
                      rF = UF(SE(NF.selectorText));
                    try {
                      for (rF.s(); !(HF = rF.n()).done;) {
                        var AF = HF.value;
                        EF.add(AF)
                      }
                    } catch (JF) {
                      rF.e(JF)
                    } finally {
                      rF.f()
                    }
                  }
                } catch (JF) {
                  uF.e(JF)
                } finally {
                  uF.f()
                }
              } catch (GF) {
                oL.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(ZF.href, " (").concat(GF.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (JF) {
            VF.e(JF)
          } finally {
            VF.f()
          }
          if (!EF.size) return;
          var CF = Array.from(EF).join(", ");
          try {
            LF = FF.querySelectorAll(CF)
          } catch (eF) {}
        }
        return new Promise((function(FF, yF) {
          var EF = jL(LF).filter(oE).map(BE),
            VF = HE("searchPseudoElements");
          QE(), Promise.all(EF).then((function() {
            VF(), ME(), FF()
          })).catch((function() {
            VF(), ME(), yF()
          }))
        }))
      }
    }
    var OE = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(FF) {
              return FF.pseudoElementsCallback = lE, FF
            }
          }
        },
        provides: function(FF) {
          FF.pseudoElements2svg = function(FF) {
            var LF = FF.node,
              yF = void 0 === LF ? qF : LF;
            oL.searchPseudoElements && lE(yF)
          }
        }
      },
      jE = !1,
      YE = function(FF) {
        return FF.toLowerCase().split(" ").reduce((function(FF, LF) {
          var yF = LF.toLowerCase().split("-"),
            EF = yF[0],
            VF = yF.slice(1).join("-");
          if (EF && "h" === VF) return FF.flipX = !0, FF;
          if (EF && "v" === VF) return FF.flipY = !0, FF;
          if (VF = parseFloat(VF), isNaN(VF)) return FF;
          switch (EF) {
            case "grow":
              FF.size = FF.size + VF;
              break;
            case "shrink":
              FF.size = FF.size - VF;
              break;
            case "left":
              FF.x = FF.x - VF;
              break;
            case "right":
              FF.x = FF.x + VF;
              break;
            case "up":
              FF.y = FF.y - VF;
              break;
            case "down":
              FF.y = FF.y + VF;
              break;
            case "rotate":
              FF.rotate = FF.rotate + VF
          }
          return FF
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      xE = {
        mixout: function() {
          return {
            parse: {
              transform: function(FF) {
                return YE(FF)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(FF, LF) {
              var yF = LF.getAttribute("data-fa-transform");
              return yF && (FF.transform = YE(yF)), FF
            }
          }
        },
        provides: function(FF) {
          FF.generateAbstractTransformGrouping = function(FF) {
            var LF = FF.main,
              yF = FF.transform,
              EF = FF.containerWidth,
              VF = FF.iconWidth,
              UF = {
                transform: "translate(".concat(EF / 2, " 256)")
              },
              ZF = "translate(".concat(32 * yF.x, ", ").concat(32 * yF.y, ") "),
              pF = "scale(".concat(yF.size / 16 * (yF.flipX ? -1 : 1), ", ").concat(yF.size / 16 * (yF.flipY ? -1 : 1), ") "),
              HF = "rotate(".concat(yF.rotate, " 0 0)"),
              NF = {
                outer: UF,
                inner: {
                  transform: "".concat(ZF, " ").concat(pF, " ").concat(HF)
                },
                path: {
                  transform: "translate(".concat(VF / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: uF({}, NF.outer),
              children: [{
                tag: "g",
                attributes: uF({}, NF.inner),
                children: [{
                  tag: LF.icon.tag,
                  children: LF.icon.children,
                  attributes: uF(uF({}, LF.icon.attributes), NF.path)
                }]
              }]
            }
          }
        }
      },
      TE = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function iE(FF) {
      var LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return FF.attributes && (FF.attributes.fill || LF) && (FF.attributes.fill = "black"), FF
    }
    var dE = {
        hooks: function() {
          return {
            parseNodeAttributes: function(FF, LF) {
              var yF = LF.getAttribute("data-fa-mask"),
                EF = yF ? Wy(yF.split(" ").map((function(FF) {
                  return FF.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return EF.prefix || (EF.prefix = Py()), FF.mask = EF, FF.maskId = LF.getAttribute("data-fa-mask-id"), FF
            }
          }
        },
        provides: function(FF) {
          FF.generateAbstractMask = function(FF) {
            var LF, yF = FF.children,
              EF = FF.attributes,
              VF = FF.main,
              UF = FF.mask,
              ZF = FF.maskId,
              pF = FF.transform,
              HF = VF.width,
              NF = VF.icon,
              rF = UF.width,
              AF = UF.icon,
              CF = function(FF) {
                var LF = FF.transform,
                  yF = FF.containerWidth,
                  EF = FF.iconWidth,
                  VF = {
                    transform: "translate(".concat(yF / 2, " 256)")
                  },
                  UF = "translate(".concat(32 * LF.x, ", ").concat(32 * LF.y, ") "),
                  ZF = "scale(".concat(LF.size / 16 * (LF.flipX ? -1 : 1), ", ").concat(LF.size / 16 * (LF.flipY ? -1 : 1), ") "),
                  pF = "rotate(".concat(LF.rotate, " 0 0)");
                return {
                  outer: VF,
                  inner: {
                    transform: "".concat(UF, " ").concat(ZF, " ").concat(pF)
                  },
                  path: {
                    transform: "translate(".concat(EF / 2 * -1, " -256)")
                  }
                }
              }({
                transform: pF,
                containerWidth: rF,
                iconWidth: HF
              }),
              JF = {
                tag: "rect",
                attributes: uF(uF({}, TE), {}, {
                  fill: "white"
                })
              },
              GF = NF.children ? {
                children: NF.children.map(iE)
              } : {},
              eF = {
                tag: "g",
                attributes: uF({}, CF.inner),
                children: [iE(uF({
                  tag: NF.tag,
                  attributes: uF(uF({}, NF.attributes), CF.path)
                }, GF))]
              },
              bF = {
                tag: "g",
                attributes: uF({}, CF.outer),
                children: [eF]
              },
              vF = "mask-".concat(ZF || OL()),
              QF = "clip-".concat(ZF || OL()),
              MF = {
                tag: "mask",
                attributes: uF(uF({}, TE), {}, {
                  id: vF,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [JF, bF]
              },
              wF = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: QF
                  },
                  children: (LF = AF, "g" === LF.tag ? LF.children : [LF])
                }, MF]
              };
            return yF.push(wF, {
              tag: "rect",
              attributes: uF({
                fill: "currentColor",
                "clip-path": "url(#".concat(QF, ")"),
                mask: "url(#".concat(vF, ")")
              }, TE)
            }), {
              children: yF,
              attributes: EF
            }
          }
        }
      },
      FV = {
        provides: function(FF) {
          var LF = !1;
          RF.matchMedia && (LF = RF.matchMedia("(prefers-reduced-motion: reduce)").matches), FF.missingIconAbstract = function() {
            var FF = [],
              yF = {
                fill: "currentColor"
              },
              EF = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            FF.push({
              tag: "path",
              attributes: uF(uF({}, yF), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var VF = uF(uF({}, EF), {}, {
                attributeName: "opacity"
              }),
              UF = {
                tag: "circle",
                attributes: uF(uF({}, yF), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return LF || UF.children.push({
              tag: "animate",
              attributes: uF(uF({}, EF), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: uF(uF({}, VF), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), FF.push(UF), FF.push({
              tag: "path",
              attributes: uF(uF({}, yF), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: LF ? [] : [{
                tag: "animate",
                attributes: uF(uF({}, VF), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), LF || FF.push({
              tag: "path",
              attributes: uF(uF({}, yF), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: uF(uF({}, VF), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: FF
            }
          }
        }
      };
    ! function(FF, LF) {
      var yF = LF.mixoutsTo;
      hy = FF, zy = {}, Object.keys(By).forEach((function(FF) {
        -1 === oy.indexOf(FF) && delete By[FF]
      })), hy.forEach((function(FF) {
        var LF = FF.mixout ? FF.mixout() : {};
        if (Object.keys(LF).forEach((function(FF) {
            "function" === typeof LF[FF] && (yF[FF] = LF[FF]), "object" === AF(LF[FF]) && Object.keys(LF[FF]).forEach((function(EF) {
              yF[FF] || (yF[FF] = {}), yF[FF][EF] = LF[FF][EF]
            }))
          })), FF.hooks) {
          var EF = FF.hooks();
          Object.keys(EF).forEach((function(FF) {
            zy[FF] || (zy[FF] = []), zy[FF].push(EF[FF])
          }))
        }
        FF.provides && FF.provides(By)
      }))
    }([yy, PE, nE, IE, DE, OE, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              QE(), jE = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            aE(sy("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            wE && wE.disconnect()
          },
          watch: function(FF) {
            var LF = FF.observeMutationsRoot;
            jE ? ME() : aE(sy("mutationObserverCallbacks", {
              observeMutationsRoot: LF
            }))
          }
        }
      }
    }, xE, dE, FV, {
      hooks: function() {
        return {
          parseNodeAttributes: function(FF, LF) {
            var yF = LF.getAttribute("data-fa-symbol"),
              EF = null !== yF && ("" === yF || yF);
            return FF.symbol = EF, FF
          }
        }
      }
    }], {
      mixoutsTo: xy
    });
    var LV = xy.noAuto,
      yV = xy.config,
      EV = xy.library,
      VV = xy.dom,
      UV = xy.parse,
      ZV = xy.findIconDefinition,
      pV = xy.toHtml,
      uV = xy.icon,
      HV = xy.layer,
      NV = xy.text,
      rV = xy.counter
  },
  10497: FF => {
    FF.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);