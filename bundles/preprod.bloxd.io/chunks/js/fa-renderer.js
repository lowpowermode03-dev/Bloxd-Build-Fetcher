/*! For license information please see vulf6.fa-renderer.e1bc2067.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11063: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      FontAwesomeIcon: () => AZ
    });
    var aZ = QZ(11055),
      sZ = QZ(8558),
      GZ = QZ.n(sZ),
      pZ = QZ(74);

    function yZ(ZZ, fZ) {
      (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
      for (var QZ = 0, aZ = Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
      return aZ
    }

    function rZ(ZZ, fZ, QZ) {
      return (fZ = function(ZZ) {
        var fZ = function(ZZ, fZ) {
          if ("object" != typeof ZZ || !ZZ) return ZZ;
          var QZ = ZZ[Symbol.toPrimitive];
          if (void 0 !== QZ) {
            var aZ = QZ.call(ZZ, fZ || "default");
            if ("object" != typeof aZ) return aZ;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === fZ ? String : Number)(ZZ)
        }(ZZ, "string");
        return "symbol" == typeof fZ ? fZ : fZ + ""
      }(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function NZ(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function gZ(ZZ) {
      for (var fZ = 1; fZ < arguments.length; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? NZ(Object(QZ), !0).forEach((function(fZ) {
          rZ(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : NZ(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }

    function IZ(ZZ, fZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return ZZ
      }(ZZ) || function(ZZ, fZ) {
        var QZ = null == ZZ ? null : "undefined" != typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
        if (null != QZ) {
          var aZ, sZ, GZ, pZ, yZ = [],
            rZ = !0,
            NZ = !1;
          try {
            if (GZ = (QZ = QZ.call(ZZ)).next, 0 === fZ) {
              if (Object(QZ) !== QZ) return;
              rZ = !1
            } else
              for (; !(rZ = (aZ = GZ.call(QZ)).done) && (yZ.push(aZ.value), yZ.length !== fZ); rZ = !0);
          } catch (ZZ) {
            NZ = !0, sZ = ZZ
          } finally {
            try {
              if (!rZ && null != QZ.return && (pZ = QZ.return(), Object(pZ) !== pZ)) return
            } finally {
              if (NZ) throw sZ
            }
          }
          return yZ
        }
      }(ZZ, fZ) || vZ(ZZ, fZ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CZ(ZZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return yZ(ZZ)
      }(ZZ) || function(ZZ) {
        if ("undefined" != typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
      }(ZZ) || vZ(ZZ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KZ(ZZ) {
      return KZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
        return typeof ZZ
      } : function(ZZ) {
        return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
      }, KZ(ZZ)
    }

    function vZ(ZZ, fZ) {
      if (ZZ) {
        if ("string" == typeof ZZ) return yZ(ZZ, fZ);
        var QZ = {}.toString.call(ZZ).slice(8, -1);
        return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? yZ(ZZ, fZ) : void 0
      }
    }
    var uZ;
    try {
      var qZ = QZ(11072);
      uZ = qZ.version
    } catch (SZ) {
      uZ = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function zZ(ZZ) {
      var fZ = ZZ.beat,
        QZ = ZZ.fade,
        aZ = ZZ.beatFade,
        sZ = ZZ.bounce,
        GZ = ZZ.shake,
        pZ = ZZ.flash,
        yZ = ZZ.spin,
        NZ = ZZ.spinPulse,
        gZ = ZZ.spinReverse,
        CZ = ZZ.pulse,
        KZ = ZZ.fixedWidth,
        vZ = ZZ.inverse,
        qZ = ZZ.border,
        zZ = ZZ.listItem,
        hZ = ZZ.flip,
        oZ = ZZ.size,
        nZ = ZZ.rotation,
        JZ = ZZ.pull,
        cZ = ZZ.swapOpacity,
        bZ = ZZ.rotateBy,
        AZ = ZZ.widthAuto,
        WZ = function(ZZ, fZ) {
          for (var QZ = IZ(ZZ.split("-"), 2), aZ = QZ[0], sZ = QZ[1], GZ = IZ(fZ.split("-"), 2), pZ = GZ[0], yZ = GZ[1], rZ = aZ.split("."), NZ = pZ.split("."), gZ = 0; gZ < Math.max(rZ.length, NZ.length); gZ++) {
            var CZ = rZ[gZ] || "0",
              KZ = NZ[gZ] || "0",
              vZ = parseInt(CZ, 10),
              uZ = parseInt(KZ, 10);
            if (vZ !== uZ) return vZ > uZ
          }
          for (var qZ = 0; qZ < Math.max(rZ.length, NZ.length); qZ++) {
            var zZ = rZ[qZ] || "0",
              hZ = NZ[qZ] || "0";
            if (zZ !== hZ && zZ.length !== hZ.length) return zZ.length < hZ.length
          }
          return !(sZ && !yZ)
        }(uZ, "7.0.0"),
        SZ = rZ(rZ(rZ(rZ(rZ(rZ({
          "fa-beat": fZ,
          "fa-fade": QZ,
          "fa-beat-fade": aZ,
          "fa-bounce": sZ,
          "fa-shake": GZ,
          "fa-flash": pZ,
          "fa-spin": yZ,
          "fa-spin-reverse": gZ,
          "fa-spin-pulse": NZ,
          "fa-pulse": CZ,
          "fa-fw": KZ,
          "fa-inverse": vZ,
          "fa-border": qZ,
          "fa-li": zZ,
          "fa-flip": !0 === hZ,
          "fa-flip-horizontal": "horizontal" === hZ || "both" === hZ,
          "fa-flip-vertical": "vertical" === hZ || "both" === hZ
        }, "fa-".concat(oZ), "undefined" !== typeof oZ && null !== oZ), "fa-rotate-".concat(nZ), "undefined" !== typeof nZ && null !== nZ && 0 !== nZ), "fa-pull-".concat(JZ), "undefined" !== typeof JZ && null !== JZ), "fa-swap-opacity", cZ), "fa-rotate-by", WZ && bZ), "fa-width-auto", WZ && AZ);
      return Object.keys(SZ).map((function(ZZ) {
        return SZ[ZZ] ? ZZ : null
      })).filter((function(ZZ) {
        return ZZ
      }))
    }

    function hZ(ZZ) {
      return fZ = ZZ, (fZ -= 0) === fZ ? ZZ : (ZZ = ZZ.replace(/[\-_\s]+(.)?/g, (function(ZZ, fZ) {
        return fZ ? fZ.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ZZ.substr(1);
      var fZ
    }
    var oZ = ["style"];
    var nZ = !1;
    try {
      nZ = !0
    } catch (SZ) {}

    function JZ(ZZ) {
      return ZZ && "object" === KZ(ZZ) && ZZ.prefix && ZZ.iconName && ZZ.icon ? ZZ : aZ.parse.icon ? aZ.parse.icon(ZZ) : null === ZZ ? null : ZZ && "object" === KZ(ZZ) && ZZ.prefix && ZZ.iconName ? ZZ : Array.isArray(ZZ) && 2 === ZZ.length ? {
        prefix: ZZ[0],
        iconName: ZZ[1]
      } : "string" === typeof ZZ ? {
        prefix: "fas",
        iconName: ZZ
      } : void 0
    }

    function cZ(ZZ, fZ) {
      return Array.isArray(fZ) && fZ.length > 0 || !Array.isArray(fZ) && fZ ? rZ({}, ZZ, fZ) : {}
    }
    var bZ = {
        border: !1,
        className: "",
        mask: null,
        maskId: null,
        fixedWidth: !1,
        inverse: !1,
        flip: !1,
        icon: null,
        listItem: !1,
        pull: null,
        pulse: !1,
        rotation: null,
        rotateBy: !1,
        size: null,
        spin: !1,
        spinPulse: !1,
        spinReverse: !1,
        beat: !1,
        fade: !1,
        beatFade: !1,
        bounce: !1,
        shake: !1,
        symbol: !1,
        title: "",
        titleId: null,
        transform: null,
        swapOpacity: !1,
        widthAuto: !1
      },
      AZ = pZ.forwardRef((function(ZZ, fZ) {
        var QZ = gZ(gZ({}, bZ), ZZ),
          sZ = QZ.icon,
          GZ = QZ.mask,
          pZ = QZ.symbol,
          yZ = QZ.className,
          rZ = QZ.title,
          NZ = QZ.titleId,
          IZ = QZ.maskId,
          KZ = JZ(sZ),
          vZ = cZ("classes", [].concat(CZ(zZ(QZ)), CZ((yZ || "").split(" ")))),
          uZ = cZ("transform", "string" === typeof QZ.transform ? aZ.parse.transform(QZ.transform) : QZ.transform),
          qZ = cZ("mask", JZ(GZ)),
          hZ = (0, aZ.icon)(KZ, gZ(gZ(gZ(gZ({}, vZ), uZ), qZ), {}, {
            symbol: pZ,
            title: rZ,
            titleId: NZ,
            maskId: IZ
          }));
        if (!hZ) return function() {
          var ZZ;
          !nZ && console && "function" === typeof console.error && (ZZ = console).error.apply(ZZ, arguments)
        }("Could not find icon", KZ), null;
        var oZ = hZ.abstract,
          AZ = {
            ref: fZ
          };
        return Object.keys(QZ).forEach((function(ZZ) {
          bZ.hasOwnProperty(ZZ) || (AZ[ZZ] = QZ[ZZ])
        })), WZ(oZ[0], AZ)
      }));
    AZ.displayName = "FontAwesomeIcon", AZ.propTypes = {
      beat: GZ().bool,
      border: GZ().bool,
      beatFade: GZ().bool,
      bounce: GZ().bool,
      className: GZ().string,
      fade: GZ().bool,
      flash: GZ().bool,
      mask: GZ().oneOfType([GZ().object, GZ().array, GZ().string]),
      maskId: GZ().string,
      fixedWidth: GZ().bool,
      inverse: GZ().bool,
      flip: GZ().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: GZ().oneOfType([GZ().object, GZ().array, GZ().string]),
      listItem: GZ().bool,
      pull: GZ().oneOf(["right", "left"]),
      pulse: GZ().bool,
      rotation: GZ().oneOf([0, 90, 180, 270]),
      rotateBy: GZ().bool,
      shake: GZ().bool,
      size: GZ().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: GZ().bool,
      spinPulse: GZ().bool,
      spinReverse: GZ().bool,
      symbol: GZ().oneOfType([GZ().bool, GZ().string]),
      title: GZ().string,
      titleId: GZ().string,
      transform: GZ().oneOfType([GZ().string, GZ().object]),
      swapOpacity: GZ().bool,
      widthAuto: GZ().bool
    };
    var WZ = function ZZ(fZ, QZ) {
      var aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof QZ) return QZ;
      var sZ = (QZ.children || []).map((function(QZ) {
          return ZZ(fZ, QZ)
        })),
        GZ = Object.keys(QZ.attributes || {}).reduce((function(ZZ, fZ) {
          var aZ = QZ.attributes[fZ];
          switch (fZ) {
            case "class":
              ZZ.attrs.className = aZ, delete QZ.attributes.class;
              break;
            case "style":
              ZZ.attrs.style = aZ.split(";").map((function(ZZ) {
                return ZZ.trim()
              })).filter((function(ZZ) {
                return ZZ
              })).reduce((function(ZZ, fZ) {
                var QZ, aZ = fZ.indexOf(":"),
                  sZ = hZ(fZ.slice(0, aZ)),
                  GZ = fZ.slice(aZ + 1).trim();
                return sZ.startsWith("webkit") ? ZZ[(QZ = sZ, QZ.charAt(0).toUpperCase() + QZ.slice(1))] = GZ : ZZ[sZ] = GZ, ZZ
              }), {});
              break;
            default:
              0 === fZ.indexOf("aria-") || 0 === fZ.indexOf("data-") ? ZZ.attrs[fZ.toLowerCase()] = aZ : ZZ.attrs[hZ(fZ)] = aZ
          }
          return ZZ
        }), {
          attrs: {}
        }),
        pZ = aZ.style,
        yZ = void 0 === pZ ? {} : pZ,
        rZ = function(ZZ, fZ) {
          if (null == ZZ) return {};
          var QZ, aZ, sZ = function(ZZ, fZ) {
            if (null == ZZ) return {};
            var QZ = {};
            for (var aZ in ZZ)
              if ({}.hasOwnProperty.call(ZZ, aZ)) {
                if (-1 !== fZ.indexOf(aZ)) continue;
                QZ[aZ] = ZZ[aZ]
              } return QZ
          }(ZZ, fZ);
          if (Object.getOwnPropertySymbols) {
            var GZ = Object.getOwnPropertySymbols(ZZ);
            for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], -1 === fZ.indexOf(QZ) && {}.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
          }
          return sZ
        }(aZ, oZ);
      return GZ.attrs.style = gZ(gZ({}, GZ.attrs.style), yZ), fZ.apply(void 0, [QZ.tag, gZ(gZ({}, GZ.attrs), rZ)].concat(CZ(sZ)))
    }.bind(null, pZ.createElement)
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
  11055: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
      for (var QZ = 0, aZ = Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
      return aZ
    }

    function sZ(ZZ, fZ) {
      for (var QZ = 0; QZ < fZ.length; QZ++) {
        var aZ = fZ[QZ];
        aZ.enumerable = aZ.enumerable || !1, aZ.configurable = !0, "value" in aZ && (aZ.writable = !0), Object.defineProperty(ZZ, IZ(aZ.key), aZ)
      }
    }

    function GZ(ZZ, fZ) {
      var QZ = "undefined" != typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
      if (!QZ) {
        if (Array.isArray(ZZ) || (QZ = KZ(ZZ)) || fZ && ZZ && "number" == typeof ZZ.length) {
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

    function pZ(ZZ, fZ, QZ) {
      return (fZ = IZ(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function yZ(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function rZ(ZZ) {
      for (var fZ = 1; fZ < arguments.length; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? yZ(Object(QZ), !0).forEach((function(fZ) {
          pZ(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : yZ(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }

    function NZ(ZZ, fZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return ZZ
      }(ZZ) || function(ZZ, fZ) {
        var QZ = null == ZZ ? null : "undefined" != typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
        if (null != QZ) {
          var aZ, sZ, GZ, pZ, yZ = [],
            rZ = !0,
            NZ = !1;
          try {
            if (GZ = (QZ = QZ.call(ZZ)).next, 0 === fZ) {
              if (Object(QZ) !== QZ) return;
              rZ = !1
            } else
              for (; !(rZ = (aZ = GZ.call(QZ)).done) && (yZ.push(aZ.value), yZ.length !== fZ); rZ = !0);
          } catch (ZZ) {
            NZ = !0, sZ = ZZ
          } finally {
            try {
              if (!rZ && null != QZ.return && (pZ = QZ.return(), Object(pZ) !== pZ)) return
            } finally {
              if (NZ) throw sZ
            }
          }
          return yZ
        }
      }(ZZ, fZ) || KZ(ZZ, fZ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gZ(ZZ) {
      return function(ZZ) {
        if (Array.isArray(ZZ)) return aZ(ZZ)
      }(ZZ) || function(ZZ) {
        if ("undefined" != typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
      }(ZZ) || KZ(ZZ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IZ(ZZ) {
      var fZ = function(ZZ, fZ) {
        if ("object" != typeof ZZ || !ZZ) return ZZ;
        var QZ = ZZ[Symbol.toPrimitive];
        if (void 0 !== QZ) {
          var aZ = QZ.call(ZZ, fZ || "default");
          if ("object" != typeof aZ) return aZ;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === fZ ? String : Number)(ZZ)
      }(ZZ, "string");
      return "symbol" == typeof fZ ? fZ : fZ + ""
    }

    function CZ(ZZ) {
      return CZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
        return typeof ZZ
      } : function(ZZ) {
        return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
      }, CZ(ZZ)
    }

    function KZ(ZZ, fZ) {
      if (ZZ) {
        if ("string" == typeof ZZ) return aZ(ZZ, fZ);
        var QZ = {}.toString.call(ZZ).slice(8, -1);
        return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? aZ(ZZ, fZ) : void 0
      }
    }
    QZ.r(fZ), QZ.d(fZ, {
      api: () => jQ,
      config: () => ss,
      counter: () => Ks,
      dom: () => ps,
      findIconDefinition: () => rs,
      icon: () => gs,
      layer: () => Is,
      library: () => Gs,
      noAuto: () => as,
      parse: () => ys,
      text: () => Cs,
      toHtml: () => Ns
    });
    var vZ = function() {},
      uZ = {},
      qZ = {},
      zZ = null,
      hZ = {
        mark: vZ,
        measure: vZ
      };
    try {
      "undefined" !== typeof window && (uZ = window), "undefined" !== typeof document && (qZ = document), "undefined" !== typeof MutationObserver && (zZ = MutationObserver), "undefined" !== typeof performance && (hZ = performance)
    } catch (OZ) {}
    var oZ, nZ, JZ = (uZ.navigator || {}).userAgent,
      cZ = void 0 === JZ ? "" : JZ,
      bZ = uZ,
      AZ = qZ,
      WZ = zZ,
      SZ = hZ,
      LZ = (bZ.document, !!AZ.documentElement && !!AZ.head && "function" === typeof AZ.addEventListener && "function" === typeof AZ.createElement),
      eZ = ~cZ.indexOf("MSIE") || ~cZ.indexOf("Trident/"),
      MZ = {
        classic: {
          fa: "solid",
          fas: "solid",
          "fa-solid": "solid",
          far: "regular",
          "fa-regular": "regular",
          fal: "light",
          "fa-light": "light",
          fat: "thin",
          "fa-thin": "thin",
          fab: "brands",
          "fa-brands": "brands"
        },
        duotone: {
          fa: "solid",
          fad: "solid",
          "fa-solid": "solid",
          "fa-duotone": "solid",
          fadr: "regular",
          "fa-regular": "regular",
          fadl: "light",
          "fa-light": "light",
          fadt: "thin",
          "fa-thin": "thin"
        },
        sharp: {
          fa: "solid",
          fass: "solid",
          "fa-solid": "solid",
          fasr: "regular",
          "fa-regular": "regular",
          fasl: "light",
          "fa-light": "light",
          fast: "thin",
          "fa-thin": "thin"
        },
        "sharp-duotone": {
          fa: "solid",
          fasds: "solid",
          "fa-solid": "solid",
          fasdr: "regular",
          "fa-regular": "regular",
          fasdl: "light",
          "fa-light": "light",
          fasdt: "thin",
          "fa-thin": "thin"
        },
        slab: {
          "fa-regular": "regular",
          faslr: "regular"
        },
        "slab-press": {
          "fa-regular": "regular",
          faslpr: "regular"
        },
        thumbprint: {
          "fa-light": "light",
          fatl: "light"
        },
        whiteboard: {
          "fa-semibold": "semibold",
          fawsb: "semibold"
        },
        notdog: {
          "fa-solid": "solid",
          fans: "solid"
        },
        "notdog-duo": {
          "fa-solid": "solid",
          fands: "solid"
        },
        etch: {
          "fa-solid": "solid",
          faes: "solid"
        },
        graphite: {
          "fa-thin": "thin",
          fagt: "thin"
        },
        jelly: {
          "fa-regular": "regular",
          fajr: "regular"
        },
        "jelly-fill": {
          "fa-regular": "regular",
          fajfr: "regular"
        },
        "jelly-duo": {
          "fa-regular": "regular",
          fajdr: "regular"
        },
        chisel: {
          "fa-regular": "regular",
          facr: "regular"
        },
        utility: {
          "fa-semibold": "semibold",
          fausb: "semibold"
        },
        "utility-duo": {
          "fa-semibold": "semibold",
          faudsb: "semibold"
        },
        "utility-fill": {
          "fa-semibold": "semibold",
          faufsb: "semibold"
        }
      },
      XZ = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      dZ = "classic",
      EZ = "duotone",
      tZ = "sharp",
      iZ = "sharp-duotone",
      HZ = "chisel",
      PZ = "etch",
      UZ = "graphite",
      kZ = "jelly",
      VZ = "jelly-duo",
      DZ = "jelly-fill",
      YZ = "notdog",
      OZ = "notdog-duo",
      FZ = "slab",
      TZ = "slab-press",
      RZ = "thumbprint",
      mZ = "utility",
      lZ = "utility-duo",
      xZ = "utility-fill",
      wZ = "whiteboard",
      jZ = [dZ, EZ, tZ, iZ, HZ, PZ, UZ, kZ, VZ, DZ, YZ, OZ, FZ, TZ, RZ, mZ, lZ, xZ, wZ],
      BZ = (pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(oZ = {}, dZ, "Classic"), EZ, "Duotone"), tZ, "Sharp"), iZ, "Sharp Duotone"), HZ, "Chisel"), PZ, "Etch"), UZ, "Graphite"), kZ, "Jelly"), VZ, "Jelly Duo"), DZ, "Jelly Fill"), pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(oZ, YZ, "Notdog"), OZ, "Notdog Duo"), FZ, "Slab"), TZ, "Slab Press"), RZ, "Thumbprint"), mZ, "Utility"), lZ, "Utility Duo"), xZ, "Utility Fill"), wZ, "Whiteboard"), new Map([
        ["classic", {
          defaultShortPrefixId: "fas",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin", "brands"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["duotone", {
          defaultShortPrefixId: "fad",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp", {
          defaultShortPrefixId: "fass",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp-duotone", {
          defaultShortPrefixId: "fasds",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["chisel", {
          defaultShortPrefixId: "facr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["etch", {
          defaultShortPrefixId: "faes",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["graphite", {
          defaultShortPrefixId: "fagt",
          defaultStyleId: "thin",
          styleIds: ["thin"],
          futureStyleIds: [],
          defaultFontWeight: 100
        }],
        ["jelly", {
          defaultShortPrefixId: "fajr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-duo", {
          defaultShortPrefixId: "fajdr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-fill", {
          defaultShortPrefixId: "fajfr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["notdog", {
          defaultShortPrefixId: "fans",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["notdog-duo", {
          defaultShortPrefixId: "fands",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["slab", {
          defaultShortPrefixId: "faslr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["slab-press", {
          defaultShortPrefixId: "faslpr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["thumbprint", {
          defaultShortPrefixId: "fatl",
          defaultStyleId: "light",
          styleIds: ["light"],
          futureStyleIds: [],
          defaultFontWeight: 300
        }],
        ["utility", {
          defaultShortPrefixId: "fausb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-duo", {
          defaultShortPrefixId: "faudsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-fill", {
          defaultShortPrefixId: "faufsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["whiteboard", {
          defaultShortPrefixId: "fawsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }]
      ])),
      Zf = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      ff = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Qf = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      af = (pZ(pZ({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      sf = {
        "kit-duotone": "fakd"
      },
      Gf = "duotone-group",
      pf = "swap-opacity",
      yf = "primary",
      rf = "secondary",
      Nf = (pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(nZ = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(pZ(nZ, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), pZ(pZ({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        classic: {
          fab: "fa-brands",
          fad: "fa-duotone",
          fal: "fa-light",
          far: "fa-regular",
          fas: "fa-solid",
          fat: "fa-thin"
        },
        duotone: {
          fadr: "fa-regular",
          fadl: "fa-light",
          fadt: "fa-thin"
        },
        sharp: {
          fass: "fa-solid",
          fasr: "fa-regular",
          fasl: "fa-light",
          fast: "fa-thin"
        },
        "sharp-duotone": {
          fasds: "fa-solid",
          fasdr: "fa-regular",
          fasdl: "fa-light",
          fasdt: "fa-thin"
        },
        slab: {
          faslr: "fa-regular"
        },
        "slab-press": {
          faslpr: "fa-regular"
        },
        whiteboard: {
          fawsb: "fa-semibold"
        },
        thumbprint: {
          fatl: "fa-light"
        },
        notdog: {
          fans: "fa-solid"
        },
        "notdog-duo": {
          fands: "fa-solid"
        },
        etch: {
          faes: "fa-solid"
        },
        graphite: {
          fagt: "fa-thin"
        },
        jelly: {
          fajr: "fa-regular"
        },
        "jelly-fill": {
          fajfr: "fa-regular"
        },
        "jelly-duo": {
          fajdr: "fa-regular"
        },
        chisel: {
          facr: "fa-regular"
        },
        utility: {
          fausb: "fa-semibold"
        },
        "utility-duo": {
          faudsb: "fa-semibold"
        },
        "utility-fill": {
          faufsb: "fa-semibold"
        }
      }),
      gf = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      If = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Cf = If.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Kf = [].concat(gZ(Object.keys({
        classic: ["fas", "far", "fal", "fat", "fad"],
        duotone: ["fadr", "fadl", "fadt"],
        sharp: ["fass", "fasr", "fasl", "fast"],
        "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"],
        slab: ["faslr"],
        "slab-press": ["faslpr"],
        whiteboard: ["fawsb"],
        thumbprint: ["fatl"],
        notdog: ["fans"],
        "notdog-duo": ["fands"],
        etch: ["faes"],
        graphite: ["fagt"],
        jelly: ["fajr"],
        "jelly-fill": ["fajfr"],
        "jelly-duo": ["fajdr"],
        chisel: ["facr"],
        utility: ["fausb"],
        "utility-duo": ["faudsb"],
        "utility-fill": ["faufsb"]
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Gf, pf, yf, rf]).concat(If.map((function(ZZ) {
        return "".concat(ZZ, "x")
      }))).concat(Cf.map((function(ZZ) {
        return "w-".concat(ZZ)
      }))),
      vf = "___FONT_AWESOME___",
      uf = "svg-inline--fa",
      qf = "data-fa-i2svg",
      zf = "data-fa-pseudo-element",
      hf = "data-prefix",
      of = "data-icon",
      nf = "fontawesome-i2svg",
      Jf = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      bf = ["::before", "::after", ":before", ":after"],
      Af = function() {
        try {
          return !0
        } catch (ZZ) {
          return !1
        }
      }();

    function Wf(ZZ) {
      return new Proxy(ZZ, {
        get: function(ZZ, fZ) {
          return fZ in ZZ ? ZZ[fZ] : ZZ[dZ]
        }
      })
    }
    var Sf = rZ({}, MZ);
    Sf[dZ] = rZ(rZ(rZ(rZ({}, {
      "fa-duotone": "duotone"
    }), MZ[dZ]), ff), Qf);
    var Lf = Wf(Sf),
      ef = rZ({}, {
        chisel: {
          regular: "facr"
        },
        classic: {
          brands: "fab",
          light: "fal",
          regular: "far",
          solid: "fas",
          thin: "fat"
        },
        duotone: {
          light: "fadl",
          regular: "fadr",
          solid: "fad",
          thin: "fadt"
        },
        etch: {
          solid: "faes"
        },
        graphite: {
          thin: "fagt"
        },
        jelly: {
          regular: "fajr"
        },
        "jelly-duo": {
          regular: "fajdr"
        },
        "jelly-fill": {
          regular: "fajfr"
        },
        notdog: {
          solid: "fans"
        },
        "notdog-duo": {
          solid: "fands"
        },
        sharp: {
          light: "fasl",
          regular: "fasr",
          solid: "fass",
          thin: "fast"
        },
        "sharp-duotone": {
          light: "fasdl",
          regular: "fasdr",
          solid: "fasds",
          thin: "fasdt"
        },
        slab: {
          regular: "faslr"
        },
        "slab-press": {
          regular: "faslpr"
        },
        thumbprint: {
          light: "fatl"
        },
        utility: {
          semibold: "fausb"
        },
        "utility-duo": {
          semibold: "faudsb"
        },
        "utility-fill": {
          semibold: "faufsb"
        },
        whiteboard: {
          semibold: "fawsb"
        }
      });
    ef[dZ] = rZ(rZ(rZ(rZ({}, {
      duotone: "fad"
    }), ef[dZ]), af), sf);
    var Mf = Wf(ef),
      Xf = rZ({}, Nf);
    Xf[dZ] = rZ(rZ({}, Xf[dZ]), {
      fak: "fa-kit"
    });
    var df = Wf(Xf),
      Ef = rZ({}, {
        classic: {
          "fa-brands": "fab",
          "fa-duotone": "fad",
          "fa-light": "fal",
          "fa-regular": "far",
          "fa-solid": "fas",
          "fa-thin": "fat"
        },
        duotone: {
          "fa-regular": "fadr",
          "fa-light": "fadl",
          "fa-thin": "fadt"
        },
        sharp: {
          "fa-solid": "fass",
          "fa-regular": "fasr",
          "fa-light": "fasl",
          "fa-thin": "fast"
        },
        "sharp-duotone": {
          "fa-solid": "fasds",
          "fa-regular": "fasdr",
          "fa-light": "fasdl",
          "fa-thin": "fasdt"
        },
        slab: {
          "fa-regular": "faslr"
        },
        "slab-press": {
          "fa-regular": "faslpr"
        },
        whiteboard: {
          "fa-semibold": "fawsb"
        },
        thumbprint: {
          "fa-light": "fatl"
        },
        notdog: {
          "fa-solid": "fans"
        },
        "notdog-duo": {
          "fa-solid": "fands"
        },
        etch: {
          "fa-solid": "faes"
        },
        graphite: {
          "fa-thin": "fagt"
        },
        jelly: {
          "fa-regular": "fajr"
        },
        "jelly-fill": {
          "fa-regular": "fajfr"
        },
        "jelly-duo": {
          "fa-regular": "fajdr"
        },
        chisel: {
          "fa-regular": "facr"
        },
        utility: {
          "fa-semibold": "fausb"
        },
        "utility-duo": {
          "fa-semibold": "faudsb"
        },
        "utility-fill": {
          "fa-semibold": "faufsb"
        }
      });
    Ef[dZ] = rZ(rZ({}, Ef[dZ]), {
      "fa-kit": "fak"
    });
    Wf(Ef);
    var tf = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Hf = "fa-layers-text",
      Pf = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Uf = (Wf(rZ({}, {
        classic: {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        duotone: {
          900: "fad",
          400: "fadr",
          300: "fadl",
          100: "fadt"
        },
        sharp: {
          900: "fass",
          400: "fasr",
          300: "fasl",
          100: "fast"
        },
        "sharp-duotone": {
          900: "fasds",
          400: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        slab: {
          400: "faslr"
        },
        "slab-press": {
          400: "faslpr"
        },
        whiteboard: {
          600: "fawsb"
        },
        thumbprint: {
          300: "fatl"
        },
        notdog: {
          900: "fans"
        },
        "notdog-duo": {
          900: "fands"
        },
        etch: {
          900: "faes"
        },
        graphite: {
          100: "fagt"
        },
        chisel: {
          400: "facr"
        },
        jelly: {
          400: "fajr"
        },
        "jelly-fill": {
          400: "fajfr"
        },
        "jelly-duo": {
          400: "fajdr"
        },
        utility: {
          600: "fausb"
        },
        "utility-duo": {
          600: "faudsb"
        },
        "utility-fill": {
          600: "faufsb"
        }
      })), ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"]),
      kf = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Vf = [].concat(gZ(["kit"]), gZ(Kf)),
      Df = bZ.FontAwesomeConfig || {};
    if (AZ && "function" === typeof AZ.querySelector) {
      [
        ["data-family-prefix", "familyPrefix"],
        ["data-css-prefix", "cssPrefix"],
        ["data-family-default", "familyDefault"],
        ["data-style-default", "styleDefault"],
        ["data-replacement-class", "replacementClass"],
        ["data-auto-replace-svg", "autoReplaceSvg"],
        ["data-auto-add-css", "autoAddCss"],
        ["data-search-pseudo-elements", "searchPseudoElements"],
        ["data-search-pseudo-elements-warnings", "searchPseudoElementsWarnings"],
        ["data-search-pseudo-elements-full-scan", "searchPseudoElementsFullScan"],
        ["data-observe-mutations", "observeMutations"],
        ["data-mutate-approach", "mutateApproach"],
        ["data-keep-original-source", "keepOriginalSource"],
        ["data-measure-performance", "measurePerformance"],
        ["data-show-missing-icons", "showMissingIcons"]
      ].forEach((function(ZZ) {
        var fZ = NZ(ZZ, 2),
          QZ = fZ[0],
          aZ = fZ[1],
          sZ = function(ZZ) {
            return "" === ZZ || "false" !== ZZ && ("true" === ZZ || ZZ)
          }(function(ZZ) {
            var fZ = AZ.querySelector("script[" + ZZ + "]");
            if (fZ) return fZ.getAttribute(ZZ)
          }(QZ));
        void 0 !== sZ && null !== sZ && (Df[aZ] = sZ)
      }))
    }
    var Yf = {
      styleDefault: "solid",
      familyDefault: dZ,
      cssPrefix: "fa",
      replacementClass: uf,
      autoReplaceSvg: !0,
      autoAddCss: !0,
      searchPseudoElements: !1,
      searchPseudoElementsWarnings: !0,
      searchPseudoElementsFullScan: !1,
      observeMutations: !0,
      mutateApproach: "async",
      keepOriginalSource: !0,
      measurePerformance: !1,
      showMissingIcons: !0
    };
    Df.familyPrefix && (Df.cssPrefix = Df.familyPrefix);
    var Of = rZ(rZ({}, Yf), Df);
    Of.autoReplaceSvg || (Of.observeMutations = !1);
    var Ff = {};
    Object.keys(Yf).forEach((function(ZZ) {
      Object.defineProperty(Ff, ZZ, {
        enumerable: !0,
        set: function(fZ) {
          Of[ZZ] = fZ, Tf.forEach((function(ZZ) {
            return ZZ(Ff)
          }))
        },
        get: function() {
          return Of[ZZ]
        }
      })
    })), Object.defineProperty(Ff, "familyPrefix", {
      enumerable: !0,
      set: function(ZZ) {
        Of.cssPrefix = ZZ, Tf.forEach((function(ZZ) {
          return ZZ(Ff)
        }))
      },
      get: function() {
        return Of.cssPrefix
      }
    }), bZ.FontAwesomeConfig = Ff;
    var Tf = [];
    var Rf = 16,
      mf = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function lf() {
      for (var ZZ = 12, fZ = ""; ZZ-- > 0;) fZ += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return fZ
    }

    function xf(ZZ) {
      for (var fZ = [], QZ = (ZZ || []).length >>> 0; QZ--;) fZ[QZ] = ZZ[QZ];
      return fZ
    }

    function wf(ZZ) {
      return ZZ.classList ? xf(ZZ.classList) : (ZZ.getAttribute("class") || "").split(" ").filter((function(ZZ) {
        return ZZ
      }))
    }

    function jf(ZZ) {
      return "".concat(ZZ).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Bf(ZZ) {
      return Object.keys(ZZ || {}).reduce((function(fZ, QZ) {
        return fZ + "".concat(QZ, ": ").concat(ZZ[QZ].trim(), ";")
      }), "")
    }

    function ZQ(ZZ) {
      return ZZ.size !== mf.size || ZZ.x !== mf.x || ZZ.y !== mf.y || ZZ.rotate !== mf.rotate || ZZ.flipX || ZZ.flipY
    }

    function fQ() {
      var ZZ = "fa",
        fZ = uf,
        QZ = Ff.cssPrefix,
        aZ = Ff.replacementClass,
        sZ = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (QZ !== ZZ || aZ !== fZ) {
        var GZ = new RegExp("\\.".concat(ZZ, "\\-"), "g"),
          pZ = new RegExp("\\--".concat(ZZ, "\\-"), "g"),
          yZ = new RegExp("\\.".concat(fZ), "g");
        sZ = sZ.replace(GZ, ".".concat(QZ, "-")).replace(pZ, "--".concat(QZ, "-")).replace(yZ, ".".concat(aZ))
      }
      return sZ
    }
    var QQ = !1;

    function aQ() {
      Ff.autoAddCss && !QQ && (! function(ZZ) {
        if (ZZ && LZ) {
          var fZ = AZ.createElement("style");
          fZ.setAttribute("type", "text/css"), fZ.innerHTML = ZZ;
          for (var QZ = AZ.head.childNodes, aZ = null, sZ = QZ.length - 1; sZ > -1; sZ--) {
            var GZ = QZ[sZ],
              pZ = (GZ.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(pZ) > -1 && (aZ = GZ)
          }
          AZ.head.insertBefore(fZ, aZ)
        }
      }(fQ()), QQ = !0)
    }
    var sQ = {
        mixout: function() {
          return {
            dom: {
              css: fQ,
              insertCss: aQ
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              aQ()
            },
            beforeI2svg: function() {
              aQ()
            }
          }
        }
      },
      GQ = bZ || {};
    GQ[vf] || (GQ[vf] = {}), GQ[vf].styles || (GQ[vf].styles = {}), GQ[vf].hooks || (GQ[vf].hooks = {}), GQ[vf].shims || (GQ[vf].shims = []);
    var pQ = GQ[vf],
      yQ = [],
      rQ = function() {
        AZ.removeEventListener("DOMContentLoaded", rQ), NQ = 1, yQ.map((function(ZZ) {
          return ZZ()
        }))
      },
      NQ = !1;

    function gQ(ZZ) {
      var fZ = ZZ.tag,
        QZ = ZZ.attributes,
        aZ = void 0 === QZ ? {} : QZ,
        sZ = ZZ.children,
        GZ = void 0 === sZ ? [] : sZ;
      return "string" === typeof ZZ ? jf(ZZ) : "<".concat(fZ, " ").concat(function(ZZ) {
        return Object.keys(ZZ || {}).reduce((function(fZ, QZ) {
          return fZ + "".concat(QZ, '="').concat(jf(ZZ[QZ]), '" ')
        }), "").trim()
      }(aZ), ">").concat(GZ.map(gQ).join(""), "</").concat(fZ, ">")
    }

    function IQ(ZZ, fZ, QZ) {
      if (ZZ && ZZ[fZ] && ZZ[fZ][QZ]) return {
        prefix: fZ,
        iconName: QZ,
        icon: ZZ[fZ][QZ]
      }
    }
    LZ && ((NQ = (AZ.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(AZ.readyState)) || AZ.addEventListener("DOMContentLoaded", rQ));
    var CQ = function(ZZ, fZ, QZ, aZ) {
      var sZ, GZ, pZ, yZ = Object.keys(ZZ),
        rZ = yZ.length,
        NZ = void 0 !== aZ ? function(ZZ, fZ) {
          return function(QZ, aZ, sZ, GZ) {
            return ZZ.call(fZ, QZ, aZ, sZ, GZ)
          }
        }(fZ, aZ) : fZ;
      for (void 0 === QZ ? (sZ = 1, pZ = ZZ[yZ[0]]) : (sZ = 0, pZ = QZ); sZ < rZ; sZ++) pZ = NZ(pZ, ZZ[GZ = yZ[sZ]], GZ, ZZ);
      return pZ
    };

    function KQ(ZZ) {
      return 1 !== gZ(ZZ).length ? null : ZZ.codePointAt(0).toString(16)
    }

    function vQ(ZZ) {
      return Object.keys(ZZ).reduce((function(fZ, QZ) {
        var aZ = ZZ[QZ];
        return !!aZ.icon ? fZ[aZ.iconName] = aZ.icon : fZ[QZ] = aZ, fZ
      }), {})
    }

    function uQ(ZZ, fZ) {
      var QZ = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        aZ = void 0 !== QZ && QZ,
        sZ = vQ(fZ);
      "function" !== typeof pQ.hooks.addPack || aZ ? pQ.styles[ZZ] = rZ(rZ({}, pQ.styles[ZZ] || {}), sZ) : pQ.hooks.addPack(ZZ, vQ(fZ)), "fas" === ZZ && uQ("fa", fZ)
    }
    var qQ = pQ.styles,
      zQ = pQ.shims,
      hQ = Object.keys(df),
      oQ = hQ.reduce((function(ZZ, fZ) {
        return ZZ[fZ] = Object.keys(df[fZ]), ZZ
      }), {}),
      nQ = null,
      JQ = {},
      cQ = {},
      bQ = {},
      AQ = {},
      WQ = {};

    function SQ(ZZ, fZ) {
      var QZ, aZ = fZ.split("-"),
        sZ = aZ[0],
        GZ = aZ.slice(1).join("-");
      return sZ !== ZZ || "" === GZ || (QZ = GZ, ~Vf.indexOf(QZ)) ? null : GZ
    }
    var LQ, eQ = function() {
      var ZZ = function(ZZ) {
        return CQ(qQ, (function(fZ, QZ, aZ) {
          return fZ[aZ] = CQ(QZ, ZZ, {}), fZ
        }), {})
      };
      JQ = ZZ((function(ZZ, fZ, QZ) {
        (fZ[3] && (ZZ[fZ[3]] = QZ), fZ[2]) && fZ[2].filter((function(ZZ) {
          return "number" === typeof ZZ
        })).forEach((function(fZ) {
          ZZ[fZ.toString(16)] = QZ
        }));
        return ZZ
      })), cQ = ZZ((function(ZZ, fZ, QZ) {
        (ZZ[QZ] = QZ, fZ[2]) && fZ[2].filter((function(ZZ) {
          return "string" === typeof ZZ
        })).forEach((function(fZ) {
          ZZ[fZ] = QZ
        }));
        return ZZ
      })), WQ = ZZ((function(ZZ, fZ, QZ) {
        var aZ = fZ[2];
        return ZZ[QZ] = QZ, aZ.forEach((function(fZ) {
          ZZ[fZ] = QZ
        })), ZZ
      }));
      var fZ = "far" in qQ || Ff.autoFetchSvg,
        QZ = CQ(zQ, (function(ZZ, QZ) {
          var aZ = QZ[0],
            sZ = QZ[1],
            GZ = QZ[2];
          return "far" !== sZ || fZ || (sZ = "fas"), "string" === typeof aZ && (ZZ.names[aZ] = {
            prefix: sZ,
            iconName: GZ
          }), "number" === typeof aZ && (ZZ.unicodes[aZ.toString(16)] = {
            prefix: sZ,
            iconName: GZ
          }), ZZ
        }), {
          names: {},
          unicodes: {}
        });
      bQ = QZ.names, AQ = QZ.unicodes, nQ = tQ(Ff.styleDefault, {
        family: Ff.familyDefault
      })
    };

    function MQ(ZZ, fZ) {
      return (JQ[ZZ] || {})[fZ]
    }

    function XQ(ZZ, fZ) {
      return (WQ[ZZ] || {})[fZ]
    }

    function dQ(ZZ) {
      return bQ[ZZ] || {
        prefix: null,
        iconName: null
      }
    }

    function EQ() {
      return nQ
    }
    LQ = function(ZZ) {
      nQ = tQ(ZZ.styleDefault, {
        family: Ff.familyDefault
      })
    }, Tf.push(LQ), eQ();

    function tQ(ZZ) {
      var fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        QZ = void 0 === fZ ? dZ : fZ,
        aZ = Lf[QZ][ZZ];
      if (QZ === EZ && !ZZ) return "fad";
      var sZ = Mf[QZ][ZZ] || Mf[QZ][aZ],
        GZ = ZZ in pQ.styles ? ZZ : null;
      return sZ || GZ || null
    }

    function iQ(ZZ) {
      return ZZ.sort().filter((function(ZZ, fZ, QZ) {
        return QZ.indexOf(ZZ) === fZ
      }))
    }
    var HQ = gf.concat(Zf);

    function PQ(ZZ) {
      var fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        QZ = void 0 !== fZ && fZ,
        aZ = null,
        sZ = iQ(ZZ.filter((function(ZZ) {
          return HQ.includes(ZZ)
        }))),
        GZ = iQ(ZZ.filter((function(ZZ) {
          return !HQ.includes(ZZ)
        }))),
        pZ = NZ(sZ.filter((function(ZZ) {
          return aZ = ZZ, !XZ.includes(ZZ)
        })), 1)[0],
        yZ = void 0 === pZ ? null : pZ,
        gZ = function(ZZ) {
          var fZ = dZ,
            QZ = hQ.reduce((function(ZZ, fZ) {
              return ZZ[fZ] = "".concat(Ff.cssPrefix, "-").concat(fZ), ZZ
            }), {});
          return jZ.forEach((function(aZ) {
            (ZZ.includes(QZ[aZ]) || ZZ.some((function(ZZ) {
              return oQ[aZ].includes(ZZ)
            }))) && (fZ = aZ)
          })), fZ
        }(sZ),
        IZ = rZ(rZ({}, function(ZZ) {
          var fZ = [],
            QZ = null;
          return ZZ.forEach((function(ZZ) {
            var aZ = SQ(Ff.cssPrefix, ZZ);
            aZ ? QZ = aZ : ZZ && fZ.push(ZZ)
          })), {
            iconName: QZ,
            rest: fZ
          }
        }(GZ)), {}, {
          prefix: tQ(yZ, {
            family: gZ
          })
        });
      return rZ(rZ(rZ({}, IZ), function(ZZ) {
        var fZ = ZZ.values,
          QZ = ZZ.family,
          aZ = ZZ.canonical,
          sZ = ZZ.givenPrefix,
          GZ = void 0 === sZ ? "" : sZ,
          pZ = ZZ.styles,
          yZ = void 0 === pZ ? {} : pZ,
          rZ = ZZ.config,
          NZ = void 0 === rZ ? {} : rZ,
          gZ = QZ === EZ,
          IZ = fZ.includes("fa-duotone") || fZ.includes("fad"),
          CZ = "duotone" === NZ.familyDefault,
          KZ = "fad" === aZ.prefix || "fa-duotone" === aZ.prefix;
        !gZ && (IZ || CZ || KZ) && (aZ.prefix = "fad");
        (fZ.includes("fa-brands") || fZ.includes("fab")) && (aZ.prefix = "fab");
        if (!aZ.prefix && UQ.includes(QZ)) {
          if (Object.keys(yZ).find((function(ZZ) {
              return kQ.includes(ZZ)
            })) || NZ.autoFetchSvg) {
            var vZ = BZ.get(QZ).defaultShortPrefixId;
            aZ.prefix = vZ, aZ.iconName = XQ(aZ.prefix, aZ.iconName) || aZ.iconName
          }
        }
        "fa" !== aZ.prefix && "fa" !== GZ || (aZ.prefix = EQ() || "fas");
        return aZ
      }({
        values: ZZ,
        family: gZ,
        styles: qQ,
        config: Ff,
        canonical: IZ,
        givenPrefix: aZ
      })), function(ZZ, fZ, QZ) {
        var aZ = QZ.prefix,
          sZ = QZ.iconName;
        if (ZZ || !aZ || !sZ) return {
          prefix: aZ,
          iconName: sZ
        };
        var GZ = "fa" === fZ ? dQ(sZ) : {},
          pZ = XQ(aZ, sZ);
        sZ = GZ.iconName || pZ || sZ, "far" !== (aZ = GZ.prefix || aZ) || qQ.far || !qQ.fas || Ff.autoFetchSvg || (aZ = "fas");
        return {
          prefix: aZ,
          iconName: sZ
        }
      }(QZ, aZ, IZ))
    }
    var UQ = jZ.filter((function(ZZ) {
        return ZZ !== dZ || ZZ !== EZ
      })),
      kQ = Object.keys(Nf).filter((function(ZZ) {
        return ZZ !== dZ
      })).map((function(ZZ) {
        return Object.keys(Nf[ZZ])
      })).flat();
    var VQ = function() {
        return function(ZZ, fZ, QZ) {
          return fZ && sZ(ZZ.prototype, fZ), QZ && sZ(ZZ, QZ), Object.defineProperty(ZZ, "prototype", {
            writable: !1
          }), ZZ
        }((function ZZ() {
          ! function(ZZ, fZ) {
            if (!(ZZ instanceof fZ)) throw new TypeError("Cannot call a class as a function")
          }(this, ZZ), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ZZ = this, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
            var sZ = QZ.reduce(this._pullDefinitions, {});
            Object.keys(sZ).forEach((function(fZ) {
              ZZ.definitions[fZ] = rZ(rZ({}, ZZ.definitions[fZ] || {}), sZ[fZ]), uQ(fZ, sZ[fZ]);
              var QZ = df[dZ][fZ];
              QZ && uQ(QZ, sZ[fZ]), eQ()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ZZ, fZ) {
            var QZ = fZ.prefix && fZ.iconName && fZ.icon ? {
              0: fZ
            } : fZ;
            return Object.keys(QZ).map((function(fZ) {
              var aZ = QZ[fZ],
                sZ = aZ.prefix,
                GZ = aZ.iconName,
                pZ = aZ.icon,
                yZ = pZ[2];
              ZZ[sZ] || (ZZ[sZ] = {}), yZ.length > 0 && yZ.forEach((function(fZ) {
                "string" === typeof fZ && (ZZ[sZ][fZ] = pZ)
              })), ZZ[sZ][GZ] = pZ
            })), ZZ
          }
        }])
      }(),
      DQ = [],
      YQ = {},
      OQ = {},
      FQ = Object.keys(OQ);

    function TQ(ZZ, fZ) {
      for (var QZ = arguments.length, aZ = new Array(QZ > 2 ? QZ - 2 : 0), sZ = 2; sZ < QZ; sZ++) aZ[sZ - 2] = arguments[sZ];
      return (YQ[ZZ] || []).forEach((function(ZZ) {
        fZ = ZZ.apply(null, [fZ].concat(aZ))
      })), fZ
    }

    function RQ(ZZ) {
      for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
      (YQ[ZZ] || []).forEach((function(ZZ) {
        ZZ.apply(null, QZ)
      }))
    }

    function mQ() {
      var ZZ = arguments[0],
        fZ = Array.prototype.slice.call(arguments, 1);
      return OQ[ZZ] ? OQ[ZZ].apply(null, fZ) : void 0
    }

    function lQ(ZZ) {
      "fa" === ZZ.prefix && (ZZ.prefix = "fas");
      var fZ = ZZ.iconName,
        QZ = ZZ.prefix || EQ();
      if (fZ) return fZ = XQ(QZ, fZ) || fZ, IQ(xQ.definitions, QZ, fZ) || IQ(pQ.styles, QZ, fZ)
    }
    var xQ = new VQ,
      wQ = {
        i2svg: function() {
          var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LZ ? (RQ("beforeI2svg", ZZ), mQ("pseudoElements2svg", ZZ), mQ("i2svg", ZZ)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ZZ, fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QZ = fZ.autoReplaceSvgRoot;
          !1 === Ff.autoReplaceSvg && (Ff.autoReplaceSvg = !0), Ff.observeMutations = !0, ZZ = function() {
            BQ({
              autoReplaceSvgRoot: QZ
            }), RQ("watch", fZ)
          }, LZ && (NQ ? setTimeout(ZZ, 0) : yQ.push(ZZ))
        }
      },
      jQ = {
        noAuto: function() {
          Ff.autoReplaceSvg = !1, Ff.observeMutations = !1, RQ("noAuto")
        },
        config: Ff,
        dom: wQ,
        parse: {
          icon: function(ZZ) {
            if (null === ZZ) return null;
            if ("object" === CZ(ZZ) && ZZ.prefix && ZZ.iconName) return {
              prefix: ZZ.prefix,
              iconName: XQ(ZZ.prefix, ZZ.iconName) || ZZ.iconName
            };
            if (Array.isArray(ZZ) && 2 === ZZ.length) {
              var fZ = 0 === ZZ[1].indexOf("fa-") ? ZZ[1].slice(3) : ZZ[1],
                QZ = tQ(ZZ[0]);
              return {
                prefix: QZ,
                iconName: XQ(QZ, fZ) || fZ
              }
            }
            if ("string" === typeof ZZ && (ZZ.indexOf("".concat(Ff.cssPrefix, "-")) > -1 || ZZ.match(tf))) {
              var aZ = PQ(ZZ.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: aZ.prefix || EQ(),
                iconName: XQ(aZ.prefix, aZ.iconName) || aZ.iconName
              }
            }
            if ("string" === typeof ZZ) {
              var sZ = EQ();
              return {
                prefix: sZ,
                iconName: XQ(sZ, ZZ) || ZZ
              }
            }
          }
        },
        library: xQ,
        findIconDefinition: lQ,
        toHtml: gQ
      },
      BQ = function() {
        var ZZ = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          fZ = void 0 === ZZ ? AZ : ZZ;
        (Object.keys(pQ.styles).length > 0 || Ff.autoFetchSvg) && LZ && Ff.autoReplaceSvg && jQ.dom.i2svg({
          node: fZ
        })
      };

    function Za(ZZ, fZ) {
      return Object.defineProperty(ZZ, "abstract", {
        get: fZ
      }), Object.defineProperty(ZZ, "html", {
        get: function() {
          return ZZ.abstract.map((function(ZZ) {
            return gQ(ZZ)
          }))
        }
      }), Object.defineProperty(ZZ, "node", {
        get: function() {
          if (LZ) {
            var fZ = AZ.createElement("div");
            return fZ.innerHTML = ZZ.html, fZ.children
          }
        }
      }), ZZ
    }

    function fa(ZZ) {
      var fZ = ZZ.icons,
        QZ = fZ.main,
        aZ = fZ.mask,
        sZ = ZZ.prefix,
        GZ = ZZ.iconName,
        pZ = ZZ.transform,
        yZ = ZZ.symbol,
        NZ = ZZ.maskId,
        gZ = ZZ.extra,
        IZ = ZZ.watchable,
        CZ = void 0 !== IZ && IZ,
        KZ = aZ.found ? aZ : QZ,
        vZ = KZ.width,
        uZ = KZ.height,
        qZ = [Ff.replacementClass, GZ ? "".concat(Ff.cssPrefix, "-").concat(GZ) : ""].filter((function(ZZ) {
          return -1 === gZ.classes.indexOf(ZZ)
        })).filter((function(ZZ) {
          return "" !== ZZ || !!ZZ
        })).concat(gZ.classes).join(" "),
        zZ = {
          children: [],
          attributes: rZ(rZ({}, gZ.attributes), {}, {
            "data-prefix": sZ,
            "data-icon": GZ,
            class: qZ,
            role: gZ.attributes.role || "img",
            viewBox: "0 0 ".concat(vZ, " ").concat(uZ)
          })
        };
      (function(ZZ) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(fZ) {
          return fZ in ZZ
        }))
      })(gZ.attributes) || gZ.attributes["aria-hidden"] || (zZ.attributes["aria-hidden"] = "true"), CZ && (zZ.attributes[qf] = "");
      var hZ = rZ(rZ({}, zZ), {}, {
          prefix: sZ,
          iconName: GZ,
          main: QZ,
          mask: aZ,
          maskId: NZ,
          transform: pZ,
          symbol: yZ,
          styles: rZ({}, gZ.styles)
        }),
        oZ = aZ.found && QZ.found ? mQ("generateAbstractMask", hZ) || {
          children: [],
          attributes: {}
        } : mQ("generateAbstractIcon", hZ) || {
          children: [],
          attributes: {}
        },
        nZ = oZ.children,
        JZ = oZ.attributes;
      return hZ.children = nZ, hZ.attributes = JZ, yZ ? function(ZZ) {
        var fZ = ZZ.prefix,
          QZ = ZZ.iconName,
          aZ = ZZ.children,
          sZ = ZZ.attributes,
          GZ = ZZ.symbol,
          pZ = !0 === GZ ? "".concat(fZ, "-").concat(Ff.cssPrefix, "-").concat(QZ) : GZ;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: rZ(rZ({}, sZ), {}, {
              id: pZ
            }),
            children: aZ
          }]
        }]
      }(hZ) : function(ZZ) {
        var fZ = ZZ.children,
          QZ = ZZ.main,
          aZ = ZZ.mask,
          sZ = ZZ.attributes,
          GZ = ZZ.styles,
          pZ = ZZ.transform;
        if (ZQ(pZ) && QZ.found && !aZ.found) {
          var yZ = {
            x: QZ.width / QZ.height / 2,
            y: .5
          };
          sZ.style = Bf(rZ(rZ({}, GZ), {}, {
            "transform-origin": "".concat(yZ.x + pZ.x / 16, "em ").concat(yZ.y + pZ.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: sZ,
          children: fZ
        }]
      }(hZ)
    }

    function Qa(ZZ) {
      var fZ = ZZ.content,
        QZ = ZZ.width,
        aZ = ZZ.height,
        sZ = ZZ.transform,
        GZ = ZZ.extra,
        pZ = ZZ.watchable,
        yZ = void 0 !== pZ && pZ,
        NZ = rZ(rZ({}, GZ.attributes), {}, {
          class: GZ.classes.join(" ")
        });
      yZ && (NZ[qf] = "");
      var gZ = rZ({}, GZ.styles);
      ZQ(sZ) && (gZ.transform = function(ZZ) {
        var fZ = ZZ.transform,
          QZ = ZZ.width,
          aZ = void 0 === QZ ? 16 : QZ,
          sZ = ZZ.height,
          GZ = void 0 === sZ ? 16 : sZ,
          pZ = ZZ.startCentered,
          yZ = void 0 !== pZ && pZ,
          rZ = "";
        return rZ += yZ && eZ ? "translate(".concat(fZ.x / Rf - aZ / 2, "em, ").concat(fZ.y / Rf - GZ / 2, "em) ") : yZ ? "translate(calc(-50% + ".concat(fZ.x / Rf, "em), calc(-50% + ").concat(fZ.y / Rf, "em)) ") : "translate(".concat(fZ.x / Rf, "em, ").concat(fZ.y / Rf, "em) "), rZ += "scale(".concat(fZ.size / Rf * (fZ.flipX ? -1 : 1), ", ").concat(fZ.size / Rf * (fZ.flipY ? -1 : 1), ") "), rZ + "rotate(".concat(fZ.rotate, "deg) ")
      }({
        transform: sZ,
        startCentered: !0,
        width: QZ,
        height: aZ
      }), gZ["-webkit-transform"] = gZ.transform);
      var IZ = Bf(gZ);
      IZ.length > 0 && (NZ.style = IZ);
      var CZ = [];
      return CZ.push({
        tag: "span",
        attributes: NZ,
        children: [fZ]
      }), CZ
    }
    var aa = pQ.styles;

    function sa(ZZ) {
      var fZ = ZZ[0],
        QZ = ZZ[1],
        aZ = NZ(ZZ.slice(4), 1)[0];
      return {
        found: !0,
        width: fZ,
        height: QZ,
        icon: Array.isArray(aZ) ? {
          tag: "g",
          attributes: {
            class: "".concat(Ff.cssPrefix, "-").concat(kf.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Ff.cssPrefix, "-").concat(kf.SECONDARY),
              fill: "currentColor",
              d: aZ[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Ff.cssPrefix, "-").concat(kf.PRIMARY),
              fill: "currentColor",
              d: aZ[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: aZ
          }
        }
      }
    }
    var Ga = {
      found: !1,
      width: 512,
      height: 512
    };

    function pa(ZZ, fZ) {
      var QZ = fZ;
      return "fa" === fZ && null !== Ff.styleDefault && (fZ = EQ()), new Promise((function(aZ, sZ) {
        if ("fa" === QZ) {
          var GZ = dQ(ZZ) || {};
          ZZ = GZ.iconName || ZZ, fZ = GZ.prefix || fZ
        }
        if (ZZ && fZ && aa[fZ] && aa[fZ][ZZ]) return aZ(sa(aa[fZ][ZZ]));
        ! function(ZZ, fZ) {
          Af || Ff.showMissingIcons || !ZZ || console.error('Icon with name "'.concat(ZZ, '" and prefix "').concat(fZ, '" is missing.'))
        }(ZZ, fZ), aZ(rZ(rZ({}, Ga), {}, {
          icon: Ff.showMissingIcons && ZZ && mQ("missingIconAbstract") || {}
        }))
      }))
    }
    var ya = function() {},
      ra = Ff.measurePerformance && SZ && SZ.mark && SZ.measure ? SZ : {
        mark: ya,
        measure: ya
      },
      Na = 'FA "7.2.0"',
      ga = function(ZZ) {
        ra.mark("".concat(Na, " ").concat(ZZ, " ends")), ra.measure("".concat(Na, " ").concat(ZZ), "".concat(Na, " ").concat(ZZ, " begins"), "".concat(Na, " ").concat(ZZ, " ends"))
      },
      Ia = function(ZZ) {
        return ra.mark("".concat(Na, " ").concat(ZZ, " begins")),
          function() {
            return ga(ZZ)
          }
      },
      Ca = function() {};

    function Ka(ZZ) {
      return "string" === typeof(ZZ.getAttribute ? ZZ.getAttribute(qf) : null)
    }

    function va(ZZ) {
      return AZ.createElementNS("http://www.w3.org/2000/svg", ZZ)
    }

    function ua(ZZ) {
      return AZ.createElement(ZZ)
    }

    function qa(ZZ) {
      var fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        QZ = void 0 === fZ ? "svg" === ZZ.tag ? va : ua : fZ;
      if ("string" === typeof ZZ) return AZ.createTextNode(ZZ);
      var aZ = QZ(ZZ.tag);
      return Object.keys(ZZ.attributes || []).forEach((function(fZ) {
        aZ.setAttribute(fZ, ZZ.attributes[fZ])
      })), (ZZ.children || []).forEach((function(ZZ) {
        aZ.appendChild(qa(ZZ, {
          ceFn: QZ
        }))
      })), aZ
    }
    var za = {
      replace: function(ZZ) {
        var fZ = ZZ[0];
        if (fZ.parentNode)
          if (ZZ[1].forEach((function(ZZ) {
              fZ.parentNode.insertBefore(qa(ZZ), fZ)
            })), null === fZ.getAttribute(qf) && Ff.keepOriginalSource) {
            var QZ = AZ.createComment(function(ZZ) {
              var fZ = " ".concat(ZZ.outerHTML, " ");
              return "".concat(fZ, "Font Awesome fontawesome.com ")
            }(fZ));
            fZ.parentNode.replaceChild(QZ, fZ)
          } else fZ.remove()
      },
      nest: function(ZZ) {
        var fZ = ZZ[0],
          QZ = ZZ[1];
        if (~wf(fZ).indexOf(Ff.replacementClass)) return za.replace(ZZ);
        var aZ = new RegExp("".concat(Ff.cssPrefix, "-.*"));
        if (delete QZ[0].attributes.id, QZ[0].attributes.class) {
          var sZ = QZ[0].attributes.class.split(" ").reduce((function(ZZ, fZ) {
            return fZ === Ff.replacementClass || fZ.match(aZ) ? ZZ.toSvg.push(fZ) : ZZ.toNode.push(fZ), ZZ
          }), {
            toNode: [],
            toSvg: []
          });
          QZ[0].attributes.class = sZ.toSvg.join(" "), 0 === sZ.toNode.length ? fZ.removeAttribute("class") : fZ.setAttribute("class", sZ.toNode.join(" "))
        }
        var GZ = QZ.map((function(ZZ) {
          return gQ(ZZ)
        })).join("\n");
        fZ.setAttribute(qf, ""), fZ.innerHTML = GZ
      }
    };

    function ha(ZZ) {
      ZZ()
    }

    function oa(ZZ, fZ) {
      var QZ = "function" === typeof fZ ? fZ : Ca;
      if (0 === ZZ.length) QZ();
      else {
        var aZ = ha;
        "async" === Ff.mutateApproach && (aZ = bZ.requestAnimationFrame || ha), aZ((function() {
          var fZ = !0 === Ff.autoReplaceSvg ? za.replace : za[Ff.autoReplaceSvg] || za.replace,
            aZ = Ia("mutate");
          ZZ.map(fZ), aZ(), QZ()
        }))
      }
    }
    var na = !1;

    function Ja() {
      na = !0
    }

    function ca() {
      na = !1
    }
    var ba = null;

    function Aa(ZZ) {
      if (WZ && Ff.observeMutations) {
        var fZ = ZZ.treeCallback,
          QZ = void 0 === fZ ? Ca : fZ,
          aZ = ZZ.nodeCallback,
          sZ = void 0 === aZ ? Ca : aZ,
          GZ = ZZ.pseudoElementsCallback,
          pZ = void 0 === GZ ? Ca : GZ,
          yZ = ZZ.observeMutationsRoot,
          rZ = void 0 === yZ ? AZ : yZ;
        ba = new WZ((function(ZZ) {
          if (!na) {
            var fZ = EQ();
            xf(ZZ).forEach((function(ZZ) {
              if ("childList" === ZZ.type && ZZ.addedNodes.length > 0 && !Ka(ZZ.addedNodes[0]) && (Ff.searchPseudoElements && pZ(ZZ.target), QZ(ZZ.target)), "attributes" === ZZ.type && ZZ.target.parentNode && Ff.searchPseudoElements && pZ([ZZ.target], !0), "attributes" === ZZ.type && Ka(ZZ.target) && ~Uf.indexOf(ZZ.attributeName))
                if ("class" === ZZ.attributeName && function(ZZ) {
                    var fZ = ZZ.getAttribute ? ZZ.getAttribute(hf) : null,
                      QZ = ZZ.getAttribute ? ZZ.getAttribute(of) : null;
                    return fZ && QZ
                  }(ZZ.target)) {
                  var aZ = PQ(wf(ZZ.target)),
                    GZ = aZ.prefix,
                    yZ = aZ.iconName;
                  ZZ.target.setAttribute(hf, GZ || fZ), yZ && ZZ.target.setAttribute(of, yZ)
                } else(rZ = ZZ.target) && rZ.classList && rZ.classList.contains && rZ.classList.contains(Ff.replacementClass) && sZ(ZZ.target);
              var rZ
            }))
          }
        })), LZ && ba.observe(rZ, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Wa(ZZ) {
      var fZ, QZ, aZ = ZZ.getAttribute("data-prefix"),
        sZ = ZZ.getAttribute("data-icon"),
        GZ = void 0 !== ZZ.innerText ? ZZ.innerText.trim() : "",
        pZ = PQ(wf(ZZ));
      return pZ.prefix || (pZ.prefix = EQ()), aZ && sZ && (pZ.prefix = aZ, pZ.iconName = sZ), pZ.iconName && pZ.prefix || (pZ.prefix && GZ.length > 0 && (pZ.iconName = (fZ = pZ.prefix, QZ = ZZ.innerText, (cQ[fZ] || {})[QZ] || MQ(pZ.prefix, KQ(ZZ.innerText)))), !pZ.iconName && Ff.autoFetchSvg && ZZ.firstChild && ZZ.firstChild.nodeType === Node.TEXT_NODE && (pZ.iconName = ZZ.firstChild.data)), pZ
    }

    function Sa(ZZ) {
      var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        QZ = Wa(ZZ),
        aZ = QZ.iconName,
        sZ = QZ.prefix,
        GZ = QZ.rest,
        pZ = function(ZZ) {
          return xf(ZZ.attributes).reduce((function(ZZ, fZ) {
            return "class" !== ZZ.name && "style" !== ZZ.name && (ZZ[fZ.name] = fZ.value), ZZ
          }), {})
        }(ZZ),
        yZ = TQ("parseNodeAttributes", {}, ZZ),
        NZ = fZ.styleParser ? function(ZZ) {
          var fZ = ZZ.getAttribute("style"),
            QZ = [];
          return fZ && (QZ = fZ.split(";").reduce((function(ZZ, fZ) {
            var QZ = fZ.split(":"),
              aZ = QZ[0],
              sZ = QZ.slice(1);
            return aZ && sZ.length > 0 && (ZZ[aZ] = sZ.join(":").trim()), ZZ
          }), {})), QZ
        }(ZZ) : [];
      return rZ({
        iconName: aZ,
        prefix: sZ,
        transform: mf,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: GZ,
          styles: NZ,
          attributes: pZ
        }
      }, yZ)
    }
    var La = pQ.styles;

    function ea(ZZ) {
      var fZ = "nest" === Ff.autoReplaceSvg ? Sa(ZZ, {
        styleParser: !1
      }) : Sa(ZZ);
      return ~fZ.extra.classes.indexOf(Hf) ? mQ("generateLayersText", ZZ, fZ) : mQ("generateSvgReplacementMutation", ZZ, fZ)
    }

    function Ma(ZZ) {
      var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!LZ) return Promise.resolve();
      var QZ = AZ.documentElement.classList,
        aZ = function(ZZ) {
          return QZ.add("".concat(nf, "-").concat(ZZ))
        },
        sZ = function(ZZ) {
          return QZ.remove("".concat(nf, "-").concat(ZZ))
        },
        GZ = Ff.autoFetchSvg ? [].concat(gZ(Zf), gZ(gf)) : XZ.concat(Object.keys(La));
      GZ.includes("fa") || GZ.push("fa");
      var pZ = [".".concat(Hf, ":not([").concat(qf, "])")].concat(GZ.map((function(ZZ) {
        return ".".concat(ZZ, ":not([").concat(qf, "])")
      }))).join(", ");
      if (0 === pZ.length) return Promise.resolve();
      var yZ = [];
      try {
        yZ = xf(ZZ.querySelectorAll(pZ))
      } catch (IZ) {}
      if (!(yZ.length > 0)) return Promise.resolve();
      aZ("pending"), sZ("complete");
      var rZ = Ia("onTree"),
        NZ = yZ.reduce((function(ZZ, fZ) {
          try {
            var QZ = ea(fZ);
            QZ && ZZ.push(QZ)
          } catch (IZ) {
            Af || "MissingIcon" === IZ.name && console.error(IZ)
          }
          return ZZ
        }), []);
      return new Promise((function(ZZ, QZ) {
        Promise.all(NZ).then((function(QZ) {
          oa(QZ, (function() {
            aZ("active"), aZ("complete"), sZ("pending"), "function" === typeof fZ && fZ(), rZ(), ZZ()
          }))
        })).catch((function(ZZ) {
          rZ(), QZ(ZZ)
        }))
      }))
    }

    function Xa(ZZ) {
      var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      ea(ZZ).then((function(ZZ) {
        ZZ && oa([ZZ], fZ)
      }))
    }
    var da = function(ZZ) {
        var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          QZ = fZ.transform,
          aZ = void 0 === QZ ? mf : QZ,
          sZ = fZ.symbol,
          GZ = void 0 !== sZ && sZ,
          pZ = fZ.mask,
          yZ = void 0 === pZ ? null : pZ,
          NZ = fZ.maskId,
          gZ = void 0 === NZ ? null : NZ,
          IZ = fZ.classes,
          CZ = void 0 === IZ ? [] : IZ,
          KZ = fZ.attributes,
          vZ = void 0 === KZ ? {} : KZ,
          uZ = fZ.styles,
          qZ = void 0 === uZ ? {} : uZ;
        if (ZZ) {
          var zZ = ZZ.prefix,
            hZ = ZZ.iconName,
            oZ = ZZ.icon;
          return Za(rZ({
            type: "icon"
          }, ZZ), (function() {
            return RQ("beforeDOMElementCreation", {
              iconDefinition: ZZ,
              params: fZ
            }), fa({
              icons: {
                main: sa(oZ),
                mask: yZ ? sa(yZ.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: zZ,
              iconName: hZ,
              transform: rZ(rZ({}, mf), aZ),
              symbol: GZ,
              maskId: gZ,
              extra: {
                attributes: vZ,
                styles: qZ,
                classes: CZ
              }
            })
          }))
        }
      },
      Ea = {
        mixout: function() {
          return {
            icon: (ZZ = da, function(fZ) {
              var QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                aZ = (fZ || {}).icon ? fZ : lQ(fZ || {}),
                sZ = QZ.mask;
              return sZ && (sZ = (sZ || {}).icon ? sZ : lQ(sZ || {})), ZZ(aZ, rZ(rZ({}, QZ), {}, {
                mask: sZ
              }))
            })
          };
          var ZZ
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ZZ) {
              return ZZ.treeCallback = Ma, ZZ.nodeCallback = Xa, ZZ
            }
          }
        },
        provides: function(ZZ) {
          ZZ.i2svg = function(ZZ) {
            var fZ = ZZ.node,
              QZ = void 0 === fZ ? AZ : fZ,
              aZ = ZZ.callback;
            return Ma(QZ, void 0 === aZ ? function() {} : aZ)
          }, ZZ.generateSvgReplacementMutation = function(ZZ, fZ) {
            var QZ = fZ.iconName,
              aZ = fZ.prefix,
              sZ = fZ.transform,
              GZ = fZ.symbol,
              pZ = fZ.mask,
              yZ = fZ.maskId,
              rZ = fZ.extra;
            return new Promise((function(fZ, gZ) {
              Promise.all([pa(QZ, aZ), pZ.iconName ? pa(pZ.iconName, pZ.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(pZ) {
                var gZ = NZ(pZ, 2),
                  IZ = gZ[0],
                  CZ = gZ[1];
                fZ([ZZ, fa({
                  icons: {
                    main: IZ,
                    mask: CZ
                  },
                  prefix: aZ,
                  iconName: QZ,
                  transform: sZ,
                  symbol: GZ,
                  maskId: yZ,
                  extra: rZ,
                  watchable: !0
                })])
              })).catch(gZ)
            }))
          }, ZZ.generateAbstractIcon = function(ZZ) {
            var fZ, QZ = ZZ.children,
              aZ = ZZ.attributes,
              sZ = ZZ.main,
              GZ = ZZ.transform,
              pZ = Bf(ZZ.styles);
            return pZ.length > 0 && (aZ.style = pZ), ZQ(GZ) && (fZ = mQ("generateAbstractTransformGrouping", {
              main: sZ,
              transform: GZ,
              containerWidth: sZ.width,
              iconWidth: sZ.width
            })), QZ.push(fZ || sZ.icon), {
              children: QZ,
              attributes: aZ
            }
          }
        }
      },
      ta = {
        mixout: function() {
          return {
            layer: function(ZZ) {
              var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                QZ = fZ.classes,
                aZ = void 0 === QZ ? [] : QZ;
              return Za({
                type: "layer"
              }, (function() {
                RQ("beforeDOMElementCreation", {
                  assembler: ZZ,
                  params: fZ
                });
                var QZ = [];
                return ZZ((function(ZZ) {
                  Array.isArray(ZZ) ? ZZ.map((function(ZZ) {
                    QZ = QZ.concat(ZZ.abstract)
                  })) : QZ = QZ.concat(ZZ.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Ff.cssPrefix, "-layers")].concat(gZ(aZ)).join(" ")
                  },
                  children: QZ
                }]
              }))
            }
          }
        }
      },
      ia = {
        mixout: function() {
          return {
            counter: function(ZZ) {
              var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                QZ = fZ.title,
                aZ = void 0 === QZ ? null : QZ,
                sZ = fZ.classes,
                GZ = void 0 === sZ ? [] : sZ,
                pZ = fZ.attributes,
                yZ = void 0 === pZ ? {} : pZ,
                NZ = fZ.styles,
                IZ = void 0 === NZ ? {} : NZ;
              return Za({
                type: "counter",
                content: ZZ
              }, (function() {
                return RQ("beforeDOMElementCreation", {
                    content: ZZ,
                    params: fZ
                  }),
                  function(ZZ) {
                    var fZ = ZZ.content,
                      QZ = ZZ.extra,
                      aZ = rZ(rZ({}, QZ.attributes), {}, {
                        class: QZ.classes.join(" ")
                      }),
                      sZ = Bf(QZ.styles);
                    sZ.length > 0 && (aZ.style = sZ);
                    var GZ = [];
                    return GZ.push({
                      tag: "span",
                      attributes: aZ,
                      children: [fZ]
                    }), GZ
                  }({
                    content: ZZ.toString(),
                    title: aZ,
                    extra: {
                      attributes: yZ,
                      styles: IZ,
                      classes: ["".concat(Ff.cssPrefix, "-layers-counter")].concat(gZ(GZ))
                    }
                  })
              }))
            }
          }
        }
      },
      Ha = {
        mixout: function() {
          return {
            text: function(ZZ) {
              var fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                QZ = fZ.transform,
                aZ = void 0 === QZ ? mf : QZ,
                sZ = fZ.classes,
                GZ = void 0 === sZ ? [] : sZ,
                pZ = fZ.attributes,
                yZ = void 0 === pZ ? {} : pZ,
                NZ = fZ.styles,
                IZ = void 0 === NZ ? {} : NZ;
              return Za({
                type: "text",
                content: ZZ
              }, (function() {
                return RQ("beforeDOMElementCreation", {
                  content: ZZ,
                  params: fZ
                }), Qa({
                  content: ZZ,
                  transform: rZ(rZ({}, mf), aZ),
                  extra: {
                    attributes: yZ,
                    styles: IZ,
                    classes: ["".concat(Ff.cssPrefix, "-layers-text")].concat(gZ(GZ))
                  }
                })
              }))
            }
          }
        },
        provides: function(ZZ) {
          ZZ.generateLayersText = function(ZZ, fZ) {
            var QZ = fZ.transform,
              aZ = fZ.extra,
              sZ = null,
              GZ = null;
            if (eZ) {
              var pZ = parseInt(getComputedStyle(ZZ).fontSize, 10),
                yZ = ZZ.getBoundingClientRect();
              sZ = yZ.width / pZ, GZ = yZ.height / pZ
            }
            return Promise.resolve([ZZ, Qa({
              content: ZZ.innerHTML,
              width: sZ,
              height: GZ,
              transform: QZ,
              extra: aZ,
              watchable: !0
            })])
          }
        }
      },
      Pa = new RegExp('"', "ug"),
      Ua = [1105920, 1112319],
      ka = rZ(rZ(rZ(rZ({}, {
        FontAwesome: {
          normal: "fas",
          400: "fas"
        }
      }), {
        "Font Awesome 7 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 7 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        "Font Awesome 7 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 7 Duotone": {
          900: "fad",
          400: "fadr",
          normal: "fadr",
          300: "fadl",
          100: "fadt"
        },
        "Font Awesome 7 Sharp": {
          900: "fass",
          400: "fasr",
          normal: "fasr",
          300: "fasl",
          100: "fast"
        },
        "Font Awesome 7 Sharp Duotone": {
          900: "fasds",
          400: "fasdr",
          normal: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        "Font Awesome 7 Jelly": {
          400: "fajr",
          normal: "fajr"
        },
        "Font Awesome 7 Jelly Fill": {
          400: "fajfr",
          normal: "fajfr"
        },
        "Font Awesome 7 Jelly Duo": {
          400: "fajdr",
          normal: "fajdr"
        },
        "Font Awesome 7 Slab": {
          400: "faslr",
          normal: "faslr"
        },
        "Font Awesome 7 Slab Press": {
          400: "faslpr",
          normal: "faslpr"
        },
        "Font Awesome 7 Thumbprint": {
          300: "fatl",
          normal: "fatl"
        },
        "Font Awesome 7 Notdog": {
          900: "fans",
          normal: "fans"
        },
        "Font Awesome 7 Notdog Duo": {
          900: "fands",
          normal: "fands"
        },
        "Font Awesome 7 Etch": {
          900: "faes",
          normal: "faes"
        },
        "Font Awesome 7 Graphite": {
          100: "fagt",
          normal: "fagt"
        },
        "Font Awesome 7 Chisel": {
          400: "facr",
          normal: "facr"
        },
        "Font Awesome 7 Whiteboard": {
          600: "fawsb",
          normal: "fawsb"
        },
        "Font Awesome 7 Utility": {
          600: "fausb",
          normal: "fausb"
        },
        "Font Awesome 7 Utility Duo": {
          600: "faudsb",
          normal: "faudsb"
        },
        "Font Awesome 7 Utility Fill": {
          600: "faufsb",
          normal: "faufsb"
        }
      }), {
        "Font Awesome 5 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 5 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal"
        },
        "Font Awesome 5 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 5 Duotone": {
          900: "fad"
        }
      }), {
        "Font Awesome Kit": {
          400: "fak",
          normal: "fak"
        },
        "Font Awesome Kit Duotone": {
          400: "fakd",
          normal: "fakd"
        }
      }),
      Va = Object.keys(ka).reduce((function(ZZ, fZ) {
        return ZZ[fZ.toLowerCase()] = ka[fZ], ZZ
      }), {}),
      Da = Object.keys(Va).reduce((function(ZZ, fZ) {
        var QZ = Va[fZ];
        return ZZ[fZ] = QZ[900] || gZ(Object.entries(QZ))[0][1], ZZ
      }), {});

    function Ya(ZZ, fZ) {
      var QZ = "".concat("data-fa-pseudo-element-pending").concat(fZ.replace(":", "-"));
      return new Promise((function(aZ, sZ) {
        if (null !== ZZ.getAttribute(QZ)) return aZ();
        var GZ = xf(ZZ.children).filter((function(ZZ) {
            return ZZ.getAttribute(zf) === fZ
          }))[0],
          pZ = bZ.getComputedStyle(ZZ, fZ),
          yZ = pZ.getPropertyValue("font-family"),
          NZ = yZ.match(Pf),
          IZ = pZ.getPropertyValue("font-weight"),
          CZ = pZ.getPropertyValue("content");
        if (GZ && !NZ) return ZZ.removeChild(GZ), aZ();
        if (NZ && "none" !== CZ && "" !== CZ) {
          var KZ = pZ.getPropertyValue("content"),
            vZ = function(ZZ, fZ) {
              var QZ = ZZ.replace(/^['"]|['"]$/g, "").toLowerCase(),
                aZ = parseInt(fZ),
                sZ = isNaN(aZ) ? "normal" : aZ;
              return (Va[QZ] || {})[sZ] || Da[QZ]
            }(yZ, IZ),
            uZ = function(ZZ) {
              return KQ(gZ(ZZ.replace(Pa, ""))[0] || "")
            }(KZ),
            qZ = NZ[0].startsWith("FontAwesome"),
            zZ = function(ZZ) {
              var fZ = ZZ.getPropertyValue("font-feature-settings").includes("ss01"),
                QZ = ZZ.getPropertyValue("content").replace(Pa, ""),
                aZ = QZ.codePointAt(0),
                sZ = aZ >= Ua[0] && aZ <= Ua[1],
                GZ = 2 === QZ.length && QZ[0] === QZ[1];
              return sZ || GZ || fZ
            }(pZ),
            hZ = MQ(vZ, uZ),
            oZ = hZ;
          if (qZ) {
            var nZ = function(ZZ) {
              var fZ = AQ[ZZ],
                QZ = MQ("fas", ZZ);
              return fZ || (QZ ? {
                prefix: "fas",
                iconName: QZ
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(uZ);
            nZ.iconName && nZ.prefix && (hZ = nZ.iconName, vZ = nZ.prefix)
          }
          if (!hZ || zZ || GZ && GZ.getAttribute(hf) === vZ && GZ.getAttribute(of) === oZ) aZ();
          else {
            ZZ.setAttribute(QZ, oZ), GZ && ZZ.removeChild(GZ);
            var JZ = {
                iconName: null,
                prefix: null,
                transform: mf,
                symbol: !1,
                mask: {
                  iconName: null,
                  prefix: null,
                  rest: []
                },
                maskId: null,
                extra: {
                  classes: [],
                  styles: {},
                  attributes: {}
                }
              },
              cZ = JZ.extra;
            cZ.attributes[zf] = fZ, pa(hZ, vZ).then((function(sZ) {
              var GZ = fa(rZ(rZ({}, JZ), {}, {
                  icons: {
                    main: sZ,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: vZ,
                  iconName: oZ,
                  extra: cZ,
                  watchable: !0
                })),
                pZ = AZ.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === fZ ? ZZ.insertBefore(pZ, ZZ.firstChild) : ZZ.appendChild(pZ), pZ.outerHTML = GZ.map((function(ZZ) {
                return gQ(ZZ)
              })).join("\n"), ZZ.removeAttribute(QZ), aZ()
            })).catch(sZ)
          }
        } else aZ()
      }))
    }

    function Oa(ZZ) {
      return Promise.all([Ya(ZZ, "::before"), Ya(ZZ, "::after")])
    }

    function Fa(ZZ) {
      return ZZ.parentNode !== document.head && !~Jf.indexOf(ZZ.tagName.toUpperCase()) && !ZZ.getAttribute(zf) && (!ZZ.parentNode || "svg" !== ZZ.parentNode.tagName)
    }
    var Ta = function(ZZ) {
        return !!ZZ && bf.some((function(fZ) {
          return ZZ.includes(fZ)
        }))
      },
      Ra = function(ZZ) {
        if (!ZZ) return [];
        var fZ = new Set,
          QZ = ZZ.split(/,(?![^()]*\))/).map((function(ZZ) {
            return ZZ.trim()
          }));
        QZ = QZ.flatMap((function(ZZ) {
          return ZZ.includes("(") ? ZZ : ZZ.split(",").map((function(ZZ) {
            return ZZ.trim()
          }))
        }));
        var aZ, sZ = GZ(QZ);
        try {
          for (sZ.s(); !(aZ = sZ.n()).done;) {
            var pZ = aZ.value;
            if (Ta(pZ)) {
              var yZ = bf.reduce((function(ZZ, fZ) {
                return ZZ.replace(fZ, "")
              }), pZ);
              "" !== yZ && "*" !== yZ && fZ.add(yZ)
            }
          }
        } catch (rZ) {
          sZ.e(rZ)
        } finally {
          sZ.f()
        }
        return fZ
      };

    function ma(ZZ) {
      if (LZ) {
        var fZ;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) fZ = ZZ;
        else if (Ff.searchPseudoElementsFullScan) fZ = ZZ.querySelectorAll("*");
        else {
          var QZ, aZ = new Set,
            sZ = GZ(document.styleSheets);
          try {
            for (sZ.s(); !(QZ = sZ.n()).done;) {
              var pZ = QZ.value;
              try {
                var yZ, rZ = GZ(pZ.cssRules);
                try {
                  for (rZ.s(); !(yZ = rZ.n()).done;) {
                    var NZ, gZ = yZ.value,
                      IZ = GZ(Ra(gZ.selectorText));
                    try {
                      for (IZ.s(); !(NZ = IZ.n()).done;) {
                        var CZ = NZ.value;
                        aZ.add(CZ)
                      }
                    } catch (vZ) {
                      IZ.e(vZ)
                    } finally {
                      IZ.f()
                    }
                  }
                } catch (vZ) {
                  rZ.e(vZ)
                } finally {
                  rZ.f()
                }
              } catch (uZ) {
                Ff.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(pZ.href, " (").concat(uZ.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (vZ) {
            sZ.e(vZ)
          } finally {
            sZ.f()
          }
          if (!aZ.size) return;
          var KZ = Array.from(aZ).join(", ");
          try {
            fZ = ZZ.querySelectorAll(KZ)
          } catch (qZ) {}
        }
        return new Promise((function(ZZ, QZ) {
          var aZ = xf(fZ).filter(Fa).map(Oa),
            sZ = Ia("searchPseudoElements");
          Ja(), Promise.all(aZ).then((function() {
            sZ(), ca(), ZZ()
          })).catch((function() {
            sZ(), ca(), QZ()
          }))
        }))
      }
    }
    var la = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ZZ) {
              return ZZ.pseudoElementsCallback = ma, ZZ
            }
          }
        },
        provides: function(ZZ) {
          ZZ.pseudoElements2svg = function(ZZ) {
            var fZ = ZZ.node,
              QZ = void 0 === fZ ? AZ : fZ;
            Ff.searchPseudoElements && ma(QZ)
          }
        }
      },
      xa = !1,
      wa = function(ZZ) {
        return ZZ.toLowerCase().split(" ").reduce((function(ZZ, fZ) {
          var QZ = fZ.toLowerCase().split("-"),
            aZ = QZ[0],
            sZ = QZ.slice(1).join("-");
          if (aZ && "h" === sZ) return ZZ.flipX = !0, ZZ;
          if (aZ && "v" === sZ) return ZZ.flipY = !0, ZZ;
          if (sZ = parseFloat(sZ), isNaN(sZ)) return ZZ;
          switch (aZ) {
            case "grow":
              ZZ.size = ZZ.size + sZ;
              break;
            case "shrink":
              ZZ.size = ZZ.size - sZ;
              break;
            case "left":
              ZZ.x = ZZ.x - sZ;
              break;
            case "right":
              ZZ.x = ZZ.x + sZ;
              break;
            case "up":
              ZZ.y = ZZ.y - sZ;
              break;
            case "down":
              ZZ.y = ZZ.y + sZ;
              break;
            case "rotate":
              ZZ.rotate = ZZ.rotate + sZ
          }
          return ZZ
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      ja = {
        mixout: function() {
          return {
            parse: {
              transform: function(ZZ) {
                return wa(ZZ)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ZZ, fZ) {
              var QZ = fZ.getAttribute("data-fa-transform");
              return QZ && (ZZ.transform = wa(QZ)), ZZ
            }
          }
        },
        provides: function(ZZ) {
          ZZ.generateAbstractTransformGrouping = function(ZZ) {
            var fZ = ZZ.main,
              QZ = ZZ.transform,
              aZ = ZZ.containerWidth,
              sZ = ZZ.iconWidth,
              GZ = {
                transform: "translate(".concat(aZ / 2, " 256)")
              },
              pZ = "translate(".concat(32 * QZ.x, ", ").concat(32 * QZ.y, ") "),
              yZ = "scale(".concat(QZ.size / 16 * (QZ.flipX ? -1 : 1), ", ").concat(QZ.size / 16 * (QZ.flipY ? -1 : 1), ") "),
              NZ = "rotate(".concat(QZ.rotate, " 0 0)"),
              gZ = {
                outer: GZ,
                inner: {
                  transform: "".concat(pZ, " ").concat(yZ, " ").concat(NZ)
                },
                path: {
                  transform: "translate(".concat(sZ / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: rZ({}, gZ.outer),
              children: [{
                tag: "g",
                attributes: rZ({}, gZ.inner),
                children: [{
                  tag: fZ.icon.tag,
                  children: fZ.icon.children,
                  attributes: rZ(rZ({}, fZ.icon.attributes), gZ.path)
                }]
              }]
            }
          }
        }
      },
      Ba = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Zs(ZZ) {
      var fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ZZ.attributes && (ZZ.attributes.fill || fZ) && (ZZ.attributes.fill = "black"), ZZ
    }
    var fs = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ZZ, fZ) {
              var QZ = fZ.getAttribute("data-fa-mask"),
                aZ = QZ ? PQ(QZ.split(" ").map((function(ZZ) {
                  return ZZ.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return aZ.prefix || (aZ.prefix = EQ()), ZZ.mask = aZ, ZZ.maskId = fZ.getAttribute("data-fa-mask-id"), ZZ
            }
          }
        },
        provides: function(ZZ) {
          ZZ.generateAbstractMask = function(ZZ) {
            var fZ, QZ = ZZ.children,
              aZ = ZZ.attributes,
              sZ = ZZ.main,
              GZ = ZZ.mask,
              pZ = ZZ.maskId,
              yZ = ZZ.transform,
              NZ = sZ.width,
              gZ = sZ.icon,
              IZ = GZ.width,
              CZ = GZ.icon,
              KZ = function(ZZ) {
                var fZ = ZZ.transform,
                  QZ = ZZ.containerWidth,
                  aZ = ZZ.iconWidth,
                  sZ = {
                    transform: "translate(".concat(QZ / 2, " 256)")
                  },
                  GZ = "translate(".concat(32 * fZ.x, ", ").concat(32 * fZ.y, ") "),
                  pZ = "scale(".concat(fZ.size / 16 * (fZ.flipX ? -1 : 1), ", ").concat(fZ.size / 16 * (fZ.flipY ? -1 : 1), ") "),
                  yZ = "rotate(".concat(fZ.rotate, " 0 0)");
                return {
                  outer: sZ,
                  inner: {
                    transform: "".concat(GZ, " ").concat(pZ, " ").concat(yZ)
                  },
                  path: {
                    transform: "translate(".concat(aZ / 2 * -1, " -256)")
                  }
                }
              }({
                transform: yZ,
                containerWidth: IZ,
                iconWidth: NZ
              }),
              vZ = {
                tag: "rect",
                attributes: rZ(rZ({}, Ba), {}, {
                  fill: "white"
                })
              },
              uZ = gZ.children ? {
                children: gZ.children.map(Zs)
              } : {},
              qZ = {
                tag: "g",
                attributes: rZ({}, KZ.inner),
                children: [Zs(rZ({
                  tag: gZ.tag,
                  attributes: rZ(rZ({}, gZ.attributes), KZ.path)
                }, uZ))]
              },
              zZ = {
                tag: "g",
                attributes: rZ({}, KZ.outer),
                children: [qZ]
              },
              hZ = "mask-".concat(pZ || lf()),
              oZ = "clip-".concat(pZ || lf()),
              nZ = {
                tag: "mask",
                attributes: rZ(rZ({}, Ba), {}, {
                  id: hZ,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [vZ, zZ]
              },
              JZ = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: oZ
                  },
                  children: (fZ = CZ, "g" === fZ.tag ? fZ.children : [fZ])
                }, nZ]
              };
            return QZ.push(JZ, {
              tag: "rect",
              attributes: rZ({
                fill: "currentColor",
                "clip-path": "url(#".concat(oZ, ")"),
                mask: "url(#".concat(hZ, ")")
              }, Ba)
            }), {
              children: QZ,
              attributes: aZ
            }
          }
        }
      },
      Qs = {
        provides: function(ZZ) {
          var fZ = !1;
          bZ.matchMedia && (fZ = bZ.matchMedia("(prefers-reduced-motion: reduce)").matches), ZZ.missingIconAbstract = function() {
            var ZZ = [],
              QZ = {
                fill: "currentColor"
              },
              aZ = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ZZ.push({
              tag: "path",
              attributes: rZ(rZ({}, QZ), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var sZ = rZ(rZ({}, aZ), {}, {
                attributeName: "opacity"
              }),
              GZ = {
                tag: "circle",
                attributes: rZ(rZ({}, QZ), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return fZ || GZ.children.push({
              tag: "animate",
              attributes: rZ(rZ({}, aZ), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: rZ(rZ({}, sZ), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ZZ.push(GZ), ZZ.push({
              tag: "path",
              attributes: rZ(rZ({}, QZ), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: fZ ? [] : [{
                tag: "animate",
                attributes: rZ(rZ({}, sZ), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), fZ || ZZ.push({
              tag: "path",
              attributes: rZ(rZ({}, QZ), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: rZ(rZ({}, sZ), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ZZ
            }
          }
        }
      };
    ! function(ZZ, fZ) {
      var QZ = fZ.mixoutsTo;
      DQ = ZZ, YQ = {}, Object.keys(OQ).forEach((function(ZZ) {
        -1 === FQ.indexOf(ZZ) && delete OQ[ZZ]
      })), DQ.forEach((function(ZZ) {
        var fZ = ZZ.mixout ? ZZ.mixout() : {};
        if (Object.keys(fZ).forEach((function(ZZ) {
            "function" === typeof fZ[ZZ] && (QZ[ZZ] = fZ[ZZ]), "object" === CZ(fZ[ZZ]) && Object.keys(fZ[ZZ]).forEach((function(aZ) {
              QZ[ZZ] || (QZ[ZZ] = {}), QZ[ZZ][aZ] = fZ[ZZ][aZ]
            }))
          })), ZZ.hooks) {
          var aZ = ZZ.hooks();
          Object.keys(aZ).forEach((function(ZZ) {
            YQ[ZZ] || (YQ[ZZ] = []), YQ[ZZ].push(aZ[ZZ])
          }))
        }
        ZZ.provides && ZZ.provides(OQ)
      }))
    }([sQ, Ea, ta, ia, Ha, la, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Ja(), xa = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Aa(TQ("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            ba && ba.disconnect()
          },
          watch: function(ZZ) {
            var fZ = ZZ.observeMutationsRoot;
            xa ? ca() : Aa(TQ("mutationObserverCallbacks", {
              observeMutationsRoot: fZ
            }))
          }
        }
      }
    }, ja, fs, Qs, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ZZ, fZ) {
            var QZ = fZ.getAttribute("data-fa-symbol"),
              aZ = null !== QZ && ("" === QZ || QZ);
            return ZZ.symbol = aZ, ZZ
          }
        }
      }
    }], {
      mixoutsTo: jQ
    });
    var as = jQ.noAuto,
      ss = jQ.config,
      Gs = jQ.library,
      ps = jQ.dom,
      ys = jQ.parse,
      rs = jQ.findIconDefinition,
      Ns = jQ.toHtml,
      gs = jQ.icon,
      Is = jQ.layer,
      Cs = jQ.text,
      Ks = jQ.counter
  },
  11072: ZZ => {
    ZZ.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);