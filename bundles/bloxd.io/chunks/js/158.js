export const id = 158;
export const ids = [158];
export const modules = {
  11270: (KK, wK, iK) => {
    function pK(KK) {
      return pK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
        return typeof KK
      } : function(KK) {
        return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
      }, pK(KK)
    }
    Object.defineProperty(wK, "__esModule", {
      value: !0
    }), wK.default = void 0;
    var aK = UK(iK(1340)),
      AK = function(KK, wK) {
        if (!wK && KK && KK.__esModule) return KK;
        if (null === KK || "object" !== pK(KK) && "function" !== typeof KK) return {
          default: KK
        };
        var iK = WK(wK);
        if (iK && iK.has(KK)) return iK.get(KK);
        var aK = {},
          AK = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var XK in KK)
          if ("default" !== XK && Object.prototype.hasOwnProperty.call(KK, XK)) {
            var VK = AK ? Object.getOwnPropertyDescriptor(KK, XK) : null;
            VK && (VK.get || VK.set) ? Object.defineProperty(aK, XK, VK) : aK[XK] = KK[XK]
          } aK.default = KK, iK && iK.set(KK, aK);
        return aK
      }(iK(59)),
      XK = UK(iK(8815)),
      VK = UK(iK(11273)),
      rK = iK(11278),
      QK = iK(1368);

    function WK(KK) {
      if ("function" !== typeof WeakMap) return null;
      var wK = new WeakMap,
        iK = new WeakMap;
      return (WK = function(KK) {
        return KK ? iK : wK
      })(KK)
    }

    function UK(KK) {
      return KK && KK.__esModule ? KK : {
        default: KK
      }
    }

    function vK(KK, wK) {
      var iK = "undefined" !== typeof Symbol && KK[Symbol.iterator] || KK["@@iterator"];
      if (!iK) {
        if (Array.isArray(KK) || (iK = function(KK, wK) {
            if (!KK) return;
            if ("string" === typeof KK) return sK(KK, wK);
            var iK = Object.prototype.toString.call(KK).slice(8, -1);
            "Object" === iK && KK.constructor && (iK = KK.constructor.name);
            if ("Map" === iK || "Set" === iK) return Array.from(KK);
            if ("Arguments" === iK || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iK)) return sK(KK, wK)
          }(KK)) || wK && KK && "number" === typeof KK.length) {
          iK && (KK = iK);
          var pK = 0,
            aK = function() {};
          return {
            s: aK,
            n: function() {
              return pK >= KK.length ? {
                done: !0
              } : {
                done: !1,
                value: KK[pK++]
              }
            },
            e: function(KK) {
              throw KK
            },
            f: aK
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var AK, XK = !0,
        VK = !1;
      return {
        s: function() {
          iK = iK.call(KK)
        },
        n: function() {
          var KK = iK.next();
          return XK = KK.done, KK
        },
        e: function(KK) {
          VK = !0, AK = KK
        },
        f: function() {
          try {
            XK || null == iK.return || iK.return()
          } finally {
            if (VK) throw AK
          }
        }
      }
    }

    function sK(KK, wK) {
      (null == wK || wK > KK.length) && (wK = KK.length);
      for (var iK = 0, pK = new Array(wK); iK < wK; iK++) pK[iK] = KK[iK];
      return pK
    }

    function jK(KK, wK) {
      for (var iK = 0; iK < wK.length; iK++) {
        var pK = wK[iK];
        pK.enumerable = pK.enumerable || !1, pK.configurable = !0, "value" in pK && (pK.writable = !0), Object.defineProperty(KK, pK.key, pK)
      }
    }

    function tK(KK, wK) {
      return tK = Object.setPrototypeOf || function(KK, wK) {
        return KK.__proto__ = wK, KK
      }, tK(KK, wK)
    }

    function RK(KK) {
      var wK = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (KK) {
          return !1
        }
      }();
      return function() {
        var iK, aK = PK(KK);
        if (wK) {
          var AK = PK(this).constructor;
          iK = Reflect.construct(aK, arguments, AK)
        } else iK = aK.apply(this, arguments);
        return function(KK, wK) {
          if (wK && ("object" === pK(wK) || "function" === typeof wK)) return wK;
          if (void 0 !== wK) throw new TypeError("Derived constructors may only return object or undefined");
          return cK(KK)
        }(this, iK)
      }
    }

    function cK(KK) {
      if (void 0 === KK) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return KK
    }

    function PK(KK) {
      return PK = Object.setPrototypeOf ? Object.getPrototypeOf : function(KK) {
        return KK.__proto__ || Object.getPrototypeOf(KK)
      }, PK(KK)
    }

    function uK(KK, wK, iK) {
      return wK in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }
    var YK = {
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
      qK = function(KK) {
        ! function(KK, wK) {
          if ("function" !== typeof wK && null !== wK) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(KK, "prototype", {
            value: Object.create(wK && wK.prototype, {
              constructor: {
                value: KK,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), wK && tK(KK, wK)
        }(XK, KK);
        var wK, iK, pK, AK = RK(XK);

        function XK(KK, wK) {
          var iK;
          return function(KK, wK) {
            if (!(KK instanceof wK)) throw new TypeError("Cannot call a class as a function")
          }(this, XK), uK(cK(iK = AK.call(this, KK, wK)), "handleFormat", (function(KK) {
            var wK = iK.props.format;
            return wK ? wK(KK) : KK
          })), uK(cK(iK), "handleUpdate", (function() {
            if (iK.slider) {
              var KK = iK.props.orientation,
                wK = (0, rK.capitalize)(YK.orientation[KK].dimension),
                pK = iK.slider["offset".concat(wK)],
                aK = iK.handle["offset".concat(wK)];
              iK.setState({
                limit: pK - aK,
                grab: aK / 2
              })
            }
          })), uK(cK(iK), "handleStart", (function(KK) {
            var wK = iK.props.onChangeStart;
            document.addEventListener("mousemove", iK.handleDrag), document.addEventListener("mouseup", iK.handleEnd), iK.setState({
              active: !0
            }, (function() {
              wK && wK(KK)
            }))
          })), uK(cK(iK), "handleDrag", (function(KK) {
            KK.stopPropagation();
            var wK = iK.props.onChange,
              pK = KK.target,
              aK = pK.className,
              AK = pK.classList,
              XK = pK.dataset;
            if (wK && "rangeslider__labels" !== aK) {
              var VK = iK.position(KK);
              AK && AK.contains("rangeslider__label-item") && XK.value && (VK = parseFloat(XK.value)), wK && wK(VK, KK)
            }
          })), uK(cK(iK), "handleEnd", (function(KK) {
            var wK = iK.props.onChangeComplete;
            iK.setState({
              active: !1
            }, (function() {
              wK && wK(KK)
            })), document.removeEventListener("mousemove", iK.handleDrag), document.removeEventListener("mouseup", iK.handleEnd)
          })), uK(cK(iK), "handleKeyDown", (function(KK) {
            KK.preventDefault();
            var wK, pK = KK.keyCode,
              aK = iK.props,
              AK = aK.value,
              XK = aK.min,
              VK = aK.max,
              rK = aK.step,
              QK = aK.onChange;
            switch (pK) {
              case 38:
              case 39:
                wK = AK + rK > VK ? VK : AK + rK, QK && QK(wK, KK);
                break;
              case 37:
              case 40:
                wK = AK - rK < XK ? XK : AK - rK, QK && QK(wK, KK)
            }
          })), uK(cK(iK), "getPositionFromValue", (function(KK) {
            var wK = iK.state.limit,
              pK = iK.props,
              aK = pK.min,
              AK = (KK - aK) / (pK.max - aK);
            return Math.round(AK * wK)
          })), uK(cK(iK), "getValueFromPosition", (function(KK) {
            var wK = iK.state.limit,
              pK = iK.props,
              aK = pK.orientation,
              AK = pK.min,
              XK = pK.max,
              VK = pK.step,
              QK = (0, rK.clamp)(KK, 0, wK) / (wK || 1),
              WK = VK * Math.round(QK * (XK - AK) / VK),
              UK = "horizontal" === aK ? WK + AK : XK - WK;
            return (0, rK.clamp)(UK, AK, XK)
          })), uK(cK(iK), "position", (function(KK) {
            var wK = iK.state.grab,
              pK = iK.props,
              aK = pK.orientation,
              AK = pK.reverse,
              XK = iK.slider,
              VK = YK.orientation[aK].coordinate,
              QK = AK ? YK.orientation[aK].reverseDirection : YK.orientation[aK].direction,
              WK = "client".concat((0, rK.capitalize)(VK)),
              UK = KK.touches ? KK.touches[0][WK] : KK[WK],
              vK = XK.getBoundingClientRect()[QK],
              sK = AK ? vK - UK - wK : UK - vK - wK;
            return iK.getValueFromPosition(sK)
          })), uK(cK(iK), "coordinates", (function(KK) {
            var wK = iK.state,
              pK = wK.limit,
              aK = wK.grab,
              AK = iK.props.orientation,
              XK = iK.getValueFromPosition(KK),
              VK = iK.getPositionFromValue(XK),
              rK = "horizontal" === AK ? VK + aK : VK;
            return {
              fill: "horizontal" === AK ? rK : pK - rK,
              handle: rK,
              label: rK
            }
          })), uK(cK(iK), "renderLabels", (function(KK) {
            return (0, QK.jsx)("ul", {
              ref: function(KK) {
                iK.labels = KK
              },
              className: (0, aK.default)("rangeslider__labels"),
              children: KK
            })
          })), iK.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, iK
        }
        return wK = XK, (iK = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new VK.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var KK = this,
              wK = this.props,
              iK = wK.value,
              pK = wK.orientation,
              AK = wK.className,
              XK = wK.tooltip,
              VK = wK.reverse,
              rK = wK.labels,
              WK = wK.min,
              UK = wK.max,
              sK = wK.handleLabel,
              jK = this.state.active,
              tK = YK.orientation[pK].dimension,
              RK = VK ? YK.orientation[pK].reverseDirection : YK.orientation[pK].direction,
              cK = this.getPositionFromValue(iK),
              PK = this.coordinates(cK),
              qK = uK({}, tK, "".concat(PK.fill, "px")),
              gK = uK({}, RK, "".concat(PK.handle, "px")),
              IK = XK && jK,
              LK = [],
              HK = Object.keys(rK);
            if (HK.length > 0) {
              var hK, NK = vK(HK = HK.sort((function(KK, wK) {
                return VK ? KK - wK : wK - KK
              })));
              try {
                for (NK.s(); !(hK = NK.n()).done;) {
                  var bK = hK.value,
                    CK = this.getPositionFromValue(bK),
                    DK = this.coordinates(CK),
                    JK = uK({}, RK, "".concat(DK.label, "px"));
                  LK.push((0, QK.jsx)("li", {
                    className: (0, aK.default)("rangeslider__label-item"),
                    "data-value": bK,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: JK,
                    children: this.props.labels[bK]
                  }, bK))
                }
              } catch (MK) {
                NK.e(MK)
              } finally {
                NK.f()
              }
            }
            return (0, QK.jsxs)("div", {
              ref: function(wK) {
                KK.slider = wK
              },
              className: (0, aK.default)("rangeslider", "rangeslider-".concat(pK), {
                "rangeslider-reverse": VK
              }, AK),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": WK,
              "aria-valuemax": UK,
              "aria-valuenow": iK,
              "aria-orientation": pK,
              children: [(0, QK.jsx)("div", {
                className: "rangeslider__fill",
                style: qK
              }), (0, QK.jsxs)("div", {
                ref: function(wK) {
                  KK.handle = wK
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: gK,
                tabIndex: 0,
                children: [IK && (0, QK.jsx)("div", {
                  ref: function(wK) {
                    KK.tooltip = wK
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, QK.jsx)("span", {
                    children: this.handleFormat(iK)
                  })
                }), (0, QK.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: sK
                })]
              }), rK && this.renderLabels(LK)]
            })
          }
        }]) && jK(wK.prototype, iK), pK && jK(wK, pK), Object.defineProperty(wK, "prototype", {
          writable: !1
        }), XK
      }(AK.Component);
    uK(qK, "propTypes", {
      min: XK.default.number,
      max: XK.default.number,
      step: XK.default.number,
      value: XK.default.number,
      orientation: XK.default.string,
      tooltip: XK.default.bool,
      reverse: XK.default.bool,
      labels: XK.default.object,
      handleLabel: XK.default.string,
      format: XK.default.func,
      onChangeStart: XK.default.func,
      onChange: XK.default.func,
      onChangeComplete: XK.default.func
    }), uK(qK, "defaultProps", {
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
    var gK = qK;
    wK.default = gK
  },
  11268: (KK, wK, iK) => {
    var pK;
    wK.c = void 0;
    var aK = ((pK = iK(11270)) && pK.__esModule ? pK : {
      default: pK
    }).default;
    wK.c = aK
  },
  11278: (KK, wK) => {
    Object.defineProperty(wK, "__esModule", {
      value: !0
    }), wK.capitalize = function(KK) {
      return KK.charAt(0).toUpperCase() + KK.substr(1)
    }, wK.clamp = function(KK, wK, iK) {
      return Math.min(Math.max(KK, wK), iK)
    }
  },
  8823: (KK, wK, iK) => {
    var pK = iK(8829);

    function aK() {}

    function AK() {}
    AK.resetWarningCache = aK, KK.exports = function() {
      function KK(KK, wK, iK, aK, AK, XK) {
        if (XK !== pK) {
          var VK = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw VK.name = "Invariant Violation", VK
        }
      }

      function wK() {
        return KK
      }
      KK.isRequired = KK;
      var iK = {
        array: KK,
        bigint: KK,
        bool: KK,
        func: KK,
        number: KK,
        object: KK,
        string: KK,
        symbol: KK,
        any: KK,
        arrayOf: wK,
        element: KK,
        elementType: KK,
        instanceOf: wK,
        node: KK,
        objectOf: wK,
        oneOf: wK,
        oneOfType: wK,
        shape: wK,
        exact: wK,
        checkPropTypes: AK,
        resetWarningCache: aK
      };
      return iK.PropTypes = iK, iK
    }
  },
  8815: (KK, wK, iK) => {
    KK.exports = iK(8823)()
  },
  8829: KK => {
    KK.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11273: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => LK
    });
    var pK = function() {
        if ("undefined" !== typeof Map) return Map;

        function KK(KK, wK) {
          var iK = -1;
          return KK.some((function(KK, pK) {
            return KK[0] === wK && (iK = pK, !0)
          })), iK
        }
        return function() {
          function wK() {
            this.__entries__ = []
          }
          return Object.defineProperty(wK.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), wK.prototype.get = function(wK) {
            var iK = KK(this.__entries__, wK),
              pK = this.__entries__[iK];
            return pK && pK[1]
          }, wK.prototype.set = function(wK, iK) {
            var pK = KK(this.__entries__, wK);
            ~pK ? this.__entries__[pK][1] = iK : this.__entries__.push([wK, iK])
          }, wK.prototype.delete = function(wK) {
            var iK = this.__entries__,
              pK = KK(iK, wK);
            ~pK && iK.splice(pK, 1)
          }, wK.prototype.has = function(wK) {
            return !!~KK(this.__entries__, wK)
          }, wK.prototype.clear = function() {
            this.__entries__.splice(0)
          }, wK.prototype.forEach = function(KK, wK) {
            void 0 === wK && (wK = null);
            for (var iK = 0, pK = this.__entries__; iK < pK.length; iK++) {
              var aK = pK[iK];
              KK.call(wK, aK[1], aK[0])
            }
          }, wK
        }()
      }(),
      aK = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      AK = "undefined" !== typeof iK.g && iK.g.Math === Math ? iK.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      XK = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(AK) : function(KK) {
        return setTimeout((function() {
          return KK(Date.now())
        }), 1e3 / 60)
      };
    var VK = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      rK = "undefined" !== typeof MutationObserver,
      QK = function() {
        function KK() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(KK, wK) {
            var iK = !1,
              pK = !1,
              aK = 0;

            function AK() {
              iK && (iK = !1, KK()), pK && rK()
            }

            function VK() {
              XK(AK)
            }

            function rK() {
              var KK = Date.now();
              if (iK) {
                if (KK - aK < 2) return;
                pK = !0
              } else iK = !0, pK = !1, setTimeout(VK, wK);
              aK = KK
            }
            return rK
          }(this.refresh.bind(this), 20)
        }
        return KK.prototype.addObserver = function(KK) {
          ~this.observers_.indexOf(KK) || this.observers_.push(KK), this.connected_ || this.connect_()
        }, KK.prototype.removeObserver = function(KK) {
          var wK = this.observers_,
            iK = wK.indexOf(KK);
          ~iK && wK.splice(iK, 1), !wK.length && this.connected_ && this.disconnect_()
        }, KK.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, KK.prototype.updateObservers_ = function() {
          var KK = this.observers_.filter((function(KK) {
            return KK.gatherActive(), KK.hasActive()
          }));
          return KK.forEach((function(KK) {
            return KK.broadcastActive()
          })), KK.length > 0
        }, KK.prototype.connect_ = function() {
          aK && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), rK ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, KK.prototype.disconnect_ = function() {
          aK && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, KK.prototype.onTransitionEnd_ = function(KK) {
          var wK = KK.propertyName,
            iK = void 0 === wK ? "" : wK;
          VK.some((function(KK) {
            return !!~iK.indexOf(KK)
          })) && this.refresh()
        }, KK.getInstance = function() {
          return this.instance_ || (this.instance_ = new KK), this.instance_
        }, KK.instance_ = null, KK
      }(),
      WK = function(KK, wK) {
        for (var iK = 0, pK = Object.keys(wK); iK < pK.length; iK++) {
          var aK = pK[iK];
          Object.defineProperty(KK, aK, {
            value: wK[aK],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return KK
      },
      UK = function(KK) {
        return KK && KK.ownerDocument && KK.ownerDocument.defaultView || AK
      },
      vK = PK(0, 0, 0, 0);

    function sK(KK) {
      return parseFloat(KK) || 0
    }

    function jK(KK) {
      for (var wK = [], iK = 1; iK < arguments.length; iK++) wK[iK - 1] = arguments[iK];
      return wK.reduce((function(wK, iK) {
        return wK + sK(KK["border-" + iK + "-width"])
      }), 0)
    }

    function tK(KK) {
      var wK = KK.clientWidth,
        iK = KK.clientHeight;
      if (!wK && !iK) return vK;
      var pK = UK(KK).getComputedStyle(KK),
        aK = function(KK) {
          for (var wK = {}, iK = 0, pK = ["top", "right", "bottom", "left"]; iK < pK.length; iK++) {
            var aK = pK[iK],
              AK = KK["padding-" + aK];
            wK[aK] = sK(AK)
          }
          return wK
        }(pK),
        AK = aK.left + aK.right,
        XK = aK.top + aK.bottom,
        VK = sK(pK.width),
        rK = sK(pK.height);
      if ("border-box" === pK.boxSizing && (Math.round(VK + AK) !== wK && (VK -= jK(pK, "left", "right") + AK), Math.round(rK + XK) !== iK && (rK -= jK(pK, "top", "bottom") + XK)), ! function(KK) {
          return KK === UK(KK).document.documentElement
        }(KK)) {
        var QK = Math.round(VK + AK) - wK,
          WK = Math.round(rK + XK) - iK;
        1 !== Math.abs(QK) && (VK -= QK), 1 !== Math.abs(WK) && (rK -= WK)
      }
      return PK(aK.left, aK.top, VK, rK)
    }
    var RK = "undefined" !== typeof SVGGraphicsElement ? function(KK) {
      return KK instanceof UK(KK).SVGGraphicsElement
    } : function(KK) {
      return KK instanceof UK(KK).SVGElement && "function" === typeof KK.getBBox
    };

    function cK(KK) {
      return aK ? RK(KK) ? function(KK) {
        var wK = KK.getBBox();
        return PK(0, 0, wK.width, wK.height)
      }(KK) : tK(KK) : vK
    }

    function PK(KK, wK, iK, pK) {
      return {
        x: KK,
        y: wK,
        width: iK,
        height: pK
      }
    }
    var uK = function() {
        function KK(KK) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = PK(0, 0, 0, 0), this.target = KK
        }
        return KK.prototype.isActive = function() {
          var KK = cK(this.target);
          return this.contentRect_ = KK, KK.width !== this.broadcastWidth || KK.height !== this.broadcastHeight
        }, KK.prototype.broadcastRect = function() {
          var KK = this.contentRect_;
          return this.broadcastWidth = KK.width, this.broadcastHeight = KK.height, KK
        }, KK
      }(),
      YK = function(KK, wK) {
        var iK = function(KK) {
          var wK = KK.x,
            iK = KK.y,
            pK = KK.width,
            aK = KK.height,
            AK = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            XK = Object.create(AK.prototype);
          return WK(XK, {
            x: wK,
            y: iK,
            width: pK,
            height: aK,
            top: iK,
            right: wK + pK,
            bottom: aK + iK,
            left: wK
          }), XK
        }(wK);
        WK(this, {
          target: KK,
          contentRect: iK
        })
      },
      qK = function() {
        function KK(KK, wK, iK) {
          if (this.activeObservations_ = [], this.observations_ = new pK, "function" !== typeof KK) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = KK, this.controller_ = wK, this.callbackCtx_ = iK
        }
        return KK.prototype.observe = function(KK) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(KK instanceof UK(KK).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var wK = this.observations_;
            wK.has(KK) || (wK.set(KK, new uK(KK)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, KK.prototype.unobserve = function(KK) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(KK instanceof UK(KK).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var wK = this.observations_;
            wK.has(KK) && (wK.delete(KK), wK.size || this.controller_.removeObserver(this))
          }
        }, KK.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, KK.prototype.gatherActive = function() {
          var KK = this;
          this.clearActive(), this.observations_.forEach((function(wK) {
            wK.isActive() && KK.activeObservations_.push(wK)
          }))
        }, KK.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var KK = this.callbackCtx_,
              wK = this.activeObservations_.map((function(KK) {
                return new YK(KK.target, KK.broadcastRect())
              }));
            this.callback_.call(KK, wK, KK), this.clearActive()
          }
        }, KK.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, KK.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, KK
      }(),
      gK = "undefined" !== typeof WeakMap ? new WeakMap : new pK,
      IK = function KK(wK) {
        if (!(this instanceof KK)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var iK = QK.getInstance(),
          pK = new qK(wK, iK, this);
        gK.set(this, pK)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(KK) {
      IK.prototype[KK] = function() {
        var wK;
        return (wK = gK.get(this))[KK].apply(wK, arguments)
      }
    }));
    const LK = "undefined" !== typeof AK.ResizeObserver ? AK.ResizeObserver : IK
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);