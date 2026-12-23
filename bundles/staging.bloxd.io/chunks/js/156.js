export const id = 156;
export const ids = [156];
export const modules = {
  10448: (VV, GV, FV) => {
    function kV(VV) {
      return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, kV(VV)
    }
    Object.defineProperty(GV, "__esModule", {
      value: !0
    }), GV.default = void 0;
    var iV = XV(FV(1414)),
      lV = function(VV, GV) {
        if (!GV && VV && VV.__esModule) return VV;
        if (null === VV || "object" !== kV(VV) && "function" !== typeof VV) return {
          default: VV
        };
        var FV = dV(GV);
        if (FV && FV.has(VV)) return FV.get(VV);
        var iV = {},
          lV = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var fV in VV)
          if ("default" !== fV && Object.prototype.hasOwnProperty.call(VV, fV)) {
            var KV = lV ? Object.getOwnPropertyDescriptor(VV, fV) : null;
            KV && (KV.get || KV.set) ? Object.defineProperty(iV, fV, KV) : iV[fV] = VV[fV]
          } iV.default = VV, FV && FV.set(VV, iV);
        return iV
      }(FV(76)),
      fV = XV(FV(8078)),
      KV = XV(FV(10451)),
      yV = FV(10456),
      IV = FV(1444);

    function dV(VV) {
      if ("function" !== typeof WeakMap) return null;
      var GV = new WeakMap,
        FV = new WeakMap;
      return (dV = function(VV) {
        return VV ? FV : GV
      })(VV)
    }

    function XV(VV) {
      return VV && VV.__esModule ? VV : {
        default: VV
      }
    }

    function MV(VV, GV) {
      var FV = "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
      if (!FV) {
        if (Array.isArray(VV) || (FV = function(VV, GV) {
            if (!VV) return;
            if ("string" === typeof VV) return LV(VV, GV);
            var FV = Object.prototype.toString.call(VV).slice(8, -1);
            "Object" === FV && VV.constructor && (FV = VV.constructor.name);
            if ("Map" === FV || "Set" === FV) return Array.from(VV);
            if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return LV(VV, GV)
          }(VV)) || GV && VV && "number" === typeof VV.length) {
          FV && (VV = FV);
          var kV = 0,
            iV = function() {};
          return {
            s: iV,
            n: function() {
              return kV >= VV.length ? {
                done: !0
              } : {
                done: !1,
                value: VV[kV++]
              }
            },
            e: function(VV) {
              throw VV
            },
            f: iV
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var lV, fV = !0,
        KV = !1;
      return {
        s: function() {
          FV = FV.call(VV)
        },
        n: function() {
          var VV = FV.next();
          return fV = VV.done, VV
        },
        e: function(VV) {
          KV = !0, lV = VV
        },
        f: function() {
          try {
            fV || null == FV.return || FV.return()
          } finally {
            if (KV) throw lV
          }
        }
      }
    }

    function LV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function jV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, kV.key, kV)
      }
    }

    function RV(VV, GV) {
      return RV = Object.setPrototypeOf || function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, RV(VV, GV)
    }

    function eV(VV) {
      var GV = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (VV) {
          return !1
        }
      }();
      return function() {
        var FV, iV = YV(VV);
        if (GV) {
          var lV = YV(this).constructor;
          FV = Reflect.construct(iV, arguments, lV)
        } else FV = iV.apply(this, arguments);
        return function(VV, GV) {
          if (GV && ("object" === kV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return gV(VV)
        }(this, FV)
      }
    }

    function gV(VV) {
      if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return VV
    }

    function YV(VV) {
      return YV = Object.setPrototypeOf ? Object.getPrototypeOf : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, YV(VV)
    }

    function wV(VV, GV, FV) {
      return GV in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var oV = {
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
      OV = function(VV) {
        ! function(VV, GV) {
          if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(VV, "prototype", {
            value: Object.create(GV && GV.prototype, {
              constructor: {
                value: VV,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), GV && RV(VV, GV)
        }(fV, VV);
        var GV, FV, kV, lV = eV(fV);

        function fV(VV, GV) {
          var FV;
          return function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, fV), wV(gV(FV = lV.call(this, VV, GV)), "handleFormat", (function(VV) {
            var GV = FV.props.format;
            return GV ? GV(VV) : VV
          })), wV(gV(FV), "handleUpdate", (function() {
            if (FV.slider) {
              var VV = FV.props.orientation,
                GV = (0, yV.capitalize)(oV.orientation[VV].dimension),
                kV = FV.slider["offset".concat(GV)],
                iV = FV.handle["offset".concat(GV)];
              FV.setState({
                limit: kV - iV,
                grab: iV / 2
              })
            }
          })), wV(gV(FV), "handleStart", (function(VV) {
            var GV = FV.props.onChangeStart;
            document.addEventListener("mousemove", FV.handleDrag), document.addEventListener("mouseup", FV.handleEnd), FV.setState({
              active: !0
            }, (function() {
              GV && GV(VV)
            }))
          })), wV(gV(FV), "handleDrag", (function(VV) {
            VV.stopPropagation();
            var GV = FV.props.onChange,
              kV = VV.target,
              iV = kV.className,
              lV = kV.classList,
              fV = kV.dataset;
            if (GV && "rangeslider__labels" !== iV) {
              var KV = FV.position(VV);
              lV && lV.contains("rangeslider__label-item") && fV.value && (KV = parseFloat(fV.value)), GV && GV(KV, VV)
            }
          })), wV(gV(FV), "handleEnd", (function(VV) {
            var GV = FV.props.onChangeComplete;
            FV.setState({
              active: !1
            }, (function() {
              GV && GV(VV)
            })), document.removeEventListener("mousemove", FV.handleDrag), document.removeEventListener("mouseup", FV.handleEnd)
          })), wV(gV(FV), "handleKeyDown", (function(VV) {
            VV.preventDefault();
            var GV, kV = VV.keyCode,
              iV = FV.props,
              lV = iV.value,
              fV = iV.min,
              KV = iV.max,
              yV = iV.step,
              IV = iV.onChange;
            switch (kV) {
              case 38:
              case 39:
                GV = lV + yV > KV ? KV : lV + yV, IV && IV(GV, VV);
                break;
              case 37:
              case 40:
                GV = lV - yV < fV ? fV : lV - yV, IV && IV(GV, VV)
            }
          })), wV(gV(FV), "getPositionFromValue", (function(VV) {
            var GV = FV.state.limit,
              kV = FV.props,
              iV = kV.min,
              lV = (VV - iV) / (kV.max - iV);
            return Math.round(lV * GV)
          })), wV(gV(FV), "getValueFromPosition", (function(VV) {
            var GV = FV.state.limit,
              kV = FV.props,
              iV = kV.orientation,
              lV = kV.min,
              fV = kV.max,
              KV = kV.step,
              IV = (0, yV.clamp)(VV, 0, GV) / (GV || 1),
              dV = KV * Math.round(IV * (fV - lV) / KV),
              XV = "horizontal" === iV ? dV + lV : fV - dV;
            return (0, yV.clamp)(XV, lV, fV)
          })), wV(gV(FV), "position", (function(VV) {
            var GV = FV.state.grab,
              kV = FV.props,
              iV = kV.orientation,
              lV = kV.reverse,
              fV = FV.slider,
              KV = oV.orientation[iV].coordinate,
              IV = lV ? oV.orientation[iV].reverseDirection : oV.orientation[iV].direction,
              dV = "client".concat((0, yV.capitalize)(KV)),
              XV = VV.touches ? VV.touches[0][dV] : VV[dV],
              MV = fV.getBoundingClientRect()[IV],
              LV = lV ? MV - XV - GV : XV - MV - GV;
            return FV.getValueFromPosition(LV)
          })), wV(gV(FV), "coordinates", (function(VV) {
            var GV = FV.state,
              kV = GV.limit,
              iV = GV.grab,
              lV = FV.props.orientation,
              fV = FV.getValueFromPosition(VV),
              KV = FV.getPositionFromValue(fV),
              yV = "horizontal" === lV ? KV + iV : KV;
            return {
              fill: "horizontal" === lV ? yV : kV - yV,
              handle: yV,
              label: yV
            }
          })), wV(gV(FV), "renderLabels", (function(VV) {
            return (0, IV.jsx)("ul", {
              ref: function(VV) {
                FV.labels = VV
              },
              className: (0, iV.default)("rangeslider__labels"),
              children: VV
            })
          })), FV.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, FV
        }
        return GV = fV, (FV = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new KV.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var VV = this,
              GV = this.props,
              FV = GV.value,
              kV = GV.orientation,
              lV = GV.className,
              fV = GV.tooltip,
              KV = GV.reverse,
              yV = GV.labels,
              dV = GV.min,
              XV = GV.max,
              LV = GV.handleLabel,
              jV = this.state.active,
              RV = oV.orientation[kV].dimension,
              eV = KV ? oV.orientation[kV].reverseDirection : oV.orientation[kV].direction,
              gV = this.getPositionFromValue(FV),
              YV = this.coordinates(gV),
              OV = wV({}, RV, "".concat(YV.fill, "px")),
              tV = wV({}, eV, "".concat(YV.handle, "px")),
              qV = fV && jV,
              AV = [],
              TV = Object.keys(yV);
            if (TV.length > 0) {
              var cV, pV = MV(TV = TV.sort((function(VV, GV) {
                return KV ? VV - GV : GV - VV
              })));
              try {
                for (pV.s(); !(cV = pV.n()).done;) {
                  var aV = cV.value,
                    BV = this.getPositionFromValue(aV),
                    mV = this.coordinates(BV),
                    DV = wV({}, eV, "".concat(mV.label, "px"));
                  AV.push((0, IV.jsx)("li", {
                    className: (0, iV.default)("rangeslider__label-item"),
                    "data-value": aV,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: DV,
                    children: this.props.labels[aV]
                  }, aV))
                }
              } catch (CV) {
                pV.e(CV)
              } finally {
                pV.f()
              }
            }
            return (0, IV.jsxs)("div", {
              ref: function(GV) {
                VV.slider = GV
              },
              className: (0, iV.default)("rangeslider", "rangeslider-".concat(kV), {
                "rangeslider-reverse": KV
              }, lV),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": dV,
              "aria-valuemax": XV,
              "aria-valuenow": FV,
              "aria-orientation": kV,
              children: [(0, IV.jsx)("div", {
                className: "rangeslider__fill",
                style: OV
              }), (0, IV.jsxs)("div", {
                ref: function(GV) {
                  VV.handle = GV
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: tV,
                tabIndex: 0,
                children: [qV && (0, IV.jsx)("div", {
                  ref: function(GV) {
                    VV.tooltip = GV
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, IV.jsx)("span", {
                    children: this.handleFormat(FV)
                  })
                }), (0, IV.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: LV
                })]
              }), yV && this.renderLabels(AV)]
            })
          }
        }]) && jV(GV.prototype, FV), kV && jV(GV, kV), Object.defineProperty(GV, "prototype", {
          writable: !1
        }), fV
      }(lV.Component);
    wV(OV, "propTypes", {
      min: fV.default.number,
      max: fV.default.number,
      step: fV.default.number,
      value: fV.default.number,
      orientation: fV.default.string,
      tooltip: fV.default.bool,
      reverse: fV.default.bool,
      labels: fV.default.object,
      handleLabel: fV.default.string,
      format: fV.default.func,
      onChangeStart: fV.default.func,
      onChange: fV.default.func,
      onChangeComplete: fV.default.func
    }), wV(OV, "defaultProps", {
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
    var tV = OV;
    GV.default = tV
  },
  10446: (VV, GV, FV) => {
    var kV;
    GV.c = void 0;
    var iV = ((kV = FV(10448)) && kV.__esModule ? kV : {
      default: kV
    }).default;
    GV.c = iV
  },
  10456: (VV, GV) => {
    Object.defineProperty(GV, "__esModule", {
      value: !0
    }), GV.capitalize = function(VV) {
      return VV.charAt(0).toUpperCase() + VV.substr(1)
    }, GV.clamp = function(VV, GV, FV) {
      return Math.min(Math.max(VV, GV), FV)
    }
  },
  8082: (VV, GV, FV) => {
    var kV = FV(8090);

    function iV() {}

    function lV() {}
    lV.resetWarningCache = iV, VV.exports = function() {
      function VV(VV, GV, FV, iV, lV, fV) {
        if (fV !== kV) {
          var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KV.name = "Invariant Violation", KV
        }
      }

      function GV() {
        return VV
      }
      VV.isRequired = VV;
      var FV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: GV,
        element: VV,
        elementType: VV,
        instanceOf: GV,
        node: VV,
        objectOf: GV,
        oneOf: GV,
        oneOfType: GV,
        shape: GV,
        exact: GV,
        checkPropTypes: lV,
        resetWarningCache: iV
      };
      return FV.PropTypes = FV, FV
    }
  },
  8078: (VV, GV, FV) => {
    VV.exports = FV(8082)()
  },
  8090: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10451: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => AV
    });
    var kV = function() {
        if ("undefined" !== typeof Map) return Map;

        function VV(VV, GV) {
          var FV = -1;
          return VV.some((function(VV, kV) {
            return VV[0] === GV && (FV = kV, !0)
          })), FV
        }
        return function() {
          function GV() {
            this.__entries__ = []
          }
          return Object.defineProperty(GV.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), GV.prototype.get = function(GV) {
            var FV = VV(this.__entries__, GV),
              kV = this.__entries__[FV];
            return kV && kV[1]
          }, GV.prototype.set = function(GV, FV) {
            var kV = VV(this.__entries__, GV);
            ~kV ? this.__entries__[kV][1] = FV : this.__entries__.push([GV, FV])
          }, GV.prototype.delete = function(GV) {
            var FV = this.__entries__,
              kV = VV(FV, GV);
            ~kV && FV.splice(kV, 1)
          }, GV.prototype.has = function(GV) {
            return !!~VV(this.__entries__, GV)
          }, GV.prototype.clear = function() {
            this.__entries__.splice(0)
          }, GV.prototype.forEach = function(VV, GV) {
            void 0 === GV && (GV = null);
            for (var FV = 0, kV = this.__entries__; FV < kV.length; FV++) {
              var iV = kV[FV];
              VV.call(GV, iV[1], iV[0])
            }
          }, GV
        }()
      }(),
      iV = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      lV = "undefined" !== typeof FV.g && FV.g.Math === Math ? FV.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      fV = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(lV) : function(VV) {
        return setTimeout((function() {
          return VV(Date.now())
        }), 1e3 / 60)
      };
    var KV = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      yV = "undefined" !== typeof MutationObserver,
      IV = function() {
        function VV() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(VV, GV) {
            var FV = !1,
              kV = !1,
              iV = 0;

            function lV() {
              FV && (FV = !1, VV()), kV && yV()
            }

            function KV() {
              fV(lV)
            }

            function yV() {
              var VV = Date.now();
              if (FV) {
                if (VV - iV < 2) return;
                kV = !0
              } else FV = !0, kV = !1, setTimeout(KV, GV);
              iV = VV
            }
            return yV
          }(this.refresh.bind(this), 20)
        }
        return VV.prototype.addObserver = function(VV) {
          ~this.observers_.indexOf(VV) || this.observers_.push(VV), this.connected_ || this.connect_()
        }, VV.prototype.removeObserver = function(VV) {
          var GV = this.observers_,
            FV = GV.indexOf(VV);
          ~FV && GV.splice(FV, 1), !GV.length && this.connected_ && this.disconnect_()
        }, VV.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, VV.prototype.updateObservers_ = function() {
          var VV = this.observers_.filter((function(VV) {
            return VV.gatherActive(), VV.hasActive()
          }));
          return VV.forEach((function(VV) {
            return VV.broadcastActive()
          })), VV.length > 0
        }, VV.prototype.connect_ = function() {
          iV && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), yV ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, VV.prototype.disconnect_ = function() {
          iV && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, VV.prototype.onTransitionEnd_ = function(VV) {
          var GV = VV.propertyName,
            FV = void 0 === GV ? "" : GV;
          KV.some((function(VV) {
            return !!~FV.indexOf(VV)
          })) && this.refresh()
        }, VV.getInstance = function() {
          return this.instance_ || (this.instance_ = new VV), this.instance_
        }, VV.instance_ = null, VV
      }(),
      dV = function(VV, GV) {
        for (var FV = 0, kV = Object.keys(GV); FV < kV.length; FV++) {
          var iV = kV[FV];
          Object.defineProperty(VV, iV, {
            value: GV[iV],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return VV
      },
      XV = function(VV) {
        return VV && VV.ownerDocument && VV.ownerDocument.defaultView || lV
      },
      MV = YV(0, 0, 0, 0);

    function LV(VV) {
      return parseFloat(VV) || 0
    }

    function jV(VV) {
      for (var GV = [], FV = 1; FV < arguments.length; FV++) GV[FV - 1] = arguments[FV];
      return GV.reduce((function(GV, FV) {
        return GV + LV(VV["border-" + FV + "-width"])
      }), 0)
    }

    function RV(VV) {
      var GV = VV.clientWidth,
        FV = VV.clientHeight;
      if (!GV && !FV) return MV;
      var kV = XV(VV).getComputedStyle(VV),
        iV = function(VV) {
          for (var GV = {}, FV = 0, kV = ["top", "right", "bottom", "left"]; FV < kV.length; FV++) {
            var iV = kV[FV],
              lV = VV["padding-" + iV];
            GV[iV] = LV(lV)
          }
          return GV
        }(kV),
        lV = iV.left + iV.right,
        fV = iV.top + iV.bottom,
        KV = LV(kV.width),
        yV = LV(kV.height);
      if ("border-box" === kV.boxSizing && (Math.round(KV + lV) !== GV && (KV -= jV(kV, "left", "right") + lV), Math.round(yV + fV) !== FV && (yV -= jV(kV, "top", "bottom") + fV)), ! function(VV) {
          return VV === XV(VV).document.documentElement
        }(VV)) {
        var IV = Math.round(KV + lV) - GV,
          dV = Math.round(yV + fV) - FV;
        1 !== Math.abs(IV) && (KV -= IV), 1 !== Math.abs(dV) && (yV -= dV)
      }
      return YV(iV.left, iV.top, KV, yV)
    }
    var eV = "undefined" !== typeof SVGGraphicsElement ? function(VV) {
      return VV instanceof XV(VV).SVGGraphicsElement
    } : function(VV) {
      return VV instanceof XV(VV).SVGElement && "function" === typeof VV.getBBox
    };

    function gV(VV) {
      return iV ? eV(VV) ? function(VV) {
        var GV = VV.getBBox();
        return YV(0, 0, GV.width, GV.height)
      }(VV) : RV(VV) : MV
    }

    function YV(VV, GV, FV, kV) {
      return {
        x: VV,
        y: GV,
        width: FV,
        height: kV
      }
    }
    var wV = function() {
        function VV(VV) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = YV(0, 0, 0, 0), this.target = VV
        }
        return VV.prototype.isActive = function() {
          var VV = gV(this.target);
          return this.contentRect_ = VV, VV.width !== this.broadcastWidth || VV.height !== this.broadcastHeight
        }, VV.prototype.broadcastRect = function() {
          var VV = this.contentRect_;
          return this.broadcastWidth = VV.width, this.broadcastHeight = VV.height, VV
        }, VV
      }(),
      oV = function(VV, GV) {
        var FV = function(VV) {
          var GV = VV.x,
            FV = VV.y,
            kV = VV.width,
            iV = VV.height,
            lV = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            fV = Object.create(lV.prototype);
          return dV(fV, {
            x: GV,
            y: FV,
            width: kV,
            height: iV,
            top: FV,
            right: GV + kV,
            bottom: iV + FV,
            left: GV
          }), fV
        }(GV);
        dV(this, {
          target: VV,
          contentRect: FV
        })
      },
      OV = function() {
        function VV(VV, GV, FV) {
          if (this.activeObservations_ = [], this.observations_ = new kV, "function" !== typeof VV) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = VV, this.controller_ = GV, this.callbackCtx_ = FV
        }
        return VV.prototype.observe = function(VV) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(VV instanceof XV(VV).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var GV = this.observations_;
            GV.has(VV) || (GV.set(VV, new wV(VV)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, VV.prototype.unobserve = function(VV) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(VV instanceof XV(VV).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var GV = this.observations_;
            GV.has(VV) && (GV.delete(VV), GV.size || this.controller_.removeObserver(this))
          }
        }, VV.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, VV.prototype.gatherActive = function() {
          var VV = this;
          this.clearActive(), this.observations_.forEach((function(GV) {
            GV.isActive() && VV.activeObservations_.push(GV)
          }))
        }, VV.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var VV = this.callbackCtx_,
              GV = this.activeObservations_.map((function(VV) {
                return new oV(VV.target, VV.broadcastRect())
              }));
            this.callback_.call(VV, GV, VV), this.clearActive()
          }
        }, VV.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, VV.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, VV
      }(),
      tV = "undefined" !== typeof WeakMap ? new WeakMap : new kV,
      qV = function VV(GV) {
        if (!(this instanceof VV)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var FV = IV.getInstance(),
          kV = new OV(GV, FV, this);
        tV.set(this, kV)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(VV) {
      qV.prototype[VV] = function() {
        var GV;
        return (GV = tV.get(this))[VV].apply(GV, arguments)
      }
    }));
    const AV = "undefined" !== typeof lV.ResizeObserver ? lV.ResizeObserver : qV
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);