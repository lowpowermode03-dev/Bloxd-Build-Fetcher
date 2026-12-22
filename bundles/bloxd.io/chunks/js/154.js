export const id = 154;
export const ids = [154];
export const modules = {
  10377: (FF, LF, yF) => {
    function EF(FF) {
      return EF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, EF(FF)
    }
    Object.defineProperty(LF, "__esModule", {
      value: !0
    }), LF.default = void 0;
    var VF = rF(yF(1302)),
      UF = function(FF, LF) {
        if (!LF && FF && FF.__esModule) return FF;
        if (null === FF || "object" !== EF(FF) && "function" !== typeof FF) return {
          default: FF
        };
        var yF = NF(LF);
        if (yF && yF.has(FF)) return yF.get(FF);
        var VF = {},
          UF = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var ZF in FF)
          if ("default" !== ZF && Object.prototype.hasOwnProperty.call(FF, ZF)) {
            var pF = UF ? Object.getOwnPropertyDescriptor(FF, ZF) : null;
            pF && (pF.get || pF.set) ? Object.defineProperty(VF, ZF, pF) : VF[ZF] = FF[ZF]
          } VF.default = FF, yF && yF.set(FF, VF);
        return VF
      }(yF(70)),
      ZF = rF(yF(7971)),
      pF = rF(yF(10385)),
      uF = yF(10393),
      HF = yF(1343);

    function NF(FF) {
      if ("function" !== typeof WeakMap) return null;
      var LF = new WeakMap,
        yF = new WeakMap;
      return (NF = function(FF) {
        return FF ? yF : LF
      })(FF)
    }

    function rF(FF) {
      return FF && FF.__esModule ? FF : {
        default: FF
      }
    }

    function AF(FF, LF) {
      var yF = "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
      if (!yF) {
        if (Array.isArray(FF) || (yF = function(FF, LF) {
            if (!FF) return;
            if ("string" === typeof FF) return CF(FF, LF);
            var yF = Object.prototype.toString.call(FF).slice(8, -1);
            "Object" === yF && FF.constructor && (yF = FF.constructor.name);
            if ("Map" === yF || "Set" === yF) return Array.from(FF);
            if ("Arguments" === yF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yF)) return CF(FF, LF)
          }(FF)) || LF && FF && "number" === typeof FF.length) {
          yF && (FF = yF);
          var EF = 0,
            VF = function() {};
          return {
            s: VF,
            n: function() {
              return EF >= FF.length ? {
                done: !0
              } : {
                done: !1,
                value: FF[EF++]
              }
            },
            e: function(FF) {
              throw FF
            },
            f: VF
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var UF, ZF = !0,
        pF = !1;
      return {
        s: function() {
          yF = yF.call(FF)
        },
        n: function() {
          var FF = yF.next();
          return ZF = FF.done, FF
        },
        e: function(FF) {
          pF = !0, UF = FF
        },
        f: function() {
          try {
            ZF || null == yF.return || yF.return()
          } finally {
            if (pF) throw UF
          }
        }
      }
    }

    function CF(FF, LF) {
      (null == LF || LF > FF.length) && (LF = FF.length);
      for (var yF = 0, EF = new Array(LF); yF < LF; yF++) EF[yF] = FF[yF];
      return EF
    }

    function JF(FF, LF) {
      for (var yF = 0; yF < LF.length; yF++) {
        var EF = LF[yF];
        EF.enumerable = EF.enumerable || !1, EF.configurable = !0, "value" in EF && (EF.writable = !0), Object.defineProperty(FF, EF.key, EF)
      }
    }

    function GF(FF, LF) {
      return GF = Object.setPrototypeOf || function(FF, LF) {
        return FF.__proto__ = LF, FF
      }, GF(FF, LF)
    }

    function eF(FF) {
      var LF = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (FF) {
          return !1
        }
      }();
      return function() {
        var yF, VF = vF(FF);
        if (LF) {
          var UF = vF(this).constructor;
          yF = Reflect.construct(VF, arguments, UF)
        } else yF = VF.apply(this, arguments);
        return function(FF, LF) {
          if (LF && ("object" === EF(LF) || "function" === typeof LF)) return LF;
          if (void 0 !== LF) throw new TypeError("Derived constructors may only return object or undefined");
          return bF(FF)
        }(this, yF)
      }
    }

    function bF(FF) {
      if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return FF
    }

    function vF(FF) {
      return vF = Object.setPrototypeOf ? Object.getPrototypeOf : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, vF(FF)
    }

    function QF(FF, LF, yF) {
      return LF in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }
    var MF = {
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
      wF = function(FF) {
        ! function(FF, LF) {
          if ("function" !== typeof LF && null !== LF) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(FF, "prototype", {
            value: Object.create(LF && LF.prototype, {
              constructor: {
                value: FF,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), LF && GF(FF, LF)
        }(ZF, FF);
        var LF, yF, EF, UF = eF(ZF);

        function ZF(FF, LF) {
          var yF;
          return function(FF, LF) {
            if (!(FF instanceof LF)) throw new TypeError("Cannot call a class as a function")
          }(this, ZF), QF(bF(yF = UF.call(this, FF, LF)), "handleFormat", (function(FF) {
            var LF = yF.props.format;
            return LF ? LF(FF) : FF
          })), QF(bF(yF), "handleUpdate", (function() {
            if (yF.slider) {
              var FF = yF.props.orientation,
                LF = (0, uF.capitalize)(MF.orientation[FF].dimension),
                EF = yF.slider["offset".concat(LF)],
                VF = yF.handle["offset".concat(LF)];
              yF.setState({
                limit: EF - VF,
                grab: VF / 2
              })
            }
          })), QF(bF(yF), "handleStart", (function(FF) {
            var LF = yF.props.onChangeStart;
            document.addEventListener("mousemove", yF.handleDrag), document.addEventListener("mouseup", yF.handleEnd), yF.setState({
              active: !0
            }, (function() {
              LF && LF(FF)
            }))
          })), QF(bF(yF), "handleDrag", (function(FF) {
            FF.stopPropagation();
            var LF = yF.props.onChange,
              EF = FF.target,
              VF = EF.className,
              UF = EF.classList,
              ZF = EF.dataset;
            if (LF && "rangeslider__labels" !== VF) {
              var pF = yF.position(FF);
              UF && UF.contains("rangeslider__label-item") && ZF.value && (pF = parseFloat(ZF.value)), LF && LF(pF, FF)
            }
          })), QF(bF(yF), "handleEnd", (function(FF) {
            var LF = yF.props.onChangeComplete;
            yF.setState({
              active: !1
            }, (function() {
              LF && LF(FF)
            })), document.removeEventListener("mousemove", yF.handleDrag), document.removeEventListener("mouseup", yF.handleEnd)
          })), QF(bF(yF), "handleKeyDown", (function(FF) {
            FF.preventDefault();
            var LF, EF = FF.keyCode,
              VF = yF.props,
              UF = VF.value,
              ZF = VF.min,
              pF = VF.max,
              uF = VF.step,
              HF = VF.onChange;
            switch (EF) {
              case 38:
              case 39:
                LF = UF + uF > pF ? pF : UF + uF, HF && HF(LF, FF);
                break;
              case 37:
              case 40:
                LF = UF - uF < ZF ? ZF : UF - uF, HF && HF(LF, FF)
            }
          })), QF(bF(yF), "getPositionFromValue", (function(FF) {
            var LF = yF.state.limit,
              EF = yF.props,
              VF = EF.min,
              UF = (FF - VF) / (EF.max - VF);
            return Math.round(UF * LF)
          })), QF(bF(yF), "getValueFromPosition", (function(FF) {
            var LF = yF.state.limit,
              EF = yF.props,
              VF = EF.orientation,
              UF = EF.min,
              ZF = EF.max,
              pF = EF.step,
              HF = (0, uF.clamp)(FF, 0, LF) / (LF || 1),
              NF = pF * Math.round(HF * (ZF - UF) / pF),
              rF = "horizontal" === VF ? NF + UF : ZF - NF;
            return (0, uF.clamp)(rF, UF, ZF)
          })), QF(bF(yF), "position", (function(FF) {
            var LF = yF.state.grab,
              EF = yF.props,
              VF = EF.orientation,
              UF = EF.reverse,
              ZF = yF.slider,
              pF = MF.orientation[VF].coordinate,
              HF = UF ? MF.orientation[VF].reverseDirection : MF.orientation[VF].direction,
              NF = "client".concat((0, uF.capitalize)(pF)),
              rF = FF.touches ? FF.touches[0][NF] : FF[NF],
              AF = ZF.getBoundingClientRect()[HF],
              CF = UF ? AF - rF - LF : rF - AF - LF;
            return yF.getValueFromPosition(CF)
          })), QF(bF(yF), "coordinates", (function(FF) {
            var LF = yF.state,
              EF = LF.limit,
              VF = LF.grab,
              UF = yF.props.orientation,
              ZF = yF.getValueFromPosition(FF),
              pF = yF.getPositionFromValue(ZF),
              uF = "horizontal" === UF ? pF + VF : pF;
            return {
              fill: "horizontal" === UF ? uF : EF - uF,
              handle: uF,
              label: uF
            }
          })), QF(bF(yF), "renderLabels", (function(FF) {
            return (0, HF.jsx)("ul", {
              ref: function(FF) {
                yF.labels = FF
              },
              className: (0, VF.default)("rangeslider__labels"),
              children: FF
            })
          })), yF.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, yF
        }
        return LF = ZF, (yF = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new pF.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var FF = this,
              LF = this.props,
              yF = LF.value,
              EF = LF.orientation,
              UF = LF.className,
              ZF = LF.tooltip,
              pF = LF.reverse,
              uF = LF.labels,
              NF = LF.min,
              rF = LF.max,
              CF = LF.handleLabel,
              JF = this.state.active,
              GF = MF.orientation[EF].dimension,
              eF = pF ? MF.orientation[EF].reverseDirection : MF.orientation[EF].direction,
              bF = this.getPositionFromValue(yF),
              vF = this.coordinates(bF),
              wF = QF({}, GF, "".concat(vF.fill, "px")),
              aF = QF({}, eF, "".concat(vF.handle, "px")),
              RF = ZF && JF,
              qF = [],
              gF = Object.keys(uF);
            if (gF.length > 0) {
              var fF, tF = AF(gF = gF.sort((function(FF, LF) {
                return pF ? FF - LF : LF - FF
              })));
              try {
                for (tF.s(); !(fF = tF.n()).done;) {
                  var XF = fF.value,
                    kF = this.getPositionFromValue(XF),
                    PF = this.coordinates(kF),
                    nF = QF({}, eF, "".concat(PF.label, "px"));
                  qF.push((0, HF.jsx)("li", {
                    className: (0, VF.default)("rangeslider__label-item"),
                    "data-value": XF,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: nF,
                    children: this.props.labels[XF]
                  }, XF))
                }
              } catch (IF) {
                tF.e(IF)
              } finally {
                tF.f()
              }
            }
            return (0, HF.jsxs)("div", {
              ref: function(LF) {
                FF.slider = LF
              },
              className: (0, VF.default)("rangeslider", "rangeslider-".concat(EF), {
                "rangeslider-reverse": pF
              }, UF),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": NF,
              "aria-valuemax": rF,
              "aria-valuenow": yF,
              "aria-orientation": EF,
              children: [(0, HF.jsx)("div", {
                className: "rangeslider__fill",
                style: wF
              }), (0, HF.jsxs)("div", {
                ref: function(LF) {
                  FF.handle = LF
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: aF,
                tabIndex: 0,
                children: [RF && (0, HF.jsx)("div", {
                  ref: function(LF) {
                    FF.tooltip = LF
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, HF.jsx)("span", {
                    children: this.handleFormat(yF)
                  })
                }), (0, HF.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: CF
                })]
              }), uF && this.renderLabels(qF)]
            })
          }
        }]) && JF(LF.prototype, yF), EF && JF(LF, EF), Object.defineProperty(LF, "prototype", {
          writable: !1
        }), ZF
      }(UF.Component);
    QF(wF, "propTypes", {
      min: ZF.default.number,
      max: ZF.default.number,
      step: ZF.default.number,
      value: ZF.default.number,
      orientation: ZF.default.string,
      tooltip: ZF.default.bool,
      reverse: ZF.default.bool,
      labels: ZF.default.object,
      handleLabel: ZF.default.string,
      format: ZF.default.func,
      onChangeStart: ZF.default.func,
      onChange: ZF.default.func,
      onChangeComplete: ZF.default.func
    }), QF(wF, "defaultProps", {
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
    var aF = wF;
    LF.default = aF
  },
  10373: (FF, LF, yF) => {
    var EF;
    LF.e = void 0;
    var VF = ((EF = yF(10377)) && EF.__esModule ? EF : {
      default: EF
    }).default;
    LF.e = VF
  },
  10393: (FF, LF) => {
    Object.defineProperty(LF, "__esModule", {
      value: !0
    }), LF.capitalize = function(FF) {
      return FF.charAt(0).toUpperCase() + FF.substr(1)
    }, LF.clamp = function(FF, LF, yF) {
      return Math.min(Math.max(FF, LF), yF)
    }
  },
  7977: (FF, LF, yF) => {
    var EF = yF(7985);

    function VF() {}

    function UF() {}
    UF.resetWarningCache = VF, FF.exports = function() {
      function FF(FF, LF, yF, VF, UF, ZF) {
        if (ZF !== EF) {
          var pF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pF.name = "Invariant Violation", pF
        }
      }

      function LF() {
        return FF
      }
      FF.isRequired = FF;
      var yF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: LF,
        element: FF,
        elementType: FF,
        instanceOf: LF,
        node: FF,
        objectOf: LF,
        oneOf: LF,
        oneOfType: LF,
        shape: LF,
        exact: LF,
        checkPropTypes: UF,
        resetWarningCache: VF
      };
      return yF.PropTypes = yF, yF
    }
  },
  7971: (FF, LF, yF) => {
    FF.exports = yF(7977)()
  },
  7985: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10385: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => qF
    });
    var EF = function() {
        if ("undefined" !== typeof Map) return Map;

        function FF(FF, LF) {
          var yF = -1;
          return FF.some((function(FF, EF) {
            return FF[0] === LF && (yF = EF, !0)
          })), yF
        }
        return function() {
          function LF() {
            this.__entries__ = []
          }
          return Object.defineProperty(LF.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), LF.prototype.get = function(LF) {
            var yF = FF(this.__entries__, LF),
              EF = this.__entries__[yF];
            return EF && EF[1]
          }, LF.prototype.set = function(LF, yF) {
            var EF = FF(this.__entries__, LF);
            ~EF ? this.__entries__[EF][1] = yF : this.__entries__.push([LF, yF])
          }, LF.prototype.delete = function(LF) {
            var yF = this.__entries__,
              EF = FF(yF, LF);
            ~EF && yF.splice(EF, 1)
          }, LF.prototype.has = function(LF) {
            return !!~FF(this.__entries__, LF)
          }, LF.prototype.clear = function() {
            this.__entries__.splice(0)
          }, LF.prototype.forEach = function(FF, LF) {
            void 0 === LF && (LF = null);
            for (var yF = 0, EF = this.__entries__; yF < EF.length; yF++) {
              var VF = EF[yF];
              FF.call(LF, VF[1], VF[0])
            }
          }, LF
        }()
      }(),
      VF = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      UF = "undefined" !== typeof yF.g && yF.g.Math === Math ? yF.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      ZF = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(UF) : function(FF) {
        return setTimeout((function() {
          return FF(Date.now())
        }), 1e3 / 60)
      };
    var pF = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      uF = "undefined" !== typeof MutationObserver,
      HF = function() {
        function FF() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(FF, LF) {
            var yF = !1,
              EF = !1,
              VF = 0;

            function UF() {
              yF && (yF = !1, FF()), EF && uF()
            }

            function pF() {
              ZF(UF)
            }

            function uF() {
              var FF = Date.now();
              if (yF) {
                if (FF - VF < 2) return;
                EF = !0
              } else yF = !0, EF = !1, setTimeout(pF, LF);
              VF = FF
            }
            return uF
          }(this.refresh.bind(this), 20)
        }
        return FF.prototype.addObserver = function(FF) {
          ~this.observers_.indexOf(FF) || this.observers_.push(FF), this.connected_ || this.connect_()
        }, FF.prototype.removeObserver = function(FF) {
          var LF = this.observers_,
            yF = LF.indexOf(FF);
          ~yF && LF.splice(yF, 1), !LF.length && this.connected_ && this.disconnect_()
        }, FF.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, FF.prototype.updateObservers_ = function() {
          var FF = this.observers_.filter((function(FF) {
            return FF.gatherActive(), FF.hasActive()
          }));
          return FF.forEach((function(FF) {
            return FF.broadcastActive()
          })), FF.length > 0
        }, FF.prototype.connect_ = function() {
          VF && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), uF ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, FF.prototype.disconnect_ = function() {
          VF && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, FF.prototype.onTransitionEnd_ = function(FF) {
          var LF = FF.propertyName,
            yF = void 0 === LF ? "" : LF;
          pF.some((function(FF) {
            return !!~yF.indexOf(FF)
          })) && this.refresh()
        }, FF.getInstance = function() {
          return this.instance_ || (this.instance_ = new FF), this.instance_
        }, FF.instance_ = null, FF
      }(),
      NF = function(FF, LF) {
        for (var yF = 0, EF = Object.keys(LF); yF < EF.length; yF++) {
          var VF = EF[yF];
          Object.defineProperty(FF, VF, {
            value: LF[VF],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return FF
      },
      rF = function(FF) {
        return FF && FF.ownerDocument && FF.ownerDocument.defaultView || UF
      },
      AF = vF(0, 0, 0, 0);

    function CF(FF) {
      return parseFloat(FF) || 0
    }

    function JF(FF) {
      for (var LF = [], yF = 1; yF < arguments.length; yF++) LF[yF - 1] = arguments[yF];
      return LF.reduce((function(LF, yF) {
        return LF + CF(FF["border-" + yF + "-width"])
      }), 0)
    }

    function GF(FF) {
      var LF = FF.clientWidth,
        yF = FF.clientHeight;
      if (!LF && !yF) return AF;
      var EF = rF(FF).getComputedStyle(FF),
        VF = function(FF) {
          for (var LF = {}, yF = 0, EF = ["top", "right", "bottom", "left"]; yF < EF.length; yF++) {
            var VF = EF[yF],
              UF = FF["padding-" + VF];
            LF[VF] = CF(UF)
          }
          return LF
        }(EF),
        UF = VF.left + VF.right,
        ZF = VF.top + VF.bottom,
        pF = CF(EF.width),
        uF = CF(EF.height);
      if ("border-box" === EF.boxSizing && (Math.round(pF + UF) !== LF && (pF -= JF(EF, "left", "right") + UF), Math.round(uF + ZF) !== yF && (uF -= JF(EF, "top", "bottom") + ZF)), ! function(FF) {
          return FF === rF(FF).document.documentElement
        }(FF)) {
        var HF = Math.round(pF + UF) - LF,
          NF = Math.round(uF + ZF) - yF;
        1 !== Math.abs(HF) && (pF -= HF), 1 !== Math.abs(NF) && (uF -= NF)
      }
      return vF(VF.left, VF.top, pF, uF)
    }
    var eF = "undefined" !== typeof SVGGraphicsElement ? function(FF) {
      return FF instanceof rF(FF).SVGGraphicsElement
    } : function(FF) {
      return FF instanceof rF(FF).SVGElement && "function" === typeof FF.getBBox
    };

    function bF(FF) {
      return VF ? eF(FF) ? function(FF) {
        var LF = FF.getBBox();
        return vF(0, 0, LF.width, LF.height)
      }(FF) : GF(FF) : AF
    }

    function vF(FF, LF, yF, EF) {
      return {
        x: FF,
        y: LF,
        width: yF,
        height: EF
      }
    }
    var QF = function() {
        function FF(FF) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = vF(0, 0, 0, 0), this.target = FF
        }
        return FF.prototype.isActive = function() {
          var FF = bF(this.target);
          return this.contentRect_ = FF, FF.width !== this.broadcastWidth || FF.height !== this.broadcastHeight
        }, FF.prototype.broadcastRect = function() {
          var FF = this.contentRect_;
          return this.broadcastWidth = FF.width, this.broadcastHeight = FF.height, FF
        }, FF
      }(),
      MF = function(FF, LF) {
        var yF = function(FF) {
          var LF = FF.x,
            yF = FF.y,
            EF = FF.width,
            VF = FF.height,
            UF = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            ZF = Object.create(UF.prototype);
          return NF(ZF, {
            x: LF,
            y: yF,
            width: EF,
            height: VF,
            top: yF,
            right: LF + EF,
            bottom: VF + yF,
            left: LF
          }), ZF
        }(LF);
        NF(this, {
          target: FF,
          contentRect: yF
        })
      },
      wF = function() {
        function FF(FF, LF, yF) {
          if (this.activeObservations_ = [], this.observations_ = new EF, "function" !== typeof FF) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = FF, this.controller_ = LF, this.callbackCtx_ = yF
        }
        return FF.prototype.observe = function(FF) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(FF instanceof rF(FF).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var LF = this.observations_;
            LF.has(FF) || (LF.set(FF, new QF(FF)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, FF.prototype.unobserve = function(FF) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(FF instanceof rF(FF).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var LF = this.observations_;
            LF.has(FF) && (LF.delete(FF), LF.size || this.controller_.removeObserver(this))
          }
        }, FF.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, FF.prototype.gatherActive = function() {
          var FF = this;
          this.clearActive(), this.observations_.forEach((function(LF) {
            LF.isActive() && FF.activeObservations_.push(LF)
          }))
        }, FF.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var FF = this.callbackCtx_,
              LF = this.activeObservations_.map((function(FF) {
                return new MF(FF.target, FF.broadcastRect())
              }));
            this.callback_.call(FF, LF, FF), this.clearActive()
          }
        }, FF.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, FF.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, FF
      }(),
      aF = "undefined" !== typeof WeakMap ? new WeakMap : new EF,
      RF = function FF(LF) {
        if (!(this instanceof FF)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var yF = HF.getInstance(),
          EF = new wF(LF, yF, this);
        aF.set(this, EF)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(FF) {
      RF.prototype[FF] = function() {
        var LF;
        return (LF = aF.get(this))[FF].apply(LF, arguments)
      }
    }));
    const qF = "undefined" !== typeof UF.ResizeObserver ? UF.ResizeObserver : RF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);