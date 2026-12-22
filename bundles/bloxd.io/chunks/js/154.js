export const id = 154;
export const ids = [154];
export const modules = {
  10424: (kk, mk, Gk) => {
    function Qk(kk) {
      return Qk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Qk(kk)
    }
    Object.defineProperty(mk, "__esModule", {
      value: !0
    }), mk.default = void 0;
    var hk = jk(Gk(1291)),
      ck = function(kk, mk) {
        if (!mk && kk && kk.__esModule) return kk;
        if (null === kk || "object" !== Qk(kk) && "function" !== typeof kk) return {
          default: kk
        };
        var Gk = Zk(mk);
        if (Gk && Gk.has(kk)) return Gk.get(kk);
        var hk = {},
          ck = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var xk in kk)
          if ("default" !== xk && Object.prototype.hasOwnProperty.call(kk, xk)) {
            var Hk = ck ? Object.getOwnPropertyDescriptor(kk, xk) : null;
            Hk && (Hk.get || Hk.set) ? Object.defineProperty(hk, xk, Hk) : hk[xk] = kk[xk]
          } hk.default = kk, Gk && Gk.set(kk, hk);
        return hk
      }(Gk(68)),
      xk = jk(Gk(7997)),
      Hk = jk(Gk(10426)),
      Jk = Gk(10434),
      dk = Gk(1322);

    function Zk(kk) {
      if ("function" !== typeof WeakMap) return null;
      var mk = new WeakMap,
        Gk = new WeakMap;
      return (Zk = function(kk) {
        return kk ? Gk : mk
      })(kk)
    }

    function jk(kk) {
      return kk && kk.__esModule ? kk : {
        default: kk
      }
    }

    function Mk(kk, mk) {
      var Gk = "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
      if (!Gk) {
        if (Array.isArray(kk) || (Gk = function(kk, mk) {
            if (!kk) return;
            if ("string" === typeof kk) return nk(kk, mk);
            var Gk = Object.prototype.toString.call(kk).slice(8, -1);
            "Object" === Gk && kk.constructor && (Gk = kk.constructor.name);
            if ("Map" === Gk || "Set" === Gk) return Array.from(kk);
            if ("Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk)) return nk(kk, mk)
          }(kk)) || mk && kk && "number" === typeof kk.length) {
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

    function nk(kk, mk) {
      (null == mk || mk > kk.length) && (mk = kk.length);
      for (var Gk = 0, Qk = new Array(mk); Gk < mk; Gk++) Qk[Gk] = kk[Gk];
      return Qk
    }

    function ek(kk, mk) {
      for (var Gk = 0; Gk < mk.length; Gk++) {
        var Qk = mk[Gk];
        Qk.enumerable = Qk.enumerable || !1, Qk.configurable = !0, "value" in Qk && (Qk.writable = !0), Object.defineProperty(kk, Qk.key, Qk)
      }
    }

    function Xk(kk, mk) {
      return Xk = Object.setPrototypeOf || function(kk, mk) {
        return kk.__proto__ = mk, kk
      }, Xk(kk, mk)
    }

    function Uk(kk) {
      var mk = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (kk) {
          return !1
        }
      }();
      return function() {
        var Gk, hk = lk(kk);
        if (mk) {
          var ck = lk(this).constructor;
          Gk = Reflect.construct(hk, arguments, ck)
        } else Gk = hk.apply(this, arguments);
        return function(kk, mk) {
          if (mk && ("object" === Qk(mk) || "function" === typeof mk)) return mk;
          if (void 0 !== mk) throw new TypeError("Derived constructors may only return object or undefined");
          return gk(kk)
        }(this, Gk)
      }
    }

    function gk(kk) {
      if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return kk
    }

    function lk(kk) {
      return lk = Object.setPrototypeOf ? Object.getPrototypeOf : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, lk(kk)
    }

    function pk(kk, mk, Gk) {
      return mk in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }
    var qk = {
        orientation: {
          horizontal: {
            dimension: "width",
            direction: "left",
            reverseDirection: "right",
            coordinate: "x"
          },
          vertical: {
            dimension: "height",
            direction: "top",
            reverseDirection: "bottom",
            coordinate: "y"
          }
        }
      },
      Ck = function(kk) {
        ! function(kk, mk) {
          if ("function" !== typeof mk && null !== mk) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(kk, "prototype", {
            value: Object.create(mk && mk.prototype, {
              constructor: {
                value: kk,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), mk && Xk(kk, mk)
        }(xk, kk);
        var mk, Gk, Qk, ck = Uk(xk);

        function xk(kk, mk) {
          var Gk;
          return function(kk, mk) {
            if (!(kk instanceof mk)) throw new TypeError("Cannot call a class as a function")
          }(this, xk), pk(gk(Gk = ck.call(this, kk, mk)), "handleFormat", (function(kk) {
            var mk = Gk.props.format;
            return mk ? mk(kk) : kk
          })), pk(gk(Gk), "handleUpdate", (function() {
            if (Gk.slider) {
              var kk = Gk.props.orientation,
                mk = (0, Jk.capitalize)(qk.orientation[kk].dimension),
                Qk = Gk.slider["offset".concat(mk)],
                hk = Gk.handle["offset".concat(mk)];
              Gk.setState({
                limit: Qk - hk,
                grab: hk / 2
              })
            }
          })), pk(gk(Gk), "handleStart", (function(kk) {
            var mk = Gk.props.onChangeStart;
            document.addEventListener("mousemove", Gk.handleDrag), document.addEventListener("mouseup", Gk.handleEnd), Gk.setState({
              active: !0
            }, (function() {
              mk && mk(kk)
            }))
          })), pk(gk(Gk), "handleDrag", (function(kk) {
            kk.stopPropagation();
            var mk = Gk.props.onChange,
              Qk = kk.target,
              hk = Qk.className,
              ck = Qk.classList,
              xk = Qk.dataset;
            if (mk && "rangeslider__labels" !== hk) {
              var Hk = Gk.position(kk);
              ck && ck.contains("rangeslider__label-item") && xk.value && (Hk = parseFloat(xk.value)), mk && mk(Hk, kk)
            }
          })), pk(gk(Gk), "handleEnd", (function(kk) {
            var mk = Gk.props.onChangeComplete;
            Gk.setState({
              active: !1
            }, (function() {
              mk && mk(kk)
            })), document.removeEventListener("mousemove", Gk.handleDrag), document.removeEventListener("mouseup", Gk.handleEnd)
          })), pk(gk(Gk), "handleKeyDown", (function(kk) {
            kk.preventDefault();
            var mk, Qk = kk.keyCode,
              hk = Gk.props,
              ck = hk.value,
              xk = hk.min,
              Hk = hk.max,
              Jk = hk.step,
              dk = hk.onChange;
            switch (Qk) {
              case 38:
              case 39:
                mk = ck + Jk > Hk ? Hk : ck + Jk, dk && dk(mk, kk);
                break;
              case 37:
              case 40:
                mk = ck - Jk < xk ? xk : ck - Jk, dk && dk(mk, kk)
            }
          })), pk(gk(Gk), "getPositionFromValue", (function(kk) {
            var mk = Gk.state.limit,
              Qk = Gk.props,
              hk = Qk.min,
              ck = (kk - hk) / (Qk.max - hk);
            return Math.round(ck * mk)
          })), pk(gk(Gk), "getValueFromPosition", (function(kk) {
            var mk = Gk.state.limit,
              Qk = Gk.props,
              hk = Qk.orientation,
              ck = Qk.min,
              xk = Qk.max,
              Hk = Qk.step,
              dk = (0, Jk.clamp)(kk, 0, mk) / (mk || 1),
              Zk = Hk * Math.round(dk * (xk - ck) / Hk),
              jk = "horizontal" === hk ? Zk + ck : xk - Zk;
            return (0, Jk.clamp)(jk, ck, xk)
          })), pk(gk(Gk), "position", (function(kk) {
            var mk = Gk.state.grab,
              Qk = Gk.props,
              hk = Qk.orientation,
              ck = Qk.reverse,
              xk = Gk.slider,
              Hk = qk.orientation[hk].coordinate,
              dk = ck ? qk.orientation[hk].reverseDirection : qk.orientation[hk].direction,
              Zk = "client".concat((0, Jk.capitalize)(Hk)),
              jk = kk.touches ? kk.touches[0][Zk] : kk[Zk],
              Mk = xk.getBoundingClientRect()[dk],
              nk = ck ? Mk - jk - mk : jk - Mk - mk;
            return Gk.getValueFromPosition(nk)
          })), pk(gk(Gk), "coordinates", (function(kk) {
            var mk = Gk.state,
              Qk = mk.limit,
              hk = mk.grab,
              ck = Gk.props.orientation,
              xk = Gk.getValueFromPosition(kk),
              Hk = Gk.getPositionFromValue(xk),
              Jk = "horizontal" === ck ? Hk + hk : Hk;
            return {
              fill: "horizontal" === ck ? Jk : Qk - Jk,
              handle: Jk,
              label: Jk
            }
          })), pk(gk(Gk), "renderLabels", (function(kk) {
            return (0, dk.jsx)("ul", {
              ref: function(kk) {
                Gk.labels = kk
              },
              className: (0, hk.default)("rangeslider__labels"),
              children: kk
            })
          })), Gk.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Gk
        }
        return mk = xk, (Gk = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Hk.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var kk = this,
              mk = this.props,
              Gk = mk.value,
              Qk = mk.orientation,
              ck = mk.className,
              xk = mk.tooltip,
              Hk = mk.reverse,
              Jk = mk.labels,
              Zk = mk.min,
              jk = mk.max,
              nk = mk.handleLabel,
              ek = this.state.active,
              Xk = qk.orientation[Qk].dimension,
              Uk = Hk ? qk.orientation[Qk].reverseDirection : qk.orientation[Qk].direction,
              gk = this.getPositionFromValue(Gk),
              lk = this.coordinates(gk),
              Ck = pk({}, Xk, "".concat(lk.fill, "px")),
              Rk = pk({}, Uk, "".concat(lk.handle, "px")),
              Pk = xk && ek,
              Lk = [],
              ik = Object.keys(Jk);
            if (ik.length > 0) {
              var Ik, Tk = Mk(ik = ik.sort((function(kk, mk) {
                return Hk ? kk - mk : mk - kk
              })));
              try {
                for (Tk.s(); !(Ik = Tk.n()).done;) {
                  var vk = Ik.value,
                    Sk = this.getPositionFromValue(vk),
                    uk = this.coordinates(Sk),
                    Dk = pk({}, Uk, "".concat(uk.label, "px"));
                  Lk.push((0, dk.jsx)("li", {
                    className: (0, hk.default)("rangeslider__label-item"),
                    "data-value": vk,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Dk,
                    children: this.props.labels[vk]
                  }, vk))
                }
              } catch (ak) {
                Tk.e(ak)
              } finally {
                Tk.f()
              }
            }
            return (0, dk.jsxs)("div", {
              ref: function(mk) {
                kk.slider = mk
              },
              className: (0, hk.default)("rangeslider", "rangeslider-".concat(Qk), {
                "rangeslider-reverse": Hk
              }, ck),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Zk,
              "aria-valuemax": jk,
              "aria-valuenow": Gk,
              "aria-orientation": Qk,
              children: [(0, dk.jsx)("div", {
                className: "rangeslider__fill",
                style: Ck
              }), (0, dk.jsxs)("div", {
                ref: function(mk) {
                  kk.handle = mk
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Rk,
                tabIndex: 0,
                children: [Pk && (0, dk.jsx)("div", {
                  ref: function(mk) {
                    kk.tooltip = mk
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, dk.jsx)("span", {
                    children: this.handleFormat(Gk)
                  })
                }), (0, dk.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: nk
                })]
              }), Jk && this.renderLabels(Lk)]
            })
          }
        }]) && ek(mk.prototype, Gk), Qk && ek(mk, Qk), Object.defineProperty(mk, "prototype", {
          writable: !1
        }), xk
      }(ck.Component);
    pk(Ck, "propTypes", {
      min: xk.default.number,
      max: xk.default.number,
      step: xk.default.number,
      value: xk.default.number,
      orientation: xk.default.string,
      tooltip: xk.default.bool,
      reverse: xk.default.bool,
      labels: xk.default.object,
      handleLabel: xk.default.string,
      format: xk.default.func,
      onChangeStart: xk.default.func,
      onChange: xk.default.func,
      onChangeComplete: xk.default.func
    }), pk(Ck, "defaultProps", {
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      orientation: "horizontal",
      tooltip: !0,
      reverse: !1,
      labels: {},
      handleLabel: ""
    });
    var Rk = Ck;
    mk.default = Rk
  },
  10416: (kk, mk, Gk) => {
    var Qk;
    mk.e = void 0;
    var hk = ((Qk = Gk(10424)) && Qk.__esModule ? Qk : {
      default: Qk
    }).default;
    mk.e = hk
  },
  10434: (kk, mk) => {
    Object.defineProperty(mk, "__esModule", {
      value: !0
    }), mk.capitalize = function(kk) {
      return kk.charAt(0).toUpperCase() + kk.substr(1)
    }, mk.clamp = function(kk, mk, Gk) {
      return Math.min(Math.max(kk, mk), Gk)
    }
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
  10426: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Lk
    });
    var Qk = function() {
        if ("undefined" !== typeof Map) return Map;

        function kk(kk, mk) {
          var Gk = -1;
          return kk.some((function(kk, Qk) {
            return kk[0] === mk && (Gk = Qk, !0)
          })), Gk
        }
        return function() {
          function mk() {
            this.__entries__ = []
          }
          return Object.defineProperty(mk.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), mk.prototype.get = function(mk) {
            var Gk = kk(this.__entries__, mk),
              Qk = this.__entries__[Gk];
            return Qk && Qk[1]
          }, mk.prototype.set = function(mk, Gk) {
            var Qk = kk(this.__entries__, mk);
            ~Qk ? this.__entries__[Qk][1] = Gk : this.__entries__.push([mk, Gk])
          }, mk.prototype.delete = function(mk) {
            var Gk = this.__entries__,
              Qk = kk(Gk, mk);
            ~Qk && Gk.splice(Qk, 1)
          }, mk.prototype.has = function(mk) {
            return !!~kk(this.__entries__, mk)
          }, mk.prototype.clear = function() {
            this.__entries__.splice(0)
          }, mk.prototype.forEach = function(kk, mk) {
            void 0 === mk && (mk = null);
            for (var Gk = 0, Qk = this.__entries__; Gk < Qk.length; Gk++) {
              var hk = Qk[Gk];
              kk.call(mk, hk[1], hk[0])
            }
          }, mk
        }()
      }(),
      hk = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      ck = "undefined" !== typeof Gk.g && Gk.g.Math === Math ? Gk.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      xk = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(ck) : function(kk) {
        return setTimeout((function() {
          return kk(Date.now())
        }), 1e3 / 60)
      };
    var Hk = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Jk = "undefined" !== typeof MutationObserver,
      dk = function() {
        function kk() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(kk, mk) {
            var Gk = !1,
              Qk = !1,
              hk = 0;

            function ck() {
              Gk && (Gk = !1, kk()), Qk && Jk()
            }

            function Hk() {
              xk(ck)
            }

            function Jk() {
              var kk = Date.now();
              if (Gk) {
                if (kk - hk < 2) return;
                Qk = !0
              } else Gk = !0, Qk = !1, setTimeout(Hk, mk);
              hk = kk
            }
            return Jk
          }(this.refresh.bind(this), 20)
        }
        return kk.prototype.addObserver = function(kk) {
          ~this.observers_.indexOf(kk) || this.observers_.push(kk), this.connected_ || this.connect_()
        }, kk.prototype.removeObserver = function(kk) {
          var mk = this.observers_,
            Gk = mk.indexOf(kk);
          ~Gk && mk.splice(Gk, 1), !mk.length && this.connected_ && this.disconnect_()
        }, kk.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, kk.prototype.updateObservers_ = function() {
          var kk = this.observers_.filter((function(kk) {
            return kk.gatherActive(), kk.hasActive()
          }));
          return kk.forEach((function(kk) {
            return kk.broadcastActive()
          })), kk.length > 0
        }, kk.prototype.connect_ = function() {
          hk && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Jk ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, kk.prototype.disconnect_ = function() {
          hk && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, kk.prototype.onTransitionEnd_ = function(kk) {
          var mk = kk.propertyName,
            Gk = void 0 === mk ? "" : mk;
          Hk.some((function(kk) {
            return !!~Gk.indexOf(kk)
          })) && this.refresh()
        }, kk.getInstance = function() {
          return this.instance_ || (this.instance_ = new kk), this.instance_
        }, kk.instance_ = null, kk
      }(),
      Zk = function(kk, mk) {
        for (var Gk = 0, Qk = Object.keys(mk); Gk < Qk.length; Gk++) {
          var hk = Qk[Gk];
          Object.defineProperty(kk, hk, {
            value: mk[hk],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return kk
      },
      jk = function(kk) {
        return kk && kk.ownerDocument && kk.ownerDocument.defaultView || ck
      },
      Mk = lk(0, 0, 0, 0);

    function nk(kk) {
      return parseFloat(kk) || 0
    }

    function ek(kk) {
      for (var mk = [], Gk = 1; Gk < arguments.length; Gk++) mk[Gk - 1] = arguments[Gk];
      return mk.reduce((function(mk, Gk) {
        return mk + nk(kk["border-" + Gk + "-width"])
      }), 0)
    }

    function Xk(kk) {
      var mk = kk.clientWidth,
        Gk = kk.clientHeight;
      if (!mk && !Gk) return Mk;
      var Qk = jk(kk).getComputedStyle(kk),
        hk = function(kk) {
          for (var mk = {}, Gk = 0, Qk = ["top", "right", "bottom", "left"]; Gk < Qk.length; Gk++) {
            var hk = Qk[Gk],
              ck = kk["padding-" + hk];
            mk[hk] = nk(ck)
          }
          return mk
        }(Qk),
        ck = hk.left + hk.right,
        xk = hk.top + hk.bottom,
        Hk = nk(Qk.width),
        Jk = nk(Qk.height);
      if ("border-box" === Qk.boxSizing && (Math.round(Hk + ck) !== mk && (Hk -= ek(Qk, "left", "right") + ck), Math.round(Jk + xk) !== Gk && (Jk -= ek(Qk, "top", "bottom") + xk)), ! function(kk) {
          return kk === jk(kk).document.documentElement
        }(kk)) {
        var dk = Math.round(Hk + ck) - mk,
          Zk = Math.round(Jk + xk) - Gk;
        1 !== Math.abs(dk) && (Hk -= dk), 1 !== Math.abs(Zk) && (Jk -= Zk)
      }
      return lk(hk.left, hk.top, Hk, Jk)
    }
    var Uk = "undefined" !== typeof SVGGraphicsElement ? function(kk) {
      return kk instanceof jk(kk).SVGGraphicsElement
    } : function(kk) {
      return kk instanceof jk(kk).SVGElement && "function" === typeof kk.getBBox
    };

    function gk(kk) {
      return hk ? Uk(kk) ? function(kk) {
        var mk = kk.getBBox();
        return lk(0, 0, mk.width, mk.height)
      }(kk) : Xk(kk) : Mk
    }

    function lk(kk, mk, Gk, Qk) {
      return {
        x: kk,
        y: mk,
        width: Gk,
        height: Qk
      }
    }
    var pk = function() {
        function kk(kk) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = lk(0, 0, 0, 0), this.target = kk
        }
        return kk.prototype.isActive = function() {
          var kk = gk(this.target);
          return this.contentRect_ = kk, kk.width !== this.broadcastWidth || kk.height !== this.broadcastHeight
        }, kk.prototype.broadcastRect = function() {
          var kk = this.contentRect_;
          return this.broadcastWidth = kk.width, this.broadcastHeight = kk.height, kk
        }, kk
      }(),
      qk = function(kk, mk) {
        var Gk = function(kk) {
          var mk = kk.x,
            Gk = kk.y,
            Qk = kk.width,
            hk = kk.height,
            ck = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            xk = Object.create(ck.prototype);
          return Zk(xk, {
            x: mk,
            y: Gk,
            width: Qk,
            height: hk,
            top: Gk,
            right: mk + Qk,
            bottom: hk + Gk,
            left: mk
          }), xk
        }(mk);
        Zk(this, {
          target: kk,
          contentRect: Gk
        })
      },
      Ck = function() {
        function kk(kk, mk, Gk) {
          if (this.activeObservations_ = [], this.observations_ = new Qk, "function" !== typeof kk) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = kk, this.controller_ = mk, this.callbackCtx_ = Gk
        }
        return kk.prototype.observe = function(kk) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(kk instanceof jk(kk).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var mk = this.observations_;
            mk.has(kk) || (mk.set(kk, new pk(kk)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, kk.prototype.unobserve = function(kk) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(kk instanceof jk(kk).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var mk = this.observations_;
            mk.has(kk) && (mk.delete(kk), mk.size || this.controller_.removeObserver(this))
          }
        }, kk.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, kk.prototype.gatherActive = function() {
          var kk = this;
          this.clearActive(), this.observations_.forEach((function(mk) {
            mk.isActive() && kk.activeObservations_.push(mk)
          }))
        }, kk.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var kk = this.callbackCtx_,
              mk = this.activeObservations_.map((function(kk) {
                return new qk(kk.target, kk.broadcastRect())
              }));
            this.callback_.call(kk, mk, kk), this.clearActive()
          }
        }, kk.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, kk.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, kk
      }(),
      Rk = "undefined" !== typeof WeakMap ? new WeakMap : new Qk,
      Pk = function kk(mk) {
        if (!(this instanceof kk)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Gk = dk.getInstance(),
          Qk = new Ck(mk, Gk, this);
        Rk.set(this, Qk)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(kk) {
      Pk.prototype[kk] = function() {
        var mk;
        return (mk = Rk.get(this))[kk].apply(mk, arguments)
      }
    }));
    const Lk = "undefined" !== typeof ck.ResizeObserver ? ck.ResizeObserver : Pk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);