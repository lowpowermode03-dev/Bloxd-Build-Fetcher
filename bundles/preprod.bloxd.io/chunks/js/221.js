export const id = 221;
export const ids = [221];
export const modules = {
  11378: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => tX,
      h: () => UE,
      i: () => Pd,
      m: () => ma
    });
    var EU = {};
    aU.r(EU), aU.d(EU, {
      b: () => SE,
      f: () => eE,
      e: () => jE,
      h: () => IE,
      l: () => PE,
      n: () => vc,
      s: () => BE,
      p: () => uE,
      v: () => Mc,
      x: () => Xc,
      B: () => nc,
      E: () => ZE,
      G: () => xE,
      I: () => Hc,
      M: () => Dc,
      P: () => Ac,
      T: () => zE,
      Q: () => LE,
      V: () => hc,
      Z: () => sc
    });
    var cU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function XU(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }
    var dU, HU = {
      exports: {}
    };
    var sU, hU, DU = (dU || (dU = 1, function(UU) {
        var pU = Object.prototype.hasOwnProperty,
          aU = "~";

        function EU() {}

        function cU(UU, pU, aU) {
          this.fn = UU, this.context = pU, this.once = aU || !1
        }

        function XU(UU, pU, EU, XU, dU) {
          if ("function" !== typeof EU) throw new TypeError("The listener must be a function");
          var HU = new cU(EU, XU || UU, dU),
            sU = aU ? aU + pU : pU;
          return UU._events[sU] ? UU._events[sU].fn ? UU._events[sU] = [UU._events[sU], HU] : UU._events[sU].push(HU) : (UU._events[sU] = HU, UU._eventsCount++), UU
        }

        function dU(UU, pU) {
          0 === --UU._eventsCount ? UU._events = new EU : delete UU._events[pU]
        }

        function HU() {
          this._events = new EU, this._eventsCount = 0
        }
        Object.create && (EU.prototype = Object.create(null), (new EU).__proto__ || (aU = !1)), HU.prototype.eventNames = function() {
          var UU, EU, cU = [];
          if (0 === this._eventsCount) return cU;
          for (EU in UU = this._events) pU.call(UU, EU) && cU.push(aU ? EU.slice(1) : EU);
          return Object.getOwnPropertySymbols ? cU.concat(Object.getOwnPropertySymbols(UU)) : cU
        }, HU.prototype.listeners = function(UU) {
          var pU = aU ? aU + UU : UU,
            EU = this._events[pU];
          if (!EU) return [];
          if (EU.fn) return [EU.fn];
          for (var cU = 0, XU = EU.length, dU = new Array(XU); cU < XU; cU++) dU[cU] = EU[cU].fn;
          return dU
        }, HU.prototype.listenerCount = function(UU) {
          var pU = aU ? aU + UU : UU,
            EU = this._events[pU];
          return EU ? EU.fn ? 1 : EU.length : 0
        }, HU.prototype.emit = function(UU, pU, EU, cU, XU, dU) {
          var HU = aU ? aU + UU : UU;
          if (!this._events[HU]) return !1;
          var sU, hU, DU = this._events[HU],
            vU = arguments.length;
          if (DU.fn) {
            switch (DU.once && this.removeListener(UU, DU.fn, void 0, !0), vU) {
              case 1:
                return DU.fn.call(DU.context), !0;
              case 2:
                return DU.fn.call(DU.context, pU), !0;
              case 3:
                return DU.fn.call(DU.context, pU, EU), !0;
              case 4:
                return DU.fn.call(DU.context, pU, EU, cU), !0;
              case 5:
                return DU.fn.call(DU.context, pU, EU, cU, XU), !0;
              case 6:
                return DU.fn.call(DU.context, pU, EU, cU, XU, dU), !0
            }
            for (hU = 1, sU = new Array(vU - 1); hU < vU; hU++) sU[hU - 1] = arguments[hU];
            DU.fn.apply(DU.context, sU)
          } else {
            var AU, nU = DU.length;
            for (hU = 0; hU < nU; hU++) switch (DU[hU].once && this.removeListener(UU, DU[hU].fn, void 0, !0), vU) {
              case 1:
                DU[hU].fn.call(DU[hU].context);
                break;
              case 2:
                DU[hU].fn.call(DU[hU].context, pU);
                break;
              case 3:
                DU[hU].fn.call(DU[hU].context, pU, EU);
                break;
              case 4:
                DU[hU].fn.call(DU[hU].context, pU, EU, cU);
                break;
              default:
                if (!sU)
                  for (AU = 1, sU = new Array(vU - 1); AU < vU; AU++) sU[AU - 1] = arguments[AU];
                DU[hU].fn.apply(DU[hU].context, sU)
            }
          }
          return !0
        }, HU.prototype.on = function(UU, pU, aU) {
          return XU(this, UU, pU, aU, !1)
        }, HU.prototype.once = function(UU, pU, aU) {
          return XU(this, UU, pU, aU, !0)
        }, HU.prototype.removeListener = function(UU, pU, EU, cU) {
          var XU = aU ? aU + UU : UU;
          if (!this._events[XU]) return this;
          if (!pU) return dU(this, XU), this;
          var HU = this._events[XU];
          if (HU.fn) HU.fn !== pU || cU && !HU.once || EU && HU.context !== EU || dU(this, XU);
          else {
            for (var sU = 0, hU = [], DU = HU.length; sU < DU; sU++)(HU[sU].fn !== pU || cU && !HU[sU].once || EU && HU[sU].context !== EU) && hU.push(HU[sU]);
            hU.length ? this._events[XU] = 1 === hU.length ? hU[0] : hU : dU(this, XU)
          }
          return this
        }, HU.prototype.GA = function(UU) {
          var pU;
          return UU ? (pU = aU ? aU + UU : UU, this._events[pU] && dU(this, pU)) : (this._events = new EU, this._eventsCount = 0), this
        }, HU.prototype.off = HU.prototype.removeListener, HU.prototype.addListener = HU.prototype.on, HU.prefixed = aU, HU.EventEmitter = HU, UU.exports = HU
      }(HU)), HU.exports),
      vU = XU(DU);
    ! function(UU) {
      UU.assertEqual = UU => UU, UU.assertIs = function(UU) {}, UU.assertNever = function(UU) {
        throw new Error
      }, UU.arrayToEnum = UU => {
        const pU = {};
        for (const aU of UU) pU[aU] = aU;
        return pU
      }, UU.getValidEnumValues = pU => {
        const aU = UU.objectKeys(pU).filter((UU => "number" !== typeof pU[pU[UU]])),
          EU = {};
        for (const UU of aU) EU[UU] = pU[UU];
        return UU.objectValues(EU)
      }, UU.objectValues = pU => UU.objectKeys(pU).map((function(UU) {
        return pU[UU]
      })), UU.objectKeys = "function" === typeof Object.keys ? UU => Object.keys(UU) : UU => {
        const pU = [];
        for (const aU in UU) Object.prototype.hasOwnProperty.call(UU, aU) && pU.push(aU);
        return pU
      }, UU.find = (UU, pU) => {
        for (const aU of UU)
          if (pU(aU)) return aU
      }, UU.isInteger = "function" === typeof Number.isInteger ? UU => Number.isInteger(UU) : UU => "number" === typeof UU && isFinite(UU) && Math.floor(UU) === UU, UU.joinValues = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return UU.map((UU => "string" === typeof UU ? `'${UU}'` : UU)).join(pU)
      }, UU.jsonStringifyReplacer = (UU, pU) => "bigint" === typeof pU ? pU.toString() : pU
    }(sU || (sU = {})),
    function(UU) {
      UU.mergeShapes = (UU, pU) => ({
        ...UU,
        ...pU
      })
    }(hU || (hU = {}));
    const AU = sU.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      nU = UU => {
        switch (typeof UU) {
          case "undefined":
            return AU.undefined;
          case "string":
            return AU.string;
          case "number":
            return isNaN(UU) ? AU.nan : AU.number;
          case "boolean":
            return AU.boolean;
          case "function":
            return AU.function;
          case "bigint":
            return AU.bigint;
          case "symbol":
            return AU.symbol;
          case "object":
            return Array.isArray(UU) ? AU.array : null === UU ? AU.null : UU.then && "function" === typeof UU.then && UU.catch && "function" === typeof UU.catch ? AU.promise : "undefined" !== typeof Map && UU instanceof Map ? AU.map : "undefined" !== typeof Set && UU instanceof Set ? AU.set : "undefined" !== typeof Date && UU instanceof Date ? AU.date : AU.object;
          default:
            return AU.unknown
        }
      },
      MU = sU.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class KU extends Error {
      constructor(UU) {
        var pU;
        super(), pU = this, this.issues = [], this.addIssue = UU => {
          this.issues = [...this.issues, UU]
        }, this.addIssues = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          pU.issues = [...pU.issues, ...UU]
        };
        const aU = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, aU) : this.__proto__ = aU, this.name = "ZodError", this.issues = UU
      }
      get errors() {
        return this.issues
      }
      format(UU) {
        const pU = UU || function(UU) {
            return UU.message
          },
          aU = {
            _errors: []
          },
          EU = UU => {
            for (const cU of UU.issues)
              if ("invalid_union" === cU.code) cU.unionErrors.map(EU);
              else if ("invalid_return_type" === cU.code) EU(cU.returnTypeError);
            else if ("invalid_arguments" === cU.code) EU(cU.argumentsError);
            else if (0 === cU.path.length) aU._errors.push(pU(cU));
            else {
              let UU = aU,
                EU = 0;
              for (; EU < cU.path.length;) {
                const aU = cU.path[EU];
                EU === cU.path.length - 1 ? (UU[aU] = UU[aU] || {
                  _errors: []
                }, UU[aU]._errors.push(pU(cU))) : UU[aU] = UU[aU] || {
                  _errors: []
                }, UU = UU[aU], EU++
              }
            }
          };
        return EU(this), aU
      }
      static assert(UU) {
        if (!(UU instanceof KU)) throw new Error(`Not a ZodError: ${UU}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, sU.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UU => UU.message;
        const pU = {},
          aU = [];
        for (const EU of this.issues) EU.path.length > 0 ? (pU[EU.path[0]] = pU[EU.path[0]] || [], pU[EU.path[0]].push(UU(EU))) : aU.push(UU(EU));
        return {
          formErrors: aU,
          fieldErrors: pU
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    KU.create = UU => new KU(UU);
    const VU = (UU, pU) => {
      let aU;
      switch (UU.code) {
        case MU.invalid_type:
          aU = UU.received === AU.undefined ? "Required" : `Expected ${UU.expected}, received ${UU.received}`;
          break;
        case MU.invalid_literal:
          aU = `Invalid literal value, expected ${JSON.stringify(UU.expected,sU.jsonStringifyReplacer)}`;
          break;
        case MU.unrecognized_keys:
          aU = `Unrecognized key(s) in object: ${sU.joinValues(UU.keys,", ")}`;
          break;
        case MU.invalid_union:
          aU = "Invalid input";
          break;
        case MU.invalid_union_discriminator:
          aU = `Invalid discriminator value. Expected ${sU.joinValues(UU.options)}`;
          break;
        case MU.invalid_enum_value:
          aU = `Invalid enum value. Expected ${sU.joinValues(UU.options)}, received '${UU.received}'`;
          break;
        case MU.invalid_arguments:
          aU = "Invalid function arguments";
          break;
        case MU.invalid_return_type:
          aU = "Invalid function return type";
          break;
        case MU.invalid_date:
          aU = "Invalid date";
          break;
        case MU.invalid_string:
          "object" === typeof UU.validation ? "includes" in UU.validation ? (aU = `Invalid input: must include "${UU.validation.includes}"`, "number" === typeof UU.validation.position && (aU = `${aU} at one or more positions greater than or equal to ${UU.validation.position}`)) : "startsWith" in UU.validation ? aU = `Invalid input: must start with "${UU.validation.startsWith}"` : "endsWith" in UU.validation ? aU = `Invalid input: must end with "${UU.validation.endsWith}"` : sU.assertNever(UU.validation) : aU = "regex" !== UU.validation ? `Invalid ${UU.validation}` : "Invalid";
          break;
        case MU.too_small:
          aU = "array" === UU.type ? `Array must contain ${UU.exact?"exactly":UU.inclusive?"at least":"more than"} ${UU.minimum} element(s)` : "string" === UU.type ? `String must contain ${UU.exact?"exactly":UU.inclusive?"at least":"over"} ${UU.minimum} character(s)` : "number" === UU.type ? `Number must be ${UU.exact?"exactly equal to ":UU.inclusive?"greater than or equal to ":"greater than "}${UU.minimum}` : "date" === UU.type ? `Date must be ${UU.exact?"exactly equal to ":UU.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(UU.minimum))}` : "Invalid input";
          break;
        case MU.too_big:
          aU = "array" === UU.type ? `Array must contain ${UU.exact?"exactly":UU.inclusive?"at most":"less than"} ${UU.maximum} element(s)` : "string" === UU.type ? `String must contain ${UU.exact?"exactly":UU.inclusive?"at most":"under"} ${UU.maximum} character(s)` : "number" === UU.type ? `Number must be ${UU.exact?"exactly":UU.inclusive?"less than or equal to":"less than"} ${UU.maximum}` : "bigint" === UU.type ? `BigInt must be ${UU.exact?"exactly":UU.inclusive?"less than or equal to":"less than"} ${UU.maximum}` : "date" === UU.type ? `Date must be ${UU.exact?"exactly":UU.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(UU.maximum))}` : "Invalid input";
          break;
        case MU.custom:
          aU = "Invalid input";
          break;
        case MU.invalid_intersection_types:
          aU = "Intersection results could not be merged";
          break;
        case MU.not_multiple_of:
          aU = `Number must be a multiple of ${UU.multipleOf}`;
          break;
        case MU.not_finite:
          aU = "Number must be finite";
          break;
        default:
          aU = pU.defaultError, sU.assertNever(UU)
      }
      return {
        message: aU
      }
    };
    let bU = VU;

    function CU() {
      return bU
    }
    const rU = UU => {
      const {
        data: pU,
        path: aU,
        errorMaps: EU,
        issueData: cU
      } = UU, XU = [...aU, ...cU.path || []], dU = {
        ...cU,
        path: XU
      };
      if (void 0 !== cU.message) return {
        ...cU,
        path: XU,
        message: cU.message
      };
      let HU = "";
      const sU = EU.filter((UU => !!UU)).slice().reverse();
      for (const hU of sU) HU = hU(dU, {
        data: pU,
        defaultError: HU
      }).message;
      return {
        ...cU,
        path: XU,
        message: HU
      }
    };

    function TU(UU, pU) {
      const aU = CU(),
        EU = rU({
          issueData: pU,
          data: UU.data,
          path: UU.path,
          errorMaps: [UU.common.contextualErrorMap, UU.schemaErrorMap, aU, aU === VU ? void 0 : VU].filter((UU => !!UU))
        });
      UU.common.issues.push(EU)
    }
    class fU {
      constructor() {
        this.value = "valid"
      }
      kF() {
        "valid" === this.value && (this.value = "kF")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(UU, pU) {
        const aU = [];
        for (const EU of pU) {
          if ("aborted" === EU.status) return WU;
          "kF" === EU.status && UU.kF(), aU.push(EU.value)
        }
        return {
          status: UU.value,
          value: aU
        }
      }
      static async mergeObjectAsync(UU, pU) {
        const aU = [];
        for (const EU of pU) {
          const UU = await EU.key,
            pU = await EU.value;
          aU.push({
            key: UU,
            value: pU
          })
        }
        return fU.mergeObjectSync(UU, aU)
      }
      static mergeObjectSync(UU, pU) {
        const aU = {};
        for (const EU of pU) {
          const {
            key: pU,
            value: cU
          } = EU;
          if ("aborted" === pU.status) return WU;
          if ("aborted" === cU.status) return WU;
          "kF" === pU.status && UU.kF(), "kF" === cU.status && UU.kF(), "__proto__" === pU.value || "undefined" === typeof cU.value && !EU.alwaysSet || (aU[pU.value] = cU.value)
        }
        return {
          status: UU.value,
          value: aU
        }
      }
    }
    const WU = Object.freeze({
        status: "aborted"
      }),
      qU = UU => ({
        status: "kF",
        value: UU
      }),
      lU = UU => ({
        status: "valid",
        value: UU
      }),
      RU = UU => "aborted" === UU.status,
      FU = UU => "kF" === UU.status,
      PU = UU => "valid" === UU.status,
      IU = UU => "undefined" !== typeof Promise && UU instanceof Promise;

    function ZU(UU, pU, aU, EU) {
      if ("function" === typeof pU ? UU !== pU || !EU : !pU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return pU.get(UU)
    }

    function xU(UU, pU, aU, EU, cU) {
      if ("function" === typeof pU ? UU !== pU || !cU : !pU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return pU.set(UU, aU), aU
    }
    var zU, BU, uU;
    "function" === typeof SuppressedError && SuppressedError,
      function(UU) {
        UU.errToObj = UU => "string" === typeof UU ? {
          message: UU
        } : UU || {}, UU.toString = UU => "string" === typeof UU ? UU : null === UU || void 0 === UU ? void 0 : UU.message
      }(zU || (zU = {}));
    class YU {
      constructor(UU, pU, aU, EU) {
        this._cachedPath = [], this.parent = UU, this.data = pU, this._path = aU, this._key = EU
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const NU = (UU, pU) => {
      if (PU(pU)) return {
        success: !0,
        data: pU.value
      };
      if (!UU.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const pU = new KU(UU.common.issues);
          return this._error = pU, this._error
        }
      }
    };

    function LU(UU) {
      if (!UU) return {};
      const {
        errorMap: pU,
        invalid_type_error: aU,
        required_error: EU,
        description: cU
      } = UU;
      if (pU && (aU || EU)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (pU) return {
        errorMap: pU,
        description: cU
      };
      return {
        errorMap: (pU, cU) => {
          var XU, dU;
          const {
            message: HU
          } = UU;
          return "invalid_enum_value" === pU.code ? {
            message: null !== HU && void 0 !== HU ? HU : cU.defaultError
          } : "undefined" === typeof cU.data ? {
            message: null !== (XU = null !== HU && void 0 !== HU ? HU : EU) && void 0 !== XU ? XU : cU.defaultError
          } : "invalid_type" !== pU.code ? {
            message: cU.defaultError
          } : {
            message: null !== (dU = null !== HU && void 0 !== HU ? HU : aU) && void 0 !== dU ? dU : cU.defaultError
          }
        },
        description: cU
      }
    }
    class GU {
      constructor(UU) {
        this.spa = this.safeParseAsync, this._def = UU, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(UU) {
        return nU(UU.data)
      }
      _getOrReturnCtx(UU, pU) {
        return pU || {
          common: UU.parent.common,
          data: UU.data,
          parsedType: nU(UU.data),
          schemaErrorMap: this._def.errorMap,
          path: UU.path,
          parent: UU.parent
        }
      }
      _processInputParams(UU) {
        return {
          status: new fU,
          ctx: {
            common: UU.parent.common,
            data: UU.data,
            parsedType: nU(UU.data),
            schemaErrorMap: this._def.errorMap,
            path: UU.path,
            parent: UU.parent
          }
        }
      }
      _parseSync(UU) {
        const pU = this._parse(UU);
        if (IU(pU)) throw new Error("Synchronous parse encountered promise.");
        return pU
      }
      _parseAsync(UU) {
        const pU = this._parse(UU);
        return Promise.resolve(pU)
      }
      parse(UU, pU) {
        const aU = this.safeParse(UU, pU);
        if (aU.success) return aU.data;
        throw aU.error
      }
      safeParse(UU, pU) {
        var aU;
        const EU = {
            common: {
              issues: [],
              async: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.async) && void 0 !== aU && aU,
              contextualErrorMap: null === pU || void 0 === pU ? void 0 : pU.errorMap
            },
            path: (null === pU || void 0 === pU ? void 0 : pU.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: UU,
            parsedType: nU(UU)
          },
          cU = this._parseSync({
            data: UU,
            path: EU.path,
            parent: EU
          });
        return NU(EU, cU)
      }
      async parseAsync(UU, pU) {
        const aU = await this.safeParseAsync(UU, pU);
        if (aU.success) return aU.data;
        throw aU.error
      }
      async safeParseAsync(UU, pU) {
        const aU = {
            common: {
              issues: [],
              contextualErrorMap: null === pU || void 0 === pU ? void 0 : pU.errorMap,
              async: !0
            },
            path: (null === pU || void 0 === pU ? void 0 : pU.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: UU,
            parsedType: nU(UU)
          },
          EU = this._parse({
            data: UU,
            path: aU.path,
            parent: aU
          }),
          cU = await (IU(EU) ? EU : Promise.resolve(EU));
        return NU(aU, cU)
      }
      refine(UU, pU) {
        const aU = UU => "string" === typeof pU || "undefined" === typeof pU ? {
          message: pU
        } : "function" === typeof pU ? pU(UU) : pU;
        return this._refinement(((pU, EU) => {
          const cU = UU(pU),
            XU = () => EU.addIssue({
              code: MU.custom,
              ...aU(pU)
            });
          return "undefined" !== typeof Promise && cU instanceof Promise ? cU.then((UU => !!UU || (XU(), !1))) : !!cU || (XU(), !1)
        }))
      }
      refinement(UU, pU) {
        return this._refinement(((aU, EU) => !!UU(aU) || (EU.addIssue("function" === typeof pU ? pU(aU, EU) : pU), !1)))
      }
      _refinement(UU) {
        return new Np({
          schema: this,
          typeName: op.ZodEffects,
          effect: {
            type: "refinement",
            refinement: UU
          }
        })
      }
      superRefine(UU) {
        return this._refinement(UU)
      }
      optional() {
        return Lp.create(this, this._def)
      }
      nullable() {
        return Gp.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Kp.create(this, this._def)
      }
      promise() {
        return Yp.create(this, this._def)
      }
      or(UU) {
        return Cp.create([this, UU], this._def)
      }
      and(UU) {
        return Wp.create(this, UU, this._def)
      }
      transform(UU) {
        return new Np({
          ...LU(this._def),
          schema: this,
          typeName: op.ZodEffects,
          effect: {
            type: "transform",
            transform: UU
          }
        })
      }
      default (UU) {
        const pU = "function" === typeof UU ? UU : () => UU;
        return new Sp({
          ...LU(this._def),
          innerType: this,
          defaultValue: pU,
          typeName: op.ZodDefault
        })
      }
      brand() {
        return new Qp({
          typeName: op.ZodBranded,
          type: this,
          ...LU(this._def)
        })
      } catch (UU) {
        const pU = "function" === typeof UU ? UU : () => UU;
        return new ip({
          ...LU(this._def),
          innerType: this,
          catchValue: pU,
          typeName: op.ZodCatch
        })
      }
      describe(UU) {
        return new(0, this.constructor)({
          ...this._def,
          description: UU
        })
      }
      pipe(UU) {
        return tp.create(this, UU)
      }
      readonly() {
        return Jp.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const SU = /^c[^\s-]{8,}$/i,
      iU = /^[0-9a-z]+$/,
      jU = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      eU = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      QU = /^[a-z0-9_-]{21}$/i,
      tU = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      JU = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let yU;
    const kU = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      oU = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      gU = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      mU = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      wU = new RegExp(`^${mU}$`);

    function OU(UU) {
      let pU = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return UU.precision ? pU = `${pU}\\.\\d{${UU.precision}}` : null == UU.precision && (pU = `${pU}(\\.\\d+)?`), pU
    }

    function Up(UU) {
      let pU = `${mU}T${OU(UU)}`;
      const aU = [];
      return aU.push(UU.local ? "Z?" : "Z"), UU.offset && aU.push("([+-]\\d{2}:?\\d{2})"), pU = `${pU}(${aU.join("|")})`, new RegExp(`^${pU}$`)
    }

    function pp(UU, pU) {
      return !("v4" !== pU && pU || !kU.test(UU)) || !("v6" !== pU && pU || !oU.test(UU))
    }
    class ap extends GU {
      _parse(UU) {
        this._def.coerce && (UU.data = String(UU.data));
        if (this._getType(UU) !== AU.string) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.string,
            received: pU.parsedType
          }), WU
        }
        const pU = new fU;
        let aU;
        for (const cU of this._def.checks)
          if ("min" === cU.kind) UU.data.length < cU.value && (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
            code: MU.too_small,
            minimum: cU.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: cU.message
          }), pU.kF());
          else if ("max" === cU.kind) UU.data.length > cU.value && (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          code: MU.too_big,
          maximum: cU.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: cU.message
        }), pU.kF());
        else if ("length" === cU.kind) {
          const EU = UU.data.length > cU.value,
            XU = UU.data.length < cU.value;
          (EU || XU) && (aU = this._getOrReturnCtx(UU, aU), EU ? TU(aU, {
            code: MU.too_big,
            maximum: cU.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: cU.message
          }) : XU && TU(aU, {
            code: MU.too_small,
            minimum: cU.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: cU.message
          }), pU.kF())
        } else if ("email" === cU.kind) JU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "email",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("emoji" === cU.kind) yU || (yU = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), yU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "emoji",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("uuid" === cU.kind) eU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "uuid",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("nanoid" === cU.kind) QU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "nanoid",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("cuid" === cU.kind) SU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "cuid",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("cuid2" === cU.kind) iU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "cuid2",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("ulid" === cU.kind) jU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "ulid",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF());
        else if ("url" === cU.kind) try {
          new URL(UU.data)
        } catch (EU) {
          aU = this._getOrReturnCtx(UU, aU), TU(aU, {
            validation: "url",
            code: MU.invalid_string,
            message: cU.message
          }), pU.kF()
        } else if ("regex" === cU.kind) {
          cU.regex.lastIndex = 0;
          cU.regex.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
            validation: "regex",
            code: MU.invalid_string,
            message: cU.message
          }), pU.kF())
        } else if ("trim" === cU.kind) UU.data = UU.data.trim();
        else if ("includes" === cU.kind) UU.data.includes(cU.value, cU.position) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          code: MU.invalid_string,
          validation: {
            includes: cU.value,
            position: cU.position
          },
          message: cU.message
        }), pU.kF());
        else if ("toLowerCase" === cU.kind) UU.data = UU.data.toLowerCase();
        else if ("toUpperCase" === cU.kind) UU.data = UU.data.toUpperCase();
        else if ("startsWith" === cU.kind) UU.data.startsWith(cU.value) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          code: MU.invalid_string,
          validation: {
            startsWith: cU.value
          },
          message: cU.message
        }), pU.kF());
        else if ("endsWith" === cU.kind) UU.data.endsWith(cU.value) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          code: MU.invalid_string,
          validation: {
            endsWith: cU.value
          },
          message: cU.message
        }), pU.kF());
        else if ("datetime" === cU.kind) {
          Up(cU).test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
            code: MU.invalid_string,
            validation: "datetime",
            message: cU.message
          }), pU.kF())
        } else if ("date" === cU.kind) {
          wU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
            code: MU.invalid_string,
            validation: "date",
            message: cU.message
          }), pU.kF())
        } else if ("time" === cU.kind) {
          new RegExp(`^${OU(cU)}$`).test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
            code: MU.invalid_string,
            validation: "time",
            message: cU.message
          }), pU.kF())
        } else "duration" === cU.kind ? tU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "duration",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF()) : "ip" === cU.kind ? pp(UU.data, cU.version) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "ip",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF()) : "base64" === cU.kind ? gU.test(UU.data) || (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          validation: "base64",
          code: MU.invalid_string,
          message: cU.message
        }), pU.kF()) : sU.assertNever(cU);
        return {
          status: pU.value,
          value: UU.data
        }
      }
      _regex(UU, pU, aU) {
        return this.refinement((pU => UU.test(pU)), {
          validation: pU,
          code: MU.invalid_string,
          ...zU.errToObj(aU)
        })
      }
      _addCheck(UU) {
        return new ap({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      email(UU) {
        return this._addCheck({
          kind: "email",
          ...zU.errToObj(UU)
        })
      }
      url(UU) {
        return this._addCheck({
          kind: "url",
          ...zU.errToObj(UU)
        })
      }
      emoji(UU) {
        return this._addCheck({
          kind: "emoji",
          ...zU.errToObj(UU)
        })
      }
      uuid(UU) {
        return this._addCheck({
          kind: "uuid",
          ...zU.errToObj(UU)
        })
      }
      nanoid(UU) {
        return this._addCheck({
          kind: "nanoid",
          ...zU.errToObj(UU)
        })
      }
      cuid(UU) {
        return this._addCheck({
          kind: "cuid",
          ...zU.errToObj(UU)
        })
      }
      cuid2(UU) {
        return this._addCheck({
          kind: "cuid2",
          ...zU.errToObj(UU)
        })
      }
      ulid(UU) {
        return this._addCheck({
          kind: "ulid",
          ...zU.errToObj(UU)
        })
      }
      base64(UU) {
        return this._addCheck({
          kind: "base64",
          ...zU.errToObj(UU)
        })
      }
      ip(UU) {
        return this._addCheck({
          kind: "ip",
          ...zU.errToObj(UU)
        })
      }
      datetime(UU) {
        var pU, aU;
        return "string" === typeof UU ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: UU
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === UU || void 0 === UU ? void 0 : UU.precision) ? null : null === UU || void 0 === UU ? void 0 : UU.precision,
          offset: null !== (pU = null === UU || void 0 === UU ? void 0 : UU.offset) && void 0 !== pU && pU,
          local: null !== (aU = null === UU || void 0 === UU ? void 0 : UU.local) && void 0 !== aU && aU,
          ...zU.errToObj(null === UU || void 0 === UU ? void 0 : UU.message)
        })
      }
      date(UU) {
        return this._addCheck({
          kind: "date",
          message: UU
        })
      }
      time(UU) {
        return "string" === typeof UU ? this._addCheck({
          kind: "time",
          precision: null,
          message: UU
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === UU || void 0 === UU ? void 0 : UU.precision) ? null : null === UU || void 0 === UU ? void 0 : UU.precision,
          ...zU.errToObj(null === UU || void 0 === UU ? void 0 : UU.message)
        })
      }
      duration(UU) {
        return this._addCheck({
          kind: "duration",
          ...zU.errToObj(UU)
        })
      }
      regex(UU, pU) {
        return this._addCheck({
          kind: "regex",
          regex: UU,
          ...zU.errToObj(pU)
        })
      }
      includes(UU, pU) {
        return this._addCheck({
          kind: "includes",
          value: UU,
          position: null === pU || void 0 === pU ? void 0 : pU.position,
          ...zU.errToObj(null === pU || void 0 === pU ? void 0 : pU.message)
        })
      }
      startsWith(UU, pU) {
        return this._addCheck({
          kind: "startsWith",
          value: UU,
          ...zU.errToObj(pU)
        })
      }
      endsWith(UU, pU) {
        return this._addCheck({
          kind: "endsWith",
          value: UU,
          ...zU.errToObj(pU)
        })
      }
      min(UU, pU) {
        return this._addCheck({
          kind: "min",
          value: UU,
          ...zU.errToObj(pU)
        })
      }
      max(UU, pU) {
        return this._addCheck({
          kind: "max",
          value: UU,
          ...zU.errToObj(pU)
        })
      }
      length(UU, pU) {
        return this._addCheck({
          kind: "length",
          value: UU,
          ...zU.errToObj(pU)
        })
      }
      nonempty(UU) {
        return this.min(1, zU.errToObj(UU))
      }
      trim() {
        return new ap({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new ap({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new ap({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((UU => "datetime" === UU.kind))
      }
      get isDate() {
        return !!this._def.checks.find((UU => "date" === UU.kind))
      }
      get isTime() {
        return !!this._def.checks.find((UU => "time" === UU.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((UU => "duration" === UU.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((UU => "email" === UU.kind))
      }
      get isURL() {
        return !!this._def.checks.find((UU => "url" === UU.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((UU => "emoji" === UU.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((UU => "uuid" === UU.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((UU => "nanoid" === UU.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((UU => "cuid" === UU.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((UU => "cuid2" === UU.kind))
      }
      get isULID() {
        return !!this._def.checks.find((UU => "ulid" === UU.kind))
      }
      get isIP() {
        return !!this._def.checks.find((UU => "ip" === UU.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((UU => "base64" === UU.kind))
      }
      get minLength() {
        let UU = null;
        for (const pU of this._def.checks) "min" === pU.kind && (null === UU || pU.value > UU) && (UU = pU.value);
        return UU
      }
      get maxLength() {
        let UU = null;
        for (const pU of this._def.checks) "max" === pU.kind && (null === UU || pU.value < UU) && (UU = pU.value);
        return UU
      }
    }

    function Ep(UU, pU) {
      const aU = (UU.toString().split(".")[1] || "").length,
        EU = (pU.toString().split(".")[1] || "").length,
        cU = aU > EU ? aU : EU;
      return parseInt(UU.toFixed(cU).replace(".", "")) % parseInt(pU.toFixed(cU).replace(".", "")) / Math.pow(10, cU)
    }
    ap.create = UU => {
      var pU;
      return new ap({
        checks: [],
        typeName: op.ZodString,
        coerce: null !== (pU = null === UU || void 0 === UU ? void 0 : UU.coerce) && void 0 !== pU && pU,
        ...LU(UU)
      })
    };
    class cp extends GU {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(UU) {
        this._def.coerce && (UU.data = Number(UU.data));
        if (this._getType(UU) !== AU.number) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.number,
            received: pU.parsedType
          }), WU
        }
        let pU;
        const aU = new fU;
        for (const EU of this._def.checks)
          if ("int" === EU.kind) sU.isInteger(UU.data) || (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
            code: MU.invalid_type,
            expected: "integer",
            received: "float",
            message: EU.message
          }), aU.kF());
          else if ("min" === EU.kind) {
          (EU.inclusive ? UU.data < EU.value : UU.data <= EU.value) && (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
            code: MU.too_small,
            minimum: EU.value,
            type: "number",
            inclusive: EU.inclusive,
            exact: !1,
            message: EU.message
          }), aU.kF())
        } else if ("max" === EU.kind) {
          (EU.inclusive ? UU.data > EU.value : UU.data >= EU.value) && (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
            code: MU.too_big,
            maximum: EU.value,
            type: "number",
            inclusive: EU.inclusive,
            exact: !1,
            message: EU.message
          }), aU.kF())
        } else "multipleOf" === EU.kind ? 0 !== Ep(UU.data, EU.value) && (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
          code: MU.not_multiple_of,
          multipleOf: EU.value,
          message: EU.message
        }), aU.kF()) : "finite" === EU.kind ? Number.isFinite(UU.data) || (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
          code: MU.not_finite,
          message: EU.message
        }), aU.kF()) : sU.assertNever(EU);
        return {
          status: aU.value,
          value: UU.data
        }
      }
      gte(UU, pU) {
        return this.setLimit("min", UU, !0, zU.toString(pU))
      }
      gt(UU, pU) {
        return this.setLimit("min", UU, !1, zU.toString(pU))
      }
      lte(UU, pU) {
        return this.setLimit("max", UU, !0, zU.toString(pU))
      }
      lt(UU, pU) {
        return this.setLimit("max", UU, !1, zU.toString(pU))
      }
      setLimit(UU, pU, aU, EU) {
        return new cp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: UU,
            value: pU,
            inclusive: aU,
            message: zU.toString(EU)
          }]
        })
      }
      _addCheck(UU) {
        return new cp({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      int(UU) {
        return this._addCheck({
          kind: "int",
          message: zU.toString(UU)
        })
      }
      positive(UU) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: zU.toString(UU)
        })
      }
      negative(UU) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: zU.toString(UU)
        })
      }
      nonpositive(UU) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: zU.toString(UU)
        })
      }
      nonnegative(UU) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: zU.toString(UU)
        })
      }
      multipleOf(UU, pU) {
        return this._addCheck({
          kind: "multipleOf",
          value: UU,
          message: zU.toString(pU)
        })
      }
      finite(UU) {
        return this._addCheck({
          kind: "finite",
          message: zU.toString(UU)
        })
      }
      safe(UU) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: zU.toString(UU)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: zU.toString(UU)
        })
      }
      get minValue() {
        let UU = null;
        for (const pU of this._def.checks) "min" === pU.kind && (null === UU || pU.value > UU) && (UU = pU.value);
        return UU
      }
      get maxValue() {
        let UU = null;
        for (const pU of this._def.checks) "max" === pU.kind && (null === UU || pU.value < UU) && (UU = pU.value);
        return UU
      }
      get isInt() {
        return !!this._def.checks.find((UU => "int" === UU.kind || "multipleOf" === UU.kind && sU.isInteger(UU.value)))
      }
      get isFinite() {
        let UU = null,
          pU = null;
        for (const aU of this._def.checks) {
          if ("finite" === aU.kind || "int" === aU.kind || "multipleOf" === aU.kind) return !0;
          "min" === aU.kind ? (null === pU || aU.value > pU) && (pU = aU.value) : "max" === aU.kind && (null === UU || aU.value < UU) && (UU = aU.value)
        }
        return Number.isFinite(pU) && Number.isFinite(UU)
      }
    }
    cp.create = UU => new cp({
      checks: [],
      typeName: op.ZodNumber,
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      ...LU(UU)
    });
    class Xp extends GU {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(UU) {
        this._def.coerce && (UU.data = BigInt(UU.data));
        if (this._getType(UU) !== AU.bigint) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.bigint,
            received: pU.parsedType
          }), WU
        }
        let pU;
        const aU = new fU;
        for (const EU of this._def.checks)
          if ("min" === EU.kind) {
            (EU.inclusive ? UU.data < EU.value : UU.data <= EU.value) && (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
              code: MU.too_small,
              type: "bigint",
              minimum: EU.value,
              inclusive: EU.inclusive,
              message: EU.message
            }), aU.kF())
          } else if ("max" === EU.kind) {
          (EU.inclusive ? UU.data > EU.value : UU.data >= EU.value) && (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
            code: MU.too_big,
            type: "bigint",
            maximum: EU.value,
            inclusive: EU.inclusive,
            message: EU.message
          }), aU.kF())
        } else "multipleOf" === EU.kind ? UU.data % EU.value !== BigInt(0) && (pU = this._getOrReturnCtx(UU, pU), TU(pU, {
          code: MU.not_multiple_of,
          multipleOf: EU.value,
          message: EU.message
        }), aU.kF()) : sU.assertNever(EU);
        return {
          status: aU.value,
          value: UU.data
        }
      }
      gte(UU, pU) {
        return this.setLimit("min", UU, !0, zU.toString(pU))
      }
      gt(UU, pU) {
        return this.setLimit("min", UU, !1, zU.toString(pU))
      }
      lte(UU, pU) {
        return this.setLimit("max", UU, !0, zU.toString(pU))
      }
      lt(UU, pU) {
        return this.setLimit("max", UU, !1, zU.toString(pU))
      }
      setLimit(UU, pU, aU, EU) {
        return new Xp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: UU,
            value: pU,
            inclusive: aU,
            message: zU.toString(EU)
          }]
        })
      }
      _addCheck(UU) {
        return new Xp({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      positive(UU) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: zU.toString(UU)
        })
      }
      negative(UU) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: zU.toString(UU)
        })
      }
      nonpositive(UU) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: zU.toString(UU)
        })
      }
      nonnegative(UU) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: zU.toString(UU)
        })
      }
      multipleOf(UU, pU) {
        return this._addCheck({
          kind: "multipleOf",
          value: UU,
          message: zU.toString(pU)
        })
      }
      get minValue() {
        let UU = null;
        for (const pU of this._def.checks) "min" === pU.kind && (null === UU || pU.value > UU) && (UU = pU.value);
        return UU
      }
      get maxValue() {
        let UU = null;
        for (const pU of this._def.checks) "max" === pU.kind && (null === UU || pU.value < UU) && (UU = pU.value);
        return UU
      }
    }
    Xp.create = UU => {
      var pU;
      return new Xp({
        checks: [],
        typeName: op.ZodBigInt,
        coerce: null !== (pU = null === UU || void 0 === UU ? void 0 : UU.coerce) && void 0 !== pU && pU,
        ...LU(UU)
      })
    };
    class dp extends GU {
      _parse(UU) {
        this._def.coerce && (UU.data = Boolean(UU.data));
        if (this._getType(UU) !== AU.boolean) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.boolean,
            received: pU.parsedType
          }), WU
        }
        return lU(UU.data)
      }
    }
    dp.create = UU => new dp({
      typeName: op.ZodBoolean,
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      ...LU(UU)
    });
    class Hp extends GU {
      _parse(UU) {
        this._def.coerce && (UU.data = new Date(UU.data));
        if (this._getType(UU) !== AU.date) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.date,
            received: pU.parsedType
          }), WU
        }
        if (isNaN(UU.data.getTime())) {
          return TU(this._getOrReturnCtx(UU), {
            code: MU.invalid_date
          }), WU
        }
        const pU = new fU;
        let aU;
        for (const EU of this._def.checks) "min" === EU.kind ? UU.data.getTime() < EU.value && (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          code: MU.too_small,
          message: EU.message,
          inclusive: !0,
          exact: !1,
          minimum: EU.value,
          type: "date"
        }), pU.kF()) : "max" === EU.kind ? UU.data.getTime() > EU.value && (aU = this._getOrReturnCtx(UU, aU), TU(aU, {
          code: MU.too_big,
          message: EU.message,
          inclusive: !0,
          exact: !1,
          maximum: EU.value,
          type: "date"
        }), pU.kF()) : sU.assertNever(EU);
        return {
          status: pU.value,
          value: new Date(UU.data.getTime())
        }
      }
      _addCheck(UU) {
        return new Hp({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      min(UU, pU) {
        return this._addCheck({
          kind: "min",
          value: UU.getTime(),
          message: zU.toString(pU)
        })
      }
      max(UU, pU) {
        return this._addCheck({
          kind: "max",
          value: UU.getTime(),
          message: zU.toString(pU)
        })
      }
      get minDate() {
        let UU = null;
        for (const pU of this._def.checks) "min" === pU.kind && (null === UU || pU.value > UU) && (UU = pU.value);
        return null != UU ? new Date(UU) : null
      }
      get maxDate() {
        let UU = null;
        for (const pU of this._def.checks) "max" === pU.kind && (null === UU || pU.value < UU) && (UU = pU.value);
        return null != UU ? new Date(UU) : null
      }
    }
    Hp.create = UU => new Hp({
      checks: [],
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      typeName: op.ZodDate,
      ...LU(UU)
    });
    class sp extends GU {
      _parse(UU) {
        if (this._getType(UU) !== AU.symbol) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.symbol,
            received: pU.parsedType
          }), WU
        }
        return lU(UU.data)
      }
    }
    sp.create = UU => new sp({
      typeName: op.ZodSymbol,
      ...LU(UU)
    });
    class hp extends GU {
      _parse(UU) {
        if (this._getType(UU) !== AU.undefined) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.undefined,
            received: pU.parsedType
          }), WU
        }
        return lU(UU.data)
      }
    }
    hp.create = UU => new hp({
      typeName: op.ZodUndefined,
      ...LU(UU)
    });
    class Dp extends GU {
      _parse(UU) {
        if (this._getType(UU) !== AU.null) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.null,
            received: pU.parsedType
          }), WU
        }
        return lU(UU.data)
      }
    }
    Dp.create = UU => new Dp({
      typeName: op.ZodNull,
      ...LU(UU)
    });
    class vp extends GU {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(UU) {
        return lU(UU.data)
      }
    }
    vp.create = UU => new vp({
      typeName: op.ZodAny,
      ...LU(UU)
    });
    class Ap extends GU {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(UU) {
        return lU(UU.data)
      }
    }
    Ap.create = UU => new Ap({
      typeName: op.ZodUnknown,
      ...LU(UU)
    });
    class np extends GU {
      _parse(UU) {
        const pU = this._getOrReturnCtx(UU);
        return TU(pU, {
          code: MU.invalid_type,
          expected: AU.never,
          received: pU.parsedType
        }), WU
      }
    }
    np.create = UU => new np({
      typeName: op.ZodNever,
      ...LU(UU)
    });
    class Mp extends GU {
      _parse(UU) {
        if (this._getType(UU) !== AU.undefined) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.void,
            received: pU.parsedType
          }), WU
        }
        return lU(UU.data)
      }
    }
    Mp.create = UU => new Mp({
      typeName: op.ZodVoid,
      ...LU(UU)
    });
    class Kp extends GU {
      _parse(UU) {
        const {
          ctx: pU,
          status: aU
        } = this._processInputParams(UU), EU = this._def;
        if (pU.parsedType !== AU.array) return TU(pU, {
          code: MU.invalid_type,
          expected: AU.array,
          received: pU.parsedType
        }), WU;
        if (null !== EU.exactLength) {
          const UU = pU.data.length > EU.exactLength.value,
            cU = pU.data.length < EU.exactLength.value;
          (UU || cU) && (TU(pU, {
            code: UU ? MU.too_big : MU.too_small,
            minimum: cU ? EU.exactLength.value : void 0,
            maximum: UU ? EU.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: EU.exactLength.message
          }), aU.kF())
        }
        if (null !== EU.minLength && pU.data.length < EU.minLength.value && (TU(pU, {
            code: MU.too_small,
            minimum: EU.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: EU.minLength.message
          }), aU.kF()), null !== EU.maxLength && pU.data.length > EU.maxLength.value && (TU(pU, {
            code: MU.too_big,
            maximum: EU.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: EU.maxLength.message
          }), aU.kF()), pU.common.async) return Promise.all([...pU.data].map(((UU, aU) => EU.type._parseAsync(new YU(pU, UU, pU.path, aU))))).then((UU => fU.mergeArray(aU, UU)));
        const cU = [...pU.data].map(((UU, aU) => EU.type._parseSync(new YU(pU, UU, pU.path, aU))));
        return fU.mergeArray(aU, cU)
      }
      get element() {
        return this._def.type
      }
      min(UU, pU) {
        return new Kp({
          ...this._def,
          minLength: {
            value: UU,
            message: zU.toString(pU)
          }
        })
      }
      max(UU, pU) {
        return new Kp({
          ...this._def,
          maxLength: {
            value: UU,
            message: zU.toString(pU)
          }
        })
      }
      length(UU, pU) {
        return new Kp({
          ...this._def,
          exactLength: {
            value: UU,
            message: zU.toString(pU)
          }
        })
      }
      nonempty(UU) {
        return this.min(1, UU)
      }
    }

    function Vp(UU) {
      if (UU instanceof bp) {
        const pU = {};
        for (const aU in UU.shape) {
          const EU = UU.shape[aU];
          pU[aU] = Lp.create(Vp(EU))
        }
        return new bp({
          ...UU._def,
          shape: () => pU
        })
      }
      return UU instanceof Kp ? new Kp({
        ...UU._def,
        type: Vp(UU.element)
      }) : UU instanceof Lp ? Lp.create(Vp(UU.unwrap())) : UU instanceof Gp ? Gp.create(Vp(UU.unwrap())) : UU instanceof qp ? qp.create(UU.items.map((UU => Vp(UU)))) : UU
    }
    Kp.create = (UU, pU) => new Kp({
      type: UU,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: op.ZodArray,
      ...LU(pU)
    });
    class bp extends GU {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const UU = this._def.shape(),
          pU = sU.objectKeys(UU);
        return this._cached = {
          shape: UU,
          keys: pU
        }
      }
      _parse(UU) {
        if (this._getType(UU) !== AU.object) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.object,
            received: pU.parsedType
          }), WU
        }
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU), {
          shape: EU,
          keys: cU
        } = this._getCached(), XU = [];
        if (!(this._def.catchall instanceof np && "strip" === this._def.unknownKeys))
          for (const HU in aU.data) cU.includes(HU) || XU.push(HU);
        const dU = [];
        for (const HU of cU) {
          const UU = EU[HU],
            pU = aU.data[HU];
          dU.push({
            key: {
              status: "valid",
              value: HU
            },
            value: UU._parse(new YU(aU, pU, aU.path, HU)),
            alwaysSet: HU in aU.data
          })
        }
        if (this._def.catchall instanceof np) {
          const UU = this._def.unknownKeys;
          if ("passthrough" === UU)
            for (const pU of XU) dU.push({
              key: {
                status: "valid",
                value: pU
              },
              value: {
                status: "valid",
                value: aU.data[pU]
              }
            });
          else if ("strict" === UU) XU.length > 0 && (TU(aU, {
            code: MU.unrecognized_keys,
            keys: XU
          }), pU.kF());
          else if ("strip" !== UU) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const UU = this._def.catchall;
          for (const pU of XU) {
            const EU = aU.data[pU];
            dU.push({
              key: {
                status: "valid",
                value: pU
              },
              value: UU._parse(new YU(aU, EU, aU.path, pU)),
              alwaysSet: pU in aU.data
            })
          }
        }
        return aU.common.async ? Promise.resolve().then((async () => {
          const UU = [];
          for (const pU of dU) {
            const aU = await pU.key,
              EU = await pU.value;
            UU.push({
              key: aU,
              value: EU,
              alwaysSet: pU.alwaysSet
            })
          }
          return UU
        })).then((UU => fU.mergeObjectSync(pU, UU))) : fU.mergeObjectSync(pU, dU)
      }
      get shape() {
        return this._def.shape()
      }
      strict(UU) {
        return zU.errToObj, new bp({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== UU ? {
            errorMap: (pU, aU) => {
              var EU, cU, XU, dU;
              const HU = null !== (XU = null === (cU = (EU = this._def).errorMap) || void 0 === cU ? void 0 : cU.call(EU, pU, aU).message) && void 0 !== XU ? XU : aU.defaultError;
              return "unrecognized_keys" === pU.code ? {
                message: null !== (dU = zU.errToObj(UU).message) && void 0 !== dU ? dU : HU
              } : {
                message: HU
              }
            }
          } : {}
        })
      }
      strip() {
        return new bp({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new bp({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(UU) {
        return new bp({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...UU
          })
        })
      }
      merge(UU) {
        return new bp({
          unknownKeys: UU._def.unknownKeys,
          catchall: UU._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...UU._def.shape()
          }),
          typeName: op.ZodObject
        })
      }
      setKey(UU, pU) {
        return this.augment({
          [UU]: pU
        })
      }
      catchall(UU) {
        return new bp({
          ...this._def,
          catchall: UU
        })
      }
      mM(UU) {
        const pU = {};
        return sU.objectKeys(UU).forEach((aU => {
          UU[aU] && this.shape[aU] && (pU[aU] = this.shape[aU])
        })), new bp({
          ...this._def,
          shape: () => pU
        })
      }
      omit(UU) {
        const pU = {};
        return sU.objectKeys(this.shape).forEach((aU => {
          UU[aU] || (pU[aU] = this.shape[aU])
        })), new bp({
          ...this._def,
          shape: () => pU
        })
      }
      deepPartial() {
        return Vp(this)
      }
      partial(UU) {
        const pU = {};
        return sU.objectKeys(this.shape).forEach((aU => {
          const EU = this.shape[aU];
          UU && !UU[aU] ? pU[aU] = EU : pU[aU] = EU.optional()
        })), new bp({
          ...this._def,
          shape: () => pU
        })
      }
      required(UU) {
        const pU = {};
        return sU.objectKeys(this.shape).forEach((aU => {
          if (UU && !UU[aU]) pU[aU] = this.shape[aU];
          else {
            let UU = this.shape[aU];
            for (; UU instanceof Lp;) UU = UU._def.innerType;
            pU[aU] = UU
          }
        })), new bp({
          ...this._def,
          shape: () => pU
        })
      }
      keyof() {
        return xp(sU.objectKeys(this.shape))
      }
    }
    bp.create = (UU, pU) => new bp({
      shape: () => UU,
      unknownKeys: "strip",
      catchall: np.create(),
      typeName: op.ZodObject,
      ...LU(pU)
    }), bp.strictCreate = (UU, pU) => new bp({
      shape: () => UU,
      unknownKeys: "strict",
      catchall: np.create(),
      typeName: op.ZodObject,
      ...LU(pU)
    }), bp.lazycreate = (UU, pU) => new bp({
      shape: UU,
      unknownKeys: "strip",
      catchall: np.create(),
      typeName: op.ZodObject,
      ...LU(pU)
    });
    class Cp extends GU {
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU), aU = this._def.options;
        if (pU.common.async) return Promise.all(aU.map((async UU => {
          const aU = {
            ...pU,
            common: {
              ...pU.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await UU._parseAsync({
              data: pU.data,
              path: pU.path,
              parent: aU
            }),
            ctx: aU
          }
        }))).then((function(UU) {
          for (const pU of UU)
            if ("valid" === pU.result.status) return pU.result;
          for (const EU of UU)
            if ("kF" === EU.result.status) return pU.common.issues.push(...EU.ctx.common.issues), EU.result;
          const aU = UU.map((UU => new KU(UU.ctx.common.issues)));
          return TU(pU, {
            code: MU.invalid_union,
            unionErrors: aU
          }), WU
        }));
        {
          let UU;
          const EU = [];
          for (const XU of aU) {
            const aU = {
                ...pU,
                common: {
                  ...pU.common,
                  issues: []
                },
                parent: null
              },
              cU = XU._parseSync({
                data: pU.data,
                path: pU.path,
                parent: aU
              });
            if ("valid" === cU.status) return cU;
            "kF" !== cU.status || UU || (UU = {
              result: cU,
              ctx: aU
            }), aU.common.issues.length && EU.push(aU.common.issues)
          }
          if (UU) return pU.common.issues.push(...UU.ctx.common.issues), UU.result;
          const cU = EU.map((UU => new KU(UU)));
          return TU(pU, {
            code: MU.invalid_union,
            unionErrors: cU
          }), WU
        }
      }
      get options() {
        return this._def.options
      }
    }
    Cp.create = (UU, pU) => new Cp({
      options: UU,
      typeName: op.ZodUnion,
      ...LU(pU)
    });
    const rp = UU => UU instanceof Ip ? rp(UU.schema) : UU instanceof Np ? rp(UU.innerType()) : UU instanceof Zp ? [UU.value] : UU instanceof zp ? UU.options : UU instanceof Bp ? sU.objectValues(UU.enum) : UU instanceof Sp ? rp(UU._def.innerType) : UU instanceof hp ? [void 0] : UU instanceof Dp ? [null] : UU instanceof Lp ? [void 0, ...rp(UU.unwrap())] : UU instanceof Gp ? [null, ...rp(UU.unwrap())] : UU instanceof Qp || UU instanceof Jp ? rp(UU.unwrap()) : UU instanceof ip ? rp(UU._def.innerType) : [];
    class Tp extends GU {
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU);
        if (pU.parsedType !== AU.object) return TU(pU, {
          code: MU.invalid_type,
          expected: AU.object,
          received: pU.parsedType
        }), WU;
        const aU = this.discriminator,
          EU = pU.data[aU],
          cU = this.optionsMap.get(EU);
        return cU ? pU.common.async ? cU._parseAsync({
          data: pU.data,
          path: pU.path,
          parent: pU
        }) : cU._parseSync({
          data: pU.data,
          path: pU.path,
          parent: pU
        }) : (TU(pU, {
          code: MU.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [aU]
        }), WU)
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
      static create(UU, pU, aU) {
        const EU = new Map;
        for (const cU of pU) {
          const pU = rp(cU.shape[UU]);
          if (!pU.length) throw new Error(`A discriminator value for key \`${UU}\` could not be extracted from all schema options`);
          for (const aU of pU) {
            if (EU.has(aU)) throw new Error(`Discriminator property ${String(UU)} has duplicate value ${String(aU)}`);
            EU.set(aU, cU)
          }
        }
        return new Tp({
          typeName: op.ZodDiscriminatedUnion,
          discriminator: UU,
          options: pU,
          optionsMap: EU,
          ...LU(aU)
        })
      }
    }

    function fp(UU, pU) {
      const aU = nU(UU),
        EU = nU(pU);
      if (UU === pU) return {
        valid: !0,
        data: UU
      };
      if (aU === AU.object && EU === AU.object) {
        const aU = sU.objectKeys(pU),
          EU = sU.objectKeys(UU).filter((UU => -1 !== aU.indexOf(UU))),
          cU = {
            ...UU,
            ...pU
          };
        for (const XU of EU) {
          const aU = fp(UU[XU], pU[XU]);
          if (!aU.valid) return {
            valid: !1
          };
          cU[XU] = aU.data
        }
        return {
          valid: !0,
          data: cU
        }
      }
      if (aU === AU.array && EU === AU.array) {
        if (UU.length !== pU.length) return {
          valid: !1
        };
        const aU = [];
        for (let EU = 0; EU < UU.length; EU++) {
          const cU = fp(UU[EU], pU[EU]);
          if (!cU.valid) return {
            valid: !1
          };
          aU.push(cU.data)
        }
        return {
          valid: !0,
          data: aU
        }
      }
      return aU === AU.date && EU === AU.date && +UU === +pU ? {
        valid: !0,
        data: UU
      } : {
        valid: !1
      }
    }
    class Wp extends GU {
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU), EU = (UU, EU) => {
          if (RU(UU) || RU(EU)) return WU;
          const cU = fp(UU.value, EU.value);
          return cU.valid ? ((FU(UU) || FU(EU)) && pU.kF(), {
            status: pU.value,
            value: cU.data
          }) : (TU(aU, {
            code: MU.invalid_intersection_types
          }), WU)
        };
        return aU.common.async ? Promise.all([this._def.left._parseAsync({
          data: aU.data,
          path: aU.path,
          parent: aU
        }), this._def.right._parseAsync({
          data: aU.data,
          path: aU.path,
          parent: aU
        })]).then((UU => {
          let [pU, aU] = UU;
          return EU(pU, aU)
        })) : EU(this._def.left._parseSync({
          data: aU.data,
          path: aU.path,
          parent: aU
        }), this._def.right._parseSync({
          data: aU.data,
          path: aU.path,
          parent: aU
        }))
      }
    }
    Wp.create = (UU, pU, aU) => new Wp({
      left: UU,
      right: pU,
      typeName: op.ZodIntersection,
      ...LU(aU)
    });
    class qp extends GU {
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU);
        if (aU.parsedType !== AU.array) return TU(aU, {
          code: MU.invalid_type,
          expected: AU.array,
          received: aU.parsedType
        }), WU;
        if (aU.data.length < this._def.items.length) return TU(aU, {
          code: MU.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), WU;
        !this._def.rest && aU.data.length > this._def.items.length && (TU(aU, {
          code: MU.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), pU.kF());
        const EU = [...aU.data].map(((UU, pU) => {
          const EU = this._def.items[pU] || this._def.rest;
          return EU ? EU._parse(new YU(aU, UU, aU.path, pU)) : null
        })).filter((UU => !!UU));
        return aU.common.async ? Promise.all(EU).then((UU => fU.mergeArray(pU, UU))) : fU.mergeArray(pU, EU)
      }
      get items() {
        return this._def.items
      }
      rest(UU) {
        return new qp({
          ...this._def,
          rest: UU
        })
      }
    }
    qp.create = (UU, pU) => {
      if (!Array.isArray(UU)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new qp({
        items: UU,
        typeName: op.ZodTuple,
        rest: null,
        ...LU(pU)
      })
    };
    class lp extends GU {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU);
        if (aU.parsedType !== AU.object) return TU(aU, {
          code: MU.invalid_type,
          expected: AU.object,
          received: aU.parsedType
        }), WU;
        const EU = [],
          cU = this._def.keyType,
          XU = this._def.valueType;
        for (const dU in aU.data) EU.push({
          key: cU._parse(new YU(aU, dU, aU.path, dU)),
          value: XU._parse(new YU(aU, aU.data[dU], aU.path, dU)),
          alwaysSet: dU in aU.data
        });
        return aU.common.async ? fU.mergeObjectAsync(pU, EU) : fU.mergeObjectSync(pU, EU)
      }
      get element() {
        return this._def.valueType
      }
      static create(UU, pU, aU) {
        return new lp(pU instanceof GU ? {
          keyType: UU,
          valueType: pU,
          typeName: op.ZodRecord,
          ...LU(aU)
        } : {
          keyType: ap.create(),
          valueType: UU,
          typeName: op.ZodRecord,
          ...LU(pU)
        })
      }
    }
    class Rp extends GU {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU);
        if (aU.parsedType !== AU.map) return TU(aU, {
          code: MU.invalid_type,
          expected: AU.map,
          received: aU.parsedType
        }), WU;
        const EU = this._def.keyType,
          cU = this._def.valueType,
          XU = [...aU.data.entries()].map(((UU, pU) => {
            let [XU, dU] = UU;
            return {
              key: EU._parse(new YU(aU, XU, aU.path, [pU, "key"])),
              value: cU._parse(new YU(aU, dU, aU.path, [pU, "value"]))
            }
          }));
        if (aU.common.async) {
          const UU = new Map;
          return Promise.resolve().then((async () => {
            for (const aU of XU) {
              const EU = await aU.key,
                cU = await aU.value;
              if ("aborted" === EU.status || "aborted" === cU.status) return WU;
              "kF" !== EU.status && "kF" !== cU.status || pU.kF(), UU.set(EU.value, cU.value)
            }
            return {
              status: pU.value,
              value: UU
            }
          }))
        } {
          const UU = new Map;
          for (const aU of XU) {
            const EU = aU.key,
              cU = aU.value;
            if ("aborted" === EU.status || "aborted" === cU.status) return WU;
            "kF" !== EU.status && "kF" !== cU.status || pU.kF(), UU.set(EU.value, cU.value)
          }
          return {
            status: pU.value,
            value: UU
          }
        }
      }
    }
    Rp.create = (UU, pU, aU) => new Rp({
      valueType: pU,
      keyType: UU,
      typeName: op.ZodMap,
      ...LU(aU)
    });
    class Fp extends GU {
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU);
        if (aU.parsedType !== AU.set) return TU(aU, {
          code: MU.invalid_type,
          expected: AU.set,
          received: aU.parsedType
        }), WU;
        const EU = this._def;
        null !== EU.minSize && aU.data.size < EU.minSize.value && (TU(aU, {
          code: MU.too_small,
          minimum: EU.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: EU.minSize.message
        }), pU.kF()), null !== EU.maxSize && aU.data.size > EU.maxSize.value && (TU(aU, {
          code: MU.too_big,
          maximum: EU.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: EU.maxSize.message
        }), pU.kF());
        const cU = this._def.valueType;

        function XU(UU) {
          const aU = new Set;
          for (const EU of UU) {
            if ("aborted" === EU.status) return WU;
            "kF" === EU.status && pU.kF(), aU.add(EU.value)
          }
          return {
            status: pU.value,
            value: aU
          }
        }
        const dU = [...aU.data.values()].map(((UU, pU) => cU._parse(new YU(aU, UU, aU.path, pU))));
        return aU.common.async ? Promise.all(dU).then((UU => XU(UU))) : XU(dU)
      }
      min(UU, pU) {
        return new Fp({
          ...this._def,
          minSize: {
            value: UU,
            message: zU.toString(pU)
          }
        })
      }
      max(UU, pU) {
        return new Fp({
          ...this._def,
          maxSize: {
            value: UU,
            message: zU.toString(pU)
          }
        })
      }
      size(UU, pU) {
        return this.min(UU, pU).max(UU, pU)
      }
      nonempty(UU) {
        return this.min(1, UU)
      }
    }
    Fp.create = (UU, pU) => new Fp({
      valueType: UU,
      minSize: null,
      maxSize: null,
      typeName: op.ZodSet,
      ...LU(pU)
    });
    class Pp extends GU {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU);
        if (pU.parsedType !== AU.function) return TU(pU, {
          code: MU.invalid_type,
          expected: AU.function,
          received: pU.parsedType
        }), WU;

        function aU(UU, aU) {
          return rU({
            data: UU,
            path: pU.path,
            errorMaps: [pU.common.contextualErrorMap, pU.schemaErrorMap, CU(), VU].filter((UU => !!UU)),
            issueData: {
              code: MU.invalid_arguments,
              argumentsError: aU
            }
          })
        }

        function EU(UU, aU) {
          return rU({
            data: UU,
            path: pU.path,
            errorMaps: [pU.common.contextualErrorMap, pU.schemaErrorMap, CU(), VU].filter((UU => !!UU)),
            issueData: {
              code: MU.invalid_return_type,
              returnTypeError: aU
            }
          })
        }
        const cU = {
            errorMap: pU.common.contextualErrorMap
          },
          XU = pU.data;
        if (this._def.returns instanceof Yp) {
          const UU = this;
          return lU((async function() {
            for (var pU = arguments.length, dU = new Array(pU), HU = 0; HU < pU; HU++) dU[HU] = arguments[HU];
            const sU = new KU([]),
              hU = await UU._def.args.parseAsync(dU, cU).catch((UU => {
                throw sU.addIssue(aU(dU, UU)), sU
              })),
              DU = await Reflect.apply(XU, this, hU);
            return await UU._def.returns._def.type.parseAsync(DU, cU).catch((UU => {
              throw sU.addIssue(EU(DU, UU)), sU
            }))
          }))
        } {
          const UU = this;
          return lU((function() {
            for (var pU = arguments.length, dU = new Array(pU), HU = 0; HU < pU; HU++) dU[HU] = arguments[HU];
            const sU = UU._def.args.safeParse(dU, cU);
            if (!sU.success) throw new KU([aU(dU, sU.error)]);
            const hU = Reflect.apply(XU, this, sU.data),
              DU = UU._def.returns.safeParse(hU, cU);
            if (!DU.success) throw new KU([EU(hU, DU.error)]);
            return DU.data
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
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return new Pp({
          ...this._def,
          args: qp.create(pU).rest(Ap.create())
        })
      }
      returns(UU) {
        return new Pp({
          ...this._def,
          returns: UU
        })
      }
      implement(UU) {
        return this.parse(UU)
      }
      strictImplement(UU) {
        return this.parse(UU)
      }
      static create(UU, pU, aU) {
        return new Pp({
          args: UU || qp.create([]).rest(Ap.create()),
          returns: pU || Ap.create(),
          typeName: op.ZodFunction,
          ...LU(aU)
        })
      }
    }
    class Ip extends GU {
      get schema() {
        return this._def.getter()
      }
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU);
        return this._def.getter()._parse({
          data: pU.data,
          path: pU.path,
          parent: pU
        })
      }
    }
    Ip.create = (UU, pU) => new Ip({
      getter: UU,
      typeName: op.ZodLazy,
      ...LU(pU)
    });
    class Zp extends GU {
      _parse(UU) {
        if (UU.data !== this._def.value) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            received: pU.data,
            code: MU.invalid_literal,
            expected: this._def.value
          }), WU
        }
        return {
          status: "valid",
          value: UU.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function xp(UU, pU) {
      return new zp({
        values: UU,
        typeName: op.ZodEnum,
        ...LU(pU)
      })
    }
    Zp.create = (UU, pU) => new Zp({
      value: UU,
      typeName: op.ZodLiteral,
      ...LU(pU)
    });
    class zp extends GU {
      constructor() {
        super(...arguments), BU.set(this, void 0)
      }
      _parse(UU) {
        if ("string" !== typeof UU.data) {
          const pU = this._getOrReturnCtx(UU),
            aU = this._def.values;
          return TU(pU, {
            expected: sU.joinValues(aU),
            received: pU.parsedType,
            code: MU.invalid_type
          }), WU
        }
        if (ZU(this, BU) || xU(this, BU, new Set(this._def.values)), !ZU(this, BU).has(UU.data)) {
          const pU = this._getOrReturnCtx(UU),
            aU = this._def.values;
          return TU(pU, {
            received: pU.data,
            code: MU.invalid_enum_value,
            options: aU
          }), WU
        }
        return lU(UU.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const UU = {};
        for (const pU of this._def.values) UU[pU] = pU;
        return UU
      }
      get Values() {
        const UU = {};
        for (const pU of this._def.values) UU[pU] = pU;
        return UU
      }
      get Enum() {
        const UU = {};
        for (const pU of this._def.values) UU[pU] = pU;
        return UU
      }
      extract(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return zp.create(UU, {
          ...this._def,
          ...pU
        })
      }
      exclude(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return zp.create(this.options.filter((pU => !UU.includes(pU))), {
          ...this._def,
          ...pU
        })
      }
    }
    BU = new WeakMap, zp.create = xp;
    class Bp extends GU {
      constructor() {
        super(...arguments), uU.set(this, void 0)
      }
      _parse(UU) {
        const pU = sU.getValidEnumValues(this._def.values),
          aU = this._getOrReturnCtx(UU);
        if (aU.parsedType !== AU.string && aU.parsedType !== AU.number) {
          const UU = sU.objectValues(pU);
          return TU(aU, {
            expected: sU.joinValues(UU),
            received: aU.parsedType,
            code: MU.invalid_type
          }), WU
        }
        if (ZU(this, uU) || xU(this, uU, new Set(sU.getValidEnumValues(this._def.values))), !ZU(this, uU).has(UU.data)) {
          const UU = sU.objectValues(pU);
          return TU(aU, {
            received: aU.data,
            code: MU.invalid_enum_value,
            options: UU
          }), WU
        }
        return lU(UU.data)
      }
      get enum() {
        return this._def.values
      }
    }
    uU = new WeakMap, Bp.create = (UU, pU) => new Bp({
      values: UU,
      typeName: op.ZodNativeEnum,
      ...LU(pU)
    });
    class Yp extends GU {
      unwrap() {
        return this._def.type
      }
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU);
        if (pU.parsedType !== AU.promise && !1 === pU.common.async) return TU(pU, {
          code: MU.invalid_type,
          expected: AU.promise,
          received: pU.parsedType
        }), WU;
        const aU = pU.parsedType === AU.promise ? pU.data : Promise.resolve(pU.data);
        return lU(aU.then((UU => this._def.type.parseAsync(UU, {
          path: pU.path,
          errorMap: pU.common.contextualErrorMap
        }))))
      }
    }
    Yp.create = (UU, pU) => new Yp({
      type: UU,
      typeName: op.ZodPromise,
      ...LU(pU)
    });
    class Np extends GU {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === op.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU), EU = this._def.effect || null, cU = {
          addIssue: UU => {
            TU(aU, UU), UU.fatal ? pU.abort() : pU.kF()
          },
          get path() {
            return aU.path
          }
        };
        if (cU.addIssue = cU.addIssue.bind(cU), "preprocess" === EU.type) {
          const UU = EU.transform(aU.data, cU);
          if (aU.common.async) return Promise.resolve(UU).then((async UU => {
            if ("aborted" === pU.value) return WU;
            const EU = await this._def.schema._parseAsync({
              data: UU,
              path: aU.path,
              parent: aU
            });
            return "aborted" === EU.status ? WU : "kF" === EU.status || "kF" === pU.value ? qU(EU.value) : EU
          }));
          {
            if ("aborted" === pU.value) return WU;
            const EU = this._def.schema._parseSync({
              data: UU,
              path: aU.path,
              parent: aU
            });
            return "aborted" === EU.status ? WU : "kF" === EU.status || "kF" === pU.value ? qU(EU.value) : EU
          }
        }
        if ("refinement" === EU.type) {
          const UU = UU => {
            const pU = EU.refinement(UU, cU);
            if (aU.common.async) return Promise.resolve(pU);
            if (pU instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return UU
          };
          if (!1 === aU.common.async) {
            const EU = this._def.schema._parseSync({
              data: aU.data,
              path: aU.path,
              parent: aU
            });
            return "aborted" === EU.status ? WU : ("kF" === EU.status && pU.kF(), UU(EU.value), {
              status: pU.value,
              value: EU.value
            })
          }
          return this._def.schema._parseAsync({
            data: aU.data,
            path: aU.path,
            parent: aU
          }).then((aU => "aborted" === aU.status ? WU : ("kF" === aU.status && pU.kF(), UU(aU.value).then((() => ({
            status: pU.value,
            value: aU.value
          }))))))
        }
        if ("transform" === EU.type) {
          if (!1 === aU.common.async) {
            const UU = this._def.schema._parseSync({
              data: aU.data,
              path: aU.path,
              parent: aU
            });
            if (!PU(UU)) return UU;
            const XU = EU.transform(UU.value, cU);
            if (XU instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: pU.value,
              value: XU
            }
          }
          return this._def.schema._parseAsync({
            data: aU.data,
            path: aU.path,
            parent: aU
          }).then((UU => PU(UU) ? Promise.resolve(EU.transform(UU.value, cU)).then((UU => ({
            status: pU.value,
            value: UU
          }))) : UU))
        }
        sU.assertNever(EU)
      }
    }
    Np.create = (UU, pU, aU) => new Np({
      schema: UU,
      typeName: op.ZodEffects,
      effect: pU,
      ...LU(aU)
    }), Np.createWithPreprocess = (UU, pU, aU) => new Np({
      schema: pU,
      effect: {
        type: "preprocess",
        transform: UU
      },
      typeName: op.ZodEffects,
      ...LU(aU)
    });
    class Lp extends GU {
      _parse(UU) {
        return this._getType(UU) === AU.undefined ? lU(void 0) : this._def.innerType._parse(UU)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Lp.create = (UU, pU) => new Lp({
      innerType: UU,
      typeName: op.ZodOptional,
      ...LU(pU)
    });
    class Gp extends GU {
      _parse(UU) {
        return this._getType(UU) === AU.null ? lU(null) : this._def.innerType._parse(UU)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Gp.create = (UU, pU) => new Gp({
      innerType: UU,
      typeName: op.ZodNullable,
      ...LU(pU)
    });
    class Sp extends GU {
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU);
        let aU = pU.data;
        return pU.parsedType === AU.undefined && (aU = this._def.defaultValue()), this._def.innerType._parse({
          data: aU,
          path: pU.path,
          parent: pU
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Sp.create = (UU, pU) => new Sp({
      innerType: UU,
      typeName: op.ZodDefault,
      defaultValue: "function" === typeof pU.default ? pU.default : () => pU.default,
      ...LU(pU)
    });
    class ip extends GU {
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU), aU = {
          ...pU,
          common: {
            ...pU.common,
            issues: []
          }
        }, EU = this._def.innerType._parse({
          data: aU.data,
          path: aU.path,
          parent: {
            ...aU
          }
        });
        return IU(EU) ? EU.then((UU => ({
          status: "valid",
          value: "valid" === UU.status ? UU.value : this._def.catchValue({
            get error() {
              return new KU(aU.common.issues)
            },
            input: aU.data
          })
        }))) : {
          status: "valid",
          value: "valid" === EU.status ? EU.value : this._def.catchValue({
            get error() {
              return new KU(aU.common.issues)
            },
            input: aU.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    ip.create = (UU, pU) => new ip({
      innerType: UU,
      typeName: op.ZodCatch,
      catchValue: "function" === typeof pU.catch ? pU.catch : () => pU.catch,
      ...LU(pU)
    });
    class jp extends GU {
      _parse(UU) {
        if (this._getType(UU) !== AU.nan) {
          const pU = this._getOrReturnCtx(UU);
          return TU(pU, {
            code: MU.invalid_type,
            expected: AU.nan,
            received: pU.parsedType
          }), WU
        }
        return {
          status: "valid",
          value: UU.data
        }
      }
    }
    jp.create = UU => new jp({
      typeName: op.ZodNaN,
      ...LU(UU)
    });
    const ep = Symbol("zod_brand");
    class Qp extends GU {
      _parse(UU) {
        const {
          ctx: pU
        } = this._processInputParams(UU), aU = pU.data;
        return this._def.type._parse({
          data: aU,
          path: pU.path,
          parent: pU
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class tp extends GU {
      _parse(UU) {
        const {
          status: pU,
          ctx: aU
        } = this._processInputParams(UU);
        if (aU.common.async) {
          return (async () => {
            const UU = await this._def.in._parseAsync({
              data: aU.data,
              path: aU.path,
              parent: aU
            });
            return "aborted" === UU.status ? WU : "kF" === UU.status ? (pU.kF(), qU(UU.value)) : this._def.out._parseAsync({
              data: UU.value,
              path: aU.path,
              parent: aU
            })
          })()
        } {
          const UU = this._def.in._parseSync({
            data: aU.data,
            path: aU.path,
            parent: aU
          });
          return "aborted" === UU.status ? WU : "kF" === UU.status ? (pU.kF(), {
            status: "kF",
            value: UU.value
          }) : this._def.out._parseSync({
            data: UU.value,
            path: aU.path,
            parent: aU
          })
        }
      }
      static create(UU, pU) {
        return new tp({
          in: UU,
          out: pU,
          typeName: op.ZodPipeline
        })
      }
    }
    class Jp extends GU {
      _parse(UU) {
        const pU = this._def.innerType._parse(UU),
          aU = UU => (PU(UU) && (UU.value = Object.freeze(UU.value)), UU);
        return IU(pU) ? pU.then((UU => aU(UU))) : aU(pU)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function yp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        aU = arguments.length > 2 ? arguments[2] : void 0;
      return UU ? vp.create().superRefine(((EU, cU) => {
        var XU, dU;
        if (!UU(EU)) {
          const UU = "function" === typeof pU ? pU(EU) : "string" === typeof pU ? {
              message: pU
            } : pU,
            HU = null === (dU = null !== (XU = UU.fatal) && void 0 !== XU ? XU : aU) || void 0 === dU || dU,
            sU = "string" === typeof UU ? {
              message: UU
            } : UU;
          cU.addIssue({
            code: "custom",
            ...sU,
            fatal: HU
          })
        }
      })) : vp.create()
    }
    Jp.create = (UU, pU) => new Jp({
      innerType: UU,
      typeName: op.ZodReadonly,
      ...LU(pU)
    });
    const kp = {
      object: bp.lazycreate
    };
    var op;
    ! function(UU) {
      UU.ZodString = "ZodString", UU.ZodNumber = "ZodNumber", UU.ZodNaN = "ZodNaN", UU.ZodBigInt = "ZodBigInt", UU.ZodBoolean = "ZodBoolean", UU.ZodDate = "ZodDate", UU.ZodSymbol = "ZodSymbol", UU.ZodUndefined = "ZodUndefined", UU.ZodNull = "ZodNull", UU.ZodAny = "ZodAny", UU.ZodUnknown = "ZodUnknown", UU.ZodNever = "ZodNever", UU.ZodVoid = "ZodVoid", UU.ZodArray = "ZodArray", UU.ZodObject = "ZodObject", UU.ZodUnion = "ZodUnion", UU.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", UU.ZodIntersection = "ZodIntersection", UU.ZodTuple = "ZodTuple", UU.ZodRecord = "ZodRecord", UU.ZodMap = "ZodMap", UU.ZodSet = "ZodSet", UU.ZodFunction = "ZodFunction", UU.ZodLazy = "ZodLazy", UU.ZodLiteral = "ZodLiteral", UU.ZodEnum = "ZodEnum", UU.ZodEffects = "ZodEffects", UU.ZodNativeEnum = "ZodNativeEnum", UU.ZodOptional = "ZodOptional", UU.ZodNullable = "ZodNullable", UU.ZodDefault = "ZodDefault", UU.ZodCatch = "ZodCatch", UU.ZodPromise = "ZodPromise", UU.ZodBranded = "ZodBranded", UU.ZodPipeline = "ZodPipeline", UU.ZodReadonly = "ZodReadonly"
    }(op || (op = {}));
    const gp = ap.create,
      mp = cp.create,
      wp = jp.create,
      Op = Xp.create,
      Ua = dp.create,
      pa = Hp.create,
      aa = sp.create,
      Ea = hp.create,
      ca = Dp.create,
      Xa = vp.create,
      da = Ap.create,
      Ha = np.create,
      sa = Mp.create,
      ha = Kp.create,
      Da = bp.create,
      va = bp.strictCreate,
      Aa = Cp.create,
      na = Tp.create,
      Ma = Wp.create,
      Ka = qp.create,
      Va = lp.create,
      ba = Rp.create,
      Ca = Fp.create,
      ra = Pp.create,
      Ta = Ip.create,
      fa = Zp.create,
      Wa = zp.create,
      qa = Bp.create,
      la = Yp.create,
      Ra = Np.create,
      Fa = Lp.create,
      Pa = Gp.create,
      Ia = Np.createWithPreprocess,
      Za = tp.create,
      xa = {
        string: UU => ap.create({
          ...UU,
          coerce: !0
        }),
        number: UU => cp.create({
          ...UU,
          coerce: !0
        }),
        boolean: UU => dp.create({
          ...UU,
          coerce: !0
        }),
        bigint: UU => Xp.create({
          ...UU,
          coerce: !0
        }),
        date: UU => Hp.create({
          ...UU,
          coerce: !0
        })
      },
      za = WU;
    var Ba, ua = Object.freeze({
        __proto__: null,
        defaultErrorMap: VU,
        setErrorMap: function(UU) {
          bU = UU
        },
        getErrorMap: CU,
        makeIssue: rU,
        EMPTY_PATH: [],
        addIssueToContext: TU,
        ParseStatus: fU,
        INVALID: WU,
        DIRTY: qU,
        OK: lU,
        isAborted: RU,
        isDirty: FU,
        isValid: PU,
        isAsync: IU,
        get util() {
          return sU
        },
        get objectUtil() {
          return hU
        },
        ZodParsedType: AU,
        getParsedType: nU,
        ZodType: GU,
        datetimeRegex: Up,
        ZodString: ap,
        ZodNumber: cp,
        ZodBigInt: Xp,
        ZodBoolean: dp,
        ZodDate: Hp,
        ZodSymbol: sp,
        ZodUndefined: hp,
        ZodNull: Dp,
        ZodAny: vp,
        ZodUnknown: Ap,
        ZodNever: np,
        ZodVoid: Mp,
        ZodArray: Kp,
        ZodObject: bp,
        ZodUnion: Cp,
        ZodDiscriminatedUnion: Tp,
        ZodIntersection: Wp,
        ZodTuple: qp,
        ZodRecord: lp,
        ZodMap: Rp,
        ZodSet: Fp,
        ZodFunction: Pp,
        ZodLazy: Ip,
        ZodLiteral: Zp,
        ZodEnum: zp,
        ZodNativeEnum: Bp,
        ZodPromise: Yp,
        ZodEffects: Np,
        ZodTransformer: Np,
        ZodOptional: Lp,
        ZodNullable: Gp,
        ZodDefault: Sp,
        ZodCatch: ip,
        ZodNaN: jp,
        BRAND: ep,
        ZodBranded: Qp,
        ZodPipeline: tp,
        ZodReadonly: Jp,
        custom: yp,
        Schema: GU,
        ZodSchema: GU,
        late: kp,
        get ZodFirstPartyTypeKind() {
          return op
        },
        coerce: xa,
        any: Xa,
        array: ha,
        bigint: Op,
        boolean: Ua,
        date: pa,
        discriminatedUnion: na,
        effect: Ra,
        enum: Wa,
        function: ra,
        instanceof: function(UU) {
          return yp((pU => pU instanceof UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${UU.name}`
          })
        },
        intersection: Ma,
        lazy: Ta,
        literal: fa,
        map: ba,
        nan: wp,
        nativeEnum: qa,
        never: Ha,
        null: ca,
        nullable: Pa,
        number: mp,
        object: Da,
        oboolean: () => Ua().optional(),
        onumber: () => mp().optional(),
        optional: Fa,
        ostring: () => gp().optional(),
        pipeline: Za,
        preprocess: Ia,
        promise: la,
        record: Va,
        set: Ca,
        strictObject: va,
        string: gp,
        symbol: aa,
        transformer: Ra,
        tuple: Ka,
        undefined: Ea,
        union: Aa,
        unknown: da,
        void: sa,
        NEVER: za,
        ZodIssueCode: MU,
        quotelessJson: UU => JSON.stringify(UU, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: KU
      }),
      Ya = {
        exports: {}
      };
    var Na = (Ba || (Ba = 1, function(UU) {
        var pU = function(UU) {
          var aU = 1e7,
            EU = 9007199254740992,
            cU = AU(EU),
            XU = "0123456789abcdefghijklmnopqrstuvwxyz",
            dU = "function" === typeof BigInt;

          function HU(UU, pU, aU, EU) {
            return "undefined" === typeof UU ? HU[0] : "undefined" === typeof pU || 10 === +pU && !aU ? ap(UU) : oU(UU, pU, aU, EU)
          }

          function sU(UU, pU) {
            this.value = UU, this.sign = pU, this.isSmall = !1
          }

          function hU(UU) {
            this.value = UU, this.sign = UU < 0, this.isSmall = !0
          }

          function DU(UU) {
            this.value = UU
          }

          function vU(UU) {
            return -EU < UU && UU < EU
          }

          function AU(UU) {
            return UU < 1e7 ? [UU] : UU < 1e14 ? [UU % 1e7, Math.floor(UU / 1e7)] : [UU % 1e7, Math.floor(UU / 1e7) % 1e7, Math.floor(UU / 1e14)]
          }

          function nU(UU) {
            MU(UU);
            var pU = UU.length;
            if (pU < 4 && uU(UU, cU) < 0) switch (pU) {
              case 0:
                return 0;
              case 1:
                return UU[0];
              case 2:
                return UU[0] + UU[1] * aU;
              default:
                return UU[0] + (UU[1] + UU[2] * aU) * aU
            }
            return UU
          }

          function MU(UU) {
            for (var pU = UU.length; 0 === UU[--pU];);
            UU.length = pU + 1
          }

          function KU(UU) {
            for (var pU = new Array(UU), aU = -1; ++aU < UU;) pU[aU] = 0;
            return pU
          }

          function VU(UU) {
            return UU > 0 ? Math.floor(UU) : Math.ceil(UU)
          }

          function bU(UU, pU) {
            var EU, cU, XU = UU.length,
              dU = pU.length,
              HU = new Array(XU),
              sU = 0,
              hU = aU;
            for (cU = 0; cU < dU; cU++) sU = (EU = UU[cU] + pU[cU] + sU) >= hU ? 1 : 0, HU[cU] = EU - sU * hU;
            for (; cU < XU;) sU = (EU = UU[cU] + sU) === hU ? 1 : 0, HU[cU++] = EU - sU * hU;
            return sU > 0 && HU.push(sU), HU
          }

          function CU(UU, pU) {
            return UU.length >= pU.length ? bU(UU, pU) : bU(pU, UU)
          }

          function rU(UU, pU) {
            var EU, cU, XU = UU.length,
              dU = new Array(XU),
              HU = aU;
            for (cU = 0; cU < XU; cU++) EU = UU[cU] - HU + pU, pU = Math.floor(EU / HU), dU[cU] = EU - pU * HU, pU += 1;
            for (; pU > 0;) dU[cU++] = pU % HU, pU = Math.floor(pU / HU);
            return dU
          }

          function TU(UU, pU) {
            var EU, cU, XU = UU.length,
              dU = pU.length,
              HU = new Array(XU),
              sU = 0,
              hU = aU;
            for (EU = 0; EU < dU; EU++)(cU = UU[EU] - sU - pU[EU]) < 0 ? (cU += hU, sU = 1) : sU = 0, HU[EU] = cU;
            for (EU = dU; EU < XU; EU++) {
              if (!((cU = UU[EU] - sU) < 0)) {
                HU[EU++] = cU;
                break
              }
              cU += hU, HU[EU] = cU
            }
            for (; EU < XU; EU++) HU[EU] = UU[EU];
            return MU(HU), HU
          }

          function fU(UU, pU, aU) {
            var EU;
            return uU(UU, pU) >= 0 ? EU = TU(UU, pU) : (EU = TU(pU, UU), aU = !aU), "number" === typeof(EU = nU(EU)) ? (aU && (EU = -EU), new hU(EU)) : new sU(EU, aU)
          }

          function WU(UU, pU, EU) {
            var cU, XU, dU = UU.length,
              HU = new Array(dU),
              DU = -pU,
              vU = aU;
            for (cU = 0; cU < dU; cU++) XU = UU[cU] + DU, DU = Math.floor(XU / vU), XU %= vU, HU[cU] = XU < 0 ? XU + vU : XU;
            return "number" === typeof(HU = nU(HU)) ? (EU && (HU = -HU), new hU(HU)) : new sU(HU, EU)
          }

          function qU(UU, pU) {
            var EU, cU, XU, dU, HU = UU.length,
              sU = pU.length,
              hU = KU(HU + sU),
              DU = aU;
            for (XU = 0; XU < HU; ++XU) {
              dU = UU[XU];
              for (var vU = 0; vU < sU; ++vU) EU = dU * pU[vU] + hU[XU + vU], cU = Math.floor(EU / DU), hU[XU + vU] = EU - cU * DU, hU[XU + vU + 1] += cU
            }
            return MU(hU), hU
          }

          function lU(UU, pU) {
            var EU, cU, XU = UU.length,
              dU = new Array(XU),
              HU = aU,
              sU = 0;
            for (cU = 0; cU < XU; cU++) EU = UU[cU] * pU + sU, sU = Math.floor(EU / HU), dU[cU] = EU - sU * HU;
            for (; sU > 0;) dU[cU++] = sU % HU, sU = Math.floor(sU / HU);
            return dU
          }

          function RU(UU, pU) {
            for (var aU = []; pU-- > 0;) aU.push(0);
            return aU.concat(UU)
          }

          function FU(UU, pU) {
            var aU = Math.max(UU.length, pU.length);
            if (aU <= 30) return qU(UU, pU);
            aU = Math.ceil(aU / 2);
            var EU = UU.slice(aU),
              cU = UU.slice(0, aU),
              XU = pU.slice(aU),
              dU = pU.slice(0, aU),
              HU = FU(cU, dU),
              sU = FU(EU, XU),
              hU = FU(CU(cU, EU), CU(dU, XU)),
              DU = CU(CU(HU, RU(TU(TU(hU, HU), sU), aU)), RU(sU, 2 * aU));
            return MU(DU), DU
          }

          function PU(UU, pU, EU) {
            return new sU(UU < aU ? lU(pU, UU) : qU(pU, AU(UU)), EU)
          }

          function IU(UU) {
            var pU, EU, cU, XU, dU = UU.length,
              HU = KU(dU + dU),
              sU = aU;
            for (cU = 0; cU < dU; cU++) {
              EU = 0 - (XU = UU[cU]) * XU;
              for (var hU = cU; hU < dU; hU++) pU = XU * UU[hU] * 2 + HU[cU + hU] + EU, EU = Math.floor(pU / sU), HU[cU + hU] = pU - EU * sU;
              HU[cU + dU] = EU
            }
            return MU(HU), HU
          }

          function ZU(UU, pU) {
            var EU, cU, XU, dU, HU, sU, hU, DU = UU.length,
              vU = pU.length,
              AU = aU,
              MU = KU(pU.length),
              VU = pU[vU - 1],
              bU = Math.ceil(AU / (2 * VU)),
              CU = lU(UU, bU),
              rU = lU(pU, bU);
            for (CU.length <= DU && CU.push(0), rU.push(0), VU = rU[vU - 1], cU = DU - vU; cU >= 0; cU--) {
              for (EU = AU - 1, CU[cU + vU] !== VU && (EU = Math.floor((CU[cU + vU] * AU + CU[cU + vU - 1]) / VU)), XU = 0, dU = 0, sU = rU.length, HU = 0; HU < sU; HU++) XU += EU * rU[HU], hU = Math.floor(XU / AU), dU += CU[cU + HU] - (XU - hU * AU), XU = hU, dU < 0 ? (CU[cU + HU] = dU + AU, dU = -1) : (CU[cU + HU] = dU, dU = 0);
              for (; 0 !== dU;) {
                for (EU -= 1, XU = 0, HU = 0; HU < sU; HU++)(XU += CU[cU + HU] - AU + rU[HU]) < 0 ? (CU[cU + HU] = XU + AU, XU = 0) : (CU[cU + HU] = XU, XU = 1);
                dU += XU
              }
              MU[cU] = EU
            }
            return CU = zU(CU, bU)[0], [nU(MU), nU(CU)]
          }

          function xU(UU, pU) {
            for (var EU, cU, XU, dU, HU, sU = UU.length, hU = pU.length, DU = [], vU = [], AU = aU; sU;)
              if (vU.unshift(UU[--sU]), MU(vU), uU(vU, pU) < 0) DU.push(0);
              else {
                XU = vU[(cU = vU.length) - 1] * AU + vU[cU - 2], dU = pU[hU - 1] * AU + pU[hU - 2], cU > hU && (XU = (XU + 1) * AU), EU = Math.ceil(XU / dU);
                do {
                  if (uU(HU = lU(pU, EU), vU) <= 0) break;
                  EU--
                } while (EU);
                DU.push(EU), vU = TU(vU, HU)
              } return DU.reverse(), [nU(DU), nU(vU)]
          }

          function zU(UU, pU) {
            var EU, cU, XU, dU, HU = UU.length,
              sU = KU(HU),
              hU = aU;
            for (XU = 0, EU = HU - 1; EU >= 0; --EU) XU = (dU = XU * hU + UU[EU]) - (cU = VU(dU / pU)) * pU, sU[EU] = 0 | cU;
            return [sU, 0 | XU]
          }

          function BU(UU, pU) {
            var EU, cU = ap(pU);
            if (dU) return [new DU(UU.value / cU.value), new DU(UU.value % cU.value)];
            var XU, vU = UU.value,
              MU = cU.value;
            if (0 === MU) throw new Error("Cannot divide by zero");
            if (UU.isSmall) return cU.isSmall ? [new hU(VU(vU / MU)), new hU(vU % MU)] : [HU[0], UU];
            if (cU.isSmall) {
              if (1 === MU) return [UU, HU[0]];
              if (-1 == MU) return [UU.negate(), HU[0]];
              var KU = Math.abs(MU);
              if (KU < aU) {
                XU = nU((EU = zU(vU, KU))[0]);
                var bU = EU[1];
                return UU.sign && (bU = -bU), "number" === typeof XU ? (UU.sign !== cU.sign && (XU = -XU), [new hU(XU), new hU(bU)]) : [new sU(XU, UU.sign !== cU.sign), new hU(bU)]
              }
              MU = AU(KU)
            }
            var CU = uU(vU, MU);
            if (-1 === CU) return [HU[0], UU];
            if (0 === CU) return [HU[UU.sign === cU.sign ? 1 : -1], HU[0]];
            XU = (EU = vU.length + MU.length <= 200 ? ZU(vU, MU) : xU(vU, MU))[0];
            var rU = UU.sign !== cU.sign,
              TU = EU[1],
              fU = UU.sign;
            return "number" === typeof XU ? (rU && (XU = -XU), XU = new hU(XU)) : XU = new sU(XU, rU), "number" === typeof TU ? (fU && (TU = -TU), TU = new hU(TU)) : TU = new sU(TU, fU), [XU, TU]
          }

          function uU(UU, pU) {
            if (UU.length !== pU.length) return UU.length > pU.length ? 1 : -1;
            for (var aU = UU.length - 1; aU >= 0; aU--)
              if (UU[aU] !== pU[aU]) return UU[aU] > pU[aU] ? 1 : -1;
            return 0
          }

          function YU(UU) {
            var pU = UU.abs();
            return !pU.isUnit() && (!!(pU.equals(2) || pU.equals(3) || pU.equals(5)) || !(pU.isEven() || pU.isDivisibleBy(3) || pU.isDivisibleBy(5)) && (!!pU.lesser(49) || void 0))
          }

          function NU(UU, aU) {
            for (var EU, cU, XU, dU = UU.prev(), HU = dU, sU = 0; HU.isEven();) HU = HU.divide(2), sU++;
            UU: for (cU = 0; cU < aU.length; cU++)
              if (!UU.lesser(aU[cU]) && !(XU = pU(aU[cU]).modPow(HU, UU)).isUnit() && !XU.equals(dU)) {
                for (EU = sU - 1; 0 != EU; EU--) {
                  if ((XU = XU.square().mod(UU)).isUnit()) return !1;
                  if (XU.equals(dU)) continue UU
                }
                return !1
              }
            return !0
          }
          sU.prototype = Object.create(HU.prototype), hU.prototype = Object.create(HU.prototype), DU.prototype = Object.create(HU.prototype), sU.prototype.add = function(UU) {
            var pU = ap(UU);
            if (this.sign !== pU.sign) return this.subtract(pU.negate());
            var aU = this.value,
              EU = pU.value;
            return pU.isSmall ? new sU(rU(aU, Math.abs(EU)), this.sign) : new sU(CU(aU, EU), this.sign)
          }, sU.prototype.plus = sU.prototype.add, hU.prototype.add = function(UU) {
            var pU = ap(UU),
              aU = this.value;
            if (aU < 0 !== pU.sign) return this.subtract(pU.negate());
            var EU = pU.value;
            if (pU.isSmall) {
              if (vU(aU + EU)) return new hU(aU + EU);
              EU = AU(Math.abs(EU))
            }
            return new sU(rU(EU, Math.abs(aU)), aU < 0)
          }, hU.prototype.plus = hU.prototype.add, DU.prototype.add = function(UU) {
            return new DU(this.value + ap(UU).value)
          }, DU.prototype.plus = DU.prototype.add, sU.prototype.subtract = function(UU) {
            var pU = ap(UU);
            if (this.sign !== pU.sign) return this.add(pU.negate());
            var aU = this.value,
              EU = pU.value;
            return pU.isSmall ? WU(aU, Math.abs(EU), this.sign) : fU(aU, EU, this.sign)
          }, sU.prototype.minus = sU.prototype.subtract, hU.prototype.subtract = function(UU) {
            var pU = ap(UU),
              aU = this.value;
            if (aU < 0 !== pU.sign) return this.add(pU.negate());
            var EU = pU.value;
            return pU.isSmall ? new hU(aU - EU) : WU(EU, Math.abs(aU), aU >= 0)
          }, hU.prototype.minus = hU.prototype.subtract, DU.prototype.subtract = function(UU) {
            return new DU(this.value - ap(UU).value)
          }, DU.prototype.minus = DU.prototype.subtract, sU.prototype.negate = function() {
            return new sU(this.value, !this.sign)
          }, hU.prototype.negate = function() {
            var UU = this.sign,
              pU = new hU(-this.value);
            return pU.sign = !UU, pU
          }, DU.prototype.negate = function() {
            return new DU(-this.value)
          }, sU.prototype.abs = function() {
            return new sU(this.value, !1)
          }, hU.prototype.abs = function() {
            return new hU(Math.abs(this.value))
          }, DU.prototype.abs = function() {
            return new DU(this.value >= 0 ? this.value : -this.value)
          }, sU.prototype.multiply = function(UU) {
            var pU, EU, cU, XU = ap(UU),
              dU = this.value,
              hU = XU.value,
              DU = this.sign !== XU.sign;
            if (XU.isSmall) {
              if (0 === hU) return HU[0];
              if (1 === hU) return this;
              if (-1 === hU) return this.negate();
              if ((pU = Math.abs(hU)) < aU) return new sU(lU(dU, pU), DU);
              hU = AU(pU)
            }
            return EU = dU.length, cU = hU.length, new sU(-.012 * EU - .012 * cU + 15e-6 * EU * cU > 0 ? FU(dU, hU) : qU(dU, hU), DU)
          }, sU.prototype.times = sU.prototype.multiply, hU.prototype._multiplyBySmall = function(UU) {
            return vU(UU.value * this.value) ? new hU(UU.value * this.value) : PU(Math.abs(UU.value), AU(Math.abs(this.value)), this.sign !== UU.sign)
          }, sU.prototype._multiplyBySmall = function(UU) {
            return 0 === UU.value ? HU[0] : 1 === UU.value ? this : -1 === UU.value ? this.negate() : PU(Math.abs(UU.value), this.value, this.sign !== UU.sign)
          }, hU.prototype.multiply = function(UU) {
            return ap(UU)._multiplyBySmall(this)
          }, hU.prototype.times = hU.prototype.multiply, DU.prototype.multiply = function(UU) {
            return new DU(this.value * ap(UU).value)
          }, DU.prototype.times = DU.prototype.multiply, sU.prototype.square = function() {
            return new sU(IU(this.value), !1)
          }, hU.prototype.square = function() {
            var UU = this.value * this.value;
            return vU(UU) ? new hU(UU) : new sU(IU(AU(Math.abs(this.value))), !1)
          }, DU.prototype.square = function(UU) {
            return new DU(this.value * this.value)
          }, sU.prototype.divmod = function(UU) {
            var pU = BU(this, UU);
            return {
              quotient: pU[0],
              remainder: pU[1]
            }
          }, DU.prototype.divmod = hU.prototype.divmod = sU.prototype.divmod, sU.prototype.divide = function(UU) {
            return BU(this, UU)[0]
          }, DU.prototype.over = DU.prototype.divide = function(UU) {
            return new DU(this.value / ap(UU).value)
          }, hU.prototype.over = hU.prototype.divide = sU.prototype.over = sU.prototype.divide, sU.prototype.mod = function(UU) {
            return BU(this, UU)[1]
          }, DU.prototype.mod = DU.prototype.remainder = function(UU) {
            return new DU(this.value % ap(UU).value)
          }, hU.prototype.remainder = hU.prototype.mod = sU.prototype.remainder = sU.prototype.mod, sU.prototype.pow = function(UU) {
            var pU, aU, EU, cU = ap(UU),
              XU = this.value,
              dU = cU.value;
            if (0 === dU) return HU[1];
            if (0 === XU) return HU[0];
            if (1 === XU) return HU[1];
            if (-1 === XU) return cU.isEven() ? HU[1] : HU[-1];
            if (cU.sign) return HU[0];
            if (!cU.isSmall) throw new Error("The exponent " + cU.toString() + " is too large.");
            if (this.isSmall && vU(pU = Math.pow(XU, dU))) return new hU(VU(pU));
            for (aU = this, EU = HU[1]; !0 & dU && (EU = EU.times(aU), --dU), 0 !== dU;) dU /= 2, aU = aU.square();
            return EU
          }, hU.prototype.pow = sU.prototype.pow, DU.prototype.pow = function(UU) {
            var pU = ap(UU),
              aU = this.value,
              EU = pU.value,
              cU = BigInt(0),
              XU = BigInt(1),
              dU = BigInt(2);
            if (EU === cU) return HU[1];
            if (aU === cU) return HU[0];
            if (aU === XU) return HU[1];
            if (aU === BigInt(-1)) return pU.isEven() ? HU[1] : HU[-1];
            if (pU.isNegative()) return new DU(cU);
            for (var sU = this, hU = HU[1];
              (EU & XU) === XU && (hU = hU.times(sU), --EU), EU !== cU;) EU /= dU, sU = sU.square();
            return hU
          }, sU.prototype.modPow = function(UU, pU) {
            if (UU = ap(UU), (pU = ap(pU)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var aU = HU[1],
              EU = this.mod(pU);
            for (UU.isNegative() && (UU = UU.multiply(HU[-1]), EU = EU.modInv(pU)); UU.isPositive();) {
              if (EU.isZero()) return HU[0];
              UU.isOdd() && (aU = aU.multiply(EU).mod(pU)), UU = UU.divide(2), EU = EU.square().mod(pU)
            }
            return aU
          }, DU.prototype.modPow = hU.prototype.modPow = sU.prototype.modPow, sU.prototype.compareAbs = function(UU) {
            var pU = ap(UU),
              aU = this.value,
              EU = pU.value;
            return pU.isSmall ? 1 : uU(aU, EU)
          }, hU.prototype.compareAbs = function(UU) {
            var pU = ap(UU),
              aU = Math.abs(this.value),
              EU = pU.value;
            return pU.isSmall ? aU === (EU = Math.abs(EU)) ? 0 : aU > EU ? 1 : -1 : -1
          }, DU.prototype.compareAbs = function(UU) {
            var pU = this.value,
              aU = ap(UU).value;
            return (pU = pU >= 0 ? pU : -pU) === (aU = aU >= 0 ? aU : -aU) ? 0 : pU > aU ? 1 : -1
          }, sU.prototype.compare = function(UU) {
            if (UU === 1 / 0) return -1;
            if (UU === -1 / 0) return 1;
            var pU = ap(UU),
              aU = this.value,
              EU = pU.value;
            return this.sign !== pU.sign ? pU.sign ? 1 : -1 : pU.isSmall ? this.sign ? -1 : 1 : uU(aU, EU) * (this.sign ? -1 : 1)
          }, sU.prototype.compareTo = sU.prototype.compare, hU.prototype.compare = function(UU) {
            if (UU === 1 / 0) return -1;
            if (UU === -1 / 0) return 1;
            var pU = ap(UU),
              aU = this.value,
              EU = pU.value;
            return pU.isSmall ? aU == EU ? 0 : aU > EU ? 1 : -1 : aU < 0 !== pU.sign ? aU < 0 ? -1 : 1 : aU < 0 ? 1 : -1
          }, hU.prototype.compareTo = hU.prototype.compare, DU.prototype.compare = function(UU) {
            if (UU === 1 / 0) return -1;
            if (UU === -1 / 0) return 1;
            var pU = this.value,
              aU = ap(UU).value;
            return pU === aU ? 0 : pU > aU ? 1 : -1
          }, DU.prototype.compareTo = DU.prototype.compare, sU.prototype.equals = function(UU) {
            return 0 === this.compare(UU)
          }, DU.prototype.eq = DU.prototype.equals = hU.prototype.eq = hU.prototype.equals = sU.prototype.eq = sU.prototype.equals, sU.prototype.notEquals = function(UU) {
            return 0 !== this.compare(UU)
          }, DU.prototype.neq = DU.prototype.notEquals = hU.prototype.neq = hU.prototype.notEquals = sU.prototype.neq = sU.prototype.notEquals, sU.prototype.greater = function(UU) {
            return this.compare(UU) > 0
          }, DU.prototype.gt = DU.prototype.greater = hU.prototype.gt = hU.prototype.greater = sU.prototype.gt = sU.prototype.greater, sU.prototype.lesser = function(UU) {
            return this.compare(UU) < 0
          }, DU.prototype.lt = DU.prototype.lesser = hU.prototype.lt = hU.prototype.lesser = sU.prototype.lt = sU.prototype.lesser, sU.prototype.greaterOrEquals = function(UU) {
            return this.compare(UU) >= 0
          }, DU.prototype.geq = DU.prototype.greaterOrEquals = hU.prototype.geq = hU.prototype.greaterOrEquals = sU.prototype.geq = sU.prototype.greaterOrEquals, sU.prototype.lesserOrEquals = function(UU) {
            return this.compare(UU) <= 0
          }, DU.prototype.leq = DU.prototype.lesserOrEquals = hU.prototype.leq = hU.prototype.lesserOrEquals = sU.prototype.leq = sU.prototype.lesserOrEquals, sU.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, hU.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, DU.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, sU.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, hU.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, DU.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, sU.prototype.isPositive = function() {
            return !this.sign
          }, hU.prototype.isPositive = function() {
            return this.value > 0
          }, DU.prototype.isPositive = hU.prototype.isPositive, sU.prototype.isNegative = function() {
            return this.sign
          }, hU.prototype.isNegative = function() {
            return this.value < 0
          }, DU.prototype.isNegative = hU.prototype.isNegative, sU.prototype.isUnit = function() {
            return !1
          }, hU.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, DU.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, sU.prototype.isZero = function() {
            return !1
          }, hU.prototype.isZero = function() {
            return 0 === this.value
          }, DU.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, sU.prototype.isDivisibleBy = function(UU) {
            var pU = ap(UU);
            return !pU.isZero() && (!!pU.isUnit() || (0 === pU.compareAbs(2) ? this.isEven() : this.mod(pU).isZero()))
          }, DU.prototype.isDivisibleBy = hU.prototype.isDivisibleBy = sU.prototype.isDivisibleBy, sU.prototype.isPrime = function(aU) {
            var EU = YU(this);
            if (EU !== UU) return EU;
            var cU = this.abs(),
              XU = cU.bitLength();
            if (XU <= 64) return NU(cU, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var dU = Math.log(2) * XU.toJSNumber(), HU = Math.ceil(!0 === aU ? 2 * Math.pow(dU, 2) : dU), sU = [], hU = 0; hU < HU; hU++) sU.push(pU(hU + 2));
            return NU(cU, sU)
          }, DU.prototype.isPrime = hU.prototype.isPrime = sU.prototype.isPrime, sU.prototype.isProbablePrime = function(aU, EU) {
            var cU = YU(this);
            if (cU !== UU) return cU;
            for (var XU = this.abs(), dU = aU === UU ? 5 : aU, HU = [], sU = 0; sU < dU; sU++) HU.push(pU.randBetween(2, XU.minus(2), EU));
            return NU(XU, HU)
          }, DU.prototype.isProbablePrime = hU.prototype.isProbablePrime = sU.prototype.isProbablePrime, sU.prototype.modInv = function(UU) {
            for (var aU, EU, cU, XU = pU.zero, dU = pU.one, HU = ap(UU), sU = this.abs(); !sU.isZero();) aU = HU.divide(sU), EU = XU, cU = HU, XU = dU, HU = sU, dU = EU.subtract(aU.multiply(dU)), sU = cU.subtract(aU.multiply(sU));
            if (!HU.isUnit()) throw new Error(this.toString() + " and " + UU.toString() + " are not co-prime");
            return -1 === XU.compare(0) && (XU = XU.add(UU)), this.isNegative() ? XU.negate() : XU
          }, DU.prototype.modInv = hU.prototype.modInv = sU.prototype.modInv, sU.prototype.next = function() {
            var UU = this.value;
            return this.sign ? WU(UU, 1, this.sign) : new sU(rU(UU, 1), this.sign)
          }, hU.prototype.next = function() {
            var UU = this.value;
            return UU + 1 < EU ? new hU(UU + 1) : new sU(cU, !1)
          }, DU.prototype.next = function() {
            return new DU(this.value + BigInt(1))
          }, sU.prototype.prev = function() {
            var UU = this.value;
            return this.sign ? new sU(rU(UU, 1), !0) : WU(UU, 1, this.sign)
          }, hU.prototype.prev = function() {
            var UU = this.value;
            return UU - 1 > -EU ? new hU(UU - 1) : new sU(cU, !0)
          }, DU.prototype.prev = function() {
            return new DU(this.value - BigInt(1))
          };
          for (var LU = [1]; 2 * LU[LU.length - 1] <= aU;) LU.push(2 * LU[LU.length - 1]);
          var GU = LU.length,
            SU = LU[GU - 1];

          function iU(UU) {
            return Math.abs(UU) <= aU
          }

          function jU(UU, aU, EU) {
            aU = ap(aU);
            for (var cU = UU.isNegative(), XU = aU.isNegative(), dU = cU ? UU.not() : UU, HU = XU ? aU.not() : aU, sU = 0, hU = 0, DU = null, vU = null, AU = []; !dU.isZero() || !HU.isZero();) sU = (DU = BU(dU, SU))[1].toJSNumber(), cU && (sU = SU - 1 - sU), hU = (vU = BU(HU, SU))[1].toJSNumber(), XU && (hU = SU - 1 - hU), dU = DU[0], HU = vU[0], AU.push(EU(sU, hU));
            for (var nU = 0 !== EU(cU ? 1 : 0, XU ? 1 : 0) ? pU(-1) : pU(0), MU = AU.length - 1; MU >= 0; MU -= 1) nU = nU.multiply(SU).add(pU(AU[MU]));
            return nU
          }
          sU.prototype.shiftLeft = function(UU) {
            var pU = ap(UU).toJSNumber();
            if (!iU(pU)) throw new Error(String(pU) + " is too large for shifting.");
            if (pU < 0) return this.shiftRight(-pU);
            var aU = this;
            if (aU.isZero()) return aU;
            for (; pU >= GU;) aU = aU.multiply(SU), pU -= GU - 1;
            return aU.multiply(LU[pU])
          }, DU.prototype.shiftLeft = hU.prototype.shiftLeft = sU.prototype.shiftLeft, sU.prototype.shiftRight = function(UU) {
            var pU, aU = ap(UU).toJSNumber();
            if (!iU(aU)) throw new Error(String(aU) + " is too large for shifting.");
            if (aU < 0) return this.shiftLeft(-aU);
            for (var EU = this; aU >= GU;) {
              if (EU.isZero() || EU.isNegative() && EU.isUnit()) return EU;
              EU = (pU = BU(EU, SU))[1].isNegative() ? pU[0].prev() : pU[0], aU -= GU - 1
            }
            return (pU = BU(EU, LU[aU]))[1].isNegative() ? pU[0].prev() : pU[0]
          }, DU.prototype.shiftRight = hU.prototype.shiftRight = sU.prototype.shiftRight, sU.prototype.not = function() {
            return this.negate().prev()
          }, DU.prototype.not = hU.prototype.not = sU.prototype.not, sU.prototype.and = function(UU) {
            return jU(this, UU, (function(UU, pU) {
              return UU & pU
            }))
          }, DU.prototype.and = hU.prototype.and = sU.prototype.and, sU.prototype.or = function(UU) {
            return jU(this, UU, (function(UU, pU) {
              return UU | pU
            }))
          }, DU.prototype.or = hU.prototype.or = sU.prototype.or, sU.prototype.xor = function(UU) {
            return jU(this, UU, (function(UU, pU) {
              return UU ^ pU
            }))
          }, DU.prototype.xor = hU.prototype.xor = sU.prototype.xor;
          var eU = 1 << 30;

          function QU(UU) {
            var pU = UU.value,
              EU = "number" === typeof pU ? pU | eU : "bigint" === typeof pU ? pU | BigInt(eU) : pU[0] + pU[1] * aU | 1073758208;
            return EU & -EU
          }

          function tU(UU, aU) {
            if (aU.compareTo(UU) <= 0) {
              var EU = tU(UU, aU.square(aU)),
                cU = EU.p,
                XU = EU.e,
                dU = cU.multiply(aU);
              return dU.compareTo(UU) <= 0 ? {
                p: dU,
                e: 2 * XU + 1
              } : {
                p: cU,
                e: 2 * XU
              }
            }
            return {
              p: pU(1),
              e: 0
            }
          }

          function JU(UU, pU) {
            return UU = ap(UU), pU = ap(pU), UU.greater(pU) ? UU : pU
          }

          function yU(UU, pU) {
            return UU = ap(UU), pU = ap(pU), UU.lesser(pU) ? UU : pU
          }

          function kU(UU, pU) {
            if (UU = ap(UU).abs(), pU = ap(pU).abs(), UU.equals(pU)) return UU;
            if (UU.isZero()) return pU;
            if (pU.isZero()) return UU;
            for (var aU, EU, cU = HU[1]; UU.isEven() && pU.isEven();) aU = yU(QU(UU), QU(pU)), UU = UU.divide(aU), pU = pU.divide(aU), cU = cU.multiply(aU);
            for (; UU.isEven();) UU = UU.divide(QU(UU));
            do {
              for (; pU.isEven();) pU = pU.divide(QU(pU));
              UU.greater(pU) && (EU = pU, pU = UU, UU = EU), pU = pU.subtract(UU)
            } while (!pU.isZero());
            return cU.isUnit() ? UU : UU.multiply(cU)
          }
          sU.prototype.bitLength = function() {
            var UU = this;
            return UU.compareTo(pU(0)) < 0 && (UU = UU.negate().subtract(pU(1))), 0 === UU.compareTo(pU(0)) ? pU(0) : pU(tU(UU, pU(2)).e).add(pU(1))
          }, DU.prototype.bitLength = hU.prototype.bitLength = sU.prototype.bitLength;
          var oU = function(UU, pU, aU, EU) {
            aU = aU || XU, UU = String(UU), EU || (UU = UU.toLowerCase(), aU = aU.toLowerCase());
            var cU, dU = UU.length,
              HU = Math.abs(pU),
              sU = {};
            for (cU = 0; cU < aU.length; cU++) sU[aU[cU]] = cU;
            for (cU = 0; cU < dU; cU++)
              if ("-" !== (vU = UU[cU]) && vU in sU && sU[vU] >= HU) {
                if ("1" === vU && 1 === HU) continue;
                throw new Error(vU + " is not a valid digit in base " + pU + ".")
              } pU = ap(pU);
            var hU = [],
              DU = "-" === UU[0];
            for (cU = DU ? 1 : 0; cU < UU.length; cU++) {
              var vU;
              if ((vU = UU[cU]) in sU) hU.push(ap(sU[vU]));
              else {
                if ("<" !== vU) throw new Error(vU + " is not a valid character");
                var AU = cU;
                do {
                  cU++
                } while (">" !== UU[cU] && cU < UU.length);
                hU.push(ap(UU.slice(AU + 1, cU)))
              }
            }
            return gU(hU, pU, DU)
          };

          function gU(UU, pU, aU) {
            var EU, cU = HU[0],
              XU = HU[1];
            for (EU = UU.length - 1; EU >= 0; EU--) cU = cU.add(UU[EU].times(XU)), XU = XU.times(pU);
            return aU ? cU.negate() : cU
          }

          function mU(UU, pU) {
            return UU < (pU = pU || XU).length ? pU[UU] : "<" + UU + ">"
          }

          function wU(UU, aU) {
            if ((aU = pU(aU)).isZero()) {
              if (UU.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (aU.equals(-1)) {
              if (UU.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (UU.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-UU.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var EU = Array.apply(null, Array(UU.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return EU.unshift([1]), {
                value: [].concat.apply([], EU),
                isNegative: !1
              }
            }
            var cU = !1;
            if (UU.isNegative() && aU.isPositive() && (cU = !0, UU = UU.abs()), aU.isUnit()) return UU.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(UU.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: cU
            };
            for (var XU, dU = [], HU = UU; HU.isNegative() || HU.compareAbs(aU) >= 0;) {
              XU = HU.divmod(aU), HU = XU.quotient;
              var sU = XU.remainder;
              sU.isNegative() && (sU = aU.minus(sU).abs(), HU = HU.next()), dU.push(sU.toJSNumber())
            }
            return dU.push(HU.toJSNumber()), {
              value: dU.reverse(),
              isNegative: cU
            }
          }

          function OU(UU, pU, aU) {
            var EU = wU(UU, pU);
            return (EU.isNegative ? "-" : "") + EU.value.map((function(UU) {
              return mU(UU, aU)
            })).join("")
          }

          function Up(UU) {
            if (vU(+UU)) {
              var pU = +UU;
              if (pU === VU(pU)) return dU ? new DU(BigInt(pU)) : new hU(pU);
              throw new Error("Invalid integer: " + UU)
            }
            var aU = "-" === UU[0];
            aU && (UU = UU.slice(1));
            var EU = UU.split(/e/i);
            if (EU.length > 2) throw new Error("Invalid integer: " + EU.join("e"));
            if (2 === EU.length) {
              var cU = EU[1];
              if ("+" === cU[0] && (cU = cU.slice(1)), (cU = +cU) !== VU(cU) || !vU(cU)) throw new Error("Invalid integer: " + cU + " is not a valid exponent.");
              var XU = EU[0],
                HU = XU.indexOf(".");
              if (HU >= 0 && (cU -= XU.length - HU - 1, XU = XU.slice(0, HU) + XU.slice(HU + 1)), cU < 0) throw new Error("Cannot include negative exponent part for integers");
              UU = XU += new Array(cU + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(UU)) throw new Error("Invalid integer: " + UU);
            if (dU) return new DU(BigInt(aU ? "-" + UU : UU));
            for (var AU = [], nU = UU.length, KU = nU - 7; nU > 0;) AU.push(+UU.slice(KU, nU)), (KU -= 7) < 0 && (KU = 0), nU -= 7;
            return MU(AU), new sU(AU, aU)
          }

          function pp(UU) {
            if (dU) return new DU(BigInt(UU));
            if (vU(UU)) {
              if (UU !== VU(UU)) throw new Error(UU + " is not an integer.");
              return new hU(UU)
            }
            return Up(UU.toString())
          }

          function ap(UU) {
            return "number" === typeof UU ? pp(UU) : "string" === typeof UU ? Up(UU) : "bigint" === typeof UU ? new DU(UU) : UU
          }
          sU.prototype.toArray = function(UU) {
            return wU(this, UU)
          }, hU.prototype.toArray = function(UU) {
            return wU(this, UU)
          }, DU.prototype.toArray = function(UU) {
            return wU(this, UU)
          }, sU.prototype.toString = function(pU, aU) {
            if (pU === UU && (pU = 10), 10 !== pU || aU) return OU(this, pU, aU);
            for (var EU, cU = this.value, XU = cU.length, dU = String(cU[--XU]); --XU >= 0;) EU = String(cU[XU]), dU += "0000000".slice(EU.length) + EU;
            return (this.sign ? "-" : "") + dU
          }, hU.prototype.toString = function(pU, aU) {
            return pU === UU && (pU = 10), 10 != pU || aU ? OU(this, pU, aU) : String(this.value)
          }, DU.prototype.toString = hU.prototype.toString, DU.prototype.toJSON = sU.prototype.toJSON = hU.prototype.toJSON = function() {
            return this.toString()
          }, sU.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, sU.prototype.toJSNumber = sU.prototype.valueOf, hU.prototype.valueOf = function() {
            return this.value
          }, hU.prototype.toJSNumber = hU.prototype.valueOf, DU.prototype.valueOf = DU.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Ep = 0; Ep < 1e3; Ep++) HU[Ep] = ap(Ep), Ep > 0 && (HU[-Ep] = ap(-Ep));
          return HU.one = HU[1], HU.zero = HU[0], HU.minusOne = HU[-1], HU.max = JU, HU.min = yU, HU.gcd = kU, HU.lcm = function(UU, pU) {
            return UU = ap(UU).abs(), pU = ap(pU).abs(), UU.divide(kU(UU, pU)).multiply(pU)
          }, HU.isInstance = function(UU) {
            return UU instanceof sU || UU instanceof hU || UU instanceof DU
          }, HU.randBetween = function(UU, pU, EU) {
            UU = ap(UU), pU = ap(pU);
            var cU = EU || Math.random,
              XU = yU(UU, pU),
              dU = JU(UU, pU).subtract(XU).add(1);
            if (dU.isSmall) return XU.add(Math.floor(cU() * dU));
            for (var sU = wU(dU, aU).value, hU = [], DU = !0, vU = 0; vU < sU.length; vU++) {
              var AU = DU ? sU[vU] + (vU + 1 < sU.length ? sU[vU + 1] / aU : 0) : aU,
                nU = VU(cU() * AU);
              hU.push(nU), nU < sU[vU] && (DU = !1)
            }
            return XU.add(HU.fromArray(hU, aU, !1))
          }, HU.fromArray = function(UU, pU, aU) {
            return gU(UU.map(ap), ap(pU || 10), aU)
          }, HU
        }();
        UU.hasOwnProperty("exports") && (UU.exports = pU)
      }(Ya)), Ya.exports),
      La = XU(Na);

    function Ga(UU, pU, aU) {
      let EU = 0;
      for (let cU = 0; cU < aU; cU++) {
        const aU = UU[pU + cU];
        if (void 0 === aU) break;
        EU += aU * 16 ** cU
      }
      return EU
    }

    function Sa(UU) {
      const pU = [];
      for (let aU = 0; aU < UU.length; aU++) {
        let EU = Number(UU[aU]);
        for (let UU = 0; EU || UU < pU.length; UU++) EU += 10 * (pU[UU] || 0), pU[UU] = EU % 16, EU = (EU - pU[UU]) / 16
      }
      return pU
    }

    function ia(UU) {
      const pU = Sa(UU),
        aU = Array(4);
      for (let EU = 0; EU < 4; EU++) aU[3 - EU] = Ga(pU, 4 * EU, 4);
      return aU
    }
    class ja {
      static fromString(UU) {
        return new ja(ia(UU), UU)
      }
      static fromBit(UU) {
        const pU = Array(4),
          aU = Math.floor(UU / 16);
        for (let EU = 0; EU < 4; EU++) pU[3 - EU] = EU === aU ? 1 << UU - 16 * aU : 0;
        return new ja(pU)
      }
      constructor(UU, pU) {
        this.parts = UU, this.str = pU
      }
      and(UU) {
        let {
          parts: pU
        } = UU;
        return new ja(this.parts.map(((UU, aU) => UU & pU[aU])))
      }
      or(UU) {
        let {
          parts: pU
        } = UU;
        return new ja(this.parts.map(((UU, aU) => UU | pU[aU])))
      }
      xor(UU) {
        let {
          parts: pU
        } = UU;
        return new ja(this.parts.map(((UU, aU) => UU ^ pU[aU])))
      }
      not() {
        return new ja(this.parts.map((UU => ~UU)))
      }
      equals(UU) {
        let {
          parts: pU
        } = UU;
        return this.parts.every(((UU, aU) => UU === pU[aU]))
      }
      toString() {
        if (null != this.str) return this.str;
        const UU = new Array(16);
        return this.parts.forEach(((pU, aU) => {
          const EU = Sa(pU.toString());
          for (let cU = 0; cU < 4; cU++) UU[cU + 4 * aU] = EU[3 - cU] || 0
        })), this.str = La.fromArray(UU, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const ea = function() {
      try {
        return BigInt, !0
      } catch (UU) {
        return !1
      }
    }();
    ea && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Qa = {},
      ta = ea ? function(UU) {
        return BigInt(UU)
      } : function(UU) {
        return UU instanceof ja ? UU : ("number" === typeof UU && (UU = UU.toString()), null != Qa[UU] || (Qa[UU] = ja.fromString(UU)), Qa[UU])
      },
      Ja = ta(0),
      ya = ea ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ja)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ja;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja).and(UU)
      },
      ka = ea ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ja)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ja;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja).or(UU)
      },
      oa = ea ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ja)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ja;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja).xor(UU)
      },
      ga = ea ? function(UU, pU) {
        return UU === pU
      } : function(UU, pU) {
        return null == UU || null == pU ? UU == pU : UU.equals(pU)
      };
    var ma, wa, Oa, UE, pE = {
      combine: function() {
        let UU = arguments.length <= 0 ? void 0 : arguments[0];
        for (let pU = 1; pU < arguments.length; pU++) UU = ka(UU, pU < 0 || arguments.length <= pU ? void 0 : arguments[pU]);
        return UU
      },
      add: function(UU, pU) {
        return pU === Ja ? UU : ka(UU, pU)
      },
      remove: function(UU, pU) {
        return pU === Ja ? UU : oa(UU, ya(UU, pU))
      },
      filter: ya,
      invert: ea ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ja).not()
      },
      has: function(UU, pU) {
        return ga(ya(UU, pU), pU)
      },
      hasAny: function(UU, pU) {
        return !ga(ya(UU, pU), Ja)
      },
      equals: ga,
      deserialize: ta,
      getFlag: ea ? function(UU) {
        return BigInt(1) << BigInt(UU)
      } : function(UU) {
        return ja.fromBit(UU)
      }
    };
    ! function(UU) {
      UU[UU.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", UU[UU.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", UU[UU.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", UU[UU.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", UU[UU.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", UU[UU.RATELIMITED = 4002] = "RATELIMITED", UU[UU.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", UU[UU.INVALID_VERSION = 4004] = "INVALID_VERSION", UU[UU.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(ma || (ma = {})),
    function(UU) {
      UU[UU.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", UU[UU.INVALID_COMMAND = 4002] = "INVALID_COMMAND", UU[UU.INVALID_GUILD = 4003] = "INVALID_GUILD", UU[UU.INVALID_EVENT = 4004] = "INVALID_EVENT", UU[UU.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", UU[UU.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", UU[UU.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", UU[UU.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", UU[UU.INVALID_TOKEN = 4009] = "INVALID_TOKEN", UU[UU.INVALID_USER = 4010] = "INVALID_USER"
    }(wa || (wa = {})),
    function(UU) {
      UU.LANDSCAPE = "landscape", UU.PORTRAIT = "portrait"
    }(Oa || (Oa = {})),
    function(UU) {
      UU.MOBILE = "mobile", UU.DESKTOP = "desktop"
    }(UE || (UE = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: pE.getFlag(0),
      KICK_MEMBERS: pE.getFlag(1),
      BAN_MEMBERS: pE.getFlag(2),
      ADMINISTRATOR: pE.getFlag(3),
      MANAGE_CHANNELS: pE.getFlag(4),
      MANAGE_GUILD: pE.getFlag(5),
      ADD_REACTIONS: pE.getFlag(6),
      VIEW_AUDIT_LOG: pE.getFlag(7),
      PRIORITY_SPEAKER: pE.getFlag(8),
      STREAM: pE.getFlag(9),
      VIEW_CHANNEL: pE.getFlag(10),
      SEND_MESSAGES: pE.getFlag(11),
      SEND_TTS_MESSAGES: pE.getFlag(12),
      MANAGE_MESSAGES: pE.getFlag(13),
      EMBED_LINKS: pE.getFlag(14),
      ATTACH_FILES: pE.getFlag(15),
      READ_MESSAGE_HISTORY: pE.getFlag(16),
      MENTION_EVERYONE: pE.getFlag(17),
      USE_EXTERNAL_EMOJIS: pE.getFlag(18),
      VIEW_GUILD_INSIGHTS: pE.getFlag(19),
      CONNECT: pE.getFlag(20),
      SPEAK: pE.getFlag(21),
      MUTE_MEMBERS: pE.getFlag(22),
      DEAFEN_MEMBERS: pE.getFlag(23),
      MOVE_MEMBERS: pE.getFlag(24),
      USE_VAD: pE.getFlag(25),
      CHANGE_NICKNAME: pE.getFlag(26),
      MANAGE_NICKNAMES: pE.getFlag(27),
      MANAGE_ROLES: pE.getFlag(28),
      MANAGE_WEBHOOKS: pE.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: pE.getFlag(30),
      USE_APPLICATION_COMMANDS: pE.getFlag(31),
      REQUEST_TO_SPEAK: pE.getFlag(32),
      MANAGE_EVENTS: pE.getFlag(33),
      MANAGE_THREADS: pE.getFlag(34),
      CREATE_PUBLIC_THREADS: pE.getFlag(35),
      CREATE_PRIVATE_THREADS: pE.getFlag(36),
      USE_EXTERNAL_STICKERS: pE.getFlag(37),
      SEND_MESSAGES_IN_THREADS: pE.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: pE.getFlag(39),
      MODERATE_MEMBERS: pE.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: pE.getFlag(41),
      USE_SOUNDBOARD: pE.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: pE.getFlag(43),
      CREATE_EVENTS: pE.getFlag(44),
      USE_EXTERNAL_SOUNDS: pE.getFlag(45),
      SEND_VOICE_MESSAGES: pE.getFlag(46),
      SEND_POLLS: pE.getFlag(49),
      USE_EXTERNAL_APPS: pE.getFlag(50)
    });

    function aE(UU) {
      return Ia((pU => {
        var aU;
        const [EU] = null !== (aU = Object.entries(UU).find((UU => {
          let [, aU] = UU;
          return aU === pU
        }))) && void 0 !== aU ? aU : [];
        return null != pU && void 0 === EU ? UU.UNHANDLED : pU
      }), gp().or(mp()))
    }

    function EE(UU) {
      const pU = yp().transform((pU => {
        const aU = UU.safeParse(pU);
        return aU.success ? aU.data : UU._def.defaultValue()
      }));
      return pU.overlayType = UU, pU
    }
    const cE = ua.object({
        image_url: ua.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      XE = ua.object({
        mediaUrl: ua.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      dE = ua.object({
        access_token: ua.union([ua.string(), ua.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      HE = ua.object({
        access_token: ua.string(),
        user: ua.object({
          username: ua.string(),
          discriminator: ua.string(),
          id: ua.string(),
          avatar: ua.union([ua.string(), ua.null()]).optional(),
          public_flags: ua.number(),
          global_name: ua.union([ua.string(), ua.null()]).optional()
        }),
        scopes: ua.array(EE(ua.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(ua.literal(-1)).default(-1))),
        expires: ua.string(),
        application: ua.object({
          description: ua.string(),
          icon: ua.union([ua.string(), ua.null()]).optional(),
          id: ua.string(),
          rpc_origins: ua.array(ua.string()).optional(),
          name: ua.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      sE = ua.object({
        participants: ua.array(ua.object({
          id: ua.string(),
          username: ua.string(),
          global_name: ua.union([ua.string(), ua.null()]).optional(),
          discriminator: ua.string(),
          avatar: ua.union([ua.string(), ua.null()]).optional(),
          flags: ua.number(),
          bot: ua.boolean(),
          avatar_decoration_data: ua.union([ua.object({
            asset: ua.union([ua.string(), ua.null()]).optional(),
            skuId: ua.string().optional(),
            expiresAt: ua.number().optional()
          }), ua.null()]).optional(),
          premium_type: ua.union([ua.number(), ua.null()]).optional(),
          nickname: ua.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      hE = ua.object({
        command: ua.string(),
        options: ua.array(ua.object({
          name: ua.string(),
          value: ua.string()
        })).optional(),
        content: ua.string().max(2e3).optional(),
        require_launch_channel: ua.boolean().optional(),
        preview_image: ua.object({
          height: ua.number(),
          url: ua.string(),
          width: ua.number()
        }).optional(),
        components: ua.array(ua.object({
          type: ua.literal(1),
          components: ua.array(ua.object({
            type: ua.literal(2),
            style: ua.number().gte(1).lte(5),
            label: ua.string().max(80).optional(),
            custom_id: ua.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: ua.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      DE = ua.object({
        success: ua.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      vE = ua.object({
        custom_id: ua.string().max(64).optional(),
        message: ua.string().max(1e3),
        link_id: ua.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      AE = ua.object({
        success: ua.boolean(),
        didCopyLink: ua.boolean(),
        didSendMessage: ua.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      nE = ua.object({
        relationships: ua.array(ua.object({
          type: ua.number(),
          user: ua.object({
            id: ua.string(),
            username: ua.string(),
            global_name: ua.union([ua.string(), ua.null()]).optional(),
            discriminator: ua.string(),
            avatar: ua.union([ua.string(), ua.null()]).optional(),
            flags: ua.number(),
            bot: ua.boolean(),
            avatar_decoration_data: ua.union([ua.object({
              asset: ua.union([ua.string(), ua.null()]).optional(),
              skuId: ua.string().optional(),
              expiresAt: ua.number().optional()
            }), ua.null()]).optional(),
            premium_type: ua.union([ua.number(), ua.null()]).optional()
          }),
          presence: ua.object({
            status: ua.string(),
            activity: ua.union([ua.object({
              session_id: ua.string().optional(),
              type: ua.number().optional(),
              name: ua.string(),
              url: ua.union([ua.string(), ua.null()]).optional(),
              application_id: ua.string().optional(),
              status_display_type: ua.number().optional(),
              state: ua.string().optional(),
              state_url: ua.string().optional(),
              details: ua.string().optional(),
              details_url: ua.string().optional(),
              emoji: ua.union([ua.object({
                name: ua.string(),
                id: ua.union([ua.string(), ua.null()]).optional(),
                animated: ua.union([ua.boolean(), ua.null()]).optional()
              }), ua.null()]).optional(),
              assets: ua.object({
                large_image: ua.string().optional(),
                large_text: ua.string().optional(),
                large_url: ua.string().optional(),
                small_image: ua.string().optional(),
                small_text: ua.string().optional(),
                small_url: ua.string().optional()
              }).optional(),
              timestamps: ua.object({
                start: ua.number().optional(),
                end: ua.number().optional()
              }).optional(),
              party: ua.object({
                id: ua.string().optional(),
                size: ua.array(ua.number()).min(2).max(2).optional(),
                privacy: ua.number().optional()
              }).optional(),
              secrets: ua.object({
                match: ua.string().optional(),
                join: ua.string().optional()
              }).optional(),
              sync_id: ua.string().optional(),
              created_at: ua.number().optional(),
              instance: ua.boolean().optional(),
              flags: ua.number().optional(),
              metadata: ua.object({}).optional(),
              platform: ua.string().optional(),
              supported_platforms: ua.array(ua.string()).optional(),
              buttons: ua.array(ua.string()).optional(),
              hangStatus: ua.string().optional()
            }), ua.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      ME = ua.object({
        user_id: ua.string(),
        content: ua.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      KE = ua.object({
        id: ua.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      VE = ua.union([ua.object({
        id: ua.string(),
        username: ua.string(),
        global_name: ua.union([ua.string(), ua.null()]).optional(),
        discriminator: ua.string(),
        avatar: ua.union([ua.string(), ua.null()]).optional(),
        flags: ua.number(),
        bot: ua.boolean(),
        avatar_decoration_data: ua.union([ua.object({
          asset: ua.union([ua.string(), ua.null()]).optional(),
          skuId: ua.string().optional(),
          expiresAt: ua.number().optional()
        }), ua.null()]).optional(),
        premium_type: ua.union([ua.number(), ua.null()]).optional()
      }), ua.null()]),
      bE = ua.object({
        quest_id: ua.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      CE = ua.object({
        quest_id: ua.string(),
        is_enrolled: ua.boolean(),
        enrolled_at: ua.union([ua.string(), ua.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      rE = ua.object({
        quest_id: ua.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      TE = ua.object({
        success: ua.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      fE = ua.object({
        quest_id: ua.string(),
        enrolled_at: ua.union([ua.string(), ua.null()]).optional(),
        completed_at: ua.union([ua.string(), ua.null()]).optional(),
        external_cta_url: ua.string()
      }).describe('Response for "GET_QUEST" Command'),
      WE = ua.object({
        ticket: ua.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var qE;
    ! function(UU) {
      UU.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", UU.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", UU.AUTHENTICATE = "AUTHENTICATE", UU.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", UU.SHARE_INTERACTION = "SHARE_INTERACTION", UU.SHARE_LINK = "SHARE_LINK", UU.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", UU.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", UU.GET_USER = "GET_USER", UU.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", UU.QUEST_START_TIMER = "QUEST_START_TIMER", UU.GET_QUEST = "GET_QUEST", UU.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(qE || (qE = {}));
    const lE = ua.object({}).optional().nullable(),
      RE = ua.void(),
      FE = {
        [qE.INITIATE_IMAGE_UPLOAD]: {
          request: RE,
          response: cE
        },
        [qE.OPEN_SHARE_MOMENT_DIALOG]: {
          request: XE,
          response: lE
        },
        [qE.AUTHENTICATE]: {
          request: dE,
          response: HE
        },
        [qE.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: RE,
          response: sE
        },
        [qE.SHARE_INTERACTION]: {
          request: hE,
          response: DE
        },
        [qE.SHARE_LINK]: {
          request: vE,
          response: AE
        },
        [qE.GET_RELATIONSHIPS]: {
          request: RE,
          response: nE
        },
        [qE.INVITE_USER_EMBEDDED]: {
          request: ME,
          response: lE
        },
        [qE.GET_USER]: {
          request: KE,
          response: VE
        },
        [qE.GET_QUEST_ENROLLMENT_STATUS]: {
          request: bE,
          response: CE
        },
        [qE.QUEST_START_TIMER]: {
          request: rE,
          response: TE
        },
        [qE.GET_QUEST]: {
          request: RE,
          response: fE
        },
        [qE.REQUEST_PROXY_TICKET_REFRESH]: {
          request: RE,
          response: WE
        }
      },
      PE = "DISPATCH";
    var IE;
    ! function(UU) {
      UU.AUTHORIZE = "AUTHORIZE", UU.GET_GUILDS = "GET_GUILDS", UU.GET_GUILD = "GET_GUILD", UU.GET_CHANNEL = "GET_CHANNEL", UU.GET_CHANNELS = "GET_CHANNELS", UU.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", UU.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", UU.SUBSCRIBE = "SUBSCRIBE", UU.UNSUBSCRIBE = "UNSUBSCRIBE", UU.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", UU.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", UU.SET_ACTIVITY = "SET_ACTIVITY", UU.GET_SKUS = "GET_SKUS", UU.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", UU.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", UU.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", UU.START_PURCHASE = "START_PURCHASE", UU.SET_CONFIG = "SET_CONFIG", UU.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", UU.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", UU.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", UU.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", UU.CAPTURE_LOG = "CAPTURE_LOG", UU.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", UU.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", UU.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", UU.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", UU.AUTHENTICATE = "AUTHENTICATE", UU.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", UU.GET_QUEST = "GET_QUEST", UU.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", UU.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", UU.GET_USER = "GET_USER", UU.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", UU.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", UU.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", UU.QUEST_START_TIMER = "QUEST_START_TIMER", UU.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", UU.SHARE_INTERACTION = "SHARE_INTERACTION", UU.SHARE_LINK = "SHARE_LINK"
    }(IE || (IE = {}));
    const ZE = Da({
        cmd: gp(),
        data: da(),
        evt: ca(),
        nonce: gp()
      }).passthrough(),
      xE = (aE(Object.assign(Object.assign({}, HE.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), nE.shape.relationships.element),
      zE = Da({
        id: gp(),
        username: gp(),
        discriminator: gp(),
        global_name: gp().optional().nullable(),
        avatar: gp().optional().nullable(),
        avatar_decoration_data: Da({
          asset: gp(),
          sku_id: gp().optional()
        }).nullable(),
        bot: Ua(),
        flags: mp().optional().nullable(),
        premium_type: mp().optional().nullable()
      }),
      BE = Da({
        user: zE,
        nick: gp().optional().nullable(),
        roles: ha(gp()),
        joined_at: gp(),
        deaf: Ua(),
        mute: Ua()
      }),
      uE = Da({
        user_id: gp(),
        nick: gp().optional().nullable(),
        guild_id: gp(),
        avatar: gp().optional().nullable(),
        avatar_decoration_data: Da({
          asset: gp(),
          sku_id: gp().optional().nullable()
        }).optional().nullable(),
        color_string: gp().optional().nullable()
      }),
      YE = Da({
        id: gp(),
        name: gp().optional().nullable(),
        roles: ha(gp()).optional().nullable(),
        user: zE.optional().nullable(),
        require_colons: Ua().optional().nullable(),
        managed: Ua().optional().nullable(),
        animated: Ua().optional().nullable(),
        available: Ua().optional().nullable()
      }),
      NE = Da({
        mute: Ua(),
        deaf: Ua(),
        self_mute: Ua(),
        self_deaf: Ua(),
        suppress: Ua()
      }),
      LE = Da({
        mute: Ua(),
        nick: gp(),
        user: zE,
        voice_state: NE,
        volume: mp()
      }),
      GE = aE({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      SE = Da({
        name: gp(),
        type: mp(),
        url: gp().optional().nullable(),
        created_at: mp().optional().nullable(),
        timestamps: Da({
          start: mp(),
          end: mp()
        }).partial().optional().nullable(),
        application_id: gp().optional().nullable(),
        details: gp().optional().nullable(),
        details_url: gp().url().optional().nullable(),
        state: gp().optional().nullable(),
        state_url: gp().url().optional().nullable(),
        emoji: YE.optional().nullable(),
        party: Da({
          id: gp().optional().nullable(),
          size: ha(mp()).optional().nullable()
        }).optional().nullable(),
        assets: Da({
          large_image: gp().nullable(),
          large_text: gp().nullable(),
          large_url: gp().url().optional().nullable(),
          small_image: gp().nullable(),
          small_text: gp().nullable(),
          small_url: gp().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Da({
          join: gp(),
          match: gp()
        }).partial().optional().nullable(),
        instance: Ua().optional().nullable(),
        flags: mp().optional().nullable()
      }),
      iE = Da({
        id: gp(),
        type: aE({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: gp(),
        deny: gp()
      }),
      jE = {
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
      eE = Da({
        id: gp(),
        type: aE(jE),
        guild_id: gp().optional().nullable(),
        position: mp().optional().nullable(),
        permission_overwrites: ha(iE).optional().nullable(),
        name: gp().optional().nullable(),
        topic: gp().optional().nullable(),
        nsfw: Ua().optional().nullable(),
        last_message_id: gp().optional().nullable(),
        bitrate: mp().optional().nullable(),
        user_limit: mp().optional().nullable(),
        rate_limit_per_user: mp().optional().nullable(),
        recipients: ha(zE).optional().nullable(),
        icon: gp().optional().nullable(),
        owner_id: gp().optional().nullable(),
        application_id: gp().optional().nullable(),
        parent_id: gp().optional().nullable(),
        last_pin_timestamp: gp().optional().nullable()
      }),
      QE = Da({
        user: zE,
        guild_id: gp(),
        status: GE,
        activities: ha(SE),
        client_status: Da({
          desktop: GE,
          mobile: GE,
          web: GE
        }).partial()
      }),
      tE = Da({
        id: gp(),
        name: gp(),
        color: mp(),
        hoist: Ua(),
        position: mp(),
        permissions: gp(),
        managed: Ua(),
        mentionable: Ua()
      }),
      JE = (Da({
        id: gp(),
        name: gp(),
        owner_id: gp(),
        icon: gp().nullable(),
        icon_hash: gp().optional().nullable(),
        splash: gp().nullable(),
        discovery_splash: gp().nullable(),
        owner: Ua().optional().nullable(),
        permissions: gp().optional().nullable(),
        region: gp(),
        afk_channel_id: gp().nullable(),
        afk_timeout: mp(),
        widget_enabled: Ua().optional().nullable(),
        widget_channel_id: gp().optional().nullable(),
        verification_level: mp(),
        default_message_notifications: mp(),
        explicit_content_filter: mp(),
        roles: ha(tE),
        emojis: ha(YE),
        features: ha(gp()),
        mfa_level: mp(),
        application_id: gp().nullable(),
        system_channel_id: gp().nullable(),
        system_channel_flags: mp(),
        rules_channel_id: gp().nullable(),
        joined_at: gp().optional().nullable(),
        large: Ua().optional().nullable(),
        unavailable: Ua().optional().nullable(),
        member_count: mp().optional().nullable(),
        voice_states: ha(NE).optional().nullable(),
        members: ha(BE).optional().nullable(),
        channels: ha(eE).optional().nullable(),
        presences: ha(QE).optional().nullable(),
        max_presences: mp().optional().nullable(),
        max_members: mp().optional().nullable(),
        vanity_url_code: gp().nullable(),
        description: gp().nullable(),
        banner: gp().nullable(),
        premium_tier: mp(),
        premium_subscription_count: mp().optional().nullable(),
        preferred_locale: gp(),
        public_updates_channel_id: gp().nullable(),
        max_video_channel_users: mp().optional().nullable(),
        approximate_member_count: mp().optional().nullable(),
        approximate_presence_count: mp().optional().nullable()
      }), Da({
        id: gp(),
        guild_id: gp(),
        type: mp(),
        name: gp()
      })),
      yE = Da({
        id: gp(),
        filename: gp(),
        size: mp(),
        url: gp(),
        proxy_url: gp(),
        height: mp().optional().nullable(),
        width: mp().optional().nullable()
      }),
      kE = Da({
        text: gp(),
        icon_url: gp().optional().nullable(),
        proxy_icon_url: gp().optional().nullable()
      }),
      oE = Da({
        url: gp().optional().nullable(),
        proxy_url: gp().optional().nullable(),
        height: mp().optional().nullable(),
        width: mp().optional().nullable()
      }),
      gE = oE.omit({
        proxy_url: !0
      }),
      mE = Da({
        name: gp().optional().nullable(),
        url: gp().optional().nullable()
      }),
      wE = Da({
        name: gp().optional().nullable(),
        url: gp().optional().nullable(),
        icon_url: gp().optional().nullable(),
        proxy_icon_url: gp().optional().nullable()
      }),
      OE = Da({
        name: gp(),
        value: gp(),
        inline: Ua()
      }),
      Uc = Da({
        title: gp().optional().nullable(),
        type: gp().optional().nullable(),
        description: gp().optional().nullable(),
        url: gp().optional().nullable(),
        timestamp: gp().optional().nullable(),
        color: mp().optional().nullable(),
        footer: kE.optional().nullable(),
        image: oE.optional().nullable(),
        thumbnail: oE.optional().nullable(),
        video: gE.optional().nullable(),
        provider: mE.optional().nullable(),
        author: wE.optional().nullable(),
        fields: ha(OE).optional().nullable()
      }),
      pc = Da({
        count: mp(),
        me: Ua(),
        emoji: YE
      }),
      ac = Da({
        type: mp(),
        party_id: gp().optional().nullable()
      }),
      Ec = Da({
        id: gp(),
        cover_image: gp().optional().nullable(),
        description: gp(),
        icon: gp().optional().nullable(),
        name: gp()
      }),
      cc = Da({
        message_id: gp().optional().nullable(),
        channel_id: gp().optional().nullable(),
        guild_id: gp().optional().nullable()
      }),
      Xc = Da({
        id: gp(),
        channel_id: gp(),
        guild_id: gp().optional().nullable(),
        author: zE.optional().nullable(),
        member: BE.optional().nullable(),
        content: gp(),
        timestamp: gp(),
        edited_timestamp: gp().optional().nullable(),
        tts: Ua(),
        mention_everyone: Ua(),
        mentions: ha(zE),
        mention_roles: ha(gp()),
        mention_channels: ha(JE),
        attachments: ha(yE),
        embeds: ha(Uc),
        reactions: ha(pc).optional().nullable(),
        nonce: Aa([gp(), mp()]).optional().nullable(),
        pinned: Ua(),
        webhook_id: gp().optional().nullable(),
        type: mp(),
        activity: ac.optional().nullable(),
        application: Ec.optional().nullable(),
        message_reference: cc.optional().nullable(),
        flags: mp().optional().nullable(),
        stickers: ha(da()).optional().nullable(),
        referenced_message: da().optional().nullable()
      }),
      dc = Da({
        id: gp(),
        name: gp()
      }),
      Hc = Da({
        type: aE({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: mp(),
        name: gp()
      }),
      sc = Da({
        type: aE({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: Ua(),
        threshold: mp(),
        shortcut: ha(Hc),
        delay: mp()
      }),
      hc = Da({
        device_id: gp(),
        volume: mp(),
        available_devices: ha(dc)
      }),
      Dc = (Da({
        type: aE({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: gp(),
        vendor: Da({
          name: gp(),
          url: gp()
        }),
        model: Da({
          name: gp(),
          url: gp()
        }),
        related: ha(gp()),
        echo_cancellation: Ua().optional().nullable(),
        noise_suppression: Ua().optional().nullable(),
        automatic_gain_control: Ua().optional().nullable(),
        hardware_mute: Ua().optional().nullable()
      }), Da({
        id: gp(),
        name: gp(),
        type: aE({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Da({
          amount: mp(),
          currency: gp()
        }),
        application_id: gp(),
        flags: mp(),
        release_date: gp().nullable()
      })),
      vc = Da({
        id: gp(),
        sku_id: gp(),
        application_id: gp(),
        user_id: gp(),
        gift_code_flags: mp(),
        type: aE({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: gp().optional().nullable(),
        branches: ha(gp()).optional().nullable(),
        starts_at: gp().optional().nullable(),
        ends_at: gp().optional().nullable(),
        parent_id: gp().optional().nullable(),
        consumed: Ua().optional().nullable(),
        deleted: Ua().optional().nullable(),
        gift_code_batch_id: gp().optional().nullable()
      }),
      Ac = (aE({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), aE({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      nc = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Mc = (aE(nc), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Kc = (aE(Mc), "ERROR");
    var Vc;
    ! function(UU) {
      UU.READY = "READY", UU.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", UU.SPEAKING_START = "SPEAKING_START", UU.SPEAKING_STOP = "SPEAKING_STOP", UU.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", UU.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", UU.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", UU.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", UU.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", UU.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", UU.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", UU.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", UU.ACTIVITY_JOIN = "ACTIVITY_JOIN", UU.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Vc || (Vc = {}));
    const bc = ZE.extend({
        evt: qa(Vc),
        nonce: gp().nullable(),
        cmd: fa(PE),
        data: Da({}).passthrough()
      }),
      Cc = ZE.extend({
        evt: fa(Kc),
        data: Da({
          code: mp(),
          message: gp().optional()
        }).passthrough(),
        cmd: qa(IE),
        nonce: gp().nullable()
      }),
      rc = bc.extend({
        evt: gp()
      }),
      Tc = Aa([bc, rc, Cc]);

    function fc(UU) {
      const pU = UU.evt;
      if (!(pU in Vc)) throw new Error(`Unrecognized event type ${UU.evt}`);
      return Wc[pU].payload.parse(UU)
    }
    const Wc = {
      [Vc.READY]: {
        payload: bc.extend({
          evt: fa(Vc.READY),
          data: Da({
            v: mp(),
            config: Da({
              cdn_host: gp().optional(),
              api_endpoint: gp(),
              environment: gp()
            }),
            user: Da({
              id: gp(),
              username: gp(),
              discriminator: gp(),
              avatar: gp().optional()
            }).optional()
          })
        })
      },
      [Vc.VOICE_STATE_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.VOICE_STATE_UPDATE),
          data: LE
        }),
        subscribeArgs: Da({
          channel_id: gp()
        })
      },
      [Vc.SPEAKING_START]: {
        payload: bc.extend({
          evt: fa(Vc.SPEAKING_START),
          data: Da({
            lobby_id: gp().optional(),
            channel_id: gp().optional(),
            user_id: gp()
          })
        }),
        subscribeArgs: Da({
          lobby_id: gp().nullable().optional(),
          channel_id: gp().nullable().optional()
        })
      },
      [Vc.SPEAKING_STOP]: {
        payload: bc.extend({
          evt: fa(Vc.SPEAKING_STOP),
          data: Da({
            lobby_id: gp().optional(),
            channel_id: gp().optional(),
            user_id: gp()
          })
        }),
        subscribeArgs: Da({
          lobby_id: gp().nullable().optional(),
          channel_id: gp().nullable().optional()
        })
      },
      [Vc.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Da({
            layout_mode: aE(Mc)
          })
        })
      },
      [Vc.ORIENTATION_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.ORIENTATION_UPDATE),
          data: Da({
            screen_orientation: aE(nc),
            orientation: qa(Oa)
          })
        })
      },
      [Vc.CURRENT_USER_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.CURRENT_USER_UPDATE),
          data: zE
        })
      },
      [Vc.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.CURRENT_GUILD_MEMBER_UPDATE),
          data: uE
        }),
        subscribeArgs: Da({
          guild_id: gp()
        })
      },
      [Vc.ENTITLEMENT_CREATE]: {
        payload: bc.extend({
          evt: fa(Vc.ENTITLEMENT_CREATE),
          data: Da({
            entitlement: vc
          })
        })
      },
      [Vc.THERMAL_STATE_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.THERMAL_STATE_UPDATE),
          data: Da({
            thermal_state: Ac
          })
        })
      },
      [Vc.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Da({
            participants: sE.shape.participants
          })
        })
      },
      [Vc.RELATIONSHIP_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.RELATIONSHIP_UPDATE),
          data: xE
        })
      },
      [Vc.ACTIVITY_JOIN]: {
        payload: bc.extend({
          evt: fa(Vc.ACTIVITY_JOIN),
          data: Da({
            applicationId: gp(),
            secret: gp()
          })
        })
      },
      [Vc.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: bc.extend({
          evt: fa(Vc.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Da({
            quest_id: gp(),
            is_enrolled: Ua(),
            enrolled_at: gp().date()
          })
        })
      }
    };

    function qc(UU, pU) {
      throw pU
    }
    const lc = Da({}).nullable(),
      Rc = Da({
        code: gp()
      }),
      Fc = Da({
        guilds: ha(Da({
          id: gp(),
          name: gp()
        }))
      }),
      Pc = Da({
        id: gp(),
        name: gp(),
        icon_url: gp().optional(),
        members: ha(BE)
      }),
      Ic = Da({
        id: gp(),
        type: aE(jE),
        guild_id: gp().optional().nullable(),
        name: gp().optional().nullable(),
        topic: gp().optional().nullable(),
        bitrate: mp().optional().nullable(),
        user_limit: mp().optional().nullable(),
        position: mp().optional().nullable(),
        voice_states: ha(LE),
        messages: ha(Xc)
      }),
      Zc = Da({
        channels: ha(eE)
      }),
      xc = (Ic.nullable(), Ic.nullable()),
      zc = Ic.nullable(),
      Bc = (Da({
        input: hc,
        output: hc,
        mode: sc,
        automatic_gain_control: Ua(),
        echo_cancellation: Ua(),
        noise_suppression: Ua(),
        qos: Ua(),
        silence_warning: Ua(),
        deaf: Ua(),
        mute: Ua()
      }), Da({
        evt: gp()
      })),
      uc = Da({
        shortcut: Hc
      }),
      Yc = SE,
      Nc = Da({
        skus: ha(Dc)
      }),
      Lc = Da({
        entitlements: ha(vc)
      }),
      Gc = ha(vc).nullable(),
      Sc = Da({
        use_interactive_pip: Ua()
      }),
      ic = Da({
        locale: gp()
      }),
      jc = Da({
        enabled: Ua()
      }),
      ec = Da({
        permissions: Op().or(gp())
      }),
      Qc = EE(Da({
        opened: Ua().or(ca())
      }).default({
        opened: null
      })),
      tc = Da({
        iosKeyboardResizesView: Fa(Ua())
      }),
      Jc = ZE.extend({
        cmd: qa(IE),
        evt: ca()
      });

    function yc(UU) {
      let {
        cmd: pU,
        data: aU
      } = UU;
      switch (pU) {
        case IE.AUTHORIZE:
          return Rc.parse(aU);
        case IE.CAPTURE_SHORTCUT:
          return uc.parse(aU);
        case IE.ENCOURAGE_HW_ACCELERATION:
          return jc.parse(aU);
        case IE.GET_CHANNEL:
          return Ic.parse(aU);
        case IE.GET_CHANNELS:
          return Zc.parse(aU);
        case IE.GET_CHANNEL_PERMISSIONS:
          return ec.parse(aU);
        case IE.GET_GUILD:
          return Pc.parse(aU);
        case IE.GET_GUILDS:
          return Fc.parse(aU);
        case IE.GET_PLATFORM_BEHAVIORS:
          return tc.parse(aU);
        case IE.GET_CHANNEL:
          return Ic.parse(aU);
        case IE.SELECT_TEXT_CHANNEL:
          return zc.parse(aU);
        case IE.SELECT_VOICE_CHANNEL:
          return xc.parse(aU);
        case IE.SET_ACTIVITY:
          return Yc.parse(aU);
        case IE.GET_SKUS_EMBEDDED:
          return Nc.parse(aU);
        case IE.GET_ENTITLEMENTS_EMBEDDED:
          return Lc.parse(aU);
        case IE.SET_CONFIG:
          return Sc.parse(aU);
        case IE.START_PURCHASE:
          return Gc.parse(aU);
        case IE.SUBSCRIBE:
        case IE.UNSUBSCRIBE:
          return Bc.parse(aU);
        case IE.USER_SETTINGS_GET_LOCALE:
          return ic.parse(aU);
        case IE.OPEN_EXTERNAL_LINK:
          return Qc.parse(aU);
        case IE.SET_ORIENTATION_LOCK_STATE:
        case IE.SET_CERTIFIED_DEVICES:
        case IE.SEND_ANALYTICS_EVENT:
        case IE.OPEN_INVITE_DIALOG:
        case IE.CAPTURE_LOG:
        case IE.GET_SKUS:
        case IE.GET_ENTITLEMENTS:
          return lc.parse(aU);
        case IE.AUTHENTICATE:
        case IE.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case IE.GET_QUEST:
        case IE.GET_QUEST_ENROLLMENT_STATUS:
        case IE.GET_RELATIONSHIPS:
        case IE.GET_USER:
        case IE.INITIATE_IMAGE_UPLOAD:
        case IE.INVITE_USER_EMBEDDED:
        case IE.OPEN_SHARE_MOMENT_DIALOG:
        case IE.QUEST_START_TIMER:
        case IE.REQUEST_PROXY_TICKET_REFRESH:
        case IE.SHARE_INTERACTION:
        case IE.SHARE_LINK:
          const {
            response: UU
          } = FE[pU];
          return UU.parse(aU);
        default:
          qc(0, new Error(`Unrecognized command ${pU}`))
      }
    }

    function kc(UU) {
      return Object.assign(Object.assign({}, UU), {
        data: yc(UU)
      })
    }
    Da({
      frame_id: gp(),
      platform: qa(UE).optional().nullable()
    }), Da({
      v: fa(1),
      encoding: fa("json").optional(),
      client_id: gp(),
      frame_id: gp()
    });
    const oc = Da({
        code: mp(),
        message: gp().optional()
      }),
      gc = Da({
        evt: gp().nullable(),
        nonce: gp().nullable(),
        data: da().nullable(),
        cmd: gp()
      }).passthrough();

    function mc(UU) {
      const pU = gc.parse(UU);
      return null != pU.evt ? pU.evt === Kc ? Cc.parse(pU) : fc(Tc.parse(pU)) : kc(Jc.passthrough().parse(pU))
    }

    function wc(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const cU = ZE.extend({
        cmd: fa(pU),
        data: aU
      });
      return async aU => {
        const XU = await UU({
          cmd: pU,
          args: aU,
          transfer: EU(aU)
        });
        return cU.parse(XU).data
      }
    }

    function Oc(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const aU = FE[UU].response,
        EU = ZE.extend({
          cmd: fa(UU),
          data: aU
        });
      return aU => async cU => {
        const XU = await aU({
          cmd: UU,
          args: cU,
          transfer: pU(cU)
        });
        return EU.parse(XU).data
      }
    }
    const UX = UU => wc(UU, IE.AUTHORIZE, Rc),
      pX = UU => wc(UU, IE.CAPTURE_LOG, lc),
      aX = UU => wc(UU, IE.ENCOURAGE_HW_ACCELERATION, jc),
      EX = UU => wc(UU, IE.GET_CHANNEL, Ic),
      cX = UU => wc(UU, IE.GET_ENTITLEMENTS_EMBEDDED, Lc),
      XX = UU => wc(UU, IE.GET_SKUS_EMBEDDED, Nc),
      dX = UU => wc(UU, IE.GET_CHANNEL_PERMISSIONS, ec),
      HX = UU => wc(UU, IE.GET_PLATFORM_BEHAVIORS, tc),
      sX = UU => wc(UU, IE.OPEN_EXTERNAL_LINK, Qc),
      hX = UU => wc(UU, IE.OPEN_INVITE_DIALOG, lc);
    SE.mM({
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
      type: SE.shape.type.optional(),
      instance: SE.shape.instance.optional()
    }).nullable();
    const DX = UU => wc(UU, IE.SET_ACTIVITY, Yc),
      vX = UU => wc(UU, IE.SET_CONFIG, Sc);

    function AX(UU) {
      let {
        sendCommand: pU,
        cmd: aU,
        response: EU,
        fallbackTransform: cU,
        transferTransform: XU = () => {}
      } = UU;
      const dU = ZE.extend({
        cmd: fa(aU),
        data: EU
      });
      return async UU => {
        try {
          const EU = await pU({
            cmd: aU,
            args: UU,
            transfer: XU(UU)
          });
          return dU.parse(EU).data
        } catch (EU) {
          if (EU.code === wa.INVALID_PAYLOAD) {
            const EU = cU(UU),
              HU = await pU({
                cmd: aU,
                args: EU,
                transfer: XU(EU)
              });
            return dU.parse(HU).data
          }
          throw EU
        }
      }
    }
    const nX = UU => ({
        lock_state: UU.lock_state,
        picture_in_picture_lock_state: UU.picture_in_picture_lock_state
      }),
      MX = UU => AX({
        sendCommand: UU,
        cmd: IE.SET_ORIENTATION_LOCK_STATE,
        response: lc,
        fallbackTransform: nX
      }),
      KX = UU => wc(UU, IE.START_PURCHASE, Gc),
      VX = UU => wc(UU, IE.USER_SETTINGS_GET_LOCALE, ic),
      bX = Oc(qE.AUTHENTICATE),
      CX = Oc(qE.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      rX = Oc(qE.GET_QUEST),
      TX = Oc(qE.GET_QUEST_ENROLLMENT_STATUS),
      fX = Oc(qE.GET_RELATIONSHIPS),
      WX = Oc(qE.GET_USER),
      qX = Oc(qE.INITIATE_IMAGE_UPLOAD),
      lX = Oc(qE.INVITE_USER_EMBEDDED),
      RX = Oc(qE.OPEN_SHARE_MOMENT_DIALOG),
      FX = Oc(qE.QUEST_START_TIMER),
      PX = Oc(qE.REQUEST_PROXY_TICKET_REFRESH),
      IX = Oc(qE.SHARE_INTERACTION),
      ZX = Oc(qE.SHARE_LINK);
    class xX extends Error {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(pU), this.code = UU, this.message = pU, this.name = "Discord SDK Error"
      }
    }
    const zX = ["log", "warn", "debug", "info", "error"];

    function BX(UU, pU, aU) {
      const EU = UU[pU],
        cU = UU;
      EU && (UU[pU] = function() {
        const UU = [].slice.call(arguments),
          XU = "" + UU.join(" ");
        aU(pU, XU), EU.apply(cU, UU)
      })
    }
    var uX = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let YX;
    const NX = new Uint8Array(16);

    function LX() {
      if (!YX) {
        if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
        YX = crypto.getRandomValues.bind(crypto)
      }
      return YX(NX)
    }
    const GX = [];
    for (let xd = 0; xd < 256; ++xd) GX.push((xd + 256).toString(16).slice(1));

    function SX(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return (GX[UU[pU + 0]] + GX[UU[pU + 1]] + GX[UU[pU + 2]] + GX[UU[pU + 3]] + "-" + GX[UU[pU + 4]] + GX[UU[pU + 5]] + "-" + GX[UU[pU + 6]] + GX[UU[pU + 7]] + "-" + GX[UU[pU + 8]] + GX[UU[pU + 9]] + "-" + GX[UU[pU + 10]] + GX[UU[pU + 11]] + GX[UU[pU + 12]] + GX[UU[pU + 13]] + GX[UU[pU + 14]] + GX[UU[pU + 15]]).toLowerCase()
    }

    function iX(UU, pU, aU) {
      if (uX.randomUUID && !pU && !UU) return uX.randomUUID();
      const EU = (UU = UU || {}).random ?? UU.rng?.() ?? LX();
      if (EU.length < 16) throw new Error("Random bytes length must be >= 16");
      return EU[6] = 15 & EU[6] | 64, EU[8] = 63 & EU[8] | 128, SX(EU)
    }
    var jX;
    ! function(UU) {
      UU[UU.HANDSHAKE = 0] = "HANDSHAKE", UU[UU.FRAME = 1] = "FRAME", UU[UU.CLOSE = 2] = "CLOSE", UU[UU.HELLO = 3] = "HELLO"
    }(jX || (jX = {}));
    const eX = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);

    function QX() {
      var UU;
      return [null !== (UU = window.parent.opener) && void 0 !== UU ? UU : window.parent, document.referrer ? document.referrer : "*"]
    }
    class tX {
      getTransfer(UU) {
        var pU;
        switch (UU.cmd) {
          case IE.SUBSCRIBE:
          case IE.UNSUBSCRIBE:
            return;
          default:
            return null !== (pU = UU.transfer) && void 0 !== pU ? pU : void 0
        }
      }
      constructor(UU, pU) {
        var aU;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new vU, this.pendingCommands = new Map, this.sendCommand = UU => {
            var pU;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const aU = iX();
            null === (pU = this.source) || void 0 === pU || pU.postMessage([jX.FRAME, Object.assign(Object.assign({}, UU), {
              nonce: aU
            })], this.sourceOrigin, this.getTransfer(UU));
            return new Promise(((UU, pU) => {
              this.pendingCommands.set(aU, {
                resolve: UU,
                reject: pU
              })
            }))
          }, this.commands = (aU = this.sendCommand, {
            authorize: UX(aU),
            captureLog: pX(aU),
            encourageHardwareAcceleration: aX(aU),
            getChannel: EX(aU),
            getChannelPermissions: dX(aU),
            getEntitlements: cX(aU),
            getPlatformBehaviors: HX(aU),
            getSkus: XX(aU),
            openExternalLink: sX(aU),
            openInviteDialog: hX(aU),
            setActivity: DX(aU),
            setConfig: vX(aU),
            setOrientationLockState: MX(aU),
            startPurchase: KX(aU),
            userSettingsGetLocale: VX(aU),
            getInstanceConnectedParticipants: CX(aU),
            authenticate: bX(aU),
            getActivityInstanceConnectedParticipants: CX(aU),
            getQuest: rX(aU),
            getQuestEnrollmentStatus: TX(aU),
            getRelationships: fX(aU),
            getUser: WX(aU),
            initiateImageUpload: qX(aU),
            inviteUserEmbedded: lX(aU),
            openShareMomentDialog: RX(aU),
            questStartTimer: FX(aU),
            requestProxyTicketRefresh: PX(aU),
            shareInteraction: IX(aU),
            shareLink: ZX(aU)
          }), this.handleMessage = UU => {
            if (!eX.has(UU.origin)) return;
            const pU = UU.data;
            if (!Array.isArray(pU)) return;
            const [aU, EU] = pU;
            switch (aU) {
              case jX.HELLO:
                return;
              case jX.CLOSE:
                return this.handleClose(EU);
              case jX.HANDSHAKE:
                return this.handleHandshake();
              case jX.FRAME:
                return this.handleFrame(EU);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = UU, this.configuration = null !== pU && void 0 !== pU ? pU : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = UE.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const EU = new URLSearchParams(this._getSearch()),
          cU = EU.get("frame_id");
        if (!cU) throw new Error("frame_id query param is not defined");
        this.frameId = cU;
        const XU = EU.get("instance_id");
        if (!XU) throw new Error("instance_id query param is not defined");
        this.instanceId = XU;
        const dU = EU.get("platform");
        if (!dU) throw new Error("platform query param is not defined");
        if (dU !== UE.DESKTOP && dU !== UE.MOBILE) throw new Error(`Invalid query param "platform" of "${dU}". Valid values are "${UE.DESKTOP}" or "${UE.MOBILE}"`);
        this.platform = dU, this.customId = EU.get("custom_id"), this.referrerId = EU.get("referrer_id"), this.guildId = EU.get("guild_id"), this.channelId = EU.get("channel_id"), this.locationId = EU.get("location_id"), this.mobileAppVersion = EU.get("mobile_app_version"), [this.source, this.sourceOrigin] = QX(), this.addOnReadyListener(), this.handshake()
      }
      close(UU, pU) {
        var aU;
        window.removeEventListener("message", this.handleMessage);
        const EU = iX();
        null === (aU = this.source) || void 0 === aU || aU.postMessage([jX.CLOSE, {
          code: UU,
          message: pU,
          nonce: EU
        }], this.sourceOrigin)
      }
      async subscribe(UU, pU) {
        for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU];
        const [XU] = EU, dU = this.eventBus.listenerCount(UU), HU = this.eventBus.on(UU, pU);
        return Object.values(Vc).includes(UU) && UU !== Vc.READY && 0 === dU && await this.sendCommand({
          cmd: IE.SUBSCRIBE,
          args: XU,
          evt: UU
        }), HU
      }
      async unsubscribe(UU, pU) {
        for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU];
        const [XU] = EU;
        return UU !== Vc.READY && 1 === this.eventBus.listenerCount(UU) && await this.sendCommand({
          cmd: IE.UNSUBSCRIBE,
          evt: UU,
          args: XU
        }), this.eventBus.off(UU, pU)
      }
      async ready() {
        this.isReady || await new Promise((UU => {
          this.eventBus.once(Vc.READY, UU)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (UU) {
          return -1
        }
        return -1
      }
      handshake() {
        var UU;
        const pU = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          aU = this.parseMajorMobileVersion();
        (this.platform === UE.DESKTOP || aU >= 250) && (pU.sdk_version = this.sdkVersion), null === (UU = this.source) || void 0 === UU || UU.postMessage([jX.HANDSHAKE, pU], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Vc.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const UU = (UU, pU) => {
          this.commands.captureLog({
            level: UU,
            message: pU
          })
        };
        zX.forEach((pU => {
          BX(console, pU, UU)
        }))
      }
      handleClose(UU) {
        oc.parse(UU)
      }
      handleHandshake() {}
      handleFrame(UU) {
        var pU, aU;
        let EU;
        try {
          EU = mc(UU)
        } catch (cU) {
          return console.error("Failed to parse", UU), void console.error(cU)
        }
        if ("DISPATCH" === EU.cmd) this.eventBus.emit(EU.evt, EU.data);
        else {
          if (EU.evt === Kc) {
            if (null != EU.nonce) return null === (pU = this.pendingCommands.get(EU.nonce)) || void 0 === pU || pU.reject(EU.data), void this.pendingCommands.delete(EU.nonce);
            this.eventBus.emit("error", new xX(EU.data.code, EU.data.message))
          }
          if (null == EU.nonce) return void console.error("Missing nonce", UU);
          null === (aU = this.pendingCommands.get(EU.nonce)) || void 0 === aU || aU.resolve(EU), this.pendingCommands.delete(EU.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var JX, yX = 1e9,
      kX = !0,
      oX = "[DecimalError] ",
      gX = oX + "Invalid argument: ",
      mX = oX + "Exponent out of range: ",
      wX = Math.floor,
      OX = Math.pow,
      Ud = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      pd = 1e7,
      Ed = 9007199254740991,
      cd = wX(1286742750677284.5),
      Xd = {};

    function dd(UU, pU) {
      var aU, EU, cU, XU, dU, HU, sU, hU, DU = UU.constructor,
        vU = DU.precision;
      if (!UU.s || !pU.s) return pU.s || (pU = new DU(UU)), kX ? Vd(pU, vU) : pU;
      if (sU = UU.d, hU = pU.d, dU = UU.e, cU = pU.e, sU = sU.slice(), XU = dU - cU) {
        for (XU < 0 ? (EU = sU, XU = -XU, HU = hU.length) : (EU = hU, cU = dU, HU = sU.length), XU > (HU = (dU = Math.ceil(vU / 7)) > HU ? dU + 1 : HU + 1) && (XU = HU, EU.length = 1), EU.reverse(); XU--;) EU.push(0);
        EU.reverse()
      }
      for ((HU = sU.length) - (XU = hU.length) < 0 && (XU = HU, EU = hU, hU = sU, sU = EU), aU = 0; XU;) aU = (sU[--XU] = sU[XU] + hU[XU] + aU) / pd | 0, sU[XU] %= pd;
      for (aU && (sU.unshift(aU), ++cU), HU = sU.length; 0 == sU[--HU];) sU.pop();
      return pU.d = sU, pU.e = cU, kX ? Vd(pU, vU) : pU
    }

    function Hd(UU, pU, aU) {
      if (UU !== ~~UU || UU < pU || UU > aU) throw Error(gX + UU)
    }

    function sd(UU) {
      var pU, aU, EU, cU = UU.length - 1,
        XU = "",
        dU = UU[0];
      if (cU > 0) {
        for (XU += dU, pU = 1; pU < cU; pU++)(aU = 7 - (EU = UU[pU] + "").length) && (XU += nd(aU)), XU += EU;
        (aU = 7 - (EU = (dU = UU[pU]) + "").length) && (XU += nd(aU))
      } else if (0 === dU) return "0";
      for (; dU % 10 === 0;) dU /= 10;
      return XU + dU
    }
    Xd.absoluteValue = Xd.abs = function() {
      var UU = new this.constructor(this);
      return UU.s && (UU.s = 1), UU
    }, Xd.comparedTo = Xd.cmp = function(UU) {
      var pU, aU, EU, cU, XU = this;
      if (UU = new XU.constructor(UU), XU.s !== UU.s) return XU.s || -UU.s;
      if (XU.e !== UU.e) return XU.e > UU.e ^ XU.s < 0 ? 1 : -1;
      for (pU = 0, aU = (EU = XU.d.length) < (cU = UU.d.length) ? EU : cU; pU < aU; ++pU)
        if (XU.d[pU] !== UU.d[pU]) return XU.d[pU] > UU.d[pU] ^ XU.s < 0 ? 1 : -1;
      return EU === cU ? 0 : EU > cU ^ XU.s < 0 ? 1 : -1
    }, Xd.decimalPlaces = Xd.dp = function() {
      var UU = this,
        pU = UU.d.length - 1,
        aU = 7 * (pU - UU.e);
      if (pU = UU.d[pU])
        for (; pU % 10 == 0; pU /= 10) aU--;
      return aU < 0 ? 0 : aU
    }, Xd.dividedBy = Xd.div = function(UU) {
      return hd(this, new this.constructor(UU))
    }, Xd.dividedToIntegerBy = Xd.idiv = function(UU) {
      var pU = this.constructor;
      return Vd(hd(this, new pU(UU), 0, 1), pU.precision)
    }, Xd.equals = Xd.eq = function(UU) {
      return !this.cmp(UU)
    }, Xd.exponent = function() {
      return vd(this)
    }, Xd.greaterThan = Xd.gt = function(UU) {
      return this.cmp(UU) > 0
    }, Xd.greaterThanOrEqualTo = Xd.gte = function(UU) {
      return this.cmp(UU) >= 0
    }, Xd.isInteger = Xd.isint = function() {
      return this.e > this.d.length - 2
    }, Xd.isNegative = Xd.isneg = function() {
      return this.s < 0
    }, Xd.isPositive = Xd.ispos = function() {
      return this.s > 0
    }, Xd.isZero = function() {
      return 0 === this.s
    }, Xd.lessThan = Xd.lt = function(UU) {
      return this.cmp(UU) < 0
    }, Xd.lessThanOrEqualTo = Xd.lte = function(UU) {
      return this.cmp(UU) < 1
    }, Xd.logarithm = Xd.log = function(UU) {
      var pU, aU = this,
        EU = aU.constructor,
        cU = EU.precision,
        XU = cU + 5;
      if (void 0 === UU) UU = new EU(10);
      else if ((UU = new EU(UU)).s < 1 || UU.eq(JX)) throw Error(oX + "NaN");
      if (aU.s < 1) throw Error(oX + (aU.s ? "NaN" : "-Infinity"));
      return aU.eq(JX) ? new EU(0) : (kX = !1, pU = hd(Md(aU, XU), Md(UU, XU), XU), kX = !0, Vd(pU, cU))
    }, Xd.minus = Xd.sub = function(UU) {
      var pU = this;
      return UU = new pU.constructor(UU), pU.s == UU.s ? bd(pU, UU) : dd(pU, (UU.s = -UU.s, UU))
    }, Xd.modulo = Xd.mod = function(UU) {
      var pU, aU = this,
        EU = aU.constructor,
        cU = EU.precision;
      if (!(UU = new EU(UU)).s) throw Error(oX + "NaN");
      return aU.s ? (kX = !1, pU = hd(aU, UU, 0, 1).times(UU), kX = !0, aU.minus(pU)) : Vd(new EU(aU), cU)
    }, Xd.naturalExponential = Xd.exp = function() {
      return Dd(this)
    }, Xd.naturalLogarithm = Xd.ln = function() {
      return Md(this)
    }, Xd.negated = Xd.neg = function() {
      var UU = new this.constructor(this);
      return UU.s = -UU.s || 0, UU
    }, Xd.plus = Xd.add = function(UU) {
      var pU = this;
      return UU = new pU.constructor(UU), pU.s == UU.s ? dd(pU, UU) : bd(pU, (UU.s = -UU.s, UU))
    }, Xd.precision = Xd.sd = function(UU) {
      var pU, aU, EU, cU = this;
      if (void 0 !== UU && UU !== !!UU && 1 !== UU && 0 !== UU) throw Error(gX + UU);
      if (pU = vd(cU) + 1, aU = 7 * (EU = cU.d.length - 1) + 1, EU = cU.d[EU]) {
        for (; EU % 10 == 0; EU /= 10) aU--;
        for (EU = cU.d[0]; EU >= 10; EU /= 10) aU++
      }
      return UU && pU > aU ? pU : aU
    }, Xd.squareRoot = Xd.sqrt = function() {
      var UU, pU, aU, EU, cU, XU, dU, HU = this,
        sU = HU.constructor;
      if (HU.s < 1) {
        if (!HU.s) return new sU(0);
        throw Error(oX + "NaN")
      }
      for (UU = vd(HU), kX = !1, 0 == (cU = Math.sqrt(+HU)) || cU == 1 / 0 ? (((pU = sd(HU.d)).length + UU) % 2 == 0 && (pU += "0"), cU = Math.sqrt(pU), UU = wX((UU + 1) / 2) - (UU < 0 || UU % 2), EU = new sU(pU = cU == 1 / 0 ? "5e" + UU : (pU = cU.toExponential()).slice(0, pU.indexOf("e") + 1) + UU)) : EU = new sU(cU.toString()), cU = dU = (aU = sU.precision) + 3;;)
        if (EU = (XU = EU).plus(hd(HU, XU, dU + 2)).times(.5), sd(XU.d).slice(0, dU) === (pU = sd(EU.d)).slice(0, dU)) {
          if (pU = pU.slice(dU - 3, dU + 1), cU == dU && "4999" == pU) {
            if (Vd(XU, aU + 1, 0), XU.times(XU).eq(HU)) {
              EU = XU;
              break
            }
          } else if ("9999" != pU) break;
          dU += 4
        } return kX = !0, Vd(EU, aU)
    }, Xd.times = Xd.mul = function(UU) {
      var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU = this,
        vU = DU.constructor,
        AU = DU.d,
        nU = (UU = new vU(UU)).d;
      if (!DU.s || !UU.s) return new vU(0);
      for (UU.s *= DU.s, aU = DU.e + UU.e, (sU = AU.length) < (hU = nU.length) && (XU = AU, AU = nU, nU = XU, dU = sU, sU = hU, hU = dU), XU = [], EU = dU = sU + hU; EU--;) XU.push(0);
      for (EU = hU; --EU >= 0;) {
        for (pU = 0, cU = sU + EU; cU > EU;) HU = XU[cU] + nU[EU] * AU[cU - EU - 1] + pU, XU[cU--] = HU % pd | 0, pU = HU / pd | 0;
        XU[cU] = (XU[cU] + pU) % pd | 0
      }
      for (; !XU[--dU];) XU.pop();
      return pU ? ++aU : XU.shift(), UU.d = XU, UU.e = aU, kX ? Vd(UU, vU.precision) : UU
    }, Xd.toDecimalPlaces = Xd.todp = function(UU, pU) {
      var aU = this,
        EU = aU.constructor;
      return aU = new EU(aU), void 0 === UU ? aU : (Hd(UU, 0, yX), void 0 === pU ? pU = EU.rounding : Hd(pU, 0, 8), Vd(aU, UU + vd(aU) + 1, pU))
    }, Xd.toExponential = function(UU, pU) {
      var aU, EU = this,
        cU = EU.constructor;
      return void 0 === UU ? aU = Cd(EU, !0) : (Hd(UU, 0, yX), void 0 === pU ? pU = cU.rounding : Hd(pU, 0, 8), aU = Cd(EU = Vd(new cU(EU), UU + 1, pU), !0, UU + 1)), aU
    }, Xd.toFixed = function(UU, pU) {
      var aU, EU, cU = this,
        XU = cU.constructor;
      return void 0 === UU ? Cd(cU) : (Hd(UU, 0, yX), void 0 === pU ? pU = XU.rounding : Hd(pU, 0, 8), aU = Cd((EU = Vd(new XU(cU), UU + vd(cU) + 1, pU)).abs(), !1, UU + vd(EU) + 1), cU.isneg() && !cU.isZero() ? "-" + aU : aU)
    }, Xd.toInteger = Xd.toint = function() {
      var UU = this,
        pU = UU.constructor;
      return Vd(new pU(UU), vd(UU) + 1, pU.rounding)
    }, Xd.toNumber = function() {
      return +this
    }, Xd.toPower = Xd.pow = function(UU) {
      var pU, aU, EU, cU, XU, dU, HU = this,
        sU = HU.constructor,
        hU = +(UU = new sU(UU));
      if (!UU.s) return new sU(JX);
      if (!(HU = new sU(HU)).s) {
        if (UU.s < 1) throw Error(oX + "Infinity");
        return HU
      }
      if (HU.eq(JX)) return HU;
      if (EU = sU.precision, UU.eq(JX)) return Vd(HU, EU);
      if (dU = (pU = UU.e) >= (aU = UU.d.length - 1), XU = HU.s, dU) {
        if ((aU = hU < 0 ? -hU : hU) <= Ed) {
          for (cU = new sU(JX), pU = Math.ceil(EU / 7 + 4), kX = !1; aU % 2 && rd((cU = cU.times(HU)).d, pU), 0 !== (aU = wX(aU / 2));) rd((HU = HU.times(HU)).d, pU);
          return kX = !0, UU.s < 0 ? new sU(JX).div(cU) : Vd(cU, EU)
        }
      } else if (XU < 0) throw Error(oX + "NaN");
      return XU = XU < 0 && 1 & UU.d[Math.max(pU, aU)] ? -1 : 1, HU.s = 1, kX = !1, cU = UU.times(Md(HU, EU + 12)), kX = !0, (cU = Dd(cU)).s = XU, cU
    }, Xd.toPrecision = function(UU, pU) {
      var aU, EU, cU = this,
        XU = cU.constructor;
      return void 0 === UU ? EU = Cd(cU, (aU = vd(cU)) <= XU.toExpNeg || aU >= XU.toExpPos) : (Hd(UU, 1, yX), void 0 === pU ? pU = XU.rounding : Hd(pU, 0, 8), EU = Cd(cU = Vd(new XU(cU), UU, pU), UU <= (aU = vd(cU)) || aU <= XU.toExpNeg, UU)), EU
    }, Xd.toSignificantDigits = Xd.tosd = function(UU, pU) {
      var aU = this.constructor;
      return void 0 === UU ? (UU = aU.precision, pU = aU.rounding) : (Hd(UU, 1, yX), void 0 === pU ? pU = aU.rounding : Hd(pU, 0, 8)), Vd(new aU(this), UU, pU)
    }, Xd.toString = Xd.valueOf = Xd.val = Xd.toJSON = Xd[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var UU = this,
        pU = vd(UU),
        aU = UU.constructor;
      return Cd(UU, pU <= aU.toExpNeg || pU >= aU.toExpPos)
    };
    var hd = function() {
      function UU(UU, pU) {
        var aU, EU = 0,
          cU = UU.length;
        for (UU = UU.slice(); cU--;) aU = UU[cU] * pU + EU, UU[cU] = aU % pd | 0, EU = aU / pd | 0;
        return EU && UU.unshift(EU), UU
      }

      function pU(UU, pU, aU, EU) {
        var cU, XU;
        if (aU != EU) XU = aU > EU ? 1 : -1;
        else
          for (cU = XU = 0; cU < aU; cU++)
            if (UU[cU] != pU[cU]) {
              XU = UU[cU] > pU[cU] ? 1 : -1;
              break
            } return XU
      }

      function aU(UU, pU, aU) {
        for (var EU = 0; aU--;) UU[aU] -= EU, EU = UU[aU] < pU[aU] ? 1 : 0, UU[aU] = EU * pd + UU[aU] - pU[aU];
        for (; !UU[0] && UU.length > 1;) UU.shift()
      }
      return function(EU, cU, XU, dU) {
        var HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU, WU, qU, lU, RU = EU.constructor,
          FU = EU.s == cU.s ? 1 : -1,
          PU = EU.d,
          IU = cU.d;
        if (!EU.s) return new RU(EU);
        if (!cU.s) throw Error(oX + "Division by zero");
        for (sU = EU.e - cU.e, qU = IU.length, fU = PU.length, MU = (nU = new RU(FU)).d = [], hU = 0; IU[hU] == (PU[hU] || 0);) ++hU;
        if (IU[hU] > (PU[hU] || 0) && --sU, (CU = null == XU ? XU = RU.precision : dU ? XU + (vd(EU) - vd(cU)) + 1 : XU) < 0) return new RU(0);
        if (CU = CU / 7 + 2 | 0, hU = 0, 1 == qU)
          for (DU = 0, IU = IU[0], CU++;
            (hU < fU || DU) && CU--; hU++) rU = DU * pd + (PU[hU] || 0), MU[hU] = rU / IU | 0, DU = rU % IU | 0;
        else {
          for ((DU = pd / (IU[0] + 1) | 0) > 1 && (IU = UU(IU, DU), PU = UU(PU, DU), qU = IU.length, fU = PU.length), TU = qU, VU = (KU = PU.slice(0, qU)).length; VU < qU;) KU[VU++] = 0;
          (lU = IU.slice()).unshift(0), WU = IU[0], IU[1] >= pd / 2 && ++WU;
          do {
            DU = 0, (HU = pU(IU, KU, qU, VU)) < 0 ? (bU = KU[0], qU != VU && (bU = bU * pd + (KU[1] || 0)), (DU = bU / WU | 0) > 1 ? (DU >= pd && (DU = pd - 1), 1 == (HU = pU(vU = UU(IU, DU), KU, AU = vU.length, VU = KU.length)) && (DU--, aU(vU, qU < AU ? lU : IU, AU))) : (0 == DU && (HU = DU = 1), vU = IU.slice()), (AU = vU.length) < VU && vU.unshift(0), aU(KU, vU, VU), -1 == HU && (HU = pU(IU, KU, qU, VU = KU.length)) < 1 && (DU++, aU(KU, qU < VU ? lU : IU, VU)), VU = KU.length) : 0 === HU && (DU++, KU = [0]), MU[hU++] = DU, HU && KU[0] ? KU[VU++] = PU[TU] || 0 : (KU = [PU[TU]], VU = 1)
          } while ((TU++ < fU || void 0 !== KU[0]) && CU--)
        }
        return MU[0] || MU.shift(), nU.e = sU, Vd(nU, dU ? XU + vd(nU) + 1 : XU)
      }
    }();

    function Dd(UU, pU) {
      var aU, EU, cU, XU, dU, HU = 0,
        sU = 0,
        hU = UU.constructor,
        DU = hU.precision;
      if (vd(UU) > 16) throw Error(mX + vd(UU));
      if (!UU.s) return new hU(JX);
      for (null == pU ? (kX = !1, dU = DU) : dU = pU, XU = new hU(.03125); UU.abs().gte(.1);) UU = UU.times(XU), sU += 5;
      for (dU += Math.log(OX(2, sU)) / Math.LN10 * 2 + 5 | 0, aU = EU = cU = new hU(JX), hU.precision = dU;;) {
        if (EU = Vd(EU.times(UU), dU), aU = aU.times(++HU), sd((XU = cU.plus(hd(EU, aU, dU))).d).slice(0, dU) === sd(cU.d).slice(0, dU)) {
          for (; sU--;) cU = Vd(cU.times(cU), dU);
          return hU.precision = DU, null == pU ? (kX = !0, Vd(cU, DU)) : cU
        }
        cU = XU
      }
    }

    function vd(UU) {
      for (var pU = 7 * UU.e, aU = UU.d[0]; aU >= 10; aU /= 10) pU++;
      return pU
    }

    function Ad(UU, pU, aU) {
      if (pU > UU.LN10.sd()) throw kX = !0, aU && (UU.precision = aU), Error(oX + "LN10 precision limit exceeded");
      return Vd(new UU(UU.LN10), pU)
    }

    function nd(UU) {
      for (var pU = ""; UU--;) pU += "0";
      return pU
    }

    function Md(UU, pU) {
      var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU = 1,
        AU = UU,
        nU = AU.d,
        MU = AU.constructor,
        KU = MU.precision;
      if (AU.s < 1) throw Error(oX + (AU.s ? "NaN" : "-Infinity"));
      if (AU.eq(JX)) return new MU(0);
      if (null == pU ? (kX = !1, hU = KU) : hU = pU, AU.eq(10)) return null == pU && (kX = !0), Ad(MU, hU);
      if (hU += 10, MU.precision = hU, EU = (aU = sd(nU)).charAt(0), XU = vd(AU), !(Math.abs(XU) < 15e14)) return sU = Ad(MU, hU + 2, KU).times(XU + ""), AU = Md(new MU(EU + "." + aU.slice(1)), hU - 10).plus(sU), MU.precision = KU, null == pU ? (kX = !0, Vd(AU, KU)) : AU;
      for (; EU < 7 && 1 != EU || 1 == EU && aU.charAt(1) > 3;) EU = (aU = sd((AU = AU.times(UU)).d)).charAt(0), vU++;
      for (XU = vd(AU), EU > 1 ? (AU = new MU("0." + aU), XU++) : AU = new MU(EU + "." + aU.slice(1)), HU = dU = AU = hd(AU.minus(JX), AU.plus(JX), hU), DU = Vd(AU.times(AU), hU), cU = 3;;) {
        if (dU = Vd(dU.times(DU), hU), sd((sU = HU.plus(hd(dU, new MU(cU), hU))).d).slice(0, hU) === sd(HU.d).slice(0, hU)) return HU = HU.times(2), 0 !== XU && (HU = HU.plus(Ad(MU, hU + 2, KU).times(XU + ""))), HU = hd(HU, new MU(vU), hU), MU.precision = KU, null == pU ? (kX = !0, Vd(HU, KU)) : HU;
        HU = sU, cU += 2
      }
    }

    function Kd(UU, pU) {
      var aU, EU, cU;
      for ((aU = pU.indexOf(".")) > -1 && (pU = pU.replace(".", "")), (EU = pU.search(/e/i)) > 0 ? (aU < 0 && (aU = EU), aU += +pU.slice(EU + 1), pU = pU.substring(0, EU)) : aU < 0 && (aU = pU.length), EU = 0; 48 === pU.charCodeAt(EU);) ++EU;
      for (cU = pU.length; 48 === pU.charCodeAt(cU - 1);) --cU;
      if (pU = pU.slice(EU, cU)) {
        if (cU -= EU, aU = aU - EU - 1, UU.e = wX(aU / 7), UU.d = [], EU = (aU + 1) % 7, aU < 0 && (EU += 7), EU < cU) {
          for (EU && UU.d.push(+pU.slice(0, EU)), cU -= 7; EU < cU;) UU.d.push(+pU.slice(EU, EU += 7));
          EU = 7 - (pU = pU.slice(EU)).length
        } else EU -= cU;
        for (; EU--;) pU += "0";
        if (UU.d.push(+pU), kX && (UU.e > cd || UU.e < -cd)) throw Error(mX + aU)
      } else UU.s = 0, UU.e = 0, UU.d = [0];
      return UU
    }

    function Vd(UU, pU, aU) {
      var EU, cU, XU, dU, HU, sU, hU, DU, vU = UU.d;
      for (dU = 1, XU = vU[0]; XU >= 10; XU /= 10) dU++;
      if ((EU = pU - dU) < 0) EU += 7, cU = pU, hU = vU[DU = 0];
      else {
        if ((DU = Math.ceil((EU + 1) / 7)) >= (XU = vU.length)) return UU;
        for (hU = XU = vU[DU], dU = 1; XU >= 10; XU /= 10) dU++;
        cU = (EU %= 7) - 7 + dU
      }
      if (void 0 !== aU && (HU = hU / (XU = OX(10, dU - cU - 1)) % 10 | 0, sU = pU < 0 || void 0 !== vU[DU + 1] || hU % XU, sU = aU < 4 ? (HU || sU) && (0 == aU || aU == (UU.s < 0 ? 3 : 2)) : HU > 5 || 5 == HU && (4 == aU || sU || 6 == aU && (EU > 0 ? cU > 0 ? hU / OX(10, dU - cU) : 0 : vU[DU - 1]) % 10 & 1 || aU == (UU.s < 0 ? 8 : 7))), pU < 1 || !vU[0]) return sU ? (XU = vd(UU), vU.length = 1, pU = pU - XU - 1, vU[0] = OX(10, (7 - pU % 7) % 7), UU.e = wX(-pU / 7) || 0) : (vU.length = 1, vU[0] = UU.e = UU.s = 0), UU;
      if (0 == EU ? (vU.length = DU, XU = 1, DU--) : (vU.length = DU + 1, XU = OX(10, 7 - EU), vU[DU] = cU > 0 ? (hU / OX(10, dU - cU) % OX(10, cU) | 0) * XU : 0), sU)
        for (;;) {
          if (0 == DU) {
            (vU[0] += XU) == pd && (vU[0] = 1, ++UU.e);
            break
          }
          if (vU[DU] += XU, vU[DU] != pd) break;
          vU[DU--] = 0, XU = 1
        }
      for (EU = vU.length; 0 === vU[--EU];) vU.pop();
      if (kX && (UU.e > cd || UU.e < -cd)) throw Error(mX + vd(UU));
      return UU
    }

    function bd(UU, pU) {
      var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU = UU.constructor,
        nU = AU.precision;
      if (!UU.s || !pU.s) return pU.s ? pU.s = -pU.s : pU = new AU(UU), kX ? Vd(pU, nU) : pU;
      if (sU = UU.d, vU = pU.d, EU = pU.e, hU = UU.e, sU = sU.slice(), dU = hU - EU) {
        for ((DU = dU < 0) ? (aU = sU, dU = -dU, HU = vU.length) : (aU = vU, EU = hU, HU = sU.length), dU > (cU = Math.max(Math.ceil(nU / 7), HU) + 2) && (dU = cU, aU.length = 1), aU.reverse(), cU = dU; cU--;) aU.push(0);
        aU.reverse()
      } else {
        for ((DU = (cU = sU.length) < (HU = vU.length)) && (HU = cU), cU = 0; cU < HU; cU++)
          if (sU[cU] != vU[cU]) {
            DU = sU[cU] < vU[cU];
            break
          } dU = 0
      }
      for (DU && (aU = sU, sU = vU, vU = aU, pU.s = -pU.s), HU = sU.length, cU = vU.length - HU; cU > 0; --cU) sU[HU++] = 0;
      for (cU = vU.length; cU > dU;) {
        if (sU[--cU] < vU[cU]) {
          for (XU = cU; XU && 0 === sU[--XU];) sU[XU] = pd - 1;
          --sU[XU], sU[cU] += pd
        }
        sU[cU] -= vU[cU]
      }
      for (; 0 === sU[--HU];) sU.pop();
      for (; 0 === sU[0]; sU.shift()) --EU;
      return sU[0] ? (pU.d = sU, pU.e = EU, kX ? Vd(pU, nU) : pU) : new AU(0)
    }

    function Cd(UU, pU, aU) {
      var EU, cU = vd(UU),
        XU = sd(UU.d),
        dU = XU.length;
      return pU ? (aU && (EU = aU - dU) > 0 ? XU = XU.charAt(0) + "." + XU.slice(1) + nd(EU) : dU > 1 && (XU = XU.charAt(0) + "." + XU.slice(1)), XU = XU + (cU < 0 ? "e" : "e+") + cU) : cU < 0 ? (XU = "0." + nd(-cU - 1) + XU, aU && (EU = aU - dU) > 0 && (XU += nd(EU))) : cU >= dU ? (XU += nd(cU + 1 - dU), aU && (EU = aU - cU - 1) > 0 && (XU = XU + "." + nd(EU))) : ((EU = cU + 1) < dU && (XU = XU.slice(0, EU) + "." + XU.slice(EU)), aU && (EU = aU - dU) > 0 && (cU + 1 === dU && (XU += "."), XU += nd(EU))), UU.s < 0 ? "-" + XU : XU
    }

    function rd(UU, pU) {
      if (UU.length > pU) return UU.length = pU, !0
    }

    function Td(UU) {
      if (!UU || "object" !== typeof UU) throw Error(oX + "Object expected");
      var pU, aU, EU, cU = ["precision", 1, yX, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (pU = 0; pU < cU.length; pU += 3)
        if (void 0 !== (EU = UU[aU = cU[pU]])) {
          if (!(wX(EU) === EU && EU >= cU[pU + 1] && EU <= cU[pU + 2])) throw Error(gX + aU + ": " + EU);
          this[aU] = EU
        } if (void 0 !== (EU = UU[aU = "LN10"])) {
        if (EU != Math.LN10) throw Error(gX + aU + ": " + EU);
        this[aU] = new this(EU)
      }
      return this
    }
    var fd = function UU(pU) {
      var aU, EU, cU;

      function XU(UU) {
        var pU = this;
        if (!(pU instanceof XU)) return new XU(UU);
        if (pU.constructor = XU, UU instanceof XU) return pU.s = UU.s, pU.e = UU.e, void(pU.d = (UU = UU.d) ? UU.slice() : UU);
        if ("number" === typeof UU) {
          if (0 * UU !== 0) throw Error(gX + UU);
          if (UU > 0) pU.s = 1;
          else {
            if (!(UU < 0)) return pU.s = 0, pU.e = 0, void(pU.d = [0]);
            UU = -UU, pU.s = -1
          }
          return UU === ~~UU && UU < 1e7 ? (pU.e = 0, void(pU.d = [UU])) : Kd(pU, UU.toString())
        }
        if ("string" !== typeof UU) throw Error(gX + UU);
        if (45 === UU.charCodeAt(0) ? (UU = UU.slice(1), pU.s = -1) : pU.s = 1, !Ud.test(UU)) throw Error(gX + UU);
        Kd(pU, UU)
      }
      if (XU.prototype = Xd, XU.ROUND_UP = 0, XU.ROUND_DOWN = 1, XU.ROUND_CEIL = 2, XU.ROUND_FLOOR = 3, XU.ROUND_HALF_UP = 4, XU.ROUND_HALF_DOWN = 5, XU.ROUND_HALF_EVEN = 6, XU.ROUND_HALF_CEIL = 7, XU.ROUND_HALF_FLOOR = 8, XU.clone = UU, XU.config = XU.set = Td, void 0 === pU && (pU = {}), pU)
        for (cU = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], aU = 0; aU < cU.length;) pU.hasOwnProperty(EU = cU[aU++]) || (pU[EU] = this[EU]);
      return XU.config(pU), XU
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    JX = new fd(1);
    var Wd, qd = fd;
    ! function(UU) {
      UU.AED = "aed", UU.AFN = "afn", UU.ALL = "all", UU.AMD = "amd", UU.ANG = "ang", UU.AOA = "aoa", UU.ARS = "ars", UU.AUD = "aud", UU.AWG = "awg", UU.AZN = "azn", UU.BAM = "bam", UU.BBD = "bbd", UU.BDT = "bdt", UU.BGN = "bgn", UU.BHD = "bhd", UU.BIF = "bif", UU.BMD = "bmd", UU.BND = "bnd", UU.BOB = "bob", UU.BOV = "bov", UU.BRL = "brl", UU.BSD = "bsd", UU.BTN = "btn", UU.BWP = "bwp", UU.BYN = "byn", UU.BYR = "byr", UU.BZD = "bzd", UU.CAD = "cad", UU.CDF = "cdf", UU.CHE = "che", UU.CHF = "chf", UU.CHW = "chw", UU.CLF = "clf", UU.CLP = "clp", UU.CNY = "cny", UU.COP = "cop", UU.COU = "cou", UU.CRC = "crc", UU.CUC = "cuc", UU.CUP = "cup", UU.CVE = "cve", UU.CZK = "czk", UU.DJF = "djf", UU.DKK = "dkk", UU.DOP = "dop", UU.DZD = "dzd", UU.EGP = "egp", UU.ERN = "ern", UU.ETB = "etb", UU.EUR = "eur", UU.FJD = "fjd", UU.FKP = "fkp", UU.GBP = "gbp", UU.GEL = "gel", UU.GHS = "ghs", UU.GIP = "gip", UU.GMD = "gmd", UU.GNF = "gnf", UU.GTQ = "gtq", UU.GYD = "gyd", UU.HKD = "hkd", UU.HNL = "hnl", UU.HRK = "hrk", UU.HTG = "htg", UU.HUF = "huf", UU.IDR = "idr", UU.ILS = "ils", UU.INR = "inr", UU.IQD = "iqd", UU.IRR = "irr", UU.ISK = "isk", UU.JMD = "jmd", UU.JOD = "jod", UU.JPY = "jpy", UU.KES = "kes", UU.KGS = "kgs", UU.KHR = "khr", UU.KMF = "kmf", UU.KPW = "kpw", UU.KRW = "krw", UU.KWD = "kwd", UU.KYD = "kyd", UU.KZT = "kzt", UU.LAK = "lak", UU.LBP = "lbp", UU.LKR = "lkr", UU.LRD = "lrd", UU.LSL = "lsl", UU.LTL = "ltl", UU.LVL = "lvl", UU.LYD = "lyd", UU.MAD = "mad", UU.MDL = "mdl", UU.MGA = "mga", UU.MKD = "mkd", UU.MMK = "mmk", UU.MNT = "mnt", UU.MOP = "mop", UU.MRO = "mro", UU.MUR = "mur", UU.MVR = "mvr", UU.MWK = "mwk", UU.MXN = "mxn", UU.MXV = "mxv", UU.MYR = "myr", UU.MZN = "mzn", UU.NAD = "nad", UU.NGN = "ngn", UU.NIO = "nio", UU.NOK = "nok", UU.NPR = "npr", UU.NZD = "nzd", UU.OMR = "omr", UU.PAB = "pab", UU.PEN = "pen", UU.PGK = "pgk", UU.PHP = "php", UU.PKR = "pkr", UU.PLN = "pln", UU.PYG = "pyg", UU.QAR = "qar", UU.RON = "ron", UU.RSD = "rsd", UU.RUB = "rub", UU.RWF = "rwf", UU.SAR = "sar", UU.SBD = "sbd", UU.SCR = "scr", UU.SDG = "sdg", UU.SEK = "sek", UU.SGD = "sgd", UU.SHP = "shp", UU.SLL = "sll", UU.SOS = "sos", UU.SRD = "srd", UU.SSP = "ssp", UU.STD = "std", UU.SVC = "svc", UU.SYP = "syp", UU.SZL = "szl", UU.THB = "thb", UU.TJS = "tjs", UU.TMT = "tmt", UU.TND = "tnd", UU.TOP = "top", UU.TRY = "try", UU.TTD = "ttd", UU.TWD = "twd", UU.TZS = "tzs", UU.UAH = "uah", UU.UGX = "ugx", UU.USD = "usd", UU.USN = "usn", UU.USS = "uss", UU.UYI = "uyi", UU.UYU = "uyu", UU.UZS = "uzs", UU.VEF = "vef", UU.VND = "vnd", UU.VUV = "vuv", UU.WST = "wst", UU.XAF = "xaf", UU.XAG = "xag", UU.XAU = "xau", UU.XBA = "xba", UU.XBB = "xbb", UU.XBC = "xbc", UU.XBD = "xbd", UU.XCD = "xcd", UU.XDR = "xdr", UU.XFU = "xfu", UU.XOF = "xof", UU.XPD = "xpd", UU.XPF = "xpf", UU.XPT = "xpt", UU.XSU = "xsu", UU.XTS = "xts", UU.XUA = "xua", UU.YER = "yer", UU.ZAR = "zar", UU.ZMW = "zmw", UU.ZWL = "zwl"
    }(Wd || (Wd = {}));
    const ld = {
      [Wd.AED]: 2,
      [Wd.AFN]: 2,
      [Wd.ALL]: 2,
      [Wd.AMD]: 2,
      [Wd.ANG]: 2,
      [Wd.AOA]: 2,
      [Wd.ARS]: 2,
      [Wd.AUD]: 2,
      [Wd.AWG]: 2,
      [Wd.AZN]: 2,
      [Wd.BAM]: 2,
      [Wd.BBD]: 2,
      [Wd.BDT]: 2,
      [Wd.BGN]: 2,
      [Wd.BHD]: 3,
      [Wd.BIF]: 0,
      [Wd.BMD]: 2,
      [Wd.BND]: 2,
      [Wd.BOB]: 2,
      [Wd.BOV]: 2,
      [Wd.BRL]: 2,
      [Wd.BSD]: 2,
      [Wd.BTN]: 2,
      [Wd.BWP]: 2,
      [Wd.BYR]: 0,
      [Wd.BYN]: 2,
      [Wd.BZD]: 2,
      [Wd.CAD]: 2,
      [Wd.CDF]: 2,
      [Wd.CHE]: 2,
      [Wd.CHF]: 2,
      [Wd.CHW]: 2,
      [Wd.CLF]: 0,
      [Wd.CLP]: 0,
      [Wd.CNY]: 2,
      [Wd.COP]: 2,
      [Wd.COU]: 2,
      [Wd.CRC]: 2,
      [Wd.CUC]: 2,
      [Wd.CUP]: 2,
      [Wd.CVE]: 2,
      [Wd.CZK]: 2,
      [Wd.DJF]: 0,
      [Wd.DKK]: 2,
      [Wd.DOP]: 2,
      [Wd.DZD]: 2,
      [Wd.EGP]: 2,
      [Wd.ERN]: 2,
      [Wd.ETB]: 2,
      [Wd.EUR]: 2,
      [Wd.FJD]: 2,
      [Wd.FKP]: 2,
      [Wd.GBP]: 2,
      [Wd.GEL]: 2,
      [Wd.GHS]: 2,
      [Wd.GIP]: 2,
      [Wd.GMD]: 2,
      [Wd.GNF]: 0,
      [Wd.GTQ]: 2,
      [Wd.GYD]: 2,
      [Wd.HKD]: 2,
      [Wd.HNL]: 2,
      [Wd.HRK]: 2,
      [Wd.HTG]: 2,
      [Wd.HUF]: 2,
      [Wd.IDR]: 2,
      [Wd.ILS]: 2,
      [Wd.INR]: 2,
      [Wd.IQD]: 3,
      [Wd.IRR]: 2,
      [Wd.ISK]: 0,
      [Wd.JMD]: 2,
      [Wd.JOD]: 3,
      [Wd.JPY]: 0,
      [Wd.KES]: 2,
      [Wd.KGS]: 2,
      [Wd.KHR]: 2,
      [Wd.KMF]: 0,
      [Wd.KPW]: 2,
      [Wd.KRW]: 0,
      [Wd.KWD]: 3,
      [Wd.KYD]: 2,
      [Wd.KZT]: 2,
      [Wd.LAK]: 2,
      [Wd.LBP]: 2,
      [Wd.LKR]: 2,
      [Wd.LRD]: 2,
      [Wd.LSL]: 2,
      [Wd.LTL]: 2,
      [Wd.LVL]: 2,
      [Wd.LYD]: 3,
      [Wd.MAD]: 2,
      [Wd.MDL]: 2,
      [Wd.MGA]: 2,
      [Wd.MKD]: 2,
      [Wd.MMK]: 2,
      [Wd.MNT]: 2,
      [Wd.MOP]: 2,
      [Wd.MRO]: 2,
      [Wd.MUR]: 2,
      [Wd.MVR]: 2,
      [Wd.MWK]: 2,
      [Wd.MXN]: 2,
      [Wd.MXV]: 2,
      [Wd.MYR]: 2,
      [Wd.MZN]: 2,
      [Wd.NAD]: 2,
      [Wd.NGN]: 2,
      [Wd.NIO]: 2,
      [Wd.NOK]: 2,
      [Wd.NPR]: 2,
      [Wd.NZD]: 2,
      [Wd.OMR]: 3,
      [Wd.PAB]: 2,
      [Wd.PEN]: 2,
      [Wd.PGK]: 2,
      [Wd.PHP]: 2,
      [Wd.PKR]: 2,
      [Wd.PLN]: 2,
      [Wd.PYG]: 0,
      [Wd.QAR]: 2,
      [Wd.RON]: 2,
      [Wd.RSD]: 2,
      [Wd.RUB]: 2,
      [Wd.RWF]: 0,
      [Wd.SAR]: 2,
      [Wd.SBD]: 2,
      [Wd.SCR]: 2,
      [Wd.SDG]: 2,
      [Wd.SEK]: 2,
      [Wd.SGD]: 2,
      [Wd.SHP]: 2,
      [Wd.SLL]: 2,
      [Wd.SOS]: 2,
      [Wd.SRD]: 2,
      [Wd.SSP]: 2,
      [Wd.STD]: 2,
      [Wd.SVC]: 2,
      [Wd.SYP]: 2,
      [Wd.SZL]: 2,
      [Wd.THB]: 2,
      [Wd.TJS]: 2,
      [Wd.TMT]: 2,
      [Wd.TND]: 3,
      [Wd.TOP]: 2,
      [Wd.TRY]: 2,
      [Wd.TTD]: 2,
      [Wd.TWD]: 2,
      [Wd.TZS]: 2,
      [Wd.UAH]: 2,
      [Wd.UGX]: 0,
      [Wd.USD]: 2,
      [Wd.USN]: 2,
      [Wd.USS]: 2,
      [Wd.UYI]: 0,
      [Wd.UYU]: 2,
      [Wd.UZS]: 2,
      [Wd.VEF]: 2,
      [Wd.VND]: 0,
      [Wd.VUV]: 0,
      [Wd.WST]: 2,
      [Wd.XAF]: 0,
      [Wd.XAG]: 0,
      [Wd.XAU]: 0,
      [Wd.XBA]: 0,
      [Wd.XBB]: 0,
      [Wd.XBC]: 0,
      [Wd.XBD]: 0,
      [Wd.XCD]: 2,
      [Wd.XDR]: 0,
      [Wd.XFU]: 0,
      [Wd.XOF]: 0,
      [Wd.XPD]: 0,
      [Wd.XPF]: 0,
      [Wd.XPT]: 0,
      [Wd.XSU]: 0,
      [Wd.XTS]: 0,
      [Wd.XUA]: 0,
      [Wd.YER]: 2,
      [Wd.ZAR]: 2,
      [Wd.ZMW]: 2,
      [Wd.ZWL]: 2
    };

    function Rd(UU, pU) {
      const aU = ld[pU];
      if (null == aU) return console.warn(`Unexpected currency ${pU}`), UU;
      return new qd(UU).dividedBy(10 ** aU).toNumber()
    }
    var Fd, Pd = {
        formatPrice: function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: aU,
            currency: EU
          } = UU;
          return Intl.NumberFormat(pU, {
            style: "currency",
            currency: EU
          }).format(Rd(aU, EU))
        }
      },
      Id = {
        exports: {}
      };
    Fd || (Fd = 1, function(UU, pU) {
      var aU = "__lodash_hash_undefined__",
        EU = 9007199254740991,
        XU = "[object Arguments]",
        dU = "[object Array]",
        HU = "[object Boolean]",
        sU = "[object Date]",
        hU = "[object Error]",
        DU = "[object Function]",
        vU = "[object Map]",
        AU = "[object Number]",
        nU = "[object Object]",
        MU = "[object Promise]",
        KU = "[object RegExp]",
        VU = "[object Set]",
        bU = "[object String]",
        CU = "[object Symbol]",
        rU = "[object WeakMap]",
        TU = "[object ArrayBuffer]",
        fU = "[object DataView]",
        WU = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        qU = /^\w*$/,
        lU = /^\./,
        RU = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        FU = /\\(\\)?/g,
        PU = /^\[object .+?Constructor\]$/,
        IU = /^(?:0|[1-9]\d*)$/,
        ZU = {};
      ZU["[object Float32Array]"] = ZU["[object Float64Array]"] = ZU["[object Int8Array]"] = ZU["[object Int16Array]"] = ZU["[object Int32Array]"] = ZU["[object Uint8Array]"] = ZU["[object Uint8ClampedArray]"] = ZU["[object Uint16Array]"] = ZU["[object Uint32Array]"] = !0, ZU[XU] = ZU[dU] = ZU[TU] = ZU[HU] = ZU[fU] = ZU[sU] = ZU[hU] = ZU[DU] = ZU[vU] = ZU[AU] = ZU[nU] = ZU[KU] = ZU[VU] = ZU[bU] = ZU[rU] = !1;
      var xU = "object" == typeof cU && cU && cU.Object === Object && cU,
        zU = "object" == typeof self && self && self.Object === Object && self,
        BU = xU || zU || Function("return this")(),
        uU = pU && !pU.nodeType && pU,
        YU = uU && UU && !UU.nodeType && UU,
        NU = YU && YU.exports === uU && xU.process,
        LU = function() {
          try {
            return NU && NU.binding("util")
          } catch (UU) {}
        }(),
        GU = LU && LU.isTypedArray;

      function SU(UU, pU) {
        for (var aU = -1, EU = UU ? UU.length : 0; ++aU < EU && !1 !== pU(UU[aU], aU, UU););
        return UU
      }

      function iU(UU, pU) {
        for (var aU = -1, EU = UU ? UU.length : 0; ++aU < EU;)
          if (pU(UU[aU], aU, UU)) return !0;
        return !1
      }

      function jU(UU, pU) {
        for (var aU = -1, EU = Array(UU); ++aU < UU;) EU[aU] = pU(aU);
        return EU
      }

      function eU(UU, pU) {
        return null == UU ? void 0 : UU[pU]
      }

      function QU(UU) {
        var pU = !1;
        if (null != UU && "function" != typeof UU.toString) try {
          pU = !!(UU + "")
        } catch (aU) {}
        return pU
      }

      function tU(UU) {
        var pU = -1,
          aU = Array(UU.size);
        return UU.forEach((function(UU, EU) {
          aU[++pU] = [EU, UU]
        })), aU
      }

      function JU(UU, pU) {
        return function(aU) {
          return UU(pU(aU))
        }
      }

      function yU(UU) {
        var pU = -1,
          aU = Array(UU.size);
        return UU.forEach((function(UU) {
          aU[++pU] = UU
        })), aU
      }
      var kU = Array.prototype,
        oU = Function.prototype,
        gU = Object.prototype,
        mU = BU["__core-js_shared__"],
        wU = function() {
          var UU = /[^.]+$/.exec(mU && mU.keys && mU.keys.IE_PROTO || "");
          return UU ? "Symbol(src)_1." + UU : ""
        }(),
        OU = oU.toString,
        Up = gU.hasOwnProperty,
        pp = gU.toString,
        ap = RegExp("^" + OU.call(Up).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        Ep = BU.Symbol,
        cp = BU.Uint8Array,
        Xp = JU(Object.getPrototypeOf, Object),
        dp = Object.create,
        Hp = gU.propertyIsEnumerable,
        sp = kU.splice,
        hp = JU(Object.keys, Object),
        Dp = Ua(BU, "DataView"),
        vp = Ua(BU, "Map"),
        Ap = Ua(BU, "Promise"),
        np = Ua(BU, "Set"),
        Mp = Ua(BU, "WeakMap"),
        Kp = Ua(Object, "create"),
        Vp = va(Dp),
        bp = va(vp),
        Cp = va(Ap),
        rp = va(np),
        Tp = va(Mp),
        fp = Ep ? Ep.prototype : void 0,
        Wp = fp ? fp.valueOf : void 0,
        qp = fp ? fp.toString : void 0;

      function lp(UU) {
        var pU = -1,
          aU = UU ? UU.length : 0;
        for (this.clear(); ++pU < aU;) {
          var EU = UU[pU];
          this.set(EU[0], EU[1])
        }
      }

      function Rp(UU) {
        var pU = -1,
          aU = UU ? UU.length : 0;
        for (this.clear(); ++pU < aU;) {
          var EU = UU[pU];
          this.set(EU[0], EU[1])
        }
      }

      function Fp(UU) {
        var pU = -1,
          aU = UU ? UU.length : 0;
        for (this.clear(); ++pU < aU;) {
          var EU = UU[pU];
          this.set(EU[0], EU[1])
        }
      }

      function Pp(UU) {
        var pU = -1,
          aU = UU ? UU.length : 0;
        for (this.__data__ = new Fp; ++pU < aU;) this.add(UU[pU])
      }

      function Ip(UU) {
        this.__data__ = new Rp(UU)
      }

      function Zp(UU, pU) {
        var aU = Ka(UU) || Ma(UU) ? jU(UU.length, String) : [],
          EU = aU.length,
          cU = !!EU;
        for (var XU in UU) !Up.call(UU, XU) || cU && ("length" == XU || Ea(XU, EU)) || aU.push(XU);
        return aU
      }

      function xp(UU, pU) {
        for (var aU = UU.length; aU--;)
          if (na(UU[aU][0], pU)) return aU;
        return -1
      }
      lp.prototype.clear = function() {
        this.__data__ = Kp ? Kp(null) : {}
      }, lp.prototype.delete = function(UU) {
        return this.has(UU) && delete this.__data__[UU]
      }, lp.prototype.get = function(UU) {
        var pU = this.__data__;
        if (Kp) {
          var EU = pU[UU];
          return EU === aU ? void 0 : EU
        }
        return Up.call(pU, UU) ? pU[UU] : void 0
      }, lp.prototype.has = function(UU) {
        var pU = this.__data__;
        return Kp ? void 0 !== pU[UU] : Up.call(pU, UU)
      }, lp.prototype.set = function(UU, pU) {
        return this.__data__[UU] = Kp && void 0 === pU ? aU : pU, this
      }, Rp.prototype.clear = function() {
        this.__data__ = []
      }, Rp.prototype.delete = function(UU) {
        var pU = this.__data__,
          aU = xp(pU, UU);
        return !(aU < 0) && (aU == pU.length - 1 ? pU.pop() : sp.call(pU, aU, 1), !0)
      }, Rp.prototype.get = function(UU) {
        var pU = this.__data__,
          aU = xp(pU, UU);
        return aU < 0 ? void 0 : pU[aU][1]
      }, Rp.prototype.has = function(UU) {
        return xp(this.__data__, UU) > -1
      }, Rp.prototype.set = function(UU, pU) {
        var aU = this.__data__,
          EU = xp(aU, UU);
        return EU < 0 ? aU.push([UU, pU]) : aU[EU][1] = pU, this
      }, Fp.prototype.clear = function() {
        this.__data__ = {
          hash: new lp,
          map: new(vp || Rp),
          string: new lp
        }
      }, Fp.prototype.delete = function(UU) {
        return wp(this, UU).delete(UU)
      }, Fp.prototype.get = function(UU) {
        return wp(this, UU).get(UU)
      }, Fp.prototype.has = function(UU) {
        return wp(this, UU).has(UU)
      }, Fp.prototype.set = function(UU, pU) {
        return wp(this, UU).set(UU, pU), this
      }, Pp.prototype.add = Pp.prototype.push = function(UU) {
        return this.__data__.set(UU, aU), this
      }, Pp.prototype.has = function(UU) {
        return this.__data__.has(UU)
      }, Ip.prototype.clear = function() {
        this.__data__ = new Rp
      }, Ip.prototype.delete = function(UU) {
        return this.__data__.delete(UU)
      }, Ip.prototype.get = function(UU) {
        return this.__data__.get(UU)
      }, Ip.prototype.has = function(UU) {
        return this.__data__.has(UU)
      }, Ip.prototype.set = function(UU, pU) {
        var aU = this.__data__;
        if (aU instanceof Rp) {
          var EU = aU.__data__;
          if (!vp || EU.length < 199) return EU.push([UU, pU]), this;
          aU = this.__data__ = new Fp(EU)
        }
        return aU.set(UU, pU), this
      };
      var zp = function(UU, pU, aU) {
        for (var EU = -1, cU = Object(UU), XU = aU(UU), dU = XU.length; dU--;) {
          var HU = XU[++EU];
          if (!1 === pU(cU[HU], HU, cU)) break
        }
        return UU
      };

      function Bp(UU, pU) {
        return UU && zp(UU, pU, Pa)
      }

      function Yp(UU, pU) {
        for (var aU = 0, EU = (pU = ca(pU, UU) ? [pU] : kp(pU)).length; null != UU && aU < EU;) UU = UU[Da(pU[aU++])];
        return aU && aU == EU ? UU : void 0
      }

      function Np(UU, pU) {
        return null != UU && pU in Object(UU)
      }

      function Lp(UU, pU, aU, EU, cU) {
        return UU === pU || (null == UU || null == pU || !Ta(UU) && !fa(pU) ? UU !== UU && pU !== pU : Gp(UU, pU, Lp, aU, EU, cU))
      }

      function Gp(UU, pU, aU, EU, cU, HU) {
        var sU = Ka(UU),
          hU = Ka(pU),
          DU = dU,
          vU = dU;
        sU || (DU = (DU = pa(UU)) == XU ? nU : DU), hU || (vU = (vU = pa(pU)) == XU ? nU : vU);
        var AU = DU == nU && !QU(UU),
          MU = vU == nU && !QU(pU),
          KU = DU == vU;
        if (KU && !AU) return HU || (HU = new Ip), sU || la(UU) ? op(UU, pU, aU, EU, cU, HU) : gp(UU, pU, DU, aU, EU, cU, HU);
        if (!(2 & cU)) {
          var VU = AU && Up.call(UU, "__wrapped__"),
            bU = MU && Up.call(pU, "__wrapped__");
          if (VU || bU) {
            var CU = VU ? UU.value() : UU,
              rU = bU ? pU.value() : pU;
            return HU || (HU = new Ip), aU(CU, rU, EU, cU, HU)
          }
        }
        return !!KU && (HU || (HU = new Ip), mp(UU, pU, aU, EU, cU, HU))
      }

      function Sp(UU, pU, aU, EU) {
        var cU = aU.length,
          XU = cU;
        if (null == UU) return !XU;
        for (UU = Object(UU); cU--;) {
          var dU = aU[cU];
          if (dU[2] ? dU[1] !== UU[dU[0]] : !(dU[0] in UU)) return !1
        }
        for (; ++cU < XU;) {
          var HU = (dU = aU[cU])[0],
            sU = UU[HU],
            hU = dU[1];
          if (dU[2]) {
            if (void 0 === sU && !(HU in UU)) return !1
          } else if (!Lp(hU, sU, EU, 3, new Ip)) return !1
        }
        return !0
      }

      function ip(UU) {
        return !(!Ta(UU) || (pU = UU, wU && wU in pU)) && (Ca(UU) || QU(UU) ? ap : PU).test(va(UU));
        var pU
      }

      function jp(UU) {
        return "function" == typeof UU ? UU : null == UU ? Ia : "object" == typeof UU ? Ka(UU) ? tp(UU[0], UU[1]) : Qp(UU) : ca(aU = UU) ? (pU = Da(aU), function(UU) {
          return null == UU ? void 0 : UU[pU]
        }) : Jp(aU);
        var pU, aU
      }

      function ep(UU) {
        if (!da(UU)) return hp(UU);
        var pU = [];
        for (var aU in Object(UU)) Up.call(UU, aU) && "constructor" != aU && pU.push(aU);
        return pU
      }

      function Qp(UU) {
        var pU = Op(UU);
        return 1 == pU.length && pU[0][2] ? sa(pU[0][0], pU[0][1]) : function(aU) {
          return aU === UU || Sp(aU, 0, pU)
        }
      }

      function tp(UU, pU) {
        return ca(UU) && Ha(pU) ? sa(Da(UU), pU) : function(aU) {
          var EU = Ra(aU, UU);
          return void 0 === EU && EU === pU ? Fa(aU, UU) : Lp(pU, EU, void 0, 3)
        }
      }

      function Jp(UU) {
        return function(pU) {
          return Yp(pU, UU)
        }
      }

      function yp(UU) {
        if ("string" == typeof UU) return UU;
        if (Wa(UU)) return qp ? qp.call(UU) : "";
        var pU = UU + "";
        return "0" == pU && 1 / UU == -1 / 0 ? "-0" : pU
      }

      function kp(UU) {
        return Ka(UU) ? UU : ha(UU)
      }

      function op(UU, pU, aU, EU, cU, XU) {
        var dU = 2 & cU,
          HU = UU.length,
          sU = pU.length;
        if (HU != sU && !(dU && sU > HU)) return !1;
        var hU = XU.get(UU);
        if (hU && XU.get(pU)) return hU == pU;
        var DU = -1,
          vU = !0,
          AU = 1 & cU ? new Pp : void 0;
        for (XU.set(UU, pU), XU.set(pU, UU); ++DU < HU;) {
          var nU = UU[DU],
            MU = pU[DU];
          if (EU) var KU = dU ? EU(MU, nU, DU, pU, UU, XU) : EU(nU, MU, DU, UU, pU, XU);
          if (void 0 !== KU) {
            if (KU) continue;
            vU = !1;
            break
          }
          if (AU) {
            if (!iU(pU, (function(UU, pU) {
                if (!AU.has(pU) && (nU === UU || aU(nU, UU, EU, cU, XU))) return AU.add(pU)
              }))) {
              vU = !1;
              break
            }
          } else if (nU !== MU && !aU(nU, MU, EU, cU, XU)) {
            vU = !1;
            break
          }
        }
        return XU.delete(UU), XU.delete(pU), vU
      }

      function gp(UU, pU, aU, EU, cU, XU, dU) {
        switch (aU) {
          case fU:
            if (UU.byteLength != pU.byteLength || UU.byteOffset != pU.byteOffset) return !1;
            UU = UU.buffer, pU = pU.buffer;
          case TU:
            return !(UU.byteLength != pU.byteLength || !EU(new cp(UU), new cp(pU)));
          case HU:
          case sU:
          case AU:
            return na(+UU, +pU);
          case hU:
            return UU.name == pU.name && UU.message == pU.message;
          case KU:
          case bU:
            return UU == pU + "";
          case vU:
            var DU = tU;
          case VU:
            var nU = 2 & XU;
            if (DU || (DU = yU), UU.size != pU.size && !nU) return !1;
            var MU = dU.get(UU);
            if (MU) return MU == pU;
            XU |= 1, dU.set(UU, pU);
            var rU = op(DU(UU), DU(pU), EU, cU, XU, dU);
            return dU.delete(UU), rU;
          case CU:
            if (Wp) return Wp.call(UU) == Wp.call(pU)
        }
        return !1
      }

      function mp(UU, pU, aU, EU, cU, XU) {
        var dU = 2 & cU,
          HU = Pa(UU),
          sU = HU.length;
        if (sU != Pa(pU).length && !dU) return !1;
        for (var hU = sU; hU--;) {
          var DU = HU[hU];
          if (!(dU ? DU in pU : Up.call(pU, DU))) return !1
        }
        var vU = XU.get(UU);
        if (vU && XU.get(pU)) return vU == pU;
        var AU = !0;
        XU.set(UU, pU), XU.set(pU, UU);
        for (var nU = dU; ++hU < sU;) {
          var MU = UU[DU = HU[hU]],
            KU = pU[DU];
          if (EU) var VU = dU ? EU(KU, MU, DU, pU, UU, XU) : EU(MU, KU, DU, UU, pU, XU);
          if (!(void 0 === VU ? MU === KU || aU(MU, KU, EU, cU, XU) : VU)) {
            AU = !1;
            break
          }
          nU || (nU = "constructor" == DU)
        }
        if (AU && !nU) {
          var bU = UU.constructor,
            CU = pU.constructor;
          bU == CU || !("constructor" in UU) || !("constructor" in pU) || "function" == typeof bU && bU instanceof bU && "function" == typeof CU && CU instanceof CU || (AU = !1)
        }
        return XU.delete(UU), XU.delete(pU), AU
      }

      function wp(UU, pU) {
        var aU = UU.__data__;
        return Xa(pU) ? aU["string" == typeof pU ? "string" : "hash"] : aU.map
      }

      function Op(UU) {
        for (var pU = Pa(UU), aU = pU.length; aU--;) {
          var EU = pU[aU],
            cU = UU[EU];
          pU[aU] = [EU, cU, Ha(cU)]
        }
        return pU
      }

      function Ua(UU, pU) {
        var aU = eU(UU, pU);
        return ip(aU) ? aU : void 0
      }
      var pa = function(UU) {
        return pp.call(UU)
      };

      function aa(UU, pU, aU) {
        for (var EU, cU = -1, XU = (pU = ca(pU, UU) ? [pU] : kp(pU)).length; ++cU < XU;) {
          var dU = Da(pU[cU]);
          if (!(EU = null != UU && aU(UU, dU))) break;
          UU = UU[dU]
        }
        return EU || !!(XU = UU ? UU.length : 0) && ra(XU) && Ea(dU, XU) && (Ka(UU) || Ma(UU))
      }

      function Ea(UU, pU) {
        return !!(pU = null == pU ? EU : pU) && ("number" == typeof UU || IU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < pU
      }

      function ca(UU, pU) {
        if (Ka(UU)) return !1;
        var aU = typeof UU;
        return !("number" != aU && "symbol" != aU && "boolean" != aU && null != UU && !Wa(UU)) || qU.test(UU) || !WU.test(UU) || null != pU && UU in Object(pU)
      }

      function Xa(UU) {
        var pU = typeof UU;
        return "string" == pU || "number" == pU || "symbol" == pU || "boolean" == pU ? "__proto__" !== UU : null === UU
      }

      function da(UU) {
        var pU = UU && UU.constructor;
        return UU === ("function" == typeof pU && pU.prototype || gU)
      }

      function Ha(UU) {
        return UU === UU && !Ta(UU)
      }

      function sa(UU, pU) {
        return function(aU) {
          return null != aU && aU[UU] === pU && (void 0 !== pU || UU in Object(aU))
        }
      }(Dp && pa(new Dp(new ArrayBuffer(1))) != fU || vp && pa(new vp) != vU || Ap && pa(Ap.resolve()) != MU || np && pa(new np) != VU || Mp && pa(new Mp) != rU) && (pa = function(UU) {
        var pU = pp.call(UU),
          aU = pU == nU ? UU.constructor : void 0,
          EU = aU ? va(aU) : void 0;
        if (EU) switch (EU) {
          case Vp:
            return fU;
          case bp:
            return vU;
          case Cp:
            return MU;
          case rp:
            return VU;
          case Tp:
            return rU
        }
        return pU
      });
      var ha = Aa((function(UU) {
        var pU;
        UU = null == (pU = UU) ? "" : yp(pU);
        var aU = [];
        return lU.test(UU) && aU.push(""), UU.replace(RU, (function(UU, pU, EU, cU) {
          aU.push(EU ? cU.replace(FU, "$1") : pU || UU)
        })), aU
      }));

      function Da(UU) {
        if ("string" == typeof UU || Wa(UU)) return UU;
        var pU = UU + "";
        return "0" == pU && 1 / UU == -1 / 0 ? "-0" : pU
      }

      function va(UU) {
        if (null != UU) {
          try {
            return OU.call(UU)
          } catch (pU) {}
          try {
            return UU + ""
          } catch (pU) {}
        }
        return ""
      }

      function Aa(UU, pU) {
        if ("function" != typeof UU || pU && "function" != typeof pU) throw new TypeError("Expected a function");
        var aU = function() {
          var EU = arguments,
            cU = pU ? pU.apply(this, EU) : EU[0],
            XU = aU.cache;
          if (XU.has(cU)) return XU.get(cU);
          var dU = UU.apply(this, EU);
          return aU.cache = XU.set(cU, dU), dU
        };
        return aU.cache = new(Aa.Cache || Fp), aU
      }

      function na(UU, pU) {
        return UU === pU || UU !== UU && pU !== pU
      }

      function Ma(UU) {
        return ba(UU) && Up.call(UU, "callee") && (!Hp.call(UU, "callee") || pp.call(UU) == XU)
      }
      Aa.Cache = Fp;
      var Ka = Array.isArray;

      function Va(UU) {
        return null != UU && ra(UU.length) && !Ca(UU)
      }

      function ba(UU) {
        return fa(UU) && Va(UU)
      }

      function Ca(UU) {
        var pU = Ta(UU) ? pp.call(UU) : "";
        return pU == DU || "[object GeneratorFunction]" == pU
      }

      function ra(UU) {
        return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= EU
      }

      function Ta(UU) {
        var pU = typeof UU;
        return !!UU && ("object" == pU || "function" == pU)
      }

      function fa(UU) {
        return !!UU && "object" == typeof UU
      }

      function Wa(UU) {
        return "symbol" == typeof UU || fa(UU) && pp.call(UU) == CU
      }
      var qa, la = GU ? (qa = GU, function(UU) {
        return qa(UU)
      }) : function(UU) {
        return fa(UU) && ra(UU.length) && !!ZU[pp.call(UU)]
      };

      function Ra(UU, pU, aU) {
        var EU = null == UU ? void 0 : Yp(UU, pU);
        return void 0 === EU ? aU : EU
      }

      function Fa(UU, pU) {
        return null != UU && aa(UU, pU, Np)
      }

      function Pa(UU) {
        return Va(UU) ? Zp(UU) : ep(UU)
      }

      function Ia(UU) {
        return UU
      }
      UU.exports = function(UU, pU, aU) {
        var EU, cU = Ka(UU) || la(UU);
        if (pU = jp(pU), null == aU)
          if (cU || Ta(UU)) {
            var XU = UU.constructor;
            aU = cU ? Ka(UU) ? new XU : [] : Ca(XU) && Ta(EU = Xp(UU)) ? dp(EU) : {}
          } else aU = {};
        return (cU ? SU : Bp)(UU, (function(UU, EU, cU) {
          return pU(aU, UU, EU, cU)
        })), aU
      }
    }(Id, Id.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      h: Zd
    } = EU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);