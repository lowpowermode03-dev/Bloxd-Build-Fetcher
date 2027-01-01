export const id = 159;
export const ids = [159];
export const modules = {
  11435: (CC, FC, zC) => {
    function IC(CC) {
      return IC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, IC(CC)
    }
    Object.defineProperty(FC, "__esModule", {
      value: !0
    }), FC.default = void 0;
    var wC = pC(zC(1420)),
      cC = function(CC, FC) {
        if (!FC && CC && CC.__esModule) return CC;
        if (null === CC || "object" !== IC(CC) && "function" !== typeof CC) return {
          default: CC
        };
        var zC = vC(FC);
        if (zC && zC.has(CC)) return zC.get(CC);
        var wC = {},
          cC = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var gC in CC)
          if ("default" !== gC && Object.prototype.hasOwnProperty.call(CC, gC)) {
            var yC = cC ? Object.getOwnPropertyDescriptor(CC, gC) : null;
            yC && (yC.get || yC.set) ? Object.defineProperty(wC, gC, yC) : wC[gC] = CC[gC]
          } wC.default = CC, zC && zC.set(CC, wC);
        return wC
      }(zC(81)),
      gC = pC(zC(8902)),
      yC = pC(zC(11444)),
      kC = zC(11449),
      GC = zC(1449);

    function vC(CC) {
      if ("function" !== typeof WeakMap) return null;
      var FC = new WeakMap,
        zC = new WeakMap;
      return (vC = function(CC) {
        return CC ? zC : FC
      })(CC)
    }

    function pC(CC) {
      return CC && CC.__esModule ? CC : {
        default: CC
      }
    }

    function nC(CC, FC) {
      var zC = "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (!zC) {
        if (Array.isArray(CC) || (zC = MC(CC)) || FC && CC && "number" === typeof CC.length) {
          zC && (CC = zC);
          var IC = 0,
            wC = function() {};
          return {
            s: wC,
            n: function() {
              return IC >= CC.length ? {
                done: !0
              } : {
                done: !1,
                value: CC[IC++]
              }
            },
            e: function(CC) {
              throw CC
            },
            f: wC
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var cC, gC = !0,
        yC = !1;
      return {
        s: function() {
          zC = zC.call(CC)
        },
        n: function() {
          var CC = zC.next();
          return gC = CC.done, CC
        },
        e: function(CC) {
          yC = !0, cC = CC
        },
        f: function() {
          try {
            gC || null == zC.return || zC.return()
          } finally {
            if (yC) throw cC
          }
        }
      }
    }

    function MC(CC, FC) {
      if (CC) {
        if ("string" === typeof CC) return NC(CC, FC);
        var zC = Object.prototype.toString.call(CC).slice(8, -1);
        return "Object" === zC && CC.constructor && (zC = CC.constructor.name), "Map" === zC || "Set" === zC ? Array.from(CC) : "Arguments" === zC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(zC) ? NC(CC, FC) : void 0
      }
    }

    function NC(CC, FC) {
      (null == FC || FC > CC.length) && (FC = CC.length);
      for (var zC = 0, IC = new Array(FC); zC < FC; zC++) IC[zC] = CC[zC];
      return IC
    }

    function iC(CC, FC) {
      if (!(CC instanceof FC)) throw new TypeError("Cannot call a class as a function")
    }

    function tC(CC, FC) {
      for (var zC = 0; zC < FC.length; zC++) {
        var IC = FC[zC];
        IC.enumerable = IC.enumerable || !1, IC.configurable = !0, "value" in IC && (IC.writable = !0), Object.defineProperty(CC, IC.key, IC)
      }
    }

    function JC(CC, FC) {
      if ("function" !== typeof FC && null !== FC) throw new TypeError("Super expression must either be null or a function");
      Object.defineProperty(CC, "prototype", {
        value: Object.create(FC && FC.prototype, {
          constructor: {
            value: CC,
            writable: !0,
            configurable: !0
          }
        }),
        writable: !1
      }), FC && fC(CC, FC)
    }

    function fC(CC, FC) {
      return fC = Object.setPrototypeOf || function(CC, FC) {
        return CC.__proto__ = FC, CC
      }, fC(CC, FC)
    }

    function UC(CC) {
      var FC = WC();
      return function() {
        var zC, IC = VC(CC);
        if (FC) {
          var wC = VC(this).constructor;
          zC = Reflect.construct(IC, arguments, wC)
        } else zC = IC.apply(this, arguments);
        return SC(this, zC)
      }
    }

    function SC(CC, FC) {
      if (FC && ("object" === IC(FC) || "function" === typeof FC)) return FC;
      if (void 0 !== FC) throw new TypeError("Derived constructors may only return object or undefined");
      return PC(CC)
    }

    function PC(CC) {
      if (void 0 === CC) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return CC
    }

    function WC() {
      if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
      if (Reflect.construct.sham) return !1;
      if ("function" === typeof Proxy) return !0;
      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
      } catch (CC) {
        return !1
      }
    }

    function VC(CC) {
      return VC = Object.setPrototypeOf ? Object.getPrototypeOf : function(CC) {
        return CC.__proto__ || Object.getPrototypeOf(CC)
      }, VC(CC)
    }

    function aC(CC, FC, zC) {
      return FC in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }
    var HC = {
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
      RC = function(CC) {
        JC(gC, CC);
        var FC, zC, IC, cC = UC(gC);

        function gC(CC, FC) {
          var zC;
          return iC(this, gC), aC(PC(zC = cC.call(this, CC, FC)), "handleFormat", (function(CC) {
            var FC = zC.props.format;
            return FC ? FC(CC) : CC
          })), aC(PC(zC), "handleUpdate", (function() {
            if (zC.slider) {
              var CC = zC.props.orientation,
                FC = (0, kC.capitalize)(HC.orientation[CC].dimension),
                IC = zC.slider["offset".concat(FC)],
                wC = zC.handle["offset".concat(FC)];
              zC.setState({
                limit: IC - wC,
                grab: wC / 2
              })
            }
          })), aC(PC(zC), "handleStart", (function(CC) {
            var FC = zC.props.onChangeStart;
            document.addEventListener("mousemove", zC.handleDrag), document.addEventListener("mouseup", zC.handleEnd), zC.setState({
              active: !0
            }, (function() {
              FC && FC(CC)
            }))
          })), aC(PC(zC), "handleDrag", (function(CC) {
            CC.stopPropagation();
            var FC = zC.props.onChange,
              IC = CC.target,
              wC = IC.className,
              cC = IC.classList,
              gC = IC.dataset;
            if (FC && "rangeslider__labels" !== wC) {
              var yC = zC.position(CC);
              cC && cC.contains("rangeslider__label-item") && gC.value && (yC = parseFloat(gC.value)), FC && FC(yC, CC)
            }
          })), aC(PC(zC), "handleEnd", (function(CC) {
            var FC = zC.props.onChangeComplete;
            zC.setState({
              active: !1
            }, (function() {
              FC && FC(CC)
            })), document.removeEventListener("mousemove", zC.handleDrag), document.removeEventListener("mouseup", zC.handleEnd)
          })), aC(PC(zC), "handleKeyDown", (function(CC) {
            CC.preventDefault();
            var FC, IC = CC.keyCode,
              wC = zC.props,
              cC = wC.value,
              gC = wC.min,
              yC = wC.max,
              kC = wC.step,
              GC = wC.onChange;
            switch (IC) {
              case 38:
              case 39:
                FC = cC + kC > yC ? yC : cC + kC, GC && GC(FC, CC);
                break;
              case 37:
              case 40:
                FC = cC - kC < gC ? gC : cC - kC, GC && GC(FC, CC)
            }
          })), aC(PC(zC), "getPositionFromValue", (function(CC) {
            var FC = zC.state.limit,
              IC = zC.props,
              wC = IC.min,
              cC = (CC - wC) / (IC.max - wC);
            return Math.round(cC * FC)
          })), aC(PC(zC), "getValueFromPosition", (function(CC) {
            var FC = zC.state.limit,
              IC = zC.props,
              wC = IC.orientation,
              cC = IC.min,
              gC = IC.max,
              yC = IC.step,
              GC = (0, kC.clamp)(CC, 0, FC) / (FC || 1),
              vC = yC * Math.round(GC * (gC - cC) / yC),
              pC = "horizontal" === wC ? vC + cC : gC - vC;
            return (0, kC.clamp)(pC, cC, gC)
          })), aC(PC(zC), "position", (function(CC) {
            var FC = zC.state.grab,
              IC = zC.props,
              wC = IC.orientation,
              cC = IC.reverse,
              gC = zC.slider,
              yC = HC.orientation[wC].coordinate,
              GC = cC ? HC.orientation[wC].reverseDirection : HC.orientation[wC].direction,
              vC = "client".concat((0, kC.capitalize)(yC)),
              pC = CC.touches ? CC.touches[0][vC] : CC[vC],
              nC = gC.getBoundingClientRect()[GC],
              MC = cC ? nC - pC - FC : pC - nC - FC;
            return zC.getValueFromPosition(MC)
          })), aC(PC(zC), "coordinates", (function(CC) {
            var FC = zC.state,
              IC = FC.limit,
              wC = FC.grab,
              cC = zC.props.orientation,
              gC = zC.getValueFromPosition(CC),
              yC = zC.getPositionFromValue(gC),
              kC = "horizontal" === cC ? yC + wC : yC;
            return {
              fill: "horizontal" === cC ? kC : IC - kC,
              handle: kC,
              label: kC
            }
          })), aC(PC(zC), "renderLabels", (function(CC) {
            return (0, GC.jsx)("ul", {
              ref: function(CC) {
                zC.labels = CC
              },
              className: (0, wC.default)("rangeslider__labels"),
              children: CC
            })
          })), zC.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, zC
        }
        return FC = gC, (zC = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new yC.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var CC = this,
              FC = this.props,
              zC = FC.value,
              IC = FC.orientation,
              cC = FC.className,
              gC = FC.tooltip,
              yC = FC.reverse,
              kC = FC.labels,
              vC = FC.min,
              pC = FC.max,
              MC = FC.handleLabel,
              NC = this.state.active,
              iC = HC.orientation[IC].dimension,
              tC = yC ? HC.orientation[IC].reverseDirection : HC.orientation[IC].direction,
              JC = this.getPositionFromValue(zC),
              fC = this.coordinates(JC),
              UC = aC({}, iC, "".concat(fC.fill, "px")),
              SC = aC({}, tC, "".concat(fC.handle, "px")),
              PC = gC && NC,
              WC = [],
              VC = Object.keys(kC);
            if (VC.length > 0) {
              var RC, OC = nC(VC = VC.sort((function(CC, FC) {
                return yC ? CC - FC : FC - CC
              })));
              try {
                for (OC.s(); !(RC = OC.n()).done;) {
                  var bC = RC.value,
                    xC = this.getPositionFromValue(bC),
                    ZC = this.coordinates(xC),
                    EC = aC({}, tC, "".concat(ZC.label, "px"));
                  WC.push((0, GC.jsx)("li", {
                    className: (0, wC.default)("rangeslider__label-item"),
                    "data-value": bC,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: EC,
                    children: this.props.labels[bC]
                  }, bC))
                }
              } catch (QC) {
                OC.e(QC)
              } finally {
                OC.f()
              }
            }
            return (0, GC.jsxs)("div", {
              ref: function(FC) {
                CC.slider = FC
              },
              className: (0, wC.default)("rangeslider", "rangeslider-".concat(IC), {
                "rangeslider-reverse": yC
              }, cC),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": vC,
              "aria-valuemax": pC,
              "aria-valuenow": zC,
              "aria-orientation": IC,
              children: [(0, GC.jsx)("div", {
                className: "rangeslider__fill",
                style: UC
              }), (0, GC.jsxs)("div", {
                ref: function(FC) {
                  CC.handle = FC
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: SC,
                tabIndex: 0,
                children: [PC && (0, GC.jsx)("div", {
                  ref: function(FC) {
                    CC.tooltip = FC
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, GC.jsx)("span", {
                    children: this.handleFormat(zC)
                  })
                }), (0, GC.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: MC
                })]
              }), kC && this.renderLabels(WC)]
            })
          }
        }]) && tC(FC.prototype, zC), IC && tC(FC, IC), Object.defineProperty(FC, "prototype", {
          writable: !1
        }), gC
      }(cC.Component);
    aC(RC, "propTypes", {
      min: gC.default.number,
      max: gC.default.number,
      step: gC.default.number,
      value: gC.default.number,
      orientation: gC.default.string,
      tooltip: gC.default.bool,
      reverse: gC.default.bool,
      labels: gC.default.object,
      handleLabel: gC.default.string,
      format: gC.default.func,
      onChangeStart: gC.default.func,
      onChange: gC.default.func,
      onChangeComplete: gC.default.func
    }), aC(RC, "defaultProps", {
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
    var OC = RC;
    FC.default = OC
  },
  11428: (CC, FC, zC) => {
    var IC;
    FC.b = void 0;
    var wC = ((IC = zC(11435)) && IC.__esModule ? IC : {
      default: IC
    }).default;
    FC.b = wC
  },
  11449: (CC, FC) => {
    Object.defineProperty(FC, "__esModule", {
      value: !0
    }), FC.capitalize = function(CC) {
      return CC.charAt(0).toUpperCase() + CC.substr(1)
    }, FC.clamp = function(CC, FC, zC) {
      return Math.min(Math.max(CC, FC), zC)
    }
  },
  8909: (CC, FC, zC) => {
    var IC = zC(8913);

    function wC() {}

    function cC() {}
    cC.resetWarningCache = wC, CC.exports = function() {
      function CC(CC, FC, zC, wC, cC, gC) {
        if (gC !== IC) {
          var yC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yC.name = "Invariant Violation", yC
        }
      }

      function FC() {
        return CC
      }
      CC.isRequired = CC;
      var zC = {
        array: CC,
        bigint: CC,
        bool: CC,
        func: CC,
        number: CC,
        object: CC,
        string: CC,
        symbol: CC,
        any: CC,
        arrayOf: FC,
        element: CC,
        elementType: CC,
        instanceOf: FC,
        node: CC,
        objectOf: FC,
        oneOf: FC,
        oneOfType: FC,
        shape: FC,
        exact: FC,
        checkPropTypes: cC,
        resetWarningCache: wC
      };
      return zC.PropTypes = zC, zC
    }
  },
  8902: (CC, FC, zC) => {
    CC.exports = zC(8909)()
  },
  8913: CC => {
    CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11444: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => bC
    });
    var IC = function() {
        if ("undefined" !== typeof Map) return Map;

        function CC(CC, FC) {
          var zC = -1;
          return CC.some((function(CC, IC) {
            return CC[0] === FC && (zC = IC, !0)
          })), zC
        }
        return function() {
          function FC() {
            this.__entries__ = []
          }
          return Object.defineProperty(FC.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), FC.prototype.get = function(FC) {
            var zC = CC(this.__entries__, FC),
              IC = this.__entries__[zC];
            return IC && IC[1]
          }, FC.prototype.set = function(FC, zC) {
            var IC = CC(this.__entries__, FC);
            ~IC ? this.__entries__[IC][1] = zC : this.__entries__.push([FC, zC])
          }, FC.prototype.delete = function(FC) {
            var zC = this.__entries__,
              IC = CC(zC, FC);
            ~IC && zC.splice(IC, 1)
          }, FC.prototype.has = function(FC) {
            return !!~CC(this.__entries__, FC)
          }, FC.prototype.clear = function() {
            this.__entries__.splice(0)
          }, FC.prototype.forEach = function(CC, FC) {
            void 0 === FC && (FC = null);
            for (var zC = 0, IC = this.__entries__; zC < IC.length; zC++) {
              var wC = IC[zC];
              CC.call(FC, wC[1], wC[0])
            }
          }, FC
        }()
      }(),
      wC = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      cC = "undefined" !== typeof zC.g && zC.g.Math === Math ? zC.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      gC = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(cC) : function(CC) {
        return setTimeout((function() {
          return CC(Date.now())
        }), 1e3 / 60)
      };

    function yC(CC, FC) {
      var zC = !1,
        IC = !1,
        wC = 0;

      function cC() {
        zC && (zC = !1, CC()), IC && kC()
      }

      function yC() {
        gC(cC)
      }

      function kC() {
        var CC = Date.now();
        if (zC) {
          if (CC - wC < 2) return;
          IC = !0
        } else zC = !0, IC = !1, setTimeout(yC, FC);
        wC = CC
      }
      return kC
    }
    var kC = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      GC = "undefined" !== typeof MutationObserver,
      vC = function() {
        function CC() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = yC(this.refresh.bind(this), 20)
        }
        return CC.prototype.addObserver = function(CC) {
          ~this.observers_.indexOf(CC) || this.observers_.push(CC), this.connected_ || this.connect_()
        }, CC.prototype.removeObserver = function(CC) {
          var FC = this.observers_,
            zC = FC.indexOf(CC);
          ~zC && FC.splice(zC, 1), !FC.length && this.connected_ && this.disconnect_()
        }, CC.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, CC.prototype.updateObservers_ = function() {
          var CC = this.observers_.filter((function(CC) {
            return CC.gatherActive(), CC.hasActive()
          }));
          return CC.forEach((function(CC) {
            return CC.broadcastActive()
          })), CC.length > 0
        }, CC.prototype.connect_ = function() {
          wC && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), GC ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, CC.prototype.disconnect_ = function() {
          wC && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, CC.prototype.onTransitionEnd_ = function(CC) {
          var FC = CC.propertyName,
            zC = void 0 === FC ? "" : FC;
          kC.some((function(CC) {
            return !!~zC.indexOf(CC)
          })) && this.refresh()
        }, CC.getInstance = function() {
          return this.instance_ || (this.instance_ = new CC), this.instance_
        }, CC.instance_ = null, CC
      }(),
      pC = function(CC, FC) {
        for (var zC = 0, IC = Object.keys(FC); zC < IC.length; zC++) {
          var wC = IC[zC];
          Object.defineProperty(CC, wC, {
            value: FC[wC],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return CC
      },
      nC = function(CC) {
        return CC && CC.ownerDocument && CC.ownerDocument.defaultView || cC
      },
      MC = WC(0, 0, 0, 0);

    function NC(CC) {
      return parseFloat(CC) || 0
    }

    function iC(CC) {
      for (var FC = [], zC = 1; zC < arguments.length; zC++) FC[zC - 1] = arguments[zC];
      return FC.reduce((function(FC, zC) {
        return FC + NC(CC["border-" + zC + "-width"])
      }), 0)
    }

    function tC(CC) {
      for (var FC = {}, zC = 0, IC = ["top", "right", "bottom", "left"]; zC < IC.length; zC++) {
        var wC = IC[zC],
          cC = CC["padding-" + wC];
        FC[wC] = NC(cC)
      }
      return FC
    }

    function JC(CC) {
      var FC = CC.getBBox();
      return WC(0, 0, FC.width, FC.height)
    }

    function fC(CC) {
      var FC = CC.clientWidth,
        zC = CC.clientHeight;
      if (!FC && !zC) return MC;
      var IC = nC(CC).getComputedStyle(CC),
        wC = tC(IC),
        cC = wC.left + wC.right,
        gC = wC.top + wC.bottom,
        yC = NC(IC.width),
        kC = NC(IC.height);
      if ("border-box" === IC.boxSizing && (Math.round(yC + cC) !== FC && (yC -= iC(IC, "left", "right") + cC), Math.round(kC + gC) !== zC && (kC -= iC(IC, "top", "bottom") + gC)), !SC(CC)) {
        var GC = Math.round(yC + cC) - FC,
          vC = Math.round(kC + gC) - zC;
        1 !== Math.abs(GC) && (yC -= GC), 1 !== Math.abs(vC) && (kC -= vC)
      }
      return WC(wC.left, wC.top, yC, kC)
    }
    var UC = "undefined" !== typeof SVGGraphicsElement ? function(CC) {
      return CC instanceof nC(CC).SVGGraphicsElement
    } : function(CC) {
      return CC instanceof nC(CC).SVGElement && "function" === typeof CC.getBBox
    };

    function SC(CC) {
      return CC === nC(CC).document.documentElement
    }

    function PC(CC) {
      var FC = CC.x,
        zC = CC.y,
        IC = CC.width,
        wC = CC.height,
        cC = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
        gC = Object.create(cC.prototype);
      return pC(gC, {
        x: FC,
        y: zC,
        width: IC,
        height: wC,
        top: zC,
        right: FC + IC,
        bottom: wC + zC,
        left: FC
      }), gC
    }

    function WC(CC, FC, zC, IC) {
      return {
        x: CC,
        y: FC,
        width: zC,
        height: IC
      }
    }
    var VC = function() {
        function CC(CC) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = WC(0, 0, 0, 0), this.target = CC
        }
        return CC.prototype.isActive = function() {
          var CC, FC = (CC = this.target, wC ? UC(CC) ? JC(CC) : fC(CC) : MC);
          return this.contentRect_ = FC, FC.width !== this.broadcastWidth || FC.height !== this.broadcastHeight
        }, CC.prototype.broadcastRect = function() {
          var CC = this.contentRect_;
          return this.broadcastWidth = CC.width, this.broadcastHeight = CC.height, CC
        }, CC
      }(),
      aC = function(CC, FC) {
        var zC = PC(FC);
        pC(this, {
          target: CC,
          contentRect: zC
        })
      },
      HC = function() {
        function CC(CC, FC, zC) {
          if (this.activeObservations_ = [], this.observations_ = new IC, "function" !== typeof CC) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = CC, this.controller_ = FC, this.callbackCtx_ = zC
        }
        return CC.prototype.observe = function(CC) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(CC instanceof nC(CC).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var FC = this.observations_;
            FC.has(CC) || (FC.set(CC, new VC(CC)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, CC.prototype.unobserve = function(CC) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(CC instanceof nC(CC).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var FC = this.observations_;
            FC.has(CC) && (FC.delete(CC), FC.size || this.controller_.removeObserver(this))
          }
        }, CC.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, CC.prototype.gatherActive = function() {
          var CC = this;
          this.clearActive(), this.observations_.forEach((function(FC) {
            FC.isActive() && CC.activeObservations_.push(FC)
          }))
        }, CC.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var CC = this.callbackCtx_,
              FC = this.activeObservations_.map((function(CC) {
                return new aC(CC.target, CC.broadcastRect())
              }));
            this.callback_.call(CC, FC, CC), this.clearActive()
          }
        }, CC.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, CC.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, CC
      }(),
      RC = "undefined" !== typeof WeakMap ? new WeakMap : new IC,
      OC = function CC(FC) {
        if (!(this instanceof CC)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var zC = vC.getInstance(),
          IC = new HC(FC, zC, this);
        RC.set(this, IC)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(CC) {
      OC.prototype[CC] = function() {
        var FC;
        return (FC = RC.get(this))[CC].apply(FC, arguments)
      }
    }));
    const bC = "undefined" !== typeof cC.ResizeObserver ? cC.ResizeObserver : OC
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);