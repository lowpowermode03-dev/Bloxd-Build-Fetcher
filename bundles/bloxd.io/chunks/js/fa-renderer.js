/*! For license information please see bh5xp.fa-renderer.4e820c6e.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10818: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      FontAwesomeIcon: () => Ot
    });
    var kt = Bt(10813),
      St = Bt(8271),
      Nt = Bt.n(St),
      gt = Bt(69);

    function Lt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Yt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != typeof tt || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != typeof kt) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == typeof rt ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Dt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function dt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Dt(Object(Bt), !0).forEach((function(rt) {
          Yt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Dt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function xt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || Mt(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Lt(tt)
      }(tt) || function(tt) {
        if ("undefined" != typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Mt(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ut(tt) {
      return Ut = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Ut(tt)
    }

    function Mt(tt, rt) {
      if (tt) {
        if ("string" == typeof tt) return Lt(tt, rt);
        var Bt = {}.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? Lt(tt, rt) : void 0
      }
    }
    var it;
    try {
      var Wt = Bt(10821);
      it = Wt.version
    } catch (Pt) {
      it = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function ft(tt) {
      var rt = tt.beat,
        Bt = tt.fade,
        kt = tt.beatFade,
        St = tt.bounce,
        Nt = tt.shake,
        gt = tt.flash,
        Lt = tt.spin,
        Dt = tt.spinPulse,
        dt = tt.spinReverse,
        nt = tt.pulse,
        Ut = tt.fixedWidth,
        Mt = tt.inverse,
        Wt = tt.border,
        ft = tt.listItem,
        Kt = tt.flip,
        Zt = tt.size,
        Xt = tt.rotation,
        Qt = tt.pull,
        wt = tt.swapOpacity,
        ht = tt.rotateBy,
        Ot = tt.widthAuto,
        jt = function(tt, rt) {
          for (var Bt = xt(tt.split("-"), 2), kt = Bt[0], St = Bt[1], Nt = xt(rt.split("-"), 2), gt = Nt[0], Lt = Nt[1], Yt = kt.split("."), Dt = gt.split("."), dt = 0; dt < Math.max(Yt.length, Dt.length); dt++) {
            var nt = Yt[dt] || "0",
              Ut = Dt[dt] || "0",
              Mt = parseInt(nt, 10),
              it = parseInt(Ut, 10);
            if (Mt !== it) return Mt > it
          }
          for (var Wt = 0; Wt < Math.max(Yt.length, Dt.length); Wt++) {
            var ft = Yt[Wt] || "0",
              Kt = Dt[Wt] || "0";
            if (ft !== Kt && ft.length !== Kt.length) return ft.length < Kt.length
          }
          return !(St && !Lt)
        }(it, "7.0.0"),
        Pt = Yt(Yt(Yt(Yt(Yt(Yt({
          "fa-beat": rt,
          "fa-fade": Bt,
          "fa-beat-fade": kt,
          "fa-bounce": St,
          "fa-shake": Nt,
          "fa-flash": gt,
          "fa-spin": Lt,
          "fa-spin-reverse": dt,
          "fa-spin-pulse": Dt,
          "fa-pulse": nt,
          "fa-fw": Ut,
          "fa-inverse": Mt,
          "fa-border": Wt,
          "fa-li": ft,
          "fa-flip": !0 === Kt,
          "fa-flip-horizontal": "horizontal" === Kt || "both" === Kt,
          "fa-flip-vertical": "vertical" === Kt || "both" === Kt
        }, "fa-".concat(Zt), "undefined" !== typeof Zt && null !== Zt), "fa-rotate-".concat(Xt), "undefined" !== typeof Xt && null !== Xt && 0 !== Xt), "fa-pull-".concat(Qt), "undefined" !== typeof Qt && null !== Qt), "fa-swap-opacity", wt), "fa-rotate-by", jt && ht), "fa-width-auto", jt && Ot);
      return Object.keys(Pt).map((function(tt) {
        return Pt[tt] ? tt : null
      })).filter((function(tt) {
        return tt
      }))
    }

    function Kt(tt) {
      return rt = tt, (rt -= 0) === rt ? tt : (tt = tt.replace(/[\-_\s]+(.)?/g, (function(tt, rt) {
        return rt ? rt.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + tt.substr(1);
      var rt
    }
    var Zt = ["style"];
    var Xt = !1;
    try {
      Xt = !0
    } catch (Pt) {}

    function Qt(tt) {
      return tt && "object" === Ut(tt) && tt.prefix && tt.iconName && tt.icon ? tt : kt.parse.icon ? kt.parse.icon(tt) : null === tt ? null : tt && "object" === Ut(tt) && tt.prefix && tt.iconName ? tt : Array.isArray(tt) && 2 === tt.length ? {
        prefix: tt[0],
        iconName: tt[1]
      } : "string" === typeof tt ? {
        prefix: "fas",
        iconName: tt
      } : void 0
    }

    function wt(tt, rt) {
      return Array.isArray(rt) && rt.length > 0 || !Array.isArray(rt) && rt ? Yt({}, tt, rt) : {}
    }
    var ht = {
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
      Ot = gt.forwardRef((function(tt, rt) {
        var Bt = dt(dt({}, ht), tt),
          St = Bt.icon,
          Nt = Bt.mask,
          gt = Bt.symbol,
          Lt = Bt.className,
          Yt = Bt.title,
          Dt = Bt.titleId,
          xt = Bt.maskId,
          Ut = Qt(St),
          Mt = wt("classes", [].concat(nt(ft(Bt)), nt((Lt || "").split(" ")))),
          it = wt("transform", "string" === typeof Bt.transform ? kt.parse.transform(Bt.transform) : Bt.transform),
          Wt = wt("mask", Qt(Nt)),
          Kt = (0, kt.icon)(Ut, dt(dt(dt(dt({}, Mt), it), Wt), {}, {
            symbol: gt,
            title: Yt,
            titleId: Dt,
            maskId: xt
          }));
        if (!Kt) return function() {
          var tt;
          !Xt && console && "function" === typeof console.error && (tt = console).error.apply(tt, arguments)
        }("Could not find icon", Ut), null;
        var Zt = Kt.abstract,
          Ot = {
            ref: rt
          };
        return Object.keys(Bt).forEach((function(tt) {
          ht.hasOwnProperty(tt) || (Ot[tt] = Bt[tt])
        })), jt(Zt[0], Ot)
      }));
    Ot.displayName = "FontAwesomeIcon", Ot.propTypes = {
      beat: Nt().bool,
      border: Nt().bool,
      beatFade: Nt().bool,
      bounce: Nt().bool,
      className: Nt().string,
      fade: Nt().bool,
      flash: Nt().bool,
      mask: Nt().oneOfType([Nt().object, Nt().array, Nt().string]),
      maskId: Nt().string,
      fixedWidth: Nt().bool,
      inverse: Nt().bool,
      flip: Nt().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Nt().oneOfType([Nt().object, Nt().array, Nt().string]),
      listItem: Nt().bool,
      pull: Nt().oneOf(["right", "left"]),
      pulse: Nt().bool,
      rotation: Nt().oneOf([0, 90, 180, 270]),
      rotateBy: Nt().bool,
      shake: Nt().bool,
      size: Nt().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Nt().bool,
      spinPulse: Nt().bool,
      spinReverse: Nt().bool,
      symbol: Nt().oneOfType([Nt().bool, Nt().string]),
      title: Nt().string,
      titleId: Nt().string,
      transform: Nt().oneOfType([Nt().string, Nt().object]),
      swapOpacity: Nt().bool,
      widthAuto: Nt().bool
    };
    var jt = function tt(rt, Bt) {
      var kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Bt) return Bt;
      var St = (Bt.children || []).map((function(Bt) {
          return tt(rt, Bt)
        })),
        Nt = Object.keys(Bt.attributes || {}).reduce((function(tt, rt) {
          var kt = Bt.attributes[rt];
          switch (rt) {
            case "class":
              tt.attrs.className = kt, delete Bt.attributes.class;
              break;
            case "style":
              tt.attrs.style = kt.split(";").map((function(tt) {
                return tt.trim()
              })).filter((function(tt) {
                return tt
              })).reduce((function(tt, rt) {
                var Bt, kt = rt.indexOf(":"),
                  St = Kt(rt.slice(0, kt)),
                  Nt = rt.slice(kt + 1).trim();
                return St.startsWith("webkit") ? tt[(Bt = St, Bt.charAt(0).toUpperCase() + Bt.slice(1))] = Nt : tt[St] = Nt, tt
              }), {});
              break;
            default:
              0 === rt.indexOf("aria-") || 0 === rt.indexOf("data-") ? tt.attrs[rt.toLowerCase()] = kt : tt.attrs[Kt(rt)] = kt
          }
          return tt
        }), {
          attrs: {}
        }),
        gt = kt.style,
        Lt = void 0 === gt ? {} : gt,
        Yt = function(tt, rt) {
          if (null == tt) return {};
          var Bt, kt, St = function(tt, rt) {
            if (null == tt) return {};
            var Bt = {};
            for (var kt in tt)
              if ({}.hasOwnProperty.call(tt, kt)) {
                if (-1 !== rt.indexOf(kt)) continue;
                Bt[kt] = tt[kt]
              } return Bt
          }(tt, rt);
          if (Object.getOwnPropertySymbols) {
            var Nt = Object.getOwnPropertySymbols(tt);
            for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], -1 === rt.indexOf(Bt) && {}.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
          }
          return St
        }(kt, Zt);
      return Nt.attrs.style = dt(dt({}, Nt.attrs.style), Lt), rt.apply(void 0, [Bt.tag, dt(dt({}, Nt.attrs), Yt)].concat(nt(St)))
    }.bind(null, gt.createElement)
  },
  8279: (tt, rt, Bt) => {
    var kt = Bt(8287);

    function St() {}

    function Nt() {}
    Nt.resetWarningCache = St, tt.exports = function() {
      function tt(tt, rt, Bt, St, Nt, gt) {
        if (gt !== kt) {
          var Lt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Lt.name = "Invariant Violation", Lt
        }
      }

      function rt() {
        return tt
      }
      tt.isRequired = tt;
      var Bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: rt,
        element: tt,
        elementType: tt,
        instanceOf: rt,
        node: tt,
        objectOf: rt,
        oneOf: rt,
        oneOfType: rt,
        shape: rt,
        exact: rt,
        checkPropTypes: Nt,
        resetWarningCache: St
      };
      return Bt.PropTypes = Bt, Bt
    }
  },
  8271: (tt, rt, Bt) => {
    tt.exports = Bt(8279)()
  },
  8287: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10813: (tt, rt, Bt) => {
    function kt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function St(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, xt(kt.key), kt)
      }
    }

    function Nt(tt, rt) {
      var Bt = "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
      if (!Bt) {
        if (Array.isArray(tt) || (Bt = Ut(tt)) || rt && tt && "number" == typeof tt.length) {
          Bt && (tt = Bt);
          var kt = 0,
            St = function() {};
          return {
            s: St,
            n: function() {
              return kt >= tt.length ? {
                done: !0
              } : {
                done: !1,
                value: tt[kt++]
              }
            },
            e: function(tt) {
              throw tt
            },
            f: St
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Nt, gt = !0,
        Lt = !1;
      return {
        s: function() {
          Bt = Bt.call(tt)
        },
        n: function() {
          var tt = Bt.next();
          return gt = tt.done, tt
        },
        e: function(tt) {
          Lt = !0, Nt = tt
        },
        f: function() {
          try {
            gt || null == Bt.return || Bt.return()
          } finally {
            if (Lt) throw Nt
          }
        }
      }
    }

    function gt(tt, rt, Bt) {
      return (rt = xt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Lt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Yt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Lt(Object(Bt), !0).forEach((function(rt) {
          gt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Lt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Dt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || Ut(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return kt(tt)
      }(tt) || function(tt) {
        if ("undefined" != typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Ut(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xt(tt) {
      var rt = function(tt, rt) {
        if ("object" != typeof tt || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != typeof kt) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == typeof rt ? rt : rt + ""
    }

    function nt(tt) {
      return nt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, nt(tt)
    }

    function Ut(tt, rt) {
      if (tt) {
        if ("string" == typeof tt) return kt(tt, rt);
        var Bt = {}.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? kt(tt, rt) : void 0
      }
    }
    Bt.r(rt), Bt.d(rt, {
      api: () => GB,
      config: () => SS,
      counter: () => US,
      dom: () => gS,
      findIconDefinition: () => YS,
      icon: () => dS,
      layer: () => xS,
      library: () => NS,
      noAuto: () => kS,
      parse: () => LS,
      text: () => nS,
      toHtml: () => DS
    });
    var Mt = function() {},
      it = {},
      Wt = {},
      ft = null,
      Kt = {
        mark: Mt,
        measure: Mt
      };
    try {
      "undefined" !== typeof window && (it = window), "undefined" !== typeof document && (Wt = document), "undefined" !== typeof MutationObserver && (ft = MutationObserver), "undefined" !== typeof performance && (Kt = performance)
    } catch (lt) {}
    var Zt, Xt, Qt = (it.navigator || {}).userAgent,
      wt = void 0 === Qt ? "" : Qt,
      ht = it,
      Ot = Wt,
      jt = ft,
      Pt = Kt,
      ct = (ht.document, !!Ot.documentElement && !!Ot.head && "function" === typeof Ot.addEventListener && "function" === typeof Ot.createElement),
      bt = ~wt.indexOf("MSIE") || ~wt.indexOf("Trident/"),
      mt = {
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
      yt = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Ft = "classic",
      pt = "duotone",
      st = "sharp",
      Ct = "sharp-duotone",
      Vt = "chisel",
      Tt = "etch",
      ut = "graphite",
      Jt = "jelly",
      At = "jelly-duo",
      qt = "jelly-fill",
      zt = "notdog",
      lt = "notdog-duo",
      ot = "slab",
      et = "slab-press",
      Ht = "thumbprint",
      vt = "utility",
      It = "utility-duo",
      Gt = "utility-fill",
      Rt = "whiteboard",
      Et = [Ft, pt, st, Ct, Vt, Tt, ut, Jt, At, qt, zt, lt, ot, et, Ht, vt, It, Gt, Rt],
      tr = (gt(gt(gt(gt(gt(gt(gt(gt(gt(gt(Zt = {}, Ft, "Classic"), pt, "Duotone"), st, "Sharp"), Ct, "Sharp Duotone"), Vt, "Chisel"), Tt, "Etch"), ut, "Graphite"), Jt, "Jelly"), At, "Jelly Duo"), qt, "Jelly Fill"), gt(gt(gt(gt(gt(gt(gt(gt(gt(Zt, zt, "Notdog"), lt, "Notdog Duo"), ot, "Slab"), et, "Slab Press"), Ht, "Thumbprint"), vt, "Utility"), It, "Utility Duo"), Gt, "Utility Fill"), Rt, "Whiteboard"), new Map([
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
      rr = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      Br = {
        fak: "kit",
        "fa-kit": "kit"
      },
      kr = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Sr = (gt(gt({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Nr = {
        "kit-duotone": "fakd"
      },
      gr = "duotone-group",
      Lr = "swap-opacity",
      Yr = "primary",
      Dr = "secondary",
      dr = (gt(gt(gt(gt(gt(gt(gt(gt(gt(gt(Xt = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), gt(gt(gt(gt(gt(gt(gt(gt(gt(Xt, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), gt(gt({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      xr = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      nr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Ur = nr.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Mr = [].concat(dt(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", gr, Lr, Yr, Dr]).concat(nr.map((function(tt) {
        return "".concat(tt, "x")
      }))).concat(Ur.map((function(tt) {
        return "w-".concat(tt)
      }))),
      ir = "___FONT_AWESOME___",
      Wr = "svg-inline--fa",
      fr = "data-fa-i2svg",
      Kr = "data-fa-pseudo-element",
      Zr = "data-prefix",
      Xr = "data-icon",
      Qr = "fontawesome-i2svg",
      wr = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      hr = ["::before", "::after", ":before", ":after"],
      Or = function() {
        try {
          return !0
        } catch (tt) {
          return !1
        }
      }();

    function jr(tt) {
      return new Proxy(tt, {
        get: function(tt, rt) {
          return rt in tt ? tt[rt] : tt[Ft]
        }
      })
    }
    var Pr = Yt({}, mt);
    Pr[Ft] = Yt(Yt(Yt(Yt({}, {
      "fa-duotone": "duotone"
    }), mt[Ft]), Br), kr);
    var cr = jr(Pr),
      br = Yt({}, {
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
    br[Ft] = Yt(Yt(Yt(Yt({}, {
      duotone: "fad"
    }), br[Ft]), Sr), Nr);
    var mr = jr(br),
      yr = Yt({}, dr);
    yr[Ft] = Yt(Yt({}, yr[Ft]), {
      fak: "fa-kit"
    });
    var Fr = jr(yr),
      pr = Yt({}, {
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
    pr[Ft] = Yt(Yt({}, pr[Ft]), {
      "fa-kit": "fak"
    });
    jr(pr);
    var ar = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      sr = "fa-layers-text",
      Cr = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Vr = (jr(Yt({}, {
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
      Tr = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      ur = [].concat(dt(["kit"]), dt(Mr)),
      Jr = ht.FontAwesomeConfig || {};
    if (Ot && "function" === typeof Ot.querySelector) {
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
      ].forEach((function(tt) {
        var rt = Dt(tt, 2),
          Bt = rt[0],
          kt = rt[1],
          St = function(tt) {
            return "" === tt || "false" !== tt && ("true" === tt || tt)
          }(function(tt) {
            var rt = Ot.querySelector("script[" + tt + "]");
            if (rt) return rt.getAttribute(tt)
          }(Bt));
        void 0 !== St && null !== St && (Jr[kt] = St)
      }))
    }
    var Ar = {
      styleDefault: "solid",
      familyDefault: Ft,
      cssPrefix: "fa",
      replacementClass: Wr,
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
    Jr.familyPrefix && (Jr.cssPrefix = Jr.familyPrefix);
    var qr = Yt(Yt({}, Ar), Jr);
    qr.autoReplaceSvg || (qr.observeMutations = !1);
    var zr = {};
    Object.keys(Ar).forEach((function(tt) {
      Object.defineProperty(zr, tt, {
        enumerable: !0,
        set: function(rt) {
          qr[tt] = rt, lr.forEach((function(tt) {
            return tt(zr)
          }))
        },
        get: function() {
          return qr[tt]
        }
      })
    })), Object.defineProperty(zr, "familyPrefix", {
      enumerable: !0,
      set: function(tt) {
        qr.cssPrefix = tt, lr.forEach((function(tt) {
          return tt(zr)
        }))
      },
      get: function() {
        return qr.cssPrefix
      }
    }), ht.FontAwesomeConfig = zr;
    var lr = [];
    var or = 16,
      er = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Hr() {
      for (var tt = 12, rt = ""; tt-- > 0;) rt += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return rt
    }

    function vr(tt) {
      for (var rt = [], Bt = (tt || []).length >>> 0; Bt--;) rt[Bt] = tt[Bt];
      return rt
    }

    function Ir(tt) {
      return tt.classList ? vr(tt.classList) : (tt.getAttribute("class") || "").split(" ").filter((function(tt) {
        return tt
      }))
    }

    function Gr(tt) {
      return "".concat(tt).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Rr(tt) {
      return Object.keys(tt || {}).reduce((function(rt, Bt) {
        return rt + "".concat(Bt, ": ").concat(tt[Bt].trim(), ";")
      }), "")
    }

    function Er(tt) {
      return tt.size !== er.size || tt.x !== er.x || tt.y !== er.y || tt.rotate !== er.rotate || tt.flipX || tt.flipY
    }

    function tB() {
      var tt = "fa",
        rt = Wr,
        Bt = zr.cssPrefix,
        kt = zr.replacementClass,
        St = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Bt !== tt || kt !== rt) {
        var Nt = new RegExp("\\.".concat(tt, "\\-"), "g"),
          gt = new RegExp("\\--".concat(tt, "\\-"), "g"),
          Lt = new RegExp("\\.".concat(rt), "g");
        St = St.replace(Nt, ".".concat(Bt, "-")).replace(gt, "--".concat(Bt, "-")).replace(Lt, ".".concat(kt))
      }
      return St
    }
    var rB = !1;

    function BB() {
      zr.autoAddCss && !rB && (! function(tt) {
        if (tt && ct) {
          var rt = Ot.createElement("style");
          rt.setAttribute("type", "text/css"), rt.innerHTML = tt;
          for (var Bt = Ot.head.childNodes, kt = null, St = Bt.length - 1; St > -1; St--) {
            var Nt = Bt[St],
              gt = (Nt.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(gt) > -1 && (kt = Nt)
          }
          Ot.head.insertBefore(rt, kt)
        }
      }(tB()), rB = !0)
    }
    var kB = {
        mixout: function() {
          return {
            dom: {
              css: tB,
              insertCss: BB
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              BB()
            },
            beforeI2svg: function() {
              BB()
            }
          }
        }
      },
      SB = ht || {};
    SB[ir] || (SB[ir] = {}), SB[ir].styles || (SB[ir].styles = {}), SB[ir].hooks || (SB[ir].hooks = {}), SB[ir].shims || (SB[ir].shims = []);
    var NB = SB[ir],
      gB = [],
      LB = function() {
        Ot.removeEventListener("DOMContentLoaded", LB), YB = 1, gB.map((function(tt) {
          return tt()
        }))
      },
      YB = !1;

    function DB(tt) {
      var rt = tt.tag,
        Bt = tt.attributes,
        kt = void 0 === Bt ? {} : Bt,
        St = tt.children,
        Nt = void 0 === St ? [] : St;
      return "string" === typeof tt ? Gr(tt) : "<".concat(rt, " ").concat(function(tt) {
        return Object.keys(tt || {}).reduce((function(rt, Bt) {
          return rt + "".concat(Bt, '="').concat(Gr(tt[Bt]), '" ')
        }), "").trim()
      }(kt), ">").concat(Nt.map(DB).join(""), "</").concat(rt, ">")
    }

    function dB(tt, rt, Bt) {
      if (tt && tt[rt] && tt[rt][Bt]) return {
        prefix: rt,
        iconName: Bt,
        icon: tt[rt][Bt]
      }
    }
    ct && ((YB = (Ot.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Ot.readyState)) || Ot.addEventListener("DOMContentLoaded", LB));
    var xB = function(tt, rt, Bt, kt) {
      var St, Nt, gt, Lt = Object.keys(tt),
        Yt = Lt.length,
        Dt = void 0 !== kt ? function(tt, rt) {
          return function(Bt, kt, St, Nt) {
            return tt.call(rt, Bt, kt, St, Nt)
          }
        }(rt, kt) : rt;
      for (void 0 === Bt ? (St = 1, gt = tt[Lt[0]]) : (St = 0, gt = Bt); St < Yt; St++) gt = Dt(gt, tt[Nt = Lt[St]], Nt, tt);
      return gt
    };

    function nB(tt) {
      return 1 !== dt(tt).length ? null : tt.codePointAt(0).toString(16)
    }

    function UB(tt) {
      return Object.keys(tt).reduce((function(rt, Bt) {
        var kt = tt[Bt];
        return !!kt.icon ? rt[kt.iconName] = kt.icon : rt[Bt] = kt, rt
      }), {})
    }

    function MB(tt, rt) {
      var Bt = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        kt = void 0 !== Bt && Bt,
        St = UB(rt);
      "function" !== typeof NB.hooks.addPack || kt ? NB.styles[tt] = Yt(Yt({}, NB.styles[tt] || {}), St) : NB.hooks.addPack(tt, UB(rt)), "fas" === tt && MB("fa", rt)
    }
    var iB = NB.styles,
      WB = NB.shims,
      fB = Object.keys(Fr),
      KB = fB.reduce((function(tt, rt) {
        return tt[rt] = Object.keys(Fr[rt]), tt
      }), {}),
      ZB = null,
      XB = {},
      QB = {},
      wB = {},
      hB = {},
      OB = {};

    function jB(tt, rt) {
      var Bt, kt = rt.split("-"),
        St = kt[0],
        Nt = kt.slice(1).join("-");
      return St !== tt || "" === Nt || (Bt = Nt, ~ur.indexOf(Bt)) ? null : Nt
    }
    var PB, cB = function() {
      var tt = function(tt) {
        return xB(iB, (function(rt, Bt, kt) {
          return rt[kt] = xB(Bt, tt, {}), rt
        }), {})
      };
      XB = tt((function(tt, rt, Bt) {
        (rt[3] && (tt[rt[3]] = Bt), rt[2]) && rt[2].filter((function(tt) {
          return "number" === typeof tt
        })).forEach((function(rt) {
          tt[rt.toString(16)] = Bt
        }));
        return tt
      })), QB = tt((function(tt, rt, Bt) {
        (tt[Bt] = Bt, rt[2]) && rt[2].filter((function(tt) {
          return "string" === typeof tt
        })).forEach((function(rt) {
          tt[rt] = Bt
        }));
        return tt
      })), OB = tt((function(tt, rt, Bt) {
        var kt = rt[2];
        return tt[Bt] = Bt, kt.forEach((function(rt) {
          tt[rt] = Bt
        })), tt
      }));
      var rt = "far" in iB || zr.autoFetchSvg,
        Bt = xB(WB, (function(tt, Bt) {
          var kt = Bt[0],
            St = Bt[1],
            Nt = Bt[2];
          return "far" !== St || rt || (St = "fas"), "string" === typeof kt && (tt.names[kt] = {
            prefix: St,
            iconName: Nt
          }), "number" === typeof kt && (tt.unicodes[kt.toString(16)] = {
            prefix: St,
            iconName: Nt
          }), tt
        }), {
          names: {},
          unicodes: {}
        });
      wB = Bt.names, hB = Bt.unicodes, ZB = pB(zr.styleDefault, {
        family: zr.familyDefault
      })
    };

    function bB(tt, rt) {
      return (XB[tt] || {})[rt]
    }

    function mB(tt, rt) {
      return (OB[tt] || {})[rt]
    }

    function yB(tt) {
      return wB[tt] || {
        prefix: null,
        iconName: null
      }
    }

    function FB() {
      return ZB
    }
    PB = function(tt) {
      ZB = pB(tt.styleDefault, {
        family: zr.familyDefault
      })
    }, lr.push(PB), cB();

    function pB(tt) {
      var rt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Bt = void 0 === rt ? Ft : rt,
        kt = cr[Bt][tt];
      if (Bt === pt && !tt) return "fad";
      var St = mr[Bt][tt] || mr[Bt][kt],
        Nt = tt in NB.styles ? tt : null;
      return St || Nt || null
    }

    function aB(tt) {
      return tt.sort().filter((function(tt, rt, Bt) {
        return Bt.indexOf(tt) === rt
      }))
    }
    var sB = xr.concat(rr);

    function CB(tt) {
      var rt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Bt = void 0 !== rt && rt,
        kt = null,
        St = aB(tt.filter((function(tt) {
          return sB.includes(tt)
        }))),
        Nt = aB(tt.filter((function(tt) {
          return !sB.includes(tt)
        }))),
        gt = Dt(St.filter((function(tt) {
          return kt = tt, !yt.includes(tt)
        })), 1)[0],
        Lt = void 0 === gt ? null : gt,
        dt = function(tt) {
          var rt = Ft,
            Bt = fB.reduce((function(tt, rt) {
              return tt[rt] = "".concat(zr.cssPrefix, "-").concat(rt), tt
            }), {});
          return Et.forEach((function(kt) {
            (tt.includes(Bt[kt]) || tt.some((function(tt) {
              return KB[kt].includes(tt)
            }))) && (rt = kt)
          })), rt
        }(St),
        xt = Yt(Yt({}, function(tt) {
          var rt = [],
            Bt = null;
          return tt.forEach((function(tt) {
            var kt = jB(zr.cssPrefix, tt);
            kt ? Bt = kt : tt && rt.push(tt)
          })), {
            iconName: Bt,
            rest: rt
          }
        }(Nt)), {}, {
          prefix: pB(Lt, {
            family: dt
          })
        });
      return Yt(Yt(Yt({}, xt), function(tt) {
        var rt = tt.values,
          Bt = tt.family,
          kt = tt.canonical,
          St = tt.givenPrefix,
          Nt = void 0 === St ? "" : St,
          gt = tt.styles,
          Lt = void 0 === gt ? {} : gt,
          Yt = tt.config,
          Dt = void 0 === Yt ? {} : Yt,
          dt = Bt === pt,
          xt = rt.includes("fa-duotone") || rt.includes("fad"),
          nt = "duotone" === Dt.familyDefault,
          Ut = "fad" === kt.prefix || "fa-duotone" === kt.prefix;
        !dt && (xt || nt || Ut) && (kt.prefix = "fad");
        (rt.includes("fa-brands") || rt.includes("fab")) && (kt.prefix = "fab");
        if (!kt.prefix && VB.includes(Bt)) {
          if (Object.keys(Lt).find((function(tt) {
              return TB.includes(tt)
            })) || Dt.autoFetchSvg) {
            var Mt = tr.get(Bt).defaultShortPrefixId;
            kt.prefix = Mt, kt.iconName = mB(kt.prefix, kt.iconName) || kt.iconName
          }
        }
        "fa" !== kt.prefix && "fa" !== Nt || (kt.prefix = FB() || "fas");
        return kt
      }({
        values: tt,
        family: dt,
        styles: iB,
        config: zr,
        canonical: xt,
        givenPrefix: kt
      })), function(tt, rt, Bt) {
        var kt = Bt.prefix,
          St = Bt.iconName;
        if (tt || !kt || !St) return {
          prefix: kt,
          iconName: St
        };
        var Nt = "fa" === rt ? yB(St) : {},
          gt = mB(kt, St);
        St = Nt.iconName || gt || St, "far" !== (kt = Nt.prefix || kt) || iB.far || !iB.fas || zr.autoFetchSvg || (kt = "fas");
        return {
          prefix: kt,
          iconName: St
        }
      }(Bt, kt, xt))
    }
    var VB = Et.filter((function(tt) {
        return tt !== Ft || tt !== pt
      })),
      TB = Object.keys(dr).filter((function(tt) {
        return tt !== Ft
      })).map((function(tt) {
        return Object.keys(dr[tt])
      })).flat();
    var uB = function() {
        return function(tt, rt, Bt) {
          return rt && St(tt.prototype, rt), Bt && St(tt, Bt), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), tt
        }((function tt() {
          ! function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, tt), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var tt = this, rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
            var St = Bt.reduce(this._pullDefinitions, {});
            Object.keys(St).forEach((function(rt) {
              tt.definitions[rt] = Yt(Yt({}, tt.definitions[rt] || {}), St[rt]), MB(rt, St[rt]);
              var Bt = Fr[Ft][rt];
              Bt && MB(Bt, St[rt]), cB()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(tt, rt) {
            var Bt = rt.prefix && rt.iconName && rt.icon ? {
              0: rt
            } : rt;
            return Object.keys(Bt).map((function(rt) {
              var kt = Bt[rt],
                St = kt.prefix,
                Nt = kt.iconName,
                gt = kt.icon,
                Lt = gt[2];
              tt[St] || (tt[St] = {}), Lt.length > 0 && Lt.forEach((function(rt) {
                "string" === typeof rt && (tt[St][rt] = gt)
              })), tt[St][Nt] = gt
            })), tt
          }
        }])
      }(),
      JB = [],
      AB = {},
      qB = {},
      zB = Object.keys(qB);

    function lB(tt, rt) {
      for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St];
      return (AB[tt] || []).forEach((function(tt) {
        rt = tt.apply(null, [rt].concat(kt))
      })), rt
    }

    function oB(tt) {
      for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
      (AB[tt] || []).forEach((function(tt) {
        tt.apply(null, Bt)
      }))
    }

    function eB() {
      var tt = arguments[0],
        rt = Array.prototype.slice.call(arguments, 1);
      return qB[tt] ? qB[tt].apply(null, rt) : void 0
    }

    function HB(tt) {
      "fa" === tt.prefix && (tt.prefix = "fas");
      var rt = tt.iconName,
        Bt = tt.prefix || FB();
      if (rt) return rt = mB(Bt, rt) || rt, dB(vB.definitions, Bt, rt) || dB(NB.styles, Bt, rt)
    }
    var vB = new uB,
      IB = {
        i2svg: function() {
          var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ct ? (oB("beforeI2svg", tt), eB("pseudoElements2svg", tt), eB("i2svg", tt)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var tt, rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Bt = rt.autoReplaceSvgRoot;
          !1 === zr.autoReplaceSvg && (zr.autoReplaceSvg = !0), zr.observeMutations = !0, tt = function() {
            RB({
              autoReplaceSvgRoot: Bt
            }), oB("watch", rt)
          }, ct && (YB ? setTimeout(tt, 0) : gB.push(tt))
        }
      },
      GB = {
        noAuto: function() {
          zr.autoReplaceSvg = !1, zr.observeMutations = !1, oB("noAuto")
        },
        config: zr,
        dom: IB,
        parse: {
          icon: function(tt) {
            if (null === tt) return null;
            if ("object" === nt(tt) && tt.prefix && tt.iconName) return {
              prefix: tt.prefix,
              iconName: mB(tt.prefix, tt.iconName) || tt.iconName
            };
            if (Array.isArray(tt) && 2 === tt.length) {
              var rt = 0 === tt[1].indexOf("fa-") ? tt[1].slice(3) : tt[1],
                Bt = pB(tt[0]);
              return {
                prefix: Bt,
                iconName: mB(Bt, rt) || rt
              }
            }
            if ("string" === typeof tt && (tt.indexOf("".concat(zr.cssPrefix, "-")) > -1 || tt.match(ar))) {
              var kt = CB(tt.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: kt.prefix || FB(),
                iconName: mB(kt.prefix, kt.iconName) || kt.iconName
              }
            }
            if ("string" === typeof tt) {
              var St = FB();
              return {
                prefix: St,
                iconName: mB(St, tt) || tt
              }
            }
          }
        },
        library: vB,
        findIconDefinition: HB,
        toHtml: DB
      },
      RB = function() {
        var tt = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          rt = void 0 === tt ? Ot : tt;
        (Object.keys(NB.styles).length > 0 || zr.autoFetchSvg) && ct && zr.autoReplaceSvg && GB.dom.i2svg({
          node: rt
        })
      };

    function EB(tt, rt) {
      return Object.defineProperty(tt, "abstract", {
        get: rt
      }), Object.defineProperty(tt, "html", {
        get: function() {
          return tt.abstract.map((function(tt) {
            return DB(tt)
          }))
        }
      }), Object.defineProperty(tt, "node", {
        get: function() {
          if (ct) {
            var rt = Ot.createElement("div");
            return rt.innerHTML = tt.html, rt.children
          }
        }
      }), tt
    }

    function tk(tt) {
      var rt = tt.icons,
        Bt = rt.main,
        kt = rt.mask,
        St = tt.prefix,
        Nt = tt.iconName,
        gt = tt.transform,
        Lt = tt.symbol,
        Dt = tt.maskId,
        dt = tt.extra,
        xt = tt.watchable,
        nt = void 0 !== xt && xt,
        Ut = kt.found ? kt : Bt,
        Mt = Ut.width,
        it = Ut.height,
        Wt = [zr.replacementClass, Nt ? "".concat(zr.cssPrefix, "-").concat(Nt) : ""].filter((function(tt) {
          return -1 === dt.classes.indexOf(tt)
        })).filter((function(tt) {
          return "" !== tt || !!tt
        })).concat(dt.classes).join(" "),
        ft = {
          children: [],
          attributes: Yt(Yt({}, dt.attributes), {}, {
            "data-prefix": St,
            "data-icon": Nt,
            class: Wt,
            role: dt.attributes.role || "img",
            viewBox: "0 0 ".concat(Mt, " ").concat(it)
          })
        };
      (function(tt) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(rt) {
          return rt in tt
        }))
      })(dt.attributes) || dt.attributes["aria-hidden"] || (ft.attributes["aria-hidden"] = "true"), nt && (ft.attributes[fr] = "");
      var Kt = Yt(Yt({}, ft), {}, {
          prefix: St,
          iconName: Nt,
          main: Bt,
          mask: kt,
          maskId: Dt,
          transform: gt,
          symbol: Lt,
          styles: Yt({}, dt.styles)
        }),
        Zt = kt.found && Bt.found ? eB("generateAbstractMask", Kt) || {
          children: [],
          attributes: {}
        } : eB("generateAbstractIcon", Kt) || {
          children: [],
          attributes: {}
        },
        Xt = Zt.children,
        Qt = Zt.attributes;
      return Kt.children = Xt, Kt.attributes = Qt, Lt ? function(tt) {
        var rt = tt.prefix,
          Bt = tt.iconName,
          kt = tt.children,
          St = tt.attributes,
          Nt = tt.symbol,
          gt = !0 === Nt ? "".concat(rt, "-").concat(zr.cssPrefix, "-").concat(Bt) : Nt;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Yt(Yt({}, St), {}, {
              id: gt
            }),
            children: kt
          }]
        }]
      }(Kt) : function(tt) {
        var rt = tt.children,
          Bt = tt.main,
          kt = tt.mask,
          St = tt.attributes,
          Nt = tt.styles,
          gt = tt.transform;
        if (Er(gt) && Bt.found && !kt.found) {
          var Lt = {
            x: Bt.width / Bt.height / 2,
            y: .5
          };
          St.style = Rr(Yt(Yt({}, Nt), {}, {
            "transform-origin": "".concat(Lt.x + gt.x / 16, "em ").concat(Lt.y + gt.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: St,
          children: rt
        }]
      }(Kt)
    }

    function rk(tt) {
      var rt = tt.content,
        Bt = tt.width,
        kt = tt.height,
        St = tt.transform,
        Nt = tt.extra,
        gt = tt.watchable,
        Lt = void 0 !== gt && gt,
        Dt = Yt(Yt({}, Nt.attributes), {}, {
          class: Nt.classes.join(" ")
        });
      Lt && (Dt[fr] = "");
      var dt = Yt({}, Nt.styles);
      Er(St) && (dt.transform = function(tt) {
        var rt = tt.transform,
          Bt = tt.width,
          kt = void 0 === Bt ? 16 : Bt,
          St = tt.height,
          Nt = void 0 === St ? 16 : St,
          gt = tt.startCentered,
          Lt = void 0 !== gt && gt,
          Yt = "";
        return Yt += Lt && bt ? "translate(".concat(rt.x / or - kt / 2, "em, ").concat(rt.y / or - Nt / 2, "em) ") : Lt ? "translate(calc(-50% + ".concat(rt.x / or, "em), calc(-50% + ").concat(rt.y / or, "em)) ") : "translate(".concat(rt.x / or, "em, ").concat(rt.y / or, "em) "), Yt += "scale(".concat(rt.size / or * (rt.flipX ? -1 : 1), ", ").concat(rt.size / or * (rt.flipY ? -1 : 1), ") "), Yt + "rotate(".concat(rt.rotate, "deg) ")
      }({
        transform: St,
        startCentered: !0,
        width: Bt,
        height: kt
      }), dt["-webkit-transform"] = dt.transform);
      var xt = Rr(dt);
      xt.length > 0 && (Dt.style = xt);
      var nt = [];
      return nt.push({
        tag: "span",
        attributes: Dt,
        children: [rt]
      }), nt
    }
    var Bk = NB.styles;

    function kk(tt) {
      var rt = tt[0],
        Bt = tt[1],
        kt = Dt(tt.slice(4), 1)[0];
      return {
        found: !0,
        width: rt,
        height: Bt,
        icon: Array.isArray(kt) ? {
          tag: "g",
          attributes: {
            class: "".concat(zr.cssPrefix, "-").concat(Tr.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(zr.cssPrefix, "-").concat(Tr.SECONDARY),
              fill: "currentColor",
              d: kt[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(zr.cssPrefix, "-").concat(Tr.PRIMARY),
              fill: "currentColor",
              d: kt[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: kt
          }
        }
      }
    }
    var Sk = {
      found: !1,
      width: 512,
      height: 512
    };

    function Nk(tt, rt) {
      var Bt = rt;
      return "fa" === rt && null !== zr.styleDefault && (rt = FB()), new Promise((function(kt, St) {
        if ("fa" === Bt) {
          var Nt = yB(tt) || {};
          tt = Nt.iconName || tt, rt = Nt.prefix || rt
        }
        if (tt && rt && Bk[rt] && Bk[rt][tt]) return kt(kk(Bk[rt][tt]));
        ! function(tt, rt) {
          Or || zr.showMissingIcons || !tt || console.error('Icon with name "'.concat(tt, '" and prefix "').concat(rt, '" is missing.'))
        }(tt, rt), kt(Yt(Yt({}, Sk), {}, {
          icon: zr.showMissingIcons && tt && eB("missingIconAbstract") || {}
        }))
      }))
    }
    var gk = function() {},
      Lk = zr.measurePerformance && Pt && Pt.mark && Pt.measure ? Pt : {
        mark: gk,
        measure: gk
      },
      Yk = 'FA "7.2.0"',
      Dk = function(tt) {
        Lk.mark("".concat(Yk, " ").concat(tt, " ends")), Lk.measure("".concat(Yk, " ").concat(tt), "".concat(Yk, " ").concat(tt, " begins"), "".concat(Yk, " ").concat(tt, " ends"))
      },
      dk = function(tt) {
        return Lk.mark("".concat(Yk, " ").concat(tt, " begins")),
          function() {
            return Dk(tt)
          }
      },
      xk = function() {};

    function nk(tt) {
      return "string" === typeof(tt.getAttribute ? tt.getAttribute(fr) : null)
    }

    function Uk(tt) {
      return Ot.createElementNS("http://www.w3.org/2000/svg", tt)
    }

    function Mk(tt) {
      return Ot.createElement(tt)
    }

    function ik(tt) {
      var rt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Bt = void 0 === rt ? "svg" === tt.tag ? Uk : Mk : rt;
      if ("string" === typeof tt) return Ot.createTextNode(tt);
      var kt = Bt(tt.tag);
      return Object.keys(tt.attributes || []).forEach((function(rt) {
        kt.setAttribute(rt, tt.attributes[rt])
      })), (tt.children || []).forEach((function(tt) {
        kt.appendChild(ik(tt, {
          ceFn: Bt
        }))
      })), kt
    }
    var Wk = {
      replace: function(tt) {
        var rt = tt[0];
        if (rt.parentNode)
          if (tt[1].forEach((function(tt) {
              rt.parentNode.insertBefore(ik(tt), rt)
            })), null === rt.getAttribute(fr) && zr.keepOriginalSource) {
            var Bt = Ot.createComment(function(tt) {
              var rt = " ".concat(tt.outerHTML, " ");
              return "".concat(rt, "Font Awesome fontawesome.com ")
            }(rt));
            rt.parentNode.replaceChild(Bt, rt)
          } else rt.remove()
      },
      nest: function(tt) {
        var rt = tt[0],
          Bt = tt[1];
        if (~Ir(rt).indexOf(zr.replacementClass)) return Wk.replace(tt);
        var kt = new RegExp("".concat(zr.cssPrefix, "-.*"));
        if (delete Bt[0].attributes.id, Bt[0].attributes.class) {
          var St = Bt[0].attributes.class.split(" ").reduce((function(tt, rt) {
            return rt === zr.replacementClass || rt.match(kt) ? tt.toSvg.push(rt) : tt.toNode.push(rt), tt
          }), {
            toNode: [],
            toSvg: []
          });
          Bt[0].attributes.class = St.toSvg.join(" "), 0 === St.toNode.length ? rt.removeAttribute("class") : rt.setAttribute("class", St.toNode.join(" "))
        }
        var Nt = Bt.map((function(tt) {
          return DB(tt)
        })).join("\n");
        rt.setAttribute(fr, ""), rt.innerHTML = Nt
      }
    };

    function fk(tt) {
      tt()
    }

    function Kk(tt, rt) {
      var Bt = "function" === typeof rt ? rt : xk;
      if (0 === tt.length) Bt();
      else {
        var kt = fk;
        "async" === zr.mutateApproach && (kt = ht.requestAnimationFrame || fk), kt((function() {
          var rt = !0 === zr.autoReplaceSvg ? Wk.replace : Wk[zr.autoReplaceSvg] || Wk.replace,
            kt = dk("mutate");
          tt.map(rt), kt(), Bt()
        }))
      }
    }
    var Zk = !1;

    function Xk() {
      Zk = !0
    }

    function Qk() {
      Zk = !1
    }
    var wk = null;

    function hk(tt) {
      if (jt && zr.observeMutations) {
        var rt = tt.treeCallback,
          Bt = void 0 === rt ? xk : rt,
          kt = tt.nodeCallback,
          St = void 0 === kt ? xk : kt,
          Nt = tt.pseudoElementsCallback,
          gt = void 0 === Nt ? xk : Nt,
          Lt = tt.observeMutationsRoot,
          Yt = void 0 === Lt ? Ot : Lt;
        wk = new jt((function(tt) {
          if (!Zk) {
            var rt = FB();
            vr(tt).forEach((function(tt) {
              if ("childList" === tt.type && tt.addedNodes.length > 0 && !nk(tt.addedNodes[0]) && (zr.searchPseudoElements && gt(tt.target), Bt(tt.target)), "attributes" === tt.type && tt.target.parentNode && zr.searchPseudoElements && gt([tt.target], !0), "attributes" === tt.type && nk(tt.target) && ~Vr.indexOf(tt.attributeName))
                if ("class" === tt.attributeName && function(tt) {
                    var rt = tt.getAttribute ? tt.getAttribute(Zr) : null,
                      Bt = tt.getAttribute ? tt.getAttribute(Xr) : null;
                    return rt && Bt
                  }(tt.target)) {
                  var kt = CB(Ir(tt.target)),
                    Nt = kt.prefix,
                    Lt = kt.iconName;
                  tt.target.setAttribute(Zr, Nt || rt), Lt && tt.target.setAttribute(Xr, Lt)
                } else(Yt = tt.target) && Yt.classList && Yt.classList.contains && Yt.classList.contains(zr.replacementClass) && St(tt.target);
              var Yt
            }))
          }
        })), ct && wk.observe(Yt, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Ok(tt) {
      var rt, Bt, kt = tt.getAttribute("data-prefix"),
        St = tt.getAttribute("data-icon"),
        Nt = void 0 !== tt.innerText ? tt.innerText.trim() : "",
        gt = CB(Ir(tt));
      return gt.prefix || (gt.prefix = FB()), kt && St && (gt.prefix = kt, gt.iconName = St), gt.iconName && gt.prefix || (gt.prefix && Nt.length > 0 && (gt.iconName = (rt = gt.prefix, Bt = tt.innerText, (QB[rt] || {})[Bt] || bB(gt.prefix, nB(tt.innerText)))), !gt.iconName && zr.autoFetchSvg && tt.firstChild && tt.firstChild.nodeType === Node.TEXT_NODE && (gt.iconName = tt.firstChild.data)), gt
    }

    function jk(tt) {
      var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Bt = Ok(tt),
        kt = Bt.iconName,
        St = Bt.prefix,
        Nt = Bt.rest,
        gt = function(tt) {
          return vr(tt.attributes).reduce((function(tt, rt) {
            return "class" !== tt.name && "style" !== tt.name && (tt[rt.name] = rt.value), tt
          }), {})
        }(tt),
        Lt = lB("parseNodeAttributes", {}, tt),
        Dt = rt.styleParser ? function(tt) {
          var rt = tt.getAttribute("style"),
            Bt = [];
          return rt && (Bt = rt.split(";").reduce((function(tt, rt) {
            var Bt = rt.split(":"),
              kt = Bt[0],
              St = Bt.slice(1);
            return kt && St.length > 0 && (tt[kt] = St.join(":").trim()), tt
          }), {})), Bt
        }(tt) : [];
      return Yt({
        iconName: kt,
        prefix: St,
        transform: er,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Nt,
          styles: Dt,
          attributes: gt
        }
      }, Lt)
    }
    var Pk = NB.styles;

    function ck(tt) {
      var rt = "nest" === zr.autoReplaceSvg ? jk(tt, {
        styleParser: !1
      }) : jk(tt);
      return ~rt.extra.classes.indexOf(sr) ? eB("generateLayersText", tt, rt) : eB("generateSvgReplacementMutation", tt, rt)
    }

    function bk(tt) {
      var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!ct) return Promise.resolve();
      var Bt = Ot.documentElement.classList,
        kt = function(tt) {
          return Bt.add("".concat(Qr, "-").concat(tt))
        },
        St = function(tt) {
          return Bt.remove("".concat(Qr, "-").concat(tt))
        },
        Nt = zr.autoFetchSvg ? [].concat(dt(rr), dt(xr)) : yt.concat(Object.keys(Pk));
      Nt.includes("fa") || Nt.push("fa");
      var gt = [".".concat(sr, ":not([").concat(fr, "])")].concat(Nt.map((function(tt) {
        return ".".concat(tt, ":not([").concat(fr, "])")
      }))).join(", ");
      if (0 === gt.length) return Promise.resolve();
      var Lt = [];
      try {
        Lt = vr(tt.querySelectorAll(gt))
      } catch (xt) {}
      if (!(Lt.length > 0)) return Promise.resolve();
      kt("pending"), St("complete");
      var Yt = dk("onTree"),
        Dt = Lt.reduce((function(tt, rt) {
          try {
            var Bt = ck(rt);
            Bt && tt.push(Bt)
          } catch (xt) {
            Or || "MissingIcon" === xt.name && console.error(xt)
          }
          return tt
        }), []);
      return new Promise((function(tt, Bt) {
        Promise.all(Dt).then((function(Bt) {
          Kk(Bt, (function() {
            kt("active"), kt("complete"), St("pending"), "function" === typeof rt && rt(), Yt(), tt()
          }))
        })).catch((function(tt) {
          Yt(), Bt(tt)
        }))
      }))
    }

    function mk(tt) {
      var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      ck(tt).then((function(tt) {
        tt && Kk([tt], rt)
      }))
    }
    var yk = function(tt) {
        var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bt = rt.transform,
          kt = void 0 === Bt ? er : Bt,
          St = rt.symbol,
          Nt = void 0 !== St && St,
          gt = rt.mask,
          Lt = void 0 === gt ? null : gt,
          Dt = rt.maskId,
          dt = void 0 === Dt ? null : Dt,
          xt = rt.classes,
          nt = void 0 === xt ? [] : xt,
          Ut = rt.attributes,
          Mt = void 0 === Ut ? {} : Ut,
          it = rt.styles,
          Wt = void 0 === it ? {} : it;
        if (tt) {
          var ft = tt.prefix,
            Kt = tt.iconName,
            Zt = tt.icon;
          return EB(Yt({
            type: "icon"
          }, tt), (function() {
            return oB("beforeDOMElementCreation", {
              iconDefinition: tt,
              params: rt
            }), tk({
              icons: {
                main: kk(Zt),
                mask: Lt ? kk(Lt.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: ft,
              iconName: Kt,
              transform: Yt(Yt({}, er), kt),
              symbol: Nt,
              maskId: dt,
              extra: {
                attributes: Mt,
                styles: Wt,
                classes: nt
              }
            })
          }))
        }
      },
      Fk = {
        mixout: function() {
          return {
            icon: (tt = yk, function(rt) {
              var Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                kt = (rt || {}).icon ? rt : HB(rt || {}),
                St = Bt.mask;
              return St && (St = (St || {}).icon ? St : HB(St || {})), tt(kt, Yt(Yt({}, Bt), {}, {
                mask: St
              }))
            })
          };
          var tt
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(tt) {
              return tt.treeCallback = bk, tt.nodeCallback = mk, tt
            }
          }
        },
        provides: function(tt) {
          tt.i2svg = function(tt) {
            var rt = tt.node,
              Bt = void 0 === rt ? Ot : rt,
              kt = tt.callback;
            return bk(Bt, void 0 === kt ? function() {} : kt)
          }, tt.generateSvgReplacementMutation = function(tt, rt) {
            var Bt = rt.iconName,
              kt = rt.prefix,
              St = rt.transform,
              Nt = rt.symbol,
              gt = rt.mask,
              Lt = rt.maskId,
              Yt = rt.extra;
            return new Promise((function(rt, dt) {
              Promise.all([Nk(Bt, kt), gt.iconName ? Nk(gt.iconName, gt.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(gt) {
                var dt = Dt(gt, 2),
                  xt = dt[0],
                  nt = dt[1];
                rt([tt, tk({
                  icons: {
                    main: xt,
                    mask: nt
                  },
                  prefix: kt,
                  iconName: Bt,
                  transform: St,
                  symbol: Nt,
                  maskId: Lt,
                  extra: Yt,
                  watchable: !0
                })])
              })).catch(dt)
            }))
          }, tt.generateAbstractIcon = function(tt) {
            var rt, Bt = tt.children,
              kt = tt.attributes,
              St = tt.main,
              Nt = tt.transform,
              gt = Rr(tt.styles);
            return gt.length > 0 && (kt.style = gt), Er(Nt) && (rt = eB("generateAbstractTransformGrouping", {
              main: St,
              transform: Nt,
              containerWidth: St.width,
              iconWidth: St.width
            })), Bt.push(rt || St.icon), {
              children: Bt,
              attributes: kt
            }
          }
        }
      },
      pk = {
        mixout: function() {
          return {
            layer: function(tt) {
              var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Bt = rt.classes,
                kt = void 0 === Bt ? [] : Bt;
              return EB({
                type: "layer"
              }, (function() {
                oB("beforeDOMElementCreation", {
                  assembler: tt,
                  params: rt
                });
                var Bt = [];
                return tt((function(tt) {
                  Array.isArray(tt) ? tt.map((function(tt) {
                    Bt = Bt.concat(tt.abstract)
                  })) : Bt = Bt.concat(tt.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(zr.cssPrefix, "-layers")].concat(dt(kt)).join(" ")
                  },
                  children: Bt
                }]
              }))
            }
          }
        }
      },
      ak = {
        mixout: function() {
          return {
            counter: function(tt) {
              var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Bt = rt.title,
                kt = void 0 === Bt ? null : Bt,
                St = rt.classes,
                Nt = void 0 === St ? [] : St,
                gt = rt.attributes,
                Lt = void 0 === gt ? {} : gt,
                Dt = rt.styles,
                xt = void 0 === Dt ? {} : Dt;
              return EB({
                type: "counter",
                content: tt
              }, (function() {
                return oB("beforeDOMElementCreation", {
                    content: tt,
                    params: rt
                  }),
                  function(tt) {
                    var rt = tt.content,
                      Bt = tt.extra,
                      kt = Yt(Yt({}, Bt.attributes), {}, {
                        class: Bt.classes.join(" ")
                      }),
                      St = Rr(Bt.styles);
                    St.length > 0 && (kt.style = St);
                    var Nt = [];
                    return Nt.push({
                      tag: "span",
                      attributes: kt,
                      children: [rt]
                    }), Nt
                  }({
                    content: tt.toString(),
                    title: kt,
                    extra: {
                      attributes: Lt,
                      styles: xt,
                      classes: ["".concat(zr.cssPrefix, "-layers-counter")].concat(dt(Nt))
                    }
                  })
              }))
            }
          }
        }
      },
      sk = {
        mixout: function() {
          return {
            text: function(tt) {
              var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Bt = rt.transform,
                kt = void 0 === Bt ? er : Bt,
                St = rt.classes,
                Nt = void 0 === St ? [] : St,
                gt = rt.attributes,
                Lt = void 0 === gt ? {} : gt,
                Dt = rt.styles,
                xt = void 0 === Dt ? {} : Dt;
              return EB({
                type: "text",
                content: tt
              }, (function() {
                return oB("beforeDOMElementCreation", {
                  content: tt,
                  params: rt
                }), rk({
                  content: tt,
                  transform: Yt(Yt({}, er), kt),
                  extra: {
                    attributes: Lt,
                    styles: xt,
                    classes: ["".concat(zr.cssPrefix, "-layers-text")].concat(dt(Nt))
                  }
                })
              }))
            }
          }
        },
        provides: function(tt) {
          tt.generateLayersText = function(tt, rt) {
            var Bt = rt.transform,
              kt = rt.extra,
              St = null,
              Nt = null;
            if (bt) {
              var gt = parseInt(getComputedStyle(tt).fontSize, 10),
                Lt = tt.getBoundingClientRect();
              St = Lt.width / gt, Nt = Lt.height / gt
            }
            return Promise.resolve([tt, rk({
              content: tt.innerHTML,
              width: St,
              height: Nt,
              transform: Bt,
              extra: kt,
              watchable: !0
            })])
          }
        }
      },
      Ck = new RegExp('"', "ug"),
      Vk = [1105920, 1112319],
      Tk = Yt(Yt(Yt(Yt({}, {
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
      uk = Object.keys(Tk).reduce((function(tt, rt) {
        return tt[rt.toLowerCase()] = Tk[rt], tt
      }), {}),
      Jk = Object.keys(uk).reduce((function(tt, rt) {
        var Bt = uk[rt];
        return tt[rt] = Bt[900] || dt(Object.entries(Bt))[0][1], tt
      }), {});

    function Ak(tt, rt) {
      var Bt = "".concat("data-fa-pseudo-element-pending").concat(rt.replace(":", "-"));
      return new Promise((function(kt, St) {
        if (null !== tt.getAttribute(Bt)) return kt();
        var Nt = vr(tt.children).filter((function(tt) {
            return tt.getAttribute(Kr) === rt
          }))[0],
          gt = ht.getComputedStyle(tt, rt),
          Lt = gt.getPropertyValue("font-family"),
          Dt = Lt.match(Cr),
          xt = gt.getPropertyValue("font-weight"),
          nt = gt.getPropertyValue("content");
        if (Nt && !Dt) return tt.removeChild(Nt), kt();
        if (Dt && "none" !== nt && "" !== nt) {
          var Ut = gt.getPropertyValue("content"),
            Mt = function(tt, rt) {
              var Bt = tt.replace(/^['"]|['"]$/g, "").toLowerCase(),
                kt = parseInt(rt),
                St = isNaN(kt) ? "normal" : kt;
              return (uk[Bt] || {})[St] || Jk[Bt]
            }(Lt, xt),
            it = function(tt) {
              return nB(dt(tt.replace(Ck, ""))[0] || "")
            }(Ut),
            Wt = Dt[0].startsWith("FontAwesome"),
            ft = function(tt) {
              var rt = tt.getPropertyValue("font-feature-settings").includes("ss01"),
                Bt = tt.getPropertyValue("content").replace(Ck, ""),
                kt = Bt.codePointAt(0),
                St = kt >= Vk[0] && kt <= Vk[1],
                Nt = 2 === Bt.length && Bt[0] === Bt[1];
              return St || Nt || rt
            }(gt),
            Kt = bB(Mt, it),
            Zt = Kt;
          if (Wt) {
            var Xt = function(tt) {
              var rt = hB[tt],
                Bt = bB("fas", tt);
              return rt || (Bt ? {
                prefix: "fas",
                iconName: Bt
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(it);
            Xt.iconName && Xt.prefix && (Kt = Xt.iconName, Mt = Xt.prefix)
          }
          if (!Kt || ft || Nt && Nt.getAttribute(Zr) === Mt && Nt.getAttribute(Xr) === Zt) kt();
          else {
            tt.setAttribute(Bt, Zt), Nt && tt.removeChild(Nt);
            var Qt = {
                iconName: null,
                prefix: null,
                transform: er,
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
              wt = Qt.extra;
            wt.attributes[Kr] = rt, Nk(Kt, Mt).then((function(St) {
              var Nt = tk(Yt(Yt({}, Qt), {}, {
                  icons: {
                    main: St,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Mt,
                  iconName: Zt,
                  extra: wt,
                  watchable: !0
                })),
                gt = Ot.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === rt ? tt.insertBefore(gt, tt.firstChild) : tt.appendChild(gt), gt.outerHTML = Nt.map((function(tt) {
                return DB(tt)
              })).join("\n"), tt.removeAttribute(Bt), kt()
            })).catch(St)
          }
        } else kt()
      }))
    }

    function qk(tt) {
      return Promise.all([Ak(tt, "::before"), Ak(tt, "::after")])
    }

    function zk(tt) {
      return tt.parentNode !== document.head && !~wr.indexOf(tt.tagName.toUpperCase()) && !tt.getAttribute(Kr) && (!tt.parentNode || "svg" !== tt.parentNode.tagName)
    }
    var lk = function(tt) {
        return !!tt && hr.some((function(rt) {
          return tt.includes(rt)
        }))
      },
      ek = function(tt) {
        if (!tt) return [];
        var rt = new Set,
          Bt = tt.split(/,(?![^()]*\))/).map((function(tt) {
            return tt.trim()
          }));
        Bt = Bt.flatMap((function(tt) {
          return tt.includes("(") ? tt : tt.split(",").map((function(tt) {
            return tt.trim()
          }))
        }));
        var kt, St = Nt(Bt);
        try {
          for (St.s(); !(kt = St.n()).done;) {
            var gt = kt.value;
            if (lk(gt)) {
              var Lt = hr.reduce((function(tt, rt) {
                return tt.replace(rt, "")
              }), gt);
              "" !== Lt && "*" !== Lt && rt.add(Lt)
            }
          }
        } catch (Yt) {
          St.e(Yt)
        } finally {
          St.f()
        }
        return rt
      };

    function Hk(tt) {
      if (ct) {
        var rt;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) rt = tt;
        else if (zr.searchPseudoElementsFullScan) rt = tt.querySelectorAll("*");
        else {
          var Bt, kt = new Set,
            St = Nt(document.styleSheets);
          try {
            for (St.s(); !(Bt = St.n()).done;) {
              var gt = Bt.value;
              try {
                var Lt, Yt = Nt(gt.cssRules);
                try {
                  for (Yt.s(); !(Lt = Yt.n()).done;) {
                    var Dt, dt = Lt.value,
                      xt = Nt(ek(dt.selectorText));
                    try {
                      for (xt.s(); !(Dt = xt.n()).done;) {
                        var nt = Dt.value;
                        kt.add(nt)
                      }
                    } catch (Mt) {
                      xt.e(Mt)
                    } finally {
                      xt.f()
                    }
                  }
                } catch (Mt) {
                  Yt.e(Mt)
                } finally {
                  Yt.f()
                }
              } catch (it) {
                zr.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(gt.href, " (").concat(it.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Mt) {
            St.e(Mt)
          } finally {
            St.f()
          }
          if (!kt.size) return;
          var Ut = Array.from(kt).join(", ");
          try {
            rt = tt.querySelectorAll(Ut)
          } catch (Wt) {}
        }
        return new Promise((function(tt, Bt) {
          var kt = vr(rt).filter(zk).map(qk),
            St = dk("searchPseudoElements");
          Xk(), Promise.all(kt).then((function() {
            St(), Qk(), tt()
          })).catch((function() {
            St(), Qk(), Bt()
          }))
        }))
      }
    }
    var vk = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(tt) {
              return tt.pseudoElementsCallback = Hk, tt
            }
          }
        },
        provides: function(tt) {
          tt.pseudoElements2svg = function(tt) {
            var rt = tt.node,
              Bt = void 0 === rt ? Ot : rt;
            zr.searchPseudoElements && Hk(Bt)
          }
        }
      },
      Ik = !1,
      Gk = function(tt) {
        return tt.toLowerCase().split(" ").reduce((function(tt, rt) {
          var Bt = rt.toLowerCase().split("-"),
            kt = Bt[0],
            St = Bt.slice(1).join("-");
          if (kt && "h" === St) return tt.flipX = !0, tt;
          if (kt && "v" === St) return tt.flipY = !0, tt;
          if (St = parseFloat(St), isNaN(St)) return tt;
          switch (kt) {
            case "grow":
              tt.size = tt.size + St;
              break;
            case "shrink":
              tt.size = tt.size - St;
              break;
            case "left":
              tt.x = tt.x - St;
              break;
            case "right":
              tt.x = tt.x + St;
              break;
            case "up":
              tt.y = tt.y - St;
              break;
            case "down":
              tt.y = tt.y + St;
              break;
            case "rotate":
              tt.rotate = tt.rotate + St
          }
          return tt
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Rk = {
        mixout: function() {
          return {
            parse: {
              transform: function(tt) {
                return Gk(tt)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(tt, rt) {
              var Bt = rt.getAttribute("data-fa-transform");
              return Bt && (tt.transform = Gk(Bt)), tt
            }
          }
        },
        provides: function(tt) {
          tt.generateAbstractTransformGrouping = function(tt) {
            var rt = tt.main,
              Bt = tt.transform,
              kt = tt.containerWidth,
              St = tt.iconWidth,
              Nt = {
                transform: "translate(".concat(kt / 2, " 256)")
              },
              gt = "translate(".concat(32 * Bt.x, ", ").concat(32 * Bt.y, ") "),
              Lt = "scale(".concat(Bt.size / 16 * (Bt.flipX ? -1 : 1), ", ").concat(Bt.size / 16 * (Bt.flipY ? -1 : 1), ") "),
              Dt = "rotate(".concat(Bt.rotate, " 0 0)"),
              dt = {
                outer: Nt,
                inner: {
                  transform: "".concat(gt, " ").concat(Lt, " ").concat(Dt)
                },
                path: {
                  transform: "translate(".concat(St / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Yt({}, dt.outer),
              children: [{
                tag: "g",
                attributes: Yt({}, dt.inner),
                children: [{
                  tag: rt.icon.tag,
                  children: rt.icon.children,
                  attributes: Yt(Yt({}, rt.icon.attributes), dt.path)
                }]
              }]
            }
          }
        }
      },
      Ek = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function tS(tt) {
      var rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return tt.attributes && (tt.attributes.fill || rt) && (tt.attributes.fill = "black"), tt
    }
    var rS = {
        hooks: function() {
          return {
            parseNodeAttributes: function(tt, rt) {
              var Bt = rt.getAttribute("data-fa-mask"),
                kt = Bt ? CB(Bt.split(" ").map((function(tt) {
                  return tt.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return kt.prefix || (kt.prefix = FB()), tt.mask = kt, tt.maskId = rt.getAttribute("data-fa-mask-id"), tt
            }
          }
        },
        provides: function(tt) {
          tt.generateAbstractMask = function(tt) {
            var rt, Bt = tt.children,
              kt = tt.attributes,
              St = tt.main,
              Nt = tt.mask,
              gt = tt.maskId,
              Lt = tt.transform,
              Dt = St.width,
              dt = St.icon,
              xt = Nt.width,
              nt = Nt.icon,
              Ut = function(tt) {
                var rt = tt.transform,
                  Bt = tt.containerWidth,
                  kt = tt.iconWidth,
                  St = {
                    transform: "translate(".concat(Bt / 2, " 256)")
                  },
                  Nt = "translate(".concat(32 * rt.x, ", ").concat(32 * rt.y, ") "),
                  gt = "scale(".concat(rt.size / 16 * (rt.flipX ? -1 : 1), ", ").concat(rt.size / 16 * (rt.flipY ? -1 : 1), ") "),
                  Lt = "rotate(".concat(rt.rotate, " 0 0)");
                return {
                  outer: St,
                  inner: {
                    transform: "".concat(Nt, " ").concat(gt, " ").concat(Lt)
                  },
                  path: {
                    transform: "translate(".concat(kt / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Lt,
                containerWidth: xt,
                iconWidth: Dt
              }),
              Mt = {
                tag: "rect",
                attributes: Yt(Yt({}, Ek), {}, {
                  fill: "white"
                })
              },
              it = dt.children ? {
                children: dt.children.map(tS)
              } : {},
              Wt = {
                tag: "g",
                attributes: Yt({}, Ut.inner),
                children: [tS(Yt({
                  tag: dt.tag,
                  attributes: Yt(Yt({}, dt.attributes), Ut.path)
                }, it))]
              },
              ft = {
                tag: "g",
                attributes: Yt({}, Ut.outer),
                children: [Wt]
              },
              Kt = "mask-".concat(gt || Hr()),
              Zt = "clip-".concat(gt || Hr()),
              Xt = {
                tag: "mask",
                attributes: Yt(Yt({}, Ek), {}, {
                  id: Kt,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Mt, ft]
              },
              Qt = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Zt
                  },
                  children: (rt = nt, "g" === rt.tag ? rt.children : [rt])
                }, Xt]
              };
            return Bt.push(Qt, {
              tag: "rect",
              attributes: Yt({
                fill: "currentColor",
                "clip-path": "url(#".concat(Zt, ")"),
                mask: "url(#".concat(Kt, ")")
              }, Ek)
            }), {
              children: Bt,
              attributes: kt
            }
          }
        }
      },
      BS = {
        provides: function(tt) {
          var rt = !1;
          ht.matchMedia && (rt = ht.matchMedia("(prefers-reduced-motion: reduce)").matches), tt.missingIconAbstract = function() {
            var tt = [],
              Bt = {
                fill: "currentColor"
              },
              kt = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            tt.push({
              tag: "path",
              attributes: Yt(Yt({}, Bt), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var St = Yt(Yt({}, kt), {}, {
                attributeName: "opacity"
              }),
              Nt = {
                tag: "circle",
                attributes: Yt(Yt({}, Bt), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return rt || Nt.children.push({
              tag: "animate",
              attributes: Yt(Yt({}, kt), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Yt(Yt({}, St), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), tt.push(Nt), tt.push({
              tag: "path",
              attributes: Yt(Yt({}, Bt), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: rt ? [] : [{
                tag: "animate",
                attributes: Yt(Yt({}, St), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), rt || tt.push({
              tag: "path",
              attributes: Yt(Yt({}, Bt), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Yt(Yt({}, St), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: tt
            }
          }
        }
      };
    ! function(tt, rt) {
      var Bt = rt.mixoutsTo;
      JB = tt, AB = {}, Object.keys(qB).forEach((function(tt) {
        -1 === zB.indexOf(tt) && delete qB[tt]
      })), JB.forEach((function(tt) {
        var rt = tt.mixout ? tt.mixout() : {};
        if (Object.keys(rt).forEach((function(tt) {
            "function" === typeof rt[tt] && (Bt[tt] = rt[tt]), "object" === nt(rt[tt]) && Object.keys(rt[tt]).forEach((function(kt) {
              Bt[tt] || (Bt[tt] = {}), Bt[tt][kt] = rt[tt][kt]
            }))
          })), tt.hooks) {
          var kt = tt.hooks();
          Object.keys(kt).forEach((function(tt) {
            AB[tt] || (AB[tt] = []), AB[tt].push(kt[tt])
          }))
        }
        tt.provides && tt.provides(qB)
      }))
    }([kB, Fk, pk, ak, sk, vk, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Xk(), Ik = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            hk(lB("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            wk && wk.disconnect()
          },
          watch: function(tt) {
            var rt = tt.observeMutationsRoot;
            Ik ? Qk() : hk(lB("mutationObserverCallbacks", {
              observeMutationsRoot: rt
            }))
          }
        }
      }
    }, Rk, rS, BS, {
      hooks: function() {
        return {
          parseNodeAttributes: function(tt, rt) {
            var Bt = rt.getAttribute("data-fa-symbol"),
              kt = null !== Bt && ("" === Bt || Bt);
            return tt.symbol = kt, tt
          }
        }
      }
    }], {
      mixoutsTo: GB
    });
    var kS = GB.noAuto,
      SS = GB.config,
      NS = GB.library,
      gS = GB.dom,
      LS = GB.parse,
      YS = GB.findIconDefinition,
      DS = GB.toHtml,
      dS = GB.icon,
      xS = GB.layer,
      nS = GB.text,
      US = GB.counter
  },
  10821: tt => {
    tt.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);