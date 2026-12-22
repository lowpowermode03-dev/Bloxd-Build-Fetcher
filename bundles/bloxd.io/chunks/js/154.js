export const id = 154;
export const ids = [154];
export const modules = {
  10191: (II, LI, eI) => {
    function AI(II) {
      return AI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, AI(II)
    }
    Object.defineProperty(LI, "__esModule", {
      value: !0
    }), LI.default = void 0;
    var XI = yI(eI(1309)),
      aI = function(II, LI) {
        if (!LI && II && II.__esModule) return II;
        if (null === II || "object" !== AI(II) && "function" !== typeof II) return {
          default: II
        };
        var eI = uI(LI);
        if (eI && eI.has(II)) return eI.get(II);
        var XI = {},
          aI = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var KI in II)
          if ("default" !== KI && Object.prototype.hasOwnProperty.call(II, KI)) {
            var SI = aI ? Object.getOwnPropertyDescriptor(II, KI) : null;
            SI && (SI.get || SI.set) ? Object.defineProperty(XI, KI, SI) : XI[KI] = II[KI]
          } XI.default = II, eI && eI.set(II, XI);
        return XI
      }(eI(73)),
      KI = yI(eI(7870)),
      SI = yI(eI(10196)),
      fI = eI(10199),
      GI = eI(1336);

    function uI(II) {
      if ("function" !== typeof WeakMap) return null;
      var LI = new WeakMap,
        eI = new WeakMap;
      return (uI = function(II) {
        return II ? eI : LI
      })(II)
    }

    function yI(II) {
      return II && II.__esModule ? II : {
        default: II
      }
    }

    function TI(II, LI) {
      var eI = "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
      if (!eI) {
        if (Array.isArray(II) || (eI = function(II, LI) {
            if (!II) return;
            if ("string" === typeof II) return HI(II, LI);
            var eI = Object.prototype.toString.call(II).slice(8, -1);
            "Object" === eI && II.constructor && (eI = II.constructor.name);
            if ("Map" === eI || "Set" === eI) return Array.from(II);
            if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return HI(II, LI)
          }(II)) || LI && II && "number" === typeof II.length) {
          eI && (II = eI);
          var AI = 0,
            XI = function() {};
          return {
            s: XI,
            n: function() {
              return AI >= II.length ? {
                done: !0
              } : {
                done: !1,
                value: II[AI++]
              }
            },
            e: function(II) {
              throw II
            },
            f: XI
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var aI, KI = !0,
        SI = !1;
      return {
        s: function() {
          eI = eI.call(II)
        },
        n: function() {
          var II = eI.next();
          return KI = II.done, II
        },
        e: function(II) {
          SI = !0, aI = II
        },
        f: function() {
          try {
            KI || null == eI.return || eI.return()
          } finally {
            if (SI) throw aI
          }
        }
      }
    }

    function HI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function vI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, AI.key, AI)
      }
    }

    function cI(II, LI) {
      return cI = Object.setPrototypeOf || function(II, LI) {
        return II.__proto__ = LI, II
      }, cI(II, LI)
    }

    function JI(II) {
      var LI = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (II) {
          return !1
        }
      }();
      return function() {
        var eI, XI = hI(II);
        if (LI) {
          var aI = hI(this).constructor;
          eI = Reflect.construct(XI, arguments, aI)
        } else eI = XI.apply(this, arguments);
        return function(II, LI) {
          if (LI && ("object" === AI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return BI(II)
        }(this, eI)
      }
    }

    function BI(II) {
      if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return II
    }

    function hI(II) {
      return hI = Object.setPrototypeOf ? Object.getPrototypeOf : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, hI(II)
    }

    function pI(II, LI, eI) {
      return LI in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var zI = {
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
      dI = function(II) {
        ! function(II, LI) {
          if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(II, "prototype", {
            value: Object.create(LI && LI.prototype, {
              constructor: {
                value: II,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), LI && cI(II, LI)
        }(KI, II);
        var LI, eI, AI, aI = JI(KI);

        function KI(II, LI) {
          var eI;
          return function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, KI), pI(BI(eI = aI.call(this, II, LI)), "handleFormat", (function(II) {
            var LI = eI.props.format;
            return LI ? LI(II) : II
          })), pI(BI(eI), "handleUpdate", (function() {
            if (eI.slider) {
              var II = eI.props.orientation,
                LI = (0, fI.capitalize)(zI.orientation[II].dimension),
                AI = eI.slider["offset".concat(LI)],
                XI = eI.handle["offset".concat(LI)];
              eI.setState({
                limit: AI - XI,
                grab: XI / 2
              })
            }
          })), pI(BI(eI), "handleStart", (function(II) {
            var LI = eI.props.onChangeStart;
            document.addEventListener("mousemove", eI.handleDrag), document.addEventListener("mouseup", eI.handleEnd), eI.setState({
              active: !0
            }, (function() {
              LI && LI(II)
            }))
          })), pI(BI(eI), "handleDrag", (function(II) {
            II.stopPropagation();
            var LI = eI.props.onChange,
              AI = II.target,
              XI = AI.className,
              aI = AI.classList,
              KI = AI.dataset;
            if (LI && "rangeslider__labels" !== XI) {
              var SI = eI.position(II);
              aI && aI.contains("rangeslider__label-item") && KI.value && (SI = parseFloat(KI.value)), LI && LI(SI, II)
            }
          })), pI(BI(eI), "handleEnd", (function(II) {
            var LI = eI.props.onChangeComplete;
            eI.setState({
              active: !1
            }, (function() {
              LI && LI(II)
            })), document.removeEventListener("mousemove", eI.handleDrag), document.removeEventListener("mouseup", eI.handleEnd)
          })), pI(BI(eI), "handleKeyDown", (function(II) {
            II.preventDefault();
            var LI, AI = II.keyCode,
              XI = eI.props,
              aI = XI.value,
              KI = XI.min,
              SI = XI.max,
              fI = XI.step,
              GI = XI.onChange;
            switch (AI) {
              case 38:
              case 39:
                LI = aI + fI > SI ? SI : aI + fI, GI && GI(LI, II);
                break;
              case 37:
              case 40:
                LI = aI - fI < KI ? KI : aI - fI, GI && GI(LI, II)
            }
          })), pI(BI(eI), "getPositionFromValue", (function(II) {
            var LI = eI.state.limit,
              AI = eI.props,
              XI = AI.min,
              aI = (II - XI) / (AI.max - XI);
            return Math.round(aI * LI)
          })), pI(BI(eI), "getValueFromPosition", (function(II) {
            var LI = eI.state.limit,
              AI = eI.props,
              XI = AI.orientation,
              aI = AI.min,
              KI = AI.max,
              SI = AI.step,
              GI = (0, fI.clamp)(II, 0, LI) / (LI || 1),
              uI = SI * Math.round(GI * (KI - aI) / SI),
              yI = "horizontal" === XI ? uI + aI : KI - uI;
            return (0, fI.clamp)(yI, aI, KI)
          })), pI(BI(eI), "position", (function(II) {
            var LI = eI.state.grab,
              AI = eI.props,
              XI = AI.orientation,
              aI = AI.reverse,
              KI = eI.slider,
              SI = zI.orientation[XI].coordinate,
              GI = aI ? zI.orientation[XI].reverseDirection : zI.orientation[XI].direction,
              uI = "client".concat((0, fI.capitalize)(SI)),
              yI = II.touches ? II.touches[0][uI] : II[uI],
              TI = KI.getBoundingClientRect()[GI],
              HI = aI ? TI - yI - LI : yI - TI - LI;
            return eI.getValueFromPosition(HI)
          })), pI(BI(eI), "coordinates", (function(II) {
            var LI = eI.state,
              AI = LI.limit,
              XI = LI.grab,
              aI = eI.props.orientation,
              KI = eI.getValueFromPosition(II),
              SI = eI.getPositionFromValue(KI),
              fI = "horizontal" === aI ? SI + XI : SI;
            return {
              fill: "horizontal" === aI ? fI : AI - fI,
              handle: fI,
              label: fI
            }
          })), pI(BI(eI), "renderLabels", (function(II) {
            return (0, GI.jsx)("ul", {
              ref: function(II) {
                eI.labels = II
              },
              className: (0, XI.default)("rangeslider__labels"),
              children: II
            })
          })), eI.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, eI
        }
        return LI = KI, (eI = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new SI.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var II = this,
              LI = this.props,
              eI = LI.value,
              AI = LI.orientation,
              aI = LI.className,
              KI = LI.tooltip,
              SI = LI.reverse,
              fI = LI.labels,
              uI = LI.min,
              yI = LI.max,
              HI = LI.handleLabel,
              vI = this.state.active,
              cI = zI.orientation[AI].dimension,
              JI = SI ? zI.orientation[AI].reverseDirection : zI.orientation[AI].direction,
              BI = this.getPositionFromValue(eI),
              hI = this.coordinates(BI),
              dI = pI({}, cI, "".concat(hI.fill, "px")),
              CI = pI({}, JI, "".concat(hI.handle, "px")),
              wI = KI && vI,
              mI = [],
              UI = Object.keys(fI);
            if (UI.length > 0) {
              var sI, WI = TI(UI = UI.sort((function(II, LI) {
                return SI ? II - LI : LI - II
              })));
              try {
                for (WI.s(); !(sI = WI.n()).done;) {
                  var FI = sI.value,
                    lI = this.getPositionFromValue(FI),
                    nI = this.coordinates(lI),
                    DI = pI({}, JI, "".concat(nI.label, "px"));
                  mI.push((0, GI.jsx)("li", {
                    className: (0, XI.default)("rangeslider__label-item"),
                    "data-value": FI,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: DI,
                    children: this.props.labels[FI]
                  }, FI))
                }
              } catch (OI) {
                WI.e(OI)
              } finally {
                WI.f()
              }
            }
            return (0, GI.jsxs)("div", {
              ref: function(LI) {
                II.slider = LI
              },
              className: (0, XI.default)("rangeslider", "rangeslider-".concat(AI), {
                "rangeslider-reverse": SI
              }, aI),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": uI,
              "aria-valuemax": yI,
              "aria-valuenow": eI,
              "aria-orientation": AI,
              children: [(0, GI.jsx)("div", {
                className: "rangeslider__fill",
                style: dI
              }), (0, GI.jsxs)("div", {
                ref: function(LI) {
                  II.handle = LI
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: CI,
                tabIndex: 0,
                children: [wI && (0, GI.jsx)("div", {
                  ref: function(LI) {
                    II.tooltip = LI
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, GI.jsx)("span", {
                    children: this.handleFormat(eI)
                  })
                }), (0, GI.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: HI
                })]
              }), fI && this.renderLabels(mI)]
            })
          }
        }]) && vI(LI.prototype, eI), AI && vI(LI, AI), Object.defineProperty(LI, "prototype", {
          writable: !1
        }), KI
      }(aI.Component);
    pI(dI, "propTypes", {
      min: KI.default.number,
      max: KI.default.number,
      step: KI.default.number,
      value: KI.default.number,
      orientation: KI.default.string,
      tooltip: KI.default.bool,
      reverse: KI.default.bool,
      labels: KI.default.object,
      handleLabel: KI.default.string,
      format: KI.default.func,
      onChangeStart: KI.default.func,
      onChange: KI.default.func,
      onChangeComplete: KI.default.func
    }), pI(dI, "defaultProps", {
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
    var CI = dI;
    LI.default = CI
  },
  10184: (II, LI, eI) => {
    var AI;
    LI.d = void 0;
    var XI = ((AI = eI(10191)) && AI.__esModule ? AI : {
      default: AI
    }).default;
    LI.d = XI
  },
  10199: (II, LI) => {
    Object.defineProperty(LI, "__esModule", {
      value: !0
    }), LI.capitalize = function(II) {
      return II.charAt(0).toUpperCase() + II.substr(1)
    }, LI.clamp = function(II, LI, eI) {
      return Math.min(Math.max(II, LI), eI)
    }
  },
  7876: (II, LI, eI) => {
    var AI = eI(7884);

    function XI() {}

    function aI() {}
    aI.resetWarningCache = XI, II.exports = function() {
      function II(II, LI, eI, XI, aI, KI) {
        if (KI !== AI) {
          var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SI.name = "Invariant Violation", SI
        }
      }

      function LI() {
        return II
      }
      II.isRequired = II;
      var eI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: LI,
        element: II,
        elementType: II,
        instanceOf: LI,
        node: II,
        objectOf: LI,
        oneOf: LI,
        oneOfType: LI,
        shape: LI,
        exact: LI,
        checkPropTypes: aI,
        resetWarningCache: XI
      };
      return eI.PropTypes = eI, eI
    }
  },
  7870: (II, LI, eI) => {
    II.exports = eI(7876)()
  },
  7884: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10196: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => mI
    });
    var AI = function() {
        if ("undefined" !== typeof Map) return Map;

        function II(II, LI) {
          var eI = -1;
          return II.some((function(II, AI) {
            return II[0] === LI && (eI = AI, !0)
          })), eI
        }
        return function() {
          function LI() {
            this.__entries__ = []
          }
          return Object.defineProperty(LI.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), LI.prototype.get = function(LI) {
            var eI = II(this.__entries__, LI),
              AI = this.__entries__[eI];
            return AI && AI[1]
          }, LI.prototype.set = function(LI, eI) {
            var AI = II(this.__entries__, LI);
            ~AI ? this.__entries__[AI][1] = eI : this.__entries__.push([LI, eI])
          }, LI.prototype.delete = function(LI) {
            var eI = this.__entries__,
              AI = II(eI, LI);
            ~AI && eI.splice(AI, 1)
          }, LI.prototype.has = function(LI) {
            return !!~II(this.__entries__, LI)
          }, LI.prototype.clear = function() {
            this.__entries__.splice(0)
          }, LI.prototype.forEach = function(II, LI) {
            void 0 === LI && (LI = null);
            for (var eI = 0, AI = this.__entries__; eI < AI.length; eI++) {
              var XI = AI[eI];
              II.call(LI, XI[1], XI[0])
            }
          }, LI
        }()
      }(),
      XI = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      aI = "undefined" !== typeof eI.g && eI.g.Math === Math ? eI.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      KI = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(aI) : function(II) {
        return setTimeout((function() {
          return II(Date.now())
        }), 1e3 / 60)
      };
    var SI = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      fI = "undefined" !== typeof MutationObserver,
      GI = function() {
        function II() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(II, LI) {
            var eI = !1,
              AI = !1,
              XI = 0;

            function aI() {
              eI && (eI = !1, II()), AI && fI()
            }

            function SI() {
              KI(aI)
            }

            function fI() {
              var II = Date.now();
              if (eI) {
                if (II - XI < 2) return;
                AI = !0
              } else eI = !0, AI = !1, setTimeout(SI, LI);
              XI = II
            }
            return fI
          }(this.refresh.bind(this), 20)
        }
        return II.prototype.addObserver = function(II) {
          ~this.observers_.indexOf(II) || this.observers_.push(II), this.connected_ || this.connect_()
        }, II.prototype.removeObserver = function(II) {
          var LI = this.observers_,
            eI = LI.indexOf(II);
          ~eI && LI.splice(eI, 1), !LI.length && this.connected_ && this.disconnect_()
        }, II.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, II.prototype.updateObservers_ = function() {
          var II = this.observers_.filter((function(II) {
            return II.gatherActive(), II.hasActive()
          }));
          return II.forEach((function(II) {
            return II.broadcastActive()
          })), II.length > 0
        }, II.prototype.connect_ = function() {
          XI && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), fI ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, II.prototype.disconnect_ = function() {
          XI && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, II.prototype.onTransitionEnd_ = function(II) {
          var LI = II.propertyName,
            eI = void 0 === LI ? "" : LI;
          SI.some((function(II) {
            return !!~eI.indexOf(II)
          })) && this.refresh()
        }, II.getInstance = function() {
          return this.instance_ || (this.instance_ = new II), this.instance_
        }, II.instance_ = null, II
      }(),
      uI = function(II, LI) {
        for (var eI = 0, AI = Object.keys(LI); eI < AI.length; eI++) {
          var XI = AI[eI];
          Object.defineProperty(II, XI, {
            value: LI[XI],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return II
      },
      yI = function(II) {
        return II && II.ownerDocument && II.ownerDocument.defaultView || aI
      },
      TI = hI(0, 0, 0, 0);

    function HI(II) {
      return parseFloat(II) || 0
    }

    function vI(II) {
      for (var LI = [], eI = 1; eI < arguments.length; eI++) LI[eI - 1] = arguments[eI];
      return LI.reduce((function(LI, eI) {
        return LI + HI(II["border-" + eI + "-width"])
      }), 0)
    }

    function cI(II) {
      var LI = II.clientWidth,
        eI = II.clientHeight;
      if (!LI && !eI) return TI;
      var AI = yI(II).getComputedStyle(II),
        XI = function(II) {
          for (var LI = {}, eI = 0, AI = ["top", "right", "bottom", "left"]; eI < AI.length; eI++) {
            var XI = AI[eI],
              aI = II["padding-" + XI];
            LI[XI] = HI(aI)
          }
          return LI
        }(AI),
        aI = XI.left + XI.right,
        KI = XI.top + XI.bottom,
        SI = HI(AI.width),
        fI = HI(AI.height);
      if ("border-box" === AI.boxSizing && (Math.round(SI + aI) !== LI && (SI -= vI(AI, "left", "right") + aI), Math.round(fI + KI) !== eI && (fI -= vI(AI, "top", "bottom") + KI)), ! function(II) {
          return II === yI(II).document.documentElement
        }(II)) {
        var GI = Math.round(SI + aI) - LI,
          uI = Math.round(fI + KI) - eI;
        1 !== Math.abs(GI) && (SI -= GI), 1 !== Math.abs(uI) && (fI -= uI)
      }
      return hI(XI.left, XI.top, SI, fI)
    }
    var JI = "undefined" !== typeof SVGGraphicsElement ? function(II) {
      return II instanceof yI(II).SVGGraphicsElement
    } : function(II) {
      return II instanceof yI(II).SVGElement && "function" === typeof II.getBBox
    };

    function BI(II) {
      return XI ? JI(II) ? function(II) {
        var LI = II.getBBox();
        return hI(0, 0, LI.width, LI.height)
      }(II) : cI(II) : TI
    }

    function hI(II, LI, eI, AI) {
      return {
        x: II,
        y: LI,
        width: eI,
        height: AI
      }
    }
    var pI = function() {
        function II(II) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = hI(0, 0, 0, 0), this.target = II
        }
        return II.prototype.isActive = function() {
          var II = BI(this.target);
          return this.contentRect_ = II, II.width !== this.broadcastWidth || II.height !== this.broadcastHeight
        }, II.prototype.broadcastRect = function() {
          var II = this.contentRect_;
          return this.broadcastWidth = II.width, this.broadcastHeight = II.height, II
        }, II
      }(),
      zI = function(II, LI) {
        var eI = function(II) {
          var LI = II.x,
            eI = II.y,
            AI = II.width,
            XI = II.height,
            aI = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            KI = Object.create(aI.prototype);
          return uI(KI, {
            x: LI,
            y: eI,
            width: AI,
            height: XI,
            top: eI,
            right: LI + AI,
            bottom: XI + eI,
            left: LI
          }), KI
        }(LI);
        uI(this, {
          target: II,
          contentRect: eI
        })
      },
      dI = function() {
        function II(II, LI, eI) {
          if (this.activeObservations_ = [], this.observations_ = new AI, "function" !== typeof II) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = II, this.controller_ = LI, this.callbackCtx_ = eI
        }
        return II.prototype.observe = function(II) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(II instanceof yI(II).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var LI = this.observations_;
            LI.has(II) || (LI.set(II, new pI(II)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, II.prototype.unobserve = function(II) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(II instanceof yI(II).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var LI = this.observations_;
            LI.has(II) && (LI.delete(II), LI.size || this.controller_.removeObserver(this))
          }
        }, II.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, II.prototype.gatherActive = function() {
          var II = this;
          this.clearActive(), this.observations_.forEach((function(LI) {
            LI.isActive() && II.activeObservations_.push(LI)
          }))
        }, II.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var II = this.callbackCtx_,
              LI = this.activeObservations_.map((function(II) {
                return new zI(II.target, II.broadcastRect())
              }));
            this.callback_.call(II, LI, II), this.clearActive()
          }
        }, II.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, II.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, II
      }(),
      CI = "undefined" !== typeof WeakMap ? new WeakMap : new AI,
      wI = function II(LI) {
        if (!(this instanceof II)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var eI = GI.getInstance(),
          AI = new dI(LI, eI, this);
        CI.set(this, AI)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(II) {
      wI.prototype[II] = function() {
        var LI;
        return (LI = CI.get(this))[II].apply(LI, arguments)
      }
    }));
    const mI = "undefined" !== typeof aI.ResizeObserver ? aI.ResizeObserver : wI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);