export const id = 218;
export const ids = [218];
export const modules = {
  11340: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => oA,
      h: () => wp,
      l: () => uX,
      m: () => ni
    });
    var pK = {};
    iK.r(pK), iK.d(pK, {
      e: () => xp,
      h: () => Sp,
      g: () => zp,
      i: () => Dp,
      j: () => Cp,
      n: () => sa,
      q: () => dp,
      o: () => fp,
      s: () => Ra,
      w: () => Va,
      x: () => ta,
      y: () => Jp,
      C: () => Mp,
      G: () => Qa,
      I: () => va,
      L: () => ja,
      O: () => Op,
      N: () => Fp,
      S: () => Ua,
      U: () => Wa
    });
    var aK = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function AK(KK) {
      return KK && KK.__esModule && Object.prototype.hasOwnProperty.call(KK, "default") ? KK.default : KK
    }
    var XK, VK = {
      exports: {}
    };
    var rK, QK, WK = (XK || (XK = 1, function(KK) {
        var wK = Object.prototype.hasOwnProperty,
          iK = "~";

        function pK() {}

        function aK(KK, wK, iK) {
          this.fn = KK, this.context = wK, this.once = iK || !1
        }

        function AK(KK, wK, pK, AK, XK) {
          if ("function" !== typeof pK) throw new TypeError("The listener must be a function");
          var VK = new aK(pK, AK || KK, XK),
            rK = iK ? iK + wK : wK;
          return KK._events[rK] ? KK._events[rK].fn ? KK._events[rK] = [KK._events[rK], VK] : KK._events[rK].push(VK) : (KK._events[rK] = VK, KK._eventsCount++), KK
        }

        function XK(KK, wK) {
          0 === --KK._eventsCount ? KK._events = new pK : delete KK._events[wK]
        }

        function VK() {
          this._events = new pK, this._eventsCount = 0
        }
        Object.create && (pK.prototype = Object.create(null), (new pK).__proto__ || (iK = !1)), VK.prototype.eventNames = function() {
          var KK, pK, aK = [];
          if (0 === this._eventsCount) return aK;
          for (pK in KK = this._events) wK.call(KK, pK) && aK.push(iK ? pK.slice(1) : pK);
          return Object.getOwnPropertySymbols ? aK.concat(Object.getOwnPropertySymbols(KK)) : aK
        }, VK.prototype.listeners = function(KK) {
          var wK = iK ? iK + KK : KK,
            pK = this._events[wK];
          if (!pK) return [];
          if (pK.fn) return [pK.fn];
          for (var aK = 0, AK = pK.length, XK = new Array(AK); aK < AK; aK++) XK[aK] = pK[aK].fn;
          return XK
        }, VK.prototype.listenerCount = function(KK) {
          var wK = iK ? iK + KK : KK,
            pK = this._events[wK];
          return pK ? pK.fn ? 1 : pK.length : 0
        }, VK.prototype.emit = function(KK, wK, pK, aK, AK, XK) {
          var VK = iK ? iK + KK : KK;
          if (!this._events[VK]) return !1;
          var rK, QK, WK = this._events[VK],
            UK = arguments.length;
          if (WK.fn) {
            switch (WK.once && this.removeListener(KK, WK.fn, void 0, !0), UK) {
              case 1:
                return WK.fn.call(WK.context), !0;
              case 2:
                return WK.fn.call(WK.context, wK), !0;
              case 3:
                return WK.fn.call(WK.context, wK, pK), !0;
              case 4:
                return WK.fn.call(WK.context, wK, pK, aK), !0;
              case 5:
                return WK.fn.call(WK.context, wK, pK, aK, AK), !0;
              case 6:
                return WK.fn.call(WK.context, wK, pK, aK, AK, XK), !0
            }
            for (QK = 1, rK = new Array(UK - 1); QK < UK; QK++) rK[QK - 1] = arguments[QK];
            WK.fn.apply(WK.context, rK)
          } else {
            var vK, sK = WK.length;
            for (QK = 0; QK < sK; QK++) switch (WK[QK].once && this.removeListener(KK, WK[QK].fn, void 0, !0), UK) {
              case 1:
                WK[QK].fn.call(WK[QK].context);
                break;
              case 2:
                WK[QK].fn.call(WK[QK].context, wK);
                break;
              case 3:
                WK[QK].fn.call(WK[QK].context, wK, pK);
                break;
              case 4:
                WK[QK].fn.call(WK[QK].context, wK, pK, aK);
                break;
              default:
                if (!rK)
                  for (vK = 1, rK = new Array(UK - 1); vK < UK; vK++) rK[vK - 1] = arguments[vK];
                WK[QK].fn.apply(WK[QK].context, rK)
            }
          }
          return !0
        }, VK.prototype.on = function(KK, wK, iK) {
          return AK(this, KK, wK, iK, !1)
        }, VK.prototype.once = function(KK, wK, iK) {
          return AK(this, KK, wK, iK, !0)
        }, VK.prototype.removeListener = function(KK, wK, pK, aK) {
          var AK = iK ? iK + KK : KK;
          if (!this._events[AK]) return this;
          if (!wK) return XK(this, AK), this;
          var VK = this._events[AK];
          if (VK.fn) VK.fn !== wK || aK && !VK.once || pK && VK.context !== pK || XK(this, AK);
          else {
            for (var rK = 0, QK = [], WK = VK.length; rK < WK; rK++)(VK[rK].fn !== wK || aK && !VK[rK].once || pK && VK[rK].context !== pK) && QK.push(VK[rK]);
            QK.length ? this._events[AK] = 1 === QK.length ? QK[0] : QK : XK(this, AK)
          }
          return this
        }, VK.prototype.Cv = function(KK) {
          var wK;
          return KK ? (wK = iK ? iK + KK : KK, this._events[wK] && XK(this, wK)) : (this._events = new pK, this._eventsCount = 0), this
        }, VK.prototype.off = VK.prototype.removeListener, VK.prototype.addListener = VK.prototype.on, VK.prefixed = iK, VK.EventEmitter = VK, KK.exports = VK
      }(VK)), VK.exports),
      UK = AK(WK);
    ! function(KK) {
      KK.assertEqual = KK => KK, KK.assertIs = function(KK) {}, KK.assertNever = function(KK) {
        throw new Error
      }, KK.arrayToEnum = KK => {
        const wK = {};
        for (const iK of KK) wK[iK] = iK;
        return wK
      }, KK.getValidEnumValues = wK => {
        const iK = KK.objectKeys(wK).filter((KK => "number" !== typeof wK[wK[KK]])),
          pK = {};
        for (const KK of iK) pK[KK] = wK[KK];
        return KK.objectValues(pK)
      }, KK.objectValues = wK => KK.objectKeys(wK).map((function(KK) {
        return wK[KK]
      })), KK.objectKeys = "function" === typeof Object.keys ? KK => Object.keys(KK) : KK => {
        const wK = [];
        for (const iK in KK) Object.prototype.hasOwnProperty.call(KK, iK) && wK.push(iK);
        return wK
      }, KK.find = (KK, wK) => {
        for (const iK of KK)
          if (wK(iK)) return iK
      }, KK.isInteger = "function" === typeof Number.isInteger ? KK => Number.isInteger(KK) : KK => "number" === typeof KK && isFinite(KK) && Math.floor(KK) === KK, KK.joinValues = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return KK.map((KK => "string" === typeof KK ? `'${KK}'` : KK)).join(wK)
      }, KK.jsonStringifyReplacer = (KK, wK) => "bigint" === typeof wK ? wK.toString() : wK
    }(rK || (rK = {})),
    function(KK) {
      KK.mergeShapes = (KK, wK) => ({
        ...KK,
        ...wK
      })
    }(QK || (QK = {}));
    const vK = rK.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      sK = KK => {
        switch (typeof KK) {
          case "undefined":
            return vK.undefined;
          case "string":
            return vK.string;
          case "number":
            return isNaN(KK) ? vK.nan : vK.number;
          case "boolean":
            return vK.boolean;
          case "function":
            return vK.function;
          case "bigint":
            return vK.bigint;
          case "symbol":
            return vK.symbol;
          case "object":
            return Array.isArray(KK) ? vK.array : null === KK ? vK.null : KK.then && "function" === typeof KK.then && KK.catch && "function" === typeof KK.catch ? vK.promise : "undefined" !== typeof Map && KK instanceof Map ? vK.map : "undefined" !== typeof Set && KK instanceof Set ? vK.set : "undefined" !== typeof Date && KK instanceof Date ? vK.date : vK.object;
          default:
            return vK.unknown
        }
      },
      jK = rK.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class tK extends Error {
      constructor(KK) {
        var wK;
        super(), wK = this, this.issues = [], this.addIssue = KK => {
          this.issues = [...this.issues, KK]
        }, this.addIssues = function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          wK.issues = [...wK.issues, ...KK]
        };
        const iK = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, iK) : this.__proto__ = iK, this.name = "ZodError", this.issues = KK
      }
      get errors() {
        return this.issues
      }
      format(KK) {
        const wK = KK || function(KK) {
            return KK.message
          },
          iK = {
            _errors: []
          },
          pK = KK => {
            for (const aK of KK.issues)
              if ("invalid_union" === aK.code) aK.unionErrors.map(pK);
              else if ("invalid_return_type" === aK.code) pK(aK.returnTypeError);
            else if ("invalid_arguments" === aK.code) pK(aK.argumentsError);
            else if (0 === aK.path.length) iK._errors.push(wK(aK));
            else {
              let KK = iK,
                pK = 0;
              for (; pK < aK.path.length;) {
                const iK = aK.path[pK];
                pK === aK.path.length - 1 ? (KK[iK] = KK[iK] || {
                  _errors: []
                }, KK[iK]._errors.push(wK(aK))) : KK[iK] = KK[iK] || {
                  _errors: []
                }, KK = KK[iK], pK++
              }
            }
          };
        return pK(this), iK
      }
      static assert(KK) {
        if (!(KK instanceof tK)) throw new Error(`Not a ZodError: ${KK}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, rK.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KK => KK.message;
        const wK = {},
          iK = [];
        for (const pK of this.issues) pK.path.length > 0 ? (wK[pK.path[0]] = wK[pK.path[0]] || [], wK[pK.path[0]].push(KK(pK))) : iK.push(KK(pK));
        return {
          formErrors: iK,
          fieldErrors: wK
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    tK.create = KK => new tK(KK);
    const RK = (KK, wK) => {
      let iK;
      switch (KK.code) {
        case jK.invalid_type:
          iK = KK.received === vK.undefined ? "Required" : `Expected ${KK.expected}, received ${KK.received}`;
          break;
        case jK.invalid_literal:
          iK = `Invalid literal value, expected ${JSON.stringify(KK.expected,rK.jsonStringifyReplacer)}`;
          break;
        case jK.unrecognized_keys:
          iK = `Unrecognized key(s) in object: ${rK.joinValues(KK.keys,", ")}`;
          break;
        case jK.invalid_union:
          iK = "Invalid input";
          break;
        case jK.invalid_union_discriminator:
          iK = `Invalid discriminator value. Expected ${rK.joinValues(KK.options)}`;
          break;
        case jK.invalid_enum_value:
          iK = `Invalid enum value. Expected ${rK.joinValues(KK.options)}, received '${KK.received}'`;
          break;
        case jK.invalid_arguments:
          iK = "Invalid function arguments";
          break;
        case jK.invalid_return_type:
          iK = "Invalid function return type";
          break;
        case jK.invalid_date:
          iK = "Invalid date";
          break;
        case jK.invalid_string:
          "object" === typeof KK.validation ? "includes" in KK.validation ? (iK = `Invalid input: must include "${KK.validation.includes}"`, "number" === typeof KK.validation.position && (iK = `${iK} at one or more positions greater than or equal to ${KK.validation.position}`)) : "startsWith" in KK.validation ? iK = `Invalid input: must start with "${KK.validation.startsWith}"` : "endsWith" in KK.validation ? iK = `Invalid input: must end with "${KK.validation.endsWith}"` : rK.assertNever(KK.validation) : iK = "regex" !== KK.validation ? `Invalid ${KK.validation}` : "Invalid";
          break;
        case jK.too_small:
          iK = "array" === KK.type ? `Array must contain ${KK.exact?"exactly":KK.inclusive?"at least":"more than"} ${KK.minimum} element(s)` : "string" === KK.type ? `String must contain ${KK.exact?"exactly":KK.inclusive?"at least":"over"} ${KK.minimum} character(s)` : "number" === KK.type ? `Number must be ${KK.exact?"exactly equal to ":KK.inclusive?"greater than or equal to ":"greater than "}${KK.minimum}` : "date" === KK.type ? `Date must be ${KK.exact?"exactly equal to ":KK.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(KK.minimum))}` : "Invalid input";
          break;
        case jK.too_big:
          iK = "array" === KK.type ? `Array must contain ${KK.exact?"exactly":KK.inclusive?"at most":"less than"} ${KK.maximum} element(s)` : "string" === KK.type ? `String must contain ${KK.exact?"exactly":KK.inclusive?"at most":"under"} ${KK.maximum} character(s)` : "number" === KK.type ? `Number must be ${KK.exact?"exactly":KK.inclusive?"less than or equal to":"less than"} ${KK.maximum}` : "bigint" === KK.type ? `BigInt must be ${KK.exact?"exactly":KK.inclusive?"less than or equal to":"less than"} ${KK.maximum}` : "date" === KK.type ? `Date must be ${KK.exact?"exactly":KK.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(KK.maximum))}` : "Invalid input";
          break;
        case jK.custom:
          iK = "Invalid input";
          break;
        case jK.invalid_intersection_types:
          iK = "Intersection results could not be merged";
          break;
        case jK.not_multiple_of:
          iK = `Number must be a multiple of ${KK.multipleOf}`;
          break;
        case jK.not_finite:
          iK = "Number must be finite";
          break;
        default:
          iK = wK.defaultError, rK.assertNever(KK)
      }
      return {
        message: iK
      }
    };
    let cK = RK;

    function PK() {
      return cK
    }
    const uK = KK => {
      const {
        data: wK,
        path: iK,
        errorMaps: pK,
        issueData: aK
      } = KK, AK = [...iK, ...aK.path || []], XK = {
        ...aK,
        path: AK
      };
      if (void 0 !== aK.message) return {
        ...aK,
        path: AK,
        message: aK.message
      };
      let VK = "";
      const rK = pK.filter((KK => !!KK)).slice().reverse();
      for (const QK of rK) VK = QK(XK, {
        data: wK,
        defaultError: VK
      }).message;
      return {
        ...aK,
        path: AK,
        message: VK
      }
    };

    function YK(KK, wK) {
      const iK = PK(),
        pK = uK({
          issueData: wK,
          data: KK.data,
          path: KK.path,
          errorMaps: [KK.common.contextualErrorMap, KK.schemaErrorMap, iK, iK === RK ? void 0 : RK].filter((KK => !!KK))
        });
      KK.common.issues.push(pK)
    }
    class qK {
      constructor() {
        this.value = "valid"
      }
      mD() {
        "valid" === this.value && (this.value = "mD")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(KK, wK) {
        const iK = [];
        for (const pK of wK) {
          if ("aborted" === pK.status) return gK;
          "mD" === pK.status && KK.mD(), iK.push(pK.value)
        }
        return {
          status: KK.value,
          value: iK
        }
      }
      static async mergeObjectAsync(KK, wK) {
        const iK = [];
        for (const pK of wK) {
          const KK = await pK.key,
            wK = await pK.value;
          iK.push({
            key: KK,
            value: wK
          })
        }
        return qK.mergeObjectSync(KK, iK)
      }
      static mergeObjectSync(KK, wK) {
        const iK = {};
        for (const pK of wK) {
          const {
            key: wK,
            value: aK
          } = pK;
          if ("aborted" === wK.status) return gK;
          if ("aborted" === aK.status) return gK;
          "mD" === wK.status && KK.mD(), "mD" === aK.status && KK.mD(), "__proto__" === wK.value || "undefined" === typeof aK.value && !pK.alwaysSet || (iK[wK.value] = aK.value)
        }
        return {
          status: KK.value,
          value: iK
        }
      }
    }
    const gK = Object.freeze({
        status: "aborted"
      }),
      IK = KK => ({
        status: "mD",
        value: KK
      }),
      LK = KK => ({
        status: "valid",
        value: KK
      }),
      HK = KK => "aborted" === KK.status,
      hK = KK => "mD" === KK.status,
      NK = KK => "valid" === KK.status,
      bK = KK => "undefined" !== typeof Promise && KK instanceof Promise;

    function CK(KK, wK, iK, pK) {
      if ("function" === typeof wK ? KK !== wK || !pK : !wK.has(KK)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return wK.get(KK)
    }

    function DK(KK, wK, iK, pK, aK) {
      if ("function" === typeof wK ? KK !== wK || !aK : !wK.has(KK)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return wK.set(KK, iK), iK
    }
    var JK, MK, OK;
    "function" === typeof SuppressedError && SuppressedError,
      function(KK) {
        KK.errToObj = KK => "string" === typeof KK ? {
          message: KK
        } : KK || {}, KK.toString = KK => "string" === typeof KK ? KK : null === KK || void 0 === KK ? void 0 : KK.message
      }(JK || (JK = {}));
    class dK {
      constructor(KK, wK, iK, pK) {
        this._cachedPath = [], this.parent = KK, this.data = wK, this._path = iK, this._key = pK
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const fK = (KK, wK) => {
      if (NK(wK)) return {
        success: !0,
        data: wK.value
      };
      if (!KK.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const wK = new tK(KK.common.issues);
          return this._error = wK, this._error
        }
      }
    };

    function eK(KK) {
      if (!KK) return {};
      const {
        errorMap: wK,
        invalid_type_error: iK,
        required_error: pK,
        description: aK
      } = KK;
      if (wK && (iK || pK)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (wK) return {
        errorMap: wK,
        description: aK
      };
      return {
        errorMap: (wK, aK) => {
          var AK, XK;
          const {
            message: VK
          } = KK;
          return "invalid_enum_value" === wK.code ? {
            message: null !== VK && void 0 !== VK ? VK : aK.defaultError
          } : "undefined" === typeof aK.data ? {
            message: null !== (AK = null !== VK && void 0 !== VK ? VK : pK) && void 0 !== AK ? AK : aK.defaultError
          } : "invalid_type" !== wK.code ? {
            message: aK.defaultError
          } : {
            message: null !== (XK = null !== VK && void 0 !== VK ? VK : iK) && void 0 !== XK ? XK : aK.defaultError
          }
        },
        description: aK
      }
    }
    class oK {
      constructor(KK) {
        this.spa = this.safeParseAsync, this._def = KK, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(KK) {
        return sK(KK.data)
      }
      _getOrReturnCtx(KK, wK) {
        return wK || {
          common: KK.parent.common,
          data: KK.data,
          parsedType: sK(KK.data),
          schemaErrorMap: this._def.errorMap,
          path: KK.path,
          parent: KK.parent
        }
      }
      _processInputParams(KK) {
        return {
          status: new qK,
          ctx: {
            common: KK.parent.common,
            data: KK.data,
            parsedType: sK(KK.data),
            schemaErrorMap: this._def.errorMap,
            path: KK.path,
            parent: KK.parent
          }
        }
      }
      _parseSync(KK) {
        const wK = this._parse(KK);
        if (bK(wK)) throw new Error("Synchronous parse encountered promise.");
        return wK
      }
      _parseAsync(KK) {
        const wK = this._parse(KK);
        return Promise.resolve(wK)
      }
      parse(KK, wK) {
        const iK = this.safeParse(KK, wK);
        if (iK.success) return iK.data;
        throw iK.error
      }
      safeParse(KK, wK) {
        var iK;
        const pK = {
            common: {
              issues: [],
              async: null !== (iK = null === wK || void 0 === wK ? void 0 : wK.async) && void 0 !== iK && iK,
              contextualErrorMap: null === wK || void 0 === wK ? void 0 : wK.errorMap
            },
            path: (null === wK || void 0 === wK ? void 0 : wK.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: KK,
            parsedType: sK(KK)
          },
          aK = this._parseSync({
            data: KK,
            path: pK.path,
            parent: pK
          });
        return fK(pK, aK)
      }
      async parseAsync(KK, wK) {
        const iK = await this.safeParseAsync(KK, wK);
        if (iK.success) return iK.data;
        throw iK.error
      }
      async safeParseAsync(KK, wK) {
        const iK = {
            common: {
              issues: [],
              contextualErrorMap: null === wK || void 0 === wK ? void 0 : wK.errorMap,
              async: !0
            },
            path: (null === wK || void 0 === wK ? void 0 : wK.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: KK,
            parsedType: sK(KK)
          },
          pK = this._parse({
            data: KK,
            path: iK.path,
            parent: iK
          }),
          aK = await (bK(pK) ? pK : Promise.resolve(pK));
        return fK(iK, aK)
      }
      refine(KK, wK) {
        const iK = KK => "string" === typeof wK || "undefined" === typeof wK ? {
          message: wK
        } : "function" === typeof wK ? wK(KK) : wK;
        return this._refinement(((wK, pK) => {
          const aK = KK(wK),
            AK = () => pK.addIssue({
              code: jK.custom,
              ...iK(wK)
            });
          return "undefined" !== typeof Promise && aK instanceof Promise ? aK.then((KK => !!KK || (AK(), !1))) : !!aK || (AK(), !1)
        }))
      }
      refinement(KK, wK) {
        return this._refinement(((iK, pK) => !!KK(iK) || (pK.addIssue("function" === typeof wK ? wK(iK, pK) : wK), !1)))
      }
      _refinement(KK) {
        return new fw({
          schema: this,
          typeName: Ew.ZodEffects,
          effect: {
            type: "refinement",
            refinement: KK
          }
        })
      }
      superRefine(KK) {
        return this._refinement(KK)
      }
      optional() {
        return ew.create(this, this._def)
      }
      nullable() {
        return ow.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return tw.create(this, this._def)
      }
      promise() {
        return dw.create(this, this._def)
      }
      or(KK) {
        return uw.create([this, KK], this._def)
      }
      and(KK) {
        return Iw.create(this, KK, this._def)
      }
      transform(KK) {
        return new fw({
          ...eK(this._def),
          schema: this,
          typeName: Ew.ZodEffects,
          effect: {
            type: "transform",
            transform: KK
          }
        })
      }
      default (KK) {
        const wK = "function" === typeof KK ? KK : () => KK;
        return new Fw({
          ...eK(this._def),
          innerType: this,
          defaultValue: wK,
          typeName: Ew.ZodDefault
        })
      }
      brand() {
        return new zw({
          typeName: Ew.ZodBranded,
          type: this,
          ...eK(this._def)
        })
      } catch (KK) {
        const wK = "function" === typeof KK ? KK : () => KK;
        return new Zw({
          ...eK(this._def),
          innerType: this,
          catchValue: wK,
          typeName: Ew.ZodCatch
        })
      }
      describe(KK) {
        return new(0, this.constructor)({
          ...this._def,
          description: KK
        })
      }
      pipe(KK) {
        return Sw.create(this, KK)
      }
      readonly() {
        return mw.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const FK = /^c[^\s-]{8,}$/i,
      ZK = /^[0-9a-z]+$/,
      xK = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      yK = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      zK = /^[a-z0-9_-]{21}$/i,
      SK = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      mK = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let TK;
    const GK = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      EK = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      kK = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      lK = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      nK = new RegExp(`^${lK}$`);

    function BK(KK) {
      let wK = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return KK.precision ? wK = `${wK}\\.\\d{${KK.precision}}` : null == KK.precision && (wK = `${wK}(\\.\\d+)?`), wK
    }

    function Kw(KK) {
      let wK = `${lK}T${BK(KK)}`;
      const iK = [];
      return iK.push(KK.local ? "Z?" : "Z"), KK.offset && iK.push("([+-]\\d{2}:?\\d{2})"), wK = `${wK}(${iK.join("|")})`, new RegExp(`^${wK}$`)
    }

    function ww(KK, wK) {
      return !("v4" !== wK && wK || !GK.test(KK)) || !("v6" !== wK && wK || !EK.test(KK))
    }
    class iw extends oK {
      _parse(KK) {
        this._def.coerce && (KK.data = String(KK.data));
        if (this._getType(KK) !== vK.string) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.string,
            received: wK.parsedType
          }), gK
        }
        const wK = new qK;
        let iK;
        for (const aK of this._def.checks)
          if ("min" === aK.kind) KK.data.length < aK.value && (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
            code: jK.too_small,
            minimum: aK.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: aK.message
          }), wK.mD());
          else if ("max" === aK.kind) KK.data.length > aK.value && (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          code: jK.too_big,
          maximum: aK.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: aK.message
        }), wK.mD());
        else if ("length" === aK.kind) {
          const pK = KK.data.length > aK.value,
            AK = KK.data.length < aK.value;
          (pK || AK) && (iK = this._getOrReturnCtx(KK, iK), pK ? YK(iK, {
            code: jK.too_big,
            maximum: aK.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: aK.message
          }) : AK && YK(iK, {
            code: jK.too_small,
            minimum: aK.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: aK.message
          }), wK.mD())
        } else if ("email" === aK.kind) mK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "email",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("emoji" === aK.kind) TK || (TK = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), TK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "emoji",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("uuid" === aK.kind) yK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "uuid",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("nanoid" === aK.kind) zK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "nanoid",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("cuid" === aK.kind) FK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "cuid",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("cuid2" === aK.kind) ZK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "cuid2",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("ulid" === aK.kind) xK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "ulid",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD());
        else if ("url" === aK.kind) try {
          new URL(KK.data)
        } catch (pK) {
          iK = this._getOrReturnCtx(KK, iK), YK(iK, {
            validation: "url",
            code: jK.invalid_string,
            message: aK.message
          }), wK.mD()
        } else if ("regex" === aK.kind) {
          aK.regex.lastIndex = 0;
          aK.regex.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
            validation: "regex",
            code: jK.invalid_string,
            message: aK.message
          }), wK.mD())
        } else if ("trim" === aK.kind) KK.data = KK.data.trim();
        else if ("includes" === aK.kind) KK.data.includes(aK.value, aK.position) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          code: jK.invalid_string,
          validation: {
            includes: aK.value,
            position: aK.position
          },
          message: aK.message
        }), wK.mD());
        else if ("toLowerCase" === aK.kind) KK.data = KK.data.toLowerCase();
        else if ("toUpperCase" === aK.kind) KK.data = KK.data.toUpperCase();
        else if ("startsWith" === aK.kind) KK.data.startsWith(aK.value) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          code: jK.invalid_string,
          validation: {
            startsWith: aK.value
          },
          message: aK.message
        }), wK.mD());
        else if ("endsWith" === aK.kind) KK.data.endsWith(aK.value) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          code: jK.invalid_string,
          validation: {
            endsWith: aK.value
          },
          message: aK.message
        }), wK.mD());
        else if ("datetime" === aK.kind) {
          Kw(aK).test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
            code: jK.invalid_string,
            validation: "datetime",
            message: aK.message
          }), wK.mD())
        } else if ("date" === aK.kind) {
          nK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
            code: jK.invalid_string,
            validation: "date",
            message: aK.message
          }), wK.mD())
        } else if ("time" === aK.kind) {
          new RegExp(`^${BK(aK)}$`).test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
            code: jK.invalid_string,
            validation: "time",
            message: aK.message
          }), wK.mD())
        } else "duration" === aK.kind ? SK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "duration",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD()) : "ip" === aK.kind ? ww(KK.data, aK.version) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "ip",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD()) : "base64" === aK.kind ? kK.test(KK.data) || (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          validation: "base64",
          code: jK.invalid_string,
          message: aK.message
        }), wK.mD()) : rK.assertNever(aK);
        return {
          status: wK.value,
          value: KK.data
        }
      }
      _regex(KK, wK, iK) {
        return this.refinement((wK => KK.test(wK)), {
          validation: wK,
          code: jK.invalid_string,
          ...JK.errToObj(iK)
        })
      }
      _addCheck(KK) {
        return new iw({
          ...this._def,
          checks: [...this._def.checks, KK]
        })
      }
      email(KK) {
        return this._addCheck({
          kind: "email",
          ...JK.errToObj(KK)
        })
      }
      url(KK) {
        return this._addCheck({
          kind: "url",
          ...JK.errToObj(KK)
        })
      }
      emoji(KK) {
        return this._addCheck({
          kind: "emoji",
          ...JK.errToObj(KK)
        })
      }
      uuid(KK) {
        return this._addCheck({
          kind: "uuid",
          ...JK.errToObj(KK)
        })
      }
      nanoid(KK) {
        return this._addCheck({
          kind: "nanoid",
          ...JK.errToObj(KK)
        })
      }
      cuid(KK) {
        return this._addCheck({
          kind: "cuid",
          ...JK.errToObj(KK)
        })
      }
      cuid2(KK) {
        return this._addCheck({
          kind: "cuid2",
          ...JK.errToObj(KK)
        })
      }
      ulid(KK) {
        return this._addCheck({
          kind: "ulid",
          ...JK.errToObj(KK)
        })
      }
      base64(KK) {
        return this._addCheck({
          kind: "base64",
          ...JK.errToObj(KK)
        })
      }
      ip(KK) {
        return this._addCheck({
          kind: "ip",
          ...JK.errToObj(KK)
        })
      }
      datetime(KK) {
        var wK, iK;
        return "string" === typeof KK ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: KK
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === KK || void 0 === KK ? void 0 : KK.precision) ? null : null === KK || void 0 === KK ? void 0 : KK.precision,
          offset: null !== (wK = null === KK || void 0 === KK ? void 0 : KK.offset) && void 0 !== wK && wK,
          local: null !== (iK = null === KK || void 0 === KK ? void 0 : KK.local) && void 0 !== iK && iK,
          ...JK.errToObj(null === KK || void 0 === KK ? void 0 : KK.message)
        })
      }
      date(KK) {
        return this._addCheck({
          kind: "date",
          message: KK
        })
      }
      time(KK) {
        return "string" === typeof KK ? this._addCheck({
          kind: "time",
          precision: null,
          message: KK
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === KK || void 0 === KK ? void 0 : KK.precision) ? null : null === KK || void 0 === KK ? void 0 : KK.precision,
          ...JK.errToObj(null === KK || void 0 === KK ? void 0 : KK.message)
        })
      }
      duration(KK) {
        return this._addCheck({
          kind: "duration",
          ...JK.errToObj(KK)
        })
      }
      regex(KK, wK) {
        return this._addCheck({
          kind: "regex",
          regex: KK,
          ...JK.errToObj(wK)
        })
      }
      includes(KK, wK) {
        return this._addCheck({
          kind: "includes",
          value: KK,
          position: null === wK || void 0 === wK ? void 0 : wK.position,
          ...JK.errToObj(null === wK || void 0 === wK ? void 0 : wK.message)
        })
      }
      startsWith(KK, wK) {
        return this._addCheck({
          kind: "startsWith",
          value: KK,
          ...JK.errToObj(wK)
        })
      }
      endsWith(KK, wK) {
        return this._addCheck({
          kind: "endsWith",
          value: KK,
          ...JK.errToObj(wK)
        })
      }
      min(KK, wK) {
        return this._addCheck({
          kind: "min",
          value: KK,
          ...JK.errToObj(wK)
        })
      }
      max(KK, wK) {
        return this._addCheck({
          kind: "max",
          value: KK,
          ...JK.errToObj(wK)
        })
      }
      length(KK, wK) {
        return this._addCheck({
          kind: "length",
          value: KK,
          ...JK.errToObj(wK)
        })
      }
      nonempty(KK) {
        return this.min(1, JK.errToObj(KK))
      }
      trim() {
        return new iw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new iw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new iw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((KK => "datetime" === KK.kind))
      }
      get isDate() {
        return !!this._def.checks.find((KK => "date" === KK.kind))
      }
      get isTime() {
        return !!this._def.checks.find((KK => "time" === KK.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((KK => "duration" === KK.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((KK => "email" === KK.kind))
      }
      get isURL() {
        return !!this._def.checks.find((KK => "url" === KK.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((KK => "emoji" === KK.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((KK => "uuid" === KK.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((KK => "nanoid" === KK.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((KK => "cuid" === KK.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((KK => "cuid2" === KK.kind))
      }
      get isULID() {
        return !!this._def.checks.find((KK => "ulid" === KK.kind))
      }
      get isIP() {
        return !!this._def.checks.find((KK => "ip" === KK.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((KK => "base64" === KK.kind))
      }
      get minLength() {
        let KK = null;
        for (const wK of this._def.checks) "min" === wK.kind && (null === KK || wK.value > KK) && (KK = wK.value);
        return KK
      }
      get maxLength() {
        let KK = null;
        for (const wK of this._def.checks) "max" === wK.kind && (null === KK || wK.value < KK) && (KK = wK.value);
        return KK
      }
    }

    function pw(KK, wK) {
      const iK = (KK.toString().split(".")[1] || "").length,
        pK = (wK.toString().split(".")[1] || "").length,
        aK = iK > pK ? iK : pK;
      return parseInt(KK.toFixed(aK).replace(".", "")) % parseInt(wK.toFixed(aK).replace(".", "")) / Math.pow(10, aK)
    }
    iw.create = KK => {
      var wK;
      return new iw({
        checks: [],
        typeName: Ew.ZodString,
        coerce: null !== (wK = null === KK || void 0 === KK ? void 0 : KK.coerce) && void 0 !== wK && wK,
        ...eK(KK)
      })
    };
    class aw extends oK {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(KK) {
        this._def.coerce && (KK.data = Number(KK.data));
        if (this._getType(KK) !== vK.number) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.number,
            received: wK.parsedType
          }), gK
        }
        let wK;
        const iK = new qK;
        for (const pK of this._def.checks)
          if ("int" === pK.kind) rK.isInteger(KK.data) || (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
            code: jK.invalid_type,
            expected: "integer",
            received: "float",
            message: pK.message
          }), iK.mD());
          else if ("min" === pK.kind) {
          (pK.inclusive ? KK.data < pK.value : KK.data <= pK.value) && (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
            code: jK.too_small,
            minimum: pK.value,
            type: "number",
            inclusive: pK.inclusive,
            exact: !1,
            message: pK.message
          }), iK.mD())
        } else if ("max" === pK.kind) {
          (pK.inclusive ? KK.data > pK.value : KK.data >= pK.value) && (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
            code: jK.too_big,
            maximum: pK.value,
            type: "number",
            inclusive: pK.inclusive,
            exact: !1,
            message: pK.message
          }), iK.mD())
        } else "multipleOf" === pK.kind ? 0 !== pw(KK.data, pK.value) && (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
          code: jK.not_multiple_of,
          multipleOf: pK.value,
          message: pK.message
        }), iK.mD()) : "finite" === pK.kind ? Number.isFinite(KK.data) || (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
          code: jK.not_finite,
          message: pK.message
        }), iK.mD()) : rK.assertNever(pK);
        return {
          status: iK.value,
          value: KK.data
        }
      }
      gte(KK, wK) {
        return this.setLimit("min", KK, !0, JK.toString(wK))
      }
      gt(KK, wK) {
        return this.setLimit("min", KK, !1, JK.toString(wK))
      }
      lte(KK, wK) {
        return this.setLimit("max", KK, !0, JK.toString(wK))
      }
      lt(KK, wK) {
        return this.setLimit("max", KK, !1, JK.toString(wK))
      }
      setLimit(KK, wK, iK, pK) {
        return new aw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: KK,
            value: wK,
            inclusive: iK,
            message: JK.toString(pK)
          }]
        })
      }
      _addCheck(KK) {
        return new aw({
          ...this._def,
          checks: [...this._def.checks, KK]
        })
      }
      int(KK) {
        return this._addCheck({
          kind: "int",
          message: JK.toString(KK)
        })
      }
      positive(KK) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: JK.toString(KK)
        })
      }
      negative(KK) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: JK.toString(KK)
        })
      }
      nonpositive(KK) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: JK.toString(KK)
        })
      }
      nonnegative(KK) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: JK.toString(KK)
        })
      }
      multipleOf(KK, wK) {
        return this._addCheck({
          kind: "multipleOf",
          value: KK,
          message: JK.toString(wK)
        })
      }
      finite(KK) {
        return this._addCheck({
          kind: "finite",
          message: JK.toString(KK)
        })
      }
      safe(KK) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: JK.toString(KK)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: JK.toString(KK)
        })
      }
      get minValue() {
        let KK = null;
        for (const wK of this._def.checks) "min" === wK.kind && (null === KK || wK.value > KK) && (KK = wK.value);
        return KK
      }
      get maxValue() {
        let KK = null;
        for (const wK of this._def.checks) "max" === wK.kind && (null === KK || wK.value < KK) && (KK = wK.value);
        return KK
      }
      get isInt() {
        return !!this._def.checks.find((KK => "int" === KK.kind || "multipleOf" === KK.kind && rK.isInteger(KK.value)))
      }
      get isFinite() {
        let KK = null,
          wK = null;
        for (const iK of this._def.checks) {
          if ("finite" === iK.kind || "int" === iK.kind || "multipleOf" === iK.kind) return !0;
          "min" === iK.kind ? (null === wK || iK.value > wK) && (wK = iK.value) : "max" === iK.kind && (null === KK || iK.value < KK) && (KK = iK.value)
        }
        return Number.isFinite(wK) && Number.isFinite(KK)
      }
    }
    aw.create = KK => new aw({
      checks: [],
      typeName: Ew.ZodNumber,
      coerce: (null === KK || void 0 === KK ? void 0 : KK.coerce) || !1,
      ...eK(KK)
    });
    class Aw extends oK {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(KK) {
        this._def.coerce && (KK.data = BigInt(KK.data));
        if (this._getType(KK) !== vK.bigint) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.bigint,
            received: wK.parsedType
          }), gK
        }
        let wK;
        const iK = new qK;
        for (const pK of this._def.checks)
          if ("min" === pK.kind) {
            (pK.inclusive ? KK.data < pK.value : KK.data <= pK.value) && (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
              code: jK.too_small,
              type: "bigint",
              minimum: pK.value,
              inclusive: pK.inclusive,
              message: pK.message
            }), iK.mD())
          } else if ("max" === pK.kind) {
          (pK.inclusive ? KK.data > pK.value : KK.data >= pK.value) && (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
            code: jK.too_big,
            type: "bigint",
            maximum: pK.value,
            inclusive: pK.inclusive,
            message: pK.message
          }), iK.mD())
        } else "multipleOf" === pK.kind ? KK.data % pK.value !== BigInt(0) && (wK = this._getOrReturnCtx(KK, wK), YK(wK, {
          code: jK.not_multiple_of,
          multipleOf: pK.value,
          message: pK.message
        }), iK.mD()) : rK.assertNever(pK);
        return {
          status: iK.value,
          value: KK.data
        }
      }
      gte(KK, wK) {
        return this.setLimit("min", KK, !0, JK.toString(wK))
      }
      gt(KK, wK) {
        return this.setLimit("min", KK, !1, JK.toString(wK))
      }
      lte(KK, wK) {
        return this.setLimit("max", KK, !0, JK.toString(wK))
      }
      lt(KK, wK) {
        return this.setLimit("max", KK, !1, JK.toString(wK))
      }
      setLimit(KK, wK, iK, pK) {
        return new Aw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: KK,
            value: wK,
            inclusive: iK,
            message: JK.toString(pK)
          }]
        })
      }
      _addCheck(KK) {
        return new Aw({
          ...this._def,
          checks: [...this._def.checks, KK]
        })
      }
      positive(KK) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: JK.toString(KK)
        })
      }
      negative(KK) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: JK.toString(KK)
        })
      }
      nonpositive(KK) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: JK.toString(KK)
        })
      }
      nonnegative(KK) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: JK.toString(KK)
        })
      }
      multipleOf(KK, wK) {
        return this._addCheck({
          kind: "multipleOf",
          value: KK,
          message: JK.toString(wK)
        })
      }
      get minValue() {
        let KK = null;
        for (const wK of this._def.checks) "min" === wK.kind && (null === KK || wK.value > KK) && (KK = wK.value);
        return KK
      }
      get maxValue() {
        let KK = null;
        for (const wK of this._def.checks) "max" === wK.kind && (null === KK || wK.value < KK) && (KK = wK.value);
        return KK
      }
    }
    Aw.create = KK => {
      var wK;
      return new Aw({
        checks: [],
        typeName: Ew.ZodBigInt,
        coerce: null !== (wK = null === KK || void 0 === KK ? void 0 : KK.coerce) && void 0 !== wK && wK,
        ...eK(KK)
      })
    };
    class Xw extends oK {
      _parse(KK) {
        this._def.coerce && (KK.data = Boolean(KK.data));
        if (this._getType(KK) !== vK.boolean) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.boolean,
            received: wK.parsedType
          }), gK
        }
        return LK(KK.data)
      }
    }
    Xw.create = KK => new Xw({
      typeName: Ew.ZodBoolean,
      coerce: (null === KK || void 0 === KK ? void 0 : KK.coerce) || !1,
      ...eK(KK)
    });
    class Vw extends oK {
      _parse(KK) {
        this._def.coerce && (KK.data = new Date(KK.data));
        if (this._getType(KK) !== vK.date) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.date,
            received: wK.parsedType
          }), gK
        }
        if (isNaN(KK.data.getTime())) {
          return YK(this._getOrReturnCtx(KK), {
            code: jK.invalid_date
          }), gK
        }
        const wK = new qK;
        let iK;
        for (const pK of this._def.checks) "min" === pK.kind ? KK.data.getTime() < pK.value && (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          code: jK.too_small,
          message: pK.message,
          inclusive: !0,
          exact: !1,
          minimum: pK.value,
          type: "date"
        }), wK.mD()) : "max" === pK.kind ? KK.data.getTime() > pK.value && (iK = this._getOrReturnCtx(KK, iK), YK(iK, {
          code: jK.too_big,
          message: pK.message,
          inclusive: !0,
          exact: !1,
          maximum: pK.value,
          type: "date"
        }), wK.mD()) : rK.assertNever(pK);
        return {
          status: wK.value,
          value: new Date(KK.data.getTime())
        }
      }
      _addCheck(KK) {
        return new Vw({
          ...this._def,
          checks: [...this._def.checks, KK]
        })
      }
      min(KK, wK) {
        return this._addCheck({
          kind: "min",
          value: KK.getTime(),
          message: JK.toString(wK)
        })
      }
      max(KK, wK) {
        return this._addCheck({
          kind: "max",
          value: KK.getTime(),
          message: JK.toString(wK)
        })
      }
      get minDate() {
        let KK = null;
        for (const wK of this._def.checks) "min" === wK.kind && (null === KK || wK.value > KK) && (KK = wK.value);
        return null != KK ? new Date(KK) : null
      }
      get maxDate() {
        let KK = null;
        for (const wK of this._def.checks) "max" === wK.kind && (null === KK || wK.value < KK) && (KK = wK.value);
        return null != KK ? new Date(KK) : null
      }
    }
    Vw.create = KK => new Vw({
      checks: [],
      coerce: (null === KK || void 0 === KK ? void 0 : KK.coerce) || !1,
      typeName: Ew.ZodDate,
      ...eK(KK)
    });
    class rw extends oK {
      _parse(KK) {
        if (this._getType(KK) !== vK.symbol) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.symbol,
            received: wK.parsedType
          }), gK
        }
        return LK(KK.data)
      }
    }
    rw.create = KK => new rw({
      typeName: Ew.ZodSymbol,
      ...eK(KK)
    });
    class Qw extends oK {
      _parse(KK) {
        if (this._getType(KK) !== vK.undefined) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.undefined,
            received: wK.parsedType
          }), gK
        }
        return LK(KK.data)
      }
    }
    Qw.create = KK => new Qw({
      typeName: Ew.ZodUndefined,
      ...eK(KK)
    });
    class Ww extends oK {
      _parse(KK) {
        if (this._getType(KK) !== vK.null) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.null,
            received: wK.parsedType
          }), gK
        }
        return LK(KK.data)
      }
    }
    Ww.create = KK => new Ww({
      typeName: Ew.ZodNull,
      ...eK(KK)
    });
    class Uw extends oK {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(KK) {
        return LK(KK.data)
      }
    }
    Uw.create = KK => new Uw({
      typeName: Ew.ZodAny,
      ...eK(KK)
    });
    class vw extends oK {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(KK) {
        return LK(KK.data)
      }
    }
    vw.create = KK => new vw({
      typeName: Ew.ZodUnknown,
      ...eK(KK)
    });
    class sw extends oK {
      _parse(KK) {
        const wK = this._getOrReturnCtx(KK);
        return YK(wK, {
          code: jK.invalid_type,
          expected: vK.never,
          received: wK.parsedType
        }), gK
      }
    }
    sw.create = KK => new sw({
      typeName: Ew.ZodNever,
      ...eK(KK)
    });
    class jw extends oK {
      _parse(KK) {
        if (this._getType(KK) !== vK.undefined) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.void,
            received: wK.parsedType
          }), gK
        }
        return LK(KK.data)
      }
    }
    jw.create = KK => new jw({
      typeName: Ew.ZodVoid,
      ...eK(KK)
    });
    class tw extends oK {
      _parse(KK) {
        const {
          ctx: wK,
          status: iK
        } = this._processInputParams(KK), pK = this._def;
        if (wK.parsedType !== vK.array) return YK(wK, {
          code: jK.invalid_type,
          expected: vK.array,
          received: wK.parsedType
        }), gK;
        if (null !== pK.exactLength) {
          const KK = wK.data.length > pK.exactLength.value,
            aK = wK.data.length < pK.exactLength.value;
          (KK || aK) && (YK(wK, {
            code: KK ? jK.too_big : jK.too_small,
            minimum: aK ? pK.exactLength.value : void 0,
            maximum: KK ? pK.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: pK.exactLength.message
          }), iK.mD())
        }
        if (null !== pK.minLength && wK.data.length < pK.minLength.value && (YK(wK, {
            code: jK.too_small,
            minimum: pK.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: pK.minLength.message
          }), iK.mD()), null !== pK.maxLength && wK.data.length > pK.maxLength.value && (YK(wK, {
            code: jK.too_big,
            maximum: pK.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: pK.maxLength.message
          }), iK.mD()), wK.common.async) return Promise.all([...wK.data].map(((KK, iK) => pK.type._parseAsync(new dK(wK, KK, wK.path, iK))))).then((KK => qK.mergeArray(iK, KK)));
        const aK = [...wK.data].map(((KK, iK) => pK.type._parseSync(new dK(wK, KK, wK.path, iK))));
        return qK.mergeArray(iK, aK)
      }
      get element() {
        return this._def.type
      }
      min(KK, wK) {
        return new tw({
          ...this._def,
          minLength: {
            value: KK,
            message: JK.toString(wK)
          }
        })
      }
      max(KK, wK) {
        return new tw({
          ...this._def,
          maxLength: {
            value: KK,
            message: JK.toString(wK)
          }
        })
      }
      length(KK, wK) {
        return new tw({
          ...this._def,
          exactLength: {
            value: KK,
            message: JK.toString(wK)
          }
        })
      }
      nonempty(KK) {
        return this.min(1, KK)
      }
    }

    function Rw(KK) {
      if (KK instanceof Pw) {
        const wK = {};
        for (const iK in KK.shape) {
          const pK = KK.shape[iK];
          wK[iK] = ew.create(Rw(pK))
        }
        return new Pw({
          ...KK._def,
          shape: () => wK
        })
      }
      return KK instanceof tw ? new tw({
        ...KK._def,
        type: Rw(KK.element)
      }) : KK instanceof ew ? ew.create(Rw(KK.unwrap())) : KK instanceof ow ? ow.create(Rw(KK.unwrap())) : KK instanceof Lw ? Lw.create(KK.items.map((KK => Rw(KK)))) : KK
    }
    tw.create = (KK, wK) => new tw({
      type: KK,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Ew.ZodArray,
      ...eK(wK)
    });
    class Pw extends oK {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const KK = this._def.shape(),
          wK = rK.objectKeys(KK);
        return this._cached = {
          shape: KK,
          keys: wK
        }
      }
      _parse(KK) {
        if (this._getType(KK) !== vK.object) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.object,
            received: wK.parsedType
          }), gK
        }
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK), {
          shape: pK,
          keys: aK
        } = this._getCached(), AK = [];
        if (!(this._def.catchall instanceof sw && "strip" === this._def.unknownKeys))
          for (const VK in iK.data) aK.includes(VK) || AK.push(VK);
        const XK = [];
        for (const VK of aK) {
          const KK = pK[VK],
            wK = iK.data[VK];
          XK.push({
            key: {
              status: "valid",
              value: VK
            },
            value: KK._parse(new dK(iK, wK, iK.path, VK)),
            alwaysSet: VK in iK.data
          })
        }
        if (this._def.catchall instanceof sw) {
          const KK = this._def.unknownKeys;
          if ("passthrough" === KK)
            for (const wK of AK) XK.push({
              key: {
                status: "valid",
                value: wK
              },
              value: {
                status: "valid",
                value: iK.data[wK]
              }
            });
          else if ("strict" === KK) AK.length > 0 && (YK(iK, {
            code: jK.unrecognized_keys,
            keys: AK
          }), wK.mD());
          else if ("strip" !== KK) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const KK = this._def.catchall;
          for (const wK of AK) {
            const pK = iK.data[wK];
            XK.push({
              key: {
                status: "valid",
                value: wK
              },
              value: KK._parse(new dK(iK, pK, iK.path, wK)),
              alwaysSet: wK in iK.data
            })
          }
        }
        return iK.common.async ? Promise.resolve().then((async () => {
          const KK = [];
          for (const wK of XK) {
            const iK = await wK.key,
              pK = await wK.value;
            KK.push({
              key: iK,
              value: pK,
              alwaysSet: wK.alwaysSet
            })
          }
          return KK
        })).then((KK => qK.mergeObjectSync(wK, KK))) : qK.mergeObjectSync(wK, XK)
      }
      get shape() {
        return this._def.shape()
      }
      strict(KK) {
        return JK.errToObj, new Pw({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== KK ? {
            errorMap: (wK, iK) => {
              var pK, aK, AK, XK;
              const VK = null !== (AK = null === (aK = (pK = this._def).errorMap) || void 0 === aK ? void 0 : aK.call(pK, wK, iK).message) && void 0 !== AK ? AK : iK.defaultError;
              return "unrecognized_keys" === wK.code ? {
                message: null !== (XK = JK.errToObj(KK).message) && void 0 !== XK ? XK : VK
              } : {
                message: VK
              }
            }
          } : {}
        })
      }
      strip() {
        return new Pw({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Pw({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(KK) {
        return new Pw({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...KK
          })
        })
      }
      merge(KK) {
        return new Pw({
          unknownKeys: KK._def.unknownKeys,
          catchall: KK._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...KK._def.shape()
          }),
          typeName: Ew.ZodObject
        })
      }
      setKey(KK, wK) {
        return this.augment({
          [KK]: wK
        })
      }
      catchall(KK) {
        return new Pw({
          ...this._def,
          catchall: KK
        })
      }
      Lj(KK) {
        const wK = {};
        return rK.objectKeys(KK).forEach((iK => {
          KK[iK] && this.shape[iK] && (wK[iK] = this.shape[iK])
        })), new Pw({
          ...this._def,
          shape: () => wK
        })
      }
      omit(KK) {
        const wK = {};
        return rK.objectKeys(this.shape).forEach((iK => {
          KK[iK] || (wK[iK] = this.shape[iK])
        })), new Pw({
          ...this._def,
          shape: () => wK
        })
      }
      deepPartial() {
        return Rw(this)
      }
      partial(KK) {
        const wK = {};
        return rK.objectKeys(this.shape).forEach((iK => {
          const pK = this.shape[iK];
          KK && !KK[iK] ? wK[iK] = pK : wK[iK] = pK.optional()
        })), new Pw({
          ...this._def,
          shape: () => wK
        })
      }
      required(KK) {
        const wK = {};
        return rK.objectKeys(this.shape).forEach((iK => {
          if (KK && !KK[iK]) wK[iK] = this.shape[iK];
          else {
            let KK = this.shape[iK];
            for (; KK instanceof ew;) KK = KK._def.innerType;
            wK[iK] = KK
          }
        })), new Pw({
          ...this._def,
          shape: () => wK
        })
      }
      keyof() {
        return Jw(rK.objectKeys(this.shape))
      }
    }
    Pw.create = (KK, wK) => new Pw({
      shape: () => KK,
      unknownKeys: "strip",
      catchall: sw.create(),
      typeName: Ew.ZodObject,
      ...eK(wK)
    }), Pw.strictCreate = (KK, wK) => new Pw({
      shape: () => KK,
      unknownKeys: "strict",
      catchall: sw.create(),
      typeName: Ew.ZodObject,
      ...eK(wK)
    }), Pw.lazycreate = (KK, wK) => new Pw({
      shape: KK,
      unknownKeys: "strip",
      catchall: sw.create(),
      typeName: Ew.ZodObject,
      ...eK(wK)
    });
    class uw extends oK {
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK), iK = this._def.options;
        if (wK.common.async) return Promise.all(iK.map((async KK => {
          const iK = {
            ...wK,
            common: {
              ...wK.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await KK._parseAsync({
              data: wK.data,
              path: wK.path,
              parent: iK
            }),
            ctx: iK
          }
        }))).then((function(KK) {
          for (const wK of KK)
            if ("valid" === wK.result.status) return wK.result;
          for (const pK of KK)
            if ("mD" === pK.result.status) return wK.common.issues.push(...pK.ctx.common.issues), pK.result;
          const iK = KK.map((KK => new tK(KK.ctx.common.issues)));
          return YK(wK, {
            code: jK.invalid_union,
            unionErrors: iK
          }), gK
        }));
        {
          let KK;
          const pK = [];
          for (const AK of iK) {
            const iK = {
                ...wK,
                common: {
                  ...wK.common,
                  issues: []
                },
                parent: null
              },
              aK = AK._parseSync({
                data: wK.data,
                path: wK.path,
                parent: iK
              });
            if ("valid" === aK.status) return aK;
            "mD" !== aK.status || KK || (KK = {
              result: aK,
              ctx: iK
            }), iK.common.issues.length && pK.push(iK.common.issues)
          }
          if (KK) return wK.common.issues.push(...KK.ctx.common.issues), KK.result;
          const aK = pK.map((KK => new tK(KK)));
          return YK(wK, {
            code: jK.invalid_union,
            unionErrors: aK
          }), gK
        }
      }
      get options() {
        return this._def.options
      }
    }
    uw.create = (KK, wK) => new uw({
      options: KK,
      typeName: Ew.ZodUnion,
      ...eK(wK)
    });
    const Yw = KK => KK instanceof Cw ? Yw(KK.schema) : KK instanceof fw ? Yw(KK.innerType()) : KK instanceof Dw ? [KK.value] : KK instanceof Mw ? KK.options : KK instanceof Ow ? rK.objectValues(KK.enum) : KK instanceof Fw ? Yw(KK._def.innerType) : KK instanceof Qw ? [void 0] : KK instanceof Ww ? [null] : KK instanceof ew ? [void 0, ...Yw(KK.unwrap())] : KK instanceof ow ? [null, ...Yw(KK.unwrap())] : KK instanceof zw || KK instanceof mw ? Yw(KK.unwrap()) : KK instanceof Zw ? Yw(KK._def.innerType) : [];
    class qw extends oK {
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK);
        if (wK.parsedType !== vK.object) return YK(wK, {
          code: jK.invalid_type,
          expected: vK.object,
          received: wK.parsedType
        }), gK;
        const iK = this.discriminator,
          pK = wK.data[iK],
          aK = this.optionsMap.get(pK);
        return aK ? wK.common.async ? aK._parseAsync({
          data: wK.data,
          path: wK.path,
          parent: wK
        }) : aK._parseSync({
          data: wK.data,
          path: wK.path,
          parent: wK
        }) : (YK(wK, {
          code: jK.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [iK]
        }), gK)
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
      static create(KK, wK, iK) {
        const pK = new Map;
        for (const aK of wK) {
          const wK = Yw(aK.shape[KK]);
          if (!wK.length) throw new Error(`A discriminator value for key \`${KK}\` could not be extracted from all schema options`);
          for (const iK of wK) {
            if (pK.has(iK)) throw new Error(`Discriminator property ${String(KK)} has duplicate value ${String(iK)}`);
            pK.set(iK, aK)
          }
        }
        return new qw({
          typeName: Ew.ZodDiscriminatedUnion,
          discriminator: KK,
          options: wK,
          optionsMap: pK,
          ...eK(iK)
        })
      }
    }

    function gw(KK, wK) {
      const iK = sK(KK),
        pK = sK(wK);
      if (KK === wK) return {
        valid: !0,
        data: KK
      };
      if (iK === vK.object && pK === vK.object) {
        const iK = rK.objectKeys(wK),
          pK = rK.objectKeys(KK).filter((KK => -1 !== iK.indexOf(KK))),
          aK = {
            ...KK,
            ...wK
          };
        for (const AK of pK) {
          const iK = gw(KK[AK], wK[AK]);
          if (!iK.valid) return {
            valid: !1
          };
          aK[AK] = iK.data
        }
        return {
          valid: !0,
          data: aK
        }
      }
      if (iK === vK.array && pK === vK.array) {
        if (KK.length !== wK.length) return {
          valid: !1
        };
        const iK = [];
        for (let pK = 0; pK < KK.length; pK++) {
          const aK = gw(KK[pK], wK[pK]);
          if (!aK.valid) return {
            valid: !1
          };
          iK.push(aK.data)
        }
        return {
          valid: !0,
          data: iK
        }
      }
      return iK === vK.date && pK === vK.date && +KK === +wK ? {
        valid: !0,
        data: KK
      } : {
        valid: !1
      }
    }
    class Iw extends oK {
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK), pK = (KK, pK) => {
          if (HK(KK) || HK(pK)) return gK;
          const aK = gw(KK.value, pK.value);
          return aK.valid ? ((hK(KK) || hK(pK)) && wK.mD(), {
            status: wK.value,
            value: aK.data
          }) : (YK(iK, {
            code: jK.invalid_intersection_types
          }), gK)
        };
        return iK.common.async ? Promise.all([this._def.left._parseAsync({
          data: iK.data,
          path: iK.path,
          parent: iK
        }), this._def.right._parseAsync({
          data: iK.data,
          path: iK.path,
          parent: iK
        })]).then((KK => {
          let [wK, iK] = KK;
          return pK(wK, iK)
        })) : pK(this._def.left._parseSync({
          data: iK.data,
          path: iK.path,
          parent: iK
        }), this._def.right._parseSync({
          data: iK.data,
          path: iK.path,
          parent: iK
        }))
      }
    }
    Iw.create = (KK, wK, iK) => new Iw({
      left: KK,
      right: wK,
      typeName: Ew.ZodIntersection,
      ...eK(iK)
    });
    class Lw extends oK {
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK);
        if (iK.parsedType !== vK.array) return YK(iK, {
          code: jK.invalid_type,
          expected: vK.array,
          received: iK.parsedType
        }), gK;
        if (iK.data.length < this._def.items.length) return YK(iK, {
          code: jK.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), gK;
        !this._def.rest && iK.data.length > this._def.items.length && (YK(iK, {
          code: jK.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), wK.mD());
        const pK = [...iK.data].map(((KK, wK) => {
          const pK = this._def.items[wK] || this._def.rest;
          return pK ? pK._parse(new dK(iK, KK, iK.path, wK)) : null
        })).filter((KK => !!KK));
        return iK.common.async ? Promise.all(pK).then((KK => qK.mergeArray(wK, KK))) : qK.mergeArray(wK, pK)
      }
      get items() {
        return this._def.items
      }
      rest(KK) {
        return new Lw({
          ...this._def,
          rest: KK
        })
      }
    }
    Lw.create = (KK, wK) => {
      if (!Array.isArray(KK)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Lw({
        items: KK,
        typeName: Ew.ZodTuple,
        rest: null,
        ...eK(wK)
      })
    };
    class Hw extends oK {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK);
        if (iK.parsedType !== vK.object) return YK(iK, {
          code: jK.invalid_type,
          expected: vK.object,
          received: iK.parsedType
        }), gK;
        const pK = [],
          aK = this._def.keyType,
          AK = this._def.valueType;
        for (const XK in iK.data) pK.push({
          key: aK._parse(new dK(iK, XK, iK.path, XK)),
          value: AK._parse(new dK(iK, iK.data[XK], iK.path, XK)),
          alwaysSet: XK in iK.data
        });
        return iK.common.async ? qK.mergeObjectAsync(wK, pK) : qK.mergeObjectSync(wK, pK)
      }
      get element() {
        return this._def.valueType
      }
      static create(KK, wK, iK) {
        return new Hw(wK instanceof oK ? {
          keyType: KK,
          valueType: wK,
          typeName: Ew.ZodRecord,
          ...eK(iK)
        } : {
          keyType: iw.create(),
          valueType: KK,
          typeName: Ew.ZodRecord,
          ...eK(wK)
        })
      }
    }
    class hw extends oK {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK);
        if (iK.parsedType !== vK.map) return YK(iK, {
          code: jK.invalid_type,
          expected: vK.map,
          received: iK.parsedType
        }), gK;
        const pK = this._def.keyType,
          aK = this._def.valueType,
          AK = [...iK.data.entries()].map(((KK, wK) => {
            let [AK, XK] = KK;
            return {
              key: pK._parse(new dK(iK, AK, iK.path, [wK, "key"])),
              value: aK._parse(new dK(iK, XK, iK.path, [wK, "value"]))
            }
          }));
        if (iK.common.async) {
          const KK = new Map;
          return Promise.resolve().then((async () => {
            for (const iK of AK) {
              const pK = await iK.key,
                aK = await iK.value;
              if ("aborted" === pK.status || "aborted" === aK.status) return gK;
              "mD" !== pK.status && "mD" !== aK.status || wK.mD(), KK.set(pK.value, aK.value)
            }
            return {
              status: wK.value,
              value: KK
            }
          }))
        } {
          const KK = new Map;
          for (const iK of AK) {
            const pK = iK.key,
              aK = iK.value;
            if ("aborted" === pK.status || "aborted" === aK.status) return gK;
            "mD" !== pK.status && "mD" !== aK.status || wK.mD(), KK.set(pK.value, aK.value)
          }
          return {
            status: wK.value,
            value: KK
          }
        }
      }
    }
    hw.create = (KK, wK, iK) => new hw({
      valueType: wK,
      keyType: KK,
      typeName: Ew.ZodMap,
      ...eK(iK)
    });
    class Nw extends oK {
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK);
        if (iK.parsedType !== vK.set) return YK(iK, {
          code: jK.invalid_type,
          expected: vK.set,
          received: iK.parsedType
        }), gK;
        const pK = this._def;
        null !== pK.minSize && iK.data.size < pK.minSize.value && (YK(iK, {
          code: jK.too_small,
          minimum: pK.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: pK.minSize.message
        }), wK.mD()), null !== pK.maxSize && iK.data.size > pK.maxSize.value && (YK(iK, {
          code: jK.too_big,
          maximum: pK.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: pK.maxSize.message
        }), wK.mD());
        const aK = this._def.valueType;

        function AK(KK) {
          const iK = new Set;
          for (const pK of KK) {
            if ("aborted" === pK.status) return gK;
            "mD" === pK.status && wK.mD(), iK.add(pK.value)
          }
          return {
            status: wK.value,
            value: iK
          }
        }
        const XK = [...iK.data.values()].map(((KK, wK) => aK._parse(new dK(iK, KK, iK.path, wK))));
        return iK.common.async ? Promise.all(XK).then((KK => AK(KK))) : AK(XK)
      }
      min(KK, wK) {
        return new Nw({
          ...this._def,
          minSize: {
            value: KK,
            message: JK.toString(wK)
          }
        })
      }
      max(KK, wK) {
        return new Nw({
          ...this._def,
          maxSize: {
            value: KK,
            message: JK.toString(wK)
          }
        })
      }
      size(KK, wK) {
        return this.min(KK, wK).max(KK, wK)
      }
      nonempty(KK) {
        return this.min(1, KK)
      }
    }
    Nw.create = (KK, wK) => new Nw({
      valueType: KK,
      minSize: null,
      maxSize: null,
      typeName: Ew.ZodSet,
      ...eK(wK)
    });
    class bw extends oK {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK);
        if (wK.parsedType !== vK.function) return YK(wK, {
          code: jK.invalid_type,
          expected: vK.function,
          received: wK.parsedType
        }), gK;

        function iK(KK, iK) {
          return uK({
            data: KK,
            path: wK.path,
            errorMaps: [wK.common.contextualErrorMap, wK.schemaErrorMap, PK(), RK].filter((KK => !!KK)),
            issueData: {
              code: jK.invalid_arguments,
              argumentsError: iK
            }
          })
        }

        function pK(KK, iK) {
          return uK({
            data: KK,
            path: wK.path,
            errorMaps: [wK.common.contextualErrorMap, wK.schemaErrorMap, PK(), RK].filter((KK => !!KK)),
            issueData: {
              code: jK.invalid_return_type,
              returnTypeError: iK
            }
          })
        }
        const aK = {
            errorMap: wK.common.contextualErrorMap
          },
          AK = wK.data;
        if (this._def.returns instanceof dw) {
          const KK = this;
          return LK((async function() {
            for (var wK = arguments.length, XK = new Array(wK), VK = 0; VK < wK; VK++) XK[VK] = arguments[VK];
            const rK = new tK([]),
              QK = await KK._def.args.parseAsync(XK, aK).catch((KK => {
                throw rK.addIssue(iK(XK, KK)), rK
              })),
              WK = await Reflect.apply(AK, this, QK);
            return await KK._def.returns._def.type.parseAsync(WK, aK).catch((KK => {
              throw rK.addIssue(pK(WK, KK)), rK
            }))
          }))
        } {
          const KK = this;
          return LK((function() {
            for (var wK = arguments.length, XK = new Array(wK), VK = 0; VK < wK; VK++) XK[VK] = arguments[VK];
            const rK = KK._def.args.safeParse(XK, aK);
            if (!rK.success) throw new tK([iK(XK, rK.error)]);
            const QK = Reflect.apply(AK, this, rK.data),
              WK = KK._def.returns.safeParse(QK, aK);
            if (!WK.success) throw new tK([pK(QK, WK.error)]);
            return WK.data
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
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return new bw({
          ...this._def,
          args: Lw.create(wK).rest(vw.create())
        })
      }
      returns(KK) {
        return new bw({
          ...this._def,
          returns: KK
        })
      }
      implement(KK) {
        return this.parse(KK)
      }
      strictImplement(KK) {
        return this.parse(KK)
      }
      static create(KK, wK, iK) {
        return new bw({
          args: KK || Lw.create([]).rest(vw.create()),
          returns: wK || vw.create(),
          typeName: Ew.ZodFunction,
          ...eK(iK)
        })
      }
    }
    class Cw extends oK {
      get schema() {
        return this._def.getter()
      }
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK);
        return this._def.getter()._parse({
          data: wK.data,
          path: wK.path,
          parent: wK
        })
      }
    }
    Cw.create = (KK, wK) => new Cw({
      getter: KK,
      typeName: Ew.ZodLazy,
      ...eK(wK)
    });
    class Dw extends oK {
      _parse(KK) {
        if (KK.data !== this._def.value) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            received: wK.data,
            code: jK.invalid_literal,
            expected: this._def.value
          }), gK
        }
        return {
          status: "valid",
          value: KK.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Jw(KK, wK) {
      return new Mw({
        values: KK,
        typeName: Ew.ZodEnum,
        ...eK(wK)
      })
    }
    Dw.create = (KK, wK) => new Dw({
      value: KK,
      typeName: Ew.ZodLiteral,
      ...eK(wK)
    });
    class Mw extends oK {
      constructor() {
        super(...arguments), MK.set(this, void 0)
      }
      _parse(KK) {
        if ("string" !== typeof KK.data) {
          const wK = this._getOrReturnCtx(KK),
            iK = this._def.values;
          return YK(wK, {
            expected: rK.joinValues(iK),
            received: wK.parsedType,
            code: jK.invalid_type
          }), gK
        }
        if (CK(this, MK) || DK(this, MK, new Set(this._def.values)), !CK(this, MK).has(KK.data)) {
          const wK = this._getOrReturnCtx(KK),
            iK = this._def.values;
          return YK(wK, {
            received: wK.data,
            code: jK.invalid_enum_value,
            options: iK
          }), gK
        }
        return LK(KK.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const KK = {};
        for (const wK of this._def.values) KK[wK] = wK;
        return KK
      }
      get Values() {
        const KK = {};
        for (const wK of this._def.values) KK[wK] = wK;
        return KK
      }
      get Enum() {
        const KK = {};
        for (const wK of this._def.values) KK[wK] = wK;
        return KK
      }
      extract(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Mw.create(KK, {
          ...this._def,
          ...wK
        })
      }
      exclude(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Mw.create(this.options.filter((wK => !KK.includes(wK))), {
          ...this._def,
          ...wK
        })
      }
    }
    MK = new WeakMap, Mw.create = Jw;
    class Ow extends oK {
      constructor() {
        super(...arguments), OK.set(this, void 0)
      }
      _parse(KK) {
        const wK = rK.getValidEnumValues(this._def.values),
          iK = this._getOrReturnCtx(KK);
        if (iK.parsedType !== vK.string && iK.parsedType !== vK.number) {
          const KK = rK.objectValues(wK);
          return YK(iK, {
            expected: rK.joinValues(KK),
            received: iK.parsedType,
            code: jK.invalid_type
          }), gK
        }
        if (CK(this, OK) || DK(this, OK, new Set(rK.getValidEnumValues(this._def.values))), !CK(this, OK).has(KK.data)) {
          const KK = rK.objectValues(wK);
          return YK(iK, {
            received: iK.data,
            code: jK.invalid_enum_value,
            options: KK
          }), gK
        }
        return LK(KK.data)
      }
      get enum() {
        return this._def.values
      }
    }
    OK = new WeakMap, Ow.create = (KK, wK) => new Ow({
      values: KK,
      typeName: Ew.ZodNativeEnum,
      ...eK(wK)
    });
    class dw extends oK {
      unwrap() {
        return this._def.type
      }
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK);
        if (wK.parsedType !== vK.promise && !1 === wK.common.async) return YK(wK, {
          code: jK.invalid_type,
          expected: vK.promise,
          received: wK.parsedType
        }), gK;
        const iK = wK.parsedType === vK.promise ? wK.data : Promise.resolve(wK.data);
        return LK(iK.then((KK => this._def.type.parseAsync(KK, {
          path: wK.path,
          errorMap: wK.common.contextualErrorMap
        }))))
      }
    }
    dw.create = (KK, wK) => new dw({
      type: KK,
      typeName: Ew.ZodPromise,
      ...eK(wK)
    });
    class fw extends oK {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Ew.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK), pK = this._def.effect || null, aK = {
          addIssue: KK => {
            YK(iK, KK), KK.fatal ? wK.abort() : wK.mD()
          },
          get path() {
            return iK.path
          }
        };
        if (aK.addIssue = aK.addIssue.bind(aK), "preprocess" === pK.type) {
          const KK = pK.transform(iK.data, aK);
          if (iK.common.async) return Promise.resolve(KK).then((async KK => {
            if ("aborted" === wK.value) return gK;
            const pK = await this._def.schema._parseAsync({
              data: KK,
              path: iK.path,
              parent: iK
            });
            return "aborted" === pK.status ? gK : "mD" === pK.status || "mD" === wK.value ? IK(pK.value) : pK
          }));
          {
            if ("aborted" === wK.value) return gK;
            const pK = this._def.schema._parseSync({
              data: KK,
              path: iK.path,
              parent: iK
            });
            return "aborted" === pK.status ? gK : "mD" === pK.status || "mD" === wK.value ? IK(pK.value) : pK
          }
        }
        if ("refinement" === pK.type) {
          const KK = KK => {
            const wK = pK.refinement(KK, aK);
            if (iK.common.async) return Promise.resolve(wK);
            if (wK instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return KK
          };
          if (!1 === iK.common.async) {
            const pK = this._def.schema._parseSync({
              data: iK.data,
              path: iK.path,
              parent: iK
            });
            return "aborted" === pK.status ? gK : ("mD" === pK.status && wK.mD(), KK(pK.value), {
              status: wK.value,
              value: pK.value
            })
          }
          return this._def.schema._parseAsync({
            data: iK.data,
            path: iK.path,
            parent: iK
          }).then((iK => "aborted" === iK.status ? gK : ("mD" === iK.status && wK.mD(), KK(iK.value).then((() => ({
            status: wK.value,
            value: iK.value
          }))))))
        }
        if ("transform" === pK.type) {
          if (!1 === iK.common.async) {
            const KK = this._def.schema._parseSync({
              data: iK.data,
              path: iK.path,
              parent: iK
            });
            if (!NK(KK)) return KK;
            const AK = pK.transform(KK.value, aK);
            if (AK instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: wK.value,
              value: AK
            }
          }
          return this._def.schema._parseAsync({
            data: iK.data,
            path: iK.path,
            parent: iK
          }).then((KK => NK(KK) ? Promise.resolve(pK.transform(KK.value, aK)).then((KK => ({
            status: wK.value,
            value: KK
          }))) : KK))
        }
        rK.assertNever(pK)
      }
    }
    fw.create = (KK, wK, iK) => new fw({
      schema: KK,
      typeName: Ew.ZodEffects,
      effect: wK,
      ...eK(iK)
    }), fw.createWithPreprocess = (KK, wK, iK) => new fw({
      schema: wK,
      effect: {
        type: "preprocess",
        transform: KK
      },
      typeName: Ew.ZodEffects,
      ...eK(iK)
    });
    class ew extends oK {
      _parse(KK) {
        return this._getType(KK) === vK.undefined ? LK(void 0) : this._def.innerType._parse(KK)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    ew.create = (KK, wK) => new ew({
      innerType: KK,
      typeName: Ew.ZodOptional,
      ...eK(wK)
    });
    class ow extends oK {
      _parse(KK) {
        return this._getType(KK) === vK.null ? LK(null) : this._def.innerType._parse(KK)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    ow.create = (KK, wK) => new ow({
      innerType: KK,
      typeName: Ew.ZodNullable,
      ...eK(wK)
    });
    class Fw extends oK {
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK);
        let iK = wK.data;
        return wK.parsedType === vK.undefined && (iK = this._def.defaultValue()), this._def.innerType._parse({
          data: iK,
          path: wK.path,
          parent: wK
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Fw.create = (KK, wK) => new Fw({
      innerType: KK,
      typeName: Ew.ZodDefault,
      defaultValue: "function" === typeof wK.default ? wK.default : () => wK.default,
      ...eK(wK)
    });
    class Zw extends oK {
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK), iK = {
          ...wK,
          common: {
            ...wK.common,
            issues: []
          }
        }, pK = this._def.innerType._parse({
          data: iK.data,
          path: iK.path,
          parent: {
            ...iK
          }
        });
        return bK(pK) ? pK.then((KK => ({
          status: "valid",
          value: "valid" === KK.status ? KK.value : this._def.catchValue({
            get error() {
              return new tK(iK.common.issues)
            },
            input: iK.data
          })
        }))) : {
          status: "valid",
          value: "valid" === pK.status ? pK.value : this._def.catchValue({
            get error() {
              return new tK(iK.common.issues)
            },
            input: iK.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Zw.create = (KK, wK) => new Zw({
      innerType: KK,
      typeName: Ew.ZodCatch,
      catchValue: "function" === typeof wK.catch ? wK.catch : () => wK.catch,
      ...eK(wK)
    });
    class xw extends oK {
      _parse(KK) {
        if (this._getType(KK) !== vK.nan) {
          const wK = this._getOrReturnCtx(KK);
          return YK(wK, {
            code: jK.invalid_type,
            expected: vK.nan,
            received: wK.parsedType
          }), gK
        }
        return {
          status: "valid",
          value: KK.data
        }
      }
    }
    xw.create = KK => new xw({
      typeName: Ew.ZodNaN,
      ...eK(KK)
    });
    const yw = Symbol("zod_brand");
    class zw extends oK {
      _parse(KK) {
        const {
          ctx: wK
        } = this._processInputParams(KK), iK = wK.data;
        return this._def.type._parse({
          data: iK,
          path: wK.path,
          parent: wK
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Sw extends oK {
      _parse(KK) {
        const {
          status: wK,
          ctx: iK
        } = this._processInputParams(KK);
        if (iK.common.async) {
          return (async () => {
            const KK = await this._def.in._parseAsync({
              data: iK.data,
              path: iK.path,
              parent: iK
            });
            return "aborted" === KK.status ? gK : "mD" === KK.status ? (wK.mD(), IK(KK.value)) : this._def.out._parseAsync({
              data: KK.value,
              path: iK.path,
              parent: iK
            })
          })()
        } {
          const KK = this._def.in._parseSync({
            data: iK.data,
            path: iK.path,
            parent: iK
          });
          return "aborted" === KK.status ? gK : "mD" === KK.status ? (wK.mD(), {
            status: "mD",
            value: KK.value
          }) : this._def.out._parseSync({
            data: KK.value,
            path: iK.path,
            parent: iK
          })
        }
      }
      static create(KK, wK) {
        return new Sw({
          in: KK,
          out: wK,
          typeName: Ew.ZodPipeline
        })
      }
    }
    class mw extends oK {
      _parse(KK) {
        const wK = this._def.innerType._parse(KK),
          iK = KK => (NK(KK) && (KK.value = Object.freeze(KK.value)), KK);
        return bK(wK) ? wK.then((KK => iK(KK))) : iK(wK)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Tw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iK = arguments.length > 2 ? arguments[2] : void 0;
      return KK ? Uw.create().superRefine(((pK, aK) => {
        var AK, XK;
        if (!KK(pK)) {
          const KK = "function" === typeof wK ? wK(pK) : "string" === typeof wK ? {
              message: wK
            } : wK,
            VK = null === (XK = null !== (AK = KK.fatal) && void 0 !== AK ? AK : iK) || void 0 === XK || XK,
            rK = "string" === typeof KK ? {
              message: KK
            } : KK;
          aK.addIssue({
            code: "custom",
            ...rK,
            fatal: VK
          })
        }
      })) : Uw.create()
    }
    mw.create = (KK, wK) => new mw({
      innerType: KK,
      typeName: Ew.ZodReadonly,
      ...eK(wK)
    });
    const Gw = {
      object: Pw.lazycreate
    };
    var Ew;
    ! function(KK) {
      KK.ZodString = "ZodString", KK.ZodNumber = "ZodNumber", KK.ZodNaN = "ZodNaN", KK.ZodBigInt = "ZodBigInt", KK.ZodBoolean = "ZodBoolean", KK.ZodDate = "ZodDate", KK.ZodSymbol = "ZodSymbol", KK.ZodUndefined = "ZodUndefined", KK.ZodNull = "ZodNull", KK.ZodAny = "ZodAny", KK.ZodUnknown = "ZodUnknown", KK.ZodNever = "ZodNever", KK.ZodVoid = "ZodVoid", KK.ZodArray = "ZodArray", KK.ZodObject = "ZodObject", KK.ZodUnion = "ZodUnion", KK.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", KK.ZodIntersection = "ZodIntersection", KK.ZodTuple = "ZodTuple", KK.ZodRecord = "ZodRecord", KK.ZodMap = "ZodMap", KK.ZodSet = "ZodSet", KK.ZodFunction = "ZodFunction", KK.ZodLazy = "ZodLazy", KK.ZodLiteral = "ZodLiteral", KK.ZodEnum = "ZodEnum", KK.ZodEffects = "ZodEffects", KK.ZodNativeEnum = "ZodNativeEnum", KK.ZodOptional = "ZodOptional", KK.ZodNullable = "ZodNullable", KK.ZodDefault = "ZodDefault", KK.ZodCatch = "ZodCatch", KK.ZodPromise = "ZodPromise", KK.ZodBranded = "ZodBranded", KK.ZodPipeline = "ZodPipeline", KK.ZodReadonly = "ZodReadonly"
    }(Ew || (Ew = {}));
    const kw = iw.create,
      lw = aw.create,
      nw = xw.create,
      Bw = Aw.create,
      Ki = Xw.create,
      wi = Vw.create,
      ii = rw.create,
      ai = Qw.create,
      Ai = Ww.create,
      Xi = Uw.create,
      Vi = vw.create,
      ri = sw.create,
      Qi = jw.create,
      Wi = tw.create,
      Ui = Pw.create,
      vi = Pw.strictCreate,
      si = uw.create,
      ji = qw.create,
      ti = Iw.create,
      Ri = Lw.create,
      ci = Hw.create,
      Pi = hw.create,
      ui = Nw.create,
      Yi = bw.create,
      qi = Cw.create,
      gi = Dw.create,
      Ii = Mw.create,
      Li = Ow.create,
      Hi = dw.create,
      Ni = fw.create,
      bi = ew.create,
      Ci = ow.create,
      Di = fw.createWithPreprocess,
      Ji = Sw.create,
      Mi = {
        string: KK => iw.create({
          ...KK,
          coerce: !0
        }),
        number: KK => aw.create({
          ...KK,
          coerce: !0
        }),
        boolean: KK => Xw.create({
          ...KK,
          coerce: !0
        }),
        bigint: KK => Aw.create({
          ...KK,
          coerce: !0
        }),
        date: KK => Vw.create({
          ...KK,
          coerce: !0
        })
      },
      Oi = gK;
    var di, fi = Object.freeze({
        __proto__: null,
        defaultErrorMap: RK,
        setErrorMap: function(KK) {
          cK = KK
        },
        getErrorMap: PK,
        makeIssue: uK,
        EMPTY_PATH: [],
        addIssueToContext: YK,
        ParseStatus: qK,
        INVALID: gK,
        DIRTY: IK,
        OK: LK,
        isAborted: HK,
        isDirty: hK,
        isValid: NK,
        isAsync: bK,
        get util() {
          return rK
        },
        get objectUtil() {
          return QK
        },
        ZodParsedType: vK,
        getParsedType: sK,
        ZodType: oK,
        datetimeRegex: Kw,
        ZodString: iw,
        ZodNumber: aw,
        ZodBigInt: Aw,
        ZodBoolean: Xw,
        ZodDate: Vw,
        ZodSymbol: rw,
        ZodUndefined: Qw,
        ZodNull: Ww,
        ZodAny: Uw,
        ZodUnknown: vw,
        ZodNever: sw,
        ZodVoid: jw,
        ZodArray: tw,
        ZodObject: Pw,
        ZodUnion: uw,
        ZodDiscriminatedUnion: qw,
        ZodIntersection: Iw,
        ZodTuple: Lw,
        ZodRecord: Hw,
        ZodMap: hw,
        ZodSet: Nw,
        ZodFunction: bw,
        ZodLazy: Cw,
        ZodLiteral: Dw,
        ZodEnum: Mw,
        ZodNativeEnum: Ow,
        ZodPromise: dw,
        ZodEffects: fw,
        ZodTransformer: fw,
        ZodOptional: ew,
        ZodNullable: ow,
        ZodDefault: Fw,
        ZodCatch: Zw,
        ZodNaN: xw,
        BRAND: yw,
        ZodBranded: zw,
        ZodPipeline: Sw,
        ZodReadonly: mw,
        custom: Tw,
        Schema: oK,
        ZodSchema: oK,
        late: Gw,
        get ZodFirstPartyTypeKind() {
          return Ew
        },
        coerce: Mi,
        any: Xi,
        array: Wi,
        bigint: Bw,
        boolean: Ki,
        date: wi,
        discriminatedUnion: ji,
        effect: Ni,
        enum: Ii,
        function: Yi,
        instanceof: function(KK) {
          return Tw((wK => wK instanceof KK), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${KK.name}`
          })
        },
        intersection: ti,
        lazy: qi,
        literal: gi,
        map: Pi,
        nan: nw,
        nativeEnum: Li,
        never: ri,
        null: Ai,
        nullable: Ci,
        number: lw,
        object: Ui,
        oboolean: () => Ki().optional(),
        onumber: () => lw().optional(),
        optional: bi,
        ostring: () => kw().optional(),
        pipeline: Ji,
        preprocess: Di,
        promise: Hi,
        record: ci,
        set: ui,
        strictObject: vi,
        string: kw,
        symbol: ii,
        transformer: Ni,
        tuple: Ri,
        undefined: ai,
        union: si,
        unknown: Vi,
        void: Qi,
        NEVER: Oi,
        ZodIssueCode: jK,
        quotelessJson: KK => JSON.stringify(KK, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: tK
      }),
      ei = {
        exports: {}
      };
    var oi = (di || (di = 1, function(KK) {
        var wK = function(KK) {
          var iK = 1e7,
            pK = 9007199254740992,
            aK = vK(pK),
            AK = "0123456789abcdefghijklmnopqrstuvwxyz",
            XK = "function" === typeof BigInt;

          function VK(KK, wK, iK, pK) {
            return "undefined" === typeof KK ? VK[0] : "undefined" === typeof wK || 10 === +wK && !iK ? lK(KK) : mK(KK, wK, iK, pK)
          }

          function rK(KK, wK) {
            this.value = KK, this.sign = wK, this.isSmall = !1
          }

          function QK(KK) {
            this.value = KK, this.sign = KK < 0, this.isSmall = !0
          }

          function WK(KK) {
            this.value = KK
          }

          function UK(KK) {
            return -pK < KK && KK < pK
          }

          function vK(KK) {
            return KK < 1e7 ? [KK] : KK < 1e14 ? [KK % 1e7, Math.floor(KK / 1e7)] : [KK % 1e7, Math.floor(KK / 1e7) % 1e7, Math.floor(KK / 1e14)]
          }

          function sK(KK) {
            jK(KK);
            var wK = KK.length;
            if (wK < 4 && DK(KK, aK) < 0) switch (wK) {
              case 0:
                return 0;
              case 1:
                return KK[0];
              case 2:
                return KK[0] + KK[1] * iK;
              default:
                return KK[0] + (KK[1] + KK[2] * iK) * iK
            }
            return KK
          }

          function jK(KK) {
            for (var wK = KK.length; 0 === KK[--wK];);
            KK.length = wK + 1
          }

          function tK(KK) {
            for (var wK = new Array(KK), iK = -1; ++iK < KK;) wK[iK] = 0;
            return wK
          }

          function RK(KK) {
            return KK > 0 ? Math.floor(KK) : Math.ceil(KK)
          }

          function cK(KK, wK) {
            var pK, aK, AK = KK.length,
              XK = wK.length,
              VK = new Array(AK),
              rK = 0,
              QK = iK;
            for (aK = 0; aK < XK; aK++) rK = (pK = KK[aK] + wK[aK] + rK) >= QK ? 1 : 0, VK[aK] = pK - rK * QK;
            for (; aK < AK;) rK = (pK = KK[aK] + rK) === QK ? 1 : 0, VK[aK++] = pK - rK * QK;
            return rK > 0 && VK.push(rK), VK
          }

          function PK(KK, wK) {
            return KK.length >= wK.length ? cK(KK, wK) : cK(wK, KK)
          }

          function uK(KK, wK) {
            var pK, aK, AK = KK.length,
              XK = new Array(AK),
              VK = iK;
            for (aK = 0; aK < AK; aK++) pK = KK[aK] - VK + wK, wK = Math.floor(pK / VK), XK[aK] = pK - wK * VK, wK += 1;
            for (; wK > 0;) XK[aK++] = wK % VK, wK = Math.floor(wK / VK);
            return XK
          }

          function YK(KK, wK) {
            var pK, aK, AK = KK.length,
              XK = wK.length,
              VK = new Array(AK),
              rK = 0,
              QK = iK;
            for (pK = 0; pK < XK; pK++)(aK = KK[pK] - rK - wK[pK]) < 0 ? (aK += QK, rK = 1) : rK = 0, VK[pK] = aK;
            for (pK = XK; pK < AK; pK++) {
              if (!((aK = KK[pK] - rK) < 0)) {
                VK[pK++] = aK;
                break
              }
              aK += QK, VK[pK] = aK
            }
            for (; pK < AK; pK++) VK[pK] = KK[pK];
            return jK(VK), VK
          }

          function qK(KK, wK, pK) {
            var aK, AK, XK = KK.length,
              VK = new Array(XK),
              WK = -wK,
              UK = iK;
            for (aK = 0; aK < XK; aK++) AK = KK[aK] + WK, WK = Math.floor(AK / UK), AK %= UK, VK[aK] = AK < 0 ? AK + UK : AK;
            return "number" === typeof(VK = sK(VK)) ? (pK && (VK = -VK), new QK(VK)) : new rK(VK, pK)
          }

          function gK(KK, wK) {
            var pK, aK, AK, XK, VK = KK.length,
              rK = wK.length,
              QK = tK(VK + rK),
              WK = iK;
            for (AK = 0; AK < VK; ++AK) {
              XK = KK[AK];
              for (var UK = 0; UK < rK; ++UK) pK = XK * wK[UK] + QK[AK + UK], aK = Math.floor(pK / WK), QK[AK + UK] = pK - aK * WK, QK[AK + UK + 1] += aK
            }
            return jK(QK), QK
          }

          function IK(KK, wK) {
            var pK, aK, AK = KK.length,
              XK = new Array(AK),
              VK = iK,
              rK = 0;
            for (aK = 0; aK < AK; aK++) pK = KK[aK] * wK + rK, rK = Math.floor(pK / VK), XK[aK] = pK - rK * VK;
            for (; rK > 0;) XK[aK++] = rK % VK, rK = Math.floor(rK / VK);
            return XK
          }

          function LK(KK, wK) {
            for (var iK = []; wK-- > 0;) iK.push(0);
            return iK.concat(KK)
          }

          function HK(KK, wK) {
            var iK = Math.max(KK.length, wK.length);
            if (iK <= 30) return gK(KK, wK);
            iK = Math.ceil(iK / 2);
            var pK = KK.slice(iK),
              aK = KK.slice(0, iK),
              AK = wK.slice(iK),
              XK = wK.slice(0, iK),
              VK = HK(aK, XK),
              rK = HK(pK, AK),
              QK = HK(PK(aK, pK), PK(XK, AK)),
              WK = PK(PK(VK, LK(YK(YK(QK, VK), rK), iK)), LK(rK, 2 * iK));
            return jK(WK), WK
          }

          function hK(KK, wK, pK) {
            return new rK(KK < iK ? IK(wK, KK) : gK(wK, vK(KK)), pK)
          }

          function NK(KK) {
            var wK, pK, aK, AK, XK = KK.length,
              VK = tK(XK + XK),
              rK = iK;
            for (aK = 0; aK < XK; aK++) {
              pK = 0 - (AK = KK[aK]) * AK;
              for (var QK = aK; QK < XK; QK++) wK = AK * KK[QK] * 2 + VK[aK + QK] + pK, pK = Math.floor(wK / rK), VK[aK + QK] = wK - pK * rK;
              VK[aK + XK] = pK
            }
            return jK(VK), VK
          }

          function bK(KK, wK) {
            var pK, aK, AK, XK, VK = KK.length,
              rK = tK(VK),
              QK = iK;
            for (AK = 0, pK = VK - 1; pK >= 0; --pK) AK = (XK = AK * QK + KK[pK]) - (aK = RK(XK / wK)) * wK, rK[pK] = 0 | aK;
            return [rK, 0 | AK]
          }

          function CK(KK, wK) {
            var pK, aK = lK(wK);
            if (XK) return [new WK(KK.value / aK.value), new WK(KK.value % aK.value)];
            var AK, UK = KK.value,
              cK = aK.value;
            if (0 === cK) throw new Error("Cannot divide by zero");
            if (KK.isSmall) return aK.isSmall ? [new QK(RK(UK / cK)), new QK(UK % cK)] : [VK[0], KK];
            if (aK.isSmall) {
              if (1 === cK) return [KK, VK[0]];
              if (-1 == cK) return [KK.negate(), VK[0]];
              var PK = Math.abs(cK);
              if (PK < iK) {
                AK = sK((pK = bK(UK, PK))[0]);
                var uK = pK[1];
                return KK.sign && (uK = -uK), "number" === typeof AK ? (KK.sign !== aK.sign && (AK = -AK), [new QK(AK), new QK(uK)]) : [new rK(AK, KK.sign !== aK.sign), new QK(uK)]
              }
              cK = vK(PK)
            }
            var qK = DK(UK, cK);
            if (-1 === qK) return [VK[0], KK];
            if (0 === qK) return [VK[KK.sign === aK.sign ? 1 : -1], VK[0]];
            pK = UK.length + cK.length <= 200 ? function(KK, wK) {
              var pK, aK, AK, XK, VK, rK, QK, WK = KK.length,
                UK = wK.length,
                vK = iK,
                jK = tK(wK.length),
                RK = wK[UK - 1],
                cK = Math.ceil(vK / (2 * RK)),
                PK = IK(KK, cK),
                uK = IK(wK, cK);
              for (PK.length <= WK && PK.push(0), uK.push(0), RK = uK[UK - 1], aK = WK - UK; aK >= 0; aK--) {
                for (pK = vK - 1, PK[aK + UK] !== RK && (pK = Math.floor((PK[aK + UK] * vK + PK[aK + UK - 1]) / RK)), AK = 0, XK = 0, rK = uK.length, VK = 0; VK < rK; VK++) AK += pK * uK[VK], QK = Math.floor(AK / vK), XK += PK[aK + VK] - (AK - QK * vK), AK = QK, XK < 0 ? (PK[aK + VK] = XK + vK, XK = -1) : (PK[aK + VK] = XK, XK = 0);
                for (; 0 !== XK;) {
                  for (pK -= 1, AK = 0, VK = 0; VK < rK; VK++)(AK += PK[aK + VK] - vK + uK[VK]) < 0 ? (PK[aK + VK] = AK + vK, AK = 0) : (PK[aK + VK] = AK, AK = 1);
                  XK += AK
                }
                jK[aK] = pK
              }
              return PK = bK(PK, cK)[0], [sK(jK), sK(PK)]
            }(UK, cK) : function(KK, wK) {
              for (var pK, aK, AK, XK, VK, rK = KK.length, QK = wK.length, WK = [], UK = [], vK = iK; rK;)
                if (UK.unshift(KK[--rK]), jK(UK), DK(UK, wK) < 0) WK.push(0);
                else {
                  AK = UK[(aK = UK.length) - 1] * vK + UK[aK - 2], XK = wK[QK - 1] * vK + wK[QK - 2], aK > QK && (AK = (AK + 1) * vK), pK = Math.ceil(AK / XK);
                  do {
                    if (DK(VK = IK(wK, pK), UK) <= 0) break;
                    pK--
                  } while (pK);
                  WK.push(pK), UK = YK(UK, VK)
                } return WK.reverse(), [sK(WK), sK(UK)]
            }(UK, cK), AK = pK[0];
            var gK = KK.sign !== aK.sign,
              LK = pK[1],
              HK = KK.sign;
            return "number" === typeof AK ? (gK && (AK = -AK), AK = new QK(AK)) : AK = new rK(AK, gK), "number" === typeof LK ? (HK && (LK = -LK), LK = new QK(LK)) : LK = new rK(LK, HK), [AK, LK]
          }

          function DK(KK, wK) {
            if (KK.length !== wK.length) return KK.length > wK.length ? 1 : -1;
            for (var iK = KK.length - 1; iK >= 0; iK--)
              if (KK[iK] !== wK[iK]) return KK[iK] > wK[iK] ? 1 : -1;
            return 0
          }

          function JK(KK) {
            var wK = KK.abs();
            return !wK.isUnit() && (!!(wK.equals(2) || wK.equals(3) || wK.equals(5)) || !(wK.isEven() || wK.isDivisibleBy(3) || wK.isDivisibleBy(5)) && (!!wK.lesser(49) || void 0))
          }

          function MK(KK, iK) {
            for (var pK, aK, AK, XK = KK.prev(), VK = XK, rK = 0; VK.isEven();) VK = VK.divide(2), rK++;
            KK: for (aK = 0; aK < iK.length; aK++)
              if (!KK.lesser(iK[aK]) && !(AK = wK(iK[aK]).modPow(VK, KK)).isUnit() && !AK.equals(XK)) {
                for (pK = rK - 1; 0 != pK; pK--) {
                  if ((AK = AK.square().mod(KK)).isUnit()) return !1;
                  if (AK.equals(XK)) continue KK
                }
                return !1
              }
            return !0
          }
          rK.prototype = Object.create(VK.prototype), QK.prototype = Object.create(VK.prototype), WK.prototype = Object.create(VK.prototype), rK.prototype.add = function(KK) {
            var wK = lK(KK);
            if (this.sign !== wK.sign) return this.subtract(wK.negate());
            var iK = this.value,
              pK = wK.value;
            return wK.isSmall ? new rK(uK(iK, Math.abs(pK)), this.sign) : new rK(PK(iK, pK), this.sign)
          }, rK.prototype.plus = rK.prototype.add, QK.prototype.add = function(KK) {
            var wK = lK(KK),
              iK = this.value;
            if (iK < 0 !== wK.sign) return this.subtract(wK.negate());
            var pK = wK.value;
            if (wK.isSmall) {
              if (UK(iK + pK)) return new QK(iK + pK);
              pK = vK(Math.abs(pK))
            }
            return new rK(uK(pK, Math.abs(iK)), iK < 0)
          }, QK.prototype.plus = QK.prototype.add, WK.prototype.add = function(KK) {
            return new WK(this.value + lK(KK).value)
          }, WK.prototype.plus = WK.prototype.add, rK.prototype.subtract = function(KK) {
            var wK = lK(KK);
            if (this.sign !== wK.sign) return this.add(wK.negate());
            var iK = this.value,
              pK = wK.value;
            return wK.isSmall ? qK(iK, Math.abs(pK), this.sign) : function(KK, wK, iK) {
              var pK;
              return DK(KK, wK) >= 0 ? pK = YK(KK, wK) : (pK = YK(wK, KK), iK = !iK), "number" === typeof(pK = sK(pK)) ? (iK && (pK = -pK), new QK(pK)) : new rK(pK, iK)
            }(iK, pK, this.sign)
          }, rK.prototype.minus = rK.prototype.subtract, QK.prototype.subtract = function(KK) {
            var wK = lK(KK),
              iK = this.value;
            if (iK < 0 !== wK.sign) return this.add(wK.negate());
            var pK = wK.value;
            return wK.isSmall ? new QK(iK - pK) : qK(pK, Math.abs(iK), iK >= 0)
          }, QK.prototype.minus = QK.prototype.subtract, WK.prototype.subtract = function(KK) {
            return new WK(this.value - lK(KK).value)
          }, WK.prototype.minus = WK.prototype.subtract, rK.prototype.negate = function() {
            return new rK(this.value, !this.sign)
          }, QK.prototype.negate = function() {
            var KK = this.sign,
              wK = new QK(-this.value);
            return wK.sign = !KK, wK
          }, WK.prototype.negate = function() {
            return new WK(-this.value)
          }, rK.prototype.abs = function() {
            return new rK(this.value, !1)
          }, QK.prototype.abs = function() {
            return new QK(Math.abs(this.value))
          }, WK.prototype.abs = function() {
            return new WK(this.value >= 0 ? this.value : -this.value)
          }, rK.prototype.multiply = function(KK) {
            var wK, pK, aK, AK = lK(KK),
              XK = this.value,
              QK = AK.value,
              WK = this.sign !== AK.sign;
            if (AK.isSmall) {
              if (0 === QK) return VK[0];
              if (1 === QK) return this;
              if (-1 === QK) return this.negate();
              if ((wK = Math.abs(QK)) < iK) return new rK(IK(XK, wK), WK);
              QK = vK(wK)
            }
            return pK = XK.length, aK = QK.length, new rK(-.012 * pK - .012 * aK + 15e-6 * pK * aK > 0 ? HK(XK, QK) : gK(XK, QK), WK)
          }, rK.prototype.times = rK.prototype.multiply, QK.prototype._multiplyBySmall = function(KK) {
            return UK(KK.value * this.value) ? new QK(KK.value * this.value) : hK(Math.abs(KK.value), vK(Math.abs(this.value)), this.sign !== KK.sign)
          }, rK.prototype._multiplyBySmall = function(KK) {
            return 0 === KK.value ? VK[0] : 1 === KK.value ? this : -1 === KK.value ? this.negate() : hK(Math.abs(KK.value), this.value, this.sign !== KK.sign)
          }, QK.prototype.multiply = function(KK) {
            return lK(KK)._multiplyBySmall(this)
          }, QK.prototype.times = QK.prototype.multiply, WK.prototype.multiply = function(KK) {
            return new WK(this.value * lK(KK).value)
          }, WK.prototype.times = WK.prototype.multiply, rK.prototype.square = function() {
            return new rK(NK(this.value), !1)
          }, QK.prototype.square = function() {
            var KK = this.value * this.value;
            return UK(KK) ? new QK(KK) : new rK(NK(vK(Math.abs(this.value))), !1)
          }, WK.prototype.square = function(KK) {
            return new WK(this.value * this.value)
          }, rK.prototype.divmod = function(KK) {
            var wK = CK(this, KK);
            return {
              quotient: wK[0],
              remainder: wK[1]
            }
          }, WK.prototype.divmod = QK.prototype.divmod = rK.prototype.divmod, rK.prototype.divide = function(KK) {
            return CK(this, KK)[0]
          }, WK.prototype.over = WK.prototype.divide = function(KK) {
            return new WK(this.value / lK(KK).value)
          }, QK.prototype.over = QK.prototype.divide = rK.prototype.over = rK.prototype.divide, rK.prototype.mod = function(KK) {
            return CK(this, KK)[1]
          }, WK.prototype.mod = WK.prototype.remainder = function(KK) {
            return new WK(this.value % lK(KK).value)
          }, QK.prototype.remainder = QK.prototype.mod = rK.prototype.remainder = rK.prototype.mod, rK.prototype.pow = function(KK) {
            var wK, iK, pK, aK = lK(KK),
              AK = this.value,
              XK = aK.value;
            if (0 === XK) return VK[1];
            if (0 === AK) return VK[0];
            if (1 === AK) return VK[1];
            if (-1 === AK) return aK.isEven() ? VK[1] : VK[-1];
            if (aK.sign) return VK[0];
            if (!aK.isSmall) throw new Error("The exponent " + aK.toString() + " is too large.");
            if (this.isSmall && UK(wK = Math.pow(AK, XK))) return new QK(RK(wK));
            for (iK = this, pK = VK[1]; !0 & XK && (pK = pK.times(iK), --XK), 0 !== XK;) XK /= 2, iK = iK.square();
            return pK
          }, QK.prototype.pow = rK.prototype.pow, WK.prototype.pow = function(KK) {
            var wK = lK(KK),
              iK = this.value,
              pK = wK.value,
              aK = BigInt(0),
              AK = BigInt(1),
              XK = BigInt(2);
            if (pK === aK) return VK[1];
            if (iK === aK) return VK[0];
            if (iK === AK) return VK[1];
            if (iK === BigInt(-1)) return wK.isEven() ? VK[1] : VK[-1];
            if (wK.isNegative()) return new WK(aK);
            for (var rK = this, QK = VK[1];
              (pK & AK) === AK && (QK = QK.times(rK), --pK), pK !== aK;) pK /= XK, rK = rK.square();
            return QK
          }, rK.prototype.modPow = function(KK, wK) {
            if (KK = lK(KK), (wK = lK(wK)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var iK = VK[1],
              pK = this.mod(wK);
            for (KK.isNegative() && (KK = KK.multiply(VK[-1]), pK = pK.modInv(wK)); KK.isPositive();) {
              if (pK.isZero()) return VK[0];
              KK.isOdd() && (iK = iK.multiply(pK).mod(wK)), KK = KK.divide(2), pK = pK.square().mod(wK)
            }
            return iK
          }, WK.prototype.modPow = QK.prototype.modPow = rK.prototype.modPow, rK.prototype.compareAbs = function(KK) {
            var wK = lK(KK),
              iK = this.value,
              pK = wK.value;
            return wK.isSmall ? 1 : DK(iK, pK)
          }, QK.prototype.compareAbs = function(KK) {
            var wK = lK(KK),
              iK = Math.abs(this.value),
              pK = wK.value;
            return wK.isSmall ? iK === (pK = Math.abs(pK)) ? 0 : iK > pK ? 1 : -1 : -1
          }, WK.prototype.compareAbs = function(KK) {
            var wK = this.value,
              iK = lK(KK).value;
            return (wK = wK >= 0 ? wK : -wK) === (iK = iK >= 0 ? iK : -iK) ? 0 : wK > iK ? 1 : -1
          }, rK.prototype.compare = function(KK) {
            if (KK === 1 / 0) return -1;
            if (KK === -1 / 0) return 1;
            var wK = lK(KK),
              iK = this.value,
              pK = wK.value;
            return this.sign !== wK.sign ? wK.sign ? 1 : -1 : wK.isSmall ? this.sign ? -1 : 1 : DK(iK, pK) * (this.sign ? -1 : 1)
          }, rK.prototype.compareTo = rK.prototype.compare, QK.prototype.compare = function(KK) {
            if (KK === 1 / 0) return -1;
            if (KK === -1 / 0) return 1;
            var wK = lK(KK),
              iK = this.value,
              pK = wK.value;
            return wK.isSmall ? iK == pK ? 0 : iK > pK ? 1 : -1 : iK < 0 !== wK.sign ? iK < 0 ? -1 : 1 : iK < 0 ? 1 : -1
          }, QK.prototype.compareTo = QK.prototype.compare, WK.prototype.compare = function(KK) {
            if (KK === 1 / 0) return -1;
            if (KK === -1 / 0) return 1;
            var wK = this.value,
              iK = lK(KK).value;
            return wK === iK ? 0 : wK > iK ? 1 : -1
          }, WK.prototype.compareTo = WK.prototype.compare, rK.prototype.equals = function(KK) {
            return 0 === this.compare(KK)
          }, WK.prototype.eq = WK.prototype.equals = QK.prototype.eq = QK.prototype.equals = rK.prototype.eq = rK.prototype.equals, rK.prototype.notEquals = function(KK) {
            return 0 !== this.compare(KK)
          }, WK.prototype.neq = WK.prototype.notEquals = QK.prototype.neq = QK.prototype.notEquals = rK.prototype.neq = rK.prototype.notEquals, rK.prototype.greater = function(KK) {
            return this.compare(KK) > 0
          }, WK.prototype.gt = WK.prototype.greater = QK.prototype.gt = QK.prototype.greater = rK.prototype.gt = rK.prototype.greater, rK.prototype.lesser = function(KK) {
            return this.compare(KK) < 0
          }, WK.prototype.lt = WK.prototype.lesser = QK.prototype.lt = QK.prototype.lesser = rK.prototype.lt = rK.prototype.lesser, rK.prototype.greaterOrEquals = function(KK) {
            return this.compare(KK) >= 0
          }, WK.prototype.geq = WK.prototype.greaterOrEquals = QK.prototype.geq = QK.prototype.greaterOrEquals = rK.prototype.geq = rK.prototype.greaterOrEquals, rK.prototype.lesserOrEquals = function(KK) {
            return this.compare(KK) <= 0
          }, WK.prototype.leq = WK.prototype.lesserOrEquals = QK.prototype.leq = QK.prototype.lesserOrEquals = rK.prototype.leq = rK.prototype.lesserOrEquals, rK.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, QK.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, WK.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, rK.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, QK.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, WK.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, rK.prototype.isPositive = function() {
            return !this.sign
          }, QK.prototype.isPositive = function() {
            return this.value > 0
          }, WK.prototype.isPositive = QK.prototype.isPositive, rK.prototype.isNegative = function() {
            return this.sign
          }, QK.prototype.isNegative = function() {
            return this.value < 0
          }, WK.prototype.isNegative = QK.prototype.isNegative, rK.prototype.isUnit = function() {
            return !1
          }, QK.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, WK.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, rK.prototype.isZero = function() {
            return !1
          }, QK.prototype.isZero = function() {
            return 0 === this.value
          }, WK.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, rK.prototype.isDivisibleBy = function(KK) {
            var wK = lK(KK);
            return !wK.isZero() && (!!wK.isUnit() || (0 === wK.compareAbs(2) ? this.isEven() : this.mod(wK).isZero()))
          }, WK.prototype.isDivisibleBy = QK.prototype.isDivisibleBy = rK.prototype.isDivisibleBy, rK.prototype.isPrime = function(iK) {
            var pK = JK(this);
            if (pK !== KK) return pK;
            var aK = this.abs(),
              AK = aK.bitLength();
            if (AK <= 64) return MK(aK, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var XK = Math.log(2) * AK.toJSNumber(), VK = Math.ceil(!0 === iK ? 2 * Math.pow(XK, 2) : XK), rK = [], QK = 0; QK < VK; QK++) rK.push(wK(QK + 2));
            return MK(aK, rK)
          }, WK.prototype.isPrime = QK.prototype.isPrime = rK.prototype.isPrime, rK.prototype.isProbablePrime = function(iK, pK) {
            var aK = JK(this);
            if (aK !== KK) return aK;
            for (var AK = this.abs(), XK = iK === KK ? 5 : iK, VK = [], rK = 0; rK < XK; rK++) VK.push(wK.randBetween(2, AK.minus(2), pK));
            return MK(AK, VK)
          }, WK.prototype.isProbablePrime = QK.prototype.isProbablePrime = rK.prototype.isProbablePrime, rK.prototype.modInv = function(KK) {
            for (var iK, pK, aK, AK = wK.zero, XK = wK.one, VK = lK(KK), rK = this.abs(); !rK.isZero();) iK = VK.divide(rK), pK = AK, aK = VK, AK = XK, VK = rK, XK = pK.subtract(iK.multiply(XK)), rK = aK.subtract(iK.multiply(rK));
            if (!VK.isUnit()) throw new Error(this.toString() + " and " + KK.toString() + " are not co-prime");
            return -1 === AK.compare(0) && (AK = AK.add(KK)), this.isNegative() ? AK.negate() : AK
          }, WK.prototype.modInv = QK.prototype.modInv = rK.prototype.modInv, rK.prototype.next = function() {
            var KK = this.value;
            return this.sign ? qK(KK, 1, this.sign) : new rK(uK(KK, 1), this.sign)
          }, QK.prototype.next = function() {
            var KK = this.value;
            return KK + 1 < pK ? new QK(KK + 1) : new rK(aK, !1)
          }, WK.prototype.next = function() {
            return new WK(this.value + BigInt(1))
          }, rK.prototype.prev = function() {
            var KK = this.value;
            return this.sign ? new rK(uK(KK, 1), !0) : qK(KK, 1, this.sign)
          }, QK.prototype.prev = function() {
            var KK = this.value;
            return KK - 1 > -pK ? new QK(KK - 1) : new rK(aK, !0)
          }, WK.prototype.prev = function() {
            return new WK(this.value - BigInt(1))
          };
          for (var OK = [1]; 2 * OK[OK.length - 1] <= iK;) OK.push(2 * OK[OK.length - 1]);
          var dK = OK.length,
            fK = OK[dK - 1];

          function eK(KK) {
            return Math.abs(KK) <= iK
          }

          function oK(KK, iK, pK) {
            iK = lK(iK);
            for (var aK = KK.isNegative(), AK = iK.isNegative(), XK = aK ? KK.not() : KK, VK = AK ? iK.not() : iK, rK = 0, QK = 0, WK = null, UK = null, vK = []; !XK.isZero() || !VK.isZero();) rK = (WK = CK(XK, fK))[1].toJSNumber(), aK && (rK = fK - 1 - rK), QK = (UK = CK(VK, fK))[1].toJSNumber(), AK && (QK = fK - 1 - QK), XK = WK[0], VK = UK[0], vK.push(pK(rK, QK));
            for (var sK = 0 !== pK(aK ? 1 : 0, AK ? 1 : 0) ? wK(-1) : wK(0), jK = vK.length - 1; jK >= 0; jK -= 1) sK = sK.multiply(fK).add(wK(vK[jK]));
            return sK
          }
          rK.prototype.shiftLeft = function(KK) {
            var wK = lK(KK).toJSNumber();
            if (!eK(wK)) throw new Error(String(wK) + " is too large for shifting.");
            if (wK < 0) return this.shiftRight(-wK);
            var iK = this;
            if (iK.isZero()) return iK;
            for (; wK >= dK;) iK = iK.multiply(fK), wK -= dK - 1;
            return iK.multiply(OK[wK])
          }, WK.prototype.shiftLeft = QK.prototype.shiftLeft = rK.prototype.shiftLeft, rK.prototype.shiftRight = function(KK) {
            var wK, iK = lK(KK).toJSNumber();
            if (!eK(iK)) throw new Error(String(iK) + " is too large for shifting.");
            if (iK < 0) return this.shiftLeft(-iK);
            for (var pK = this; iK >= dK;) {
              if (pK.isZero() || pK.isNegative() && pK.isUnit()) return pK;
              pK = (wK = CK(pK, fK))[1].isNegative() ? wK[0].prev() : wK[0], iK -= dK - 1
            }
            return (wK = CK(pK, OK[iK]))[1].isNegative() ? wK[0].prev() : wK[0]
          }, WK.prototype.shiftRight = QK.prototype.shiftRight = rK.prototype.shiftRight, rK.prototype.not = function() {
            return this.negate().prev()
          }, WK.prototype.not = QK.prototype.not = rK.prototype.not, rK.prototype.and = function(KK) {
            return oK(this, KK, (function(KK, wK) {
              return KK & wK
            }))
          }, WK.prototype.and = QK.prototype.and = rK.prototype.and, rK.prototype.or = function(KK) {
            return oK(this, KK, (function(KK, wK) {
              return KK | wK
            }))
          }, WK.prototype.or = QK.prototype.or = rK.prototype.or, rK.prototype.xor = function(KK) {
            return oK(this, KK, (function(KK, wK) {
              return KK ^ wK
            }))
          }, WK.prototype.xor = QK.prototype.xor = rK.prototype.xor;
          var FK = 1 << 30;

          function ZK(KK) {
            var wK = KK.value,
              pK = "number" === typeof wK ? wK | FK : "bigint" === typeof wK ? wK | BigInt(FK) : wK[0] + wK[1] * iK | 1073758208;
            return pK & -pK
          }

          function xK(KK, iK) {
            if (iK.compareTo(KK) <= 0) {
              var pK = xK(KK, iK.square(iK)),
                aK = pK.p,
                AK = pK.e,
                XK = aK.multiply(iK);
              return XK.compareTo(KK) <= 0 ? {
                p: XK,
                e: 2 * AK + 1
              } : {
                p: aK,
                e: 2 * AK
              }
            }
            return {
              p: wK(1),
              e: 0
            }
          }

          function yK(KK, wK) {
            return KK = lK(KK), wK = lK(wK), KK.greater(wK) ? KK : wK
          }

          function zK(KK, wK) {
            return KK = lK(KK), wK = lK(wK), KK.lesser(wK) ? KK : wK
          }

          function SK(KK, wK) {
            if (KK = lK(KK).abs(), wK = lK(wK).abs(), KK.equals(wK)) return KK;
            if (KK.isZero()) return wK;
            if (wK.isZero()) return KK;
            for (var iK, pK, aK = VK[1]; KK.isEven() && wK.isEven();) iK = zK(ZK(KK), ZK(wK)), KK = KK.divide(iK), wK = wK.divide(iK), aK = aK.multiply(iK);
            for (; KK.isEven();) KK = KK.divide(ZK(KK));
            do {
              for (; wK.isEven();) wK = wK.divide(ZK(wK));
              KK.greater(wK) && (pK = wK, wK = KK, KK = pK), wK = wK.subtract(KK)
            } while (!wK.isZero());
            return aK.isUnit() ? KK : KK.multiply(aK)
          }
          rK.prototype.bitLength = function() {
            var KK = this;
            return KK.compareTo(wK(0)) < 0 && (KK = KK.negate().subtract(wK(1))), 0 === KK.compareTo(wK(0)) ? wK(0) : wK(xK(KK, wK(2)).e).add(wK(1))
          }, WK.prototype.bitLength = QK.prototype.bitLength = rK.prototype.bitLength;
          var mK = function(KK, wK, iK, pK) {
            iK = iK || AK, KK = String(KK), pK || (KK = KK.toLowerCase(), iK = iK.toLowerCase());
            var aK, XK = KK.length,
              VK = Math.abs(wK),
              rK = {};
            for (aK = 0; aK < iK.length; aK++) rK[iK[aK]] = aK;
            for (aK = 0; aK < XK; aK++)
              if ("-" !== (UK = KK[aK]) && UK in rK && rK[UK] >= VK) {
                if ("1" === UK && 1 === VK) continue;
                throw new Error(UK + " is not a valid digit in base " + wK + ".")
              } wK = lK(wK);
            var QK = [],
              WK = "-" === KK[0];
            for (aK = WK ? 1 : 0; aK < KK.length; aK++) {
              var UK;
              if ((UK = KK[aK]) in rK) QK.push(lK(rK[UK]));
              else {
                if ("<" !== UK) throw new Error(UK + " is not a valid character");
                var vK = aK;
                do {
                  aK++
                } while (">" !== KK[aK] && aK < KK.length);
                QK.push(lK(KK.slice(vK + 1, aK)))
              }
            }
            return TK(QK, wK, WK)
          };

          function TK(KK, wK, iK) {
            var pK, aK = VK[0],
              AK = VK[1];
            for (pK = KK.length - 1; pK >= 0; pK--) aK = aK.add(KK[pK].times(AK)), AK = AK.times(wK);
            return iK ? aK.negate() : aK
          }

          function GK(KK, iK) {
            if ((iK = wK(iK)).isZero()) {
              if (KK.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (iK.equals(-1)) {
              if (KK.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (KK.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-KK.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var pK = Array.apply(null, Array(KK.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return pK.unshift([1]), {
                value: [].concat.apply([], pK),
                isNegative: !1
              }
            }
            var aK = !1;
            if (KK.isNegative() && iK.isPositive() && (aK = !0, KK = KK.abs()), iK.isUnit()) return KK.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(KK.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: aK
            };
            for (var AK, XK = [], VK = KK; VK.isNegative() || VK.compareAbs(iK) >= 0;) {
              AK = VK.divmod(iK), VK = AK.quotient;
              var rK = AK.remainder;
              rK.isNegative() && (rK = iK.minus(rK).abs(), VK = VK.next()), XK.push(rK.toJSNumber())
            }
            return XK.push(VK.toJSNumber()), {
              value: XK.reverse(),
              isNegative: aK
            }
          }

          function EK(KK, wK, iK) {
            var pK = GK(KK, wK);
            return (pK.isNegative ? "-" : "") + pK.value.map((function(KK) {
              return function(KK, wK) {
                return KK < (wK = wK || AK).length ? wK[KK] : "<" + KK + ">"
              }(KK, iK)
            })).join("")
          }

          function kK(KK) {
            if (UK(+KK)) {
              var wK = +KK;
              if (wK === RK(wK)) return XK ? new WK(BigInt(wK)) : new QK(wK);
              throw new Error("Invalid integer: " + KK)
            }
            var iK = "-" === KK[0];
            iK && (KK = KK.slice(1));
            var pK = KK.split(/e/i);
            if (pK.length > 2) throw new Error("Invalid integer: " + pK.join("e"));
            if (2 === pK.length) {
              var aK = pK[1];
              if ("+" === aK[0] && (aK = aK.slice(1)), (aK = +aK) !== RK(aK) || !UK(aK)) throw new Error("Invalid integer: " + aK + " is not a valid exponent.");
              var AK = pK[0],
                VK = AK.indexOf(".");
              if (VK >= 0 && (aK -= AK.length - VK - 1, AK = AK.slice(0, VK) + AK.slice(VK + 1)), aK < 0) throw new Error("Cannot include negative exponent part for integers");
              KK = AK += new Array(aK + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(KK)) throw new Error("Invalid integer: " + KK);
            if (XK) return new WK(BigInt(iK ? "-" + KK : KK));
            for (var vK = [], sK = KK.length, tK = sK - 7; sK > 0;) vK.push(+KK.slice(tK, sK)), (tK -= 7) < 0 && (tK = 0), sK -= 7;
            return jK(vK), new rK(vK, iK)
          }

          function lK(KK) {
            return "number" === typeof KK ? function(KK) {
              if (XK) return new WK(BigInt(KK));
              if (UK(KK)) {
                if (KK !== RK(KK)) throw new Error(KK + " is not an integer.");
                return new QK(KK)
              }
              return kK(KK.toString())
            }(KK) : "string" === typeof KK ? kK(KK) : "bigint" === typeof KK ? new WK(KK) : KK
          }
          rK.prototype.toArray = function(KK) {
            return GK(this, KK)
          }, QK.prototype.toArray = function(KK) {
            return GK(this, KK)
          }, WK.prototype.toArray = function(KK) {
            return GK(this, KK)
          }, rK.prototype.toString = function(wK, iK) {
            if (wK === KK && (wK = 10), 10 !== wK || iK) return EK(this, wK, iK);
            for (var pK, aK = this.value, AK = aK.length, XK = String(aK[--AK]); --AK >= 0;) pK = String(aK[AK]), XK += "0000000".slice(pK.length) + pK;
            return (this.sign ? "-" : "") + XK
          }, QK.prototype.toString = function(wK, iK) {
            return wK === KK && (wK = 10), 10 != wK || iK ? EK(this, wK, iK) : String(this.value)
          }, WK.prototype.toString = QK.prototype.toString, WK.prototype.toJSON = rK.prototype.toJSON = QK.prototype.toJSON = function() {
            return this.toString()
          }, rK.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, rK.prototype.toJSNumber = rK.prototype.valueOf, QK.prototype.valueOf = function() {
            return this.value
          }, QK.prototype.toJSNumber = QK.prototype.valueOf, WK.prototype.valueOf = WK.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var nK = 0; nK < 1e3; nK++) VK[nK] = lK(nK), nK > 0 && (VK[-nK] = lK(-nK));
          return VK.one = VK[1], VK.zero = VK[0], VK.minusOne = VK[-1], VK.max = yK, VK.min = zK, VK.gcd = SK, VK.lcm = function(KK, wK) {
            return KK = lK(KK).abs(), wK = lK(wK).abs(), KK.divide(SK(KK, wK)).multiply(wK)
          }, VK.isInstance = function(KK) {
            return KK instanceof rK || KK instanceof QK || KK instanceof WK
          }, VK.randBetween = function(KK, wK, pK) {
            KK = lK(KK), wK = lK(wK);
            var aK = pK || Math.random,
              AK = zK(KK, wK),
              XK = yK(KK, wK).subtract(AK).add(1);
            if (XK.isSmall) return AK.add(Math.floor(aK() * XK));
            for (var rK = GK(XK, iK).value, QK = [], WK = !0, UK = 0; UK < rK.length; UK++) {
              var vK = WK ? rK[UK] + (UK + 1 < rK.length ? rK[UK + 1] / iK : 0) : iK,
                sK = RK(aK() * vK);
              QK.push(sK), sK < rK[UK] && (WK = !1)
            }
            return AK.add(VK.fromArray(QK, iK, !1))
          }, VK.fromArray = function(KK, wK, iK) {
            return TK(KK.map(lK), lK(wK || 10), iK)
          }, VK
        }();
        KK.hasOwnProperty("exports") && (KK.exports = wK)
      }(ei)), ei.exports),
      Fi = AK(oi);

    function Zi(KK, wK, iK) {
      let pK = 0;
      for (let aK = 0; aK < iK; aK++) {
        const iK = KK[wK + aK];
        if (void 0 === iK) break;
        pK += iK * 16 ** aK
      }
      return pK
    }

    function xi(KK) {
      const wK = [];
      for (let iK = 0; iK < KK.length; iK++) {
        let pK = Number(KK[iK]);
        for (let KK = 0; pK || KK < wK.length; KK++) pK += 10 * (wK[KK] || 0), wK[KK] = pK % 16, pK = (pK - wK[KK]) / 16
      }
      return wK
    }
    class yi {
      static fromString(KK) {
        return new yi(function(KK) {
          const wK = xi(KK),
            iK = Array(4);
          for (let pK = 0; pK < 4; pK++) iK[3 - pK] = Zi(wK, 4 * pK, 4);
          return iK
        }(KK), KK)
      }
      static fromBit(KK) {
        const wK = Array(4),
          iK = Math.floor(KK / 16);
        for (let pK = 0; pK < 4; pK++) wK[3 - pK] = pK === iK ? 1 << KK - 16 * iK : 0;
        return new yi(wK)
      }
      constructor(KK, wK) {
        this.parts = KK, this.str = wK
      }
      and(KK) {
        let {
          parts: wK
        } = KK;
        return new yi(this.parts.map(((KK, iK) => KK & wK[iK])))
      }
      or(KK) {
        let {
          parts: wK
        } = KK;
        return new yi(this.parts.map(((KK, iK) => KK | wK[iK])))
      }
      xor(KK) {
        let {
          parts: wK
        } = KK;
        return new yi(this.parts.map(((KK, iK) => KK ^ wK[iK])))
      }
      not() {
        return new yi(this.parts.map((KK => ~KK)))
      }
      equals(KK) {
        let {
          parts: wK
        } = KK;
        return this.parts.every(((KK, iK) => KK === wK[iK]))
      }
      toString() {
        if (null != this.str) return this.str;
        const KK = new Array(16);
        return this.parts.forEach(((wK, iK) => {
          const pK = xi(wK.toString());
          for (let aK = 0; aK < 4; aK++) KK[aK + 4 * iK] = pK[3 - aK] || 0
        })), this.str = Fi.fromArray(KK, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const zi = function() {
      try {
        return BigInt, !0
      } catch (KK) {
        return !1
      }
    }();
    zi && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Si = {},
      mi = zi ? function(KK) {
        return BigInt(KK)
      } : function(KK) {
        return KK instanceof yi ? KK : ("number" === typeof KK && (KK = KK.toString()), null != Si[KK] || (Si[KK] = yi.fromString(KK)), Si[KK])
      },
      Ti = mi(0),
      Gi = zi ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti)
      } : function() {
        let KK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti).and(KK)
      },
      Ei = zi ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti)
      } : function() {
        let KK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti).or(KK)
      },
      ki = zi ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti)
      } : function() {
        let KK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti).xor(KK)
      },
      li = zi ? function(KK, wK) {
        return KK === wK
      } : function(KK, wK) {
        return null == KK || null == wK ? KK == wK : KK.equals(wK)
      };
    var ni, Bi, Kp, wp, ip = {
      combine: function() {
        let KK = arguments.length <= 0 ? void 0 : arguments[0];
        for (let wK = 1; wK < arguments.length; wK++) KK = Ei(KK, wK < 0 || arguments.length <= wK ? void 0 : arguments[wK]);
        return KK
      },
      add: function(KK, wK) {
        return wK === Ti ? KK : Ei(KK, wK)
      },
      remove: function(KK, wK) {
        return wK === Ti ? KK : ki(KK, Gi(KK, wK))
      },
      filter: Gi,
      invert: zi ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ti).not()
      },
      has: function(KK, wK) {
        return li(Gi(KK, wK), wK)
      },
      hasAny: function(KK, wK) {
        return !li(Gi(KK, wK), Ti)
      },
      equals: li,
      deserialize: mi,
      getFlag: zi ? function(KK) {
        return BigInt(1) << BigInt(KK)
      } : function(KK) {
        return yi.fromBit(KK)
      }
    };
    ! function(KK) {
      KK[KK.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", KK[KK.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", KK[KK.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", KK[KK.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", KK[KK.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", KK[KK.RATELIMITED = 4002] = "RATELIMITED", KK[KK.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", KK[KK.INVALID_VERSION = 4004] = "INVALID_VERSION", KK[KK.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(ni || (ni = {})),
    function(KK) {
      KK[KK.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", KK[KK.INVALID_COMMAND = 4002] = "INVALID_COMMAND", KK[KK.INVALID_GUILD = 4003] = "INVALID_GUILD", KK[KK.INVALID_EVENT = 4004] = "INVALID_EVENT", KK[KK.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", KK[KK.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", KK[KK.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", KK[KK.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", KK[KK.INVALID_TOKEN = 4009] = "INVALID_TOKEN", KK[KK.INVALID_USER = 4010] = "INVALID_USER"
    }(Bi || (Bi = {})),
    function(KK) {
      KK.LANDSCAPE = "landscape", KK.PORTRAIT = "portrait"
    }(Kp || (Kp = {})),
    function(KK) {
      KK.MOBILE = "mobile", KK.DESKTOP = "desktop"
    }(wp || (wp = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: ip.getFlag(0),
      KICK_MEMBERS: ip.getFlag(1),
      BAN_MEMBERS: ip.getFlag(2),
      ADMINISTRATOR: ip.getFlag(3),
      MANAGE_CHANNELS: ip.getFlag(4),
      MANAGE_GUILD: ip.getFlag(5),
      ADD_REACTIONS: ip.getFlag(6),
      VIEW_AUDIT_LOG: ip.getFlag(7),
      PRIORITY_SPEAKER: ip.getFlag(8),
      STREAM: ip.getFlag(9),
      VIEW_CHANNEL: ip.getFlag(10),
      SEND_MESSAGES: ip.getFlag(11),
      SEND_TTS_MESSAGES: ip.getFlag(12),
      MANAGE_MESSAGES: ip.getFlag(13),
      EMBED_LINKS: ip.getFlag(14),
      ATTACH_FILES: ip.getFlag(15),
      READ_MESSAGE_HISTORY: ip.getFlag(16),
      MENTION_EVERYONE: ip.getFlag(17),
      USE_EXTERNAL_EMOJIS: ip.getFlag(18),
      VIEW_GUILD_INSIGHTS: ip.getFlag(19),
      CONNECT: ip.getFlag(20),
      SPEAK: ip.getFlag(21),
      MUTE_MEMBERS: ip.getFlag(22),
      DEAFEN_MEMBERS: ip.getFlag(23),
      MOVE_MEMBERS: ip.getFlag(24),
      USE_VAD: ip.getFlag(25),
      CHANGE_NICKNAME: ip.getFlag(26),
      MANAGE_NICKNAMES: ip.getFlag(27),
      MANAGE_ROLES: ip.getFlag(28),
      MANAGE_WEBHOOKS: ip.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: ip.getFlag(30),
      USE_APPLICATION_COMMANDS: ip.getFlag(31),
      REQUEST_TO_SPEAK: ip.getFlag(32),
      MANAGE_EVENTS: ip.getFlag(33),
      MANAGE_THREADS: ip.getFlag(34),
      CREATE_PUBLIC_THREADS: ip.getFlag(35),
      CREATE_PRIVATE_THREADS: ip.getFlag(36),
      USE_EXTERNAL_STICKERS: ip.getFlag(37),
      SEND_MESSAGES_IN_THREADS: ip.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: ip.getFlag(39),
      MODERATE_MEMBERS: ip.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: ip.getFlag(41),
      USE_SOUNDBOARD: ip.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: ip.getFlag(43),
      CREATE_EVENTS: ip.getFlag(44),
      USE_EXTERNAL_SOUNDS: ip.getFlag(45),
      SEND_VOICE_MESSAGES: ip.getFlag(46),
      SEND_POLLS: ip.getFlag(49),
      USE_EXTERNAL_APPS: ip.getFlag(50)
    });

    function pp(KK) {
      return Di((wK => {
        var iK;
        const [pK] = null !== (iK = Object.entries(KK).find((KK => {
          let [, iK] = KK;
          return iK === wK
        }))) && void 0 !== iK ? iK : [];
        return null != wK && void 0 === pK ? KK.UNHANDLED : wK
      }), kw().or(lw()))
    }

    function ap(KK) {
      const wK = Tw().transform((wK => {
        const iK = KK.safeParse(wK);
        return iK.success ? iK.data : KK._def.defaultValue()
      }));
      return wK.overlayType = KK, wK
    }
    const Ap = fi.object({
        image_url: fi.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Xp = fi.object({
        mediaUrl: fi.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Vp = fi.object({
        access_token: fi.union([fi.string(), fi.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      rp = fi.object({
        access_token: fi.string(),
        user: fi.object({
          username: fi.string(),
          discriminator: fi.string(),
          id: fi.string(),
          avatar: fi.union([fi.string(), fi.null()]).optional(),
          public_flags: fi.number(),
          global_name: fi.union([fi.string(), fi.null()]).optional()
        }),
        scopes: fi.array(ap(fi.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(fi.literal(-1)).default(-1))),
        expires: fi.string(),
        application: fi.object({
          description: fi.string(),
          icon: fi.union([fi.string(), fi.null()]).optional(),
          id: fi.string(),
          rpc_origins: fi.array(fi.string()).optional(),
          name: fi.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Qp = fi.object({
        participants: fi.array(fi.object({
          id: fi.string(),
          username: fi.string(),
          global_name: fi.union([fi.string(), fi.null()]).optional(),
          discriminator: fi.string(),
          avatar: fi.union([fi.string(), fi.null()]).optional(),
          flags: fi.number(),
          bot: fi.boolean(),
          avatar_decoration_data: fi.union([fi.object({
            asset: fi.union([fi.string(), fi.null()]).optional(),
            skuId: fi.string().optional(),
            expiresAt: fi.number().optional()
          }), fi.null()]).optional(),
          premium_type: fi.union([fi.number(), fi.null()]).optional(),
          nickname: fi.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Wp = fi.object({
        command: fi.string(),
        options: fi.array(fi.object({
          name: fi.string(),
          value: fi.string()
        })).optional(),
        content: fi.string().max(2e3).optional(),
        require_launch_channel: fi.boolean().optional(),
        preview_image: fi.object({
          height: fi.number(),
          url: fi.string(),
          width: fi.number()
        }).optional(),
        components: fi.array(fi.object({
          type: fi.literal(1),
          components: fi.array(fi.object({
            type: fi.literal(2),
            style: fi.number().gte(1).lte(5),
            label: fi.string().max(80).optional(),
            custom_id: fi.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: fi.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Up = fi.object({
        success: fi.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      vp = fi.object({
        custom_id: fi.string().max(64).optional(),
        message: fi.string().max(1e3),
        link_id: fi.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      sp = fi.object({
        success: fi.boolean(),
        didCopyLink: fi.boolean(),
        didSendMessage: fi.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      jp = fi.object({
        relationships: fi.array(fi.object({
          type: fi.number(),
          user: fi.object({
            id: fi.string(),
            username: fi.string(),
            global_name: fi.union([fi.string(), fi.null()]).optional(),
            discriminator: fi.string(),
            avatar: fi.union([fi.string(), fi.null()]).optional(),
            flags: fi.number(),
            bot: fi.boolean(),
            avatar_decoration_data: fi.union([fi.object({
              asset: fi.union([fi.string(), fi.null()]).optional(),
              skuId: fi.string().optional(),
              expiresAt: fi.number().optional()
            }), fi.null()]).optional(),
            premium_type: fi.union([fi.number(), fi.null()]).optional()
          }),
          presence: fi.object({
            status: fi.string(),
            activity: fi.union([fi.object({
              session_id: fi.string().optional(),
              type: fi.number().optional(),
              name: fi.string(),
              url: fi.union([fi.string(), fi.null()]).optional(),
              application_id: fi.string().optional(),
              status_display_type: fi.number().optional(),
              state: fi.string().optional(),
              state_url: fi.string().optional(),
              details: fi.string().optional(),
              details_url: fi.string().optional(),
              emoji: fi.union([fi.object({
                name: fi.string(),
                id: fi.union([fi.string(), fi.null()]).optional(),
                animated: fi.union([fi.boolean(), fi.null()]).optional()
              }), fi.null()]).optional(),
              assets: fi.object({
                large_image: fi.string().optional(),
                large_text: fi.string().optional(),
                large_url: fi.string().optional(),
                small_image: fi.string().optional(),
                small_text: fi.string().optional(),
                small_url: fi.string().optional()
              }).optional(),
              timestamps: fi.object({
                start: fi.number().optional(),
                end: fi.number().optional()
              }).optional(),
              party: fi.object({
                id: fi.string().optional(),
                size: fi.array(fi.number()).min(2).max(2).optional(),
                privacy: fi.number().optional()
              }).optional(),
              secrets: fi.object({
                match: fi.string().optional(),
                join: fi.string().optional()
              }).optional(),
              sync_id: fi.string().optional(),
              created_at: fi.number().optional(),
              instance: fi.boolean().optional(),
              flags: fi.number().optional(),
              metadata: fi.object({}).optional(),
              platform: fi.string().optional(),
              supported_platforms: fi.array(fi.string()).optional(),
              buttons: fi.array(fi.string()).optional(),
              hangStatus: fi.string().optional()
            }), fi.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      tp = fi.object({
        user_id: fi.string(),
        content: fi.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Rp = fi.object({
        id: fi.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      cp = fi.union([fi.object({
        id: fi.string(),
        username: fi.string(),
        global_name: fi.union([fi.string(), fi.null()]).optional(),
        discriminator: fi.string(),
        avatar: fi.union([fi.string(), fi.null()]).optional(),
        flags: fi.number(),
        bot: fi.boolean(),
        avatar_decoration_data: fi.union([fi.object({
          asset: fi.union([fi.string(), fi.null()]).optional(),
          skuId: fi.string().optional(),
          expiresAt: fi.number().optional()
        }), fi.null()]).optional(),
        premium_type: fi.union([fi.number(), fi.null()]).optional()
      }), fi.null()]),
      Pp = fi.object({
        quest_id: fi.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Yp = fi.object({
        quest_id: fi.string(),
        is_enrolled: fi.boolean(),
        enrolled_at: fi.union([fi.string(), fi.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      qp = fi.object({
        quest_id: fi.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      gp = fi.object({
        success: fi.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Ip = fi.object({
        quest_id: fi.string(),
        enrolled_at: fi.union([fi.string(), fi.null()]).optional(),
        completed_at: fi.union([fi.string(), fi.null()]).optional(),
        external_cta_url: fi.string()
      }).describe('Response for "GET_QUEST" Command'),
      Lp = fi.object({
        ticket: fi.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Hp;
    ! function(KK) {
      KK.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", KK.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", KK.AUTHENTICATE = "AUTHENTICATE", KK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", KK.SHARE_INTERACTION = "SHARE_INTERACTION", KK.SHARE_LINK = "SHARE_LINK", KK.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", KK.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", KK.GET_USER = "GET_USER", KK.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", KK.QUEST_START_TIMER = "QUEST_START_TIMER", KK.GET_QUEST = "GET_QUEST", KK.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Hp || (Hp = {}));
    const hp = fi.object({}).optional().nullable(),
      Np = fi.void(),
      bp = {
        [Hp.INITIATE_IMAGE_UPLOAD]: {
          request: Np,
          response: Ap
        },
        [Hp.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Xp,
          response: hp
        },
        [Hp.AUTHENTICATE]: {
          request: Vp,
          response: rp
        },
        [Hp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Np,
          response: Qp
        },
        [Hp.SHARE_INTERACTION]: {
          request: Wp,
          response: Up
        },
        [Hp.SHARE_LINK]: {
          request: vp,
          response: sp
        },
        [Hp.GET_RELATIONSHIPS]: {
          request: Np,
          response: jp
        },
        [Hp.INVITE_USER_EMBEDDED]: {
          request: tp,
          response: hp
        },
        [Hp.GET_USER]: {
          request: Rp,
          response: cp
        },
        [Hp.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Pp,
          response: Yp
        },
        [Hp.QUEST_START_TIMER]: {
          request: qp,
          response: gp
        },
        [Hp.GET_QUEST]: {
          request: Np,
          response: Ip
        },
        [Hp.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Np,
          response: Lp
        }
      },
      Cp = "DISPATCH";
    var Dp;
    ! function(KK) {
      KK.AUTHORIZE = "AUTHORIZE", KK.GET_GUILDS = "GET_GUILDS", KK.GET_GUILD = "GET_GUILD", KK.GET_CHANNEL = "GET_CHANNEL", KK.GET_CHANNELS = "GET_CHANNELS", KK.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", KK.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", KK.SUBSCRIBE = "SUBSCRIBE", KK.UNSUBSCRIBE = "UNSUBSCRIBE", KK.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", KK.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", KK.SET_ACTIVITY = "SET_ACTIVITY", KK.GET_SKUS = "GET_SKUS", KK.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", KK.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", KK.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", KK.START_PURCHASE = "START_PURCHASE", KK.SET_CONFIG = "SET_CONFIG", KK.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", KK.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", KK.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", KK.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", KK.CAPTURE_LOG = "CAPTURE_LOG", KK.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", KK.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", KK.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", KK.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", KK.AUTHENTICATE = "AUTHENTICATE", KK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", KK.GET_QUEST = "GET_QUEST", KK.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", KK.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", KK.GET_USER = "GET_USER", KK.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", KK.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", KK.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", KK.QUEST_START_TIMER = "QUEST_START_TIMER", KK.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", KK.SHARE_INTERACTION = "SHARE_INTERACTION", KK.SHARE_LINK = "SHARE_LINK"
    }(Dp || (Dp = {}));
    const Jp = Ui({
        cmd: kw(),
        data: Vi(),
        evt: Ai(),
        nonce: kw()
      }).passthrough(),
      Mp = (pp(Object.assign(Object.assign({}, rp.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), jp.shape.relationships.element),
      Op = Ui({
        id: kw(),
        username: kw(),
        discriminator: kw(),
        global_name: kw().optional().nullable(),
        avatar: kw().optional().nullable(),
        avatar_decoration_data: Ui({
          asset: kw(),
          sku_id: kw().optional()
        }).nullable(),
        bot: Ki(),
        flags: lw().optional().nullable(),
        premium_type: lw().optional().nullable()
      }),
      dp = Ui({
        user: Op,
        nick: kw().optional().nullable(),
        roles: Wi(kw()),
        joined_at: kw(),
        deaf: Ki(),
        mute: Ki()
      }),
      fp = Ui({
        user_id: kw(),
        nick: kw().optional().nullable(),
        guild_id: kw(),
        avatar: kw().optional().nullable(),
        avatar_decoration_data: Ui({
          asset: kw(),
          sku_id: kw().optional().nullable()
        }).optional().nullable(),
        color_string: kw().optional().nullable()
      }),
      ep = Ui({
        id: kw(),
        name: kw().optional().nullable(),
        roles: Wi(kw()).optional().nullable(),
        user: Op.optional().nullable(),
        require_colons: Ki().optional().nullable(),
        managed: Ki().optional().nullable(),
        animated: Ki().optional().nullable(),
        available: Ki().optional().nullable()
      }),
      op = Ui({
        mute: Ki(),
        deaf: Ki(),
        self_mute: Ki(),
        self_deaf: Ki(),
        suppress: Ki()
      }),
      Fp = Ui({
        mute: Ki(),
        nick: kw(),
        user: Op,
        voice_state: op,
        volume: lw()
      }),
      Zp = pp({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      xp = Ui({
        name: kw(),
        type: lw(),
        url: kw().optional().nullable(),
        created_at: lw().optional().nullable(),
        timestamps: Ui({
          start: lw(),
          end: lw()
        }).partial().optional().nullable(),
        application_id: kw().optional().nullable(),
        details: kw().optional().nullable(),
        details_url: kw().url().optional().nullable(),
        state: kw().optional().nullable(),
        state_url: kw().url().optional().nullable(),
        emoji: ep.optional().nullable(),
        party: Ui({
          id: kw().optional().nullable(),
          size: Wi(lw()).optional().nullable()
        }).optional().nullable(),
        assets: Ui({
          large_image: kw().nullable(),
          large_text: kw().nullable(),
          large_url: kw().url().optional().nullable(),
          small_image: kw().nullable(),
          small_text: kw().nullable(),
          small_url: kw().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Ui({
          join: kw(),
          match: kw()
        }).partial().optional().nullable(),
        instance: Ki().optional().nullable(),
        flags: lw().optional().nullable()
      }),
      yp = Ui({
        id: kw(),
        type: pp({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: kw(),
        deny: kw()
      }),
      zp = {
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
      Sp = Ui({
        id: kw(),
        type: pp(zp),
        guild_id: kw().optional().nullable(),
        position: lw().optional().nullable(),
        permission_overwrites: Wi(yp).optional().nullable(),
        name: kw().optional().nullable(),
        topic: kw().optional().nullable(),
        nsfw: Ki().optional().nullable(),
        last_message_id: kw().optional().nullable(),
        bitrate: lw().optional().nullable(),
        user_limit: lw().optional().nullable(),
        rate_limit_per_user: lw().optional().nullable(),
        recipients: Wi(Op).optional().nullable(),
        icon: kw().optional().nullable(),
        owner_id: kw().optional().nullable(),
        application_id: kw().optional().nullable(),
        parent_id: kw().optional().nullable(),
        last_pin_timestamp: kw().optional().nullable()
      }),
      mp = Ui({
        user: Op,
        guild_id: kw(),
        status: Zp,
        activities: Wi(xp),
        client_status: Ui({
          desktop: Zp,
          mobile: Zp,
          web: Zp
        }).partial()
      }),
      Tp = Ui({
        id: kw(),
        name: kw(),
        color: lw(),
        hoist: Ki(),
        position: lw(),
        permissions: kw(),
        managed: Ki(),
        mentionable: Ki()
      }),
      Gp = (Ui({
        id: kw(),
        name: kw(),
        owner_id: kw(),
        icon: kw().nullable(),
        icon_hash: kw().optional().nullable(),
        splash: kw().nullable(),
        discovery_splash: kw().nullable(),
        owner: Ki().optional().nullable(),
        permissions: kw().optional().nullable(),
        region: kw(),
        afk_channel_id: kw().nullable(),
        afk_timeout: lw(),
        widget_enabled: Ki().optional().nullable(),
        widget_channel_id: kw().optional().nullable(),
        verification_level: lw(),
        default_message_notifications: lw(),
        explicit_content_filter: lw(),
        roles: Wi(Tp),
        emojis: Wi(ep),
        features: Wi(kw()),
        mfa_level: lw(),
        application_id: kw().nullable(),
        system_channel_id: kw().nullable(),
        system_channel_flags: lw(),
        rules_channel_id: kw().nullable(),
        joined_at: kw().optional().nullable(),
        large: Ki().optional().nullable(),
        unavailable: Ki().optional().nullable(),
        member_count: lw().optional().nullable(),
        voice_states: Wi(op).optional().nullable(),
        members: Wi(dp).optional().nullable(),
        channels: Wi(Sp).optional().nullable(),
        presences: Wi(mp).optional().nullable(),
        max_presences: lw().optional().nullable(),
        max_members: lw().optional().nullable(),
        vanity_url_code: kw().nullable(),
        description: kw().nullable(),
        banner: kw().nullable(),
        premium_tier: lw(),
        premium_subscription_count: lw().optional().nullable(),
        preferred_locale: kw(),
        public_updates_channel_id: kw().nullable(),
        max_video_channel_users: lw().optional().nullable(),
        approximate_member_count: lw().optional().nullable(),
        approximate_presence_count: lw().optional().nullable()
      }), Ui({
        id: kw(),
        guild_id: kw(),
        type: lw(),
        name: kw()
      })),
      Ep = Ui({
        id: kw(),
        filename: kw(),
        size: lw(),
        url: kw(),
        proxy_url: kw(),
        height: lw().optional().nullable(),
        width: lw().optional().nullable()
      }),
      kp = Ui({
        text: kw(),
        icon_url: kw().optional().nullable(),
        proxy_icon_url: kw().optional().nullable()
      }),
      lp = Ui({
        url: kw().optional().nullable(),
        proxy_url: kw().optional().nullable(),
        height: lw().optional().nullable(),
        width: lw().optional().nullable()
      }),
      np = lp.omit({
        proxy_url: !0
      }),
      Bp = Ui({
        name: kw().optional().nullable(),
        url: kw().optional().nullable()
      }),
      Ka = Ui({
        name: kw().optional().nullable(),
        url: kw().optional().nullable(),
        icon_url: kw().optional().nullable(),
        proxy_icon_url: kw().optional().nullable()
      }),
      wa = Ui({
        name: kw(),
        value: kw(),
        inline: Ki()
      }),
      ia = Ui({
        title: kw().optional().nullable(),
        type: kw().optional().nullable(),
        description: kw().optional().nullable(),
        url: kw().optional().nullable(),
        timestamp: kw().optional().nullable(),
        color: lw().optional().nullable(),
        footer: kp.optional().nullable(),
        image: lp.optional().nullable(),
        thumbnail: lp.optional().nullable(),
        video: np.optional().nullable(),
        provider: Bp.optional().nullable(),
        author: Ka.optional().nullable(),
        fields: Wi(wa).optional().nullable()
      }),
      pa = Ui({
        count: lw(),
        me: Ki(),
        emoji: ep
      }),
      aa = Ui({
        type: lw(),
        party_id: kw().optional().nullable()
      }),
      Aa = Ui({
        id: kw(),
        cover_image: kw().optional().nullable(),
        description: kw(),
        icon: kw().optional().nullable(),
        name: kw()
      }),
      Xa = Ui({
        message_id: kw().optional().nullable(),
        channel_id: kw().optional().nullable(),
        guild_id: kw().optional().nullable()
      }),
      Va = Ui({
        id: kw(),
        channel_id: kw(),
        guild_id: kw().optional().nullable(),
        author: Op.optional().nullable(),
        member: dp.optional().nullable(),
        content: kw(),
        timestamp: kw(),
        edited_timestamp: kw().optional().nullable(),
        tts: Ki(),
        mention_everyone: Ki(),
        mentions: Wi(Op),
        mention_roles: Wi(kw()),
        mention_channels: Wi(Gp),
        attachments: Wi(Ep),
        embeds: Wi(ia),
        reactions: Wi(pa).optional().nullable(),
        nonce: si([kw(), lw()]).optional().nullable(),
        pinned: Ki(),
        webhook_id: kw().optional().nullable(),
        type: lw(),
        activity: aa.optional().nullable(),
        application: Aa.optional().nullable(),
        message_reference: Xa.optional().nullable(),
        flags: lw().optional().nullable(),
        stickers: Wi(Vi()).optional().nullable(),
        referenced_message: Vi().optional().nullable()
      }),
      ra = Ui({
        id: kw(),
        name: kw()
      }),
      Qa = Ui({
        type: pp({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: lw(),
        name: kw()
      }),
      Wa = Ui({
        type: pp({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: Ki(),
        threshold: lw(),
        shortcut: Wi(Qa),
        delay: lw()
      }),
      Ua = Ui({
        device_id: kw(),
        volume: lw(),
        available_devices: Wi(ra)
      }),
      va = (Ui({
        type: pp({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: kw(),
        vendor: Ui({
          name: kw(),
          url: kw()
        }),
        model: Ui({
          name: kw(),
          url: kw()
        }),
        related: Wi(kw()),
        echo_cancellation: Ki().optional().nullable(),
        noise_suppression: Ki().optional().nullable(),
        automatic_gain_control: Ki().optional().nullable(),
        hardware_mute: Ki().optional().nullable()
      }), Ui({
        id: kw(),
        name: kw(),
        type: pp({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Ui({
          amount: lw(),
          currency: kw()
        }),
        application_id: kw(),
        flags: lw(),
        release_date: kw().nullable()
      })),
      sa = Ui({
        id: kw(),
        sku_id: kw(),
        application_id: kw(),
        user_id: kw(),
        gift_code_flags: lw(),
        type: pp({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: kw().optional().nullable(),
        branches: Wi(kw()).optional().nullable(),
        starts_at: kw().optional().nullable(),
        ends_at: kw().optional().nullable(),
        parent_id: kw().optional().nullable(),
        consumed: Ki().optional().nullable(),
        deleted: Ki().optional().nullable(),
        gift_code_batch_id: kw().optional().nullable()
      }),
      ja = (pp({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), pp({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      ta = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Ra = (pp(ta), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      ca = (pp(Ra), "ERROR");
    var Pa;
    ! function(KK) {
      KK.READY = "READY", KK.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", KK.SPEAKING_START = "SPEAKING_START", KK.SPEAKING_STOP = "SPEAKING_STOP", KK.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", KK.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", KK.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", KK.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", KK.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", KK.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", KK.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", KK.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", KK.ACTIVITY_JOIN = "ACTIVITY_JOIN", KK.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Pa || (Pa = {}));
    const ua = Jp.extend({
        evt: Li(Pa),
        nonce: kw().nullable(),
        cmd: gi(Cp),
        data: Ui({}).passthrough()
      }),
      Ya = Jp.extend({
        evt: gi(ca),
        data: Ui({
          code: lw(),
          message: kw().optional()
        }).passthrough(),
        cmd: Li(Dp),
        nonce: kw().nullable()
      }),
      qa = ua.extend({
        evt: kw()
      }),
      ga = si([ua, qa, Ya]);
    const Ia = {
      [Pa.READY]: {
        payload: ua.extend({
          evt: gi(Pa.READY),
          data: Ui({
            v: lw(),
            config: Ui({
              cdn_host: kw().optional(),
              api_endpoint: kw(),
              environment: kw()
            }),
            user: Ui({
              id: kw(),
              username: kw(),
              discriminator: kw(),
              avatar: kw().optional()
            }).optional()
          })
        })
      },
      [Pa.VOICE_STATE_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.VOICE_STATE_UPDATE),
          data: Fp
        }),
        subscribeArgs: Ui({
          channel_id: kw()
        })
      },
      [Pa.SPEAKING_START]: {
        payload: ua.extend({
          evt: gi(Pa.SPEAKING_START),
          data: Ui({
            lobby_id: kw().optional(),
            channel_id: kw().optional(),
            user_id: kw()
          })
        }),
        subscribeArgs: Ui({
          lobby_id: kw().nullable().optional(),
          channel_id: kw().nullable().optional()
        })
      },
      [Pa.SPEAKING_STOP]: {
        payload: ua.extend({
          evt: gi(Pa.SPEAKING_STOP),
          data: Ui({
            lobby_id: kw().optional(),
            channel_id: kw().optional(),
            user_id: kw()
          })
        }),
        subscribeArgs: Ui({
          lobby_id: kw().nullable().optional(),
          channel_id: kw().nullable().optional()
        })
      },
      [Pa.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Ui({
            layout_mode: pp(Ra)
          })
        })
      },
      [Pa.ORIENTATION_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.ORIENTATION_UPDATE),
          data: Ui({
            screen_orientation: pp(ta),
            orientation: Li(Kp)
          })
        })
      },
      [Pa.CURRENT_USER_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.CURRENT_USER_UPDATE),
          data: Op
        })
      },
      [Pa.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.CURRENT_GUILD_MEMBER_UPDATE),
          data: fp
        }),
        subscribeArgs: Ui({
          guild_id: kw()
        })
      },
      [Pa.ENTITLEMENT_CREATE]: {
        payload: ua.extend({
          evt: gi(Pa.ENTITLEMENT_CREATE),
          data: Ui({
            entitlement: sa
          })
        })
      },
      [Pa.THERMAL_STATE_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.THERMAL_STATE_UPDATE),
          data: Ui({
            thermal_state: ja
          })
        })
      },
      [Pa.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Ui({
            participants: Qp.shape.participants
          })
        })
      },
      [Pa.RELATIONSHIP_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.RELATIONSHIP_UPDATE),
          data: Mp
        })
      },
      [Pa.ACTIVITY_JOIN]: {
        payload: ua.extend({
          evt: gi(Pa.ACTIVITY_JOIN),
          data: Ui({
            applicationId: kw(),
            secret: kw()
          })
        })
      },
      [Pa.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: ua.extend({
          evt: gi(Pa.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Ui({
            quest_id: kw(),
            is_enrolled: Ki(),
            enrolled_at: kw().date()
          })
        })
      }
    };
    const La = Ui({}).nullable(),
      Ha = Ui({
        code: kw()
      }),
      ha = Ui({
        guilds: Wi(Ui({
          id: kw(),
          name: kw()
        }))
      }),
      Na = Ui({
        id: kw(),
        name: kw(),
        icon_url: kw().optional(),
        members: Wi(dp)
      }),
      ba = Ui({
        id: kw(),
        type: pp(zp),
        guild_id: kw().optional().nullable(),
        name: kw().optional().nullable(),
        topic: kw().optional().nullable(),
        bitrate: lw().optional().nullable(),
        user_limit: lw().optional().nullable(),
        position: lw().optional().nullable(),
        voice_states: Wi(Fp),
        messages: Wi(Va)
      }),
      Ca = Ui({
        channels: Wi(Sp)
      }),
      Da = (ba.nullable(), ba.nullable()),
      Ja = ba.nullable(),
      Ma = (Ui({
        input: Ua,
        output: Ua,
        mode: Wa,
        automatic_gain_control: Ki(),
        echo_cancellation: Ki(),
        noise_suppression: Ki(),
        qos: Ki(),
        silence_warning: Ki(),
        deaf: Ki(),
        mute: Ki()
      }), Ui({
        evt: kw()
      })),
      Oa = Ui({
        shortcut: Qa
      }),
      da = xp,
      fa = Ui({
        skus: Wi(va)
      }),
      ea = Ui({
        entitlements: Wi(sa)
      }),
      oa = Wi(sa).nullable(),
      Fa = Ui({
        use_interactive_pip: Ki()
      }),
      Za = Ui({
        locale: kw()
      }),
      xa = Ui({
        enabled: Ki()
      }),
      ya = Ui({
        permissions: Bw().or(kw())
      }),
      za = ap(Ui({
        opened: Ki().or(Ai())
      }).default({
        opened: null
      })),
      Sa = Ui({
        iosKeyboardResizesView: bi(Ki())
      }),
      ma = Jp.extend({
        cmd: Li(Dp),
        evt: Ai()
      });

    function Ta(KK) {
      let {
        cmd: wK,
        data: iK
      } = KK;
      switch (wK) {
        case Dp.AUTHORIZE:
          return Ha.parse(iK);
        case Dp.CAPTURE_SHORTCUT:
          return Oa.parse(iK);
        case Dp.ENCOURAGE_HW_ACCELERATION:
          return xa.parse(iK);
        case Dp.GET_CHANNEL:
          return ba.parse(iK);
        case Dp.GET_CHANNELS:
          return Ca.parse(iK);
        case Dp.GET_CHANNEL_PERMISSIONS:
          return ya.parse(iK);
        case Dp.GET_GUILD:
          return Na.parse(iK);
        case Dp.GET_GUILDS:
          return ha.parse(iK);
        case Dp.GET_PLATFORM_BEHAVIORS:
          return Sa.parse(iK);
        case Dp.GET_CHANNEL:
          return ba.parse(iK);
        case Dp.SELECT_TEXT_CHANNEL:
          return Ja.parse(iK);
        case Dp.SELECT_VOICE_CHANNEL:
          return Da.parse(iK);
        case Dp.SET_ACTIVITY:
          return da.parse(iK);
        case Dp.GET_SKUS_EMBEDDED:
          return fa.parse(iK);
        case Dp.GET_ENTITLEMENTS_EMBEDDED:
          return ea.parse(iK);
        case Dp.SET_CONFIG:
          return Fa.parse(iK);
        case Dp.START_PURCHASE:
          return oa.parse(iK);
        case Dp.SUBSCRIBE:
        case Dp.UNSUBSCRIBE:
          return Ma.parse(iK);
        case Dp.USER_SETTINGS_GET_LOCALE:
          return Za.parse(iK);
        case Dp.OPEN_EXTERNAL_LINK:
          return za.parse(iK);
        case Dp.SET_ORIENTATION_LOCK_STATE:
        case Dp.SET_CERTIFIED_DEVICES:
        case Dp.SEND_ANALYTICS_EVENT:
        case Dp.OPEN_INVITE_DIALOG:
        case Dp.CAPTURE_LOG:
        case Dp.GET_SKUS:
        case Dp.GET_ENTITLEMENTS:
          return La.parse(iK);
        case Dp.AUTHENTICATE:
        case Dp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Dp.GET_QUEST:
        case Dp.GET_QUEST_ENROLLMENT_STATUS:
        case Dp.GET_RELATIONSHIPS:
        case Dp.GET_USER:
        case Dp.INITIATE_IMAGE_UPLOAD:
        case Dp.INVITE_USER_EMBEDDED:
        case Dp.OPEN_SHARE_MOMENT_DIALOG:
        case Dp.QUEST_START_TIMER:
        case Dp.REQUEST_PROXY_TICKET_REFRESH:
        case Dp.SHARE_INTERACTION:
        case Dp.SHARE_LINK:
          const {
            response: KK
          } = bp[wK];
          return KK.parse(iK);
        default:
          ! function(KK, wK) {
            throw wK
          }(0, new Error(`Unrecognized command ${wK}`))
      }
    }
    Ui({
      frame_id: kw(),
      platform: Li(wp).optional().nullable()
    }), Ui({
      v: gi(1),
      encoding: gi("json").optional(),
      client_id: kw(),
      frame_id: kw()
    });
    const Ga = Ui({
        code: lw(),
        message: kw().optional()
      }),
      Ea = Ui({
        evt: kw().nullable(),
        nonce: kw().nullable(),
        data: Vi().nullable(),
        cmd: kw()
      }).passthrough();

    function ka(KK) {
      const wK = Ea.parse(KK);
      return null != wK.evt ? wK.evt === ca ? Ya.parse(wK) : function(KK) {
        const wK = KK.evt;
        if (!(wK in Pa)) throw new Error(`Unrecognized event type ${KK.evt}`);
        return Ia[wK].payload.parse(KK)
      }(ga.parse(wK)) : function(KK) {
        return Object.assign(Object.assign({}, KK), {
          data: Ta(KK)
        })
      }(ma.passthrough().parse(wK))
    }

    function la(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const aK = Jp.extend({
        cmd: gi(wK),
        data: iK
      });
      return async iK => {
        const AK = await KK({
          cmd: wK,
          args: iK,
          transfer: pK(iK)
        });
        return aK.parse(AK).data
      }
    }

    function na(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const iK = bp[KK].response,
        pK = Jp.extend({
          cmd: gi(KK),
          data: iK
        });
      return iK => async aK => {
        const AK = await iK({
          cmd: KK,
          args: aK,
          transfer: wK(aK)
        });
        return pK.parse(AK).data
      }
    }
    const Ba = KK => la(KK, Dp.AUTHORIZE, Ha),
      KA = KK => la(KK, Dp.CAPTURE_LOG, La),
      wA = KK => la(KK, Dp.ENCOURAGE_HW_ACCELERATION, xa),
      iA = KK => la(KK, Dp.GET_CHANNEL, ba),
      pA = KK => la(KK, Dp.GET_ENTITLEMENTS_EMBEDDED, ea),
      aA = KK => la(KK, Dp.GET_SKUS_EMBEDDED, fa),
      AA = KK => la(KK, Dp.GET_CHANNEL_PERMISSIONS, ya),
      XA = KK => la(KK, Dp.GET_PLATFORM_BEHAVIORS, Sa),
      VA = KK => la(KK, Dp.OPEN_EXTERNAL_LINK, za),
      rA = KK => la(KK, Dp.OPEN_INVITE_DIALOG, La);
    xp.Lj({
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
      type: xp.shape.type.optional(),
      instance: xp.shape.instance.optional()
    }).nullable();
    const QA = KK => la(KK, Dp.SET_ACTIVITY, da),
      WA = KK => la(KK, Dp.SET_CONFIG, Fa);
    const UA = KK => ({
        lock_state: KK.lock_state,
        picture_in_picture_lock_state: KK.picture_in_picture_lock_state
      }),
      vA = KK => function(KK) {
        let {
          sendCommand: wK,
          cmd: iK,
          response: pK,
          fallbackTransform: aK,
          transferTransform: AK = () => {}
        } = KK;
        const XK = Jp.extend({
          cmd: gi(iK),
          data: pK
        });
        return async KK => {
          try {
            const pK = await wK({
              cmd: iK,
              args: KK,
              transfer: AK(KK)
            });
            return XK.parse(pK).data
          } catch (pK) {
            if (pK.code === Bi.INVALID_PAYLOAD) {
              const pK = aK(KK),
                VK = await wK({
                  cmd: iK,
                  args: pK,
                  transfer: AK(pK)
                });
              return XK.parse(VK).data
            }
            throw pK
          }
        }
      }({
        sendCommand: KK,
        cmd: Dp.SET_ORIENTATION_LOCK_STATE,
        response: La,
        fallbackTransform: UA
      }),
      sA = KK => la(KK, Dp.START_PURCHASE, oa),
      jA = KK => la(KK, Dp.USER_SETTINGS_GET_LOCALE, Za),
      tA = na(Hp.AUTHENTICATE),
      RA = na(Hp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      cA = na(Hp.GET_QUEST),
      PA = na(Hp.GET_QUEST_ENROLLMENT_STATUS),
      uA = na(Hp.GET_RELATIONSHIPS),
      YA = na(Hp.GET_USER),
      qA = na(Hp.INITIATE_IMAGE_UPLOAD),
      gA = na(Hp.INVITE_USER_EMBEDDED),
      IA = na(Hp.OPEN_SHARE_MOMENT_DIALOG),
      LA = na(Hp.QUEST_START_TIMER),
      HA = na(Hp.REQUEST_PROXY_TICKET_REFRESH),
      hA = na(Hp.SHARE_INTERACTION),
      NA = na(Hp.SHARE_LINK);
    class bA extends Error {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(wK), this.code = KK, this.message = wK, this.name = "Discord SDK Error"
      }
    }
    const CA = ["log", "warn", "debug", "info", "error"];
    var DA = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let JA;
    const MA = new Uint8Array(16);
    const OA = [];
    for (let gX = 0; gX < 256; ++gX) OA.push((gX + 256).toString(16).slice(1));

    function dA(KK, wK, iK) {
      if (DA.randomUUID && !wK && !KK) return DA.randomUUID();
      const pK = (KK = KK || {}).random ?? KK.rng?.() ?? function() {
        if (!JA) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          JA = crypto.getRandomValues.bind(crypto)
        }
        return JA(MA)
      }();
      if (pK.length < 16) throw new Error("Random bytes length must be >= 16");
      return pK[6] = 15 & pK[6] | 64, pK[8] = 63 & pK[8] | 128,
        function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (OA[KK[wK + 0]] + OA[KK[wK + 1]] + OA[KK[wK + 2]] + OA[KK[wK + 3]] + "-" + OA[KK[wK + 4]] + OA[KK[wK + 5]] + "-" + OA[KK[wK + 6]] + OA[KK[wK + 7]] + "-" + OA[KK[wK + 8]] + OA[KK[wK + 9]] + "-" + OA[KK[wK + 10]] + OA[KK[wK + 11]] + OA[KK[wK + 12]] + OA[KK[wK + 13]] + OA[KK[wK + 14]] + OA[KK[wK + 15]]).toLowerCase()
        }(pK)
    }
    var fA;
    ! function(KK) {
      KK[KK.HANDSHAKE = 0] = "HANDSHAKE", KK[KK.FRAME = 1] = "FRAME", KK[KK.CLOSE = 2] = "CLOSE", KK[KK.HELLO = 3] = "HELLO"
    }(fA || (fA = {}));
    const eA = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class oA {
      getTransfer(KK) {
        var wK;
        switch (KK.cmd) {
          case Dp.SUBSCRIBE:
          case Dp.UNSUBSCRIBE:
            return;
          default:
            return null !== (wK = KK.transfer) && void 0 !== wK ? wK : void 0
        }
      }
      constructor(KK, wK) {
        var iK;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new UK, this.pendingCommands = new Map, this.sendCommand = KK => {
            var wK;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const iK = dA();
            null === (wK = this.source) || void 0 === wK || wK.postMessage([fA.FRAME, Object.assign(Object.assign({}, KK), {
              nonce: iK
            })], this.sourceOrigin, this.getTransfer(KK));
            return new Promise(((KK, wK) => {
              this.pendingCommands.set(iK, {
                resolve: KK,
                reject: wK
              })
            }))
          }, this.commands = (iK = this.sendCommand, {
            authorize: Ba(iK),
            captureLog: KA(iK),
            encourageHardwareAcceleration: wA(iK),
            getChannel: iA(iK),
            getChannelPermissions: AA(iK),
            getEntitlements: pA(iK),
            getPlatformBehaviors: XA(iK),
            getSkus: aA(iK),
            openExternalLink: VA(iK),
            openInviteDialog: rA(iK),
            setActivity: QA(iK),
            setConfig: WA(iK),
            setOrientationLockState: vA(iK),
            startPurchase: sA(iK),
            userSettingsGetLocale: jA(iK),
            getInstanceConnectedParticipants: RA(iK),
            authenticate: tA(iK),
            getActivityInstanceConnectedParticipants: RA(iK),
            getQuest: cA(iK),
            getQuestEnrollmentStatus: PA(iK),
            getRelationships: uA(iK),
            getUser: YA(iK),
            initiateImageUpload: qA(iK),
            inviteUserEmbedded: gA(iK),
            openShareMomentDialog: IA(iK),
            questStartTimer: LA(iK),
            requestProxyTicketRefresh: HA(iK),
            shareInteraction: hA(iK),
            shareLink: NA(iK)
          }), this.handleMessage = KK => {
            if (!eA.has(KK.origin)) return;
            const wK = KK.data;
            if (!Array.isArray(wK)) return;
            const [iK, pK] = wK;
            switch (iK) {
              case fA.HELLO:
                return;
              case fA.CLOSE:
                return this.handleClose(pK);
              case fA.HANDSHAKE:
                return this.handleHandshake();
              case fA.FRAME:
                return this.handleFrame(pK);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = KK, this.configuration = null !== wK && void 0 !== wK ? wK : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = wp.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const pK = new URLSearchParams(this._getSearch()),
          aK = pK.get("frame_id");
        if (!aK) throw new Error("frame_id query param is not defined");
        this.frameId = aK;
        const AK = pK.get("instance_id");
        if (!AK) throw new Error("instance_id query param is not defined");
        this.instanceId = AK;
        const XK = pK.get("platform");
        if (!XK) throw new Error("platform query param is not defined");
        if (XK !== wp.DESKTOP && XK !== wp.MOBILE) throw new Error(`Invalid query param "platform" of "${XK}". Valid values are "${wp.DESKTOP}" or "${wp.MOBILE}"`);
        this.platform = XK, this.customId = pK.get("custom_id"), this.referrerId = pK.get("referrer_id"), this.guildId = pK.get("guild_id"), this.channelId = pK.get("channel_id"), this.locationId = pK.get("location_id"), this.mobileAppVersion = pK.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var KK;
          return [null !== (KK = window.parent.opener) && void 0 !== KK ? KK : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(KK, wK) {
        var iK;
        window.removeEventListener("message", this.handleMessage);
        const pK = dA();
        null === (iK = this.source) || void 0 === iK || iK.postMessage([fA.CLOSE, {
          code: KK,
          message: wK,
          nonce: pK
        }], this.sourceOrigin)
      }
      async subscribe(KK, wK) {
        for (var iK = arguments.length, pK = new Array(iK > 2 ? iK - 2 : 0), aK = 2; aK < iK; aK++) pK[aK - 2] = arguments[aK];
        const [AK] = pK, XK = this.eventBus.listenerCount(KK), VK = this.eventBus.on(KK, wK);
        return Object.values(Pa).includes(KK) && KK !== Pa.READY && 0 === XK && await this.sendCommand({
          cmd: Dp.SUBSCRIBE,
          args: AK,
          evt: KK
        }), VK
      }
      async unsubscribe(KK, wK) {
        for (var iK = arguments.length, pK = new Array(iK > 2 ? iK - 2 : 0), aK = 2; aK < iK; aK++) pK[aK - 2] = arguments[aK];
        const [AK] = pK;
        return KK !== Pa.READY && 1 === this.eventBus.listenerCount(KK) && await this.sendCommand({
          cmd: Dp.UNSUBSCRIBE,
          evt: KK,
          args: AK
        }), this.eventBus.off(KK, wK)
      }
      async ready() {
        this.isReady || await new Promise((KK => {
          this.eventBus.once(Pa.READY, KK)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (KK) {
          return -1
        }
        return -1
      }
      handshake() {
        var KK;
        const wK = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          iK = this.parseMajorMobileVersion();
        (this.platform === wp.DESKTOP || iK >= 250) && (wK.sdk_version = this.sdkVersion), null === (KK = this.source) || void 0 === KK || KK.postMessage([fA.HANDSHAKE, wK], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Pa.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const KK = (KK, wK) => {
          this.commands.captureLog({
            level: KK,
            message: wK
          })
        };
        CA.forEach((wK => {
          ! function(KK, wK, iK) {
            const pK = KK[wK],
              aK = KK;
            pK && (KK[wK] = function() {
              const KK = [].slice.call(arguments),
                AK = "" + KK.join(" ");
              iK(wK, AK), pK.apply(aK, KK)
            })
          }(console, wK, KK)
        }))
      }
      handleClose(KK) {
        Ga.parse(KK)
      }
      handleHandshake() {}
      handleFrame(KK) {
        var wK, iK;
        let pK;
        try {
          pK = ka(KK)
        } catch (aK) {
          return console.error("Failed to parse", KK), void console.error(aK)
        }
        if ("DISPATCH" === pK.cmd) this.eventBus.emit(pK.evt, pK.data);
        else {
          if (pK.evt === ca) {
            if (null != pK.nonce) return null === (wK = this.pendingCommands.get(pK.nonce)) || void 0 === wK || wK.reject(pK.data), void this.pendingCommands.delete(pK.nonce);
            this.eventBus.emit("error", new bA(pK.data.code, pK.data.message))
          }
          if (null == pK.nonce) return void console.error("Missing nonce", KK);
          null === (iK = this.pendingCommands.get(pK.nonce)) || void 0 === iK || iK.resolve(pK), this.pendingCommands.delete(pK.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var FA, ZA = 1e9,
      xA = !0,
      yA = "[DecimalError] ",
      zA = yA + "Invalid argument: ",
      SA = yA + "Exponent out of range: ",
      mA = Math.floor,
      TA = Math.pow,
      GA = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      EA = 1e7,
      kA = 9007199254740991,
      lA = mA(1286742750677284.5),
      nA = {};

    function BA(KK, wK) {
      var iK, pK, aK, AK, XK, VK, rK, QK, WK = KK.constructor,
        UK = WK.precision;
      if (!KK.s || !wK.s) return wK.s || (wK = new WK(KK)), xA ? QX(wK, UK) : wK;
      if (rK = KK.d, QK = wK.d, XK = KK.e, aK = wK.e, rK = rK.slice(), AK = XK - aK) {
        for (AK < 0 ? (pK = rK, AK = -AK, VK = QK.length) : (pK = QK, aK = XK, VK = rK.length), AK > (VK = (XK = Math.ceil(UK / 7)) > VK ? XK + 1 : VK + 1) && (AK = VK, pK.length = 1), pK.reverse(); AK--;) pK.push(0);
        pK.reverse()
      }
      for ((VK = rK.length) - (AK = QK.length) < 0 && (AK = VK, pK = QK, QK = rK, rK = pK), iK = 0; AK;) iK = (rK[--AK] = rK[AK] + QK[AK] + iK) / EA | 0, rK[AK] %= EA;
      for (iK && (rK.unshift(iK), ++aK), VK = rK.length; 0 == rK[--VK];) rK.pop();
      return wK.d = rK, wK.e = aK, xA ? QX(wK, UK) : wK
    }

    function KX(KK, wK, iK) {
      if (KK !== ~~KK || KK < wK || KK > iK) throw Error(zA + KK)
    }

    function wX(KK) {
      var wK, iK, pK, aK = KK.length - 1,
        AK = "",
        XK = KK[0];
      if (aK > 0) {
        for (AK += XK, wK = 1; wK < aK; wK++)(iK = 7 - (pK = KK[wK] + "").length) && (AK += XX(iK)), AK += pK;
        (iK = 7 - (pK = (XK = KK[wK]) + "").length) && (AK += XX(iK))
      } else if (0 === XK) return "0";
      for (; XK % 10 === 0;) XK /= 10;
      return AK + XK
    }
    nA.absoluteValue = nA.abs = function() {
      var KK = new this.constructor(this);
      return KK.s && (KK.s = 1), KK
    }, nA.comparedTo = nA.cmp = function(KK) {
      var wK, iK, pK, aK, AK = this;
      if (KK = new AK.constructor(KK), AK.s !== KK.s) return AK.s || -KK.s;
      if (AK.e !== KK.e) return AK.e > KK.e ^ AK.s < 0 ? 1 : -1;
      for (wK = 0, iK = (pK = AK.d.length) < (aK = KK.d.length) ? pK : aK; wK < iK; ++wK)
        if (AK.d[wK] !== KK.d[wK]) return AK.d[wK] > KK.d[wK] ^ AK.s < 0 ? 1 : -1;
      return pK === aK ? 0 : pK > aK ^ AK.s < 0 ? 1 : -1
    }, nA.decimalPlaces = nA.dp = function() {
      var KK = this,
        wK = KK.d.length - 1,
        iK = 7 * (wK - KK.e);
      if (wK = KK.d[wK])
        for (; wK % 10 == 0; wK /= 10) iK--;
      return iK < 0 ? 0 : iK
    }, nA.dividedBy = nA.div = function(KK) {
      return iX(this, new this.constructor(KK))
    }, nA.dividedToIntegerBy = nA.idiv = function(KK) {
      var wK = this.constructor;
      return QX(iX(this, new wK(KK), 0, 1), wK.precision)
    }, nA.equals = nA.eq = function(KK) {
      return !this.cmp(KK)
    }, nA.exponent = function() {
      return aX(this)
    }, nA.greaterThan = nA.gt = function(KK) {
      return this.cmp(KK) > 0
    }, nA.greaterThanOrEqualTo = nA.gte = function(KK) {
      return this.cmp(KK) >= 0
    }, nA.isInteger = nA.isint = function() {
      return this.e > this.d.length - 2
    }, nA.isNegative = nA.isneg = function() {
      return this.s < 0
    }, nA.isPositive = nA.ispos = function() {
      return this.s > 0
    }, nA.isZero = function() {
      return 0 === this.s
    }, nA.lessThan = nA.lt = function(KK) {
      return this.cmp(KK) < 0
    }, nA.lessThanOrEqualTo = nA.lte = function(KK) {
      return this.cmp(KK) < 1
    }, nA.logarithm = nA.log = function(KK) {
      var wK, iK = this,
        pK = iK.constructor,
        aK = pK.precision,
        AK = aK + 5;
      if (void 0 === KK) KK = new pK(10);
      else if ((KK = new pK(KK)).s < 1 || KK.eq(FA)) throw Error(yA + "NaN");
      if (iK.s < 1) throw Error(yA + (iK.s ? "NaN" : "-Infinity"));
      return iK.eq(FA) ? new pK(0) : (xA = !1, wK = iX(VX(iK, AK), VX(KK, AK), AK), xA = !0, QX(wK, aK))
    }, nA.minus = nA.sub = function(KK) {
      var wK = this;
      return KK = new wK.constructor(KK), wK.s == KK.s ? WX(wK, KK) : BA(wK, (KK.s = -KK.s, KK))
    }, nA.modulo = nA.mod = function(KK) {
      var wK, iK = this,
        pK = iK.constructor,
        aK = pK.precision;
      if (!(KK = new pK(KK)).s) throw Error(yA + "NaN");
      return iK.s ? (xA = !1, wK = iX(iK, KK, 0, 1).times(KK), xA = !0, iK.minus(wK)) : QX(new pK(iK), aK)
    }, nA.naturalExponential = nA.exp = function() {
      return pX(this)
    }, nA.naturalLogarithm = nA.ln = function() {
      return VX(this)
    }, nA.negated = nA.neg = function() {
      var KK = new this.constructor(this);
      return KK.s = -KK.s || 0, KK
    }, nA.plus = nA.add = function(KK) {
      var wK = this;
      return KK = new wK.constructor(KK), wK.s == KK.s ? BA(wK, KK) : WX(wK, (KK.s = -KK.s, KK))
    }, nA.precision = nA.sd = function(KK) {
      var wK, iK, pK, aK = this;
      if (void 0 !== KK && KK !== !!KK && 1 !== KK && 0 !== KK) throw Error(zA + KK);
      if (wK = aX(aK) + 1, iK = 7 * (pK = aK.d.length - 1) + 1, pK = aK.d[pK]) {
        for (; pK % 10 == 0; pK /= 10) iK--;
        for (pK = aK.d[0]; pK >= 10; pK /= 10) iK++
      }
      return KK && wK > iK ? wK : iK
    }, nA.squareRoot = nA.sqrt = function() {
      var KK, wK, iK, pK, aK, AK, XK, VK = this,
        rK = VK.constructor;
      if (VK.s < 1) {
        if (!VK.s) return new rK(0);
        throw Error(yA + "NaN")
      }
      for (KK = aX(VK), xA = !1, 0 == (aK = Math.sqrt(+VK)) || aK == 1 / 0 ? (((wK = wX(VK.d)).length + KK) % 2 == 0 && (wK += "0"), aK = Math.sqrt(wK), KK = mA((KK + 1) / 2) - (KK < 0 || KK % 2), pK = new rK(wK = aK == 1 / 0 ? "5e" + KK : (wK = aK.toExponential()).slice(0, wK.indexOf("e") + 1) + KK)) : pK = new rK(aK.toString()), aK = XK = (iK = rK.precision) + 3;;)
        if (pK = (AK = pK).plus(iX(VK, AK, XK + 2)).times(.5), wX(AK.d).slice(0, XK) === (wK = wX(pK.d)).slice(0, XK)) {
          if (wK = wK.slice(XK - 3, XK + 1), aK == XK && "4999" == wK) {
            if (QX(AK, iK + 1, 0), AK.times(AK).eq(VK)) {
              pK = AK;
              break
            }
          } else if ("9999" != wK) break;
          XK += 4
        } return xA = !0, QX(pK, iK)
    }, nA.times = nA.mul = function(KK) {
      var wK, iK, pK, aK, AK, XK, VK, rK, QK, WK = this,
        UK = WK.constructor,
        vK = WK.d,
        sK = (KK = new UK(KK)).d;
      if (!WK.s || !KK.s) return new UK(0);
      for (KK.s *= WK.s, iK = WK.e + KK.e, (rK = vK.length) < (QK = sK.length) && (AK = vK, vK = sK, sK = AK, XK = rK, rK = QK, QK = XK), AK = [], pK = XK = rK + QK; pK--;) AK.push(0);
      for (pK = QK; --pK >= 0;) {
        for (wK = 0, aK = rK + pK; aK > pK;) VK = AK[aK] + sK[pK] * vK[aK - pK - 1] + wK, AK[aK--] = VK % EA | 0, wK = VK / EA | 0;
        AK[aK] = (AK[aK] + wK) % EA | 0
      }
      for (; !AK[--XK];) AK.pop();
      return wK ? ++iK : AK.shift(), KK.d = AK, KK.e = iK, xA ? QX(KK, UK.precision) : KK
    }, nA.toDecimalPlaces = nA.todp = function(KK, wK) {
      var iK = this,
        pK = iK.constructor;
      return iK = new pK(iK), void 0 === KK ? iK : (KX(KK, 0, ZA), void 0 === wK ? wK = pK.rounding : KX(wK, 0, 8), QX(iK, KK + aX(iK) + 1, wK))
    }, nA.toExponential = function(KK, wK) {
      var iK, pK = this,
        aK = pK.constructor;
      return void 0 === KK ? iK = UX(pK, !0) : (KX(KK, 0, ZA), void 0 === wK ? wK = aK.rounding : KX(wK, 0, 8), iK = UX(pK = QX(new aK(pK), KK + 1, wK), !0, KK + 1)), iK
    }, nA.toFixed = function(KK, wK) {
      var iK, pK, aK = this,
        AK = aK.constructor;
      return void 0 === KK ? UX(aK) : (KX(KK, 0, ZA), void 0 === wK ? wK = AK.rounding : KX(wK, 0, 8), iK = UX((pK = QX(new AK(aK), KK + aX(aK) + 1, wK)).abs(), !1, KK + aX(pK) + 1), aK.isneg() && !aK.isZero() ? "-" + iK : iK)
    }, nA.toInteger = nA.toint = function() {
      var KK = this,
        wK = KK.constructor;
      return QX(new wK(KK), aX(KK) + 1, wK.rounding)
    }, nA.toNumber = function() {
      return +this
    }, nA.toPower = nA.pow = function(KK) {
      var wK, iK, pK, aK, AK, XK, VK = this,
        rK = VK.constructor,
        QK = +(KK = new rK(KK));
      if (!KK.s) return new rK(FA);
      if (!(VK = new rK(VK)).s) {
        if (KK.s < 1) throw Error(yA + "Infinity");
        return VK
      }
      if (VK.eq(FA)) return VK;
      if (pK = rK.precision, KK.eq(FA)) return QX(VK, pK);
      if (XK = (wK = KK.e) >= (iK = KK.d.length - 1), AK = VK.s, XK) {
        if ((iK = QK < 0 ? -QK : QK) <= kA) {
          for (aK = new rK(FA), wK = Math.ceil(pK / 7 + 4), xA = !1; iK % 2 && vX((aK = aK.times(VK)).d, wK), 0 !== (iK = mA(iK / 2));) vX((VK = VK.times(VK)).d, wK);
          return xA = !0, KK.s < 0 ? new rK(FA).div(aK) : QX(aK, pK)
        }
      } else if (AK < 0) throw Error(yA + "NaN");
      return AK = AK < 0 && 1 & KK.d[Math.max(wK, iK)] ? -1 : 1, VK.s = 1, xA = !1, aK = KK.times(VX(VK, pK + 12)), xA = !0, (aK = pX(aK)).s = AK, aK
    }, nA.toPrecision = function(KK, wK) {
      var iK, pK, aK = this,
        AK = aK.constructor;
      return void 0 === KK ? pK = UX(aK, (iK = aX(aK)) <= AK.toExpNeg || iK >= AK.toExpPos) : (KX(KK, 1, ZA), void 0 === wK ? wK = AK.rounding : KX(wK, 0, 8), pK = UX(aK = QX(new AK(aK), KK, wK), KK <= (iK = aX(aK)) || iK <= AK.toExpNeg, KK)), pK
    }, nA.toSignificantDigits = nA.tosd = function(KK, wK) {
      var iK = this.constructor;
      return void 0 === KK ? (KK = iK.precision, wK = iK.rounding) : (KX(KK, 1, ZA), void 0 === wK ? wK = iK.rounding : KX(wK, 0, 8)), QX(new iK(this), KK, wK)
    }, nA.toString = nA.valueOf = nA.val = nA.toJSON = nA[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var KK = this,
        wK = aX(KK),
        iK = KK.constructor;
      return UX(KK, wK <= iK.toExpNeg || wK >= iK.toExpPos)
    };
    var iX = function() {
      function KK(KK, wK) {
        var iK, pK = 0,
          aK = KK.length;
        for (KK = KK.slice(); aK--;) iK = KK[aK] * wK + pK, KK[aK] = iK % EA | 0, pK = iK / EA | 0;
        return pK && KK.unshift(pK), KK
      }

      function wK(KK, wK, iK, pK) {
        var aK, AK;
        if (iK != pK) AK = iK > pK ? 1 : -1;
        else
          for (aK = AK = 0; aK < iK; aK++)
            if (KK[aK] != wK[aK]) {
              AK = KK[aK] > wK[aK] ? 1 : -1;
              break
            } return AK
      }

      function iK(KK, wK, iK) {
        for (var pK = 0; iK--;) KK[iK] -= pK, pK = KK[iK] < wK[iK] ? 1 : 0, KK[iK] = pK * EA + KK[iK] - wK[iK];
        for (; !KK[0] && KK.length > 1;) KK.shift()
      }
      return function(pK, aK, AK, XK) {
        var VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK, PK, uK, YK, qK, gK, IK, LK, HK = pK.constructor,
          hK = pK.s == aK.s ? 1 : -1,
          NK = pK.d,
          bK = aK.d;
        if (!pK.s) return new HK(pK);
        if (!aK.s) throw Error(yA + "Division by zero");
        for (rK = pK.e - aK.e, IK = bK.length, qK = NK.length, jK = (sK = new HK(hK)).d = [], QK = 0; bK[QK] == (NK[QK] || 0);) ++QK;
        if (bK[QK] > (NK[QK] || 0) && --rK, (PK = null == AK ? AK = HK.precision : XK ? AK + (aX(pK) - aX(aK)) + 1 : AK) < 0) return new HK(0);
        if (PK = PK / 7 + 2 | 0, QK = 0, 1 == IK)
          for (WK = 0, bK = bK[0], PK++;
            (QK < qK || WK) && PK--; QK++) uK = WK * EA + (NK[QK] || 0), jK[QK] = uK / bK | 0, WK = uK % bK | 0;
        else {
          for ((WK = EA / (bK[0] + 1) | 0) > 1 && (bK = KK(bK, WK), NK = KK(NK, WK), IK = bK.length, qK = NK.length), YK = IK, RK = (tK = NK.slice(0, IK)).length; RK < IK;) tK[RK++] = 0;
          (LK = bK.slice()).unshift(0), gK = bK[0], bK[1] >= EA / 2 && ++gK;
          do {
            WK = 0, (VK = wK(bK, tK, IK, RK)) < 0 ? (cK = tK[0], IK != RK && (cK = cK * EA + (tK[1] || 0)), (WK = cK / gK | 0) > 1 ? (WK >= EA && (WK = EA - 1), 1 == (VK = wK(UK = KK(bK, WK), tK, vK = UK.length, RK = tK.length)) && (WK--, iK(UK, IK < vK ? LK : bK, vK))) : (0 == WK && (VK = WK = 1), UK = bK.slice()), (vK = UK.length) < RK && UK.unshift(0), iK(tK, UK, RK), -1 == VK && (VK = wK(bK, tK, IK, RK = tK.length)) < 1 && (WK++, iK(tK, IK < RK ? LK : bK, RK)), RK = tK.length) : 0 === VK && (WK++, tK = [0]), jK[QK++] = WK, VK && tK[0] ? tK[RK++] = NK[YK] || 0 : (tK = [NK[YK]], RK = 1)
          } while ((YK++ < qK || void 0 !== tK[0]) && PK--)
        }
        return jK[0] || jK.shift(), sK.e = rK, QX(sK, XK ? AK + aX(sK) + 1 : AK)
      }
    }();

    function pX(KK, wK) {
      var iK, pK, aK, AK, XK, VK = 0,
        rK = 0,
        QK = KK.constructor,
        WK = QK.precision;
      if (aX(KK) > 16) throw Error(SA + aX(KK));
      if (!KK.s) return new QK(FA);
      for (null == wK ? (xA = !1, XK = WK) : XK = wK, AK = new QK(.03125); KK.abs().gte(.1);) KK = KK.times(AK), rK += 5;
      for (XK += Math.log(TA(2, rK)) / Math.LN10 * 2 + 5 | 0, iK = pK = aK = new QK(FA), QK.precision = XK;;) {
        if (pK = QX(pK.times(KK), XK), iK = iK.times(++VK), wX((AK = aK.plus(iX(pK, iK, XK))).d).slice(0, XK) === wX(aK.d).slice(0, XK)) {
          for (; rK--;) aK = QX(aK.times(aK), XK);
          return QK.precision = WK, null == wK ? (xA = !0, QX(aK, WK)) : aK
        }
        aK = AK
      }
    }

    function aX(KK) {
      for (var wK = 7 * KK.e, iK = KK.d[0]; iK >= 10; iK /= 10) wK++;
      return wK
    }

    function AX(KK, wK, iK) {
      if (wK > KK.LN10.sd()) throw xA = !0, iK && (KK.precision = iK), Error(yA + "LN10 precision limit exceeded");
      return QX(new KK(KK.LN10), wK)
    }

    function XX(KK) {
      for (var wK = ""; KK--;) wK += "0";
      return wK
    }

    function VX(KK, wK) {
      var iK, pK, aK, AK, XK, VK, rK, QK, WK, UK = 1,
        vK = KK,
        sK = vK.d,
        jK = vK.constructor,
        tK = jK.precision;
      if (vK.s < 1) throw Error(yA + (vK.s ? "NaN" : "-Infinity"));
      if (vK.eq(FA)) return new jK(0);
      if (null == wK ? (xA = !1, QK = tK) : QK = wK, vK.eq(10)) return null == wK && (xA = !0), AX(jK, QK);
      if (QK += 10, jK.precision = QK, pK = (iK = wX(sK)).charAt(0), AK = aX(vK), !(Math.abs(AK) < 15e14)) return rK = AX(jK, QK + 2, tK).times(AK + ""), vK = VX(new jK(pK + "." + iK.slice(1)), QK - 10).plus(rK), jK.precision = tK, null == wK ? (xA = !0, QX(vK, tK)) : vK;
      for (; pK < 7 && 1 != pK || 1 == pK && iK.charAt(1) > 3;) pK = (iK = wX((vK = vK.times(KK)).d)).charAt(0), UK++;
      for (AK = aX(vK), pK > 1 ? (vK = new jK("0." + iK), AK++) : vK = new jK(pK + "." + iK.slice(1)), VK = XK = vK = iX(vK.minus(FA), vK.plus(FA), QK), WK = QX(vK.times(vK), QK), aK = 3;;) {
        if (XK = QX(XK.times(WK), QK), wX((rK = VK.plus(iX(XK, new jK(aK), QK))).d).slice(0, QK) === wX(VK.d).slice(0, QK)) return VK = VK.times(2), 0 !== AK && (VK = VK.plus(AX(jK, QK + 2, tK).times(AK + ""))), VK = iX(VK, new jK(UK), QK), jK.precision = tK, null == wK ? (xA = !0, QX(VK, tK)) : VK;
        VK = rK, aK += 2
      }
    }

    function rX(KK, wK) {
      var iK, pK, aK;
      for ((iK = wK.indexOf(".")) > -1 && (wK = wK.replace(".", "")), (pK = wK.search(/e/i)) > 0 ? (iK < 0 && (iK = pK), iK += +wK.slice(pK + 1), wK = wK.substring(0, pK)) : iK < 0 && (iK = wK.length), pK = 0; 48 === wK.charCodeAt(pK);) ++pK;
      for (aK = wK.length; 48 === wK.charCodeAt(aK - 1);) --aK;
      if (wK = wK.slice(pK, aK)) {
        if (aK -= pK, iK = iK - pK - 1, KK.e = mA(iK / 7), KK.d = [], pK = (iK + 1) % 7, iK < 0 && (pK += 7), pK < aK) {
          for (pK && KK.d.push(+wK.slice(0, pK)), aK -= 7; pK < aK;) KK.d.push(+wK.slice(pK, pK += 7));
          pK = 7 - (wK = wK.slice(pK)).length
        } else pK -= aK;
        for (; pK--;) wK += "0";
        if (KK.d.push(+wK), xA && (KK.e > lA || KK.e < -lA)) throw Error(SA + iK)
      } else KK.s = 0, KK.e = 0, KK.d = [0];
      return KK
    }

    function QX(KK, wK, iK) {
      var pK, aK, AK, XK, VK, rK, QK, WK, UK = KK.d;
      for (XK = 1, AK = UK[0]; AK >= 10; AK /= 10) XK++;
      if ((pK = wK - XK) < 0) pK += 7, aK = wK, QK = UK[WK = 0];
      else {
        if ((WK = Math.ceil((pK + 1) / 7)) >= (AK = UK.length)) return KK;
        for (QK = AK = UK[WK], XK = 1; AK >= 10; AK /= 10) XK++;
        aK = (pK %= 7) - 7 + XK
      }
      if (void 0 !== iK && (VK = QK / (AK = TA(10, XK - aK - 1)) % 10 | 0, rK = wK < 0 || void 0 !== UK[WK + 1] || QK % AK, rK = iK < 4 ? (VK || rK) && (0 == iK || iK == (KK.s < 0 ? 3 : 2)) : VK > 5 || 5 == VK && (4 == iK || rK || 6 == iK && (pK > 0 ? aK > 0 ? QK / TA(10, XK - aK) : 0 : UK[WK - 1]) % 10 & 1 || iK == (KK.s < 0 ? 8 : 7))), wK < 1 || !UK[0]) return rK ? (AK = aX(KK), UK.length = 1, wK = wK - AK - 1, UK[0] = TA(10, (7 - wK % 7) % 7), KK.e = mA(-wK / 7) || 0) : (UK.length = 1, UK[0] = KK.e = KK.s = 0), KK;
      if (0 == pK ? (UK.length = WK, AK = 1, WK--) : (UK.length = WK + 1, AK = TA(10, 7 - pK), UK[WK] = aK > 0 ? (QK / TA(10, XK - aK) % TA(10, aK) | 0) * AK : 0), rK)
        for (;;) {
          if (0 == WK) {
            (UK[0] += AK) == EA && (UK[0] = 1, ++KK.e);
            break
          }
          if (UK[WK] += AK, UK[WK] != EA) break;
          UK[WK--] = 0, AK = 1
        }
      for (pK = UK.length; 0 === UK[--pK];) UK.pop();
      if (xA && (KK.e > lA || KK.e < -lA)) throw Error(SA + aX(KK));
      return KK
    }

    function WX(KK, wK) {
      var iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK = KK.constructor,
        sK = vK.precision;
      if (!KK.s || !wK.s) return wK.s ? wK.s = -wK.s : wK = new vK(KK), xA ? QX(wK, sK) : wK;
      if (rK = KK.d, UK = wK.d, pK = wK.e, QK = KK.e, rK = rK.slice(), XK = QK - pK) {
        for ((WK = XK < 0) ? (iK = rK, XK = -XK, VK = UK.length) : (iK = UK, pK = QK, VK = rK.length), XK > (aK = Math.max(Math.ceil(sK / 7), VK) + 2) && (XK = aK, iK.length = 1), iK.reverse(), aK = XK; aK--;) iK.push(0);
        iK.reverse()
      } else {
        for ((WK = (aK = rK.length) < (VK = UK.length)) && (VK = aK), aK = 0; aK < VK; aK++)
          if (rK[aK] != UK[aK]) {
            WK = rK[aK] < UK[aK];
            break
          } XK = 0
      }
      for (WK && (iK = rK, rK = UK, UK = iK, wK.s = -wK.s), VK = rK.length, aK = UK.length - VK; aK > 0; --aK) rK[VK++] = 0;
      for (aK = UK.length; aK > XK;) {
        if (rK[--aK] < UK[aK]) {
          for (AK = aK; AK && 0 === rK[--AK];) rK[AK] = EA - 1;
          --rK[AK], rK[aK] += EA
        }
        rK[aK] -= UK[aK]
      }
      for (; 0 === rK[--VK];) rK.pop();
      for (; 0 === rK[0]; rK.shift()) --pK;
      return rK[0] ? (wK.d = rK, wK.e = pK, xA ? QX(wK, sK) : wK) : new vK(0)
    }

    function UX(KK, wK, iK) {
      var pK, aK = aX(KK),
        AK = wX(KK.d),
        XK = AK.length;
      return wK ? (iK && (pK = iK - XK) > 0 ? AK = AK.charAt(0) + "." + AK.slice(1) + XX(pK) : XK > 1 && (AK = AK.charAt(0) + "." + AK.slice(1)), AK = AK + (aK < 0 ? "e" : "e+") + aK) : aK < 0 ? (AK = "0." + XX(-aK - 1) + AK, iK && (pK = iK - XK) > 0 && (AK += XX(pK))) : aK >= XK ? (AK += XX(aK + 1 - XK), iK && (pK = iK - aK - 1) > 0 && (AK = AK + "." + XX(pK))) : ((pK = aK + 1) < XK && (AK = AK.slice(0, pK) + "." + AK.slice(pK)), iK && (pK = iK - XK) > 0 && (aK + 1 === XK && (AK += "."), AK += XX(pK))), KK.s < 0 ? "-" + AK : AK
    }

    function vX(KK, wK) {
      if (KK.length > wK) return KK.length = wK, !0
    }

    function sX(KK) {
      if (!KK || "object" !== typeof KK) throw Error(yA + "Object expected");
      var wK, iK, pK, aK = ["precision", 1, ZA, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (wK = 0; wK < aK.length; wK += 3)
        if (void 0 !== (pK = KK[iK = aK[wK]])) {
          if (!(mA(pK) === pK && pK >= aK[wK + 1] && pK <= aK[wK + 2])) throw Error(zA + iK + ": " + pK);
          this[iK] = pK
        } if (void 0 !== (pK = KK[iK = "LN10"])) {
        if (pK != Math.LN10) throw Error(zA + iK + ": " + pK);
        this[iK] = new this(pK)
      }
      return this
    }
    var jX = function KK(wK) {
      var iK, pK, aK;

      function AK(KK) {
        var wK = this;
        if (!(wK instanceof AK)) return new AK(KK);
        if (wK.constructor = AK, KK instanceof AK) return wK.s = KK.s, wK.e = KK.e, void(wK.d = (KK = KK.d) ? KK.slice() : KK);
        if ("number" === typeof KK) {
          if (0 * KK !== 0) throw Error(zA + KK);
          if (KK > 0) wK.s = 1;
          else {
            if (!(KK < 0)) return wK.s = 0, wK.e = 0, void(wK.d = [0]);
            KK = -KK, wK.s = -1
          }
          return KK === ~~KK && KK < 1e7 ? (wK.e = 0, void(wK.d = [KK])) : rX(wK, KK.toString())
        }
        if ("string" !== typeof KK) throw Error(zA + KK);
        if (45 === KK.charCodeAt(0) ? (KK = KK.slice(1), wK.s = -1) : wK.s = 1, !GA.test(KK)) throw Error(zA + KK);
        rX(wK, KK)
      }
      if (AK.prototype = nA, AK.ROUND_UP = 0, AK.ROUND_DOWN = 1, AK.ROUND_CEIL = 2, AK.ROUND_FLOOR = 3, AK.ROUND_HALF_UP = 4, AK.ROUND_HALF_DOWN = 5, AK.ROUND_HALF_EVEN = 6, AK.ROUND_HALF_CEIL = 7, AK.ROUND_HALF_FLOOR = 8, AK.clone = KK, AK.config = AK.set = sX, void 0 === wK && (wK = {}), wK)
        for (aK = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], iK = 0; iK < aK.length;) wK.hasOwnProperty(pK = aK[iK++]) || (wK[pK] = this[pK]);
      return AK.config(wK), AK
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    FA = new jX(1);
    var tX, RX = jX;
    ! function(KK) {
      KK.AED = "aed", KK.AFN = "afn", KK.ALL = "all", KK.AMD = "amd", KK.ANG = "ang", KK.AOA = "aoa", KK.ARS = "ars", KK.AUD = "aud", KK.AWG = "awg", KK.AZN = "azn", KK.BAM = "bam", KK.BBD = "bbd", KK.BDT = "bdt", KK.BGN = "bgn", KK.BHD = "bhd", KK.BIF = "bif", KK.BMD = "bmd", KK.BND = "bnd", KK.BOB = "bob", KK.BOV = "bov", KK.BRL = "brl", KK.BSD = "bsd", KK.BTN = "btn", KK.BWP = "bwp", KK.BYN = "byn", KK.BYR = "byr", KK.BZD = "bzd", KK.CAD = "cad", KK.CDF = "cdf", KK.CHE = "che", KK.CHF = "chf", KK.CHW = "chw", KK.CLF = "clf", KK.CLP = "clp", KK.CNY = "cny", KK.COP = "cop", KK.COU = "cou", KK.CRC = "crc", KK.CUC = "cuc", KK.CUP = "cup", KK.CVE = "cve", KK.CZK = "czk", KK.DJF = "djf", KK.DKK = "dkk", KK.DOP = "dop", KK.DZD = "dzd", KK.EGP = "egp", KK.ERN = "ern", KK.ETB = "etb", KK.EUR = "eur", KK.FJD = "fjd", KK.FKP = "fkp", KK.GBP = "gbp", KK.GEL = "gel", KK.GHS = "ghs", KK.GIP = "gip", KK.GMD = "gmd", KK.GNF = "gnf", KK.GTQ = "gtq", KK.GYD = "gyd", KK.HKD = "hkd", KK.HNL = "hnl", KK.HRK = "hrk", KK.HTG = "htg", KK.HUF = "huf", KK.IDR = "idr", KK.ILS = "ils", KK.INR = "inr", KK.IQD = "iqd", KK.IRR = "irr", KK.ISK = "isk", KK.JMD = "jmd", KK.JOD = "jod", KK.JPY = "jpy", KK.KES = "kes", KK.KGS = "kgs", KK.KHR = "khr", KK.KMF = "kmf", KK.KPW = "kpw", KK.KRW = "krw", KK.KWD = "kwd", KK.KYD = "kyd", KK.KZT = "kzt", KK.LAK = "lak", KK.LBP = "lbp", KK.LKR = "lkr", KK.LRD = "lrd", KK.LSL = "lsl", KK.LTL = "ltl", KK.LVL = "lvl", KK.LYD = "lyd", KK.MAD = "mad", KK.MDL = "mdl", KK.MGA = "mga", KK.MKD = "mkd", KK.MMK = "mmk", KK.MNT = "mnt", KK.MOP = "mop", KK.MRO = "mro", KK.MUR = "mur", KK.MVR = "mvr", KK.MWK = "mwk", KK.MXN = "mxn", KK.MXV = "mxv", KK.MYR = "myr", KK.MZN = "mzn", KK.NAD = "nad", KK.NGN = "ngn", KK.NIO = "nio", KK.NOK = "nok", KK.NPR = "npr", KK.NZD = "nzd", KK.OMR = "omr", KK.PAB = "pab", KK.PEN = "pen", KK.PGK = "pgk", KK.PHP = "php", KK.PKR = "pkr", KK.PLN = "pln", KK.PYG = "pyg", KK.QAR = "qar", KK.RON = "ron", KK.RSD = "rsd", KK.RUB = "rub", KK.RWF = "rwf", KK.SAR = "sar", KK.SBD = "sbd", KK.SCR = "scr", KK.SDG = "sdg", KK.SEK = "sek", KK.SGD = "sgd", KK.SHP = "shp", KK.SLL = "sll", KK.SOS = "sos", KK.SRD = "srd", KK.SSP = "ssp", KK.STD = "std", KK.SVC = "svc", KK.SYP = "syp", KK.SZL = "szl", KK.THB = "thb", KK.TJS = "tjs", KK.TMT = "tmt", KK.TND = "tnd", KK.TOP = "top", KK.TRY = "try", KK.TTD = "ttd", KK.TWD = "twd", KK.TZS = "tzs", KK.UAH = "uah", KK.UGX = "ugx", KK.USD = "usd", KK.USN = "usn", KK.USS = "uss", KK.UYI = "uyi", KK.UYU = "uyu", KK.UZS = "uzs", KK.VEF = "vef", KK.VND = "vnd", KK.VUV = "vuv", KK.WST = "wst", KK.XAF = "xaf", KK.XAG = "xag", KK.XAU = "xau", KK.XBA = "xba", KK.XBB = "xbb", KK.XBC = "xbc", KK.XBD = "xbd", KK.XCD = "xcd", KK.XDR = "xdr", KK.XFU = "xfu", KK.XOF = "xof", KK.XPD = "xpd", KK.XPF = "xpf", KK.XPT = "xpt", KK.XSU = "xsu", KK.XTS = "xts", KK.XUA = "xua", KK.YER = "yer", KK.ZAR = "zar", KK.ZMW = "zmw", KK.ZWL = "zwl"
    }(tX || (tX = {}));
    const cX = {
      [tX.AED]: 2,
      [tX.AFN]: 2,
      [tX.ALL]: 2,
      [tX.AMD]: 2,
      [tX.ANG]: 2,
      [tX.AOA]: 2,
      [tX.ARS]: 2,
      [tX.AUD]: 2,
      [tX.AWG]: 2,
      [tX.AZN]: 2,
      [tX.BAM]: 2,
      [tX.BBD]: 2,
      [tX.BDT]: 2,
      [tX.BGN]: 2,
      [tX.BHD]: 3,
      [tX.BIF]: 0,
      [tX.BMD]: 2,
      [tX.BND]: 2,
      [tX.BOB]: 2,
      [tX.BOV]: 2,
      [tX.BRL]: 2,
      [tX.BSD]: 2,
      [tX.BTN]: 2,
      [tX.BWP]: 2,
      [tX.BYR]: 0,
      [tX.BYN]: 2,
      [tX.BZD]: 2,
      [tX.CAD]: 2,
      [tX.CDF]: 2,
      [tX.CHE]: 2,
      [tX.CHF]: 2,
      [tX.CHW]: 2,
      [tX.CLF]: 0,
      [tX.CLP]: 0,
      [tX.CNY]: 2,
      [tX.COP]: 2,
      [tX.COU]: 2,
      [tX.CRC]: 2,
      [tX.CUC]: 2,
      [tX.CUP]: 2,
      [tX.CVE]: 2,
      [tX.CZK]: 2,
      [tX.DJF]: 0,
      [tX.DKK]: 2,
      [tX.DOP]: 2,
      [tX.DZD]: 2,
      [tX.EGP]: 2,
      [tX.ERN]: 2,
      [tX.ETB]: 2,
      [tX.EUR]: 2,
      [tX.FJD]: 2,
      [tX.FKP]: 2,
      [tX.GBP]: 2,
      [tX.GEL]: 2,
      [tX.GHS]: 2,
      [tX.GIP]: 2,
      [tX.GMD]: 2,
      [tX.GNF]: 0,
      [tX.GTQ]: 2,
      [tX.GYD]: 2,
      [tX.HKD]: 2,
      [tX.HNL]: 2,
      [tX.HRK]: 2,
      [tX.HTG]: 2,
      [tX.HUF]: 2,
      [tX.IDR]: 2,
      [tX.ILS]: 2,
      [tX.INR]: 2,
      [tX.IQD]: 3,
      [tX.IRR]: 2,
      [tX.ISK]: 0,
      [tX.JMD]: 2,
      [tX.JOD]: 3,
      [tX.JPY]: 0,
      [tX.KES]: 2,
      [tX.KGS]: 2,
      [tX.KHR]: 2,
      [tX.KMF]: 0,
      [tX.KPW]: 2,
      [tX.KRW]: 0,
      [tX.KWD]: 3,
      [tX.KYD]: 2,
      [tX.KZT]: 2,
      [tX.LAK]: 2,
      [tX.LBP]: 2,
      [tX.LKR]: 2,
      [tX.LRD]: 2,
      [tX.LSL]: 2,
      [tX.LTL]: 2,
      [tX.LVL]: 2,
      [tX.LYD]: 3,
      [tX.MAD]: 2,
      [tX.MDL]: 2,
      [tX.MGA]: 2,
      [tX.MKD]: 2,
      [tX.MMK]: 2,
      [tX.MNT]: 2,
      [tX.MOP]: 2,
      [tX.MRO]: 2,
      [tX.MUR]: 2,
      [tX.MVR]: 2,
      [tX.MWK]: 2,
      [tX.MXN]: 2,
      [tX.MXV]: 2,
      [tX.MYR]: 2,
      [tX.MZN]: 2,
      [tX.NAD]: 2,
      [tX.NGN]: 2,
      [tX.NIO]: 2,
      [tX.NOK]: 2,
      [tX.NPR]: 2,
      [tX.NZD]: 2,
      [tX.OMR]: 3,
      [tX.PAB]: 2,
      [tX.PEN]: 2,
      [tX.PGK]: 2,
      [tX.PHP]: 2,
      [tX.PKR]: 2,
      [tX.PLN]: 2,
      [tX.PYG]: 0,
      [tX.QAR]: 2,
      [tX.RON]: 2,
      [tX.RSD]: 2,
      [tX.RUB]: 2,
      [tX.RWF]: 0,
      [tX.SAR]: 2,
      [tX.SBD]: 2,
      [tX.SCR]: 2,
      [tX.SDG]: 2,
      [tX.SEK]: 2,
      [tX.SGD]: 2,
      [tX.SHP]: 2,
      [tX.SLL]: 2,
      [tX.SOS]: 2,
      [tX.SRD]: 2,
      [tX.SSP]: 2,
      [tX.STD]: 2,
      [tX.SVC]: 2,
      [tX.SYP]: 2,
      [tX.SZL]: 2,
      [tX.THB]: 2,
      [tX.TJS]: 2,
      [tX.TMT]: 2,
      [tX.TND]: 3,
      [tX.TOP]: 2,
      [tX.TRY]: 2,
      [tX.TTD]: 2,
      [tX.TWD]: 2,
      [tX.TZS]: 2,
      [tX.UAH]: 2,
      [tX.UGX]: 0,
      [tX.USD]: 2,
      [tX.USN]: 2,
      [tX.USS]: 2,
      [tX.UYI]: 0,
      [tX.UYU]: 2,
      [tX.UZS]: 2,
      [tX.VEF]: 2,
      [tX.VND]: 0,
      [tX.VUV]: 0,
      [tX.WST]: 2,
      [tX.XAF]: 0,
      [tX.XAG]: 0,
      [tX.XAU]: 0,
      [tX.XBA]: 0,
      [tX.XBB]: 0,
      [tX.XBC]: 0,
      [tX.XBD]: 0,
      [tX.XCD]: 2,
      [tX.XDR]: 0,
      [tX.XFU]: 0,
      [tX.XOF]: 0,
      [tX.XPD]: 0,
      [tX.XPF]: 0,
      [tX.XPT]: 0,
      [tX.XSU]: 0,
      [tX.XTS]: 0,
      [tX.XUA]: 0,
      [tX.YER]: 2,
      [tX.ZAR]: 2,
      [tX.ZMW]: 2,
      [tX.ZWL]: 2
    };
    var PX, uX = {
        formatPrice: function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: iK,
            currency: pK
          } = KK;
          return Intl.NumberFormat(wK, {
            style: "currency",
            currency: pK
          }).format(function(KK, wK) {
            const iK = cX[wK];
            if (null == iK) return console.warn(`Unexpected currency ${wK}`), KK;
            return new RX(KK).dividedBy(10 ** iK).toNumber()
          }(iK, pK))
        }
      },
      YX = {
        exports: {}
      };
    PX || (PX = 1, function(KK, wK) {
      var iK = "__lodash_hash_undefined__",
        pK = 9007199254740991,
        AK = "[object Arguments]",
        XK = "[object Array]",
        VK = "[object Boolean]",
        rK = "[object Date]",
        QK = "[object Error]",
        WK = "[object Function]",
        UK = "[object Map]",
        vK = "[object Number]",
        sK = "[object Object]",
        jK = "[object Promise]",
        tK = "[object RegExp]",
        RK = "[object Set]",
        cK = "[object String]",
        PK = "[object Symbol]",
        uK = "[object WeakMap]",
        YK = "[object ArrayBuffer]",
        qK = "[object DataView]",
        gK = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        IK = /^\w*$/,
        LK = /^\./,
        HK = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        hK = /\\(\\)?/g,
        NK = /^\[object .+?Constructor\]$/,
        bK = /^(?:0|[1-9]\d*)$/,
        CK = {};
      CK["[object Float32Array]"] = CK["[object Float64Array]"] = CK["[object Int8Array]"] = CK["[object Int16Array]"] = CK["[object Int32Array]"] = CK["[object Uint8Array]"] = CK["[object Uint8ClampedArray]"] = CK["[object Uint16Array]"] = CK["[object Uint32Array]"] = !0, CK[AK] = CK[XK] = CK[YK] = CK[VK] = CK[qK] = CK[rK] = CK[QK] = CK[WK] = CK[UK] = CK[vK] = CK[sK] = CK[tK] = CK[RK] = CK[cK] = CK[uK] = !1;
      var DK = "object" == typeof aK && aK && aK.Object === Object && aK,
        JK = "object" == typeof self && self && self.Object === Object && self,
        MK = DK || JK || Function("return this")(),
        OK = wK && !wK.nodeType && wK,
        dK = OK && KK && !KK.nodeType && KK,
        fK = dK && dK.exports === OK && DK.process,
        eK = function() {
          try {
            return fK && fK.binding("util")
          } catch (KK) {}
        }(),
        oK = eK && eK.isTypedArray;

      function FK(KK, wK) {
        for (var iK = -1, pK = KK ? KK.length : 0; ++iK < pK && !1 !== wK(KK[iK], iK, KK););
        return KK
      }

      function ZK(KK, wK) {
        for (var iK = -1, pK = KK ? KK.length : 0; ++iK < pK;)
          if (wK(KK[iK], iK, KK)) return !0;
        return !1
      }

      function xK(KK) {
        var wK = !1;
        if (null != KK && "function" != typeof KK.toString) try {
          wK = !!(KK + "")
        } catch (iK) {}
        return wK
      }

      function yK(KK) {
        var wK = -1,
          iK = Array(KK.size);
        return KK.forEach((function(KK, pK) {
          iK[++wK] = [pK, KK]
        })), iK
      }

      function zK(KK, wK) {
        return function(iK) {
          return KK(wK(iK))
        }
      }

      function SK(KK) {
        var wK = -1,
          iK = Array(KK.size);
        return KK.forEach((function(KK) {
          iK[++wK] = KK
        })), iK
      }
      var mK = Array.prototype,
        TK = Function.prototype,
        GK = Object.prototype,
        EK = MK["__core-js_shared__"],
        kK = function() {
          var KK = /[^.]+$/.exec(EK && EK.keys && EK.keys.IE_PROTO || "");
          return KK ? "Symbol(src)_1." + KK : ""
        }(),
        lK = TK.toString,
        nK = GK.hasOwnProperty,
        BK = GK.toString,
        Kw = RegExp("^" + lK.call(nK).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        ww = MK.Symbol,
        iw = MK.Uint8Array,
        pw = zK(Object.getPrototypeOf, Object),
        aw = Object.create,
        Aw = GK.propertyIsEnumerable,
        Xw = mK.splice,
        Vw = zK(Object.keys, Object),
        rw = yw(MK, "DataView"),
        Qw = yw(MK, "Map"),
        Ww = yw(MK, "Promise"),
        Uw = yw(MK, "Set"),
        vw = yw(MK, "WeakMap"),
        sw = yw(Object, "create"),
        jw = lw(rw),
        tw = lw(Qw),
        Rw = lw(Ww),
        Pw = lw(Uw),
        uw = lw(vw),
        Yw = ww ? ww.prototype : void 0,
        qw = Yw ? Yw.valueOf : void 0,
        gw = Yw ? Yw.toString : void 0;

      function Iw(KK) {
        var wK = -1,
          iK = KK ? KK.length : 0;
        for (this.clear(); ++wK < iK;) {
          var pK = KK[wK];
          this.set(pK[0], pK[1])
        }
      }

      function Lw(KK) {
        var wK = -1,
          iK = KK ? KK.length : 0;
        for (this.clear(); ++wK < iK;) {
          var pK = KK[wK];
          this.set(pK[0], pK[1])
        }
      }

      function Hw(KK) {
        var wK = -1,
          iK = KK ? KK.length : 0;
        for (this.clear(); ++wK < iK;) {
          var pK = KK[wK];
          this.set(pK[0], pK[1])
        }
      }

      function hw(KK) {
        var wK = -1,
          iK = KK ? KK.length : 0;
        for (this.__data__ = new Hw; ++wK < iK;) this.add(KK[wK])
      }

      function Nw(KK) {
        this.__data__ = new Lw(KK)
      }

      function bw(KK, wK) {
        var iK = wi(KK) || Ki(KK) ? function(KK, wK) {
            for (var iK = -1, pK = Array(KK); ++iK < KK;) pK[iK] = wK(iK);
            return pK
          }(KK.length, String) : [],
          pK = iK.length,
          aK = !!pK;
        for (var AK in KK) !nK.call(KK, AK) || aK && ("length" == AK || Sw(AK, pK)) || iK.push(AK);
        return iK
      }

      function Cw(KK, wK) {
        for (var iK = KK.length; iK--;)
          if (Bw(KK[iK][0], wK)) return iK;
        return -1
      }
      Iw.prototype.clear = function() {
        this.__data__ = sw ? sw(null) : {}
      }, Iw.prototype.delete = function(KK) {
        return this.has(KK) && delete this.__data__[KK]
      }, Iw.prototype.get = function(KK) {
        var wK = this.__data__;
        if (sw) {
          var pK = wK[KK];
          return pK === iK ? void 0 : pK
        }
        return nK.call(wK, KK) ? wK[KK] : void 0
      }, Iw.prototype.has = function(KK) {
        var wK = this.__data__;
        return sw ? void 0 !== wK[KK] : nK.call(wK, KK)
      }, Iw.prototype.set = function(KK, wK) {
        return this.__data__[KK] = sw && void 0 === wK ? iK : wK, this
      }, Lw.prototype.clear = function() {
        this.__data__ = []
      }, Lw.prototype.delete = function(KK) {
        var wK = this.__data__,
          iK = Cw(wK, KK);
        return !(iK < 0) && (iK == wK.length - 1 ? wK.pop() : Xw.call(wK, iK, 1), !0)
      }, Lw.prototype.get = function(KK) {
        var wK = this.__data__,
          iK = Cw(wK, KK);
        return iK < 0 ? void 0 : wK[iK][1]
      }, Lw.prototype.has = function(KK) {
        return Cw(this.__data__, KK) > -1
      }, Lw.prototype.set = function(KK, wK) {
        var iK = this.__data__,
          pK = Cw(iK, KK);
        return pK < 0 ? iK.push([KK, wK]) : iK[pK][1] = wK, this
      }, Hw.prototype.clear = function() {
        this.__data__ = {
          hash: new Iw,
          map: new(Qw || Lw),
          string: new Iw
        }
      }, Hw.prototype.delete = function(KK) {
        return xw(this, KK).delete(KK)
      }, Hw.prototype.get = function(KK) {
        return xw(this, KK).get(KK)
      }, Hw.prototype.has = function(KK) {
        return xw(this, KK).has(KK)
      }, Hw.prototype.set = function(KK, wK) {
        return xw(this, KK).set(KK, wK), this
      }, hw.prototype.add = hw.prototype.push = function(KK) {
        return this.__data__.set(KK, iK), this
      }, hw.prototype.has = function(KK) {
        return this.__data__.has(KK)
      }, Nw.prototype.clear = function() {
        this.__data__ = new Lw
      }, Nw.prototype.delete = function(KK) {
        return this.__data__.delete(KK)
      }, Nw.prototype.get = function(KK) {
        return this.__data__.get(KK)
      }, Nw.prototype.has = function(KK) {
        return this.__data__.has(KK)
      }, Nw.prototype.set = function(KK, wK) {
        var iK = this.__data__;
        if (iK instanceof Lw) {
          var pK = iK.__data__;
          if (!Qw || pK.length < 199) return pK.push([KK, wK]), this;
          iK = this.__data__ = new Hw(pK)
        }
        return iK.set(KK, wK), this
      };
      var Dw = function(KK, wK, iK) {
        for (var pK = -1, aK = Object(KK), AK = iK(KK), XK = AK.length; XK--;) {
          var VK = AK[++pK];
          if (!1 === wK(aK[VK], VK, aK)) break
        }
        return KK
      };

      function Jw(KK, wK) {
        return KK && Dw(KK, wK, Ui)
      }

      function Mw(KK, wK) {
        for (var iK = 0, pK = (wK = mw(wK, KK) ? [wK] : Fw(wK)).length; null != KK && iK < pK;) KK = KK[kw(wK[iK++])];
        return iK && iK == pK ? KK : void 0
      }

      function Ow(KK, wK) {
        return null != KK && wK in Object(KK)
      }

      function dw(KK, wK, iK, pK, aK) {
        return KK === wK || (null == KK || null == wK || !Xi(KK) && !Vi(wK) ? KK !== KK && wK !== wK : function(KK, wK, iK, pK, aK, WK) {
          var jK = wi(KK),
            uK = wi(wK),
            gK = XK,
            IK = XK;
          jK || (gK = (gK = zw(KK)) == AK ? sK : gK), uK || (IK = (IK = zw(wK)) == AK ? sK : IK);
          var LK = gK == sK && !xK(KK),
            HK = IK == sK && !xK(wK),
            hK = gK == IK;
          if (hK && !LK) return WK || (WK = new Nw), jK || Wi(KK) ? Zw(KK, wK, iK, pK, aK, WK) : function(KK, wK, iK, pK, aK, AK, XK) {
            switch (iK) {
              case qK:
                if (KK.byteLength != wK.byteLength || KK.byteOffset != wK.byteOffset) return !1;
                KK = KK.buffer, wK = wK.buffer;
              case YK:
                return !(KK.byteLength != wK.byteLength || !pK(new iw(KK), new iw(wK)));
              case VK:
              case rK:
              case vK:
                return Bw(+KK, +wK);
              case QK:
                return KK.name == wK.name && KK.message == wK.message;
              case tK:
              case cK:
                return KK == wK + "";
              case UK:
                var WK = yK;
              case RK:
                var sK = 2 & AK;
                if (WK || (WK = SK), KK.size != wK.size && !sK) return !1;
                var jK = XK.get(KK);
                if (jK) return jK == wK;
                AK |= 1, XK.set(KK, wK);
                var uK = Zw(WK(KK), WK(wK), pK, aK, AK, XK);
                return XK.delete(KK), uK;
              case PK:
                if (qw) return qw.call(KK) == qw.call(wK)
            }
            return !1
          }(KK, wK, gK, iK, pK, aK, WK);
          if (!(2 & aK)) {
            var NK = LK && nK.call(KK, "__wrapped__"),
              bK = HK && nK.call(wK, "__wrapped__");
            if (NK || bK) {
              var CK = NK ? KK.value() : KK,
                DK = bK ? wK.value() : wK;
              return WK || (WK = new Nw), iK(CK, DK, pK, aK, WK)
            }
          }
          return !!hK && (WK || (WK = new Nw), function(KK, wK, iK, pK, aK, AK) {
            var XK = 2 & aK,
              VK = Ui(KK),
              rK = VK.length,
              QK = Ui(wK),
              WK = QK.length;
            if (rK != WK && !XK) return !1;
            for (var UK = rK; UK--;) {
              var vK = VK[UK];
              if (!(XK ? vK in wK : nK.call(wK, vK))) return !1
            }
            var sK = AK.get(KK);
            if (sK && AK.get(wK)) return sK == wK;
            var jK = !0;
            AK.set(KK, wK), AK.set(wK, KK);
            for (var tK = XK; ++UK < rK;) {
              var RK = KK[vK = VK[UK]],
                cK = wK[vK];
              if (pK) var PK = XK ? pK(cK, RK, vK, wK, KK, AK) : pK(RK, cK, vK, KK, wK, AK);
              if (!(void 0 === PK ? RK === cK || iK(RK, cK, pK, aK, AK) : PK)) {
                jK = !1;
                break
              }
              tK || (tK = "constructor" == vK)
            }
            if (jK && !tK) {
              var uK = KK.constructor,
                YK = wK.constructor;
              uK == YK || !("constructor" in KK) || !("constructor" in wK) || "function" == typeof uK && uK instanceof uK && "function" == typeof YK && YK instanceof YK || (jK = !1)
            }
            return AK.delete(KK), AK.delete(wK), jK
          }(KK, wK, iK, pK, aK, WK))
        }(KK, wK, dw, iK, pK, aK))
      }

      function fw(KK) {
        return !(!Xi(KK) || (wK = KK, kK && kK in wK)) && (ai(KK) || xK(KK) ? Kw : NK).test(lw(KK));
        var wK
      }

      function ew(KK) {
        return "function" == typeof KK ? KK : null == KK ? vi : "object" == typeof KK ? wi(KK) ? (wK = KK[0], iK = KK[1], mw(wK) && Tw(iK) ? Gw(kw(wK), iK) : function(KK) {
          var pK = function(KK, wK, iK) {
            var pK = null == KK ? void 0 : Mw(KK, wK);
            return void 0 === pK ? iK : pK
          }(KK, wK);
          return void 0 === pK && pK === iK ? function(KK, wK) {
            return null != KK && function(KK, wK, iK) {
              wK = mw(wK, KK) ? [wK] : Fw(wK);
              for (var pK, aK = -1, AK = wK.length; ++aK < AK;) {
                var XK = kw(wK[aK]);
                if (!(pK = null != KK && iK(KK, XK))) break;
                KK = KK[XK]
              }
              return pK || !!(AK = KK ? KK.length : 0) && Ai(AK) && Sw(XK, AK) && (wi(KK) || Ki(KK))
            }(KK, wK, Ow)
          }(KK, wK) : dw(iK, pK, void 0, 3)
        }) : function(KK) {
          var wK = function(KK) {
            for (var wK = Ui(KK), iK = wK.length; iK--;) {
              var pK = wK[iK],
                aK = KK[pK];
              wK[iK] = [pK, aK, Tw(aK)]
            }
            return wK
          }(KK);
          return 1 == wK.length && wK[0][2] ? Gw(wK[0][0], wK[0][1]) : function(iK) {
            return iK === KK || function(KK, wK, iK, pK) {
              var aK = iK.length,
                AK = aK;
              if (null == KK) return !AK;
              for (KK = Object(KK); aK--;) {
                var XK = iK[aK];
                if (XK[2] ? XK[1] !== KK[XK[0]] : !(XK[0] in KK)) return !1
              }
              for (; ++aK < AK;) {
                var VK = (XK = iK[aK])[0],
                  rK = KK[VK],
                  QK = XK[1];
                if (XK[2]) {
                  if (void 0 === rK && !(VK in KK)) return !1
                } else if (!dw(QK, rK, pK, 3, new Nw)) return !1
              }
              return !0
            }(iK, 0, wK)
          }
        }(KK) : function(KK) {
          return mw(KK) ? (wK = kw(KK), function(KK) {
            return null == KK ? void 0 : KK[wK]
          }) : function(KK) {
            return function(wK) {
              return Mw(wK, KK)
            }
          }(KK);
          var wK
        }(KK);
        var wK, iK
      }

      function ow(KK) {
        if (! function(KK) {
            var wK = KK && KK.constructor,
              iK = "function" == typeof wK && wK.prototype || GK;
            return KK === iK
          }(KK)) return Vw(KK);
        var wK = [];
        for (var iK in Object(KK)) nK.call(KK, iK) && "constructor" != iK && wK.push(iK);
        return wK
      }

      function Fw(KK) {
        return wi(KK) ? KK : Ew(KK)
      }

      function Zw(KK, wK, iK, pK, aK, AK) {
        var XK = 2 & aK,
          VK = KK.length,
          rK = wK.length;
        if (VK != rK && !(XK && rK > VK)) return !1;
        var QK = AK.get(KK);
        if (QK && AK.get(wK)) return QK == wK;
        var WK = -1,
          UK = !0,
          vK = 1 & aK ? new hw : void 0;
        for (AK.set(KK, wK), AK.set(wK, KK); ++WK < VK;) {
          var sK = KK[WK],
            jK = wK[WK];
          if (pK) var tK = XK ? pK(jK, sK, WK, wK, KK, AK) : pK(sK, jK, WK, KK, wK, AK);
          if (void 0 !== tK) {
            if (tK) continue;
            UK = !1;
            break
          }
          if (vK) {
            if (!ZK(wK, (function(KK, wK) {
                if (!vK.has(wK) && (sK === KK || iK(sK, KK, pK, aK, AK))) return vK.add(wK)
              }))) {
              UK = !1;
              break
            }
          } else if (sK !== jK && !iK(sK, jK, pK, aK, AK)) {
            UK = !1;
            break
          }
        }
        return AK.delete(KK), AK.delete(wK), UK
      }

      function xw(KK, wK) {
        var iK = KK.__data__;
        return function(KK) {
          var wK = typeof KK;
          return "string" == wK || "number" == wK || "symbol" == wK || "boolean" == wK ? "__proto__" !== KK : null === KK
        }(wK) ? iK["string" == typeof wK ? "string" : "hash"] : iK.map
      }

      function yw(KK, wK) {
        var iK = function(KK, wK) {
          return null == KK ? void 0 : KK[wK]
        }(KK, wK);
        return fw(iK) ? iK : void 0
      }
      var zw = function(KK) {
        return BK.call(KK)
      };

      function Sw(KK, wK) {
        return !!(wK = null == wK ? pK : wK) && ("number" == typeof KK || bK.test(KK)) && KK > -1 && KK % 1 == 0 && KK < wK
      }

      function mw(KK, wK) {
        if (wi(KK)) return !1;
        var iK = typeof KK;
        return !("number" != iK && "symbol" != iK && "boolean" != iK && null != KK && !ri(KK)) || IK.test(KK) || !gK.test(KK) || null != wK && KK in Object(wK)
      }

      function Tw(KK) {
        return KK === KK && !Xi(KK)
      }

      function Gw(KK, wK) {
        return function(iK) {
          return null != iK && iK[KK] === wK && (void 0 !== wK || KK in Object(iK))
        }
      }(rw && zw(new rw(new ArrayBuffer(1))) != qK || Qw && zw(new Qw) != UK || Ww && zw(Ww.resolve()) != jK || Uw && zw(new Uw) != RK || vw && zw(new vw) != uK) && (zw = function(KK) {
        var wK = BK.call(KK),
          iK = wK == sK ? KK.constructor : void 0,
          pK = iK ? lw(iK) : void 0;
        if (pK) switch (pK) {
          case jw:
            return qK;
          case tw:
            return UK;
          case Rw:
            return jK;
          case Pw:
            return RK;
          case uw:
            return uK
        }
        return wK
      });
      var Ew = nw((function(KK) {
        var wK;
        KK = null == (wK = KK) ? "" : function(KK) {
          if ("string" == typeof KK) return KK;
          if (ri(KK)) return gw ? gw.call(KK) : "";
          var wK = KK + "";
          return "0" == wK && 1 / KK == -1 / 0 ? "-0" : wK
        }(wK);
        var iK = [];
        return LK.test(KK) && iK.push(""), KK.replace(HK, (function(KK, wK, pK, aK) {
          iK.push(pK ? aK.replace(hK, "$1") : wK || KK)
        })), iK
      }));

      function kw(KK) {
        if ("string" == typeof KK || ri(KK)) return KK;
        var wK = KK + "";
        return "0" == wK && 1 / KK == -1 / 0 ? "-0" : wK
      }

      function lw(KK) {
        if (null != KK) {
          try {
            return lK.call(KK)
          } catch (wK) {}
          try {
            return KK + ""
          } catch (wK) {}
        }
        return ""
      }

      function nw(KK, wK) {
        if ("function" != typeof KK || wK && "function" != typeof wK) throw new TypeError("Expected a function");
        var iK = function() {
          var pK = arguments,
            aK = wK ? wK.apply(this, pK) : pK[0],
            AK = iK.cache;
          if (AK.has(aK)) return AK.get(aK);
          var XK = KK.apply(this, pK);
          return iK.cache = AK.set(aK, XK), XK
        };
        return iK.cache = new(nw.Cache || Hw), iK
      }

      function Bw(KK, wK) {
        return KK === wK || KK !== KK && wK !== wK
      }

      function Ki(KK) {
        return function(KK) {
          return Vi(KK) && ii(KK)
        }(KK) && nK.call(KK, "callee") && (!Aw.call(KK, "callee") || BK.call(KK) == AK)
      }
      nw.Cache = Hw;
      var wi = Array.isArray;

      function ii(KK) {
        return null != KK && Ai(KK.length) && !ai(KK)
      }

      function ai(KK) {
        var wK = Xi(KK) ? BK.call(KK) : "";
        return wK == WK || "[object GeneratorFunction]" == wK
      }

      function Ai(KK) {
        return "number" == typeof KK && KK > -1 && KK % 1 == 0 && KK <= pK
      }

      function Xi(KK) {
        var wK = typeof KK;
        return !!KK && ("object" == wK || "function" == wK)
      }

      function Vi(KK) {
        return !!KK && "object" == typeof KK
      }

      function ri(KK) {
        return "symbol" == typeof KK || Vi(KK) && BK.call(KK) == PK
      }
      var Qi, Wi = oK ? (Qi = oK, function(KK) {
        return Qi(KK)
      }) : function(KK) {
        return Vi(KK) && Ai(KK.length) && !!CK[BK.call(KK)]
      };

      function Ui(KK) {
        return ii(KK) ? bw(KK) : ow(KK)
      }

      function vi(KK) {
        return KK
      }
      KK.exports = function(KK, wK, iK) {
        var pK, aK = wi(KK) || Wi(KK);
        if (wK = ew(wK), null == iK)
          if (aK || Xi(KK)) {
            var AK = KK.constructor;
            iK = aK ? wi(KK) ? new AK : [] : ai(AK) && Xi(pK = pw(KK)) ? aw(pK) : {}
          } else iK = {};
        return (aK ? FK : Jw)(KK, (function(KK, pK, aK) {
          return wK(iK, KK, pK, aK)
        })), iK
      }
    }(YX, YX.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      i: qX
    } = pK
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);