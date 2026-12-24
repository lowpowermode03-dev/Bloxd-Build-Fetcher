export const id = 158;
export const ids = [158];
export const modules = {
  10704: (ii, ui, Ui) => {
    function ei(ii) {
      return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, ei(ii)
    }
    Object.defineProperty(ui, "__esModule", {
      value: !0
    }), ui.default = void 0;
    var Ri = Si(Ui(1320)),
      Wi = function(ii, ui) {
        if (!ui && ii && ii.__esModule) return ii;
        if (null === ii || "object" !== ei(ii) && "function" !== typeof ii) return {
          default: ii
        };
        var Ui = vi(ui);
        if (Ui && Ui.has(ii)) return Ui.get(ii);
        var Ri = {},
          Wi = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var mi in ii)
          if ("default" !== mi && Object.prototype.hasOwnProperty.call(ii, mi)) {
            var li = Wi ? Object.getOwnPropertyDescriptor(ii, mi) : null;
            li && (li.get || li.set) ? Object.defineProperty(Ri, mi, li) : Ri[mi] = ii[mi]
          } Ri.default = ii, Ui && Ui.set(ii, Ri);
        return Ri
      }(Ui(80)),
      mi = Si(Ui(8330)),
      li = Si(Ui(10707)),
      Gi = Ui(10716),
      Ii = Ui(1366);

    function vi(ii) {
      if ("function" !== typeof WeakMap) return null;
      var ui = new WeakMap,
        Ui = new WeakMap;
      return (vi = function(ii) {
        return ii ? Ui : ui
      })(ii)
    }

    function Si(ii) {
      return ii && ii.__esModule ? ii : {
        default: ii
      }
    }

    function Pi(ii, ui) {
      var Ui = "undefined" !== typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
      if (!Ui) {
        if (Array.isArray(ii) || (Ui = function(ii, ui) {
            if (!ii) return;
            if ("string" === typeof ii) return Di(ii, ui);
            var Ui = Object.prototype.toString.call(ii).slice(8, -1);
            "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
            if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
            if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return Di(ii, ui)
          }(ii)) || ui && ii && "number" === typeof ii.length) {
          Ui && (ii = Ui);
          var ei = 0,
            Ri = function() {};
          return {
            s: Ri,
            n: function() {
              return ei >= ii.length ? {
                done: !0
              } : {
                done: !1,
                value: ii[ei++]
              }
            },
            e: function(ii) {
              throw ii
            },
            f: Ri
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Wi, mi = !0,
        li = !1;
      return {
        s: function() {
          Ui = Ui.call(ii)
        },
        n: function() {
          var ii = Ui.next();
          return mi = ii.done, ii
        },
        e: function(ii) {
          li = !0, Wi = ii
        },
        f: function() {
          try {
            mi || null == Ui.return || Ui.return()
          } finally {
            if (li) throw Wi
          }
        }
      }
    }

    function Di(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Zi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, ei.key, ei)
      }
    }

    function Xi(ii, ui) {
      return Xi = Object.setPrototypeOf || function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Xi(ii, ui)
    }

    function Qi(ii) {
      var ui = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ii) {
          return !1
        }
      }();
      return function() {
        var Ui, Ri = Yi(ii);
        if (ui) {
          var Wi = Yi(this).constructor;
          Ui = Reflect.construct(Ri, arguments, Wi)
        } else Ui = Ri.apply(this, arguments);
        return function(ii, ui) {
          if (ui && ("object" === ei(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return zi(ii)
        }(this, Ui)
      }
    }

    function zi(ii) {
      if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ii
    }

    function Yi(ii) {
      return Yi = Object.setPrototypeOf ? Object.getPrototypeOf : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Yi(ii)
    }

    function di(ii, ui, Ui) {
      return ui in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var si = {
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
      Oi = function(ii) {
        ! function(ii, ui) {
          if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ii, "prototype", {
            value: Object.create(ui && ui.prototype, {
              constructor: {
                value: ii,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), ui && Xi(ii, ui)
        }(mi, ii);
        var ui, Ui, ei, Wi = Qi(mi);

        function mi(ii, ui) {
          var Ui;
          return function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, mi), di(zi(Ui = Wi.call(this, ii, ui)), "handleFormat", (function(ii) {
            var ui = Ui.props.format;
            return ui ? ui(ii) : ii
          })), di(zi(Ui), "handleUpdate", (function() {
            if (Ui.slider) {
              var ii = Ui.props.orientation,
                ui = (0, Gi.capitalize)(si.orientation[ii].dimension),
                ei = Ui.slider["offset".concat(ui)],
                Ri = Ui.handle["offset".concat(ui)];
              Ui.setState({
                limit: ei - Ri,
                grab: Ri / 2
              })
            }
          })), di(zi(Ui), "handleStart", (function(ii) {
            var ui = Ui.props.onChangeStart;
            document.addEventListener("mousemove", Ui.handleDrag), document.addEventListener("mouseup", Ui.handleEnd), Ui.setState({
              active: !0
            }, (function() {
              ui && ui(ii)
            }))
          })), di(zi(Ui), "handleDrag", (function(ii) {
            ii.stopPropagation();
            var ui = Ui.props.onChange,
              ei = ii.target,
              Ri = ei.className,
              Wi = ei.classList,
              mi = ei.dataset;
            if (ui && "rangeslider__labels" !== Ri) {
              var li = Ui.position(ii);
              Wi && Wi.contains("rangeslider__label-item") && mi.value && (li = parseFloat(mi.value)), ui && ui(li, ii)
            }
          })), di(zi(Ui), "handleEnd", (function(ii) {
            var ui = Ui.props.onChangeComplete;
            Ui.setState({
              active: !1
            }, (function() {
              ui && ui(ii)
            })), document.removeEventListener("mousemove", Ui.handleDrag), document.removeEventListener("mouseup", Ui.handleEnd)
          })), di(zi(Ui), "handleKeyDown", (function(ii) {
            ii.preventDefault();
            var ui, ei = ii.keyCode,
              Ri = Ui.props,
              Wi = Ri.value,
              mi = Ri.min,
              li = Ri.max,
              Gi = Ri.step,
              Ii = Ri.onChange;
            switch (ei) {
              case 38:
              case 39:
                ui = Wi + Gi > li ? li : Wi + Gi, Ii && Ii(ui, ii);
                break;
              case 37:
              case 40:
                ui = Wi - Gi < mi ? mi : Wi - Gi, Ii && Ii(ui, ii)
            }
          })), di(zi(Ui), "getPositionFromValue", (function(ii) {
            var ui = Ui.state.limit,
              ei = Ui.props,
              Ri = ei.min,
              Wi = (ii - Ri) / (ei.max - Ri);
            return Math.round(Wi * ui)
          })), di(zi(Ui), "getValueFromPosition", (function(ii) {
            var ui = Ui.state.limit,
              ei = Ui.props,
              Ri = ei.orientation,
              Wi = ei.min,
              mi = ei.max,
              li = ei.step,
              Ii = (0, Gi.clamp)(ii, 0, ui) / (ui || 1),
              vi = li * Math.round(Ii * (mi - Wi) / li),
              Si = "horizontal" === Ri ? vi + Wi : mi - vi;
            return (0, Gi.clamp)(Si, Wi, mi)
          })), di(zi(Ui), "position", (function(ii) {
            var ui = Ui.state.grab,
              ei = Ui.props,
              Ri = ei.orientation,
              Wi = ei.reverse,
              mi = Ui.slider,
              li = si.orientation[Ri].coordinate,
              Ii = Wi ? si.orientation[Ri].reverseDirection : si.orientation[Ri].direction,
              vi = "client".concat((0, Gi.capitalize)(li)),
              Si = ii.touches ? ii.touches[0][vi] : ii[vi],
              Pi = mi.getBoundingClientRect()[Ii],
              Di = Wi ? Pi - Si - ui : Si - Pi - ui;
            return Ui.getValueFromPosition(Di)
          })), di(zi(Ui), "coordinates", (function(ii) {
            var ui = Ui.state,
              ei = ui.limit,
              Ri = ui.grab,
              Wi = Ui.props.orientation,
              mi = Ui.getValueFromPosition(ii),
              li = Ui.getPositionFromValue(mi),
              Gi = "horizontal" === Wi ? li + Ri : li;
            return {
              fill: "horizontal" === Wi ? Gi : ei - Gi,
              handle: Gi,
              label: Gi
            }
          })), di(zi(Ui), "renderLabels", (function(ii) {
            return (0, Ii.jsx)("ul", {
              ref: function(ii) {
                Ui.labels = ii
              },
              className: (0, Ri.default)("rangeslider__labels"),
              children: ii
            })
          })), Ui.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Ui
        }
        return ui = mi, (Ui = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new li.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ii = this,
              ui = this.props,
              Ui = ui.value,
              ei = ui.orientation,
              Wi = ui.className,
              mi = ui.tooltip,
              li = ui.reverse,
              Gi = ui.labels,
              vi = ui.min,
              Si = ui.max,
              Di = ui.handleLabel,
              Zi = this.state.active,
              Xi = si.orientation[ei].dimension,
              Qi = li ? si.orientation[ei].reverseDirection : si.orientation[ei].direction,
              zi = this.getPositionFromValue(Ui),
              Yi = this.coordinates(zi),
              Oi = di({}, Xi, "".concat(Yi.fill, "px")),
              ti = di({}, Qi, "".concat(Yi.handle, "px")),
              Ti = mi && Zi,
              qi = [],
              gi = Object.keys(Gi);
            if (gi.length > 0) {
              var ri, ki = Pi(gi = gi.sort((function(ii, ui) {
                return li ? ii - ui : ui - ii
              })));
              try {
                for (ki.s(); !(ri = ki.n()).done;) {
                  var ji = ri.value,
                    ni = this.getPositionFromValue(ji),
                    Vi = this.coordinates(ni),
                    Hi = di({}, Qi, "".concat(Vi.label, "px"));
                  qi.push((0, Ii.jsx)("li", {
                    className: (0, Ri.default)("rangeslider__label-item"),
                    "data-value": ji,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Hi,
                    children: this.props.labels[ji]
                  }, ji))
                }
              } catch (Ei) {
                ki.e(Ei)
              } finally {
                ki.f()
              }
            }
            return (0, Ii.jsxs)("div", {
              ref: function(ui) {
                ii.slider = ui
              },
              className: (0, Ri.default)("rangeslider", "rangeslider-".concat(ei), {
                "rangeslider-reverse": li
              }, Wi),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": vi,
              "aria-valuemax": Si,
              "aria-valuenow": Ui,
              "aria-orientation": ei,
              children: [(0, Ii.jsx)("div", {
                className: "rangeslider__fill",
                style: Oi
              }), (0, Ii.jsxs)("div", {
                ref: function(ui) {
                  ii.handle = ui
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: ti,
                tabIndex: 0,
                children: [Ti && (0, Ii.jsx)("div", {
                  ref: function(ui) {
                    ii.tooltip = ui
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Ii.jsx)("span", {
                    children: this.handleFormat(Ui)
                  })
                }), (0, Ii.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Di
                })]
              }), Gi && this.renderLabels(qi)]
            })
          }
        }]) && Zi(ui.prototype, Ui), ei && Zi(ui, ei), Object.defineProperty(ui, "prototype", {
          writable: !1
        }), mi
      }(Wi.Component);
    di(Oi, "propTypes", {
      min: mi.default.number,
      max: mi.default.number,
      step: mi.default.number,
      value: mi.default.number,
      orientation: mi.default.string,
      tooltip: mi.default.bool,
      reverse: mi.default.bool,
      labels: mi.default.object,
      handleLabel: mi.default.string,
      format: mi.default.func,
      onChangeStart: mi.default.func,
      onChange: mi.default.func,
      onChangeComplete: mi.default.func
    }), di(Oi, "defaultProps", {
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
    var ti = Oi;
    ui.default = ti
  },
  10698: (ii, ui, Ui) => {
    var ei;
    ui.e = void 0;
    var Ri = ((ei = Ui(10704)) && ei.__esModule ? ei : {
      default: ei
    }).default;
    ui.e = Ri
  },
  10716: (ii, ui) => {
    Object.defineProperty(ui, "__esModule", {
      value: !0
    }), ui.capitalize = function(ii) {
      return ii.charAt(0).toUpperCase() + ii.substr(1)
    }, ui.clamp = function(ii, ui, Ui) {
      return Math.min(Math.max(ii, ui), Ui)
    }
  },
  8339: (ii, ui, Ui) => {
    var ei = Ui(8345);

    function Ri() {}

    function Wi() {}
    Wi.resetWarningCache = Ri, ii.exports = function() {
      function ii(ii, ui, Ui, Ri, Wi, mi) {
        if (mi !== ei) {
          var li = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw li.name = "Invariant Violation", li
        }
      }

      function ui() {
        return ii
      }
      ii.isRequired = ii;
      var Ui = {
        array: ii,
        bigint: ii,
        bool: ii,
        func: ii,
        number: ii,
        object: ii,
        string: ii,
        symbol: ii,
        any: ii,
        arrayOf: ui,
        element: ii,
        elementType: ii,
        instanceOf: ui,
        node: ii,
        objectOf: ui,
        oneOf: ui,
        oneOfType: ui,
        shape: ui,
        exact: ui,
        checkPropTypes: Wi,
        resetWarningCache: Ri
      };
      return Ui.PropTypes = Ui, Ui
    }
  },
  8330: (ii, ui, Ui) => {
    ii.exports = Ui(8339)()
  },
  8345: ii => {
    ii.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10707: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => qi
    });
    var ei = function() {
        if ("undefined" !== typeof Map) return Map;

        function ii(ii, ui) {
          var Ui = -1;
          return ii.some((function(ii, ei) {
            return ii[0] === ui && (Ui = ei, !0)
          })), Ui
        }
        return function() {
          function ui() {
            this.__entries__ = []
          }
          return Object.defineProperty(ui.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), ui.prototype.get = function(ui) {
            var Ui = ii(this.__entries__, ui),
              ei = this.__entries__[Ui];
            return ei && ei[1]
          }, ui.prototype.set = function(ui, Ui) {
            var ei = ii(this.__entries__, ui);
            ~ei ? this.__entries__[ei][1] = Ui : this.__entries__.push([ui, Ui])
          }, ui.prototype.delete = function(ui) {
            var Ui = this.__entries__,
              ei = ii(Ui, ui);
            ~ei && Ui.splice(ei, 1)
          }, ui.prototype.has = function(ui) {
            return !!~ii(this.__entries__, ui)
          }, ui.prototype.clear = function() {
            this.__entries__.splice(0)
          }, ui.prototype.forEach = function(ii, ui) {
            void 0 === ui && (ui = null);
            for (var Ui = 0, ei = this.__entries__; Ui < ei.length; Ui++) {
              var Ri = ei[Ui];
              ii.call(ui, Ri[1], Ri[0])
            }
          }, ui
        }()
      }(),
      Ri = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Wi = "undefined" !== typeof Ui.g && Ui.g.Math === Math ? Ui.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      mi = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Wi) : function(ii) {
        return setTimeout((function() {
          return ii(Date.now())
        }), 1e3 / 60)
      };
    var li = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Gi = "undefined" !== typeof MutationObserver,
      Ii = function() {
        function ii() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ii, ui) {
            var Ui = !1,
              ei = !1,
              Ri = 0;

            function Wi() {
              Ui && (Ui = !1, ii()), ei && Gi()
            }

            function li() {
              mi(Wi)
            }

            function Gi() {
              var ii = Date.now();
              if (Ui) {
                if (ii - Ri < 2) return;
                ei = !0
              } else Ui = !0, ei = !1, setTimeout(li, ui);
              Ri = ii
            }
            return Gi
          }(this.refresh.bind(this), 20)
        }
        return ii.prototype.addObserver = function(ii) {
          ~this.observers_.indexOf(ii) || this.observers_.push(ii), this.connected_ || this.connect_()
        }, ii.prototype.removeObserver = function(ii) {
          var ui = this.observers_,
            Ui = ui.indexOf(ii);
          ~Ui && ui.splice(Ui, 1), !ui.length && this.connected_ && this.disconnect_()
        }, ii.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ii.prototype.updateObservers_ = function() {
          var ii = this.observers_.filter((function(ii) {
            return ii.gatherActive(), ii.hasActive()
          }));
          return ii.forEach((function(ii) {
            return ii.broadcastActive()
          })), ii.length > 0
        }, ii.prototype.connect_ = function() {
          Ri && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Gi ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ii.prototype.disconnect_ = function() {
          Ri && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ii.prototype.onTransitionEnd_ = function(ii) {
          var ui = ii.propertyName,
            Ui = void 0 === ui ? "" : ui;
          li.some((function(ii) {
            return !!~Ui.indexOf(ii)
          })) && this.refresh()
        }, ii.getInstance = function() {
          return this.instance_ || (this.instance_ = new ii), this.instance_
        }, ii.instance_ = null, ii
      }(),
      vi = function(ii, ui) {
        for (var Ui = 0, ei = Object.keys(ui); Ui < ei.length; Ui++) {
          var Ri = ei[Ui];
          Object.defineProperty(ii, Ri, {
            value: ui[Ri],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ii
      },
      Si = function(ii) {
        return ii && ii.ownerDocument && ii.ownerDocument.defaultView || Wi
      },
      Pi = Yi(0, 0, 0, 0);

    function Di(ii) {
      return parseFloat(ii) || 0
    }

    function Zi(ii) {
      for (var ui = [], Ui = 1; Ui < arguments.length; Ui++) ui[Ui - 1] = arguments[Ui];
      return ui.reduce((function(ui, Ui) {
        return ui + Di(ii["border-" + Ui + "-width"])
      }), 0)
    }

    function Xi(ii) {
      var ui = ii.clientWidth,
        Ui = ii.clientHeight;
      if (!ui && !Ui) return Pi;
      var ei = Si(ii).getComputedStyle(ii),
        Ri = function(ii) {
          for (var ui = {}, Ui = 0, ei = ["top", "right", "bottom", "left"]; Ui < ei.length; Ui++) {
            var Ri = ei[Ui],
              Wi = ii["padding-" + Ri];
            ui[Ri] = Di(Wi)
          }
          return ui
        }(ei),
        Wi = Ri.left + Ri.right,
        mi = Ri.top + Ri.bottom,
        li = Di(ei.width),
        Gi = Di(ei.height);
      if ("border-box" === ei.boxSizing && (Math.round(li + Wi) !== ui && (li -= Zi(ei, "left", "right") + Wi), Math.round(Gi + mi) !== Ui && (Gi -= Zi(ei, "top", "bottom") + mi)), ! function(ii) {
          return ii === Si(ii).document.documentElement
        }(ii)) {
        var Ii = Math.round(li + Wi) - ui,
          vi = Math.round(Gi + mi) - Ui;
        1 !== Math.abs(Ii) && (li -= Ii), 1 !== Math.abs(vi) && (Gi -= vi)
      }
      return Yi(Ri.left, Ri.top, li, Gi)
    }
    var Qi = "undefined" !== typeof SVGGraphicsElement ? function(ii) {
      return ii instanceof Si(ii).SVGGraphicsElement
    } : function(ii) {
      return ii instanceof Si(ii).SVGElement && "function" === typeof ii.getBBox
    };

    function zi(ii) {
      return Ri ? Qi(ii) ? function(ii) {
        var ui = ii.getBBox();
        return Yi(0, 0, ui.width, ui.height)
      }(ii) : Xi(ii) : Pi
    }

    function Yi(ii, ui, Ui, ei) {
      return {
        x: ii,
        y: ui,
        width: Ui,
        height: ei
      }
    }
    var di = function() {
        function ii(ii) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Yi(0, 0, 0, 0), this.target = ii
        }
        return ii.prototype.isActive = function() {
          var ii = zi(this.target);
          return this.contentRect_ = ii, ii.width !== this.broadcastWidth || ii.height !== this.broadcastHeight
        }, ii.prototype.broadcastRect = function() {
          var ii = this.contentRect_;
          return this.broadcastWidth = ii.width, this.broadcastHeight = ii.height, ii
        }, ii
      }(),
      si = function(ii, ui) {
        var Ui = function(ii) {
          var ui = ii.x,
            Ui = ii.y,
            ei = ii.width,
            Ri = ii.height,
            Wi = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            mi = Object.create(Wi.prototype);
          return vi(mi, {
            x: ui,
            y: Ui,
            width: ei,
            height: Ri,
            top: Ui,
            right: ui + ei,
            bottom: Ri + Ui,
            left: ui
          }), mi
        }(ui);
        vi(this, {
          target: ii,
          contentRect: Ui
        })
      },
      Oi = function() {
        function ii(ii, ui, Ui) {
          if (this.activeObservations_ = [], this.observations_ = new ei, "function" !== typeof ii) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ii, this.controller_ = ui, this.callbackCtx_ = Ui
        }
        return ii.prototype.observe = function(ii) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ii instanceof Si(ii).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ui = this.observations_;
            ui.has(ii) || (ui.set(ii, new di(ii)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ii.prototype.unobserve = function(ii) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ii instanceof Si(ii).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ui = this.observations_;
            ui.has(ii) && (ui.delete(ii), ui.size || this.controller_.removeObserver(this))
          }
        }, ii.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ii.prototype.gatherActive = function() {
          var ii = this;
          this.clearActive(), this.observations_.forEach((function(ui) {
            ui.isActive() && ii.activeObservations_.push(ui)
          }))
        }, ii.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ii = this.callbackCtx_,
              ui = this.activeObservations_.map((function(ii) {
                return new si(ii.target, ii.broadcastRect())
              }));
            this.callback_.call(ii, ui, ii), this.clearActive()
          }
        }, ii.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ii.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ii
      }(),
      ti = "undefined" !== typeof WeakMap ? new WeakMap : new ei,
      Ti = function ii(ui) {
        if (!(this instanceof ii)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Ui = Ii.getInstance(),
          ei = new Oi(ui, Ui, this);
        ti.set(this, ei)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ii) {
      Ti.prototype[ii] = function() {
        var ui;
        return (ui = ti.get(this))[ii].apply(ui, arguments)
      }
    }));
    const qi = "undefined" !== typeof Wi.ResizeObserver ? Wi.ResizeObserver : Ti
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);