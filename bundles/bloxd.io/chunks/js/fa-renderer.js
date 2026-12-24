/*! For license information please see 4rici8.fa-renderer.b371843e.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10835: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      FontAwesomeIcon: () => qi
    });
    var ei = Ui(10832),
      Ri = Ui(8330),
      Wi = Ui.n(Ri),
      mi = Ui(80);

    function li(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Gi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != typeof ii || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != typeof ei) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == typeof ui ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Ii(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function vi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Ii(Object(Ui), !0).forEach((function(ui) {
          Gi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Ii(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Si(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || Zi(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Pi(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return li(ii)
      }(ii) || function(ii) {
        if ("undefined" != typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || Zi(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Di(ii) {
      return Di = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Di(ii)
    }

    function Zi(ii, ui) {
      if (ii) {
        if ("string" == typeof ii) return li(ii, ui);
        var Ui = {}.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? li(ii, ui) : void 0
      }
    }
    var Xi;
    try {
      var Qi = Ui(10842);
      Xi = Qi.version
    } catch (ri) {
      Xi = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function zi(ii) {
      var ui = ii.beat,
        Ui = ii.fade,
        ei = ii.beatFade,
        Ri = ii.bounce,
        Wi = ii.shake,
        mi = ii.flash,
        li = ii.spin,
        Ii = ii.spinPulse,
        vi = ii.spinReverse,
        Pi = ii.pulse,
        Di = ii.fixedWidth,
        Zi = ii.inverse,
        Qi = ii.border,
        zi = ii.listItem,
        Yi = ii.flip,
        di = ii.size,
        si = ii.rotation,
        Oi = ii.pull,
        ti = ii.swapOpacity,
        Ti = ii.rotateBy,
        qi = ii.widthAuto,
        gi = function(ii, ui) {
          for (var Ui = Si(ii.split("-"), 2), ei = Ui[0], Ri = Ui[1], Wi = Si(ui.split("-"), 2), mi = Wi[0], li = Wi[1], Gi = ei.split("."), Ii = mi.split("."), vi = 0; vi < Math.max(Gi.length, Ii.length); vi++) {
            var Pi = Gi[vi] || "0",
              Di = Ii[vi] || "0",
              Zi = parseInt(Pi, 10),
              Xi = parseInt(Di, 10);
            if (Zi !== Xi) return Zi > Xi
          }
          for (var Qi = 0; Qi < Math.max(Gi.length, Ii.length); Qi++) {
            var zi = Gi[Qi] || "0",
              Yi = Ii[Qi] || "0";
            if (zi !== Yi && zi.length !== Yi.length) return zi.length < Yi.length
          }
          return !(Ri && !li)
        }(Xi, "7.0.0"),
        ri = Gi(Gi(Gi(Gi(Gi(Gi({
          "fa-beat": ui,
          "fa-fade": Ui,
          "fa-beat-fade": ei,
          "fa-bounce": Ri,
          "fa-shake": Wi,
          "fa-flash": mi,
          "fa-spin": li,
          "fa-spin-reverse": vi,
          "fa-spin-pulse": Ii,
          "fa-pulse": Pi,
          "fa-fw": Di,
          "fa-inverse": Zi,
          "fa-border": Qi,
          "fa-li": zi,
          "fa-flip": !0 === Yi,
          "fa-flip-horizontal": "horizontal" === Yi || "both" === Yi,
          "fa-flip-vertical": "vertical" === Yi || "both" === Yi
        }, "fa-".concat(di), "undefined" !== typeof di && null !== di), "fa-rotate-".concat(si), "undefined" !== typeof si && null !== si && 0 !== si), "fa-pull-".concat(Oi), "undefined" !== typeof Oi && null !== Oi), "fa-swap-opacity", ti), "fa-rotate-by", gi && Ti), "fa-width-auto", gi && qi);
      return Object.keys(ri).map((function(ii) {
        return ri[ii] ? ii : null
      })).filter((function(ii) {
        return ii
      }))
    }

    function Yi(ii) {
      return ui = ii, (ui -= 0) === ui ? ii : (ii = ii.replace(/[\-_\s]+(.)?/g, (function(ii, ui) {
        return ui ? ui.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ii.substr(1);
      var ui
    }
    var di = ["style"];
    var si = !1;
    try {
      si = !0
    } catch (ri) {}

    function Oi(ii) {
      return ii && "object" === Di(ii) && ii.prefix && ii.iconName && ii.icon ? ii : ei.parse.icon ? ei.parse.icon(ii) : null === ii ? null : ii && "object" === Di(ii) && ii.prefix && ii.iconName ? ii : Array.isArray(ii) && 2 === ii.length ? {
        prefix: ii[0],
        iconName: ii[1]
      } : "string" === typeof ii ? {
        prefix: "fas",
        iconName: ii
      } : void 0
    }

    function ti(ii, ui) {
      return Array.isArray(ui) && ui.length > 0 || !Array.isArray(ui) && ui ? Gi({}, ii, ui) : {}
    }
    var Ti = {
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
      qi = mi.forwardRef((function(ii, ui) {
        var Ui = vi(vi({}, Ti), ii),
          Ri = Ui.icon,
          Wi = Ui.mask,
          mi = Ui.symbol,
          li = Ui.className,
          Gi = Ui.title,
          Ii = Ui.titleId,
          Si = Ui.maskId,
          Di = Oi(Ri),
          Zi = ti("classes", [].concat(Pi(zi(Ui)), Pi((li || "").split(" ")))),
          Xi = ti("transform", "string" === typeof Ui.transform ? ei.parse.transform(Ui.transform) : Ui.transform),
          Qi = ti("mask", Oi(Wi)),
          Yi = (0, ei.icon)(Di, vi(vi(vi(vi({}, Zi), Xi), Qi), {}, {
            symbol: mi,
            title: Gi,
            titleId: Ii,
            maskId: Si
          }));
        if (!Yi) return function() {
          var ii;
          !si && console && "function" === typeof console.error && (ii = console).error.apply(ii, arguments)
        }("Could not find icon", Di), null;
        var di = Yi.abstract,
          qi = {
            ref: ui
          };
        return Object.keys(Ui).forEach((function(ii) {
          Ti.hasOwnProperty(ii) || (qi[ii] = Ui[ii])
        })), gi(di[0], qi)
      }));
    qi.displayName = "FontAwesomeIcon", qi.propTypes = {
      beat: Wi().bool,
      border: Wi().bool,
      beatFade: Wi().bool,
      bounce: Wi().bool,
      className: Wi().string,
      fade: Wi().bool,
      flash: Wi().bool,
      mask: Wi().oneOfType([Wi().object, Wi().array, Wi().string]),
      maskId: Wi().string,
      fixedWidth: Wi().bool,
      inverse: Wi().bool,
      flip: Wi().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Wi().oneOfType([Wi().object, Wi().array, Wi().string]),
      listItem: Wi().bool,
      pull: Wi().oneOf(["right", "left"]),
      pulse: Wi().bool,
      rotation: Wi().oneOf([0, 90, 180, 270]),
      rotateBy: Wi().bool,
      shake: Wi().bool,
      size: Wi().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Wi().bool,
      spinPulse: Wi().bool,
      spinReverse: Wi().bool,
      symbol: Wi().oneOfType([Wi().bool, Wi().string]),
      title: Wi().string,
      titleId: Wi().string,
      transform: Wi().oneOfType([Wi().string, Wi().object]),
      swapOpacity: Wi().bool,
      widthAuto: Wi().bool
    };
    var gi = function ii(ui, Ui) {
      var ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Ui) return Ui;
      var Ri = (Ui.children || []).map((function(Ui) {
          return ii(ui, Ui)
        })),
        Wi = Object.keys(Ui.attributes || {}).reduce((function(ii, ui) {
          var ei = Ui.attributes[ui];
          switch (ui) {
            case "class":
              ii.attrs.className = ei, delete Ui.attributes.class;
              break;
            case "style":
              ii.attrs.style = ei.split(";").map((function(ii) {
                return ii.trim()
              })).filter((function(ii) {
                return ii
              })).reduce((function(ii, ui) {
                var Ui, ei = ui.indexOf(":"),
                  Ri = Yi(ui.slice(0, ei)),
                  Wi = ui.slice(ei + 1).trim();
                return Ri.startsWith("webkit") ? ii[(Ui = Ri, Ui.charAt(0).toUpperCase() + Ui.slice(1))] = Wi : ii[Ri] = Wi, ii
              }), {});
              break;
            default:
              0 === ui.indexOf("aria-") || 0 === ui.indexOf("data-") ? ii.attrs[ui.toLowerCase()] = ei : ii.attrs[Yi(ui)] = ei
          }
          return ii
        }), {
          attrs: {}
        }),
        mi = ei.style,
        li = void 0 === mi ? {} : mi,
        Gi = function(ii, ui) {
          if (null == ii) return {};
          var Ui, ei, Ri = function(ii, ui) {
            if (null == ii) return {};
            var Ui = {};
            for (var ei in ii)
              if ({}.hasOwnProperty.call(ii, ei)) {
                if (-1 !== ui.indexOf(ei)) continue;
                Ui[ei] = ii[ei]
              } return Ui
          }(ii, ui);
          if (Object.getOwnPropertySymbols) {
            var Wi = Object.getOwnPropertySymbols(ii);
            for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], -1 === ui.indexOf(Ui) && {}.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
          }
          return Ri
        }(ei, di);
      return Wi.attrs.style = vi(vi({}, Wi.attrs.style), li), ui.apply(void 0, [Ui.tag, vi(vi({}, Wi.attrs), Gi)].concat(Pi(Ri)))
    }.bind(null, mi.createElement)
  },
  8339: (ii, ui, Ui) => {
    var ei = Ui(8345);

    function Ri() {}

    function Wi() {}
    Wi.resetWarningCache = Ri, ii.exports = function() {
      function ii(ii, ui, Ui, Ri, Wi, mi) {
        if (mi !== ei) {
          var li = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw li.name = "Invariant Violation", li
        }
      }

      function ui() {
        return ii
      }
      ii.isRequired = ii;
      var Ui = {
        array: ii,
        bigint: ii,
        bool: ii,
        func: ii,
        number: ii,
        object: ii,
        string: ii,
        symbol: ii,
        any: ii,
        arrayOf: ui,
        element: ii,
        elementType: ii,
        instanceOf: ui,
        node: ii,
        objectOf: ui,
        oneOf: ui,
        oneOfType: ui,
        shape: ui,
        exact: ui,
        checkPropTypes: Wi,
        resetWarningCache: Ri
      };
      return Ui.PropTypes = Ui, Ui
    }
  },
  8330: (ii, ui, Ui) => {
    ii.exports = Ui(8339)()
  },
  8345: ii => {
    ii.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10832: (ii, ui, Ui) => {
    function ei(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Ri(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Si(ei.key), ei)
      }
    }

    function Wi(ii, ui) {
      var Ui = "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
      if (!Ui) {
        if (Array.isArray(ii) || (Ui = Di(ii)) || ui && ii && "number" == typeof ii.length) {
          Ui && (ii = Ui);
          var ei = 0,
            Ri = function() {};
          return {
            s: Ri,
            n: function() {
              return ei >= ii.length ? {
                done: !0
              } : {
                done: !1,
                value: ii[ei++]
              }
            },
            e: function(ii) {
              throw ii
            },
            f: Ri
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Wi, mi = !0,
        li = !1;
      return {
        s: function() {
          Ui = Ui.call(ii)
        },
        n: function() {
          var ii = Ui.next();
          return mi = ii.done, ii
        },
        e: function(ii) {
          li = !0, Wi = ii
        },
        f: function() {
          try {
            mi || null == Ui.return || Ui.return()
          } finally {
            if (li) throw Wi
          }
        }
      }
    }

    function mi(ii, ui, Ui) {
      return (ui = Si(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function li(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Gi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? li(Object(Ui), !0).forEach((function(ui) {
          mi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : li(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ii(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || Di(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vi(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return ei(ii)
      }(ii) || function(ii) {
        if ("undefined" != typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || Di(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Si(ii) {
      var ui = function(ii, ui) {
        if ("object" != typeof ii || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != typeof ei) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == typeof ui ? ui : ui + ""
    }

    function Pi(ii) {
      return Pi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Pi(ii)
    }

    function Di(ii, ui) {
      if (ii) {
        if ("string" == typeof ii) return ei(ii, ui);
        var Ui = {}.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? ei(ii, ui) : void 0
      }
    }
    Ui.r(ui), Ui.d(ui, {
      api: () => LU,
      config: () => RR,
      counter: () => DR,
      dom: () => mR,
      findIconDefinition: () => GR,
      icon: () => vR,
      layer: () => SR,
      library: () => WR,
      noAuto: () => eR,
      parse: () => lR,
      text: () => PR,
      toHtml: () => IR
    });
    var Zi = function() {},
      Xi = {},
      Qi = {},
      zi = null,
      Yi = {
        mark: Zi,
        measure: Zi
      };
    try {
      "undefined" !== typeof window && (Xi = window), "undefined" !== typeof document && (Qi = document), "undefined" !== typeof MutationObserver && (zi = MutationObserver), "undefined" !== typeof performance && (Yi = performance)
    } catch (Ai) {}
    var di, si, Oi = (Xi.navigator || {}).userAgent,
      ti = void 0 === Oi ? "" : Oi,
      Ti = Xi,
      qi = Qi,
      gi = zi,
      ri = Yi,
      ki = (Ti.document, !!qi.documentElement && !!qi.head && "function" === typeof qi.addEventListener && "function" === typeof qi.createElement),
      ji = ~ti.indexOf("MSIE") || ~ti.indexOf("Trident/"),
      ni = {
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
      Vi = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Hi = "classic",
      Ei = "duotone",
      fi = "sharp",
      Ni = "sharp-duotone",
      yi = "chisel",
      Ki = "etch",
      ci = "graphite",
      oi = "jelly",
      Fi = "jelly-duo",
      xi = "jelly-fill",
      ai = "notdog",
      Ai = "notdog-duo",
      Mi = "slab",
      bi = "slab-press",
      Ji = "thumbprint",
      wi = "utility",
      Bi = "utility-duo",
      Li = "utility-fill",
      Ci = "whiteboard",
      iu = [Hi, Ei, fi, Ni, yi, Ki, ci, oi, Fi, xi, ai, Ai, Mi, bi, Ji, wi, Bi, Li, Ci],
      uu = (mi(mi(mi(mi(mi(mi(mi(mi(mi(mi(di = {}, Hi, "Classic"), Ei, "Duotone"), fi, "Sharp"), Ni, "Sharp Duotone"), yi, "Chisel"), Ki, "Etch"), ci, "Graphite"), oi, "Jelly"), Fi, "Jelly Duo"), xi, "Jelly Fill"), mi(mi(mi(mi(mi(mi(mi(mi(mi(di, ai, "Notdog"), Ai, "Notdog Duo"), Mi, "Slab"), bi, "Slab Press"), Ji, "Thumbprint"), wi, "Utility"), Bi, "Utility Duo"), Li, "Utility Fill"), Ci, "Whiteboard"), new Map([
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
      Uu = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      eu = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Ru = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Wu = (mi(mi({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      mu = {
        "kit-duotone": "fakd"
      },
      lu = "duotone-group",
      Gu = "swap-opacity",
      Iu = "primary",
      vu = "secondary",
      Su = (mi(mi(mi(mi(mi(mi(mi(mi(mi(mi(si = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), mi(mi(mi(mi(mi(mi(mi(mi(mi(si, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), mi(mi({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Pu = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Du = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Zu = Du.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Xu = [].concat(vi(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", lu, Gu, Iu, vu]).concat(Du.map((function(ii) {
        return "".concat(ii, "x")
      }))).concat(Zu.map((function(ii) {
        return "w-".concat(ii)
      }))),
      Qu = "___FONT_AWESOME___",
      zu = "svg-inline--fa",
      Yu = "data-fa-i2svg",
      du = "data-fa-pseudo-element",
      su = "data-prefix",
      Ou = "data-icon",
      tu = "fontawesome-i2svg",
      Tu = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      qu = ["::before", "::after", ":before", ":after"],
      hu = function() {
        try {
          return !0
        } catch (ii) {
          return !1
        }
      }();

    function gu(ii) {
      return new Proxy(ii, {
        get: function(ii, ui) {
          return ui in ii ? ii[ui] : ii[Hi]
        }
      })
    }
    var ru = Gi({}, ni);
    ru[Hi] = Gi(Gi(Gi(Gi({}, {
      "fa-duotone": "duotone"
    }), ni[Hi]), eu), Ru);
    var ku = gu(ru),
      ju = Gi({}, {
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
    ju[Hi] = Gi(Gi(Gi(Gi({}, {
      duotone: "fad"
    }), ju[Hi]), Wu), mu);
    var nu = gu(ju),
      Vu = Gi({}, Su);
    Vu[Hi] = Gi(Gi({}, Vu[Hi]), {
      fak: "fa-kit"
    });
    var Hu = gu(Vu),
      Eu = Gi({}, {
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
    Eu[Hi] = Gi(Gi({}, Eu[Hi]), {
      "fa-kit": "fak"
    });
    gu(Eu);
    var fu = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Nu = "fa-layers-text",
      yu = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Ku = (gu(Gi({}, {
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
      cu = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      ou = [].concat(vi(["kit"]), vi(Xu)),
      Fu = Ti.FontAwesomeConfig || {};
    if (qi && "function" === typeof qi.querySelector) {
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
      ].forEach((function(ii) {
        var ui = Ii(ii, 2),
          Ui = ui[0],
          ei = ui[1],
          Ri = function(ii) {
            return "" === ii || "false" !== ii && ("true" === ii || ii)
          }(function(ii) {
            var ui = qi.querySelector("script[" + ii + "]");
            if (ui) return ui.getAttribute(ii)
          }(Ui));
        void 0 !== Ri && null !== Ri && (Fu[ei] = Ri)
      }))
    }
    var xu = {
      styleDefault: "solid",
      familyDefault: Hi,
      cssPrefix: "fa",
      replacementClass: zu,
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
    Fu.familyPrefix && (Fu.cssPrefix = Fu.familyPrefix);
    var au = Gi(Gi({}, xu), Fu);
    au.autoReplaceSvg || (au.observeMutations = !1);
    var Au = {};
    Object.keys(xu).forEach((function(ii) {
      Object.defineProperty(Au, ii, {
        enumerable: !0,
        set: function(ui) {
          au[ii] = ui, Mu.forEach((function(ii) {
            return ii(Au)
          }))
        },
        get: function() {
          return au[ii]
        }
      })
    })), Object.defineProperty(Au, "familyPrefix", {
      enumerable: !0,
      set: function(ii) {
        au.cssPrefix = ii, Mu.forEach((function(ii) {
          return ii(Au)
        }))
      },
      get: function() {
        return au.cssPrefix
      }
    }), Ti.FontAwesomeConfig = Au;
    var Mu = [];
    var bu = 16,
      Ju = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function wu() {
      for (var ii = 12, ui = ""; ii-- > 0;) ui += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return ui
    }

    function Bu(ii) {
      for (var ui = [], Ui = (ii || []).length >>> 0; Ui--;) ui[Ui] = ii[Ui];
      return ui
    }

    function pu(ii) {
      return ii.classList ? Bu(ii.classList) : (ii.getAttribute("class") || "").split(" ").filter((function(ii) {
        return ii
      }))
    }

    function Lu(ii) {
      return "".concat(ii).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Cu(ii) {
      return Object.keys(ii || {}).reduce((function(ui, Ui) {
        return ui + "".concat(Ui, ": ").concat(ii[Ui].trim(), ";")
      }), "")
    }

    function iU(ii) {
      return ii.size !== Ju.size || ii.x !== Ju.x || ii.y !== Ju.y || ii.rotate !== Ju.rotate || ii.flipX || ii.flipY
    }

    function uU() {
      var ii = "fa",
        ui = zu,
        Ui = Au.cssPrefix,
        ei = Au.replacementClass,
        Ri = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Ui !== ii || ei !== ui) {
        var Wi = new RegExp("\\.".concat(ii, "\\-"), "g"),
          mi = new RegExp("\\--".concat(ii, "\\-"), "g"),
          li = new RegExp("\\.".concat(ui), "g");
        Ri = Ri.replace(Wi, ".".concat(Ui, "-")).replace(mi, "--".concat(Ui, "-")).replace(li, ".".concat(ei))
      }
      return Ri
    }
    var UU = !1;

    function eU() {
      Au.autoAddCss && !UU && (! function(ii) {
        if (ii && ki) {
          var ui = qi.createElement("style");
          ui.setAttribute("type", "text/css"), ui.innerHTML = ii;
          for (var Ui = qi.head.childNodes, ei = null, Ri = Ui.length - 1; Ri > -1; Ri--) {
            var Wi = Ui[Ri],
              mi = (Wi.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(mi) > -1 && (ei = Wi)
          }
          qi.head.insertBefore(ui, ei)
        }
      }(uU()), UU = !0)
    }
    var RU = {
        mixout: function() {
          return {
            dom: {
              css: uU,
              insertCss: eU
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              eU()
            },
            beforeI2svg: function() {
              eU()
            }
          }
        }
      },
      WU = Ti || {};
    WU[Qu] || (WU[Qu] = {}), WU[Qu].styles || (WU[Qu].styles = {}), WU[Qu].hooks || (WU[Qu].hooks = {}), WU[Qu].shims || (WU[Qu].shims = []);
    var mU = WU[Qu],
      lU = [],
      GU = function() {
        qi.removeEventListener("DOMContentLoaded", GU), IU = 1, lU.map((function(ii) {
          return ii()
        }))
      },
      IU = !1;

    function vU(ii) {
      var ui = ii.tag,
        Ui = ii.attributes,
        ei = void 0 === Ui ? {} : Ui,
        Ri = ii.children,
        Wi = void 0 === Ri ? [] : Ri;
      return "string" === typeof ii ? Lu(ii) : "<".concat(ui, " ").concat(function(ii) {
        return Object.keys(ii || {}).reduce((function(ui, Ui) {
          return ui + "".concat(Ui, '="').concat(Lu(ii[Ui]), '" ')
        }), "").trim()
      }(ei), ">").concat(Wi.map(vU).join(""), "</").concat(ui, ">")
    }

    function SU(ii, ui, Ui) {
      if (ii && ii[ui] && ii[ui][Ui]) return {
        prefix: ui,
        iconName: Ui,
        icon: ii[ui][Ui]
      }
    }
    ki && ((IU = (qi.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(qi.readyState)) || qi.addEventListener("DOMContentLoaded", GU));
    var PU = function(ii, ui, Ui, ei) {
      var Ri, Wi, mi, li = Object.keys(ii),
        Gi = li.length,
        Ii = void 0 !== ei ? function(ii, ui) {
          return function(Ui, ei, Ri, Wi) {
            return ii.call(ui, Ui, ei, Ri, Wi)
          }
        }(ui, ei) : ui;
      for (void 0 === Ui ? (Ri = 1, mi = ii[li[0]]) : (Ri = 0, mi = Ui); Ri < Gi; Ri++) mi = Ii(mi, ii[Wi = li[Ri]], Wi, ii);
      return mi
    };

    function DU(ii) {
      return 1 !== vi(ii).length ? null : ii.codePointAt(0).toString(16)
    }

    function ZU(ii) {
      return Object.keys(ii).reduce((function(ui, Ui) {
        var ei = ii[Ui];
        return !!ei.icon ? ui[ei.iconName] = ei.icon : ui[Ui] = ei, ui
      }), {})
    }

    function XU(ii, ui) {
      var Ui = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        ei = void 0 !== Ui && Ui,
        Ri = ZU(ui);
      "function" !== typeof mU.hooks.addPack || ei ? mU.styles[ii] = Gi(Gi({}, mU.styles[ii] || {}), Ri) : mU.hooks.addPack(ii, ZU(ui)), "fas" === ii && XU("fa", ui)
    }
    var QU = mU.styles,
      zU = mU.shims,
      YU = Object.keys(Hu),
      dU = YU.reduce((function(ii, ui) {
        return ii[ui] = Object.keys(Hu[ui]), ii
      }), {}),
      sU = null,
      OU = {},
      tU = {},
      TU = {},
      qU = {},
      hU = {};

    function gU(ii, ui) {
      var Ui, ei = ui.split("-"),
        Ri = ei[0],
        Wi = ei.slice(1).join("-");
      return Ri !== ii || "" === Wi || (Ui = Wi, ~ou.indexOf(Ui)) ? null : Wi
    }
    var rU, kU = function() {
      var ii = function(ii) {
        return PU(QU, (function(ui, Ui, ei) {
          return ui[ei] = PU(Ui, ii, {}), ui
        }), {})
      };
      OU = ii((function(ii, ui, Ui) {
        (ui[3] && (ii[ui[3]] = Ui), ui[2]) && ui[2].filter((function(ii) {
          return "number" === typeof ii
        })).forEach((function(ui) {
          ii[ui.toString(16)] = Ui
        }));
        return ii
      })), tU = ii((function(ii, ui, Ui) {
        (ii[Ui] = Ui, ui[2]) && ui[2].filter((function(ii) {
          return "string" === typeof ii
        })).forEach((function(ui) {
          ii[ui] = Ui
        }));
        return ii
      })), hU = ii((function(ii, ui, Ui) {
        var ei = ui[2];
        return ii[Ui] = Ui, ei.forEach((function(ui) {
          ii[ui] = Ui
        })), ii
      }));
      var ui = "far" in QU || Au.autoFetchSvg,
        Ui = PU(zU, (function(ii, Ui) {
          var ei = Ui[0],
            Ri = Ui[1],
            Wi = Ui[2];
          return "far" !== Ri || ui || (Ri = "fas"), "string" === typeof ei && (ii.names[ei] = {
            prefix: Ri,
            iconName: Wi
          }), "number" === typeof ei && (ii.unicodes[ei.toString(16)] = {
            prefix: Ri,
            iconName: Wi
          }), ii
        }), {
          names: {},
          unicodes: {}
        });
      TU = Ui.names, qU = Ui.unicodes, sU = EU(Au.styleDefault, {
        family: Au.familyDefault
      })
    };

    function jU(ii, ui) {
      return (OU[ii] || {})[ui]
    }

    function nU(ii, ui) {
      return (hU[ii] || {})[ui]
    }

    function VU(ii) {
      return TU[ii] || {
        prefix: null,
        iconName: null
      }
    }

    function HU() {
      return sU
    }
    rU = function(ii) {
      sU = EU(ii.styleDefault, {
        family: Au.familyDefault
      })
    }, Mu.push(rU), kU();

    function EU(ii) {
      var ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Ui = void 0 === ui ? Hi : ui,
        ei = ku[Ui][ii];
      if (Ui === Ei && !ii) return "fad";
      var Ri = nu[Ui][ii] || nu[Ui][ei],
        Wi = ii in mU.styles ? ii : null;
      return Ri || Wi || null
    }

    function fU(ii) {
      return ii.sort().filter((function(ii, ui, Ui) {
        return Ui.indexOf(ii) === ui
      }))
    }
    var NU = Pu.concat(Uu);

    function yU(ii) {
      var ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Ui = void 0 !== ui && ui,
        ei = null,
        Ri = fU(ii.filter((function(ii) {
          return NU.includes(ii)
        }))),
        Wi = fU(ii.filter((function(ii) {
          return !NU.includes(ii)
        }))),
        mi = Ii(Ri.filter((function(ii) {
          return ei = ii, !Vi.includes(ii)
        })), 1)[0],
        li = void 0 === mi ? null : mi,
        vi = function(ii) {
          var ui = Hi,
            Ui = YU.reduce((function(ii, ui) {
              return ii[ui] = "".concat(Au.cssPrefix, "-").concat(ui), ii
            }), {});
          return iu.forEach((function(ei) {
            (ii.includes(Ui[ei]) || ii.some((function(ii) {
              return dU[ei].includes(ii)
            }))) && (ui = ei)
          })), ui
        }(Ri),
        Si = Gi(Gi({}, function(ii) {
          var ui = [],
            Ui = null;
          return ii.forEach((function(ii) {
            var ei = gU(Au.cssPrefix, ii);
            ei ? Ui = ei : ii && ui.push(ii)
          })), {
            iconName: Ui,
            rest: ui
          }
        }(Wi)), {}, {
          prefix: EU(li, {
            family: vi
          })
        });
      return Gi(Gi(Gi({}, Si), function(ii) {
        var ui = ii.values,
          Ui = ii.family,
          ei = ii.canonical,
          Ri = ii.givenPrefix,
          Wi = void 0 === Ri ? "" : Ri,
          mi = ii.styles,
          li = void 0 === mi ? {} : mi,
          Gi = ii.config,
          Ii = void 0 === Gi ? {} : Gi,
          vi = Ui === Ei,
          Si = ui.includes("fa-duotone") || ui.includes("fad"),
          Pi = "duotone" === Ii.familyDefault,
          Di = "fad" === ei.prefix || "fa-duotone" === ei.prefix;
        !vi && (Si || Pi || Di) && (ei.prefix = "fad");
        (ui.includes("fa-brands") || ui.includes("fab")) && (ei.prefix = "fab");
        if (!ei.prefix && KU.includes(Ui)) {
          if (Object.keys(li).find((function(ii) {
              return cU.includes(ii)
            })) || Ii.autoFetchSvg) {
            var Zi = uu.get(Ui).defaultShortPrefixId;
            ei.prefix = Zi, ei.iconName = nU(ei.prefix, ei.iconName) || ei.iconName
          }
        }
        "fa" !== ei.prefix && "fa" !== Wi || (ei.prefix = HU() || "fas");
        return ei
      }({
        values: ii,
        family: vi,
        styles: QU,
        config: Au,
        canonical: Si,
        givenPrefix: ei
      })), function(ii, ui, Ui) {
        var ei = Ui.prefix,
          Ri = Ui.iconName;
        if (ii || !ei || !Ri) return {
          prefix: ei,
          iconName: Ri
        };
        var Wi = "fa" === ui ? VU(Ri) : {},
          mi = nU(ei, Ri);
        Ri = Wi.iconName || mi || Ri, "far" !== (ei = Wi.prefix || ei) || QU.far || !QU.fas || Au.autoFetchSvg || (ei = "fas");
        return {
          prefix: ei,
          iconName: Ri
        }
      }(Ui, ei, Si))
    }
    var KU = iu.filter((function(ii) {
        return ii !== Hi || ii !== Ei
      })),
      cU = Object.keys(Su).filter((function(ii) {
        return ii !== Hi
      })).map((function(ii) {
        return Object.keys(Su[ii])
      })).flat();
    var oU = function() {
        return function(ii, ui, Ui) {
          return ui && Ri(ii.prototype, ui), Ui && Ri(ii, Ui), Object.defineProperty(ii, "prototype", {
            writable: !1
          }), ii
        }((function ii() {
          ! function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, ii), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ii = this, ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
            var Ri = Ui.reduce(this._pullDefinitions, {});
            Object.keys(Ri).forEach((function(ui) {
              ii.definitions[ui] = Gi(Gi({}, ii.definitions[ui] || {}), Ri[ui]), XU(ui, Ri[ui]);
              var Ui = Hu[Hi][ui];
              Ui && XU(Ui, Ri[ui]), kU()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ii, ui) {
            var Ui = ui.prefix && ui.iconName && ui.icon ? {
              0: ui
            } : ui;
            return Object.keys(Ui).map((function(ui) {
              var ei = Ui[ui],
                Ri = ei.prefix,
                Wi = ei.iconName,
                mi = ei.icon,
                li = mi[2];
              ii[Ri] || (ii[Ri] = {}), li.length > 0 && li.forEach((function(ui) {
                "string" === typeof ui && (ii[Ri][ui] = mi)
              })), ii[Ri][Wi] = mi
            })), ii
          }
        }])
      }(),
      FU = [],
      xU = {},
      aU = {},
      AU = Object.keys(aU);

    function MU(ii, ui) {
      for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri];
      return (xU[ii] || []).forEach((function(ii) {
        ui = ii.apply(null, [ui].concat(ei))
      })), ui
    }

    function bU(ii) {
      for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
      (xU[ii] || []).forEach((function(ii) {
        ii.apply(null, Ui)
      }))
    }

    function JU() {
      var ii = arguments[0],
        ui = Array.prototype.slice.call(arguments, 1);
      return aU[ii] ? aU[ii].apply(null, ui) : void 0
    }

    function wU(ii) {
      "fa" === ii.prefix && (ii.prefix = "fas");
      var ui = ii.iconName,
        Ui = ii.prefix || HU();
      if (ui) return ui = nU(Ui, ui) || ui, SU(BU.definitions, Ui, ui) || SU(mU.styles, Ui, ui)
    }
    var BU = new oU,
      pU = {
        i2svg: function() {
          var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ki ? (bU("beforeI2svg", ii), JU("pseudoElements2svg", ii), JU("i2svg", ii)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ii, ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ui = ui.autoReplaceSvgRoot;
          !1 === Au.autoReplaceSvg && (Au.autoReplaceSvg = !0), Au.observeMutations = !0, ii = function() {
            CU({
              autoReplaceSvgRoot: Ui
            }), bU("watch", ui)
          }, ki && (IU ? setTimeout(ii, 0) : lU.push(ii))
        }
      },
      LU = {
        noAuto: function() {
          Au.autoReplaceSvg = !1, Au.observeMutations = !1, bU("noAuto")
        },
        config: Au,
        dom: pU,
        parse: {
          icon: function(ii) {
            if (null === ii) return null;
            if ("object" === Pi(ii) && ii.prefix && ii.iconName) return {
              prefix: ii.prefix,
              iconName: nU(ii.prefix, ii.iconName) || ii.iconName
            };
            if (Array.isArray(ii) && 2 === ii.length) {
              var ui = 0 === ii[1].indexOf("fa-") ? ii[1].slice(3) : ii[1],
                Ui = EU(ii[0]);
              return {
                prefix: Ui,
                iconName: nU(Ui, ui) || ui
              }
            }
            if ("string" === typeof ii && (ii.indexOf("".concat(Au.cssPrefix, "-")) > -1 || ii.match(fu))) {
              var ei = yU(ii.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: ei.prefix || HU(),
                iconName: nU(ei.prefix, ei.iconName) || ei.iconName
              }
            }
            if ("string" === typeof ii) {
              var Ri = HU();
              return {
                prefix: Ri,
                iconName: nU(Ri, ii) || ii
              }
            }
          }
        },
        library: BU,
        findIconDefinition: wU,
        toHtml: vU
      },
      CU = function() {
        var ii = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          ui = void 0 === ii ? qi : ii;
        (Object.keys(mU.styles).length > 0 || Au.autoFetchSvg) && ki && Au.autoReplaceSvg && LU.dom.i2svg({
          node: ui
        })
      };

    function ie(ii, ui) {
      return Object.defineProperty(ii, "abstract", {
        get: ui
      }), Object.defineProperty(ii, "html", {
        get: function() {
          return ii.abstract.map((function(ii) {
            return vU(ii)
          }))
        }
      }), Object.defineProperty(ii, "node", {
        get: function() {
          if (ki) {
            var ui = qi.createElement("div");
            return ui.innerHTML = ii.html, ui.children
          }
        }
      }), ii
    }

    function ue(ii) {
      var ui = ii.icons,
        Ui = ui.main,
        ei = ui.mask,
        Ri = ii.prefix,
        Wi = ii.iconName,
        mi = ii.transform,
        li = ii.symbol,
        Ii = ii.maskId,
        vi = ii.extra,
        Si = ii.watchable,
        Pi = void 0 !== Si && Si,
        Di = ei.found ? ei : Ui,
        Zi = Di.width,
        Xi = Di.height,
        Qi = [Au.replacementClass, Wi ? "".concat(Au.cssPrefix, "-").concat(Wi) : ""].filter((function(ii) {
          return -1 === vi.classes.indexOf(ii)
        })).filter((function(ii) {
          return "" !== ii || !!ii
        })).concat(vi.classes).join(" "),
        zi = {
          children: [],
          attributes: Gi(Gi({}, vi.attributes), {}, {
            "data-prefix": Ri,
            "data-icon": Wi,
            class: Qi,
            role: vi.attributes.role || "img",
            viewBox: "0 0 ".concat(Zi, " ").concat(Xi)
          })
        };
      (function(ii) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(ui) {
          return ui in ii
        }))
      })(vi.attributes) || vi.attributes["aria-hidden"] || (zi.attributes["aria-hidden"] = "true"), Pi && (zi.attributes[Yu] = "");
      var Yi = Gi(Gi({}, zi), {}, {
          prefix: Ri,
          iconName: Wi,
          main: Ui,
          mask: ei,
          maskId: Ii,
          transform: mi,
          symbol: li,
          styles: Gi({}, vi.styles)
        }),
        di = ei.found && Ui.found ? JU("generateAbstractMask", Yi) || {
          children: [],
          attributes: {}
        } : JU("generateAbstractIcon", Yi) || {
          children: [],
          attributes: {}
        },
        si = di.children,
        Oi = di.attributes;
      return Yi.children = si, Yi.attributes = Oi, li ? function(ii) {
        var ui = ii.prefix,
          Ui = ii.iconName,
          ei = ii.children,
          Ri = ii.attributes,
          Wi = ii.symbol,
          mi = !0 === Wi ? "".concat(ui, "-").concat(Au.cssPrefix, "-").concat(Ui) : Wi;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Gi(Gi({}, Ri), {}, {
              id: mi
            }),
            children: ei
          }]
        }]
      }(Yi) : function(ii) {
        var ui = ii.children,
          Ui = ii.main,
          ei = ii.mask,
          Ri = ii.attributes,
          Wi = ii.styles,
          mi = ii.transform;
        if (iU(mi) && Ui.found && !ei.found) {
          var li = {
            x: Ui.width / Ui.height / 2,
            y: .5
          };
          Ri.style = Cu(Gi(Gi({}, Wi), {}, {
            "transform-origin": "".concat(li.x + mi.x / 16, "em ").concat(li.y + mi.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Ri,
          children: ui
        }]
      }(Yi)
    }

    function Ue(ii) {
      var ui = ii.content,
        Ui = ii.width,
        ei = ii.height,
        Ri = ii.transform,
        Wi = ii.extra,
        mi = ii.watchable,
        li = void 0 !== mi && mi,
        Ii = Gi(Gi({}, Wi.attributes), {}, {
          class: Wi.classes.join(" ")
        });
      li && (Ii[Yu] = "");
      var vi = Gi({}, Wi.styles);
      iU(Ri) && (vi.transform = function(ii) {
        var ui = ii.transform,
          Ui = ii.width,
          ei = void 0 === Ui ? 16 : Ui,
          Ri = ii.height,
          Wi = void 0 === Ri ? 16 : Ri,
          mi = ii.startCentered,
          li = void 0 !== mi && mi,
          Gi = "";
        return Gi += li && ji ? "translate(".concat(ui.x / bu - ei / 2, "em, ").concat(ui.y / bu - Wi / 2, "em) ") : li ? "translate(calc(-50% + ".concat(ui.x / bu, "em), calc(-50% + ").concat(ui.y / bu, "em)) ") : "translate(".concat(ui.x / bu, "em, ").concat(ui.y / bu, "em) "), Gi += "scale(".concat(ui.size / bu * (ui.flipX ? -1 : 1), ", ").concat(ui.size / bu * (ui.flipY ? -1 : 1), ") "), Gi + "rotate(".concat(ui.rotate, "deg) ")
      }({
        transform: Ri,
        startCentered: !0,
        width: Ui,
        height: ei
      }), vi["-webkit-transform"] = vi.transform);
      var Si = Cu(vi);
      Si.length > 0 && (Ii.style = Si);
      var Pi = [];
      return Pi.push({
        tag: "span",
        attributes: Ii,
        children: [ui]
      }), Pi
    }
    var ee = mU.styles;

    function Re(ii) {
      var ui = ii[0],
        Ui = ii[1],
        ei = Ii(ii.slice(4), 1)[0];
      return {
        found: !0,
        width: ui,
        height: Ui,
        icon: Array.isArray(ei) ? {
          tag: "g",
          attributes: {
            class: "".concat(Au.cssPrefix, "-").concat(cu.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Au.cssPrefix, "-").concat(cu.SECONDARY),
              fill: "currentColor",
              d: ei[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Au.cssPrefix, "-").concat(cu.PRIMARY),
              fill: "currentColor",
              d: ei[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: ei
          }
        }
      }
    }
    var We = {
      found: !1,
      width: 512,
      height: 512
    };

    function me(ii, ui) {
      var Ui = ui;
      return "fa" === ui && null !== Au.styleDefault && (ui = HU()), new Promise((function(ei, Ri) {
        if ("fa" === Ui) {
          var Wi = VU(ii) || {};
          ii = Wi.iconName || ii, ui = Wi.prefix || ui
        }
        if (ii && ui && ee[ui] && ee[ui][ii]) return ei(Re(ee[ui][ii]));
        ! function(ii, ui) {
          hu || Au.showMissingIcons || !ii || console.error('Icon with name "'.concat(ii, '" and prefix "').concat(ui, '" is missing.'))
        }(ii, ui), ei(Gi(Gi({}, We), {}, {
          icon: Au.showMissingIcons && ii && JU("missingIconAbstract") || {}
        }))
      }))
    }
    var le = function() {},
      Ge = Au.measurePerformance && ri && ri.mark && ri.measure ? ri : {
        mark: le,
        measure: le
      },
      Ie = 'FA "7.2.0"',
      ve = function(ii) {
        Ge.mark("".concat(Ie, " ").concat(ii, " ends")), Ge.measure("".concat(Ie, " ").concat(ii), "".concat(Ie, " ").concat(ii, " begins"), "".concat(Ie, " ").concat(ii, " ends"))
      },
      Se = function(ii) {
        return Ge.mark("".concat(Ie, " ").concat(ii, " begins")),
          function() {
            return ve(ii)
          }
      },
      Pe = function() {};

    function De(ii) {
      return "string" === typeof(ii.getAttribute ? ii.getAttribute(Yu) : null)
    }

    function Ze(ii) {
      return qi.createElementNS("http://www.w3.org/2000/svg", ii)
    }

    function Xe(ii) {
      return qi.createElement(ii)
    }

    function Qe(ii) {
      var ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Ui = void 0 === ui ? "svg" === ii.tag ? Ze : Xe : ui;
      if ("string" === typeof ii) return qi.createTextNode(ii);
      var ei = Ui(ii.tag);
      return Object.keys(ii.attributes || []).forEach((function(ui) {
        ei.setAttribute(ui, ii.attributes[ui])
      })), (ii.children || []).forEach((function(ii) {
        ei.appendChild(Qe(ii, {
          ceFn: Ui
        }))
      })), ei
    }
    var ze = {
      replace: function(ii) {
        var ui = ii[0];
        if (ui.parentNode)
          if (ii[1].forEach((function(ii) {
              ui.parentNode.insertBefore(Qe(ii), ui)
            })), null === ui.getAttribute(Yu) && Au.keepOriginalSource) {
            var Ui = qi.createComment(function(ii) {
              var ui = " ".concat(ii.outerHTML, " ");
              return "".concat(ui, "Font Awesome fontawesome.com ")
            }(ui));
            ui.parentNode.replaceChild(Ui, ui)
          } else ui.remove()
      },
      nest: function(ii) {
        var ui = ii[0],
          Ui = ii[1];
        if (~pu(ui).indexOf(Au.replacementClass)) return ze.replace(ii);
        var ei = new RegExp("".concat(Au.cssPrefix, "-.*"));
        if (delete Ui[0].attributes.id, Ui[0].attributes.class) {
          var Ri = Ui[0].attributes.class.split(" ").reduce((function(ii, ui) {
            return ui === Au.replacementClass || ui.match(ei) ? ii.toSvg.push(ui) : ii.toNode.push(ui), ii
          }), {
            toNode: [],
            toSvg: []
          });
          Ui[0].attributes.class = Ri.toSvg.join(" "), 0 === Ri.toNode.length ? ui.removeAttribute("class") : ui.setAttribute("class", Ri.toNode.join(" "))
        }
        var Wi = Ui.map((function(ii) {
          return vU(ii)
        })).join("\n");
        ui.setAttribute(Yu, ""), ui.innerHTML = Wi
      }
    };

    function Ye(ii) {
      ii()
    }

    function de(ii, ui) {
      var Ui = "function" === typeof ui ? ui : Pe;
      if (0 === ii.length) Ui();
      else {
        var ei = Ye;
        "async" === Au.mutateApproach && (ei = Ti.requestAnimationFrame || Ye), ei((function() {
          var ui = !0 === Au.autoReplaceSvg ? ze.replace : ze[Au.autoReplaceSvg] || ze.replace,
            ei = Se("mutate");
          ii.map(ui), ei(), Ui()
        }))
      }
    }
    var se = !1;

    function Oe() {
      se = !0
    }

    function te() {
      se = !1
    }
    var Te = null;

    function qe(ii) {
      if (gi && Au.observeMutations) {
        var ui = ii.treeCallback,
          Ui = void 0 === ui ? Pe : ui,
          ei = ii.nodeCallback,
          Ri = void 0 === ei ? Pe : ei,
          Wi = ii.pseudoElementsCallback,
          mi = void 0 === Wi ? Pe : Wi,
          li = ii.observeMutationsRoot,
          Gi = void 0 === li ? qi : li;
        Te = new gi((function(ii) {
          if (!se) {
            var ui = HU();
            Bu(ii).forEach((function(ii) {
              if ("childList" === ii.type && ii.addedNodes.length > 0 && !De(ii.addedNodes[0]) && (Au.searchPseudoElements && mi(ii.target), Ui(ii.target)), "attributes" === ii.type && ii.target.parentNode && Au.searchPseudoElements && mi([ii.target], !0), "attributes" === ii.type && De(ii.target) && ~Ku.indexOf(ii.attributeName))
                if ("class" === ii.attributeName && function(ii) {
                    var ui = ii.getAttribute ? ii.getAttribute(su) : null,
                      Ui = ii.getAttribute ? ii.getAttribute(Ou) : null;
                    return ui && Ui
                  }(ii.target)) {
                  var ei = yU(pu(ii.target)),
                    Wi = ei.prefix,
                    li = ei.iconName;
                  ii.target.setAttribute(su, Wi || ui), li && ii.target.setAttribute(Ou, li)
                } else(Gi = ii.target) && Gi.classList && Gi.classList.contains && Gi.classList.contains(Au.replacementClass) && Ri(ii.target);
              var Gi
            }))
          }
        })), ki && Te.observe(Gi, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function he(ii) {
      var ui, Ui, ei = ii.getAttribute("data-prefix"),
        Ri = ii.getAttribute("data-icon"),
        Wi = void 0 !== ii.innerText ? ii.innerText.trim() : "",
        mi = yU(pu(ii));
      return mi.prefix || (mi.prefix = HU()), ei && Ri && (mi.prefix = ei, mi.iconName = Ri), mi.iconName && mi.prefix || (mi.prefix && Wi.length > 0 && (mi.iconName = (ui = mi.prefix, Ui = ii.innerText, (tU[ui] || {})[Ui] || jU(mi.prefix, DU(ii.innerText)))), !mi.iconName && Au.autoFetchSvg && ii.firstChild && ii.firstChild.nodeType === Node.TEXT_NODE && (mi.iconName = ii.firstChild.data)), mi
    }

    function ge(ii) {
      var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Ui = he(ii),
        ei = Ui.iconName,
        Ri = Ui.prefix,
        Wi = Ui.rest,
        mi = function(ii) {
          return Bu(ii.attributes).reduce((function(ii, ui) {
            return "class" !== ii.name && "style" !== ii.name && (ii[ui.name] = ui.value), ii
          }), {})
        }(ii),
        li = MU("parseNodeAttributes", {}, ii),
        Ii = ui.styleParser ? function(ii) {
          var ui = ii.getAttribute("style"),
            Ui = [];
          return ui && (Ui = ui.split(";").reduce((function(ii, ui) {
            var Ui = ui.split(":"),
              ei = Ui[0],
              Ri = Ui.slice(1);
            return ei && Ri.length > 0 && (ii[ei] = Ri.join(":").trim()), ii
          }), {})), Ui
        }(ii) : [];
      return Gi({
        iconName: ei,
        prefix: Ri,
        transform: Ju,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Wi,
          styles: Ii,
          attributes: mi
        }
      }, li)
    }
    var re = mU.styles;

    function ke(ii) {
      var ui = "nest" === Au.autoReplaceSvg ? ge(ii, {
        styleParser: !1
      }) : ge(ii);
      return ~ui.extra.classes.indexOf(Nu) ? JU("generateLayersText", ii, ui) : JU("generateSvgReplacementMutation", ii, ui)
    }

    function je(ii) {
      var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!ki) return Promise.resolve();
      var Ui = qi.documentElement.classList,
        ei = function(ii) {
          return Ui.add("".concat(tu, "-").concat(ii))
        },
        Ri = function(ii) {
          return Ui.remove("".concat(tu, "-").concat(ii))
        },
        Wi = Au.autoFetchSvg ? [].concat(vi(Uu), vi(Pu)) : Vi.concat(Object.keys(re));
      Wi.includes("fa") || Wi.push("fa");
      var mi = [".".concat(Nu, ":not([").concat(Yu, "])")].concat(Wi.map((function(ii) {
        return ".".concat(ii, ":not([").concat(Yu, "])")
      }))).join(", ");
      if (0 === mi.length) return Promise.resolve();
      var li = [];
      try {
        li = Bu(ii.querySelectorAll(mi))
      } catch (Si) {}
      if (!(li.length > 0)) return Promise.resolve();
      ei("pending"), Ri("complete");
      var Gi = Se("onTree"),
        Ii = li.reduce((function(ii, ui) {
          try {
            var Ui = ke(ui);
            Ui && ii.push(Ui)
          } catch (Si) {
            hu || "MissingIcon" === Si.name && console.error(Si)
          }
          return ii
        }), []);
      return new Promise((function(ii, Ui) {
        Promise.all(Ii).then((function(Ui) {
          de(Ui, (function() {
            ei("active"), ei("complete"), Ri("pending"), "function" === typeof ui && ui(), Gi(), ii()
          }))
        })).catch((function(ii) {
          Gi(), Ui(ii)
        }))
      }))
    }

    function ne(ii) {
      var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      ke(ii).then((function(ii) {
        ii && de([ii], ui)
      }))
    }
    var Ve = function(ii) {
        var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ui = ui.transform,
          ei = void 0 === Ui ? Ju : Ui,
          Ri = ui.symbol,
          Wi = void 0 !== Ri && Ri,
          mi = ui.mask,
          li = void 0 === mi ? null : mi,
          Ii = ui.maskId,
          vi = void 0 === Ii ? null : Ii,
          Si = ui.classes,
          Pi = void 0 === Si ? [] : Si,
          Di = ui.attributes,
          Zi = void 0 === Di ? {} : Di,
          Xi = ui.styles,
          Qi = void 0 === Xi ? {} : Xi;
        if (ii) {
          var zi = ii.prefix,
            Yi = ii.iconName,
            di = ii.icon;
          return ie(Gi({
            type: "icon"
          }, ii), (function() {
            return bU("beforeDOMElementCreation", {
              iconDefinition: ii,
              params: ui
            }), ue({
              icons: {
                main: Re(di),
                mask: li ? Re(li.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: zi,
              iconName: Yi,
              transform: Gi(Gi({}, Ju), ei),
              symbol: Wi,
              maskId: vi,
              extra: {
                attributes: Zi,
                styles: Qi,
                classes: Pi
              }
            })
          }))
        }
      },
      He = {
        mixout: function() {
          return {
            icon: (ii = Ve, function(ui) {
              var Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ei = (ui || {}).icon ? ui : wU(ui || {}),
                Ri = Ui.mask;
              return Ri && (Ri = (Ri || {}).icon ? Ri : wU(Ri || {})), ii(ei, Gi(Gi({}, Ui), {}, {
                mask: Ri
              }))
            })
          };
          var ii
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ii) {
              return ii.treeCallback = je, ii.nodeCallback = ne, ii
            }
          }
        },
        provides: function(ii) {
          ii.i2svg = function(ii) {
            var ui = ii.node,
              Ui = void 0 === ui ? qi : ui,
              ei = ii.callback;
            return je(Ui, void 0 === ei ? function() {} : ei)
          }, ii.generateSvgReplacementMutation = function(ii, ui) {
            var Ui = ui.iconName,
              ei = ui.prefix,
              Ri = ui.transform,
              Wi = ui.symbol,
              mi = ui.mask,
              li = ui.maskId,
              Gi = ui.extra;
            return new Promise((function(ui, vi) {
              Promise.all([me(Ui, ei), mi.iconName ? me(mi.iconName, mi.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(mi) {
                var vi = Ii(mi, 2),
                  Si = vi[0],
                  Pi = vi[1];
                ui([ii, ue({
                  icons: {
                    main: Si,
                    mask: Pi
                  },
                  prefix: ei,
                  iconName: Ui,
                  transform: Ri,
                  symbol: Wi,
                  maskId: li,
                  extra: Gi,
                  watchable: !0
                })])
              })).catch(vi)
            }))
          }, ii.generateAbstractIcon = function(ii) {
            var ui, Ui = ii.children,
              ei = ii.attributes,
              Ri = ii.main,
              Wi = ii.transform,
              mi = Cu(ii.styles);
            return mi.length > 0 && (ei.style = mi), iU(Wi) && (ui = JU("generateAbstractTransformGrouping", {
              main: Ri,
              transform: Wi,
              containerWidth: Ri.width,
              iconWidth: Ri.width
            })), Ui.push(ui || Ri.icon), {
              children: Ui,
              attributes: ei
            }
          }
        }
      },
      Ee = {
        mixout: function() {
          return {
            layer: function(ii) {
              var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ui = ui.classes,
                ei = void 0 === Ui ? [] : Ui;
              return ie({
                type: "layer"
              }, (function() {
                bU("beforeDOMElementCreation", {
                  assembler: ii,
                  params: ui
                });
                var Ui = [];
                return ii((function(ii) {
                  Array.isArray(ii) ? ii.map((function(ii) {
                    Ui = Ui.concat(ii.abstract)
                  })) : Ui = Ui.concat(ii.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Au.cssPrefix, "-layers")].concat(vi(ei)).join(" ")
                  },
                  children: Ui
                }]
              }))
            }
          }
        }
      },
      fe = {
        mixout: function() {
          return {
            counter: function(ii) {
              var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ui = ui.title,
                ei = void 0 === Ui ? null : Ui,
                Ri = ui.classes,
                Wi = void 0 === Ri ? [] : Ri,
                mi = ui.attributes,
                li = void 0 === mi ? {} : mi,
                Ii = ui.styles,
                Si = void 0 === Ii ? {} : Ii;
              return ie({
                type: "counter",
                content: ii
              }, (function() {
                return bU("beforeDOMElementCreation", {
                    content: ii,
                    params: ui
                  }),
                  function(ii) {
                    var ui = ii.content,
                      Ui = ii.extra,
                      ei = Gi(Gi({}, Ui.attributes), {}, {
                        class: Ui.classes.join(" ")
                      }),
                      Ri = Cu(Ui.styles);
                    Ri.length > 0 && (ei.style = Ri);
                    var Wi = [];
                    return Wi.push({
                      tag: "span",
                      attributes: ei,
                      children: [ui]
                    }), Wi
                  }({
                    content: ii.toString(),
                    title: ei,
                    extra: {
                      attributes: li,
                      styles: Si,
                      classes: ["".concat(Au.cssPrefix, "-layers-counter")].concat(vi(Wi))
                    }
                  })
              }))
            }
          }
        }
      },
      Ne = {
        mixout: function() {
          return {
            text: function(ii) {
              var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ui = ui.transform,
                ei = void 0 === Ui ? Ju : Ui,
                Ri = ui.classes,
                Wi = void 0 === Ri ? [] : Ri,
                mi = ui.attributes,
                li = void 0 === mi ? {} : mi,
                Ii = ui.styles,
                Si = void 0 === Ii ? {} : Ii;
              return ie({
                type: "text",
                content: ii
              }, (function() {
                return bU("beforeDOMElementCreation", {
                  content: ii,
                  params: ui
                }), Ue({
                  content: ii,
                  transform: Gi(Gi({}, Ju), ei),
                  extra: {
                    attributes: li,
                    styles: Si,
                    classes: ["".concat(Au.cssPrefix, "-layers-text")].concat(vi(Wi))
                  }
                })
              }))
            }
          }
        },
        provides: function(ii) {
          ii.generateLayersText = function(ii, ui) {
            var Ui = ui.transform,
              ei = ui.extra,
              Ri = null,
              Wi = null;
            if (ji) {
              var mi = parseInt(getComputedStyle(ii).fontSize, 10),
                li = ii.getBoundingClientRect();
              Ri = li.width / mi, Wi = li.height / mi
            }
            return Promise.resolve([ii, Ue({
              content: ii.innerHTML,
              width: Ri,
              height: Wi,
              transform: Ui,
              extra: ei,
              watchable: !0
            })])
          }
        }
      },
      ye = new RegExp('"', "ug"),
      Ke = [1105920, 1112319],
      ce = Gi(Gi(Gi(Gi({}, {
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
      oe = Object.keys(ce).reduce((function(ii, ui) {
        return ii[ui.toLowerCase()] = ce[ui], ii
      }), {}),
      Fe = Object.keys(oe).reduce((function(ii, ui) {
        var Ui = oe[ui];
        return ii[ui] = Ui[900] || vi(Object.entries(Ui))[0][1], ii
      }), {});

    function xe(ii, ui) {
      var Ui = "".concat("data-fa-pseudo-element-pending").concat(ui.replace(":", "-"));
      return new Promise((function(ei, Ri) {
        if (null !== ii.getAttribute(Ui)) return ei();
        var Wi = Bu(ii.children).filter((function(ii) {
            return ii.getAttribute(du) === ui
          }))[0],
          mi = Ti.getComputedStyle(ii, ui),
          li = mi.getPropertyValue("font-family"),
          Ii = li.match(yu),
          Si = mi.getPropertyValue("font-weight"),
          Pi = mi.getPropertyValue("content");
        if (Wi && !Ii) return ii.removeChild(Wi), ei();
        if (Ii && "none" !== Pi && "" !== Pi) {
          var Di = mi.getPropertyValue("content"),
            Zi = function(ii, ui) {
              var Ui = ii.replace(/^['"]|['"]$/g, "").toLowerCase(),
                ei = parseInt(ui),
                Ri = isNaN(ei) ? "normal" : ei;
              return (oe[Ui] || {})[Ri] || Fe[Ui]
            }(li, Si),
            Xi = function(ii) {
              return DU(vi(ii.replace(ye, ""))[0] || "")
            }(Di),
            Qi = Ii[0].startsWith("FontAwesome"),
            zi = function(ii) {
              var ui = ii.getPropertyValue("font-feature-settings").includes("ss01"),
                Ui = ii.getPropertyValue("content").replace(ye, ""),
                ei = Ui.codePointAt(0),
                Ri = ei >= Ke[0] && ei <= Ke[1],
                Wi = 2 === Ui.length && Ui[0] === Ui[1];
              return Ri || Wi || ui
            }(mi),
            Yi = jU(Zi, Xi),
            di = Yi;
          if (Qi) {
            var si = function(ii) {
              var ui = qU[ii],
                Ui = jU("fas", ii);
              return ui || (Ui ? {
                prefix: "fas",
                iconName: Ui
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Xi);
            si.iconName && si.prefix && (Yi = si.iconName, Zi = si.prefix)
          }
          if (!Yi || zi || Wi && Wi.getAttribute(su) === Zi && Wi.getAttribute(Ou) === di) ei();
          else {
            ii.setAttribute(Ui, di), Wi && ii.removeChild(Wi);
            var Oi = {
                iconName: null,
                prefix: null,
                transform: Ju,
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
              ti = Oi.extra;
            ti.attributes[du] = ui, me(Yi, Zi).then((function(Ri) {
              var Wi = ue(Gi(Gi({}, Oi), {}, {
                  icons: {
                    main: Ri,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Zi,
                  iconName: di,
                  extra: ti,
                  watchable: !0
                })),
                mi = qi.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === ui ? ii.insertBefore(mi, ii.firstChild) : ii.appendChild(mi), mi.outerHTML = Wi.map((function(ii) {
                return vU(ii)
              })).join("\n"), ii.removeAttribute(Ui), ei()
            })).catch(Ri)
          }
        } else ei()
      }))
    }

    function ae(ii) {
      return Promise.all([xe(ii, "::before"), xe(ii, "::after")])
    }

    function Ae(ii) {
      return ii.parentNode !== document.head && !~Tu.indexOf(ii.tagName.toUpperCase()) && !ii.getAttribute(du) && (!ii.parentNode || "svg" !== ii.parentNode.tagName)
    }
    var Me = function(ii) {
        return !!ii && qu.some((function(ui) {
          return ii.includes(ui)
        }))
      },
      be = function(ii) {
        if (!ii) return [];
        var ui = new Set,
          Ui = ii.split(/,(?![^()]*\))/).map((function(ii) {
            return ii.trim()
          }));
        Ui = Ui.flatMap((function(ii) {
          return ii.includes("(") ? ii : ii.split(",").map((function(ii) {
            return ii.trim()
          }))
        }));
        var ei, Ri = Wi(Ui);
        try {
          for (Ri.s(); !(ei = Ri.n()).done;) {
            var mi = ei.value;
            if (Me(mi)) {
              var li = qu.reduce((function(ii, ui) {
                return ii.replace(ui, "")
              }), mi);
              "" !== li && "*" !== li && ui.add(li)
            }
          }
        } catch (Gi) {
          Ri.e(Gi)
        } finally {
          Ri.f()
        }
        return ui
      };

    function Je(ii) {
      if (ki) {
        var ui;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) ui = ii;
        else if (Au.searchPseudoElementsFullScan) ui = ii.querySelectorAll("*");
        else {
          var Ui, ei = new Set,
            Ri = Wi(document.styleSheets);
          try {
            for (Ri.s(); !(Ui = Ri.n()).done;) {
              var mi = Ui.value;
              try {
                var li, Gi = Wi(mi.cssRules);
                try {
                  for (Gi.s(); !(li = Gi.n()).done;) {
                    var Ii, vi = li.value,
                      Si = Wi(be(vi.selectorText));
                    try {
                      for (Si.s(); !(Ii = Si.n()).done;) {
                        var Pi = Ii.value;
                        ei.add(Pi)
                      }
                    } catch (Zi) {
                      Si.e(Zi)
                    } finally {
                      Si.f()
                    }
                  }
                } catch (Zi) {
                  Gi.e(Zi)
                } finally {
                  Gi.f()
                }
              } catch (Xi) {
                Au.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(mi.href, " (").concat(Xi.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Zi) {
            Ri.e(Zi)
          } finally {
            Ri.f()
          }
          if (!ei.size) return;
          var Di = Array.from(ei).join(", ");
          try {
            ui = ii.querySelectorAll(Di)
          } catch (Qi) {}
        }
        return new Promise((function(ii, Ui) {
          var ei = Bu(ui).filter(Ae).map(ae),
            Ri = Se("searchPseudoElements");
          Oe(), Promise.all(ei).then((function() {
            Ri(), te(), ii()
          })).catch((function() {
            Ri(), te(), Ui()
          }))
        }))
      }
    }
    var we = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ii) {
              return ii.pseudoElementsCallback = Je, ii
            }
          }
        },
        provides: function(ii) {
          ii.pseudoElements2svg = function(ii) {
            var ui = ii.node,
              Ui = void 0 === ui ? qi : ui;
            Au.searchPseudoElements && Je(Ui)
          }
        }
      },
      Be = !1,
      pe = function(ii) {
        return ii.toLowerCase().split(" ").reduce((function(ii, ui) {
          var Ui = ui.toLowerCase().split("-"),
            ei = Ui[0],
            Ri = Ui.slice(1).join("-");
          if (ei && "h" === Ri) return ii.flipX = !0, ii;
          if (ei && "v" === Ri) return ii.flipY = !0, ii;
          if (Ri = parseFloat(Ri), isNaN(Ri)) return ii;
          switch (ei) {
            case "grow":
              ii.size = ii.size + Ri;
              break;
            case "shrink":
              ii.size = ii.size - Ri;
              break;
            case "left":
              ii.x = ii.x - Ri;
              break;
            case "right":
              ii.x = ii.x + Ri;
              break;
            case "up":
              ii.y = ii.y - Ri;
              break;
            case "down":
              ii.y = ii.y + Ri;
              break;
            case "rotate":
              ii.rotate = ii.rotate + Ri
          }
          return ii
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Le = {
        mixout: function() {
          return {
            parse: {
              transform: function(ii) {
                return pe(ii)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ii, ui) {
              var Ui = ui.getAttribute("data-fa-transform");
              return Ui && (ii.transform = pe(Ui)), ii
            }
          }
        },
        provides: function(ii) {
          ii.generateAbstractTransformGrouping = function(ii) {
            var ui = ii.main,
              Ui = ii.transform,
              ei = ii.containerWidth,
              Ri = ii.iconWidth,
              Wi = {
                transform: "translate(".concat(ei / 2, " 256)")
              },
              mi = "translate(".concat(32 * Ui.x, ", ").concat(32 * Ui.y, ") "),
              li = "scale(".concat(Ui.size / 16 * (Ui.flipX ? -1 : 1), ", ").concat(Ui.size / 16 * (Ui.flipY ? -1 : 1), ") "),
              Ii = "rotate(".concat(Ui.rotate, " 0 0)"),
              vi = {
                outer: Wi,
                inner: {
                  transform: "".concat(mi, " ").concat(li, " ").concat(Ii)
                },
                path: {
                  transform: "translate(".concat(Ri / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Gi({}, vi.outer),
              children: [{
                tag: "g",
                attributes: Gi({}, vi.inner),
                children: [{
                  tag: ui.icon.tag,
                  children: ui.icon.children,
                  attributes: Gi(Gi({}, ui.icon.attributes), vi.path)
                }]
              }]
            }
          }
        }
      },
      Ce = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function iR(ii) {
      var ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ii.attributes && (ii.attributes.fill || ui) && (ii.attributes.fill = "black"), ii
    }
    var uR = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ii, ui) {
              var Ui = ui.getAttribute("data-fa-mask"),
                ei = Ui ? yU(Ui.split(" ").map((function(ii) {
                  return ii.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return ei.prefix || (ei.prefix = HU()), ii.mask = ei, ii.maskId = ui.getAttribute("data-fa-mask-id"), ii
            }
          }
        },
        provides: function(ii) {
          ii.generateAbstractMask = function(ii) {
            var ui, Ui = ii.children,
              ei = ii.attributes,
              Ri = ii.main,
              Wi = ii.mask,
              mi = ii.maskId,
              li = ii.transform,
              Ii = Ri.width,
              vi = Ri.icon,
              Si = Wi.width,
              Pi = Wi.icon,
              Di = function(ii) {
                var ui = ii.transform,
                  Ui = ii.containerWidth,
                  ei = ii.iconWidth,
                  Ri = {
                    transform: "translate(".concat(Ui / 2, " 256)")
                  },
                  Wi = "translate(".concat(32 * ui.x, ", ").concat(32 * ui.y, ") "),
                  mi = "scale(".concat(ui.size / 16 * (ui.flipX ? -1 : 1), ", ").concat(ui.size / 16 * (ui.flipY ? -1 : 1), ") "),
                  li = "rotate(".concat(ui.rotate, " 0 0)");
                return {
                  outer: Ri,
                  inner: {
                    transform: "".concat(Wi, " ").concat(mi, " ").concat(li)
                  },
                  path: {
                    transform: "translate(".concat(ei / 2 * -1, " -256)")
                  }
                }
              }({
                transform: li,
                containerWidth: Si,
                iconWidth: Ii
              }),
              Zi = {
                tag: "rect",
                attributes: Gi(Gi({}, Ce), {}, {
                  fill: "white"
                })
              },
              Xi = vi.children ? {
                children: vi.children.map(iR)
              } : {},
              Qi = {
                tag: "g",
                attributes: Gi({}, Di.inner),
                children: [iR(Gi({
                  tag: vi.tag,
                  attributes: Gi(Gi({}, vi.attributes), Di.path)
                }, Xi))]
              },
              zi = {
                tag: "g",
                attributes: Gi({}, Di.outer),
                children: [Qi]
              },
              Yi = "mask-".concat(mi || wu()),
              di = "clip-".concat(mi || wu()),
              si = {
                tag: "mask",
                attributes: Gi(Gi({}, Ce), {}, {
                  id: Yi,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Zi, zi]
              },
              Oi = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: di
                  },
                  children: (ui = Pi, "g" === ui.tag ? ui.children : [ui])
                }, si]
              };
            return Ui.push(Oi, {
              tag: "rect",
              attributes: Gi({
                fill: "currentColor",
                "clip-path": "url(#".concat(di, ")"),
                mask: "url(#".concat(Yi, ")")
              }, Ce)
            }), {
              children: Ui,
              attributes: ei
            }
          }
        }
      },
      UR = {
        provides: function(ii) {
          var ui = !1;
          Ti.matchMedia && (ui = Ti.matchMedia("(prefers-reduced-motion: reduce)").matches), ii.missingIconAbstract = function() {
            var ii = [],
              Ui = {
                fill: "currentColor"
              },
              ei = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ii.push({
              tag: "path",
              attributes: Gi(Gi({}, Ui), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Ri = Gi(Gi({}, ei), {}, {
                attributeName: "opacity"
              }),
              Wi = {
                tag: "circle",
                attributes: Gi(Gi({}, Ui), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return ui || Wi.children.push({
              tag: "animate",
              attributes: Gi(Gi({}, ei), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Gi(Gi({}, Ri), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ii.push(Wi), ii.push({
              tag: "path",
              attributes: Gi(Gi({}, Ui), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: ui ? [] : [{
                tag: "animate",
                attributes: Gi(Gi({}, Ri), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), ui || ii.push({
              tag: "path",
              attributes: Gi(Gi({}, Ui), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Gi(Gi({}, Ri), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ii
            }
          }
        }
      };
    ! function(ii, ui) {
      var Ui = ui.mixoutsTo;
      FU = ii, xU = {}, Object.keys(aU).forEach((function(ii) {
        -1 === AU.indexOf(ii) && delete aU[ii]
      })), FU.forEach((function(ii) {
        var ui = ii.mixout ? ii.mixout() : {};
        if (Object.keys(ui).forEach((function(ii) {
            "function" === typeof ui[ii] && (Ui[ii] = ui[ii]), "object" === Pi(ui[ii]) && Object.keys(ui[ii]).forEach((function(ei) {
              Ui[ii] || (Ui[ii] = {}), Ui[ii][ei] = ui[ii][ei]
            }))
          })), ii.hooks) {
          var ei = ii.hooks();
          Object.keys(ei).forEach((function(ii) {
            xU[ii] || (xU[ii] = []), xU[ii].push(ei[ii])
          }))
        }
        ii.provides && ii.provides(aU)
      }))
    }([RU, He, Ee, fe, Ne, we, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Oe(), Be = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            qe(MU("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Te && Te.disconnect()
          },
          watch: function(ii) {
            var ui = ii.observeMutationsRoot;
            Be ? te() : qe(MU("mutationObserverCallbacks", {
              observeMutationsRoot: ui
            }))
          }
        }
      }
    }, Le, uR, UR, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ii, ui) {
            var Ui = ui.getAttribute("data-fa-symbol"),
              ei = null !== Ui && ("" === Ui || Ui);
            return ii.symbol = ei, ii
          }
        }
      }
    }], {
      mixoutsTo: LU
    });
    var eR = LU.noAuto,
      RR = LU.config,
      WR = LU.library,
      mR = LU.dom,
      lR = LU.parse,
      GR = LU.findIconDefinition,
      IR = LU.toHtml,
      vR = LU.icon,
      SR = LU.layer,
      PR = LU.text,
      DR = LU.counter
  },
  10842: ii => {
    ii.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);