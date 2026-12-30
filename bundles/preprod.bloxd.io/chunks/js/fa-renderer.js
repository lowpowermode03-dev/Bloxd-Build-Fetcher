/*! For license information please see f61kqq.fa-renderer.4a610b1c.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11270: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      FontAwesomeIcon: () => om
    });
    var am = Qm(11264),
      Xm = Qm(8714),
      Om = Qm.n(Xm),
      nm = Qm(54);

    function gm(mm, xm) {
      (null == xm || xm > mm.length) && (xm = mm.length);
      for (var Qm = 0, am = Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
      return am
    }

    function Ym(mm, xm, Qm) {
      return (xm = function(mm) {
        var xm = function(mm, xm) {
          if ("object" != typeof mm || !mm) return mm;
          var Qm = mm[Symbol.toPrimitive];
          if (void 0 !== Qm) {
            var am = Qm.call(mm, xm || "default");
            if ("object" != typeof am) return am;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === xm ? String : Number)(mm)
        }(mm, "string");
        return "symbol" == typeof xm ? xm : xm + ""
      }(xm)) in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function cm(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function Km(mm) {
      for (var xm = 1; xm < arguments.length; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? cm(Object(Qm), !0).forEach((function(xm) {
          Ym(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : cm(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }

    function ym(mm, xm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, xm) {
        var Qm = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null != Qm) {
          var am, Xm, Om, nm, gm = [],
            Ym = !0,
            cm = !1;
          try {
            if (Om = (Qm = Qm.call(mm)).next, 0 === xm) {
              if (Object(Qm) !== Qm) return;
              Ym = !1
            } else
              for (; !(Ym = (am = Om.call(Qm)).done) && (gm.push(am.value), gm.length !== xm); Ym = !0);
          } catch (mm) {
            cm = !0, Xm = mm
          } finally {
            try {
              if (!Ym && null != Qm.return && (nm = Qm.return(), Object(nm) !== nm)) return
            } finally {
              if (cm) throw Xm
            }
          }
          return gm
        }
      }(mm, xm) || bm(mm, xm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function em(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return gm(mm)
      }(mm) || function(mm) {
        if ("undefined" != typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || bm(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Fm(mm) {
      return Fm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, Fm(mm)
    }

    function bm(mm, xm) {
      if (mm) {
        if ("string" == typeof mm) return gm(mm, xm);
        var Qm = {}.toString.call(mm).slice(8, -1);
        return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? gm(mm, xm) : void 0
      }
    }
    var Vm;
    try {
      var Dm = Qm(11273);
      Vm = Dm.version
    } catch (Tm) {
      Vm = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function um(mm) {
      var xm = mm.beat,
        Qm = mm.fade,
        am = mm.beatFade,
        Xm = mm.bounce,
        Om = mm.shake,
        nm = mm.flash,
        gm = mm.spin,
        cm = mm.spinPulse,
        Km = mm.spinReverse,
        em = mm.pulse,
        Fm = mm.fixedWidth,
        bm = mm.inverse,
        Dm = mm.border,
        um = mm.listItem,
        Pm = mm.flip,
        tm = mm.size,
        Jm = mm.rotation,
        Am = mm.pull,
        Zm = mm.swapOpacity,
        km = mm.rotateBy,
        om = mm.widthAuto,
        Sm = function(mm, xm) {
          for (var Qm = ym(mm.split("-"), 2), am = Qm[0], Xm = Qm[1], Om = ym(xm.split("-"), 2), nm = Om[0], gm = Om[1], Ym = am.split("."), cm = nm.split("."), Km = 0; Km < Math.max(Ym.length, cm.length); Km++) {
            var em = Ym[Km] || "0",
              Fm = cm[Km] || "0",
              bm = parseInt(em, 10),
              Vm = parseInt(Fm, 10);
            if (bm !== Vm) return bm > Vm
          }
          for (var Dm = 0; Dm < Math.max(Ym.length, cm.length); Dm++) {
            var um = Ym[Dm] || "0",
              Pm = cm[Dm] || "0";
            if (um !== Pm && um.length !== Pm.length) return um.length < Pm.length
          }
          return !(Xm && !gm)
        }(Vm, "7.0.0"),
        Tm = Ym(Ym(Ym(Ym(Ym(Ym({
          "fa-beat": xm,
          "fa-fade": Qm,
          "fa-beat-fade": am,
          "fa-bounce": Xm,
          "fa-shake": Om,
          "fa-flash": nm,
          "fa-spin": gm,
          "fa-spin-reverse": Km,
          "fa-spin-pulse": cm,
          "fa-pulse": em,
          "fa-fw": Fm,
          "fa-inverse": bm,
          "fa-border": Dm,
          "fa-li": um,
          "fa-flip": !0 === Pm,
          "fa-flip-horizontal": "horizontal" === Pm || "both" === Pm,
          "fa-flip-vertical": "vertical" === Pm || "both" === Pm
        }, "fa-".concat(tm), "undefined" !== typeof tm && null !== tm), "fa-rotate-".concat(Jm), "undefined" !== typeof Jm && null !== Jm && 0 !== Jm), "fa-pull-".concat(Am), "undefined" !== typeof Am && null !== Am), "fa-swap-opacity", Zm), "fa-rotate-by", Sm && km), "fa-width-auto", Sm && om);
      return Object.keys(Tm).map((function(mm) {
        return Tm[mm] ? mm : null
      })).filter((function(mm) {
        return mm
      }))
    }

    function Pm(mm) {
      return xm = mm, (xm -= 0) === xm ? mm : (mm = mm.replace(/[\-_\s]+(.)?/g, (function(mm, xm) {
        return xm ? xm.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + mm.substr(1);
      var xm
    }
    var tm = ["style"];
    var Jm = !1;
    try {
      Jm = !0
    } catch (Tm) {}

    function Am(mm) {
      return mm && "object" === Fm(mm) && mm.prefix && mm.iconName && mm.icon ? mm : am.parse.icon ? am.parse.icon(mm) : null === mm ? null : mm && "object" === Fm(mm) && mm.prefix && mm.iconName ? mm : Array.isArray(mm) && 2 === mm.length ? {
        prefix: mm[0],
        iconName: mm[1]
      } : "string" === typeof mm ? {
        prefix: "fas",
        iconName: mm
      } : void 0
    }

    function Zm(mm, xm) {
      return Array.isArray(xm) && xm.length > 0 || !Array.isArray(xm) && xm ? Ym({}, mm, xm) : {}
    }
    var km = {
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
      om = nm.forwardRef((function(mm, xm) {
        var Qm = Km(Km({}, km), mm),
          Xm = Qm.icon,
          Om = Qm.mask,
          nm = Qm.symbol,
          gm = Qm.className,
          Ym = Qm.title,
          cm = Qm.titleId,
          ym = Qm.maskId,
          Fm = Am(Xm),
          bm = Zm("classes", [].concat(em(um(Qm)), em((gm || "").split(" ")))),
          Vm = Zm("transform", "string" === typeof Qm.transform ? am.parse.transform(Qm.transform) : Qm.transform),
          Dm = Zm("mask", Am(Om)),
          Pm = (0, am.icon)(Fm, Km(Km(Km(Km({}, bm), Vm), Dm), {}, {
            symbol: nm,
            title: Ym,
            titleId: cm,
            maskId: ym
          }));
        if (!Pm) return function() {
          var mm;
          !Jm && console && "function" === typeof console.error && (mm = console).error.apply(mm, arguments)
        }("Could not find icon", Fm), null;
        var tm = Pm.abstract,
          om = {
            ref: xm
          };
        return Object.keys(Qm).forEach((function(mm) {
          km.hasOwnProperty(mm) || (om[mm] = Qm[mm])
        })), Sm(tm[0], om)
      }));
    om.displayName = "FontAwesomeIcon", om.propTypes = {
      beat: Om().bool,
      border: Om().bool,
      beatFade: Om().bool,
      bounce: Om().bool,
      className: Om().string,
      fade: Om().bool,
      flash: Om().bool,
      mask: Om().oneOfType([Om().object, Om().array, Om().string]),
      maskId: Om().string,
      fixedWidth: Om().bool,
      inverse: Om().bool,
      flip: Om().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Om().oneOfType([Om().object, Om().array, Om().string]),
      listItem: Om().bool,
      pull: Om().oneOf(["right", "left"]),
      pulse: Om().bool,
      rotation: Om().oneOf([0, 90, 180, 270]),
      rotateBy: Om().bool,
      shake: Om().bool,
      size: Om().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Om().bool,
      spinPulse: Om().bool,
      spinReverse: Om().bool,
      symbol: Om().oneOfType([Om().bool, Om().string]),
      title: Om().string,
      titleId: Om().string,
      transform: Om().oneOfType([Om().string, Om().object]),
      swapOpacity: Om().bool,
      widthAuto: Om().bool
    };
    var Sm = function mm(xm, Qm) {
      var am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Qm) return Qm;
      var Xm = (Qm.children || []).map((function(Qm) {
          return mm(xm, Qm)
        })),
        Om = Object.keys(Qm.attributes || {}).reduce((function(mm, xm) {
          var am = Qm.attributes[xm];
          switch (xm) {
            case "class":
              mm.attrs.className = am, delete Qm.attributes.class;
              break;
            case "style":
              mm.attrs.style = am.split(";").map((function(mm) {
                return mm.trim()
              })).filter((function(mm) {
                return mm
              })).reduce((function(mm, xm) {
                var Qm, am = xm.indexOf(":"),
                  Xm = Pm(xm.slice(0, am)),
                  Om = xm.slice(am + 1).trim();
                return Xm.startsWith("webkit") ? mm[(Qm = Xm, Qm.charAt(0).toUpperCase() + Qm.slice(1))] = Om : mm[Xm] = Om, mm
              }), {});
              break;
            default:
              0 === xm.indexOf("aria-") || 0 === xm.indexOf("data-") ? mm.attrs[xm.toLowerCase()] = am : mm.attrs[Pm(xm)] = am
          }
          return mm
        }), {
          attrs: {}
        }),
        nm = am.style,
        gm = void 0 === nm ? {} : nm,
        Ym = function(mm, xm) {
          if (null == mm) return {};
          var Qm, am, Xm = function(mm, xm) {
            if (null == mm) return {};
            var Qm = {};
            for (var am in mm)
              if ({}.hasOwnProperty.call(mm, am)) {
                if (-1 !== xm.indexOf(am)) continue;
                Qm[am] = mm[am]
              } return Qm
          }(mm, xm);
          if (Object.getOwnPropertySymbols) {
            var Om = Object.getOwnPropertySymbols(mm);
            for (am = 0; am < Om.length; am++) Qm = Om[am], -1 === xm.indexOf(Qm) && {}.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
          }
          return Xm
        }(am, tm);
      return Om.attrs.style = Km(Km({}, Om.attrs.style), gm), xm.apply(void 0, [Qm.tag, Km(Km({}, Om.attrs), Ym)].concat(em(Xm)))
    }.bind(null, nm.createElement)
  },
  8720: (mm, xm, Qm) => {
    var am = Qm(8728);

    function Xm() {}

    function Om() {}
    Om.resetWarningCache = Xm, mm.exports = function() {
      function mm(mm, xm, Qm, Xm, Om, nm) {
        if (nm !== am) {
          var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gm.name = "Invariant Violation", gm
        }
      }

      function xm() {
        return mm
      }
      mm.isRequired = mm;
      var Qm = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: xm,
        element: mm,
        elementType: mm,
        instanceOf: xm,
        node: mm,
        objectOf: xm,
        oneOf: xm,
        oneOfType: xm,
        shape: xm,
        exact: xm,
        checkPropTypes: Om,
        resetWarningCache: Xm
      };
      return Qm.PropTypes = Qm, Qm
    }
  },
  8714: (mm, xm, Qm) => {
    mm.exports = Qm(8720)()
  },
  8728: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11264: (mm, xm, Qm) => {
    function am(mm, xm) {
      (null == xm || xm > mm.length) && (xm = mm.length);
      for (var Qm = 0, am = Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
      return am
    }

    function Xm(mm, xm) {
      for (var Qm = 0; Qm < xm.length; Qm++) {
        var am = xm[Qm];
        am.enumerable = am.enumerable || !1, am.configurable = !0, "value" in am && (am.writable = !0), Object.defineProperty(mm, ym(am.key), am)
      }
    }

    function Om(mm, xm) {
      var Qm = "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
      if (!Qm) {
        if (Array.isArray(mm) || (Qm = Fm(mm)) || xm && mm && "number" == typeof mm.length) {
          Qm && (mm = Qm);
          var am = 0,
            Xm = function() {};
          return {
            s: Xm,
            n: function() {
              return am >= mm.length ? {
                done: !0
              } : {
                done: !1,
                value: mm[am++]
              }
            },
            e: function(mm) {
              throw mm
            },
            f: Xm
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Om, nm = !0,
        gm = !1;
      return {
        s: function() {
          Qm = Qm.call(mm)
        },
        n: function() {
          var mm = Qm.next();
          return nm = mm.done, mm
        },
        e: function(mm) {
          gm = !0, Om = mm
        },
        f: function() {
          try {
            nm || null == Qm.return || Qm.return()
          } finally {
            if (gm) throw Om
          }
        }
      }
    }

    function nm(mm, xm, Qm) {
      return (xm = ym(xm)) in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function gm(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function Ym(mm) {
      for (var xm = 1; xm < arguments.length; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? gm(Object(Qm), !0).forEach((function(xm) {
          nm(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gm(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }

    function cm(mm, xm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, xm) {
        var Qm = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null != Qm) {
          var am, Xm, Om, nm, gm = [],
            Ym = !0,
            cm = !1;
          try {
            if (Om = (Qm = Qm.call(mm)).next, 0 === xm) {
              if (Object(Qm) !== Qm) return;
              Ym = !1
            } else
              for (; !(Ym = (am = Om.call(Qm)).done) && (gm.push(am.value), gm.length !== xm); Ym = !0);
          } catch (mm) {
            cm = !0, Xm = mm
          } finally {
            try {
              if (!Ym && null != Qm.return && (nm = Qm.return(), Object(nm) !== nm)) return
            } finally {
              if (cm) throw Xm
            }
          }
          return gm
        }
      }(mm, xm) || Fm(mm, xm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Km(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return am(mm)
      }(mm) || function(mm) {
        if ("undefined" != typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || Fm(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ym(mm) {
      var xm = function(mm, xm) {
        if ("object" != typeof mm || !mm) return mm;
        var Qm = mm[Symbol.toPrimitive];
        if (void 0 !== Qm) {
          var am = Qm.call(mm, xm || "default");
          if ("object" != typeof am) return am;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === xm ? String : Number)(mm)
      }(mm, "string");
      return "symbol" == typeof xm ? xm : xm + ""
    }

    function em(mm) {
      return em = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, em(mm)
    }

    function Fm(mm, xm) {
      if (mm) {
        if ("string" == typeof mm) return am(mm, xm);
        var Qm = {}.toString.call(mm).slice(8, -1);
        return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? am(mm, xm) : void 0
      }
    }
    Qm.r(xm), Qm.d(xm, {
      api: () => CQ,
      config: () => aX,
      counter: () => yX,
      dom: () => OX,
      findIconDefinition: () => gX,
      icon: () => vX,
      layer: () => cX,
      library: () => XX,
      noAuto: () => QX,
      parse: () => nX,
      text: () => KX,
      toHtml: () => YX
    });
    var bm = function() {},
      Vm = {},
      Dm = {},
      um = null,
      Pm = {
        mark: bm,
        measure: bm
      };
    try {
      "undefined" !== typeof window && (Vm = window), "undefined" !== typeof document && (Dm = document), "undefined" !== typeof MutationObserver && (um = MutationObserver), "undefined" !== typeof performance && (Pm = performance)
    } catch (im) {}
    var tm, Jm, Am = (Vm.navigator || {}).userAgent,
      Zm = void 0 === Am ? "" : Am,
      km = Vm,
      om = Dm,
      Sm = um,
      Tm = Pm,
      rm = (km.document, !!om.documentElement && !!om.head && "function" === typeof om.addEventListener && "function" === typeof om.createElement),
      dm = ~Zm.indexOf("MSIE") || ~Zm.indexOf("Trident/"),
      sm = {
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
      Gm = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      fm = "classic",
      hm = "duotone",
      Um = "sharp",
      Nm = "sharp-duotone",
      wm = "chisel",
      Im = "etch",
      Em = "graphite",
      Bm = "jelly",
      pm = "jelly-duo",
      lm = "jelly-fill",
      Mm = "notdog",
      im = "notdog-duo",
      Wm = "slab",
      jm = "slab-press",
      qm = "thumbprint",
      zm = "utility",
      Lm = "utility-duo",
      Cm = "utility-fill",
      Rm = "whiteboard",
      Hm = [fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, Wm, jm, qm, zm, Lm, Cm, Rm],
      mx = (nm(nm(nm(nm(nm(nm(nm(nm(nm(nm(tm = {}, fm, "Classic"), hm, "Duotone"), Um, "Sharp"), Nm, "Sharp Duotone"), wm, "Chisel"), Im, "Etch"), Em, "Graphite"), Bm, "Jelly"), pm, "Jelly Duo"), lm, "Jelly Fill"), nm(nm(nm(nm(nm(nm(nm(nm(nm(tm, Mm, "Notdog"), im, "Notdog Duo"), Wm, "Slab"), jm, "Slab Press"), qm, "Thumbprint"), zm, "Utility"), Lm, "Utility Duo"), Cm, "Utility Fill"), Rm, "Whiteboard"), new Map([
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
      xx = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      Qx = {
        fak: "kit",
        "fa-kit": "kit"
      },
      ax = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Xx = (nm(nm({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Ox = {
        "kit-duotone": "fakd"
      },
      nx = "duotone-group",
      gx = "swap-opacity",
      Yx = "primary",
      vx = "secondary",
      cx = (nm(nm(nm(nm(nm(nm(nm(nm(nm(nm(Jm = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), nm(nm(nm(nm(nm(nm(nm(nm(nm(Jm, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), nm(nm({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Kx = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      yx = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      ex = yx.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Fx = [].concat(Km(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", nx, gx, Yx, vx]).concat(yx.map((function(mm) {
        return "".concat(mm, "x")
      }))).concat(ex.map((function(mm) {
        return "w-".concat(mm)
      }))),
      bx = "___FONT_AWESOME___",
      Vx = "svg-inline--fa",
      Dx = "data-fa-i2svg",
      ux = "data-fa-pseudo-element",
      Px = "data-prefix",
      tx = "data-icon",
      Jx = "fontawesome-i2svg",
      Ax = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Zx = ["::before", "::after", ":before", ":after"],
      kx = function() {
        try {
          return !0
        } catch (mm) {
          return !1
        }
      }();

    function ox(mm) {
      return new Proxy(mm, {
        get: function(mm, xm) {
          return xm in mm ? mm[xm] : mm[fm]
        }
      })
    }
    var Sx = Ym({}, sm);
    Sx[fm] = Ym(Ym(Ym(Ym({}, {
      "fa-duotone": "duotone"
    }), sm[fm]), Qx), ax);
    var Tx = ox(Sx),
      rx = Ym({}, {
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
    rx[fm] = Ym(Ym(Ym(Ym({}, {
      duotone: "fad"
    }), rx[fm]), Xx), Ox);
    var dx = ox(rx),
      sx = Ym({}, cx);
    sx[fm] = Ym(Ym({}, sx[fm]), {
      fak: "fa-kit"
    });
    var Gx = ox(sx),
      fx = Ym({}, {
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
    fx[fm] = Ym(Ym({}, fx[fm]), {
      "fa-kit": "fak"
    });
    ox(fx);
    var hx = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Ux = "fa-layers-text",
      Nx = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      wx = (ox(Ym({}, {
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
      Ix = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Ex = [].concat(Km(["kit"]), Km(Fx)),
      Bx = km.FontAwesomeConfig || {};
    if (om && "function" === typeof om.querySelector) {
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
      ].forEach((function(mm) {
        var xm = cm(mm, 2),
          Qm = xm[0],
          am = xm[1],
          Xm = function(mm) {
            return "" === mm || "false" !== mm && ("true" === mm || mm)
          }(function(mm) {
            var xm = om.querySelector("script[" + mm + "]");
            if (xm) return xm.getAttribute(mm)
          }(Qm));
        void 0 !== Xm && null !== Xm && (Bx[am] = Xm)
      }))
    }
    var px = {
      styleDefault: "solid",
      familyDefault: fm,
      cssPrefix: "fa",
      replacementClass: Vx,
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
    Bx.familyPrefix && (Bx.cssPrefix = Bx.familyPrefix);
    var lx = Ym(Ym({}, px), Bx);
    lx.autoReplaceSvg || (lx.observeMutations = !1);
    var Mx = {};
    Object.keys(px).forEach((function(mm) {
      Object.defineProperty(Mx, mm, {
        enumerable: !0,
        set: function(xm) {
          lx[mm] = xm, ix.forEach((function(mm) {
            return mm(Mx)
          }))
        },
        get: function() {
          return lx[mm]
        }
      })
    })), Object.defineProperty(Mx, "familyPrefix", {
      enumerable: !0,
      set: function(mm) {
        lx.cssPrefix = mm, ix.forEach((function(mm) {
          return mm(Mx)
        }))
      },
      get: function() {
        return lx.cssPrefix
      }
    }), km.FontAwesomeConfig = Mx;
    var ix = [];
    var Wx = 16,
      jx = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function qx() {
      for (var mm = 12, xm = ""; mm-- > 0;) xm += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return xm
    }

    function zx(mm) {
      for (var xm = [], Qm = (mm || []).length >>> 0; Qm--;) xm[Qm] = mm[Qm];
      return xm
    }

    function Lx(mm) {
      return mm.classList ? zx(mm.classList) : (mm.getAttribute("class") || "").split(" ").filter((function(mm) {
        return mm
      }))
    }

    function Cx(mm) {
      return "".concat(mm).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Rx(mm) {
      return Object.keys(mm || {}).reduce((function(xm, Qm) {
        return xm + "".concat(Qm, ": ").concat(mm[Qm].trim(), ";")
      }), "")
    }

    function Hx(mm) {
      return mm.size !== jx.size || mm.x !== jx.x || mm.y !== jx.y || mm.rotate !== jx.rotate || mm.flipX || mm.flipY
    }

    function mQ() {
      var mm = "fa",
        xm = Vx,
        Qm = Mx.cssPrefix,
        am = Mx.replacementClass,
        Xm = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Qm !== mm || am !== xm) {
        var Om = new RegExp("\\.".concat(mm, "\\-"), "g"),
          nm = new RegExp("\\--".concat(mm, "\\-"), "g"),
          gm = new RegExp("\\.".concat(xm), "g");
        Xm = Xm.replace(Om, ".".concat(Qm, "-")).replace(nm, "--".concat(Qm, "-")).replace(gm, ".".concat(am))
      }
      return Xm
    }
    var xQ = !1;

    function QQ() {
      Mx.autoAddCss && !xQ && (! function(mm) {
        if (mm && rm) {
          var xm = om.createElement("style");
          xm.setAttribute("type", "text/css"), xm.innerHTML = mm;
          for (var Qm = om.head.childNodes, am = null, Xm = Qm.length - 1; Xm > -1; Xm--) {
            var Om = Qm[Xm],
              nm = (Om.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(nm) > -1 && (am = Om)
          }
          om.head.insertBefore(xm, am)
        }
      }(mQ()), xQ = !0)
    }
    var aQ = {
        mixout: function() {
          return {
            dom: {
              css: mQ,
              insertCss: QQ
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              QQ()
            },
            beforeI2svg: function() {
              QQ()
            }
          }
        }
      },
      XQ = km || {};
    XQ[bx] || (XQ[bx] = {}), XQ[bx].styles || (XQ[bx].styles = {}), XQ[bx].hooks || (XQ[bx].hooks = {}), XQ[bx].shims || (XQ[bx].shims = []);
    var OQ = XQ[bx],
      nQ = [],
      gQ = function() {
        om.removeEventListener("DOMContentLoaded", gQ), YQ = 1, nQ.map((function(mm) {
          return mm()
        }))
      },
      YQ = !1;

    function vQ(mm) {
      var xm = mm.tag,
        Qm = mm.attributes,
        am = void 0 === Qm ? {} : Qm,
        Xm = mm.children,
        Om = void 0 === Xm ? [] : Xm;
      return "string" === typeof mm ? Cx(mm) : "<".concat(xm, " ").concat(function(mm) {
        return Object.keys(mm || {}).reduce((function(xm, Qm) {
          return xm + "".concat(Qm, '="').concat(Cx(mm[Qm]), '" ')
        }), "").trim()
      }(am), ">").concat(Om.map(vQ).join(""), "</").concat(xm, ">")
    }

    function cQ(mm, xm, Qm) {
      if (mm && mm[xm] && mm[xm][Qm]) return {
        prefix: xm,
        iconName: Qm,
        icon: mm[xm][Qm]
      }
    }
    rm && ((YQ = (om.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(om.readyState)) || om.addEventListener("DOMContentLoaded", gQ));
    var KQ = function(mm, xm, Qm, am) {
      var Xm, Om, nm, gm = Object.keys(mm),
        Ym = gm.length,
        cm = void 0 !== am ? function(mm, xm) {
          return function(Qm, am, Xm, Om) {
            return mm.call(xm, Qm, am, Xm, Om)
          }
        }(xm, am) : xm;
      for (void 0 === Qm ? (Xm = 1, nm = mm[gm[0]]) : (Xm = 0, nm = Qm); Xm < Ym; Xm++) nm = cm(nm, mm[Om = gm[Xm]], Om, mm);
      return nm
    };

    function yQ(mm) {
      return 1 !== Km(mm).length ? null : mm.codePointAt(0).toString(16)
    }

    function eQ(mm) {
      return Object.keys(mm).reduce((function(xm, Qm) {
        var am = mm[Qm];
        return !!am.icon ? xm[am.iconName] = am.icon : xm[Qm] = am, xm
      }), {})
    }

    function FQ(mm, xm) {
      var Qm = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        am = void 0 !== Qm && Qm,
        Xm = eQ(xm);
      "function" !== typeof OQ.hooks.addPack || am ? OQ.styles[mm] = Ym(Ym({}, OQ.styles[mm] || {}), Xm) : OQ.hooks.addPack(mm, eQ(xm)), "fas" === mm && FQ("fa", xm)
    }
    var bQ = OQ.styles,
      VQ = OQ.shims,
      DQ = Object.keys(Gx),
      uQ = DQ.reduce((function(mm, xm) {
        return mm[xm] = Object.keys(Gx[xm]), mm
      }), {}),
      PQ = null,
      tQ = {},
      JQ = {},
      AQ = {},
      ZQ = {},
      kQ = {};

    function oQ(mm, xm) {
      var Qm, am = xm.split("-"),
        Xm = am[0],
        Om = am.slice(1).join("-");
      return Xm !== mm || "" === Om || (Qm = Om, ~Ex.indexOf(Qm)) ? null : Om
    }
    var SQ, TQ = function() {
      var mm = function(mm) {
        return KQ(bQ, (function(xm, Qm, am) {
          return xm[am] = KQ(Qm, mm, {}), xm
        }), {})
      };
      tQ = mm((function(mm, xm, Qm) {
        (xm[3] && (mm[xm[3]] = Qm), xm[2]) && xm[2].filter((function(mm) {
          return "number" === typeof mm
        })).forEach((function(xm) {
          mm[xm.toString(16)] = Qm
        }));
        return mm
      })), JQ = mm((function(mm, xm, Qm) {
        (mm[Qm] = Qm, xm[2]) && xm[2].filter((function(mm) {
          return "string" === typeof mm
        })).forEach((function(xm) {
          mm[xm] = Qm
        }));
        return mm
      })), kQ = mm((function(mm, xm, Qm) {
        var am = xm[2];
        return mm[Qm] = Qm, am.forEach((function(xm) {
          mm[xm] = Qm
        })), mm
      }));
      var xm = "far" in bQ || Mx.autoFetchSvg,
        Qm = KQ(VQ, (function(mm, Qm) {
          var am = Qm[0],
            Xm = Qm[1],
            Om = Qm[2];
          return "far" !== Xm || xm || (Xm = "fas"), "string" === typeof am && (mm.names[am] = {
            prefix: Xm,
            iconName: Om
          }), "number" === typeof am && (mm.unicodes[am.toString(16)] = {
            prefix: Xm,
            iconName: Om
          }), mm
        }), {
          names: {},
          unicodes: {}
        });
      AQ = Qm.names, ZQ = Qm.unicodes, PQ = fQ(Mx.styleDefault, {
        family: Mx.familyDefault
      })
    };

    function rQ(mm, xm) {
      return (tQ[mm] || {})[xm]
    }

    function dQ(mm, xm) {
      return (kQ[mm] || {})[xm]
    }

    function sQ(mm) {
      return AQ[mm] || {
        prefix: null,
        iconName: null
      }
    }

    function GQ() {
      return PQ
    }
    SQ = function(mm) {
      PQ = fQ(mm.styleDefault, {
        family: Mx.familyDefault
      })
    }, ix.push(SQ), TQ();

    function fQ(mm) {
      var xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Qm = void 0 === xm ? fm : xm,
        am = Tx[Qm][mm];
      if (Qm === hm && !mm) return "fad";
      var Xm = dx[Qm][mm] || dx[Qm][am],
        Om = mm in OQ.styles ? mm : null;
      return Xm || Om || null
    }

    function hQ(mm) {
      return mm.sort().filter((function(mm, xm, Qm) {
        return Qm.indexOf(mm) === xm
      }))
    }
    var UQ = Kx.concat(xx);

    function NQ(mm) {
      var xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Qm = void 0 !== xm && xm,
        am = null,
        Xm = hQ(mm.filter((function(mm) {
          return UQ.includes(mm)
        }))),
        Om = hQ(mm.filter((function(mm) {
          return !UQ.includes(mm)
        }))),
        nm = cm(Xm.filter((function(mm) {
          return am = mm, !Gm.includes(mm)
        })), 1)[0],
        gm = void 0 === nm ? null : nm,
        Km = function(mm) {
          var xm = fm,
            Qm = DQ.reduce((function(mm, xm) {
              return mm[xm] = "".concat(Mx.cssPrefix, "-").concat(xm), mm
            }), {});
          return Hm.forEach((function(am) {
            (mm.includes(Qm[am]) || mm.some((function(mm) {
              return uQ[am].includes(mm)
            }))) && (xm = am)
          })), xm
        }(Xm),
        ym = Ym(Ym({}, function(mm) {
          var xm = [],
            Qm = null;
          return mm.forEach((function(mm) {
            var am = oQ(Mx.cssPrefix, mm);
            am ? Qm = am : mm && xm.push(mm)
          })), {
            iconName: Qm,
            rest: xm
          }
        }(Om)), {}, {
          prefix: fQ(gm, {
            family: Km
          })
        });
      return Ym(Ym(Ym({}, ym), function(mm) {
        var xm = mm.values,
          Qm = mm.family,
          am = mm.canonical,
          Xm = mm.givenPrefix,
          Om = void 0 === Xm ? "" : Xm,
          nm = mm.styles,
          gm = void 0 === nm ? {} : nm,
          Ym = mm.config,
          cm = void 0 === Ym ? {} : Ym,
          Km = Qm === hm,
          ym = xm.includes("fa-duotone") || xm.includes("fad"),
          em = "duotone" === cm.familyDefault,
          Fm = "fad" === am.prefix || "fa-duotone" === am.prefix;
        !Km && (ym || em || Fm) && (am.prefix = "fad");
        (xm.includes("fa-brands") || xm.includes("fab")) && (am.prefix = "fab");
        if (!am.prefix && wQ.includes(Qm)) {
          if (Object.keys(gm).find((function(mm) {
              return IQ.includes(mm)
            })) || cm.autoFetchSvg) {
            var bm = mx.get(Qm).defaultShortPrefixId;
            am.prefix = bm, am.iconName = dQ(am.prefix, am.iconName) || am.iconName
          }
        }
        "fa" !== am.prefix && "fa" !== Om || (am.prefix = GQ() || "fas");
        return am
      }({
        values: mm,
        family: Km,
        styles: bQ,
        config: Mx,
        canonical: ym,
        givenPrefix: am
      })), function(mm, xm, Qm) {
        var am = Qm.prefix,
          Xm = Qm.iconName;
        if (mm || !am || !Xm) return {
          prefix: am,
          iconName: Xm
        };
        var Om = "fa" === xm ? sQ(Xm) : {},
          nm = dQ(am, Xm);
        Xm = Om.iconName || nm || Xm, "far" !== (am = Om.prefix || am) || bQ.far || !bQ.fas || Mx.autoFetchSvg || (am = "fas");
        return {
          prefix: am,
          iconName: Xm
        }
      }(Qm, am, ym))
    }
    var wQ = Hm.filter((function(mm) {
        return mm !== fm || mm !== hm
      })),
      IQ = Object.keys(cx).filter((function(mm) {
        return mm !== fm
      })).map((function(mm) {
        return Object.keys(cx[mm])
      })).flat();
    var EQ = function() {
        return function(mm, xm, Qm) {
          return xm && Xm(mm.prototype, xm), Qm && Xm(mm, Qm), Object.defineProperty(mm, "prototype", {
            writable: !1
          }), mm
        }((function mm() {
          ! function(mm, xm) {
            if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
          }(this, mm), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var mm = this, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
            var Xm = Qm.reduce(this._pullDefinitions, {});
            Object.keys(Xm).forEach((function(xm) {
              mm.definitions[xm] = Ym(Ym({}, mm.definitions[xm] || {}), Xm[xm]), FQ(xm, Xm[xm]);
              var Qm = Gx[fm][xm];
              Qm && FQ(Qm, Xm[xm]), TQ()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(mm, xm) {
            var Qm = xm.prefix && xm.iconName && xm.icon ? {
              0: xm
            } : xm;
            return Object.keys(Qm).map((function(xm) {
              var am = Qm[xm],
                Xm = am.prefix,
                Om = am.iconName,
                nm = am.icon,
                gm = nm[2];
              mm[Xm] || (mm[Xm] = {}), gm.length > 0 && gm.forEach((function(xm) {
                "string" === typeof xm && (mm[Xm][xm] = nm)
              })), mm[Xm][Om] = nm
            })), mm
          }
        }])
      }(),
      BQ = [],
      pQ = {},
      lQ = {},
      MQ = Object.keys(lQ);

    function iQ(mm, xm) {
      for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm];
      return (pQ[mm] || []).forEach((function(mm) {
        xm = mm.apply(null, [xm].concat(am))
      })), xm
    }

    function WQ(mm) {
      for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
      (pQ[mm] || []).forEach((function(mm) {
        mm.apply(null, Qm)
      }))
    }

    function jQ() {
      var mm = arguments[0],
        xm = Array.prototype.slice.call(arguments, 1);
      return lQ[mm] ? lQ[mm].apply(null, xm) : void 0
    }

    function qQ(mm) {
      "fa" === mm.prefix && (mm.prefix = "fas");
      var xm = mm.iconName,
        Qm = mm.prefix || GQ();
      if (xm) return xm = dQ(Qm, xm) || xm, cQ(zQ.definitions, Qm, xm) || cQ(OQ.styles, Qm, xm)
    }
    var zQ = new EQ,
      LQ = {
        i2svg: function() {
          var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return rm ? (WQ("beforeI2svg", mm), jQ("pseudoElements2svg", mm), jQ("i2svg", mm)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var mm, xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qm = xm.autoReplaceSvgRoot;
          !1 === Mx.autoReplaceSvg && (Mx.autoReplaceSvg = !0), Mx.observeMutations = !0, mm = function() {
            RQ({
              autoReplaceSvgRoot: Qm
            }), WQ("watch", xm)
          }, rm && (YQ ? setTimeout(mm, 0) : nQ.push(mm))
        }
      },
      CQ = {
        noAuto: function() {
          Mx.autoReplaceSvg = !1, Mx.observeMutations = !1, WQ("noAuto")
        },
        config: Mx,
        dom: LQ,
        parse: {
          icon: function(mm) {
            if (null === mm) return null;
            if ("object" === em(mm) && mm.prefix && mm.iconName) return {
              prefix: mm.prefix,
              iconName: dQ(mm.prefix, mm.iconName) || mm.iconName
            };
            if (Array.isArray(mm) && 2 === mm.length) {
              var xm = 0 === mm[1].indexOf("fa-") ? mm[1].slice(3) : mm[1],
                Qm = fQ(mm[0]);
              return {
                prefix: Qm,
                iconName: dQ(Qm, xm) || xm
              }
            }
            if ("string" === typeof mm && (mm.indexOf("".concat(Mx.cssPrefix, "-")) > -1 || mm.match(hx))) {
              var am = NQ(mm.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: am.prefix || GQ(),
                iconName: dQ(am.prefix, am.iconName) || am.iconName
              }
            }
            if ("string" === typeof mm) {
              var Xm = GQ();
              return {
                prefix: Xm,
                iconName: dQ(Xm, mm) || mm
              }
            }
          }
        },
        library: zQ,
        findIconDefinition: qQ,
        toHtml: vQ
      },
      RQ = function() {
        var mm = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          xm = void 0 === mm ? om : mm;
        (Object.keys(OQ.styles).length > 0 || Mx.autoFetchSvg) && rm && Mx.autoReplaceSvg && CQ.dom.i2svg({
          node: xm
        })
      };

    function HQ(mm, xm) {
      return Object.defineProperty(mm, "abstract", {
        get: xm
      }), Object.defineProperty(mm, "html", {
        get: function() {
          return mm.abstract.map((function(mm) {
            return vQ(mm)
          }))
        }
      }), Object.defineProperty(mm, "node", {
        get: function() {
          if (rm) {
            var xm = om.createElement("div");
            return xm.innerHTML = mm.html, xm.children
          }
        }
      }), mm
    }

    function ma(mm) {
      var xm = mm.icons,
        Qm = xm.main,
        am = xm.mask,
        Xm = mm.prefix,
        Om = mm.iconName,
        nm = mm.transform,
        gm = mm.symbol,
        cm = mm.maskId,
        Km = mm.extra,
        ym = mm.watchable,
        em = void 0 !== ym && ym,
        Fm = am.found ? am : Qm,
        bm = Fm.width,
        Vm = Fm.height,
        Dm = [Mx.replacementClass, Om ? "".concat(Mx.cssPrefix, "-").concat(Om) : ""].filter((function(mm) {
          return -1 === Km.classes.indexOf(mm)
        })).filter((function(mm) {
          return "" !== mm || !!mm
        })).concat(Km.classes).join(" "),
        um = {
          children: [],
          attributes: Ym(Ym({}, Km.attributes), {}, {
            "data-prefix": Xm,
            "data-icon": Om,
            class: Dm,
            role: Km.attributes.role || "img",
            viewBox: "0 0 ".concat(bm, " ").concat(Vm)
          })
        };
      (function(mm) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(xm) {
          return xm in mm
        }))
      })(Km.attributes) || Km.attributes["aria-hidden"] || (um.attributes["aria-hidden"] = "true"), em && (um.attributes[Dx] = "");
      var Pm = Ym(Ym({}, um), {}, {
          prefix: Xm,
          iconName: Om,
          main: Qm,
          mask: am,
          maskId: cm,
          transform: nm,
          symbol: gm,
          styles: Ym({}, Km.styles)
        }),
        tm = am.found && Qm.found ? jQ("generateAbstractMask", Pm) || {
          children: [],
          attributes: {}
        } : jQ("generateAbstractIcon", Pm) || {
          children: [],
          attributes: {}
        },
        Jm = tm.children,
        Am = tm.attributes;
      return Pm.children = Jm, Pm.attributes = Am, gm ? function(mm) {
        var xm = mm.prefix,
          Qm = mm.iconName,
          am = mm.children,
          Xm = mm.attributes,
          Om = mm.symbol,
          nm = !0 === Om ? "".concat(xm, "-").concat(Mx.cssPrefix, "-").concat(Qm) : Om;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Ym(Ym({}, Xm), {}, {
              id: nm
            }),
            children: am
          }]
        }]
      }(Pm) : function(mm) {
        var xm = mm.children,
          Qm = mm.main,
          am = mm.mask,
          Xm = mm.attributes,
          Om = mm.styles,
          nm = mm.transform;
        if (Hx(nm) && Qm.found && !am.found) {
          var gm = {
            x: Qm.width / Qm.height / 2,
            y: .5
          };
          Xm.style = Rx(Ym(Ym({}, Om), {}, {
            "transform-origin": "".concat(gm.x + nm.x / 16, "em ").concat(gm.y + nm.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Xm,
          children: xm
        }]
      }(Pm)
    }

    function xa(mm) {
      var xm = mm.content,
        Qm = mm.width,
        am = mm.height,
        Xm = mm.transform,
        Om = mm.extra,
        nm = mm.watchable,
        gm = void 0 !== nm && nm,
        cm = Ym(Ym({}, Om.attributes), {}, {
          class: Om.classes.join(" ")
        });
      gm && (cm[Dx] = "");
      var Km = Ym({}, Om.styles);
      Hx(Xm) && (Km.transform = function(mm) {
        var xm = mm.transform,
          Qm = mm.width,
          am = void 0 === Qm ? 16 : Qm,
          Xm = mm.height,
          Om = void 0 === Xm ? 16 : Xm,
          nm = mm.startCentered,
          gm = void 0 !== nm && nm,
          Ym = "";
        return Ym += gm && dm ? "translate(".concat(xm.x / Wx - am / 2, "em, ").concat(xm.y / Wx - Om / 2, "em) ") : gm ? "translate(calc(-50% + ".concat(xm.x / Wx, "em), calc(-50% + ").concat(xm.y / Wx, "em)) ") : "translate(".concat(xm.x / Wx, "em, ").concat(xm.y / Wx, "em) "), Ym += "scale(".concat(xm.size / Wx * (xm.flipX ? -1 : 1), ", ").concat(xm.size / Wx * (xm.flipY ? -1 : 1), ") "), Ym + "rotate(".concat(xm.rotate, "deg) ")
      }({
        transform: Xm,
        startCentered: !0,
        width: Qm,
        height: am
      }), Km["-webkit-transform"] = Km.transform);
      var ym = Rx(Km);
      ym.length > 0 && (cm.style = ym);
      var em = [];
      return em.push({
        tag: "span",
        attributes: cm,
        children: [xm]
      }), em
    }
    var Qa = OQ.styles;

    function aa(mm) {
      var xm = mm[0],
        Qm = mm[1],
        am = cm(mm.slice(4), 1)[0];
      return {
        found: !0,
        width: xm,
        height: Qm,
        icon: Array.isArray(am) ? {
          tag: "g",
          attributes: {
            class: "".concat(Mx.cssPrefix, "-").concat(Ix.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Mx.cssPrefix, "-").concat(Ix.SECONDARY),
              fill: "currentColor",
              d: am[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Mx.cssPrefix, "-").concat(Ix.PRIMARY),
              fill: "currentColor",
              d: am[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: am
          }
        }
      }
    }
    var Xa = {
      found: !1,
      width: 512,
      height: 512
    };

    function Oa(mm, xm) {
      var Qm = xm;
      return "fa" === xm && null !== Mx.styleDefault && (xm = GQ()), new Promise((function(am, Xm) {
        if ("fa" === Qm) {
          var Om = sQ(mm) || {};
          mm = Om.iconName || mm, xm = Om.prefix || xm
        }
        if (mm && xm && Qa[xm] && Qa[xm][mm]) return am(aa(Qa[xm][mm]));
        ! function(mm, xm) {
          kx || Mx.showMissingIcons || !mm || console.error('Icon with name "'.concat(mm, '" and prefix "').concat(xm, '" is missing.'))
        }(mm, xm), am(Ym(Ym({}, Xa), {}, {
          icon: Mx.showMissingIcons && mm && jQ("missingIconAbstract") || {}
        }))
      }))
    }
    var na = function() {},
      ga = Mx.measurePerformance && Tm && Tm.mark && Tm.measure ? Tm : {
        mark: na,
        measure: na
      },
      Ya = 'FA "7.2.0"',
      va = function(mm) {
        ga.mark("".concat(Ya, " ").concat(mm, " ends")), ga.measure("".concat(Ya, " ").concat(mm), "".concat(Ya, " ").concat(mm, " begins"), "".concat(Ya, " ").concat(mm, " ends"))
      },
      ca = function(mm) {
        return ga.mark("".concat(Ya, " ").concat(mm, " begins")),
          function() {
            return va(mm)
          }
      },
      Ka = function() {};

    function ya(mm) {
      return "string" === typeof(mm.getAttribute ? mm.getAttribute(Dx) : null)
    }

    function ea(mm) {
      return om.createElementNS("http://www.w3.org/2000/svg", mm)
    }

    function Fa(mm) {
      return om.createElement(mm)
    }

    function ba(mm) {
      var xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Qm = void 0 === xm ? "svg" === mm.tag ? ea : Fa : xm;
      if ("string" === typeof mm) return om.createTextNode(mm);
      var am = Qm(mm.tag);
      return Object.keys(mm.attributes || []).forEach((function(xm) {
        am.setAttribute(xm, mm.attributes[xm])
      })), (mm.children || []).forEach((function(mm) {
        am.appendChild(ba(mm, {
          ceFn: Qm
        }))
      })), am
    }
    var Va = {
      replace: function(mm) {
        var xm = mm[0];
        if (xm.parentNode)
          if (mm[1].forEach((function(mm) {
              xm.parentNode.insertBefore(ba(mm), xm)
            })), null === xm.getAttribute(Dx) && Mx.keepOriginalSource) {
            var Qm = om.createComment(function(mm) {
              var xm = " ".concat(mm.outerHTML, " ");
              return "".concat(xm, "Font Awesome fontawesome.com ")
            }(xm));
            xm.parentNode.replaceChild(Qm, xm)
          } else xm.remove()
      },
      nest: function(mm) {
        var xm = mm[0],
          Qm = mm[1];
        if (~Lx(xm).indexOf(Mx.replacementClass)) return Va.replace(mm);
        var am = new RegExp("".concat(Mx.cssPrefix, "-.*"));
        if (delete Qm[0].attributes.id, Qm[0].attributes.class) {
          var Xm = Qm[0].attributes.class.split(" ").reduce((function(mm, xm) {
            return xm === Mx.replacementClass || xm.match(am) ? mm.toSvg.push(xm) : mm.toNode.push(xm), mm
          }), {
            toNode: [],
            toSvg: []
          });
          Qm[0].attributes.class = Xm.toSvg.join(" "), 0 === Xm.toNode.length ? xm.removeAttribute("class") : xm.setAttribute("class", Xm.toNode.join(" "))
        }
        var Om = Qm.map((function(mm) {
          return vQ(mm)
        })).join("\n");
        xm.setAttribute(Dx, ""), xm.innerHTML = Om
      }
    };

    function Da(mm) {
      mm()
    }

    function ua(mm, xm) {
      var Qm = "function" === typeof xm ? xm : Ka;
      if (0 === mm.length) Qm();
      else {
        var am = Da;
        "async" === Mx.mutateApproach && (am = km.requestAnimationFrame || Da), am((function() {
          var xm = !0 === Mx.autoReplaceSvg ? Va.replace : Va[Mx.autoReplaceSvg] || Va.replace,
            am = ca("mutate");
          mm.map(xm), am(), Qm()
        }))
      }
    }
    var Pa = !1;

    function ta() {
      Pa = !0
    }

    function Ja() {
      Pa = !1
    }
    var Aa = null;

    function Za(mm) {
      if (Sm && Mx.observeMutations) {
        var xm = mm.treeCallback,
          Qm = void 0 === xm ? Ka : xm,
          am = mm.nodeCallback,
          Xm = void 0 === am ? Ka : am,
          Om = mm.pseudoElementsCallback,
          nm = void 0 === Om ? Ka : Om,
          gm = mm.observeMutationsRoot,
          Ym = void 0 === gm ? om : gm;
        Aa = new Sm((function(mm) {
          if (!Pa) {
            var xm = GQ();
            zx(mm).forEach((function(mm) {
              if ("childList" === mm.type && mm.addedNodes.length > 0 && !ya(mm.addedNodes[0]) && (Mx.searchPseudoElements && nm(mm.target), Qm(mm.target)), "attributes" === mm.type && mm.target.parentNode && Mx.searchPseudoElements && nm([mm.target], !0), "attributes" === mm.type && ya(mm.target) && ~wx.indexOf(mm.attributeName))
                if ("class" === mm.attributeName && function(mm) {
                    var xm = mm.getAttribute ? mm.getAttribute(Px) : null,
                      Qm = mm.getAttribute ? mm.getAttribute(tx) : null;
                    return xm && Qm
                  }(mm.target)) {
                  var am = NQ(Lx(mm.target)),
                    Om = am.prefix,
                    gm = am.iconName;
                  mm.target.setAttribute(Px, Om || xm), gm && mm.target.setAttribute(tx, gm)
                } else(Ym = mm.target) && Ym.classList && Ym.classList.contains && Ym.classList.contains(Mx.replacementClass) && Xm(mm.target);
              var Ym
            }))
          }
        })), rm && Aa.observe(Ym, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function ka(mm) {
      var xm, Qm, am = mm.getAttribute("data-prefix"),
        Xm = mm.getAttribute("data-icon"),
        Om = void 0 !== mm.innerText ? mm.innerText.trim() : "",
        nm = NQ(Lx(mm));
      return nm.prefix || (nm.prefix = GQ()), am && Xm && (nm.prefix = am, nm.iconName = Xm), nm.iconName && nm.prefix || (nm.prefix && Om.length > 0 && (nm.iconName = (xm = nm.prefix, Qm = mm.innerText, (JQ[xm] || {})[Qm] || rQ(nm.prefix, yQ(mm.innerText)))), !nm.iconName && Mx.autoFetchSvg && mm.firstChild && mm.firstChild.nodeType === Node.TEXT_NODE && (nm.iconName = mm.firstChild.data)), nm
    }

    function oa(mm) {
      var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Qm = ka(mm),
        am = Qm.iconName,
        Xm = Qm.prefix,
        Om = Qm.rest,
        nm = function(mm) {
          return zx(mm.attributes).reduce((function(mm, xm) {
            return "class" !== mm.name && "style" !== mm.name && (mm[xm.name] = xm.value), mm
          }), {})
        }(mm),
        gm = iQ("parseNodeAttributes", {}, mm),
        cm = xm.styleParser ? function(mm) {
          var xm = mm.getAttribute("style"),
            Qm = [];
          return xm && (Qm = xm.split(";").reduce((function(mm, xm) {
            var Qm = xm.split(":"),
              am = Qm[0],
              Xm = Qm.slice(1);
            return am && Xm.length > 0 && (mm[am] = Xm.join(":").trim()), mm
          }), {})), Qm
        }(mm) : [];
      return Ym({
        iconName: am,
        prefix: Xm,
        transform: jx,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Om,
          styles: cm,
          attributes: nm
        }
      }, gm)
    }
    var Sa = OQ.styles;

    function Ta(mm) {
      var xm = "nest" === Mx.autoReplaceSvg ? oa(mm, {
        styleParser: !1
      }) : oa(mm);
      return ~xm.extra.classes.indexOf(Ux) ? jQ("generateLayersText", mm, xm) : jQ("generateSvgReplacementMutation", mm, xm)
    }

    function ra(mm) {
      var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!rm) return Promise.resolve();
      var Qm = om.documentElement.classList,
        am = function(mm) {
          return Qm.add("".concat(Jx, "-").concat(mm))
        },
        Xm = function(mm) {
          return Qm.remove("".concat(Jx, "-").concat(mm))
        },
        Om = Mx.autoFetchSvg ? [].concat(Km(xx), Km(Kx)) : Gm.concat(Object.keys(Sa));
      Om.includes("fa") || Om.push("fa");
      var nm = [".".concat(Ux, ":not([").concat(Dx, "])")].concat(Om.map((function(mm) {
        return ".".concat(mm, ":not([").concat(Dx, "])")
      }))).join(", ");
      if (0 === nm.length) return Promise.resolve();
      var gm = [];
      try {
        gm = zx(mm.querySelectorAll(nm))
      } catch (ym) {}
      if (!(gm.length > 0)) return Promise.resolve();
      am("pending"), Xm("complete");
      var Ym = ca("onTree"),
        cm = gm.reduce((function(mm, xm) {
          try {
            var Qm = Ta(xm);
            Qm && mm.push(Qm)
          } catch (ym) {
            kx || "MissingIcon" === ym.name && console.error(ym)
          }
          return mm
        }), []);
      return new Promise((function(mm, Qm) {
        Promise.all(cm).then((function(Qm) {
          ua(Qm, (function() {
            am("active"), am("complete"), Xm("pending"), "function" === typeof xm && xm(), Ym(), mm()
          }))
        })).catch((function(mm) {
          Ym(), Qm(mm)
        }))
      }))
    }

    function da(mm) {
      var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Ta(mm).then((function(mm) {
        mm && ua([mm], xm)
      }))
    }
    var sa = function(mm) {
        var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qm = xm.transform,
          am = void 0 === Qm ? jx : Qm,
          Xm = xm.symbol,
          Om = void 0 !== Xm && Xm,
          nm = xm.mask,
          gm = void 0 === nm ? null : nm,
          cm = xm.maskId,
          Km = void 0 === cm ? null : cm,
          ym = xm.classes,
          em = void 0 === ym ? [] : ym,
          Fm = xm.attributes,
          bm = void 0 === Fm ? {} : Fm,
          Vm = xm.styles,
          Dm = void 0 === Vm ? {} : Vm;
        if (mm) {
          var um = mm.prefix,
            Pm = mm.iconName,
            tm = mm.icon;
          return HQ(Ym({
            type: "icon"
          }, mm), (function() {
            return WQ("beforeDOMElementCreation", {
              iconDefinition: mm,
              params: xm
            }), ma({
              icons: {
                main: aa(tm),
                mask: gm ? aa(gm.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: um,
              iconName: Pm,
              transform: Ym(Ym({}, jx), am),
              symbol: Om,
              maskId: Km,
              extra: {
                attributes: bm,
                styles: Dm,
                classes: em
              }
            })
          }))
        }
      },
      Ga = {
        mixout: function() {
          return {
            icon: (mm = sa, function(xm) {
              var Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                am = (xm || {}).icon ? xm : qQ(xm || {}),
                Xm = Qm.mask;
              return Xm && (Xm = (Xm || {}).icon ? Xm : qQ(Xm || {})), mm(am, Ym(Ym({}, Qm), {}, {
                mask: Xm
              }))
            })
          };
          var mm
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(mm) {
              return mm.treeCallback = ra, mm.nodeCallback = da, mm
            }
          }
        },
        provides: function(mm) {
          mm.i2svg = function(mm) {
            var xm = mm.node,
              Qm = void 0 === xm ? om : xm,
              am = mm.callback;
            return ra(Qm, void 0 === am ? function() {} : am)
          }, mm.generateSvgReplacementMutation = function(mm, xm) {
            var Qm = xm.iconName,
              am = xm.prefix,
              Xm = xm.transform,
              Om = xm.symbol,
              nm = xm.mask,
              gm = xm.maskId,
              Ym = xm.extra;
            return new Promise((function(xm, Km) {
              Promise.all([Oa(Qm, am), nm.iconName ? Oa(nm.iconName, nm.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(nm) {
                var Km = cm(nm, 2),
                  ym = Km[0],
                  em = Km[1];
                xm([mm, ma({
                  icons: {
                    main: ym,
                    mask: em
                  },
                  prefix: am,
                  iconName: Qm,
                  transform: Xm,
                  symbol: Om,
                  maskId: gm,
                  extra: Ym,
                  watchable: !0
                })])
              })).catch(Km)
            }))
          }, mm.generateAbstractIcon = function(mm) {
            var xm, Qm = mm.children,
              am = mm.attributes,
              Xm = mm.main,
              Om = mm.transform,
              nm = Rx(mm.styles);
            return nm.length > 0 && (am.style = nm), Hx(Om) && (xm = jQ("generateAbstractTransformGrouping", {
              main: Xm,
              transform: Om,
              containerWidth: Xm.width,
              iconWidth: Xm.width
            })), Qm.push(xm || Xm.icon), {
              children: Qm,
              attributes: am
            }
          }
        }
      },
      fa = {
        mixout: function() {
          return {
            layer: function(mm) {
              var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qm = xm.classes,
                am = void 0 === Qm ? [] : Qm;
              return HQ({
                type: "layer"
              }, (function() {
                WQ("beforeDOMElementCreation", {
                  assembler: mm,
                  params: xm
                });
                var Qm = [];
                return mm((function(mm) {
                  Array.isArray(mm) ? mm.map((function(mm) {
                    Qm = Qm.concat(mm.abstract)
                  })) : Qm = Qm.concat(mm.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Mx.cssPrefix, "-layers")].concat(Km(am)).join(" ")
                  },
                  children: Qm
                }]
              }))
            }
          }
        }
      },
      ha = {
        mixout: function() {
          return {
            counter: function(mm) {
              var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qm = xm.title,
                am = void 0 === Qm ? null : Qm,
                Xm = xm.classes,
                Om = void 0 === Xm ? [] : Xm,
                nm = xm.attributes,
                gm = void 0 === nm ? {} : nm,
                cm = xm.styles,
                ym = void 0 === cm ? {} : cm;
              return HQ({
                type: "counter",
                content: mm
              }, (function() {
                return WQ("beforeDOMElementCreation", {
                    content: mm,
                    params: xm
                  }),
                  function(mm) {
                    var xm = mm.content,
                      Qm = mm.extra,
                      am = Ym(Ym({}, Qm.attributes), {}, {
                        class: Qm.classes.join(" ")
                      }),
                      Xm = Rx(Qm.styles);
                    Xm.length > 0 && (am.style = Xm);
                    var Om = [];
                    return Om.push({
                      tag: "span",
                      attributes: am,
                      children: [xm]
                    }), Om
                  }({
                    content: mm.toString(),
                    title: am,
                    extra: {
                      attributes: gm,
                      styles: ym,
                      classes: ["".concat(Mx.cssPrefix, "-layers-counter")].concat(Km(Om))
                    }
                  })
              }))
            }
          }
        }
      },
      Ua = {
        mixout: function() {
          return {
            text: function(mm) {
              var xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qm = xm.transform,
                am = void 0 === Qm ? jx : Qm,
                Xm = xm.classes,
                Om = void 0 === Xm ? [] : Xm,
                nm = xm.attributes,
                gm = void 0 === nm ? {} : nm,
                cm = xm.styles,
                ym = void 0 === cm ? {} : cm;
              return HQ({
                type: "text",
                content: mm
              }, (function() {
                return WQ("beforeDOMElementCreation", {
                  content: mm,
                  params: xm
                }), xa({
                  content: mm,
                  transform: Ym(Ym({}, jx), am),
                  extra: {
                    attributes: gm,
                    styles: ym,
                    classes: ["".concat(Mx.cssPrefix, "-layers-text")].concat(Km(Om))
                  }
                })
              }))
            }
          }
        },
        provides: function(mm) {
          mm.generateLayersText = function(mm, xm) {
            var Qm = xm.transform,
              am = xm.extra,
              Xm = null,
              Om = null;
            if (dm) {
              var nm = parseInt(getComputedStyle(mm).fontSize, 10),
                gm = mm.getBoundingClientRect();
              Xm = gm.width / nm, Om = gm.height / nm
            }
            return Promise.resolve([mm, xa({
              content: mm.innerHTML,
              width: Xm,
              height: Om,
              transform: Qm,
              extra: am,
              watchable: !0
            })])
          }
        }
      },
      Na = new RegExp('"', "ug"),
      wa = [1105920, 1112319],
      Ia = Ym(Ym(Ym(Ym({}, {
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
      Ea = Object.keys(Ia).reduce((function(mm, xm) {
        return mm[xm.toLowerCase()] = Ia[xm], mm
      }), {}),
      Ba = Object.keys(Ea).reduce((function(mm, xm) {
        var Qm = Ea[xm];
        return mm[xm] = Qm[900] || Km(Object.entries(Qm))[0][1], mm
      }), {});

    function pa(mm, xm) {
      var Qm = "".concat("data-fa-pseudo-element-pending").concat(xm.replace(":", "-"));
      return new Promise((function(am, Xm) {
        if (null !== mm.getAttribute(Qm)) return am();
        var Om = zx(mm.children).filter((function(mm) {
            return mm.getAttribute(ux) === xm
          }))[0],
          nm = km.getComputedStyle(mm, xm),
          gm = nm.getPropertyValue("font-family"),
          cm = gm.match(Nx),
          ym = nm.getPropertyValue("font-weight"),
          em = nm.getPropertyValue("content");
        if (Om && !cm) return mm.removeChild(Om), am();
        if (cm && "none" !== em && "" !== em) {
          var Fm = nm.getPropertyValue("content"),
            bm = function(mm, xm) {
              var Qm = mm.replace(/^['"]|['"]$/g, "").toLowerCase(),
                am = parseInt(xm),
                Xm = isNaN(am) ? "normal" : am;
              return (Ea[Qm] || {})[Xm] || Ba[Qm]
            }(gm, ym),
            Vm = function(mm) {
              return yQ(Km(mm.replace(Na, ""))[0] || "")
            }(Fm),
            Dm = cm[0].startsWith("FontAwesome"),
            um = function(mm) {
              var xm = mm.getPropertyValue("font-feature-settings").includes("ss01"),
                Qm = mm.getPropertyValue("content").replace(Na, ""),
                am = Qm.codePointAt(0),
                Xm = am >= wa[0] && am <= wa[1],
                Om = 2 === Qm.length && Qm[0] === Qm[1];
              return Xm || Om || xm
            }(nm),
            Pm = rQ(bm, Vm),
            tm = Pm;
          if (Dm) {
            var Jm = function(mm) {
              var xm = ZQ[mm],
                Qm = rQ("fas", mm);
              return xm || (Qm ? {
                prefix: "fas",
                iconName: Qm
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Vm);
            Jm.iconName && Jm.prefix && (Pm = Jm.iconName, bm = Jm.prefix)
          }
          if (!Pm || um || Om && Om.getAttribute(Px) === bm && Om.getAttribute(tx) === tm) am();
          else {
            mm.setAttribute(Qm, tm), Om && mm.removeChild(Om);
            var Am = {
                iconName: null,
                prefix: null,
                transform: jx,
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
              Zm = Am.extra;
            Zm.attributes[ux] = xm, Oa(Pm, bm).then((function(Xm) {
              var Om = ma(Ym(Ym({}, Am), {}, {
                  icons: {
                    main: Xm,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: bm,
                  iconName: tm,
                  extra: Zm,
                  watchable: !0
                })),
                nm = om.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === xm ? mm.insertBefore(nm, mm.firstChild) : mm.appendChild(nm), nm.outerHTML = Om.map((function(mm) {
                return vQ(mm)
              })).join("\n"), mm.removeAttribute(Qm), am()
            })).catch(Xm)
          }
        } else am()
      }))
    }

    function la(mm) {
      return Promise.all([pa(mm, "::before"), pa(mm, "::after")])
    }

    function Ma(mm) {
      return mm.parentNode !== document.head && !~Ax.indexOf(mm.tagName.toUpperCase()) && !mm.getAttribute(ux) && (!mm.parentNode || "svg" !== mm.parentNode.tagName)
    }
    var ia = function(mm) {
        return !!mm && Zx.some((function(xm) {
          return mm.includes(xm)
        }))
      },
      Wa = function(mm) {
        if (!mm) return [];
        var xm = new Set,
          Qm = mm.split(/,(?![^()]*\))/).map((function(mm) {
            return mm.trim()
          }));
        Qm = Qm.flatMap((function(mm) {
          return mm.includes("(") ? mm : mm.split(",").map((function(mm) {
            return mm.trim()
          }))
        }));
        var am, Xm = Om(Qm);
        try {
          for (Xm.s(); !(am = Xm.n()).done;) {
            var nm = am.value;
            if (ia(nm)) {
              var gm = Zx.reduce((function(mm, xm) {
                return mm.replace(xm, "")
              }), nm);
              "" !== gm && "*" !== gm && xm.add(gm)
            }
          }
        } catch (Ym) {
          Xm.e(Ym)
        } finally {
          Xm.f()
        }
        return xm
      };

    function ja(mm) {
      if (rm) {
        var xm;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) xm = mm;
        else if (Mx.searchPseudoElementsFullScan) xm = mm.querySelectorAll("*");
        else {
          var Qm, am = new Set,
            Xm = Om(document.styleSheets);
          try {
            for (Xm.s(); !(Qm = Xm.n()).done;) {
              var nm = Qm.value;
              try {
                var gm, Ym = Om(nm.cssRules);
                try {
                  for (Ym.s(); !(gm = Ym.n()).done;) {
                    var cm, Km = gm.value,
                      ym = Om(Wa(Km.selectorText));
                    try {
                      for (ym.s(); !(cm = ym.n()).done;) {
                        var em = cm.value;
                        am.add(em)
                      }
                    } catch (bm) {
                      ym.e(bm)
                    } finally {
                      ym.f()
                    }
                  }
                } catch (bm) {
                  Ym.e(bm)
                } finally {
                  Ym.f()
                }
              } catch (Vm) {
                Mx.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(nm.href, " (").concat(Vm.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (bm) {
            Xm.e(bm)
          } finally {
            Xm.f()
          }
          if (!am.size) return;
          var Fm = Array.from(am).join(", ");
          try {
            xm = mm.querySelectorAll(Fm)
          } catch (Dm) {}
        }
        return new Promise((function(mm, Qm) {
          var am = zx(xm).filter(Ma).map(la),
            Xm = ca("searchPseudoElements");
          ta(), Promise.all(am).then((function() {
            Xm(), Ja(), mm()
          })).catch((function() {
            Xm(), Ja(), Qm()
          }))
        }))
      }
    }
    var qa = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(mm) {
              return mm.pseudoElementsCallback = ja, mm
            }
          }
        },
        provides: function(mm) {
          mm.pseudoElements2svg = function(mm) {
            var xm = mm.node,
              Qm = void 0 === xm ? om : xm;
            Mx.searchPseudoElements && ja(Qm)
          }
        }
      },
      za = !1,
      La = function(mm) {
        return mm.toLowerCase().split(" ").reduce((function(mm, xm) {
          var Qm = xm.toLowerCase().split("-"),
            am = Qm[0],
            Xm = Qm.slice(1).join("-");
          if (am && "h" === Xm) return mm.flipX = !0, mm;
          if (am && "v" === Xm) return mm.flipY = !0, mm;
          if (Xm = parseFloat(Xm), isNaN(Xm)) return mm;
          switch (am) {
            case "grow":
              mm.size = mm.size + Xm;
              break;
            case "shrink":
              mm.size = mm.size - Xm;
              break;
            case "left":
              mm.x = mm.x - Xm;
              break;
            case "right":
              mm.x = mm.x + Xm;
              break;
            case "up":
              mm.y = mm.y - Xm;
              break;
            case "down":
              mm.y = mm.y + Xm;
              break;
            case "rotate":
              mm.rotate = mm.rotate + Xm
          }
          return mm
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Ca = {
        mixout: function() {
          return {
            parse: {
              transform: function(mm) {
                return La(mm)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(mm, xm) {
              var Qm = xm.getAttribute("data-fa-transform");
              return Qm && (mm.transform = La(Qm)), mm
            }
          }
        },
        provides: function(mm) {
          mm.generateAbstractTransformGrouping = function(mm) {
            var xm = mm.main,
              Qm = mm.transform,
              am = mm.containerWidth,
              Xm = mm.iconWidth,
              Om = {
                transform: "translate(".concat(am / 2, " 256)")
              },
              nm = "translate(".concat(32 * Qm.x, ", ").concat(32 * Qm.y, ") "),
              gm = "scale(".concat(Qm.size / 16 * (Qm.flipX ? -1 : 1), ", ").concat(Qm.size / 16 * (Qm.flipY ? -1 : 1), ") "),
              cm = "rotate(".concat(Qm.rotate, " 0 0)"),
              Km = {
                outer: Om,
                inner: {
                  transform: "".concat(nm, " ").concat(gm, " ").concat(cm)
                },
                path: {
                  transform: "translate(".concat(Xm / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Ym({}, Km.outer),
              children: [{
                tag: "g",
                attributes: Ym({}, Km.inner),
                children: [{
                  tag: xm.icon.tag,
                  children: xm.icon.children,
                  attributes: Ym(Ym({}, xm.icon.attributes), Km.path)
                }]
              }]
            }
          }
        }
      },
      Ra = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Ha(mm) {
      var xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return mm.attributes && (mm.attributes.fill || xm) && (mm.attributes.fill = "black"), mm
    }
    var mX = {
        hooks: function() {
          return {
            parseNodeAttributes: function(mm, xm) {
              var Qm = xm.getAttribute("data-fa-mask"),
                am = Qm ? NQ(Qm.split(" ").map((function(mm) {
                  return mm.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return am.prefix || (am.prefix = GQ()), mm.mask = am, mm.maskId = xm.getAttribute("data-fa-mask-id"), mm
            }
          }
        },
        provides: function(mm) {
          mm.generateAbstractMask = function(mm) {
            var xm, Qm = mm.children,
              am = mm.attributes,
              Xm = mm.main,
              Om = mm.mask,
              nm = mm.maskId,
              gm = mm.transform,
              cm = Xm.width,
              Km = Xm.icon,
              ym = Om.width,
              em = Om.icon,
              Fm = function(mm) {
                var xm = mm.transform,
                  Qm = mm.containerWidth,
                  am = mm.iconWidth,
                  Xm = {
                    transform: "translate(".concat(Qm / 2, " 256)")
                  },
                  Om = "translate(".concat(32 * xm.x, ", ").concat(32 * xm.y, ") "),
                  nm = "scale(".concat(xm.size / 16 * (xm.flipX ? -1 : 1), ", ").concat(xm.size / 16 * (xm.flipY ? -1 : 1), ") "),
                  gm = "rotate(".concat(xm.rotate, " 0 0)");
                return {
                  outer: Xm,
                  inner: {
                    transform: "".concat(Om, " ").concat(nm, " ").concat(gm)
                  },
                  path: {
                    transform: "translate(".concat(am / 2 * -1, " -256)")
                  }
                }
              }({
                transform: gm,
                containerWidth: ym,
                iconWidth: cm
              }),
              bm = {
                tag: "rect",
                attributes: Ym(Ym({}, Ra), {}, {
                  fill: "white"
                })
              },
              Vm = Km.children ? {
                children: Km.children.map(Ha)
              } : {},
              Dm = {
                tag: "g",
                attributes: Ym({}, Fm.inner),
                children: [Ha(Ym({
                  tag: Km.tag,
                  attributes: Ym(Ym({}, Km.attributes), Fm.path)
                }, Vm))]
              },
              um = {
                tag: "g",
                attributes: Ym({}, Fm.outer),
                children: [Dm]
              },
              Pm = "mask-".concat(nm || qx()),
              tm = "clip-".concat(nm || qx()),
              Jm = {
                tag: "mask",
                attributes: Ym(Ym({}, Ra), {}, {
                  id: Pm,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [bm, um]
              },
              Am = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: tm
                  },
                  children: (xm = em, "g" === xm.tag ? xm.children : [xm])
                }, Jm]
              };
            return Qm.push(Am, {
              tag: "rect",
              attributes: Ym({
                fill: "currentColor",
                "clip-path": "url(#".concat(tm, ")"),
                mask: "url(#".concat(Pm, ")")
              }, Ra)
            }), {
              children: Qm,
              attributes: am
            }
          }
        }
      },
      xX = {
        provides: function(mm) {
          var xm = !1;
          km.matchMedia && (xm = km.matchMedia("(prefers-reduced-motion: reduce)").matches), mm.missingIconAbstract = function() {
            var mm = [],
              Qm = {
                fill: "currentColor"
              },
              am = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            mm.push({
              tag: "path",
              attributes: Ym(Ym({}, Qm), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Xm = Ym(Ym({}, am), {}, {
                attributeName: "opacity"
              }),
              Om = {
                tag: "circle",
                attributes: Ym(Ym({}, Qm), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return xm || Om.children.push({
              tag: "animate",
              attributes: Ym(Ym({}, am), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Ym(Ym({}, Xm), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), mm.push(Om), mm.push({
              tag: "path",
              attributes: Ym(Ym({}, Qm), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: xm ? [] : [{
                tag: "animate",
                attributes: Ym(Ym({}, Xm), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), xm || mm.push({
              tag: "path",
              attributes: Ym(Ym({}, Qm), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Ym(Ym({}, Xm), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: mm
            }
          }
        }
      };
    ! function(mm, xm) {
      var Qm = xm.mixoutsTo;
      BQ = mm, pQ = {}, Object.keys(lQ).forEach((function(mm) {
        -1 === MQ.indexOf(mm) && delete lQ[mm]
      })), BQ.forEach((function(mm) {
        var xm = mm.mixout ? mm.mixout() : {};
        if (Object.keys(xm).forEach((function(mm) {
            "function" === typeof xm[mm] && (Qm[mm] = xm[mm]), "object" === em(xm[mm]) && Object.keys(xm[mm]).forEach((function(am) {
              Qm[mm] || (Qm[mm] = {}), Qm[mm][am] = xm[mm][am]
            }))
          })), mm.hooks) {
          var am = mm.hooks();
          Object.keys(am).forEach((function(mm) {
            pQ[mm] || (pQ[mm] = []), pQ[mm].push(am[mm])
          }))
        }
        mm.provides && mm.provides(lQ)
      }))
    }([aQ, Ga, fa, ha, Ua, qa, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              ta(), za = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Za(iQ("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Aa && Aa.disconnect()
          },
          watch: function(mm) {
            var xm = mm.observeMutationsRoot;
            za ? Ja() : Za(iQ("mutationObserverCallbacks", {
              observeMutationsRoot: xm
            }))
          }
        }
      }
    }, Ca, mX, xX, {
      hooks: function() {
        return {
          parseNodeAttributes: function(mm, xm) {
            var Qm = xm.getAttribute("data-fa-symbol"),
              am = null !== Qm && ("" === Qm || Qm);
            return mm.symbol = am, mm
          }
        }
      }
    }], {
      mixoutsTo: CQ
    });
    var QX = CQ.noAuto,
      aX = CQ.config,
      XX = CQ.library,
      OX = CQ.dom,
      nX = CQ.parse,
      gX = CQ.findIconDefinition,
      YX = CQ.toHtml,
      vX = CQ.icon,
      cX = CQ.layer,
      KX = CQ.text,
      yX = CQ.counter
  },
  11273: mm => {
    mm.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);