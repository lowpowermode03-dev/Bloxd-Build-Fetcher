export const id = 153;
export const ids = [153];
export const modules = {
  10171: (EE, mE, XE) => {
    function uE(EE) {
      return uE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
        return typeof EE
      } : function(EE) {
        return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
      }, uE(EE)
    }
    Object.defineProperty(mE, "__esModule", {
      value: !0
    }), mE.default = void 0;
    var OE = IE(XE(1392)),
      pE = function(EE, mE) {
        if (!mE && EE && EE.__esModule) return EE;
        if (null === EE || "object" !== uE(EE) && "function" !== typeof EE) return {
          default: EE
        };
        var XE = CE(mE);
        if (XE && XE.has(EE)) return XE.get(EE);
        var OE = {},
          pE = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var lE in EE)
          if ("default" !== lE && Object.prototype.hasOwnProperty.call(EE, lE)) {
            var UE = pE ? Object.getOwnPropertyDescriptor(EE, lE) : null;
            UE && (UE.get || UE.set) ? Object.defineProperty(OE, lE, UE) : OE[lE] = EE[lE]
          } OE.default = EE, XE && XE.set(EE, OE);
        return OE
      }(XE(86)),
      lE = IE(XE(8044)),
      UE = IE(XE(10177)),
      DE = XE(10179),
      qE = XE(1412);

    function CE(EE) {
      if ("function" !== typeof WeakMap) return null;
      var mE = new WeakMap,
        XE = new WeakMap;
      return (CE = function(EE) {
        return EE ? XE : mE
      })(EE)
    }

    function IE(EE) {
      return EE && EE.__esModule ? EE : {
        default: EE
      }
    }

    function cE(EE, mE) {
      var XE = "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
      if (!XE) {
        if (Array.isArray(EE) || (XE = function(EE, mE) {
            if (!EE) return;
            if ("string" === typeof EE) return LE(EE, mE);
            var XE = Object.prototype.toString.call(EE).slice(8, -1);
            "Object" === XE && EE.constructor && (XE = EE.constructor.name);
            if ("Map" === XE || "Set" === XE) return Array.from(EE);
            if ("Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE)) return LE(EE, mE)
          }(EE)) || mE && EE && "number" === typeof EE.length) {
          XE && (EE = XE);
          var uE = 0,
            OE = function() {};
          return {
            s: OE,
            n: function() {
              return uE >= EE.length ? {
                done: !0
              } : {
                done: !1,
                value: EE[uE++]
              }
            },
            e: function(EE) {
              throw EE
            },
            f: OE
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var pE, lE = !0,
        UE = !1;
      return {
        s: function() {
          XE = XE.call(EE)
        },
        n: function() {
          var EE = XE.next();
          return lE = EE.done, EE
        },
        e: function(EE) {
          UE = !0, pE = EE
        },
        f: function() {
          try {
            lE || null == XE.return || XE.return()
          } finally {
            if (UE) throw pE
          }
        }
      }
    }

    function LE(EE, mE) {
      (null == mE || mE > EE.length) && (mE = EE.length);
      for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
      return uE
    }

    function ME(EE, mE) {
      for (var XE = 0; XE < mE.length; XE++) {
        var uE = mE[XE];
        uE.enumerable = uE.enumerable || !1, uE.configurable = !0, "value" in uE && (uE.writable = !0), Object.defineProperty(EE, uE.key, uE)
      }
    }

    function eE(EE, mE) {
      return eE = Object.setPrototypeOf || function(EE, mE) {
        return EE.__proto__ = mE, EE
      }, eE(EE, mE)
    }

    function AE(EE) {
      var mE = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (EE) {
          return !1
        }
      }();
      return function() {
        var XE, OE = oE(EE);
        if (mE) {
          var pE = oE(this).constructor;
          XE = Reflect.construct(OE, arguments, pE)
        } else XE = OE.apply(this, arguments);
        return function(EE, mE) {
          if (mE && ("object" === uE(mE) || "function" === typeof mE)) return mE;
          if (void 0 !== mE) throw new TypeError("Derived constructors may only return object or undefined");
          return PE(EE)
        }(this, XE)
      }
    }

    function PE(EE) {
      if (void 0 === EE) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return EE
    }

    function oE(EE) {
      return oE = Object.setPrototypeOf ? Object.getPrototypeOf : function(EE) {
        return EE.__proto__ || Object.getPrototypeOf(EE)
      }, oE(EE)
    }

    function JE(EE, mE, XE) {
      return mE in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }
    var TE = {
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
      yE = function(EE) {
        ! function(EE, mE) {
          if ("function" !== typeof mE && null !== mE) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(EE, "prototype", {
            value: Object.create(mE && mE.prototype, {
              constructor: {
                value: EE,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), mE && eE(EE, mE)
        }(lE, EE);
        var mE, XE, uE, pE = AE(lE);

        function lE(EE, mE) {
          var XE;
          return function(EE, mE) {
            if (!(EE instanceof mE)) throw new TypeError("Cannot call a class as a function")
          }(this, lE), JE(PE(XE = pE.call(this, EE, mE)), "handleFormat", (function(EE) {
            var mE = XE.props.format;
            return mE ? mE(EE) : EE
          })), JE(PE(XE), "handleUpdate", (function() {
            if (XE.slider) {
              var EE = XE.props.orientation,
                mE = (0, DE.capitalize)(TE.orientation[EE].dimension),
                uE = XE.slider["offset".concat(mE)],
                OE = XE.handle["offset".concat(mE)];
              XE.setState({
                limit: uE - OE,
                grab: OE / 2
              })
            }
          })), JE(PE(XE), "handleStart", (function(EE) {
            var mE = XE.props.onChangeStart;
            document.addEventListener("mousemove", XE.handleDrag), document.addEventListener("mouseup", XE.handleEnd), XE.setState({
              active: !0
            }, (function() {
              mE && mE(EE)
            }))
          })), JE(PE(XE), "handleDrag", (function(EE) {
            EE.stopPropagation();
            var mE = XE.props.onChange,
              uE = EE.target,
              OE = uE.className,
              pE = uE.classList,
              lE = uE.dataset;
            if (mE && "rangeslider__labels" !== OE) {
              var UE = XE.position(EE);
              pE && pE.contains("rangeslider__label-item") && lE.value && (UE = parseFloat(lE.value)), mE && mE(UE, EE)
            }
          })), JE(PE(XE), "handleEnd", (function(EE) {
            var mE = XE.props.onChangeComplete;
            XE.setState({
              active: !1
            }, (function() {
              mE && mE(EE)
            })), document.removeEventListener("mousemove", XE.handleDrag), document.removeEventListener("mouseup", XE.handleEnd)
          })), JE(PE(XE), "handleKeyDown", (function(EE) {
            EE.preventDefault();
            var mE, uE = EE.keyCode,
              OE = XE.props,
              pE = OE.value,
              lE = OE.min,
              UE = OE.max,
              DE = OE.step,
              qE = OE.onChange;
            switch (uE) {
              case 38:
              case 39:
                mE = pE + DE > UE ? UE : pE + DE, qE && qE(mE, EE);
                break;
              case 37:
              case 40:
                mE = pE - DE < lE ? lE : pE - DE, qE && qE(mE, EE)
            }
          })), JE(PE(XE), "getPositionFromValue", (function(EE) {
            var mE = XE.state.limit,
              uE = XE.props,
              OE = uE.min,
              pE = (EE - OE) / (uE.max - OE);
            return Math.round(pE * mE)
          })), JE(PE(XE), "getValueFromPosition", (function(EE) {
            var mE = XE.state.limit,
              uE = XE.props,
              OE = uE.orientation,
              pE = uE.min,
              lE = uE.max,
              UE = uE.step,
              qE = (0, DE.clamp)(EE, 0, mE) / (mE || 1),
              CE = UE * Math.round(qE * (lE - pE) / UE),
              IE = "horizontal" === OE ? CE + pE : lE - CE;
            return (0, DE.clamp)(IE, pE, lE)
          })), JE(PE(XE), "position", (function(EE) {
            var mE = XE.state.grab,
              uE = XE.props,
              OE = uE.orientation,
              pE = uE.reverse,
              lE = XE.slider,
              UE = TE.orientation[OE].coordinate,
              qE = pE ? TE.orientation[OE].reverseDirection : TE.orientation[OE].direction,
              CE = "client".concat((0, DE.capitalize)(UE)),
              IE = EE.touches ? EE.touches[0][CE] : EE[CE],
              cE = lE.getBoundingClientRect()[qE],
              LE = pE ? cE - IE - mE : IE - cE - mE;
            return XE.getValueFromPosition(LE)
          })), JE(PE(XE), "coordinates", (function(EE) {
            var mE = XE.state,
              uE = mE.limit,
              OE = mE.grab,
              pE = XE.props.orientation,
              lE = XE.getValueFromPosition(EE),
              UE = XE.getPositionFromValue(lE),
              DE = "horizontal" === pE ? UE + OE : UE;
            return {
              fill: "horizontal" === pE ? DE : uE - DE,
              handle: DE,
              label: DE
            }
          })), JE(PE(XE), "renderLabels", (function(EE) {
            return (0, qE.jsx)("ul", {
              ref: function(EE) {
                XE.labels = EE
              },
              className: (0, OE.default)("rangeslider__labels"),
              children: EE
            })
          })), XE.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, XE
        }
        return mE = lE, (XE = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new UE.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var EE = this,
              mE = this.props,
              XE = mE.value,
              uE = mE.orientation,
              pE = mE.className,
              lE = mE.tooltip,
              UE = mE.reverse,
              DE = mE.labels,
              CE = mE.min,
              IE = mE.max,
              LE = mE.handleLabel,
              ME = this.state.active,
              eE = TE.orientation[uE].dimension,
              AE = UE ? TE.orientation[uE].reverseDirection : TE.orientation[uE].direction,
              PE = this.getPositionFromValue(XE),
              oE = this.coordinates(PE),
              yE = JE({}, eE, "".concat(oE.fill, "px")),
              bE = JE({}, AE, "".concat(oE.handle, "px")),
              HE = lE && ME,
              hE = [],
              jE = Object.keys(DE);
            if (jE.length > 0) {
              var zE, QE = cE(jE = jE.sort((function(EE, mE) {
                return UE ? EE - mE : mE - EE
              })));
              try {
                for (QE.s(); !(zE = QE.n()).done;) {
                  var SE = zE.value,
                    iE = this.getPositionFromValue(SE),
                    sE = this.coordinates(iE),
                    RE = JE({}, AE, "".concat(sE.label, "px"));
                  hE.push((0, qE.jsx)("li", {
                    className: (0, OE.default)("rangeslider__label-item"),
                    "data-value": SE,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: RE,
                    children: this.props.labels[SE]
                  }, SE))
                }
              } catch (BE) {
                QE.e(BE)
              } finally {
                QE.f()
              }
            }
            return (0, qE.jsxs)("div", {
              ref: function(mE) {
                EE.slider = mE
              },
              className: (0, OE.default)("rangeslider", "rangeslider-".concat(uE), {
                "rangeslider-reverse": UE
              }, pE),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": CE,
              "aria-valuemax": IE,
              "aria-valuenow": XE,
              "aria-orientation": uE,
              children: [(0, qE.jsx)("div", {
                className: "rangeslider__fill",
                style: yE
              }), (0, qE.jsxs)("div", {
                ref: function(mE) {
                  EE.handle = mE
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: bE,
                tabIndex: 0,
                children: [HE && (0, qE.jsx)("div", {
                  ref: function(mE) {
                    EE.tooltip = mE
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, qE.jsx)("span", {
                    children: this.handleFormat(XE)
                  })
                }), (0, qE.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: LE
                })]
              }), DE && this.renderLabels(hE)]
            })
          }
        }]) && ME(mE.prototype, XE), uE && ME(mE, uE), Object.defineProperty(mE, "prototype", {
          writable: !1
        }), lE
      }(pE.Component);
    JE(yE, "propTypes", {
      min: lE.default.number,
      max: lE.default.number,
      step: lE.default.number,
      value: lE.default.number,
      orientation: lE.default.string,
      tooltip: lE.default.bool,
      reverse: lE.default.bool,
      labels: lE.default.object,
      handleLabel: lE.default.string,
      format: lE.default.func,
      onChangeStart: lE.default.func,
      onChange: lE.default.func,
      onChangeComplete: lE.default.func
    }), JE(yE, "defaultProps", {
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
    var bE = yE;
    mE.default = bE
  },
  10162: (EE, mE, XE) => {
    var uE;
    mE.e = void 0;
    var OE = ((uE = XE(10171)) && uE.__esModule ? uE : {
      default: uE
    }).default;
    mE.e = OE
  },
  10179: (EE, mE) => {
    Object.defineProperty(mE, "__esModule", {
      value: !0
    }), mE.capitalize = function(EE) {
      return EE.charAt(0).toUpperCase() + EE.substr(1)
    }, mE.clamp = function(EE, mE, XE) {
      return Math.min(Math.max(EE, mE), XE)
    }
  },
  8052: (EE, mE, XE) => {
    var uE = XE(8061);

    function OE() {}

    function pE() {}
    pE.resetWarningCache = OE, EE.exports = function() {
      function EE(EE, mE, XE, OE, pE, lE) {
        if (lE !== uE) {
          var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw UE.name = "Invariant Violation", UE
        }
      }

      function mE() {
        return EE
      }
      EE.isRequired = EE;
      var XE = {
        array: EE,
        bigint: EE,
        bool: EE,
        func: EE,
        number: EE,
        object: EE,
        string: EE,
        symbol: EE,
        any: EE,
        arrayOf: mE,
        element: EE,
        elementType: EE,
        instanceOf: mE,
        node: EE,
        objectOf: mE,
        oneOf: mE,
        oneOfType: mE,
        shape: mE,
        exact: mE,
        checkPropTypes: pE,
        resetWarningCache: OE
      };
      return XE.PropTypes = XE, XE
    }
  },
  8044: (EE, mE, XE) => {
    EE.exports = XE(8052)()
  },
  8061: EE => {
    EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10177: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => hE
    });
    var uE = function() {
        if ("undefined" !== typeof Map) return Map;

        function EE(EE, mE) {
          var XE = -1;
          return EE.some((function(EE, uE) {
            return EE[0] === mE && (XE = uE, !0)
          })), XE
        }
        return function() {
          function mE() {
            this.__entries__ = []
          }
          return Object.defineProperty(mE.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), mE.prototype.get = function(mE) {
            var XE = EE(this.__entries__, mE),
              uE = this.__entries__[XE];
            return uE && uE[1]
          }, mE.prototype.set = function(mE, XE) {
            var uE = EE(this.__entries__, mE);
            ~uE ? this.__entries__[uE][1] = XE : this.__entries__.push([mE, XE])
          }, mE.prototype.delete = function(mE) {
            var XE = this.__entries__,
              uE = EE(XE, mE);
            ~uE && XE.splice(uE, 1)
          }, mE.prototype.has = function(mE) {
            return !!~EE(this.__entries__, mE)
          }, mE.prototype.clear = function() {
            this.__entries__.splice(0)
          }, mE.prototype.forEach = function(EE, mE) {
            void 0 === mE && (mE = null);
            for (var XE = 0, uE = this.__entries__; XE < uE.length; XE++) {
              var OE = uE[XE];
              EE.call(mE, OE[1], OE[0])
            }
          }, mE
        }()
      }(),
      OE = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      pE = "undefined" !== typeof XE.g && XE.g.Math === Math ? XE.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      lE = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(pE) : function(EE) {
        return setTimeout((function() {
          return EE(Date.now())
        }), 1e3 / 60)
      };
    var UE = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      DE = "undefined" !== typeof MutationObserver,
      qE = function() {
        function EE() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(EE, mE) {
            var XE = !1,
              uE = !1,
              OE = 0;

            function pE() {
              XE && (XE = !1, EE()), uE && DE()
            }

            function UE() {
              lE(pE)
            }

            function DE() {
              var EE = Date.now();
              if (XE) {
                if (EE - OE < 2) return;
                uE = !0
              } else XE = !0, uE = !1, setTimeout(UE, mE);
              OE = EE
            }
            return DE
          }(this.refresh.bind(this), 20)
        }
        return EE.prototype.addObserver = function(EE) {
          ~this.observers_.indexOf(EE) || this.observers_.push(EE), this.connected_ || this.connect_()
        }, EE.prototype.removeObserver = function(EE) {
          var mE = this.observers_,
            XE = mE.indexOf(EE);
          ~XE && mE.splice(XE, 1), !mE.length && this.connected_ && this.disconnect_()
        }, EE.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, EE.prototype.updateObservers_ = function() {
          var EE = this.observers_.filter((function(EE) {
            return EE.gatherActive(), EE.hasActive()
          }));
          return EE.forEach((function(EE) {
            return EE.broadcastActive()
          })), EE.length > 0
        }, EE.prototype.connect_ = function() {
          OE && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), DE ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, EE.prototype.disconnect_ = function() {
          OE && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, EE.prototype.onTransitionEnd_ = function(EE) {
          var mE = EE.propertyName,
            XE = void 0 === mE ? "" : mE;
          UE.some((function(EE) {
            return !!~XE.indexOf(EE)
          })) && this.refresh()
        }, EE.getInstance = function() {
          return this.instance_ || (this.instance_ = new EE), this.instance_
        }, EE.instance_ = null, EE
      }(),
      CE = function(EE, mE) {
        for (var XE = 0, uE = Object.keys(mE); XE < uE.length; XE++) {
          var OE = uE[XE];
          Object.defineProperty(EE, OE, {
            value: mE[OE],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return EE
      },
      IE = function(EE) {
        return EE && EE.ownerDocument && EE.ownerDocument.defaultView || pE
      },
      cE = oE(0, 0, 0, 0);

    function LE(EE) {
      return parseFloat(EE) || 0
    }

    function ME(EE) {
      for (var mE = [], XE = 1; XE < arguments.length; XE++) mE[XE - 1] = arguments[XE];
      return mE.reduce((function(mE, XE) {
        return mE + LE(EE["border-" + XE + "-width"])
      }), 0)
    }

    function eE(EE) {
      var mE = EE.clientWidth,
        XE = EE.clientHeight;
      if (!mE && !XE) return cE;
      var uE = IE(EE).getComputedStyle(EE),
        OE = function(EE) {
          for (var mE = {}, XE = 0, uE = ["top", "right", "bottom", "left"]; XE < uE.length; XE++) {
            var OE = uE[XE],
              pE = EE["padding-" + OE];
            mE[OE] = LE(pE)
          }
          return mE
        }(uE),
        pE = OE.left + OE.right,
        lE = OE.top + OE.bottom,
        UE = LE(uE.width),
        DE = LE(uE.height);
      if ("border-box" === uE.boxSizing && (Math.round(UE + pE) !== mE && (UE -= ME(uE, "left", "right") + pE), Math.round(DE + lE) !== XE && (DE -= ME(uE, "top", "bottom") + lE)), ! function(EE) {
          return EE === IE(EE).document.documentElement
        }(EE)) {
        var qE = Math.round(UE + pE) - mE,
          CE = Math.round(DE + lE) - XE;
        1 !== Math.abs(qE) && (UE -= qE), 1 !== Math.abs(CE) && (DE -= CE)
      }
      return oE(OE.left, OE.top, UE, DE)
    }
    var AE = "undefined" !== typeof SVGGraphicsElement ? function(EE) {
      return EE instanceof IE(EE).SVGGraphicsElement
    } : function(EE) {
      return EE instanceof IE(EE).SVGElement && "function" === typeof EE.getBBox
    };

    function PE(EE) {
      return OE ? AE(EE) ? function(EE) {
        var mE = EE.getBBox();
        return oE(0, 0, mE.width, mE.height)
      }(EE) : eE(EE) : cE
    }

    function oE(EE, mE, XE, uE) {
      return {
        x: EE,
        y: mE,
        width: XE,
        height: uE
      }
    }
    var JE = function() {
        function EE(EE) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = oE(0, 0, 0, 0), this.target = EE
        }
        return EE.prototype.isActive = function() {
          var EE = PE(this.target);
          return this.contentRect_ = EE, EE.width !== this.broadcastWidth || EE.height !== this.broadcastHeight
        }, EE.prototype.broadcastRect = function() {
          var EE = this.contentRect_;
          return this.broadcastWidth = EE.width, this.broadcastHeight = EE.height, EE
        }, EE
      }(),
      TE = function(EE, mE) {
        var XE = function(EE) {
          var mE = EE.x,
            XE = EE.y,
            uE = EE.width,
            OE = EE.height,
            pE = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            lE = Object.create(pE.prototype);
          return CE(lE, {
            x: mE,
            y: XE,
            width: uE,
            height: OE,
            top: XE,
            right: mE + uE,
            bottom: OE + XE,
            left: mE
          }), lE
        }(mE);
        CE(this, {
          target: EE,
          contentRect: XE
        })
      },
      yE = function() {
        function EE(EE, mE, XE) {
          if (this.activeObservations_ = [], this.observations_ = new uE, "function" !== typeof EE) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = EE, this.controller_ = mE, this.callbackCtx_ = XE
        }
        return EE.prototype.observe = function(EE) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(EE instanceof IE(EE).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var mE = this.observations_;
            mE.has(EE) || (mE.set(EE, new JE(EE)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, EE.prototype.unobserve = function(EE) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(EE instanceof IE(EE).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var mE = this.observations_;
            mE.has(EE) && (mE.delete(EE), mE.size || this.controller_.removeObserver(this))
          }
        }, EE.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, EE.prototype.gatherActive = function() {
          var EE = this;
          this.clearActive(), this.observations_.forEach((function(mE) {
            mE.isActive() && EE.activeObservations_.push(mE)
          }))
        }, EE.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var EE = this.callbackCtx_,
              mE = this.activeObservations_.map((function(EE) {
                return new TE(EE.target, EE.broadcastRect())
              }));
            this.callback_.call(EE, mE, EE), this.clearActive()
          }
        }, EE.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, EE.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, EE
      }(),
      bE = "undefined" !== typeof WeakMap ? new WeakMap : new uE,
      HE = function EE(mE) {
        if (!(this instanceof EE)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var XE = qE.getInstance(),
          uE = new yE(mE, XE, this);
        bE.set(this, uE)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(EE) {
      HE.prototype[EE] = function() {
        var mE;
        return (mE = bE.get(this))[EE].apply(mE, arguments)
      }
    }));
    const hE = "undefined" !== typeof pE.ResizeObserver ? pE.ResizeObserver : HE
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);