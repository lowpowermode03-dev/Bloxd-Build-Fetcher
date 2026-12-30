/*! For license information please see sc9uua.fa-renderer.d655210f.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11281: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      FontAwesomeIcon: () => qm
    });
    var dm = Um(11276),
      xm = Um(8775),
      Am = Um.n(xm),
      Dm = Um(50);

    function Bm(mm, Hm) {
      (null == Hm || Hm > mm.length) && (Hm = mm.length);
      for (var Um = 0, dm = Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
      return dm
    }

    function Pm(mm, Hm, Um) {
      return (Hm = function(mm) {
        var Hm = function(mm, Hm) {
          if ("object" != typeof mm || !mm) return mm;
          var Um = mm[Symbol.toPrimitive];
          if (void 0 !== Um) {
            var dm = Um.call(mm, Hm || "default");
            if ("object" != typeof dm) return dm;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Hm ? String : Number)(mm)
        }(mm, "string");
        return "symbol" == typeof Hm ? Hm : Hm + ""
      }(Hm)) in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function Lm(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function Fm(mm) {
      for (var Hm = 1; Hm < arguments.length; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? Lm(Object(Um), !0).forEach((function(Hm) {
          Pm(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : Lm(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }

    function hm(mm, Hm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, Hm) {
        var Um = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null != Um) {
          var dm, xm, Am, Dm, Bm = [],
            Pm = !0,
            Lm = !1;
          try {
            if (Am = (Um = Um.call(mm)).next, 0 === Hm) {
              if (Object(Um) !== Um) return;
              Pm = !1
            } else
              for (; !(Pm = (dm = Am.call(Um)).done) && (Bm.push(dm.value), Bm.length !== Hm); Pm = !0);
          } catch (mm) {
            Lm = !0, xm = mm
          } finally {
            try {
              if (!Pm && null != Um.return && (Dm = Um.return(), Object(Dm) !== Dm)) return
            } finally {
              if (Lm) throw xm
            }
          }
          return Bm
        }
      }(mm, Hm) || km(mm, Hm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bm(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return Bm(mm)
      }(mm) || function(mm) {
        if ("undefined" != typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || km(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function am(mm) {
      return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, am(mm)
    }

    function km(mm, Hm) {
      if (mm) {
        if ("string" == typeof mm) return Bm(mm, Hm);
        var Um = {}.toString.call(mm).slice(8, -1);
        return "Object" === Um && mm.constructor && (Um = mm.constructor.name), "Map" === Um || "Set" === Um ? Array.from(mm) : "Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um) ? Bm(mm, Hm) : void 0
      }
    }
    var Rm;
    try {
      var lm = Um(11289);
      Rm = lm.version
    } catch (Xm) {
      Rm = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Im(mm) {
      var Hm = mm.beat,
        Um = mm.fade,
        dm = mm.beatFade,
        xm = mm.bounce,
        Am = mm.shake,
        Dm = mm.flash,
        Bm = mm.spin,
        Lm = mm.spinPulse,
        Fm = mm.spinReverse,
        bm = mm.pulse,
        am = mm.fixedWidth,
        km = mm.inverse,
        lm = mm.border,
        Im = mm.listItem,
        Nm = mm.flip,
        sm = mm.size,
        pm = mm.rotation,
        Mm = mm.pull,
        Km = mm.swapOpacity,
        Qm = mm.rotateBy,
        qm = mm.widthAuto,
        cm = function(mm, Hm) {
          for (var Um = hm(mm.split("-"), 2), dm = Um[0], xm = Um[1], Am = hm(Hm.split("-"), 2), Dm = Am[0], Bm = Am[1], Pm = dm.split("."), Lm = Dm.split("."), Fm = 0; Fm < Math.max(Pm.length, Lm.length); Fm++) {
            var bm = Pm[Fm] || "0",
              am = Lm[Fm] || "0",
              km = parseInt(bm, 10),
              Rm = parseInt(am, 10);
            if (km !== Rm) return km > Rm
          }
          for (var lm = 0; lm < Math.max(Pm.length, Lm.length); lm++) {
            var Im = Pm[lm] || "0",
              Nm = Lm[lm] || "0";
            if (Im !== Nm && Im.length !== Nm.length) return Im.length < Nm.length
          }
          return !(xm && !Bm)
        }(Rm, "7.0.0"),
        Xm = Pm(Pm(Pm(Pm(Pm(Pm({
          "fa-beat": Hm,
          "fa-fade": Um,
          "fa-beat-fade": dm,
          "fa-bounce": xm,
          "fa-shake": Am,
          "fa-flash": Dm,
          "fa-spin": Bm,
          "fa-spin-reverse": Fm,
          "fa-spin-pulse": Lm,
          "fa-pulse": bm,
          "fa-fw": am,
          "fa-inverse": km,
          "fa-border": lm,
          "fa-li": Im,
          "fa-flip": !0 === Nm,
          "fa-flip-horizontal": "horizontal" === Nm || "both" === Nm,
          "fa-flip-vertical": "vertical" === Nm || "both" === Nm
        }, "fa-".concat(sm), "undefined" !== typeof sm && null !== sm), "fa-rotate-".concat(pm), "undefined" !== typeof pm && null !== pm && 0 !== pm), "fa-pull-".concat(Mm), "undefined" !== typeof Mm && null !== Mm), "fa-swap-opacity", Km), "fa-rotate-by", cm && Qm), "fa-width-auto", cm && qm);
      return Object.keys(Xm).map((function(mm) {
        return Xm[mm] ? mm : null
      })).filter((function(mm) {
        return mm
      }))
    }

    function Nm(mm) {
      return Hm = mm, (Hm -= 0) === Hm ? mm : (mm = mm.replace(/[\-_\s]+(.)?/g, (function(mm, Hm) {
        return Hm ? Hm.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + mm.substr(1);
      var Hm
    }
    var sm = ["style"];
    var pm = !1;
    try {
      pm = !0
    } catch (Xm) {}

    function Mm(mm) {
      return mm && "object" === am(mm) && mm.prefix && mm.iconName && mm.icon ? mm : dm.parse.icon ? dm.parse.icon(mm) : null === mm ? null : mm && "object" === am(mm) && mm.prefix && mm.iconName ? mm : Array.isArray(mm) && 2 === mm.length ? {
        prefix: mm[0],
        iconName: mm[1]
      } : "string" === typeof mm ? {
        prefix: "fas",
        iconName: mm
      } : void 0
    }

    function Km(mm, Hm) {
      return Array.isArray(Hm) && Hm.length > 0 || !Array.isArray(Hm) && Hm ? Pm({}, mm, Hm) : {}
    }
    var Qm = {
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
      qm = Dm.forwardRef((function(mm, Hm) {
        var Um = Fm(Fm({}, Qm), mm),
          xm = Um.icon,
          Am = Um.mask,
          Dm = Um.symbol,
          Bm = Um.className,
          Pm = Um.title,
          Lm = Um.titleId,
          hm = Um.maskId,
          am = Mm(xm),
          km = Km("classes", [].concat(bm(Im(Um)), bm((Bm || "").split(" ")))),
          Rm = Km("transform", "string" === typeof Um.transform ? dm.parse.transform(Um.transform) : Um.transform),
          lm = Km("mask", Mm(Am)),
          Nm = (0, dm.icon)(am, Fm(Fm(Fm(Fm({}, km), Rm), lm), {}, {
            symbol: Dm,
            title: Pm,
            titleId: Lm,
            maskId: hm
          }));
        if (!Nm) return function() {
          var mm;
          !pm && console && "function" === typeof console.error && (mm = console).error.apply(mm, arguments)
        }("Could not find icon", am), null;
        var sm = Nm.abstract,
          qm = {
            ref: Hm
          };
        return Object.keys(Um).forEach((function(mm) {
          Qm.hasOwnProperty(mm) || (qm[mm] = Um[mm])
        })), cm(sm[0], qm)
      }));
    qm.displayName = "FontAwesomeIcon", qm.propTypes = {
      beat: Am().bool,
      border: Am().bool,
      beatFade: Am().bool,
      bounce: Am().bool,
      className: Am().string,
      fade: Am().bool,
      flash: Am().bool,
      mask: Am().oneOfType([Am().object, Am().array, Am().string]),
      maskId: Am().string,
      fixedWidth: Am().bool,
      inverse: Am().bool,
      flip: Am().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Am().oneOfType([Am().object, Am().array, Am().string]),
      listItem: Am().bool,
      pull: Am().oneOf(["right", "left"]),
      pulse: Am().bool,
      rotation: Am().oneOf([0, 90, 180, 270]),
      rotateBy: Am().bool,
      shake: Am().bool,
      size: Am().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Am().bool,
      spinPulse: Am().bool,
      spinReverse: Am().bool,
      symbol: Am().oneOfType([Am().bool, Am().string]),
      title: Am().string,
      titleId: Am().string,
      transform: Am().oneOfType([Am().string, Am().object]),
      swapOpacity: Am().bool,
      widthAuto: Am().bool
    };
    var cm = function mm(Hm, Um) {
      var dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Um) return Um;
      var xm = (Um.children || []).map((function(Um) {
          return mm(Hm, Um)
        })),
        Am = Object.keys(Um.attributes || {}).reduce((function(mm, Hm) {
          var dm = Um.attributes[Hm];
          switch (Hm) {
            case "class":
              mm.attrs.className = dm, delete Um.attributes.class;
              break;
            case "style":
              mm.attrs.style = dm.split(";").map((function(mm) {
                return mm.trim()
              })).filter((function(mm) {
                return mm
              })).reduce((function(mm, Hm) {
                var Um, dm = Hm.indexOf(":"),
                  xm = Nm(Hm.slice(0, dm)),
                  Am = Hm.slice(dm + 1).trim();
                return xm.startsWith("webkit") ? mm[(Um = xm, Um.charAt(0).toUpperCase() + Um.slice(1))] = Am : mm[xm] = Am, mm
              }), {});
              break;
            default:
              0 === Hm.indexOf("aria-") || 0 === Hm.indexOf("data-") ? mm.attrs[Hm.toLowerCase()] = dm : mm.attrs[Nm(Hm)] = dm
          }
          return mm
        }), {
          attrs: {}
        }),
        Dm = dm.style,
        Bm = void 0 === Dm ? {} : Dm,
        Pm = function(mm, Hm) {
          if (null == mm) return {};
          var Um, dm, xm = function(mm, Hm) {
            if (null == mm) return {};
            var Um = {};
            for (var dm in mm)
              if ({}.hasOwnProperty.call(mm, dm)) {
                if (-1 !== Hm.indexOf(dm)) continue;
                Um[dm] = mm[dm]
              } return Um
          }(mm, Hm);
          if (Object.getOwnPropertySymbols) {
            var Am = Object.getOwnPropertySymbols(mm);
            for (dm = 0; dm < Am.length; dm++) Um = Am[dm], -1 === Hm.indexOf(Um) && {}.propertyIsEnumerable.call(mm, Um) && (xm[Um] = mm[Um])
          }
          return xm
        }(dm, sm);
      return Am.attrs.style = Fm(Fm({}, Am.attrs.style), Bm), Hm.apply(void 0, [Um.tag, Fm(Fm({}, Am.attrs), Pm)].concat(bm(xm)))
    }.bind(null, Dm.createElement)
  },
  8784: (mm, Hm, Um) => {
    var dm = Um(8787);

    function xm() {}

    function Am() {}
    Am.resetWarningCache = xm, mm.exports = function() {
      function mm(mm, Hm, Um, xm, Am, Dm) {
        if (Dm !== dm) {
          var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Bm.name = "Invariant Violation", Bm
        }
      }

      function Hm() {
        return mm
      }
      mm.isRequired = mm;
      var Um = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: Hm,
        element: mm,
        elementType: mm,
        instanceOf: Hm,
        node: mm,
        objectOf: Hm,
        oneOf: Hm,
        oneOfType: Hm,
        shape: Hm,
        exact: Hm,
        checkPropTypes: Am,
        resetWarningCache: xm
      };
      return Um.PropTypes = Um, Um
    }
  },
  8775: (mm, Hm, Um) => {
    mm.exports = Um(8784)()
  },
  8787: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11276: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      (null == Hm || Hm > mm.length) && (Hm = mm.length);
      for (var Um = 0, dm = Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
      return dm
    }

    function xm(mm, Hm) {
      for (var Um = 0; Um < Hm.length; Um++) {
        var dm = Hm[Um];
        dm.enumerable = dm.enumerable || !1, dm.configurable = !0, "value" in dm && (dm.writable = !0), Object.defineProperty(mm, hm(dm.key), dm)
      }
    }

    function Am(mm, Hm) {
      var Um = "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
      if (!Um) {
        if (Array.isArray(mm) || (Um = am(mm)) || Hm && mm && "number" == typeof mm.length) {
          Um && (mm = Um);
          var dm = 0,
            xm = function() {};
          return {
            s: xm,
            n: function() {
              return dm >= mm.length ? {
                done: !0
              } : {
                done: !1,
                value: mm[dm++]
              }
            },
            e: function(mm) {
              throw mm
            },
            f: xm
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Am, Dm = !0,
        Bm = !1;
      return {
        s: function() {
          Um = Um.call(mm)
        },
        n: function() {
          var mm = Um.next();
          return Dm = mm.done, mm
        },
        e: function(mm) {
          Bm = !0, Am = mm
        },
        f: function() {
          try {
            Dm || null == Um.return || Um.return()
          } finally {
            if (Bm) throw Am
          }
        }
      }
    }

    function Dm(mm, Hm, Um) {
      return (Hm = hm(Hm)) in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function Bm(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function Pm(mm) {
      for (var Hm = 1; Hm < arguments.length; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? Bm(Object(Um), !0).forEach((function(Hm) {
          Dm(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : Bm(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }

    function Lm(mm, Hm) {
      return function(mm) {
        if (Array.isArray(mm)) return mm
      }(mm) || function(mm, Hm) {
        var Um = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
        if (null != Um) {
          var dm, xm, Am, Dm, Bm = [],
            Pm = !0,
            Lm = !1;
          try {
            if (Am = (Um = Um.call(mm)).next, 0 === Hm) {
              if (Object(Um) !== Um) return;
              Pm = !1
            } else
              for (; !(Pm = (dm = Am.call(Um)).done) && (Bm.push(dm.value), Bm.length !== Hm); Pm = !0);
          } catch (mm) {
            Lm = !0, xm = mm
          } finally {
            try {
              if (!Pm && null != Um.return && (Dm = Um.return(), Object(Dm) !== Dm)) return
            } finally {
              if (Lm) throw xm
            }
          }
          return Bm
        }
      }(mm, Hm) || am(mm, Hm) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Fm(mm) {
      return function(mm) {
        if (Array.isArray(mm)) return dm(mm)
      }(mm) || function(mm) {
        if ("undefined" != typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
      }(mm) || am(mm) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hm(mm) {
      var Hm = function(mm, Hm) {
        if ("object" != typeof mm || !mm) return mm;
        var Um = mm[Symbol.toPrimitive];
        if (void 0 !== Um) {
          var dm = Um.call(mm, Hm || "default");
          if ("object" != typeof dm) return dm;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Hm ? String : Number)(mm)
      }(mm, "string");
      return "symbol" == typeof Hm ? Hm : Hm + ""
    }

    function bm(mm) {
      return bm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, bm(mm)
    }

    function am(mm, Hm) {
      if (mm) {
        if ("string" == typeof mm) return dm(mm, Hm);
        var Um = {}.toString.call(mm).slice(8, -1);
        return "Object" === Um && mm.constructor && (Um = mm.constructor.name), "Map" === Um || "Set" === Um ? Array.from(mm) : "Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um) ? dm(mm, Hm) : void 0
      }
    }
    Um.r(Hm), Um.d(Hm, {
      api: () => wU,
      config: () => Ax,
      counter: () => kx,
      dom: () => Bx,
      findIconDefinition: () => Lx,
      icon: () => hx,
      layer: () => bx,
      library: () => Dx,
      noAuto: () => xx,
      parse: () => Px,
      text: () => ax,
      toHtml: () => Fx
    });
    var km = function() {},
      Rm = {},
      lm = {},
      Im = null,
      Nm = {
        mark: km,
        measure: km
      };
    try {
      "undefined" !== typeof window && (Rm = window), "undefined" !== typeof document && (lm = document), "undefined" !== typeof MutationObserver && (Im = MutationObserver), "undefined" !== typeof performance && (Nm = performance)
    } catch (Em) {}
    var sm, pm, Mm = (Rm.navigator || {}).userAgent,
      Km = void 0 === Mm ? "" : Mm,
      Qm = Rm,
      qm = lm,
      cm = Im,
      Xm = Nm,
      tm = (Qm.document, !!qm.documentElement && !!qm.head && "function" === typeof qm.addEventListener && "function" === typeof qm.createElement),
      jm = ~Km.indexOf("MSIE") || ~Km.indexOf("Trident/"),
      Zm = {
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
      Cm = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      nm = "classic",
      om = "duotone",
      zm = "sharp",
      Jm = "sharp-duotone",
      um = "chisel",
      Tm = "etch",
      em = "graphite",
      Sm = "jelly",
      rm = "jelly-duo",
      gm = "jelly-fill",
      ym = "notdog",
      Em = "notdog-duo",
      Vm = "slab",
      Wm = "slab-press",
      Om = "thumbprint",
      fm = "utility",
      Gm = "utility-duo",
      wm = "utility-fill",
      Ym = "whiteboard",
      im = [nm, om, zm, Jm, um, Tm, em, Sm, rm, gm, ym, Em, Vm, Wm, Om, fm, Gm, wm, Ym],
      mH = (Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(sm = {}, nm, "Classic"), om, "Duotone"), zm, "Sharp"), Jm, "Sharp Duotone"), um, "Chisel"), Tm, "Etch"), em, "Graphite"), Sm, "Jelly"), rm, "Jelly Duo"), gm, "Jelly Fill"), Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(sm, ym, "Notdog"), Em, "Notdog Duo"), Vm, "Slab"), Wm, "Slab Press"), Om, "Thumbprint"), fm, "Utility"), Gm, "Utility Duo"), wm, "Utility Fill"), Ym, "Whiteboard"), new Map([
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
      HH = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      UH = {
        fak: "kit",
        "fa-kit": "kit"
      },
      dH = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      xH = (Dm(Dm({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      AH = {
        "kit-duotone": "fakd"
      },
      DH = "duotone-group",
      BH = "swap-opacity",
      PH = "primary",
      LH = "secondary",
      FH = (Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(pm = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(Dm(pm, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Dm(Dm({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      hH = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      bH = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      aH = bH.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      kH = [].concat(Fm(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", DH, BH, PH, LH]).concat(bH.map((function(mm) {
        return "".concat(mm, "x")
      }))).concat(aH.map((function(mm) {
        return "w-".concat(mm)
      }))),
      RH = "___FONT_AWESOME___",
      lH = "svg-inline--fa",
      IH = "data-fa-i2svg",
      NH = "data-fa-pseudo-element",
      sH = "data-prefix",
      pH = "data-icon",
      MH = "fontawesome-i2svg",
      KH = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      QH = ["::before", "::after", ":before", ":after"],
      qH = function() {
        try {
          return !0
        } catch (mm) {
          return !1
        }
      }();

    function cH(mm) {
      return new Proxy(mm, {
        get: function(mm, Hm) {
          return Hm in mm ? mm[Hm] : mm[nm]
        }
      })
    }
    var vH = Pm({}, Zm);
    vH[nm] = Pm(Pm(Pm(Pm({}, {
      "fa-duotone": "duotone"
    }), Zm[nm]), UH), dH);
    var XH = cH(vH),
      tH = Pm({}, {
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
    tH[nm] = Pm(Pm(Pm(Pm({}, {
      duotone: "fad"
    }), tH[nm]), xH), AH);
    var jH = cH(tH),
      ZH = Pm({}, FH);
    ZH[nm] = Pm(Pm({}, ZH[nm]), {
      fak: "fa-kit"
    });
    var CH = cH(ZH),
      nH = Pm({}, {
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
    nH[nm] = Pm(Pm({}, nH[nm]), {
      "fa-kit": "fak"
    });
    cH(nH);
    var oH = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      zH = "fa-layers-text",
      JH = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      uH = (cH(Pm({}, {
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
      TH = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      eH = [].concat(Fm(["kit"]), Fm(kH)),
      SH = Qm.FontAwesomeConfig || {};
    if (qm && "function" === typeof qm.querySelector) {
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
        var Hm = Lm(mm, 2),
          Um = Hm[0],
          dm = Hm[1],
          xm = function(mm) {
            return "" === mm || "false" !== mm && ("true" === mm || mm)
          }(function(mm) {
            var Hm = qm.querySelector("script[" + mm + "]");
            if (Hm) return Hm.getAttribute(mm)
          }(Um));
        void 0 !== xm && null !== xm && (SH[dm] = xm)
      }))
    }
    var rH = {
      styleDefault: "solid",
      familyDefault: nm,
      cssPrefix: "fa",
      replacementClass: lH,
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
    SH.familyPrefix && (SH.cssPrefix = SH.familyPrefix);
    var gH = Pm(Pm({}, rH), SH);
    gH.autoReplaceSvg || (gH.observeMutations = !1);
    var yH = {};
    Object.keys(rH).forEach((function(mm) {
      Object.defineProperty(yH, mm, {
        enumerable: !0,
        set: function(Hm) {
          gH[mm] = Hm, EH.forEach((function(mm) {
            return mm(yH)
          }))
        },
        get: function() {
          return gH[mm]
        }
      })
    })), Object.defineProperty(yH, "familyPrefix", {
      enumerable: !0,
      set: function(mm) {
        gH.cssPrefix = mm, EH.forEach((function(mm) {
          return mm(yH)
        }))
      },
      get: function() {
        return gH.cssPrefix
      }
    }), Qm.FontAwesomeConfig = yH;
    var EH = [];
    var VH = 16,
      WH = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function OH() {
      for (var mm = 12, Hm = ""; mm-- > 0;) Hm += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Hm
    }

    function fH(mm) {
      for (var Hm = [], Um = (mm || []).length >>> 0; Um--;) Hm[Um] = mm[Um];
      return Hm
    }

    function GH(mm) {
      return mm.classList ? fH(mm.classList) : (mm.getAttribute("class") || "").split(" ").filter((function(mm) {
        return mm
      }))
    }

    function wH(mm) {
      return "".concat(mm).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function YH(mm) {
      return Object.keys(mm || {}).reduce((function(Hm, Um) {
        return Hm + "".concat(Um, ": ").concat(mm[Um].trim(), ";")
      }), "")
    }

    function iH(mm) {
      return mm.size !== WH.size || mm.x !== WH.x || mm.y !== WH.y || mm.rotate !== WH.rotate || mm.flipX || mm.flipY
    }

    function mU() {
      var mm = "fa",
        Hm = lH,
        Um = yH.cssPrefix,
        dm = yH.replacementClass,
        xm = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Um !== mm || dm !== Hm) {
        var Am = new RegExp("\\.".concat(mm, "\\-"), "g"),
          Dm = new RegExp("\\--".concat(mm, "\\-"), "g"),
          Bm = new RegExp("\\.".concat(Hm), "g");
        xm = xm.replace(Am, ".".concat(Um, "-")).replace(Dm, "--".concat(Um, "-")).replace(Bm, ".".concat(dm))
      }
      return xm
    }
    var HU = !1;

    function UU() {
      yH.autoAddCss && !HU && (! function(mm) {
        if (mm && tm) {
          var Hm = qm.createElement("style");
          Hm.setAttribute("type", "text/css"), Hm.innerHTML = mm;
          for (var Um = qm.head.childNodes, dm = null, xm = Um.length - 1; xm > -1; xm--) {
            var Am = Um[xm],
              Dm = (Am.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Dm) > -1 && (dm = Am)
          }
          qm.head.insertBefore(Hm, dm)
        }
      }(mU()), HU = !0)
    }
    var dU = {
        mixout: function() {
          return {
            dom: {
              css: mU,
              insertCss: UU
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              UU()
            },
            beforeI2svg: function() {
              UU()
            }
          }
        }
      },
      xU = Qm || {};
    xU[RH] || (xU[RH] = {}), xU[RH].styles || (xU[RH].styles = {}), xU[RH].hooks || (xU[RH].hooks = {}), xU[RH].shims || (xU[RH].shims = []);
    var AU = xU[RH],
      DU = [],
      BU = function() {
        qm.removeEventListener("DOMContentLoaded", BU), PU = 1, DU.map((function(mm) {
          return mm()
        }))
      },
      PU = !1;

    function LU(mm) {
      var Hm = mm.tag,
        Um = mm.attributes,
        dm = void 0 === Um ? {} : Um,
        xm = mm.children,
        Am = void 0 === xm ? [] : xm;
      return "string" === typeof mm ? wH(mm) : "<".concat(Hm, " ").concat(function(mm) {
        return Object.keys(mm || {}).reduce((function(Hm, Um) {
          return Hm + "".concat(Um, '="').concat(wH(mm[Um]), '" ')
        }), "").trim()
      }(dm), ">").concat(Am.map(LU).join(""), "</").concat(Hm, ">")
    }

    function FU(mm, Hm, Um) {
      if (mm && mm[Hm] && mm[Hm][Um]) return {
        prefix: Hm,
        iconName: Um,
        icon: mm[Hm][Um]
      }
    }
    tm && ((PU = (qm.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(qm.readyState)) || qm.addEventListener("DOMContentLoaded", BU));
    var hU = function(mm, Hm, Um, dm) {
      var xm, Am, Dm, Bm = Object.keys(mm),
        Pm = Bm.length,
        Lm = void 0 !== dm ? function(mm, Hm) {
          return function(Um, dm, xm, Am) {
            return mm.call(Hm, Um, dm, xm, Am)
          }
        }(Hm, dm) : Hm;
      for (void 0 === Um ? (xm = 1, Dm = mm[Bm[0]]) : (xm = 0, Dm = Um); xm < Pm; xm++) Dm = Lm(Dm, mm[Am = Bm[xm]], Am, mm);
      return Dm
    };

    function bU(mm) {
      return 1 !== Fm(mm).length ? null : mm.codePointAt(0).toString(16)
    }

    function aU(mm) {
      return Object.keys(mm).reduce((function(Hm, Um) {
        var dm = mm[Um];
        return !!dm.icon ? Hm[dm.iconName] = dm.icon : Hm[Um] = dm, Hm
      }), {})
    }

    function kU(mm, Hm) {
      var Um = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        dm = void 0 !== Um && Um,
        xm = aU(Hm);
      "function" !== typeof AU.hooks.addPack || dm ? AU.styles[mm] = Pm(Pm({}, AU.styles[mm] || {}), xm) : AU.hooks.addPack(mm, aU(Hm)), "fas" === mm && kU("fa", Hm)
    }
    var RU = AU.styles,
      lU = AU.shims,
      IU = Object.keys(CH),
      NU = IU.reduce((function(mm, Hm) {
        return mm[Hm] = Object.keys(CH[Hm]), mm
      }), {}),
      sU = null,
      pU = {},
      MU = {},
      KU = {},
      QU = {},
      qU = {};

    function cU(mm, Hm) {
      var Um, dm = Hm.split("-"),
        xm = dm[0],
        Am = dm.slice(1).join("-");
      return xm !== mm || "" === Am || (Um = Am, ~eH.indexOf(Um)) ? null : Am
    }
    var vU, XU = function() {
      var mm = function(mm) {
        return hU(RU, (function(Hm, Um, dm) {
          return Hm[dm] = hU(Um, mm, {}), Hm
        }), {})
      };
      pU = mm((function(mm, Hm, Um) {
        (Hm[3] && (mm[Hm[3]] = Um), Hm[2]) && Hm[2].filter((function(mm) {
          return "number" === typeof mm
        })).forEach((function(Hm) {
          mm[Hm.toString(16)] = Um
        }));
        return mm
      })), MU = mm((function(mm, Hm, Um) {
        (mm[Um] = Um, Hm[2]) && Hm[2].filter((function(mm) {
          return "string" === typeof mm
        })).forEach((function(Hm) {
          mm[Hm] = Um
        }));
        return mm
      })), qU = mm((function(mm, Hm, Um) {
        var dm = Hm[2];
        return mm[Um] = Um, dm.forEach((function(Hm) {
          mm[Hm] = Um
        })), mm
      }));
      var Hm = "far" in RU || yH.autoFetchSvg,
        Um = hU(lU, (function(mm, Um) {
          var dm = Um[0],
            xm = Um[1],
            Am = Um[2];
          return "far" !== xm || Hm || (xm = "fas"), "string" === typeof dm && (mm.names[dm] = {
            prefix: xm,
            iconName: Am
          }), "number" === typeof dm && (mm.unicodes[dm.toString(16)] = {
            prefix: xm,
            iconName: Am
          }), mm
        }), {
          names: {},
          unicodes: {}
        });
      KU = Um.names, QU = Um.unicodes, sU = nU(yH.styleDefault, {
        family: yH.familyDefault
      })
    };

    function tU(mm, Hm) {
      return (pU[mm] || {})[Hm]
    }

    function jU(mm, Hm) {
      return (qU[mm] || {})[Hm]
    }

    function ZU(mm) {
      return KU[mm] || {
        prefix: null,
        iconName: null
      }
    }

    function CU() {
      return sU
    }
    vU = function(mm) {
      sU = nU(mm.styleDefault, {
        family: yH.familyDefault
      })
    }, EH.push(vU), XU();

    function nU(mm) {
      var Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Um = void 0 === Hm ? nm : Hm,
        dm = XH[Um][mm];
      if (Um === om && !mm) return "fad";
      var xm = jH[Um][mm] || jH[Um][dm],
        Am = mm in AU.styles ? mm : null;
      return xm || Am || null
    }

    function oU(mm) {
      return mm.sort().filter((function(mm, Hm, Um) {
        return Um.indexOf(mm) === Hm
      }))
    }
    var zU = hH.concat(HH);

    function JU(mm) {
      var Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Um = void 0 !== Hm && Hm,
        dm = null,
        xm = oU(mm.filter((function(mm) {
          return zU.includes(mm)
        }))),
        Am = oU(mm.filter((function(mm) {
          return !zU.includes(mm)
        }))),
        Dm = Lm(xm.filter((function(mm) {
          return dm = mm, !Cm.includes(mm)
        })), 1)[0],
        Bm = void 0 === Dm ? null : Dm,
        Fm = function(mm) {
          var Hm = nm,
            Um = IU.reduce((function(mm, Hm) {
              return mm[Hm] = "".concat(yH.cssPrefix, "-").concat(Hm), mm
            }), {});
          return im.forEach((function(dm) {
            (mm.includes(Um[dm]) || mm.some((function(mm) {
              return NU[dm].includes(mm)
            }))) && (Hm = dm)
          })), Hm
        }(xm),
        hm = Pm(Pm({}, function(mm) {
          var Hm = [],
            Um = null;
          return mm.forEach((function(mm) {
            var dm = cU(yH.cssPrefix, mm);
            dm ? Um = dm : mm && Hm.push(mm)
          })), {
            iconName: Um,
            rest: Hm
          }
        }(Am)), {}, {
          prefix: nU(Bm, {
            family: Fm
          })
        });
      return Pm(Pm(Pm({}, hm), function(mm) {
        var Hm = mm.values,
          Um = mm.family,
          dm = mm.canonical,
          xm = mm.givenPrefix,
          Am = void 0 === xm ? "" : xm,
          Dm = mm.styles,
          Bm = void 0 === Dm ? {} : Dm,
          Pm = mm.config,
          Lm = void 0 === Pm ? {} : Pm,
          Fm = Um === om,
          hm = Hm.includes("fa-duotone") || Hm.includes("fad"),
          bm = "duotone" === Lm.familyDefault,
          am = "fad" === dm.prefix || "fa-duotone" === dm.prefix;
        !Fm && (hm || bm || am) && (dm.prefix = "fad");
        (Hm.includes("fa-brands") || Hm.includes("fab")) && (dm.prefix = "fab");
        if (!dm.prefix && uU.includes(Um)) {
          if (Object.keys(Bm).find((function(mm) {
              return TU.includes(mm)
            })) || Lm.autoFetchSvg) {
            var km = mH.get(Um).defaultShortPrefixId;
            dm.prefix = km, dm.iconName = jU(dm.prefix, dm.iconName) || dm.iconName
          }
        }
        "fa" !== dm.prefix && "fa" !== Am || (dm.prefix = CU() || "fas");
        return dm
      }({
        values: mm,
        family: Fm,
        styles: RU,
        config: yH,
        canonical: hm,
        givenPrefix: dm
      })), function(mm, Hm, Um) {
        var dm = Um.prefix,
          xm = Um.iconName;
        if (mm || !dm || !xm) return {
          prefix: dm,
          iconName: xm
        };
        var Am = "fa" === Hm ? ZU(xm) : {},
          Dm = jU(dm, xm);
        xm = Am.iconName || Dm || xm, "far" !== (dm = Am.prefix || dm) || RU.far || !RU.fas || yH.autoFetchSvg || (dm = "fas");
        return {
          prefix: dm,
          iconName: xm
        }
      }(Um, dm, hm))
    }
    var uU = im.filter((function(mm) {
        return mm !== nm || mm !== om
      })),
      TU = Object.keys(FH).filter((function(mm) {
        return mm !== nm
      })).map((function(mm) {
        return Object.keys(FH[mm])
      })).flat();
    var eU = function() {
        return function(mm, Hm, Um) {
          return Hm && xm(mm.prototype, Hm), Um && xm(mm, Um), Object.defineProperty(mm, "prototype", {
            writable: !1
          }), mm
        }((function mm() {
          ! function(mm, Hm) {
            if (!(mm instanceof Hm)) throw new TypeError("Cannot call a class as a function")
          }(this, mm), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var mm = this, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
            var xm = Um.reduce(this._pullDefinitions, {});
            Object.keys(xm).forEach((function(Hm) {
              mm.definitions[Hm] = Pm(Pm({}, mm.definitions[Hm] || {}), xm[Hm]), kU(Hm, xm[Hm]);
              var Um = CH[nm][Hm];
              Um && kU(Um, xm[Hm]), XU()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(mm, Hm) {
            var Um = Hm.prefix && Hm.iconName && Hm.icon ? {
              0: Hm
            } : Hm;
            return Object.keys(Um).map((function(Hm) {
              var dm = Um[Hm],
                xm = dm.prefix,
                Am = dm.iconName,
                Dm = dm.icon,
                Bm = Dm[2];
              mm[xm] || (mm[xm] = {}), Bm.length > 0 && Bm.forEach((function(Hm) {
                "string" === typeof Hm && (mm[xm][Hm] = Dm)
              })), mm[xm][Am] = Dm
            })), mm
          }
        }])
      }(),
      SU = [],
      rU = {},
      gU = {},
      yU = Object.keys(gU);

    function EU(mm, Hm) {
      for (var Um = arguments.length, dm = new Array(Um > 2 ? Um - 2 : 0), xm = 2; xm < Um; xm++) dm[xm - 2] = arguments[xm];
      return (rU[mm] || []).forEach((function(mm) {
        Hm = mm.apply(null, [Hm].concat(dm))
      })), Hm
    }

    function VU(mm) {
      for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
      (rU[mm] || []).forEach((function(mm) {
        mm.apply(null, Um)
      }))
    }

    function WU() {
      var mm = arguments[0],
        Hm = Array.prototype.slice.call(arguments, 1);
      return gU[mm] ? gU[mm].apply(null, Hm) : void 0
    }

    function OU(mm) {
      "fa" === mm.prefix && (mm.prefix = "fas");
      var Hm = mm.iconName,
        Um = mm.prefix || CU();
      if (Hm) return Hm = jU(Um, Hm) || Hm, FU(fU.definitions, Um, Hm) || FU(AU.styles, Um, Hm)
    }
    var fU = new eU,
      GU = {
        i2svg: function() {
          var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return tm ? (VU("beforeI2svg", mm), WU("pseudoElements2svg", mm), WU("i2svg", mm)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var mm, Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Um = Hm.autoReplaceSvgRoot;
          !1 === yH.autoReplaceSvg && (yH.autoReplaceSvg = !0), yH.observeMutations = !0, mm = function() {
            YU({
              autoReplaceSvgRoot: Um
            }), VU("watch", Hm)
          }, tm && (PU ? setTimeout(mm, 0) : DU.push(mm))
        }
      },
      wU = {
        noAuto: function() {
          yH.autoReplaceSvg = !1, yH.observeMutations = !1, VU("noAuto")
        },
        config: yH,
        dom: GU,
        parse: {
          icon: function(mm) {
            if (null === mm) return null;
            if ("object" === bm(mm) && mm.prefix && mm.iconName) return {
              prefix: mm.prefix,
              iconName: jU(mm.prefix, mm.iconName) || mm.iconName
            };
            if (Array.isArray(mm) && 2 === mm.length) {
              var Hm = 0 === mm[1].indexOf("fa-") ? mm[1].slice(3) : mm[1],
                Um = nU(mm[0]);
              return {
                prefix: Um,
                iconName: jU(Um, Hm) || Hm
              }
            }
            if ("string" === typeof mm && (mm.indexOf("".concat(yH.cssPrefix, "-")) > -1 || mm.match(oH))) {
              var dm = JU(mm.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: dm.prefix || CU(),
                iconName: jU(dm.prefix, dm.iconName) || dm.iconName
              }
            }
            if ("string" === typeof mm) {
              var xm = CU();
              return {
                prefix: xm,
                iconName: jU(xm, mm) || mm
              }
            }
          }
        },
        library: fU,
        findIconDefinition: OU,
        toHtml: LU
      },
      YU = function() {
        var mm = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Hm = void 0 === mm ? qm : mm;
        (Object.keys(AU.styles).length > 0 || yH.autoFetchSvg) && tm && yH.autoReplaceSvg && wU.dom.i2svg({
          node: Hm
        })
      };

    function iU(mm, Hm) {
      return Object.defineProperty(mm, "abstract", {
        get: Hm
      }), Object.defineProperty(mm, "html", {
        get: function() {
          return mm.abstract.map((function(mm) {
            return LU(mm)
          }))
        }
      }), Object.defineProperty(mm, "node", {
        get: function() {
          if (tm) {
            var Hm = qm.createElement("div");
            return Hm.innerHTML = mm.html, Hm.children
          }
        }
      }), mm
    }

    function md(mm) {
      var Hm = mm.icons,
        Um = Hm.main,
        dm = Hm.mask,
        xm = mm.prefix,
        Am = mm.iconName,
        Dm = mm.transform,
        Bm = mm.symbol,
        Lm = mm.maskId,
        Fm = mm.extra,
        hm = mm.watchable,
        bm = void 0 !== hm && hm,
        am = dm.found ? dm : Um,
        km = am.width,
        Rm = am.height,
        lm = [yH.replacementClass, Am ? "".concat(yH.cssPrefix, "-").concat(Am) : ""].filter((function(mm) {
          return -1 === Fm.classes.indexOf(mm)
        })).filter((function(mm) {
          return "" !== mm || !!mm
        })).concat(Fm.classes).join(" "),
        Im = {
          children: [],
          attributes: Pm(Pm({}, Fm.attributes), {}, {
            "data-prefix": xm,
            "data-icon": Am,
            class: lm,
            role: Fm.attributes.role || "img",
            viewBox: "0 0 ".concat(km, " ").concat(Rm)
          })
        };
      (function(mm) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Hm) {
          return Hm in mm
        }))
      })(Fm.attributes) || Fm.attributes["aria-hidden"] || (Im.attributes["aria-hidden"] = "true"), bm && (Im.attributes[IH] = "");
      var Nm = Pm(Pm({}, Im), {}, {
          prefix: xm,
          iconName: Am,
          main: Um,
          mask: dm,
          maskId: Lm,
          transform: Dm,
          symbol: Bm,
          styles: Pm({}, Fm.styles)
        }),
        sm = dm.found && Um.found ? WU("generateAbstractMask", Nm) || {
          children: [],
          attributes: {}
        } : WU("generateAbstractIcon", Nm) || {
          children: [],
          attributes: {}
        },
        pm = sm.children,
        Mm = sm.attributes;
      return Nm.children = pm, Nm.attributes = Mm, Bm ? function(mm) {
        var Hm = mm.prefix,
          Um = mm.iconName,
          dm = mm.children,
          xm = mm.attributes,
          Am = mm.symbol,
          Dm = !0 === Am ? "".concat(Hm, "-").concat(yH.cssPrefix, "-").concat(Um) : Am;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Pm(Pm({}, xm), {}, {
              id: Dm
            }),
            children: dm
          }]
        }]
      }(Nm) : function(mm) {
        var Hm = mm.children,
          Um = mm.main,
          dm = mm.mask,
          xm = mm.attributes,
          Am = mm.styles,
          Dm = mm.transform;
        if (iH(Dm) && Um.found && !dm.found) {
          var Bm = {
            x: Um.width / Um.height / 2,
            y: .5
          };
          xm.style = YH(Pm(Pm({}, Am), {}, {
            "transform-origin": "".concat(Bm.x + Dm.x / 16, "em ").concat(Bm.y + Dm.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: xm,
          children: Hm
        }]
      }(Nm)
    }

    function Hd(mm) {
      var Hm = mm.content,
        Um = mm.width,
        dm = mm.height,
        xm = mm.transform,
        Am = mm.extra,
        Dm = mm.watchable,
        Bm = void 0 !== Dm && Dm,
        Lm = Pm(Pm({}, Am.attributes), {}, {
          class: Am.classes.join(" ")
        });
      Bm && (Lm[IH] = "");
      var Fm = Pm({}, Am.styles);
      iH(xm) && (Fm.transform = function(mm) {
        var Hm = mm.transform,
          Um = mm.width,
          dm = void 0 === Um ? 16 : Um,
          xm = mm.height,
          Am = void 0 === xm ? 16 : xm,
          Dm = mm.startCentered,
          Bm = void 0 !== Dm && Dm,
          Pm = "";
        return Pm += Bm && jm ? "translate(".concat(Hm.x / VH - dm / 2, "em, ").concat(Hm.y / VH - Am / 2, "em) ") : Bm ? "translate(calc(-50% + ".concat(Hm.x / VH, "em), calc(-50% + ").concat(Hm.y / VH, "em)) ") : "translate(".concat(Hm.x / VH, "em, ").concat(Hm.y / VH, "em) "), Pm += "scale(".concat(Hm.size / VH * (Hm.flipX ? -1 : 1), ", ").concat(Hm.size / VH * (Hm.flipY ? -1 : 1), ") "), Pm + "rotate(".concat(Hm.rotate, "deg) ")
      }({
        transform: xm,
        startCentered: !0,
        width: Um,
        height: dm
      }), Fm["-webkit-transform"] = Fm.transform);
      var hm = YH(Fm);
      hm.length > 0 && (Lm.style = hm);
      var bm = [];
      return bm.push({
        tag: "span",
        attributes: Lm,
        children: [Hm]
      }), bm
    }
    var Ud = AU.styles;

    function dd(mm) {
      var Hm = mm[0],
        Um = mm[1],
        dm = Lm(mm.slice(4), 1)[0];
      return {
        found: !0,
        width: Hm,
        height: Um,
        icon: Array.isArray(dm) ? {
          tag: "g",
          attributes: {
            class: "".concat(yH.cssPrefix, "-").concat(TH.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(yH.cssPrefix, "-").concat(TH.SECONDARY),
              fill: "currentColor",
              d: dm[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(yH.cssPrefix, "-").concat(TH.PRIMARY),
              fill: "currentColor",
              d: dm[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: dm
          }
        }
      }
    }
    var xd = {
      found: !1,
      width: 512,
      height: 512
    };

    function Ad(mm, Hm) {
      var Um = Hm;
      return "fa" === Hm && null !== yH.styleDefault && (Hm = CU()), new Promise((function(dm, xm) {
        if ("fa" === Um) {
          var Am = ZU(mm) || {};
          mm = Am.iconName || mm, Hm = Am.prefix || Hm
        }
        if (mm && Hm && Ud[Hm] && Ud[Hm][mm]) return dm(dd(Ud[Hm][mm]));
        ! function(mm, Hm) {
          qH || yH.showMissingIcons || !mm || console.error('Icon with name "'.concat(mm, '" and prefix "').concat(Hm, '" is missing.'))
        }(mm, Hm), dm(Pm(Pm({}, xd), {}, {
          icon: yH.showMissingIcons && mm && WU("missingIconAbstract") || {}
        }))
      }))
    }
    var Dd = function() {},
      Bd = yH.measurePerformance && Xm && Xm.mark && Xm.measure ? Xm : {
        mark: Dd,
        measure: Dd
      },
      Pd = 'FA "7.2.0"',
      Ld = function(mm) {
        Bd.mark("".concat(Pd, " ").concat(mm, " ends")), Bd.measure("".concat(Pd, " ").concat(mm), "".concat(Pd, " ").concat(mm, " begins"), "".concat(Pd, " ").concat(mm, " ends"))
      },
      Fd = function(mm) {
        return Bd.mark("".concat(Pd, " ").concat(mm, " begins")),
          function() {
            return Ld(mm)
          }
      },
      hd = function() {};

    function bd(mm) {
      return "string" === typeof(mm.getAttribute ? mm.getAttribute(IH) : null)
    }

    function kd(mm) {
      return qm.createElementNS("http://www.w3.org/2000/svg", mm)
    }

    function Rd(mm) {
      return qm.createElement(mm)
    }

    function ld(mm) {
      var Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Um = void 0 === Hm ? "svg" === mm.tag ? kd : Rd : Hm;
      if ("string" === typeof mm) return qm.createTextNode(mm);
      var dm = Um(mm.tag);
      return Object.keys(mm.attributes || []).forEach((function(Hm) {
        dm.setAttribute(Hm, mm.attributes[Hm])
      })), (mm.children || []).forEach((function(mm) {
        dm.appendChild(ld(mm, {
          ceFn: Um
        }))
      })), dm
    }
    var Id = {
      replace: function(mm) {
        var Hm = mm[0];
        if (Hm.parentNode)
          if (mm[1].forEach((function(mm) {
              Hm.parentNode.insertBefore(ld(mm), Hm)
            })), null === Hm.getAttribute(IH) && yH.keepOriginalSource) {
            var Um = qm.createComment(function(mm) {
              var Hm = " ".concat(mm.outerHTML, " ");
              return "".concat(Hm, "Font Awesome fontawesome.com ")
            }(Hm));
            Hm.parentNode.replaceChild(Um, Hm)
          } else Hm.remove()
      },
      nest: function(mm) {
        var Hm = mm[0],
          Um = mm[1];
        if (~GH(Hm).indexOf(yH.replacementClass)) return Id.replace(mm);
        var dm = new RegExp("".concat(yH.cssPrefix, "-.*"));
        if (delete Um[0].attributes.id, Um[0].attributes.class) {
          var xm = Um[0].attributes.class.split(" ").reduce((function(mm, Hm) {
            return Hm === yH.replacementClass || Hm.match(dm) ? mm.toSvg.push(Hm) : mm.toNode.push(Hm), mm
          }), {
            toNode: [],
            toSvg: []
          });
          Um[0].attributes.class = xm.toSvg.join(" "), 0 === xm.toNode.length ? Hm.removeAttribute("class") : Hm.setAttribute("class", xm.toNode.join(" "))
        }
        var Am = Um.map((function(mm) {
          return LU(mm)
        })).join("\n");
        Hm.setAttribute(IH, ""), Hm.innerHTML = Am
      }
    };

    function Nd(mm) {
      mm()
    }

    function sd(mm, Hm) {
      var Um = "function" === typeof Hm ? Hm : hd;
      if (0 === mm.length) Um();
      else {
        var dm = Nd;
        "async" === yH.mutateApproach && (dm = Qm.requestAnimationFrame || Nd), dm((function() {
          var Hm = !0 === yH.autoReplaceSvg ? Id.replace : Id[yH.autoReplaceSvg] || Id.replace,
            dm = Fd("mutate");
          mm.map(Hm), dm(), Um()
        }))
      }
    }
    var pd = !1;

    function Md() {
      pd = !0
    }

    function Kd() {
      pd = !1
    }
    var Qd = null;

    function qd(mm) {
      if (cm && yH.observeMutations) {
        var Hm = mm.treeCallback,
          Um = void 0 === Hm ? hd : Hm,
          dm = mm.nodeCallback,
          xm = void 0 === dm ? hd : dm,
          Am = mm.pseudoElementsCallback,
          Dm = void 0 === Am ? hd : Am,
          Bm = mm.observeMutationsRoot,
          Pm = void 0 === Bm ? qm : Bm;
        Qd = new cm((function(mm) {
          if (!pd) {
            var Hm = CU();
            fH(mm).forEach((function(mm) {
              if ("childList" === mm.type && mm.addedNodes.length > 0 && !bd(mm.addedNodes[0]) && (yH.searchPseudoElements && Dm(mm.target), Um(mm.target)), "attributes" === mm.type && mm.target.parentNode && yH.searchPseudoElements && Dm([mm.target], !0), "attributes" === mm.type && bd(mm.target) && ~uH.indexOf(mm.attributeName))
                if ("class" === mm.attributeName && function(mm) {
                    var Hm = mm.getAttribute ? mm.getAttribute(sH) : null,
                      Um = mm.getAttribute ? mm.getAttribute(pH) : null;
                    return Hm && Um
                  }(mm.target)) {
                  var dm = JU(GH(mm.target)),
                    Am = dm.prefix,
                    Bm = dm.iconName;
                  mm.target.setAttribute(sH, Am || Hm), Bm && mm.target.setAttribute(pH, Bm)
                } else(Pm = mm.target) && Pm.classList && Pm.classList.contains && Pm.classList.contains(yH.replacementClass) && xm(mm.target);
              var Pm
            }))
          }
        })), tm && Qd.observe(Pm, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function cd(mm) {
      var Hm, Um, dm = mm.getAttribute("data-prefix"),
        xm = mm.getAttribute("data-icon"),
        Am = void 0 !== mm.innerText ? mm.innerText.trim() : "",
        Dm = JU(GH(mm));
      return Dm.prefix || (Dm.prefix = CU()), dm && xm && (Dm.prefix = dm, Dm.iconName = xm), Dm.iconName && Dm.prefix || (Dm.prefix && Am.length > 0 && (Dm.iconName = (Hm = Dm.prefix, Um = mm.innerText, (MU[Hm] || {})[Um] || tU(Dm.prefix, bU(mm.innerText)))), !Dm.iconName && yH.autoFetchSvg && mm.firstChild && mm.firstChild.nodeType === Node.TEXT_NODE && (Dm.iconName = mm.firstChild.data)), Dm
    }

    function vd(mm) {
      var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Um = cd(mm),
        dm = Um.iconName,
        xm = Um.prefix,
        Am = Um.rest,
        Dm = function(mm) {
          return fH(mm.attributes).reduce((function(mm, Hm) {
            return "class" !== mm.name && "style" !== mm.name && (mm[Hm.name] = Hm.value), mm
          }), {})
        }(mm),
        Bm = EU("parseNodeAttributes", {}, mm),
        Lm = Hm.styleParser ? function(mm) {
          var Hm = mm.getAttribute("style"),
            Um = [];
          return Hm && (Um = Hm.split(";").reduce((function(mm, Hm) {
            var Um = Hm.split(":"),
              dm = Um[0],
              xm = Um.slice(1);
            return dm && xm.length > 0 && (mm[dm] = xm.join(":").trim()), mm
          }), {})), Um
        }(mm) : [];
      return Pm({
        iconName: dm,
        prefix: xm,
        transform: WH,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Am,
          styles: Lm,
          attributes: Dm
        }
      }, Bm)
    }
    var Xd = AU.styles;

    function td(mm) {
      var Hm = "nest" === yH.autoReplaceSvg ? vd(mm, {
        styleParser: !1
      }) : vd(mm);
      return ~Hm.extra.classes.indexOf(zH) ? WU("generateLayersText", mm, Hm) : WU("generateSvgReplacementMutation", mm, Hm)
    }

    function jd(mm) {
      var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!tm) return Promise.resolve();
      var Um = qm.documentElement.classList,
        dm = function(mm) {
          return Um.add("".concat(MH, "-").concat(mm))
        },
        xm = function(mm) {
          return Um.remove("".concat(MH, "-").concat(mm))
        },
        Am = yH.autoFetchSvg ? [].concat(Fm(HH), Fm(hH)) : Cm.concat(Object.keys(Xd));
      Am.includes("fa") || Am.push("fa");
      var Dm = [".".concat(zH, ":not([").concat(IH, "])")].concat(Am.map((function(mm) {
        return ".".concat(mm, ":not([").concat(IH, "])")
      }))).join(", ");
      if (0 === Dm.length) return Promise.resolve();
      var Bm = [];
      try {
        Bm = fH(mm.querySelectorAll(Dm))
      } catch (hm) {}
      if (!(Bm.length > 0)) return Promise.resolve();
      dm("pending"), xm("complete");
      var Pm = Fd("onTree"),
        Lm = Bm.reduce((function(mm, Hm) {
          try {
            var Um = td(Hm);
            Um && mm.push(Um)
          } catch (hm) {
            qH || "MissingIcon" === hm.name && console.error(hm)
          }
          return mm
        }), []);
      return new Promise((function(mm, Um) {
        Promise.all(Lm).then((function(Um) {
          sd(Um, (function() {
            dm("active"), dm("complete"), xm("pending"), "function" === typeof Hm && Hm(), Pm(), mm()
          }))
        })).catch((function(mm) {
          Pm(), Um(mm)
        }))
      }))
    }

    function Zd(mm) {
      var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      td(mm).then((function(mm) {
        mm && sd([mm], Hm)
      }))
    }
    var Cd = function(mm) {
        var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Um = Hm.transform,
          dm = void 0 === Um ? WH : Um,
          xm = Hm.symbol,
          Am = void 0 !== xm && xm,
          Dm = Hm.mask,
          Bm = void 0 === Dm ? null : Dm,
          Lm = Hm.maskId,
          Fm = void 0 === Lm ? null : Lm,
          hm = Hm.classes,
          bm = void 0 === hm ? [] : hm,
          am = Hm.attributes,
          km = void 0 === am ? {} : am,
          Rm = Hm.styles,
          lm = void 0 === Rm ? {} : Rm;
        if (mm) {
          var Im = mm.prefix,
            Nm = mm.iconName,
            sm = mm.icon;
          return iU(Pm({
            type: "icon"
          }, mm), (function() {
            return VU("beforeDOMElementCreation", {
              iconDefinition: mm,
              params: Hm
            }), md({
              icons: {
                main: dd(sm),
                mask: Bm ? dd(Bm.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Im,
              iconName: Nm,
              transform: Pm(Pm({}, WH), dm),
              symbol: Am,
              maskId: Fm,
              extra: {
                attributes: km,
                styles: lm,
                classes: bm
              }
            })
          }))
        }
      },
      nd = {
        mixout: function() {
          return {
            icon: (mm = Cd, function(Hm) {
              var Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                dm = (Hm || {}).icon ? Hm : OU(Hm || {}),
                xm = Um.mask;
              return xm && (xm = (xm || {}).icon ? xm : OU(xm || {})), mm(dm, Pm(Pm({}, Um), {}, {
                mask: xm
              }))
            })
          };
          var mm
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(mm) {
              return mm.treeCallback = jd, mm.nodeCallback = Zd, mm
            }
          }
        },
        provides: function(mm) {
          mm.i2svg = function(mm) {
            var Hm = mm.node,
              Um = void 0 === Hm ? qm : Hm,
              dm = mm.callback;
            return jd(Um, void 0 === dm ? function() {} : dm)
          }, mm.generateSvgReplacementMutation = function(mm, Hm) {
            var Um = Hm.iconName,
              dm = Hm.prefix,
              xm = Hm.transform,
              Am = Hm.symbol,
              Dm = Hm.mask,
              Bm = Hm.maskId,
              Pm = Hm.extra;
            return new Promise((function(Hm, Fm) {
              Promise.all([Ad(Um, dm), Dm.iconName ? Ad(Dm.iconName, Dm.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Dm) {
                var Fm = Lm(Dm, 2),
                  hm = Fm[0],
                  bm = Fm[1];
                Hm([mm, md({
                  icons: {
                    main: hm,
                    mask: bm
                  },
                  prefix: dm,
                  iconName: Um,
                  transform: xm,
                  symbol: Am,
                  maskId: Bm,
                  extra: Pm,
                  watchable: !0
                })])
              })).catch(Fm)
            }))
          }, mm.generateAbstractIcon = function(mm) {
            var Hm, Um = mm.children,
              dm = mm.attributes,
              xm = mm.main,
              Am = mm.transform,
              Dm = YH(mm.styles);
            return Dm.length > 0 && (dm.style = Dm), iH(Am) && (Hm = WU("generateAbstractTransformGrouping", {
              main: xm,
              transform: Am,
              containerWidth: xm.width,
              iconWidth: xm.width
            })), Um.push(Hm || xm.icon), {
              children: Um,
              attributes: dm
            }
          }
        }
      },
      od = {
        mixout: function() {
          return {
            layer: function(mm) {
              var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Um = Hm.classes,
                dm = void 0 === Um ? [] : Um;
              return iU({
                type: "layer"
              }, (function() {
                VU("beforeDOMElementCreation", {
                  assembler: mm,
                  params: Hm
                });
                var Um = [];
                return mm((function(mm) {
                  Array.isArray(mm) ? mm.map((function(mm) {
                    Um = Um.concat(mm.abstract)
                  })) : Um = Um.concat(mm.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(yH.cssPrefix, "-layers")].concat(Fm(dm)).join(" ")
                  },
                  children: Um
                }]
              }))
            }
          }
        }
      },
      zd = {
        mixout: function() {
          return {
            counter: function(mm) {
              var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Um = Hm.title,
                dm = void 0 === Um ? null : Um,
                xm = Hm.classes,
                Am = void 0 === xm ? [] : xm,
                Dm = Hm.attributes,
                Bm = void 0 === Dm ? {} : Dm,
                Lm = Hm.styles,
                hm = void 0 === Lm ? {} : Lm;
              return iU({
                type: "counter",
                content: mm
              }, (function() {
                return VU("beforeDOMElementCreation", {
                    content: mm,
                    params: Hm
                  }),
                  function(mm) {
                    var Hm = mm.content,
                      Um = mm.extra,
                      dm = Pm(Pm({}, Um.attributes), {}, {
                        class: Um.classes.join(" ")
                      }),
                      xm = YH(Um.styles);
                    xm.length > 0 && (dm.style = xm);
                    var Am = [];
                    return Am.push({
                      tag: "span",
                      attributes: dm,
                      children: [Hm]
                    }), Am
                  }({
                    content: mm.toString(),
                    title: dm,
                    extra: {
                      attributes: Bm,
                      styles: hm,
                      classes: ["".concat(yH.cssPrefix, "-layers-counter")].concat(Fm(Am))
                    }
                  })
              }))
            }
          }
        }
      },
      Jd = {
        mixout: function() {
          return {
            text: function(mm) {
              var Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Um = Hm.transform,
                dm = void 0 === Um ? WH : Um,
                xm = Hm.classes,
                Am = void 0 === xm ? [] : xm,
                Dm = Hm.attributes,
                Bm = void 0 === Dm ? {} : Dm,
                Lm = Hm.styles,
                hm = void 0 === Lm ? {} : Lm;
              return iU({
                type: "text",
                content: mm
              }, (function() {
                return VU("beforeDOMElementCreation", {
                  content: mm,
                  params: Hm
                }), Hd({
                  content: mm,
                  transform: Pm(Pm({}, WH), dm),
                  extra: {
                    attributes: Bm,
                    styles: hm,
                    classes: ["".concat(yH.cssPrefix, "-layers-text")].concat(Fm(Am))
                  }
                })
              }))
            }
          }
        },
        provides: function(mm) {
          mm.generateLayersText = function(mm, Hm) {
            var Um = Hm.transform,
              dm = Hm.extra,
              xm = null,
              Am = null;
            if (jm) {
              var Dm = parseInt(getComputedStyle(mm).fontSize, 10),
                Bm = mm.getBoundingClientRect();
              xm = Bm.width / Dm, Am = Bm.height / Dm
            }
            return Promise.resolve([mm, Hd({
              content: mm.innerHTML,
              width: xm,
              height: Am,
              transform: Um,
              extra: dm,
              watchable: !0
            })])
          }
        }
      },
      ud = new RegExp('"', "ug"),
      Td = [1105920, 1112319],
      ed = Pm(Pm(Pm(Pm({}, {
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
      Sd = Object.keys(ed).reduce((function(mm, Hm) {
        return mm[Hm.toLowerCase()] = ed[Hm], mm
      }), {}),
      rd = Object.keys(Sd).reduce((function(mm, Hm) {
        var Um = Sd[Hm];
        return mm[Hm] = Um[900] || Fm(Object.entries(Um))[0][1], mm
      }), {});

    function gd(mm, Hm) {
      var Um = "".concat("data-fa-pseudo-element-pending").concat(Hm.replace(":", "-"));
      return new Promise((function(dm, xm) {
        if (null !== mm.getAttribute(Um)) return dm();
        var Am = fH(mm.children).filter((function(mm) {
            return mm.getAttribute(NH) === Hm
          }))[0],
          Dm = Qm.getComputedStyle(mm, Hm),
          Bm = Dm.getPropertyValue("font-family"),
          Lm = Bm.match(JH),
          hm = Dm.getPropertyValue("font-weight"),
          bm = Dm.getPropertyValue("content");
        if (Am && !Lm) return mm.removeChild(Am), dm();
        if (Lm && "none" !== bm && "" !== bm) {
          var am = Dm.getPropertyValue("content"),
            km = function(mm, Hm) {
              var Um = mm.replace(/^['"]|['"]$/g, "").toLowerCase(),
                dm = parseInt(Hm),
                xm = isNaN(dm) ? "normal" : dm;
              return (Sd[Um] || {})[xm] || rd[Um]
            }(Bm, hm),
            Rm = function(mm) {
              return bU(Fm(mm.replace(ud, ""))[0] || "")
            }(am),
            lm = Lm[0].startsWith("FontAwesome"),
            Im = function(mm) {
              var Hm = mm.getPropertyValue("font-feature-settings").includes("ss01"),
                Um = mm.getPropertyValue("content").replace(ud, ""),
                dm = Um.codePointAt(0),
                xm = dm >= Td[0] && dm <= Td[1],
                Am = 2 === Um.length && Um[0] === Um[1];
              return xm || Am || Hm
            }(Dm),
            Nm = tU(km, Rm),
            sm = Nm;
          if (lm) {
            var pm = function(mm) {
              var Hm = QU[mm],
                Um = tU("fas", mm);
              return Hm || (Um ? {
                prefix: "fas",
                iconName: Um
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Rm);
            pm.iconName && pm.prefix && (Nm = pm.iconName, km = pm.prefix)
          }
          if (!Nm || Im || Am && Am.getAttribute(sH) === km && Am.getAttribute(pH) === sm) dm();
          else {
            mm.setAttribute(Um, sm), Am && mm.removeChild(Am);
            var Mm = {
                iconName: null,
                prefix: null,
                transform: WH,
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
              Km = Mm.extra;
            Km.attributes[NH] = Hm, Ad(Nm, km).then((function(xm) {
              var Am = md(Pm(Pm({}, Mm), {}, {
                  icons: {
                    main: xm,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: km,
                  iconName: sm,
                  extra: Km,
                  watchable: !0
                })),
                Dm = qm.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Hm ? mm.insertBefore(Dm, mm.firstChild) : mm.appendChild(Dm), Dm.outerHTML = Am.map((function(mm) {
                return LU(mm)
              })).join("\n"), mm.removeAttribute(Um), dm()
            })).catch(xm)
          }
        } else dm()
      }))
    }

    function yd(mm) {
      return Promise.all([gd(mm, "::before"), gd(mm, "::after")])
    }

    function Ed(mm) {
      return mm.parentNode !== document.head && !~KH.indexOf(mm.tagName.toUpperCase()) && !mm.getAttribute(NH) && (!mm.parentNode || "svg" !== mm.parentNode.tagName)
    }
    var Vd = function(mm) {
        return !!mm && QH.some((function(Hm) {
          return mm.includes(Hm)
        }))
      },
      Wd = function(mm) {
        if (!mm) return [];
        var Hm = new Set,
          Um = mm.split(/,(?![^()]*\))/).map((function(mm) {
            return mm.trim()
          }));
        Um = Um.flatMap((function(mm) {
          return mm.includes("(") ? mm : mm.split(",").map((function(mm) {
            return mm.trim()
          }))
        }));
        var dm, xm = Am(Um);
        try {
          for (xm.s(); !(dm = xm.n()).done;) {
            var Dm = dm.value;
            if (Vd(Dm)) {
              var Bm = QH.reduce((function(mm, Hm) {
                return mm.replace(Hm, "")
              }), Dm);
              "" !== Bm && "*" !== Bm && Hm.add(Bm)
            }
          }
        } catch (Pm) {
          xm.e(Pm)
        } finally {
          xm.f()
        }
        return Hm
      };

    function Od(mm) {
      if (tm) {
        var Hm;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Hm = mm;
        else if (yH.searchPseudoElementsFullScan) Hm = mm.querySelectorAll("*");
        else {
          var Um, dm = new Set,
            xm = Am(document.styleSheets);
          try {
            for (xm.s(); !(Um = xm.n()).done;) {
              var Dm = Um.value;
              try {
                var Bm, Pm = Am(Dm.cssRules);
                try {
                  for (Pm.s(); !(Bm = Pm.n()).done;) {
                    var Lm, Fm = Bm.value,
                      hm = Am(Wd(Fm.selectorText));
                    try {
                      for (hm.s(); !(Lm = hm.n()).done;) {
                        var bm = Lm.value;
                        dm.add(bm)
                      }
                    } catch (km) {
                      hm.e(km)
                    } finally {
                      hm.f()
                    }
                  }
                } catch (km) {
                  Pm.e(km)
                } finally {
                  Pm.f()
                }
              } catch (Rm) {
                yH.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Dm.href, " (").concat(Rm.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (km) {
            xm.e(km)
          } finally {
            xm.f()
          }
          if (!dm.size) return;
          var am = Array.from(dm).join(", ");
          try {
            Hm = mm.querySelectorAll(am)
          } catch (lm) {}
        }
        return new Promise((function(mm, Um) {
          var dm = fH(Hm).filter(Ed).map(yd),
            xm = Fd("searchPseudoElements");
          Md(), Promise.all(dm).then((function() {
            xm(), Kd(), mm()
          })).catch((function() {
            xm(), Kd(), Um()
          }))
        }))
      }
    }
    var fd = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(mm) {
              return mm.pseudoElementsCallback = Od, mm
            }
          }
        },
        provides: function(mm) {
          mm.pseudoElements2svg = function(mm) {
            var Hm = mm.node,
              Um = void 0 === Hm ? qm : Hm;
            yH.searchPseudoElements && Od(Um)
          }
        }
      },
      Gd = !1,
      wd = function(mm) {
        return mm.toLowerCase().split(" ").reduce((function(mm, Hm) {
          var Um = Hm.toLowerCase().split("-"),
            dm = Um[0],
            xm = Um.slice(1).join("-");
          if (dm && "h" === xm) return mm.flipX = !0, mm;
          if (dm && "v" === xm) return mm.flipY = !0, mm;
          if (xm = parseFloat(xm), isNaN(xm)) return mm;
          switch (dm) {
            case "grow":
              mm.size = mm.size + xm;
              break;
            case "shrink":
              mm.size = mm.size - xm;
              break;
            case "left":
              mm.x = mm.x - xm;
              break;
            case "right":
              mm.x = mm.x + xm;
              break;
            case "up":
              mm.y = mm.y - xm;
              break;
            case "down":
              mm.y = mm.y + xm;
              break;
            case "rotate":
              mm.rotate = mm.rotate + xm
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
      Yd = {
        mixout: function() {
          return {
            parse: {
              transform: function(mm) {
                return wd(mm)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(mm, Hm) {
              var Um = Hm.getAttribute("data-fa-transform");
              return Um && (mm.transform = wd(Um)), mm
            }
          }
        },
        provides: function(mm) {
          mm.generateAbstractTransformGrouping = function(mm) {
            var Hm = mm.main,
              Um = mm.transform,
              dm = mm.containerWidth,
              xm = mm.iconWidth,
              Am = {
                transform: "translate(".concat(dm / 2, " 256)")
              },
              Dm = "translate(".concat(32 * Um.x, ", ").concat(32 * Um.y, ") "),
              Bm = "scale(".concat(Um.size / 16 * (Um.flipX ? -1 : 1), ", ").concat(Um.size / 16 * (Um.flipY ? -1 : 1), ") "),
              Lm = "rotate(".concat(Um.rotate, " 0 0)"),
              Fm = {
                outer: Am,
                inner: {
                  transform: "".concat(Dm, " ").concat(Bm, " ").concat(Lm)
                },
                path: {
                  transform: "translate(".concat(xm / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Pm({}, Fm.outer),
              children: [{
                tag: "g",
                attributes: Pm({}, Fm.inner),
                children: [{
                  tag: Hm.icon.tag,
                  children: Hm.icon.children,
                  attributes: Pm(Pm({}, Hm.icon.attributes), Fm.path)
                }]
              }]
            }
          }
        }
      },
      mx = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Hx(mm) {
      var Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return mm.attributes && (mm.attributes.fill || Hm) && (mm.attributes.fill = "black"), mm
    }
    var Ux = {
        hooks: function() {
          return {
            parseNodeAttributes: function(mm, Hm) {
              var Um = Hm.getAttribute("data-fa-mask"),
                dm = Um ? JU(Um.split(" ").map((function(mm) {
                  return mm.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return dm.prefix || (dm.prefix = CU()), mm.mask = dm, mm.maskId = Hm.getAttribute("data-fa-mask-id"), mm
            }
          }
        },
        provides: function(mm) {
          mm.generateAbstractMask = function(mm) {
            var Hm, Um = mm.children,
              dm = mm.attributes,
              xm = mm.main,
              Am = mm.mask,
              Dm = mm.maskId,
              Bm = mm.transform,
              Lm = xm.width,
              Fm = xm.icon,
              hm = Am.width,
              bm = Am.icon,
              am = function(mm) {
                var Hm = mm.transform,
                  Um = mm.containerWidth,
                  dm = mm.iconWidth,
                  xm = {
                    transform: "translate(".concat(Um / 2, " 256)")
                  },
                  Am = "translate(".concat(32 * Hm.x, ", ").concat(32 * Hm.y, ") "),
                  Dm = "scale(".concat(Hm.size / 16 * (Hm.flipX ? -1 : 1), ", ").concat(Hm.size / 16 * (Hm.flipY ? -1 : 1), ") "),
                  Bm = "rotate(".concat(Hm.rotate, " 0 0)");
                return {
                  outer: xm,
                  inner: {
                    transform: "".concat(Am, " ").concat(Dm, " ").concat(Bm)
                  },
                  path: {
                    transform: "translate(".concat(dm / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Bm,
                containerWidth: hm,
                iconWidth: Lm
              }),
              km = {
                tag: "rect",
                attributes: Pm(Pm({}, mx), {}, {
                  fill: "white"
                })
              },
              Rm = Fm.children ? {
                children: Fm.children.map(Hx)
              } : {},
              lm = {
                tag: "g",
                attributes: Pm({}, am.inner),
                children: [Hx(Pm({
                  tag: Fm.tag,
                  attributes: Pm(Pm({}, Fm.attributes), am.path)
                }, Rm))]
              },
              Im = {
                tag: "g",
                attributes: Pm({}, am.outer),
                children: [lm]
              },
              Nm = "mask-".concat(Dm || OH()),
              sm = "clip-".concat(Dm || OH()),
              pm = {
                tag: "mask",
                attributes: Pm(Pm({}, mx), {}, {
                  id: Nm,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [km, Im]
              },
              Mm = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: sm
                  },
                  children: (Hm = bm, "g" === Hm.tag ? Hm.children : [Hm])
                }, pm]
              };
            return Um.push(Mm, {
              tag: "rect",
              attributes: Pm({
                fill: "currentColor",
                "clip-path": "url(#".concat(sm, ")"),
                mask: "url(#".concat(Nm, ")")
              }, mx)
            }), {
              children: Um,
              attributes: dm
            }
          }
        }
      },
      dx = {
        provides: function(mm) {
          var Hm = !1;
          Qm.matchMedia && (Hm = Qm.matchMedia("(prefers-reduced-motion: reduce)").matches), mm.missingIconAbstract = function() {
            var mm = [],
              Um = {
                fill: "currentColor"
              },
              dm = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            mm.push({
              tag: "path",
              attributes: Pm(Pm({}, Um), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var xm = Pm(Pm({}, dm), {}, {
                attributeName: "opacity"
              }),
              Am = {
                tag: "circle",
                attributes: Pm(Pm({}, Um), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Hm || Am.children.push({
              tag: "animate",
              attributes: Pm(Pm({}, dm), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Pm(Pm({}, xm), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), mm.push(Am), mm.push({
              tag: "path",
              attributes: Pm(Pm({}, Um), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Hm ? [] : [{
                tag: "animate",
                attributes: Pm(Pm({}, xm), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Hm || mm.push({
              tag: "path",
              attributes: Pm(Pm({}, Um), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Pm(Pm({}, xm), {}, {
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
    ! function(mm, Hm) {
      var Um = Hm.mixoutsTo;
      SU = mm, rU = {}, Object.keys(gU).forEach((function(mm) {
        -1 === yU.indexOf(mm) && delete gU[mm]
      })), SU.forEach((function(mm) {
        var Hm = mm.mixout ? mm.mixout() : {};
        if (Object.keys(Hm).forEach((function(mm) {
            "function" === typeof Hm[mm] && (Um[mm] = Hm[mm]), "object" === bm(Hm[mm]) && Object.keys(Hm[mm]).forEach((function(dm) {
              Um[mm] || (Um[mm] = {}), Um[mm][dm] = Hm[mm][dm]
            }))
          })), mm.hooks) {
          var dm = mm.hooks();
          Object.keys(dm).forEach((function(mm) {
            rU[mm] || (rU[mm] = []), rU[mm].push(dm[mm])
          }))
        }
        mm.provides && mm.provides(gU)
      }))
    }([dU, nd, od, zd, Jd, fd, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Md(), Gd = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            qd(EU("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Qd && Qd.disconnect()
          },
          watch: function(mm) {
            var Hm = mm.observeMutationsRoot;
            Gd ? Kd() : qd(EU("mutationObserverCallbacks", {
              observeMutationsRoot: Hm
            }))
          }
        }
      }
    }, Yd, Ux, dx, {
      hooks: function() {
        return {
          parseNodeAttributes: function(mm, Hm) {
            var Um = Hm.getAttribute("data-fa-symbol"),
              dm = null !== Um && ("" === Um || Um);
            return mm.symbol = dm, mm
          }
        }
      }
    }], {
      mixoutsTo: wU
    });
    var xx = wU.noAuto,
      Ax = wU.config,
      Dx = wU.library,
      Bx = wU.dom,
      Px = wU.parse,
      Lx = wU.findIconDefinition,
      Fx = wU.toHtml,
      hx = wU.icon,
      bx = wU.layer,
      ax = wU.text,
      kx = wU.counter
  },
  11289: mm => {
    mm.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);