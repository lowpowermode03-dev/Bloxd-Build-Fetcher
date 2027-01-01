/*! For license information please see uvb2m.fa-renderer.704d9371.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11555: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      FontAwesomeIcon: () => dC
    });
    var IC = zC(11547),
      wC = zC(8902),
      cC = zC.n(wC),
      gC = zC(81);

    function yC(CC, FC) {
      (null == FC || FC > CC.length) && (FC = CC.length);
      for (var zC = 0, IC = Array(FC); zC < FC; zC++) IC[zC] = CC[zC];
      return IC
    }

    function kC(CC) {
      if (Array.isArray(CC)) return CC
    }

    function GC(CC) {
      if (Array.isArray(CC)) return yC(CC)
    }

    function vC(CC, FC, zC) {
      return (FC = WC(FC)) in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function pC(CC) {
      if ("undefined" != typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
    }

    function nC(CC, FC) {
      var zC = null == CC ? null : "undefined" != typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (null != zC) {
        var IC, wC, cC, gC, yC = [],
          kC = !0,
          GC = !1;
        try {
          if (cC = (zC = zC.call(CC)).next, 0 === FC) {
            if (Object(zC) !== zC) return;
            kC = !1
          } else
            for (; !(kC = (IC = cC.call(zC)).done) && (yC.push(IC.value), yC.length !== FC); kC = !0);
        } catch (CC) {
          GC = !0, wC = CC
        } finally {
          try {
            if (!kC && null != zC.return && (gC = zC.return(), Object(gC) !== gC)) return
          } finally {
            if (GC) throw wC
          }
        }
        return yC
      }
    }

    function MC() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function NC() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function iC(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function tC(CC) {
      for (var FC = 1; FC < arguments.length; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? iC(Object(zC), !0).forEach((function(FC) {
          vC(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : iC(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }

    function JC(CC, FC) {
      if (null == CC) return {};
      var zC, IC, wC = fC(CC, FC);
      if (Object.getOwnPropertySymbols) {
        var cC = Object.getOwnPropertySymbols(CC);
        for (IC = 0; IC < cC.length; IC++) zC = cC[IC], -1 === FC.indexOf(zC) && {}.propertyIsEnumerable.call(CC, zC) && (wC[zC] = CC[zC])
      }
      return wC
    }

    function fC(CC, FC) {
      if (null == CC) return {};
      var zC = {};
      for (var IC in CC)
        if ({}.hasOwnProperty.call(CC, IC)) {
          if (-1 !== FC.indexOf(IC)) continue;
          zC[IC] = CC[IC]
        } return zC
    }

    function UC(CC, FC) {
      return kC(CC) || nC(CC, FC) || aC(CC, FC) || MC()
    }

    function SC(CC) {
      return GC(CC) || pC(CC) || aC(CC) || NC()
    }

    function PC(CC, FC) {
      if ("object" != typeof CC || !CC) return CC;
      var zC = CC[Symbol.toPrimitive];
      if (void 0 !== zC) {
        var IC = zC.call(CC, FC || "default");
        if ("object" != typeof IC) return IC;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === FC ? String : Number)(CC)
    }

    function WC(CC) {
      var FC = PC(CC, "string");
      return "symbol" == typeof FC ? FC : FC + ""
    }

    function VC(CC) {
      return VC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, VC(CC)
    }

    function aC(CC, FC) {
      if (CC) {
        if ("string" == typeof CC) return yC(CC, FC);
        var zC = {}.toString.call(CC).slice(8, -1);
        return "Object" === zC && CC.constructor && (zC = CC.constructor.name), "Map" === zC || "Set" === zC ? Array.from(CC) : "Arguments" === zC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(zC) ? yC(CC, FC) : void 0
      }
    }
    var HC;
    try {
      var RC = zC(11561);
      HC = RC.version
    } catch (TC) {
      HC = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function OC(CC) {
      var FC = CC.beat,
        zC = CC.fade,
        IC = CC.beatFade,
        wC = CC.bounce,
        cC = CC.shake,
        gC = CC.flash,
        yC = CC.spin,
        kC = CC.spinPulse,
        GC = CC.spinReverse,
        pC = CC.pulse,
        nC = CC.fixedWidth,
        MC = CC.inverse,
        NC = CC.border,
        iC = CC.listItem,
        tC = CC.flip,
        JC = CC.size,
        fC = CC.rotation,
        UC = CC.pull,
        SC = CC.swapOpacity,
        PC = CC.rotateBy,
        WC = CC.widthAuto,
        VC = bC(HC, "7.0.0"),
        aC = vC(vC(vC(vC(vC(vC({
          "fa-beat": FC,
          "fa-fade": zC,
          "fa-beat-fade": IC,
          "fa-bounce": wC,
          "fa-shake": cC,
          "fa-flash": gC,
          "fa-spin": yC,
          "fa-spin-reverse": GC,
          "fa-spin-pulse": kC,
          "fa-pulse": pC,
          "fa-fw": nC,
          "fa-inverse": MC,
          "fa-border": NC,
          "fa-li": iC,
          "fa-flip": !0 === tC,
          "fa-flip-horizontal": "horizontal" === tC || "both" === tC,
          "fa-flip-vertical": "vertical" === tC || "both" === tC
        }, "fa-".concat(JC), "undefined" !== typeof JC && null !== JC), "fa-rotate-".concat(fC), "undefined" !== typeof fC && null !== fC && 0 !== fC), "fa-pull-".concat(UC), "undefined" !== typeof UC && null !== UC), "fa-swap-opacity", SC), "fa-rotate-by", VC && PC), "fa-width-auto", VC && WC);
      return Object.keys(aC).map((function(CC) {
        return aC[CC] ? CC : null
      })).filter((function(CC) {
        return CC
      }))
    }

    function bC(CC, FC) {
      for (var zC = UC(CC.split("-"), 2), IC = zC[0], wC = zC[1], cC = UC(FC.split("-"), 2), gC = cC[0], yC = cC[1], kC = IC.split("."), GC = gC.split("."), vC = 0; vC < Math.max(kC.length, GC.length); vC++) {
        var pC = kC[vC] || "0",
          nC = GC[vC] || "0",
          MC = parseInt(pC, 10),
          NC = parseInt(nC, 10);
        if (MC !== NC) return MC > NC
      }
      for (var iC = 0; iC < Math.max(kC.length, GC.length); iC++) {
        var tC = kC[iC] || "0",
          JC = GC[iC] || "0";
        if (tC !== JC && tC.length !== JC.length) return tC.length < JC.length
      }
      return !(wC && !yC)
    }

    function xC(CC) {
      return FC = CC, (FC -= 0) === FC ? CC : (CC = CC.replace(/[\-_\s]+(.)?/g, (function(CC, FC) {
        return FC ? FC.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + CC.substr(1);
      var FC
    }
    var ZC = ["style"];
    var EC = !1;
    try {
      EC = !0
    } catch (TC) {}

    function QC() {
      var CC;
      !EC && console && "function" === typeof console.error && (CC = console).error.apply(CC, arguments)
    }

    function DC(CC) {
      return CC && "object" === VC(CC) && CC.prefix && CC.iconName && CC.icon ? CC : IC.parse.icon ? IC.parse.icon(CC) : null === CC ? null : CC && "object" === VC(CC) && CC.prefix && CC.iconName ? CC : Array.isArray(CC) && 2 === CC.length ? {
        prefix: CC[0],
        iconName: CC[1]
      } : "string" === typeof CC ? {
        prefix: "fas",
        iconName: CC
      } : void 0
    }

    function uC(CC, FC) {
      return Array.isArray(FC) && FC.length > 0 || !Array.isArray(FC) && FC ? vC({}, CC, FC) : {}
    }
    var qC = {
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
      dC = gC.forwardRef((function(CC, FC) {
        var zC = tC(tC({}, qC), CC),
          wC = zC.icon,
          cC = zC.mask,
          gC = zC.symbol,
          yC = zC.className,
          kC = zC.title,
          GC = zC.titleId,
          vC = zC.maskId,
          pC = DC(wC),
          nC = uC("classes", [].concat(SC(OC(zC)), SC((yC || "").split(" ")))),
          MC = uC("transform", "string" === typeof zC.transform ? IC.parse.transform(zC.transform) : zC.transform),
          NC = uC("mask", DC(cC)),
          iC = (0, IC.icon)(pC, tC(tC(tC(tC({}, nC), MC), NC), {}, {
            symbol: gC,
            title: kC,
            titleId: GC,
            maskId: vC
          }));
        if (!iC) return QC("Could not find icon", pC), null;
        var JC = iC.abstract,
          fC = {
            ref: FC
          };
        return Object.keys(zC).forEach((function(CC) {
          qC.hasOwnProperty(CC) || (fC[CC] = zC[CC])
        })), hC(JC[0], fC)
      }));
    dC.displayName = "FontAwesomeIcon", dC.propTypes = {
      beat: cC().bool,
      border: cC().bool,
      beatFade: cC().bool,
      bounce: cC().bool,
      className: cC().string,
      fade: cC().bool,
      flash: cC().bool,
      mask: cC().oneOfType([cC().object, cC().array, cC().string]),
      maskId: cC().string,
      fixedWidth: cC().bool,
      inverse: cC().bool,
      flip: cC().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: cC().oneOfType([cC().object, cC().array, cC().string]),
      listItem: cC().bool,
      pull: cC().oneOf(["right", "left"]),
      pulse: cC().bool,
      rotation: cC().oneOf([0, 90, 180, 270]),
      rotateBy: cC().bool,
      shake: cC().bool,
      size: cC().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: cC().bool,
      spinPulse: cC().bool,
      spinReverse: cC().bool,
      symbol: cC().oneOfType([cC().bool, cC().string]),
      title: cC().string,
      titleId: cC().string,
      transform: cC().oneOfType([cC().string, cC().object]),
      swapOpacity: cC().bool,
      widthAuto: cC().bool
    };
    var hC = function CC(FC, zC) {
      var IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof zC) return zC;
      var wC = (zC.children || []).map((function(zC) {
          return CC(FC, zC)
        })),
        cC = Object.keys(zC.attributes || {}).reduce((function(CC, FC) {
          var IC = zC.attributes[FC];
          switch (FC) {
            case "class":
              CC.attrs.className = IC, delete zC.attributes.class;
              break;
            case "style":
              CC.attrs.style = IC.split(";").map((function(CC) {
                return CC.trim()
              })).filter((function(CC) {
                return CC
              })).reduce((function(CC, FC) {
                var zC, IC = FC.indexOf(":"),
                  wC = xC(FC.slice(0, IC)),
                  cC = FC.slice(IC + 1).trim();
                return wC.startsWith("webkit") ? CC[(zC = wC, zC.charAt(0).toUpperCase() + zC.slice(1))] = cC : CC[wC] = cC, CC
              }), {});
              break;
            default:
              0 === FC.indexOf("aria-") || 0 === FC.indexOf("data-") ? CC.attrs[FC.toLowerCase()] = IC : CC.attrs[xC(FC)] = IC
          }
          return CC
        }), {
          attrs: {}
        }),
        gC = IC.style,
        yC = void 0 === gC ? {} : gC,
        kC = JC(IC, ZC);
      return cC.attrs.style = tC(tC({}, cC.attrs.style), yC), FC.apply(void 0, [zC.tag, tC(tC({}, cC.attrs), kC)].concat(SC(wC)))
    }.bind(null, gC.createElement)
  },
  8909: (CC, FC, zC) => {
    var IC = zC(8913);

    function wC() {}

    function cC() {}
    cC.resetWarningCache = wC, CC.exports = function() {
      function CC(CC, FC, zC, wC, cC, gC) {
        if (gC !== IC) {
          var yC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yC.name = "Invariant Violation", yC
        }
      }

      function FC() {
        return CC
      }
      CC.isRequired = CC;
      var zC = {
        array: CC,
        bigint: CC,
        bool: CC,
        func: CC,
        number: CC,
        object: CC,
        string: CC,
        symbol: CC,
        any: CC,
        arrayOf: FC,
        element: CC,
        elementType: CC,
        instanceOf: FC,
        node: CC,
        objectOf: FC,
        oneOf: FC,
        oneOfType: FC,
        shape: FC,
        exact: FC,
        checkPropTypes: cC,
        resetWarningCache: wC
      };
      return zC.PropTypes = zC, zC
    }
  },
  8902: (CC, FC, zC) => {
    CC.exports = zC(8909)()
  },
  8913: CC => {
    CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11547: (CC, FC, zC) => {
    function IC(CC, FC) {
      (null == FC || FC > CC.length) && (FC = CC.length);
      for (var zC = 0, IC = Array(FC); zC < FC; zC++) IC[zC] = CC[zC];
      return IC
    }

    function wC(CC) {
      if (Array.isArray(CC)) return CC
    }

    function cC(CC) {
      if (Array.isArray(CC)) return IC(CC)
    }

    function gC(CC, FC) {
      if (!(CC instanceof FC)) throw new TypeError("Cannot call a class as a function")
    }

    function yC(CC, FC) {
      for (var zC = 0; zC < FC.length; zC++) {
        var IC = FC[zC];
        IC.enumerable = IC.enumerable || !1, IC.configurable = !0, "value" in IC && (IC.writable = !0), Object.defineProperty(CC, SC(IC.key), IC)
      }
    }

    function kC(CC, FC, zC) {
      return FC && yC(CC.prototype, FC), zC && yC(CC, zC), Object.defineProperty(CC, "prototype", {
        writable: !1
      }), CC
    }

    function GC(CC, FC) {
      var zC = "undefined" != typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (!zC) {
        if (Array.isArray(CC) || (zC = WC(CC)) || FC && CC && "number" == typeof CC.length) {
          zC && (CC = zC);
          var IC = 0,
            wC = function() {};
          return {
            s: wC,
            n: function() {
              return IC >= CC.length ? {
                done: !0
              } : {
                done: !1,
                value: CC[IC++]
              }
            },
            e: function(CC) {
              throw CC
            },
            f: wC
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var cC, gC = !0,
        yC = !1;
      return {
        s: function() {
          zC = zC.call(CC)
        },
        n: function() {
          var CC = zC.next();
          return gC = CC.done, CC
        },
        e: function(CC) {
          yC = !0, cC = CC
        },
        f: function() {
          try {
            gC || null == zC.return || zC.return()
          } finally {
            if (yC) throw cC
          }
        }
      }
    }

    function vC(CC, FC, zC) {
      return (FC = SC(FC)) in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function pC(CC) {
      if ("undefined" != typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
    }

    function nC(CC, FC) {
      var zC = null == CC ? null : "undefined" != typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (null != zC) {
        var IC, wC, cC, gC, yC = [],
          kC = !0,
          GC = !1;
        try {
          if (cC = (zC = zC.call(CC)).next, 0 === FC) {
            if (Object(zC) !== zC) return;
            kC = !1
          } else
            for (; !(kC = (IC = cC.call(zC)).done) && (yC.push(IC.value), yC.length !== FC); kC = !0);
        } catch (CC) {
          GC = !0, wC = CC
        } finally {
          try {
            if (!kC && null != zC.return && (gC = zC.return(), Object(gC) !== gC)) return
          } finally {
            if (GC) throw wC
          }
        }
        return yC
      }
    }

    function MC() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function NC() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function iC(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function tC(CC) {
      for (var FC = 1; FC < arguments.length; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? iC(Object(zC), !0).forEach((function(FC) {
          vC(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : iC(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }

    function JC(CC, FC) {
      return wC(CC) || nC(CC, FC) || WC(CC, FC) || MC()
    }

    function fC(CC) {
      return cC(CC) || pC(CC) || WC(CC) || NC()
    }

    function UC(CC, FC) {
      if ("object" != typeof CC || !CC) return CC;
      var zC = CC[Symbol.toPrimitive];
      if (void 0 !== zC) {
        var IC = zC.call(CC, FC || "default");
        if ("object" != typeof IC) return IC;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === FC ? String : Number)(CC)
    }

    function SC(CC) {
      var FC = UC(CC, "string");
      return "symbol" == typeof FC ? FC : FC + ""
    }

    function PC(CC) {
      return PC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, PC(CC)
    }

    function WC(CC, FC) {
      if (CC) {
        if ("string" == typeof CC) return IC(CC, FC);
        var zC = {}.toString.call(CC).slice(8, -1);
        return "Object" === zC && CC.constructor && (zC = CC.constructor.name), "Map" === zC || "Set" === zC ? Array.from(CC) : "Arguments" === zC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(zC) ? IC(CC, FC) : void 0
      }
    }
    zC.r(FC), zC.d(FC, {
      api: () => JI,
      config: () => dw,
      counter: () => sw,
      dom: () => Tw,
      findIconDefinition: () => Xw,
      icon: () => Lw,
      layer: () => lw,
      library: () => hw,
      noAuto: () => qw,
      parse: () => Bw,
      text: () => ew,
      toHtml: () => mw
    });
    var VC = function() {},
      aC = {},
      HC = {},
      RC = null,
      OC = {
        mark: VC,
        measure: VC
      };
    try {
      "undefined" !== typeof window && (aC = window), "undefined" !== typeof document && (HC = document), "undefined" !== typeof MutationObserver && (RC = MutationObserver), "undefined" !== typeof performance && (OC = performance)
    } catch (oC) {}
    var bC, xC, ZC = (aC.navigator || {}).userAgent,
      EC = void 0 === ZC ? "" : ZC,
      QC = aC,
      DC = HC,
      uC = RC,
      qC = OC,
      dC = (QC.document, !!DC.documentElement && !!DC.head && "function" === typeof DC.addEventListener && "function" === typeof DC.createElement),
      hC = ~EC.indexOf("MSIE") || ~EC.indexOf("Trident/"),
      TC = {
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
      BC = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      XC = "classic",
      mC = "duotone",
      LC = "sharp",
      lC = "sharp-duotone",
      eC = "chisel",
      sC = "etch",
      jC = "graphite",
      KC = "jelly",
      YC = "jelly-duo",
      rC = "jelly-fill",
      AC = "notdog",
      oC = "notdog-duo",
      CF = "slab",
      FF = "slab-press",
      zF = "thumbprint",
      IF = "utility",
      wF = "utility-duo",
      cF = "utility-fill",
      gF = "whiteboard",
      yF = [XC, mC, LC, lC, eC, sC, jC, KC, YC, rC, AC, oC, CF, FF, zF, IF, wF, cF, gF],
      kF = (vC(vC(vC(vC(vC(vC(vC(vC(vC(vC(bC = {}, XC, "Classic"), mC, "Duotone"), LC, "Sharp"), lC, "Sharp Duotone"), eC, "Chisel"), sC, "Etch"), jC, "Graphite"), KC, "Jelly"), YC, "Jelly Duo"), rC, "Jelly Fill"), vC(vC(vC(vC(vC(vC(vC(vC(vC(bC, AC, "Notdog"), oC, "Notdog Duo"), CF, "Slab"), FF, "Slab Press"), zF, "Thumbprint"), IF, "Utility"), wF, "Utility Duo"), cF, "Utility Fill"), gF, "Whiteboard"), new Map([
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
      GF = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      vF = {
        fak: "kit",
        "fa-kit": "kit"
      },
      pF = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      nF = (vC(vC({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      MF = {
        "kit-duotone": "fakd"
      },
      NF = "duotone-group",
      iF = "swap-opacity",
      tF = "primary",
      JF = "secondary",
      fF = (vC(vC(vC(vC(vC(vC(vC(vC(vC(vC(xC = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), vC(vC(vC(vC(vC(vC(vC(vC(vC(xC, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), vC(vC({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      UF = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      SF = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      PF = SF.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      WF = [].concat(fC(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", NF, iF, tF, JF]).concat(SF.map((function(CC) {
        return "".concat(CC, "x")
      }))).concat(PF.map((function(CC) {
        return "w-".concat(CC)
      }))),
      VF = "___FONT_AWESOME___",
      aF = "svg-inline--fa",
      HF = "data-fa-i2svg",
      RF = "data-fa-pseudo-element",
      OF = "data-prefix",
      bF = "data-icon",
      xF = "fontawesome-i2svg",
      ZF = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      EF = ["::before", "::after", ":before", ":after"],
      QF = function() {
        try {
          return !0
        } catch (CC) {
          return !1
        }
      }();

    function DF(CC) {
      return new Proxy(CC, {
        get: function(CC, FC) {
          return FC in CC ? CC[FC] : CC[XC]
        }
      })
    }
    var uF = tC({}, TC);
    uF[XC] = tC(tC(tC(tC({}, {
      "fa-duotone": "duotone"
    }), TC[XC]), vF), pF);
    var qF = DF(uF),
      dF = tC({}, {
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
    dF[XC] = tC(tC(tC(tC({}, {
      duotone: "fad"
    }), dF[XC]), nF), MF);
    var hF = DF(dF),
      TF = tC({}, fF);
    TF[XC] = tC(tC({}, TF[XC]), {
      fak: "fa-kit"
    });
    var BF = DF(TF),
      XF = tC({}, {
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
    XF[XC] = tC(tC({}, XF[XC]), {
      "fa-kit": "fak"
    });
    DF(XF);
    var mF = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      LF = "fa-layers-text",
      lF = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      eF = (DF(tC({}, {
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
      sF = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      jF = [].concat(fC(["kit"]), fC(WF)),
      KF = QC.FontAwesomeConfig || {};

    function YF(CC) {
      var FC = DC.querySelector("script[" + CC + "]");
      if (FC) return FC.getAttribute(CC)
    }

    function rF(CC) {
      return "" === CC || "false" !== CC && ("true" === CC || CC)
    }
    if (DC && "function" === typeof DC.querySelector) {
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
      ].forEach((function(CC) {
        var FC = JC(CC, 2),
          zC = FC[0],
          IC = FC[1],
          wC = rF(YF(zC));
        void 0 !== wC && null !== wC && (KF[IC] = wC)
      }))
    }
    var AF = {
      styleDefault: "solid",
      familyDefault: XC,
      cssPrefix: "fa",
      replacementClass: aF,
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
    KF.familyPrefix && (KF.cssPrefix = KF.familyPrefix);
    var oF = tC(tC({}, AF), KF);
    oF.autoReplaceSvg || (oF.observeMutations = !1);
    var Cz = {};
    Object.keys(AF).forEach((function(CC) {
      Object.defineProperty(Cz, CC, {
        enumerable: !0,
        set: function(FC) {
          oF[CC] = FC, Fz.forEach((function(CC) {
            return CC(Cz)
          }))
        },
        get: function() {
          return oF[CC]
        }
      })
    })), Object.defineProperty(Cz, "familyPrefix", {
      enumerable: !0,
      set: function(CC) {
        oF.cssPrefix = CC, Fz.forEach((function(CC) {
          return CC(Cz)
        }))
      },
      get: function() {
        return oF.cssPrefix
      }
    }), QC.FontAwesomeConfig = Cz;
    var Fz = [];
    var zz = 16,
      Iz = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function wz(CC) {
      if (CC && dC) {
        var FC = DC.createElement("style");
        FC.setAttribute("type", "text/css"), FC.innerHTML = CC;
        for (var zC = DC.head.childNodes, IC = null, wC = zC.length - 1; wC > -1; wC--) {
          var cC = zC[wC],
            gC = (cC.tagName || "").toUpperCase();
          ["STYLE", "LINK"].indexOf(gC) > -1 && (IC = cC)
        }
        return DC.head.insertBefore(FC, IC), CC
      }
    }

    function cz() {
      for (var CC = 12, FC = ""; CC-- > 0;) FC += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return FC
    }

    function gz(CC) {
      for (var FC = [], zC = (CC || []).length >>> 0; zC--;) FC[zC] = CC[zC];
      return FC
    }

    function yz(CC) {
      return CC.classList ? gz(CC.classList) : (CC.getAttribute("class") || "").split(" ").filter((function(CC) {
        return CC
      }))
    }

    function kz(CC) {
      return "".concat(CC).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Gz(CC) {
      return Object.keys(CC || {}).reduce((function(FC, zC) {
        return FC + "".concat(zC, '="').concat(kz(CC[zC]), '" ')
      }), "").trim()
    }

    function vz(CC) {
      return Object.keys(CC || {}).reduce((function(FC, zC) {
        return FC + "".concat(zC, ": ").concat(CC[zC].trim(), ";")
      }), "")
    }

    function pz(CC) {
      return CC.size !== Iz.size || CC.x !== Iz.x || CC.y !== Iz.y || CC.rotate !== Iz.rotate || CC.flipX || CC.flipY
    }

    function nz(CC) {
      var FC = CC.transform,
        zC = CC.containerWidth,
        IC = CC.iconWidth,
        wC = {
          transform: "translate(".concat(zC / 2, " 256)")
        },
        cC = "translate(".concat(32 * FC.x, ", ").concat(32 * FC.y, ") "),
        gC = "scale(".concat(FC.size / 16 * (FC.flipX ? -1 : 1), ", ").concat(FC.size / 16 * (FC.flipY ? -1 : 1), ") "),
        yC = "rotate(".concat(FC.rotate, " 0 0)");
      return {
        outer: wC,
        inner: {
          transform: "".concat(cC, " ").concat(gC, " ").concat(yC)
        },
        path: {
          transform: "translate(".concat(IC / 2 * -1, " -256)")
        }
      }
    }

    function Mz(CC) {
      var FC = CC.transform,
        zC = CC.width,
        IC = void 0 === zC ? 16 : zC,
        wC = CC.height,
        cC = void 0 === wC ? 16 : wC,
        gC = CC.startCentered,
        yC = void 0 !== gC && gC,
        kC = "";
      return kC += yC && hC ? "translate(".concat(FC.x / zz - IC / 2, "em, ").concat(FC.y / zz - cC / 2, "em) ") : yC ? "translate(calc(-50% + ".concat(FC.x / zz, "em), calc(-50% + ").concat(FC.y / zz, "em)) ") : "translate(".concat(FC.x / zz, "em, ").concat(FC.y / zz, "em) "), kC += "scale(".concat(FC.size / zz * (FC.flipX ? -1 : 1), ", ").concat(FC.size / zz * (FC.flipY ? -1 : 1), ") "), kC += "rotate(".concat(FC.rotate, "deg) ")
    }

    function Nz() {
      var CC = "fa",
        FC = aF,
        zC = Cz.cssPrefix,
        IC = Cz.replacementClass,
        wC = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (zC !== CC || IC !== FC) {
        var cC = new RegExp("\\.".concat(CC, "\\-"), "g"),
          gC = new RegExp("\\--".concat(CC, "\\-"), "g"),
          yC = new RegExp("\\.".concat(FC), "g");
        wC = wC.replace(cC, ".".concat(zC, "-")).replace(gC, "--".concat(zC, "-")).replace(yC, ".".concat(IC))
      }
      return wC
    }
    var iz = !1;

    function tz() {
      Cz.autoAddCss && !iz && (wz(Nz()), iz = !0)
    }
    var Jz = {
        mixout: function() {
          return {
            dom: {
              css: Nz,
              insertCss: tz
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              tz()
            },
            beforeI2svg: function() {
              tz()
            }
          }
        }
      },
      fz = QC || {};
    fz[VF] || (fz[VF] = {}), fz[VF].styles || (fz[VF].styles = {}), fz[VF].hooks || (fz[VF].hooks = {}), fz[VF].shims || (fz[VF].shims = []);
    var Uz = fz[VF],
      Sz = [],
      Pz = function() {
        DC.removeEventListener("DOMContentLoaded", Pz), Wz = 1, Sz.map((function(CC) {
          return CC()
        }))
      },
      Wz = !1;

    function Vz(CC) {
      var FC = CC.tag,
        zC = CC.attributes,
        IC = void 0 === zC ? {} : zC,
        wC = CC.children,
        cC = void 0 === wC ? [] : wC;
      return "string" === typeof CC ? kz(CC) : "<".concat(FC, " ").concat(Gz(IC), ">").concat(cC.map(Vz).join(""), "</").concat(FC, ">")
    }

    function az(CC, FC, zC) {
      if (CC && CC[FC] && CC[FC][zC]) return {
        prefix: FC,
        iconName: zC,
        icon: CC[FC][zC]
      }
    }
    dC && ((Wz = (DC.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(DC.readyState)) || DC.addEventListener("DOMContentLoaded", Pz));
    var Hz = function(CC, FC) {
        return function(zC, IC, wC, cC) {
          return CC.call(FC, zC, IC, wC, cC)
        }
      },
      Rz = function(CC, FC, zC, IC) {
        var wC, cC, gC, yC = Object.keys(CC),
          kC = yC.length,
          GC = void 0 !== IC ? Hz(FC, IC) : FC;
        for (void 0 === zC ? (wC = 1, gC = CC[yC[0]]) : (wC = 0, gC = zC); wC < kC; wC++) gC = GC(gC, CC[cC = yC[wC]], cC, CC);
        return gC
      };

    function Oz(CC) {
      return 1 !== fC(CC).length ? null : CC.codePointAt(0).toString(16)
    }

    function bz(CC) {
      return Object.keys(CC).reduce((function(FC, zC) {
        var IC = CC[zC];
        return !!IC.icon ? FC[IC.iconName] = IC.icon : FC[zC] = IC, FC
      }), {})
    }

    function xz(CC, FC) {
      var zC = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        IC = void 0 !== zC && zC,
        wC = bz(FC);
      "function" !== typeof Uz.hooks.addPack || IC ? Uz.styles[CC] = tC(tC({}, Uz.styles[CC] || {}), wC) : Uz.hooks.addPack(CC, bz(FC)), "fas" === CC && xz("fa", FC)
    }
    var Zz = Uz.styles,
      Ez = Uz.shims,
      Qz = Object.keys(BF),
      Dz = Qz.reduce((function(CC, FC) {
        return CC[FC] = Object.keys(BF[FC]), CC
      }), {}),
      uz = null,
      qz = {},
      dz = {},
      hz = {},
      Tz = {},
      Bz = {};

    function Xz(CC, FC) {
      var zC, IC = FC.split("-"),
        wC = IC[0],
        cC = IC.slice(1).join("-");
      return wC !== CC || "" === cC || (zC = cC, ~jF.indexOf(zC)) ? null : cC
    }
    var mz, Lz = function() {
      var CC = function(CC) {
        return Rz(Zz, (function(FC, zC, IC) {
          return FC[IC] = Rz(zC, CC, {}), FC
        }), {})
      };
      qz = CC((function(CC, FC, zC) {
        (FC[3] && (CC[FC[3]] = zC), FC[2]) && FC[2].filter((function(CC) {
          return "number" === typeof CC
        })).forEach((function(FC) {
          CC[FC.toString(16)] = zC
        }));
        return CC
      })), dz = CC((function(CC, FC, zC) {
        (CC[zC] = zC, FC[2]) && FC[2].filter((function(CC) {
          return "string" === typeof CC
        })).forEach((function(FC) {
          CC[FC] = zC
        }));
        return CC
      })), Bz = CC((function(CC, FC, zC) {
        var IC = FC[2];
        return CC[zC] = zC, IC.forEach((function(FC) {
          CC[FC] = zC
        })), CC
      }));
      var FC = "far" in Zz || Cz.autoFetchSvg,
        zC = Rz(Ez, (function(CC, zC) {
          var IC = zC[0],
            wC = zC[1],
            cC = zC[2];
          return "far" !== wC || FC || (wC = "fas"), "string" === typeof IC && (CC.names[IC] = {
            prefix: wC,
            iconName: cC
          }), "number" === typeof IC && (CC.unicodes[IC.toString(16)] = {
            prefix: wC,
            iconName: cC
          }), CC
        }), {
          names: {},
          unicodes: {}
        });
      hz = zC.names, Tz = zC.unicodes, uz = rz(Cz.styleDefault, {
        family: Cz.familyDefault
      })
    };

    function lz(CC, FC) {
      return (qz[CC] || {})[FC]
    }

    function ez(CC, FC) {
      return (Bz[CC] || {})[FC]
    }

    function sz(CC) {
      return hz[CC] || {
        prefix: null,
        iconName: null
      }
    }

    function jz(CC) {
      var FC = Tz[CC],
        zC = lz("fas", CC);
      return FC || (zC ? {
        prefix: "fas",
        iconName: zC
      } : null) || {
        prefix: null,
        iconName: null
      }
    }

    function Kz() {
      return uz
    }
    mz = function(CC) {
      uz = rz(CC.styleDefault, {
        family: Cz.familyDefault
      })
    }, Fz.push(mz), Lz();

    function Yz(CC) {
      var FC = XC,
        zC = Qz.reduce((function(CC, FC) {
          return CC[FC] = "".concat(Cz.cssPrefix, "-").concat(FC), CC
        }), {});
      return yF.forEach((function(IC) {
        (CC.includes(zC[IC]) || CC.some((function(CC) {
          return Dz[IC].includes(CC)
        }))) && (FC = IC)
      })), FC
    }

    function rz(CC) {
      var FC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        zC = void 0 === FC ? XC : FC,
        IC = qF[zC][CC];
      if (zC === mC && !CC) return "fad";
      var wC = hF[zC][CC] || hF[zC][IC],
        cC = CC in Uz.styles ? CC : null;
      return wC || cC || null
    }

    function Az(CC) {
      var FC = [],
        zC = null;
      return CC.forEach((function(CC) {
        var IC = Xz(Cz.cssPrefix, CC);
        IC ? zC = IC : CC && FC.push(CC)
      })), {
        iconName: zC,
        rest: FC
      }
    }

    function oz(CC) {
      return CC.sort().filter((function(CC, FC, zC) {
        return zC.indexOf(CC) === FC
      }))
    }
    var CI = UF.concat(GF);

    function FI(CC) {
      var FC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        zC = void 0 !== FC && FC,
        IC = null,
        wC = oz(CC.filter((function(CC) {
          return CI.includes(CC)
        }))),
        cC = oz(CC.filter((function(CC) {
          return !CI.includes(CC)
        }))),
        gC = JC(wC.filter((function(CC) {
          return IC = CC, !BC.includes(CC)
        })), 1)[0],
        yC = void 0 === gC ? null : gC,
        kC = Yz(wC),
        GC = tC(tC({}, Az(cC)), {}, {
          prefix: rz(yC, {
            family: kC
          })
        });
      return tC(tC(tC({}, GC), cI({
        values: CC,
        family: kC,
        styles: Zz,
        config: Cz,
        canonical: GC,
        givenPrefix: IC
      })), zI(zC, IC, GC))
    }

    function zI(CC, FC, zC) {
      var IC = zC.prefix,
        wC = zC.iconName;
      if (CC || !IC || !wC) return {
        prefix: IC,
        iconName: wC
      };
      var cC = "fa" === FC ? sz(wC) : {},
        gC = ez(IC, wC);
      return wC = cC.iconName || gC || wC, "far" !== (IC = cC.prefix || IC) || Zz.far || !Zz.fas || Cz.autoFetchSvg || (IC = "fas"), {
        prefix: IC,
        iconName: wC
      }
    }
    var II = yF.filter((function(CC) {
        return CC !== XC || CC !== mC
      })),
      wI = Object.keys(fF).filter((function(CC) {
        return CC !== XC
      })).map((function(CC) {
        return Object.keys(fF[CC])
      })).flat();

    function cI(CC) {
      var FC = CC.values,
        zC = CC.family,
        IC = CC.canonical,
        wC = CC.givenPrefix,
        cC = void 0 === wC ? "" : wC,
        gC = CC.styles,
        yC = void 0 === gC ? {} : gC,
        kC = CC.config,
        GC = void 0 === kC ? {} : kC,
        vC = zC === mC,
        pC = FC.includes("fa-duotone") || FC.includes("fad"),
        nC = "duotone" === GC.familyDefault,
        MC = "fad" === IC.prefix || "fa-duotone" === IC.prefix;
      if ((!vC && (pC || nC || MC) && (IC.prefix = "fad"), (FC.includes("fa-brands") || FC.includes("fab")) && (IC.prefix = "fab"), !IC.prefix && II.includes(zC)) && (Object.keys(yC).find((function(CC) {
          return wI.includes(CC)
        })) || GC.autoFetchSvg)) {
        var NC = kF.get(zC).defaultShortPrefixId;
        IC.prefix = NC, IC.iconName = ez(IC.prefix, IC.iconName) || IC.iconName
      }
      return "fa" !== IC.prefix && "fa" !== cC || (IC.prefix = Kz() || "fas"), IC
    }
    var gI = function() {
        return kC((function CC() {
          gC(this, CC), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var CC = this, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
            var wC = zC.reduce(this._pullDefinitions, {});
            Object.keys(wC).forEach((function(FC) {
              CC.definitions[FC] = tC(tC({}, CC.definitions[FC] || {}), wC[FC]), xz(FC, wC[FC]);
              var zC = BF[XC][FC];
              zC && xz(zC, wC[FC]), Lz()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(CC, FC) {
            var zC = FC.prefix && FC.iconName && FC.icon ? {
              0: FC
            } : FC;
            return Object.keys(zC).map((function(FC) {
              var IC = zC[FC],
                wC = IC.prefix,
                cC = IC.iconName,
                gC = IC.icon,
                yC = gC[2];
              CC[wC] || (CC[wC] = {}), yC.length > 0 && yC.forEach((function(FC) {
                "string" === typeof FC && (CC[wC][FC] = gC)
              })), CC[wC][cC] = gC
            })), CC
          }
        }])
      }(),
      yI = [],
      kI = {},
      GI = {},
      vI = Object.keys(GI);

    function pI(CC, FC) {
      for (var zC = arguments.length, IC = new Array(zC > 2 ? zC - 2 : 0), wC = 2; wC < zC; wC++) IC[wC - 2] = arguments[wC];
      return (kI[CC] || []).forEach((function(CC) {
        FC = CC.apply(null, [FC].concat(IC))
      })), FC
    }

    function nI(CC) {
      for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
      (kI[CC] || []).forEach((function(CC) {
        CC.apply(null, zC)
      }))
    }

    function MI() {
      var CC = arguments[0],
        FC = Array.prototype.slice.call(arguments, 1);
      return GI[CC] ? GI[CC].apply(null, FC) : void 0
    }

    function NI(CC) {
      "fa" === CC.prefix && (CC.prefix = "fas");
      var FC = CC.iconName,
        zC = CC.prefix || Kz();
      if (FC) return FC = ez(zC, FC) || FC, az(iI.definitions, zC, FC) || az(Uz.styles, zC, FC)
    }
    var iI = new gI,
      tI = {
        i2svg: function() {
          var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return dC ? (nI("beforeI2svg", CC), MI("pseudoElements2svg", CC), MI("i2svg", CC)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var CC, FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            zC = FC.autoReplaceSvgRoot;
          !1 === Cz.autoReplaceSvg && (Cz.autoReplaceSvg = !0), Cz.observeMutations = !0, CC = function() {
            fI({
              autoReplaceSvgRoot: zC
            }), nI("watch", FC)
          }, dC && (Wz ? setTimeout(CC, 0) : Sz.push(CC))
        }
      },
      JI = {
        noAuto: function() {
          Cz.autoReplaceSvg = !1, Cz.observeMutations = !1, nI("noAuto")
        },
        config: Cz,
        dom: tI,
        parse: {
          icon: function(CC) {
            if (null === CC) return null;
            if ("object" === PC(CC) && CC.prefix && CC.iconName) return {
              prefix: CC.prefix,
              iconName: ez(CC.prefix, CC.iconName) || CC.iconName
            };
            if (Array.isArray(CC) && 2 === CC.length) {
              var FC = 0 === CC[1].indexOf("fa-") ? CC[1].slice(3) : CC[1],
                zC = rz(CC[0]);
              return {
                prefix: zC,
                iconName: ez(zC, FC) || FC
              }
            }
            if ("string" === typeof CC && (CC.indexOf("".concat(Cz.cssPrefix, "-")) > -1 || CC.match(mF))) {
              var IC = FI(CC.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: IC.prefix || Kz(),
                iconName: ez(IC.prefix, IC.iconName) || IC.iconName
              }
            }
            if ("string" === typeof CC) {
              var wC = Kz();
              return {
                prefix: wC,
                iconName: ez(wC, CC) || CC
              }
            }
          }
        },
        library: iI,
        findIconDefinition: NI,
        toHtml: Vz
      },
      fI = function() {
        var CC = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          FC = void 0 === CC ? DC : CC;
        (Object.keys(Uz.styles).length > 0 || Cz.autoFetchSvg) && dC && Cz.autoReplaceSvg && JI.dom.i2svg({
          node: FC
        })
      };

    function UI(CC, FC) {
      return Object.defineProperty(CC, "abstract", {
        get: FC
      }), Object.defineProperty(CC, "html", {
        get: function() {
          return CC.abstract.map((function(CC) {
            return Vz(CC)
          }))
        }
      }), Object.defineProperty(CC, "node", {
        get: function() {
          if (dC) {
            var FC = DC.createElement("div");
            return FC.innerHTML = CC.html, FC.children
          }
        }
      }), CC
    }

    function SI(CC) {
      var FC = CC.children,
        zC = CC.main,
        IC = CC.mask,
        wC = CC.attributes,
        cC = CC.styles,
        gC = CC.transform;
      if (pz(gC) && zC.found && !IC.found) {
        var yC = {
          x: zC.width / zC.height / 2,
          y: .5
        };
        wC.style = vz(tC(tC({}, cC), {}, {
          "transform-origin": "".concat(yC.x + gC.x / 16, "em ").concat(yC.y + gC.y / 16, "em")
        }))
      }
      return [{
        tag: "svg",
        attributes: wC,
        children: FC
      }]
    }

    function PI(CC) {
      var FC = CC.prefix,
        zC = CC.iconName,
        IC = CC.children,
        wC = CC.attributes,
        cC = CC.symbol,
        gC = !0 === cC ? "".concat(FC, "-").concat(Cz.cssPrefix, "-").concat(zC) : cC;
      return [{
        tag: "svg",
        attributes: {
          style: "display: none;"
        },
        children: [{
          tag: "symbol",
          attributes: tC(tC({}, wC), {}, {
            id: gC
          }),
          children: IC
        }]
      }]
    }

    function WI(CC) {
      return ["aria-label", "aria-labelledby", "title", "role"].some((function(FC) {
        return FC in CC
      }))
    }

    function VI(CC) {
      var FC = CC.icons,
        zC = FC.main,
        IC = FC.mask,
        wC = CC.prefix,
        cC = CC.iconName,
        gC = CC.transform,
        yC = CC.symbol,
        kC = CC.maskId,
        GC = CC.extra,
        vC = CC.watchable,
        pC = void 0 !== vC && vC,
        nC = IC.found ? IC : zC,
        MC = nC.width,
        NC = nC.height,
        iC = [Cz.replacementClass, cC ? "".concat(Cz.cssPrefix, "-").concat(cC) : ""].filter((function(CC) {
          return -1 === GC.classes.indexOf(CC)
        })).filter((function(CC) {
          return "" !== CC || !!CC
        })).concat(GC.classes).join(" "),
        JC = {
          children: [],
          attributes: tC(tC({}, GC.attributes), {}, {
            "data-prefix": wC,
            "data-icon": cC,
            class: iC,
            role: GC.attributes.role || "img",
            viewBox: "0 0 ".concat(MC, " ").concat(NC)
          })
        };
      WI(GC.attributes) || GC.attributes["aria-hidden"] || (JC.attributes["aria-hidden"] = "true"), pC && (JC.attributes[HF] = "");
      var fC = tC(tC({}, JC), {}, {
          prefix: wC,
          iconName: cC,
          main: zC,
          mask: IC,
          maskId: kC,
          transform: gC,
          symbol: yC,
          styles: tC({}, GC.styles)
        }),
        UC = IC.found && zC.found ? MI("generateAbstractMask", fC) || {
          children: [],
          attributes: {}
        } : MI("generateAbstractIcon", fC) || {
          children: [],
          attributes: {}
        },
        SC = UC.children,
        PC = UC.attributes;
      return fC.children = SC, fC.attributes = PC, yC ? PI(fC) : SI(fC)
    }

    function aI(CC) {
      var FC = CC.content,
        zC = CC.width,
        IC = CC.height,
        wC = CC.transform,
        cC = CC.extra,
        gC = CC.watchable,
        yC = void 0 !== gC && gC,
        kC = tC(tC({}, cC.attributes), {}, {
          class: cC.classes.join(" ")
        });
      yC && (kC[HF] = "");
      var GC = tC({}, cC.styles);
      pz(wC) && (GC.transform = Mz({
        transform: wC,
        startCentered: !0,
        width: zC,
        height: IC
      }), GC["-webkit-transform"] = GC.transform);
      var vC = vz(GC);
      vC.length > 0 && (kC.style = vC);
      var pC = [];
      return pC.push({
        tag: "span",
        attributes: kC,
        children: [FC]
      }), pC
    }

    function HI(CC) {
      var FC = CC.content,
        zC = CC.extra,
        IC = tC(tC({}, zC.attributes), {}, {
          class: zC.classes.join(" ")
        }),
        wC = vz(zC.styles);
      wC.length > 0 && (IC.style = wC);
      var cC = [];
      return cC.push({
        tag: "span",
        attributes: IC,
        children: [FC]
      }), cC
    }
    var RI = Uz.styles;

    function OI(CC) {
      var FC = CC[0],
        zC = CC[1],
        IC = JC(CC.slice(4), 1)[0];
      return {
        found: !0,
        width: FC,
        height: zC,
        icon: Array.isArray(IC) ? {
          tag: "g",
          attributes: {
            class: "".concat(Cz.cssPrefix, "-").concat(sF.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Cz.cssPrefix, "-").concat(sF.SECONDARY),
              fill: "currentColor",
              d: IC[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Cz.cssPrefix, "-").concat(sF.PRIMARY),
              fill: "currentColor",
              d: IC[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: IC
          }
        }
      }
    }
    var bI = {
      found: !1,
      width: 512,
      height: 512
    };

    function xI(CC, FC) {
      QF || Cz.showMissingIcons || !CC || console.error('Icon with name "'.concat(CC, '" and prefix "').concat(FC, '" is missing.'))
    }

    function ZI(CC, FC) {
      var zC = FC;
      return "fa" === FC && null !== Cz.styleDefault && (FC = Kz()), new Promise((function(IC, wC) {
        if ("fa" === zC) {
          var cC = sz(CC) || {};
          CC = cC.iconName || CC, FC = cC.prefix || FC
        }
        if (CC && FC && RI[FC] && RI[FC][CC]) return IC(OI(RI[FC][CC]));
        xI(CC, FC), IC(tC(tC({}, bI), {}, {
          icon: Cz.showMissingIcons && CC && MI("missingIconAbstract") || {}
        }))
      }))
    }
    var EI = function() {},
      QI = Cz.measurePerformance && qC && qC.mark && qC.measure ? qC : {
        mark: EI,
        measure: EI
      },
      DI = 'FA "7.2.0"',
      uI = function(CC) {
        QI.mark("".concat(DI, " ").concat(CC, " ends")), QI.measure("".concat(DI, " ").concat(CC), "".concat(DI, " ").concat(CC, " begins"), "".concat(DI, " ").concat(CC, " ends"))
      },
      qI = function(CC) {
        return QI.mark("".concat(DI, " ").concat(CC, " begins")),
          function() {
            return uI(CC)
          }
      },
      dI = function() {};

    function hI(CC) {
      return "string" === typeof(CC.getAttribute ? CC.getAttribute(HF) : null)
    }

    function TI(CC) {
      var FC = CC.getAttribute ? CC.getAttribute(OF) : null,
        zC = CC.getAttribute ? CC.getAttribute(bF) : null;
      return FC && zC
    }

    function BI(CC) {
      return DC.createElementNS("http://www.w3.org/2000/svg", CC)
    }

    function XI(CC) {
      return DC.createElement(CC)
    }

    function mI(CC) {
      var FC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        zC = void 0 === FC ? "svg" === CC.tag ? BI : XI : FC;
      if ("string" === typeof CC) return DC.createTextNode(CC);
      var IC = zC(CC.tag);
      return Object.keys(CC.attributes || []).forEach((function(FC) {
        IC.setAttribute(FC, CC.attributes[FC])
      })), (CC.children || []).forEach((function(CC) {
        IC.appendChild(mI(CC, {
          ceFn: zC
        }))
      })), IC
    }

    function LI(CC) {
      var FC = " ".concat(CC.outerHTML, " ");
      return FC = "".concat(FC, "Font Awesome fontawesome.com ")
    }
    var lI = {
      replace: function(CC) {
        var FC = CC[0];
        if (FC.parentNode)
          if (CC[1].forEach((function(CC) {
              FC.parentNode.insertBefore(mI(CC), FC)
            })), null === FC.getAttribute(HF) && Cz.keepOriginalSource) {
            var zC = DC.createComment(LI(FC));
            FC.parentNode.replaceChild(zC, FC)
          } else FC.remove()
      },
      nest: function(CC) {
        var FC = CC[0],
          zC = CC[1];
        if (~yz(FC).indexOf(Cz.replacementClass)) return lI.replace(CC);
        var IC = new RegExp("".concat(Cz.cssPrefix, "-.*"));
        if (delete zC[0].attributes.id, zC[0].attributes.class) {
          var wC = zC[0].attributes.class.split(" ").reduce((function(CC, FC) {
            return FC === Cz.replacementClass || FC.match(IC) ? CC.toSvg.push(FC) : CC.toNode.push(FC), CC
          }), {
            toNode: [],
            toSvg: []
          });
          zC[0].attributes.class = wC.toSvg.join(" "), 0 === wC.toNode.length ? FC.removeAttribute("class") : FC.setAttribute("class", wC.toNode.join(" "))
        }
        var cC = zC.map((function(CC) {
          return Vz(CC)
        })).join("\n");
        FC.setAttribute(HF, ""), FC.innerHTML = cC
      }
    };

    function eI(CC) {
      CC()
    }

    function sI(CC, FC) {
      var zC = "function" === typeof FC ? FC : dI;
      if (0 === CC.length) zC();
      else {
        var IC = eI;
        "async" === Cz.mutateApproach && (IC = QC.requestAnimationFrame || eI), IC((function() {
          var FC = !0 === Cz.autoReplaceSvg ? lI.replace : lI[Cz.autoReplaceSvg] || lI.replace,
            IC = qI("mutate");
          CC.map(FC), IC(), zC()
        }))
      }
    }
    var jI = !1;

    function KI() {
      jI = !0
    }

    function YI() {
      jI = !1
    }
    var rI = null;

    function AI(CC) {
      if (uC && Cz.observeMutations) {
        var FC = CC.treeCallback,
          zC = void 0 === FC ? dI : FC,
          IC = CC.nodeCallback,
          wC = void 0 === IC ? dI : IC,
          cC = CC.pseudoElementsCallback,
          gC = void 0 === cC ? dI : cC,
          yC = CC.observeMutationsRoot,
          kC = void 0 === yC ? DC : yC;
        rI = new uC((function(CC) {
          if (!jI) {
            var FC = Kz();
            gz(CC).forEach((function(CC) {
              if ("childList" === CC.type && CC.addedNodes.length > 0 && !hI(CC.addedNodes[0]) && (Cz.searchPseudoElements && gC(CC.target), zC(CC.target)), "attributes" === CC.type && CC.target.parentNode && Cz.searchPseudoElements && gC([CC.target], !0), "attributes" === CC.type && hI(CC.target) && ~eF.indexOf(CC.attributeName))
                if ("class" === CC.attributeName && TI(CC.target)) {
                  var IC = FI(yz(CC.target)),
                    cC = IC.prefix,
                    yC = IC.iconName;
                  CC.target.setAttribute(OF, cC || FC), yC && CC.target.setAttribute(bF, yC)
                } else(kC = CC.target) && kC.classList && kC.classList.contains && kC.classList.contains(Cz.replacementClass) && wC(CC.target);
              var kC
            }))
          }
        })), dC && rI.observe(kC, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function oI(CC) {
      var FC = CC.getAttribute("style"),
        zC = [];
      return FC && (zC = FC.split(";").reduce((function(CC, FC) {
        var zC = FC.split(":"),
          IC = zC[0],
          wC = zC.slice(1);
        return IC && wC.length > 0 && (CC[IC] = wC.join(":").trim()), CC
      }), {})), zC
    }

    function Cw(CC) {
      var FC, zC, IC = CC.getAttribute("data-prefix"),
        wC = CC.getAttribute("data-icon"),
        cC = void 0 !== CC.innerText ? CC.innerText.trim() : "",
        gC = FI(yz(CC));
      return gC.prefix || (gC.prefix = Kz()), IC && wC && (gC.prefix = IC, gC.iconName = wC), gC.iconName && gC.prefix || (gC.prefix && cC.length > 0 && (gC.iconName = (FC = gC.prefix, zC = CC.innerText, (dz[FC] || {})[zC] || lz(gC.prefix, Oz(CC.innerText)))), !gC.iconName && Cz.autoFetchSvg && CC.firstChild && CC.firstChild.nodeType === Node.TEXT_NODE && (gC.iconName = CC.firstChild.data)), gC
    }

    function Fw(CC) {
      return gz(CC.attributes).reduce((function(CC, FC) {
        return "class" !== CC.name && "style" !== CC.name && (CC[FC.name] = FC.value), CC
      }), {})
    }

    function zw(CC) {
      var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        zC = Cw(CC),
        IC = zC.iconName,
        wC = zC.prefix,
        cC = zC.rest,
        gC = Fw(CC),
        yC = pI("parseNodeAttributes", {}, CC),
        kC = FC.styleParser ? oI(CC) : [];
      return tC({
        iconName: IC,
        prefix: wC,
        transform: Iz,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: cC,
          styles: kC,
          attributes: gC
        }
      }, yC)
    }
    var Iw = Uz.styles;

    function ww(CC) {
      var FC = "nest" === Cz.autoReplaceSvg ? zw(CC, {
        styleParser: !1
      }) : zw(CC);
      return ~FC.extra.classes.indexOf(LF) ? MI("generateLayersText", CC, FC) : MI("generateSvgReplacementMutation", CC, FC)
    }

    function gw(CC) {
      var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!dC) return Promise.resolve();
      var zC = DC.documentElement.classList,
        IC = function(CC) {
          return zC.add("".concat(xF, "-").concat(CC))
        },
        wC = function(CC) {
          return zC.remove("".concat(xF, "-").concat(CC))
        },
        cC = Cz.autoFetchSvg ? [].concat(fC(GF), fC(UF)) : BC.concat(Object.keys(Iw));
      cC.includes("fa") || cC.push("fa");
      var gC = [".".concat(LF, ":not([").concat(HF, "])")].concat(cC.map((function(CC) {
        return ".".concat(CC, ":not([").concat(HF, "])")
      }))).join(", ");
      if (0 === gC.length) return Promise.resolve();
      var yC = [];
      try {
        yC = gz(CC.querySelectorAll(gC))
      } catch (vC) {}
      if (!(yC.length > 0)) return Promise.resolve();
      IC("pending"), wC("complete");
      var kC = qI("onTree"),
        GC = yC.reduce((function(CC, FC) {
          try {
            var zC = ww(FC);
            zC && CC.push(zC)
          } catch (vC) {
            QF || "MissingIcon" === vC.name && console.error(vC)
          }
          return CC
        }), []);
      return new Promise((function(CC, zC) {
        Promise.all(GC).then((function(zC) {
          sI(zC, (function() {
            IC("active"), IC("complete"), wC("pending"), "function" === typeof FC && FC(), kC(), CC()
          }))
        })).catch((function(CC) {
          kC(), zC(CC)
        }))
      }))
    }

    function yw(CC) {
      var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      ww(CC).then((function(CC) {
        CC && sI([CC], FC)
      }))
    }
    var kw = function(CC) {
        var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          zC = FC.transform,
          IC = void 0 === zC ? Iz : zC,
          wC = FC.symbol,
          cC = void 0 !== wC && wC,
          gC = FC.mask,
          yC = void 0 === gC ? null : gC,
          kC = FC.maskId,
          GC = void 0 === kC ? null : kC,
          vC = FC.classes,
          pC = void 0 === vC ? [] : vC,
          nC = FC.attributes,
          MC = void 0 === nC ? {} : nC,
          NC = FC.styles,
          iC = void 0 === NC ? {} : NC;
        if (CC) {
          var JC = CC.prefix,
            fC = CC.iconName,
            UC = CC.icon;
          return UI(tC({
            type: "icon"
          }, CC), (function() {
            return nI("beforeDOMElementCreation", {
              iconDefinition: CC,
              params: FC
            }), VI({
              icons: {
                main: OI(UC),
                mask: yC ? OI(yC.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: JC,
              iconName: fC,
              transform: tC(tC({}, Iz), IC),
              symbol: cC,
              maskId: GC,
              extra: {
                attributes: MC,
                styles: iC,
                classes: pC
              }
            })
          }))
        }
      },
      Gw = {
        mixout: function() {
          return {
            icon: (CC = kw, function(FC) {
              var zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                IC = (FC || {}).icon ? FC : NI(FC || {}),
                wC = zC.mask;
              return wC && (wC = (wC || {}).icon ? wC : NI(wC || {})), CC(IC, tC(tC({}, zC), {}, {
                mask: wC
              }))
            })
          };
          var CC
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(CC) {
              return CC.treeCallback = gw, CC.nodeCallback = yw, CC
            }
          }
        },
        provides: function(CC) {
          CC.i2svg = function(CC) {
            var FC = CC.node,
              zC = void 0 === FC ? DC : FC,
              IC = CC.callback;
            return gw(zC, void 0 === IC ? function() {} : IC)
          }, CC.generateSvgReplacementMutation = function(CC, FC) {
            var zC = FC.iconName,
              IC = FC.prefix,
              wC = FC.transform,
              cC = FC.symbol,
              gC = FC.mask,
              yC = FC.maskId,
              kC = FC.extra;
            return new Promise((function(FC, GC) {
              Promise.all([ZI(zC, IC), gC.iconName ? ZI(gC.iconName, gC.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(gC) {
                var GC = JC(gC, 2),
                  vC = GC[0],
                  pC = GC[1];
                FC([CC, VI({
                  icons: {
                    main: vC,
                    mask: pC
                  },
                  prefix: IC,
                  iconName: zC,
                  transform: wC,
                  symbol: cC,
                  maskId: yC,
                  extra: kC,
                  watchable: !0
                })])
              })).catch(GC)
            }))
          }, CC.generateAbstractIcon = function(CC) {
            var FC, zC = CC.children,
              IC = CC.attributes,
              wC = CC.main,
              cC = CC.transform,
              gC = vz(CC.styles);
            return gC.length > 0 && (IC.style = gC), pz(cC) && (FC = MI("generateAbstractTransformGrouping", {
              main: wC,
              transform: cC,
              containerWidth: wC.width,
              iconWidth: wC.width
            })), zC.push(FC || wC.icon), {
              children: zC,
              attributes: IC
            }
          }
        }
      },
      vw = {
        mixout: function() {
          return {
            layer: function(CC) {
              var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                zC = FC.classes,
                IC = void 0 === zC ? [] : zC;
              return UI({
                type: "layer"
              }, (function() {
                nI("beforeDOMElementCreation", {
                  assembler: CC,
                  params: FC
                });
                var zC = [];
                return CC((function(CC) {
                  Array.isArray(CC) ? CC.map((function(CC) {
                    zC = zC.concat(CC.abstract)
                  })) : zC = zC.concat(CC.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Cz.cssPrefix, "-layers")].concat(fC(IC)).join(" ")
                  },
                  children: zC
                }]
              }))
            }
          }
        }
      },
      pw = {
        mixout: function() {
          return {
            counter: function(CC) {
              var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                zC = FC.title,
                IC = void 0 === zC ? null : zC,
                wC = FC.classes,
                cC = void 0 === wC ? [] : wC,
                gC = FC.attributes,
                yC = void 0 === gC ? {} : gC,
                kC = FC.styles,
                GC = void 0 === kC ? {} : kC;
              return UI({
                type: "counter",
                content: CC
              }, (function() {
                return nI("beforeDOMElementCreation", {
                  content: CC,
                  params: FC
                }), HI({
                  content: CC.toString(),
                  title: IC,
                  extra: {
                    attributes: yC,
                    styles: GC,
                    classes: ["".concat(Cz.cssPrefix, "-layers-counter")].concat(fC(cC))
                  }
                })
              }))
            }
          }
        }
      },
      nw = {
        mixout: function() {
          return {
            text: function(CC) {
              var FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                zC = FC.transform,
                IC = void 0 === zC ? Iz : zC,
                wC = FC.classes,
                cC = void 0 === wC ? [] : wC,
                gC = FC.attributes,
                yC = void 0 === gC ? {} : gC,
                kC = FC.styles,
                GC = void 0 === kC ? {} : kC;
              return UI({
                type: "text",
                content: CC
              }, (function() {
                return nI("beforeDOMElementCreation", {
                  content: CC,
                  params: FC
                }), aI({
                  content: CC,
                  transform: tC(tC({}, Iz), IC),
                  extra: {
                    attributes: yC,
                    styles: GC,
                    classes: ["".concat(Cz.cssPrefix, "-layers-text")].concat(fC(cC))
                  }
                })
              }))
            }
          }
        },
        provides: function(CC) {
          CC.generateLayersText = function(CC, FC) {
            var zC = FC.transform,
              IC = FC.extra,
              wC = null,
              cC = null;
            if (hC) {
              var gC = parseInt(getComputedStyle(CC).fontSize, 10),
                yC = CC.getBoundingClientRect();
              wC = yC.width / gC, cC = yC.height / gC
            }
            return Promise.resolve([CC, aI({
              content: CC.innerHTML,
              width: wC,
              height: cC,
              transform: zC,
              extra: IC,
              watchable: !0
            })])
          }
        }
      },
      Mw = new RegExp('"', "ug"),
      Nw = [1105920, 1112319],
      iw = tC(tC(tC(tC({}, {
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
      tw = Object.keys(iw).reduce((function(CC, FC) {
        return CC[FC.toLowerCase()] = iw[FC], CC
      }), {}),
      Jw = Object.keys(tw).reduce((function(CC, FC) {
        var zC = tw[FC];
        return CC[FC] = zC[900] || fC(Object.entries(zC))[0][1], CC
      }), {});

    function fw(CC) {
      return Oz(fC(CC.replace(Mw, ""))[0] || "")
    }

    function Uw(CC) {
      var FC = CC.getPropertyValue("font-feature-settings").includes("ss01"),
        zC = CC.getPropertyValue("content").replace(Mw, ""),
        IC = zC.codePointAt(0),
        wC = IC >= Nw[0] && IC <= Nw[1],
        cC = 2 === zC.length && zC[0] === zC[1];
      return wC || cC || FC
    }

    function Sw(CC, FC) {
      var zC = CC.replace(/^['"]|['"]$/g, "").toLowerCase(),
        IC = parseInt(FC),
        wC = isNaN(IC) ? "normal" : IC;
      return (tw[zC] || {})[wC] || Jw[zC]
    }

    function Pw(CC, FC) {
      var zC = "".concat("data-fa-pseudo-element-pending").concat(FC.replace(":", "-"));
      return new Promise((function(IC, wC) {
        if (null !== CC.getAttribute(zC)) return IC();
        var cC = gz(CC.children).filter((function(CC) {
            return CC.getAttribute(RF) === FC
          }))[0],
          gC = QC.getComputedStyle(CC, FC),
          yC = gC.getPropertyValue("font-family"),
          kC = yC.match(lF),
          GC = gC.getPropertyValue("font-weight"),
          vC = gC.getPropertyValue("content");
        if (cC && !kC) return CC.removeChild(cC), IC();
        if (kC && "none" !== vC && "" !== vC) {
          var pC = gC.getPropertyValue("content"),
            nC = Sw(yC, GC),
            MC = fw(pC),
            NC = kC[0].startsWith("FontAwesome"),
            iC = Uw(gC),
            JC = lz(nC, MC),
            fC = JC;
          if (NC) {
            var UC = jz(MC);
            UC.iconName && UC.prefix && (JC = UC.iconName, nC = UC.prefix)
          }
          if (!JC || iC || cC && cC.getAttribute(OF) === nC && cC.getAttribute(bF) === fC) IC();
          else {
            CC.setAttribute(zC, fC), cC && CC.removeChild(cC);
            var SC = {
                iconName: null,
                prefix: null,
                transform: Iz,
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
              PC = SC.extra;
            PC.attributes[RF] = FC, ZI(JC, nC).then((function(wC) {
              var cC = VI(tC(tC({}, SC), {}, {
                  icons: {
                    main: wC,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: nC,
                  iconName: fC,
                  extra: PC,
                  watchable: !0
                })),
                gC = DC.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === FC ? CC.insertBefore(gC, CC.firstChild) : CC.appendChild(gC), gC.outerHTML = cC.map((function(CC) {
                return Vz(CC)
              })).join("\n"), CC.removeAttribute(zC), IC()
            })).catch(wC)
          }
        } else IC()
      }))
    }

    function Ww(CC) {
      return Promise.all([Pw(CC, "::before"), Pw(CC, "::after")])
    }

    function Vw(CC) {
      return CC.parentNode !== document.head && !~ZF.indexOf(CC.tagName.toUpperCase()) && !CC.getAttribute(RF) && (!CC.parentNode || "svg" !== CC.parentNode.tagName)
    }
    var aw = function(CC) {
        return !!CC && EF.some((function(FC) {
          return CC.includes(FC)
        }))
      },
      Hw = function(CC) {
        if (!CC) return [];
        var FC = new Set,
          zC = CC.split(/,(?![^()]*\))/).map((function(CC) {
            return CC.trim()
          }));
        zC = zC.flatMap((function(CC) {
          return CC.includes("(") ? CC : CC.split(",").map((function(CC) {
            return CC.trim()
          }))
        }));
        var IC, wC = GC(zC);
        try {
          for (wC.s(); !(IC = wC.n()).done;) {
            var cC = IC.value;
            if (aw(cC)) {
              var gC = EF.reduce((function(CC, FC) {
                return CC.replace(FC, "")
              }), cC);
              "" !== gC && "*" !== gC && FC.add(gC)
            }
          }
        } catch (yC) {
          wC.e(yC)
        } finally {
          wC.f()
        }
        return FC
      };

    function Rw(CC) {
      if (dC) {
        var FC;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) FC = CC;
        else if (Cz.searchPseudoElementsFullScan) FC = CC.querySelectorAll("*");
        else {
          var zC, IC = new Set,
            wC = GC(document.styleSheets);
          try {
            for (wC.s(); !(zC = wC.n()).done;) {
              var cC = zC.value;
              try {
                var gC, yC = GC(cC.cssRules);
                try {
                  for (yC.s(); !(gC = yC.n()).done;) {
                    var kC, vC = gC.value,
                      pC = GC(Hw(vC.selectorText));
                    try {
                      for (pC.s(); !(kC = pC.n()).done;) {
                        var nC = kC.value;
                        IC.add(nC)
                      }
                    } catch (NC) {
                      pC.e(NC)
                    } finally {
                      pC.f()
                    }
                  }
                } catch (NC) {
                  yC.e(NC)
                } finally {
                  yC.f()
                }
              } catch (iC) {
                Cz.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(cC.href, " (").concat(iC.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (NC) {
            wC.e(NC)
          } finally {
            wC.f()
          }
          if (!IC.size) return;
          var MC = Array.from(IC).join(", ");
          try {
            FC = CC.querySelectorAll(MC)
          } catch (tC) {}
        }
        return new Promise((function(CC, zC) {
          var IC = gz(FC).filter(Vw).map(Ww),
            wC = qI("searchPseudoElements");
          KI(), Promise.all(IC).then((function() {
            wC(), YI(), CC()
          })).catch((function() {
            wC(), YI(), zC()
          }))
        }))
      }
    }
    var Ow = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(CC) {
              return CC.pseudoElementsCallback = Rw, CC
            }
          }
        },
        provides: function(CC) {
          CC.pseudoElements2svg = function(CC) {
            var FC = CC.node,
              zC = void 0 === FC ? DC : FC;
            Cz.searchPseudoElements && Rw(zC)
          }
        }
      },
      bw = !1,
      xw = function(CC) {
        return CC.toLowerCase().split(" ").reduce((function(CC, FC) {
          var zC = FC.toLowerCase().split("-"),
            IC = zC[0],
            wC = zC.slice(1).join("-");
          if (IC && "h" === wC) return CC.flipX = !0, CC;
          if (IC && "v" === wC) return CC.flipY = !0, CC;
          if (wC = parseFloat(wC), isNaN(wC)) return CC;
          switch (IC) {
            case "grow":
              CC.size = CC.size + wC;
              break;
            case "shrink":
              CC.size = CC.size - wC;
              break;
            case "left":
              CC.x = CC.x - wC;
              break;
            case "right":
              CC.x = CC.x + wC;
              break;
            case "up":
              CC.y = CC.y - wC;
              break;
            case "down":
              CC.y = CC.y + wC;
              break;
            case "rotate":
              CC.rotate = CC.rotate + wC
          }
          return CC
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Zw = {
        mixout: function() {
          return {
            parse: {
              transform: function(CC) {
                return xw(CC)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(CC, FC) {
              var zC = FC.getAttribute("data-fa-transform");
              return zC && (CC.transform = xw(zC)), CC
            }
          }
        },
        provides: function(CC) {
          CC.generateAbstractTransformGrouping = function(CC) {
            var FC = CC.main,
              zC = CC.transform,
              IC = CC.containerWidth,
              wC = CC.iconWidth,
              cC = {
                transform: "translate(".concat(IC / 2, " 256)")
              },
              gC = "translate(".concat(32 * zC.x, ", ").concat(32 * zC.y, ") "),
              yC = "scale(".concat(zC.size / 16 * (zC.flipX ? -1 : 1), ", ").concat(zC.size / 16 * (zC.flipY ? -1 : 1), ") "),
              kC = "rotate(".concat(zC.rotate, " 0 0)"),
              GC = {
                outer: cC,
                inner: {
                  transform: "".concat(gC, " ").concat(yC, " ").concat(kC)
                },
                path: {
                  transform: "translate(".concat(wC / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: tC({}, GC.outer),
              children: [{
                tag: "g",
                attributes: tC({}, GC.inner),
                children: [{
                  tag: FC.icon.tag,
                  children: FC.icon.children,
                  attributes: tC(tC({}, FC.icon.attributes), GC.path)
                }]
              }]
            }
          }
        }
      },
      Ew = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Qw(CC) {
      var FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return CC.attributes && (CC.attributes.fill || FC) && (CC.attributes.fill = "black"), CC
    }
    var Dw = {
        hooks: function() {
          return {
            parseNodeAttributes: function(CC, FC) {
              var zC = FC.getAttribute("data-fa-mask"),
                IC = zC ? FI(zC.split(" ").map((function(CC) {
                  return CC.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return IC.prefix || (IC.prefix = Kz()), CC.mask = IC, CC.maskId = FC.getAttribute("data-fa-mask-id"), CC
            }
          }
        },
        provides: function(CC) {
          CC.generateAbstractMask = function(CC) {
            var FC, zC = CC.children,
              IC = CC.attributes,
              wC = CC.main,
              cC = CC.mask,
              gC = CC.maskId,
              yC = CC.transform,
              kC = wC.width,
              GC = wC.icon,
              vC = cC.width,
              pC = cC.icon,
              nC = nz({
                transform: yC,
                containerWidth: vC,
                iconWidth: kC
              }),
              MC = {
                tag: "rect",
                attributes: tC(tC({}, Ew), {}, {
                  fill: "white"
                })
              },
              NC = GC.children ? {
                children: GC.children.map(Qw)
              } : {},
              iC = {
                tag: "g",
                attributes: tC({}, nC.inner),
                children: [Qw(tC({
                  tag: GC.tag,
                  attributes: tC(tC({}, GC.attributes), nC.path)
                }, NC))]
              },
              JC = {
                tag: "g",
                attributes: tC({}, nC.outer),
                children: [iC]
              },
              fC = "mask-".concat(gC || cz()),
              UC = "clip-".concat(gC || cz()),
              SC = {
                tag: "mask",
                attributes: tC(tC({}, Ew), {}, {
                  id: fC,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [MC, JC]
              },
              PC = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: UC
                  },
                  children: (FC = pC, "g" === FC.tag ? FC.children : [FC])
                }, SC]
              };
            return zC.push(PC, {
              tag: "rect",
              attributes: tC({
                fill: "currentColor",
                "clip-path": "url(#".concat(UC, ")"),
                mask: "url(#".concat(fC, ")")
              }, Ew)
            }), {
              children: zC,
              attributes: IC
            }
          }
        }
      },
      uw = {
        provides: function(CC) {
          var FC = !1;
          QC.matchMedia && (FC = QC.matchMedia("(prefers-reduced-motion: reduce)").matches), CC.missingIconAbstract = function() {
            var CC = [],
              zC = {
                fill: "currentColor"
              },
              IC = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            CC.push({
              tag: "path",
              attributes: tC(tC({}, zC), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var wC = tC(tC({}, IC), {}, {
                attributeName: "opacity"
              }),
              cC = {
                tag: "circle",
                attributes: tC(tC({}, zC), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return FC || cC.children.push({
              tag: "animate",
              attributes: tC(tC({}, IC), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: tC(tC({}, wC), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), CC.push(cC), CC.push({
              tag: "path",
              attributes: tC(tC({}, zC), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: FC ? [] : [{
                tag: "animate",
                attributes: tC(tC({}, wC), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), FC || CC.push({
              tag: "path",
              attributes: tC(tC({}, zC), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: tC(tC({}, wC), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: CC
            }
          }
        }
      };
    ! function(CC, FC) {
      var zC = FC.mixoutsTo;
      yI = CC, kI = {}, Object.keys(GI).forEach((function(CC) {
        -1 === vI.indexOf(CC) && delete GI[CC]
      })), yI.forEach((function(CC) {
        var FC = CC.mixout ? CC.mixout() : {};
        if (Object.keys(FC).forEach((function(CC) {
            "function" === typeof FC[CC] && (zC[CC] = FC[CC]), "object" === PC(FC[CC]) && Object.keys(FC[CC]).forEach((function(IC) {
              zC[CC] || (zC[CC] = {}), zC[CC][IC] = FC[CC][IC]
            }))
          })), CC.hooks) {
          var IC = CC.hooks();
          Object.keys(IC).forEach((function(CC) {
            kI[CC] || (kI[CC] = []), kI[CC].push(IC[CC])
          }))
        }
        CC.provides && CC.provides(GI)
      }))
    }([Jz, Gw, vw, pw, nw, Ow, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              KI(), bw = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            AI(pI("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            rI && rI.disconnect()
          },
          watch: function(CC) {
            var FC = CC.observeMutationsRoot;
            bw ? YI() : AI(pI("mutationObserverCallbacks", {
              observeMutationsRoot: FC
            }))
          }
        }
      }
    }, Zw, Dw, uw, {
      hooks: function() {
        return {
          parseNodeAttributes: function(CC, FC) {
            var zC = FC.getAttribute("data-fa-symbol"),
              IC = null !== zC && ("" === zC || zC);
            return CC.symbol = IC, CC
          }
        }
      }
    }], {
      mixoutsTo: JI
    });
    var qw = JI.noAuto,
      dw = JI.config,
      hw = JI.library,
      Tw = JI.dom,
      Bw = JI.parse,
      Xw = JI.findIconDefinition,
      mw = JI.toHtml,
      Lw = JI.icon,
      lw = JI.layer,
      ew = JI.text,
      sw = JI.counter
  },
  11561: CC => {
    CC.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);