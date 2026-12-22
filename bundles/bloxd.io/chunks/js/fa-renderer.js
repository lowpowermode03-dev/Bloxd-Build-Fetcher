/*! For license information please see n07lhx.fa-renderer.18e88599.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  10560: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      FontAwesomeIcon: () => Lk
    });
    var Qk = Gk(10553),
      hk = Gk(7997),
      ck = Gk.n(hk),
      xk = Gk(68);

    function Hk(kk, mk) {
      (null == mk || mk > kk.length) && (mk = kk.length);
      for (var Gk = 0, Qk = Array(mk); Gk < mk; Gk++) Qk[Gk] = kk[Gk];
      return Qk
    }

    function Jk(kk, mk, Gk) {
      return (mk = function(kk) {
        var mk = function(kk, mk) {
          if ("object" != typeof kk || !kk) return kk;
          var Gk = kk[Symbol.toPrimitive];
          if (void 0 !== Gk) {
            var Qk = Gk.call(kk, mk || "default");
            if ("object" != typeof Qk) return Qk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === mk ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == typeof mk ? mk : mk + ""
      }(mk)) in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function dk(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function Zk(kk) {
      for (var mk = 1; mk < arguments.length; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? dk(Object(Gk), !0).forEach((function(mk) {
          Jk(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : dk(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }

    function jk(kk, mk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, mk) {
        var Gk = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Gk) {
          var Qk, hk, ck, xk, Hk = [],
            Jk = !0,
            dk = !1;
          try {
            if (ck = (Gk = Gk.call(kk)).next, 0 === mk) {
              if (Object(Gk) !== Gk) return;
              Jk = !1
            } else
              for (; !(Jk = (Qk = ck.call(Gk)).done) && (Hk.push(Qk.value), Hk.length !== mk); Jk = !0);
          } catch (kk) {
            dk = !0, hk = kk
          } finally {
            try {
              if (!Jk && null != Gk.return && (xk = Gk.return(), Object(xk) !== xk)) return
            } finally {
              if (dk) throw hk
            }
          }
          return Hk
        }
      }(kk, mk) || ek(kk, mk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Hk(kk)
      }(kk) || function(kk) {
        if ("undefined" != typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || ek(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nk(kk) {
      return nk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, nk(kk)
    }

    function ek(kk, mk) {
      if (kk) {
        if ("string" == typeof kk) return Hk(kk, mk);
        var Gk = {}.toString.call(kk).slice(8, -1);
        return "Object" === Gk && kk.constructor && (Gk = kk.constructor.name), "Map" === Gk || "Set" === Gk ? Array.from(kk) : "Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk) ? Hk(kk, mk) : void 0
      }
    }
    var Xk;
    try {
      var Uk = Gk(10567);
      Xk = Uk.version
    } catch (Ik) {
      Xk = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function gk(kk) {
      var mk = kk.beat,
        Gk = kk.fade,
        Qk = kk.beatFade,
        hk = kk.bounce,
        ck = kk.shake,
        xk = kk.flash,
        Hk = kk.spin,
        dk = kk.spinPulse,
        Zk = kk.spinReverse,
        Mk = kk.pulse,
        nk = kk.fixedWidth,
        ek = kk.inverse,
        Uk = kk.border,
        gk = kk.listItem,
        lk = kk.flip,
        pk = kk.size,
        qk = kk.rotation,
        Ck = kk.pull,
        Rk = kk.swapOpacity,
        Pk = kk.rotateBy,
        Lk = kk.widthAuto,
        ik = function(kk, mk) {
          for (var Gk = jk(kk.split("-"), 2), Qk = Gk[0], hk = Gk[1], ck = jk(mk.split("-"), 2), xk = ck[0], Hk = ck[1], Jk = Qk.split("."), dk = xk.split("."), Zk = 0; Zk < Math.max(Jk.length, dk.length); Zk++) {
            var Mk = Jk[Zk] || "0",
              nk = dk[Zk] || "0",
              ek = parseInt(Mk, 10),
              Xk = parseInt(nk, 10);
            if (ek !== Xk) return ek > Xk
          }
          for (var Uk = 0; Uk < Math.max(Jk.length, dk.length); Uk++) {
            var gk = Jk[Uk] || "0",
              lk = dk[Uk] || "0";
            if (gk !== lk && gk.length !== lk.length) return gk.length < lk.length
          }
          return !(hk && !Hk)
        }(Xk, "7.0.0"),
        Ik = Jk(Jk(Jk(Jk(Jk(Jk({
          "fa-beat": mk,
          "fa-fade": Gk,
          "fa-beat-fade": Qk,
          "fa-bounce": hk,
          "fa-shake": ck,
          "fa-flash": xk,
          "fa-spin": Hk,
          "fa-spin-reverse": Zk,
          "fa-spin-pulse": dk,
          "fa-pulse": Mk,
          "fa-fw": nk,
          "fa-inverse": ek,
          "fa-border": Uk,
          "fa-li": gk,
          "fa-flip": !0 === lk,
          "fa-flip-horizontal": "horizontal" === lk || "both" === lk,
          "fa-flip-vertical": "vertical" === lk || "both" === lk
        }, "fa-".concat(pk), "undefined" !== typeof pk && null !== pk), "fa-rotate-".concat(qk), "undefined" !== typeof qk && null !== qk && 0 !== qk), "fa-pull-".concat(Ck), "undefined" !== typeof Ck && null !== Ck), "fa-swap-opacity", Rk), "fa-rotate-by", ik && Pk), "fa-width-auto", ik && Lk);
      return Object.keys(Ik).map((function(kk) {
        return Ik[kk] ? kk : null
      })).filter((function(kk) {
        return kk
      }))
    }

    function lk(kk) {
      return mk = kk, (mk -= 0) === mk ? kk : (kk = kk.replace(/[\-_\s]+(.)?/g, (function(kk, mk) {
        return mk ? mk.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + kk.substr(1);
      var mk
    }
    var pk = ["style"];
    var qk = !1;
    try {
      qk = !0
    } catch (Ik) {}

    function Ck(kk) {
      return kk && "object" === nk(kk) && kk.prefix && kk.iconName && kk.icon ? kk : Qk.parse.icon ? Qk.parse.icon(kk) : null === kk ? null : kk && "object" === nk(kk) && kk.prefix && kk.iconName ? kk : Array.isArray(kk) && 2 === kk.length ? {
        prefix: kk[0],
        iconName: kk[1]
      } : "string" === typeof kk ? {
        prefix: "fas",
        iconName: kk
      } : void 0
    }

    function Rk(kk, mk) {
      return Array.isArray(mk) && mk.length > 0 || !Array.isArray(mk) && mk ? Jk({}, kk, mk) : {}
    }
    var Pk = {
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
      Lk = xk.forwardRef((function(kk, mk) {
        var Gk = Zk(Zk({}, Pk), kk),
          hk = Gk.icon,
          ck = Gk.mask,
          xk = Gk.symbol,
          Hk = Gk.className,
          Jk = Gk.title,
          dk = Gk.titleId,
          jk = Gk.maskId,
          nk = Ck(hk),
          ek = Rk("classes", [].concat(Mk(gk(Gk)), Mk((Hk || "").split(" ")))),
          Xk = Rk("transform", "string" === typeof Gk.transform ? Qk.parse.transform(Gk.transform) : Gk.transform),
          Uk = Rk("mask", Ck(ck)),
          lk = (0, Qk.icon)(nk, Zk(Zk(Zk(Zk({}, ek), Xk), Uk), {}, {
            symbol: xk,
            title: Jk,
            titleId: dk,
            maskId: jk
          }));
        if (!lk) return function() {
          var kk;
          !qk && console && "function" === typeof console.error && (kk = console).error.apply(kk, arguments)
        }("Could not find icon", nk), null;
        var pk = lk.abstract,
          Lk = {
            ref: mk
          };
        return Object.keys(Gk).forEach((function(kk) {
          Pk.hasOwnProperty(kk) || (Lk[kk] = Gk[kk])
        })), ik(pk[0], Lk)
      }));
    Lk.displayName = "FontAwesomeIcon", Lk.propTypes = {
      beat: ck().bool,
      border: ck().bool,
      beatFade: ck().bool,
      bounce: ck().bool,
      className: ck().string,
      fade: ck().bool,
      flash: ck().bool,
      mask: ck().oneOfType([ck().object, ck().array, ck().string]),
      maskId: ck().string,
      fixedWidth: ck().bool,
      inverse: ck().bool,
      flip: ck().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: ck().oneOfType([ck().object, ck().array, ck().string]),
      listItem: ck().bool,
      pull: ck().oneOf(["right", "left"]),
      pulse: ck().bool,
      rotation: ck().oneOf([0, 90, 180, 270]),
      rotateBy: ck().bool,
      shake: ck().bool,
      size: ck().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: ck().bool,
      spinPulse: ck().bool,
      spinReverse: ck().bool,
      symbol: ck().oneOfType([ck().bool, ck().string]),
      title: ck().string,
      titleId: ck().string,
      transform: ck().oneOfType([ck().string, ck().object]),
      swapOpacity: ck().bool,
      widthAuto: ck().bool
    };
    var ik = function kk(mk, Gk) {
      var Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Gk) return Gk;
      var hk = (Gk.children || []).map((function(Gk) {
          return kk(mk, Gk)
        })),
        ck = Object.keys(Gk.attributes || {}).reduce((function(kk, mk) {
          var Qk = Gk.attributes[mk];
          switch (mk) {
            case "class":
              kk.attrs.className = Qk, delete Gk.attributes.class;
              break;
            case "style":
              kk.attrs.style = Qk.split(";").map((function(kk) {
                return kk.trim()
              })).filter((function(kk) {
                return kk
              })).reduce((function(kk, mk) {
                var Gk, Qk = mk.indexOf(":"),
                  hk = lk(mk.slice(0, Qk)),
                  ck = mk.slice(Qk + 1).trim();
                return hk.startsWith("webkit") ? kk[(Gk = hk, Gk.charAt(0).toUpperCase() + Gk.slice(1))] = ck : kk[hk] = ck, kk
              }), {});
              break;
            default:
              0 === mk.indexOf("aria-") || 0 === mk.indexOf("data-") ? kk.attrs[mk.toLowerCase()] = Qk : kk.attrs[lk(mk)] = Qk
          }
          return kk
        }), {
          attrs: {}
        }),
        xk = Qk.style,
        Hk = void 0 === xk ? {} : xk,
        Jk = function(kk, mk) {
          if (null == kk) return {};
          var Gk, Qk, hk = function(kk, mk) {
            if (null == kk) return {};
            var Gk = {};
            for (var Qk in kk)
              if ({}.hasOwnProperty.call(kk, Qk)) {
                if (-1 !== mk.indexOf(Qk)) continue;
                Gk[Qk] = kk[Qk]
              } return Gk
          }(kk, mk);
          if (Object.getOwnPropertySymbols) {
            var ck = Object.getOwnPropertySymbols(kk);
            for (Qk = 0; Qk < ck.length; Qk++) Gk = ck[Qk], -1 === mk.indexOf(Gk) && {}.propertyIsEnumerable.call(kk, Gk) && (hk[Gk] = kk[Gk])
          }
          return hk
        }(Qk, pk);
      return ck.attrs.style = Zk(Zk({}, ck.attrs.style), Hk), mk.apply(void 0, [Gk.tag, Zk(Zk({}, ck.attrs), Jk)].concat(Mk(hk)))
    }.bind(null, xk.createElement)
  },
  8002: (kk, mk, Gk) => {
    var Qk = Gk(8008);

    function hk() {}

    function ck() {}
    ck.resetWarningCache = hk, kk.exports = function() {
      function kk(kk, mk, Gk, hk, ck, xk) {
        if (xk !== Qk) {
          var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Hk.name = "Invariant Violation", Hk
        }
      }

      function mk() {
        return kk
      }
      kk.isRequired = kk;
      var Gk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: mk,
        element: kk,
        elementType: kk,
        instanceOf: mk,
        node: kk,
        objectOf: mk,
        oneOf: mk,
        oneOfType: mk,
        shape: mk,
        exact: mk,
        checkPropTypes: ck,
        resetWarningCache: hk
      };
      return Gk.PropTypes = Gk, Gk
    }
  },
  7997: (kk, mk, Gk) => {
    kk.exports = Gk(8002)()
  },
  8008: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10553: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      (null == mk || mk > kk.length) && (mk = kk.length);
      for (var Gk = 0, Qk = Array(mk); Gk < mk; Gk++) Qk[Gk] = kk[Gk];
      return Qk
    }

    function hk(kk, mk) {
      for (var Gk = 0; Gk < mk.length; Gk++) {
        var Qk = mk[Gk];
        Qk.enumerable = Qk.enumerable || !1, Qk.configurable = !0, "value" in Qk && (Qk.writable = !0), Object.defineProperty(kk, jk(Qk.key), Qk)
      }
    }

    function ck(kk, mk) {
      var Gk = "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
      if (!Gk) {
        if (Array.isArray(kk) || (Gk = nk(kk)) || mk && kk && "number" == typeof kk.length) {
          Gk && (kk = Gk);
          var Qk = 0,
            hk = function() {};
          return {
            s: hk,
            n: function() {
              return Qk >= kk.length ? {
                done: !0
              } : {
                done: !1,
                value: kk[Qk++]
              }
            },
            e: function(kk) {
              throw kk
            },
            f: hk
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ck, xk = !0,
        Hk = !1;
      return {
        s: function() {
          Gk = Gk.call(kk)
        },
        n: function() {
          var kk = Gk.next();
          return xk = kk.done, kk
        },
        e: function(kk) {
          Hk = !0, ck = kk
        },
        f: function() {
          try {
            xk || null == Gk.return || Gk.return()
          } finally {
            if (Hk) throw ck
          }
        }
      }
    }

    function xk(kk, mk, Gk) {
      return (mk = jk(mk)) in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function Hk(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function Jk(kk) {
      for (var mk = 1; mk < arguments.length; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? Hk(Object(Gk), !0).forEach((function(mk) {
          xk(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Hk(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }

    function dk(kk, mk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, mk) {
        var Gk = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Gk) {
          var Qk, hk, ck, xk, Hk = [],
            Jk = !0,
            dk = !1;
          try {
            if (ck = (Gk = Gk.call(kk)).next, 0 === mk) {
              if (Object(Gk) !== Gk) return;
              Jk = !1
            } else
              for (; !(Jk = (Qk = ck.call(Gk)).done) && (Hk.push(Qk.value), Hk.length !== mk); Jk = !0);
          } catch (kk) {
            dk = !0, hk = kk
          } finally {
            try {
              if (!Jk && null != Gk.return && (xk = Gk.return(), Object(xk) !== xk)) return
            } finally {
              if (dk) throw hk
            }
          }
          return Hk
        }
      }(kk, mk) || nk(kk, mk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Qk(kk)
      }(kk) || function(kk) {
        if ("undefined" != typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || nk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jk(kk) {
      var mk = function(kk, mk) {
        if ("object" != typeof kk || !kk) return kk;
        var Gk = kk[Symbol.toPrimitive];
        if (void 0 !== Gk) {
          var Qk = Gk.call(kk, mk || "default");
          if ("object" != typeof Qk) return Qk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === mk ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == typeof mk ? mk : mk + ""
    }

    function Mk(kk) {
      return Mk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Mk(kk)
    }

    function nk(kk, mk) {
      if (kk) {
        if ("string" == typeof kk) return Qk(kk, mk);
        var Gk = {}.toString.call(kk).slice(8, -1);
        return "Object" === Gk && kk.constructor && (Gk = kk.constructor.name), "Map" === Gk || "Set" === Gk ? Array.from(kk) : "Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk) ? Qk(kk, mk) : void 0
      }
    }
    Gk.r(mk), Gk.d(mk, {
      api: () => rG,
      config: () => hh,
      counter: () => nh,
      dom: () => xh,
      findIconDefinition: () => Jh,
      icon: () => Zh,
      layer: () => jh,
      library: () => ch,
      noAuto: () => Qh,
      parse: () => Hh,
      text: () => Mh,
      toHtml: () => dh
    });
    var ek = function() {},
      Xk = {},
      Uk = {},
      gk = null,
      lk = {
        mark: ek,
        measure: ek
      };
    try {
      "undefined" !== typeof window && (Xk = window), "undefined" !== typeof document && (Uk = document), "undefined" !== typeof MutationObserver && (gk = MutationObserver), "undefined" !== typeof performance && (lk = performance)
    } catch (Wk) {}
    var pk, qk, Ck = (Xk.navigator || {}).userAgent,
      Rk = void 0 === Ck ? "" : Ck,
      Pk = Xk,
      Lk = Uk,
      ik = gk,
      Ik = lk,
      Tk = (Pk.document, !!Lk.documentElement && !!Lk.head && "function" === typeof Lk.addEventListener && "function" === typeof Lk.createElement),
      vk = ~Rk.indexOf("MSIE") || ~Rk.indexOf("Trident/"),
      Sk = {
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
      uk = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Dk = "classic",
      ak = "duotone",
      wk = "sharp",
      Ek = "sharp-duotone",
      Yk = "chisel",
      Ok = "etch",
      Kk = "graphite",
      bk = "jelly",
      tk = "jelly-duo",
      Bk = "jelly-fill",
      Nk = "notdog",
      Wk = "notdog-duo",
      Vk = "slab",
      zk = "slab-press",
      Ak = "thumbprint",
      yk = "utility",
      Fk = "utility-duo",
      fk = "utility-fill",
      rk = "whiteboard",
      sk = [Dk, ak, wk, Ek, Yk, Ok, Kk, bk, tk, Bk, Nk, Wk, Vk, zk, Ak, yk, Fk, fk, rk],
      km = (xk(xk(xk(xk(xk(xk(xk(xk(xk(xk(pk = {}, Dk, "Classic"), ak, "Duotone"), wk, "Sharp"), Ek, "Sharp Duotone"), Yk, "Chisel"), Ok, "Etch"), Kk, "Graphite"), bk, "Jelly"), tk, "Jelly Duo"), Bk, "Jelly Fill"), xk(xk(xk(xk(xk(xk(xk(xk(xk(pk, Nk, "Notdog"), Wk, "Notdog Duo"), Vk, "Slab"), zk, "Slab Press"), Ak, "Thumbprint"), yk, "Utility"), Fk, "Utility Duo"), fk, "Utility Fill"), rk, "Whiteboard"), new Map([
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
      mm = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      Gm = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Qm = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      hm = (xk(xk({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      cm = {
        "kit-duotone": "fakd"
      },
      xm = "duotone-group",
      Hm = "swap-opacity",
      Jm = "primary",
      dm = "secondary",
      Zm = (xk(xk(xk(xk(xk(xk(xk(xk(xk(xk(qk = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), xk(xk(xk(xk(xk(xk(xk(xk(xk(qk, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), xk(xk({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      jm = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Mm = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      nm = Mm.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      em = [].concat(Zk(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", xm, Hm, Jm, dm]).concat(Mm.map((function(kk) {
        return "".concat(kk, "x")
      }))).concat(nm.map((function(kk) {
        return "w-".concat(kk)
      }))),
      Xm = "___FONT_AWESOME___",
      Um = "svg-inline--fa",
      gm = "data-fa-i2svg",
      lm = "data-fa-pseudo-element",
      pm = "data-prefix",
      qm = "data-icon",
      Cm = "fontawesome-i2svg",
      om = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Rm = ["::before", "::after", ":before", ":after"],
      Pm = function() {
        try {
          return !0
        } catch (kk) {
          return !1
        }
      }();

    function Lm(kk) {
      return new Proxy(kk, {
        get: function(kk, mk) {
          return mk in kk ? kk[mk] : kk[Dk]
        }
      })
    }
    var im = Jk({}, Sk);
    im[Dk] = Jk(Jk(Jk(Jk({}, {
      "fa-duotone": "duotone"
    }), Sk[Dk]), Gm), Qm);
    var Im = Lm(im),
      Tm = Jk({}, {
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
    Tm[Dk] = Jk(Jk(Jk(Jk({}, {
      duotone: "fad"
    }), Tm[Dk]), hm), cm);
    var Sm = Lm(Tm),
      um = Jk({}, Zm);
    um[Dk] = Jk(Jk({}, um[Dk]), {
      fak: "fa-kit"
    });
    var Dm = Lm(um),
      am = Jk({}, {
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
    am[Dk] = Jk(Jk({}, am[Dk]), {
      "fa-kit": "fak"
    });
    Lm(am);
    var wm = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Em = "fa-layers-text",
      Ym = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Om = (Lm(Jk({}, {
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
      Km = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      bm = [].concat(Zk(["kit"]), Zk(em)),
      tm = Pk.FontAwesomeConfig || {};
    if (Lk && "function" === typeof Lk.querySelector) {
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
      ].forEach((function(kk) {
        var mk = dk(kk, 2),
          Gk = mk[0],
          Qk = mk[1],
          hk = function(kk) {
            return "" === kk || "false" !== kk && ("true" === kk || kk)
          }(function(kk) {
            var mk = Lk.querySelector("script[" + kk + "]");
            if (mk) return mk.getAttribute(kk)
          }(Gk));
        void 0 !== hk && null !== hk && (tm[Qk] = hk)
      }))
    }
    var Bm = {
      styleDefault: "solid",
      familyDefault: Dk,
      cssPrefix: "fa",
      replacementClass: Um,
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
    tm.familyPrefix && (tm.cssPrefix = tm.familyPrefix);
    var Nm = Jk(Jk({}, Bm), tm);
    Nm.autoReplaceSvg || (Nm.observeMutations = !1);
    var Wm = {};
    Object.keys(Bm).forEach((function(kk) {
      Object.defineProperty(Wm, kk, {
        enumerable: !0,
        set: function(mk) {
          Nm[kk] = mk, Vm.forEach((function(kk) {
            return kk(Wm)
          }))
        },
        get: function() {
          return Nm[kk]
        }
      })
    })), Object.defineProperty(Wm, "familyPrefix", {
      enumerable: !0,
      set: function(kk) {
        Nm.cssPrefix = kk, Vm.forEach((function(kk) {
          return kk(Wm)
        }))
      },
      get: function() {
        return Nm.cssPrefix
      }
    }), Pk.FontAwesomeConfig = Wm;
    var Vm = [];
    var zm = 16,
      Am = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function ym() {
      for (var kk = 12, mk = ""; kk-- > 0;) mk += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return mk
    }

    function Fm(kk) {
      for (var mk = [], Gk = (kk || []).length >>> 0; Gk--;) mk[Gk] = kk[Gk];
      return mk
    }

    function fm(kk) {
      return kk.classList ? Fm(kk.classList) : (kk.getAttribute("class") || "").split(" ").filter((function(kk) {
        return kk
      }))
    }

    function rm(kk) {
      return "".concat(kk).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function sm(kk) {
      return Object.keys(kk || {}).reduce((function(mk, Gk) {
        return mk + "".concat(Gk, ": ").concat(kk[Gk].trim(), ";")
      }), "")
    }

    function kG(kk) {
      return kk.size !== Am.size || kk.x !== Am.x || kk.y !== Am.y || kk.rotate !== Am.rotate || kk.flipX || kk.flipY
    }

    function mG() {
      var kk = "fa",
        mk = Um,
        Gk = Wm.cssPrefix,
        Qk = Wm.replacementClass,
        hk = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Gk !== kk || Qk !== mk) {
        var ck = new RegExp("\\.".concat(kk, "\\-"), "g"),
          xk = new RegExp("\\--".concat(kk, "\\-"), "g"),
          Hk = new RegExp("\\.".concat(mk), "g");
        hk = hk.replace(ck, ".".concat(Gk, "-")).replace(xk, "--".concat(Gk, "-")).replace(Hk, ".".concat(Qk))
      }
      return hk
    }
    var GG = !1;

    function QG() {
      Wm.autoAddCss && !GG && (! function(kk) {
        if (kk && Tk) {
          var mk = Lk.createElement("style");
          mk.setAttribute("type", "text/css"), mk.innerHTML = kk;
          for (var Gk = Lk.head.childNodes, Qk = null, hk = Gk.length - 1; hk > -1; hk--) {
            var ck = Gk[hk],
              xk = (ck.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(xk) > -1 && (Qk = ck)
          }
          Lk.head.insertBefore(mk, Qk)
        }
      }(mG()), GG = !0)
    }
    var hG = {
        mixout: function() {
          return {
            dom: {
              css: mG,
              insertCss: QG
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              QG()
            },
            beforeI2svg: function() {
              QG()
            }
          }
        }
      },
      cG = Pk || {};
    cG[Xm] || (cG[Xm] = {}), cG[Xm].styles || (cG[Xm].styles = {}), cG[Xm].hooks || (cG[Xm].hooks = {}), cG[Xm].shims || (cG[Xm].shims = []);
    var xG = cG[Xm],
      HG = [],
      JG = function() {
        Lk.removeEventListener("DOMContentLoaded", JG), dG = 1, HG.map((function(kk) {
          return kk()
        }))
      },
      dG = !1;

    function ZG(kk) {
      var mk = kk.tag,
        Gk = kk.attributes,
        Qk = void 0 === Gk ? {} : Gk,
        hk = kk.children,
        ck = void 0 === hk ? [] : hk;
      return "string" === typeof kk ? rm(kk) : "<".concat(mk, " ").concat(function(kk) {
        return Object.keys(kk || {}).reduce((function(mk, Gk) {
          return mk + "".concat(Gk, '="').concat(rm(kk[Gk]), '" ')
        }), "").trim()
      }(Qk), ">").concat(ck.map(ZG).join(""), "</").concat(mk, ">")
    }

    function jG(kk, mk, Gk) {
      if (kk && kk[mk] && kk[mk][Gk]) return {
        prefix: mk,
        iconName: Gk,
        icon: kk[mk][Gk]
      }
    }
    Tk && ((dG = (Lk.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Lk.readyState)) || Lk.addEventListener("DOMContentLoaded", JG));
    var MG = function(kk, mk, Gk, Qk) {
      var hk, ck, xk, Hk = Object.keys(kk),
        Jk = Hk.length,
        dk = void 0 !== Qk ? function(kk, mk) {
          return function(Gk, Qk, hk, ck) {
            return kk.call(mk, Gk, Qk, hk, ck)
          }
        }(mk, Qk) : mk;
      for (void 0 === Gk ? (hk = 1, xk = kk[Hk[0]]) : (hk = 0, xk = Gk); hk < Jk; hk++) xk = dk(xk, kk[ck = Hk[hk]], ck, kk);
      return xk
    };

    function nG(kk) {
      return 1 !== Zk(kk).length ? null : kk.codePointAt(0).toString(16)
    }

    function eG(kk) {
      return Object.keys(kk).reduce((function(mk, Gk) {
        var Qk = kk[Gk];
        return !!Qk.icon ? mk[Qk.iconName] = Qk.icon : mk[Gk] = Qk, mk
      }), {})
    }

    function XG(kk, mk) {
      var Gk = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Qk = void 0 !== Gk && Gk,
        hk = eG(mk);
      "function" !== typeof xG.hooks.addPack || Qk ? xG.styles[kk] = Jk(Jk({}, xG.styles[kk] || {}), hk) : xG.hooks.addPack(kk, eG(mk)), "fas" === kk && XG("fa", mk)
    }
    var UG = xG.styles,
      gG = xG.shims,
      lG = Object.keys(Dm),
      pG = lG.reduce((function(kk, mk) {
        return kk[mk] = Object.keys(Dm[mk]), kk
      }), {}),
      qG = null,
      CG = {},
      oG = {},
      RG = {},
      PG = {},
      LG = {};

    function iG(kk, mk) {
      var Gk, Qk = mk.split("-"),
        hk = Qk[0],
        ck = Qk.slice(1).join("-");
      return hk !== kk || "" === ck || (Gk = ck, ~bm.indexOf(Gk)) ? null : ck
    }
    var IG, TG = function() {
      var kk = function(kk) {
        return MG(UG, (function(mk, Gk, Qk) {
          return mk[Qk] = MG(Gk, kk, {}), mk
        }), {})
      };
      CG = kk((function(kk, mk, Gk) {
        (mk[3] && (kk[mk[3]] = Gk), mk[2]) && mk[2].filter((function(kk) {
          return "number" === typeof kk
        })).forEach((function(mk) {
          kk[mk.toString(16)] = Gk
        }));
        return kk
      })), oG = kk((function(kk, mk, Gk) {
        (kk[Gk] = Gk, mk[2]) && mk[2].filter((function(kk) {
          return "string" === typeof kk
        })).forEach((function(mk) {
          kk[mk] = Gk
        }));
        return kk
      })), LG = kk((function(kk, mk, Gk) {
        var Qk = mk[2];
        return kk[Gk] = Gk, Qk.forEach((function(mk) {
          kk[mk] = Gk
        })), kk
      }));
      var mk = "far" in UG || Wm.autoFetchSvg,
        Gk = MG(gG, (function(kk, Gk) {
          var Qk = Gk[0],
            hk = Gk[1],
            ck = Gk[2];
          return "far" !== hk || mk || (hk = "fas"), "string" === typeof Qk && (kk.names[Qk] = {
            prefix: hk,
            iconName: ck
          }), "number" === typeof Qk && (kk.unicodes[Qk.toString(16)] = {
            prefix: hk,
            iconName: ck
          }), kk
        }), {
          names: {},
          unicodes: {}
        });
      RG = Gk.names, PG = Gk.unicodes, qG = aG(Wm.styleDefault, {
        family: Wm.familyDefault
      })
    };

    function vG(kk, mk) {
      return (CG[kk] || {})[mk]
    }

    function SG(kk, mk) {
      return (LG[kk] || {})[mk]
    }

    function uG(kk) {
      return RG[kk] || {
        prefix: null,
        iconName: null
      }
    }

    function DG() {
      return qG
    }
    IG = function(kk) {
      qG = aG(kk.styleDefault, {
        family: Wm.familyDefault
      })
    }, Vm.push(IG), TG();

    function aG(kk) {
      var mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Gk = void 0 === mk ? Dk : mk,
        Qk = Im[Gk][kk];
      if (Gk === ak && !kk) return "fad";
      var hk = Sm[Gk][kk] || Sm[Gk][Qk],
        ck = kk in xG.styles ? kk : null;
      return hk || ck || null
    }

    function wG(kk) {
      return kk.sort().filter((function(kk, mk, Gk) {
        return Gk.indexOf(kk) === mk
      }))
    }
    var EG = jm.concat(mm);

    function YG(kk) {
      var mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Gk = void 0 !== mk && mk,
        Qk = null,
        hk = wG(kk.filter((function(kk) {
          return EG.includes(kk)
        }))),
        ck = wG(kk.filter((function(kk) {
          return !EG.includes(kk)
        }))),
        xk = dk(hk.filter((function(kk) {
          return Qk = kk, !uk.includes(kk)
        })), 1)[0],
        Hk = void 0 === xk ? null : xk,
        Zk = function(kk) {
          var mk = Dk,
            Gk = lG.reduce((function(kk, mk) {
              return kk[mk] = "".concat(Wm.cssPrefix, "-").concat(mk), kk
            }), {});
          return sk.forEach((function(Qk) {
            (kk.includes(Gk[Qk]) || kk.some((function(kk) {
              return pG[Qk].includes(kk)
            }))) && (mk = Qk)
          })), mk
        }(hk),
        jk = Jk(Jk({}, function(kk) {
          var mk = [],
            Gk = null;
          return kk.forEach((function(kk) {
            var Qk = iG(Wm.cssPrefix, kk);
            Qk ? Gk = Qk : kk && mk.push(kk)
          })), {
            iconName: Gk,
            rest: mk
          }
        }(ck)), {}, {
          prefix: aG(Hk, {
            family: Zk
          })
        });
      return Jk(Jk(Jk({}, jk), function(kk) {
        var mk = kk.values,
          Gk = kk.family,
          Qk = kk.canonical,
          hk = kk.givenPrefix,
          ck = void 0 === hk ? "" : hk,
          xk = kk.styles,
          Hk = void 0 === xk ? {} : xk,
          Jk = kk.config,
          dk = void 0 === Jk ? {} : Jk,
          Zk = Gk === ak,
          jk = mk.includes("fa-duotone") || mk.includes("fad"),
          Mk = "duotone" === dk.familyDefault,
          nk = "fad" === Qk.prefix || "fa-duotone" === Qk.prefix;
        !Zk && (jk || Mk || nk) && (Qk.prefix = "fad");
        (mk.includes("fa-brands") || mk.includes("fab")) && (Qk.prefix = "fab");
        if (!Qk.prefix && OG.includes(Gk)) {
          if (Object.keys(Hk).find((function(kk) {
              return KG.includes(kk)
            })) || dk.autoFetchSvg) {
            var ek = km.get(Gk).defaultShortPrefixId;
            Qk.prefix = ek, Qk.iconName = SG(Qk.prefix, Qk.iconName) || Qk.iconName
          }
        }
        "fa" !== Qk.prefix && "fa" !== ck || (Qk.prefix = DG() || "fas");
        return Qk
      }({
        values: kk,
        family: Zk,
        styles: UG,
        config: Wm,
        canonical: jk,
        givenPrefix: Qk
      })), function(kk, mk, Gk) {
        var Qk = Gk.prefix,
          hk = Gk.iconName;
        if (kk || !Qk || !hk) return {
          prefix: Qk,
          iconName: hk
        };
        var ck = "fa" === mk ? uG(hk) : {},
          xk = SG(Qk, hk);
        hk = ck.iconName || xk || hk, "far" !== (Qk = ck.prefix || Qk) || UG.far || !UG.fas || Wm.autoFetchSvg || (Qk = "fas");
        return {
          prefix: Qk,
          iconName: hk
        }
      }(Gk, Qk, jk))
    }
    var OG = sk.filter((function(kk) {
        return kk !== Dk || kk !== ak
      })),
      KG = Object.keys(Zm).filter((function(kk) {
        return kk !== Dk
      })).map((function(kk) {
        return Object.keys(Zm[kk])
      })).flat();
    var bG = function() {
        return function(kk, mk, Gk) {
          return mk && hk(kk.prototype, mk), Gk && hk(kk, Gk), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), kk
        }((function kk() {
          ! function(kk, mk) {
            if (!(kk instanceof mk)) throw new TypeError("Cannot call a class as a function")
          }(this, kk), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var kk = this, mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
            var hk = Gk.reduce(this._pullDefinitions, {});
            Object.keys(hk).forEach((function(mk) {
              kk.definitions[mk] = Jk(Jk({}, kk.definitions[mk] || {}), hk[mk]), XG(mk, hk[mk]);
              var Gk = Dm[Dk][mk];
              Gk && XG(Gk, hk[mk]), TG()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(kk, mk) {
            var Gk = mk.prefix && mk.iconName && mk.icon ? {
              0: mk
            } : mk;
            return Object.keys(Gk).map((function(mk) {
              var Qk = Gk[mk],
                hk = Qk.prefix,
                ck = Qk.iconName,
                xk = Qk.icon,
                Hk = xk[2];
              kk[hk] || (kk[hk] = {}), Hk.length > 0 && Hk.forEach((function(mk) {
                "string" === typeof mk && (kk[hk][mk] = xk)
              })), kk[hk][ck] = xk
            })), kk
          }
        }])
      }(),
      tG = [],
      BG = {},
      NG = {},
      WG = Object.keys(NG);

    function VG(kk, mk) {
      for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk];
      return (BG[kk] || []).forEach((function(kk) {
        mk = kk.apply(null, [mk].concat(Qk))
      })), mk
    }

    function zG(kk) {
      for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
      (BG[kk] || []).forEach((function(kk) {
        kk.apply(null, Gk)
      }))
    }

    function AG() {
      var kk = arguments[0],
        mk = Array.prototype.slice.call(arguments, 1);
      return NG[kk] ? NG[kk].apply(null, mk) : void 0
    }

    function yG(kk) {
      "fa" === kk.prefix && (kk.prefix = "fas");
      var mk = kk.iconName,
        Gk = kk.prefix || DG();
      if (mk) return mk = SG(Gk, mk) || mk, jG(FG.definitions, Gk, mk) || jG(xG.styles, Gk, mk)
    }
    var FG = new bG,
      fG = {
        i2svg: function() {
          var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Tk ? (zG("beforeI2svg", kk), AG("pseudoElements2svg", kk), AG("i2svg", kk)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var kk, mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Gk = mk.autoReplaceSvgRoot;
          !1 === Wm.autoReplaceSvg && (Wm.autoReplaceSvg = !0), Wm.observeMutations = !0, kk = function() {
            sG({
              autoReplaceSvgRoot: Gk
            }), zG("watch", mk)
          }, Tk && (dG ? setTimeout(kk, 0) : HG.push(kk))
        }
      },
      rG = {
        noAuto: function() {
          Wm.autoReplaceSvg = !1, Wm.observeMutations = !1, zG("noAuto")
        },
        config: Wm,
        dom: fG,
        parse: {
          icon: function(kk) {
            if (null === kk) return null;
            if ("object" === Mk(kk) && kk.prefix && kk.iconName) return {
              prefix: kk.prefix,
              iconName: SG(kk.prefix, kk.iconName) || kk.iconName
            };
            if (Array.isArray(kk) && 2 === kk.length) {
              var mk = 0 === kk[1].indexOf("fa-") ? kk[1].slice(3) : kk[1],
                Gk = aG(kk[0]);
              return {
                prefix: Gk,
                iconName: SG(Gk, mk) || mk
              }
            }
            if ("string" === typeof kk && (kk.indexOf("".concat(Wm.cssPrefix, "-")) > -1 || kk.match(wm))) {
              var Qk = YG(kk.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Qk.prefix || DG(),
                iconName: SG(Qk.prefix, Qk.iconName) || Qk.iconName
              }
            }
            if ("string" === typeof kk) {
              var hk = DG();
              return {
                prefix: hk,
                iconName: SG(hk, kk) || kk
              }
            }
          }
        },
        library: FG,
        findIconDefinition: yG,
        toHtml: ZG
      },
      sG = function() {
        var kk = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          mk = void 0 === kk ? Lk : kk;
        (Object.keys(xG.styles).length > 0 || Wm.autoFetchSvg) && Tk && Wm.autoReplaceSvg && rG.dom.i2svg({
          node: mk
        })
      };

    function kQ(kk, mk) {
      return Object.defineProperty(kk, "abstract", {
        get: mk
      }), Object.defineProperty(kk, "html", {
        get: function() {
          return kk.abstract.map((function(kk) {
            return ZG(kk)
          }))
        }
      }), Object.defineProperty(kk, "node", {
        get: function() {
          if (Tk) {
            var mk = Lk.createElement("div");
            return mk.innerHTML = kk.html, mk.children
          }
        }
      }), kk
    }

    function mQ(kk) {
      var mk = kk.icons,
        Gk = mk.main,
        Qk = mk.mask,
        hk = kk.prefix,
        ck = kk.iconName,
        xk = kk.transform,
        Hk = kk.symbol,
        dk = kk.maskId,
        Zk = kk.extra,
        jk = kk.watchable,
        Mk = void 0 !== jk && jk,
        nk = Qk.found ? Qk : Gk,
        ek = nk.width,
        Xk = nk.height,
        Uk = [Wm.replacementClass, ck ? "".concat(Wm.cssPrefix, "-").concat(ck) : ""].filter((function(kk) {
          return -1 === Zk.classes.indexOf(kk)
        })).filter((function(kk) {
          return "" !== kk || !!kk
        })).concat(Zk.classes).join(" "),
        gk = {
          children: [],
          attributes: Jk(Jk({}, Zk.attributes), {}, {
            "data-prefix": hk,
            "data-icon": ck,
            class: Uk,
            role: Zk.attributes.role || "img",
            viewBox: "0 0 ".concat(ek, " ").concat(Xk)
          })
        };
      (function(kk) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(mk) {
          return mk in kk
        }))
      })(Zk.attributes) || Zk.attributes["aria-hidden"] || (gk.attributes["aria-hidden"] = "true"), Mk && (gk.attributes[gm] = "");
      var lk = Jk(Jk({}, gk), {}, {
          prefix: hk,
          iconName: ck,
          main: Gk,
          mask: Qk,
          maskId: dk,
          transform: xk,
          symbol: Hk,
          styles: Jk({}, Zk.styles)
        }),
        pk = Qk.found && Gk.found ? AG("generateAbstractMask", lk) || {
          children: [],
          attributes: {}
        } : AG("generateAbstractIcon", lk) || {
          children: [],
          attributes: {}
        },
        qk = pk.children,
        Ck = pk.attributes;
      return lk.children = qk, lk.attributes = Ck, Hk ? function(kk) {
        var mk = kk.prefix,
          Gk = kk.iconName,
          Qk = kk.children,
          hk = kk.attributes,
          ck = kk.symbol,
          xk = !0 === ck ? "".concat(mk, "-").concat(Wm.cssPrefix, "-").concat(Gk) : ck;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Jk(Jk({}, hk), {}, {
              id: xk
            }),
            children: Qk
          }]
        }]
      }(lk) : function(kk) {
        var mk = kk.children,
          Gk = kk.main,
          Qk = kk.mask,
          hk = kk.attributes,
          ck = kk.styles,
          xk = kk.transform;
        if (kG(xk) && Gk.found && !Qk.found) {
          var Hk = {
            x: Gk.width / Gk.height / 2,
            y: .5
          };
          hk.style = sm(Jk(Jk({}, ck), {}, {
            "transform-origin": "".concat(Hk.x + xk.x / 16, "em ").concat(Hk.y + xk.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: hk,
          children: mk
        }]
      }(lk)
    }

    function GQ(kk) {
      var mk = kk.content,
        Gk = kk.width,
        Qk = kk.height,
        hk = kk.transform,
        ck = kk.extra,
        xk = kk.watchable,
        Hk = void 0 !== xk && xk,
        dk = Jk(Jk({}, ck.attributes), {}, {
          class: ck.classes.join(" ")
        });
      Hk && (dk[gm] = "");
      var Zk = Jk({}, ck.styles);
      kG(hk) && (Zk.transform = function(kk) {
        var mk = kk.transform,
          Gk = kk.width,
          Qk = void 0 === Gk ? 16 : Gk,
          hk = kk.height,
          ck = void 0 === hk ? 16 : hk,
          xk = kk.startCentered,
          Hk = void 0 !== xk && xk,
          Jk = "";
        return Jk += Hk && vk ? "translate(".concat(mk.x / zm - Qk / 2, "em, ").concat(mk.y / zm - ck / 2, "em) ") : Hk ? "translate(calc(-50% + ".concat(mk.x / zm, "em), calc(-50% + ").concat(mk.y / zm, "em)) ") : "translate(".concat(mk.x / zm, "em, ").concat(mk.y / zm, "em) "), Jk += "scale(".concat(mk.size / zm * (mk.flipX ? -1 : 1), ", ").concat(mk.size / zm * (mk.flipY ? -1 : 1), ") "), Jk + "rotate(".concat(mk.rotate, "deg) ")
      }({
        transform: hk,
        startCentered: !0,
        width: Gk,
        height: Qk
      }), Zk["-webkit-transform"] = Zk.transform);
      var jk = sm(Zk);
      jk.length > 0 && (dk.style = jk);
      var Mk = [];
      return Mk.push({
        tag: "span",
        attributes: dk,
        children: [mk]
      }), Mk
    }
    var QQ = xG.styles;

    function hQ(kk) {
      var mk = kk[0],
        Gk = kk[1],
        Qk = dk(kk.slice(4), 1)[0];
      return {
        found: !0,
        width: mk,
        height: Gk,
        icon: Array.isArray(Qk) ? {
          tag: "g",
          attributes: {
            class: "".concat(Wm.cssPrefix, "-").concat(Km.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Wm.cssPrefix, "-").concat(Km.SECONDARY),
              fill: "currentColor",
              d: Qk[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Wm.cssPrefix, "-").concat(Km.PRIMARY),
              fill: "currentColor",
              d: Qk[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Qk
          }
        }
      }
    }
    var cQ = {
      found: !1,
      width: 512,
      height: 512
    };

    function xQ(kk, mk) {
      var Gk = mk;
      return "fa" === mk && null !== Wm.styleDefault && (mk = DG()), new Promise((function(Qk, hk) {
        if ("fa" === Gk) {
          var ck = uG(kk) || {};
          kk = ck.iconName || kk, mk = ck.prefix || mk
        }
        if (kk && mk && QQ[mk] && QQ[mk][kk]) return Qk(hQ(QQ[mk][kk]));
        ! function(kk, mk) {
          Pm || Wm.showMissingIcons || !kk || console.error('Icon with name "'.concat(kk, '" and prefix "').concat(mk, '" is missing.'))
        }(kk, mk), Qk(Jk(Jk({}, cQ), {}, {
          icon: Wm.showMissingIcons && kk && AG("missingIconAbstract") || {}
        }))
      }))
    }
    var HQ = function() {},
      JQ = Wm.measurePerformance && Ik && Ik.mark && Ik.measure ? Ik : {
        mark: HQ,
        measure: HQ
      },
      dQ = 'FA "7.2.0"',
      ZQ = function(kk) {
        JQ.mark("".concat(dQ, " ").concat(kk, " ends")), JQ.measure("".concat(dQ, " ").concat(kk), "".concat(dQ, " ").concat(kk, " begins"), "".concat(dQ, " ").concat(kk, " ends"))
      },
      jQ = function(kk) {
        return JQ.mark("".concat(dQ, " ").concat(kk, " begins")),
          function() {
            return ZQ(kk)
          }
      },
      MQ = function() {};

    function nQ(kk) {
      return "string" === typeof(kk.getAttribute ? kk.getAttribute(gm) : null)
    }

    function eQ(kk) {
      return Lk.createElementNS("http://www.w3.org/2000/svg", kk)
    }

    function XQ(kk) {
      return Lk.createElement(kk)
    }

    function UQ(kk) {
      var mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Gk = void 0 === mk ? "svg" === kk.tag ? eQ : XQ : mk;
      if ("string" === typeof kk) return Lk.createTextNode(kk);
      var Qk = Gk(kk.tag);
      return Object.keys(kk.attributes || []).forEach((function(mk) {
        Qk.setAttribute(mk, kk.attributes[mk])
      })), (kk.children || []).forEach((function(kk) {
        Qk.appendChild(UQ(kk, {
          ceFn: Gk
        }))
      })), Qk
    }
    var gQ = {
      replace: function(kk) {
        var mk = kk[0];
        if (mk.parentNode)
          if (kk[1].forEach((function(kk) {
              mk.parentNode.insertBefore(UQ(kk), mk)
            })), null === mk.getAttribute(gm) && Wm.keepOriginalSource) {
            var Gk = Lk.createComment(function(kk) {
              var mk = " ".concat(kk.outerHTML, " ");
              return "".concat(mk, "Font Awesome fontawesome.com ")
            }(mk));
            mk.parentNode.replaceChild(Gk, mk)
          } else mk.remove()
      },
      nest: function(kk) {
        var mk = kk[0],
          Gk = kk[1];
        if (~fm(mk).indexOf(Wm.replacementClass)) return gQ.replace(kk);
        var Qk = new RegExp("".concat(Wm.cssPrefix, "-.*"));
        if (delete Gk[0].attributes.id, Gk[0].attributes.class) {
          var hk = Gk[0].attributes.class.split(" ").reduce((function(kk, mk) {
            return mk === Wm.replacementClass || mk.match(Qk) ? kk.toSvg.push(mk) : kk.toNode.push(mk), kk
          }), {
            toNode: [],
            toSvg: []
          });
          Gk[0].attributes.class = hk.toSvg.join(" "), 0 === hk.toNode.length ? mk.removeAttribute("class") : mk.setAttribute("class", hk.toNode.join(" "))
        }
        var ck = Gk.map((function(kk) {
          return ZG(kk)
        })).join("\n");
        mk.setAttribute(gm, ""), mk.innerHTML = ck
      }
    };

    function lQ(kk) {
      kk()
    }

    function pQ(kk, mk) {
      var Gk = "function" === typeof mk ? mk : MQ;
      if (0 === kk.length) Gk();
      else {
        var Qk = lQ;
        "async" === Wm.mutateApproach && (Qk = Pk.requestAnimationFrame || lQ), Qk((function() {
          var mk = !0 === Wm.autoReplaceSvg ? gQ.replace : gQ[Wm.autoReplaceSvg] || gQ.replace,
            Qk = jQ("mutate");
          kk.map(mk), Qk(), Gk()
        }))
      }
    }
    var qQ = !1;

    function CQ() {
      qQ = !0
    }

    function oQ() {
      qQ = !1
    }
    var RQ = null;

    function PQ(kk) {
      if (ik && Wm.observeMutations) {
        var mk = kk.treeCallback,
          Gk = void 0 === mk ? MQ : mk,
          Qk = kk.nodeCallback,
          hk = void 0 === Qk ? MQ : Qk,
          ck = kk.pseudoElementsCallback,
          xk = void 0 === ck ? MQ : ck,
          Hk = kk.observeMutationsRoot,
          Jk = void 0 === Hk ? Lk : Hk;
        RQ = new ik((function(kk) {
          if (!qQ) {
            var mk = DG();
            Fm(kk).forEach((function(kk) {
              if ("childList" === kk.type && kk.addedNodes.length > 0 && !nQ(kk.addedNodes[0]) && (Wm.searchPseudoElements && xk(kk.target), Gk(kk.target)), "attributes" === kk.type && kk.target.parentNode && Wm.searchPseudoElements && xk([kk.target], !0), "attributes" === kk.type && nQ(kk.target) && ~Om.indexOf(kk.attributeName))
                if ("class" === kk.attributeName && function(kk) {
                    var mk = kk.getAttribute ? kk.getAttribute(pm) : null,
                      Gk = kk.getAttribute ? kk.getAttribute(qm) : null;
                    return mk && Gk
                  }(kk.target)) {
                  var Qk = YG(fm(kk.target)),
                    ck = Qk.prefix,
                    Hk = Qk.iconName;
                  kk.target.setAttribute(pm, ck || mk), Hk && kk.target.setAttribute(qm, Hk)
                } else(Jk = kk.target) && Jk.classList && Jk.classList.contains && Jk.classList.contains(Wm.replacementClass) && hk(kk.target);
              var Jk
            }))
          }
        })), Tk && RQ.observe(Jk, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function LQ(kk) {
      var mk, Gk, Qk = kk.getAttribute("data-prefix"),
        hk = kk.getAttribute("data-icon"),
        ck = void 0 !== kk.innerText ? kk.innerText.trim() : "",
        xk = YG(fm(kk));
      return xk.prefix || (xk.prefix = DG()), Qk && hk && (xk.prefix = Qk, xk.iconName = hk), xk.iconName && xk.prefix || (xk.prefix && ck.length > 0 && (xk.iconName = (mk = xk.prefix, Gk = kk.innerText, (oG[mk] || {})[Gk] || vG(xk.prefix, nG(kk.innerText)))), !xk.iconName && Wm.autoFetchSvg && kk.firstChild && kk.firstChild.nodeType === Node.TEXT_NODE && (xk.iconName = kk.firstChild.data)), xk
    }

    function iQ(kk) {
      var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Gk = LQ(kk),
        Qk = Gk.iconName,
        hk = Gk.prefix,
        ck = Gk.rest,
        xk = function(kk) {
          return Fm(kk.attributes).reduce((function(kk, mk) {
            return "class" !== kk.name && "style" !== kk.name && (kk[mk.name] = mk.value), kk
          }), {})
        }(kk),
        Hk = VG("parseNodeAttributes", {}, kk),
        dk = mk.styleParser ? function(kk) {
          var mk = kk.getAttribute("style"),
            Gk = [];
          return mk && (Gk = mk.split(";").reduce((function(kk, mk) {
            var Gk = mk.split(":"),
              Qk = Gk[0],
              hk = Gk.slice(1);
            return Qk && hk.length > 0 && (kk[Qk] = hk.join(":").trim()), kk
          }), {})), Gk
        }(kk) : [];
      return Jk({
        iconName: Qk,
        prefix: hk,
        transform: Am,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: ck,
          styles: dk,
          attributes: xk
        }
      }, Hk)
    }
    var IQ = xG.styles;

    function TQ(kk) {
      var mk = "nest" === Wm.autoReplaceSvg ? iQ(kk, {
        styleParser: !1
      }) : iQ(kk);
      return ~mk.extra.classes.indexOf(Em) ? AG("generateLayersText", kk, mk) : AG("generateSvgReplacementMutation", kk, mk)
    }

    function vQ(kk) {
      var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Tk) return Promise.resolve();
      var Gk = Lk.documentElement.classList,
        Qk = function(kk) {
          return Gk.add("".concat(Cm, "-").concat(kk))
        },
        hk = function(kk) {
          return Gk.remove("".concat(Cm, "-").concat(kk))
        },
        ck = Wm.autoFetchSvg ? [].concat(Zk(mm), Zk(jm)) : uk.concat(Object.keys(IQ));
      ck.includes("fa") || ck.push("fa");
      var xk = [".".concat(Em, ":not([").concat(gm, "])")].concat(ck.map((function(kk) {
        return ".".concat(kk, ":not([").concat(gm, "])")
      }))).join(", ");
      if (0 === xk.length) return Promise.resolve();
      var Hk = [];
      try {
        Hk = Fm(kk.querySelectorAll(xk))
      } catch (jk) {}
      if (!(Hk.length > 0)) return Promise.resolve();
      Qk("pending"), hk("complete");
      var Jk = jQ("onTree"),
        dk = Hk.reduce((function(kk, mk) {
          try {
            var Gk = TQ(mk);
            Gk && kk.push(Gk)
          } catch (jk) {
            Pm || "MissingIcon" === jk.name && console.error(jk)
          }
          return kk
        }), []);
      return new Promise((function(kk, Gk) {
        Promise.all(dk).then((function(Gk) {
          pQ(Gk, (function() {
            Qk("active"), Qk("complete"), hk("pending"), "function" === typeof mk && mk(), Jk(), kk()
          }))
        })).catch((function(kk) {
          Jk(), Gk(kk)
        }))
      }))
    }

    function SQ(kk) {
      var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      TQ(kk).then((function(kk) {
        kk && pQ([kk], mk)
      }))
    }
    var uQ = function(kk) {
        var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gk = mk.transform,
          Qk = void 0 === Gk ? Am : Gk,
          hk = mk.symbol,
          ck = void 0 !== hk && hk,
          xk = mk.mask,
          Hk = void 0 === xk ? null : xk,
          dk = mk.maskId,
          Zk = void 0 === dk ? null : dk,
          jk = mk.classes,
          Mk = void 0 === jk ? [] : jk,
          nk = mk.attributes,
          ek = void 0 === nk ? {} : nk,
          Xk = mk.styles,
          Uk = void 0 === Xk ? {} : Xk;
        if (kk) {
          var gk = kk.prefix,
            lk = kk.iconName,
            pk = kk.icon;
          return kQ(Jk({
            type: "icon"
          }, kk), (function() {
            return zG("beforeDOMElementCreation", {
              iconDefinition: kk,
              params: mk
            }), mQ({
              icons: {
                main: hQ(pk),
                mask: Hk ? hQ(Hk.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: gk,
              iconName: lk,
              transform: Jk(Jk({}, Am), Qk),
              symbol: ck,
              maskId: Zk,
              extra: {
                attributes: ek,
                styles: Uk,
                classes: Mk
              }
            })
          }))
        }
      },
      DQ = {
        mixout: function() {
          return {
            icon: (kk = uQ, function(mk) {
              var Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qk = (mk || {}).icon ? mk : yG(mk || {}),
                hk = Gk.mask;
              return hk && (hk = (hk || {}).icon ? hk : yG(hk || {})), kk(Qk, Jk(Jk({}, Gk), {}, {
                mask: hk
              }))
            })
          };
          var kk
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(kk) {
              return kk.treeCallback = vQ, kk.nodeCallback = SQ, kk
            }
          }
        },
        provides: function(kk) {
          kk.i2svg = function(kk) {
            var mk = kk.node,
              Gk = void 0 === mk ? Lk : mk,
              Qk = kk.callback;
            return vQ(Gk, void 0 === Qk ? function() {} : Qk)
          }, kk.generateSvgReplacementMutation = function(kk, mk) {
            var Gk = mk.iconName,
              Qk = mk.prefix,
              hk = mk.transform,
              ck = mk.symbol,
              xk = mk.mask,
              Hk = mk.maskId,
              Jk = mk.extra;
            return new Promise((function(mk, Zk) {
              Promise.all([xQ(Gk, Qk), xk.iconName ? xQ(xk.iconName, xk.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(xk) {
                var Zk = dk(xk, 2),
                  jk = Zk[0],
                  Mk = Zk[1];
                mk([kk, mQ({
                  icons: {
                    main: jk,
                    mask: Mk
                  },
                  prefix: Qk,
                  iconName: Gk,
                  transform: hk,
                  symbol: ck,
                  maskId: Hk,
                  extra: Jk,
                  watchable: !0
                })])
              })).catch(Zk)
            }))
          }, kk.generateAbstractIcon = function(kk) {
            var mk, Gk = kk.children,
              Qk = kk.attributes,
              hk = kk.main,
              ck = kk.transform,
              xk = sm(kk.styles);
            return xk.length > 0 && (Qk.style = xk), kG(ck) && (mk = AG("generateAbstractTransformGrouping", {
              main: hk,
              transform: ck,
              containerWidth: hk.width,
              iconWidth: hk.width
            })), Gk.push(mk || hk.icon), {
              children: Gk,
              attributes: Qk
            }
          }
        }
      },
      aQ = {
        mixout: function() {
          return {
            layer: function(kk) {
              var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Gk = mk.classes,
                Qk = void 0 === Gk ? [] : Gk;
              return kQ({
                type: "layer"
              }, (function() {
                zG("beforeDOMElementCreation", {
                  assembler: kk,
                  params: mk
                });
                var Gk = [];
                return kk((function(kk) {
                  Array.isArray(kk) ? kk.map((function(kk) {
                    Gk = Gk.concat(kk.abstract)
                  })) : Gk = Gk.concat(kk.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Wm.cssPrefix, "-layers")].concat(Zk(Qk)).join(" ")
                  },
                  children: Gk
                }]
              }))
            }
          }
        }
      },
      wQ = {
        mixout: function() {
          return {
            counter: function(kk) {
              var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Gk = mk.title,
                Qk = void 0 === Gk ? null : Gk,
                hk = mk.classes,
                ck = void 0 === hk ? [] : hk,
                xk = mk.attributes,
                Hk = void 0 === xk ? {} : xk,
                dk = mk.styles,
                jk = void 0 === dk ? {} : dk;
              return kQ({
                type: "counter",
                content: kk
              }, (function() {
                return zG("beforeDOMElementCreation", {
                    content: kk,
                    params: mk
                  }),
                  function(kk) {
                    var mk = kk.content,
                      Gk = kk.extra,
                      Qk = Jk(Jk({}, Gk.attributes), {}, {
                        class: Gk.classes.join(" ")
                      }),
                      hk = sm(Gk.styles);
                    hk.length > 0 && (Qk.style = hk);
                    var ck = [];
                    return ck.push({
                      tag: "span",
                      attributes: Qk,
                      children: [mk]
                    }), ck
                  }({
                    content: kk.toString(),
                    title: Qk,
                    extra: {
                      attributes: Hk,
                      styles: jk,
                      classes: ["".concat(Wm.cssPrefix, "-layers-counter")].concat(Zk(ck))
                    }
                  })
              }))
            }
          }
        }
      },
      EQ = {
        mixout: function() {
          return {
            text: function(kk) {
              var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Gk = mk.transform,
                Qk = void 0 === Gk ? Am : Gk,
                hk = mk.classes,
                ck = void 0 === hk ? [] : hk,
                xk = mk.attributes,
                Hk = void 0 === xk ? {} : xk,
                dk = mk.styles,
                jk = void 0 === dk ? {} : dk;
              return kQ({
                type: "text",
                content: kk
              }, (function() {
                return zG("beforeDOMElementCreation", {
                  content: kk,
                  params: mk
                }), GQ({
                  content: kk,
                  transform: Jk(Jk({}, Am), Qk),
                  extra: {
                    attributes: Hk,
                    styles: jk,
                    classes: ["".concat(Wm.cssPrefix, "-layers-text")].concat(Zk(ck))
                  }
                })
              }))
            }
          }
        },
        provides: function(kk) {
          kk.generateLayersText = function(kk, mk) {
            var Gk = mk.transform,
              Qk = mk.extra,
              hk = null,
              ck = null;
            if (vk) {
              var xk = parseInt(getComputedStyle(kk).fontSize, 10),
                Hk = kk.getBoundingClientRect();
              hk = Hk.width / xk, ck = Hk.height / xk
            }
            return Promise.resolve([kk, GQ({
              content: kk.innerHTML,
              width: hk,
              height: ck,
              transform: Gk,
              extra: Qk,
              watchable: !0
            })])
          }
        }
      },
      YQ = new RegExp('"', "ug"),
      OQ = [1105920, 1112319],
      KQ = Jk(Jk(Jk(Jk({}, {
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
      bQ = Object.keys(KQ).reduce((function(kk, mk) {
        return kk[mk.toLowerCase()] = KQ[mk], kk
      }), {}),
      tQ = Object.keys(bQ).reduce((function(kk, mk) {
        var Gk = bQ[mk];
        return kk[mk] = Gk[900] || Zk(Object.entries(Gk))[0][1], kk
      }), {});

    function BQ(kk, mk) {
      var Gk = "".concat("data-fa-pseudo-element-pending").concat(mk.replace(":", "-"));
      return new Promise((function(Qk, hk) {
        if (null !== kk.getAttribute(Gk)) return Qk();
        var ck = Fm(kk.children).filter((function(kk) {
            return kk.getAttribute(lm) === mk
          }))[0],
          xk = Pk.getComputedStyle(kk, mk),
          Hk = xk.getPropertyValue("font-family"),
          dk = Hk.match(Ym),
          jk = xk.getPropertyValue("font-weight"),
          Mk = xk.getPropertyValue("content");
        if (ck && !dk) return kk.removeChild(ck), Qk();
        if (dk && "none" !== Mk && "" !== Mk) {
          var nk = xk.getPropertyValue("content"),
            ek = function(kk, mk) {
              var Gk = kk.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Qk = parseInt(mk),
                hk = isNaN(Qk) ? "normal" : Qk;
              return (bQ[Gk] || {})[hk] || tQ[Gk]
            }(Hk, jk),
            Xk = function(kk) {
              return nG(Zk(kk.replace(YQ, ""))[0] || "")
            }(nk),
            Uk = dk[0].startsWith("FontAwesome"),
            gk = function(kk) {
              var mk = kk.getPropertyValue("font-feature-settings").includes("ss01"),
                Gk = kk.getPropertyValue("content").replace(YQ, ""),
                Qk = Gk.codePointAt(0),
                hk = Qk >= OQ[0] && Qk <= OQ[1],
                ck = 2 === Gk.length && Gk[0] === Gk[1];
              return hk || ck || mk
            }(xk),
            lk = vG(ek, Xk),
            pk = lk;
          if (Uk) {
            var qk = function(kk) {
              var mk = PG[kk],
                Gk = vG("fas", kk);
              return mk || (Gk ? {
                prefix: "fas",
                iconName: Gk
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Xk);
            qk.iconName && qk.prefix && (lk = qk.iconName, ek = qk.prefix)
          }
          if (!lk || gk || ck && ck.getAttribute(pm) === ek && ck.getAttribute(qm) === pk) Qk();
          else {
            kk.setAttribute(Gk, pk), ck && kk.removeChild(ck);
            var Ck = {
                iconName: null,
                prefix: null,
                transform: Am,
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
              Rk = Ck.extra;
            Rk.attributes[lm] = mk, xQ(lk, ek).then((function(hk) {
              var ck = mQ(Jk(Jk({}, Ck), {}, {
                  icons: {
                    main: hk,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: ek,
                  iconName: pk,
                  extra: Rk,
                  watchable: !0
                })),
                xk = Lk.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === mk ? kk.insertBefore(xk, kk.firstChild) : kk.appendChild(xk), xk.outerHTML = ck.map((function(kk) {
                return ZG(kk)
              })).join("\n"), kk.removeAttribute(Gk), Qk()
            })).catch(hk)
          }
        } else Qk()
      }))
    }

    function NQ(kk) {
      return Promise.all([BQ(kk, "::before"), BQ(kk, "::after")])
    }

    function WQ(kk) {
      return kk.parentNode !== document.head && !~om.indexOf(kk.tagName.toUpperCase()) && !kk.getAttribute(lm) && (!kk.parentNode || "svg" !== kk.parentNode.tagName)
    }
    var VQ = function(kk) {
        return !!kk && Rm.some((function(mk) {
          return kk.includes(mk)
        }))
      },
      zQ = function(kk) {
        if (!kk) return [];
        var mk = new Set,
          Gk = kk.split(/,(?![^()]*\))/).map((function(kk) {
            return kk.trim()
          }));
        Gk = Gk.flatMap((function(kk) {
          return kk.includes("(") ? kk : kk.split(",").map((function(kk) {
            return kk.trim()
          }))
        }));
        var Qk, hk = ck(Gk);
        try {
          for (hk.s(); !(Qk = hk.n()).done;) {
            var xk = Qk.value;
            if (VQ(xk)) {
              var Hk = Rm.reduce((function(kk, mk) {
                return kk.replace(mk, "")
              }), xk);
              "" !== Hk && "*" !== Hk && mk.add(Hk)
            }
          }
        } catch (Jk) {
          hk.e(Jk)
        } finally {
          hk.f()
        }
        return mk
      };

    function AQ(kk) {
      if (Tk) {
        var mk;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) mk = kk;
        else if (Wm.searchPseudoElementsFullScan) mk = kk.querySelectorAll("*");
        else {
          var Gk, Qk = new Set,
            hk = ck(document.styleSheets);
          try {
            for (hk.s(); !(Gk = hk.n()).done;) {
              var xk = Gk.value;
              try {
                var Hk, Jk = ck(xk.cssRules);
                try {
                  for (Jk.s(); !(Hk = Jk.n()).done;) {
                    var dk, Zk = Hk.value,
                      jk = ck(zQ(Zk.selectorText));
                    try {
                      for (jk.s(); !(dk = jk.n()).done;) {
                        var Mk = dk.value;
                        Qk.add(Mk)
                      }
                    } catch (ek) {
                      jk.e(ek)
                    } finally {
                      jk.f()
                    }
                  }
                } catch (ek) {
                  Jk.e(ek)
                } finally {
                  Jk.f()
                }
              } catch (Xk) {
                Wm.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(xk.href, " (").concat(Xk.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (ek) {
            hk.e(ek)
          } finally {
            hk.f()
          }
          if (!Qk.size) return;
          var nk = Array.from(Qk).join(", ");
          try {
            mk = kk.querySelectorAll(nk)
          } catch (Uk) {}
        }
        return new Promise((function(kk, Gk) {
          var Qk = Fm(mk).filter(WQ).map(NQ),
            hk = jQ("searchPseudoElements");
          CQ(), Promise.all(Qk).then((function() {
            hk(), oQ(), kk()
          })).catch((function() {
            hk(), oQ(), Gk()
          }))
        }))
      }
    }
    var yQ = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(kk) {
              return kk.pseudoElementsCallback = AQ, kk
            }
          }
        },
        provides: function(kk) {
          kk.pseudoElements2svg = function(kk) {
            var mk = kk.node,
              Gk = void 0 === mk ? Lk : mk;
            Wm.searchPseudoElements && AQ(Gk)
          }
        }
      },
      FQ = !1,
      fQ = function(kk) {
        return kk.toLowerCase().split(" ").reduce((function(kk, mk) {
          var Gk = mk.toLowerCase().split("-"),
            Qk = Gk[0],
            hk = Gk.slice(1).join("-");
          if (Qk && "h" === hk) return kk.flipX = !0, kk;
          if (Qk && "v" === hk) return kk.flipY = !0, kk;
          if (hk = parseFloat(hk), isNaN(hk)) return kk;
          switch (Qk) {
            case "grow":
              kk.size = kk.size + hk;
              break;
            case "shrink":
              kk.size = kk.size - hk;
              break;
            case "left":
              kk.x = kk.x - hk;
              break;
            case "right":
              kk.x = kk.x + hk;
              break;
            case "up":
              kk.y = kk.y - hk;
              break;
            case "down":
              kk.y = kk.y + hk;
              break;
            case "rotate":
              kk.rotate = kk.rotate + hk
          }
          return kk
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      rQ = {
        mixout: function() {
          return {
            parse: {
              transform: function(kk) {
                return fQ(kk)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(kk, mk) {
              var Gk = mk.getAttribute("data-fa-transform");
              return Gk && (kk.transform = fQ(Gk)), kk
            }
          }
        },
        provides: function(kk) {
          kk.generateAbstractTransformGrouping = function(kk) {
            var mk = kk.main,
              Gk = kk.transform,
              Qk = kk.containerWidth,
              hk = kk.iconWidth,
              ck = {
                transform: "translate(".concat(Qk / 2, " 256)")
              },
              xk = "translate(".concat(32 * Gk.x, ", ").concat(32 * Gk.y, ") "),
              Hk = "scale(".concat(Gk.size / 16 * (Gk.flipX ? -1 : 1), ", ").concat(Gk.size / 16 * (Gk.flipY ? -1 : 1), ") "),
              dk = "rotate(".concat(Gk.rotate, " 0 0)"),
              Zk = {
                outer: ck,
                inner: {
                  transform: "".concat(xk, " ").concat(Hk, " ").concat(dk)
                },
                path: {
                  transform: "translate(".concat(hk / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Jk({}, Zk.outer),
              children: [{
                tag: "g",
                attributes: Jk({}, Zk.inner),
                children: [{
                  tag: mk.icon.tag,
                  children: mk.icon.children,
                  attributes: Jk(Jk({}, mk.icon.attributes), Zk.path)
                }]
              }]
            }
          }
        }
      },
      sQ = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function kh(kk) {
      var mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return kk.attributes && (kk.attributes.fill || mk) && (kk.attributes.fill = "black"), kk
    }
    var mh = {
        hooks: function() {
          return {
            parseNodeAttributes: function(kk, mk) {
              var Gk = mk.getAttribute("data-fa-mask"),
                Qk = Gk ? YG(Gk.split(" ").map((function(kk) {
                  return kk.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Qk.prefix || (Qk.prefix = DG()), kk.mask = Qk, kk.maskId = mk.getAttribute("data-fa-mask-id"), kk
            }
          }
        },
        provides: function(kk) {
          kk.generateAbstractMask = function(kk) {
            var mk, Gk = kk.children,
              Qk = kk.attributes,
              hk = kk.main,
              ck = kk.mask,
              xk = kk.maskId,
              Hk = kk.transform,
              dk = hk.width,
              Zk = hk.icon,
              jk = ck.width,
              Mk = ck.icon,
              nk = function(kk) {
                var mk = kk.transform,
                  Gk = kk.containerWidth,
                  Qk = kk.iconWidth,
                  hk = {
                    transform: "translate(".concat(Gk / 2, " 256)")
                  },
                  ck = "translate(".concat(32 * mk.x, ", ").concat(32 * mk.y, ") "),
                  xk = "scale(".concat(mk.size / 16 * (mk.flipX ? -1 : 1), ", ").concat(mk.size / 16 * (mk.flipY ? -1 : 1), ") "),
                  Hk = "rotate(".concat(mk.rotate, " 0 0)");
                return {
                  outer: hk,
                  inner: {
                    transform: "".concat(ck, " ").concat(xk, " ").concat(Hk)
                  },
                  path: {
                    transform: "translate(".concat(Qk / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Hk,
                containerWidth: jk,
                iconWidth: dk
              }),
              ek = {
                tag: "rect",
                attributes: Jk(Jk({}, sQ), {}, {
                  fill: "white"
                })
              },
              Xk = Zk.children ? {
                children: Zk.children.map(kh)
              } : {},
              Uk = {
                tag: "g",
                attributes: Jk({}, nk.inner),
                children: [kh(Jk({
                  tag: Zk.tag,
                  attributes: Jk(Jk({}, Zk.attributes), nk.path)
                }, Xk))]
              },
              gk = {
                tag: "g",
                attributes: Jk({}, nk.outer),
                children: [Uk]
              },
              lk = "mask-".concat(xk || ym()),
              pk = "clip-".concat(xk || ym()),
              qk = {
                tag: "mask",
                attributes: Jk(Jk({}, sQ), {}, {
                  id: lk,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [ek, gk]
              },
              Ck = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: pk
                  },
                  children: (mk = Mk, "g" === mk.tag ? mk.children : [mk])
                }, qk]
              };
            return Gk.push(Ck, {
              tag: "rect",
              attributes: Jk({
                fill: "currentColor",
                "clip-path": "url(#".concat(pk, ")"),
                mask: "url(#".concat(lk, ")")
              }, sQ)
            }), {
              children: Gk,
              attributes: Qk
            }
          }
        }
      },
      Gh = {
        provides: function(kk) {
          var mk = !1;
          Pk.matchMedia && (mk = Pk.matchMedia("(prefers-reduced-motion: reduce)").matches), kk.missingIconAbstract = function() {
            var kk = [],
              Gk = {
                fill: "currentColor"
              },
              Qk = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            kk.push({
              tag: "path",
              attributes: Jk(Jk({}, Gk), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var hk = Jk(Jk({}, Qk), {}, {
                attributeName: "opacity"
              }),
              ck = {
                tag: "circle",
                attributes: Jk(Jk({}, Gk), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return mk || ck.children.push({
              tag: "animate",
              attributes: Jk(Jk({}, Qk), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Jk(Jk({}, hk), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), kk.push(ck), kk.push({
              tag: "path",
              attributes: Jk(Jk({}, Gk), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: mk ? [] : [{
                tag: "animate",
                attributes: Jk(Jk({}, hk), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), mk || kk.push({
              tag: "path",
              attributes: Jk(Jk({}, Gk), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Jk(Jk({}, hk), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: kk
            }
          }
        }
      };
    ! function(kk, mk) {
      var Gk = mk.mixoutsTo;
      tG = kk, BG = {}, Object.keys(NG).forEach((function(kk) {
        -1 === WG.indexOf(kk) && delete NG[kk]
      })), tG.forEach((function(kk) {
        var mk = kk.mixout ? kk.mixout() : {};
        if (Object.keys(mk).forEach((function(kk) {
            "function" === typeof mk[kk] && (Gk[kk] = mk[kk]), "object" === Mk(mk[kk]) && Object.keys(mk[kk]).forEach((function(Qk) {
              Gk[kk] || (Gk[kk] = {}), Gk[kk][Qk] = mk[kk][Qk]
            }))
          })), kk.hooks) {
          var Qk = kk.hooks();
          Object.keys(Qk).forEach((function(kk) {
            BG[kk] || (BG[kk] = []), BG[kk].push(Qk[kk])
          }))
        }
        kk.provides && kk.provides(NG)
      }))
    }([hG, DQ, aQ, wQ, EQ, yQ, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              CQ(), FQ = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            PQ(VG("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            RQ && RQ.disconnect()
          },
          watch: function(kk) {
            var mk = kk.observeMutationsRoot;
            FQ ? oQ() : PQ(VG("mutationObserverCallbacks", {
              observeMutationsRoot: mk
            }))
          }
        }
      }
    }, rQ, mh, Gh, {
      hooks: function() {
        return {
          parseNodeAttributes: function(kk, mk) {
            var Gk = mk.getAttribute("data-fa-symbol"),
              Qk = null !== Gk && ("" === Gk || Gk);
            return kk.symbol = Qk, kk
          }
        }
      }
    }], {
      mixoutsTo: rG
    });
    var Qh = rG.noAuto,
      hh = rG.config,
      ch = rG.library,
      xh = rG.dom,
      Hh = rG.parse,
      Jh = rG.findIconDefinition,
      dh = rG.toHtml,
      Zh = rG.icon,
      jh = rG.layer,
      Mh = rG.text,
      nh = rG.counter
  },
  10567: kk => {
    kk.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);