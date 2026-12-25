export const id = 158;
export const ids = [158];
export const modules = {
  10686: (tt, rt, Bt) => {
    function kt(tt) {
      return kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, kt(tt)
    }
    Object.defineProperty(rt, "__esModule", {
      value: !0
    }), rt.default = void 0;
    var St = xt(Bt(1313)),
      Nt = function(tt, rt) {
        if (!rt && tt && tt.__esModule) return tt;
        if (null === tt || "object" !== kt(tt) && "function" !== typeof tt) return {
          default: tt
        };
        var Bt = dt(rt);
        if (Bt && Bt.has(tt)) return Bt.get(tt);
        var St = {},
          Nt = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var gt in tt)
          if ("default" !== gt && Object.prototype.hasOwnProperty.call(tt, gt)) {
            var Lt = Nt ? Object.getOwnPropertyDescriptor(tt, gt) : null;
            Lt && (Lt.get || Lt.set) ? Object.defineProperty(St, gt, Lt) : St[gt] = tt[gt]
          } St.default = tt, Bt && Bt.set(tt, St);
        return St
      }(Bt(69)),
      gt = xt(Bt(8271)),
      Lt = xt(Bt(10695)),
      Yt = Bt(10697),
      Dt = Bt(1338);

    function dt(tt) {
      if ("function" !== typeof WeakMap) return null;
      var rt = new WeakMap,
        Bt = new WeakMap;
      return (dt = function(tt) {
        return tt ? Bt : rt
      })(tt)
    }

    function xt(tt) {
      return tt && tt.__esModule ? tt : {
        default: tt
      }
    }

    function nt(tt, rt) {
      var Bt = "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
      if (!Bt) {
        if (Array.isArray(tt) || (Bt = function(tt, rt) {
            if (!tt) return;
            if ("string" === typeof tt) return Ut(tt, rt);
            var Bt = Object.prototype.toString.call(tt).slice(8, -1);
            "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
            if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
            if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Ut(tt, rt)
          }(tt)) || rt && tt && "number" === typeof tt.length) {
          Bt && (tt = Bt);
          var kt = 0,
            St = function() {};
          return {
            s: St,
            n: function() {
              return kt >= tt.length ? {
                done: !0
              } : {
                done: !1,
                value: tt[kt++]
              }
            },
            e: function(tt) {
              throw tt
            },
            f: St
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Nt, gt = !0,
        Lt = !1;
      return {
        s: function() {
          Bt = Bt.call(tt)
        },
        n: function() {
          var tt = Bt.next();
          return gt = tt.done, tt
        },
        e: function(tt) {
          Lt = !0, Nt = tt
        },
        f: function() {
          try {
            gt || null == Bt.return || Bt.return()
          } finally {
            if (Lt) throw Nt
          }
        }
      }
    }

    function Ut(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Mt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, kt.key, kt)
      }
    }

    function it(tt, rt) {
      return it = Object.setPrototypeOf || function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, it(tt, rt)
    }

    function Wt(tt) {
      var rt = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (tt) {
          return !1
        }
      }();
      return function() {
        var Bt, St = Kt(tt);
        if (rt) {
          var Nt = Kt(this).constructor;
          Bt = Reflect.construct(St, arguments, Nt)
        } else Bt = St.apply(this, arguments);
        return function(tt, rt) {
          if (rt && ("object" === kt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return ft(tt)
        }(this, Bt)
      }
    }

    function ft(tt) {
      if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return tt
    }

    function Kt(tt) {
      return Kt = Object.setPrototypeOf ? Object.getPrototypeOf : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Kt(tt)
    }

    function Zt(tt, rt, Bt) {
      return rt in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var Xt = {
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
      Qt = function(tt) {
        ! function(tt, rt) {
          if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(tt, "prototype", {
            value: Object.create(rt && rt.prototype, {
              constructor: {
                value: tt,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), rt && it(tt, rt)
        }(gt, tt);
        var rt, Bt, kt, Nt = Wt(gt);

        function gt(tt, rt) {
          var Bt;
          return function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, gt), Zt(ft(Bt = Nt.call(this, tt, rt)), "handleFormat", (function(tt) {
            var rt = Bt.props.format;
            return rt ? rt(tt) : tt
          })), Zt(ft(Bt), "handleUpdate", (function() {
            if (Bt.slider) {
              var tt = Bt.props.orientation,
                rt = (0, Yt.capitalize)(Xt.orientation[tt].dimension),
                kt = Bt.slider["offset".concat(rt)],
                St = Bt.handle["offset".concat(rt)];
              Bt.setState({
                limit: kt - St,
                grab: St / 2
              })
            }
          })), Zt(ft(Bt), "handleStart", (function(tt) {
            var rt = Bt.props.onChangeStart;
            document.addEventListener("mousemove", Bt.handleDrag), document.addEventListener("mouseup", Bt.handleEnd), Bt.setState({
              active: !0
            }, (function() {
              rt && rt(tt)
            }))
          })), Zt(ft(Bt), "handleDrag", (function(tt) {
            tt.stopPropagation();
            var rt = Bt.props.onChange,
              kt = tt.target,
              St = kt.className,
              Nt = kt.classList,
              gt = kt.dataset;
            if (rt && "rangeslider__labels" !== St) {
              var Lt = Bt.position(tt);
              Nt && Nt.contains("rangeslider__label-item") && gt.value && (Lt = parseFloat(gt.value)), rt && rt(Lt, tt)
            }
          })), Zt(ft(Bt), "handleEnd", (function(tt) {
            var rt = Bt.props.onChangeComplete;
            Bt.setState({
              active: !1
            }, (function() {
              rt && rt(tt)
            })), document.removeEventListener("mousemove", Bt.handleDrag), document.removeEventListener("mouseup", Bt.handleEnd)
          })), Zt(ft(Bt), "handleKeyDown", (function(tt) {
            tt.preventDefault();
            var rt, kt = tt.keyCode,
              St = Bt.props,
              Nt = St.value,
              gt = St.min,
              Lt = St.max,
              Yt = St.step,
              Dt = St.onChange;
            switch (kt) {
              case 38:
              case 39:
                rt = Nt + Yt > Lt ? Lt : Nt + Yt, Dt && Dt(rt, tt);
                break;
              case 37:
              case 40:
                rt = Nt - Yt < gt ? gt : Nt - Yt, Dt && Dt(rt, tt)
            }
          })), Zt(ft(Bt), "getPositionFromValue", (function(tt) {
            var rt = Bt.state.limit,
              kt = Bt.props,
              St = kt.min,
              Nt = (tt - St) / (kt.max - St);
            return Math.round(Nt * rt)
          })), Zt(ft(Bt), "getValueFromPosition", (function(tt) {
            var rt = Bt.state.limit,
              kt = Bt.props,
              St = kt.orientation,
              Nt = kt.min,
              gt = kt.max,
              Lt = kt.step,
              Dt = (0, Yt.clamp)(tt, 0, rt) / (rt || 1),
              dt = Lt * Math.round(Dt * (gt - Nt) / Lt),
              xt = "horizontal" === St ? dt + Nt : gt - dt;
            return (0, Yt.clamp)(xt, Nt, gt)
          })), Zt(ft(Bt), "position", (function(tt) {
            var rt = Bt.state.grab,
              kt = Bt.props,
              St = kt.orientation,
              Nt = kt.reverse,
              gt = Bt.slider,
              Lt = Xt.orientation[St].coordinate,
              Dt = Nt ? Xt.orientation[St].reverseDirection : Xt.orientation[St].direction,
              dt = "client".concat((0, Yt.capitalize)(Lt)),
              xt = tt.touches ? tt.touches[0][dt] : tt[dt],
              nt = gt.getBoundingClientRect()[Dt],
              Ut = Nt ? nt - xt - rt : xt - nt - rt;
            return Bt.getValueFromPosition(Ut)
          })), Zt(ft(Bt), "coordinates", (function(tt) {
            var rt = Bt.state,
              kt = rt.limit,
              St = rt.grab,
              Nt = Bt.props.orientation,
              gt = Bt.getValueFromPosition(tt),
              Lt = Bt.getPositionFromValue(gt),
              Yt = "horizontal" === Nt ? Lt + St : Lt;
            return {
              fill: "horizontal" === Nt ? Yt : kt - Yt,
              handle: Yt,
              label: Yt
            }
          })), Zt(ft(Bt), "renderLabels", (function(tt) {
            return (0, Dt.jsx)("ul", {
              ref: function(tt) {
                Bt.labels = tt
              },
              className: (0, St.default)("rangeslider__labels"),
              children: tt
            })
          })), Bt.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Bt
        }
        return rt = gt, (Bt = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Lt.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var tt = this,
              rt = this.props,
              Bt = rt.value,
              kt = rt.orientation,
              Nt = rt.className,
              gt = rt.tooltip,
              Lt = rt.reverse,
              Yt = rt.labels,
              dt = rt.min,
              xt = rt.max,
              Ut = rt.handleLabel,
              Mt = this.state.active,
              it = Xt.orientation[kt].dimension,
              Wt = Lt ? Xt.orientation[kt].reverseDirection : Xt.orientation[kt].direction,
              ft = this.getPositionFromValue(Bt),
              Kt = this.coordinates(ft),
              Qt = Zt({}, it, "".concat(Kt.fill, "px")),
              wt = Zt({}, Wt, "".concat(Kt.handle, "px")),
              ht = gt && Mt,
              Ot = [],
              jt = Object.keys(Yt);
            if (jt.length > 0) {
              var Pt, ct = nt(jt = jt.sort((function(tt, rt) {
                return Lt ? tt - rt : rt - tt
              })));
              try {
                for (ct.s(); !(Pt = ct.n()).done;) {
                  var bt = Pt.value,
                    mt = this.getPositionFromValue(bt),
                    yt = this.coordinates(mt),
                    Ft = Zt({}, Wt, "".concat(yt.label, "px"));
                  Ot.push((0, Dt.jsx)("li", {
                    className: (0, St.default)("rangeslider__label-item"),
                    "data-value": bt,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Ft,
                    children: this.props.labels[bt]
                  }, bt))
                }
              } catch (pt) {
                ct.e(pt)
              } finally {
                ct.f()
              }
            }
            return (0, Dt.jsxs)("div", {
              ref: function(rt) {
                tt.slider = rt
              },
              className: (0, St.default)("rangeslider", "rangeslider-".concat(kt), {
                "rangeslider-reverse": Lt
              }, Nt),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": dt,
              "aria-valuemax": xt,
              "aria-valuenow": Bt,
              "aria-orientation": kt,
              children: [(0, Dt.jsx)("div", {
                className: "rangeslider__fill",
                style: Qt
              }), (0, Dt.jsxs)("div", {
                ref: function(rt) {
                  tt.handle = rt
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: wt,
                tabIndex: 0,
                children: [ht && (0, Dt.jsx)("div", {
                  ref: function(rt) {
                    tt.tooltip = rt
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Dt.jsx)("span", {
                    children: this.handleFormat(Bt)
                  })
                }), (0, Dt.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Ut
                })]
              }), Yt && this.renderLabels(Ot)]
            })
          }
        }]) && Mt(rt.prototype, Bt), kt && Mt(rt, kt), Object.defineProperty(rt, "prototype", {
          writable: !1
        }), gt
      }(Nt.Component);
    Zt(Qt, "propTypes", {
      min: gt.default.number,
      max: gt.default.number,
      step: gt.default.number,
      value: gt.default.number,
      orientation: gt.default.string,
      tooltip: gt.default.bool,
      reverse: gt.default.bool,
      labels: gt.default.object,
      handleLabel: gt.default.string,
      format: gt.default.func,
      onChangeStart: gt.default.func,
      onChange: gt.default.func,
      onChangeComplete: gt.default.func
    }), Zt(Qt, "defaultProps", {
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
    var wt = Qt;
    rt.default = wt
  },
  10683: (tt, rt, Bt) => {
    var kt;
    rt.b = void 0;
    var St = ((kt = Bt(10686)) && kt.__esModule ? kt : {
      default: kt
    }).default;
    rt.b = St
  },
  10697: (tt, rt) => {
    Object.defineProperty(rt, "__esModule", {
      value: !0
    }), rt.capitalize = function(tt) {
      return tt.charAt(0).toUpperCase() + tt.substr(1)
    }, rt.clamp = function(tt, rt, Bt) {
      return Math.min(Math.max(tt, rt), Bt)
    }
  },
  8279: (tt, rt, Bt) => {
    var kt = Bt(8287);

    function St() {}

    function Nt() {}
    Nt.resetWarningCache = St, tt.exports = function() {
      function tt(tt, rt, Bt, St, Nt, gt) {
        if (gt !== kt) {
          var Lt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Lt.name = "Invariant Violation", Lt
        }
      }

      function rt() {
        return tt
      }
      tt.isRequired = tt;
      var Bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: rt,
        element: tt,
        elementType: tt,
        instanceOf: rt,
        node: tt,
        objectOf: rt,
        oneOf: rt,
        oneOfType: rt,
        shape: rt,
        exact: rt,
        checkPropTypes: Nt,
        resetWarningCache: St
      };
      return Bt.PropTypes = Bt, Bt
    }
  },
  8271: (tt, rt, Bt) => {
    tt.exports = Bt(8279)()
  },
  8287: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10695: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Ot
    });
    var kt = function() {
        if ("undefined" !== typeof Map) return Map;

        function tt(tt, rt) {
          var Bt = -1;
          return tt.some((function(tt, kt) {
            return tt[0] === rt && (Bt = kt, !0)
          })), Bt
        }
        return function() {
          function rt() {
            this.__entries__ = []
          }
          return Object.defineProperty(rt.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), rt.prototype.get = function(rt) {
            var Bt = tt(this.__entries__, rt),
              kt = this.__entries__[Bt];
            return kt && kt[1]
          }, rt.prototype.set = function(rt, Bt) {
            var kt = tt(this.__entries__, rt);
            ~kt ? this.__entries__[kt][1] = Bt : this.__entries__.push([rt, Bt])
          }, rt.prototype.delete = function(rt) {
            var Bt = this.__entries__,
              kt = tt(Bt, rt);
            ~kt && Bt.splice(kt, 1)
          }, rt.prototype.has = function(rt) {
            return !!~tt(this.__entries__, rt)
          }, rt.prototype.clear = function() {
            this.__entries__.splice(0)
          }, rt.prototype.forEach = function(tt, rt) {
            void 0 === rt && (rt = null);
            for (var Bt = 0, kt = this.__entries__; Bt < kt.length; Bt++) {
              var St = kt[Bt];
              tt.call(rt, St[1], St[0])
            }
          }, rt
        }()
      }(),
      St = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Nt = "undefined" !== typeof Bt.g && Bt.g.Math === Math ? Bt.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      gt = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Nt) : function(tt) {
        return setTimeout((function() {
          return tt(Date.now())
        }), 1e3 / 60)
      };
    var Lt = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Yt = "undefined" !== typeof MutationObserver,
      Dt = function() {
        function tt() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(tt, rt) {
            var Bt = !1,
              kt = !1,
              St = 0;

            function Nt() {
              Bt && (Bt = !1, tt()), kt && Yt()
            }

            function Lt() {
              gt(Nt)
            }

            function Yt() {
              var tt = Date.now();
              if (Bt) {
                if (tt - St < 2) return;
                kt = !0
              } else Bt = !0, kt = !1, setTimeout(Lt, rt);
              St = tt
            }
            return Yt
          }(this.refresh.bind(this), 20)
        }
        return tt.prototype.addObserver = function(tt) {
          ~this.observers_.indexOf(tt) || this.observers_.push(tt), this.connected_ || this.connect_()
        }, tt.prototype.removeObserver = function(tt) {
          var rt = this.observers_,
            Bt = rt.indexOf(tt);
          ~Bt && rt.splice(Bt, 1), !rt.length && this.connected_ && this.disconnect_()
        }, tt.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, tt.prototype.updateObservers_ = function() {
          var tt = this.observers_.filter((function(tt) {
            return tt.gatherActive(), tt.hasActive()
          }));
          return tt.forEach((function(tt) {
            return tt.broadcastActive()
          })), tt.length > 0
        }, tt.prototype.connect_ = function() {
          St && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Yt ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, tt.prototype.disconnect_ = function() {
          St && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, tt.prototype.onTransitionEnd_ = function(tt) {
          var rt = tt.propertyName,
            Bt = void 0 === rt ? "" : rt;
          Lt.some((function(tt) {
            return !!~Bt.indexOf(tt)
          })) && this.refresh()
        }, tt.getInstance = function() {
          return this.instance_ || (this.instance_ = new tt), this.instance_
        }, tt.instance_ = null, tt
      }(),
      dt = function(tt, rt) {
        for (var Bt = 0, kt = Object.keys(rt); Bt < kt.length; Bt++) {
          var St = kt[Bt];
          Object.defineProperty(tt, St, {
            value: rt[St],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return tt
      },
      xt = function(tt) {
        return tt && tt.ownerDocument && tt.ownerDocument.defaultView || Nt
      },
      nt = Kt(0, 0, 0, 0);

    function Ut(tt) {
      return parseFloat(tt) || 0
    }

    function Mt(tt) {
      for (var rt = [], Bt = 1; Bt < arguments.length; Bt++) rt[Bt - 1] = arguments[Bt];
      return rt.reduce((function(rt, Bt) {
        return rt + Ut(tt["border-" + Bt + "-width"])
      }), 0)
    }

    function it(tt) {
      var rt = tt.clientWidth,
        Bt = tt.clientHeight;
      if (!rt && !Bt) return nt;
      var kt = xt(tt).getComputedStyle(tt),
        St = function(tt) {
          for (var rt = {}, Bt = 0, kt = ["top", "right", "bottom", "left"]; Bt < kt.length; Bt++) {
            var St = kt[Bt],
              Nt = tt["padding-" + St];
            rt[St] = Ut(Nt)
          }
          return rt
        }(kt),
        Nt = St.left + St.right,
        gt = St.top + St.bottom,
        Lt = Ut(kt.width),
        Yt = Ut(kt.height);
      if ("border-box" === kt.boxSizing && (Math.round(Lt + Nt) !== rt && (Lt -= Mt(kt, "left", "right") + Nt), Math.round(Yt + gt) !== Bt && (Yt -= Mt(kt, "top", "bottom") + gt)), ! function(tt) {
          return tt === xt(tt).document.documentElement
        }(tt)) {
        var Dt = Math.round(Lt + Nt) - rt,
          dt = Math.round(Yt + gt) - Bt;
        1 !== Math.abs(Dt) && (Lt -= Dt), 1 !== Math.abs(dt) && (Yt -= dt)
      }
      return Kt(St.left, St.top, Lt, Yt)
    }
    var Wt = "undefined" !== typeof SVGGraphicsElement ? function(tt) {
      return tt instanceof xt(tt).SVGGraphicsElement
    } : function(tt) {
      return tt instanceof xt(tt).SVGElement && "function" === typeof tt.getBBox
    };

    function ft(tt) {
      return St ? Wt(tt) ? function(tt) {
        var rt = tt.getBBox();
        return Kt(0, 0, rt.width, rt.height)
      }(tt) : it(tt) : nt
    }

    function Kt(tt, rt, Bt, kt) {
      return {
        x: tt,
        y: rt,
        width: Bt,
        height: kt
      }
    }
    var Zt = function() {
        function tt(tt) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Kt(0, 0, 0, 0), this.target = tt
        }
        return tt.prototype.isActive = function() {
          var tt = ft(this.target);
          return this.contentRect_ = tt, tt.width !== this.broadcastWidth || tt.height !== this.broadcastHeight
        }, tt.prototype.broadcastRect = function() {
          var tt = this.contentRect_;
          return this.broadcastWidth = tt.width, this.broadcastHeight = tt.height, tt
        }, tt
      }(),
      Xt = function(tt, rt) {
        var Bt = function(tt) {
          var rt = tt.x,
            Bt = tt.y,
            kt = tt.width,
            St = tt.height,
            Nt = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            gt = Object.create(Nt.prototype);
          return dt(gt, {
            x: rt,
            y: Bt,
            width: kt,
            height: St,
            top: Bt,
            right: rt + kt,
            bottom: St + Bt,
            left: rt
          }), gt
        }(rt);
        dt(this, {
          target: tt,
          contentRect: Bt
        })
      },
      Qt = function() {
        function tt(tt, rt, Bt) {
          if (this.activeObservations_ = [], this.observations_ = new kt, "function" !== typeof tt) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = tt, this.controller_ = rt, this.callbackCtx_ = Bt
        }
        return tt.prototype.observe = function(tt) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(tt instanceof xt(tt).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var rt = this.observations_;
            rt.has(tt) || (rt.set(tt, new Zt(tt)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, tt.prototype.unobserve = function(tt) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(tt instanceof xt(tt).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var rt = this.observations_;
            rt.has(tt) && (rt.delete(tt), rt.size || this.controller_.removeObserver(this))
          }
        }, tt.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, tt.prototype.gatherActive = function() {
          var tt = this;
          this.clearActive(), this.observations_.forEach((function(rt) {
            rt.isActive() && tt.activeObservations_.push(rt)
          }))
        }, tt.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var tt = this.callbackCtx_,
              rt = this.activeObservations_.map((function(tt) {
                return new Xt(tt.target, tt.broadcastRect())
              }));
            this.callback_.call(tt, rt, tt), this.clearActive()
          }
        }, tt.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, tt.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, tt
      }(),
      wt = "undefined" !== typeof WeakMap ? new WeakMap : new kt,
      ht = function tt(rt) {
        if (!(this instanceof tt)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Bt = Dt.getInstance(),
          kt = new Qt(rt, Bt, this);
        wt.set(this, kt)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(tt) {
      ht.prototype[tt] = function() {
        var rt;
        return (rt = wt.get(this))[tt].apply(rt, arguments)
      }
    }));
    const Ot = "undefined" !== typeof Nt.ResizeObserver ? Nt.ResizeObserver : ht
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);