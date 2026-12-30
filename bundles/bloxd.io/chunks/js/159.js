export const id = 159;
export const ids = [159];
export const modules = {
  11169: (DD, ED, aD) => {
    function cD(DD) {
      return cD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, cD(DD)
    }
    Object.defineProperty(ED, "__esModule", {
      value: !0
    }), ED.default = void 0;
    var mD = uD(aD(1399)),
      kD = function(DD, ED) {
        if (!ED && DD && DD.__esModule) return DD;
        if (null === DD || "object" !== cD(DD) && "function" !== typeof DD) return {
          default: DD
        };
        var aD = ID(ED);
        if (aD && aD.has(DD)) return aD.get(DD);
        var mD = {},
          kD = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var TD in DD)
          if ("default" !== TD && Object.prototype.hasOwnProperty.call(DD, TD)) {
            var vD = kD ? Object.getOwnPropertyDescriptor(DD, TD) : null;
            vD && (vD.get || vD.set) ? Object.defineProperty(mD, TD, vD) : mD[TD] = DD[TD]
          } mD.default = DD, aD && aD.set(DD, mD);
        return mD
      }(aD(70)),
      TD = uD(aD(8768)),
      vD = uD(aD(11172)),
      nD = aD(11179),
      sD = aD(1435);

    function ID(DD) {
      if ("function" !== typeof WeakMap) return null;
      var ED = new WeakMap,
        aD = new WeakMap;
      return (ID = function(DD) {
        return DD ? aD : ED
      })(DD)
    }

    function uD(DD) {
      return DD && DD.__esModule ? DD : {
        default: DD
      }
    }

    function yD(DD, ED) {
      var aD = "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
      if (!aD) {
        if (Array.isArray(DD) || (aD = function(DD, ED) {
            if (!DD) return;
            if ("string" === typeof DD) return SD(DD, ED);
            var aD = Object.prototype.toString.call(DD).slice(8, -1);
            "Object" === aD && DD.constructor && (aD = DD.constructor.name);
            if ("Map" === aD || "Set" === aD) return Array.from(DD);
            if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
          }(DD)) || ED && DD && "number" === typeof DD.length) {
          aD && (DD = aD);
          var cD = 0,
            mD = function() {};
          return {
            s: mD,
            n: function() {
              return cD >= DD.length ? {
                done: !0
              } : {
                done: !1,
                value: DD[cD++]
              }
            },
            e: function(DD) {
              throw DD
            },
            f: mD
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var kD, TD = !0,
        vD = !1;
      return {
        s: function() {
          aD = aD.call(DD)
        },
        n: function() {
          var DD = aD.next();
          return TD = DD.done, DD
        },
        e: function(DD) {
          vD = !0, kD = DD
        },
        f: function() {
          try {
            TD || null == aD.return || aD.return()
          } finally {
            if (vD) throw kD
          }
        }
      }
    }

    function SD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function CD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, cD.key, cD)
      }
    }

    function FD(DD, ED) {
      return FD = Object.setPrototypeOf || function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, FD(DD, ED)
    }

    function jD(DD) {
      var ED = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (DD) {
          return !1
        }
      }();
      return function() {
        var aD, mD = eD(DD);
        if (ED) {
          var kD = eD(this).constructor;
          aD = Reflect.construct(mD, arguments, kD)
        } else aD = mD.apply(this, arguments);
        return function(DD, ED) {
          if (ED && ("object" === cD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return VD(DD)
        }(this, aD)
      }
    }

    function VD(DD) {
      if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return DD
    }

    function eD(DD) {
      return eD = Object.setPrototypeOf ? Object.getPrototypeOf : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, eD(DD)
    }

    function bD(DD, ED, aD) {
      return ED in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var WD = {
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
      wD = function(DD) {
        ! function(DD, ED) {
          if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(DD, "prototype", {
            value: Object.create(ED && ED.prototype, {
              constructor: {
                value: DD,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), ED && FD(DD, ED)
        }(TD, DD);
        var ED, aD, cD, kD = jD(TD);

        function TD(DD, ED) {
          var aD;
          return function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, TD), bD(VD(aD = kD.call(this, DD, ED)), "handleFormat", (function(DD) {
            var ED = aD.props.format;
            return ED ? ED(DD) : DD
          })), bD(VD(aD), "handleUpdate", (function() {
            if (aD.slider) {
              var DD = aD.props.orientation,
                ED = (0, nD.capitalize)(WD.orientation[DD].dimension),
                cD = aD.slider["offset".concat(ED)],
                mD = aD.handle["offset".concat(ED)];
              aD.setState({
                limit: cD - mD,
                grab: mD / 2
              })
            }
          })), bD(VD(aD), "handleStart", (function(DD) {
            var ED = aD.props.onChangeStart;
            document.addEventListener("mousemove", aD.handleDrag), document.addEventListener("mouseup", aD.handleEnd), aD.setState({
              active: !0
            }, (function() {
              ED && ED(DD)
            }))
          })), bD(VD(aD), "handleDrag", (function(DD) {
            DD.stopPropagation();
            var ED = aD.props.onChange,
              cD = DD.target,
              mD = cD.className,
              kD = cD.classList,
              TD = cD.dataset;
            if (ED && "rangeslider__labels" !== mD) {
              var vD = aD.position(DD);
              kD && kD.contains("rangeslider__label-item") && TD.value && (vD = parseFloat(TD.value)), ED && ED(vD, DD)
            }
          })), bD(VD(aD), "handleEnd", (function(DD) {
            var ED = aD.props.onChangeComplete;
            aD.setState({
              active: !1
            }, (function() {
              ED && ED(DD)
            })), document.removeEventListener("mousemove", aD.handleDrag), document.removeEventListener("mouseup", aD.handleEnd)
          })), bD(VD(aD), "handleKeyDown", (function(DD) {
            DD.preventDefault();
            var ED, cD = DD.keyCode,
              mD = aD.props,
              kD = mD.value,
              TD = mD.min,
              vD = mD.max,
              nD = mD.step,
              sD = mD.onChange;
            switch (cD) {
              case 38:
              case 39:
                ED = kD + nD > vD ? vD : kD + nD, sD && sD(ED, DD);
                break;
              case 37:
              case 40:
                ED = kD - nD < TD ? TD : kD - nD, sD && sD(ED, DD)
            }
          })), bD(VD(aD), "getPositionFromValue", (function(DD) {
            var ED = aD.state.limit,
              cD = aD.props,
              mD = cD.min,
              kD = (DD - mD) / (cD.max - mD);
            return Math.round(kD * ED)
          })), bD(VD(aD), "getValueFromPosition", (function(DD) {
            var ED = aD.state.limit,
              cD = aD.props,
              mD = cD.orientation,
              kD = cD.min,
              TD = cD.max,
              vD = cD.step,
              sD = (0, nD.clamp)(DD, 0, ED) / (ED || 1),
              ID = vD * Math.round(sD * (TD - kD) / vD),
              uD = "horizontal" === mD ? ID + kD : TD - ID;
            return (0, nD.clamp)(uD, kD, TD)
          })), bD(VD(aD), "position", (function(DD) {
            var ED = aD.state.grab,
              cD = aD.props,
              mD = cD.orientation,
              kD = cD.reverse,
              TD = aD.slider,
              vD = WD.orientation[mD].coordinate,
              sD = kD ? WD.orientation[mD].reverseDirection : WD.orientation[mD].direction,
              ID = "client".concat((0, nD.capitalize)(vD)),
              uD = DD.touches ? DD.touches[0][ID] : DD[ID],
              yD = TD.getBoundingClientRect()[sD],
              SD = kD ? yD - uD - ED : uD - yD - ED;
            return aD.getValueFromPosition(SD)
          })), bD(VD(aD), "coordinates", (function(DD) {
            var ED = aD.state,
              cD = ED.limit,
              mD = ED.grab,
              kD = aD.props.orientation,
              TD = aD.getValueFromPosition(DD),
              vD = aD.getPositionFromValue(TD),
              nD = "horizontal" === kD ? vD + mD : vD;
            return {
              fill: "horizontal" === kD ? nD : cD - nD,
              handle: nD,
              label: nD
            }
          })), bD(VD(aD), "renderLabels", (function(DD) {
            return (0, sD.jsx)("ul", {
              ref: function(DD) {
                aD.labels = DD
              },
              className: (0, mD.default)("rangeslider__labels"),
              children: DD
            })
          })), aD.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, aD
        }
        return ED = TD, (aD = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new vD.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var DD = this,
              ED = this.props,
              aD = ED.value,
              cD = ED.orientation,
              kD = ED.className,
              TD = ED.tooltip,
              vD = ED.reverse,
              nD = ED.labels,
              ID = ED.min,
              uD = ED.max,
              SD = ED.handleLabel,
              CD = this.state.active,
              FD = WD.orientation[cD].dimension,
              jD = vD ? WD.orientation[cD].reverseDirection : WD.orientation[cD].direction,
              VD = this.getPositionFromValue(aD),
              eD = this.coordinates(VD),
              wD = bD({}, FD, "".concat(eD.fill, "px")),
              MD = bD({}, jD, "".concat(eD.handle, "px")),
              AD = TD && CD,
              PD = [],
              ND = Object.keys(nD);
            if (ND.length > 0) {
              var GD, tD = yD(ND = ND.sort((function(DD, ED) {
                return vD ? DD - ED : ED - DD
              })));
              try {
                for (tD.s(); !(GD = tD.n()).done;) {
                  var KD = GD.value,
                    HD = this.getPositionFromValue(KD),
                    QD = this.coordinates(HD),
                    rD = bD({}, jD, "".concat(QD.label, "px"));
                  PD.push((0, sD.jsx)("li", {
                    className: (0, mD.default)("rangeslider__label-item"),
                    "data-value": KD,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: rD,
                    children: this.props.labels[KD]
                  }, KD))
                }
              } catch (qD) {
                tD.e(qD)
              } finally {
                tD.f()
              }
            }
            return (0, sD.jsxs)("div", {
              ref: function(ED) {
                DD.slider = ED
              },
              className: (0, mD.default)("rangeslider", "rangeslider-".concat(cD), {
                "rangeslider-reverse": vD
              }, kD),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": ID,
              "aria-valuemax": uD,
              "aria-valuenow": aD,
              "aria-orientation": cD,
              children: [(0, sD.jsx)("div", {
                className: "rangeslider__fill",
                style: wD
              }), (0, sD.jsxs)("div", {
                ref: function(ED) {
                  DD.handle = ED
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: MD,
                tabIndex: 0,
                children: [AD && (0, sD.jsx)("div", {
                  ref: function(ED) {
                    DD.tooltip = ED
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, sD.jsx)("span", {
                    children: this.handleFormat(aD)
                  })
                }), (0, sD.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: SD
                })]
              }), nD && this.renderLabels(PD)]
            })
          }
        }]) && CD(ED.prototype, aD), cD && CD(ED, cD), Object.defineProperty(ED, "prototype", {
          writable: !1
        }), TD
      }(kD.Component);
    bD(wD, "propTypes", {
      min: TD.default.number,
      max: TD.default.number,
      step: TD.default.number,
      value: TD.default.number,
      orientation: TD.default.string,
      tooltip: TD.default.bool,
      reverse: TD.default.bool,
      labels: TD.default.object,
      handleLabel: TD.default.string,
      format: TD.default.func,
      onChangeStart: TD.default.func,
      onChange: TD.default.func,
      onChangeComplete: TD.default.func
    }), bD(wD, "defaultProps", {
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
    var MD = wD;
    ED.default = MD
  },
  11161: (DD, ED, aD) => {
    var cD;
    ED.e = void 0;
    var mD = ((cD = aD(11169)) && cD.__esModule ? cD : {
      default: cD
    }).default;
    ED.e = mD
  },
  11179: (DD, ED) => {
    Object.defineProperty(ED, "__esModule", {
      value: !0
    }), ED.capitalize = function(DD) {
      return DD.charAt(0).toUpperCase() + DD.substr(1)
    }, ED.clamp = function(DD, ED, aD) {
      return Math.min(Math.max(DD, ED), aD)
    }
  },
  8770: (DD, ED, aD) => {
    var cD = aD(8775);

    function mD() {}

    function kD() {}
    kD.resetWarningCache = mD, DD.exports = function() {
      function DD(DD, ED, aD, mD, kD, TD) {
        if (TD !== cD) {
          var vD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vD.name = "Invariant Violation", vD
        }
      }

      function ED() {
        return DD
      }
      DD.isRequired = DD;
      var aD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: ED,
        element: DD,
        elementType: DD,
        instanceOf: ED,
        node: DD,
        objectOf: ED,
        oneOf: ED,
        oneOfType: ED,
        shape: ED,
        exact: ED,
        checkPropTypes: kD,
        resetWarningCache: mD
      };
      return aD.PropTypes = aD, aD
    }
  },
  8768: (DD, ED, aD) => {
    DD.exports = aD(8770)()
  },
  8775: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11172: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => PD
    });
    var cD = function() {
        if ("undefined" !== typeof Map) return Map;

        function DD(DD, ED) {
          var aD = -1;
          return DD.some((function(DD, cD) {
            return DD[0] === ED && (aD = cD, !0)
          })), aD
        }
        return function() {
          function ED() {
            this.__entries__ = []
          }
          return Object.defineProperty(ED.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), ED.prototype.get = function(ED) {
            var aD = DD(this.__entries__, ED),
              cD = this.__entries__[aD];
            return cD && cD[1]
          }, ED.prototype.set = function(ED, aD) {
            var cD = DD(this.__entries__, ED);
            ~cD ? this.__entries__[cD][1] = aD : this.__entries__.push([ED, aD])
          }, ED.prototype.delete = function(ED) {
            var aD = this.__entries__,
              cD = DD(aD, ED);
            ~cD && aD.splice(cD, 1)
          }, ED.prototype.has = function(ED) {
            return !!~DD(this.__entries__, ED)
          }, ED.prototype.clear = function() {
            this.__entries__.splice(0)
          }, ED.prototype.forEach = function(DD, ED) {
            void 0 === ED && (ED = null);
            for (var aD = 0, cD = this.__entries__; aD < cD.length; aD++) {
              var mD = cD[aD];
              DD.call(ED, mD[1], mD[0])
            }
          }, ED
        }()
      }(),
      mD = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      kD = "undefined" !== typeof aD.g && aD.g.Math === Math ? aD.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      TD = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(kD) : function(DD) {
        return setTimeout((function() {
          return DD(Date.now())
        }), 1e3 / 60)
      };
    var vD = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      nD = "undefined" !== typeof MutationObserver,
      sD = function() {
        function DD() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(DD, ED) {
            var aD = !1,
              cD = !1,
              mD = 0;

            function kD() {
              aD && (aD = !1, DD()), cD && nD()
            }

            function vD() {
              TD(kD)
            }

            function nD() {
              var DD = Date.now();
              if (aD) {
                if (DD - mD < 2) return;
                cD = !0
              } else aD = !0, cD = !1, setTimeout(vD, ED);
              mD = DD
            }
            return nD
          }(this.refresh.bind(this), 20)
        }
        return DD.prototype.addObserver = function(DD) {
          ~this.observers_.indexOf(DD) || this.observers_.push(DD), this.connected_ || this.connect_()
        }, DD.prototype.removeObserver = function(DD) {
          var ED = this.observers_,
            aD = ED.indexOf(DD);
          ~aD && ED.splice(aD, 1), !ED.length && this.connected_ && this.disconnect_()
        }, DD.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, DD.prototype.updateObservers_ = function() {
          var DD = this.observers_.filter((function(DD) {
            return DD.gatherActive(), DD.hasActive()
          }));
          return DD.forEach((function(DD) {
            return DD.broadcastActive()
          })), DD.length > 0
        }, DD.prototype.connect_ = function() {
          mD && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), nD ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, DD.prototype.disconnect_ = function() {
          mD && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, DD.prototype.onTransitionEnd_ = function(DD) {
          var ED = DD.propertyName,
            aD = void 0 === ED ? "" : ED;
          vD.some((function(DD) {
            return !!~aD.indexOf(DD)
          })) && this.refresh()
        }, DD.getInstance = function() {
          return this.instance_ || (this.instance_ = new DD), this.instance_
        }, DD.instance_ = null, DD
      }(),
      ID = function(DD, ED) {
        for (var aD = 0, cD = Object.keys(ED); aD < cD.length; aD++) {
          var mD = cD[aD];
          Object.defineProperty(DD, mD, {
            value: ED[mD],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return DD
      },
      uD = function(DD) {
        return DD && DD.ownerDocument && DD.ownerDocument.defaultView || kD
      },
      yD = eD(0, 0, 0, 0);

    function SD(DD) {
      return parseFloat(DD) || 0
    }

    function CD(DD) {
      for (var ED = [], aD = 1; aD < arguments.length; aD++) ED[aD - 1] = arguments[aD];
      return ED.reduce((function(ED, aD) {
        return ED + SD(DD["border-" + aD + "-width"])
      }), 0)
    }

    function FD(DD) {
      var ED = DD.clientWidth,
        aD = DD.clientHeight;
      if (!ED && !aD) return yD;
      var cD = uD(DD).getComputedStyle(DD),
        mD = function(DD) {
          for (var ED = {}, aD = 0, cD = ["top", "right", "bottom", "left"]; aD < cD.length; aD++) {
            var mD = cD[aD],
              kD = DD["padding-" + mD];
            ED[mD] = SD(kD)
          }
          return ED
        }(cD),
        kD = mD.left + mD.right,
        TD = mD.top + mD.bottom,
        vD = SD(cD.width),
        nD = SD(cD.height);
      if ("border-box" === cD.boxSizing && (Math.round(vD + kD) !== ED && (vD -= CD(cD, "left", "right") + kD), Math.round(nD + TD) !== aD && (nD -= CD(cD, "top", "bottom") + TD)), ! function(DD) {
          return DD === uD(DD).document.documentElement
        }(DD)) {
        var sD = Math.round(vD + kD) - ED,
          ID = Math.round(nD + TD) - aD;
        1 !== Math.abs(sD) && (vD -= sD), 1 !== Math.abs(ID) && (nD -= ID)
      }
      return eD(mD.left, mD.top, vD, nD)
    }
    var jD = "undefined" !== typeof SVGGraphicsElement ? function(DD) {
      return DD instanceof uD(DD).SVGGraphicsElement
    } : function(DD) {
      return DD instanceof uD(DD).SVGElement && "function" === typeof DD.getBBox
    };

    function VD(DD) {
      return mD ? jD(DD) ? function(DD) {
        var ED = DD.getBBox();
        return eD(0, 0, ED.width, ED.height)
      }(DD) : FD(DD) : yD
    }

    function eD(DD, ED, aD, cD) {
      return {
        x: DD,
        y: ED,
        width: aD,
        height: cD
      }
    }
    var bD = function() {
        function DD(DD) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = eD(0, 0, 0, 0), this.target = DD
        }
        return DD.prototype.isActive = function() {
          var DD = VD(this.target);
          return this.contentRect_ = DD, DD.width !== this.broadcastWidth || DD.height !== this.broadcastHeight
        }, DD.prototype.broadcastRect = function() {
          var DD = this.contentRect_;
          return this.broadcastWidth = DD.width, this.broadcastHeight = DD.height, DD
        }, DD
      }(),
      WD = function(DD, ED) {
        var aD = function(DD) {
          var ED = DD.x,
            aD = DD.y,
            cD = DD.width,
            mD = DD.height,
            kD = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            TD = Object.create(kD.prototype);
          return ID(TD, {
            x: ED,
            y: aD,
            width: cD,
            height: mD,
            top: aD,
            right: ED + cD,
            bottom: mD + aD,
            left: ED
          }), TD
        }(ED);
        ID(this, {
          target: DD,
          contentRect: aD
        })
      },
      wD = function() {
        function DD(DD, ED, aD) {
          if (this.activeObservations_ = [], this.observations_ = new cD, "function" !== typeof DD) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = DD, this.controller_ = ED, this.callbackCtx_ = aD
        }
        return DD.prototype.observe = function(DD) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(DD instanceof uD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ED = this.observations_;
            ED.has(DD) || (ED.set(DD, new bD(DD)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, DD.prototype.unobserve = function(DD) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(DD instanceof uD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ED = this.observations_;
            ED.has(DD) && (ED.delete(DD), ED.size || this.controller_.removeObserver(this))
          }
        }, DD.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, DD.prototype.gatherActive = function() {
          var DD = this;
          this.clearActive(), this.observations_.forEach((function(ED) {
            ED.isActive() && DD.activeObservations_.push(ED)
          }))
        }, DD.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var DD = this.callbackCtx_,
              ED = this.activeObservations_.map((function(DD) {
                return new WD(DD.target, DD.broadcastRect())
              }));
            this.callback_.call(DD, ED, DD), this.clearActive()
          }
        }, DD.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, DD.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, DD
      }(),
      MD = "undefined" !== typeof WeakMap ? new WeakMap : new cD,
      AD = function DD(ED) {
        if (!(this instanceof DD)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var aD = sD.getInstance(),
          cD = new wD(ED, aD, this);
        MD.set(this, cD)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(DD) {
      AD.prototype[DD] = function() {
        var ED;
        return (ED = MD.get(this))[DD].apply(ED, arguments)
      }
    }));
    const PD = "undefined" !== typeof kD.ResizeObserver ? kD.ResizeObserver : AD
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);