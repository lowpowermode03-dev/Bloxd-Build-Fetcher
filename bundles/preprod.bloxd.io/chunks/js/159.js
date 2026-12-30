export const id = 159;
export const ids = [159];
export const modules = {
  11143: (mm, xm, Qm) => {
    function am(mm) {
      return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, am(mm)
    }
    Object.defineProperty(xm, "__esModule", {
      value: !0
    }), xm.default = void 0;
    var Xm = ym(Qm(1349)),
      Om = function(mm, xm) {
        if (!xm && mm && mm.__esModule) return mm;
        if (null === mm || "object" !== am(mm) && "function" !== typeof mm) return {
          default: mm
        };
        var Qm = Km(xm);
        if (Qm && Qm.has(mm)) return Qm.get(mm);
        var Xm = {},
          Om = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var nm in mm)
          if ("default" !== nm && Object.prototype.hasOwnProperty.call(mm, nm)) {
            var gm = Om ? Object.getOwnPropertyDescriptor(mm, nm) : null;
            gm && (gm.get || gm.set) ? Object.defineProperty(Xm, nm, gm) : Xm[nm] = mm[nm]
          } Xm.default = mm, Qm && Qm.set(mm, Xm);
        return Xm
      }(Qm(54)),
      nm = ym(Qm(8714)),
      gm = ym(Qm(11152)),
      Ym = Qm(11158),
      cm = Qm(1375);

    function Km(mm) {
      if ("function" !== typeof WeakMap) return null;
      var xm = new WeakMap,
        Qm = new WeakMap;
      return (Km = function(mm) {
        return mm ? Qm : xm
      })(mm)
    }

    function ym(mm) {
      return mm && mm.__esModule ? mm : {
        default: mm
      }
    }

    function em(mm, xm) {
      var Qm = "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
      if (!Qm) {
        if (Array.isArray(mm) || (Qm = function(mm, xm) {
            if (!mm) return;
            if ("string" === typeof mm) return Fm(mm, xm);
            var Qm = Object.prototype.toString.call(mm).slice(8, -1);
            "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
            if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
            if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return Fm(mm, xm)
          }(mm)) || xm && mm && "number" === typeof mm.length) {
          Qm && (mm = Qm);
          var am = 0,
            Xm = function() {};
          return {
            s: Xm,
            n: function() {
              return am >= mm.length ? {
                done: !0
              } : {
                done: !1,
                value: mm[am++]
              }
            },
            e: function(mm) {
              throw mm
            },
            f: Xm
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Om, nm = !0,
        gm = !1;
      return {
        s: function() {
          Qm = Qm.call(mm)
        },
        n: function() {
          var mm = Qm.next();
          return nm = mm.done, mm
        },
        e: function(mm) {
          gm = !0, Om = mm
        },
        f: function() {
          try {
            nm || null == Qm.return || Qm.return()
          } finally {
            if (gm) throw Om
          }
        }
      }
    }

    function Fm(mm, xm) {
      (null == xm || xm > mm.length) && (xm = mm.length);
      for (var Qm = 0, am = new Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
      return am
    }

    function bm(mm, xm) {
      for (var Qm = 0; Qm < xm.length; Qm++) {
        var am = xm[Qm];
        am.enumerable = am.enumerable || !1, am.configurable = !0, "value" in am && (am.writable = !0), Object.defineProperty(mm, am.key, am)
      }
    }

    function Vm(mm, xm) {
      return Vm = Object.setPrototypeOf || function(mm, xm) {
        return mm.__proto__ = xm, mm
      }, Vm(mm, xm)
    }

    function Dm(mm) {
      var xm = function() {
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
        var Qm, Xm = Pm(mm);
        if (xm) {
          var Om = Pm(this).constructor;
          Qm = Reflect.construct(Xm, arguments, Om)
        } else Qm = Xm.apply(this, arguments);
        return function(mm, xm) {
          if (xm && ("object" === am(xm) || "function" === typeof xm)) return xm;
          if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
          return um(mm)
        }(this, Qm)
      }
    }

    function um(mm) {
      if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return mm
    }

    function Pm(mm) {
      return Pm = Object.setPrototypeOf ? Object.getPrototypeOf : function(mm) {
        return mm.__proto__ || Object.getPrototypeOf(mm)
      }, Pm(mm)
    }

    function tm(mm, xm, Qm) {
      return xm in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }
    var Jm = {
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
      Am = function(mm) {
        ! function(mm, xm) {
          if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(mm, "prototype", {
            value: Object.create(xm && xm.prototype, {
              constructor: {
                value: mm,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), xm && Vm(mm, xm)
        }(nm, mm);
        var xm, Qm, am, Om = Dm(nm);

        function nm(mm, xm) {
          var Qm;
          return function(mm, xm) {
            if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
          }(this, nm), tm(um(Qm = Om.call(this, mm, xm)), "handleFormat", (function(mm) {
            var xm = Qm.props.format;
            return xm ? xm(mm) : mm
          })), tm(um(Qm), "handleUpdate", (function() {
            if (Qm.slider) {
              var mm = Qm.props.orientation,
                xm = (0, Ym.capitalize)(Jm.orientation[mm].dimension),
                am = Qm.slider["offset".concat(xm)],
                Xm = Qm.handle["offset".concat(xm)];
              Qm.setState({
                limit: am - Xm,
                grab: Xm / 2
              })
            }
          })), tm(um(Qm), "handleStart", (function(mm) {
            var xm = Qm.props.onChangeStart;
            document.addEventListener("mousemove", Qm.handleDrag), document.addEventListener("mouseup", Qm.handleEnd), Qm.setState({
              active: !0
            }, (function() {
              xm && xm(mm)
            }))
          })), tm(um(Qm), "handleDrag", (function(mm) {
            mm.stopPropagation();
            var xm = Qm.props.onChange,
              am = mm.target,
              Xm = am.className,
              Om = am.classList,
              nm = am.dataset;
            if (xm && "rangeslider__labels" !== Xm) {
              var gm = Qm.position(mm);
              Om && Om.contains("rangeslider__label-item") && nm.value && (gm = parseFloat(nm.value)), xm && xm(gm, mm)
            }
          })), tm(um(Qm), "handleEnd", (function(mm) {
            var xm = Qm.props.onChangeComplete;
            Qm.setState({
              active: !1
            }, (function() {
              xm && xm(mm)
            })), document.removeEventListener("mousemove", Qm.handleDrag), document.removeEventListener("mouseup", Qm.handleEnd)
          })), tm(um(Qm), "handleKeyDown", (function(mm) {
            mm.preventDefault();
            var xm, am = mm.keyCode,
              Xm = Qm.props,
              Om = Xm.value,
              nm = Xm.min,
              gm = Xm.max,
              Ym = Xm.step,
              cm = Xm.onChange;
            switch (am) {
              case 38:
              case 39:
                xm = Om + Ym > gm ? gm : Om + Ym, cm && cm(xm, mm);
                break;
              case 37:
              case 40:
                xm = Om - Ym < nm ? nm : Om - Ym, cm && cm(xm, mm)
            }
          })), tm(um(Qm), "getPositionFromValue", (function(mm) {
            var xm = Qm.state.limit,
              am = Qm.props,
              Xm = am.min,
              Om = (mm - Xm) / (am.max - Xm);
            return Math.round(Om * xm)
          })), tm(um(Qm), "getValueFromPosition", (function(mm) {
            var xm = Qm.state.limit,
              am = Qm.props,
              Xm = am.orientation,
              Om = am.min,
              nm = am.max,
              gm = am.step,
              cm = (0, Ym.clamp)(mm, 0, xm) / (xm || 1),
              Km = gm * Math.round(cm * (nm - Om) / gm),
              ym = "horizontal" === Xm ? Km + Om : nm - Km;
            return (0, Ym.clamp)(ym, Om, nm)
          })), tm(um(Qm), "position", (function(mm) {
            var xm = Qm.state.grab,
              am = Qm.props,
              Xm = am.orientation,
              Om = am.reverse,
              nm = Qm.slider,
              gm = Jm.orientation[Xm].coordinate,
              cm = Om ? Jm.orientation[Xm].reverseDirection : Jm.orientation[Xm].direction,
              Km = "client".concat((0, Ym.capitalize)(gm)),
              ym = mm.touches ? mm.touches[0][Km] : mm[Km],
              em = nm.getBoundingClientRect()[cm],
              Fm = Om ? em - ym - xm : ym - em - xm;
            return Qm.getValueFromPosition(Fm)
          })), tm(um(Qm), "coordinates", (function(mm) {
            var xm = Qm.state,
              am = xm.limit,
              Xm = xm.grab,
              Om = Qm.props.orientation,
              nm = Qm.getValueFromPosition(mm),
              gm = Qm.getPositionFromValue(nm),
              Ym = "horizontal" === Om ? gm + Xm : gm;
            return {
              fill: "horizontal" === Om ? Ym : am - Ym,
              handle: Ym,
              label: Ym
            }
          })), tm(um(Qm), "renderLabels", (function(mm) {
            return (0, cm.jsx)("ul", {
              ref: function(mm) {
                Qm.labels = mm
              },
              className: (0, Xm.default)("rangeslider__labels"),
              children: mm
            })
          })), Qm.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Qm
        }
        return xm = nm, (Qm = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new gm.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var mm = this,
              xm = this.props,
              Qm = xm.value,
              am = xm.orientation,
              Om = xm.className,
              nm = xm.tooltip,
              gm = xm.reverse,
              Ym = xm.labels,
              Km = xm.min,
              ym = xm.max,
              Fm = xm.handleLabel,
              bm = this.state.active,
              Vm = Jm.orientation[am].dimension,
              Dm = gm ? Jm.orientation[am].reverseDirection : Jm.orientation[am].direction,
              um = this.getPositionFromValue(Qm),
              Pm = this.coordinates(um),
              Am = tm({}, Vm, "".concat(Pm.fill, "px")),
              Zm = tm({}, Dm, "".concat(Pm.handle, "px")),
              km = nm && bm,
              om = [],
              Sm = Object.keys(Ym);
            if (Sm.length > 0) {
              var Tm, rm = em(Sm = Sm.sort((function(mm, xm) {
                return gm ? mm - xm : xm - mm
              })));
              try {
                for (rm.s(); !(Tm = rm.n()).done;) {
                  var dm = Tm.value,
                    sm = this.getPositionFromValue(dm),
                    Gm = this.coordinates(sm),
                    fm = tm({}, Dm, "".concat(Gm.label, "px"));
                  om.push((0, cm.jsx)("li", {
                    className: (0, Xm.default)("rangeslider__label-item"),
                    "data-value": dm,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: fm,
                    children: this.props.labels[dm]
                  }, dm))
                }
              } catch (hm) {
                rm.e(hm)
              } finally {
                rm.f()
              }
            }
            return (0, cm.jsxs)("div", {
              ref: function(xm) {
                mm.slider = xm
              },
              className: (0, Xm.default)("rangeslider", "rangeslider-".concat(am), {
                "rangeslider-reverse": gm
              }, Om),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Km,
              "aria-valuemax": ym,
              "aria-valuenow": Qm,
              "aria-orientation": am,
              children: [(0, cm.jsx)("div", {
                className: "rangeslider__fill",
                style: Am
              }), (0, cm.jsxs)("div", {
                ref: function(xm) {
                  mm.handle = xm
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Zm,
                tabIndex: 0,
                children: [km && (0, cm.jsx)("div", {
                  ref: function(xm) {
                    mm.tooltip = xm
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, cm.jsx)("span", {
                    children: this.handleFormat(Qm)
                  })
                }), (0, cm.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Fm
                })]
              }), Ym && this.renderLabels(om)]
            })
          }
        }]) && bm(xm.prototype, Qm), am && bm(xm, am), Object.defineProperty(xm, "prototype", {
          writable: !1
        }), nm
      }(Om.Component);
    tm(Am, "propTypes", {
      min: nm.default.number,
      max: nm.default.number,
      step: nm.default.number,
      value: nm.default.number,
      orientation: nm.default.string,
      tooltip: nm.default.bool,
      reverse: nm.default.bool,
      labels: nm.default.object,
      handleLabel: nm.default.string,
      format: nm.default.func,
      onChangeStart: nm.default.func,
      onChange: nm.default.func,
      onChangeComplete: nm.default.func
    }), tm(Am, "defaultProps", {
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
    var Zm = Am;
    xm.default = Zm
  },
  11136: (mm, xm, Qm) => {
    var am;
    xm.b = void 0;
    var Xm = ((am = Qm(11143)) && am.__esModule ? am : {
      default: am
    }).default;
    xm.b = Xm
  },
  11158: (mm, xm) => {
    Object.defineProperty(xm, "__esModule", {
      value: !0
    }), xm.capitalize = function(mm) {
      return mm.charAt(0).toUpperCase() + mm.substr(1)
    }, xm.clamp = function(mm, xm, Qm) {
      return Math.min(Math.max(mm, xm), Qm)
    }
  },
  8720: (mm, xm, Qm) => {
    var am = Qm(8728);

    function Xm() {}

    function Om() {}
    Om.resetWarningCache = Xm, mm.exports = function() {
      function mm(mm, xm, Qm, Xm, Om, nm) {
        if (nm !== am) {
          var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gm.name = "Invariant Violation", gm
        }
      }

      function xm() {
        return mm
      }
      mm.isRequired = mm;
      var Qm = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: xm,
        element: mm,
        elementType: mm,
        instanceOf: xm,
        node: mm,
        objectOf: xm,
        oneOf: xm,
        oneOfType: xm,
        shape: xm,
        exact: xm,
        checkPropTypes: Om,
        resetWarningCache: Xm
      };
      return Qm.PropTypes = Qm, Qm
    }
  },
  8714: (mm, xm, Qm) => {
    mm.exports = Qm(8720)()
  },
  8728: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11152: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => om
    });
    var am = function() {
        if ("undefined" !== typeof Map) return Map;

        function mm(mm, xm) {
          var Qm = -1;
          return mm.some((function(mm, am) {
            return mm[0] === xm && (Qm = am, !0)
          })), Qm
        }
        return function() {
          function xm() {
            this.__entries__ = []
          }
          return Object.defineProperty(xm.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), xm.prototype.get = function(xm) {
            var Qm = mm(this.__entries__, xm),
              am = this.__entries__[Qm];
            return am && am[1]
          }, xm.prototype.set = function(xm, Qm) {
            var am = mm(this.__entries__, xm);
            ~am ? this.__entries__[am][1] = Qm : this.__entries__.push([xm, Qm])
          }, xm.prototype.delete = function(xm) {
            var Qm = this.__entries__,
              am = mm(Qm, xm);
            ~am && Qm.splice(am, 1)
          }, xm.prototype.has = function(xm) {
            return !!~mm(this.__entries__, xm)
          }, xm.prototype.clear = function() {
            this.__entries__.splice(0)
          }, xm.prototype.forEach = function(mm, xm) {
            void 0 === xm && (xm = null);
            for (var Qm = 0, am = this.__entries__; Qm < am.length; Qm++) {
              var Xm = am[Qm];
              mm.call(xm, Xm[1], Xm[0])
            }
          }, xm
        }()
      }(),
      Xm = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Om = "undefined" !== typeof Qm.g && Qm.g.Math === Math ? Qm.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      nm = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Om) : function(mm) {
        return setTimeout((function() {
          return mm(Date.now())
        }), 1e3 / 60)
      };
    var gm = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Ym = "undefined" !== typeof MutationObserver,
      cm = function() {
        function mm() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(mm, xm) {
            var Qm = !1,
              am = !1,
              Xm = 0;

            function Om() {
              Qm && (Qm = !1, mm()), am && Ym()
            }

            function gm() {
              nm(Om)
            }

            function Ym() {
              var mm = Date.now();
              if (Qm) {
                if (mm - Xm < 2) return;
                am = !0
              } else Qm = !0, am = !1, setTimeout(gm, xm);
              Xm = mm
            }
            return Ym
          }(this.refresh.bind(this), 20)
        }
        return mm.prototype.addObserver = function(mm) {
          ~this.observers_.indexOf(mm) || this.observers_.push(mm), this.connected_ || this.connect_()
        }, mm.prototype.removeObserver = function(mm) {
          var xm = this.observers_,
            Qm = xm.indexOf(mm);
          ~Qm && xm.splice(Qm, 1), !xm.length && this.connected_ && this.disconnect_()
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
          Xm && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Ym ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, mm.prototype.disconnect_ = function() {
          Xm && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, mm.prototype.onTransitionEnd_ = function(mm) {
          var xm = mm.propertyName,
            Qm = void 0 === xm ? "" : xm;
          gm.some((function(mm) {
            return !!~Qm.indexOf(mm)
          })) && this.refresh()
        }, mm.getInstance = function() {
          return this.instance_ || (this.instance_ = new mm), this.instance_
        }, mm.instance_ = null, mm
      }(),
      Km = function(mm, xm) {
        for (var Qm = 0, am = Object.keys(xm); Qm < am.length; Qm++) {
          var Xm = am[Qm];
          Object.defineProperty(mm, Xm, {
            value: xm[Xm],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return mm
      },
      ym = function(mm) {
        return mm && mm.ownerDocument && mm.ownerDocument.defaultView || Om
      },
      em = Pm(0, 0, 0, 0);

    function Fm(mm) {
      return parseFloat(mm) || 0
    }

    function bm(mm) {
      for (var xm = [], Qm = 1; Qm < arguments.length; Qm++) xm[Qm - 1] = arguments[Qm];
      return xm.reduce((function(xm, Qm) {
        return xm + Fm(mm["border-" + Qm + "-width"])
      }), 0)
    }

    function Vm(mm) {
      var xm = mm.clientWidth,
        Qm = mm.clientHeight;
      if (!xm && !Qm) return em;
      var am = ym(mm).getComputedStyle(mm),
        Xm = function(mm) {
          for (var xm = {}, Qm = 0, am = ["top", "right", "bottom", "left"]; Qm < am.length; Qm++) {
            var Xm = am[Qm],
              Om = mm["padding-" + Xm];
            xm[Xm] = Fm(Om)
          }
          return xm
        }(am),
        Om = Xm.left + Xm.right,
        nm = Xm.top + Xm.bottom,
        gm = Fm(am.width),
        Ym = Fm(am.height);
      if ("border-box" === am.boxSizing && (Math.round(gm + Om) !== xm && (gm -= bm(am, "left", "right") + Om), Math.round(Ym + nm) !== Qm && (Ym -= bm(am, "top", "bottom") + nm)), ! function(mm) {
          return mm === ym(mm).document.documentElement
        }(mm)) {
        var cm = Math.round(gm + Om) - xm,
          Km = Math.round(Ym + nm) - Qm;
        1 !== Math.abs(cm) && (gm -= cm), 1 !== Math.abs(Km) && (Ym -= Km)
      }
      return Pm(Xm.left, Xm.top, gm, Ym)
    }
    var Dm = "undefined" !== typeof SVGGraphicsElement ? function(mm) {
      return mm instanceof ym(mm).SVGGraphicsElement
    } : function(mm) {
      return mm instanceof ym(mm).SVGElement && "function" === typeof mm.getBBox
    };

    function um(mm) {
      return Xm ? Dm(mm) ? function(mm) {
        var xm = mm.getBBox();
        return Pm(0, 0, xm.width, xm.height)
      }(mm) : Vm(mm) : em
    }

    function Pm(mm, xm, Qm, am) {
      return {
        x: mm,
        y: xm,
        width: Qm,
        height: am
      }
    }
    var tm = function() {
        function mm(mm) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Pm(0, 0, 0, 0), this.target = mm
        }
        return mm.prototype.isActive = function() {
          var mm = um(this.target);
          return this.contentRect_ = mm, mm.width !== this.broadcastWidth || mm.height !== this.broadcastHeight
        }, mm.prototype.broadcastRect = function() {
          var mm = this.contentRect_;
          return this.broadcastWidth = mm.width, this.broadcastHeight = mm.height, mm
        }, mm
      }(),
      Jm = function(mm, xm) {
        var Qm = function(mm) {
          var xm = mm.x,
            Qm = mm.y,
            am = mm.width,
            Xm = mm.height,
            Om = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            nm = Object.create(Om.prototype);
          return Km(nm, {
            x: xm,
            y: Qm,
            width: am,
            height: Xm,
            top: Qm,
            right: xm + am,
            bottom: Xm + Qm,
            left: xm
          }), nm
        }(xm);
        Km(this, {
          target: mm,
          contentRect: Qm
        })
      },
      Am = function() {
        function mm(mm, xm, Qm) {
          if (this.activeObservations_ = [], this.observations_ = new am, "function" !== typeof mm) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = mm, this.controller_ = xm, this.callbackCtx_ = Qm
        }
        return mm.prototype.observe = function(mm) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(mm instanceof ym(mm).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var xm = this.observations_;
            xm.has(mm) || (xm.set(mm, new tm(mm)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, mm.prototype.unobserve = function(mm) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(mm instanceof ym(mm).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var xm = this.observations_;
            xm.has(mm) && (xm.delete(mm), xm.size || this.controller_.removeObserver(this))
          }
        }, mm.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, mm.prototype.gatherActive = function() {
          var mm = this;
          this.clearActive(), this.observations_.forEach((function(xm) {
            xm.isActive() && mm.activeObservations_.push(xm)
          }))
        }, mm.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var mm = this.callbackCtx_,
              xm = this.activeObservations_.map((function(mm) {
                return new Jm(mm.target, mm.broadcastRect())
              }));
            this.callback_.call(mm, xm, mm), this.clearActive()
          }
        }, mm.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, mm.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, mm
      }(),
      Zm = "undefined" !== typeof WeakMap ? new WeakMap : new am,
      km = function mm(xm) {
        if (!(this instanceof mm)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Qm = cm.getInstance(),
          am = new Am(xm, Qm, this);
        Zm.set(this, am)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(mm) {
      km.prototype[mm] = function() {
        var xm;
        return (xm = Zm.get(this))[mm].apply(xm, arguments)
      }
    }));
    const om = "undefined" !== typeof Om.ResizeObserver ? Om.ResizeObserver : km
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);