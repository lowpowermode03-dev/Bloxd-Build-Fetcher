export const id = 158;
export const ids = [158];
export const modules = {
  10957: (hh, bh, Bh) => {
    function xh(hh) {
      return xh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
        return typeof hh
      } : function(hh) {
        return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
      }, xh(hh)
    }
    Object.defineProperty(bh, "__esModule", {
      value: !0
    }), bh.default = void 0;
    var Vh = oh(Bh(1326)),
      kh = function(hh, bh) {
        if (!bh && hh && hh.__esModule) return hh;
        if (null === hh || "object" !== xh(hh) && "function" !== typeof hh) return {
          default: hh
        };
        var Bh = nh(bh);
        if (Bh && Bh.has(hh)) return Bh.get(hh);
        var Vh = {},
          kh = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Oh in hh)
          if ("default" !== Oh && Object.prototype.hasOwnProperty.call(hh, Oh)) {
            var vh = kh ? Object.getOwnPropertyDescriptor(hh, Oh) : null;
            vh && (vh.get || vh.set) ? Object.defineProperty(Vh, Oh, vh) : Vh[Oh] = hh[Oh]
          } Vh.default = hh, Bh && Bh.set(hh, Vh);
        return Vh
      }(Bh(52)),
      Oh = oh(Bh(8568)),
      vh = oh(Bh(10963)),
      Zh = Bh(10972),
      Rh = Bh(1364);

    function nh(hh) {
      if ("function" !== typeof WeakMap) return null;
      var bh = new WeakMap,
        Bh = new WeakMap;
      return (nh = function(hh) {
        return hh ? Bh : bh
      })(hh)
    }

    function oh(hh) {
      return hh && hh.__esModule ? hh : {
        default: hh
      }
    }

    function Wh(hh, bh) {
      var Bh = "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
      if (!Bh) {
        if (Array.isArray(hh) || (Bh = function(hh, bh) {
            if (!hh) return;
            if ("string" === typeof hh) return Th(hh, bh);
            var Bh = Object.prototype.toString.call(hh).slice(8, -1);
            "Object" === Bh && hh.constructor && (Bh = hh.constructor.name);
            if ("Map" === Bh || "Set" === Bh) return Array.from(hh);
            if ("Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh)) return Th(hh, bh)
          }(hh)) || bh && hh && "number" === typeof hh.length) {
          Bh && (hh = Bh);
          var xh = 0,
            Vh = function() {};
          return {
            s: Vh,
            n: function() {
              return xh >= hh.length ? {
                done: !0
              } : {
                done: !1,
                value: hh[xh++]
              }
            },
            e: function(hh) {
              throw hh
            },
            f: Vh
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var kh, Oh = !0,
        vh = !1;
      return {
        s: function() {
          Bh = Bh.call(hh)
        },
        n: function() {
          var hh = Bh.next();
          return Oh = hh.done, hh
        },
        e: function(hh) {
          vh = !0, kh = hh
        },
        f: function() {
          try {
            Oh || null == Bh.return || Bh.return()
          } finally {
            if (vh) throw kh
          }
        }
      }
    }

    function Th(hh, bh) {
      (null == bh || bh > hh.length) && (bh = hh.length);
      for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
      return xh
    }

    function Hh(hh, bh) {
      for (var Bh = 0; Bh < bh.length; Bh++) {
        var xh = bh[Bh];
        xh.enumerable = xh.enumerable || !1, xh.configurable = !0, "value" in xh && (xh.writable = !0), Object.defineProperty(hh, xh.key, xh)
      }
    }

    function th(hh, bh) {
      return th = Object.setPrototypeOf || function(hh, bh) {
        return hh.__proto__ = bh, hh
      }, th(hh, bh)
    }

    function fh(hh) {
      var bh = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (hh) {
          return !1
        }
      }();
      return function() {
        var Bh, Vh = Kh(hh);
        if (bh) {
          var kh = Kh(this).constructor;
          Bh = Reflect.construct(Vh, arguments, kh)
        } else Bh = Vh.apply(this, arguments);
        return function(hh, bh) {
          if (bh && ("object" === xh(bh) || "function" === typeof bh)) return bh;
          if (void 0 !== bh) throw new TypeError("Derived constructors may only return object or undefined");
          return Xh(hh)
        }(this, Bh)
      }
    }

    function Xh(hh) {
      if (void 0 === hh) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return hh
    }

    function Kh(hh) {
      return Kh = Object.setPrototypeOf ? Object.getPrototypeOf : function(hh) {
        return hh.__proto__ || Object.getPrototypeOf(hh)
      }, Kh(hh)
    }

    function mh(hh, bh, Bh) {
      return bh in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }
    var wh = {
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
      lh = function(hh) {
        ! function(hh, bh) {
          if ("function" !== typeof bh && null !== bh) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(hh, "prototype", {
            value: Object.create(bh && bh.prototype, {
              constructor: {
                value: hh,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), bh && th(hh, bh)
        }(Oh, hh);
        var bh, Bh, xh, kh = fh(Oh);

        function Oh(hh, bh) {
          var Bh;
          return function(hh, bh) {
            if (!(hh instanceof bh)) throw new TypeError("Cannot call a class as a function")
          }(this, Oh), mh(Xh(Bh = kh.call(this, hh, bh)), "handleFormat", (function(hh) {
            var bh = Bh.props.format;
            return bh ? bh(hh) : hh
          })), mh(Xh(Bh), "handleUpdate", (function() {
            if (Bh.slider) {
              var hh = Bh.props.orientation,
                bh = (0, Zh.capitalize)(wh.orientation[hh].dimension),
                xh = Bh.slider["offset".concat(bh)],
                Vh = Bh.handle["offset".concat(bh)];
              Bh.setState({
                limit: xh - Vh,
                grab: Vh / 2
              })
            }
          })), mh(Xh(Bh), "handleStart", (function(hh) {
            var bh = Bh.props.onChangeStart;
            document.addEventListener("mousemove", Bh.handleDrag), document.addEventListener("mouseup", Bh.handleEnd), Bh.setState({
              active: !0
            }, (function() {
              bh && bh(hh)
            }))
          })), mh(Xh(Bh), "handleDrag", (function(hh) {
            hh.stopPropagation();
            var bh = Bh.props.onChange,
              xh = hh.target,
              Vh = xh.className,
              kh = xh.classList,
              Oh = xh.dataset;
            if (bh && "rangeslider__labels" !== Vh) {
              var vh = Bh.position(hh);
              kh && kh.contains("rangeslider__label-item") && Oh.value && (vh = parseFloat(Oh.value)), bh && bh(vh, hh)
            }
          })), mh(Xh(Bh), "handleEnd", (function(hh) {
            var bh = Bh.props.onChangeComplete;
            Bh.setState({
              active: !1
            }, (function() {
              bh && bh(hh)
            })), document.removeEventListener("mousemove", Bh.handleDrag), document.removeEventListener("mouseup", Bh.handleEnd)
          })), mh(Xh(Bh), "handleKeyDown", (function(hh) {
            hh.preventDefault();
            var bh, xh = hh.keyCode,
              Vh = Bh.props,
              kh = Vh.value,
              Oh = Vh.min,
              vh = Vh.max,
              Zh = Vh.step,
              Rh = Vh.onChange;
            switch (xh) {
              case 38:
              case 39:
                bh = kh + Zh > vh ? vh : kh + Zh, Rh && Rh(bh, hh);
                break;
              case 37:
              case 40:
                bh = kh - Zh < Oh ? Oh : kh - Zh, Rh && Rh(bh, hh)
            }
          })), mh(Xh(Bh), "getPositionFromValue", (function(hh) {
            var bh = Bh.state.limit,
              xh = Bh.props,
              Vh = xh.min,
              kh = (hh - Vh) / (xh.max - Vh);
            return Math.round(kh * bh)
          })), mh(Xh(Bh), "getValueFromPosition", (function(hh) {
            var bh = Bh.state.limit,
              xh = Bh.props,
              Vh = xh.orientation,
              kh = xh.min,
              Oh = xh.max,
              vh = xh.step,
              Rh = (0, Zh.clamp)(hh, 0, bh) / (bh || 1),
              nh = vh * Math.round(Rh * (Oh - kh) / vh),
              oh = "horizontal" === Vh ? nh + kh : Oh - nh;
            return (0, Zh.clamp)(oh, kh, Oh)
          })), mh(Xh(Bh), "position", (function(hh) {
            var bh = Bh.state.grab,
              xh = Bh.props,
              Vh = xh.orientation,
              kh = xh.reverse,
              Oh = Bh.slider,
              vh = wh.orientation[Vh].coordinate,
              Rh = kh ? wh.orientation[Vh].reverseDirection : wh.orientation[Vh].direction,
              nh = "client".concat((0, Zh.capitalize)(vh)),
              oh = hh.touches ? hh.touches[0][nh] : hh[nh],
              Wh = Oh.getBoundingClientRect()[Rh],
              Th = kh ? Wh - oh - bh : oh - Wh - bh;
            return Bh.getValueFromPosition(Th)
          })), mh(Xh(Bh), "coordinates", (function(hh) {
            var bh = Bh.state,
              xh = bh.limit,
              Vh = bh.grab,
              kh = Bh.props.orientation,
              Oh = Bh.getValueFromPosition(hh),
              vh = Bh.getPositionFromValue(Oh),
              Zh = "horizontal" === kh ? vh + Vh : vh;
            return {
              fill: "horizontal" === kh ? Zh : xh - Zh,
              handle: Zh,
              label: Zh
            }
          })), mh(Xh(Bh), "renderLabels", (function(hh) {
            return (0, Rh.jsx)("ul", {
              ref: function(hh) {
                Bh.labels = hh
              },
              className: (0, Vh.default)("rangeslider__labels"),
              children: hh
            })
          })), Bh.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Bh
        }
        return bh = Oh, (Bh = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new vh.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var hh = this,
              bh = this.props,
              Bh = bh.value,
              xh = bh.orientation,
              kh = bh.className,
              Oh = bh.tooltip,
              vh = bh.reverse,
              Zh = bh.labels,
              nh = bh.min,
              oh = bh.max,
              Th = bh.handleLabel,
              Hh = this.state.active,
              th = wh.orientation[xh].dimension,
              fh = vh ? wh.orientation[xh].reverseDirection : wh.orientation[xh].direction,
              Xh = this.getPositionFromValue(Bh),
              Kh = this.coordinates(Xh),
              lh = mh({}, th, "".concat(Kh.fill, "px")),
              Ch = mh({}, fh, "".concat(Kh.handle, "px")),
              ih = Oh && Hh,
              Yh = [],
              Qh = Object.keys(Zh);
            if (Qh.length > 0) {
              var Lh, ph = Wh(Qh = Qh.sort((function(hh, bh) {
                return vh ? hh - bh : bh - hh
              })));
              try {
                for (ph.s(); !(Lh = ph.n()).done;) {
                  var dh = Lh.value,
                    Ih = this.getPositionFromValue(dh),
                    Jh = this.coordinates(Ih),
                    Sh = mh({}, fh, "".concat(Jh.label, "px"));
                  Yh.push((0, Rh.jsx)("li", {
                    className: (0, Vh.default)("rangeslider__label-item"),
                    "data-value": dh,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Sh,
                    children: this.props.labels[dh]
                  }, dh))
                }
              } catch (ah) {
                ph.e(ah)
              } finally {
                ph.f()
              }
            }
            return (0, Rh.jsxs)("div", {
              ref: function(bh) {
                hh.slider = bh
              },
              className: (0, Vh.default)("rangeslider", "rangeslider-".concat(xh), {
                "rangeslider-reverse": vh
              }, kh),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": nh,
              "aria-valuemax": oh,
              "aria-valuenow": Bh,
              "aria-orientation": xh,
              children: [(0, Rh.jsx)("div", {
                className: "rangeslider__fill",
                style: lh
              }), (0, Rh.jsxs)("div", {
                ref: function(bh) {
                  hh.handle = bh
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Ch,
                tabIndex: 0,
                children: [ih && (0, Rh.jsx)("div", {
                  ref: function(bh) {
                    hh.tooltip = bh
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Rh.jsx)("span", {
                    children: this.handleFormat(Bh)
                  })
                }), (0, Rh.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Th
                })]
              }), Zh && this.renderLabels(Yh)]
            })
          }
        }]) && Hh(bh.prototype, Bh), xh && Hh(bh, xh), Object.defineProperty(bh, "prototype", {
          writable: !1
        }), Oh
      }(kh.Component);
    mh(lh, "propTypes", {
      min: Oh.default.number,
      max: Oh.default.number,
      step: Oh.default.number,
      value: Oh.default.number,
      orientation: Oh.default.string,
      tooltip: Oh.default.bool,
      reverse: Oh.default.bool,
      labels: Oh.default.object,
      handleLabel: Oh.default.string,
      format: Oh.default.func,
      onChangeStart: Oh.default.func,
      onChange: Oh.default.func,
      onChangeComplete: Oh.default.func
    }), mh(lh, "defaultProps", {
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
    var Ch = lh;
    bh.default = Ch
  },
  10954: (hh, bh, Bh) => {
    var xh;
    bh.e = void 0;
    var Vh = ((xh = Bh(10957)) && xh.__esModule ? xh : {
      default: xh
    }).default;
    bh.e = Vh
  },
  10972: (hh, bh) => {
    Object.defineProperty(bh, "__esModule", {
      value: !0
    }), bh.capitalize = function(hh) {
      return hh.charAt(0).toUpperCase() + hh.substr(1)
    }, bh.clamp = function(hh, bh, Bh) {
      return Math.min(Math.max(hh, bh), Bh)
    }
  },
  8573: (hh, bh, Bh) => {
    var xh = Bh(8578);

    function Vh() {}

    function kh() {}
    kh.resetWarningCache = Vh, hh.exports = function() {
      function hh(hh, bh, Bh, Vh, kh, Oh) {
        if (Oh !== xh) {
          var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vh.name = "Invariant Violation", vh
        }
      }

      function bh() {
        return hh
      }
      hh.isRequired = hh;
      var Bh = {
        array: hh,
        bigint: hh,
        bool: hh,
        func: hh,
        number: hh,
        object: hh,
        string: hh,
        symbol: hh,
        any: hh,
        arrayOf: bh,
        element: hh,
        elementType: hh,
        instanceOf: bh,
        node: hh,
        objectOf: bh,
        oneOf: bh,
        oneOfType: bh,
        shape: bh,
        exact: bh,
        checkPropTypes: kh,
        resetWarningCache: Vh
      };
      return Bh.PropTypes = Bh, Bh
    }
  },
  8568: (hh, bh, Bh) => {
    hh.exports = Bh(8573)()
  },
  8578: hh => {
    hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10963: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Yh
    });
    var xh = function() {
        if ("undefined" !== typeof Map) return Map;

        function hh(hh, bh) {
          var Bh = -1;
          return hh.some((function(hh, xh) {
            return hh[0] === bh && (Bh = xh, !0)
          })), Bh
        }
        return function() {
          function bh() {
            this.__entries__ = []
          }
          return Object.defineProperty(bh.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), bh.prototype.get = function(bh) {
            var Bh = hh(this.__entries__, bh),
              xh = this.__entries__[Bh];
            return xh && xh[1]
          }, bh.prototype.set = function(bh, Bh) {
            var xh = hh(this.__entries__, bh);
            ~xh ? this.__entries__[xh][1] = Bh : this.__entries__.push([bh, Bh])
          }, bh.prototype.delete = function(bh) {
            var Bh = this.__entries__,
              xh = hh(Bh, bh);
            ~xh && Bh.splice(xh, 1)
          }, bh.prototype.has = function(bh) {
            return !!~hh(this.__entries__, bh)
          }, bh.prototype.clear = function() {
            this.__entries__.splice(0)
          }, bh.prototype.forEach = function(hh, bh) {
            void 0 === bh && (bh = null);
            for (var Bh = 0, xh = this.__entries__; Bh < xh.length; Bh++) {
              var Vh = xh[Bh];
              hh.call(bh, Vh[1], Vh[0])
            }
          }, bh
        }()
      }(),
      Vh = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      kh = "undefined" !== typeof Bh.g && Bh.g.Math === Math ? Bh.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Oh = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(kh) : function(hh) {
        return setTimeout((function() {
          return hh(Date.now())
        }), 1e3 / 60)
      };
    var vh = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Zh = "undefined" !== typeof MutationObserver,
      Rh = function() {
        function hh() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(hh, bh) {
            var Bh = !1,
              xh = !1,
              Vh = 0;

            function kh() {
              Bh && (Bh = !1, hh()), xh && Zh()
            }

            function vh() {
              Oh(kh)
            }

            function Zh() {
              var hh = Date.now();
              if (Bh) {
                if (hh - Vh < 2) return;
                xh = !0
              } else Bh = !0, xh = !1, setTimeout(vh, bh);
              Vh = hh
            }
            return Zh
          }(this.refresh.bind(this), 20)
        }
        return hh.prototype.addObserver = function(hh) {
          ~this.observers_.indexOf(hh) || this.observers_.push(hh), this.connected_ || this.connect_()
        }, hh.prototype.removeObserver = function(hh) {
          var bh = this.observers_,
            Bh = bh.indexOf(hh);
          ~Bh && bh.splice(Bh, 1), !bh.length && this.connected_ && this.disconnect_()
        }, hh.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, hh.prototype.updateObservers_ = function() {
          var hh = this.observers_.filter((function(hh) {
            return hh.gatherActive(), hh.hasActive()
          }));
          return hh.forEach((function(hh) {
            return hh.broadcastActive()
          })), hh.length > 0
        }, hh.prototype.connect_ = function() {
          Vh && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Zh ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, hh.prototype.disconnect_ = function() {
          Vh && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, hh.prototype.onTransitionEnd_ = function(hh) {
          var bh = hh.propertyName,
            Bh = void 0 === bh ? "" : bh;
          vh.some((function(hh) {
            return !!~Bh.indexOf(hh)
          })) && this.refresh()
        }, hh.getInstance = function() {
          return this.instance_ || (this.instance_ = new hh), this.instance_
        }, hh.instance_ = null, hh
      }(),
      nh = function(hh, bh) {
        for (var Bh = 0, xh = Object.keys(bh); Bh < xh.length; Bh++) {
          var Vh = xh[Bh];
          Object.defineProperty(hh, Vh, {
            value: bh[Vh],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return hh
      },
      oh = function(hh) {
        return hh && hh.ownerDocument && hh.ownerDocument.defaultView || kh
      },
      Wh = Kh(0, 0, 0, 0);

    function Th(hh) {
      return parseFloat(hh) || 0
    }

    function Hh(hh) {
      for (var bh = [], Bh = 1; Bh < arguments.length; Bh++) bh[Bh - 1] = arguments[Bh];
      return bh.reduce((function(bh, Bh) {
        return bh + Th(hh["border-" + Bh + "-width"])
      }), 0)
    }

    function th(hh) {
      var bh = hh.clientWidth,
        Bh = hh.clientHeight;
      if (!bh && !Bh) return Wh;
      var xh = oh(hh).getComputedStyle(hh),
        Vh = function(hh) {
          for (var bh = {}, Bh = 0, xh = ["top", "right", "bottom", "left"]; Bh < xh.length; Bh++) {
            var Vh = xh[Bh],
              kh = hh["padding-" + Vh];
            bh[Vh] = Th(kh)
          }
          return bh
        }(xh),
        kh = Vh.left + Vh.right,
        Oh = Vh.top + Vh.bottom,
        vh = Th(xh.width),
        Zh = Th(xh.height);
      if ("border-box" === xh.boxSizing && (Math.round(vh + kh) !== bh && (vh -= Hh(xh, "left", "right") + kh), Math.round(Zh + Oh) !== Bh && (Zh -= Hh(xh, "top", "bottom") + Oh)), ! function(hh) {
          return hh === oh(hh).document.documentElement
        }(hh)) {
        var Rh = Math.round(vh + kh) - bh,
          nh = Math.round(Zh + Oh) - Bh;
        1 !== Math.abs(Rh) && (vh -= Rh), 1 !== Math.abs(nh) && (Zh -= nh)
      }
      return Kh(Vh.left, Vh.top, vh, Zh)
    }
    var fh = "undefined" !== typeof SVGGraphicsElement ? function(hh) {
      return hh instanceof oh(hh).SVGGraphicsElement
    } : function(hh) {
      return hh instanceof oh(hh).SVGElement && "function" === typeof hh.getBBox
    };

    function Xh(hh) {
      return Vh ? fh(hh) ? function(hh) {
        var bh = hh.getBBox();
        return Kh(0, 0, bh.width, bh.height)
      }(hh) : th(hh) : Wh
    }

    function Kh(hh, bh, Bh, xh) {
      return {
        x: hh,
        y: bh,
        width: Bh,
        height: xh
      }
    }
    var mh = function() {
        function hh(hh) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Kh(0, 0, 0, 0), this.target = hh
        }
        return hh.prototype.isActive = function() {
          var hh = Xh(this.target);
          return this.contentRect_ = hh, hh.width !== this.broadcastWidth || hh.height !== this.broadcastHeight
        }, hh.prototype.broadcastRect = function() {
          var hh = this.contentRect_;
          return this.broadcastWidth = hh.width, this.broadcastHeight = hh.height, hh
        }, hh
      }(),
      wh = function(hh, bh) {
        var Bh = function(hh) {
          var bh = hh.x,
            Bh = hh.y,
            xh = hh.width,
            Vh = hh.height,
            kh = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Oh = Object.create(kh.prototype);
          return nh(Oh, {
            x: bh,
            y: Bh,
            width: xh,
            height: Vh,
            top: Bh,
            right: bh + xh,
            bottom: Vh + Bh,
            left: bh
          }), Oh
        }(bh);
        nh(this, {
          target: hh,
          contentRect: Bh
        })
      },
      lh = function() {
        function hh(hh, bh, Bh) {
          if (this.activeObservations_ = [], this.observations_ = new xh, "function" !== typeof hh) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = hh, this.controller_ = bh, this.callbackCtx_ = Bh
        }
        return hh.prototype.observe = function(hh) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(hh instanceof oh(hh).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var bh = this.observations_;
            bh.has(hh) || (bh.set(hh, new mh(hh)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, hh.prototype.unobserve = function(hh) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(hh instanceof oh(hh).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var bh = this.observations_;
            bh.has(hh) && (bh.delete(hh), bh.size || this.controller_.removeObserver(this))
          }
        }, hh.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, hh.prototype.gatherActive = function() {
          var hh = this;
          this.clearActive(), this.observations_.forEach((function(bh) {
            bh.isActive() && hh.activeObservations_.push(bh)
          }))
        }, hh.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var hh = this.callbackCtx_,
              bh = this.activeObservations_.map((function(hh) {
                return new wh(hh.target, hh.broadcastRect())
              }));
            this.callback_.call(hh, bh, hh), this.clearActive()
          }
        }, hh.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, hh.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, hh
      }(),
      Ch = "undefined" !== typeof WeakMap ? new WeakMap : new xh,
      ih = function hh(bh) {
        if (!(this instanceof hh)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Bh = Rh.getInstance(),
          xh = new lh(bh, Bh, this);
        Ch.set(this, xh)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(hh) {
      ih.prototype[hh] = function() {
        var bh;
        return (bh = Ch.get(this))[hh].apply(bh, arguments)
      }
    }));
    const Yh = "undefined" !== typeof kh.ResizeObserver ? kh.ResizeObserver : ih
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);