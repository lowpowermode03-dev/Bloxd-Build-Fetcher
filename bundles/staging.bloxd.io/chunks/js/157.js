export const id = 157;
export const ids = [157];
export const modules = {
  10941: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return aZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
        return typeof ZZ
      } : function(ZZ) {
        return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
      }, aZ(ZZ)
    }
    Object.defineProperty(fZ, "__esModule", {
      value: !0
    }), fZ.default = void 0;
    var sZ = IZ(QZ(1360)),
      GZ = function(ZZ, fZ) {
        if (!fZ && ZZ && ZZ.__esModule) return ZZ;
        if (null === ZZ || "object" !== aZ(ZZ) && "function" !== typeof ZZ) return {
          default: ZZ
        };
        var QZ = gZ(fZ);
        if (QZ && QZ.has(ZZ)) return QZ.get(ZZ);
        var sZ = {},
          GZ = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var pZ in ZZ)
          if ("default" !== pZ && Object.prototype.hasOwnProperty.call(ZZ, pZ)) {
            var yZ = GZ ? Object.getOwnPropertyDescriptor(ZZ, pZ) : null;
            yZ && (yZ.get || yZ.set) ? Object.defineProperty(sZ, pZ, yZ) : sZ[pZ] = ZZ[pZ]
          } sZ.default = ZZ, QZ && QZ.set(ZZ, sZ);
        return sZ
      }(QZ(74)),
      pZ = IZ(QZ(8558)),
      yZ = IZ(QZ(10948)),
      rZ = QZ(10955),
      NZ = QZ(1395);

    function gZ(ZZ) {
      if ("function" !== typeof WeakMap) return null;
      var fZ = new WeakMap,
        QZ = new WeakMap;
      return (gZ = function(ZZ) {
        return ZZ ? QZ : fZ
      })(ZZ)
    }

    function IZ(ZZ) {
      return ZZ && ZZ.__esModule ? ZZ : {
        default: ZZ
      }
    }

    function CZ(ZZ, fZ) {
      var QZ = "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
      if (!QZ) {
        if (Array.isArray(ZZ) || (QZ = function(ZZ, fZ) {
            if (!ZZ) return;
            if ("string" === typeof ZZ) return KZ(ZZ, fZ);
            var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
            "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name);
            if ("Map" === QZ || "Set" === QZ) return Array.from(ZZ);
            if ("Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ)) return KZ(ZZ, fZ)
          }(ZZ)) || fZ && ZZ && "number" === typeof ZZ.length) {
          QZ && (ZZ = QZ);
          var aZ = 0,
            sZ = function() {};
          return {
            s: sZ,
            n: function() {
              return aZ >= ZZ.length ? {
                done: !0
              } : {
                done: !1,
                value: ZZ[aZ++]
              }
            },
            e: function(ZZ) {
              throw ZZ
            },
            f: sZ
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var GZ, pZ = !0,
        yZ = !1;
      return {
        s: function() {
          QZ = QZ.call(ZZ)
        },
        n: function() {
          var ZZ = QZ.next();
          return pZ = ZZ.done, ZZ
        },
        e: function(ZZ) {
          yZ = !0, GZ = ZZ
        },
        f: function() {
          try {
            pZ || null == QZ.return || QZ.return()
          } finally {
            if (yZ) throw GZ
          }
        }
      }
    }

    function KZ(ZZ, fZ) {
      (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
      for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
      return aZ
    }

    function vZ(ZZ, fZ) {
      for (var QZ = 0; QZ < fZ.length; QZ++) {
        var aZ = fZ[QZ];
        aZ.enumerable = aZ.enumerable || !1, aZ.configurable = !0, "value" in aZ && (aZ.writable = !0), Object.defineProperty(ZZ, aZ.key, aZ)
      }
    }

    function uZ(ZZ, fZ) {
      return uZ = Object.setPrototypeOf || function(ZZ, fZ) {
        return ZZ.__proto__ = fZ, ZZ
      }, uZ(ZZ, fZ)
    }

    function qZ(ZZ) {
      var fZ = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ZZ) {
          return !1
        }
      }();
      return function() {
        var QZ, sZ = hZ(ZZ);
        if (fZ) {
          var GZ = hZ(this).constructor;
          QZ = Reflect.construct(sZ, arguments, GZ)
        } else QZ = sZ.apply(this, arguments);
        return function(ZZ, fZ) {
          if (fZ && ("object" === aZ(fZ) || "function" === typeof fZ)) return fZ;
          if (void 0 !== fZ) throw new TypeError("Derived constructors may only return object or undefined");
          return zZ(ZZ)
        }(this, QZ)
      }
    }

    function zZ(ZZ) {
      if (void 0 === ZZ) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ZZ
    }

    function hZ(ZZ) {
      return hZ = Object.setPrototypeOf ? Object.getPrototypeOf : function(ZZ) {
        return ZZ.__proto__ || Object.getPrototypeOf(ZZ)
      }, hZ(ZZ)
    }

    function oZ(ZZ, fZ, QZ) {
      return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }
    var nZ = {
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
      JZ = function(ZZ) {
        ! function(ZZ, fZ) {
          if ("function" !== typeof fZ && null !== fZ) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ZZ, "prototype", {
            value: Object.create(fZ && fZ.prototype, {
              constructor: {
                value: ZZ,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), fZ && uZ(ZZ, fZ)
        }(pZ, ZZ);
        var fZ, QZ, aZ, GZ = qZ(pZ);

        function pZ(ZZ, fZ) {
          var QZ;
          return function(ZZ, fZ) {
            if (!(ZZ instanceof fZ)) throw new TypeError("Cannot call a class as a function")
          }(this, pZ), oZ(zZ(QZ = GZ.call(this, ZZ, fZ)), "handleFormat", (function(ZZ) {
            var fZ = QZ.props.format;
            return fZ ? fZ(ZZ) : ZZ
          })), oZ(zZ(QZ), "handleUpdate", (function() {
            if (QZ.slider) {
              var ZZ = QZ.props.orientation,
                fZ = (0, rZ.capitalize)(nZ.orientation[ZZ].dimension),
                aZ = QZ.slider["offset".concat(fZ)],
                sZ = QZ.handle["offset".concat(fZ)];
              QZ.setState({
                limit: aZ - sZ,
                grab: sZ / 2
              })
            }
          })), oZ(zZ(QZ), "handleStart", (function(ZZ) {
            var fZ = QZ.props.onChangeStart;
            document.addEventListener("mousemove", QZ.handleDrag), document.addEventListener("mouseup", QZ.handleEnd), QZ.setState({
              active: !0
            }, (function() {
              fZ && fZ(ZZ)
            }))
          })), oZ(zZ(QZ), "handleDrag", (function(ZZ) {
            ZZ.stopPropagation();
            var fZ = QZ.props.onChange,
              aZ = ZZ.target,
              sZ = aZ.className,
              GZ = aZ.classList,
              pZ = aZ.dataset;
            if (fZ && "rangeslider__labels" !== sZ) {
              var yZ = QZ.position(ZZ);
              GZ && GZ.contains("rangeslider__label-item") && pZ.value && (yZ = parseFloat(pZ.value)), fZ && fZ(yZ, ZZ)
            }
          })), oZ(zZ(QZ), "handleEnd", (function(ZZ) {
            var fZ = QZ.props.onChangeComplete;
            QZ.setState({
              active: !1
            }, (function() {
              fZ && fZ(ZZ)
            })), document.removeEventListener("mousemove", QZ.handleDrag), document.removeEventListener("mouseup", QZ.handleEnd)
          })), oZ(zZ(QZ), "handleKeyDown", (function(ZZ) {
            ZZ.preventDefault();
            var fZ, aZ = ZZ.keyCode,
              sZ = QZ.props,
              GZ = sZ.value,
              pZ = sZ.min,
              yZ = sZ.max,
              rZ = sZ.step,
              NZ = sZ.onChange;
            switch (aZ) {
              case 38:
              case 39:
                fZ = GZ + rZ > yZ ? yZ : GZ + rZ, NZ && NZ(fZ, ZZ);
                break;
              case 37:
              case 40:
                fZ = GZ - rZ < pZ ? pZ : GZ - rZ, NZ && NZ(fZ, ZZ)
            }
          })), oZ(zZ(QZ), "getPositionFromValue", (function(ZZ) {
            var fZ = QZ.state.limit,
              aZ = QZ.props,
              sZ = aZ.min,
              GZ = (ZZ - sZ) / (aZ.max - sZ);
            return Math.round(GZ * fZ)
          })), oZ(zZ(QZ), "getValueFromPosition", (function(ZZ) {
            var fZ = QZ.state.limit,
              aZ = QZ.props,
              sZ = aZ.orientation,
              GZ = aZ.min,
              pZ = aZ.max,
              yZ = aZ.step,
              NZ = (0, rZ.clamp)(ZZ, 0, fZ) / (fZ || 1),
              gZ = yZ * Math.round(NZ * (pZ - GZ) / yZ),
              IZ = "horizontal" === sZ ? gZ + GZ : pZ - gZ;
            return (0, rZ.clamp)(IZ, GZ, pZ)
          })), oZ(zZ(QZ), "position", (function(ZZ) {
            var fZ = QZ.state.grab,
              aZ = QZ.props,
              sZ = aZ.orientation,
              GZ = aZ.reverse,
              pZ = QZ.slider,
              yZ = nZ.orientation[sZ].coordinate,
              NZ = GZ ? nZ.orientation[sZ].reverseDirection : nZ.orientation[sZ].direction,
              gZ = "client".concat((0, rZ.capitalize)(yZ)),
              IZ = ZZ.touches ? ZZ.touches[0][gZ] : ZZ[gZ],
              CZ = pZ.getBoundingClientRect()[NZ],
              KZ = GZ ? CZ - IZ - fZ : IZ - CZ - fZ;
            return QZ.getValueFromPosition(KZ)
          })), oZ(zZ(QZ), "coordinates", (function(ZZ) {
            var fZ = QZ.state,
              aZ = fZ.limit,
              sZ = fZ.grab,
              GZ = QZ.props.orientation,
              pZ = QZ.getValueFromPosition(ZZ),
              yZ = QZ.getPositionFromValue(pZ),
              rZ = "horizontal" === GZ ? yZ + sZ : yZ;
            return {
              fill: "horizontal" === GZ ? rZ : aZ - rZ,
              handle: rZ,
              label: rZ
            }
          })), oZ(zZ(QZ), "renderLabels", (function(ZZ) {
            return (0, NZ.jsx)("ul", {
              ref: function(ZZ) {
                QZ.labels = ZZ
              },
              className: (0, sZ.default)("rangeslider__labels"),
              children: ZZ
            })
          })), QZ.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, QZ
        }
        return fZ = pZ, (QZ = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new yZ.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ZZ = this,
              fZ = this.props,
              QZ = fZ.value,
              aZ = fZ.orientation,
              GZ = fZ.className,
              pZ = fZ.tooltip,
              yZ = fZ.reverse,
              rZ = fZ.labels,
              gZ = fZ.min,
              IZ = fZ.max,
              KZ = fZ.handleLabel,
              vZ = this.state.active,
              uZ = nZ.orientation[aZ].dimension,
              qZ = yZ ? nZ.orientation[aZ].reverseDirection : nZ.orientation[aZ].direction,
              zZ = this.getPositionFromValue(QZ),
              hZ = this.coordinates(zZ),
              JZ = oZ({}, uZ, "".concat(hZ.fill, "px")),
              cZ = oZ({}, qZ, "".concat(hZ.handle, "px")),
              bZ = pZ && vZ,
              AZ = [],
              WZ = Object.keys(rZ);
            if (WZ.length > 0) {
              var SZ, LZ = CZ(WZ = WZ.sort((function(ZZ, fZ) {
                return yZ ? ZZ - fZ : fZ - ZZ
              })));
              try {
                for (LZ.s(); !(SZ = LZ.n()).done;) {
                  var eZ = SZ.value,
                    MZ = this.getPositionFromValue(eZ),
                    XZ = this.coordinates(MZ),
                    dZ = oZ({}, qZ, "".concat(XZ.label, "px"));
                  AZ.push((0, NZ.jsx)("li", {
                    className: (0, sZ.default)("rangeslider__label-item"),
                    "data-value": eZ,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: dZ,
                    children: this.props.labels[eZ]
                  }, eZ))
                }
              } catch (EZ) {
                LZ.e(EZ)
              } finally {
                LZ.f()
              }
            }
            return (0, NZ.jsxs)("div", {
              ref: function(fZ) {
                ZZ.slider = fZ
              },
              className: (0, sZ.default)("rangeslider", "rangeslider-".concat(aZ), {
                "rangeslider-reverse": yZ
              }, GZ),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": gZ,
              "aria-valuemax": IZ,
              "aria-valuenow": QZ,
              "aria-orientation": aZ,
              children: [(0, NZ.jsx)("div", {
                className: "rangeslider__fill",
                style: JZ
              }), (0, NZ.jsxs)("div", {
                ref: function(fZ) {
                  ZZ.handle = fZ
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: cZ,
                tabIndex: 0,
                children: [bZ && (0, NZ.jsx)("div", {
                  ref: function(fZ) {
                    ZZ.tooltip = fZ
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, NZ.jsx)("span", {
                    children: this.handleFormat(QZ)
                  })
                }), (0, NZ.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: KZ
                })]
              }), rZ && this.renderLabels(AZ)]
            })
          }
        }]) && vZ(fZ.prototype, QZ), aZ && vZ(fZ, aZ), Object.defineProperty(fZ, "prototype", {
          writable: !1
        }), pZ
      }(GZ.Component);
    oZ(JZ, "propTypes", {
      min: pZ.default.number,
      max: pZ.default.number,
      step: pZ.default.number,
      value: pZ.default.number,
      orientation: pZ.default.string,
      tooltip: pZ.default.bool,
      reverse: pZ.default.bool,
      labels: pZ.default.object,
      handleLabel: pZ.default.string,
      format: pZ.default.func,
      onChangeStart: pZ.default.func,
      onChange: pZ.default.func,
      onChangeComplete: pZ.default.func
    }), oZ(JZ, "defaultProps", {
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
    var cZ = JZ;
    fZ.default = cZ
  },
  10935: (ZZ, fZ, QZ) => {
    var aZ;
    fZ.d = void 0;
    var sZ = ((aZ = QZ(10941)) && aZ.__esModule ? aZ : {
      default: aZ
    }).default;
    fZ.d = sZ
  },
  10955: (ZZ, fZ) => {
    Object.defineProperty(fZ, "__esModule", {
      value: !0
    }), fZ.capitalize = function(ZZ) {
      return ZZ.charAt(0).toUpperCase() + ZZ.substr(1)
    }, fZ.clamp = function(ZZ, fZ, QZ) {
      return Math.min(Math.max(ZZ, fZ), QZ)
    }
  },
  8564: (ZZ, fZ, QZ) => {
    var aZ = QZ(8567);

    function sZ() {}

    function GZ() {}
    GZ.resetWarningCache = sZ, ZZ.exports = function() {
      function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
        if (pZ !== aZ) {
          var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yZ.name = "Invariant Violation", yZ
        }
      }

      function fZ() {
        return ZZ
      }
      ZZ.isRequired = ZZ;
      var QZ = {
        array: ZZ,
        bigint: ZZ,
        bool: ZZ,
        func: ZZ,
        number: ZZ,
        object: ZZ,
        string: ZZ,
        symbol: ZZ,
        any: ZZ,
        arrayOf: fZ,
        element: ZZ,
        elementType: ZZ,
        instanceOf: fZ,
        node: ZZ,
        objectOf: fZ,
        oneOf: fZ,
        oneOfType: fZ,
        shape: fZ,
        exact: fZ,
        checkPropTypes: GZ,
        resetWarningCache: sZ
      };
      return QZ.PropTypes = QZ, QZ
    }
  },
  8558: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ(8564)()
  },
  8567: ZZ => {
    ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10948: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => AZ
    });
    var aZ = function() {
        if ("undefined" !== typeof Map) return Map;

        function ZZ(ZZ, fZ) {
          var QZ = -1;
          return ZZ.some((function(ZZ, aZ) {
            return ZZ[0] === fZ && (QZ = aZ, !0)
          })), QZ
        }
        return function() {
          function fZ() {
            this.__entries__ = []
          }
          return Object.defineProperty(fZ.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), fZ.prototype.get = function(fZ) {
            var QZ = ZZ(this.__entries__, fZ),
              aZ = this.__entries__[QZ];
            return aZ && aZ[1]
          }, fZ.prototype.set = function(fZ, QZ) {
            var aZ = ZZ(this.__entries__, fZ);
            ~aZ ? this.__entries__[aZ][1] = QZ : this.__entries__.push([fZ, QZ])
          }, fZ.prototype.delete = function(fZ) {
            var QZ = this.__entries__,
              aZ = ZZ(QZ, fZ);
            ~aZ && QZ.splice(aZ, 1)
          }, fZ.prototype.has = function(fZ) {
            return !!~ZZ(this.__entries__, fZ)
          }, fZ.prototype.clear = function() {
            this.__entries__.splice(0)
          }, fZ.prototype.forEach = function(ZZ, fZ) {
            void 0 === fZ && (fZ = null);
            for (var QZ = 0, aZ = this.__entries__; QZ < aZ.length; QZ++) {
              var sZ = aZ[QZ];
              ZZ.call(fZ, sZ[1], sZ[0])
            }
          }, fZ
        }()
      }(),
      sZ = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      GZ = "undefined" !== typeof QZ.g && QZ.g.Math === Math ? QZ.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      pZ = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(GZ) : function(ZZ) {
        return setTimeout((function() {
          return ZZ(Date.now())
        }), 1e3 / 60)
      };
    var yZ = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      rZ = "undefined" !== typeof MutationObserver,
      NZ = function() {
        function ZZ() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ZZ, fZ) {
            var QZ = !1,
              aZ = !1,
              sZ = 0;

            function GZ() {
              QZ && (QZ = !1, ZZ()), aZ && rZ()
            }

            function yZ() {
              pZ(GZ)
            }

            function rZ() {
              var ZZ = Date.now();
              if (QZ) {
                if (ZZ - sZ < 2) return;
                aZ = !0
              } else QZ = !0, aZ = !1, setTimeout(yZ, fZ);
              sZ = ZZ
            }
            return rZ
          }(this.refresh.bind(this), 20)
        }
        return ZZ.prototype.addObserver = function(ZZ) {
          ~this.observers_.indexOf(ZZ) || this.observers_.push(ZZ), this.connected_ || this.connect_()
        }, ZZ.prototype.removeObserver = function(ZZ) {
          var fZ = this.observers_,
            QZ = fZ.indexOf(ZZ);
          ~QZ && fZ.splice(QZ, 1), !fZ.length && this.connected_ && this.disconnect_()
        }, ZZ.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ZZ.prototype.updateObservers_ = function() {
          var ZZ = this.observers_.filter((function(ZZ) {
            return ZZ.gatherActive(), ZZ.hasActive()
          }));
          return ZZ.forEach((function(ZZ) {
            return ZZ.broadcastActive()
          })), ZZ.length > 0
        }, ZZ.prototype.connect_ = function() {
          sZ && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), rZ ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ZZ.prototype.disconnect_ = function() {
          sZ && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ZZ.prototype.onTransitionEnd_ = function(ZZ) {
          var fZ = ZZ.propertyName,
            QZ = void 0 === fZ ? "" : fZ;
          yZ.some((function(ZZ) {
            return !!~QZ.indexOf(ZZ)
          })) && this.refresh()
        }, ZZ.getInstance = function() {
          return this.instance_ || (this.instance_ = new ZZ), this.instance_
        }, ZZ.instance_ = null, ZZ
      }(),
      gZ = function(ZZ, fZ) {
        for (var QZ = 0, aZ = Object.keys(fZ); QZ < aZ.length; QZ++) {
          var sZ = aZ[QZ];
          Object.defineProperty(ZZ, sZ, {
            value: fZ[sZ],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ZZ
      },
      IZ = function(ZZ) {
        return ZZ && ZZ.ownerDocument && ZZ.ownerDocument.defaultView || GZ
      },
      CZ = hZ(0, 0, 0, 0);

    function KZ(ZZ) {
      return parseFloat(ZZ) || 0
    }

    function vZ(ZZ) {
      for (var fZ = [], QZ = 1; QZ < arguments.length; QZ++) fZ[QZ - 1] = arguments[QZ];
      return fZ.reduce((function(fZ, QZ) {
        return fZ + KZ(ZZ["border-" + QZ + "-width"])
      }), 0)
    }

    function uZ(ZZ) {
      var fZ = ZZ.clientWidth,
        QZ = ZZ.clientHeight;
      if (!fZ && !QZ) return CZ;
      var aZ = IZ(ZZ).getComputedStyle(ZZ),
        sZ = function(ZZ) {
          for (var fZ = {}, QZ = 0, aZ = ["top", "right", "bottom", "left"]; QZ < aZ.length; QZ++) {
            var sZ = aZ[QZ],
              GZ = ZZ["padding-" + sZ];
            fZ[sZ] = KZ(GZ)
          }
          return fZ
        }(aZ),
        GZ = sZ.left + sZ.right,
        pZ = sZ.top + sZ.bottom,
        yZ = KZ(aZ.width),
        rZ = KZ(aZ.height);
      if ("border-box" === aZ.boxSizing && (Math.round(yZ + GZ) !== fZ && (yZ -= vZ(aZ, "left", "right") + GZ), Math.round(rZ + pZ) !== QZ && (rZ -= vZ(aZ, "top", "bottom") + pZ)), ! function(ZZ) {
          return ZZ === IZ(ZZ).document.documentElement
        }(ZZ)) {
        var NZ = Math.round(yZ + GZ) - fZ,
          gZ = Math.round(rZ + pZ) - QZ;
        1 !== Math.abs(NZ) && (yZ -= NZ), 1 !== Math.abs(gZ) && (rZ -= gZ)
      }
      return hZ(sZ.left, sZ.top, yZ, rZ)
    }
    var qZ = "undefined" !== typeof SVGGraphicsElement ? function(ZZ) {
      return ZZ instanceof IZ(ZZ).SVGGraphicsElement
    } : function(ZZ) {
      return ZZ instanceof IZ(ZZ).SVGElement && "function" === typeof ZZ.getBBox
    };

    function zZ(ZZ) {
      return sZ ? qZ(ZZ) ? function(ZZ) {
        var fZ = ZZ.getBBox();
        return hZ(0, 0, fZ.width, fZ.height)
      }(ZZ) : uZ(ZZ) : CZ
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      return {
        x: ZZ,
        y: fZ,
        width: QZ,
        height: aZ
      }
    }
    var oZ = function() {
        function ZZ(ZZ) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = hZ(0, 0, 0, 0), this.target = ZZ
        }
        return ZZ.prototype.isActive = function() {
          var ZZ = zZ(this.target);
          return this.contentRect_ = ZZ, ZZ.width !== this.broadcastWidth || ZZ.height !== this.broadcastHeight
        }, ZZ.prototype.broadcastRect = function() {
          var ZZ = this.contentRect_;
          return this.broadcastWidth = ZZ.width, this.broadcastHeight = ZZ.height, ZZ
        }, ZZ
      }(),
      nZ = function(ZZ, fZ) {
        var QZ = function(ZZ) {
          var fZ = ZZ.x,
            QZ = ZZ.y,
            aZ = ZZ.width,
            sZ = ZZ.height,
            GZ = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            pZ = Object.create(GZ.prototype);
          return gZ(pZ, {
            x: fZ,
            y: QZ,
            width: aZ,
            height: sZ,
            top: QZ,
            right: fZ + aZ,
            bottom: sZ + QZ,
            left: fZ
          }), pZ
        }(fZ);
        gZ(this, {
          target: ZZ,
          contentRect: QZ
        })
      },
      JZ = function() {
        function ZZ(ZZ, fZ, QZ) {
          if (this.activeObservations_ = [], this.observations_ = new aZ, "function" !== typeof ZZ) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ZZ, this.controller_ = fZ, this.callbackCtx_ = QZ
        }
        return ZZ.prototype.observe = function(ZZ) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ZZ instanceof IZ(ZZ).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var fZ = this.observations_;
            fZ.has(ZZ) || (fZ.set(ZZ, new oZ(ZZ)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ZZ.prototype.unobserve = function(ZZ) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ZZ instanceof IZ(ZZ).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var fZ = this.observations_;
            fZ.has(ZZ) && (fZ.delete(ZZ), fZ.size || this.controller_.removeObserver(this))
          }
        }, ZZ.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ZZ.prototype.gatherActive = function() {
          var ZZ = this;
          this.clearActive(), this.observations_.forEach((function(fZ) {
            fZ.isActive() && ZZ.activeObservations_.push(fZ)
          }))
        }, ZZ.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ZZ = this.callbackCtx_,
              fZ = this.activeObservations_.map((function(ZZ) {
                return new nZ(ZZ.target, ZZ.broadcastRect())
              }));
            this.callback_.call(ZZ, fZ, ZZ), this.clearActive()
          }
        }, ZZ.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ZZ.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ZZ
      }(),
      cZ = "undefined" !== typeof WeakMap ? new WeakMap : new aZ,
      bZ = function ZZ(fZ) {
        if (!(this instanceof ZZ)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var QZ = NZ.getInstance(),
          aZ = new JZ(fZ, QZ, this);
        cZ.set(this, aZ)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ZZ) {
      bZ.prototype[ZZ] = function() {
        var fZ;
        return (fZ = cZ.get(this))[ZZ].apply(fZ, arguments)
      }
    }));
    const AZ = "undefined" !== typeof GZ.ResizeObserver ? GZ.ResizeObserver : bZ
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);