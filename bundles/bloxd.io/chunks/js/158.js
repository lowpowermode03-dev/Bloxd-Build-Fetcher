export const id = 158;
export const ids = [158];
export const modules = {
  11053: (ww, dw, xw) => {
    function sw(ww) {
      return sw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sw(ww)
    }
    Object.defineProperty(dw, "__esModule", {
      value: !0
    }), dw.default = void 0;
    var Kw = Hw(xw(1412)),
      ow = function(ww, dw) {
        if (!dw && ww && ww.__esModule) return ww;
        if (null === ww || "object" !== sw(ww) && "function" !== typeof ww) return {
          default: ww
        };
        var xw = Cw(dw);
        if (xw && xw.has(ww)) return xw.get(ww);
        var Kw = {},
          ow = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var vw in ww)
          if ("default" !== vw && Object.prototype.hasOwnProperty.call(ww, vw)) {
            var Ow = ow ? Object.getOwnPropertyDescriptor(ww, vw) : null;
            Ow && (Ow.get || Ow.set) ? Object.defineProperty(Kw, vw, Ow) : Kw[vw] = ww[vw]
          } Kw.default = ww, xw && xw.set(ww, Kw);
        return Kw
      }(xw(66)),
      vw = Hw(xw(8708)),
      Ow = Hw(xw(11062)),
      Ww = xw(11067),
      Sw = xw(1446);

    function Cw(ww) {
      if ("function" !== typeof WeakMap) return null;
      var dw = new WeakMap,
        xw = new WeakMap;
      return (Cw = function(ww) {
        return ww ? xw : dw
      })(ww)
    }

    function Hw(ww) {
      return ww && ww.__esModule ? ww : {
        default: ww
      }
    }

    function bw(ww, dw) {
      var xw = "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
      if (!xw) {
        if (Array.isArray(ww) || (xw = function(ww, dw) {
            if (!ww) return;
            if ("string" === typeof ww) return mw(ww, dw);
            var xw = Object.prototype.toString.call(ww).slice(8, -1);
            "Object" === xw && ww.constructor && (xw = ww.constructor.name);
            if ("Map" === xw || "Set" === xw) return Array.from(ww);
            if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return mw(ww, dw)
          }(ww)) || dw && ww && "number" === typeof ww.length) {
          xw && (ww = xw);
          var sw = 0,
            Kw = function() {};
          return {
            s: Kw,
            n: function() {
              return sw >= ww.length ? {
                done: !0
              } : {
                done: !1,
                value: ww[sw++]
              }
            },
            e: function(ww) {
              throw ww
            },
            f: Kw
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ow, vw = !0,
        Ow = !1;
      return {
        s: function() {
          xw = xw.call(ww)
        },
        n: function() {
          var ww = xw.next();
          return vw = ww.done, ww
        },
        e: function(ww) {
          Ow = !0, ow = ww
        },
        f: function() {
          try {
            vw || null == xw.return || xw.return()
          } finally {
            if (Ow) throw ow
          }
        }
      }
    }

    function mw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Dw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, sw.key, sw)
      }
    }

    function Yw(ww, dw) {
      return Yw = Object.setPrototypeOf || function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Yw(ww, dw)
    }

    function tw(ww) {
      var dw = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ww) {
          return !1
        }
      }();
      return function() {
        var xw, Kw = nw(ww);
        if (dw) {
          var ow = nw(this).constructor;
          xw = Reflect.construct(Kw, arguments, ow)
        } else xw = Kw.apply(this, arguments);
        return function(ww, dw) {
          if (dw && ("object" === sw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return Mw(ww)
        }(this, xw)
      }
    }

    function Mw(ww) {
      if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ww
    }

    function nw(ww) {
      return nw = Object.setPrototypeOf ? Object.getPrototypeOf : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, nw(ww)
    }

    function Vw(ww, dw, xw) {
      return dw in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Iw = {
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
      Nw = function(ww) {
        ! function(ww, dw) {
          if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ww, "prototype", {
            value: Object.create(dw && dw.prototype, {
              constructor: {
                value: ww,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), dw && Yw(ww, dw)
        }(vw, ww);
        var dw, xw, sw, ow = tw(vw);

        function vw(ww, dw) {
          var xw;
          return function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, vw), Vw(Mw(xw = ow.call(this, ww, dw)), "handleFormat", (function(ww) {
            var dw = xw.props.format;
            return dw ? dw(ww) : ww
          })), Vw(Mw(xw), "handleUpdate", (function() {
            if (xw.slider) {
              var ww = xw.props.orientation,
                dw = (0, Ww.capitalize)(Iw.orientation[ww].dimension),
                sw = xw.slider["offset".concat(dw)],
                Kw = xw.handle["offset".concat(dw)];
              xw.setState({
                limit: sw - Kw,
                grab: Kw / 2
              })
            }
          })), Vw(Mw(xw), "handleStart", (function(ww) {
            var dw = xw.props.onChangeStart;
            document.addEventListener("mousemove", xw.handleDrag), document.addEventListener("mouseup", xw.handleEnd), xw.setState({
              active: !0
            }, (function() {
              dw && dw(ww)
            }))
          })), Vw(Mw(xw), "handleDrag", (function(ww) {
            ww.stopPropagation();
            var dw = xw.props.onChange,
              sw = ww.target,
              Kw = sw.className,
              ow = sw.classList,
              vw = sw.dataset;
            if (dw && "rangeslider__labels" !== Kw) {
              var Ow = xw.position(ww);
              ow && ow.contains("rangeslider__label-item") && vw.value && (Ow = parseFloat(vw.value)), dw && dw(Ow, ww)
            }
          })), Vw(Mw(xw), "handleEnd", (function(ww) {
            var dw = xw.props.onChangeComplete;
            xw.setState({
              active: !1
            }, (function() {
              dw && dw(ww)
            })), document.removeEventListener("mousemove", xw.handleDrag), document.removeEventListener("mouseup", xw.handleEnd)
          })), Vw(Mw(xw), "handleKeyDown", (function(ww) {
            ww.preventDefault();
            var dw, sw = ww.keyCode,
              Kw = xw.props,
              ow = Kw.value,
              vw = Kw.min,
              Ow = Kw.max,
              Ww = Kw.step,
              Sw = Kw.onChange;
            switch (sw) {
              case 38:
              case 39:
                dw = ow + Ww > Ow ? Ow : ow + Ww, Sw && Sw(dw, ww);
                break;
              case 37:
              case 40:
                dw = ow - Ww < vw ? vw : ow - Ww, Sw && Sw(dw, ww)
            }
          })), Vw(Mw(xw), "getPositionFromValue", (function(ww) {
            var dw = xw.state.limit,
              sw = xw.props,
              Kw = sw.min,
              ow = (ww - Kw) / (sw.max - Kw);
            return Math.round(ow * dw)
          })), Vw(Mw(xw), "getValueFromPosition", (function(ww) {
            var dw = xw.state.limit,
              sw = xw.props,
              Kw = sw.orientation,
              ow = sw.min,
              vw = sw.max,
              Ow = sw.step,
              Sw = (0, Ww.clamp)(ww, 0, dw) / (dw || 1),
              Cw = Ow * Math.round(Sw * (vw - ow) / Ow),
              Hw = "horizontal" === Kw ? Cw + ow : vw - Cw;
            return (0, Ww.clamp)(Hw, ow, vw)
          })), Vw(Mw(xw), "position", (function(ww) {
            var dw = xw.state.grab,
              sw = xw.props,
              Kw = sw.orientation,
              ow = sw.reverse,
              vw = xw.slider,
              Ow = Iw.orientation[Kw].coordinate,
              Sw = ow ? Iw.orientation[Kw].reverseDirection : Iw.orientation[Kw].direction,
              Cw = "client".concat((0, Ww.capitalize)(Ow)),
              Hw = ww.touches ? ww.touches[0][Cw] : ww[Cw],
              bw = vw.getBoundingClientRect()[Sw],
              mw = ow ? bw - Hw - dw : Hw - bw - dw;
            return xw.getValueFromPosition(mw)
          })), Vw(Mw(xw), "coordinates", (function(ww) {
            var dw = xw.state,
              sw = dw.limit,
              Kw = dw.grab,
              ow = xw.props.orientation,
              vw = xw.getValueFromPosition(ww),
              Ow = xw.getPositionFromValue(vw),
              Ww = "horizontal" === ow ? Ow + Kw : Ow;
            return {
              fill: "horizontal" === ow ? Ww : sw - Ww,
              handle: Ww,
              label: Ww
            }
          })), Vw(Mw(xw), "renderLabels", (function(ww) {
            return (0, Sw.jsx)("ul", {
              ref: function(ww) {
                xw.labels = ww
              },
              className: (0, Kw.default)("rangeslider__labels"),
              children: ww
            })
          })), xw.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, xw
        }
        return dw = vw, (xw = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Ow.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ww = this,
              dw = this.props,
              xw = dw.value,
              sw = dw.orientation,
              ow = dw.className,
              vw = dw.tooltip,
              Ow = dw.reverse,
              Ww = dw.labels,
              Cw = dw.min,
              Hw = dw.max,
              mw = dw.handleLabel,
              Dw = this.state.active,
              Yw = Iw.orientation[sw].dimension,
              tw = Ow ? Iw.orientation[sw].reverseDirection : Iw.orientation[sw].direction,
              Mw = this.getPositionFromValue(xw),
              nw = this.coordinates(Mw),
              Nw = Vw({}, Yw, "".concat(nw.fill, "px")),
              Pw = Vw({}, tw, "".concat(nw.handle, "px")),
              yw = vw && Dw,
              Ew = [],
              fw = Object.keys(Ww);
            if (fw.length > 0) {
              var Jw, pw = bw(fw = fw.sort((function(ww, dw) {
                return Ow ? ww - dw : dw - ww
              })));
              try {
                for (pw.s(); !(Jw = pw.n()).done;) {
                  var Tw = Jw.value,
                    Uw = this.getPositionFromValue(Tw),
                    iw = this.coordinates(Uw),
                    aw = Vw({}, tw, "".concat(iw.label, "px"));
                  Ew.push((0, Sw.jsx)("li", {
                    className: (0, Kw.default)("rangeslider__label-item"),
                    "data-value": Tw,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: aw,
                    children: this.props.labels[Tw]
                  }, Tw))
                }
              } catch (Aw) {
                pw.e(Aw)
              } finally {
                pw.f()
              }
            }
            return (0, Sw.jsxs)("div", {
              ref: function(dw) {
                ww.slider = dw
              },
              className: (0, Kw.default)("rangeslider", "rangeslider-".concat(sw), {
                "rangeslider-reverse": Ow
              }, ow),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Cw,
              "aria-valuemax": Hw,
              "aria-valuenow": xw,
              "aria-orientation": sw,
              children: [(0, Sw.jsx)("div", {
                className: "rangeslider__fill",
                style: Nw
              }), (0, Sw.jsxs)("div", {
                ref: function(dw) {
                  ww.handle = dw
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Pw,
                tabIndex: 0,
                children: [yw && (0, Sw.jsx)("div", {
                  ref: function(dw) {
                    ww.tooltip = dw
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Sw.jsx)("span", {
                    children: this.handleFormat(xw)
                  })
                }), (0, Sw.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: mw
                })]
              }), Ww && this.renderLabels(Ew)]
            })
          }
        }]) && Dw(dw.prototype, xw), sw && Dw(dw, sw), Object.defineProperty(dw, "prototype", {
          writable: !1
        }), vw
      }(ow.Component);
    Vw(Nw, "propTypes", {
      min: vw.default.number,
      max: vw.default.number,
      step: vw.default.number,
      value: vw.default.number,
      orientation: vw.default.string,
      tooltip: vw.default.bool,
      reverse: vw.default.bool,
      labels: vw.default.object,
      handleLabel: vw.default.string,
      format: vw.default.func,
      onChangeStart: vw.default.func,
      onChange: vw.default.func,
      onChangeComplete: vw.default.func
    }), Vw(Nw, "defaultProps", {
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
    var Pw = Nw;
    dw.default = Pw
  },
  11049: (ww, dw, xw) => {
    var sw;
    dw.e = void 0;
    var Kw = ((sw = xw(11053)) && sw.__esModule ? sw : {
      default: sw
    }).default;
    dw.e = Kw
  },
  11067: (ww, dw) => {
    Object.defineProperty(dw, "__esModule", {
      value: !0
    }), dw.capitalize = function(ww) {
      return ww.charAt(0).toUpperCase() + ww.substr(1)
    }, dw.clamp = function(ww, dw, xw) {
      return Math.min(Math.max(ww, dw), xw)
    }
  },
  8716: (ww, dw, xw) => {
    var sw = xw(8718);

    function Kw() {}

    function ow() {}
    ow.resetWarningCache = Kw, ww.exports = function() {
      function ww(ww, dw, xw, Kw, ow, vw) {
        if (vw !== sw) {
          var Ow = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ow.name = "Invariant Violation", Ow
        }
      }

      function dw() {
        return ww
      }
      ww.isRequired = ww;
      var xw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: dw,
        element: ww,
        elementType: ww,
        instanceOf: dw,
        node: ww,
        objectOf: dw,
        oneOf: dw,
        oneOfType: dw,
        shape: dw,
        exact: dw,
        checkPropTypes: ow,
        resetWarningCache: Kw
      };
      return xw.PropTypes = xw, xw
    }
  },
  8708: (ww, dw, xw) => {
    ww.exports = xw(8716)()
  },
  8718: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11062: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Ew
    });
    var sw = function() {
        if ("undefined" !== typeof Map) return Map;

        function ww(ww, dw) {
          var xw = -1;
          return ww.some((function(ww, sw) {
            return ww[0] === dw && (xw = sw, !0)
          })), xw
        }
        return function() {
          function dw() {
            this.__entries__ = []
          }
          return Object.defineProperty(dw.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), dw.prototype.get = function(dw) {
            var xw = ww(this.__entries__, dw),
              sw = this.__entries__[xw];
            return sw && sw[1]
          }, dw.prototype.set = function(dw, xw) {
            var sw = ww(this.__entries__, dw);
            ~sw ? this.__entries__[sw][1] = xw : this.__entries__.push([dw, xw])
          }, dw.prototype.delete = function(dw) {
            var xw = this.__entries__,
              sw = ww(xw, dw);
            ~sw && xw.splice(sw, 1)
          }, dw.prototype.has = function(dw) {
            return !!~ww(this.__entries__, dw)
          }, dw.prototype.clear = function() {
            this.__entries__.splice(0)
          }, dw.prototype.forEach = function(ww, dw) {
            void 0 === dw && (dw = null);
            for (var xw = 0, sw = this.__entries__; xw < sw.length; xw++) {
              var Kw = sw[xw];
              ww.call(dw, Kw[1], Kw[0])
            }
          }, dw
        }()
      }(),
      Kw = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      ow = "undefined" !== typeof xw.g && xw.g.Math === Math ? xw.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      vw = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(ow) : function(ww) {
        return setTimeout((function() {
          return ww(Date.now())
        }), 1e3 / 60)
      };
    var Ow = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Ww = "undefined" !== typeof MutationObserver,
      Sw = function() {
        function ww() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ww, dw) {
            var xw = !1,
              sw = !1,
              Kw = 0;

            function ow() {
              xw && (xw = !1, ww()), sw && Ww()
            }

            function Ow() {
              vw(ow)
            }

            function Ww() {
              var ww = Date.now();
              if (xw) {
                if (ww - Kw < 2) return;
                sw = !0
              } else xw = !0, sw = !1, setTimeout(Ow, dw);
              Kw = ww
            }
            return Ww
          }(this.refresh.bind(this), 20)
        }
        return ww.prototype.addObserver = function(ww) {
          ~this.observers_.indexOf(ww) || this.observers_.push(ww), this.connected_ || this.connect_()
        }, ww.prototype.removeObserver = function(ww) {
          var dw = this.observers_,
            xw = dw.indexOf(ww);
          ~xw && dw.splice(xw, 1), !dw.length && this.connected_ && this.disconnect_()
        }, ww.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ww.prototype.updateObservers_ = function() {
          var ww = this.observers_.filter((function(ww) {
            return ww.gatherActive(), ww.hasActive()
          }));
          return ww.forEach((function(ww) {
            return ww.broadcastActive()
          })), ww.length > 0
        }, ww.prototype.connect_ = function() {
          Kw && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Ww ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ww.prototype.disconnect_ = function() {
          Kw && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ww.prototype.onTransitionEnd_ = function(ww) {
          var dw = ww.propertyName,
            xw = void 0 === dw ? "" : dw;
          Ow.some((function(ww) {
            return !!~xw.indexOf(ww)
          })) && this.refresh()
        }, ww.getInstance = function() {
          return this.instance_ || (this.instance_ = new ww), this.instance_
        }, ww.instance_ = null, ww
      }(),
      Cw = function(ww, dw) {
        for (var xw = 0, sw = Object.keys(dw); xw < sw.length; xw++) {
          var Kw = sw[xw];
          Object.defineProperty(ww, Kw, {
            value: dw[Kw],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ww
      },
      Hw = function(ww) {
        return ww && ww.ownerDocument && ww.ownerDocument.defaultView || ow
      },
      bw = nw(0, 0, 0, 0);

    function mw(ww) {
      return parseFloat(ww) || 0
    }

    function Dw(ww) {
      for (var dw = [], xw = 1; xw < arguments.length; xw++) dw[xw - 1] = arguments[xw];
      return dw.reduce((function(dw, xw) {
        return dw + mw(ww["border-" + xw + "-width"])
      }), 0)
    }

    function Yw(ww) {
      var dw = ww.clientWidth,
        xw = ww.clientHeight;
      if (!dw && !xw) return bw;
      var sw = Hw(ww).getComputedStyle(ww),
        Kw = function(ww) {
          for (var dw = {}, xw = 0, sw = ["top", "right", "bottom", "left"]; xw < sw.length; xw++) {
            var Kw = sw[xw],
              ow = ww["padding-" + Kw];
            dw[Kw] = mw(ow)
          }
          return dw
        }(sw),
        ow = Kw.left + Kw.right,
        vw = Kw.top + Kw.bottom,
        Ow = mw(sw.width),
        Ww = mw(sw.height);
      if ("border-box" === sw.boxSizing && (Math.round(Ow + ow) !== dw && (Ow -= Dw(sw, "left", "right") + ow), Math.round(Ww + vw) !== xw && (Ww -= Dw(sw, "top", "bottom") + vw)), ! function(ww) {
          return ww === Hw(ww).document.documentElement
        }(ww)) {
        var Sw = Math.round(Ow + ow) - dw,
          Cw = Math.round(Ww + vw) - xw;
        1 !== Math.abs(Sw) && (Ow -= Sw), 1 !== Math.abs(Cw) && (Ww -= Cw)
      }
      return nw(Kw.left, Kw.top, Ow, Ww)
    }
    var tw = "undefined" !== typeof SVGGraphicsElement ? function(ww) {
      return ww instanceof Hw(ww).SVGGraphicsElement
    } : function(ww) {
      return ww instanceof Hw(ww).SVGElement && "function" === typeof ww.getBBox
    };

    function Mw(ww) {
      return Kw ? tw(ww) ? function(ww) {
        var dw = ww.getBBox();
        return nw(0, 0, dw.width, dw.height)
      }(ww) : Yw(ww) : bw
    }

    function nw(ww, dw, xw, sw) {
      return {
        x: ww,
        y: dw,
        width: xw,
        height: sw
      }
    }
    var Vw = function() {
        function ww(ww) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = nw(0, 0, 0, 0), this.target = ww
        }
        return ww.prototype.isActive = function() {
          var ww = Mw(this.target);
          return this.contentRect_ = ww, ww.width !== this.broadcastWidth || ww.height !== this.broadcastHeight
        }, ww.prototype.broadcastRect = function() {
          var ww = this.contentRect_;
          return this.broadcastWidth = ww.width, this.broadcastHeight = ww.height, ww
        }, ww
      }(),
      Iw = function(ww, dw) {
        var xw = function(ww) {
          var dw = ww.x,
            xw = ww.y,
            sw = ww.width,
            Kw = ww.height,
            ow = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            vw = Object.create(ow.prototype);
          return Cw(vw, {
            x: dw,
            y: xw,
            width: sw,
            height: Kw,
            top: xw,
            right: dw + sw,
            bottom: Kw + xw,
            left: dw
          }), vw
        }(dw);
        Cw(this, {
          target: ww,
          contentRect: xw
        })
      },
      Nw = function() {
        function ww(ww, dw, xw) {
          if (this.activeObservations_ = [], this.observations_ = new sw, "function" !== typeof ww) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ww, this.controller_ = dw, this.callbackCtx_ = xw
        }
        return ww.prototype.observe = function(ww) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ww instanceof Hw(ww).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var dw = this.observations_;
            dw.has(ww) || (dw.set(ww, new Vw(ww)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ww.prototype.unobserve = function(ww) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ww instanceof Hw(ww).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var dw = this.observations_;
            dw.has(ww) && (dw.delete(ww), dw.size || this.controller_.removeObserver(this))
          }
        }, ww.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ww.prototype.gatherActive = function() {
          var ww = this;
          this.clearActive(), this.observations_.forEach((function(dw) {
            dw.isActive() && ww.activeObservations_.push(dw)
          }))
        }, ww.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ww = this.callbackCtx_,
              dw = this.activeObservations_.map((function(ww) {
                return new Iw(ww.target, ww.broadcastRect())
              }));
            this.callback_.call(ww, dw, ww), this.clearActive()
          }
        }, ww.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ww.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ww
      }(),
      Pw = "undefined" !== typeof WeakMap ? new WeakMap : new sw,
      yw = function ww(dw) {
        if (!(this instanceof ww)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var xw = Sw.getInstance(),
          sw = new Nw(dw, xw, this);
        Pw.set(this, sw)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ww) {
      yw.prototype[ww] = function() {
        var dw;
        return (dw = Pw.get(this))[ww].apply(dw, arguments)
      }
    }));
    const Ew = "undefined" !== typeof ow.ResizeObserver ? ow.ResizeObserver : yw
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);