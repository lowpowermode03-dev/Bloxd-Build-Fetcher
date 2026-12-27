export const id = 217;
export const ids = [217];
export const modules = {
  11006: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => kG,
      e: () => Za,
      f: () => Jp,
      g: () => wQ
    });
    var aZ = {};
    QZ.r(aZ), QZ.d(aZ, {
      c: () => ka,
      k: () => Ya,
      g: () => Da,
      m: () => ea,
      p: () => La,
      q: () => Is,
      v: () => Ea,
      s: () => ta,
      x: () => vs,
      A: () => Gs,
      D: () => Ks,
      F: () => Ma,
      G: () => Xa,
      H: () => ys,
      J: () => gs,
      L: () => Cs,
      S: () => da,
      O: () => Pa,
      V: () => Ns,
      Z: () => rs
    });
    var sZ = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function GZ(ZZ) {
      return ZZ && ZZ.__esModule && Object.prototype.hasOwnProperty.call(ZZ, "default") ? ZZ.default : ZZ
    }
    var pZ, yZ = {
      exports: {}
    };
    var rZ, NZ, gZ = (pZ || (pZ = 1, function(ZZ) {
        var fZ = Object.prototype.hasOwnProperty,
          QZ = "~";

        function aZ() {}

        function sZ(ZZ, fZ, QZ) {
          this.fn = ZZ, this.context = fZ, this.once = QZ || !1
        }

        function GZ(ZZ, fZ, aZ, GZ, pZ) {
          if ("function" !== typeof aZ) throw new TypeError("The listener must be a function");
          var yZ = new sZ(aZ, GZ || ZZ, pZ),
            rZ = QZ ? QZ + fZ : fZ;
          return ZZ._events[rZ] ? ZZ._events[rZ].fn ? ZZ._events[rZ] = [ZZ._events[rZ], yZ] : ZZ._events[rZ].push(yZ) : (ZZ._events[rZ] = yZ, ZZ._eventsCount++), ZZ
        }

        function pZ(ZZ, fZ) {
          0 === --ZZ._eventsCount ? ZZ._events = new aZ : delete ZZ._events[fZ]
        }

        function yZ() {
          this._events = new aZ, this._eventsCount = 0
        }
        Object.create && (aZ.prototype = Object.create(null), (new aZ).__proto__ || (QZ = !1)), yZ.prototype.eventNames = function() {
          var ZZ, aZ, sZ = [];
          if (0 === this._eventsCount) return sZ;
          for (aZ in ZZ = this._events) fZ.call(ZZ, aZ) && sZ.push(QZ ? aZ.slice(1) : aZ);
          return Object.getOwnPropertySymbols ? sZ.concat(Object.getOwnPropertySymbols(ZZ)) : sZ
        }, yZ.prototype.listeners = function(ZZ) {
          var fZ = QZ ? QZ + ZZ : ZZ,
            aZ = this._events[fZ];
          if (!aZ) return [];
          if (aZ.fn) return [aZ.fn];
          for (var sZ = 0, GZ = aZ.length, pZ = new Array(GZ); sZ < GZ; sZ++) pZ[sZ] = aZ[sZ].fn;
          return pZ
        }, yZ.prototype.listenerCount = function(ZZ) {
          var fZ = QZ ? QZ + ZZ : ZZ,
            aZ = this._events[fZ];
          return aZ ? aZ.fn ? 1 : aZ.length : 0
        }, yZ.prototype.emit = function(ZZ, fZ, aZ, sZ, GZ, pZ) {
          var yZ = QZ ? QZ + ZZ : ZZ;
          if (!this._events[yZ]) return !1;
          var rZ, NZ, gZ = this._events[yZ],
            IZ = arguments.length;
          if (gZ.fn) {
            switch (gZ.once && this.removeListener(ZZ, gZ.fn, void 0, !0), IZ) {
              case 1:
                return gZ.fn.call(gZ.context), !0;
              case 2:
                return gZ.fn.call(gZ.context, fZ), !0;
              case 3:
                return gZ.fn.call(gZ.context, fZ, aZ), !0;
              case 4:
                return gZ.fn.call(gZ.context, fZ, aZ, sZ), !0;
              case 5:
                return gZ.fn.call(gZ.context, fZ, aZ, sZ, GZ), !0;
              case 6:
                return gZ.fn.call(gZ.context, fZ, aZ, sZ, GZ, pZ), !0
            }
            for (NZ = 1, rZ = new Array(IZ - 1); NZ < IZ; NZ++) rZ[NZ - 1] = arguments[NZ];
            gZ.fn.apply(gZ.context, rZ)
          } else {
            var CZ, KZ = gZ.length;
            for (NZ = 0; NZ < KZ; NZ++) switch (gZ[NZ].once && this.removeListener(ZZ, gZ[NZ].fn, void 0, !0), IZ) {
              case 1:
                gZ[NZ].fn.call(gZ[NZ].context);
                break;
              case 2:
                gZ[NZ].fn.call(gZ[NZ].context, fZ);
                break;
              case 3:
                gZ[NZ].fn.call(gZ[NZ].context, fZ, aZ);
                break;
              case 4:
                gZ[NZ].fn.call(gZ[NZ].context, fZ, aZ, sZ);
                break;
              default:
                if (!rZ)
                  for (CZ = 1, rZ = new Array(IZ - 1); CZ < IZ; CZ++) rZ[CZ - 1] = arguments[CZ];
                gZ[NZ].fn.apply(gZ[NZ].context, rZ)
            }
          }
          return !0
        }, yZ.prototype.on = function(ZZ, fZ, QZ) {
          return GZ(this, ZZ, fZ, QZ, !1)
        }, yZ.prototype.once = function(ZZ, fZ, QZ) {
          return GZ(this, ZZ, fZ, QZ, !0)
        }, yZ.prototype.removeListener = function(ZZ, fZ, aZ, sZ) {
          var GZ = QZ ? QZ + ZZ : ZZ;
          if (!this._events[GZ]) return this;
          if (!fZ) return pZ(this, GZ), this;
          var yZ = this._events[GZ];
          if (yZ.fn) yZ.fn !== fZ || sZ && !yZ.once || aZ && yZ.context !== aZ || pZ(this, GZ);
          else {
            for (var rZ = 0, NZ = [], gZ = yZ.length; rZ < gZ; rZ++)(yZ[rZ].fn !== fZ || sZ && !yZ[rZ].once || aZ && yZ[rZ].context !== aZ) && NZ.push(yZ[rZ]);
            NZ.length ? this._events[GZ] = 1 === NZ.length ? NZ[0] : NZ : pZ(this, GZ)
          }
          return this
        }, yZ.prototype.UC = function(ZZ) {
          var fZ;
          return ZZ ? (fZ = QZ ? QZ + ZZ : ZZ, this._events[fZ] && pZ(this, fZ)) : (this._events = new aZ, this._eventsCount = 0), this
        }, yZ.prototype.off = yZ.prototype.removeListener, yZ.prototype.addListener = yZ.prototype.on, yZ.prefixed = QZ, yZ.EventEmitter = yZ, ZZ.exports = yZ
      }(yZ)), yZ.exports),
      IZ = GZ(gZ);
    ! function(ZZ) {
      ZZ.assertEqual = ZZ => ZZ, ZZ.assertIs = function(ZZ) {}, ZZ.assertNever = function(ZZ) {
        throw new Error
      }, ZZ.arrayToEnum = ZZ => {
        const fZ = {};
        for (const QZ of ZZ) fZ[QZ] = QZ;
        return fZ
      }, ZZ.getValidEnumValues = fZ => {
        const QZ = ZZ.objectKeys(fZ).filter((ZZ => "number" !== typeof fZ[fZ[ZZ]])),
          aZ = {};
        for (const ZZ of QZ) aZ[ZZ] = fZ[ZZ];
        return ZZ.objectValues(aZ)
      }, ZZ.objectValues = fZ => ZZ.objectKeys(fZ).map((function(ZZ) {
        return fZ[ZZ]
      })), ZZ.objectKeys = "function" === typeof Object.keys ? ZZ => Object.keys(ZZ) : ZZ => {
        const fZ = [];
        for (const QZ in ZZ) Object.prototype.hasOwnProperty.call(ZZ, QZ) && fZ.push(QZ);
        return fZ
      }, ZZ.find = (ZZ, fZ) => {
        for (const QZ of ZZ)
          if (fZ(QZ)) return QZ
      }, ZZ.isInteger = "function" === typeof Number.isInteger ? ZZ => Number.isInteger(ZZ) : ZZ => "number" === typeof ZZ && isFinite(ZZ) && Math.floor(ZZ) === ZZ, ZZ.joinValues = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ZZ.map((ZZ => "string" === typeof ZZ ? `'${ZZ}'` : ZZ)).join(fZ)
      }, ZZ.jsonStringifyReplacer = (ZZ, fZ) => "bigint" === typeof fZ ? fZ.toString() : fZ
    }(rZ || (rZ = {})),
    function(ZZ) {
      ZZ.mergeShapes = (ZZ, fZ) => ({
        ...ZZ,
        ...fZ
      })
    }(NZ || (NZ = {}));
    const CZ = rZ.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      KZ = ZZ => {
        switch (typeof ZZ) {
          case "undefined":
            return CZ.undefined;
          case "string":
            return CZ.string;
          case "number":
            return isNaN(ZZ) ? CZ.nan : CZ.number;
          case "boolean":
            return CZ.boolean;
          case "function":
            return CZ.function;
          case "bigint":
            return CZ.bigint;
          case "symbol":
            return CZ.symbol;
          case "object":
            return Array.isArray(ZZ) ? CZ.array : null === ZZ ? CZ.null : ZZ.then && "function" === typeof ZZ.then && ZZ.catch && "function" === typeof ZZ.catch ? CZ.promise : "undefined" !== typeof Map && ZZ instanceof Map ? CZ.map : "undefined" !== typeof Set && ZZ instanceof Set ? CZ.set : "undefined" !== typeof Date && ZZ instanceof Date ? CZ.date : CZ.object;
          default:
            return CZ.unknown
        }
      },
      vZ = rZ.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class uZ extends Error {
      constructor(ZZ) {
        var fZ;
        super(), fZ = this, this.issues = [], this.addIssue = ZZ => {
          this.issues = [...this.issues, ZZ]
        }, this.addIssues = function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          fZ.issues = [...fZ.issues, ...ZZ]
        };
        const QZ = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, QZ) : this.__proto__ = QZ, this.name = "ZodError", this.issues = ZZ
      }
      get errors() {
        return this.issues
      }
      format(ZZ) {
        const fZ = ZZ || function(ZZ) {
            return ZZ.message
          },
          QZ = {
            _errors: []
          },
          aZ = ZZ => {
            for (const sZ of ZZ.issues)
              if ("invalid_union" === sZ.code) sZ.unionErrors.map(aZ);
              else if ("invalid_return_type" === sZ.code) aZ(sZ.returnTypeError);
            else if ("invalid_arguments" === sZ.code) aZ(sZ.argumentsError);
            else if (0 === sZ.path.length) QZ._errors.push(fZ(sZ));
            else {
              let ZZ = QZ,
                aZ = 0;
              for (; aZ < sZ.path.length;) {
                const QZ = sZ.path[aZ];
                aZ === sZ.path.length - 1 ? (ZZ[QZ] = ZZ[QZ] || {
                  _errors: []
                }, ZZ[QZ]._errors.push(fZ(sZ))) : ZZ[QZ] = ZZ[QZ] || {
                  _errors: []
                }, ZZ = ZZ[QZ], aZ++
              }
            }
          };
        return aZ(this), QZ
      }
      static assert(ZZ) {
        if (!(ZZ instanceof uZ)) throw new Error(`Not a ZodError: ${ZZ}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, rZ.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZZ => ZZ.message;
        const fZ = {},
          QZ = [];
        for (const aZ of this.issues) aZ.path.length > 0 ? (fZ[aZ.path[0]] = fZ[aZ.path[0]] || [], fZ[aZ.path[0]].push(ZZ(aZ))) : QZ.push(ZZ(aZ));
        return {
          formErrors: QZ,
          fieldErrors: fZ
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    uZ.create = ZZ => new uZ(ZZ);
    const qZ = (ZZ, fZ) => {
      let QZ;
      switch (ZZ.code) {
        case vZ.invalid_type:
          QZ = ZZ.received === CZ.undefined ? "Required" : `Expected ${ZZ.expected}, received ${ZZ.received}`;
          break;
        case vZ.invalid_literal:
          QZ = `Invalid literal value, expected ${JSON.stringify(ZZ.expected,rZ.jsonStringifyReplacer)}`;
          break;
        case vZ.unrecognized_keys:
          QZ = `Unrecognized key(s) in object: ${rZ.joinValues(ZZ.keys,", ")}`;
          break;
        case vZ.invalid_union:
          QZ = "Invalid input";
          break;
        case vZ.invalid_union_discriminator:
          QZ = `Invalid discriminator value. Expected ${rZ.joinValues(ZZ.options)}`;
          break;
        case vZ.invalid_enum_value:
          QZ = `Invalid enum value. Expected ${rZ.joinValues(ZZ.options)}, received '${ZZ.received}'`;
          break;
        case vZ.invalid_arguments:
          QZ = "Invalid function arguments";
          break;
        case vZ.invalid_return_type:
          QZ = "Invalid function return type";
          break;
        case vZ.invalid_date:
          QZ = "Invalid date";
          break;
        case vZ.invalid_string:
          "object" === typeof ZZ.validation ? "includes" in ZZ.validation ? (QZ = `Invalid input: must include "${ZZ.validation.includes}"`, "number" === typeof ZZ.validation.position && (QZ = `${QZ} at one or more positions greater than or equal to ${ZZ.validation.position}`)) : "startsWith" in ZZ.validation ? QZ = `Invalid input: must start with "${ZZ.validation.startsWith}"` : "endsWith" in ZZ.validation ? QZ = `Invalid input: must end with "${ZZ.validation.endsWith}"` : rZ.assertNever(ZZ.validation) : QZ = "regex" !== ZZ.validation ? `Invalid ${ZZ.validation}` : "Invalid";
          break;
        case vZ.too_small:
          QZ = "array" === ZZ.type ? `Array must contain ${ZZ.exact?"exactly":ZZ.inclusive?"at least":"more than"} ${ZZ.minimum} element(s)` : "string" === ZZ.type ? `String must contain ${ZZ.exact?"exactly":ZZ.inclusive?"at least":"over"} ${ZZ.minimum} character(s)` : "number" === ZZ.type ? `Number must be ${ZZ.exact?"exactly equal to ":ZZ.inclusive?"greater than or equal to ":"greater than "}${ZZ.minimum}` : "date" === ZZ.type ? `Date must be ${ZZ.exact?"exactly equal to ":ZZ.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ZZ.minimum))}` : "Invalid input";
          break;
        case vZ.too_big:
          QZ = "array" === ZZ.type ? `Array must contain ${ZZ.exact?"exactly":ZZ.inclusive?"at most":"less than"} ${ZZ.maximum} element(s)` : "string" === ZZ.type ? `String must contain ${ZZ.exact?"exactly":ZZ.inclusive?"at most":"under"} ${ZZ.maximum} character(s)` : "number" === ZZ.type ? `Number must be ${ZZ.exact?"exactly":ZZ.inclusive?"less than or equal to":"less than"} ${ZZ.maximum}` : "bigint" === ZZ.type ? `BigInt must be ${ZZ.exact?"exactly":ZZ.inclusive?"less than or equal to":"less than"} ${ZZ.maximum}` : "date" === ZZ.type ? `Date must be ${ZZ.exact?"exactly":ZZ.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ZZ.maximum))}` : "Invalid input";
          break;
        case vZ.custom:
          QZ = "Invalid input";
          break;
        case vZ.invalid_intersection_types:
          QZ = "Intersection results could not be merged";
          break;
        case vZ.not_multiple_of:
          QZ = `Number must be a multiple of ${ZZ.multipleOf}`;
          break;
        case vZ.not_finite:
          QZ = "Number must be finite";
          break;
        default:
          QZ = fZ.defaultError, rZ.assertNever(ZZ)
      }
      return {
        message: QZ
      }
    };
    let zZ = qZ;

    function hZ() {
      return zZ
    }
    const oZ = ZZ => {
      const {
        data: fZ,
        path: QZ,
        errorMaps: aZ,
        issueData: sZ
      } = ZZ, GZ = [...QZ, ...sZ.path || []], pZ = {
        ...sZ,
        path: GZ
      };
      if (void 0 !== sZ.message) return {
        ...sZ,
        path: GZ,
        message: sZ.message
      };
      let yZ = "";
      const rZ = aZ.filter((ZZ => !!ZZ)).slice().reverse();
      for (const NZ of rZ) yZ = NZ(pZ, {
        data: fZ,
        defaultError: yZ
      }).message;
      return {
        ...sZ,
        path: GZ,
        message: yZ
      }
    };

    function nZ(ZZ, fZ) {
      const QZ = hZ(),
        aZ = oZ({
          issueData: fZ,
          data: ZZ.data,
          path: ZZ.path,
          errorMaps: [ZZ.common.contextualErrorMap, ZZ.schemaErrorMap, QZ, QZ === qZ ? void 0 : qZ].filter((ZZ => !!ZZ))
        });
      ZZ.common.issues.push(aZ)
    }
    class JZ {
      constructor() {
        this.value = "valid"
      }
      WU() {
        "valid" === this.value && (this.value = "WU")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ZZ, fZ) {
        const QZ = [];
        for (const aZ of fZ) {
          if ("aborted" === aZ.status) return cZ;
          "WU" === aZ.status && ZZ.WU(), QZ.push(aZ.value)
        }
        return {
          status: ZZ.value,
          value: QZ
        }
      }
      static async mergeObjectAsync(ZZ, fZ) {
        const QZ = [];
        for (const aZ of fZ) {
          const ZZ = await aZ.key,
            fZ = await aZ.value;
          QZ.push({
            key: ZZ,
            value: fZ
          })
        }
        return JZ.mergeObjectSync(ZZ, QZ)
      }
      static mergeObjectSync(ZZ, fZ) {
        const QZ = {};
        for (const aZ of fZ) {
          const {
            key: fZ,
            value: sZ
          } = aZ;
          if ("aborted" === fZ.status) return cZ;
          if ("aborted" === sZ.status) return cZ;
          "WU" === fZ.status && ZZ.WU(), "WU" === sZ.status && ZZ.WU(), "__proto__" === fZ.value || "undefined" === typeof sZ.value && !aZ.alwaysSet || (QZ[fZ.value] = sZ.value)
        }
        return {
          status: ZZ.value,
          value: QZ
        }
      }
    }
    const cZ = Object.freeze({
        status: "aborted"
      }),
      bZ = ZZ => ({
        status: "WU",
        value: ZZ
      }),
      AZ = ZZ => ({
        status: "valid",
        value: ZZ
      }),
      WZ = ZZ => "aborted" === ZZ.status,
      SZ = ZZ => "WU" === ZZ.status,
      LZ = ZZ => "valid" === ZZ.status,
      eZ = ZZ => "undefined" !== typeof Promise && ZZ instanceof Promise;

    function MZ(ZZ, fZ, QZ, aZ) {
      if ("function" === typeof fZ ? ZZ !== fZ || !aZ : !fZ.has(ZZ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return fZ.get(ZZ)
    }

    function XZ(ZZ, fZ, QZ, aZ, sZ) {
      if ("function" === typeof fZ ? ZZ !== fZ || !sZ : !fZ.has(ZZ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return fZ.set(ZZ, QZ), QZ
    }
    var dZ, EZ, tZ;
    "function" === typeof SuppressedError && SuppressedError,
      function(ZZ) {
        ZZ.errToObj = ZZ => "string" === typeof ZZ ? {
          message: ZZ
        } : ZZ || {}, ZZ.toString = ZZ => "string" === typeof ZZ ? ZZ : null === ZZ || void 0 === ZZ ? void 0 : ZZ.message
      }(dZ || (dZ = {}));
    class iZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this._cachedPath = [], this.parent = ZZ, this.data = fZ, this._path = QZ, this._key = aZ
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const HZ = (ZZ, fZ) => {
      if (LZ(fZ)) return {
        success: !0,
        data: fZ.value
      };
      if (!ZZ.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const fZ = new uZ(ZZ.common.issues);
          return this._error = fZ, this._error
        }
      }
    };

    function PZ(ZZ) {
      if (!ZZ) return {};
      const {
        errorMap: fZ,
        invalid_type_error: QZ,
        required_error: aZ,
        description: sZ
      } = ZZ;
      if (fZ && (QZ || aZ)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (fZ) return {
        errorMap: fZ,
        description: sZ
      };
      return {
        errorMap: (fZ, sZ) => {
          var GZ, pZ;
          const {
            message: yZ
          } = ZZ;
          return "invalid_enum_value" === fZ.code ? {
            message: null !== yZ && void 0 !== yZ ? yZ : sZ.defaultError
          } : "undefined" === typeof sZ.data ? {
            message: null !== (GZ = null !== yZ && void 0 !== yZ ? yZ : aZ) && void 0 !== GZ ? GZ : sZ.defaultError
          } : "invalid_type" !== fZ.code ? {
            message: sZ.defaultError
          } : {
            message: null !== (pZ = null !== yZ && void 0 !== yZ ? yZ : QZ) && void 0 !== pZ ? pZ : sZ.defaultError
          }
        },
        description: sZ
      }
    }
    class UZ {
      constructor(ZZ) {
        this.spa = this.safeParseAsync, this._def = ZZ, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ZZ) {
        return KZ(ZZ.data)
      }
      _getOrReturnCtx(ZZ, fZ) {
        return fZ || {
          common: ZZ.parent.common,
          data: ZZ.data,
          parsedType: KZ(ZZ.data),
          schemaErrorMap: this._def.errorMap,
          path: ZZ.path,
          parent: ZZ.parent
        }
      }
      _processInputParams(ZZ) {
        return {
          status: new JZ,
          ctx: {
            common: ZZ.parent.common,
            data: ZZ.data,
            parsedType: KZ(ZZ.data),
            schemaErrorMap: this._def.errorMap,
            path: ZZ.path,
            parent: ZZ.parent
          }
        }
      }
      _parseSync(ZZ) {
        const fZ = this._parse(ZZ);
        if (eZ(fZ)) throw new Error("Synchronous parse encountered promise.");
        return fZ
      }
      _parseAsync(ZZ) {
        const fZ = this._parse(ZZ);
        return Promise.resolve(fZ)
      }
      parse(ZZ, fZ) {
        const QZ = this.safeParse(ZZ, fZ);
        if (QZ.success) return QZ.data;
        throw QZ.error
      }
      safeParse(ZZ, fZ) {
        var QZ;
        const aZ = {
            common: {
              issues: [],
              async: null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.async) && void 0 !== QZ && QZ,
              contextualErrorMap: null === fZ || void 0 === fZ ? void 0 : fZ.errorMap
            },
            path: (null === fZ || void 0 === fZ ? void 0 : fZ.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ZZ,
            parsedType: KZ(ZZ)
          },
          sZ = this._parseSync({
            data: ZZ,
            path: aZ.path,
            parent: aZ
          });
        return HZ(aZ, sZ)
      }
      async parseAsync(ZZ, fZ) {
        const QZ = await this.safeParseAsync(ZZ, fZ);
        if (QZ.success) return QZ.data;
        throw QZ.error
      }
      async safeParseAsync(ZZ, fZ) {
        const QZ = {
            common: {
              issues: [],
              contextualErrorMap: null === fZ || void 0 === fZ ? void 0 : fZ.errorMap,
              async: !0
            },
            path: (null === fZ || void 0 === fZ ? void 0 : fZ.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ZZ,
            parsedType: KZ(ZZ)
          },
          aZ = this._parse({
            data: ZZ,
            path: QZ.path,
            parent: QZ
          }),
          sZ = await (eZ(aZ) ? aZ : Promise.resolve(aZ));
        return HZ(QZ, sZ)
      }
      refine(ZZ, fZ) {
        const QZ = ZZ => "string" === typeof fZ || "undefined" === typeof fZ ? {
          message: fZ
        } : "function" === typeof fZ ? fZ(ZZ) : fZ;
        return this._refinement(((fZ, aZ) => {
          const sZ = ZZ(fZ),
            GZ = () => aZ.addIssue({
              code: vZ.custom,
              ...QZ(fZ)
            });
          return "undefined" !== typeof Promise && sZ instanceof Promise ? sZ.then((ZZ => !!ZZ || (GZ(), !1))) : !!sZ || (GZ(), !1)
        }))
      }
      refinement(ZZ, fZ) {
        return this._refinement(((QZ, aZ) => !!ZZ(QZ) || (aZ.addIssue("function" === typeof fZ ? fZ(QZ, aZ) : fZ), !1)))
      }
      _refinement(ZZ) {
        return new Pf({
          schema: this,
          typeName: xf.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ZZ
          }
        })
      }
      superRefine(ZZ) {
        return this._refinement(ZZ)
      }
      optional() {
        return Uf.create(this, this._def)
      }
      nullable() {
        return kf.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return uf.create(this, this._def)
      }
      promise() {
        return Hf.create(this, this._def)
      }
      or(ZZ) {
        return hf.create([this, ZZ], this._def)
      }
      and(ZZ) {
        return bf.create(this, ZZ, this._def)
      }
      transform(ZZ) {
        return new Pf({
          ...PZ(this._def),
          schema: this,
          typeName: xf.ZodEffects,
          effect: {
            type: "transform",
            transform: ZZ
          }
        })
      }
      default (ZZ) {
        const fZ = "function" === typeof ZZ ? ZZ : () => ZZ;
        return new Vf({
          ...PZ(this._def),
          innerType: this,
          defaultValue: fZ,
          typeName: xf.ZodDefault
        })
      }
      brand() {
        return new Ff({
          typeName: xf.ZodBranded,
          type: this,
          ...PZ(this._def)
        })
      } catch (ZZ) {
        const fZ = "function" === typeof ZZ ? ZZ : () => ZZ;
        return new Df({
          ...PZ(this._def),
          innerType: this,
          catchValue: fZ,
          typeName: xf.ZodCatch
        })
      }
      describe(ZZ) {
        return new(0, this.constructor)({
          ...this._def,
          description: ZZ
        })
      }
      pipe(ZZ) {
        return Tf.create(this, ZZ)
      }
      readonly() {
        return Rf.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const kZ = /^c[^\s-]{8,}$/i,
      VZ = /^[0-9a-z]+$/,
      DZ = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      YZ = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      OZ = /^[a-z0-9_-]{21}$/i,
      FZ = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      TZ = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let RZ;
    const mZ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      lZ = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      xZ = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      wZ = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      jZ = new RegExp(`^${wZ}$`);

    function BZ(ZZ) {
      let fZ = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ZZ.precision ? fZ = `${fZ}\\.\\d{${ZZ.precision}}` : null == ZZ.precision && (fZ = `${fZ}(\\.\\d+)?`), fZ
    }

    function Zf(ZZ) {
      let fZ = `${wZ}T${BZ(ZZ)}`;
      const QZ = [];
      return QZ.push(ZZ.local ? "Z?" : "Z"), ZZ.offset && QZ.push("([+-]\\d{2}:?\\d{2})"), fZ = `${fZ}(${QZ.join("|")})`, new RegExp(`^${fZ}$`)
    }

    function ff(ZZ, fZ) {
      return !("v4" !== fZ && fZ || !mZ.test(ZZ)) || !("v6" !== fZ && fZ || !lZ.test(ZZ))
    }
    class Qf extends UZ {
      _parse(ZZ) {
        this._def.coerce && (ZZ.data = String(ZZ.data));
        if (this._getType(ZZ) !== CZ.string) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.string,
            received: fZ.parsedType
          }), cZ
        }
        const fZ = new JZ;
        let QZ;
        for (const sZ of this._def.checks)
          if ("min" === sZ.kind) ZZ.data.length < sZ.value && (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
            code: vZ.too_small,
            minimum: sZ.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: sZ.message
          }), fZ.WU());
          else if ("max" === sZ.kind) ZZ.data.length > sZ.value && (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          code: vZ.too_big,
          maximum: sZ.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: sZ.message
        }), fZ.WU());
        else if ("length" === sZ.kind) {
          const aZ = ZZ.data.length > sZ.value,
            GZ = ZZ.data.length < sZ.value;
          (aZ || GZ) && (QZ = this._getOrReturnCtx(ZZ, QZ), aZ ? nZ(QZ, {
            code: vZ.too_big,
            maximum: sZ.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: sZ.message
          }) : GZ && nZ(QZ, {
            code: vZ.too_small,
            minimum: sZ.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: sZ.message
          }), fZ.WU())
        } else if ("email" === sZ.kind) TZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "email",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("emoji" === sZ.kind) RZ || (RZ = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), RZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "emoji",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("uuid" === sZ.kind) YZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "uuid",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("nanoid" === sZ.kind) OZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "nanoid",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("cuid" === sZ.kind) kZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "cuid",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("cuid2" === sZ.kind) VZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "cuid2",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("ulid" === sZ.kind) DZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "ulid",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU());
        else if ("url" === sZ.kind) try {
          new URL(ZZ.data)
        } catch (aZ) {
          QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
            validation: "url",
            code: vZ.invalid_string,
            message: sZ.message
          }), fZ.WU()
        } else if ("regex" === sZ.kind) {
          sZ.regex.lastIndex = 0;
          sZ.regex.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
            validation: "regex",
            code: vZ.invalid_string,
            message: sZ.message
          }), fZ.WU())
        } else if ("trim" === sZ.kind) ZZ.data = ZZ.data.trim();
        else if ("includes" === sZ.kind) ZZ.data.includes(sZ.value, sZ.position) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          code: vZ.invalid_string,
          validation: {
            includes: sZ.value,
            position: sZ.position
          },
          message: sZ.message
        }), fZ.WU());
        else if ("toLowerCase" === sZ.kind) ZZ.data = ZZ.data.toLowerCase();
        else if ("toUpperCase" === sZ.kind) ZZ.data = ZZ.data.toUpperCase();
        else if ("startsWith" === sZ.kind) ZZ.data.startsWith(sZ.value) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          code: vZ.invalid_string,
          validation: {
            startsWith: sZ.value
          },
          message: sZ.message
        }), fZ.WU());
        else if ("endsWith" === sZ.kind) ZZ.data.endsWith(sZ.value) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          code: vZ.invalid_string,
          validation: {
            endsWith: sZ.value
          },
          message: sZ.message
        }), fZ.WU());
        else if ("datetime" === sZ.kind) {
          Zf(sZ).test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
            code: vZ.invalid_string,
            validation: "datetime",
            message: sZ.message
          }), fZ.WU())
        } else if ("date" === sZ.kind) {
          jZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
            code: vZ.invalid_string,
            validation: "date",
            message: sZ.message
          }), fZ.WU())
        } else if ("time" === sZ.kind) {
          new RegExp(`^${BZ(sZ)}$`).test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
            code: vZ.invalid_string,
            validation: "time",
            message: sZ.message
          }), fZ.WU())
        } else "duration" === sZ.kind ? FZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "duration",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU()) : "ip" === sZ.kind ? ff(ZZ.data, sZ.version) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "ip",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU()) : "base64" === sZ.kind ? xZ.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          validation: "base64",
          code: vZ.invalid_string,
          message: sZ.message
        }), fZ.WU()) : rZ.assertNever(sZ);
        return {
          status: fZ.value,
          value: ZZ.data
        }
      }
      _regex(ZZ, fZ, QZ) {
        return this.refinement((fZ => ZZ.test(fZ)), {
          validation: fZ,
          code: vZ.invalid_string,
          ...dZ.errToObj(QZ)
        })
      }
      _addCheck(ZZ) {
        return new Qf({
          ...this._def,
          checks: [...this._def.checks, ZZ]
        })
      }
      email(ZZ) {
        return this._addCheck({
          kind: "email",
          ...dZ.errToObj(ZZ)
        })
      }
      url(ZZ) {
        return this._addCheck({
          kind: "url",
          ...dZ.errToObj(ZZ)
        })
      }
      emoji(ZZ) {
        return this._addCheck({
          kind: "emoji",
          ...dZ.errToObj(ZZ)
        })
      }
      uuid(ZZ) {
        return this._addCheck({
          kind: "uuid",
          ...dZ.errToObj(ZZ)
        })
      }
      nanoid(ZZ) {
        return this._addCheck({
          kind: "nanoid",
          ...dZ.errToObj(ZZ)
        })
      }
      cuid(ZZ) {
        return this._addCheck({
          kind: "cuid",
          ...dZ.errToObj(ZZ)
        })
      }
      cuid2(ZZ) {
        return this._addCheck({
          kind: "cuid2",
          ...dZ.errToObj(ZZ)
        })
      }
      ulid(ZZ) {
        return this._addCheck({
          kind: "ulid",
          ...dZ.errToObj(ZZ)
        })
      }
      base64(ZZ) {
        return this._addCheck({
          kind: "base64",
          ...dZ.errToObj(ZZ)
        })
      }
      ip(ZZ) {
        return this._addCheck({
          kind: "ip",
          ...dZ.errToObj(ZZ)
        })
      }
      datetime(ZZ) {
        var fZ, QZ;
        return "string" === typeof ZZ ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ZZ
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.precision) ? null : null === ZZ || void 0 === ZZ ? void 0 : ZZ.precision,
          offset: null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.offset) && void 0 !== fZ && fZ,
          local: null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.local) && void 0 !== QZ && QZ,
          ...dZ.errToObj(null === ZZ || void 0 === ZZ ? void 0 : ZZ.message)
        })
      }
      date(ZZ) {
        return this._addCheck({
          kind: "date",
          message: ZZ
        })
      }
      time(ZZ) {
        return "string" === typeof ZZ ? this._addCheck({
          kind: "time",
          precision: null,
          message: ZZ
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.precision) ? null : null === ZZ || void 0 === ZZ ? void 0 : ZZ.precision,
          ...dZ.errToObj(null === ZZ || void 0 === ZZ ? void 0 : ZZ.message)
        })
      }
      duration(ZZ) {
        return this._addCheck({
          kind: "duration",
          ...dZ.errToObj(ZZ)
        })
      }
      regex(ZZ, fZ) {
        return this._addCheck({
          kind: "regex",
          regex: ZZ,
          ...dZ.errToObj(fZ)
        })
      }
      includes(ZZ, fZ) {
        return this._addCheck({
          kind: "includes",
          value: ZZ,
          position: null === fZ || void 0 === fZ ? void 0 : fZ.position,
          ...dZ.errToObj(null === fZ || void 0 === fZ ? void 0 : fZ.message)
        })
      }
      startsWith(ZZ, fZ) {
        return this._addCheck({
          kind: "startsWith",
          value: ZZ,
          ...dZ.errToObj(fZ)
        })
      }
      endsWith(ZZ, fZ) {
        return this._addCheck({
          kind: "endsWith",
          value: ZZ,
          ...dZ.errToObj(fZ)
        })
      }
      min(ZZ, fZ) {
        return this._addCheck({
          kind: "min",
          value: ZZ,
          ...dZ.errToObj(fZ)
        })
      }
      max(ZZ, fZ) {
        return this._addCheck({
          kind: "max",
          value: ZZ,
          ...dZ.errToObj(fZ)
        })
      }
      length(ZZ, fZ) {
        return this._addCheck({
          kind: "length",
          value: ZZ,
          ...dZ.errToObj(fZ)
        })
      }
      nonempty(ZZ) {
        return this.min(1, dZ.errToObj(ZZ))
      }
      trim() {
        return new Qf({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Qf({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Qf({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ZZ => "datetime" === ZZ.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ZZ => "date" === ZZ.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ZZ => "time" === ZZ.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ZZ => "duration" === ZZ.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ZZ => "email" === ZZ.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ZZ => "url" === ZZ.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ZZ => "emoji" === ZZ.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ZZ => "uuid" === ZZ.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((ZZ => "nanoid" === ZZ.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ZZ => "cuid" === ZZ.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ZZ => "cuid2" === ZZ.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ZZ => "ulid" === ZZ.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ZZ => "ip" === ZZ.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((ZZ => "base64" === ZZ.kind))
      }
      get minLength() {
        let ZZ = null;
        for (const fZ of this._def.checks) "min" === fZ.kind && (null === ZZ || fZ.value > ZZ) && (ZZ = fZ.value);
        return ZZ
      }
      get maxLength() {
        let ZZ = null;
        for (const fZ of this._def.checks) "max" === fZ.kind && (null === ZZ || fZ.value < ZZ) && (ZZ = fZ.value);
        return ZZ
      }
    }

    function af(ZZ, fZ) {
      const QZ = (ZZ.toString().split(".")[1] || "").length,
        aZ = (fZ.toString().split(".")[1] || "").length,
        sZ = QZ > aZ ? QZ : aZ;
      return parseInt(ZZ.toFixed(sZ).replace(".", "")) % parseInt(fZ.toFixed(sZ).replace(".", "")) / Math.pow(10, sZ)
    }
    Qf.create = ZZ => {
      var fZ;
      return new Qf({
        checks: [],
        typeName: xf.ZodString,
        coerce: null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.coerce) && void 0 !== fZ && fZ,
        ...PZ(ZZ)
      })
    };
    class sf extends UZ {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ZZ) {
        this._def.coerce && (ZZ.data = Number(ZZ.data));
        if (this._getType(ZZ) !== CZ.number) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.number,
            received: fZ.parsedType
          }), cZ
        }
        let fZ;
        const QZ = new JZ;
        for (const aZ of this._def.checks)
          if ("int" === aZ.kind) rZ.isInteger(ZZ.data) || (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
            code: vZ.invalid_type,
            expected: "integer",
            received: "float",
            message: aZ.message
          }), QZ.WU());
          else if ("min" === aZ.kind) {
          (aZ.inclusive ? ZZ.data < aZ.value : ZZ.data <= aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
            code: vZ.too_small,
            minimum: aZ.value,
            type: "number",
            inclusive: aZ.inclusive,
            exact: !1,
            message: aZ.message
          }), QZ.WU())
        } else if ("max" === aZ.kind) {
          (aZ.inclusive ? ZZ.data > aZ.value : ZZ.data >= aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
            code: vZ.too_big,
            maximum: aZ.value,
            type: "number",
            inclusive: aZ.inclusive,
            exact: !1,
            message: aZ.message
          }), QZ.WU())
        } else "multipleOf" === aZ.kind ? 0 !== af(ZZ.data, aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
          code: vZ.not_multiple_of,
          multipleOf: aZ.value,
          message: aZ.message
        }), QZ.WU()) : "finite" === aZ.kind ? Number.isFinite(ZZ.data) || (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
          code: vZ.not_finite,
          message: aZ.message
        }), QZ.WU()) : rZ.assertNever(aZ);
        return {
          status: QZ.value,
          value: ZZ.data
        }
      }
      gte(ZZ, fZ) {
        return this.setLimit("min", ZZ, !0, dZ.toString(fZ))
      }
      gt(ZZ, fZ) {
        return this.setLimit("min", ZZ, !1, dZ.toString(fZ))
      }
      lte(ZZ, fZ) {
        return this.setLimit("max", ZZ, !0, dZ.toString(fZ))
      }
      lt(ZZ, fZ) {
        return this.setLimit("max", ZZ, !1, dZ.toString(fZ))
      }
      setLimit(ZZ, fZ, QZ, aZ) {
        return new sf({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ZZ,
            value: fZ,
            inclusive: QZ,
            message: dZ.toString(aZ)
          }]
        })
      }
      _addCheck(ZZ) {
        return new sf({
          ...this._def,
          checks: [...this._def.checks, ZZ]
        })
      }
      int(ZZ) {
        return this._addCheck({
          kind: "int",
          message: dZ.toString(ZZ)
        })
      }
      positive(ZZ) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: dZ.toString(ZZ)
        })
      }
      negative(ZZ) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: dZ.toString(ZZ)
        })
      }
      nonpositive(ZZ) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: dZ.toString(ZZ)
        })
      }
      nonnegative(ZZ) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: dZ.toString(ZZ)
        })
      }
      multipleOf(ZZ, fZ) {
        return this._addCheck({
          kind: "multipleOf",
          value: ZZ,
          message: dZ.toString(fZ)
        })
      }
      finite(ZZ) {
        return this._addCheck({
          kind: "finite",
          message: dZ.toString(ZZ)
        })
      }
      safe(ZZ) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: dZ.toString(ZZ)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: dZ.toString(ZZ)
        })
      }
      get minValue() {
        let ZZ = null;
        for (const fZ of this._def.checks) "min" === fZ.kind && (null === ZZ || fZ.value > ZZ) && (ZZ = fZ.value);
        return ZZ
      }
      get maxValue() {
        let ZZ = null;
        for (const fZ of this._def.checks) "max" === fZ.kind && (null === ZZ || fZ.value < ZZ) && (ZZ = fZ.value);
        return ZZ
      }
      get isInt() {
        return !!this._def.checks.find((ZZ => "int" === ZZ.kind || "multipleOf" === ZZ.kind && rZ.isInteger(ZZ.value)))
      }
      get isFinite() {
        let ZZ = null,
          fZ = null;
        for (const QZ of this._def.checks) {
          if ("finite" === QZ.kind || "int" === QZ.kind || "multipleOf" === QZ.kind) return !0;
          "min" === QZ.kind ? (null === fZ || QZ.value > fZ) && (fZ = QZ.value) : "max" === QZ.kind && (null === ZZ || QZ.value < ZZ) && (ZZ = QZ.value)
        }
        return Number.isFinite(fZ) && Number.isFinite(ZZ)
      }
    }
    sf.create = ZZ => new sf({
      checks: [],
      typeName: xf.ZodNumber,
      coerce: (null === ZZ || void 0 === ZZ ? void 0 : ZZ.coerce) || !1,
      ...PZ(ZZ)
    });
    class Gf extends UZ {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ZZ) {
        this._def.coerce && (ZZ.data = BigInt(ZZ.data));
        if (this._getType(ZZ) !== CZ.bigint) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.bigint,
            received: fZ.parsedType
          }), cZ
        }
        let fZ;
        const QZ = new JZ;
        for (const aZ of this._def.checks)
          if ("min" === aZ.kind) {
            (aZ.inclusive ? ZZ.data < aZ.value : ZZ.data <= aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
              code: vZ.too_small,
              type: "bigint",
              minimum: aZ.value,
              inclusive: aZ.inclusive,
              message: aZ.message
            }), QZ.WU())
          } else if ("max" === aZ.kind) {
          (aZ.inclusive ? ZZ.data > aZ.value : ZZ.data >= aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
            code: vZ.too_big,
            type: "bigint",
            maximum: aZ.value,
            inclusive: aZ.inclusive,
            message: aZ.message
          }), QZ.WU())
        } else "multipleOf" === aZ.kind ? ZZ.data % aZ.value !== BigInt(0) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
          code: vZ.not_multiple_of,
          multipleOf: aZ.value,
          message: aZ.message
        }), QZ.WU()) : rZ.assertNever(aZ);
        return {
          status: QZ.value,
          value: ZZ.data
        }
      }
      gte(ZZ, fZ) {
        return this.setLimit("min", ZZ, !0, dZ.toString(fZ))
      }
      gt(ZZ, fZ) {
        return this.setLimit("min", ZZ, !1, dZ.toString(fZ))
      }
      lte(ZZ, fZ) {
        return this.setLimit("max", ZZ, !0, dZ.toString(fZ))
      }
      lt(ZZ, fZ) {
        return this.setLimit("max", ZZ, !1, dZ.toString(fZ))
      }
      setLimit(ZZ, fZ, QZ, aZ) {
        return new Gf({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ZZ,
            value: fZ,
            inclusive: QZ,
            message: dZ.toString(aZ)
          }]
        })
      }
      _addCheck(ZZ) {
        return new Gf({
          ...this._def,
          checks: [...this._def.checks, ZZ]
        })
      }
      positive(ZZ) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: dZ.toString(ZZ)
        })
      }
      negative(ZZ) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: dZ.toString(ZZ)
        })
      }
      nonpositive(ZZ) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: dZ.toString(ZZ)
        })
      }
      nonnegative(ZZ) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: dZ.toString(ZZ)
        })
      }
      multipleOf(ZZ, fZ) {
        return this._addCheck({
          kind: "multipleOf",
          value: ZZ,
          message: dZ.toString(fZ)
        })
      }
      get minValue() {
        let ZZ = null;
        for (const fZ of this._def.checks) "min" === fZ.kind && (null === ZZ || fZ.value > ZZ) && (ZZ = fZ.value);
        return ZZ
      }
      get maxValue() {
        let ZZ = null;
        for (const fZ of this._def.checks) "max" === fZ.kind && (null === ZZ || fZ.value < ZZ) && (ZZ = fZ.value);
        return ZZ
      }
    }
    Gf.create = ZZ => {
      var fZ;
      return new Gf({
        checks: [],
        typeName: xf.ZodBigInt,
        coerce: null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.coerce) && void 0 !== fZ && fZ,
        ...PZ(ZZ)
      })
    };
    class pf extends UZ {
      _parse(ZZ) {
        this._def.coerce && (ZZ.data = Boolean(ZZ.data));
        if (this._getType(ZZ) !== CZ.boolean) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.boolean,
            received: fZ.parsedType
          }), cZ
        }
        return AZ(ZZ.data)
      }
    }
    pf.create = ZZ => new pf({
      typeName: xf.ZodBoolean,
      coerce: (null === ZZ || void 0 === ZZ ? void 0 : ZZ.coerce) || !1,
      ...PZ(ZZ)
    });
    class yf extends UZ {
      _parse(ZZ) {
        this._def.coerce && (ZZ.data = new Date(ZZ.data));
        if (this._getType(ZZ) !== CZ.date) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.date,
            received: fZ.parsedType
          }), cZ
        }
        if (isNaN(ZZ.data.getTime())) {
          return nZ(this._getOrReturnCtx(ZZ), {
            code: vZ.invalid_date
          }), cZ
        }
        const fZ = new JZ;
        let QZ;
        for (const aZ of this._def.checks) "min" === aZ.kind ? ZZ.data.getTime() < aZ.value && (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          code: vZ.too_small,
          message: aZ.message,
          inclusive: !0,
          exact: !1,
          minimum: aZ.value,
          type: "date"
        }), fZ.WU()) : "max" === aZ.kind ? ZZ.data.getTime() > aZ.value && (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
          code: vZ.too_big,
          message: aZ.message,
          inclusive: !0,
          exact: !1,
          maximum: aZ.value,
          type: "date"
        }), fZ.WU()) : rZ.assertNever(aZ);
        return {
          status: fZ.value,
          value: new Date(ZZ.data.getTime())
        }
      }
      _addCheck(ZZ) {
        return new yf({
          ...this._def,
          checks: [...this._def.checks, ZZ]
        })
      }
      min(ZZ, fZ) {
        return this._addCheck({
          kind: "min",
          value: ZZ.getTime(),
          message: dZ.toString(fZ)
        })
      }
      max(ZZ, fZ) {
        return this._addCheck({
          kind: "max",
          value: ZZ.getTime(),
          message: dZ.toString(fZ)
        })
      }
      get minDate() {
        let ZZ = null;
        for (const fZ of this._def.checks) "min" === fZ.kind && (null === ZZ || fZ.value > ZZ) && (ZZ = fZ.value);
        return null != ZZ ? new Date(ZZ) : null
      }
      get maxDate() {
        let ZZ = null;
        for (const fZ of this._def.checks) "max" === fZ.kind && (null === ZZ || fZ.value < ZZ) && (ZZ = fZ.value);
        return null != ZZ ? new Date(ZZ) : null
      }
    }
    yf.create = ZZ => new yf({
      checks: [],
      coerce: (null === ZZ || void 0 === ZZ ? void 0 : ZZ.coerce) || !1,
      typeName: xf.ZodDate,
      ...PZ(ZZ)
    });
    class rf extends UZ {
      _parse(ZZ) {
        if (this._getType(ZZ) !== CZ.symbol) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.symbol,
            received: fZ.parsedType
          }), cZ
        }
        return AZ(ZZ.data)
      }
    }
    rf.create = ZZ => new rf({
      typeName: xf.ZodSymbol,
      ...PZ(ZZ)
    });
    class Nf extends UZ {
      _parse(ZZ) {
        if (this._getType(ZZ) !== CZ.undefined) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.undefined,
            received: fZ.parsedType
          }), cZ
        }
        return AZ(ZZ.data)
      }
    }
    Nf.create = ZZ => new Nf({
      typeName: xf.ZodUndefined,
      ...PZ(ZZ)
    });
    class gf extends UZ {
      _parse(ZZ) {
        if (this._getType(ZZ) !== CZ.null) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.null,
            received: fZ.parsedType
          }), cZ
        }
        return AZ(ZZ.data)
      }
    }
    gf.create = ZZ => new gf({
      typeName: xf.ZodNull,
      ...PZ(ZZ)
    });
    class If extends UZ {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ZZ) {
        return AZ(ZZ.data)
      }
    }
    If.create = ZZ => new If({
      typeName: xf.ZodAny,
      ...PZ(ZZ)
    });
    class Cf extends UZ {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ZZ) {
        return AZ(ZZ.data)
      }
    }
    Cf.create = ZZ => new Cf({
      typeName: xf.ZodUnknown,
      ...PZ(ZZ)
    });
    class Kf extends UZ {
      _parse(ZZ) {
        const fZ = this._getOrReturnCtx(ZZ);
        return nZ(fZ, {
          code: vZ.invalid_type,
          expected: CZ.never,
          received: fZ.parsedType
        }), cZ
      }
    }
    Kf.create = ZZ => new Kf({
      typeName: xf.ZodNever,
      ...PZ(ZZ)
    });
    class vf extends UZ {
      _parse(ZZ) {
        if (this._getType(ZZ) !== CZ.undefined) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.void,
            received: fZ.parsedType
          }), cZ
        }
        return AZ(ZZ.data)
      }
    }
    vf.create = ZZ => new vf({
      typeName: xf.ZodVoid,
      ...PZ(ZZ)
    });
    class uf extends UZ {
      _parse(ZZ) {
        const {
          ctx: fZ,
          status: QZ
        } = this._processInputParams(ZZ), aZ = this._def;
        if (fZ.parsedType !== CZ.array) return nZ(fZ, {
          code: vZ.invalid_type,
          expected: CZ.array,
          received: fZ.parsedType
        }), cZ;
        if (null !== aZ.exactLength) {
          const ZZ = fZ.data.length > aZ.exactLength.value,
            sZ = fZ.data.length < aZ.exactLength.value;
          (ZZ || sZ) && (nZ(fZ, {
            code: ZZ ? vZ.too_big : vZ.too_small,
            minimum: sZ ? aZ.exactLength.value : void 0,
            maximum: ZZ ? aZ.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: aZ.exactLength.message
          }), QZ.WU())
        }
        if (null !== aZ.minLength && fZ.data.length < aZ.minLength.value && (nZ(fZ, {
            code: vZ.too_small,
            minimum: aZ.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: aZ.minLength.message
          }), QZ.WU()), null !== aZ.maxLength && fZ.data.length > aZ.maxLength.value && (nZ(fZ, {
            code: vZ.too_big,
            maximum: aZ.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: aZ.maxLength.message
          }), QZ.WU()), fZ.common.async) return Promise.all([...fZ.data].map(((ZZ, QZ) => aZ.type._parseAsync(new iZ(fZ, ZZ, fZ.path, QZ))))).then((ZZ => JZ.mergeArray(QZ, ZZ)));
        const sZ = [...fZ.data].map(((ZZ, QZ) => aZ.type._parseSync(new iZ(fZ, ZZ, fZ.path, QZ))));
        return JZ.mergeArray(QZ, sZ)
      }
      get element() {
        return this._def.type
      }
      min(ZZ, fZ) {
        return new uf({
          ...this._def,
          minLength: {
            value: ZZ,
            message: dZ.toString(fZ)
          }
        })
      }
      max(ZZ, fZ) {
        return new uf({
          ...this._def,
          maxLength: {
            value: ZZ,
            message: dZ.toString(fZ)
          }
        })
      }
      length(ZZ, fZ) {
        return new uf({
          ...this._def,
          exactLength: {
            value: ZZ,
            message: dZ.toString(fZ)
          }
        })
      }
      nonempty(ZZ) {
        return this.min(1, ZZ)
      }
    }

    function qf(ZZ) {
      if (ZZ instanceof zf) {
        const fZ = {};
        for (const QZ in ZZ.shape) {
          const aZ = ZZ.shape[QZ];
          fZ[QZ] = Uf.create(qf(aZ))
        }
        return new zf({
          ...ZZ._def,
          shape: () => fZ
        })
      }
      return ZZ instanceof uf ? new uf({
        ...ZZ._def,
        type: qf(ZZ.element)
      }) : ZZ instanceof Uf ? Uf.create(qf(ZZ.unwrap())) : ZZ instanceof kf ? kf.create(qf(ZZ.unwrap())) : ZZ instanceof Af ? Af.create(ZZ.items.map((ZZ => qf(ZZ)))) : ZZ
    }
    uf.create = (ZZ, fZ) => new uf({
      type: ZZ,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: xf.ZodArray,
      ...PZ(fZ)
    });
    class zf extends UZ {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ZZ = this._def.shape(),
          fZ = rZ.objectKeys(ZZ);
        return this._cached = {
          shape: ZZ,
          keys: fZ
        }
      }
      _parse(ZZ) {
        if (this._getType(ZZ) !== CZ.object) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.object,
            received: fZ.parsedType
          }), cZ
        }
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ), {
          shape: aZ,
          keys: sZ
        } = this._getCached(), GZ = [];
        if (!(this._def.catchall instanceof Kf && "strip" === this._def.unknownKeys))
          for (const yZ in QZ.data) sZ.includes(yZ) || GZ.push(yZ);
        const pZ = [];
        for (const yZ of sZ) {
          const ZZ = aZ[yZ],
            fZ = QZ.data[yZ];
          pZ.push({
            key: {
              status: "valid",
              value: yZ
            },
            value: ZZ._parse(new iZ(QZ, fZ, QZ.path, yZ)),
            alwaysSet: yZ in QZ.data
          })
        }
        if (this._def.catchall instanceof Kf) {
          const ZZ = this._def.unknownKeys;
          if ("passthrough" === ZZ)
            for (const fZ of GZ) pZ.push({
              key: {
                status: "valid",
                value: fZ
              },
              value: {
                status: "valid",
                value: QZ.data[fZ]
              }
            });
          else if ("strict" === ZZ) GZ.length > 0 && (nZ(QZ, {
            code: vZ.unrecognized_keys,
            keys: GZ
          }), fZ.WU());
          else if ("strip" !== ZZ) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ZZ = this._def.catchall;
          for (const fZ of GZ) {
            const aZ = QZ.data[fZ];
            pZ.push({
              key: {
                status: "valid",
                value: fZ
              },
              value: ZZ._parse(new iZ(QZ, aZ, QZ.path, fZ)),
              alwaysSet: fZ in QZ.data
            })
          }
        }
        return QZ.common.async ? Promise.resolve().then((async () => {
          const ZZ = [];
          for (const fZ of pZ) {
            const QZ = await fZ.key,
              aZ = await fZ.value;
            ZZ.push({
              key: QZ,
              value: aZ,
              alwaysSet: fZ.alwaysSet
            })
          }
          return ZZ
        })).then((ZZ => JZ.mergeObjectSync(fZ, ZZ))) : JZ.mergeObjectSync(fZ, pZ)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ZZ) {
        return dZ.errToObj, new zf({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ZZ ? {
            errorMap: (fZ, QZ) => {
              var aZ, sZ, GZ, pZ;
              const yZ = null !== (GZ = null === (sZ = (aZ = this._def).errorMap) || void 0 === sZ ? void 0 : sZ.call(aZ, fZ, QZ).message) && void 0 !== GZ ? GZ : QZ.defaultError;
              return "unrecognized_keys" === fZ.code ? {
                message: null !== (pZ = dZ.errToObj(ZZ).message) && void 0 !== pZ ? pZ : yZ
              } : {
                message: yZ
              }
            }
          } : {}
        })
      }
      strip() {
        return new zf({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new zf({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ZZ) {
        return new zf({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ZZ
          })
        })
      }
      merge(ZZ) {
        return new zf({
          unknownKeys: ZZ._def.unknownKeys,
          catchall: ZZ._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ZZ._def.shape()
          }),
          typeName: xf.ZodObject
        })
      }
      setKey(ZZ, fZ) {
        return this.augment({
          [ZZ]: fZ
        })
      }
      catchall(ZZ) {
        return new zf({
          ...this._def,
          catchall: ZZ
        })
      }
      cv(ZZ) {
        const fZ = {};
        return rZ.objectKeys(ZZ).forEach((QZ => {
          ZZ[QZ] && this.shape[QZ] && (fZ[QZ] = this.shape[QZ])
        })), new zf({
          ...this._def,
          shape: () => fZ
        })
      }
      omit(ZZ) {
        const fZ = {};
        return rZ.objectKeys(this.shape).forEach((QZ => {
          ZZ[QZ] || (fZ[QZ] = this.shape[QZ])
        })), new zf({
          ...this._def,
          shape: () => fZ
        })
      }
      deepPartial() {
        return qf(this)
      }
      partial(ZZ) {
        const fZ = {};
        return rZ.objectKeys(this.shape).forEach((QZ => {
          const aZ = this.shape[QZ];
          ZZ && !ZZ[QZ] ? fZ[QZ] = aZ : fZ[QZ] = aZ.optional()
        })), new zf({
          ...this._def,
          shape: () => fZ
        })
      }
      required(ZZ) {
        const fZ = {};
        return rZ.objectKeys(this.shape).forEach((QZ => {
          if (ZZ && !ZZ[QZ]) fZ[QZ] = this.shape[QZ];
          else {
            let ZZ = this.shape[QZ];
            for (; ZZ instanceof Uf;) ZZ = ZZ._def.innerType;
            fZ[QZ] = ZZ
          }
        })), new zf({
          ...this._def,
          shape: () => fZ
        })
      }
      keyof() {
        return df(rZ.objectKeys(this.shape))
      }
    }
    zf.create = (ZZ, fZ) => new zf({
      shape: () => ZZ,
      unknownKeys: "strip",
      catchall: Kf.create(),
      typeName: xf.ZodObject,
      ...PZ(fZ)
    }), zf.strictCreate = (ZZ, fZ) => new zf({
      shape: () => ZZ,
      unknownKeys: "strict",
      catchall: Kf.create(),
      typeName: xf.ZodObject,
      ...PZ(fZ)
    }), zf.lazycreate = (ZZ, fZ) => new zf({
      shape: ZZ,
      unknownKeys: "strip",
      catchall: Kf.create(),
      typeName: xf.ZodObject,
      ...PZ(fZ)
    });
    class hf extends UZ {
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ), QZ = this._def.options;
        if (fZ.common.async) return Promise.all(QZ.map((async ZZ => {
          const QZ = {
            ...fZ,
            common: {
              ...fZ.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ZZ._parseAsync({
              data: fZ.data,
              path: fZ.path,
              parent: QZ
            }),
            ctx: QZ
          }
        }))).then((function(ZZ) {
          for (const fZ of ZZ)
            if ("valid" === fZ.result.status) return fZ.result;
          for (const aZ of ZZ)
            if ("WU" === aZ.result.status) return fZ.common.issues.push(...aZ.ctx.common.issues), aZ.result;
          const QZ = ZZ.map((ZZ => new uZ(ZZ.ctx.common.issues)));
          return nZ(fZ, {
            code: vZ.invalid_union,
            unionErrors: QZ
          }), cZ
        }));
        {
          let ZZ;
          const aZ = [];
          for (const GZ of QZ) {
            const QZ = {
                ...fZ,
                common: {
                  ...fZ.common,
                  issues: []
                },
                parent: null
              },
              sZ = GZ._parseSync({
                data: fZ.data,
                path: fZ.path,
                parent: QZ
              });
            if ("valid" === sZ.status) return sZ;
            "WU" !== sZ.status || ZZ || (ZZ = {
              result: sZ,
              ctx: QZ
            }), QZ.common.issues.length && aZ.push(QZ.common.issues)
          }
          if (ZZ) return fZ.common.issues.push(...ZZ.ctx.common.issues), ZZ.result;
          const sZ = aZ.map((ZZ => new uZ(ZZ)));
          return nZ(fZ, {
            code: vZ.invalid_union,
            unionErrors: sZ
          }), cZ
        }
      }
      get options() {
        return this._def.options
      }
    }
    hf.create = (ZZ, fZ) => new hf({
      options: ZZ,
      typeName: xf.ZodUnion,
      ...PZ(fZ)
    });
    const of = ZZ => ZZ instanceof Mf ? of(ZZ.schema) : ZZ instanceof Pf ? of(ZZ.innerType()) : ZZ instanceof Xf ? [ZZ.value] : ZZ instanceof Ef ? ZZ.options : ZZ instanceof tf ? rZ.objectValues(ZZ.enum) : ZZ instanceof Vf ? of(ZZ._def.innerType) : ZZ instanceof Nf ? [void 0] : ZZ instanceof gf ? [null] : ZZ instanceof Uf ? [void 0, ...of(ZZ.unwrap())] : ZZ instanceof kf ? [null, ...of(ZZ.unwrap())] : ZZ instanceof Ff || ZZ instanceof Rf ? of(ZZ.unwrap()) : ZZ instanceof Df ? of(ZZ._def.innerType) : [];
    class nf extends UZ {
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ);
        if (fZ.parsedType !== CZ.object) return nZ(fZ, {
          code: vZ.invalid_type,
          expected: CZ.object,
          received: fZ.parsedType
        }), cZ;
        const QZ = this.discriminator,
          aZ = fZ.data[QZ],
          sZ = this.optionsMap.get(aZ);
        return sZ ? fZ.common.async ? sZ._parseAsync({
          data: fZ.data,
          path: fZ.path,
          parent: fZ
        }) : sZ._parseSync({
          data: fZ.data,
          path: fZ.path,
          parent: fZ
        }) : (nZ(fZ, {
          code: vZ.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [QZ]
        }), cZ)
      }
      get discriminator() {
        return this._def.discriminator
      }
      get options() {
        return this._def.options
      }
      get optionsMap() {
        return this._def.optionsMap
      }
      static create(ZZ, fZ, QZ) {
        const aZ = new Map;
        for (const sZ of fZ) {
          const fZ = of(sZ.shape[ZZ]);
          if (!fZ.length) throw new Error(`A discriminator value for key \`${ZZ}\` could not be extracted from all schema options`);
          for (const QZ of fZ) {
            if (aZ.has(QZ)) throw new Error(`Discriminator property ${String(ZZ)} has duplicate value ${String(QZ)}`);
            aZ.set(QZ, sZ)
          }
        }
        return new nf({
          typeName: xf.ZodDiscriminatedUnion,
          discriminator: ZZ,
          options: fZ,
          optionsMap: aZ,
          ...PZ(QZ)
        })
      }
    }

    function Jf(ZZ, fZ) {
      const QZ = KZ(ZZ),
        aZ = KZ(fZ);
      if (ZZ === fZ) return {
        valid: !0,
        data: ZZ
      };
      if (QZ === CZ.object && aZ === CZ.object) {
        const QZ = rZ.objectKeys(fZ),
          aZ = rZ.objectKeys(ZZ).filter((ZZ => -1 !== QZ.indexOf(ZZ))),
          sZ = {
            ...ZZ,
            ...fZ
          };
        for (const GZ of aZ) {
          const QZ = Jf(ZZ[GZ], fZ[GZ]);
          if (!QZ.valid) return {
            valid: !1
          };
          sZ[GZ] = QZ.data
        }
        return {
          valid: !0,
          data: sZ
        }
      }
      if (QZ === CZ.array && aZ === CZ.array) {
        if (ZZ.length !== fZ.length) return {
          valid: !1
        };
        const QZ = [];
        for (let aZ = 0; aZ < ZZ.length; aZ++) {
          const sZ = Jf(ZZ[aZ], fZ[aZ]);
          if (!sZ.valid) return {
            valid: !1
          };
          QZ.push(sZ.data)
        }
        return {
          valid: !0,
          data: QZ
        }
      }
      return QZ === CZ.date && aZ === CZ.date && +ZZ === +fZ ? {
        valid: !0,
        data: ZZ
      } : {
        valid: !1
      }
    }
    class bf extends UZ {
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ), aZ = (ZZ, aZ) => {
          if (WZ(ZZ) || WZ(aZ)) return cZ;
          const sZ = Jf(ZZ.value, aZ.value);
          return sZ.valid ? ((SZ(ZZ) || SZ(aZ)) && fZ.WU(), {
            status: fZ.value,
            value: sZ.data
          }) : (nZ(QZ, {
            code: vZ.invalid_intersection_types
          }), cZ)
        };
        return QZ.common.async ? Promise.all([this._def.left._parseAsync({
          data: QZ.data,
          path: QZ.path,
          parent: QZ
        }), this._def.right._parseAsync({
          data: QZ.data,
          path: QZ.path,
          parent: QZ
        })]).then((ZZ => {
          let [fZ, QZ] = ZZ;
          return aZ(fZ, QZ)
        })) : aZ(this._def.left._parseSync({
          data: QZ.data,
          path: QZ.path,
          parent: QZ
        }), this._def.right._parseSync({
          data: QZ.data,
          path: QZ.path,
          parent: QZ
        }))
      }
    }
    bf.create = (ZZ, fZ, QZ) => new bf({
      left: ZZ,
      right: fZ,
      typeName: xf.ZodIntersection,
      ...PZ(QZ)
    });
    class Af extends UZ {
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ);
        if (QZ.parsedType !== CZ.array) return nZ(QZ, {
          code: vZ.invalid_type,
          expected: CZ.array,
          received: QZ.parsedType
        }), cZ;
        if (QZ.data.length < this._def.items.length) return nZ(QZ, {
          code: vZ.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), cZ;
        !this._def.rest && QZ.data.length > this._def.items.length && (nZ(QZ, {
          code: vZ.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), fZ.WU());
        const aZ = [...QZ.data].map(((ZZ, fZ) => {
          const aZ = this._def.items[fZ] || this._def.rest;
          return aZ ? aZ._parse(new iZ(QZ, ZZ, QZ.path, fZ)) : null
        })).filter((ZZ => !!ZZ));
        return QZ.common.async ? Promise.all(aZ).then((ZZ => JZ.mergeArray(fZ, ZZ))) : JZ.mergeArray(fZ, aZ)
      }
      get items() {
        return this._def.items
      }
      rest(ZZ) {
        return new Af({
          ...this._def,
          rest: ZZ
        })
      }
    }
    Af.create = (ZZ, fZ) => {
      if (!Array.isArray(ZZ)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Af({
        items: ZZ,
        typeName: xf.ZodTuple,
        rest: null,
        ...PZ(fZ)
      })
    };
    class Wf extends UZ {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ);
        if (QZ.parsedType !== CZ.object) return nZ(QZ, {
          code: vZ.invalid_type,
          expected: CZ.object,
          received: QZ.parsedType
        }), cZ;
        const aZ = [],
          sZ = this._def.keyType,
          GZ = this._def.valueType;
        for (const pZ in QZ.data) aZ.push({
          key: sZ._parse(new iZ(QZ, pZ, QZ.path, pZ)),
          value: GZ._parse(new iZ(QZ, QZ.data[pZ], QZ.path, pZ)),
          alwaysSet: pZ in QZ.data
        });
        return QZ.common.async ? JZ.mergeObjectAsync(fZ, aZ) : JZ.mergeObjectSync(fZ, aZ)
      }
      get element() {
        return this._def.valueType
      }
      static create(ZZ, fZ, QZ) {
        return new Wf(fZ instanceof UZ ? {
          keyType: ZZ,
          valueType: fZ,
          typeName: xf.ZodRecord,
          ...PZ(QZ)
        } : {
          keyType: Qf.create(),
          valueType: ZZ,
          typeName: xf.ZodRecord,
          ...PZ(fZ)
        })
      }
    }
    class Sf extends UZ {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ);
        if (QZ.parsedType !== CZ.map) return nZ(QZ, {
          code: vZ.invalid_type,
          expected: CZ.map,
          received: QZ.parsedType
        }), cZ;
        const aZ = this._def.keyType,
          sZ = this._def.valueType,
          GZ = [...QZ.data.entries()].map(((ZZ, fZ) => {
            let [GZ, pZ] = ZZ;
            return {
              key: aZ._parse(new iZ(QZ, GZ, QZ.path, [fZ, "key"])),
              value: sZ._parse(new iZ(QZ, pZ, QZ.path, [fZ, "value"]))
            }
          }));
        if (QZ.common.async) {
          const ZZ = new Map;
          return Promise.resolve().then((async () => {
            for (const QZ of GZ) {
              const aZ = await QZ.key,
                sZ = await QZ.value;
              if ("aborted" === aZ.status || "aborted" === sZ.status) return cZ;
              "WU" !== aZ.status && "WU" !== sZ.status || fZ.WU(), ZZ.set(aZ.value, sZ.value)
            }
            return {
              status: fZ.value,
              value: ZZ
            }
          }))
        } {
          const ZZ = new Map;
          for (const QZ of GZ) {
            const aZ = QZ.key,
              sZ = QZ.value;
            if ("aborted" === aZ.status || "aborted" === sZ.status) return cZ;
            "WU" !== aZ.status && "WU" !== sZ.status || fZ.WU(), ZZ.set(aZ.value, sZ.value)
          }
          return {
            status: fZ.value,
            value: ZZ
          }
        }
      }
    }
    Sf.create = (ZZ, fZ, QZ) => new Sf({
      valueType: fZ,
      keyType: ZZ,
      typeName: xf.ZodMap,
      ...PZ(QZ)
    });
    class Lf extends UZ {
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ);
        if (QZ.parsedType !== CZ.set) return nZ(QZ, {
          code: vZ.invalid_type,
          expected: CZ.set,
          received: QZ.parsedType
        }), cZ;
        const aZ = this._def;
        null !== aZ.minSize && QZ.data.size < aZ.minSize.value && (nZ(QZ, {
          code: vZ.too_small,
          minimum: aZ.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: aZ.minSize.message
        }), fZ.WU()), null !== aZ.maxSize && QZ.data.size > aZ.maxSize.value && (nZ(QZ, {
          code: vZ.too_big,
          maximum: aZ.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: aZ.maxSize.message
        }), fZ.WU());
        const sZ = this._def.valueType;

        function GZ(ZZ) {
          const QZ = new Set;
          for (const aZ of ZZ) {
            if ("aborted" === aZ.status) return cZ;
            "WU" === aZ.status && fZ.WU(), QZ.add(aZ.value)
          }
          return {
            status: fZ.value,
            value: QZ
          }
        }
        const pZ = [...QZ.data.values()].map(((ZZ, fZ) => sZ._parse(new iZ(QZ, ZZ, QZ.path, fZ))));
        return QZ.common.async ? Promise.all(pZ).then((ZZ => GZ(ZZ))) : GZ(pZ)
      }
      min(ZZ, fZ) {
        return new Lf({
          ...this._def,
          minSize: {
            value: ZZ,
            message: dZ.toString(fZ)
          }
        })
      }
      max(ZZ, fZ) {
        return new Lf({
          ...this._def,
          maxSize: {
            value: ZZ,
            message: dZ.toString(fZ)
          }
        })
      }
      size(ZZ, fZ) {
        return this.min(ZZ, fZ).max(ZZ, fZ)
      }
      nonempty(ZZ) {
        return this.min(1, ZZ)
      }
    }
    Lf.create = (ZZ, fZ) => new Lf({
      valueType: ZZ,
      minSize: null,
      maxSize: null,
      typeName: xf.ZodSet,
      ...PZ(fZ)
    });
    class ef extends UZ {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ);
        if (fZ.parsedType !== CZ.function) return nZ(fZ, {
          code: vZ.invalid_type,
          expected: CZ.function,
          received: fZ.parsedType
        }), cZ;

        function QZ(ZZ, QZ) {
          return oZ({
            data: ZZ,
            path: fZ.path,
            errorMaps: [fZ.common.contextualErrorMap, fZ.schemaErrorMap, hZ(), qZ].filter((ZZ => !!ZZ)),
            issueData: {
              code: vZ.invalid_arguments,
              argumentsError: QZ
            }
          })
        }

        function aZ(ZZ, QZ) {
          return oZ({
            data: ZZ,
            path: fZ.path,
            errorMaps: [fZ.common.contextualErrorMap, fZ.schemaErrorMap, hZ(), qZ].filter((ZZ => !!ZZ)),
            issueData: {
              code: vZ.invalid_return_type,
              returnTypeError: QZ
            }
          })
        }
        const sZ = {
            errorMap: fZ.common.contextualErrorMap
          },
          GZ = fZ.data;
        if (this._def.returns instanceof Hf) {
          const ZZ = this;
          return AZ((async function() {
            for (var fZ = arguments.length, pZ = new Array(fZ), yZ = 0; yZ < fZ; yZ++) pZ[yZ] = arguments[yZ];
            const rZ = new uZ([]),
              NZ = await ZZ._def.args.parseAsync(pZ, sZ).catch((ZZ => {
                throw rZ.addIssue(QZ(pZ, ZZ)), rZ
              })),
              gZ = await Reflect.apply(GZ, this, NZ);
            return await ZZ._def.returns._def.type.parseAsync(gZ, sZ).catch((ZZ => {
              throw rZ.addIssue(aZ(gZ, ZZ)), rZ
            }))
          }))
        } {
          const ZZ = this;
          return AZ((function() {
            for (var fZ = arguments.length, pZ = new Array(fZ), yZ = 0; yZ < fZ; yZ++) pZ[yZ] = arguments[yZ];
            const rZ = ZZ._def.args.safeParse(pZ, sZ);
            if (!rZ.success) throw new uZ([QZ(pZ, rZ.error)]);
            const NZ = Reflect.apply(GZ, this, rZ.data),
              gZ = ZZ._def.returns.safeParse(NZ, sZ);
            if (!gZ.success) throw new uZ([aZ(NZ, gZ.error)]);
            return gZ.data
          }))
        }
      }
      parameters() {
        return this._def.args
      }
      returnType() {
        return this._def.returns
      }
      args() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return new ef({
          ...this._def,
          args: Af.create(fZ).rest(Cf.create())
        })
      }
      returns(ZZ) {
        return new ef({
          ...this._def,
          returns: ZZ
        })
      }
      implement(ZZ) {
        return this.parse(ZZ)
      }
      strictImplement(ZZ) {
        return this.parse(ZZ)
      }
      static create(ZZ, fZ, QZ) {
        return new ef({
          args: ZZ || Af.create([]).rest(Cf.create()),
          returns: fZ || Cf.create(),
          typeName: xf.ZodFunction,
          ...PZ(QZ)
        })
      }
    }
    class Mf extends UZ {
      get schema() {
        return this._def.getter()
      }
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ);
        return this._def.getter()._parse({
          data: fZ.data,
          path: fZ.path,
          parent: fZ
        })
      }
    }
    Mf.create = (ZZ, fZ) => new Mf({
      getter: ZZ,
      typeName: xf.ZodLazy,
      ...PZ(fZ)
    });
    class Xf extends UZ {
      _parse(ZZ) {
        if (ZZ.data !== this._def.value) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            received: fZ.data,
            code: vZ.invalid_literal,
            expected: this._def.value
          }), cZ
        }
        return {
          status: "valid",
          value: ZZ.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function df(ZZ, fZ) {
      return new Ef({
        values: ZZ,
        typeName: xf.ZodEnum,
        ...PZ(fZ)
      })
    }
    Xf.create = (ZZ, fZ) => new Xf({
      value: ZZ,
      typeName: xf.ZodLiteral,
      ...PZ(fZ)
    });
    class Ef extends UZ {
      constructor() {
        super(...arguments), EZ.set(this, void 0)
      }
      _parse(ZZ) {
        if ("string" !== typeof ZZ.data) {
          const fZ = this._getOrReturnCtx(ZZ),
            QZ = this._def.values;
          return nZ(fZ, {
            expected: rZ.joinValues(QZ),
            received: fZ.parsedType,
            code: vZ.invalid_type
          }), cZ
        }
        if (MZ(this, EZ) || XZ(this, EZ, new Set(this._def.values)), !MZ(this, EZ).has(ZZ.data)) {
          const fZ = this._getOrReturnCtx(ZZ),
            QZ = this._def.values;
          return nZ(fZ, {
            received: fZ.data,
            code: vZ.invalid_enum_value,
            options: QZ
          }), cZ
        }
        return AZ(ZZ.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ZZ = {};
        for (const fZ of this._def.values) ZZ[fZ] = fZ;
        return ZZ
      }
      get Values() {
        const ZZ = {};
        for (const fZ of this._def.values) ZZ[fZ] = fZ;
        return ZZ
      }
      get Enum() {
        const ZZ = {};
        for (const fZ of this._def.values) ZZ[fZ] = fZ;
        return ZZ
      }
      extract(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Ef.create(ZZ, {
          ...this._def,
          ...fZ
        })
      }
      exclude(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Ef.create(this.options.filter((fZ => !ZZ.includes(fZ))), {
          ...this._def,
          ...fZ
        })
      }
    }
    EZ = new WeakMap, Ef.create = df;
    class tf extends UZ {
      constructor() {
        super(...arguments), tZ.set(this, void 0)
      }
      _parse(ZZ) {
        const fZ = rZ.getValidEnumValues(this._def.values),
          QZ = this._getOrReturnCtx(ZZ);
        if (QZ.parsedType !== CZ.string && QZ.parsedType !== CZ.number) {
          const ZZ = rZ.objectValues(fZ);
          return nZ(QZ, {
            expected: rZ.joinValues(ZZ),
            received: QZ.parsedType,
            code: vZ.invalid_type
          }), cZ
        }
        if (MZ(this, tZ) || XZ(this, tZ, new Set(rZ.getValidEnumValues(this._def.values))), !MZ(this, tZ).has(ZZ.data)) {
          const ZZ = rZ.objectValues(fZ);
          return nZ(QZ, {
            received: QZ.data,
            code: vZ.invalid_enum_value,
            options: ZZ
          }), cZ
        }
        return AZ(ZZ.data)
      }
      get enum() {
        return this._def.values
      }
    }
    tZ = new WeakMap, tf.create = (ZZ, fZ) => new tf({
      values: ZZ,
      typeName: xf.ZodNativeEnum,
      ...PZ(fZ)
    });
    class Hf extends UZ {
      unwrap() {
        return this._def.type
      }
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ);
        if (fZ.parsedType !== CZ.promise && !1 === fZ.common.async) return nZ(fZ, {
          code: vZ.invalid_type,
          expected: CZ.promise,
          received: fZ.parsedType
        }), cZ;
        const QZ = fZ.parsedType === CZ.promise ? fZ.data : Promise.resolve(fZ.data);
        return AZ(QZ.then((ZZ => this._def.type.parseAsync(ZZ, {
          path: fZ.path,
          errorMap: fZ.common.contextualErrorMap
        }))))
      }
    }
    Hf.create = (ZZ, fZ) => new Hf({
      type: ZZ,
      typeName: xf.ZodPromise,
      ...PZ(fZ)
    });
    class Pf extends UZ {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === xf.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ), aZ = this._def.effect || null, sZ = {
          addIssue: ZZ => {
            nZ(QZ, ZZ), ZZ.fatal ? fZ.abort() : fZ.WU()
          },
          get path() {
            return QZ.path
          }
        };
        if (sZ.addIssue = sZ.addIssue.bind(sZ), "preprocess" === aZ.type) {
          const ZZ = aZ.transform(QZ.data, sZ);
          if (QZ.common.async) return Promise.resolve(ZZ).then((async ZZ => {
            if ("aborted" === fZ.value) return cZ;
            const aZ = await this._def.schema._parseAsync({
              data: ZZ,
              path: QZ.path,
              parent: QZ
            });
            return "aborted" === aZ.status ? cZ : "WU" === aZ.status || "WU" === fZ.value ? bZ(aZ.value) : aZ
          }));
          {
            if ("aborted" === fZ.value) return cZ;
            const aZ = this._def.schema._parseSync({
              data: ZZ,
              path: QZ.path,
              parent: QZ
            });
            return "aborted" === aZ.status ? cZ : "WU" === aZ.status || "WU" === fZ.value ? bZ(aZ.value) : aZ
          }
        }
        if ("refinement" === aZ.type) {
          const ZZ = ZZ => {
            const fZ = aZ.refinement(ZZ, sZ);
            if (QZ.common.async) return Promise.resolve(fZ);
            if (fZ instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ZZ
          };
          if (!1 === QZ.common.async) {
            const aZ = this._def.schema._parseSync({
              data: QZ.data,
              path: QZ.path,
              parent: QZ
            });
            return "aborted" === aZ.status ? cZ : ("WU" === aZ.status && fZ.WU(), ZZ(aZ.value), {
              status: fZ.value,
              value: aZ.value
            })
          }
          return this._def.schema._parseAsync({
            data: QZ.data,
            path: QZ.path,
            parent: QZ
          }).then((QZ => "aborted" === QZ.status ? cZ : ("WU" === QZ.status && fZ.WU(), ZZ(QZ.value).then((() => ({
            status: fZ.value,
            value: QZ.value
          }))))))
        }
        if ("transform" === aZ.type) {
          if (!1 === QZ.common.async) {
            const ZZ = this._def.schema._parseSync({
              data: QZ.data,
              path: QZ.path,
              parent: QZ
            });
            if (!LZ(ZZ)) return ZZ;
            const GZ = aZ.transform(ZZ.value, sZ);
            if (GZ instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: fZ.value,
              value: GZ
            }
          }
          return this._def.schema._parseAsync({
            data: QZ.data,
            path: QZ.path,
            parent: QZ
          }).then((ZZ => LZ(ZZ) ? Promise.resolve(aZ.transform(ZZ.value, sZ)).then((ZZ => ({
            status: fZ.value,
            value: ZZ
          }))) : ZZ))
        }
        rZ.assertNever(aZ)
      }
    }
    Pf.create = (ZZ, fZ, QZ) => new Pf({
      schema: ZZ,
      typeName: xf.ZodEffects,
      effect: fZ,
      ...PZ(QZ)
    }), Pf.createWithPreprocess = (ZZ, fZ, QZ) => new Pf({
      schema: fZ,
      effect: {
        type: "preprocess",
        transform: ZZ
      },
      typeName: xf.ZodEffects,
      ...PZ(QZ)
    });
    class Uf extends UZ {
      _parse(ZZ) {
        return this._getType(ZZ) === CZ.undefined ? AZ(void 0) : this._def.innerType._parse(ZZ)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Uf.create = (ZZ, fZ) => new Uf({
      innerType: ZZ,
      typeName: xf.ZodOptional,
      ...PZ(fZ)
    });
    class kf extends UZ {
      _parse(ZZ) {
        return this._getType(ZZ) === CZ.null ? AZ(null) : this._def.innerType._parse(ZZ)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    kf.create = (ZZ, fZ) => new kf({
      innerType: ZZ,
      typeName: xf.ZodNullable,
      ...PZ(fZ)
    });
    class Vf extends UZ {
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ);
        let QZ = fZ.data;
        return fZ.parsedType === CZ.undefined && (QZ = this._def.defaultValue()), this._def.innerType._parse({
          data: QZ,
          path: fZ.path,
          parent: fZ
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Vf.create = (ZZ, fZ) => new Vf({
      innerType: ZZ,
      typeName: xf.ZodDefault,
      defaultValue: "function" === typeof fZ.default ? fZ.default : () => fZ.default,
      ...PZ(fZ)
    });
    class Df extends UZ {
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ), QZ = {
          ...fZ,
          common: {
            ...fZ.common,
            issues: []
          }
        }, aZ = this._def.innerType._parse({
          data: QZ.data,
          path: QZ.path,
          parent: {
            ...QZ
          }
        });
        return eZ(aZ) ? aZ.then((ZZ => ({
          status: "valid",
          value: "valid" === ZZ.status ? ZZ.value : this._def.catchValue({
            get error() {
              return new uZ(QZ.common.issues)
            },
            input: QZ.data
          })
        }))) : {
          status: "valid",
          value: "valid" === aZ.status ? aZ.value : this._def.catchValue({
            get error() {
              return new uZ(QZ.common.issues)
            },
            input: QZ.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Df.create = (ZZ, fZ) => new Df({
      innerType: ZZ,
      typeName: xf.ZodCatch,
      catchValue: "function" === typeof fZ.catch ? fZ.catch : () => fZ.catch,
      ...PZ(fZ)
    });
    class Yf extends UZ {
      _parse(ZZ) {
        if (this._getType(ZZ) !== CZ.nan) {
          const fZ = this._getOrReturnCtx(ZZ);
          return nZ(fZ, {
            code: vZ.invalid_type,
            expected: CZ.nan,
            received: fZ.parsedType
          }), cZ
        }
        return {
          status: "valid",
          value: ZZ.data
        }
      }
    }
    Yf.create = ZZ => new Yf({
      typeName: xf.ZodNaN,
      ...PZ(ZZ)
    });
    const Of = Symbol("zod_brand");
    class Ff extends UZ {
      _parse(ZZ) {
        const {
          ctx: fZ
        } = this._processInputParams(ZZ), QZ = fZ.data;
        return this._def.type._parse({
          data: QZ,
          path: fZ.path,
          parent: fZ
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Tf extends UZ {
      _parse(ZZ) {
        const {
          status: fZ,
          ctx: QZ
        } = this._processInputParams(ZZ);
        if (QZ.common.async) {
          return (async () => {
            const ZZ = await this._def.in._parseAsync({
              data: QZ.data,
              path: QZ.path,
              parent: QZ
            });
            return "aborted" === ZZ.status ? cZ : "WU" === ZZ.status ? (fZ.WU(), bZ(ZZ.value)) : this._def.out._parseAsync({
              data: ZZ.value,
              path: QZ.path,
              parent: QZ
            })
          })()
        } {
          const ZZ = this._def.in._parseSync({
            data: QZ.data,
            path: QZ.path,
            parent: QZ
          });
          return "aborted" === ZZ.status ? cZ : "WU" === ZZ.status ? (fZ.WU(), {
            status: "WU",
            value: ZZ.value
          }) : this._def.out._parseSync({
            data: ZZ.value,
            path: QZ.path,
            parent: QZ
          })
        }
      }
      static create(ZZ, fZ) {
        return new Tf({
          in: ZZ,
          out: fZ,
          typeName: xf.ZodPipeline
        })
      }
    }
    class Rf extends UZ {
      _parse(ZZ) {
        const fZ = this._def.innerType._parse(ZZ),
          QZ = ZZ => (LZ(ZZ) && (ZZ.value = Object.freeze(ZZ.value)), ZZ);
        return eZ(fZ) ? fZ.then((ZZ => QZ(ZZ))) : QZ(fZ)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function mf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        QZ = arguments.length > 2 ? arguments[2] : void 0;
      return ZZ ? If.create().superRefine(((aZ, sZ) => {
        var GZ, pZ;
        if (!ZZ(aZ)) {
          const ZZ = "function" === typeof fZ ? fZ(aZ) : "string" === typeof fZ ? {
              message: fZ
            } : fZ,
            yZ = null === (pZ = null !== (GZ = ZZ.fatal) && void 0 !== GZ ? GZ : QZ) || void 0 === pZ || pZ,
            rZ = "string" === typeof ZZ ? {
              message: ZZ
            } : ZZ;
          sZ.addIssue({
            code: "custom",
            ...rZ,
            fatal: yZ
          })
        }
      })) : If.create()
    }
    Rf.create = (ZZ, fZ) => new Rf({
      innerType: ZZ,
      typeName: xf.ZodReadonly,
      ...PZ(fZ)
    });
    const lf = {
      object: zf.lazycreate
    };
    var xf;
    ! function(ZZ) {
      ZZ.ZodString = "ZodString", ZZ.ZodNumber = "ZodNumber", ZZ.ZodNaN = "ZodNaN", ZZ.ZodBigInt = "ZodBigInt", ZZ.ZodBoolean = "ZodBoolean", ZZ.ZodDate = "ZodDate", ZZ.ZodSymbol = "ZodSymbol", ZZ.ZodUndefined = "ZodUndefined", ZZ.ZodNull = "ZodNull", ZZ.ZodAny = "ZodAny", ZZ.ZodUnknown = "ZodUnknown", ZZ.ZodNever = "ZodNever", ZZ.ZodVoid = "ZodVoid", ZZ.ZodArray = "ZodArray", ZZ.ZodObject = "ZodObject", ZZ.ZodUnion = "ZodUnion", ZZ.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ZZ.ZodIntersection = "ZodIntersection", ZZ.ZodTuple = "ZodTuple", ZZ.ZodRecord = "ZodRecord", ZZ.ZodMap = "ZodMap", ZZ.ZodSet = "ZodSet", ZZ.ZodFunction = "ZodFunction", ZZ.ZodLazy = "ZodLazy", ZZ.ZodLiteral = "ZodLiteral", ZZ.ZodEnum = "ZodEnum", ZZ.ZodEffects = "ZodEffects", ZZ.ZodNativeEnum = "ZodNativeEnum", ZZ.ZodOptional = "ZodOptional", ZZ.ZodNullable = "ZodNullable", ZZ.ZodDefault = "ZodDefault", ZZ.ZodCatch = "ZodCatch", ZZ.ZodPromise = "ZodPromise", ZZ.ZodBranded = "ZodBranded", ZZ.ZodPipeline = "ZodPipeline", ZZ.ZodReadonly = "ZodReadonly"
    }(xf || (xf = {}));
    const wf = Qf.create,
      jf = sf.create,
      Bf = Yf.create,
      ZQ = Gf.create,
      fQ = pf.create,
      QQ = yf.create,
      aQ = rf.create,
      sQ = Nf.create,
      GQ = gf.create,
      pQ = If.create,
      yQ = Cf.create,
      rQ = Kf.create,
      NQ = vf.create,
      gQ = uf.create,
      IQ = zf.create,
      CQ = zf.strictCreate,
      KQ = hf.create,
      vQ = nf.create,
      uQ = bf.create,
      qQ = Af.create,
      zQ = Wf.create,
      hQ = Sf.create,
      oQ = Lf.create,
      nQ = ef.create,
      JQ = Mf.create,
      cQ = Xf.create,
      bQ = Ef.create,
      AQ = tf.create,
      WQ = Hf.create,
      SQ = Pf.create,
      LQ = Uf.create,
      eQ = kf.create,
      MQ = Pf.createWithPreprocess,
      XQ = Tf.create,
      dQ = {
        string: ZZ => Qf.create({
          ...ZZ,
          coerce: !0
        }),
        number: ZZ => sf.create({
          ...ZZ,
          coerce: !0
        }),
        boolean: ZZ => pf.create({
          ...ZZ,
          coerce: !0
        }),
        bigint: ZZ => Gf.create({
          ...ZZ,
          coerce: !0
        }),
        date: ZZ => yf.create({
          ...ZZ,
          coerce: !0
        })
      },
      EQ = cZ;
    var tQ, iQ = Object.freeze({
        __proto__: null,
        defaultErrorMap: qZ,
        setErrorMap: function(ZZ) {
          zZ = ZZ
        },
        getErrorMap: hZ,
        makeIssue: oZ,
        EMPTY_PATH: [],
        addIssueToContext: nZ,
        ParseStatus: JZ,
        INVALID: cZ,
        DIRTY: bZ,
        OK: AZ,
        isAborted: WZ,
        isDirty: SZ,
        isValid: LZ,
        isAsync: eZ,
        get util() {
          return rZ
        },
        get objectUtil() {
          return NZ
        },
        ZodParsedType: CZ,
        getParsedType: KZ,
        ZodType: UZ,
        datetimeRegex: Zf,
        ZodString: Qf,
        ZodNumber: sf,
        ZodBigInt: Gf,
        ZodBoolean: pf,
        ZodDate: yf,
        ZodSymbol: rf,
        ZodUndefined: Nf,
        ZodNull: gf,
        ZodAny: If,
        ZodUnknown: Cf,
        ZodNever: Kf,
        ZodVoid: vf,
        ZodArray: uf,
        ZodObject: zf,
        ZodUnion: hf,
        ZodDiscriminatedUnion: nf,
        ZodIntersection: bf,
        ZodTuple: Af,
        ZodRecord: Wf,
        ZodMap: Sf,
        ZodSet: Lf,
        ZodFunction: ef,
        ZodLazy: Mf,
        ZodLiteral: Xf,
        ZodEnum: Ef,
        ZodNativeEnum: tf,
        ZodPromise: Hf,
        ZodEffects: Pf,
        ZodTransformer: Pf,
        ZodOptional: Uf,
        ZodNullable: kf,
        ZodDefault: Vf,
        ZodCatch: Df,
        ZodNaN: Yf,
        BRAND: Of,
        ZodBranded: Ff,
        ZodPipeline: Tf,
        ZodReadonly: Rf,
        custom: mf,
        Schema: UZ,
        ZodSchema: UZ,
        late: lf,
        get ZodFirstPartyTypeKind() {
          return xf
        },
        coerce: dQ,
        any: pQ,
        array: gQ,
        bigint: ZQ,
        boolean: fQ,
        date: QQ,
        discriminatedUnion: vQ,
        effect: SQ,
        enum: bQ,
        function: nQ,
        instanceof: function(ZZ) {
          return mf((fZ => fZ instanceof ZZ), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ZZ.name}`
          })
        },
        intersection: uQ,
        lazy: JQ,
        literal: cQ,
        map: hQ,
        nan: Bf,
        nativeEnum: AQ,
        never: rQ,
        null: GQ,
        nullable: eQ,
        number: jf,
        object: IQ,
        oboolean: () => fQ().optional(),
        onumber: () => jf().optional(),
        optional: LQ,
        ostring: () => wf().optional(),
        pipeline: XQ,
        preprocess: MQ,
        promise: WQ,
        record: zQ,
        set: oQ,
        strictObject: CQ,
        string: wf,
        symbol: aQ,
        transformer: SQ,
        tuple: qQ,
        undefined: sQ,
        union: KQ,
        unknown: yQ,
        void: NQ,
        NEVER: EQ,
        ZodIssueCode: vZ,
        quotelessJson: ZZ => JSON.stringify(ZZ, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: uZ
      }),
      HQ = {
        exports: {}
      };
    var PQ = (tQ || (tQ = 1, function(ZZ) {
        var fZ = function(ZZ) {
          var QZ = 1e7,
            aZ = 9007199254740992,
            sZ = CZ(aZ),
            GZ = "0123456789abcdefghijklmnopqrstuvwxyz",
            pZ = "function" === typeof BigInt;

          function yZ(ZZ, fZ, QZ, aZ) {
            return "undefined" === typeof ZZ ? yZ[0] : "undefined" === typeof fZ || 10 === +fZ && !QZ ? wZ(ZZ) : TZ(ZZ, fZ, QZ, aZ)
          }

          function rZ(ZZ, fZ) {
            this.value = ZZ, this.sign = fZ, this.isSmall = !1
          }

          function NZ(ZZ) {
            this.value = ZZ, this.sign = ZZ < 0, this.isSmall = !0
          }

          function gZ(ZZ) {
            this.value = ZZ
          }

          function IZ(ZZ) {
            return -aZ < ZZ && ZZ < aZ
          }

          function CZ(ZZ) {
            return ZZ < 1e7 ? [ZZ] : ZZ < 1e14 ? [ZZ % 1e7, Math.floor(ZZ / 1e7)] : [ZZ % 1e7, Math.floor(ZZ / 1e7) % 1e7, Math.floor(ZZ / 1e14)]
          }

          function KZ(ZZ) {
            vZ(ZZ);
            var fZ = ZZ.length;
            if (fZ < 4 && XZ(ZZ, sZ) < 0) switch (fZ) {
              case 0:
                return 0;
              case 1:
                return ZZ[0];
              case 2:
                return ZZ[0] + ZZ[1] * QZ;
              default:
                return ZZ[0] + (ZZ[1] + ZZ[2] * QZ) * QZ
            }
            return ZZ
          }

          function vZ(ZZ) {
            for (var fZ = ZZ.length; 0 === ZZ[--fZ];);
            ZZ.length = fZ + 1
          }

          function uZ(ZZ) {
            for (var fZ = new Array(ZZ), QZ = -1; ++QZ < ZZ;) fZ[QZ] = 0;
            return fZ
          }

          function qZ(ZZ) {
            return ZZ > 0 ? Math.floor(ZZ) : Math.ceil(ZZ)
          }

          function zZ(ZZ, fZ) {
            var aZ, sZ, GZ = ZZ.length,
              pZ = fZ.length,
              yZ = new Array(GZ),
              rZ = 0,
              NZ = QZ;
            for (sZ = 0; sZ < pZ; sZ++) rZ = (aZ = ZZ[sZ] + fZ[sZ] + rZ) >= NZ ? 1 : 0, yZ[sZ] = aZ - rZ * NZ;
            for (; sZ < GZ;) rZ = (aZ = ZZ[sZ] + rZ) === NZ ? 1 : 0, yZ[sZ++] = aZ - rZ * NZ;
            return rZ > 0 && yZ.push(rZ), yZ
          }

          function hZ(ZZ, fZ) {
            return ZZ.length >= fZ.length ? zZ(ZZ, fZ) : zZ(fZ, ZZ)
          }

          function oZ(ZZ, fZ) {
            var aZ, sZ, GZ = ZZ.length,
              pZ = new Array(GZ),
              yZ = QZ;
            for (sZ = 0; sZ < GZ; sZ++) aZ = ZZ[sZ] - yZ + fZ, fZ = Math.floor(aZ / yZ), pZ[sZ] = aZ - fZ * yZ, fZ += 1;
            for (; fZ > 0;) pZ[sZ++] = fZ % yZ, fZ = Math.floor(fZ / yZ);
            return pZ
          }

          function nZ(ZZ, fZ) {
            var aZ, sZ, GZ = ZZ.length,
              pZ = fZ.length,
              yZ = new Array(GZ),
              rZ = 0,
              NZ = QZ;
            for (aZ = 0; aZ < pZ; aZ++)(sZ = ZZ[aZ] - rZ - fZ[aZ]) < 0 ? (sZ += NZ, rZ = 1) : rZ = 0, yZ[aZ] = sZ;
            for (aZ = pZ; aZ < GZ; aZ++) {
              if (!((sZ = ZZ[aZ] - rZ) < 0)) {
                yZ[aZ++] = sZ;
                break
              }
              sZ += NZ, yZ[aZ] = sZ
            }
            for (; aZ < GZ; aZ++) yZ[aZ] = ZZ[aZ];
            return vZ(yZ), yZ
          }

          function JZ(ZZ, fZ, aZ) {
            var sZ, GZ, pZ = ZZ.length,
              yZ = new Array(pZ),
              gZ = -fZ,
              IZ = QZ;
            for (sZ = 0; sZ < pZ; sZ++) GZ = ZZ[sZ] + gZ, gZ = Math.floor(GZ / IZ), GZ %= IZ, yZ[sZ] = GZ < 0 ? GZ + IZ : GZ;
            return "number" === typeof(yZ = KZ(yZ)) ? (aZ && (yZ = -yZ), new NZ(yZ)) : new rZ(yZ, aZ)
          }

          function cZ(ZZ, fZ) {
            var aZ, sZ, GZ, pZ, yZ = ZZ.length,
              rZ = fZ.length,
              NZ = uZ(yZ + rZ),
              gZ = QZ;
            for (GZ = 0; GZ < yZ; ++GZ) {
              pZ = ZZ[GZ];
              for (var IZ = 0; IZ < rZ; ++IZ) aZ = pZ * fZ[IZ] + NZ[GZ + IZ], sZ = Math.floor(aZ / gZ), NZ[GZ + IZ] = aZ - sZ * gZ, NZ[GZ + IZ + 1] += sZ
            }
            return vZ(NZ), NZ
          }

          function bZ(ZZ, fZ) {
            var aZ, sZ, GZ = ZZ.length,
              pZ = new Array(GZ),
              yZ = QZ,
              rZ = 0;
            for (sZ = 0; sZ < GZ; sZ++) aZ = ZZ[sZ] * fZ + rZ, rZ = Math.floor(aZ / yZ), pZ[sZ] = aZ - rZ * yZ;
            for (; rZ > 0;) pZ[sZ++] = rZ % yZ, rZ = Math.floor(rZ / yZ);
            return pZ
          }

          function AZ(ZZ, fZ) {
            for (var QZ = []; fZ-- > 0;) QZ.push(0);
            return QZ.concat(ZZ)
          }

          function WZ(ZZ, fZ) {
            var QZ = Math.max(ZZ.length, fZ.length);
            if (QZ <= 30) return cZ(ZZ, fZ);
            QZ = Math.ceil(QZ / 2);
            var aZ = ZZ.slice(QZ),
              sZ = ZZ.slice(0, QZ),
              GZ = fZ.slice(QZ),
              pZ = fZ.slice(0, QZ),
              yZ = WZ(sZ, pZ),
              rZ = WZ(aZ, GZ),
              NZ = WZ(hZ(sZ, aZ), hZ(pZ, GZ)),
              gZ = hZ(hZ(yZ, AZ(nZ(nZ(NZ, yZ), rZ), QZ)), AZ(rZ, 2 * QZ));
            return vZ(gZ), gZ
          }

          function SZ(ZZ, fZ, aZ) {
            return new rZ(ZZ < QZ ? bZ(fZ, ZZ) : cZ(fZ, CZ(ZZ)), aZ)
          }

          function LZ(ZZ) {
            var fZ, aZ, sZ, GZ, pZ = ZZ.length,
              yZ = uZ(pZ + pZ),
              rZ = QZ;
            for (sZ = 0; sZ < pZ; sZ++) {
              aZ = 0 - (GZ = ZZ[sZ]) * GZ;
              for (var NZ = sZ; NZ < pZ; NZ++) fZ = GZ * ZZ[NZ] * 2 + yZ[sZ + NZ] + aZ, aZ = Math.floor(fZ / rZ), yZ[sZ + NZ] = fZ - aZ * rZ;
              yZ[sZ + pZ] = aZ
            }
            return vZ(yZ), yZ
          }

          function eZ(ZZ, fZ) {
            var aZ, sZ, GZ, pZ, yZ = ZZ.length,
              rZ = uZ(yZ),
              NZ = QZ;
            for (GZ = 0, aZ = yZ - 1; aZ >= 0; --aZ) GZ = (pZ = GZ * NZ + ZZ[aZ]) - (sZ = qZ(pZ / fZ)) * fZ, rZ[aZ] = 0 | sZ;
            return [rZ, 0 | GZ]
          }

          function MZ(ZZ, fZ) {
            var aZ, sZ = wZ(fZ);
            if (pZ) return [new gZ(ZZ.value / sZ.value), new gZ(ZZ.value % sZ.value)];
            var GZ, IZ = ZZ.value,
              zZ = sZ.value;
            if (0 === zZ) throw new Error("Cannot divide by zero");
            if (ZZ.isSmall) return sZ.isSmall ? [new NZ(qZ(IZ / zZ)), new NZ(IZ % zZ)] : [yZ[0], ZZ];
            if (sZ.isSmall) {
              if (1 === zZ) return [ZZ, yZ[0]];
              if (-1 == zZ) return [ZZ.negate(), yZ[0]];
              var hZ = Math.abs(zZ);
              if (hZ < QZ) {
                GZ = KZ((aZ = eZ(IZ, hZ))[0]);
                var oZ = aZ[1];
                return ZZ.sign && (oZ = -oZ), "number" === typeof GZ ? (ZZ.sign !== sZ.sign && (GZ = -GZ), [new NZ(GZ), new NZ(oZ)]) : [new rZ(GZ, ZZ.sign !== sZ.sign), new NZ(oZ)]
              }
              zZ = CZ(hZ)
            }
            var JZ = XZ(IZ, zZ);
            if (-1 === JZ) return [yZ[0], ZZ];
            if (0 === JZ) return [yZ[ZZ.sign === sZ.sign ? 1 : -1], yZ[0]];
            aZ = IZ.length + zZ.length <= 200 ? function(ZZ, fZ) {
              var aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ = ZZ.length,
                IZ = fZ.length,
                CZ = QZ,
                vZ = uZ(fZ.length),
                qZ = fZ[IZ - 1],
                zZ = Math.ceil(CZ / (2 * qZ)),
                hZ = bZ(ZZ, zZ),
                oZ = bZ(fZ, zZ);
              for (hZ.length <= gZ && hZ.push(0), oZ.push(0), qZ = oZ[IZ - 1], sZ = gZ - IZ; sZ >= 0; sZ--) {
                for (aZ = CZ - 1, hZ[sZ + IZ] !== qZ && (aZ = Math.floor((hZ[sZ + IZ] * CZ + hZ[sZ + IZ - 1]) / qZ)), GZ = 0, pZ = 0, rZ = oZ.length, yZ = 0; yZ < rZ; yZ++) GZ += aZ * oZ[yZ], NZ = Math.floor(GZ / CZ), pZ += hZ[sZ + yZ] - (GZ - NZ * CZ), GZ = NZ, pZ < 0 ? (hZ[sZ + yZ] = pZ + CZ, pZ = -1) : (hZ[sZ + yZ] = pZ, pZ = 0);
                for (; 0 !== pZ;) {
                  for (aZ -= 1, GZ = 0, yZ = 0; yZ < rZ; yZ++)(GZ += hZ[sZ + yZ] - CZ + oZ[yZ]) < 0 ? (hZ[sZ + yZ] = GZ + CZ, GZ = 0) : (hZ[sZ + yZ] = GZ, GZ = 1);
                  pZ += GZ
                }
                vZ[sZ] = aZ
              }
              return hZ = eZ(hZ, zZ)[0], [KZ(vZ), KZ(hZ)]
            }(IZ, zZ) : function(ZZ, fZ) {
              for (var aZ, sZ, GZ, pZ, yZ, rZ = ZZ.length, NZ = fZ.length, gZ = [], IZ = [], CZ = QZ; rZ;)
                if (IZ.unshift(ZZ[--rZ]), vZ(IZ), XZ(IZ, fZ) < 0) gZ.push(0);
                else {
                  GZ = IZ[(sZ = IZ.length) - 1] * CZ + IZ[sZ - 2], pZ = fZ[NZ - 1] * CZ + fZ[NZ - 2], sZ > NZ && (GZ = (GZ + 1) * CZ), aZ = Math.ceil(GZ / pZ);
                  do {
                    if (XZ(yZ = bZ(fZ, aZ), IZ) <= 0) break;
                    aZ--
                  } while (aZ);
                  gZ.push(aZ), IZ = nZ(IZ, yZ)
                } return gZ.reverse(), [KZ(gZ), KZ(IZ)]
            }(IZ, zZ), GZ = aZ[0];
            var cZ = ZZ.sign !== sZ.sign,
              AZ = aZ[1],
              WZ = ZZ.sign;
            return "number" === typeof GZ ? (cZ && (GZ = -GZ), GZ = new NZ(GZ)) : GZ = new rZ(GZ, cZ), "number" === typeof AZ ? (WZ && (AZ = -AZ), AZ = new NZ(AZ)) : AZ = new rZ(AZ, WZ), [GZ, AZ]
          }

          function XZ(ZZ, fZ) {
            if (ZZ.length !== fZ.length) return ZZ.length > fZ.length ? 1 : -1;
            for (var QZ = ZZ.length - 1; QZ >= 0; QZ--)
              if (ZZ[QZ] !== fZ[QZ]) return ZZ[QZ] > fZ[QZ] ? 1 : -1;
            return 0
          }

          function dZ(ZZ) {
            var fZ = ZZ.abs();
            return !fZ.isUnit() && (!!(fZ.equals(2) || fZ.equals(3) || fZ.equals(5)) || !(fZ.isEven() || fZ.isDivisibleBy(3) || fZ.isDivisibleBy(5)) && (!!fZ.lesser(49) || void 0))
          }

          function EZ(ZZ, QZ) {
            for (var aZ, sZ, GZ, pZ = ZZ.prev(), yZ = pZ, rZ = 0; yZ.isEven();) yZ = yZ.divide(2), rZ++;
            ZZ: for (sZ = 0; sZ < QZ.length; sZ++)
              if (!ZZ.lesser(QZ[sZ]) && !(GZ = fZ(QZ[sZ]).modPow(yZ, ZZ)).isUnit() && !GZ.equals(pZ)) {
                for (aZ = rZ - 1; 0 != aZ; aZ--) {
                  if ((GZ = GZ.square().mod(ZZ)).isUnit()) return !1;
                  if (GZ.equals(pZ)) continue ZZ
                }
                return !1
              }
            return !0
          }
          rZ.prototype = Object.create(yZ.prototype), NZ.prototype = Object.create(yZ.prototype), gZ.prototype = Object.create(yZ.prototype), rZ.prototype.add = function(ZZ) {
            var fZ = wZ(ZZ);
            if (this.sign !== fZ.sign) return this.subtract(fZ.negate());
            var QZ = this.value,
              aZ = fZ.value;
            return fZ.isSmall ? new rZ(oZ(QZ, Math.abs(aZ)), this.sign) : new rZ(hZ(QZ, aZ), this.sign)
          }, rZ.prototype.plus = rZ.prototype.add, NZ.prototype.add = function(ZZ) {
            var fZ = wZ(ZZ),
              QZ = this.value;
            if (QZ < 0 !== fZ.sign) return this.subtract(fZ.negate());
            var aZ = fZ.value;
            if (fZ.isSmall) {
              if (IZ(QZ + aZ)) return new NZ(QZ + aZ);
              aZ = CZ(Math.abs(aZ))
            }
            return new rZ(oZ(aZ, Math.abs(QZ)), QZ < 0)
          }, NZ.prototype.plus = NZ.prototype.add, gZ.prototype.add = function(ZZ) {
            return new gZ(this.value + wZ(ZZ).value)
          }, gZ.prototype.plus = gZ.prototype.add, rZ.prototype.subtract = function(ZZ) {
            var fZ = wZ(ZZ);
            if (this.sign !== fZ.sign) return this.add(fZ.negate());
            var QZ = this.value,
              aZ = fZ.value;
            return fZ.isSmall ? JZ(QZ, Math.abs(aZ), this.sign) : function(ZZ, fZ, QZ) {
              var aZ;
              return XZ(ZZ, fZ) >= 0 ? aZ = nZ(ZZ, fZ) : (aZ = nZ(fZ, ZZ), QZ = !QZ), "number" === typeof(aZ = KZ(aZ)) ? (QZ && (aZ = -aZ), new NZ(aZ)) : new rZ(aZ, QZ)
            }(QZ, aZ, this.sign)
          }, rZ.prototype.minus = rZ.prototype.subtract, NZ.prototype.subtract = function(ZZ) {
            var fZ = wZ(ZZ),
              QZ = this.value;
            if (QZ < 0 !== fZ.sign) return this.add(fZ.negate());
            var aZ = fZ.value;
            return fZ.isSmall ? new NZ(QZ - aZ) : JZ(aZ, Math.abs(QZ), QZ >= 0)
          }, NZ.prototype.minus = NZ.prototype.subtract, gZ.prototype.subtract = function(ZZ) {
            return new gZ(this.value - wZ(ZZ).value)
          }, gZ.prototype.minus = gZ.prototype.subtract, rZ.prototype.negate = function() {
            return new rZ(this.value, !this.sign)
          }, NZ.prototype.negate = function() {
            var ZZ = this.sign,
              fZ = new NZ(-this.value);
            return fZ.sign = !ZZ, fZ
          }, gZ.prototype.negate = function() {
            return new gZ(-this.value)
          }, rZ.prototype.abs = function() {
            return new rZ(this.value, !1)
          }, NZ.prototype.abs = function() {
            return new NZ(Math.abs(this.value))
          }, gZ.prototype.abs = function() {
            return new gZ(this.value >= 0 ? this.value : -this.value)
          }, rZ.prototype.multiply = function(ZZ) {
            var fZ, aZ, sZ, GZ = wZ(ZZ),
              pZ = this.value,
              NZ = GZ.value,
              gZ = this.sign !== GZ.sign;
            if (GZ.isSmall) {
              if (0 === NZ) return yZ[0];
              if (1 === NZ) return this;
              if (-1 === NZ) return this.negate();
              if ((fZ = Math.abs(NZ)) < QZ) return new rZ(bZ(pZ, fZ), gZ);
              NZ = CZ(fZ)
            }
            return aZ = pZ.length, sZ = NZ.length, new rZ(-.012 * aZ - .012 * sZ + 15e-6 * aZ * sZ > 0 ? WZ(pZ, NZ) : cZ(pZ, NZ), gZ)
          }, rZ.prototype.times = rZ.prototype.multiply, NZ.prototype._multiplyBySmall = function(ZZ) {
            return IZ(ZZ.value * this.value) ? new NZ(ZZ.value * this.value) : SZ(Math.abs(ZZ.value), CZ(Math.abs(this.value)), this.sign !== ZZ.sign)
          }, rZ.prototype._multiplyBySmall = function(ZZ) {
            return 0 === ZZ.value ? yZ[0] : 1 === ZZ.value ? this : -1 === ZZ.value ? this.negate() : SZ(Math.abs(ZZ.value), this.value, this.sign !== ZZ.sign)
          }, NZ.prototype.multiply = function(ZZ) {
            return wZ(ZZ)._multiplyBySmall(this)
          }, NZ.prototype.times = NZ.prototype.multiply, gZ.prototype.multiply = function(ZZ) {
            return new gZ(this.value * wZ(ZZ).value)
          }, gZ.prototype.times = gZ.prototype.multiply, rZ.prototype.square = function() {
            return new rZ(LZ(this.value), !1)
          }, NZ.prototype.square = function() {
            var ZZ = this.value * this.value;
            return IZ(ZZ) ? new NZ(ZZ) : new rZ(LZ(CZ(Math.abs(this.value))), !1)
          }, gZ.prototype.square = function(ZZ) {
            return new gZ(this.value * this.value)
          }, rZ.prototype.divmod = function(ZZ) {
            var fZ = MZ(this, ZZ);
            return {
              quotient: fZ[0],
              remainder: fZ[1]
            }
          }, gZ.prototype.divmod = NZ.prototype.divmod = rZ.prototype.divmod, rZ.prototype.divide = function(ZZ) {
            return MZ(this, ZZ)[0]
          }, gZ.prototype.over = gZ.prototype.divide = function(ZZ) {
            return new gZ(this.value / wZ(ZZ).value)
          }, NZ.prototype.over = NZ.prototype.divide = rZ.prototype.over = rZ.prototype.divide, rZ.prototype.mod = function(ZZ) {
            return MZ(this, ZZ)[1]
          }, gZ.prototype.mod = gZ.prototype.remainder = function(ZZ) {
            return new gZ(this.value % wZ(ZZ).value)
          }, NZ.prototype.remainder = NZ.prototype.mod = rZ.prototype.remainder = rZ.prototype.mod, rZ.prototype.pow = function(ZZ) {
            var fZ, QZ, aZ, sZ = wZ(ZZ),
              GZ = this.value,
              pZ = sZ.value;
            if (0 === pZ) return yZ[1];
            if (0 === GZ) return yZ[0];
            if (1 === GZ) return yZ[1];
            if (-1 === GZ) return sZ.isEven() ? yZ[1] : yZ[-1];
            if (sZ.sign) return yZ[0];
            if (!sZ.isSmall) throw new Error("The exponent " + sZ.toString() + " is too large.");
            if (this.isSmall && IZ(fZ = Math.pow(GZ, pZ))) return new NZ(qZ(fZ));
            for (QZ = this, aZ = yZ[1]; !0 & pZ && (aZ = aZ.times(QZ), --pZ), 0 !== pZ;) pZ /= 2, QZ = QZ.square();
            return aZ
          }, NZ.prototype.pow = rZ.prototype.pow, gZ.prototype.pow = function(ZZ) {
            var fZ = wZ(ZZ),
              QZ = this.value,
              aZ = fZ.value,
              sZ = BigInt(0),
              GZ = BigInt(1),
              pZ = BigInt(2);
            if (aZ === sZ) return yZ[1];
            if (QZ === sZ) return yZ[0];
            if (QZ === GZ) return yZ[1];
            if (QZ === BigInt(-1)) return fZ.isEven() ? yZ[1] : yZ[-1];
            if (fZ.isNegative()) return new gZ(sZ);
            for (var rZ = this, NZ = yZ[1];
              (aZ & GZ) === GZ && (NZ = NZ.times(rZ), --aZ), aZ !== sZ;) aZ /= pZ, rZ = rZ.square();
            return NZ
          }, rZ.prototype.modPow = function(ZZ, fZ) {
            if (ZZ = wZ(ZZ), (fZ = wZ(fZ)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var QZ = yZ[1],
              aZ = this.mod(fZ);
            for (ZZ.isNegative() && (ZZ = ZZ.multiply(yZ[-1]), aZ = aZ.modInv(fZ)); ZZ.isPositive();) {
              if (aZ.isZero()) return yZ[0];
              ZZ.isOdd() && (QZ = QZ.multiply(aZ).mod(fZ)), ZZ = ZZ.divide(2), aZ = aZ.square().mod(fZ)
            }
            return QZ
          }, gZ.prototype.modPow = NZ.prototype.modPow = rZ.prototype.modPow, rZ.prototype.compareAbs = function(ZZ) {
            var fZ = wZ(ZZ),
              QZ = this.value,
              aZ = fZ.value;
            return fZ.isSmall ? 1 : XZ(QZ, aZ)
          }, NZ.prototype.compareAbs = function(ZZ) {
            var fZ = wZ(ZZ),
              QZ = Math.abs(this.value),
              aZ = fZ.value;
            return fZ.isSmall ? QZ === (aZ = Math.abs(aZ)) ? 0 : QZ > aZ ? 1 : -1 : -1
          }, gZ.prototype.compareAbs = function(ZZ) {
            var fZ = this.value,
              QZ = wZ(ZZ).value;
            return (fZ = fZ >= 0 ? fZ : -fZ) === (QZ = QZ >= 0 ? QZ : -QZ) ? 0 : fZ > QZ ? 1 : -1
          }, rZ.prototype.compare = function(ZZ) {
            if (ZZ === 1 / 0) return -1;
            if (ZZ === -1 / 0) return 1;
            var fZ = wZ(ZZ),
              QZ = this.value,
              aZ = fZ.value;
            return this.sign !== fZ.sign ? fZ.sign ? 1 : -1 : fZ.isSmall ? this.sign ? -1 : 1 : XZ(QZ, aZ) * (this.sign ? -1 : 1)
          }, rZ.prototype.compareTo = rZ.prototype.compare, NZ.prototype.compare = function(ZZ) {
            if (ZZ === 1 / 0) return -1;
            if (ZZ === -1 / 0) return 1;
            var fZ = wZ(ZZ),
              QZ = this.value,
              aZ = fZ.value;
            return fZ.isSmall ? QZ == aZ ? 0 : QZ > aZ ? 1 : -1 : QZ < 0 !== fZ.sign ? QZ < 0 ? -1 : 1 : QZ < 0 ? 1 : -1
          }, NZ.prototype.compareTo = NZ.prototype.compare, gZ.prototype.compare = function(ZZ) {
            if (ZZ === 1 / 0) return -1;
            if (ZZ === -1 / 0) return 1;
            var fZ = this.value,
              QZ = wZ(ZZ).value;
            return fZ === QZ ? 0 : fZ > QZ ? 1 : -1
          }, gZ.prototype.compareTo = gZ.prototype.compare, rZ.prototype.equals = function(ZZ) {
            return 0 === this.compare(ZZ)
          }, gZ.prototype.eq = gZ.prototype.equals = NZ.prototype.eq = NZ.prototype.equals = rZ.prototype.eq = rZ.prototype.equals, rZ.prototype.notEquals = function(ZZ) {
            return 0 !== this.compare(ZZ)
          }, gZ.prototype.neq = gZ.prototype.notEquals = NZ.prototype.neq = NZ.prototype.notEquals = rZ.prototype.neq = rZ.prototype.notEquals, rZ.prototype.greater = function(ZZ) {
            return this.compare(ZZ) > 0
          }, gZ.prototype.gt = gZ.prototype.greater = NZ.prototype.gt = NZ.prototype.greater = rZ.prototype.gt = rZ.prototype.greater, rZ.prototype.lesser = function(ZZ) {
            return this.compare(ZZ) < 0
          }, gZ.prototype.lt = gZ.prototype.lesser = NZ.prototype.lt = NZ.prototype.lesser = rZ.prototype.lt = rZ.prototype.lesser, rZ.prototype.greaterOrEquals = function(ZZ) {
            return this.compare(ZZ) >= 0
          }, gZ.prototype.geq = gZ.prototype.greaterOrEquals = NZ.prototype.geq = NZ.prototype.greaterOrEquals = rZ.prototype.geq = rZ.prototype.greaterOrEquals, rZ.prototype.lesserOrEquals = function(ZZ) {
            return this.compare(ZZ) <= 0
          }, gZ.prototype.leq = gZ.prototype.lesserOrEquals = NZ.prototype.leq = NZ.prototype.lesserOrEquals = rZ.prototype.leq = rZ.prototype.lesserOrEquals, rZ.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, NZ.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, gZ.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, rZ.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, NZ.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, gZ.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, rZ.prototype.isPositive = function() {
            return !this.sign
          }, NZ.prototype.isPositive = function() {
            return this.value > 0
          }, gZ.prototype.isPositive = NZ.prototype.isPositive, rZ.prototype.isNegative = function() {
            return this.sign
          }, NZ.prototype.isNegative = function() {
            return this.value < 0
          }, gZ.prototype.isNegative = NZ.prototype.isNegative, rZ.prototype.isUnit = function() {
            return !1
          }, NZ.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, gZ.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, rZ.prototype.isZero = function() {
            return !1
          }, NZ.prototype.isZero = function() {
            return 0 === this.value
          }, gZ.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, rZ.prototype.isDivisibleBy = function(ZZ) {
            var fZ = wZ(ZZ);
            return !fZ.isZero() && (!!fZ.isUnit() || (0 === fZ.compareAbs(2) ? this.isEven() : this.mod(fZ).isZero()))
          }, gZ.prototype.isDivisibleBy = NZ.prototype.isDivisibleBy = rZ.prototype.isDivisibleBy, rZ.prototype.isPrime = function(QZ) {
            var aZ = dZ(this);
            if (aZ !== ZZ) return aZ;
            var sZ = this.abs(),
              GZ = sZ.bitLength();
            if (GZ <= 64) return EZ(sZ, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var pZ = Math.log(2) * GZ.toJSNumber(), yZ = Math.ceil(!0 === QZ ? 2 * Math.pow(pZ, 2) : pZ), rZ = [], NZ = 0; NZ < yZ; NZ++) rZ.push(fZ(NZ + 2));
            return EZ(sZ, rZ)
          }, gZ.prototype.isPrime = NZ.prototype.isPrime = rZ.prototype.isPrime, rZ.prototype.isProbablePrime = function(QZ, aZ) {
            var sZ = dZ(this);
            if (sZ !== ZZ) return sZ;
            for (var GZ = this.abs(), pZ = QZ === ZZ ? 5 : QZ, yZ = [], rZ = 0; rZ < pZ; rZ++) yZ.push(fZ.randBetween(2, GZ.minus(2), aZ));
            return EZ(GZ, yZ)
          }, gZ.prototype.isProbablePrime = NZ.prototype.isProbablePrime = rZ.prototype.isProbablePrime, rZ.prototype.modInv = function(ZZ) {
            for (var QZ, aZ, sZ, GZ = fZ.zero, pZ = fZ.one, yZ = wZ(ZZ), rZ = this.abs(); !rZ.isZero();) QZ = yZ.divide(rZ), aZ = GZ, sZ = yZ, GZ = pZ, yZ = rZ, pZ = aZ.subtract(QZ.multiply(pZ)), rZ = sZ.subtract(QZ.multiply(rZ));
            if (!yZ.isUnit()) throw new Error(this.toString() + " and " + ZZ.toString() + " are not co-prime");
            return -1 === GZ.compare(0) && (GZ = GZ.add(ZZ)), this.isNegative() ? GZ.negate() : GZ
          }, gZ.prototype.modInv = NZ.prototype.modInv = rZ.prototype.modInv, rZ.prototype.next = function() {
            var ZZ = this.value;
            return this.sign ? JZ(ZZ, 1, this.sign) : new rZ(oZ(ZZ, 1), this.sign)
          }, NZ.prototype.next = function() {
            var ZZ = this.value;
            return ZZ + 1 < aZ ? new NZ(ZZ + 1) : new rZ(sZ, !1)
          }, gZ.prototype.next = function() {
            return new gZ(this.value + BigInt(1))
          }, rZ.prototype.prev = function() {
            var ZZ = this.value;
            return this.sign ? new rZ(oZ(ZZ, 1), !0) : JZ(ZZ, 1, this.sign)
          }, NZ.prototype.prev = function() {
            var ZZ = this.value;
            return ZZ - 1 > -aZ ? new NZ(ZZ - 1) : new rZ(sZ, !0)
          }, gZ.prototype.prev = function() {
            return new gZ(this.value - BigInt(1))
          };
          for (var tZ = [1]; 2 * tZ[tZ.length - 1] <= QZ;) tZ.push(2 * tZ[tZ.length - 1]);
          var iZ = tZ.length,
            HZ = tZ[iZ - 1];

          function PZ(ZZ) {
            return Math.abs(ZZ) <= QZ
          }

          function UZ(ZZ, QZ, aZ) {
            QZ = wZ(QZ);
            for (var sZ = ZZ.isNegative(), GZ = QZ.isNegative(), pZ = sZ ? ZZ.not() : ZZ, yZ = GZ ? QZ.not() : QZ, rZ = 0, NZ = 0, gZ = null, IZ = null, CZ = []; !pZ.isZero() || !yZ.isZero();) rZ = (gZ = MZ(pZ, HZ))[1].toJSNumber(), sZ && (rZ = HZ - 1 - rZ), NZ = (IZ = MZ(yZ, HZ))[1].toJSNumber(), GZ && (NZ = HZ - 1 - NZ), pZ = gZ[0], yZ = IZ[0], CZ.push(aZ(rZ, NZ));
            for (var KZ = 0 !== aZ(sZ ? 1 : 0, GZ ? 1 : 0) ? fZ(-1) : fZ(0), vZ = CZ.length - 1; vZ >= 0; vZ -= 1) KZ = KZ.multiply(HZ).add(fZ(CZ[vZ]));
            return KZ
          }
          rZ.prototype.shiftLeft = function(ZZ) {
            var fZ = wZ(ZZ).toJSNumber();
            if (!PZ(fZ)) throw new Error(String(fZ) + " is too large for shifting.");
            if (fZ < 0) return this.shiftRight(-fZ);
            var QZ = this;
            if (QZ.isZero()) return QZ;
            for (; fZ >= iZ;) QZ = QZ.multiply(HZ), fZ -= iZ - 1;
            return QZ.multiply(tZ[fZ])
          }, gZ.prototype.shiftLeft = NZ.prototype.shiftLeft = rZ.prototype.shiftLeft, rZ.prototype.shiftRight = function(ZZ) {
            var fZ, QZ = wZ(ZZ).toJSNumber();
            if (!PZ(QZ)) throw new Error(String(QZ) + " is too large for shifting.");
            if (QZ < 0) return this.shiftLeft(-QZ);
            for (var aZ = this; QZ >= iZ;) {
              if (aZ.isZero() || aZ.isNegative() && aZ.isUnit()) return aZ;
              aZ = (fZ = MZ(aZ, HZ))[1].isNegative() ? fZ[0].prev() : fZ[0], QZ -= iZ - 1
            }
            return (fZ = MZ(aZ, tZ[QZ]))[1].isNegative() ? fZ[0].prev() : fZ[0]
          }, gZ.prototype.shiftRight = NZ.prototype.shiftRight = rZ.prototype.shiftRight, rZ.prototype.not = function() {
            return this.negate().prev()
          }, gZ.prototype.not = NZ.prototype.not = rZ.prototype.not, rZ.prototype.and = function(ZZ) {
            return UZ(this, ZZ, (function(ZZ, fZ) {
              return ZZ & fZ
            }))
          }, gZ.prototype.and = NZ.prototype.and = rZ.prototype.and, rZ.prototype.or = function(ZZ) {
            return UZ(this, ZZ, (function(ZZ, fZ) {
              return ZZ | fZ
            }))
          }, gZ.prototype.or = NZ.prototype.or = rZ.prototype.or, rZ.prototype.xor = function(ZZ) {
            return UZ(this, ZZ, (function(ZZ, fZ) {
              return ZZ ^ fZ
            }))
          }, gZ.prototype.xor = NZ.prototype.xor = rZ.prototype.xor;
          var kZ = 1 << 30;

          function VZ(ZZ) {
            var fZ = ZZ.value,
              aZ = "number" === typeof fZ ? fZ | kZ : "bigint" === typeof fZ ? fZ | BigInt(kZ) : fZ[0] + fZ[1] * QZ | 1073758208;
            return aZ & -aZ
          }

          function DZ(ZZ, QZ) {
            if (QZ.compareTo(ZZ) <= 0) {
              var aZ = DZ(ZZ, QZ.square(QZ)),
                sZ = aZ.p,
                GZ = aZ.e,
                pZ = sZ.multiply(QZ);
              return pZ.compareTo(ZZ) <= 0 ? {
                p: pZ,
                e: 2 * GZ + 1
              } : {
                p: sZ,
                e: 2 * GZ
              }
            }
            return {
              p: fZ(1),
              e: 0
            }
          }

          function YZ(ZZ, fZ) {
            return ZZ = wZ(ZZ), fZ = wZ(fZ), ZZ.greater(fZ) ? ZZ : fZ
          }

          function OZ(ZZ, fZ) {
            return ZZ = wZ(ZZ), fZ = wZ(fZ), ZZ.lesser(fZ) ? ZZ : fZ
          }

          function FZ(ZZ, fZ) {
            if (ZZ = wZ(ZZ).abs(), fZ = wZ(fZ).abs(), ZZ.equals(fZ)) return ZZ;
            if (ZZ.isZero()) return fZ;
            if (fZ.isZero()) return ZZ;
            for (var QZ, aZ, sZ = yZ[1]; ZZ.isEven() && fZ.isEven();) QZ = OZ(VZ(ZZ), VZ(fZ)), ZZ = ZZ.divide(QZ), fZ = fZ.divide(QZ), sZ = sZ.multiply(QZ);
            for (; ZZ.isEven();) ZZ = ZZ.divide(VZ(ZZ));
            do {
              for (; fZ.isEven();) fZ = fZ.divide(VZ(fZ));
              ZZ.greater(fZ) && (aZ = fZ, fZ = ZZ, ZZ = aZ), fZ = fZ.subtract(ZZ)
            } while (!fZ.isZero());
            return sZ.isUnit() ? ZZ : ZZ.multiply(sZ)
          }
          rZ.prototype.bitLength = function() {
            var ZZ = this;
            return ZZ.compareTo(fZ(0)) < 0 && (ZZ = ZZ.negate().subtract(fZ(1))), 0 === ZZ.compareTo(fZ(0)) ? fZ(0) : fZ(DZ(ZZ, fZ(2)).e).add(fZ(1))
          }, gZ.prototype.bitLength = NZ.prototype.bitLength = rZ.prototype.bitLength;
          var TZ = function(ZZ, fZ, QZ, aZ) {
            QZ = QZ || GZ, ZZ = String(ZZ), aZ || (ZZ = ZZ.toLowerCase(), QZ = QZ.toLowerCase());
            var sZ, pZ = ZZ.length,
              yZ = Math.abs(fZ),
              rZ = {};
            for (sZ = 0; sZ < QZ.length; sZ++) rZ[QZ[sZ]] = sZ;
            for (sZ = 0; sZ < pZ; sZ++)
              if ("-" !== (IZ = ZZ[sZ]) && IZ in rZ && rZ[IZ] >= yZ) {
                if ("1" === IZ && 1 === yZ) continue;
                throw new Error(IZ + " is not a valid digit in base " + fZ + ".")
              } fZ = wZ(fZ);
            var NZ = [],
              gZ = "-" === ZZ[0];
            for (sZ = gZ ? 1 : 0; sZ < ZZ.length; sZ++) {
              var IZ;
              if ((IZ = ZZ[sZ]) in rZ) NZ.push(wZ(rZ[IZ]));
              else {
                if ("<" !== IZ) throw new Error(IZ + " is not a valid character");
                var CZ = sZ;
                do {
                  sZ++
                } while (">" !== ZZ[sZ] && sZ < ZZ.length);
                NZ.push(wZ(ZZ.slice(CZ + 1, sZ)))
              }
            }
            return RZ(NZ, fZ, gZ)
          };

          function RZ(ZZ, fZ, QZ) {
            var aZ, sZ = yZ[0],
              GZ = yZ[1];
            for (aZ = ZZ.length - 1; aZ >= 0; aZ--) sZ = sZ.add(ZZ[aZ].times(GZ)), GZ = GZ.times(fZ);
            return QZ ? sZ.negate() : sZ
          }

          function mZ(ZZ, QZ) {
            if ((QZ = fZ(QZ)).isZero()) {
              if (ZZ.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (QZ.equals(-1)) {
              if (ZZ.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ZZ.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ZZ.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var aZ = Array.apply(null, Array(ZZ.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return aZ.unshift([1]), {
                value: [].concat.apply([], aZ),
                isNegative: !1
              }
            }
            var sZ = !1;
            if (ZZ.isNegative() && QZ.isPositive() && (sZ = !0, ZZ = ZZ.abs()), QZ.isUnit()) return ZZ.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ZZ.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: sZ
            };
            for (var GZ, pZ = [], yZ = ZZ; yZ.isNegative() || yZ.compareAbs(QZ) >= 0;) {
              GZ = yZ.divmod(QZ), yZ = GZ.quotient;
              var rZ = GZ.remainder;
              rZ.isNegative() && (rZ = QZ.minus(rZ).abs(), yZ = yZ.next()), pZ.push(rZ.toJSNumber())
            }
            return pZ.push(yZ.toJSNumber()), {
              value: pZ.reverse(),
              isNegative: sZ
            }
          }

          function lZ(ZZ, fZ, QZ) {
            var aZ = mZ(ZZ, fZ);
            return (aZ.isNegative ? "-" : "") + aZ.value.map((function(ZZ) {
              return function(ZZ, fZ) {
                return ZZ < (fZ = fZ || GZ).length ? fZ[ZZ] : "<" + ZZ + ">"
              }(ZZ, QZ)
            })).join("")
          }

          function xZ(ZZ) {
            if (IZ(+ZZ)) {
              var fZ = +ZZ;
              if (fZ === qZ(fZ)) return pZ ? new gZ(BigInt(fZ)) : new NZ(fZ);
              throw new Error("Invalid integer: " + ZZ)
            }
            var QZ = "-" === ZZ[0];
            QZ && (ZZ = ZZ.slice(1));
            var aZ = ZZ.split(/e/i);
            if (aZ.length > 2) throw new Error("Invalid integer: " + aZ.join("e"));
            if (2 === aZ.length) {
              var sZ = aZ[1];
              if ("+" === sZ[0] && (sZ = sZ.slice(1)), (sZ = +sZ) !== qZ(sZ) || !IZ(sZ)) throw new Error("Invalid integer: " + sZ + " is not a valid exponent.");
              var GZ = aZ[0],
                yZ = GZ.indexOf(".");
              if (yZ >= 0 && (sZ -= GZ.length - yZ - 1, GZ = GZ.slice(0, yZ) + GZ.slice(yZ + 1)), sZ < 0) throw new Error("Cannot include negative exponent part for integers");
              ZZ = GZ += new Array(sZ + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ZZ)) throw new Error("Invalid integer: " + ZZ);
            if (pZ) return new gZ(BigInt(QZ ? "-" + ZZ : ZZ));
            for (var CZ = [], KZ = ZZ.length, uZ = KZ - 7; KZ > 0;) CZ.push(+ZZ.slice(uZ, KZ)), (uZ -= 7) < 0 && (uZ = 0), KZ -= 7;
            return vZ(CZ), new rZ(CZ, QZ)
          }

          function wZ(ZZ) {
            return "number" === typeof ZZ ? function(ZZ) {
              if (pZ) return new gZ(BigInt(ZZ));
              if (IZ(ZZ)) {
                if (ZZ !== qZ(ZZ)) throw new Error(ZZ + " is not an integer.");
                return new NZ(ZZ)
              }
              return xZ(ZZ.toString())
            }(ZZ) : "string" === typeof ZZ ? xZ(ZZ) : "bigint" === typeof ZZ ? new gZ(ZZ) : ZZ
          }
          rZ.prototype.toArray = function(ZZ) {
            return mZ(this, ZZ)
          }, NZ.prototype.toArray = function(ZZ) {
            return mZ(this, ZZ)
          }, gZ.prototype.toArray = function(ZZ) {
            return mZ(this, ZZ)
          }, rZ.prototype.toString = function(fZ, QZ) {
            if (fZ === ZZ && (fZ = 10), 10 !== fZ || QZ) return lZ(this, fZ, QZ);
            for (var aZ, sZ = this.value, GZ = sZ.length, pZ = String(sZ[--GZ]); --GZ >= 0;) aZ = String(sZ[GZ]), pZ += "0000000".slice(aZ.length) + aZ;
            return (this.sign ? "-" : "") + pZ
          }, NZ.prototype.toString = function(fZ, QZ) {
            return fZ === ZZ && (fZ = 10), 10 != fZ || QZ ? lZ(this, fZ, QZ) : String(this.value)
          }, gZ.prototype.toString = NZ.prototype.toString, gZ.prototype.toJSON = rZ.prototype.toJSON = NZ.prototype.toJSON = function() {
            return this.toString()
          }, rZ.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, rZ.prototype.toJSNumber = rZ.prototype.valueOf, NZ.prototype.valueOf = function() {
            return this.value
          }, NZ.prototype.toJSNumber = NZ.prototype.valueOf, gZ.prototype.valueOf = gZ.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var jZ = 0; jZ < 1e3; jZ++) yZ[jZ] = wZ(jZ), jZ > 0 && (yZ[-jZ] = wZ(-jZ));
          return yZ.one = yZ[1], yZ.zero = yZ[0], yZ.minusOne = yZ[-1], yZ.max = YZ, yZ.min = OZ, yZ.gcd = FZ, yZ.lcm = function(ZZ, fZ) {
            return ZZ = wZ(ZZ).abs(), fZ = wZ(fZ).abs(), ZZ.divide(FZ(ZZ, fZ)).multiply(fZ)
          }, yZ.isInstance = function(ZZ) {
            return ZZ instanceof rZ || ZZ instanceof NZ || ZZ instanceof gZ
          }, yZ.randBetween = function(ZZ, fZ, aZ) {
            ZZ = wZ(ZZ), fZ = wZ(fZ);
            var sZ = aZ || Math.random,
              GZ = OZ(ZZ, fZ),
              pZ = YZ(ZZ, fZ).subtract(GZ).add(1);
            if (pZ.isSmall) return GZ.add(Math.floor(sZ() * pZ));
            for (var rZ = mZ(pZ, QZ).value, NZ = [], gZ = !0, IZ = 0; IZ < rZ.length; IZ++) {
              var CZ = gZ ? rZ[IZ] + (IZ + 1 < rZ.length ? rZ[IZ + 1] / QZ : 0) : QZ,
                KZ = qZ(sZ() * CZ);
              NZ.push(KZ), KZ < rZ[IZ] && (gZ = !1)
            }
            return GZ.add(yZ.fromArray(NZ, QZ, !1))
          }, yZ.fromArray = function(ZZ, fZ, QZ) {
            return RZ(ZZ.map(wZ), wZ(fZ || 10), QZ)
          }, yZ
        }();
        ZZ.hasOwnProperty("exports") && (ZZ.exports = fZ)
      }(HQ)), HQ.exports),
      UQ = GZ(PQ);

    function kQ(ZZ, fZ, QZ) {
      let aZ = 0;
      for (let sZ = 0; sZ < QZ; sZ++) {
        const QZ = ZZ[fZ + sZ];
        if (void 0 === QZ) break;
        aZ += QZ * 16 ** sZ
      }
      return aZ
    }

    function VQ(ZZ) {
      const fZ = [];
      for (let QZ = 0; QZ < ZZ.length; QZ++) {
        let aZ = Number(ZZ[QZ]);
        for (let ZZ = 0; aZ || ZZ < fZ.length; ZZ++) aZ += 10 * (fZ[ZZ] || 0), fZ[ZZ] = aZ % 16, aZ = (aZ - fZ[ZZ]) / 16
      }
      return fZ
    }
    class DQ {
      static fromString(ZZ) {
        return new DQ(function(ZZ) {
          const fZ = VQ(ZZ),
            QZ = Array(4);
          for (let aZ = 0; aZ < 4; aZ++) QZ[3 - aZ] = kQ(fZ, 4 * aZ, 4);
          return QZ
        }(ZZ), ZZ)
      }
      static fromBit(ZZ) {
        const fZ = Array(4),
          QZ = Math.floor(ZZ / 16);
        for (let aZ = 0; aZ < 4; aZ++) fZ[3 - aZ] = aZ === QZ ? 1 << ZZ - 16 * QZ : 0;
        return new DQ(fZ)
      }
      constructor(ZZ, fZ) {
        this.parts = ZZ, this.str = fZ
      }
      and(ZZ) {
        let {
          parts: fZ
        } = ZZ;
        return new DQ(this.parts.map(((ZZ, QZ) => ZZ & fZ[QZ])))
      }
      or(ZZ) {
        let {
          parts: fZ
        } = ZZ;
        return new DQ(this.parts.map(((ZZ, QZ) => ZZ | fZ[QZ])))
      }
      xor(ZZ) {
        let {
          parts: fZ
        } = ZZ;
        return new DQ(this.parts.map(((ZZ, QZ) => ZZ ^ fZ[QZ])))
      }
      not() {
        return new DQ(this.parts.map((ZZ => ~ZZ)))
      }
      equals(ZZ) {
        let {
          parts: fZ
        } = ZZ;
        return this.parts.every(((ZZ, QZ) => ZZ === fZ[QZ]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ZZ = new Array(16);
        return this.parts.forEach(((fZ, QZ) => {
          const aZ = VQ(fZ.toString());
          for (let sZ = 0; sZ < 4; sZ++) ZZ[sZ + 4 * QZ] = aZ[3 - sZ] || 0
        })), this.str = UQ.fromArray(ZZ, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const YQ = function() {
      try {
        return BigInt, !0
      } catch (ZZ) {
        return !1
      }
    }();
    YQ && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const OQ = {},
      FQ = YQ ? function(ZZ) {
        return BigInt(ZZ)
      } : function(ZZ) {
        return ZZ instanceof DQ ? ZZ : ("number" === typeof ZZ && (ZZ = ZZ.toString()), null != OQ[ZZ] || (OQ[ZZ] = DQ.fromString(ZZ)), OQ[ZZ])
      },
      TQ = FQ(0),
      RQ = YQ ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TQ)
      } : function() {
        let ZZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TQ;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ).and(ZZ)
      },
      mQ = YQ ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TQ)
      } : function() {
        let ZZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TQ;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ).or(ZZ)
      },
      lQ = YQ ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TQ)
      } : function() {
        let ZZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TQ;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ).xor(ZZ)
      },
      xQ = YQ ? function(ZZ, fZ) {
        return ZZ === fZ
      } : function(ZZ, fZ) {
        return null == ZZ || null == fZ ? ZZ == fZ : ZZ.equals(fZ)
      };
    var wQ, jQ, BQ, Za, fa = {
      combine: function() {
        let ZZ = arguments.length <= 0 ? void 0 : arguments[0];
        for (let fZ = 1; fZ < arguments.length; fZ++) ZZ = mQ(ZZ, fZ < 0 || arguments.length <= fZ ? void 0 : arguments[fZ]);
        return ZZ
      },
      add: function(ZZ, fZ) {
        return fZ === TQ ? ZZ : mQ(ZZ, fZ)
      },
      remove: function(ZZ, fZ) {
        return fZ === TQ ? ZZ : lQ(ZZ, RQ(ZZ, fZ))
      },
      filter: RQ,
      invert: YQ ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TQ).not()
      },
      has: function(ZZ, fZ) {
        return xQ(RQ(ZZ, fZ), fZ)
      },
      hasAny: function(ZZ, fZ) {
        return !xQ(RQ(ZZ, fZ), TQ)
      },
      equals: xQ,
      deserialize: FQ,
      getFlag: YQ ? function(ZZ) {
        return BigInt(1) << BigInt(ZZ)
      } : function(ZZ) {
        return DQ.fromBit(ZZ)
      }
    };
    ! function(ZZ) {
      ZZ[ZZ.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ZZ[ZZ.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ZZ[ZZ.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ZZ[ZZ.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ZZ[ZZ.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ZZ[ZZ.RATELIMITED = 4002] = "RATELIMITED", ZZ[ZZ.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ZZ[ZZ.INVALID_VERSION = 4004] = "INVALID_VERSION", ZZ[ZZ.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(wQ || (wQ = {})),
    function(ZZ) {
      ZZ[ZZ.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ZZ[ZZ.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ZZ[ZZ.INVALID_GUILD = 4003] = "INVALID_GUILD", ZZ[ZZ.INVALID_EVENT = 4004] = "INVALID_EVENT", ZZ[ZZ.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ZZ[ZZ.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ZZ[ZZ.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ZZ[ZZ.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ZZ[ZZ.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ZZ[ZZ.INVALID_USER = 4010] = "INVALID_USER"
    }(jQ || (jQ = {})),
    function(ZZ) {
      ZZ.LANDSCAPE = "landscape", ZZ.PORTRAIT = "portrait"
    }(BQ || (BQ = {})),
    function(ZZ) {
      ZZ.MOBILE = "mobile", ZZ.DESKTOP = "desktop"
    }(Za || (Za = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: fa.getFlag(0),
      KICK_MEMBERS: fa.getFlag(1),
      BAN_MEMBERS: fa.getFlag(2),
      ADMINISTRATOR: fa.getFlag(3),
      MANAGE_CHANNELS: fa.getFlag(4),
      MANAGE_GUILD: fa.getFlag(5),
      ADD_REACTIONS: fa.getFlag(6),
      VIEW_AUDIT_LOG: fa.getFlag(7),
      PRIORITY_SPEAKER: fa.getFlag(8),
      STREAM: fa.getFlag(9),
      VIEW_CHANNEL: fa.getFlag(10),
      SEND_MESSAGES: fa.getFlag(11),
      SEND_TTS_MESSAGES: fa.getFlag(12),
      MANAGE_MESSAGES: fa.getFlag(13),
      EMBED_LINKS: fa.getFlag(14),
      ATTACH_FILES: fa.getFlag(15),
      READ_MESSAGE_HISTORY: fa.getFlag(16),
      MENTION_EVERYONE: fa.getFlag(17),
      USE_EXTERNAL_EMOJIS: fa.getFlag(18),
      VIEW_GUILD_INSIGHTS: fa.getFlag(19),
      CONNECT: fa.getFlag(20),
      SPEAK: fa.getFlag(21),
      MUTE_MEMBERS: fa.getFlag(22),
      DEAFEN_MEMBERS: fa.getFlag(23),
      MOVE_MEMBERS: fa.getFlag(24),
      USE_VAD: fa.getFlag(25),
      CHANGE_NICKNAME: fa.getFlag(26),
      MANAGE_NICKNAMES: fa.getFlag(27),
      MANAGE_ROLES: fa.getFlag(28),
      MANAGE_WEBHOOKS: fa.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: fa.getFlag(30),
      USE_APPLICATION_COMMANDS: fa.getFlag(31),
      REQUEST_TO_SPEAK: fa.getFlag(32),
      MANAGE_EVENTS: fa.getFlag(33),
      MANAGE_THREADS: fa.getFlag(34),
      CREATE_PUBLIC_THREADS: fa.getFlag(35),
      CREATE_PRIVATE_THREADS: fa.getFlag(36),
      USE_EXTERNAL_STICKERS: fa.getFlag(37),
      SEND_MESSAGES_IN_THREADS: fa.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: fa.getFlag(39),
      MODERATE_MEMBERS: fa.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: fa.getFlag(41),
      USE_SOUNDBOARD: fa.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: fa.getFlag(43),
      CREATE_EVENTS: fa.getFlag(44),
      USE_EXTERNAL_SOUNDS: fa.getFlag(45),
      SEND_VOICE_MESSAGES: fa.getFlag(46),
      SEND_POLLS: fa.getFlag(49),
      USE_EXTERNAL_APPS: fa.getFlag(50)
    });

    function Qa(ZZ) {
      return MQ((fZ => {
        var QZ;
        const [aZ] = null !== (QZ = Object.entries(ZZ).find((ZZ => {
          let [, QZ] = ZZ;
          return QZ === fZ
        }))) && void 0 !== QZ ? QZ : [];
        return null != fZ && void 0 === aZ ? ZZ.UNHANDLED : fZ
      }), wf().or(jf()))
    }

    function aa(ZZ) {
      const fZ = mf().transform((fZ => {
        const QZ = ZZ.safeParse(fZ);
        return QZ.success ? QZ.data : ZZ._def.defaultValue()
      }));
      return fZ.overlayType = ZZ, fZ
    }
    const sa = iQ.object({
        image_url: iQ.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Ga = iQ.object({
        mediaUrl: iQ.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      pa = iQ.object({
        access_token: iQ.union([iQ.string(), iQ.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      ya = iQ.object({
        access_token: iQ.string(),
        user: iQ.object({
          username: iQ.string(),
          discriminator: iQ.string(),
          id: iQ.string(),
          avatar: iQ.union([iQ.string(), iQ.null()]).optional(),
          public_flags: iQ.number(),
          global_name: iQ.union([iQ.string(), iQ.null()]).optional()
        }),
        scopes: iQ.array(aa(iQ.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(iQ.literal(-1)).default(-1))),
        expires: iQ.string(),
        application: iQ.object({
          description: iQ.string(),
          icon: iQ.union([iQ.string(), iQ.null()]).optional(),
          id: iQ.string(),
          rpc_origins: iQ.array(iQ.string()).optional(),
          name: iQ.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      ra = iQ.object({
        participants: iQ.array(iQ.object({
          id: iQ.string(),
          username: iQ.string(),
          global_name: iQ.union([iQ.string(), iQ.null()]).optional(),
          discriminator: iQ.string(),
          avatar: iQ.union([iQ.string(), iQ.null()]).optional(),
          flags: iQ.number(),
          bot: iQ.boolean(),
          avatar_decoration_data: iQ.union([iQ.object({
            asset: iQ.union([iQ.string(), iQ.null()]).optional(),
            skuId: iQ.string().optional(),
            expiresAt: iQ.number().optional()
          }), iQ.null()]).optional(),
          premium_type: iQ.union([iQ.number(), iQ.null()]).optional(),
          nickname: iQ.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Na = iQ.object({
        command: iQ.string(),
        options: iQ.array(iQ.object({
          name: iQ.string(),
          value: iQ.string()
        })).optional(),
        content: iQ.string().max(2e3).optional(),
        require_launch_channel: iQ.boolean().optional(),
        preview_image: iQ.object({
          height: iQ.number(),
          url: iQ.string(),
          width: iQ.number()
        }).optional(),
        components: iQ.array(iQ.object({
          type: iQ.literal(1),
          components: iQ.array(iQ.object({
            type: iQ.literal(2),
            style: iQ.number().gte(1).lte(5),
            label: iQ.string().max(80).optional(),
            custom_id: iQ.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: iQ.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      ga = iQ.object({
        success: iQ.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Ia = iQ.object({
        custom_id: iQ.string().max(64).optional(),
        message: iQ.string().max(1e3),
        link_id: iQ.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Ca = iQ.object({
        success: iQ.boolean(),
        didCopyLink: iQ.boolean(),
        didSendMessage: iQ.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Ka = iQ.object({
        relationships: iQ.array(iQ.object({
          type: iQ.number(),
          user: iQ.object({
            id: iQ.string(),
            username: iQ.string(),
            global_name: iQ.union([iQ.string(), iQ.null()]).optional(),
            discriminator: iQ.string(),
            avatar: iQ.union([iQ.string(), iQ.null()]).optional(),
            flags: iQ.number(),
            bot: iQ.boolean(),
            avatar_decoration_data: iQ.union([iQ.object({
              asset: iQ.union([iQ.string(), iQ.null()]).optional(),
              skuId: iQ.string().optional(),
              expiresAt: iQ.number().optional()
            }), iQ.null()]).optional(),
            premium_type: iQ.union([iQ.number(), iQ.null()]).optional()
          }),
          presence: iQ.object({
            status: iQ.string(),
            activity: iQ.union([iQ.object({
              session_id: iQ.string().optional(),
              type: iQ.number().optional(),
              name: iQ.string(),
              url: iQ.union([iQ.string(), iQ.null()]).optional(),
              application_id: iQ.string().optional(),
              status_display_type: iQ.number().optional(),
              state: iQ.string().optional(),
              state_url: iQ.string().optional(),
              details: iQ.string().optional(),
              details_url: iQ.string().optional(),
              emoji: iQ.union([iQ.object({
                name: iQ.string(),
                id: iQ.union([iQ.string(), iQ.null()]).optional(),
                animated: iQ.union([iQ.boolean(), iQ.null()]).optional()
              }), iQ.null()]).optional(),
              assets: iQ.object({
                large_image: iQ.string().optional(),
                large_text: iQ.string().optional(),
                large_url: iQ.string().optional(),
                small_image: iQ.string().optional(),
                small_text: iQ.string().optional(),
                small_url: iQ.string().optional()
              }).optional(),
              timestamps: iQ.object({
                start: iQ.number().optional(),
                end: iQ.number().optional()
              }).optional(),
              party: iQ.object({
                id: iQ.string().optional(),
                size: iQ.array(iQ.number()).min(2).max(2).optional(),
                privacy: iQ.number().optional()
              }).optional(),
              secrets: iQ.object({
                match: iQ.string().optional(),
                join: iQ.string().optional()
              }).optional(),
              sync_id: iQ.string().optional(),
              created_at: iQ.number().optional(),
              instance: iQ.boolean().optional(),
              flags: iQ.number().optional(),
              metadata: iQ.object({}).optional(),
              platform: iQ.string().optional(),
              supported_platforms: iQ.array(iQ.string()).optional(),
              buttons: iQ.array(iQ.string()).optional(),
              hangStatus: iQ.string().optional()
            }), iQ.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      va = iQ.object({
        user_id: iQ.string(),
        content: iQ.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      ua = iQ.object({
        id: iQ.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      qa = iQ.union([iQ.object({
        id: iQ.string(),
        username: iQ.string(),
        global_name: iQ.union([iQ.string(), iQ.null()]).optional(),
        discriminator: iQ.string(),
        avatar: iQ.union([iQ.string(), iQ.null()]).optional(),
        flags: iQ.number(),
        bot: iQ.boolean(),
        avatar_decoration_data: iQ.union([iQ.object({
          asset: iQ.union([iQ.string(), iQ.null()]).optional(),
          skuId: iQ.string().optional(),
          expiresAt: iQ.number().optional()
        }), iQ.null()]).optional(),
        premium_type: iQ.union([iQ.number(), iQ.null()]).optional()
      }), iQ.null()]),
      za = iQ.object({
        quest_id: iQ.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      ha = iQ.object({
        quest_id: iQ.string(),
        is_enrolled: iQ.boolean(),
        enrolled_at: iQ.union([iQ.string(), iQ.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      oa = iQ.object({
        quest_id: iQ.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      na = iQ.object({
        success: iQ.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Ja = iQ.object({
        quest_id: iQ.string(),
        enrolled_at: iQ.union([iQ.string(), iQ.null()]).optional(),
        completed_at: iQ.union([iQ.string(), iQ.null()]).optional(),
        external_cta_url: iQ.string()
      }).describe('Response for "GET_QUEST" Command'),
      ca = iQ.object({
        ticket: iQ.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var ba;
    ! function(ZZ) {
      ZZ.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ZZ.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ZZ.AUTHENTICATE = "AUTHENTICATE", ZZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ZZ.SHARE_INTERACTION = "SHARE_INTERACTION", ZZ.SHARE_LINK = "SHARE_LINK", ZZ.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ZZ.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ZZ.GET_USER = "GET_USER", ZZ.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ZZ.QUEST_START_TIMER = "QUEST_START_TIMER", ZZ.GET_QUEST = "GET_QUEST", ZZ.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(ba || (ba = {}));
    const Aa = iQ.object({}).optional().nullable(),
      Wa = iQ.void(),
      Sa = {
        [ba.INITIATE_IMAGE_UPLOAD]: {
          request: Wa,
          response: sa
        },
        [ba.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Ga,
          response: Aa
        },
        [ba.AUTHENTICATE]: {
          request: pa,
          response: ya
        },
        [ba.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Wa,
          response: ra
        },
        [ba.SHARE_INTERACTION]: {
          request: Na,
          response: ga
        },
        [ba.SHARE_LINK]: {
          request: Ia,
          response: Ca
        },
        [ba.GET_RELATIONSHIPS]: {
          request: Wa,
          response: Ka
        },
        [ba.INVITE_USER_EMBEDDED]: {
          request: va,
          response: Aa
        },
        [ba.GET_USER]: {
          request: ua,
          response: qa
        },
        [ba.GET_QUEST_ENROLLMENT_STATUS]: {
          request: za,
          response: ha
        },
        [ba.QUEST_START_TIMER]: {
          request: oa,
          response: na
        },
        [ba.GET_QUEST]: {
          request: Wa,
          response: Ja
        },
        [ba.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Wa,
          response: ca
        }
      },
      La = "DISPATCH";
    var ea;
    ! function(ZZ) {
      ZZ.AUTHORIZE = "AUTHORIZE", ZZ.GET_GUILDS = "GET_GUILDS", ZZ.GET_GUILD = "GET_GUILD", ZZ.GET_CHANNEL = "GET_CHANNEL", ZZ.GET_CHANNELS = "GET_CHANNELS", ZZ.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ZZ.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ZZ.SUBSCRIBE = "SUBSCRIBE", ZZ.UNSUBSCRIBE = "UNSUBSCRIBE", ZZ.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ZZ.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ZZ.SET_ACTIVITY = "SET_ACTIVITY", ZZ.GET_SKUS = "GET_SKUS", ZZ.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ZZ.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ZZ.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ZZ.START_PURCHASE = "START_PURCHASE", ZZ.SET_CONFIG = "SET_CONFIG", ZZ.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ZZ.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ZZ.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ZZ.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ZZ.CAPTURE_LOG = "CAPTURE_LOG", ZZ.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ZZ.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ZZ.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ZZ.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ZZ.AUTHENTICATE = "AUTHENTICATE", ZZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ZZ.GET_QUEST = "GET_QUEST", ZZ.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ZZ.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ZZ.GET_USER = "GET_USER", ZZ.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ZZ.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ZZ.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ZZ.QUEST_START_TIMER = "QUEST_START_TIMER", ZZ.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ZZ.SHARE_INTERACTION = "SHARE_INTERACTION", ZZ.SHARE_LINK = "SHARE_LINK"
    }(ea || (ea = {}));
    const Ma = IQ({
        cmd: wf(),
        data: yQ(),
        evt: GQ(),
        nonce: wf()
      }).passthrough(),
      Xa = (Qa(Object.assign(Object.assign({}, ya.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Ka.shape.relationships.element),
      da = IQ({
        id: wf(),
        username: wf(),
        discriminator: wf(),
        global_name: wf().optional().nullable(),
        avatar: wf().optional().nullable(),
        avatar_decoration_data: IQ({
          asset: wf(),
          sku_id: wf().optional()
        }).nullable(),
        bot: fQ(),
        flags: jf().optional().nullable(),
        premium_type: jf().optional().nullable()
      }),
      Ea = IQ({
        user: da,
        nick: wf().optional().nullable(),
        roles: gQ(wf()),
        joined_at: wf(),
        deaf: fQ(),
        mute: fQ()
      }),
      ta = IQ({
        user_id: wf(),
        nick: wf().optional().nullable(),
        guild_id: wf(),
        avatar: wf().optional().nullable(),
        avatar_decoration_data: IQ({
          asset: wf(),
          sku_id: wf().optional().nullable()
        }).optional().nullable(),
        color_string: wf().optional().nullable()
      }),
      ia = IQ({
        id: wf(),
        name: wf().optional().nullable(),
        roles: gQ(wf()).optional().nullable(),
        user: da.optional().nullable(),
        require_colons: fQ().optional().nullable(),
        managed: fQ().optional().nullable(),
        animated: fQ().optional().nullable(),
        available: fQ().optional().nullable()
      }),
      Ha = IQ({
        mute: fQ(),
        deaf: fQ(),
        self_mute: fQ(),
        self_deaf: fQ(),
        suppress: fQ()
      }),
      Pa = IQ({
        mute: fQ(),
        nick: wf(),
        user: da,
        voice_state: Ha,
        volume: jf()
      }),
      Ua = Qa({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      ka = IQ({
        name: wf(),
        type: jf(),
        url: wf().optional().nullable(),
        created_at: jf().optional().nullable(),
        timestamps: IQ({
          start: jf(),
          end: jf()
        }).partial().optional().nullable(),
        application_id: wf().optional().nullable(),
        details: wf().optional().nullable(),
        details_url: wf().url().optional().nullable(),
        state: wf().optional().nullable(),
        state_url: wf().url().optional().nullable(),
        emoji: ia.optional().nullable(),
        party: IQ({
          id: wf().optional().nullable(),
          size: gQ(jf()).optional().nullable()
        }).optional().nullable(),
        assets: IQ({
          large_image: wf().nullable(),
          large_text: wf().nullable(),
          large_url: wf().url().optional().nullable(),
          small_image: wf().nullable(),
          small_text: wf().nullable(),
          small_url: wf().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: IQ({
          join: wf(),
          match: wf()
        }).partial().optional().nullable(),
        instance: fQ().optional().nullable(),
        flags: jf().optional().nullable()
      }),
      Va = IQ({
        id: wf(),
        type: Qa({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: wf(),
        deny: wf()
      }),
      Da = {
        UNHANDLED: -1,
        DM: 1,
        GROUP_DM: 3,
        GUILD_TEXT: 0,
        GUILD_VOICE: 2,
        GUILD_CATEGORY: 4,
        GUILD_ANNOUNCEMENT: 5,
        GUILD_STORE: 6,
        ANNOUNCEMENT_THREAD: 10,
        PUBLIC_THREAD: 11,
        PRIVATE_THREAD: 12,
        GUILD_STAGE_VOICE: 13,
        GUILD_DIRECTORY: 14,
        GUILD_FORUM: 15
      },
      Ya = IQ({
        id: wf(),
        type: Qa(Da),
        guild_id: wf().optional().nullable(),
        position: jf().optional().nullable(),
        permission_overwrites: gQ(Va).optional().nullable(),
        name: wf().optional().nullable(),
        topic: wf().optional().nullable(),
        nsfw: fQ().optional().nullable(),
        last_message_id: wf().optional().nullable(),
        bitrate: jf().optional().nullable(),
        user_limit: jf().optional().nullable(),
        rate_limit_per_user: jf().optional().nullable(),
        recipients: gQ(da).optional().nullable(),
        icon: wf().optional().nullable(),
        owner_id: wf().optional().nullable(),
        application_id: wf().optional().nullable(),
        parent_id: wf().optional().nullable(),
        last_pin_timestamp: wf().optional().nullable()
      }),
      Oa = IQ({
        user: da,
        guild_id: wf(),
        status: Ua,
        activities: gQ(ka),
        client_status: IQ({
          desktop: Ua,
          mobile: Ua,
          web: Ua
        }).partial()
      }),
      Fa = IQ({
        id: wf(),
        name: wf(),
        color: jf(),
        hoist: fQ(),
        position: jf(),
        permissions: wf(),
        managed: fQ(),
        mentionable: fQ()
      }),
      Ta = (IQ({
        id: wf(),
        name: wf(),
        owner_id: wf(),
        icon: wf().nullable(),
        icon_hash: wf().optional().nullable(),
        splash: wf().nullable(),
        discovery_splash: wf().nullable(),
        owner: fQ().optional().nullable(),
        permissions: wf().optional().nullable(),
        region: wf(),
        afk_channel_id: wf().nullable(),
        afk_timeout: jf(),
        widget_enabled: fQ().optional().nullable(),
        widget_channel_id: wf().optional().nullable(),
        verification_level: jf(),
        default_message_notifications: jf(),
        explicit_content_filter: jf(),
        roles: gQ(Fa),
        emojis: gQ(ia),
        features: gQ(wf()),
        mfa_level: jf(),
        application_id: wf().nullable(),
        system_channel_id: wf().nullable(),
        system_channel_flags: jf(),
        rules_channel_id: wf().nullable(),
        joined_at: wf().optional().nullable(),
        large: fQ().optional().nullable(),
        unavailable: fQ().optional().nullable(),
        member_count: jf().optional().nullable(),
        voice_states: gQ(Ha).optional().nullable(),
        members: gQ(Ea).optional().nullable(),
        channels: gQ(Ya).optional().nullable(),
        presences: gQ(Oa).optional().nullable(),
        max_presences: jf().optional().nullable(),
        max_members: jf().optional().nullable(),
        vanity_url_code: wf().nullable(),
        description: wf().nullable(),
        banner: wf().nullable(),
        premium_tier: jf(),
        premium_subscription_count: jf().optional().nullable(),
        preferred_locale: wf(),
        public_updates_channel_id: wf().nullable(),
        max_video_channel_users: jf().optional().nullable(),
        approximate_member_count: jf().optional().nullable(),
        approximate_presence_count: jf().optional().nullable()
      }), IQ({
        id: wf(),
        guild_id: wf(),
        type: jf(),
        name: wf()
      })),
      Ra = IQ({
        id: wf(),
        filename: wf(),
        size: jf(),
        url: wf(),
        proxy_url: wf(),
        height: jf().optional().nullable(),
        width: jf().optional().nullable()
      }),
      ma = IQ({
        text: wf(),
        icon_url: wf().optional().nullable(),
        proxy_icon_url: wf().optional().nullable()
      }),
      la = IQ({
        url: wf().optional().nullable(),
        proxy_url: wf().optional().nullable(),
        height: jf().optional().nullable(),
        width: jf().optional().nullable()
      }),
      xa = la.omit({
        proxy_url: !0
      }),
      wa = IQ({
        name: wf().optional().nullable(),
        url: wf().optional().nullable()
      }),
      ja = IQ({
        name: wf().optional().nullable(),
        url: wf().optional().nullable(),
        icon_url: wf().optional().nullable(),
        proxy_icon_url: wf().optional().nullable()
      }),
      Ba = IQ({
        name: wf(),
        value: wf(),
        inline: fQ()
      }),
      Zs = IQ({
        title: wf().optional().nullable(),
        type: wf().optional().nullable(),
        description: wf().optional().nullable(),
        url: wf().optional().nullable(),
        timestamp: wf().optional().nullable(),
        color: jf().optional().nullable(),
        footer: ma.optional().nullable(),
        image: la.optional().nullable(),
        thumbnail: la.optional().nullable(),
        video: xa.optional().nullable(),
        provider: wa.optional().nullable(),
        author: ja.optional().nullable(),
        fields: gQ(Ba).optional().nullable()
      }),
      fs = IQ({
        count: jf(),
        me: fQ(),
        emoji: ia
      }),
      Qs = IQ({
        type: jf(),
        party_id: wf().optional().nullable()
      }),
      as = IQ({
        id: wf(),
        cover_image: wf().optional().nullable(),
        description: wf(),
        icon: wf().optional().nullable(),
        name: wf()
      }),
      ss = IQ({
        message_id: wf().optional().nullable(),
        channel_id: wf().optional().nullable(),
        guild_id: wf().optional().nullable()
      }),
      Gs = IQ({
        id: wf(),
        channel_id: wf(),
        guild_id: wf().optional().nullable(),
        author: da.optional().nullable(),
        member: Ea.optional().nullable(),
        content: wf(),
        timestamp: wf(),
        edited_timestamp: wf().optional().nullable(),
        tts: fQ(),
        mention_everyone: fQ(),
        mentions: gQ(da),
        mention_roles: gQ(wf()),
        mention_channels: gQ(Ta),
        attachments: gQ(Ra),
        embeds: gQ(Zs),
        reactions: gQ(fs).optional().nullable(),
        nonce: KQ([wf(), jf()]).optional().nullable(),
        pinned: fQ(),
        webhook_id: wf().optional().nullable(),
        type: jf(),
        activity: Qs.optional().nullable(),
        application: as.optional().nullable(),
        message_reference: ss.optional().nullable(),
        flags: jf().optional().nullable(),
        stickers: gQ(yQ()).optional().nullable(),
        referenced_message: yQ().optional().nullable()
      }),
      ps = IQ({
        id: wf(),
        name: wf()
      }),
      ys = IQ({
        type: Qa({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: jf(),
        name: wf()
      }),
      rs = IQ({
        type: Qa({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: fQ(),
        threshold: jf(),
        shortcut: gQ(ys),
        delay: jf()
      }),
      Ns = IQ({
        device_id: wf(),
        volume: jf(),
        available_devices: gQ(ps)
      }),
      gs = (IQ({
        type: Qa({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: wf(),
        vendor: IQ({
          name: wf(),
          url: wf()
        }),
        model: IQ({
          name: wf(),
          url: wf()
        }),
        related: gQ(wf()),
        echo_cancellation: fQ().optional().nullable(),
        noise_suppression: fQ().optional().nullable(),
        automatic_gain_control: fQ().optional().nullable(),
        hardware_mute: fQ().optional().nullable()
      }), IQ({
        id: wf(),
        name: wf(),
        type: Qa({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: IQ({
          amount: jf(),
          currency: wf()
        }),
        application_id: wf(),
        flags: jf(),
        release_date: wf().nullable()
      })),
      Is = IQ({
        id: wf(),
        sku_id: wf(),
        application_id: wf(),
        user_id: wf(),
        gift_code_flags: jf(),
        type: Qa({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: wf().optional().nullable(),
        branches: gQ(wf()).optional().nullable(),
        starts_at: wf().optional().nullable(),
        ends_at: wf().optional().nullable(),
        parent_id: wf().optional().nullable(),
        consumed: fQ().optional().nullable(),
        deleted: fQ().optional().nullable(),
        gift_code_batch_id: wf().optional().nullable()
      }),
      Cs = (Qa({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Qa({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Ks = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      vs = (Qa(Ks), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      us = (Qa(vs), "ERROR");
    var qs;
    ! function(ZZ) {
      ZZ.READY = "READY", ZZ.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ZZ.SPEAKING_START = "SPEAKING_START", ZZ.SPEAKING_STOP = "SPEAKING_STOP", ZZ.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ZZ.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ZZ.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ZZ.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ZZ.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ZZ.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ZZ.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ZZ.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ZZ.ACTIVITY_JOIN = "ACTIVITY_JOIN", ZZ.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(qs || (qs = {}));
    const zs = Ma.extend({
        evt: AQ(qs),
        nonce: wf().nullable(),
        cmd: cQ(La),
        data: IQ({}).passthrough()
      }),
      hs = Ma.extend({
        evt: cQ(us),
        data: IQ({
          code: jf(),
          message: wf().optional()
        }).passthrough(),
        cmd: AQ(ea),
        nonce: wf().nullable()
      }),
      os = zs.extend({
        evt: wf()
      }),
      ns = KQ([zs, os, hs]);
    const cs = {
      [qs.READY]: {
        payload: zs.extend({
          evt: cQ(qs.READY),
          data: IQ({
            v: jf(),
            config: IQ({
              cdn_host: wf().optional(),
              api_endpoint: wf(),
              environment: wf()
            }),
            user: IQ({
              id: wf(),
              username: wf(),
              discriminator: wf(),
              avatar: wf().optional()
            }).optional()
          })
        })
      },
      [qs.VOICE_STATE_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.VOICE_STATE_UPDATE),
          data: Pa
        }),
        subscribeArgs: IQ({
          channel_id: wf()
        })
      },
      [qs.SPEAKING_START]: {
        payload: zs.extend({
          evt: cQ(qs.SPEAKING_START),
          data: IQ({
            lobby_id: wf().optional(),
            channel_id: wf().optional(),
            user_id: wf()
          })
        }),
        subscribeArgs: IQ({
          lobby_id: wf().nullable().optional(),
          channel_id: wf().nullable().optional()
        })
      },
      [qs.SPEAKING_STOP]: {
        payload: zs.extend({
          evt: cQ(qs.SPEAKING_STOP),
          data: IQ({
            lobby_id: wf().optional(),
            channel_id: wf().optional(),
            user_id: wf()
          })
        }),
        subscribeArgs: IQ({
          lobby_id: wf().nullable().optional(),
          channel_id: wf().nullable().optional()
        })
      },
      [qs.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: IQ({
            layout_mode: Qa(vs)
          })
        })
      },
      [qs.ORIENTATION_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.ORIENTATION_UPDATE),
          data: IQ({
            screen_orientation: Qa(Ks),
            orientation: AQ(BQ)
          })
        })
      },
      [qs.CURRENT_USER_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.CURRENT_USER_UPDATE),
          data: da
        })
      },
      [qs.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.CURRENT_GUILD_MEMBER_UPDATE),
          data: ta
        }),
        subscribeArgs: IQ({
          guild_id: wf()
        })
      },
      [qs.ENTITLEMENT_CREATE]: {
        payload: zs.extend({
          evt: cQ(qs.ENTITLEMENT_CREATE),
          data: IQ({
            entitlement: Is
          })
        })
      },
      [qs.THERMAL_STATE_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.THERMAL_STATE_UPDATE),
          data: IQ({
            thermal_state: Cs
          })
        })
      },
      [qs.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: IQ({
            participants: ra.shape.participants
          })
        })
      },
      [qs.RELATIONSHIP_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.RELATIONSHIP_UPDATE),
          data: Xa
        })
      },
      [qs.ACTIVITY_JOIN]: {
        payload: zs.extend({
          evt: cQ(qs.ACTIVITY_JOIN),
          data: IQ({
            applicationId: wf(),
            secret: wf()
          })
        })
      },
      [qs.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: zs.extend({
          evt: cQ(qs.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: IQ({
            quest_id: wf(),
            is_enrolled: fQ(),
            enrolled_at: wf().date()
          })
        })
      }
    };
    const bs = IQ({}).nullable(),
      As = IQ({
        code: wf()
      }),
      Ws = IQ({
        guilds: gQ(IQ({
          id: wf(),
          name: wf()
        }))
      }),
      Ss = IQ({
        id: wf(),
        name: wf(),
        icon_url: wf().optional(),
        members: gQ(Ea)
      }),
      Ls = IQ({
        id: wf(),
        type: Qa(Da),
        guild_id: wf().optional().nullable(),
        name: wf().optional().nullable(),
        topic: wf().optional().nullable(),
        bitrate: jf().optional().nullable(),
        user_limit: jf().optional().nullable(),
        position: jf().optional().nullable(),
        voice_states: gQ(Pa),
        messages: gQ(Gs)
      }),
      es = IQ({
        channels: gQ(Ya)
      }),
      Ms = (Ls.nullable(), Ls.nullable()),
      Xs = Ls.nullable(),
      ds = (IQ({
        input: Ns,
        output: Ns,
        mode: rs,
        automatic_gain_control: fQ(),
        echo_cancellation: fQ(),
        noise_suppression: fQ(),
        qos: fQ(),
        silence_warning: fQ(),
        deaf: fQ(),
        mute: fQ()
      }), IQ({
        evt: wf()
      })),
      Es = IQ({
        shortcut: ys
      }),
      ts = ka,
      Hs = IQ({
        skus: gQ(gs)
      }),
      Ps = IQ({
        entitlements: gQ(Is)
      }),
      Us = gQ(Is).nullable(),
      ks = IQ({
        use_interactive_pip: fQ()
      }),
      Vs = IQ({
        locale: wf()
      }),
      Ds = IQ({
        enabled: fQ()
      }),
      Ys = IQ({
        permissions: ZQ().or(wf())
      }),
      Os = aa(IQ({
        opened: fQ().or(GQ())
      }).default({
        opened: null
      })),
      Fs = IQ({
        iosKeyboardResizesView: LQ(fQ())
      }),
      Ts = Ma.extend({
        cmd: AQ(ea),
        evt: GQ()
      });

    function Rs(ZZ) {
      let {
        cmd: fZ,
        data: QZ
      } = ZZ;
      switch (fZ) {
        case ea.AUTHORIZE:
          return As.parse(QZ);
        case ea.CAPTURE_SHORTCUT:
          return Es.parse(QZ);
        case ea.ENCOURAGE_HW_ACCELERATION:
          return Ds.parse(QZ);
        case ea.GET_CHANNEL:
          return Ls.parse(QZ);
        case ea.GET_CHANNELS:
          return es.parse(QZ);
        case ea.GET_CHANNEL_PERMISSIONS:
          return Ys.parse(QZ);
        case ea.GET_GUILD:
          return Ss.parse(QZ);
        case ea.GET_GUILDS:
          return Ws.parse(QZ);
        case ea.GET_PLATFORM_BEHAVIORS:
          return Fs.parse(QZ);
        case ea.GET_CHANNEL:
          return Ls.parse(QZ);
        case ea.SELECT_TEXT_CHANNEL:
          return Xs.parse(QZ);
        case ea.SELECT_VOICE_CHANNEL:
          return Ms.parse(QZ);
        case ea.SET_ACTIVITY:
          return ts.parse(QZ);
        case ea.GET_SKUS_EMBEDDED:
          return Hs.parse(QZ);
        case ea.GET_ENTITLEMENTS_EMBEDDED:
          return Ps.parse(QZ);
        case ea.SET_CONFIG:
          return ks.parse(QZ);
        case ea.START_PURCHASE:
          return Us.parse(QZ);
        case ea.SUBSCRIBE:
        case ea.UNSUBSCRIBE:
          return ds.parse(QZ);
        case ea.USER_SETTINGS_GET_LOCALE:
          return Vs.parse(QZ);
        case ea.OPEN_EXTERNAL_LINK:
          return Os.parse(QZ);
        case ea.SET_ORIENTATION_LOCK_STATE:
        case ea.SET_CERTIFIED_DEVICES:
        case ea.SEND_ANALYTICS_EVENT:
        case ea.OPEN_INVITE_DIALOG:
        case ea.CAPTURE_LOG:
        case ea.GET_SKUS:
        case ea.GET_ENTITLEMENTS:
          return bs.parse(QZ);
        case ea.AUTHENTICATE:
        case ea.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case ea.GET_QUEST:
        case ea.GET_QUEST_ENROLLMENT_STATUS:
        case ea.GET_RELATIONSHIPS:
        case ea.GET_USER:
        case ea.INITIATE_IMAGE_UPLOAD:
        case ea.INVITE_USER_EMBEDDED:
        case ea.OPEN_SHARE_MOMENT_DIALOG:
        case ea.QUEST_START_TIMER:
        case ea.REQUEST_PROXY_TICKET_REFRESH:
        case ea.SHARE_INTERACTION:
        case ea.SHARE_LINK:
          const {
            response: ZZ
          } = Sa[fZ];
          return ZZ.parse(QZ);
        default:
          ! function(ZZ, fZ) {
            throw fZ
          }(0, new Error(`Unrecognized command ${fZ}`))
      }
    }
    IQ({
      frame_id: wf(),
      platform: AQ(Za).optional().nullable()
    }), IQ({
      v: cQ(1),
      encoding: cQ("json").optional(),
      client_id: wf(),
      frame_id: wf()
    });
    const ms = IQ({
        code: jf(),
        message: wf().optional()
      }),
      ls = IQ({
        evt: wf().nullable(),
        nonce: wf().nullable(),
        data: yQ().nullable(),
        cmd: wf()
      }).passthrough();

    function xs(ZZ) {
      const fZ = ls.parse(ZZ);
      return null != fZ.evt ? fZ.evt === us ? hs.parse(fZ) : function(ZZ) {
        const fZ = ZZ.evt;
        if (!(fZ in qs)) throw new Error(`Unrecognized event type ${ZZ.evt}`);
        return cs[fZ].payload.parse(ZZ)
      }(ns.parse(fZ)) : function(ZZ) {
        return Object.assign(Object.assign({}, ZZ), {
          data: Rs(ZZ)
        })
      }(Ts.passthrough().parse(fZ))
    }

    function ws(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const sZ = Ma.extend({
        cmd: cQ(fZ),
        data: QZ
      });
      return async QZ => {
        const GZ = await ZZ({
          cmd: fZ,
          args: QZ,
          transfer: aZ(QZ)
        });
        return sZ.parse(GZ).data
      }
    }

    function Bs(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const QZ = Sa[ZZ].response,
        aZ = Ma.extend({
          cmd: cQ(ZZ),
          data: QZ
        });
      return QZ => async sZ => {
        const GZ = await QZ({
          cmd: ZZ,
          args: sZ,
          transfer: fZ(sZ)
        });
        return aZ.parse(GZ).data
      }
    }
    const ZG = ZZ => ws(ZZ, ea.AUTHORIZE, As),
      fG = ZZ => ws(ZZ, ea.CAPTURE_LOG, bs),
      QG = ZZ => ws(ZZ, ea.ENCOURAGE_HW_ACCELERATION, Ds),
      aG = ZZ => ws(ZZ, ea.GET_CHANNEL, Ls),
      sG = ZZ => ws(ZZ, ea.GET_ENTITLEMENTS_EMBEDDED, Ps),
      GG = ZZ => ws(ZZ, ea.GET_SKUS_EMBEDDED, Hs),
      pG = ZZ => ws(ZZ, ea.GET_CHANNEL_PERMISSIONS, Ys),
      yG = ZZ => ws(ZZ, ea.GET_PLATFORM_BEHAVIORS, Fs),
      rG = ZZ => ws(ZZ, ea.OPEN_EXTERNAL_LINK, Os),
      NG = ZZ => ws(ZZ, ea.OPEN_INVITE_DIALOG, bs);
    ka.cv({
      state: !0,
      state_url: !0,
      details: !0,
      details_url: !0,
      timestamps: !0,
      assets: !0,
      party: !0,
      secrets: !0,
      instance: !0,
      type: !0
    }).extend({
      type: ka.shape.type.optional(),
      instance: ka.shape.instance.optional()
    }).nullable();
    const gG = ZZ => ws(ZZ, ea.SET_ACTIVITY, ts),
      IG = ZZ => ws(ZZ, ea.SET_CONFIG, ks);
    const CG = ZZ => ({
        lock_state: ZZ.lock_state,
        picture_in_picture_lock_state: ZZ.picture_in_picture_lock_state
      }),
      KG = ZZ => function(ZZ) {
        let {
          sendCommand: fZ,
          cmd: QZ,
          response: aZ,
          fallbackTransform: sZ,
          transferTransform: GZ = () => {}
        } = ZZ;
        const pZ = Ma.extend({
          cmd: cQ(QZ),
          data: aZ
        });
        return async ZZ => {
          try {
            const aZ = await fZ({
              cmd: QZ,
              args: ZZ,
              transfer: GZ(ZZ)
            });
            return pZ.parse(aZ).data
          } catch (aZ) {
            if (aZ.code === jQ.INVALID_PAYLOAD) {
              const aZ = sZ(ZZ),
                yZ = await fZ({
                  cmd: QZ,
                  args: aZ,
                  transfer: GZ(aZ)
                });
              return pZ.parse(yZ).data
            }
            throw aZ
          }
        }
      }({
        sendCommand: ZZ,
        cmd: ea.SET_ORIENTATION_LOCK_STATE,
        response: bs,
        fallbackTransform: CG
      }),
      vG = ZZ => ws(ZZ, ea.START_PURCHASE, Us),
      uG = ZZ => ws(ZZ, ea.USER_SETTINGS_GET_LOCALE, Vs),
      qG = Bs(ba.AUTHENTICATE),
      zG = Bs(ba.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      hG = Bs(ba.GET_QUEST),
      oG = Bs(ba.GET_QUEST_ENROLLMENT_STATUS),
      nG = Bs(ba.GET_RELATIONSHIPS),
      JG = Bs(ba.GET_USER),
      cG = Bs(ba.INITIATE_IMAGE_UPLOAD),
      bG = Bs(ba.INVITE_USER_EMBEDDED),
      AG = Bs(ba.OPEN_SHARE_MOMENT_DIALOG),
      WG = Bs(ba.QUEST_START_TIMER),
      SG = Bs(ba.REQUEST_PROXY_TICKET_REFRESH),
      LG = Bs(ba.SHARE_INTERACTION),
      eG = Bs(ba.SHARE_LINK);
    class MG extends Error {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(fZ), this.code = ZZ, this.message = fZ, this.name = "Discord SDK Error"
      }
    }
    const XG = ["log", "warn", "debug", "info", "error"];
    var dG = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let EG;
    const tG = new Uint8Array(16);
    const iG = [];
    for (let Ap = 0; Ap < 256; ++Ap) iG.push((Ap + 256).toString(16).slice(1));

    function HG(ZZ, fZ, QZ) {
      if (dG.randomUUID && !fZ && !ZZ) return dG.randomUUID();
      const aZ = (ZZ = ZZ || {}).random ?? ZZ.rng?.() ?? function() {
        if (!EG) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          EG = crypto.getRandomValues.bind(crypto)
        }
        return EG(tG)
      }();
      if (aZ.length < 16) throw new Error("Random bytes length must be >= 16");
      return aZ[6] = 15 & aZ[6] | 64, aZ[8] = 63 & aZ[8] | 128,
        function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (iG[ZZ[fZ + 0]] + iG[ZZ[fZ + 1]] + iG[ZZ[fZ + 2]] + iG[ZZ[fZ + 3]] + "-" + iG[ZZ[fZ + 4]] + iG[ZZ[fZ + 5]] + "-" + iG[ZZ[fZ + 6]] + iG[ZZ[fZ + 7]] + "-" + iG[ZZ[fZ + 8]] + iG[ZZ[fZ + 9]] + "-" + iG[ZZ[fZ + 10]] + iG[ZZ[fZ + 11]] + iG[ZZ[fZ + 12]] + iG[ZZ[fZ + 13]] + iG[ZZ[fZ + 14]] + iG[ZZ[fZ + 15]]).toLowerCase()
        }(aZ)
    }
    var PG;
    ! function(ZZ) {
      ZZ[ZZ.HANDSHAKE = 0] = "HANDSHAKE", ZZ[ZZ.FRAME = 1] = "FRAME", ZZ[ZZ.CLOSE = 2] = "CLOSE", ZZ[ZZ.HELLO = 3] = "HELLO"
    }(PG || (PG = {}));
    const UG = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class kG {
      getTransfer(ZZ) {
        var fZ;
        switch (ZZ.cmd) {
          case ea.SUBSCRIBE:
          case ea.UNSUBSCRIBE:
            return;
          default:
            return null !== (fZ = ZZ.transfer) && void 0 !== fZ ? fZ : void 0
        }
      }
      constructor(ZZ, fZ) {
        var QZ;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new IZ, this.pendingCommands = new Map, this.sendCommand = ZZ => {
            var fZ;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const QZ = HG();
            null === (fZ = this.source) || void 0 === fZ || fZ.postMessage([PG.FRAME, Object.assign(Object.assign({}, ZZ), {
              nonce: QZ
            })], this.sourceOrigin, this.getTransfer(ZZ));
            return new Promise(((ZZ, fZ) => {
              this.pendingCommands.set(QZ, {
                resolve: ZZ,
                reject: fZ
              })
            }))
          }, this.commands = (QZ = this.sendCommand, {
            authorize: ZG(QZ),
            captureLog: fG(QZ),
            encourageHardwareAcceleration: QG(QZ),
            getChannel: aG(QZ),
            getChannelPermissions: pG(QZ),
            getEntitlements: sG(QZ),
            getPlatformBehaviors: yG(QZ),
            getSkus: GG(QZ),
            openExternalLink: rG(QZ),
            openInviteDialog: NG(QZ),
            setActivity: gG(QZ),
            setConfig: IG(QZ),
            setOrientationLockState: KG(QZ),
            startPurchase: vG(QZ),
            userSettingsGetLocale: uG(QZ),
            getInstanceConnectedParticipants: zG(QZ),
            authenticate: qG(QZ),
            getActivityInstanceConnectedParticipants: zG(QZ),
            getQuest: hG(QZ),
            getQuestEnrollmentStatus: oG(QZ),
            getRelationships: nG(QZ),
            getUser: JG(QZ),
            initiateImageUpload: cG(QZ),
            inviteUserEmbedded: bG(QZ),
            openShareMomentDialog: AG(QZ),
            questStartTimer: WG(QZ),
            requestProxyTicketRefresh: SG(QZ),
            shareInteraction: LG(QZ),
            shareLink: eG(QZ)
          }), this.handleMessage = ZZ => {
            if (!UG.has(ZZ.origin)) return;
            const fZ = ZZ.data;
            if (!Array.isArray(fZ)) return;
            const [QZ, aZ] = fZ;
            switch (QZ) {
              case PG.HELLO:
                return;
              case PG.CLOSE:
                return this.handleClose(aZ);
              case PG.HANDSHAKE:
                return this.handleHandshake();
              case PG.FRAME:
                return this.handleFrame(aZ);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ZZ, this.configuration = null !== fZ && void 0 !== fZ ? fZ : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Za.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const aZ = new URLSearchParams(this._getSearch()),
          sZ = aZ.get("frame_id");
        if (!sZ) throw new Error("frame_id query param is not defined");
        this.frameId = sZ;
        const GZ = aZ.get("instance_id");
        if (!GZ) throw new Error("instance_id query param is not defined");
        this.instanceId = GZ;
        const pZ = aZ.get("platform");
        if (!pZ) throw new Error("platform query param is not defined");
        if (pZ !== Za.DESKTOP && pZ !== Za.MOBILE) throw new Error(`Invalid query param "platform" of "${pZ}". Valid values are "${Za.DESKTOP}" or "${Za.MOBILE}"`);
        this.platform = pZ, this.customId = aZ.get("custom_id"), this.referrerId = aZ.get("referrer_id"), this.guildId = aZ.get("guild_id"), this.channelId = aZ.get("channel_id"), this.locationId = aZ.get("location_id"), this.mobileAppVersion = aZ.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ZZ;
          return [null !== (ZZ = window.parent.opener) && void 0 !== ZZ ? ZZ : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ZZ, fZ) {
        var QZ;
        window.removeEventListener("message", this.handleMessage);
        const aZ = HG();
        null === (QZ = this.source) || void 0 === QZ || QZ.postMessage([PG.CLOSE, {
          code: ZZ,
          message: fZ,
          nonce: aZ
        }], this.sourceOrigin)
      }
      async subscribe(ZZ, fZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 2 ? QZ - 2 : 0), sZ = 2; sZ < QZ; sZ++) aZ[sZ - 2] = arguments[sZ];
        const [GZ] = aZ, pZ = this.eventBus.listenerCount(ZZ), yZ = this.eventBus.on(ZZ, fZ);
        return Object.values(qs).includes(ZZ) && ZZ !== qs.READY && 0 === pZ && await this.sendCommand({
          cmd: ea.SUBSCRIBE,
          args: GZ,
          evt: ZZ
        }), yZ
      }
      async unsubscribe(ZZ, fZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 2 ? QZ - 2 : 0), sZ = 2; sZ < QZ; sZ++) aZ[sZ - 2] = arguments[sZ];
        const [GZ] = aZ;
        return ZZ !== qs.READY && 1 === this.eventBus.listenerCount(ZZ) && await this.sendCommand({
          cmd: ea.UNSUBSCRIBE,
          evt: ZZ,
          args: GZ
        }), this.eventBus.off(ZZ, fZ)
      }
      async ready() {
        this.isReady || await new Promise((ZZ => {
          this.eventBus.once(qs.READY, ZZ)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ZZ) {
          return -1
        }
        return -1
      }
      handshake() {
        var ZZ;
        const fZ = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          QZ = this.parseMajorMobileVersion();
        (this.platform === Za.DESKTOP || QZ >= 250) && (fZ.sdk_version = this.sdkVersion), null === (ZZ = this.source) || void 0 === ZZ || ZZ.postMessage([PG.HANDSHAKE, fZ], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(qs.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ZZ = (ZZ, fZ) => {
          this.commands.captureLog({
            level: ZZ,
            message: fZ
          })
        };
        XG.forEach((fZ => {
          ! function(ZZ, fZ, QZ) {
            const aZ = ZZ[fZ],
              sZ = ZZ;
            aZ && (ZZ[fZ] = function() {
              const ZZ = [].slice.call(arguments),
                GZ = "" + ZZ.join(" ");
              QZ(fZ, GZ), aZ.apply(sZ, ZZ)
            })
          }(console, fZ, ZZ)
        }))
      }
      handleClose(ZZ) {
        ms.parse(ZZ)
      }
      handleHandshake() {}
      handleFrame(ZZ) {
        var fZ, QZ;
        let aZ;
        try {
          aZ = xs(ZZ)
        } catch (sZ) {
          return console.error("Failed to parse", ZZ), void console.error(sZ)
        }
        if ("DISPATCH" === aZ.cmd) this.eventBus.emit(aZ.evt, aZ.data);
        else {
          if (aZ.evt === us) {
            if (null != aZ.nonce) return null === (fZ = this.pendingCommands.get(aZ.nonce)) || void 0 === fZ || fZ.reject(aZ.data), void this.pendingCommands.delete(aZ.nonce);
            this.eventBus.emit("error", new MG(aZ.data.code, aZ.data.message))
          }
          if (null == aZ.nonce) return void console.error("Missing nonce", ZZ);
          null === (QZ = this.pendingCommands.get(aZ.nonce)) || void 0 === QZ || QZ.resolve(aZ), this.pendingCommands.delete(aZ.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var VG, DG = 1e9,
      YG = !0,
      OG = "[DecimalError] ",
      FG = OG + "Invalid argument: ",
      TG = OG + "Exponent out of range: ",
      RG = Math.floor,
      mG = Math.pow,
      lG = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      xG = 1e7,
      wG = 9007199254740991,
      jG = RG(1286742750677284.5),
      BG = {};

    function Zp(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ = ZZ.constructor,
        IZ = gZ.precision;
      if (!ZZ.s || !fZ.s) return fZ.s || (fZ = new gZ(ZZ)), YG ? gp(fZ, IZ) : fZ;
      if (rZ = ZZ.d, NZ = fZ.d, pZ = ZZ.e, sZ = fZ.e, rZ = rZ.slice(), GZ = pZ - sZ) {
        for (GZ < 0 ? (aZ = rZ, GZ = -GZ, yZ = NZ.length) : (aZ = NZ, sZ = pZ, yZ = rZ.length), GZ > (yZ = (pZ = Math.ceil(IZ / 7)) > yZ ? pZ + 1 : yZ + 1) && (GZ = yZ, aZ.length = 1), aZ.reverse(); GZ--;) aZ.push(0);
        aZ.reverse()
      }
      for ((yZ = rZ.length) - (GZ = NZ.length) < 0 && (GZ = yZ, aZ = NZ, NZ = rZ, rZ = aZ), QZ = 0; GZ;) QZ = (rZ[--GZ] = rZ[GZ] + NZ[GZ] + QZ) / xG | 0, rZ[GZ] %= xG;
      for (QZ && (rZ.unshift(QZ), ++sZ), yZ = rZ.length; 0 == rZ[--yZ];) rZ.pop();
      return fZ.d = rZ, fZ.e = sZ, YG ? gp(fZ, IZ) : fZ
    }

    function fp(ZZ, fZ, QZ) {
      if (ZZ !== ~~ZZ || ZZ < fZ || ZZ > QZ) throw Error(FG + ZZ)
    }

    function Qp(ZZ) {
      var fZ, QZ, aZ, sZ = ZZ.length - 1,
        GZ = "",
        pZ = ZZ[0];
      if (sZ > 0) {
        for (GZ += pZ, fZ = 1; fZ < sZ; fZ++)(QZ = 7 - (aZ = ZZ[fZ] + "").length) && (GZ += yp(QZ)), GZ += aZ;
        (QZ = 7 - (aZ = (pZ = ZZ[fZ]) + "").length) && (GZ += yp(QZ))
      } else if (0 === pZ) return "0";
      for (; pZ % 10 === 0;) pZ /= 10;
      return GZ + pZ
    }
    BG.absoluteValue = BG.abs = function() {
      var ZZ = new this.constructor(this);
      return ZZ.s && (ZZ.s = 1), ZZ
    }, BG.comparedTo = BG.cmp = function(ZZ) {
      var fZ, QZ, aZ, sZ, GZ = this;
      if (ZZ = new GZ.constructor(ZZ), GZ.s !== ZZ.s) return GZ.s || -ZZ.s;
      if (GZ.e !== ZZ.e) return GZ.e > ZZ.e ^ GZ.s < 0 ? 1 : -1;
      for (fZ = 0, QZ = (aZ = GZ.d.length) < (sZ = ZZ.d.length) ? aZ : sZ; fZ < QZ; ++fZ)
        if (GZ.d[fZ] !== ZZ.d[fZ]) return GZ.d[fZ] > ZZ.d[fZ] ^ GZ.s < 0 ? 1 : -1;
      return aZ === sZ ? 0 : aZ > sZ ^ GZ.s < 0 ? 1 : -1
    }, BG.decimalPlaces = BG.dp = function() {
      var ZZ = this,
        fZ = ZZ.d.length - 1,
        QZ = 7 * (fZ - ZZ.e);
      if (fZ = ZZ.d[fZ])
        for (; fZ % 10 == 0; fZ /= 10) QZ--;
      return QZ < 0 ? 0 : QZ
    }, BG.dividedBy = BG.div = function(ZZ) {
      return ap(this, new this.constructor(ZZ))
    }, BG.dividedToIntegerBy = BG.idiv = function(ZZ) {
      var fZ = this.constructor;
      return gp(ap(this, new fZ(ZZ), 0, 1), fZ.precision)
    }, BG.equals = BG.eq = function(ZZ) {
      return !this.cmp(ZZ)
    }, BG.exponent = function() {
      return Gp(this)
    }, BG.greaterThan = BG.gt = function(ZZ) {
      return this.cmp(ZZ) > 0
    }, BG.greaterThanOrEqualTo = BG.gte = function(ZZ) {
      return this.cmp(ZZ) >= 0
    }, BG.isInteger = BG.isint = function() {
      return this.e > this.d.length - 2
    }, BG.isNegative = BG.isneg = function() {
      return this.s < 0
    }, BG.isPositive = BG.ispos = function() {
      return this.s > 0
    }, BG.isZero = function() {
      return 0 === this.s
    }, BG.lessThan = BG.lt = function(ZZ) {
      return this.cmp(ZZ) < 0
    }, BG.lessThanOrEqualTo = BG.lte = function(ZZ) {
      return this.cmp(ZZ) < 1
    }, BG.logarithm = BG.log = function(ZZ) {
      var fZ, QZ = this,
        aZ = QZ.constructor,
        sZ = aZ.precision,
        GZ = sZ + 5;
      if (void 0 === ZZ) ZZ = new aZ(10);
      else if ((ZZ = new aZ(ZZ)).s < 1 || ZZ.eq(VG)) throw Error(OG + "NaN");
      if (QZ.s < 1) throw Error(OG + (QZ.s ? "NaN" : "-Infinity"));
      return QZ.eq(VG) ? new aZ(0) : (YG = !1, fZ = ap(rp(QZ, GZ), rp(ZZ, GZ), GZ), YG = !0, gp(fZ, sZ))
    }, BG.minus = BG.sub = function(ZZ) {
      var fZ = this;
      return ZZ = new fZ.constructor(ZZ), fZ.s == ZZ.s ? Ip(fZ, ZZ) : Zp(fZ, (ZZ.s = -ZZ.s, ZZ))
    }, BG.modulo = BG.mod = function(ZZ) {
      var fZ, QZ = this,
        aZ = QZ.constructor,
        sZ = aZ.precision;
      if (!(ZZ = new aZ(ZZ)).s) throw Error(OG + "NaN");
      return QZ.s ? (YG = !1, fZ = ap(QZ, ZZ, 0, 1).times(ZZ), YG = !0, QZ.minus(fZ)) : gp(new aZ(QZ), sZ)
    }, BG.naturalExponential = BG.exp = function() {
      return sp(this)
    }, BG.naturalLogarithm = BG.ln = function() {
      return rp(this)
    }, BG.negated = BG.neg = function() {
      var ZZ = new this.constructor(this);
      return ZZ.s = -ZZ.s || 0, ZZ
    }, BG.plus = BG.add = function(ZZ) {
      var fZ = this;
      return ZZ = new fZ.constructor(ZZ), fZ.s == ZZ.s ? Zp(fZ, ZZ) : Ip(fZ, (ZZ.s = -ZZ.s, ZZ))
    }, BG.precision = BG.sd = function(ZZ) {
      var fZ, QZ, aZ, sZ = this;
      if (void 0 !== ZZ && ZZ !== !!ZZ && 1 !== ZZ && 0 !== ZZ) throw Error(FG + ZZ);
      if (fZ = Gp(sZ) + 1, QZ = 7 * (aZ = sZ.d.length - 1) + 1, aZ = sZ.d[aZ]) {
        for (; aZ % 10 == 0; aZ /= 10) QZ--;
        for (aZ = sZ.d[0]; aZ >= 10; aZ /= 10) QZ++
      }
      return ZZ && fZ > QZ ? fZ : QZ
    }, BG.squareRoot = BG.sqrt = function() {
      var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ = this,
        rZ = yZ.constructor;
      if (yZ.s < 1) {
        if (!yZ.s) return new rZ(0);
        throw Error(OG + "NaN")
      }
      for (ZZ = Gp(yZ), YG = !1, 0 == (sZ = Math.sqrt(+yZ)) || sZ == 1 / 0 ? (((fZ = Qp(yZ.d)).length + ZZ) % 2 == 0 && (fZ += "0"), sZ = Math.sqrt(fZ), ZZ = RG((ZZ + 1) / 2) - (ZZ < 0 || ZZ % 2), aZ = new rZ(fZ = sZ == 1 / 0 ? "5e" + ZZ : (fZ = sZ.toExponential()).slice(0, fZ.indexOf("e") + 1) + ZZ)) : aZ = new rZ(sZ.toString()), sZ = pZ = (QZ = rZ.precision) + 3;;)
        if (aZ = (GZ = aZ).plus(ap(yZ, GZ, pZ + 2)).times(.5), Qp(GZ.d).slice(0, pZ) === (fZ = Qp(aZ.d)).slice(0, pZ)) {
          if (fZ = fZ.slice(pZ - 3, pZ + 1), sZ == pZ && "4999" == fZ) {
            if (gp(GZ, QZ + 1, 0), GZ.times(GZ).eq(yZ)) {
              aZ = GZ;
              break
            }
          } else if ("9999" != fZ) break;
          pZ += 4
        } return YG = !0, gp(aZ, QZ)
    }, BG.times = BG.mul = function(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ = this,
        IZ = gZ.constructor,
        CZ = gZ.d,
        KZ = (ZZ = new IZ(ZZ)).d;
      if (!gZ.s || !ZZ.s) return new IZ(0);
      for (ZZ.s *= gZ.s, QZ = gZ.e + ZZ.e, (rZ = CZ.length) < (NZ = KZ.length) && (GZ = CZ, CZ = KZ, KZ = GZ, pZ = rZ, rZ = NZ, NZ = pZ), GZ = [], aZ = pZ = rZ + NZ; aZ--;) GZ.push(0);
      for (aZ = NZ; --aZ >= 0;) {
        for (fZ = 0, sZ = rZ + aZ; sZ > aZ;) yZ = GZ[sZ] + KZ[aZ] * CZ[sZ - aZ - 1] + fZ, GZ[sZ--] = yZ % xG | 0, fZ = yZ / xG | 0;
        GZ[sZ] = (GZ[sZ] + fZ) % xG | 0
      }
      for (; !GZ[--pZ];) GZ.pop();
      return fZ ? ++QZ : GZ.shift(), ZZ.d = GZ, ZZ.e = QZ, YG ? gp(ZZ, IZ.precision) : ZZ
    }, BG.toDecimalPlaces = BG.todp = function(ZZ, fZ) {
      var QZ = this,
        aZ = QZ.constructor;
      return QZ = new aZ(QZ), void 0 === ZZ ? QZ : (fp(ZZ, 0, DG), void 0 === fZ ? fZ = aZ.rounding : fp(fZ, 0, 8), gp(QZ, ZZ + Gp(QZ) + 1, fZ))
    }, BG.toExponential = function(ZZ, fZ) {
      var QZ, aZ = this,
        sZ = aZ.constructor;
      return void 0 === ZZ ? QZ = Cp(aZ, !0) : (fp(ZZ, 0, DG), void 0 === fZ ? fZ = sZ.rounding : fp(fZ, 0, 8), QZ = Cp(aZ = gp(new sZ(aZ), ZZ + 1, fZ), !0, ZZ + 1)), QZ
    }, BG.toFixed = function(ZZ, fZ) {
      var QZ, aZ, sZ = this,
        GZ = sZ.constructor;
      return void 0 === ZZ ? Cp(sZ) : (fp(ZZ, 0, DG), void 0 === fZ ? fZ = GZ.rounding : fp(fZ, 0, 8), QZ = Cp((aZ = gp(new GZ(sZ), ZZ + Gp(sZ) + 1, fZ)).abs(), !1, ZZ + Gp(aZ) + 1), sZ.isneg() && !sZ.isZero() ? "-" + QZ : QZ)
    }, BG.toInteger = BG.toint = function() {
      var ZZ = this,
        fZ = ZZ.constructor;
      return gp(new fZ(ZZ), Gp(ZZ) + 1, fZ.rounding)
    }, BG.toNumber = function() {
      return +this
    }, BG.toPower = BG.pow = function(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ = this,
        rZ = yZ.constructor,
        NZ = +(ZZ = new rZ(ZZ));
      if (!ZZ.s) return new rZ(VG);
      if (!(yZ = new rZ(yZ)).s) {
        if (ZZ.s < 1) throw Error(OG + "Infinity");
        return yZ
      }
      if (yZ.eq(VG)) return yZ;
      if (aZ = rZ.precision, ZZ.eq(VG)) return gp(yZ, aZ);
      if (pZ = (fZ = ZZ.e) >= (QZ = ZZ.d.length - 1), GZ = yZ.s, pZ) {
        if ((QZ = NZ < 0 ? -NZ : NZ) <= wG) {
          for (sZ = new rZ(VG), fZ = Math.ceil(aZ / 7 + 4), YG = !1; QZ % 2 && Kp((sZ = sZ.times(yZ)).d, fZ), 0 !== (QZ = RG(QZ / 2));) Kp((yZ = yZ.times(yZ)).d, fZ);
          return YG = !0, ZZ.s < 0 ? new rZ(VG).div(sZ) : gp(sZ, aZ)
        }
      } else if (GZ < 0) throw Error(OG + "NaN");
      return GZ = GZ < 0 && 1 & ZZ.d[Math.max(fZ, QZ)] ? -1 : 1, yZ.s = 1, YG = !1, sZ = ZZ.times(rp(yZ, aZ + 12)), YG = !0, (sZ = sp(sZ)).s = GZ, sZ
    }, BG.toPrecision = function(ZZ, fZ) {
      var QZ, aZ, sZ = this,
        GZ = sZ.constructor;
      return void 0 === ZZ ? aZ = Cp(sZ, (QZ = Gp(sZ)) <= GZ.toExpNeg || QZ >= GZ.toExpPos) : (fp(ZZ, 1, DG), void 0 === fZ ? fZ = GZ.rounding : fp(fZ, 0, 8), aZ = Cp(sZ = gp(new GZ(sZ), ZZ, fZ), ZZ <= (QZ = Gp(sZ)) || QZ <= GZ.toExpNeg, ZZ)), aZ
    }, BG.toSignificantDigits = BG.tosd = function(ZZ, fZ) {
      var QZ = this.constructor;
      return void 0 === ZZ ? (ZZ = QZ.precision, fZ = QZ.rounding) : (fp(ZZ, 1, DG), void 0 === fZ ? fZ = QZ.rounding : fp(fZ, 0, 8)), gp(new QZ(this), ZZ, fZ)
    }, BG.toString = BG.valueOf = BG.val = BG.toJSON = BG[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ZZ = this,
        fZ = Gp(ZZ),
        QZ = ZZ.constructor;
      return Cp(ZZ, fZ <= QZ.toExpNeg || fZ >= QZ.toExpPos)
    };
    var ap = function() {
      function ZZ(ZZ, fZ) {
        var QZ, aZ = 0,
          sZ = ZZ.length;
        for (ZZ = ZZ.slice(); sZ--;) QZ = ZZ[sZ] * fZ + aZ, ZZ[sZ] = QZ % xG | 0, aZ = QZ / xG | 0;
        return aZ && ZZ.unshift(aZ), ZZ
      }

      function fZ(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        if (QZ != aZ) GZ = QZ > aZ ? 1 : -1;
        else
          for (sZ = GZ = 0; sZ < QZ; sZ++)
            if (ZZ[sZ] != fZ[sZ]) {
              GZ = ZZ[sZ] > fZ[sZ] ? 1 : -1;
              break
            } return GZ
      }

      function QZ(ZZ, fZ, QZ) {
        for (var aZ = 0; QZ--;) ZZ[QZ] -= aZ, aZ = ZZ[QZ] < fZ[QZ] ? 1 : 0, ZZ[QZ] = aZ * xG + ZZ[QZ] - fZ[QZ];
        for (; !ZZ[0] && ZZ.length > 1;) ZZ.shift()
      }
      return function(aZ, sZ, GZ, pZ) {
        var yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ = aZ.constructor,
          SZ = aZ.s == sZ.s ? 1 : -1,
          LZ = aZ.d,
          eZ = sZ.d;
        if (!aZ.s) return new WZ(aZ);
        if (!sZ.s) throw Error(OG + "Division by zero");
        for (rZ = aZ.e - sZ.e, bZ = eZ.length, JZ = LZ.length, vZ = (KZ = new WZ(SZ)).d = [], NZ = 0; eZ[NZ] == (LZ[NZ] || 0);) ++NZ;
        if (eZ[NZ] > (LZ[NZ] || 0) && --rZ, (hZ = null == GZ ? GZ = WZ.precision : pZ ? GZ + (Gp(aZ) - Gp(sZ)) + 1 : GZ) < 0) return new WZ(0);
        if (hZ = hZ / 7 + 2 | 0, NZ = 0, 1 == bZ)
          for (gZ = 0, eZ = eZ[0], hZ++;
            (NZ < JZ || gZ) && hZ--; NZ++) oZ = gZ * xG + (LZ[NZ] || 0), vZ[NZ] = oZ / eZ | 0, gZ = oZ % eZ | 0;
        else {
          for ((gZ = xG / (eZ[0] + 1) | 0) > 1 && (eZ = ZZ(eZ, gZ), LZ = ZZ(LZ, gZ), bZ = eZ.length, JZ = LZ.length), nZ = bZ, qZ = (uZ = LZ.slice(0, bZ)).length; qZ < bZ;) uZ[qZ++] = 0;
          (AZ = eZ.slice()).unshift(0), cZ = eZ[0], eZ[1] >= xG / 2 && ++cZ;
          do {
            gZ = 0, (yZ = fZ(eZ, uZ, bZ, qZ)) < 0 ? (zZ = uZ[0], bZ != qZ && (zZ = zZ * xG + (uZ[1] || 0)), (gZ = zZ / cZ | 0) > 1 ? (gZ >= xG && (gZ = xG - 1), 1 == (yZ = fZ(IZ = ZZ(eZ, gZ), uZ, CZ = IZ.length, qZ = uZ.length)) && (gZ--, QZ(IZ, bZ < CZ ? AZ : eZ, CZ))) : (0 == gZ && (yZ = gZ = 1), IZ = eZ.slice()), (CZ = IZ.length) < qZ && IZ.unshift(0), QZ(uZ, IZ, qZ), -1 == yZ && (yZ = fZ(eZ, uZ, bZ, qZ = uZ.length)) < 1 && (gZ++, QZ(uZ, bZ < qZ ? AZ : eZ, qZ)), qZ = uZ.length) : 0 === yZ && (gZ++, uZ = [0]), vZ[NZ++] = gZ, yZ && uZ[0] ? uZ[qZ++] = LZ[nZ] || 0 : (uZ = [LZ[nZ]], qZ = 1)
          } while ((nZ++ < JZ || void 0 !== uZ[0]) && hZ--)
        }
        return vZ[0] || vZ.shift(), KZ.e = rZ, gp(KZ, pZ ? GZ + Gp(KZ) + 1 : GZ)
      }
    }();

    function sp(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ, yZ = 0,
        rZ = 0,
        NZ = ZZ.constructor,
        gZ = NZ.precision;
      if (Gp(ZZ) > 16) throw Error(TG + Gp(ZZ));
      if (!ZZ.s) return new NZ(VG);
      for (null == fZ ? (YG = !1, pZ = gZ) : pZ = fZ, GZ = new NZ(.03125); ZZ.abs().gte(.1);) ZZ = ZZ.times(GZ), rZ += 5;
      for (pZ += Math.log(mG(2, rZ)) / Math.LN10 * 2 + 5 | 0, QZ = aZ = sZ = new NZ(VG), NZ.precision = pZ;;) {
        if (aZ = gp(aZ.times(ZZ), pZ), QZ = QZ.times(++yZ), Qp((GZ = sZ.plus(ap(aZ, QZ, pZ))).d).slice(0, pZ) === Qp(sZ.d).slice(0, pZ)) {
          for (; rZ--;) sZ = gp(sZ.times(sZ), pZ);
          return NZ.precision = gZ, null == fZ ? (YG = !0, gp(sZ, gZ)) : sZ
        }
        sZ = GZ
      }
    }

    function Gp(ZZ) {
      for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
      return fZ
    }

    function pp(ZZ, fZ, QZ) {
      if (fZ > ZZ.LN10.sd()) throw YG = !0, QZ && (ZZ.precision = QZ), Error(OG + "LN10 precision limit exceeded");
      return gp(new ZZ(ZZ.LN10), fZ)
    }

    function yp(ZZ) {
      for (var fZ = ""; ZZ--;) fZ += "0";
      return fZ
    }

    function rp(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ = 1,
        CZ = ZZ,
        KZ = CZ.d,
        vZ = CZ.constructor,
        uZ = vZ.precision;
      if (CZ.s < 1) throw Error(OG + (CZ.s ? "NaN" : "-Infinity"));
      if (CZ.eq(VG)) return new vZ(0);
      if (null == fZ ? (YG = !1, NZ = uZ) : NZ = fZ, CZ.eq(10)) return null == fZ && (YG = !0), pp(vZ, NZ);
      if (NZ += 10, vZ.precision = NZ, aZ = (QZ = Qp(KZ)).charAt(0), GZ = Gp(CZ), !(Math.abs(GZ) < 15e14)) return rZ = pp(vZ, NZ + 2, uZ).times(GZ + ""), CZ = rp(new vZ(aZ + "." + QZ.slice(1)), NZ - 10).plus(rZ), vZ.precision = uZ, null == fZ ? (YG = !0, gp(CZ, uZ)) : CZ;
      for (; aZ < 7 && 1 != aZ || 1 == aZ && QZ.charAt(1) > 3;) aZ = (QZ = Qp((CZ = CZ.times(ZZ)).d)).charAt(0), IZ++;
      for (GZ = Gp(CZ), aZ > 1 ? (CZ = new vZ("0." + QZ), GZ++) : CZ = new vZ(aZ + "." + QZ.slice(1)), yZ = pZ = CZ = ap(CZ.minus(VG), CZ.plus(VG), NZ), gZ = gp(CZ.times(CZ), NZ), sZ = 3;;) {
        if (pZ = gp(pZ.times(gZ), NZ), Qp((rZ = yZ.plus(ap(pZ, new vZ(sZ), NZ))).d).slice(0, NZ) === Qp(yZ.d).slice(0, NZ)) return yZ = yZ.times(2), 0 !== GZ && (yZ = yZ.plus(pp(vZ, NZ + 2, uZ).times(GZ + ""))), yZ = ap(yZ, new vZ(IZ), NZ), vZ.precision = uZ, null == fZ ? (YG = !0, gp(yZ, uZ)) : yZ;
        yZ = rZ, sZ += 2
      }
    }

    function Np(ZZ, fZ) {
      var QZ, aZ, sZ;
      for ((QZ = fZ.indexOf(".")) > -1 && (fZ = fZ.replace(".", "")), (aZ = fZ.search(/e/i)) > 0 ? (QZ < 0 && (QZ = aZ), QZ += +fZ.slice(aZ + 1), fZ = fZ.substring(0, aZ)) : QZ < 0 && (QZ = fZ.length), aZ = 0; 48 === fZ.charCodeAt(aZ);) ++aZ;
      for (sZ = fZ.length; 48 === fZ.charCodeAt(sZ - 1);) --sZ;
      if (fZ = fZ.slice(aZ, sZ)) {
        if (sZ -= aZ, QZ = QZ - aZ - 1, ZZ.e = RG(QZ / 7), ZZ.d = [], aZ = (QZ + 1) % 7, QZ < 0 && (aZ += 7), aZ < sZ) {
          for (aZ && ZZ.d.push(+fZ.slice(0, aZ)), sZ -= 7; aZ < sZ;) ZZ.d.push(+fZ.slice(aZ, aZ += 7));
          aZ = 7 - (fZ = fZ.slice(aZ)).length
        } else aZ -= sZ;
        for (; aZ--;) fZ += "0";
        if (ZZ.d.push(+fZ), YG && (ZZ.e > jG || ZZ.e < -jG)) throw Error(TG + QZ)
      } else ZZ.s = 0, ZZ.e = 0, ZZ.d = [0];
      return ZZ
    }

    function gp(ZZ, fZ, QZ) {
      var aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ = ZZ.d;
      for (pZ = 1, GZ = IZ[0]; GZ >= 10; GZ /= 10) pZ++;
      if ((aZ = fZ - pZ) < 0) aZ += 7, sZ = fZ, NZ = IZ[gZ = 0];
      else {
        if ((gZ = Math.ceil((aZ + 1) / 7)) >= (GZ = IZ.length)) return ZZ;
        for (NZ = GZ = IZ[gZ], pZ = 1; GZ >= 10; GZ /= 10) pZ++;
        sZ = (aZ %= 7) - 7 + pZ
      }
      if (void 0 !== QZ && (yZ = NZ / (GZ = mG(10, pZ - sZ - 1)) % 10 | 0, rZ = fZ < 0 || void 0 !== IZ[gZ + 1] || NZ % GZ, rZ = QZ < 4 ? (yZ || rZ) && (0 == QZ || QZ == (ZZ.s < 0 ? 3 : 2)) : yZ > 5 || 5 == yZ && (4 == QZ || rZ || 6 == QZ && (aZ > 0 ? sZ > 0 ? NZ / mG(10, pZ - sZ) : 0 : IZ[gZ - 1]) % 10 & 1 || QZ == (ZZ.s < 0 ? 8 : 7))), fZ < 1 || !IZ[0]) return rZ ? (GZ = Gp(ZZ), IZ.length = 1, fZ = fZ - GZ - 1, IZ[0] = mG(10, (7 - fZ % 7) % 7), ZZ.e = RG(-fZ / 7) || 0) : (IZ.length = 1, IZ[0] = ZZ.e = ZZ.s = 0), ZZ;
      if (0 == aZ ? (IZ.length = gZ, GZ = 1, gZ--) : (IZ.length = gZ + 1, GZ = mG(10, 7 - aZ), IZ[gZ] = sZ > 0 ? (NZ / mG(10, pZ - sZ) % mG(10, sZ) | 0) * GZ : 0), rZ)
        for (;;) {
          if (0 == gZ) {
            (IZ[0] += GZ) == xG && (IZ[0] = 1, ++ZZ.e);
            break
          }
          if (IZ[gZ] += GZ, IZ[gZ] != xG) break;
          IZ[gZ--] = 0, GZ = 1
        }
      for (aZ = IZ.length; 0 === IZ[--aZ];) IZ.pop();
      if (YG && (ZZ.e > jG || ZZ.e < -jG)) throw Error(TG + Gp(ZZ));
      return ZZ
    }

    function Ip(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ = ZZ.constructor,
        KZ = CZ.precision;
      if (!ZZ.s || !fZ.s) return fZ.s ? fZ.s = -fZ.s : fZ = new CZ(ZZ), YG ? gp(fZ, KZ) : fZ;
      if (rZ = ZZ.d, IZ = fZ.d, aZ = fZ.e, NZ = ZZ.e, rZ = rZ.slice(), pZ = NZ - aZ) {
        for ((gZ = pZ < 0) ? (QZ = rZ, pZ = -pZ, yZ = IZ.length) : (QZ = IZ, aZ = NZ, yZ = rZ.length), pZ > (sZ = Math.max(Math.ceil(KZ / 7), yZ) + 2) && (pZ = sZ, QZ.length = 1), QZ.reverse(), sZ = pZ; sZ--;) QZ.push(0);
        QZ.reverse()
      } else {
        for ((gZ = (sZ = rZ.length) < (yZ = IZ.length)) && (yZ = sZ), sZ = 0; sZ < yZ; sZ++)
          if (rZ[sZ] != IZ[sZ]) {
            gZ = rZ[sZ] < IZ[sZ];
            break
          } pZ = 0
      }
      for (gZ && (QZ = rZ, rZ = IZ, IZ = QZ, fZ.s = -fZ.s), yZ = rZ.length, sZ = IZ.length - yZ; sZ > 0; --sZ) rZ[yZ++] = 0;
      for (sZ = IZ.length; sZ > pZ;) {
        if (rZ[--sZ] < IZ[sZ]) {
          for (GZ = sZ; GZ && 0 === rZ[--GZ];) rZ[GZ] = xG - 1;
          --rZ[GZ], rZ[sZ] += xG
        }
        rZ[sZ] -= IZ[sZ]
      }
      for (; 0 === rZ[--yZ];) rZ.pop();
      for (; 0 === rZ[0]; rZ.shift()) --aZ;
      return rZ[0] ? (fZ.d = rZ, fZ.e = aZ, YG ? gp(fZ, KZ) : fZ) : new CZ(0)
    }

    function Cp(ZZ, fZ, QZ) {
      var aZ, sZ = Gp(ZZ),
        GZ = Qp(ZZ.d),
        pZ = GZ.length;
      return fZ ? (QZ && (aZ = QZ - pZ) > 0 ? GZ = GZ.charAt(0) + "." + GZ.slice(1) + yp(aZ) : pZ > 1 && (GZ = GZ.charAt(0) + "." + GZ.slice(1)), GZ = GZ + (sZ < 0 ? "e" : "e+") + sZ) : sZ < 0 ? (GZ = "0." + yp(-sZ - 1) + GZ, QZ && (aZ = QZ - pZ) > 0 && (GZ += yp(aZ))) : sZ >= pZ ? (GZ += yp(sZ + 1 - pZ), QZ && (aZ = QZ - sZ - 1) > 0 && (GZ = GZ + "." + yp(aZ))) : ((aZ = sZ + 1) < pZ && (GZ = GZ.slice(0, aZ) + "." + GZ.slice(aZ)), QZ && (aZ = QZ - pZ) > 0 && (sZ + 1 === pZ && (GZ += "."), GZ += yp(aZ))), ZZ.s < 0 ? "-" + GZ : GZ
    }

    function Kp(ZZ, fZ) {
      if (ZZ.length > fZ) return ZZ.length = fZ, !0
    }

    function vp(ZZ) {
      if (!ZZ || "object" !== typeof ZZ) throw Error(OG + "Object expected");
      var fZ, QZ, aZ, sZ = ["precision", 1, DG, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (fZ = 0; fZ < sZ.length; fZ += 3)
        if (void 0 !== (aZ = ZZ[QZ = sZ[fZ]])) {
          if (!(RG(aZ) === aZ && aZ >= sZ[fZ + 1] && aZ <= sZ[fZ + 2])) throw Error(FG + QZ + ": " + aZ);
          this[QZ] = aZ
        } if (void 0 !== (aZ = ZZ[QZ = "LN10"])) {
        if (aZ != Math.LN10) throw Error(FG + QZ + ": " + aZ);
        this[QZ] = new this(aZ)
      }
      return this
    }
    var qp = function ZZ(fZ) {
      var QZ, aZ, sZ;

      function GZ(ZZ) {
        var fZ = this;
        if (!(fZ instanceof GZ)) return new GZ(ZZ);
        if (fZ.constructor = GZ, ZZ instanceof GZ) return fZ.s = ZZ.s, fZ.e = ZZ.e, void(fZ.d = (ZZ = ZZ.d) ? ZZ.slice() : ZZ);
        if ("number" === typeof ZZ) {
          if (0 * ZZ !== 0) throw Error(FG + ZZ);
          if (ZZ > 0) fZ.s = 1;
          else {
            if (!(ZZ < 0)) return fZ.s = 0, fZ.e = 0, void(fZ.d = [0]);
            ZZ = -ZZ, fZ.s = -1
          }
          return ZZ === ~~ZZ && ZZ < 1e7 ? (fZ.e = 0, void(fZ.d = [ZZ])) : Np(fZ, ZZ.toString())
        }
        if ("string" !== typeof ZZ) throw Error(FG + ZZ);
        if (45 === ZZ.charCodeAt(0) ? (ZZ = ZZ.slice(1), fZ.s = -1) : fZ.s = 1, !lG.test(ZZ)) throw Error(FG + ZZ);
        Np(fZ, ZZ)
      }
      if (GZ.prototype = BG, GZ.ROUND_UP = 0, GZ.ROUND_DOWN = 1, GZ.ROUND_CEIL = 2, GZ.ROUND_FLOOR = 3, GZ.ROUND_HALF_UP = 4, GZ.ROUND_HALF_DOWN = 5, GZ.ROUND_HALF_EVEN = 6, GZ.ROUND_HALF_CEIL = 7, GZ.ROUND_HALF_FLOOR = 8, GZ.clone = ZZ, GZ.config = GZ.set = vp, void 0 === fZ && (fZ = {}), fZ)
        for (sZ = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], QZ = 0; QZ < sZ.length;) fZ.hasOwnProperty(aZ = sZ[QZ++]) || (fZ[aZ] = this[aZ]);
      return GZ.config(fZ), GZ
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    VG = new qp(1);
    var zp, hp = qp;
    ! function(ZZ) {
      ZZ.AED = "aed", ZZ.AFN = "afn", ZZ.ALL = "all", ZZ.AMD = "amd", ZZ.ANG = "ang", ZZ.AOA = "aoa", ZZ.ARS = "ars", ZZ.AUD = "aud", ZZ.AWG = "awg", ZZ.AZN = "azn", ZZ.BAM = "bam", ZZ.BBD = "bbd", ZZ.BDT = "bdt", ZZ.BGN = "bgn", ZZ.BHD = "bhd", ZZ.BIF = "bif", ZZ.BMD = "bmd", ZZ.BND = "bnd", ZZ.BOB = "bob", ZZ.BOV = "bov", ZZ.BRL = "brl", ZZ.BSD = "bsd", ZZ.BTN = "btn", ZZ.BWP = "bwp", ZZ.BYN = "byn", ZZ.BYR = "byr", ZZ.BZD = "bzd", ZZ.CAD = "cad", ZZ.CDF = "cdf", ZZ.CHE = "che", ZZ.CHF = "chf", ZZ.CHW = "chw", ZZ.CLF = "clf", ZZ.CLP = "clp", ZZ.CNY = "cny", ZZ.COP = "cop", ZZ.COU = "cou", ZZ.CRC = "crc", ZZ.CUC = "cuc", ZZ.CUP = "cup", ZZ.CVE = "cve", ZZ.CZK = "czk", ZZ.DJF = "djf", ZZ.DKK = "dkk", ZZ.DOP = "dop", ZZ.DZD = "dzd", ZZ.EGP = "egp", ZZ.ERN = "ern", ZZ.ETB = "etb", ZZ.EUR = "eur", ZZ.FJD = "fjd", ZZ.FKP = "fkp", ZZ.GBP = "gbp", ZZ.GEL = "gel", ZZ.GHS = "ghs", ZZ.GIP = "gip", ZZ.GMD = "gmd", ZZ.GNF = "gnf", ZZ.GTQ = "gtq", ZZ.GYD = "gyd", ZZ.HKD = "hkd", ZZ.HNL = "hnl", ZZ.HRK = "hrk", ZZ.HTG = "htg", ZZ.HUF = "huf", ZZ.IDR = "idr", ZZ.ILS = "ils", ZZ.INR = "inr", ZZ.IQD = "iqd", ZZ.IRR = "irr", ZZ.ISK = "isk", ZZ.JMD = "jmd", ZZ.JOD = "jod", ZZ.JPY = "jpy", ZZ.KES = "kes", ZZ.KGS = "kgs", ZZ.KHR = "khr", ZZ.KMF = "kmf", ZZ.KPW = "kpw", ZZ.KRW = "krw", ZZ.KWD = "kwd", ZZ.KYD = "kyd", ZZ.KZT = "kzt", ZZ.LAK = "lak", ZZ.LBP = "lbp", ZZ.LKR = "lkr", ZZ.LRD = "lrd", ZZ.LSL = "lsl", ZZ.LTL = "ltl", ZZ.LVL = "lvl", ZZ.LYD = "lyd", ZZ.MAD = "mad", ZZ.MDL = "mdl", ZZ.MGA = "mga", ZZ.MKD = "mkd", ZZ.MMK = "mmk", ZZ.MNT = "mnt", ZZ.MOP = "mop", ZZ.MRO = "mro", ZZ.MUR = "mur", ZZ.MVR = "mvr", ZZ.MWK = "mwk", ZZ.MXN = "mxn", ZZ.MXV = "mxv", ZZ.MYR = "myr", ZZ.MZN = "mzn", ZZ.NAD = "nad", ZZ.NGN = "ngn", ZZ.NIO = "nio", ZZ.NOK = "nok", ZZ.NPR = "npr", ZZ.NZD = "nzd", ZZ.OMR = "omr", ZZ.PAB = "pab", ZZ.PEN = "pen", ZZ.PGK = "pgk", ZZ.PHP = "php", ZZ.PKR = "pkr", ZZ.PLN = "pln", ZZ.PYG = "pyg", ZZ.QAR = "qar", ZZ.RON = "ron", ZZ.RSD = "rsd", ZZ.RUB = "rub", ZZ.RWF = "rwf", ZZ.SAR = "sar", ZZ.SBD = "sbd", ZZ.SCR = "scr", ZZ.SDG = "sdg", ZZ.SEK = "sek", ZZ.SGD = "sgd", ZZ.SHP = "shp", ZZ.SLL = "sll", ZZ.SOS = "sos", ZZ.SRD = "srd", ZZ.SSP = "ssp", ZZ.STD = "std", ZZ.SVC = "svc", ZZ.SYP = "syp", ZZ.SZL = "szl", ZZ.THB = "thb", ZZ.TJS = "tjs", ZZ.TMT = "tmt", ZZ.TND = "tnd", ZZ.TOP = "top", ZZ.TRY = "try", ZZ.TTD = "ttd", ZZ.TWD = "twd", ZZ.TZS = "tzs", ZZ.UAH = "uah", ZZ.UGX = "ugx", ZZ.USD = "usd", ZZ.USN = "usn", ZZ.USS = "uss", ZZ.UYI = "uyi", ZZ.UYU = "uyu", ZZ.UZS = "uzs", ZZ.VEF = "vef", ZZ.VND = "vnd", ZZ.VUV = "vuv", ZZ.WST = "wst", ZZ.XAF = "xaf", ZZ.XAG = "xag", ZZ.XAU = "xau", ZZ.XBA = "xba", ZZ.XBB = "xbb", ZZ.XBC = "xbc", ZZ.XBD = "xbd", ZZ.XCD = "xcd", ZZ.XDR = "xdr", ZZ.XFU = "xfu", ZZ.XOF = "xof", ZZ.XPD = "xpd", ZZ.XPF = "xpf", ZZ.XPT = "xpt", ZZ.XSU = "xsu", ZZ.XTS = "xts", ZZ.XUA = "xua", ZZ.YER = "yer", ZZ.ZAR = "zar", ZZ.ZMW = "zmw", ZZ.ZWL = "zwl"
    }(zp || (zp = {}));
    const op = {
      [zp.AED]: 2,
      [zp.AFN]: 2,
      [zp.ALL]: 2,
      [zp.AMD]: 2,
      [zp.ANG]: 2,
      [zp.AOA]: 2,
      [zp.ARS]: 2,
      [zp.AUD]: 2,
      [zp.AWG]: 2,
      [zp.AZN]: 2,
      [zp.BAM]: 2,
      [zp.BBD]: 2,
      [zp.BDT]: 2,
      [zp.BGN]: 2,
      [zp.BHD]: 3,
      [zp.BIF]: 0,
      [zp.BMD]: 2,
      [zp.BND]: 2,
      [zp.BOB]: 2,
      [zp.BOV]: 2,
      [zp.BRL]: 2,
      [zp.BSD]: 2,
      [zp.BTN]: 2,
      [zp.BWP]: 2,
      [zp.BYR]: 0,
      [zp.BYN]: 2,
      [zp.BZD]: 2,
      [zp.CAD]: 2,
      [zp.CDF]: 2,
      [zp.CHE]: 2,
      [zp.CHF]: 2,
      [zp.CHW]: 2,
      [zp.CLF]: 0,
      [zp.CLP]: 0,
      [zp.CNY]: 2,
      [zp.COP]: 2,
      [zp.COU]: 2,
      [zp.CRC]: 2,
      [zp.CUC]: 2,
      [zp.CUP]: 2,
      [zp.CVE]: 2,
      [zp.CZK]: 2,
      [zp.DJF]: 0,
      [zp.DKK]: 2,
      [zp.DOP]: 2,
      [zp.DZD]: 2,
      [zp.EGP]: 2,
      [zp.ERN]: 2,
      [zp.ETB]: 2,
      [zp.EUR]: 2,
      [zp.FJD]: 2,
      [zp.FKP]: 2,
      [zp.GBP]: 2,
      [zp.GEL]: 2,
      [zp.GHS]: 2,
      [zp.GIP]: 2,
      [zp.GMD]: 2,
      [zp.GNF]: 0,
      [zp.GTQ]: 2,
      [zp.GYD]: 2,
      [zp.HKD]: 2,
      [zp.HNL]: 2,
      [zp.HRK]: 2,
      [zp.HTG]: 2,
      [zp.HUF]: 2,
      [zp.IDR]: 2,
      [zp.ILS]: 2,
      [zp.INR]: 2,
      [zp.IQD]: 3,
      [zp.IRR]: 2,
      [zp.ISK]: 0,
      [zp.JMD]: 2,
      [zp.JOD]: 3,
      [zp.JPY]: 0,
      [zp.KES]: 2,
      [zp.KGS]: 2,
      [zp.KHR]: 2,
      [zp.KMF]: 0,
      [zp.KPW]: 2,
      [zp.KRW]: 0,
      [zp.KWD]: 3,
      [zp.KYD]: 2,
      [zp.KZT]: 2,
      [zp.LAK]: 2,
      [zp.LBP]: 2,
      [zp.LKR]: 2,
      [zp.LRD]: 2,
      [zp.LSL]: 2,
      [zp.LTL]: 2,
      [zp.LVL]: 2,
      [zp.LYD]: 3,
      [zp.MAD]: 2,
      [zp.MDL]: 2,
      [zp.MGA]: 2,
      [zp.MKD]: 2,
      [zp.MMK]: 2,
      [zp.MNT]: 2,
      [zp.MOP]: 2,
      [zp.MRO]: 2,
      [zp.MUR]: 2,
      [zp.MVR]: 2,
      [zp.MWK]: 2,
      [zp.MXN]: 2,
      [zp.MXV]: 2,
      [zp.MYR]: 2,
      [zp.MZN]: 2,
      [zp.NAD]: 2,
      [zp.NGN]: 2,
      [zp.NIO]: 2,
      [zp.NOK]: 2,
      [zp.NPR]: 2,
      [zp.NZD]: 2,
      [zp.OMR]: 3,
      [zp.PAB]: 2,
      [zp.PEN]: 2,
      [zp.PGK]: 2,
      [zp.PHP]: 2,
      [zp.PKR]: 2,
      [zp.PLN]: 2,
      [zp.PYG]: 0,
      [zp.QAR]: 2,
      [zp.RON]: 2,
      [zp.RSD]: 2,
      [zp.RUB]: 2,
      [zp.RWF]: 0,
      [zp.SAR]: 2,
      [zp.SBD]: 2,
      [zp.SCR]: 2,
      [zp.SDG]: 2,
      [zp.SEK]: 2,
      [zp.SGD]: 2,
      [zp.SHP]: 2,
      [zp.SLL]: 2,
      [zp.SOS]: 2,
      [zp.SRD]: 2,
      [zp.SSP]: 2,
      [zp.STD]: 2,
      [zp.SVC]: 2,
      [zp.SYP]: 2,
      [zp.SZL]: 2,
      [zp.THB]: 2,
      [zp.TJS]: 2,
      [zp.TMT]: 2,
      [zp.TND]: 3,
      [zp.TOP]: 2,
      [zp.TRY]: 2,
      [zp.TTD]: 2,
      [zp.TWD]: 2,
      [zp.TZS]: 2,
      [zp.UAH]: 2,
      [zp.UGX]: 0,
      [zp.USD]: 2,
      [zp.USN]: 2,
      [zp.USS]: 2,
      [zp.UYI]: 0,
      [zp.UYU]: 2,
      [zp.UZS]: 2,
      [zp.VEF]: 2,
      [zp.VND]: 0,
      [zp.VUV]: 0,
      [zp.WST]: 2,
      [zp.XAF]: 0,
      [zp.XAG]: 0,
      [zp.XAU]: 0,
      [zp.XBA]: 0,
      [zp.XBB]: 0,
      [zp.XBC]: 0,
      [zp.XBD]: 0,
      [zp.XCD]: 2,
      [zp.XDR]: 0,
      [zp.XFU]: 0,
      [zp.XOF]: 0,
      [zp.XPD]: 0,
      [zp.XPF]: 0,
      [zp.XPT]: 0,
      [zp.XSU]: 0,
      [zp.XTS]: 0,
      [zp.XUA]: 0,
      [zp.YER]: 2,
      [zp.ZAR]: 2,
      [zp.ZMW]: 2,
      [zp.ZWL]: 2
    };
    var np, Jp = {
        formatPrice: function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: QZ,
            currency: aZ
          } = ZZ;
          return Intl.NumberFormat(fZ, {
            style: "currency",
            currency: aZ
          }).format(function(ZZ, fZ) {
            const QZ = op[fZ];
            if (null == QZ) return console.warn(`Unexpected currency ${fZ}`), ZZ;
            return new hp(ZZ).dividedBy(10 ** QZ).toNumber()
          }(QZ, aZ))
        }
      },
      cp = {
        exports: {}
      };
    np || (np = 1, function(ZZ, fZ) {
      var QZ = "__lodash_hash_undefined__",
        aZ = 9007199254740991,
        GZ = "[object Arguments]",
        pZ = "[object Array]",
        yZ = "[object Boolean]",
        rZ = "[object Date]",
        NZ = "[object Error]",
        gZ = "[object Function]",
        IZ = "[object Map]",
        CZ = "[object Number]",
        KZ = "[object Object]",
        vZ = "[object Promise]",
        uZ = "[object RegExp]",
        qZ = "[object Set]",
        zZ = "[object String]",
        hZ = "[object Symbol]",
        oZ = "[object WeakMap]",
        nZ = "[object ArrayBuffer]",
        JZ = "[object DataView]",
        cZ = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        bZ = /^\w*$/,
        AZ = /^\./,
        WZ = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        SZ = /\\(\\)?/g,
        LZ = /^\[object .+?Constructor\]$/,
        eZ = /^(?:0|[1-9]\d*)$/,
        MZ = {};
      MZ["[object Float32Array]"] = MZ["[object Float64Array]"] = MZ["[object Int8Array]"] = MZ["[object Int16Array]"] = MZ["[object Int32Array]"] = MZ["[object Uint8Array]"] = MZ["[object Uint8ClampedArray]"] = MZ["[object Uint16Array]"] = MZ["[object Uint32Array]"] = !0, MZ[GZ] = MZ[pZ] = MZ[nZ] = MZ[yZ] = MZ[JZ] = MZ[rZ] = MZ[NZ] = MZ[gZ] = MZ[IZ] = MZ[CZ] = MZ[KZ] = MZ[uZ] = MZ[qZ] = MZ[zZ] = MZ[oZ] = !1;
      var XZ = "object" == typeof sZ && sZ && sZ.Object === Object && sZ,
        dZ = "object" == typeof self && self && self.Object === Object && self,
        EZ = XZ || dZ || Function("return this")(),
        tZ = fZ && !fZ.nodeType && fZ,
        iZ = tZ && ZZ && !ZZ.nodeType && ZZ,
        HZ = iZ && iZ.exports === tZ && XZ.process,
        PZ = function() {
          try {
            return HZ && HZ.binding("util")
          } catch (ZZ) {}
        }(),
        UZ = PZ && PZ.isTypedArray;

      function kZ(ZZ, fZ) {
        for (var QZ = -1, aZ = ZZ ? ZZ.length : 0; ++QZ < aZ && !1 !== fZ(ZZ[QZ], QZ, ZZ););
        return ZZ
      }

      function VZ(ZZ, fZ) {
        for (var QZ = -1, aZ = ZZ ? ZZ.length : 0; ++QZ < aZ;)
          if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
        return !1
      }

      function DZ(ZZ) {
        var fZ = !1;
        if (null != ZZ && "function" != typeof ZZ.toString) try {
          fZ = !!(ZZ + "")
        } catch (QZ) {}
        return fZ
      }

      function YZ(ZZ) {
        var fZ = -1,
          QZ = Array(ZZ.size);
        return ZZ.forEach((function(ZZ, aZ) {
          QZ[++fZ] = [aZ, ZZ]
        })), QZ
      }

      function OZ(ZZ, fZ) {
        return function(QZ) {
          return ZZ(fZ(QZ))
        }
      }

      function FZ(ZZ) {
        var fZ = -1,
          QZ = Array(ZZ.size);
        return ZZ.forEach((function(ZZ) {
          QZ[++fZ] = ZZ
        })), QZ
      }
      var TZ = Array.prototype,
        RZ = Function.prototype,
        mZ = Object.prototype,
        lZ = EZ["__core-js_shared__"],
        xZ = function() {
          var ZZ = /[^.]+$/.exec(lZ && lZ.keys && lZ.keys.IE_PROTO || "");
          return ZZ ? "Symbol(src)_1." + ZZ : ""
        }(),
        wZ = RZ.toString,
        jZ = mZ.hasOwnProperty,
        BZ = mZ.toString,
        Zf = RegExp("^" + wZ.call(jZ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        ff = EZ.Symbol,
        Qf = EZ.Uint8Array,
        af = OZ(Object.getPrototypeOf, Object),
        sf = Object.create,
        Gf = mZ.propertyIsEnumerable,
        pf = TZ.splice,
        yf = OZ(Object.keys, Object),
        rf = Of(EZ, "DataView"),
        Nf = Of(EZ, "Map"),
        gf = Of(EZ, "Promise"),
        If = Of(EZ, "Set"),
        Cf = Of(EZ, "WeakMap"),
        Kf = Of(Object, "create"),
        vf = jf(rf),
        uf = jf(Nf),
        qf = jf(gf),
        zf = jf(If),
        hf = jf(Cf),
        of = ff ? ff.prototype : void 0,
        nf = of ? of.valueOf : void 0,
        Jf = of ? of.toString : void 0;

      function bf(ZZ) {
        var fZ = -1,
          QZ = ZZ ? ZZ.length : 0;
        for (this.clear(); ++fZ < QZ;) {
          var aZ = ZZ[fZ];
          this.set(aZ[0], aZ[1])
        }
      }

      function Af(ZZ) {
        var fZ = -1,
          QZ = ZZ ? ZZ.length : 0;
        for (this.clear(); ++fZ < QZ;) {
          var aZ = ZZ[fZ];
          this.set(aZ[0], aZ[1])
        }
      }

      function Wf(ZZ) {
        var fZ = -1,
          QZ = ZZ ? ZZ.length : 0;
        for (this.clear(); ++fZ < QZ;) {
          var aZ = ZZ[fZ];
          this.set(aZ[0], aZ[1])
        }
      }

      function Sf(ZZ) {
        var fZ = -1,
          QZ = ZZ ? ZZ.length : 0;
        for (this.__data__ = new Wf; ++fZ < QZ;) this.add(ZZ[fZ])
      }

      function Lf(ZZ) {
        this.__data__ = new Af(ZZ)
      }

      function ef(ZZ, fZ) {
        var QZ = QQ(ZZ) || fQ(ZZ) ? function(ZZ, fZ) {
            for (var QZ = -1, aZ = Array(ZZ); ++QZ < ZZ;) aZ[QZ] = fZ(QZ);
            return aZ
          }(ZZ.length, String) : [],
          aZ = QZ.length,
          sZ = !!aZ;
        for (var GZ in ZZ) !jZ.call(ZZ, GZ) || sZ && ("length" == GZ || Tf(GZ, aZ)) || QZ.push(GZ);
        return QZ
      }

      function Mf(ZZ, fZ) {
        for (var QZ = ZZ.length; QZ--;)
          if (ZQ(ZZ[QZ][0], fZ)) return QZ;
        return -1
      }
      bf.prototype.clear = function() {
        this.__data__ = Kf ? Kf(null) : {}
      }, bf.prototype.delete = function(ZZ) {
        return this.has(ZZ) && delete this.__data__[ZZ]
      }, bf.prototype.get = function(ZZ) {
        var fZ = this.__data__;
        if (Kf) {
          var aZ = fZ[ZZ];
          return aZ === QZ ? void 0 : aZ
        }
        return jZ.call(fZ, ZZ) ? fZ[ZZ] : void 0
      }, bf.prototype.has = function(ZZ) {
        var fZ = this.__data__;
        return Kf ? void 0 !== fZ[ZZ] : jZ.call(fZ, ZZ)
      }, bf.prototype.set = function(ZZ, fZ) {
        return this.__data__[ZZ] = Kf && void 0 === fZ ? QZ : fZ, this
      }, Af.prototype.clear = function() {
        this.__data__ = []
      }, Af.prototype.delete = function(ZZ) {
        var fZ = this.__data__,
          QZ = Mf(fZ, ZZ);
        return !(QZ < 0) && (QZ == fZ.length - 1 ? fZ.pop() : pf.call(fZ, QZ, 1), !0)
      }, Af.prototype.get = function(ZZ) {
        var fZ = this.__data__,
          QZ = Mf(fZ, ZZ);
        return QZ < 0 ? void 0 : fZ[QZ][1]
      }, Af.prototype.has = function(ZZ) {
        return Mf(this.__data__, ZZ) > -1
      }, Af.prototype.set = function(ZZ, fZ) {
        var QZ = this.__data__,
          aZ = Mf(QZ, ZZ);
        return aZ < 0 ? QZ.push([ZZ, fZ]) : QZ[aZ][1] = fZ, this
      }, Wf.prototype.clear = function() {
        this.__data__ = {
          hash: new bf,
          map: new(Nf || Af),
          string: new bf
        }
      }, Wf.prototype.delete = function(ZZ) {
        return Yf(this, ZZ).delete(ZZ)
      }, Wf.prototype.get = function(ZZ) {
        return Yf(this, ZZ).get(ZZ)
      }, Wf.prototype.has = function(ZZ) {
        return Yf(this, ZZ).has(ZZ)
      }, Wf.prototype.set = function(ZZ, fZ) {
        return Yf(this, ZZ).set(ZZ, fZ), this
      }, Sf.prototype.add = Sf.prototype.push = function(ZZ) {
        return this.__data__.set(ZZ, QZ), this
      }, Sf.prototype.has = function(ZZ) {
        return this.__data__.has(ZZ)
      }, Lf.prototype.clear = function() {
        this.__data__ = new Af
      }, Lf.prototype.delete = function(ZZ) {
        return this.__data__.delete(ZZ)
      }, Lf.prototype.get = function(ZZ) {
        return this.__data__.get(ZZ)
      }, Lf.prototype.has = function(ZZ) {
        return this.__data__.has(ZZ)
      }, Lf.prototype.set = function(ZZ, fZ) {
        var QZ = this.__data__;
        if (QZ instanceof Af) {
          var aZ = QZ.__data__;
          if (!Nf || aZ.length < 199) return aZ.push([ZZ, fZ]), this;
          QZ = this.__data__ = new Wf(aZ)
        }
        return QZ.set(ZZ, fZ), this
      };
      var Xf = function(ZZ, fZ, QZ) {
        for (var aZ = -1, sZ = Object(ZZ), GZ = QZ(ZZ), pZ = GZ.length; pZ--;) {
          var yZ = GZ[++aZ];
          if (!1 === fZ(sZ[yZ], yZ, sZ)) break
        }
        return ZZ
      };

      function df(ZZ, fZ) {
        return ZZ && Xf(ZZ, fZ, IQ)
      }

      function Ef(ZZ, fZ) {
        for (var QZ = 0, aZ = (fZ = Rf(fZ, ZZ) ? [fZ] : Vf(fZ)).length; null != ZZ && QZ < aZ;) ZZ = ZZ[wf(fZ[QZ++])];
        return QZ && QZ == aZ ? ZZ : void 0
      }

      function tf(ZZ, fZ) {
        return null != ZZ && fZ in Object(ZZ)
      }

      function Hf(ZZ, fZ, QZ, aZ, sZ) {
        return ZZ === fZ || (null == ZZ || null == fZ || !pQ(ZZ) && !yQ(fZ) ? ZZ !== ZZ && fZ !== fZ : function(ZZ, fZ, QZ, aZ, sZ, gZ) {
          var vZ = QQ(ZZ),
            oZ = QQ(fZ),
            cZ = pZ,
            bZ = pZ;
          vZ || (cZ = (cZ = Ff(ZZ)) == GZ ? KZ : cZ), oZ || (bZ = (bZ = Ff(fZ)) == GZ ? KZ : bZ);
          var AZ = cZ == KZ && !DZ(ZZ),
            WZ = bZ == KZ && !DZ(fZ),
            SZ = cZ == bZ;
          if (SZ && !AZ) return gZ || (gZ = new Lf), vZ || gQ(ZZ) ? Df(ZZ, fZ, QZ, aZ, sZ, gZ) : function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            switch (QZ) {
              case JZ:
                if (ZZ.byteLength != fZ.byteLength || ZZ.byteOffset != fZ.byteOffset) return !1;
                ZZ = ZZ.buffer, fZ = fZ.buffer;
              case nZ:
                return !(ZZ.byteLength != fZ.byteLength || !aZ(new Qf(ZZ), new Qf(fZ)));
              case yZ:
              case rZ:
              case CZ:
                return ZQ(+ZZ, +fZ);
              case NZ:
                return ZZ.name == fZ.name && ZZ.message == fZ.message;
              case uZ:
              case zZ:
                return ZZ == fZ + "";
              case IZ:
                var gZ = YZ;
              case qZ:
                var KZ = 2 & GZ;
                if (gZ || (gZ = FZ), ZZ.size != fZ.size && !KZ) return !1;
                var vZ = pZ.get(ZZ);
                if (vZ) return vZ == fZ;
                GZ |= 1, pZ.set(ZZ, fZ);
                var oZ = Df(gZ(ZZ), gZ(fZ), aZ, sZ, GZ, pZ);
                return pZ.delete(ZZ), oZ;
              case hZ:
                if (nf) return nf.call(ZZ) == nf.call(fZ)
            }
            return !1
          }(ZZ, fZ, cZ, QZ, aZ, sZ, gZ);
          if (!(2 & sZ)) {
            var LZ = AZ && jZ.call(ZZ, "__wrapped__"),
              eZ = WZ && jZ.call(fZ, "__wrapped__");
            if (LZ || eZ) {
              var MZ = LZ ? ZZ.value() : ZZ,
                XZ = eZ ? fZ.value() : fZ;
              return gZ || (gZ = new Lf), QZ(MZ, XZ, aZ, sZ, gZ)
            }
          }
          return !!SZ && (gZ || (gZ = new Lf), function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            var pZ = 2 & sZ,
              yZ = IQ(ZZ),
              rZ = yZ.length,
              NZ = IQ(fZ),
              gZ = NZ.length;
            if (rZ != gZ && !pZ) return !1;
            for (var IZ = rZ; IZ--;) {
              var CZ = yZ[IZ];
              if (!(pZ ? CZ in fZ : jZ.call(fZ, CZ))) return !1
            }
            var KZ = GZ.get(ZZ);
            if (KZ && GZ.get(fZ)) return KZ == fZ;
            var vZ = !0;
            GZ.set(ZZ, fZ), GZ.set(fZ, ZZ);
            for (var uZ = pZ; ++IZ < rZ;) {
              var qZ = ZZ[CZ = yZ[IZ]],
                zZ = fZ[CZ];
              if (aZ) var hZ = pZ ? aZ(zZ, qZ, CZ, fZ, ZZ, GZ) : aZ(qZ, zZ, CZ, ZZ, fZ, GZ);
              if (!(void 0 === hZ ? qZ === zZ || QZ(qZ, zZ, aZ, sZ, GZ) : hZ)) {
                vZ = !1;
                break
              }
              uZ || (uZ = "constructor" == CZ)
            }
            if (vZ && !uZ) {
              var oZ = ZZ.constructor,
                nZ = fZ.constructor;
              oZ == nZ || !("constructor" in ZZ) || !("constructor" in fZ) || "function" == typeof oZ && oZ instanceof oZ && "function" == typeof nZ && nZ instanceof nZ || (vZ = !1)
            }
            return GZ.delete(ZZ), GZ.delete(fZ), vZ
          }(ZZ, fZ, QZ, aZ, sZ, gZ))
        }(ZZ, fZ, Hf, QZ, aZ, sZ))
      }

      function Pf(ZZ) {
        return !(!pQ(ZZ) || (fZ = ZZ, xZ && xZ in fZ)) && (sQ(ZZ) || DZ(ZZ) ? Zf : LZ).test(jf(ZZ));
        var fZ
      }

      function Uf(ZZ) {
        return "function" == typeof ZZ ? ZZ : null == ZZ ? CQ : "object" == typeof ZZ ? QQ(ZZ) ? (fZ = ZZ[0], QZ = ZZ[1], Rf(fZ) && mf(QZ) ? lf(wf(fZ), QZ) : function(ZZ) {
          var aZ = function(ZZ, fZ, QZ) {
            var aZ = null == ZZ ? void 0 : Ef(ZZ, fZ);
            return void 0 === aZ ? QZ : aZ
          }(ZZ, fZ);
          return void 0 === aZ && aZ === QZ ? function(ZZ, fZ) {
            return null != ZZ && function(ZZ, fZ, QZ) {
              fZ = Rf(fZ, ZZ) ? [fZ] : Vf(fZ);
              for (var aZ, sZ = -1, GZ = fZ.length; ++sZ < GZ;) {
                var pZ = wf(fZ[sZ]);
                if (!(aZ = null != ZZ && QZ(ZZ, pZ))) break;
                ZZ = ZZ[pZ]
              }
              return aZ || !!(GZ = ZZ ? ZZ.length : 0) && GQ(GZ) && Tf(pZ, GZ) && (QQ(ZZ) || fQ(ZZ))
            }(ZZ, fZ, tf)
          }(ZZ, fZ) : Hf(QZ, aZ, void 0, 3)
        }) : function(ZZ) {
          var fZ = function(ZZ) {
            for (var fZ = IQ(ZZ), QZ = fZ.length; QZ--;) {
              var aZ = fZ[QZ],
                sZ = ZZ[aZ];
              fZ[QZ] = [aZ, sZ, mf(sZ)]
            }
            return fZ
          }(ZZ);
          return 1 == fZ.length && fZ[0][2] ? lf(fZ[0][0], fZ[0][1]) : function(QZ) {
            return QZ === ZZ || function(ZZ, fZ, QZ, aZ) {
              var sZ = QZ.length,
                GZ = sZ;
              if (null == ZZ) return !GZ;
              for (ZZ = Object(ZZ); sZ--;) {
                var pZ = QZ[sZ];
                if (pZ[2] ? pZ[1] !== ZZ[pZ[0]] : !(pZ[0] in ZZ)) return !1
              }
              for (; ++sZ < GZ;) {
                var yZ = (pZ = QZ[sZ])[0],
                  rZ = ZZ[yZ],
                  NZ = pZ[1];
                if (pZ[2]) {
                  if (void 0 === rZ && !(yZ in ZZ)) return !1
                } else if (!Hf(NZ, rZ, aZ, 3, new Lf)) return !1
              }
              return !0
            }(QZ, 0, fZ)
          }
        }(ZZ) : function(ZZ) {
          return Rf(ZZ) ? (fZ = wf(ZZ), function(ZZ) {
            return null == ZZ ? void 0 : ZZ[fZ]
          }) : function(ZZ) {
            return function(fZ) {
              return Ef(fZ, ZZ)
            }
          }(ZZ);
          var fZ
        }(ZZ);
        var fZ, QZ
      }

      function kf(ZZ) {
        if (! function(ZZ) {
            var fZ = ZZ && ZZ.constructor,
              QZ = "function" == typeof fZ && fZ.prototype || mZ;
            return ZZ === QZ
          }(ZZ)) return yf(ZZ);
        var fZ = [];
        for (var QZ in Object(ZZ)) jZ.call(ZZ, QZ) && "constructor" != QZ && fZ.push(QZ);
        return fZ
      }

      function Vf(ZZ) {
        return QQ(ZZ) ? ZZ : xf(ZZ)
      }

      function Df(ZZ, fZ, QZ, aZ, sZ, GZ) {
        var pZ = 2 & sZ,
          yZ = ZZ.length,
          rZ = fZ.length;
        if (yZ != rZ && !(pZ && rZ > yZ)) return !1;
        var NZ = GZ.get(ZZ);
        if (NZ && GZ.get(fZ)) return NZ == fZ;
        var gZ = -1,
          IZ = !0,
          CZ = 1 & sZ ? new Sf : void 0;
        for (GZ.set(ZZ, fZ), GZ.set(fZ, ZZ); ++gZ < yZ;) {
          var KZ = ZZ[gZ],
            vZ = fZ[gZ];
          if (aZ) var uZ = pZ ? aZ(vZ, KZ, gZ, fZ, ZZ, GZ) : aZ(KZ, vZ, gZ, ZZ, fZ, GZ);
          if (void 0 !== uZ) {
            if (uZ) continue;
            IZ = !1;
            break
          }
          if (CZ) {
            if (!VZ(fZ, (function(ZZ, fZ) {
                if (!CZ.has(fZ) && (KZ === ZZ || QZ(KZ, ZZ, aZ, sZ, GZ))) return CZ.add(fZ)
              }))) {
              IZ = !1;
              break
            }
          } else if (KZ !== vZ && !QZ(KZ, vZ, aZ, sZ, GZ)) {
            IZ = !1;
            break
          }
        }
        return GZ.delete(ZZ), GZ.delete(fZ), IZ
      }

      function Yf(ZZ, fZ) {
        var QZ = ZZ.__data__;
        return function(ZZ) {
          var fZ = typeof ZZ;
          return "string" == fZ || "number" == fZ || "symbol" == fZ || "boolean" == fZ ? "__proto__" !== ZZ : null === ZZ
        }(fZ) ? QZ["string" == typeof fZ ? "string" : "hash"] : QZ.map
      }

      function Of(ZZ, fZ) {
        var QZ = function(ZZ, fZ) {
          return null == ZZ ? void 0 : ZZ[fZ]
        }(ZZ, fZ);
        return Pf(QZ) ? QZ : void 0
      }
      var Ff = function(ZZ) {
        return BZ.call(ZZ)
      };

      function Tf(ZZ, fZ) {
        return !!(fZ = null == fZ ? aZ : fZ) && ("number" == typeof ZZ || eZ.test(ZZ)) && ZZ > -1 && ZZ % 1 == 0 && ZZ < fZ
      }

      function Rf(ZZ, fZ) {
        if (QQ(ZZ)) return !1;
        var QZ = typeof ZZ;
        return !("number" != QZ && "symbol" != QZ && "boolean" != QZ && null != ZZ && !rQ(ZZ)) || bZ.test(ZZ) || !cZ.test(ZZ) || null != fZ && ZZ in Object(fZ)
      }

      function mf(ZZ) {
        return ZZ === ZZ && !pQ(ZZ)
      }

      function lf(ZZ, fZ) {
        return function(QZ) {
          return null != QZ && QZ[ZZ] === fZ && (void 0 !== fZ || ZZ in Object(QZ))
        }
      }(rf && Ff(new rf(new ArrayBuffer(1))) != JZ || Nf && Ff(new Nf) != IZ || gf && Ff(gf.resolve()) != vZ || If && Ff(new If) != qZ || Cf && Ff(new Cf) != oZ) && (Ff = function(ZZ) {
        var fZ = BZ.call(ZZ),
          QZ = fZ == KZ ? ZZ.constructor : void 0,
          aZ = QZ ? jf(QZ) : void 0;
        if (aZ) switch (aZ) {
          case vf:
            return JZ;
          case uf:
            return IZ;
          case qf:
            return vZ;
          case zf:
            return qZ;
          case hf:
            return oZ
        }
        return fZ
      });
      var xf = Bf((function(ZZ) {
        var fZ;
        ZZ = null == (fZ = ZZ) ? "" : function(ZZ) {
          if ("string" == typeof ZZ) return ZZ;
          if (rQ(ZZ)) return Jf ? Jf.call(ZZ) : "";
          var fZ = ZZ + "";
          return "0" == fZ && 1 / ZZ == -1 / 0 ? "-0" : fZ
        }(fZ);
        var QZ = [];
        return AZ.test(ZZ) && QZ.push(""), ZZ.replace(WZ, (function(ZZ, fZ, aZ, sZ) {
          QZ.push(aZ ? sZ.replace(SZ, "$1") : fZ || ZZ)
        })), QZ
      }));

      function wf(ZZ) {
        if ("string" == typeof ZZ || rQ(ZZ)) return ZZ;
        var fZ = ZZ + "";
        return "0" == fZ && 1 / ZZ == -1 / 0 ? "-0" : fZ
      }

      function jf(ZZ) {
        if (null != ZZ) {
          try {
            return wZ.call(ZZ)
          } catch (fZ) {}
          try {
            return ZZ + ""
          } catch (fZ) {}
        }
        return ""
      }

      function Bf(ZZ, fZ) {
        if ("function" != typeof ZZ || fZ && "function" != typeof fZ) throw new TypeError("Expected a function");
        var QZ = function() {
          var aZ = arguments,
            sZ = fZ ? fZ.apply(this, aZ) : aZ[0],
            GZ = QZ.cache;
          if (GZ.has(sZ)) return GZ.get(sZ);
          var pZ = ZZ.apply(this, aZ);
          return QZ.cache = GZ.set(sZ, pZ), pZ
        };
        return QZ.cache = new(Bf.Cache || Wf), QZ
      }

      function ZQ(ZZ, fZ) {
        return ZZ === fZ || ZZ !== ZZ && fZ !== fZ
      }

      function fQ(ZZ) {
        return function(ZZ) {
          return yQ(ZZ) && aQ(ZZ)
        }(ZZ) && jZ.call(ZZ, "callee") && (!Gf.call(ZZ, "callee") || BZ.call(ZZ) == GZ)
      }
      Bf.Cache = Wf;
      var QQ = Array.isArray;

      function aQ(ZZ) {
        return null != ZZ && GQ(ZZ.length) && !sQ(ZZ)
      }

      function sQ(ZZ) {
        var fZ = pQ(ZZ) ? BZ.call(ZZ) : "";
        return fZ == gZ || "[object GeneratorFunction]" == fZ
      }

      function GQ(ZZ) {
        return "number" == typeof ZZ && ZZ > -1 && ZZ % 1 == 0 && ZZ <= aZ
      }

      function pQ(ZZ) {
        var fZ = typeof ZZ;
        return !!ZZ && ("object" == fZ || "function" == fZ)
      }

      function yQ(ZZ) {
        return !!ZZ && "object" == typeof ZZ
      }

      function rQ(ZZ) {
        return "symbol" == typeof ZZ || yQ(ZZ) && BZ.call(ZZ) == hZ
      }
      var NQ, gQ = UZ ? (NQ = UZ, function(ZZ) {
        return NQ(ZZ)
      }) : function(ZZ) {
        return yQ(ZZ) && GQ(ZZ.length) && !!MZ[BZ.call(ZZ)]
      };

      function IQ(ZZ) {
        return aQ(ZZ) ? ef(ZZ) : kf(ZZ)
      }

      function CQ(ZZ) {
        return ZZ
      }
      ZZ.exports = function(ZZ, fZ, QZ) {
        var aZ, sZ = QQ(ZZ) || gQ(ZZ);
        if (fZ = Uf(fZ), null == QZ)
          if (sZ || pQ(ZZ)) {
            var GZ = ZZ.constructor;
            QZ = sZ ? QQ(ZZ) ? new GZ : [] : sQ(GZ) && pQ(aZ = af(ZZ)) ? sf(aZ) : {}
          } else QZ = {};
        return (sZ ? kZ : df)(ZZ, (function(ZZ, aZ, sZ) {
          return fZ(QZ, ZZ, aZ, sZ)
        })), QZ
      }
    }(cp, cp.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: bp
    } = aZ
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);