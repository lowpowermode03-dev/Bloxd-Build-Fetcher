export const id = 159;
export const ids = [159];
export const modules = {
  11311: (UU, pU, aU) => {
    function EU(UU) {
      return EU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, EU(UU)
    }
    Object.defineProperty(pU, "__esModule", {
      value: !0
    }), pU.default = void 0;
    var cU = vU(aU(1423)),
      XU = function(UU, pU) {
        if (!pU && UU && UU.__esModule) return UU;
        if (null === UU || "object" !== EU(UU) && "function" !== typeof UU) return {
          default: UU
        };
        var aU = DU(pU);
        if (aU && aU.has(UU)) return aU.get(UU);
        var cU = {},
          XU = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var dU in UU)
          if ("default" !== dU && Object.prototype.hasOwnProperty.call(UU, dU)) {
            var HU = XU ? Object.getOwnPropertyDescriptor(UU, dU) : null;
            HU && (HU.get || HU.set) ? Object.defineProperty(cU, dU, HU) : cU[dU] = UU[dU]
          } cU.default = UU, aU && aU.set(UU, cU);
        return cU
      }(aU(76)),
      dU = vU(aU(8846)),
      HU = vU(aU(11315)),
      sU = aU(11319),
      hU = aU(1455);

    function DU(UU) {
      if ("function" !== typeof WeakMap) return null;
      var pU = new WeakMap,
        aU = new WeakMap;
      return (DU = function(UU) {
        return UU ? aU : pU
      })(UU)
    }

    function vU(UU) {
      return UU && UU.__esModule ? UU : {
        default: UU
      }
    }

    function AU(UU, pU) {
      var aU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (!aU) {
        if (Array.isArray(UU) || (aU = nU(UU)) || pU && UU && "number" === typeof UU.length) {
          aU && (UU = aU);
          var EU = 0,
            cU = function() {};
          return {
            s: cU,
            n: function() {
              return EU >= UU.length ? {
                done: !0
              } : {
                done: !1,
                value: UU[EU++]
              }
            },
            e: function(UU) {
              throw UU
            },
            f: cU
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var XU, dU = !0,
        HU = !1;
      return {
        s: function() {
          aU = aU.call(UU)
        },
        n: function() {
          var UU = aU.next();
          return dU = UU.done, UU
        },
        e: function(UU) {
          HU = !0, XU = UU
        },
        f: function() {
          try {
            dU || null == aU.return || aU.return()
          } finally {
            if (HU) throw XU
          }
        }
      }
    }

    function nU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return MU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? MU(UU, pU) : void 0
      }
    }

    function MU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function KU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function VU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, EU.key, EU)
      }
    }

    function bU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      Object.defineProperty(UU, "prototype", {
        value: Object.create(pU && pU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }),
        writable: !1
      }), pU && CU(UU, pU)
    }

    function CU(UU, pU) {
      return CU = Object.setPrototypeOf || function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, CU(UU, pU)
    }

    function rU(UU) {
      var pU = WU();
      return function() {
        var aU, EU = qU(UU);
        if (pU) {
          var cU = qU(this).constructor;
          aU = Reflect.construct(EU, arguments, cU)
        } else aU = EU.apply(this, arguments);
        return TU(this, aU)
      }
    }

    function TU(UU, pU) {
      if (pU && ("object" === EU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return fU(UU)
    }

    function fU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function WU() {
      if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
      if (Reflect.construct.sham) return !1;
      if ("function" === typeof Proxy) return !0;
      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
      } catch (UU) {
        return !1
      }
    }

    function qU(UU) {
      return qU = Object.setPrototypeOf ? Object.getPrototypeOf : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, qU(UU)
    }

    function lU(UU, pU, aU) {
      return pU in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }
    var RU = {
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
      FU = function(UU) {
        bU(dU, UU);
        var pU, aU, EU, XU = rU(dU);

        function dU(UU, pU) {
          var aU;
          return KU(this, dU), lU(fU(aU = XU.call(this, UU, pU)), "handleFormat", (function(UU) {
            var pU = aU.props.format;
            return pU ? pU(UU) : UU
          })), lU(fU(aU), "handleUpdate", (function() {
            if (aU.slider) {
              var UU = aU.props.orientation,
                pU = (0, sU.capitalize)(RU.orientation[UU].dimension),
                EU = aU.slider["offset".concat(pU)],
                cU = aU.handle["offset".concat(pU)];
              aU.setState({
                limit: EU - cU,
                grab: cU / 2
              })
            }
          })), lU(fU(aU), "handleStart", (function(UU) {
            var pU = aU.props.onChangeStart;
            document.addEventListener("mousemove", aU.handleDrag), document.addEventListener("mouseup", aU.handleEnd), aU.setState({
              active: !0
            }, (function() {
              pU && pU(UU)
            }))
          })), lU(fU(aU), "handleDrag", (function(UU) {
            UU.stopPropagation();
            var pU = aU.props.onChange,
              EU = UU.target,
              cU = EU.className,
              XU = EU.classList,
              dU = EU.dataset;
            if (pU && "rangeslider__labels" !== cU) {
              var HU = aU.position(UU);
              XU && XU.contains("rangeslider__label-item") && dU.value && (HU = parseFloat(dU.value)), pU && pU(HU, UU)
            }
          })), lU(fU(aU), "handleEnd", (function(UU) {
            var pU = aU.props.onChangeComplete;
            aU.setState({
              active: !1
            }, (function() {
              pU && pU(UU)
            })), document.removeEventListener("mousemove", aU.handleDrag), document.removeEventListener("mouseup", aU.handleEnd)
          })), lU(fU(aU), "handleKeyDown", (function(UU) {
            UU.preventDefault();
            var pU, EU = UU.keyCode,
              cU = aU.props,
              XU = cU.value,
              dU = cU.min,
              HU = cU.max,
              sU = cU.step,
              hU = cU.onChange;
            switch (EU) {
              case 38:
              case 39:
                pU = XU + sU > HU ? HU : XU + sU, hU && hU(pU, UU);
                break;
              case 37:
              case 40:
                pU = XU - sU < dU ? dU : XU - sU, hU && hU(pU, UU)
            }
          })), lU(fU(aU), "getPositionFromValue", (function(UU) {
            var pU = aU.state.limit,
              EU = aU.props,
              cU = EU.min,
              XU = (UU - cU) / (EU.max - cU);
            return Math.round(XU * pU)
          })), lU(fU(aU), "getValueFromPosition", (function(UU) {
            var pU = aU.state.limit,
              EU = aU.props,
              cU = EU.orientation,
              XU = EU.min,
              dU = EU.max,
              HU = EU.step,
              hU = (0, sU.clamp)(UU, 0, pU) / (pU || 1),
              DU = HU * Math.round(hU * (dU - XU) / HU),
              vU = "horizontal" === cU ? DU + XU : dU - DU;
            return (0, sU.clamp)(vU, XU, dU)
          })), lU(fU(aU), "position", (function(UU) {
            var pU = aU.state.grab,
              EU = aU.props,
              cU = EU.orientation,
              XU = EU.reverse,
              dU = aU.slider,
              HU = RU.orientation[cU].coordinate,
              hU = XU ? RU.orientation[cU].reverseDirection : RU.orientation[cU].direction,
              DU = "client".concat((0, sU.capitalize)(HU)),
              vU = UU.touches ? UU.touches[0][DU] : UU[DU],
              AU = dU.getBoundingClientRect()[hU],
              nU = XU ? AU - vU - pU : vU - AU - pU;
            return aU.getValueFromPosition(nU)
          })), lU(fU(aU), "coordinates", (function(UU) {
            var pU = aU.state,
              EU = pU.limit,
              cU = pU.grab,
              XU = aU.props.orientation,
              dU = aU.getValueFromPosition(UU),
              HU = aU.getPositionFromValue(dU),
              sU = "horizontal" === XU ? HU + cU : HU;
            return {
              fill: "horizontal" === XU ? sU : EU - sU,
              handle: sU,
              label: sU
            }
          })), lU(fU(aU), "renderLabels", (function(UU) {
            return (0, hU.jsx)("ul", {
              ref: function(UU) {
                aU.labels = UU
              },
              className: (0, cU.default)("rangeslider__labels"),
              children: UU
            })
          })), aU.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, aU
        }
        return pU = dU, (aU = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new HU.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var UU = this,
              pU = this.props,
              aU = pU.value,
              EU = pU.orientation,
              XU = pU.className,
              dU = pU.tooltip,
              HU = pU.reverse,
              sU = pU.labels,
              DU = pU.min,
              vU = pU.max,
              nU = pU.handleLabel,
              MU = this.state.active,
              KU = RU.orientation[EU].dimension,
              VU = HU ? RU.orientation[EU].reverseDirection : RU.orientation[EU].direction,
              bU = this.getPositionFromValue(aU),
              CU = this.coordinates(bU),
              rU = lU({}, KU, "".concat(CU.fill, "px")),
              TU = lU({}, VU, "".concat(CU.handle, "px")),
              fU = dU && MU,
              WU = [],
              qU = Object.keys(sU);
            if (qU.length > 0) {
              var FU, PU = AU(qU = qU.sort((function(UU, pU) {
                return HU ? UU - pU : pU - UU
              })));
              try {
                for (PU.s(); !(FU = PU.n()).done;) {
                  var IU = FU.value,
                    ZU = this.getPositionFromValue(IU),
                    xU = this.coordinates(ZU),
                    zU = lU({}, VU, "".concat(xU.label, "px"));
                  WU.push((0, hU.jsx)("li", {
                    className: (0, cU.default)("rangeslider__label-item"),
                    "data-value": IU,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: zU,
                    children: this.props.labels[IU]
                  }, IU))
                }
              } catch (BU) {
                PU.e(BU)
              } finally {
                PU.f()
              }
            }
            return (0, hU.jsxs)("div", {
              ref: function(pU) {
                UU.slider = pU
              },
              className: (0, cU.default)("rangeslider", "rangeslider-".concat(EU), {
                "rangeslider-reverse": HU
              }, XU),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": DU,
              "aria-valuemax": vU,
              "aria-valuenow": aU,
              "aria-orientation": EU,
              children: [(0, hU.jsx)("div", {
                className: "rangeslider__fill",
                style: rU
              }), (0, hU.jsxs)("div", {
                ref: function(pU) {
                  UU.handle = pU
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: TU,
                tabIndex: 0,
                children: [fU && (0, hU.jsx)("div", {
                  ref: function(pU) {
                    UU.tooltip = pU
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, hU.jsx)("span", {
                    children: this.handleFormat(aU)
                  })
                }), (0, hU.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: nU
                })]
              }), sU && this.renderLabels(WU)]
            })
          }
        }]) && VU(pU.prototype, aU), EU && VU(pU, EU), Object.defineProperty(pU, "prototype", {
          writable: !1
        }), dU
      }(XU.Component);
    lU(FU, "propTypes", {
      min: dU.default.number,
      max: dU.default.number,
      step: dU.default.number,
      value: dU.default.number,
      orientation: dU.default.string,
      tooltip: dU.default.bool,
      reverse: dU.default.bool,
      labels: dU.default.object,
      handleLabel: dU.default.string,
      format: dU.default.func,
      onChangeStart: dU.default.func,
      onChange: dU.default.func,
      onChangeComplete: dU.default.func
    }), lU(FU, "defaultProps", {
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
    var PU = FU;
    pU.default = PU
  },
  11302: (UU, pU, aU) => {
    var EU;
    pU.b = void 0;
    var cU = ((EU = aU(11311)) && EU.__esModule ? EU : {
      default: EU
    }).default;
    pU.b = cU
  },
  11319: (UU, pU) => {
    Object.defineProperty(pU, "__esModule", {
      value: !0
    }), pU.capitalize = function(UU) {
      return UU.charAt(0).toUpperCase() + UU.substr(1)
    }, pU.clamp = function(UU, pU, aU) {
      return Math.min(Math.max(UU, pU), aU)
    }
  },
  8855: (UU, pU, aU) => {
    var EU = aU(8862);

    function cU() {}

    function XU() {}
    XU.resetWarningCache = cU, UU.exports = function() {
      function UU(UU, pU, aU, cU, XU, dU) {
        if (dU !== EU) {
          var HU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw HU.name = "Invariant Violation", HU
        }
      }

      function pU() {
        return UU
      }
      UU.isRequired = UU;
      var aU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: pU,
        element: UU,
        elementType: UU,
        instanceOf: pU,
        node: UU,
        objectOf: pU,
        oneOf: pU,
        oneOfType: pU,
        shape: pU,
        exact: pU,
        checkPropTypes: XU,
        resetWarningCache: cU
      };
      return aU.PropTypes = aU, aU
    }
  },
  8846: (UU, pU, aU) => {
    UU.exports = aU(8855)()
  },
  8862: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11315: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => IU
    });
    var EU = function() {
        if ("undefined" !== typeof Map) return Map;

        function UU(UU, pU) {
          var aU = -1;
          return UU.some((function(UU, EU) {
            return UU[0] === pU && (aU = EU, !0)
          })), aU
        }
        return function() {
          function pU() {
            this.__entries__ = []
          }
          return Object.defineProperty(pU.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), pU.prototype.get = function(pU) {
            var aU = UU(this.__entries__, pU),
              EU = this.__entries__[aU];
            return EU && EU[1]
          }, pU.prototype.set = function(pU, aU) {
            var EU = UU(this.__entries__, pU);
            ~EU ? this.__entries__[EU][1] = aU : this.__entries__.push([pU, aU])
          }, pU.prototype.delete = function(pU) {
            var aU = this.__entries__,
              EU = UU(aU, pU);
            ~EU && aU.splice(EU, 1)
          }, pU.prototype.has = function(pU) {
            return !!~UU(this.__entries__, pU)
          }, pU.prototype.clear = function() {
            this.__entries__.splice(0)
          }, pU.prototype.forEach = function(UU, pU) {
            void 0 === pU && (pU = null);
            for (var aU = 0, EU = this.__entries__; aU < EU.length; aU++) {
              var cU = EU[aU];
              UU.call(pU, cU[1], cU[0])
            }
          }, pU
        }()
      }(),
      cU = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      XU = "undefined" !== typeof aU.g && aU.g.Math === Math ? aU.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      dU = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(XU) : function(UU) {
        return setTimeout((function() {
          return UU(Date.now())
        }), 1e3 / 60)
      };

    function HU(UU, pU) {
      var aU = !1,
        EU = !1,
        cU = 0;

      function XU() {
        aU && (aU = !1, UU()), EU && sU()
      }

      function HU() {
        dU(XU)
      }

      function sU() {
        var UU = Date.now();
        if (aU) {
          if (UU - cU < 2) return;
          EU = !0
        } else aU = !0, EU = !1, setTimeout(HU, pU);
        cU = UU
      }
      return sU
    }
    var sU = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      hU = "undefined" !== typeof MutationObserver,
      DU = function() {
        function UU() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = HU(this.refresh.bind(this), 20)
        }
        return UU.prototype.addObserver = function(UU) {
          ~this.observers_.indexOf(UU) || this.observers_.push(UU), this.connected_ || this.connect_()
        }, UU.prototype.removeObserver = function(UU) {
          var pU = this.observers_,
            aU = pU.indexOf(UU);
          ~aU && pU.splice(aU, 1), !pU.length && this.connected_ && this.disconnect_()
        }, UU.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, UU.prototype.updateObservers_ = function() {
          var UU = this.observers_.filter((function(UU) {
            return UU.gatherActive(), UU.hasActive()
          }));
          return UU.forEach((function(UU) {
            return UU.broadcastActive()
          })), UU.length > 0
        }, UU.prototype.connect_ = function() {
          cU && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), hU ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, UU.prototype.disconnect_ = function() {
          cU && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, UU.prototype.onTransitionEnd_ = function(UU) {
          var pU = UU.propertyName,
            aU = void 0 === pU ? "" : pU;
          sU.some((function(UU) {
            return !!~aU.indexOf(UU)
          })) && this.refresh()
        }, UU.getInstance = function() {
          return this.instance_ || (this.instance_ = new UU), this.instance_
        }, UU.instance_ = null, UU
      }(),
      vU = function(UU, pU) {
        for (var aU = 0, EU = Object.keys(pU); aU < EU.length; aU++) {
          var cU = EU[aU];
          Object.defineProperty(UU, cU, {
            value: pU[cU],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return UU
      },
      AU = function(UU) {
        return UU && UU.ownerDocument && UU.ownerDocument.defaultView || XU
      },
      nU = WU(0, 0, 0, 0);

    function MU(UU) {
      return parseFloat(UU) || 0
    }

    function KU(UU) {
      for (var pU = [], aU = 1; aU < arguments.length; aU++) pU[aU - 1] = arguments[aU];
      return pU.reduce((function(pU, aU) {
        return pU + MU(UU["border-" + aU + "-width"])
      }), 0)
    }

    function VU(UU) {
      for (var pU = {}, aU = 0, EU = ["top", "right", "bottom", "left"]; aU < EU.length; aU++) {
        var cU = EU[aU],
          XU = UU["padding-" + cU];
        pU[cU] = MU(XU)
      }
      return pU
    }

    function bU(UU) {
      var pU = UU.getBBox();
      return WU(0, 0, pU.width, pU.height)
    }

    function CU(UU) {
      var pU = UU.clientWidth,
        aU = UU.clientHeight;
      if (!pU && !aU) return nU;
      var EU = AU(UU).getComputedStyle(UU),
        cU = VU(EU),
        XU = cU.left + cU.right,
        dU = cU.top + cU.bottom,
        HU = MU(EU.width),
        sU = MU(EU.height);
      if ("border-box" === EU.boxSizing && (Math.round(HU + XU) !== pU && (HU -= KU(EU, "left", "right") + XU), Math.round(sU + dU) !== aU && (sU -= KU(EU, "top", "bottom") + dU)), !TU(UU)) {
        var hU = Math.round(HU + XU) - pU,
          DU = Math.round(sU + dU) - aU;
        1 !== Math.abs(hU) && (HU -= hU), 1 !== Math.abs(DU) && (sU -= DU)
      }
      return WU(cU.left, cU.top, HU, sU)
    }
    var rU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
      return UU instanceof AU(UU).SVGGraphicsElement
    } : function(UU) {
      return UU instanceof AU(UU).SVGElement && "function" === typeof UU.getBBox
    };

    function TU(UU) {
      return UU === AU(UU).document.documentElement
    }

    function fU(UU) {
      var pU = UU.x,
        aU = UU.y,
        EU = UU.width,
        cU = UU.height,
        XU = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
        dU = Object.create(XU.prototype);
      return vU(dU, {
        x: pU,
        y: aU,
        width: EU,
        height: cU,
        top: aU,
        right: pU + EU,
        bottom: cU + aU,
        left: pU
      }), dU
    }

    function WU(UU, pU, aU, EU) {
      return {
        x: UU,
        y: pU,
        width: aU,
        height: EU
      }
    }
    var qU = function() {
        function UU(UU) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = WU(0, 0, 0, 0), this.target = UU
        }
        return UU.prototype.isActive = function() {
          var UU, pU = (UU = this.target, cU ? rU(UU) ? bU(UU) : CU(UU) : nU);
          return this.contentRect_ = pU, pU.width !== this.broadcastWidth || pU.height !== this.broadcastHeight
        }, UU.prototype.broadcastRect = function() {
          var UU = this.contentRect_;
          return this.broadcastWidth = UU.width, this.broadcastHeight = UU.height, UU
        }, UU
      }(),
      lU = function(UU, pU) {
        var aU = fU(pU);
        vU(this, {
          target: UU,
          contentRect: aU
        })
      },
      RU = function() {
        function UU(UU, pU, aU) {
          if (this.activeObservations_ = [], this.observations_ = new EU, "function" !== typeof UU) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = UU, this.controller_ = pU, this.callbackCtx_ = aU
        }
        return UU.prototype.observe = function(UU) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(UU instanceof AU(UU).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var pU = this.observations_;
            pU.has(UU) || (pU.set(UU, new qU(UU)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, UU.prototype.unobserve = function(UU) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(UU instanceof AU(UU).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var pU = this.observations_;
            pU.has(UU) && (pU.delete(UU), pU.size || this.controller_.removeObserver(this))
          }
        }, UU.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, UU.prototype.gatherActive = function() {
          var UU = this;
          this.clearActive(), this.observations_.forEach((function(pU) {
            pU.isActive() && UU.activeObservations_.push(pU)
          }))
        }, UU.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var UU = this.callbackCtx_,
              pU = this.activeObservations_.map((function(UU) {
                return new lU(UU.target, UU.broadcastRect())
              }));
            this.callback_.call(UU, pU, UU), this.clearActive()
          }
        }, UU.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, UU.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, UU
      }(),
      FU = "undefined" !== typeof WeakMap ? new WeakMap : new EU,
      PU = function UU(pU) {
        if (!(this instanceof UU)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var aU = DU.getInstance(),
          EU = new RU(pU, aU, this);
        FU.set(this, EU)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(UU) {
      PU.prototype[UU] = function() {
        var pU;
        return (pU = FU.get(this))[UU].apply(pU, arguments)
      }
    }));
    const IU = "undefined" !== typeof XU.ResizeObserver ? XU.ResizeObserver : PU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);