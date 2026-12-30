export const id = 158;
export const ids = [158];
export const modules = {
  11144: (mm, Hm, Um) => {
    function dm(mm) {
      return dm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, dm(mm)
    }
    Object.defineProperty(Hm, "__esModule", {
      value: !0
    }), Hm.default = void 0;
    var xm = hm(Um(1319)),
      Am = function(mm, Hm) {
        if (!Hm && mm && mm.__esModule) return mm;
        if (null === mm || "object" !== dm(mm) && "function" !== typeof mm) return {
          default: mm
        };
        var Um = Fm(Hm);
        if (Um && Um.has(mm)) return Um.get(mm);
        var xm = {},
          Am = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Dm in mm)
          if ("default" !== Dm && Object.prototype.hasOwnProperty.call(mm, Dm)) {
            var Bm = Am ? Object.getOwnPropertyDescriptor(mm, Dm) : null;
            Bm && (Bm.get || Bm.set) ? Object.defineProperty(xm, Dm, Bm) : xm[Dm] = mm[Dm]
          } xm.default = mm, Um && Um.set(mm, xm);
        return xm
      }(Um(50)),
      Dm = hm(Um(8775)),
      Bm = hm(Um(11147)),
      Pm = Um(11150),
      Lm = Um(1361);

    function Fm(mm) {
      if ("function" !== typeof WeakMap) return null;
      var Hm = new WeakMap,
        Um = new WeakMap;
      return (Fm = function(mm) {
        return mm ? Um : Hm
      })(mm)
    }

    function hm(mm) {
      return mm && mm.__esModule ? mm : {
        default: mm
      }
    }

    function bm(mm, Hm) {
      var Um = "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
      if (!Um) {
        if (Array.isArray(mm) || (Um = function(mm, Hm) {
            if (!mm) return;
            if ("string" === typeof mm) return am(mm, Hm);
            var Um = Object.prototype.toString.call(mm).slice(8, -1);
            "Object" === Um && mm.constructor && (Um = mm.constructor.name);
            if ("Map" === Um || "Set" === Um) return Array.from(mm);
            if ("Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um)) return am(mm, Hm)
          }(mm)) || Hm && mm && "number" === typeof mm.length) {
          Um && (mm = Um);
          var dm = 0,
            xm = function() {};
          return {
            s: xm,
            n: function() {
              return dm >= mm.length ? {
                done: !0
              } : {
                done: !1,
                value: mm[dm++]
              }
            },
            e: function(mm) {
              throw mm
            },
            f: xm
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Am, Dm = !0,
        Bm = !1;
      return {
        s: function() {
          Um = Um.call(mm)
        },
        n: function() {
          var mm = Um.next();
          return Dm = mm.done, mm
        },
        e: function(mm) {
          Bm = !0, Am = mm
        },
        f: function() {
          try {
            Dm || null == Um.return || Um.return()
          } finally {
            if (Bm) throw Am
          }
        }
      }
    }

    function am(mm, Hm) {
      (null == Hm || Hm > mm.length) && (Hm = mm.length);
      for (var Um = 0, dm = new Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
      return dm
    }

    function km(mm, Hm) {
      for (var Um = 0; Um < Hm.length; Um++) {
        var dm = Hm[Um];
        dm.enumerable = dm.enumerable || !1, dm.configurable = !0, "value" in dm && (dm.writable = !0), Object.defineProperty(mm, dm.key, dm)
      }
    }

    function Rm(mm, Hm) {
      return Rm = Object.setPrototypeOf || function(mm, Hm) {
        return mm.__proto__ = Hm, mm
      }, Rm(mm, Hm)
    }

    function lm(mm) {
      var Hm = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (mm) {
          return !1
        }
      }();
      return function() {
        var Um, xm = Nm(mm);
        if (Hm) {
          var Am = Nm(this).constructor;
          Um = Reflect.construct(xm, arguments, Am)
        } else Um = xm.apply(this, arguments);
        return function(mm, Hm) {
          if (Hm && ("object" === dm(Hm) || "function" === typeof Hm)) return Hm;
          if (void 0 !== Hm) throw new TypeError("Derived constructors may only return object or undefined");
          return Im(mm)
        }(this, Um)
      }
    }

    function Im(mm) {
      if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return mm
    }

    function Nm(mm) {
      return Nm = Object.setPrototypeOf ? Object.getPrototypeOf : function(mm) {
        return mm.__proto__ || Object.getPrototypeOf(mm)
      }, Nm(mm)
    }

    function sm(mm, Hm, Um) {
      return Hm in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }
    var pm = {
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
      Mm = function(mm) {
        ! function(mm, Hm) {
          if ("function" !== typeof Hm && null !== Hm) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(mm, "prototype", {
            value: Object.create(Hm && Hm.prototype, {
              constructor: {
                value: mm,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Hm && Rm(mm, Hm)
        }(Dm, mm);
        var Hm, Um, dm, Am = lm(Dm);

        function Dm(mm, Hm) {
          var Um;
          return function(mm, Hm) {
            if (!(mm instanceof Hm)) throw new TypeError("Cannot call a class as a function")
          }(this, Dm), sm(Im(Um = Am.call(this, mm, Hm)), "handleFormat", (function(mm) {
            var Hm = Um.props.format;
            return Hm ? Hm(mm) : mm
          })), sm(Im(Um), "handleUpdate", (function() {
            if (Um.slider) {
              var mm = Um.props.orientation,
                Hm = (0, Pm.capitalize)(pm.orientation[mm].dimension),
                dm = Um.slider["offset".concat(Hm)],
                xm = Um.handle["offset".concat(Hm)];
              Um.setState({
                limit: dm - xm,
                grab: xm / 2
              })
            }
          })), sm(Im(Um), "handleStart", (function(mm) {
            var Hm = Um.props.onChangeStart;
            document.addEventListener("mousemove", Um.handleDrag), document.addEventListener("mouseup", Um.handleEnd), Um.setState({
              active: !0
            }, (function() {
              Hm && Hm(mm)
            }))
          })), sm(Im(Um), "handleDrag", (function(mm) {
            mm.stopPropagation();
            var Hm = Um.props.onChange,
              dm = mm.target,
              xm = dm.className,
              Am = dm.classList,
              Dm = dm.dataset;
            if (Hm && "rangeslider__labels" !== xm) {
              var Bm = Um.position(mm);
              Am && Am.contains("rangeslider__label-item") && Dm.value && (Bm = parseFloat(Dm.value)), Hm && Hm(Bm, mm)
            }
          })), sm(Im(Um), "handleEnd", (function(mm) {
            var Hm = Um.props.onChangeComplete;
            Um.setState({
              active: !1
            }, (function() {
              Hm && Hm(mm)
            })), document.removeEventListener("mousemove", Um.handleDrag), document.removeEventListener("mouseup", Um.handleEnd)
          })), sm(Im(Um), "handleKeyDown", (function(mm) {
            mm.preventDefault();
            var Hm, dm = mm.keyCode,
              xm = Um.props,
              Am = xm.value,
              Dm = xm.min,
              Bm = xm.max,
              Pm = xm.step,
              Lm = xm.onChange;
            switch (dm) {
              case 38:
              case 39:
                Hm = Am + Pm > Bm ? Bm : Am + Pm, Lm && Lm(Hm, mm);
                break;
              case 37:
              case 40:
                Hm = Am - Pm < Dm ? Dm : Am - Pm, Lm && Lm(Hm, mm)
            }
          })), sm(Im(Um), "getPositionFromValue", (function(mm) {
            var Hm = Um.state.limit,
              dm = Um.props,
              xm = dm.min,
              Am = (mm - xm) / (dm.max - xm);
            return Math.round(Am * Hm)
          })), sm(Im(Um), "getValueFromPosition", (function(mm) {
            var Hm = Um.state.limit,
              dm = Um.props,
              xm = dm.orientation,
              Am = dm.min,
              Dm = dm.max,
              Bm = dm.step,
              Lm = (0, Pm.clamp)(mm, 0, Hm) / (Hm || 1),
              Fm = Bm * Math.round(Lm * (Dm - Am) / Bm),
              hm = "horizontal" === xm ? Fm + Am : Dm - Fm;
            return (0, Pm.clamp)(hm, Am, Dm)
          })), sm(Im(Um), "position", (function(mm) {
            var Hm = Um.state.grab,
              dm = Um.props,
              xm = dm.orientation,
              Am = dm.reverse,
              Dm = Um.slider,
              Bm = pm.orientation[xm].coordinate,
              Lm = Am ? pm.orientation[xm].reverseDirection : pm.orientation[xm].direction,
              Fm = "client".concat((0, Pm.capitalize)(Bm)),
              hm = mm.touches ? mm.touches[0][Fm] : mm[Fm],
              bm = Dm.getBoundingClientRect()[Lm],
              am = Am ? bm - hm - Hm : hm - bm - Hm;
            return Um.getValueFromPosition(am)
          })), sm(Im(Um), "coordinates", (function(mm) {
            var Hm = Um.state,
              dm = Hm.limit,
              xm = Hm.grab,
              Am = Um.props.orientation,
              Dm = Um.getValueFromPosition(mm),
              Bm = Um.getPositionFromValue(Dm),
              Pm = "horizontal" === Am ? Bm + xm : Bm;
            return {
              fill: "horizontal" === Am ? Pm : dm - Pm,
              handle: Pm,
              label: Pm
            }
          })), sm(Im(Um), "renderLabels", (function(mm) {
            return (0, Lm.jsx)("ul", {
              ref: function(mm) {
                Um.labels = mm
              },
              className: (0, xm.default)("rangeslider__labels"),
              children: mm
            })
          })), Um.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Um
        }
        return Hm = Dm, (Um = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Bm.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var mm = this,
              Hm = this.props,
              Um = Hm.value,
              dm = Hm.orientation,
              Am = Hm.className,
              Dm = Hm.tooltip,
              Bm = Hm.reverse,
              Pm = Hm.labels,
              Fm = Hm.min,
              hm = Hm.max,
              am = Hm.handleLabel,
              km = this.state.active,
              Rm = pm.orientation[dm].dimension,
              lm = Bm ? pm.orientation[dm].reverseDirection : pm.orientation[dm].direction,
              Im = this.getPositionFromValue(Um),
              Nm = this.coordinates(Im),
              Mm = sm({}, Rm, "".concat(Nm.fill, "px")),
              Km = sm({}, lm, "".concat(Nm.handle, "px")),
              Qm = Dm && km,
              qm = [],
              cm = Object.keys(Pm);
            if (cm.length > 0) {
              var Xm, tm = bm(cm = cm.sort((function(mm, Hm) {
                return Bm ? mm - Hm : Hm - mm
              })));
              try {
                for (tm.s(); !(Xm = tm.n()).done;) {
                  var jm = Xm.value,
                    Zm = this.getPositionFromValue(jm),
                    Cm = this.coordinates(Zm),
                    nm = sm({}, lm, "".concat(Cm.label, "px"));
                  qm.push((0, Lm.jsx)("li", {
                    className: (0, xm.default)("rangeslider__label-item"),
                    "data-value": jm,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: nm,
                    children: this.props.labels[jm]
                  }, jm))
                }
              } catch (om) {
                tm.e(om)
              } finally {
                tm.f()
              }
            }
            return (0, Lm.jsxs)("div", {
              ref: function(Hm) {
                mm.slider = Hm
              },
              className: (0, xm.default)("rangeslider", "rangeslider-".concat(dm), {
                "rangeslider-reverse": Bm
              }, Am),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Fm,
              "aria-valuemax": hm,
              "aria-valuenow": Um,
              "aria-orientation": dm,
              children: [(0, Lm.jsx)("div", {
                className: "rangeslider__fill",
                style: Mm
              }), (0, Lm.jsxs)("div", {
                ref: function(Hm) {
                  mm.handle = Hm
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Km,
                tabIndex: 0,
                children: [Qm && (0, Lm.jsx)("div", {
                  ref: function(Hm) {
                    mm.tooltip = Hm
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Lm.jsx)("span", {
                    children: this.handleFormat(Um)
                  })
                }), (0, Lm.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: am
                })]
              }), Pm && this.renderLabels(qm)]
            })
          }
        }]) && km(Hm.prototype, Um), dm && km(Hm, dm), Object.defineProperty(Hm, "prototype", {
          writable: !1
        }), Dm
      }(Am.Component);
    sm(Mm, "propTypes", {
      min: Dm.default.number,
      max: Dm.default.number,
      step: Dm.default.number,
      value: Dm.default.number,
      orientation: Dm.default.string,
      tooltip: Dm.default.bool,
      reverse: Dm.default.bool,
      labels: Dm.default.object,
      handleLabel: Dm.default.string,
      format: Dm.default.func,
      onChangeStart: Dm.default.func,
      onChange: Dm.default.func,
      onChangeComplete: Dm.default.func
    }), sm(Mm, "defaultProps", {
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
    var Km = Mm;
    Hm.default = Km
  },
  11142: (mm, Hm, Um) => {
    var dm;
    Hm.b = void 0;
    var xm = ((dm = Um(11144)) && dm.__esModule ? dm : {
      default: dm
    }).default;
    Hm.b = xm
  },
  11150: (mm, Hm) => {
    Object.defineProperty(Hm, "__esModule", {
      value: !0
    }), Hm.capitalize = function(mm) {
      return mm.charAt(0).toUpperCase() + mm.substr(1)
    }, Hm.clamp = function(mm, Hm, Um) {
      return Math.min(Math.max(mm, Hm), Um)
    }
  },
  8784: (mm, Hm, Um) => {
    var dm = Um(8787);

    function xm() {}

    function Am() {}
    Am.resetWarningCache = xm, mm.exports = function() {
      function mm(mm, Hm, Um, xm, Am, Dm) {
        if (Dm !== dm) {
          var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Bm.name = "Invariant Violation", Bm
        }
      }

      function Hm() {
        return mm
      }
      mm.isRequired = mm;
      var Um = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: Hm,
        element: mm,
        elementType: mm,
        instanceOf: Hm,
        node: mm,
        objectOf: Hm,
        oneOf: Hm,
        oneOfType: Hm,
        shape: Hm,
        exact: Hm,
        checkPropTypes: Am,
        resetWarningCache: xm
      };
      return Um.PropTypes = Um, Um
    }
  },
  8775: (mm, Hm, Um) => {
    mm.exports = Um(8784)()
  },
  8787: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11147: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => qm
    });
    var dm = function() {
        if ("undefined" !== typeof Map) return Map;

        function mm(mm, Hm) {
          var Um = -1;
          return mm.some((function(mm, dm) {
            return mm[0] === Hm && (Um = dm, !0)
          })), Um
        }
        return function() {
          function Hm() {
            this.__entries__ = []
          }
          return Object.defineProperty(Hm.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Hm.prototype.get = function(Hm) {
            var Um = mm(this.__entries__, Hm),
              dm = this.__entries__[Um];
            return dm && dm[1]
          }, Hm.prototype.set = function(Hm, Um) {
            var dm = mm(this.__entries__, Hm);
            ~dm ? this.__entries__[dm][1] = Um : this.__entries__.push([Hm, Um])
          }, Hm.prototype.delete = function(Hm) {
            var Um = this.__entries__,
              dm = mm(Um, Hm);
            ~dm && Um.splice(dm, 1)
          }, Hm.prototype.has = function(Hm) {
            return !!~mm(this.__entries__, Hm)
          }, Hm.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Hm.prototype.forEach = function(mm, Hm) {
            void 0 === Hm && (Hm = null);
            for (var Um = 0, dm = this.__entries__; Um < dm.length; Um++) {
              var xm = dm[Um];
              mm.call(Hm, xm[1], xm[0])
            }
          }, Hm
        }()
      }(),
      xm = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Am = "undefined" !== typeof Um.g && Um.g.Math === Math ? Um.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Dm = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Am) : function(mm) {
        return setTimeout((function() {
          return mm(Date.now())
        }), 1e3 / 60)
      };
    var Bm = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Pm = "undefined" !== typeof MutationObserver,
      Lm = function() {
        function mm() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(mm, Hm) {
            var Um = !1,
              dm = !1,
              xm = 0;

            function Am() {
              Um && (Um = !1, mm()), dm && Pm()
            }

            function Bm() {
              Dm(Am)
            }

            function Pm() {
              var mm = Date.now();
              if (Um) {
                if (mm - xm < 2) return;
                dm = !0
              } else Um = !0, dm = !1, setTimeout(Bm, Hm);
              xm = mm
            }
            return Pm
          }(this.refresh.bind(this), 20)
        }
        return mm.prototype.addObserver = function(mm) {
          ~this.observers_.indexOf(mm) || this.observers_.push(mm), this.connected_ || this.connect_()
        }, mm.prototype.removeObserver = function(mm) {
          var Hm = this.observers_,
            Um = Hm.indexOf(mm);
          ~Um && Hm.splice(Um, 1), !Hm.length && this.connected_ && this.disconnect_()
        }, mm.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, mm.prototype.updateObservers_ = function() {
          var mm = this.observers_.filter((function(mm) {
            return mm.gatherActive(), mm.hasActive()
          }));
          return mm.forEach((function(mm) {
            return mm.broadcastActive()
          })), mm.length > 0
        }, mm.prototype.connect_ = function() {
          xm && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Pm ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, mm.prototype.disconnect_ = function() {
          xm && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, mm.prototype.onTransitionEnd_ = function(mm) {
          var Hm = mm.propertyName,
            Um = void 0 === Hm ? "" : Hm;
          Bm.some((function(mm) {
            return !!~Um.indexOf(mm)
          })) && this.refresh()
        }, mm.getInstance = function() {
          return this.instance_ || (this.instance_ = new mm), this.instance_
        }, mm.instance_ = null, mm
      }(),
      Fm = function(mm, Hm) {
        for (var Um = 0, dm = Object.keys(Hm); Um < dm.length; Um++) {
          var xm = dm[Um];
          Object.defineProperty(mm, xm, {
            value: Hm[xm],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return mm
      },
      hm = function(mm) {
        return mm && mm.ownerDocument && mm.ownerDocument.defaultView || Am
      },
      bm = Nm(0, 0, 0, 0);

    function am(mm) {
      return parseFloat(mm) || 0
    }

    function km(mm) {
      for (var Hm = [], Um = 1; Um < arguments.length; Um++) Hm[Um - 1] = arguments[Um];
      return Hm.reduce((function(Hm, Um) {
        return Hm + am(mm["border-" + Um + "-width"])
      }), 0)
    }

    function Rm(mm) {
      var Hm = mm.clientWidth,
        Um = mm.clientHeight;
      if (!Hm && !Um) return bm;
      var dm = hm(mm).getComputedStyle(mm),
        xm = function(mm) {
          for (var Hm = {}, Um = 0, dm = ["top", "right", "bottom", "left"]; Um < dm.length; Um++) {
            var xm = dm[Um],
              Am = mm["padding-" + xm];
            Hm[xm] = am(Am)
          }
          return Hm
        }(dm),
        Am = xm.left + xm.right,
        Dm = xm.top + xm.bottom,
        Bm = am(dm.width),
        Pm = am(dm.height);
      if ("border-box" === dm.boxSizing && (Math.round(Bm + Am) !== Hm && (Bm -= km(dm, "left", "right") + Am), Math.round(Pm + Dm) !== Um && (Pm -= km(dm, "top", "bottom") + Dm)), ! function(mm) {
          return mm === hm(mm).document.documentElement
        }(mm)) {
        var Lm = Math.round(Bm + Am) - Hm,
          Fm = Math.round(Pm + Dm) - Um;
        1 !== Math.abs(Lm) && (Bm -= Lm), 1 !== Math.abs(Fm) && (Pm -= Fm)
      }
      return Nm(xm.left, xm.top, Bm, Pm)
    }
    var lm = "undefined" !== typeof SVGGraphicsElement ? function(mm) {
      return mm instanceof hm(mm).SVGGraphicsElement
    } : function(mm) {
      return mm instanceof hm(mm).SVGElement && "function" === typeof mm.getBBox
    };

    function Im(mm) {
      return xm ? lm(mm) ? function(mm) {
        var Hm = mm.getBBox();
        return Nm(0, 0, Hm.width, Hm.height)
      }(mm) : Rm(mm) : bm
    }

    function Nm(mm, Hm, Um, dm) {
      return {
        x: mm,
        y: Hm,
        width: Um,
        height: dm
      }
    }
    var sm = function() {
        function mm(mm) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Nm(0, 0, 0, 0), this.target = mm
        }
        return mm.prototype.isActive = function() {
          var mm = Im(this.target);
          return this.contentRect_ = mm, mm.width !== this.broadcastWidth || mm.height !== this.broadcastHeight
        }, mm.prototype.broadcastRect = function() {
          var mm = this.contentRect_;
          return this.broadcastWidth = mm.width, this.broadcastHeight = mm.height, mm
        }, mm
      }(),
      pm = function(mm, Hm) {
        var Um = function(mm) {
          var Hm = mm.x,
            Um = mm.y,
            dm = mm.width,
            xm = mm.height,
            Am = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Dm = Object.create(Am.prototype);
          return Fm(Dm, {
            x: Hm,
            y: Um,
            width: dm,
            height: xm,
            top: Um,
            right: Hm + dm,
            bottom: xm + Um,
            left: Hm
          }), Dm
        }(Hm);
        Fm(this, {
          target: mm,
          contentRect: Um
        })
      },
      Mm = function() {
        function mm(mm, Hm, Um) {
          if (this.activeObservations_ = [], this.observations_ = new dm, "function" !== typeof mm) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = mm, this.controller_ = Hm, this.callbackCtx_ = Um
        }
        return mm.prototype.observe = function(mm) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(mm instanceof hm(mm).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Hm = this.observations_;
            Hm.has(mm) || (Hm.set(mm, new sm(mm)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, mm.prototype.unobserve = function(mm) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(mm instanceof hm(mm).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Hm = this.observations_;
            Hm.has(mm) && (Hm.delete(mm), Hm.size || this.controller_.removeObserver(this))
          }
        }, mm.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, mm.prototype.gatherActive = function() {
          var mm = this;
          this.clearActive(), this.observations_.forEach((function(Hm) {
            Hm.isActive() && mm.activeObservations_.push(Hm)
          }))
        }, mm.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var mm = this.callbackCtx_,
              Hm = this.activeObservations_.map((function(mm) {
                return new pm(mm.target, mm.broadcastRect())
              }));
            this.callback_.call(mm, Hm, mm), this.clearActive()
          }
        }, mm.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, mm.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, mm
      }(),
      Km = "undefined" !== typeof WeakMap ? new WeakMap : new dm,
      Qm = function mm(Hm) {
        if (!(this instanceof mm)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Um = Lm.getInstance(),
          dm = new Mm(Hm, Um, this);
        Km.set(this, dm)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(mm) {
      Qm.prototype[mm] = function() {
        var Hm;
        return (Hm = Km.get(this))[mm].apply(Hm, arguments)
      }
    }));
    const qm = "undefined" !== typeof Am.ResizeObserver ? Am.ResizeObserver : Qm
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);