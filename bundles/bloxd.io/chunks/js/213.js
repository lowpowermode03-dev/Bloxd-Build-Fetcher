export const id = 213;
export const ids = [213];
export const modules = {
  10265: (II, LI, eI) => {
    eI.d(LI, {
      b: () => Ma,
      c: () => ke,
      e: () => cK,
      h: () => ge
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      e: () => jA,
      m: () => VA,
      i: () => iA,
      n: () => sA,
      q: () => UA,
      u: () => GX,
      x: () => nA,
      v: () => DA,
      B: () => TX,
      F: () => AX,
      G: () => yX,
      K: () => WA,
      O: () => FA,
      S: () => aX,
      U: () => fX,
      V: () => uX,
      $: () => lA,
      Z: () => NA,
      bb: () => SX,
      db: () => KX
    });
    var XI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function aI(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }
    var KI, SI = {
      exports: {}
    };
    var fI, GI, uI = (KI || (KI = 1, function(II) {
        var LI = Object.prototype.hasOwnProperty,
          eI = "~";

        function AI() {}

        function XI(II, LI, eI) {
          this.ly = II, this.context = LI, this.once = eI || !1
        }

        function aI(II, LI, AI, aI, KI) {
          if ("function" !== typeof AI) throw new TypeError("The listener must be a function");
          var SI = new XI(AI, aI || II, KI),
            fI = eI ? eI + LI : LI;
          return II._events[fI] ? II._events[fI].ly ? II._events[fI] = [II._events[fI], SI] : II._events[fI].push(SI) : (II._events[fI] = SI, II._eventsCount++), II
        }

        function KI(II, LI) {
          0 === --II._eventsCount ? II._events = new AI : delete II._events[LI]
        }

        function SI() {
          this._events = new AI, this._eventsCount = 0
        }
        Object.create && (AI.prototype = Object.create(null), (new AI).__proto__ || (eI = !1)), SI.prototype.eventNames = function() {
          var II, AI, XI = [];
          if (0 === this._eventsCount) return XI;
          for (AI in II = this._events) LI.call(II, AI) && XI.push(eI ? AI.slice(1) : AI);
          return Object.getOwnPropertySymbols ? XI.concat(Object.getOwnPropertySymbols(II)) : XI
        }, SI.prototype.listeners = function(II) {
          var LI = eI ? eI + II : II,
            AI = this._events[LI];
          if (!AI) return [];
          if (AI.ly) return [AI.ly];
          for (var XI = 0, aI = AI.length, KI = new Array(aI); XI < aI; XI++) KI[XI] = AI[XI].ly;
          return KI
        }, SI.prototype.listenerCount = function(II) {
          var LI = eI ? eI + II : II,
            AI = this._events[LI];
          return AI ? AI.ly ? 1 : AI.length : 0
        }, SI.prototype.emit = function(II, LI, AI, XI, aI, KI) {
          var SI = eI ? eI + II : II;
          if (!this._events[SI]) return !1;
          var fI, GI, uI = this._events[SI],
            yI = arguments.length;
          if (uI.ly) {
            switch (uI.once && this.removeListener(II, uI.ly, void 0, !0), yI) {
              case 1:
                return uI.ly.call(uI.context), !0;
              case 2:
                return uI.ly.call(uI.context, LI), !0;
              case 3:
                return uI.ly.call(uI.context, LI, AI), !0;
              case 4:
                return uI.ly.call(uI.context, LI, AI, XI), !0;
              case 5:
                return uI.ly.call(uI.context, LI, AI, XI, aI), !0;
              case 6:
                return uI.ly.call(uI.context, LI, AI, XI, aI, KI), !0
            }
            for (GI = 1, fI = new Array(yI - 1); GI < yI; GI++) fI[GI - 1] = arguments[GI];
            uI.ly.apply(uI.context, fI)
          } else {
            var TI, HI = uI.length;
            for (GI = 0; GI < HI; GI++) switch (uI[GI].once && this.removeListener(II, uI[GI].ly, void 0, !0), yI) {
              case 1:
                uI[GI].ly.call(uI[GI].context);
                break;
              case 2:
                uI[GI].ly.call(uI[GI].context, LI);
                break;
              case 3:
                uI[GI].ly.call(uI[GI].context, LI, AI);
                break;
              case 4:
                uI[GI].ly.call(uI[GI].context, LI, AI, XI);
                break;
              default:
                if (!fI)
                  for (TI = 1, fI = new Array(yI - 1); TI < yI; TI++) fI[TI - 1] = arguments[TI];
                uI[GI].ly.apply(uI[GI].context, fI)
            }
          }
          return !0
        }, SI.prototype.on = function(II, LI, eI) {
          return aI(this, II, LI, eI, !1)
        }, SI.prototype.once = function(II, LI, eI) {
          return aI(this, II, LI, eI, !0)
        }, SI.prototype.removeListener = function(II, LI, AI, XI) {
          var aI = eI ? eI + II : II;
          if (!this._events[aI]) return this;
          if (!LI) return KI(this, aI), this;
          var SI = this._events[aI];
          if (SI.ly) SI.ly !== LI || XI && !SI.once || AI && SI.context !== AI || KI(this, aI);
          else {
            for (var fI = 0, GI = [], uI = SI.length; fI < uI; fI++)(SI[fI].ly !== LI || XI && !SI[fI].once || AI && SI[fI].context !== AI) && GI.push(SI[fI]);
            GI.length ? this._events[aI] = 1 === GI.length ? GI[0] : GI : KI(this, aI)
          }
          return this
        }, SI.prototype.JT = function(II) {
          var LI;
          return II ? (LI = eI ? eI + II : II, this._events[LI] && KI(this, LI)) : (this._events = new AI, this._eventsCount = 0), this
        }, SI.prototype.off = SI.prototype.removeListener, SI.prototype.addListener = SI.prototype.on, SI.prefixed = eI, SI.EventEmitter = SI, II.exports = SI
      }(SI)), SI.exports),
      yI = aI(uI);
    ! function(II) {
      II.assertEqual = II => II, II.assertIs = function(II) {}, II.assertNever = function(II) {
        throw new Error
      }, II.arrayToEnum = II => {
        const LI = {};
        for (const eI of II) LI[eI] = eI;
        return LI
      }, II.getValidEnumValues = LI => {
        const eI = II.objectKeys(LI).filter((II => "number" !== typeof LI[LI[II]])),
          AI = {};
        for (const II of eI) AI[II] = LI[II];
        return II.objectValues(AI)
      }, II.objectValues = LI => II.objectKeys(LI).map((function(II) {
        return LI[II]
      })), II.objectKeys = "function" === typeof Object.keys ? II => Object.keys(II) : II => {
        const LI = [];
        for (const eI in II) Object.prototype.hasOwnProperty.call(II, eI) && LI.push(eI);
        return LI
      }, II.find = (II, LI) => {
        for (const eI of II)
          if (LI(eI)) return eI
      }, II.isInteger = "function" === typeof Number.isInteger ? II => Number.isInteger(II) : II => "number" === typeof II && isFinite(II) && Math.floor(II) === II, II.joinValues = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return II.map((II => "string" === typeof II ? `'${II}'` : II)).join(LI)
      }, II.jsonStringifyReplacer = (II, LI) => "bigint" === typeof LI ? LI.toString() : LI
    }(fI || (fI = {})),
    function(II) {
      II.mergeShapes = (II, LI) => ({
        ...II,
        ...LI
      })
    }(GI || (GI = {}));
    const TI = fI.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      HI = II => {
        switch (typeof II) {
          case "undefined":
            return TI.undefined;
          case "string":
            return TI.string;
          case "number":
            return isNaN(II) ? TI.nan : TI.number;
          case "boolean":
            return TI.boolean;
          case "function":
            return TI.function;
          case "bigint":
            return TI.bigint;
          case "symbol":
            return TI.symbol;
          case "object":
            return Array.isArray(II) ? TI.array : null === II ? TI.null : II.then && "function" === typeof II.then && II.catch && "function" === typeof II.catch ? TI.promise : "undefined" !== typeof Map && II instanceof Map ? TI.map : "undefined" !== typeof Set && II instanceof Set ? TI.set : "undefined" !== typeof Date && II instanceof Date ? TI.date : TI.object;
          default:
            return TI.unknown
        }
      },
      vI = fI.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class cI extends Error {
      constructor(II) {
        var LI;
        super(), LI = this, this.issues = [], this.addIssue = II => {
          this.issues = [...this.issues, II]
        }, this.addIssues = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          LI.issues = [...LI.issues, ...II]
        };
        const eI = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, eI) : this.__proto__ = eI, this.name = "ZodError", this.issues = II
      }
      get errors() {
        return this.issues
      }
      format(II) {
        const LI = II || function(II) {
            return II.message
          },
          eI = {
            _errors: []
          },
          AI = II => {
            for (const XI of II.issues)
              if ("invalid_union" === XI.code) XI.unionErrors.map(AI);
              else if ("invalid_return_type" === XI.code) AI(XI.returnTypeError);
            else if ("invalid_arguments" === XI.code) AI(XI.argumentsError);
            else if (0 === XI.path.length) eI._errors.push(LI(XI));
            else {
              let II = eI,
                AI = 0;
              for (; AI < XI.path.length;) {
                const eI = XI.path[AI];
                AI === XI.path.length - 1 ? (II[eI] = II[eI] || {
                  _errors: []
                }, II[eI]._errors.push(LI(XI))) : II[eI] = II[eI] || {
                  _errors: []
                }, II = II[eI], AI++
              }
            }
          };
        return AI(this), eI
      }
      static assert(II) {
        if (!(II instanceof cI)) throw new Error(`Not a ZodError: ${II}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, fI.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : II => II.message;
        const LI = {},
          eI = [];
        for (const AI of this.issues) AI.path.length > 0 ? (LI[AI.path[0]] = LI[AI.path[0]] || [], LI[AI.path[0]].push(II(AI))) : eI.push(II(AI));
        return {
          formErrors: eI,
          fieldErrors: LI
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    cI.create = II => new cI(II);
    const JI = (II, LI) => {
      let eI;
      switch (II.code) {
        case vI.invalid_type:
          eI = II.received === TI.undefined ? "Required" : `Expected ${II.expected}, received ${II.received}`;
          break;
        case vI.invalid_literal:
          eI = `Invalid literal value, expected ${JSON.stringify(II.expected,fI.jsonStringifyReplacer)}`;
          break;
        case vI.unrecognized_keys:
          eI = `Unrecognized key(s) in object: ${fI.joinValues(II.keys,", ")}`;
          break;
        case vI.invalid_union:
          eI = "Invalid input";
          break;
        case vI.invalid_union_discriminator:
          eI = `Invalid discriminator value. Expected ${fI.joinValues(II.options)}`;
          break;
        case vI.invalid_enum_value:
          eI = `Invalid enum value. Expected ${fI.joinValues(II.options)}, received '${II.received}'`;
          break;
        case vI.invalid_arguments:
          eI = "Invalid function arguments";
          break;
        case vI.invalid_return_type:
          eI = "Invalid function return type";
          break;
        case vI.invalid_date:
          eI = "Invalid date";
          break;
        case vI.invalid_string:
          "object" === typeof II.validation ? "includes" in II.validation ? (eI = `Invalid input: must include "${II.validation.includes}"`, "number" === typeof II.validation.position && (eI = `${eI} at one or more positions greater than or equal to ${II.validation.position}`)) : "startsWith" in II.validation ? eI = `Invalid input: must start with "${II.validation.startsWith}"` : "endsWith" in II.validation ? eI = `Invalid input: must end with "${II.validation.endsWith}"` : fI.assertNever(II.validation) : eI = "regex" !== II.validation ? `Invalid ${II.validation}` : "Invalid";
          break;
        case vI.too_small:
          eI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at least":"more than"} ${II.minimum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at least":"over"} ${II.minimum} character(s)` : "number" === II.type ? `Number must be ${II.exact?"exactly equal to ":II.inclusive?"greater than or equal to ":"greater than "}${II.minimum}` : "date" === II.type ? `Date must be ${II.exact?"exactly equal to ":II.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(II.minimum))}` : "Invalid input";
          break;
        case vI.too_big:
          eI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at most":"less than"} ${II.maximum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at most":"under"} ${II.maximum} character(s)` : "number" === II.type ? `Number must be ${II.exact?"exactly":II.inclusive?"less than or equal to":"less than"} ${II.maximum}` : "bigint" === II.type ? `BigInt must be ${II.exact?"exactly":II.inclusive?"less than or equal to":"less than"} ${II.maximum}` : "date" === II.type ? `Date must be ${II.exact?"exactly":II.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(II.maximum))}` : "Invalid input";
          break;
        case vI.custom:
          eI = "Invalid input";
          break;
        case vI.invalid_intersection_types:
          eI = "Intersection results could not be merged";
          break;
        case vI.not_multiple_of:
          eI = `Number must be a multiple of ${II.multipleOf}`;
          break;
        case vI.not_finite:
          eI = "Number must be finite";
          break;
        default:
          eI = LI.defaultError, fI.assertNever(II)
      }
      return {
        message: eI
      }
    };
    let BI = JI;

    function hI() {
      return BI
    }
    const pI = II => {
      const {
        data: LI,
        path: eI,
        errorMaps: AI,
        issueData: XI
      } = II, aI = [...eI, ...XI.path || []], KI = {
        ...XI,
        path: aI
      };
      if (void 0 !== XI.message) return {
        ...XI,
        path: aI,
        message: XI.message
      };
      let SI = "";
      const fI = AI.filter((II => !!II)).slice().reverse();
      for (const GI of fI) SI = GI(KI, {
        data: LI,
        defaultError: SI
      }).message;
      return {
        ...XI,
        path: aI,
        message: SI
      }
    };

    function zI(II, LI) {
      const eI = hI(),
        AI = pI({
          issueData: LI,
          data: II.data,
          path: II.path,
          errorMaps: [II.common.contextualErrorMap, II.schemaErrorMap, eI, eI === JI ? void 0 : JI].filter((II => !!II))
        });
      II.common.issues.push(AI)
    }
    class dI {
      constructor() {
        this.value = "valid"
      }
      mD() {
        "valid" === this.value && (this.value = "mD")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(II, LI) {
        const eI = [];
        for (const AI of LI) {
          if ("aborted" === AI.status) return CI;
          "mD" === AI.status && II.mD(), eI.push(AI.value)
        }
        return {
          status: II.value,
          value: eI
        }
      }
      static async mergeObjectAsync(II, LI) {
        const eI = [];
        for (const AI of LI) {
          const II = await AI.key,
            LI = await AI.value;
          eI.push({
            key: II,
            value: LI
          })
        }
        return dI.mergeObjectSync(II, eI)
      }
      static mergeObjectSync(II, LI) {
        const eI = {};
        for (const AI of LI) {
          const {
            key: LI,
            value: XI
          } = AI;
          if ("aborted" === LI.status) return CI;
          if ("aborted" === XI.status) return CI;
          "mD" === LI.status && II.mD(), "mD" === XI.status && II.mD(), "__proto__" === LI.value || "undefined" === typeof XI.value && !AI.alwaysSet || (eI[LI.value] = XI.value)
        }
        return {
          status: II.value,
          value: eI
        }
      }
    }
    const CI = Object.freeze({
        status: "aborted"
      }),
      wI = II => ({
        status: "mD",
        value: II
      }),
      mI = II => ({
        status: "valid",
        value: II
      }),
      UI = II => "aborted" === II.status,
      sI = II => "mD" === II.status,
      WI = II => "valid" === II.status,
      FI = II => "undefined" !== typeof Promise && II instanceof Promise;

    function lI(II, LI, eI, AI) {
      if ("function" === typeof LI ? II !== LI || !AI : !LI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return LI.get(II)
    }

    function nI(II, LI, eI, AI, XI) {
      if ("function" === typeof LI ? II !== LI || !XI : !LI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return LI.set(II, eI), eI
    }
    var DI, OI, MI;
    "function" === typeof SuppressedError && SuppressedError,
      function(II) {
        II.errToObj = II => "string" === typeof II ? {
          message: II
        } : II || {}, II.toString = II => "string" === typeof II ? II : null === II || void 0 === II ? void 0 : II.message
      }(DI || (DI = {}));
    class NI {
      constructor(II, LI, eI, AI) {
        this._cachedPath = [], this.parent = II, this.data = LI, this._path = eI, this._key = AI
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const ZI = (II, LI) => {
      if (WI(LI)) return {
        success: !0,
        data: LI.value
      };
      if (!II.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const LI = new cI(II.common.issues);
          return this._error = LI, this._error
        }
      }
    };

    function jI(II) {
      if (!II) return {};
      const {
        errorMap: LI,
        invalid_type_error: eI,
        required_error: AI,
        description: XI
      } = II;
      if (LI && (eI || AI)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (LI) return {
        errorMap: LI,
        description: XI
      };
      return {
        errorMap: (LI, XI) => {
          var aI, KI;
          const {
            message: SI
          } = II;
          return "invalid_enum_value" === LI.code ? {
            message: null !== SI && void 0 !== SI ? SI : XI.defaultError
          } : "undefined" === typeof XI.data ? {
            message: null !== (aI = null !== SI && void 0 !== SI ? SI : AI) && void 0 !== aI ? aI : XI.defaultError
          } : "invalid_type" !== LI.code ? {
            message: XI.defaultError
          } : {
            message: null !== (KI = null !== SI && void 0 !== SI ? SI : eI) && void 0 !== KI ? KI : XI.defaultError
          }
        },
        description: XI
      }
    }
    class QI {
      constructor(II) {
        this.spa = this.safeParseAsync, this._def = II, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(II) {
        return HI(II.data)
      }
      _getOrReturnCtx(II, LI) {
        return LI || {
          common: II.parent.common,
          data: II.data,
          parsedType: HI(II.data),
          schemaErrorMap: this._def.errorMap,
          path: II.path,
          parent: II.parent
        }
      }
      _processInputParams(II) {
        return {
          status: new dI,
          ctx: {
            common: II.parent.common,
            data: II.data,
            parsedType: HI(II.data),
            schemaErrorMap: this._def.errorMap,
            path: II.path,
            parent: II.parent
          }
        }
      }
      _parseSync(II) {
        const LI = this._parse(II);
        if (FI(LI)) throw new Error("Synchronous parse encountered promise.");
        return LI
      }
      _parseAsync(II) {
        const LI = this._parse(II);
        return Promise.resolve(LI)
      }
      parse(II, LI) {
        const eI = this.safeParse(II, LI);
        if (eI.success) return eI.data;
        throw eI.error
      }
      safeParse(II, LI) {
        var eI;
        const AI = {
            common: {
              issues: [],
              async: null !== (eI = null === LI || void 0 === LI ? void 0 : LI.async) && void 0 !== eI && eI,
              contextualErrorMap: null === LI || void 0 === LI ? void 0 : LI.errorMap
            },
            path: (null === LI || void 0 === LI ? void 0 : LI.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: II,
            parsedType: HI(II)
          },
          XI = this._parseSync({
            data: II,
            path: AI.path,
            parent: AI
          });
        return ZI(AI, XI)
      }
      async parseAsync(II, LI) {
        const eI = await this.safeParseAsync(II, LI);
        if (eI.success) return eI.data;
        throw eI.error
      }
      async safeParseAsync(II, LI) {
        const eI = {
            common: {
              issues: [],
              contextualErrorMap: null === LI || void 0 === LI ? void 0 : LI.errorMap,
              async: !0
            },
            path: (null === LI || void 0 === LI ? void 0 : LI.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: II,
            parsedType: HI(II)
          },
          AI = this._parse({
            data: II,
            path: eI.path,
            parent: eI
          }),
          XI = await (FI(AI) ? AI : Promise.resolve(AI));
        return ZI(eI, XI)
      }
      refine(II, LI) {
        const eI = II => "string" === typeof LI || "undefined" === typeof LI ? {
          message: LI
        } : "function" === typeof LI ? LI(II) : LI;
        return this._refinement(((LI, AI) => {
          const XI = II(LI),
            aI = () => AI.addIssue({
              code: vI.custom,
              ...eI(LI)
            });
          return "undefined" !== typeof Promise && XI instanceof Promise ? XI.then((II => !!II || (aI(), !1))) : !!XI || (aI(), !1)
        }))
      }
      refinement(II, LI) {
        return this._refinement(((eI, AI) => !!II(eI) || (AI.addIssue("function" === typeof LI ? LI(eI, AI) : LI), !1)))
      }
      _refinement(II) {
        return new NL({
          schema: this,
          typeName: tL.ZodEffects,
          effect: {
            type: "refinement",
            refinement: II
          }
        })
      }
      superRefine(II) {
        return this._refinement(II)
      }
      optional() {
        return ZL.create(this, this._def)
      }
      nullable() {
        return jL.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return cL.create(this, this._def)
      }
      promise() {
        return ML.create(this, this._def)
      }
      or(II) {
        return hL.create([this, II], this._def)
      }
      and(II) {
        return CL.create(this, II, this._def)
      }
      transform(II) {
        return new NL({
          ...jI(this._def),
          schema: this,
          typeName: tL.ZodEffects,
          effect: {
            type: "transform",
            transform: II
          }
        })
      }
      default (II) {
        const LI = "function" === typeof II ? II : () => II;
        return new QL({
          ...jI(this._def),
          innerType: this,
          defaultValue: LI,
          typeName: tL.ZodDefault
        })
      }
      brand() {
        return new xL({
          typeName: tL.ZodBranded,
          type: this,
          ...jI(this._def)
        })
      } catch (II) {
        const LI = "function" === typeof II ? II : () => II;
        return new iL({
          ...jI(this._def),
          innerType: this,
          catchValue: LI,
          typeName: tL.ZodCatch
        })
      }
      describe(II) {
        return new(0, this.constructor)({
          ...this._def,
          description: II
        })
      }
      pipe(II) {
        return YL.create(this, II)
      }
      readonly() {
        return rL.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const iI = /^c[^\s-]{8,}$/i,
      VI = /^[0-9a-z]+$/,
      EI = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      xI = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      YI = /^[a-z0-9_-]{21}$/i,
      rI = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      RI = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let qI;
    const tI = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      gI = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      PI = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      bI = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      kI = new RegExp(`^${bI}$`);

    function oI(II) {
      let LI = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return II.precision ? LI = `${LI}\\.\\d{${II.precision}}` : null == II.precision && (LI = `${LI}(\\.\\d+)?`), LI
    }

    function IL(II) {
      let LI = `${bI}T${oI(II)}`;
      const eI = [];
      return eI.push(II.local ? "Z?" : "Z"), II.offset && eI.push("([+-]\\d{2}:?\\d{2})"), LI = `${LI}(${eI.join("|")})`, new RegExp(`^${LI}$`)
    }

    function LL(II, LI) {
      return !("v4" !== LI && LI || !tI.test(II)) || !("v6" !== LI && LI || !gI.test(II))
    }
    class eL extends QI {
      _parse(II) {
        this._def.coerce && (II.data = String(II.data));
        if (this._getType(II) !== TI.string) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.string,
            received: LI.parsedType
          }), CI
        }
        const LI = new dI;
        let eI;
        for (const XI of this._def.checks)
          if ("min" === XI.kind) II.data.length < XI.value && (eI = this._getOrReturnCtx(II, eI), zI(eI, {
            code: vI.too_small,
            minimum: XI.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: XI.message
          }), LI.mD());
          else if ("max" === XI.kind) II.data.length > XI.value && (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          code: vI.too_big,
          maximum: XI.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: XI.message
        }), LI.mD());
        else if ("length" === XI.kind) {
          const AI = II.data.length > XI.value,
            aI = II.data.length < XI.value;
          (AI || aI) && (eI = this._getOrReturnCtx(II, eI), AI ? zI(eI, {
            code: vI.too_big,
            maximum: XI.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: XI.message
          }) : aI && zI(eI, {
            code: vI.too_small,
            minimum: XI.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: XI.message
          }), LI.mD())
        } else if ("email" === XI.kind) RI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "email",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("emoji" === XI.kind) qI || (qI = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), qI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "emoji",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("uuid" === XI.kind) xI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "uuid",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("nanoid" === XI.kind) YI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "nanoid",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("cuid" === XI.kind) iI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "cuid",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("cuid2" === XI.kind) VI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "cuid2",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("ulid" === XI.kind) EI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "ulid",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD());
        else if ("url" === XI.kind) try {
          new URL(II.data)
        } catch (AI) {
          eI = this._getOrReturnCtx(II, eI), zI(eI, {
            validation: "url",
            code: vI.invalid_string,
            message: XI.message
          }), LI.mD()
        } else if ("regex" === XI.kind) {
          XI.regex.lastIndex = 0;
          XI.regex.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
            validation: "regex",
            code: vI.invalid_string,
            message: XI.message
          }), LI.mD())
        } else if ("trim" === XI.kind) II.data = II.data.trim();
        else if ("includes" === XI.kind) II.data.includes(XI.value, XI.position) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          code: vI.invalid_string,
          validation: {
            includes: XI.value,
            position: XI.position
          },
          message: XI.message
        }), LI.mD());
        else if ("toLowerCase" === XI.kind) II.data = II.data.toLowerCase();
        else if ("toUpperCase" === XI.kind) II.data = II.data.toUpperCase();
        else if ("startsWith" === XI.kind) II.data.startsWith(XI.value) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          code: vI.invalid_string,
          validation: {
            startsWith: XI.value
          },
          message: XI.message
        }), LI.mD());
        else if ("endsWith" === XI.kind) II.data.endsWith(XI.value) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          code: vI.invalid_string,
          validation: {
            endsWith: XI.value
          },
          message: XI.message
        }), LI.mD());
        else if ("datetime" === XI.kind) {
          IL(XI).test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
            code: vI.invalid_string,
            validation: "datetime",
            message: XI.message
          }), LI.mD())
        } else if ("date" === XI.kind) {
          kI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
            code: vI.invalid_string,
            validation: "date",
            message: XI.message
          }), LI.mD())
        } else if ("time" === XI.kind) {
          new RegExp(`^${oI(XI)}$`).test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
            code: vI.invalid_string,
            validation: "time",
            message: XI.message
          }), LI.mD())
        } else "duration" === XI.kind ? rI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "duration",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD()) : "ip" === XI.kind ? LL(II.data, XI.version) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "ip",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD()) : "base64" === XI.kind ? PI.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          validation: "base64",
          code: vI.invalid_string,
          message: XI.message
        }), LI.mD()) : fI.assertNever(XI);
        return {
          status: LI.value,
          value: II.data
        }
      }
      _regex(II, LI, eI) {
        return this.refinement((LI => II.test(LI)), {
          validation: LI,
          code: vI.invalid_string,
          ...DI.errToObj(eI)
        })
      }
      _addCheck(II) {
        return new eL({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      email(II) {
        return this._addCheck({
          kind: "email",
          ...DI.errToObj(II)
        })
      }
      url(II) {
        return this._addCheck({
          kind: "url",
          ...DI.errToObj(II)
        })
      }
      emoji(II) {
        return this._addCheck({
          kind: "emoji",
          ...DI.errToObj(II)
        })
      }
      uuid(II) {
        return this._addCheck({
          kind: "uuid",
          ...DI.errToObj(II)
        })
      }
      nanoid(II) {
        return this._addCheck({
          kind: "nanoid",
          ...DI.errToObj(II)
        })
      }
      cuid(II) {
        return this._addCheck({
          kind: "cuid",
          ...DI.errToObj(II)
        })
      }
      cuid2(II) {
        return this._addCheck({
          kind: "cuid2",
          ...DI.errToObj(II)
        })
      }
      ulid(II) {
        return this._addCheck({
          kind: "ulid",
          ...DI.errToObj(II)
        })
      }
      base64(II) {
        return this._addCheck({
          kind: "base64",
          ...DI.errToObj(II)
        })
      }
      ip(II) {
        return this._addCheck({
          kind: "ip",
          ...DI.errToObj(II)
        })
      }
      datetime(II) {
        var LI, eI;
        return "string" === typeof II ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: II
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === II || void 0 === II ? void 0 : II.precision) ? null : null === II || void 0 === II ? void 0 : II.precision,
          offset: null !== (LI = null === II || void 0 === II ? void 0 : II.offset) && void 0 !== LI && LI,
          local: null !== (eI = null === II || void 0 === II ? void 0 : II.local) && void 0 !== eI && eI,
          ...DI.errToObj(null === II || void 0 === II ? void 0 : II.message)
        })
      }
      date(II) {
        return this._addCheck({
          kind: "date",
          message: II
        })
      }
      time(II) {
        return "string" === typeof II ? this._addCheck({
          kind: "time",
          precision: null,
          message: II
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === II || void 0 === II ? void 0 : II.precision) ? null : null === II || void 0 === II ? void 0 : II.precision,
          ...DI.errToObj(null === II || void 0 === II ? void 0 : II.message)
        })
      }
      duration(II) {
        return this._addCheck({
          kind: "duration",
          ...DI.errToObj(II)
        })
      }
      regex(II, LI) {
        return this._addCheck({
          kind: "regex",
          regex: II,
          ...DI.errToObj(LI)
        })
      }
      includes(II, LI) {
        return this._addCheck({
          kind: "includes",
          value: II,
          position: null === LI || void 0 === LI ? void 0 : LI.position,
          ...DI.errToObj(null === LI || void 0 === LI ? void 0 : LI.message)
        })
      }
      startsWith(II, LI) {
        return this._addCheck({
          kind: "startsWith",
          value: II,
          ...DI.errToObj(LI)
        })
      }
      endsWith(II, LI) {
        return this._addCheck({
          kind: "endsWith",
          value: II,
          ...DI.errToObj(LI)
        })
      }
      min(II, LI) {
        return this._addCheck({
          kind: "min",
          value: II,
          ...DI.errToObj(LI)
        })
      }
      max(II, LI) {
        return this._addCheck({
          kind: "max",
          value: II,
          ...DI.errToObj(LI)
        })
      }
      length(II, LI) {
        return this._addCheck({
          kind: "length",
          value: II,
          ...DI.errToObj(LI)
        })
      }
      nonempty(II) {
        return this.min(1, DI.errToObj(II))
      }
      trim() {
        return new eL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new eL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new eL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((II => "datetime" === II.kind))
      }
      get isDate() {
        return !!this._def.checks.find((II => "date" === II.kind))
      }
      get isTime() {
        return !!this._def.checks.find((II => "time" === II.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((II => "duration" === II.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((II => "email" === II.kind))
      }
      get isURL() {
        return !!this._def.checks.find((II => "url" === II.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((II => "emoji" === II.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((II => "uuid" === II.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((II => "nanoid" === II.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((II => "cuid" === II.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((II => "cuid2" === II.kind))
      }
      get isULID() {
        return !!this._def.checks.find((II => "ulid" === II.kind))
      }
      get isIP() {
        return !!this._def.checks.find((II => "ip" === II.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((II => "base64" === II.kind))
      }
      get minLength() {
        let II = null;
        for (const LI of this._def.checks) "min" === LI.kind && (null === II || LI.value > II) && (II = LI.value);
        return II
      }
      get maxLength() {
        let II = null;
        for (const LI of this._def.checks) "max" === LI.kind && (null === II || LI.value < II) && (II = LI.value);
        return II
      }
    }

    function AL(II, LI) {
      const eI = (II.toString().split(".")[1] || "").length,
        AI = (LI.toString().split(".")[1] || "").length,
        XI = eI > AI ? eI : AI;
      return parseInt(II.toFixed(XI).replace(".", "")) % parseInt(LI.toFixed(XI).replace(".", "")) / Math.pow(10, XI)
    }
    eL.create = II => {
      var LI;
      return new eL({
        checks: [],
        typeName: tL.ZodString,
        coerce: null !== (LI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== LI && LI,
        ...jI(II)
      })
    };
    class XL extends QI {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(II) {
        this._def.coerce && (II.data = Number(II.data));
        if (this._getType(II) !== TI.number) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.number,
            received: LI.parsedType
          }), CI
        }
        let LI;
        const eI = new dI;
        for (const AI of this._def.checks)
          if ("int" === AI.kind) fI.isInteger(II.data) || (LI = this._getOrReturnCtx(II, LI), zI(LI, {
            code: vI.invalid_type,
            expected: "integer",
            received: "float",
            message: AI.message
          }), eI.mD());
          else if ("min" === AI.kind) {
          (AI.inclusive ? II.data < AI.value : II.data <= AI.value) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
            code: vI.too_small,
            minimum: AI.value,
            type: "number",
            inclusive: AI.inclusive,
            exact: !1,
            message: AI.message
          }), eI.mD())
        } else if ("max" === AI.kind) {
          (AI.inclusive ? II.data > AI.value : II.data >= AI.value) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
            code: vI.too_big,
            maximum: AI.value,
            type: "number",
            inclusive: AI.inclusive,
            exact: !1,
            message: AI.message
          }), eI.mD())
        } else "multipleOf" === AI.kind ? 0 !== AL(II.data, AI.value) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
          code: vI.not_multiple_of,
          multipleOf: AI.value,
          message: AI.message
        }), eI.mD()) : "finite" === AI.kind ? Number.isFinite(II.data) || (LI = this._getOrReturnCtx(II, LI), zI(LI, {
          code: vI.not_finite,
          message: AI.message
        }), eI.mD()) : fI.assertNever(AI);
        return {
          status: eI.value,
          value: II.data
        }
      }
      gte(II, LI) {
        return this.setLimit("min", II, !0, DI.toString(LI))
      }
      gt(II, LI) {
        return this.setLimit("min", II, !1, DI.toString(LI))
      }
      lte(II, LI) {
        return this.setLimit("max", II, !0, DI.toString(LI))
      }
      lt(II, LI) {
        return this.setLimit("max", II, !1, DI.toString(LI))
      }
      setLimit(II, LI, eI, AI) {
        return new XL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: II,
            value: LI,
            inclusive: eI,
            message: DI.toString(AI)
          }]
        })
      }
      _addCheck(II) {
        return new XL({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      int(II) {
        return this._addCheck({
          kind: "int",
          message: DI.toString(II)
        })
      }
      positive(II) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: DI.toString(II)
        })
      }
      negative(II) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: DI.toString(II)
        })
      }
      nonpositive(II) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: DI.toString(II)
        })
      }
      nonnegative(II) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: DI.toString(II)
        })
      }
      multipleOf(II, LI) {
        return this._addCheck({
          kind: "multipleOf",
          value: II,
          message: DI.toString(LI)
        })
      }
      finite(II) {
        return this._addCheck({
          kind: "finite",
          message: DI.toString(II)
        })
      }
      safe(II) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: DI.toString(II)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: DI.toString(II)
        })
      }
      get minValue() {
        let II = null;
        for (const LI of this._def.checks) "min" === LI.kind && (null === II || LI.value > II) && (II = LI.value);
        return II
      }
      get maxValue() {
        let II = null;
        for (const LI of this._def.checks) "max" === LI.kind && (null === II || LI.value < II) && (II = LI.value);
        return II
      }
      get isInt() {
        return !!this._def.checks.find((II => "int" === II.kind || "multipleOf" === II.kind && fI.isInteger(II.value)))
      }
      get isFinite() {
        let II = null,
          LI = null;
        for (const eI of this._def.checks) {
          if ("finite" === eI.kind || "int" === eI.kind || "multipleOf" === eI.kind) return !0;
          "min" === eI.kind ? (null === LI || eI.value > LI) && (LI = eI.value) : "max" === eI.kind && (null === II || eI.value < II) && (II = eI.value)
        }
        return Number.isFinite(LI) && Number.isFinite(II)
      }
    }
    XL.create = II => new XL({
      checks: [],
      typeName: tL.ZodNumber,
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      ...jI(II)
    });
    class aL extends QI {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(II) {
        this._def.coerce && (II.data = BigInt(II.data));
        if (this._getType(II) !== TI.bigint) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.bigint,
            received: LI.parsedType
          }), CI
        }
        let LI;
        const eI = new dI;
        for (const AI of this._def.checks)
          if ("min" === AI.kind) {
            (AI.inclusive ? II.data < AI.value : II.data <= AI.value) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
              code: vI.too_small,
              type: "bigint",
              minimum: AI.value,
              inclusive: AI.inclusive,
              message: AI.message
            }), eI.mD())
          } else if ("max" === AI.kind) {
          (AI.inclusive ? II.data > AI.value : II.data >= AI.value) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
            code: vI.too_big,
            type: "bigint",
            maximum: AI.value,
            inclusive: AI.inclusive,
            message: AI.message
          }), eI.mD())
        } else "multipleOf" === AI.kind ? II.data % AI.value !== BigInt(0) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
          code: vI.not_multiple_of,
          multipleOf: AI.value,
          message: AI.message
        }), eI.mD()) : fI.assertNever(AI);
        return {
          status: eI.value,
          value: II.data
        }
      }
      gte(II, LI) {
        return this.setLimit("min", II, !0, DI.toString(LI))
      }
      gt(II, LI) {
        return this.setLimit("min", II, !1, DI.toString(LI))
      }
      lte(II, LI) {
        return this.setLimit("max", II, !0, DI.toString(LI))
      }
      lt(II, LI) {
        return this.setLimit("max", II, !1, DI.toString(LI))
      }
      setLimit(II, LI, eI, AI) {
        return new aL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: II,
            value: LI,
            inclusive: eI,
            message: DI.toString(AI)
          }]
        })
      }
      _addCheck(II) {
        return new aL({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      positive(II) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: DI.toString(II)
        })
      }
      negative(II) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: DI.toString(II)
        })
      }
      nonpositive(II) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: DI.toString(II)
        })
      }
      nonnegative(II) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: DI.toString(II)
        })
      }
      multipleOf(II, LI) {
        return this._addCheck({
          kind: "multipleOf",
          value: II,
          message: DI.toString(LI)
        })
      }
      get minValue() {
        let II = null;
        for (const LI of this._def.checks) "min" === LI.kind && (null === II || LI.value > II) && (II = LI.value);
        return II
      }
      get maxValue() {
        let II = null;
        for (const LI of this._def.checks) "max" === LI.kind && (null === II || LI.value < II) && (II = LI.value);
        return II
      }
    }
    aL.create = II => {
      var LI;
      return new aL({
        checks: [],
        typeName: tL.ZodBigInt,
        coerce: null !== (LI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== LI && LI,
        ...jI(II)
      })
    };
    class KL extends QI {
      _parse(II) {
        this._def.coerce && (II.data = Boolean(II.data));
        if (this._getType(II) !== TI.boolean) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.boolean,
            received: LI.parsedType
          }), CI
        }
        return mI(II.data)
      }
    }
    KL.create = II => new KL({
      typeName: tL.ZodBoolean,
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      ...jI(II)
    });
    class SL extends QI {
      _parse(II) {
        this._def.coerce && (II.data = new Date(II.data));
        if (this._getType(II) !== TI.date) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.date,
            received: LI.parsedType
          }), CI
        }
        if (isNaN(II.data.getTime())) {
          return zI(this._getOrReturnCtx(II), {
            code: vI.invalid_date
          }), CI
        }
        const LI = new dI;
        let eI;
        for (const AI of this._def.checks) "min" === AI.kind ? II.data.getTime() < AI.value && (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          code: vI.too_small,
          message: AI.message,
          inclusive: !0,
          exact: !1,
          minimum: AI.value,
          type: "date"
        }), LI.mD()) : "max" === AI.kind ? II.data.getTime() > AI.value && (eI = this._getOrReturnCtx(II, eI), zI(eI, {
          code: vI.too_big,
          message: AI.message,
          inclusive: !0,
          exact: !1,
          maximum: AI.value,
          type: "date"
        }), LI.mD()) : fI.assertNever(AI);
        return {
          status: LI.value,
          value: new Date(II.data.getTime())
        }
      }
      _addCheck(II) {
        return new SL({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      min(II, LI) {
        return this._addCheck({
          kind: "min",
          value: II.getTime(),
          message: DI.toString(LI)
        })
      }
      max(II, LI) {
        return this._addCheck({
          kind: "max",
          value: II.getTime(),
          message: DI.toString(LI)
        })
      }
      get minDate() {
        let II = null;
        for (const LI of this._def.checks) "min" === LI.kind && (null === II || LI.value > II) && (II = LI.value);
        return null != II ? new Date(II) : null
      }
      get maxDate() {
        let II = null;
        for (const LI of this._def.checks) "max" === LI.kind && (null === II || LI.value < II) && (II = LI.value);
        return null != II ? new Date(II) : null
      }
    }
    SL.create = II => new SL({
      checks: [],
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      typeName: tL.ZodDate,
      ...jI(II)
    });
    class fL extends QI {
      _parse(II) {
        if (this._getType(II) !== TI.symbol) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.symbol,
            received: LI.parsedType
          }), CI
        }
        return mI(II.data)
      }
    }
    fL.create = II => new fL({
      typeName: tL.ZodSymbol,
      ...jI(II)
    });
    class GL extends QI {
      _parse(II) {
        if (this._getType(II) !== TI.undefined) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.undefined,
            received: LI.parsedType
          }), CI
        }
        return mI(II.data)
      }
    }
    GL.create = II => new GL({
      typeName: tL.ZodUndefined,
      ...jI(II)
    });
    class uL extends QI {
      _parse(II) {
        if (this._getType(II) !== TI.null) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.null,
            received: LI.parsedType
          }), CI
        }
        return mI(II.data)
      }
    }
    uL.create = II => new uL({
      typeName: tL.ZodNull,
      ...jI(II)
    });
    class yL extends QI {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(II) {
        return mI(II.data)
      }
    }
    yL.create = II => new yL({
      typeName: tL.ZodAny,
      ...jI(II)
    });
    class TL extends QI {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(II) {
        return mI(II.data)
      }
    }
    TL.create = II => new TL({
      typeName: tL.ZodUnknown,
      ...jI(II)
    });
    class HL extends QI {
      _parse(II) {
        const LI = this._getOrReturnCtx(II);
        return zI(LI, {
          code: vI.invalid_type,
          expected: TI.never,
          received: LI.parsedType
        }), CI
      }
    }
    HL.create = II => new HL({
      typeName: tL.ZodNever,
      ...jI(II)
    });
    class vL extends QI {
      _parse(II) {
        if (this._getType(II) !== TI.undefined) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.void,
            received: LI.parsedType
          }), CI
        }
        return mI(II.data)
      }
    }
    vL.create = II => new vL({
      typeName: tL.ZodVoid,
      ...jI(II)
    });
    class cL extends QI {
      _parse(II) {
        const {
          ctx: LI,
          status: eI
        } = this._processInputParams(II), AI = this._def;
        if (LI.parsedType !== TI.array) return zI(LI, {
          code: vI.invalid_type,
          expected: TI.array,
          received: LI.parsedType
        }), CI;
        if (null !== AI.exactLength) {
          const II = LI.data.length > AI.exactLength.value,
            XI = LI.data.length < AI.exactLength.value;
          (II || XI) && (zI(LI, {
            code: II ? vI.too_big : vI.too_small,
            minimum: XI ? AI.exactLength.value : void 0,
            maximum: II ? AI.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: AI.exactLength.message
          }), eI.mD())
        }
        if (null !== AI.minLength && LI.data.length < AI.minLength.value && (zI(LI, {
            code: vI.too_small,
            minimum: AI.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: AI.minLength.message
          }), eI.mD()), null !== AI.maxLength && LI.data.length > AI.maxLength.value && (zI(LI, {
            code: vI.too_big,
            maximum: AI.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: AI.maxLength.message
          }), eI.mD()), LI.common.async) return Promise.all([...LI.data].map(((II, eI) => AI.type._parseAsync(new NI(LI, II, LI.path, eI))))).then((II => dI.mergeArray(eI, II)));
        const XI = [...LI.data].map(((II, eI) => AI.type._parseSync(new NI(LI, II, LI.path, eI))));
        return dI.mergeArray(eI, XI)
      }
      get element() {
        return this._def.type
      }
      min(II, LI) {
        return new cL({
          ...this._def,
          minLength: {
            value: II,
            message: DI.toString(LI)
          }
        })
      }
      max(II, LI) {
        return new cL({
          ...this._def,
          maxLength: {
            value: II,
            message: DI.toString(LI)
          }
        })
      }
      length(II, LI) {
        return new cL({
          ...this._def,
          exactLength: {
            value: II,
            message: DI.toString(LI)
          }
        })
      }
      nonempty(II) {
        return this.min(1, II)
      }
    }

    function JL(II) {
      if (II instanceof BL) {
        const LI = {};
        for (const eI in II.shape) {
          const AI = II.shape[eI];
          LI[eI] = ZL.create(JL(AI))
        }
        return new BL({
          ...II._def,
          shape: () => LI
        })
      }
      return II instanceof cL ? new cL({
        ...II._def,
        type: JL(II.element)
      }) : II instanceof ZL ? ZL.create(JL(II.unwrap())) : II instanceof jL ? jL.create(JL(II.unwrap())) : II instanceof wL ? wL.create(II.items.map((II => JL(II)))) : II
    }
    cL.create = (II, LI) => new cL({
      type: II,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: tL.ZodArray,
      ...jI(LI)
    });
    class BL extends QI {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const II = this._def.shape(),
          LI = fI.objectKeys(II);
        return this._cached = {
          shape: II,
          keys: LI
        }
      }
      _parse(II) {
        if (this._getType(II) !== TI.object) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.object,
            received: LI.parsedType
          }), CI
        }
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II), {
          shape: AI,
          keys: XI
        } = this._getCached(), aI = [];
        if (!(this._def.catchall instanceof HL && "strip" === this._def.unknownKeys))
          for (const SI in eI.data) XI.includes(SI) || aI.push(SI);
        const KI = [];
        for (const SI of XI) {
          const II = AI[SI],
            LI = eI.data[SI];
          KI.push({
            key: {
              status: "valid",
              value: SI
            },
            value: II._parse(new NI(eI, LI, eI.path, SI)),
            alwaysSet: SI in eI.data
          })
        }
        if (this._def.catchall instanceof HL) {
          const II = this._def.unknownKeys;
          if ("passthrough" === II)
            for (const LI of aI) KI.push({
              key: {
                status: "valid",
                value: LI
              },
              value: {
                status: "valid",
                value: eI.data[LI]
              }
            });
          else if ("strict" === II) aI.length > 0 && (zI(eI, {
            code: vI.unrecognized_keys,
            keys: aI
          }), LI.mD());
          else if ("strip" !== II) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const II = this._def.catchall;
          for (const LI of aI) {
            const AI = eI.data[LI];
            KI.push({
              key: {
                status: "valid",
                value: LI
              },
              value: II._parse(new NI(eI, AI, eI.path, LI)),
              alwaysSet: LI in eI.data
            })
          }
        }
        return eI.common.async ? Promise.resolve().then((async () => {
          const II = [];
          for (const LI of KI) {
            const eI = await LI.key,
              AI = await LI.value;
            II.push({
              key: eI,
              value: AI,
              alwaysSet: LI.alwaysSet
            })
          }
          return II
        })).then((II => dI.mergeObjectSync(LI, II))) : dI.mergeObjectSync(LI, KI)
      }
      get shape() {
        return this._def.shape()
      }
      strict(II) {
        return DI.errToObj, new BL({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== II ? {
            errorMap: (LI, eI) => {
              var AI, XI, aI, KI;
              const SI = null !== (aI = null === (XI = (AI = this._def).errorMap) || void 0 === XI ? void 0 : XI.call(AI, LI, eI).message) && void 0 !== aI ? aI : eI.defaultError;
              return "unrecognized_keys" === LI.code ? {
                message: null !== (KI = DI.errToObj(II).message) && void 0 !== KI ? KI : SI
              } : {
                message: SI
              }
            }
          } : {}
        })
      }
      strip() {
        return new BL({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new BL({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(II) {
        return new BL({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...II
          })
        })
      }
      merge(II) {
        return new BL({
          unknownKeys: II._def.unknownKeys,
          catchall: II._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...II._def.shape()
          }),
          typeName: tL.ZodObject
        })
      }
      setKey(II, LI) {
        return this.augment({
          [II]: LI
        })
      }
      catchall(II) {
        return new BL({
          ...this._def,
          catchall: II
        })
      }
      Xv(II) {
        const LI = {};
        return fI.objectKeys(II).forEach((eI => {
          II[eI] && this.shape[eI] && (LI[eI] = this.shape[eI])
        })), new BL({
          ...this._def,
          shape: () => LI
        })
      }
      omit(II) {
        const LI = {};
        return fI.objectKeys(this.shape).forEach((eI => {
          II[eI] || (LI[eI] = this.shape[eI])
        })), new BL({
          ...this._def,
          shape: () => LI
        })
      }
      deepPartial() {
        return JL(this)
      }
      partial(II) {
        const LI = {};
        return fI.objectKeys(this.shape).forEach((eI => {
          const AI = this.shape[eI];
          II && !II[eI] ? LI[eI] = AI : LI[eI] = AI.optional()
        })), new BL({
          ...this._def,
          shape: () => LI
        })
      }
      required(II) {
        const LI = {};
        return fI.objectKeys(this.shape).forEach((eI => {
          if (II && !II[eI]) LI[eI] = this.shape[eI];
          else {
            let II = this.shape[eI];
            for (; II instanceof ZL;) II = II._def.innerType;
            LI[eI] = II
          }
        })), new BL({
          ...this._def,
          shape: () => LI
        })
      }
      keyof() {
        return nL(fI.objectKeys(this.shape))
      }
    }
    BL.create = (II, LI) => new BL({
      shape: () => II,
      unknownKeys: "strip",
      catchall: HL.create(),
      typeName: tL.ZodObject,
      ...jI(LI)
    }), BL.strictCreate = (II, LI) => new BL({
      shape: () => II,
      unknownKeys: "strict",
      catchall: HL.create(),
      typeName: tL.ZodObject,
      ...jI(LI)
    }), BL.lazycreate = (II, LI) => new BL({
      shape: II,
      unknownKeys: "strip",
      catchall: HL.create(),
      typeName: tL.ZodObject,
      ...jI(LI)
    });
    class hL extends QI {
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II), eI = this._def.options;
        if (LI.common.async) return Promise.all(eI.map((async II => {
          const eI = {
            ...LI,
            common: {
              ...LI.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await II._parseAsync({
              data: LI.data,
              path: LI.path,
              parent: eI
            }),
            ctx: eI
          }
        }))).then((function(II) {
          for (const LI of II)
            if ("valid" === LI.result.status) return LI.result;
          for (const AI of II)
            if ("mD" === AI.result.status) return LI.common.issues.push(...AI.ctx.common.issues), AI.result;
          const eI = II.map((II => new cI(II.ctx.common.issues)));
          return zI(LI, {
            code: vI.invalid_union,
            unionErrors: eI
          }), CI
        }));
        {
          let II;
          const AI = [];
          for (const aI of eI) {
            const eI = {
                ...LI,
                common: {
                  ...LI.common,
                  issues: []
                },
                parent: null
              },
              XI = aI._parseSync({
                data: LI.data,
                path: LI.path,
                parent: eI
              });
            if ("valid" === XI.status) return XI;
            "mD" !== XI.status || II || (II = {
              result: XI,
              ctx: eI
            }), eI.common.issues.length && AI.push(eI.common.issues)
          }
          if (II) return LI.common.issues.push(...II.ctx.common.issues), II.result;
          const XI = AI.map((II => new cI(II)));
          return zI(LI, {
            code: vI.invalid_union,
            unionErrors: XI
          }), CI
        }
      }
      get options() {
        return this._def.options
      }
    }
    hL.create = (II, LI) => new hL({
      options: II,
      typeName: tL.ZodUnion,
      ...jI(LI)
    });
    const pL = II => II instanceof FL ? pL(II.schema) : II instanceof NL ? pL(II.innerType()) : II instanceof lL ? [II.value] : II instanceof DL ? II.options : II instanceof OL ? fI.objectValues(II.enum) : II instanceof QL ? pL(II._def.innerType) : II instanceof GL ? [void 0] : II instanceof uL ? [null] : II instanceof ZL ? [void 0, ...pL(II.unwrap())] : II instanceof jL ? [null, ...pL(II.unwrap())] : II instanceof xL || II instanceof rL ? pL(II.unwrap()) : II instanceof iL ? pL(II._def.innerType) : [];
    class zL extends QI {
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II);
        if (LI.parsedType !== TI.object) return zI(LI, {
          code: vI.invalid_type,
          expected: TI.object,
          received: LI.parsedType
        }), CI;
        const eI = this.discriminator,
          AI = LI.data[eI],
          XI = this.optionsMap.get(AI);
        return XI ? LI.common.async ? XI._parseAsync({
          data: LI.data,
          path: LI.path,
          parent: LI
        }) : XI._parseSync({
          data: LI.data,
          path: LI.path,
          parent: LI
        }) : (zI(LI, {
          code: vI.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [eI]
        }), CI)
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
      static create(II, LI, eI) {
        const AI = new Map;
        for (const XI of LI) {
          const LI = pL(XI.shape[II]);
          if (!LI.length) throw new Error(`A discriminator value for key \`${II}\` could not be extracted from all schema options`);
          for (const eI of LI) {
            if (AI.has(eI)) throw new Error(`Discriminator property ${String(II)} has duplicate value ${String(eI)}`);
            AI.set(eI, XI)
          }
        }
        return new zL({
          typeName: tL.ZodDiscriminatedUnion,
          discriminator: II,
          options: LI,
          optionsMap: AI,
          ...jI(eI)
        })
      }
    }

    function dL(II, LI) {
      const eI = HI(II),
        AI = HI(LI);
      if (II === LI) return {
        valid: !0,
        data: II
      };
      if (eI === TI.object && AI === TI.object) {
        const eI = fI.objectKeys(LI),
          AI = fI.objectKeys(II).filter((II => -1 !== eI.indexOf(II))),
          XI = {
            ...II,
            ...LI
          };
        for (const aI of AI) {
          const eI = dL(II[aI], LI[aI]);
          if (!eI.valid) return {
            valid: !1
          };
          XI[aI] = eI.data
        }
        return {
          valid: !0,
          data: XI
        }
      }
      if (eI === TI.array && AI === TI.array) {
        if (II.length !== LI.length) return {
          valid: !1
        };
        const eI = [];
        for (let AI = 0; AI < II.length; AI++) {
          const XI = dL(II[AI], LI[AI]);
          if (!XI.valid) return {
            valid: !1
          };
          eI.push(XI.data)
        }
        return {
          valid: !0,
          data: eI
        }
      }
      return eI === TI.date && AI === TI.date && +II === +LI ? {
        valid: !0,
        data: II
      } : {
        valid: !1
      }
    }
    class CL extends QI {
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II), AI = (II, AI) => {
          if (UI(II) || UI(AI)) return CI;
          const XI = dL(II.value, AI.value);
          return XI.valid ? ((sI(II) || sI(AI)) && LI.mD(), {
            status: LI.value,
            value: XI.data
          }) : (zI(eI, {
            code: vI.invalid_intersection_types
          }), CI)
        };
        return eI.common.async ? Promise.all([this._def.left._parseAsync({
          data: eI.data,
          path: eI.path,
          parent: eI
        }), this._def.right._parseAsync({
          data: eI.data,
          path: eI.path,
          parent: eI
        })]).then((II => {
          let [LI, eI] = II;
          return AI(LI, eI)
        })) : AI(this._def.left._parseSync({
          data: eI.data,
          path: eI.path,
          parent: eI
        }), this._def.right._parseSync({
          data: eI.data,
          path: eI.path,
          parent: eI
        }))
      }
    }
    CL.create = (II, LI, eI) => new CL({
      left: II,
      right: LI,
      typeName: tL.ZodIntersection,
      ...jI(eI)
    });
    class wL extends QI {
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II);
        if (eI.parsedType !== TI.array) return zI(eI, {
          code: vI.invalid_type,
          expected: TI.array,
          received: eI.parsedType
        }), CI;
        if (eI.data.length < this._def.items.length) return zI(eI, {
          code: vI.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), CI;
        !this._def.rest && eI.data.length > this._def.items.length && (zI(eI, {
          code: vI.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), LI.mD());
        const AI = [...eI.data].map(((II, LI) => {
          const AI = this._def.items[LI] || this._def.rest;
          return AI ? AI._parse(new NI(eI, II, eI.path, LI)) : null
        })).filter((II => !!II));
        return eI.common.async ? Promise.all(AI).then((II => dI.mergeArray(LI, II))) : dI.mergeArray(LI, AI)
      }
      get items() {
        return this._def.items
      }
      rest(II) {
        return new wL({
          ...this._def,
          rest: II
        })
      }
    }
    wL.create = (II, LI) => {
      if (!Array.isArray(II)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new wL({
        items: II,
        typeName: tL.ZodTuple,
        rest: null,
        ...jI(LI)
      })
    };
    class mL extends QI {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II);
        if (eI.parsedType !== TI.object) return zI(eI, {
          code: vI.invalid_type,
          expected: TI.object,
          received: eI.parsedType
        }), CI;
        const AI = [],
          XI = this._def.keyType,
          aI = this._def.valueType;
        for (const KI in eI.data) AI.push({
          key: XI._parse(new NI(eI, KI, eI.path, KI)),
          value: aI._parse(new NI(eI, eI.data[KI], eI.path, KI)),
          alwaysSet: KI in eI.data
        });
        return eI.common.async ? dI.mergeObjectAsync(LI, AI) : dI.mergeObjectSync(LI, AI)
      }
      get element() {
        return this._def.valueType
      }
      static create(II, LI, eI) {
        return new mL(LI instanceof QI ? {
          keyType: II,
          valueType: LI,
          typeName: tL.ZodRecord,
          ...jI(eI)
        } : {
          keyType: eL.create(),
          valueType: II,
          typeName: tL.ZodRecord,
          ...jI(LI)
        })
      }
    }
    class UL extends QI {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II);
        if (eI.parsedType !== TI.map) return zI(eI, {
          code: vI.invalid_type,
          expected: TI.map,
          received: eI.parsedType
        }), CI;
        const AI = this._def.keyType,
          XI = this._def.valueType,
          aI = [...eI.data.entries()].map(((II, LI) => {
            let [aI, KI] = II;
            return {
              key: AI._parse(new NI(eI, aI, eI.path, [LI, "key"])),
              value: XI._parse(new NI(eI, KI, eI.path, [LI, "value"]))
            }
          }));
        if (eI.common.async) {
          const II = new Map;
          return Promise.resolve().then((async () => {
            for (const eI of aI) {
              const AI = await eI.key,
                XI = await eI.value;
              if ("aborted" === AI.status || "aborted" === XI.status) return CI;
              "mD" !== AI.status && "mD" !== XI.status || LI.mD(), II.set(AI.value, XI.value)
            }
            return {
              status: LI.value,
              value: II
            }
          }))
        } {
          const II = new Map;
          for (const eI of aI) {
            const AI = eI.key,
              XI = eI.value;
            if ("aborted" === AI.status || "aborted" === XI.status) return CI;
            "mD" !== AI.status && "mD" !== XI.status || LI.mD(), II.set(AI.value, XI.value)
          }
          return {
            status: LI.value,
            value: II
          }
        }
      }
    }
    UL.create = (II, LI, eI) => new UL({
      valueType: LI,
      keyType: II,
      typeName: tL.ZodMap,
      ...jI(eI)
    });
    class sL extends QI {
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II);
        if (eI.parsedType !== TI.set) return zI(eI, {
          code: vI.invalid_type,
          expected: TI.set,
          received: eI.parsedType
        }), CI;
        const AI = this._def;
        null !== AI.minSize && eI.data.size < AI.minSize.value && (zI(eI, {
          code: vI.too_small,
          minimum: AI.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: AI.minSize.message
        }), LI.mD()), null !== AI.maxSize && eI.data.size > AI.maxSize.value && (zI(eI, {
          code: vI.too_big,
          maximum: AI.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: AI.maxSize.message
        }), LI.mD());
        const XI = this._def.valueType;

        function aI(II) {
          const eI = new Set;
          for (const AI of II) {
            if ("aborted" === AI.status) return CI;
            "mD" === AI.status && LI.mD(), eI.add(AI.value)
          }
          return {
            status: LI.value,
            value: eI
          }
        }
        const KI = [...eI.data.values()].map(((II, LI) => XI._parse(new NI(eI, II, eI.path, LI))));
        return eI.common.async ? Promise.all(KI).then((II => aI(II))) : aI(KI)
      }
      min(II, LI) {
        return new sL({
          ...this._def,
          minSize: {
            value: II,
            message: DI.toString(LI)
          }
        })
      }
      max(II, LI) {
        return new sL({
          ...this._def,
          maxSize: {
            value: II,
            message: DI.toString(LI)
          }
        })
      }
      size(II, LI) {
        return this.min(II, LI).max(II, LI)
      }
      nonempty(II) {
        return this.min(1, II)
      }
    }
    sL.create = (II, LI) => new sL({
      valueType: II,
      minSize: null,
      maxSize: null,
      typeName: tL.ZodSet,
      ...jI(LI)
    });
    class WL extends QI {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II);
        if (LI.parsedType !== TI.function) return zI(LI, {
          code: vI.invalid_type,
          expected: TI.function,
          received: LI.parsedType
        }), CI;

        function eI(II, eI) {
          return pI({
            data: II,
            path: LI.path,
            errorMaps: [LI.common.contextualErrorMap, LI.schemaErrorMap, hI(), JI].filter((II => !!II)),
            issueData: {
              code: vI.invalid_arguments,
              argumentsError: eI
            }
          })
        }

        function AI(II, eI) {
          return pI({
            data: II,
            path: LI.path,
            errorMaps: [LI.common.contextualErrorMap, LI.schemaErrorMap, hI(), JI].filter((II => !!II)),
            issueData: {
              code: vI.invalid_return_type,
              returnTypeError: eI
            }
          })
        }
        const XI = {
            errorMap: LI.common.contextualErrorMap
          },
          aI = LI.data;
        if (this._def.returns instanceof ML) {
          const II = this;
          return mI((async function() {
            for (var LI = arguments.length, KI = new Array(LI), SI = 0; SI < LI; SI++) KI[SI] = arguments[SI];
            const fI = new cI([]),
              GI = await II._def.args.parseAsync(KI, XI).catch((II => {
                throw fI.addIssue(eI(KI, II)), fI
              })),
              uI = await Reflect.apply(aI, this, GI);
            return await II._def.returns._def.type.parseAsync(uI, XI).catch((II => {
              throw fI.addIssue(AI(uI, II)), fI
            }))
          }))
        } {
          const II = this;
          return mI((function() {
            for (var LI = arguments.length, KI = new Array(LI), SI = 0; SI < LI; SI++) KI[SI] = arguments[SI];
            const fI = II._def.args.safeParse(KI, XI);
            if (!fI.success) throw new cI([eI(KI, fI.error)]);
            const GI = Reflect.apply(aI, this, fI.data),
              uI = II._def.returns.safeParse(GI, XI);
            if (!uI.success) throw new cI([AI(GI, uI.error)]);
            return uI.data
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
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return new WL({
          ...this._def,
          args: wL.create(LI).rest(TL.create())
        })
      }
      returns(II) {
        return new WL({
          ...this._def,
          returns: II
        })
      }
      implement(II) {
        return this.parse(II)
      }
      strictImplement(II) {
        return this.parse(II)
      }
      static create(II, LI, eI) {
        return new WL({
          args: II || wL.create([]).rest(TL.create()),
          returns: LI || TL.create(),
          typeName: tL.ZodFunction,
          ...jI(eI)
        })
      }
    }
    class FL extends QI {
      get schema() {
        return this._def.getter()
      }
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II);
        return this._def.getter()._parse({
          data: LI.data,
          path: LI.path,
          parent: LI
        })
      }
    }
    FL.create = (II, LI) => new FL({
      getter: II,
      typeName: tL.ZodLazy,
      ...jI(LI)
    });
    class lL extends QI {
      _parse(II) {
        if (II.data !== this._def.value) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            received: LI.data,
            code: vI.invalid_literal,
            expected: this._def.value
          }), CI
        }
        return {
          status: "valid",
          value: II.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function nL(II, LI) {
      return new DL({
        values: II,
        typeName: tL.ZodEnum,
        ...jI(LI)
      })
    }
    lL.create = (II, LI) => new lL({
      value: II,
      typeName: tL.ZodLiteral,
      ...jI(LI)
    });
    class DL extends QI {
      constructor() {
        super(...arguments), OI.set(this, void 0)
      }
      _parse(II) {
        if ("string" !== typeof II.data) {
          const LI = this._getOrReturnCtx(II),
            eI = this._def.values;
          return zI(LI, {
            expected: fI.joinValues(eI),
            received: LI.parsedType,
            code: vI.invalid_type
          }), CI
        }
        if (lI(this, OI) || nI(this, OI, new Set(this._def.values)), !lI(this, OI).has(II.data)) {
          const LI = this._getOrReturnCtx(II),
            eI = this._def.values;
          return zI(LI, {
            received: LI.data,
            code: vI.invalid_enum_value,
            options: eI
          }), CI
        }
        return mI(II.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const II = {};
        for (const LI of this._def.values) II[LI] = LI;
        return II
      }
      get Values() {
        const II = {};
        for (const LI of this._def.values) II[LI] = LI;
        return II
      }
      get Enum() {
        const II = {};
        for (const LI of this._def.values) II[LI] = LI;
        return II
      }
      extract(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return DL.create(II, {
          ...this._def,
          ...LI
        })
      }
      exclude(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return DL.create(this.options.filter((LI => !II.includes(LI))), {
          ...this._def,
          ...LI
        })
      }
    }
    OI = new WeakMap, DL.create = nL;
    class OL extends QI {
      constructor() {
        super(...arguments), MI.set(this, void 0)
      }
      _parse(II) {
        const LI = fI.getValidEnumValues(this._def.values),
          eI = this._getOrReturnCtx(II);
        if (eI.parsedType !== TI.string && eI.parsedType !== TI.number) {
          const II = fI.objectValues(LI);
          return zI(eI, {
            expected: fI.joinValues(II),
            received: eI.parsedType,
            code: vI.invalid_type
          }), CI
        }
        if (lI(this, MI) || nI(this, MI, new Set(fI.getValidEnumValues(this._def.values))), !lI(this, MI).has(II.data)) {
          const II = fI.objectValues(LI);
          return zI(eI, {
            received: eI.data,
            code: vI.invalid_enum_value,
            options: II
          }), CI
        }
        return mI(II.data)
      }
      get enum() {
        return this._def.values
      }
    }
    MI = new WeakMap, OL.create = (II, LI) => new OL({
      values: II,
      typeName: tL.ZodNativeEnum,
      ...jI(LI)
    });
    class ML extends QI {
      unwrap() {
        return this._def.type
      }
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II);
        if (LI.parsedType !== TI.promise && !1 === LI.common.async) return zI(LI, {
          code: vI.invalid_type,
          expected: TI.promise,
          received: LI.parsedType
        }), CI;
        const eI = LI.parsedType === TI.promise ? LI.data : Promise.resolve(LI.data);
        return mI(eI.then((II => this._def.type.parseAsync(II, {
          path: LI.path,
          errorMap: LI.common.contextualErrorMap
        }))))
      }
    }
    ML.create = (II, LI) => new ML({
      type: II,
      typeName: tL.ZodPromise,
      ...jI(LI)
    });
    class NL extends QI {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === tL.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II), AI = this._def.effect || null, XI = {
          addIssue: II => {
            zI(eI, II), II.fatal ? LI.abort() : LI.mD()
          },
          get path() {
            return eI.path
          }
        };
        if (XI.addIssue = XI.addIssue.bind(XI), "preprocess" === AI.type) {
          const II = AI.transform(eI.data, XI);
          if (eI.common.async) return Promise.resolve(II).then((async II => {
            if ("aborted" === LI.value) return CI;
            const AI = await this._def.schema._parseAsync({
              data: II,
              path: eI.path,
              parent: eI
            });
            return "aborted" === AI.status ? CI : "mD" === AI.status || "mD" === LI.value ? wI(AI.value) : AI
          }));
          {
            if ("aborted" === LI.value) return CI;
            const AI = this._def.schema._parseSync({
              data: II,
              path: eI.path,
              parent: eI
            });
            return "aborted" === AI.status ? CI : "mD" === AI.status || "mD" === LI.value ? wI(AI.value) : AI
          }
        }
        if ("refinement" === AI.type) {
          const II = II => {
            const LI = AI.refinement(II, XI);
            if (eI.common.async) return Promise.resolve(LI);
            if (LI instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return II
          };
          if (!1 === eI.common.async) {
            const AI = this._def.schema._parseSync({
              data: eI.data,
              path: eI.path,
              parent: eI
            });
            return "aborted" === AI.status ? CI : ("mD" === AI.status && LI.mD(), II(AI.value), {
              status: LI.value,
              value: AI.value
            })
          }
          return this._def.schema._parseAsync({
            data: eI.data,
            path: eI.path,
            parent: eI
          }).then((eI => "aborted" === eI.status ? CI : ("mD" === eI.status && LI.mD(), II(eI.value).then((() => ({
            status: LI.value,
            value: eI.value
          }))))))
        }
        if ("transform" === AI.type) {
          if (!1 === eI.common.async) {
            const II = this._def.schema._parseSync({
              data: eI.data,
              path: eI.path,
              parent: eI
            });
            if (!WI(II)) return II;
            const aI = AI.transform(II.value, XI);
            if (aI instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: LI.value,
              value: aI
            }
          }
          return this._def.schema._parseAsync({
            data: eI.data,
            path: eI.path,
            parent: eI
          }).then((II => WI(II) ? Promise.resolve(AI.transform(II.value, XI)).then((II => ({
            status: LI.value,
            value: II
          }))) : II))
        }
        fI.assertNever(AI)
      }
    }
    NL.create = (II, LI, eI) => new NL({
      schema: II,
      typeName: tL.ZodEffects,
      effect: LI,
      ...jI(eI)
    }), NL.createWithPreprocess = (II, LI, eI) => new NL({
      schema: LI,
      effect: {
        type: "preprocess",
        transform: II
      },
      typeName: tL.ZodEffects,
      ...jI(eI)
    });
    class ZL extends QI {
      _parse(II) {
        return this._getType(II) === TI.undefined ? mI(void 0) : this._def.innerType._parse(II)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    ZL.create = (II, LI) => new ZL({
      innerType: II,
      typeName: tL.ZodOptional,
      ...jI(LI)
    });
    class jL extends QI {
      _parse(II) {
        return this._getType(II) === TI.null ? mI(null) : this._def.innerType._parse(II)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    jL.create = (II, LI) => new jL({
      innerType: II,
      typeName: tL.ZodNullable,
      ...jI(LI)
    });
    class QL extends QI {
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II);
        let eI = LI.data;
        return LI.parsedType === TI.undefined && (eI = this._def.defaultValue()), this._def.innerType._parse({
          data: eI,
          path: LI.path,
          parent: LI
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    QL.create = (II, LI) => new QL({
      innerType: II,
      typeName: tL.ZodDefault,
      defaultValue: "function" === typeof LI.default ? LI.default : () => LI.default,
      ...jI(LI)
    });
    class iL extends QI {
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II), eI = {
          ...LI,
          common: {
            ...LI.common,
            issues: []
          }
        }, AI = this._def.innerType._parse({
          data: eI.data,
          path: eI.path,
          parent: {
            ...eI
          }
        });
        return FI(AI) ? AI.then((II => ({
          status: "valid",
          value: "valid" === II.status ? II.value : this._def.catchValue({
            get error() {
              return new cI(eI.common.issues)
            },
            input: eI.data
          })
        }))) : {
          status: "valid",
          value: "valid" === AI.status ? AI.value : this._def.catchValue({
            get error() {
              return new cI(eI.common.issues)
            },
            input: eI.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    iL.create = (II, LI) => new iL({
      innerType: II,
      typeName: tL.ZodCatch,
      catchValue: "function" === typeof LI.catch ? LI.catch : () => LI.catch,
      ...jI(LI)
    });
    class VL extends QI {
      _parse(II) {
        if (this._getType(II) !== TI.nan) {
          const LI = this._getOrReturnCtx(II);
          return zI(LI, {
            code: vI.invalid_type,
            expected: TI.nan,
            received: LI.parsedType
          }), CI
        }
        return {
          status: "valid",
          value: II.data
        }
      }
    }
    VL.create = II => new VL({
      typeName: tL.ZodNaN,
      ...jI(II)
    });
    const EL = Symbol("zod_brand");
    class xL extends QI {
      _parse(II) {
        const {
          ctx: LI
        } = this._processInputParams(II), eI = LI.data;
        return this._def.type._parse({
          data: eI,
          path: LI.path,
          parent: LI
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class YL extends QI {
      _parse(II) {
        const {
          status: LI,
          ctx: eI
        } = this._processInputParams(II);
        if (eI.common.async) {
          return (async () => {
            const II = await this._def.in._parseAsync({
              data: eI.data,
              path: eI.path,
              parent: eI
            });
            return "aborted" === II.status ? CI : "mD" === II.status ? (LI.mD(), wI(II.value)) : this._def.out._parseAsync({
              data: II.value,
              path: eI.path,
              parent: eI
            })
          })()
        } {
          const II = this._def.in._parseSync({
            data: eI.data,
            path: eI.path,
            parent: eI
          });
          return "aborted" === II.status ? CI : "mD" === II.status ? (LI.mD(), {
            status: "mD",
            value: II.value
          }) : this._def.out._parseSync({
            data: II.value,
            path: eI.path,
            parent: eI
          })
        }
      }
      static create(II, LI) {
        return new YL({
          in: II,
          out: LI,
          typeName: tL.ZodPipeline
        })
      }
    }
    class rL extends QI {
      _parse(II) {
        const LI = this._def.innerType._parse(II),
          eI = II => (WI(II) && (II.value = Object.freeze(II.value)), II);
        return FI(LI) ? LI.then((II => eI(II))) : eI(LI)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function RL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eI = arguments.length > 2 ? arguments[2] : void 0;
      return II ? yL.create().superRefine(((AI, XI) => {
        var aI, KI;
        if (!II(AI)) {
          const II = "function" === typeof LI ? LI(AI) : "string" === typeof LI ? {
              message: LI
            } : LI,
            SI = null === (KI = null !== (aI = II.fatal) && void 0 !== aI ? aI : eI) || void 0 === KI || KI,
            fI = "string" === typeof II ? {
              message: II
            } : II;
          XI.addIssue({
            code: "custom",
            ...fI,
            fatal: SI
          })
        }
      })) : yL.create()
    }
    rL.create = (II, LI) => new rL({
      innerType: II,
      typeName: tL.ZodReadonly,
      ...jI(LI)
    });
    const qL = {
      object: BL.lazycreate
    };
    var tL;
    ! function(II) {
      II.ZodString = "ZodString", II.ZodNumber = "ZodNumber", II.ZodNaN = "ZodNaN", II.ZodBigInt = "ZodBigInt", II.ZodBoolean = "ZodBoolean", II.ZodDate = "ZodDate", II.ZodSymbol = "ZodSymbol", II.ZodUndefined = "ZodUndefined", II.ZodNull = "ZodNull", II.ZodAny = "ZodAny", II.ZodUnknown = "ZodUnknown", II.ZodNever = "ZodNever", II.ZodVoid = "ZodVoid", II.ZodArray = "ZodArray", II.ZodObject = "ZodObject", II.ZodUnion = "ZodUnion", II.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", II.ZodIntersection = "ZodIntersection", II.ZodTuple = "ZodTuple", II.ZodRecord = "ZodRecord", II.ZodMap = "ZodMap", II.ZodSet = "ZodSet", II.ZodFunction = "ZodFunction", II.ZodLazy = "ZodLazy", II.ZodLiteral = "ZodLiteral", II.ZodEnum = "ZodEnum", II.ZodEffects = "ZodEffects", II.ZodNativeEnum = "ZodNativeEnum", II.ZodOptional = "ZodOptional", II.ZodNullable = "ZodNullable", II.ZodDefault = "ZodDefault", II.ZodCatch = "ZodCatch", II.ZodPromise = "ZodPromise", II.ZodBranded = "ZodBranded", II.ZodPipeline = "ZodPipeline", II.ZodReadonly = "ZodReadonly"
    }(tL || (tL = {}));
    const gL = eL.create,
      PL = XL.create,
      bL = VL.create,
      kL = aL.create,
      oL = KL.create,
      Ie = SL.create,
      Le = fL.create,
      ee = GL.create,
      Ae = uL.create,
      Xe = yL.create,
      ae = TL.create,
      Ke = HL.create,
      Se = vL.create,
      fe = cL.create,
      Ge = BL.create,
      ue = BL.strictCreate,
      ye = hL.create,
      Te = zL.create,
      He = CL.create,
      ve = wL.create,
      ce = mL.create,
      Je = UL.create,
      Be = sL.create,
      he = WL.create,
      pe = FL.create,
      ze = lL.create,
      de = DL.create,
      Ce = OL.create,
      we = ML.create,
      me = NL.create,
      Ue = ZL.create,
      se = jL.create,
      We = NL.createWithPreprocess,
      Fe = YL.create,
      le = {
        string: II => eL.create({
          ...II,
          coerce: !0
        }),
        number: II => XL.create({
          ...II,
          coerce: !0
        }),
        boolean: II => KL.create({
          ...II,
          coerce: !0
        }),
        bigint: II => aL.create({
          ...II,
          coerce: !0
        }),
        date: II => SL.create({
          ...II,
          coerce: !0
        })
      },
      ne = CI;
    var De, Oe = Object.freeze({
        __proto__: null,
        defaultErrorMap: JI,
        setErrorMap: function(II) {
          BI = II
        },
        getErrorMap: hI,
        makeIssue: pI,
        EMPTY_PATH: [],
        addIssueToContext: zI,
        ParseStatus: dI,
        INVALID: CI,
        DIRTY: wI,
        OK: mI,
        isAborted: UI,
        isDirty: sI,
        isValid: WI,
        isAsync: FI,
        get util() {
          return fI
        },
        get objectUtil() {
          return GI
        },
        ZodParsedType: TI,
        getParsedType: HI,
        ZodType: QI,
        datetimeRegex: IL,
        ZodString: eL,
        ZodNumber: XL,
        ZodBigInt: aL,
        ZodBoolean: KL,
        ZodDate: SL,
        ZodSymbol: fL,
        ZodUndefined: GL,
        ZodNull: uL,
        ZodAny: yL,
        ZodUnknown: TL,
        ZodNever: HL,
        ZodVoid: vL,
        ZodArray: cL,
        ZodObject: BL,
        ZodUnion: hL,
        ZodDiscriminatedUnion: zL,
        ZodIntersection: CL,
        ZodTuple: wL,
        ZodRecord: mL,
        ZodMap: UL,
        ZodSet: sL,
        ZodFunction: WL,
        ZodLazy: FL,
        ZodLiteral: lL,
        ZodEnum: DL,
        ZodNativeEnum: OL,
        ZodPromise: ML,
        ZodEffects: NL,
        ZodTransformer: NL,
        ZodOptional: ZL,
        ZodNullable: jL,
        ZodDefault: QL,
        ZodCatch: iL,
        ZodNaN: VL,
        BRAND: EL,
        ZodBranded: xL,
        ZodPipeline: YL,
        ZodReadonly: rL,
        custom: RL,
        Schema: QI,
        ZodSchema: QI,
        late: qL,
        get ZodFirstPartyTypeKind() {
          return tL
        },
        coerce: le,
        any: Xe,
        array: fe,
        bigint: kL,
        boolean: oL,
        date: Ie,
        discriminatedUnion: Te,
        effect: me,
        enum: de,
        function: he,
        instanceof: function(II) {
          return RL((LI => LI instanceof II), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${II.name}`
          })
        },
        intersection: He,
        lazy: pe,
        literal: ze,
        map: Je,
        nan: bL,
        nativeEnum: Ce,
        never: Ke,
        null: Ae,
        nullable: se,
        number: PL,
        object: Ge,
        oboolean: () => oL().optional(),
        onumber: () => PL().optional(),
        optional: Ue,
        ostring: () => gL().optional(),
        pipeline: Fe,
        preprocess: We,
        promise: we,
        record: ce,
        set: Be,
        strictObject: ue,
        string: gL,
        symbol: Le,
        transformer: me,
        tuple: ve,
        undefined: ee,
        union: ye,
        unknown: ae,
        void: Se,
        NEVER: ne,
        ZodIssueCode: vI,
        quotelessJson: II => JSON.stringify(II, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: cI
      }),
      Me = {
        exports: {}
      };
    var Ne = (De || (De = 1, function(II) {
        var LI = function(II) {
          var eI = 1e7,
            AI = 9007199254740992,
            XI = TI(AI),
            aI = "0123456789abcdefghijklmnopqrstuvwxyz",
            KI = "function" === typeof BigInt;

          function SI(II, LI, eI, AI) {
            return "undefined" === typeof II ? SI[0] : "undefined" === typeof LI || 10 === +LI && !eI ? bI(II) : RI(II, LI, eI, AI)
          }

          function fI(II, LI) {
            this.value = II, this.sign = LI, this.isSmall = !1
          }

          function GI(II) {
            this.value = II, this.sign = II < 0, this.isSmall = !0
          }

          function uI(II) {
            this.value = II
          }

          function yI(II) {
            return -AI < II && II < AI
          }

          function TI(II) {
            return II < 1e7 ? [II] : II < 1e14 ? [II % 1e7, Math.floor(II / 1e7)] : [II % 1e7, Math.floor(II / 1e7) % 1e7, Math.floor(II / 1e14)]
          }

          function HI(II) {
            vI(II);
            var LI = II.length;
            if (LI < 4 && nI(II, XI) < 0) switch (LI) {
              case 0:
                return 0;
              case 1:
                return II[0];
              case 2:
                return II[0] + II[1] * eI;
              default:
                return II[0] + (II[1] + II[2] * eI) * eI
            }
            return II
          }

          function vI(II) {
            for (var LI = II.length; 0 === II[--LI];);
            II.length = LI + 1
          }

          function cI(II) {
            for (var LI = new Array(II), eI = -1; ++eI < II;) LI[eI] = 0;
            return LI
          }

          function JI(II) {
            return II > 0 ? Math.floor(II) : Math.ceil(II)
          }

          function BI(II, LI) {
            var AI, XI, aI = II.length,
              KI = LI.length,
              SI = new Array(aI),
              fI = 0,
              GI = eI;
            for (XI = 0; XI < KI; XI++) fI = (AI = II[XI] + LI[XI] + fI) >= GI ? 1 : 0, SI[XI] = AI - fI * GI;
            for (; XI < aI;) fI = (AI = II[XI] + fI) === GI ? 1 : 0, SI[XI++] = AI - fI * GI;
            return fI > 0 && SI.push(fI), SI
          }

          function hI(II, LI) {
            return II.length >= LI.length ? BI(II, LI) : BI(LI, II)
          }

          function pI(II, LI) {
            var AI, XI, aI = II.length,
              KI = new Array(aI),
              SI = eI;
            for (XI = 0; XI < aI; XI++) AI = II[XI] - SI + LI, LI = Math.floor(AI / SI), KI[XI] = AI - LI * SI, LI += 1;
            for (; LI > 0;) KI[XI++] = LI % SI, LI = Math.floor(LI / SI);
            return KI
          }

          function zI(II, LI) {
            var AI, XI, aI = II.length,
              KI = LI.length,
              SI = new Array(aI),
              fI = 0,
              GI = eI;
            for (AI = 0; AI < KI; AI++)(XI = II[AI] - fI - LI[AI]) < 0 ? (XI += GI, fI = 1) : fI = 0, SI[AI] = XI;
            for (AI = KI; AI < aI; AI++) {
              if (!((XI = II[AI] - fI) < 0)) {
                SI[AI++] = XI;
                break
              }
              XI += GI, SI[AI] = XI
            }
            for (; AI < aI; AI++) SI[AI] = II[AI];
            return vI(SI), SI
          }

          function dI(II, LI, AI) {
            var XI, aI, KI = II.length,
              SI = new Array(KI),
              uI = -LI,
              yI = eI;
            for (XI = 0; XI < KI; XI++) aI = II[XI] + uI, uI = Math.floor(aI / yI), aI %= yI, SI[XI] = aI < 0 ? aI + yI : aI;
            return "number" === typeof(SI = HI(SI)) ? (AI && (SI = -SI), new GI(SI)) : new fI(SI, AI)
          }

          function CI(II, LI) {
            var AI, XI, aI, KI, SI = II.length,
              fI = LI.length,
              GI = cI(SI + fI),
              uI = eI;
            for (aI = 0; aI < SI; ++aI) {
              KI = II[aI];
              for (var yI = 0; yI < fI; ++yI) AI = KI * LI[yI] + GI[aI + yI], XI = Math.floor(AI / uI), GI[aI + yI] = AI - XI * uI, GI[aI + yI + 1] += XI
            }
            return vI(GI), GI
          }

          function wI(II, LI) {
            var AI, XI, aI = II.length,
              KI = new Array(aI),
              SI = eI,
              fI = 0;
            for (XI = 0; XI < aI; XI++) AI = II[XI] * LI + fI, fI = Math.floor(AI / SI), KI[XI] = AI - fI * SI;
            for (; fI > 0;) KI[XI++] = fI % SI, fI = Math.floor(fI / SI);
            return KI
          }

          function mI(II, LI) {
            for (var eI = []; LI-- > 0;) eI.push(0);
            return eI.concat(II)
          }

          function UI(II, LI) {
            var eI = Math.max(II.length, LI.length);
            if (eI <= 30) return CI(II, LI);
            eI = Math.ceil(eI / 2);
            var AI = II.slice(eI),
              XI = II.slice(0, eI),
              aI = LI.slice(eI),
              KI = LI.slice(0, eI),
              SI = UI(XI, KI),
              fI = UI(AI, aI),
              GI = UI(hI(XI, AI), hI(KI, aI)),
              uI = hI(hI(SI, mI(zI(zI(GI, SI), fI), eI)), mI(fI, 2 * eI));
            return vI(uI), uI
          }

          function sI(II, LI, AI) {
            return new fI(II < eI ? wI(LI, II) : CI(LI, TI(II)), AI)
          }

          function WI(II) {
            var LI, AI, XI, aI, KI = II.length,
              SI = cI(KI + KI),
              fI = eI;
            for (XI = 0; XI < KI; XI++) {
              AI = 0 - (aI = II[XI]) * aI;
              for (var GI = XI; GI < KI; GI++) LI = aI * II[GI] * 2 + SI[XI + GI] + AI, AI = Math.floor(LI / fI), SI[XI + GI] = LI - AI * fI;
              SI[XI + KI] = AI
            }
            return vI(SI), SI
          }

          function FI(II, LI) {
            var AI, XI, aI, KI, SI = II.length,
              fI = cI(SI),
              GI = eI;
            for (aI = 0, AI = SI - 1; AI >= 0; --AI) aI = (KI = aI * GI + II[AI]) - (XI = JI(KI / LI)) * LI, fI[AI] = 0 | XI;
            return [fI, 0 | aI]
          }

          function lI(II, LI) {
            var AI, XI = bI(LI);
            if (KI) return [new uI(II.value / XI.value), new uI(II.value % XI.value)];
            var aI, yI = II.value,
              BI = XI.value;
            if (0 === BI) throw new Error("Cannot divide by zero");
            if (II.isSmall) return XI.isSmall ? [new GI(JI(yI / BI)), new GI(yI % BI)] : [SI[0], II];
            if (XI.isSmall) {
              if (1 === BI) return [II, SI[0]];
              if (-1 == BI) return [II.CB(), SI[0]];
              var hI = Math.abs(BI);
              if (hI < eI) {
                aI = HI((AI = FI(yI, hI))[0]);
                var pI = AI[1];
                return II.sign && (pI = -pI), "number" === typeof aI ? (II.sign !== XI.sign && (aI = -aI), [new GI(aI), new GI(pI)]) : [new fI(aI, II.sign !== XI.sign), new GI(pI)]
              }
              BI = TI(hI)
            }
            var dI = nI(yI, BI);
            if (-1 === dI) return [SI[0], II];
            if (0 === dI) return [SI[II.sign === XI.sign ? 1 : -1], SI[0]];
            AI = yI.length + BI.length <= 200 ? function(II, LI) {
              var AI, XI, aI, KI, SI, fI, GI, uI = II.length,
                yI = LI.length,
                TI = eI,
                vI = cI(LI.length),
                JI = LI[yI - 1],
                BI = Math.ceil(TI / (2 * JI)),
                hI = wI(II, BI),
                pI = wI(LI, BI);
              for (hI.length <= uI && hI.push(0), pI.push(0), JI = pI[yI - 1], XI = uI - yI; XI >= 0; XI--) {
                for (AI = TI - 1, hI[XI + yI] !== JI && (AI = Math.floor((hI[XI + yI] * TI + hI[XI + yI - 1]) / JI)), aI = 0, KI = 0, fI = pI.length, SI = 0; SI < fI; SI++) aI += AI * pI[SI], GI = Math.floor(aI / TI), KI += hI[XI + SI] - (aI - GI * TI), aI = GI, KI < 0 ? (hI[XI + SI] = KI + TI, KI = -1) : (hI[XI + SI] = KI, KI = 0);
                for (; 0 !== KI;) {
                  for (AI -= 1, aI = 0, SI = 0; SI < fI; SI++)(aI += hI[XI + SI] - TI + pI[SI]) < 0 ? (hI[XI + SI] = aI + TI, aI = 0) : (hI[XI + SI] = aI, aI = 1);
                  KI += aI
                }
                vI[XI] = AI
              }
              return hI = FI(hI, BI)[0], [HI(vI), HI(hI)]
            }(yI, BI) : function(II, LI) {
              for (var AI, XI, aI, KI, SI, fI = II.length, GI = LI.length, uI = [], yI = [], TI = eI; fI;)
                if (yI.unshift(II[--fI]), vI(yI), nI(yI, LI) < 0) uI.push(0);
                else {
                  aI = yI[(XI = yI.length) - 1] * TI + yI[XI - 2], KI = LI[GI - 1] * TI + LI[GI - 2], XI > GI && (aI = (aI + 1) * TI), AI = Math.ceil(aI / KI);
                  do {
                    if (nI(SI = wI(LI, AI), yI) <= 0) break;
                    AI--
                  } while (AI);
                  uI.push(AI), yI = zI(yI, SI)
                } return uI.reverse(), [HI(uI), HI(yI)]
            }(yI, BI), aI = AI[0];
            var CI = II.sign !== XI.sign,
              mI = AI[1],
              UI = II.sign;
            return "number" === typeof aI ? (CI && (aI = -aI), aI = new GI(aI)) : aI = new fI(aI, CI), "number" === typeof mI ? (UI && (mI = -mI), mI = new GI(mI)) : mI = new fI(mI, UI), [aI, mI]
          }

          function nI(II, LI) {
            if (II.length !== LI.length) return II.length > LI.length ? 1 : -1;
            for (var eI = II.length - 1; eI >= 0; eI--)
              if (II[eI] !== LI[eI]) return II[eI] > LI[eI] ? 1 : -1;
            return 0
          }

          function DI(II) {
            var LI = II.abs();
            return !LI.isUnit() && (!!(LI.equals(2) || LI.equals(3) || LI.equals(5)) || !(LI.isEven() || LI.isDivisibleBy(3) || LI.isDivisibleBy(5)) && (!!LI.lesser(49) || void 0))
          }

          function OI(II, eI) {
            for (var AI, XI, aI, KI = II.prev(), SI = KI, fI = 0; SI.isEven();) SI = SI.divide(2), fI++;
            II: for (XI = 0; XI < eI.length; XI++)
              if (!II.lesser(eI[XI]) && !(aI = LI(eI[XI]).modPow(SI, II)).isUnit() && !aI.equals(KI)) {
                for (AI = fI - 1; 0 != AI; AI--) {
                  if ((aI = aI.square().mod(II)).isUnit()) return !1;
                  if (aI.equals(KI)) continue II
                }
                return !1
              }
            return !0
          }
          fI.prototype = Object.create(SI.prototype), GI.prototype = Object.create(SI.prototype), uI.prototype = Object.create(SI.prototype), fI.prototype.add = function(II) {
            var LI = bI(II);
            if (this.sign !== LI.sign) return this.subtract(LI.CB());
            var eI = this.value,
              AI = LI.value;
            return LI.isSmall ? new fI(pI(eI, Math.abs(AI)), this.sign) : new fI(hI(eI, AI), this.sign)
          }, fI.prototype.plus = fI.prototype.add, GI.prototype.add = function(II) {
            var LI = bI(II),
              eI = this.value;
            if (eI < 0 !== LI.sign) return this.subtract(LI.CB());
            var AI = LI.value;
            if (LI.isSmall) {
              if (yI(eI + AI)) return new GI(eI + AI);
              AI = TI(Math.abs(AI))
            }
            return new fI(pI(AI, Math.abs(eI)), eI < 0)
          }, GI.prototype.plus = GI.prototype.add, uI.prototype.add = function(II) {
            return new uI(this.value + bI(II).value)
          }, uI.prototype.plus = uI.prototype.add, fI.prototype.subtract = function(II) {
            var LI = bI(II);
            if (this.sign !== LI.sign) return this.add(LI.CB());
            var eI = this.value,
              AI = LI.value;
            return LI.isSmall ? dI(eI, Math.abs(AI), this.sign) : function(II, LI, eI) {
              var AI;
              return nI(II, LI) >= 0 ? AI = zI(II, LI) : (AI = zI(LI, II), eI = !eI), "number" === typeof(AI = HI(AI)) ? (eI && (AI = -AI), new GI(AI)) : new fI(AI, eI)
            }(eI, AI, this.sign)
          }, fI.prototype.minus = fI.prototype.subtract, GI.prototype.subtract = function(II) {
            var LI = bI(II),
              eI = this.value;
            if (eI < 0 !== LI.sign) return this.add(LI.CB());
            var AI = LI.value;
            return LI.isSmall ? new GI(eI - AI) : dI(AI, Math.abs(eI), eI >= 0)
          }, GI.prototype.minus = GI.prototype.subtract, uI.prototype.subtract = function(II) {
            return new uI(this.value - bI(II).value)
          }, uI.prototype.minus = uI.prototype.subtract, fI.prototype.CB = function() {
            return new fI(this.value, !this.sign)
          }, GI.prototype.CB = function() {
            var II = this.sign,
              LI = new GI(-this.value);
            return LI.sign = !II, LI
          }, uI.prototype.CB = function() {
            return new uI(-this.value)
          }, fI.prototype.abs = function() {
            return new fI(this.value, !1)
          }, GI.prototype.abs = function() {
            return new GI(Math.abs(this.value))
          }, uI.prototype.abs = function() {
            return new uI(this.value >= 0 ? this.value : -this.value)
          }, fI.prototype.multiply = function(II) {
            var LI, AI, XI, aI = bI(II),
              KI = this.value,
              GI = aI.value,
              uI = this.sign !== aI.sign;
            if (aI.isSmall) {
              if (0 === GI) return SI[0];
              if (1 === GI) return this;
              if (-1 === GI) return this.CB();
              if ((LI = Math.abs(GI)) < eI) return new fI(wI(KI, LI), uI);
              GI = TI(LI)
            }
            return AI = KI.length, XI = GI.length, new fI(-.012 * AI - .012 * XI + 15e-6 * AI * XI > 0 ? UI(KI, GI) : CI(KI, GI), uI)
          }, fI.prototype.times = fI.prototype.multiply, GI.prototype._multiplyBySmall = function(II) {
            return yI(II.value * this.value) ? new GI(II.value * this.value) : sI(Math.abs(II.value), TI(Math.abs(this.value)), this.sign !== II.sign)
          }, fI.prototype._multiplyBySmall = function(II) {
            return 0 === II.value ? SI[0] : 1 === II.value ? this : -1 === II.value ? this.CB() : sI(Math.abs(II.value), this.value, this.sign !== II.sign)
          }, GI.prototype.multiply = function(II) {
            return bI(II)._multiplyBySmall(this)
          }, GI.prototype.times = GI.prototype.multiply, uI.prototype.multiply = function(II) {
            return new uI(this.value * bI(II).value)
          }, uI.prototype.times = uI.prototype.multiply, fI.prototype.square = function() {
            return new fI(WI(this.value), !1)
          }, GI.prototype.square = function() {
            var II = this.value * this.value;
            return yI(II) ? new GI(II) : new fI(WI(TI(Math.abs(this.value))), !1)
          }, uI.prototype.square = function(II) {
            return new uI(this.value * this.value)
          }, fI.prototype.divmod = function(II) {
            var LI = lI(this, II);
            return {
              quotient: LI[0],
              remainder: LI[1]
            }
          }, uI.prototype.divmod = GI.prototype.divmod = fI.prototype.divmod, fI.prototype.divide = function(II) {
            return lI(this, II)[0]
          }, uI.prototype.over = uI.prototype.divide = function(II) {
            return new uI(this.value / bI(II).value)
          }, GI.prototype.over = GI.prototype.divide = fI.prototype.over = fI.prototype.divide, fI.prototype.mod = function(II) {
            return lI(this, II)[1]
          }, uI.prototype.mod = uI.prototype.remainder = function(II) {
            return new uI(this.value % bI(II).value)
          }, GI.prototype.remainder = GI.prototype.mod = fI.prototype.remainder = fI.prototype.mod, fI.prototype.pow = function(II) {
            var LI, eI, AI, XI = bI(II),
              aI = this.value,
              KI = XI.value;
            if (0 === KI) return SI[1];
            if (0 === aI) return SI[0];
            if (1 === aI) return SI[1];
            if (-1 === aI) return XI.isEven() ? SI[1] : SI[-1];
            if (XI.sign) return SI[0];
            if (!XI.isSmall) throw new Error("The exponent " + XI.toString() + " is too large.");
            if (this.isSmall && yI(LI = Math.pow(aI, KI))) return new GI(JI(LI));
            for (eI = this, AI = SI[1]; !0 & KI && (AI = AI.times(eI), --KI), 0 !== KI;) KI /= 2, eI = eI.square();
            return AI
          }, GI.prototype.pow = fI.prototype.pow, uI.prototype.pow = function(II) {
            var LI = bI(II),
              eI = this.value,
              AI = LI.value,
              XI = BigInt(0),
              aI = BigInt(1),
              KI = BigInt(2);
            if (AI === XI) return SI[1];
            if (eI === XI) return SI[0];
            if (eI === aI) return SI[1];
            if (eI === BigInt(-1)) return LI.isEven() ? SI[1] : SI[-1];
            if (LI.isNegative()) return new uI(XI);
            for (var fI = this, GI = SI[1];
              (AI & aI) === aI && (GI = GI.times(fI), --AI), AI !== XI;) AI /= KI, fI = fI.square();
            return GI
          }, fI.prototype.modPow = function(II, LI) {
            if (II = bI(II), (LI = bI(LI)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var eI = SI[1],
              AI = this.mod(LI);
            for (II.isNegative() && (II = II.multiply(SI[-1]), AI = AI.modInv(LI)); II.isPositive();) {
              if (AI.isZero()) return SI[0];
              II.isOdd() && (eI = eI.multiply(AI).mod(LI)), II = II.divide(2), AI = AI.square().mod(LI)
            }
            return eI
          }, uI.prototype.modPow = GI.prototype.modPow = fI.prototype.modPow, fI.prototype.compareAbs = function(II) {
            var LI = bI(II),
              eI = this.value,
              AI = LI.value;
            return LI.isSmall ? 1 : nI(eI, AI)
          }, GI.prototype.compareAbs = function(II) {
            var LI = bI(II),
              eI = Math.abs(this.value),
              AI = LI.value;
            return LI.isSmall ? eI === (AI = Math.abs(AI)) ? 0 : eI > AI ? 1 : -1 : -1
          }, uI.prototype.compareAbs = function(II) {
            var LI = this.value,
              eI = bI(II).value;
            return (LI = LI >= 0 ? LI : -LI) === (eI = eI >= 0 ? eI : -eI) ? 0 : LI > eI ? 1 : -1
          }, fI.prototype.compare = function(II) {
            if (II === 1 / 0) return -1;
            if (II === -1 / 0) return 1;
            var LI = bI(II),
              eI = this.value,
              AI = LI.value;
            return this.sign !== LI.sign ? LI.sign ? 1 : -1 : LI.isSmall ? this.sign ? -1 : 1 : nI(eI, AI) * (this.sign ? -1 : 1)
          }, fI.prototype.compareTo = fI.prototype.compare, GI.prototype.compare = function(II) {
            if (II === 1 / 0) return -1;
            if (II === -1 / 0) return 1;
            var LI = bI(II),
              eI = this.value,
              AI = LI.value;
            return LI.isSmall ? eI == AI ? 0 : eI > AI ? 1 : -1 : eI < 0 !== LI.sign ? eI < 0 ? -1 : 1 : eI < 0 ? 1 : -1
          }, GI.prototype.compareTo = GI.prototype.compare, uI.prototype.compare = function(II) {
            if (II === 1 / 0) return -1;
            if (II === -1 / 0) return 1;
            var LI = this.value,
              eI = bI(II).value;
            return LI === eI ? 0 : LI > eI ? 1 : -1
          }, uI.prototype.compareTo = uI.prototype.compare, fI.prototype.equals = function(II) {
            return 0 === this.compare(II)
          }, uI.prototype.eq = uI.prototype.equals = GI.prototype.eq = GI.prototype.equals = fI.prototype.eq = fI.prototype.equals, fI.prototype.notEquals = function(II) {
            return 0 !== this.compare(II)
          }, uI.prototype.neq = uI.prototype.notEquals = GI.prototype.neq = GI.prototype.notEquals = fI.prototype.neq = fI.prototype.notEquals, fI.prototype.greater = function(II) {
            return this.compare(II) > 0
          }, uI.prototype.gt = uI.prototype.greater = GI.prototype.gt = GI.prototype.greater = fI.prototype.gt = fI.prototype.greater, fI.prototype.lesser = function(II) {
            return this.compare(II) < 0
          }, uI.prototype.lt = uI.prototype.lesser = GI.prototype.lt = GI.prototype.lesser = fI.prototype.lt = fI.prototype.lesser, fI.prototype.greaterOrEquals = function(II) {
            return this.compare(II) >= 0
          }, uI.prototype.geq = uI.prototype.greaterOrEquals = GI.prototype.geq = GI.prototype.greaterOrEquals = fI.prototype.geq = fI.prototype.greaterOrEquals, fI.prototype.lesserOrEquals = function(II) {
            return this.compare(II) <= 0
          }, uI.prototype.leq = uI.prototype.lesserOrEquals = GI.prototype.leq = GI.prototype.lesserOrEquals = fI.prototype.leq = fI.prototype.lesserOrEquals, fI.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, GI.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, uI.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, fI.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, GI.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, uI.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, fI.prototype.isPositive = function() {
            return !this.sign
          }, GI.prototype.isPositive = function() {
            return this.value > 0
          }, uI.prototype.isPositive = GI.prototype.isPositive, fI.prototype.isNegative = function() {
            return this.sign
          }, GI.prototype.isNegative = function() {
            return this.value < 0
          }, uI.prototype.isNegative = GI.prototype.isNegative, fI.prototype.isUnit = function() {
            return !1
          }, GI.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, uI.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, fI.prototype.isZero = function() {
            return !1
          }, GI.prototype.isZero = function() {
            return 0 === this.value
          }, uI.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, fI.prototype.isDivisibleBy = function(II) {
            var LI = bI(II);
            return !LI.isZero() && (!!LI.isUnit() || (0 === LI.compareAbs(2) ? this.isEven() : this.mod(LI).isZero()))
          }, uI.prototype.isDivisibleBy = GI.prototype.isDivisibleBy = fI.prototype.isDivisibleBy, fI.prototype.isPrime = function(eI) {
            var AI = DI(this);
            if (AI !== II) return AI;
            var XI = this.abs(),
              aI = XI.bitLength();
            if (aI <= 64) return OI(XI, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var KI = Math.log(2) * aI.toJSNumber(), SI = Math.ceil(!0 === eI ? 2 * Math.pow(KI, 2) : KI), fI = [], GI = 0; GI < SI; GI++) fI.push(LI(GI + 2));
            return OI(XI, fI)
          }, uI.prototype.isPrime = GI.prototype.isPrime = fI.prototype.isPrime, fI.prototype.isProbablePrime = function(eI, AI) {
            var XI = DI(this);
            if (XI !== II) return XI;
            for (var aI = this.abs(), KI = eI === II ? 5 : eI, SI = [], fI = 0; fI < KI; fI++) SI.push(LI.randBetween(2, aI.minus(2), AI));
            return OI(aI, SI)
          }, uI.prototype.isProbablePrime = GI.prototype.isProbablePrime = fI.prototype.isProbablePrime, fI.prototype.modInv = function(II) {
            for (var eI, AI, XI, aI = LI.zero, KI = LI.one, SI = bI(II), fI = this.abs(); !fI.isZero();) eI = SI.divide(fI), AI = aI, XI = SI, aI = KI, SI = fI, KI = AI.subtract(eI.multiply(KI)), fI = XI.subtract(eI.multiply(fI));
            if (!SI.isUnit()) throw new Error(this.toString() + " and " + II.toString() + " are not co-prime");
            return -1 === aI.compare(0) && (aI = aI.add(II)), this.isNegative() ? aI.CB() : aI
          }, uI.prototype.modInv = GI.prototype.modInv = fI.prototype.modInv, fI.prototype.next = function() {
            var II = this.value;
            return this.sign ? dI(II, 1, this.sign) : new fI(pI(II, 1), this.sign)
          }, GI.prototype.next = function() {
            var II = this.value;
            return II + 1 < AI ? new GI(II + 1) : new fI(XI, !1)
          }, uI.prototype.next = function() {
            return new uI(this.value + BigInt(1))
          }, fI.prototype.prev = function() {
            var II = this.value;
            return this.sign ? new fI(pI(II, 1), !0) : dI(II, 1, this.sign)
          }, GI.prototype.prev = function() {
            var II = this.value;
            return II - 1 > -AI ? new GI(II - 1) : new fI(XI, !0)
          }, uI.prototype.prev = function() {
            return new uI(this.value - BigInt(1))
          };
          for (var MI = [1]; 2 * MI[MI.length - 1] <= eI;) MI.push(2 * MI[MI.length - 1]);
          var NI = MI.length,
            ZI = MI[NI - 1];

          function jI(II) {
            return Math.abs(II) <= eI
          }

          function QI(II, eI, AI) {
            eI = bI(eI);
            for (var XI = II.isNegative(), aI = eI.isNegative(), KI = XI ? II.not() : II, SI = aI ? eI.not() : eI, fI = 0, GI = 0, uI = null, yI = null, TI = []; !KI.isZero() || !SI.isZero();) fI = (uI = lI(KI, ZI))[1].toJSNumber(), XI && (fI = ZI - 1 - fI), GI = (yI = lI(SI, ZI))[1].toJSNumber(), aI && (GI = ZI - 1 - GI), KI = uI[0], SI = yI[0], TI.push(AI(fI, GI));
            for (var HI = 0 !== AI(XI ? 1 : 0, aI ? 1 : 0) ? LI(-1) : LI(0), vI = TI.length - 1; vI >= 0; vI -= 1) HI = HI.multiply(ZI).add(LI(TI[vI]));
            return HI
          }
          fI.prototype.shiftLeft = function(II) {
            var LI = bI(II).toJSNumber();
            if (!jI(LI)) throw new Error(String(LI) + " is too large for shifting.");
            if (LI < 0) return this.shiftRight(-LI);
            var eI = this;
            if (eI.isZero()) return eI;
            for (; LI >= NI;) eI = eI.multiply(ZI), LI -= NI - 1;
            return eI.multiply(MI[LI])
          }, uI.prototype.shiftLeft = GI.prototype.shiftLeft = fI.prototype.shiftLeft, fI.prototype.shiftRight = function(II) {
            var LI, eI = bI(II).toJSNumber();
            if (!jI(eI)) throw new Error(String(eI) + " is too large for shifting.");
            if (eI < 0) return this.shiftLeft(-eI);
            for (var AI = this; eI >= NI;) {
              if (AI.isZero() || AI.isNegative() && AI.isUnit()) return AI;
              AI = (LI = lI(AI, ZI))[1].isNegative() ? LI[0].prev() : LI[0], eI -= NI - 1
            }
            return (LI = lI(AI, MI[eI]))[1].isNegative() ? LI[0].prev() : LI[0]
          }, uI.prototype.shiftRight = GI.prototype.shiftRight = fI.prototype.shiftRight, fI.prototype.not = function() {
            return this.CB().prev()
          }, uI.prototype.not = GI.prototype.not = fI.prototype.not, fI.prototype.and = function(II) {
            return QI(this, II, (function(II, LI) {
              return II & LI
            }))
          }, uI.prototype.and = GI.prototype.and = fI.prototype.and, fI.prototype.or = function(II) {
            return QI(this, II, (function(II, LI) {
              return II | LI
            }))
          }, uI.prototype.or = GI.prototype.or = fI.prototype.or, fI.prototype.xor = function(II) {
            return QI(this, II, (function(II, LI) {
              return II ^ LI
            }))
          }, uI.prototype.xor = GI.prototype.xor = fI.prototype.xor;
          var iI = 1 << 30;

          function VI(II) {
            var LI = II.value,
              AI = "number" === typeof LI ? LI | iI : "bigint" === typeof LI ? LI | BigInt(iI) : LI[0] + LI[1] * eI | 1073758208;
            return AI & -AI
          }

          function EI(II, eI) {
            if (eI.compareTo(II) <= 0) {
              var AI = EI(II, eI.square(eI)),
                XI = AI.p,
                aI = AI.e,
                KI = XI.multiply(eI);
              return KI.compareTo(II) <= 0 ? {
                p: KI,
                e: 2 * aI + 1
              } : {
                p: XI,
                e: 2 * aI
              }
            }
            return {
              p: LI(1),
              e: 0
            }
          }

          function xI(II, LI) {
            return II = bI(II), LI = bI(LI), II.greater(LI) ? II : LI
          }

          function YI(II, LI) {
            return II = bI(II), LI = bI(LI), II.lesser(LI) ? II : LI
          }

          function rI(II, LI) {
            if (II = bI(II).abs(), LI = bI(LI).abs(), II.equals(LI)) return II;
            if (II.isZero()) return LI;
            if (LI.isZero()) return II;
            for (var eI, AI, XI = SI[1]; II.isEven() && LI.isEven();) eI = YI(VI(II), VI(LI)), II = II.divide(eI), LI = LI.divide(eI), XI = XI.multiply(eI);
            for (; II.isEven();) II = II.divide(VI(II));
            do {
              for (; LI.isEven();) LI = LI.divide(VI(LI));
              II.greater(LI) && (AI = LI, LI = II, II = AI), LI = LI.subtract(II)
            } while (!LI.isZero());
            return XI.isUnit() ? II : II.multiply(XI)
          }
          fI.prototype.bitLength = function() {
            var II = this;
            return II.compareTo(LI(0)) < 0 && (II = II.CB().subtract(LI(1))), 0 === II.compareTo(LI(0)) ? LI(0) : LI(EI(II, LI(2)).e).add(LI(1))
          }, uI.prototype.bitLength = GI.prototype.bitLength = fI.prototype.bitLength;
          var RI = function(II, LI, eI, AI) {
            eI = eI || aI, II = String(II), AI || (II = II.toLowerCase(), eI = eI.toLowerCase());
            var XI, KI = II.length,
              SI = Math.abs(LI),
              fI = {};
            for (XI = 0; XI < eI.length; XI++) fI[eI[XI]] = XI;
            for (XI = 0; XI < KI; XI++)
              if ("-" !== (yI = II[XI]) && yI in fI && fI[yI] >= SI) {
                if ("1" === yI && 1 === SI) continue;
                throw new Error(yI + " is not a valid digit in base " + LI + ".")
              } LI = bI(LI);
            var GI = [],
              uI = "-" === II[0];
            for (XI = uI ? 1 : 0; XI < II.length; XI++) {
              var yI;
              if ((yI = II[XI]) in fI) GI.push(bI(fI[yI]));
              else {
                if ("<" !== yI) throw new Error(yI + " is not a valid character");
                var TI = XI;
                do {
                  XI++
                } while (">" !== II[XI] && XI < II.length);
                GI.push(bI(II.slice(TI + 1, XI)))
              }
            }
            return qI(GI, LI, uI)
          };

          function qI(II, LI, eI) {
            var AI, XI = SI[0],
              aI = SI[1];
            for (AI = II.length - 1; AI >= 0; AI--) XI = XI.add(II[AI].times(aI)), aI = aI.times(LI);
            return eI ? XI.CB() : XI
          }

          function tI(II, eI) {
            if ((eI = LI(eI)).isZero()) {
              if (II.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (eI.equals(-1)) {
              if (II.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (II.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-II.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var AI = Array.apply(null, Array(II.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return AI.unshift([1]), {
                value: [].concat.apply([], AI),
                isNegative: !1
              }
            }
            var XI = !1;
            if (II.isNegative() && eI.isPositive() && (XI = !0, II = II.abs()), eI.isUnit()) return II.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(II.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: XI
            };
            for (var aI, KI = [], SI = II; SI.isNegative() || SI.compareAbs(eI) >= 0;) {
              aI = SI.divmod(eI), SI = aI.quotient;
              var fI = aI.remainder;
              fI.isNegative() && (fI = eI.minus(fI).abs(), SI = SI.next()), KI.push(fI.toJSNumber())
            }
            return KI.push(SI.toJSNumber()), {
              value: KI.reverse(),
              isNegative: XI
            }
          }

          function gI(II, LI, eI) {
            var AI = tI(II, LI);
            return (AI.isNegative ? "-" : "") + AI.value.map((function(II) {
              return function(II, LI) {
                return II < (LI = LI || aI).length ? LI[II] : "<" + II + ">"
              }(II, eI)
            })).join("")
          }

          function PI(II) {
            if (yI(+II)) {
              var LI = +II;
              if (LI === JI(LI)) return KI ? new uI(BigInt(LI)) : new GI(LI);
              throw new Error("Invalid integer: " + II)
            }
            var eI = "-" === II[0];
            eI && (II = II.slice(1));
            var AI = II.split(/e/i);
            if (AI.length > 2) throw new Error("Invalid integer: " + AI.join("e"));
            if (2 === AI.length) {
              var XI = AI[1];
              if ("+" === XI[0] && (XI = XI.slice(1)), (XI = +XI) !== JI(XI) || !yI(XI)) throw new Error("Invalid integer: " + XI + " is not a valid exponent.");
              var aI = AI[0],
                SI = aI.indexOf(".");
              if (SI >= 0 && (XI -= aI.length - SI - 1, aI = aI.slice(0, SI) + aI.slice(SI + 1)), XI < 0) throw new Error("Cannot include negative exponent part for integers");
              II = aI += new Array(XI + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(II)) throw new Error("Invalid integer: " + II);
            if (KI) return new uI(BigInt(eI ? "-" + II : II));
            for (var TI = [], HI = II.length, cI = HI - 7; HI > 0;) TI.push(+II.slice(cI, HI)), (cI -= 7) < 0 && (cI = 0), HI -= 7;
            return vI(TI), new fI(TI, eI)
          }

          function bI(II) {
            return "number" === typeof II ? function(II) {
              if (KI) return new uI(BigInt(II));
              if (yI(II)) {
                if (II !== JI(II)) throw new Error(II + " is not an integer.");
                return new GI(II)
              }
              return PI(II.toString())
            }(II) : "string" === typeof II ? PI(II) : "bigint" === typeof II ? new uI(II) : II
          }
          fI.prototype.toArray = function(II) {
            return tI(this, II)
          }, GI.prototype.toArray = function(II) {
            return tI(this, II)
          }, uI.prototype.toArray = function(II) {
            return tI(this, II)
          }, fI.prototype.toString = function(LI, eI) {
            if (LI === II && (LI = 10), 10 !== LI || eI) return gI(this, LI, eI);
            for (var AI, XI = this.value, aI = XI.length, KI = String(XI[--aI]); --aI >= 0;) AI = String(XI[aI]), KI += "0000000".slice(AI.length) + AI;
            return (this.sign ? "-" : "") + KI
          }, GI.prototype.toString = function(LI, eI) {
            return LI === II && (LI = 10), 10 != LI || eI ? gI(this, LI, eI) : String(this.value)
          }, uI.prototype.toString = GI.prototype.toString, uI.prototype.toJSON = fI.prototype.toJSON = GI.prototype.toJSON = function() {
            return this.toString()
          }, fI.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, fI.prototype.toJSNumber = fI.prototype.valueOf, GI.prototype.valueOf = function() {
            return this.value
          }, GI.prototype.toJSNumber = GI.prototype.valueOf, uI.prototype.valueOf = uI.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var kI = 0; kI < 1e3; kI++) SI[kI] = bI(kI), kI > 0 && (SI[-kI] = bI(-kI));
          return SI.one = SI[1], SI.zero = SI[0], SI.minusOne = SI[-1], SI.max = xI, SI.min = YI, SI.gcd = rI, SI.lcm = function(II, LI) {
            return II = bI(II).abs(), LI = bI(LI).abs(), II.divide(rI(II, LI)).multiply(LI)
          }, SI.isInstance = function(II) {
            return II instanceof fI || II instanceof GI || II instanceof uI
          }, SI.randBetween = function(II, LI, AI) {
            II = bI(II), LI = bI(LI);
            var XI = AI || Math.random,
              aI = YI(II, LI),
              KI = xI(II, LI).subtract(aI).add(1);
            if (KI.isSmall) return aI.add(Math.floor(XI() * KI));
            for (var fI = tI(KI, eI).value, GI = [], uI = !0, yI = 0; yI < fI.length; yI++) {
              var TI = uI ? fI[yI] + (yI + 1 < fI.length ? fI[yI + 1] / eI : 0) : eI,
                HI = JI(XI() * TI);
              GI.push(HI), HI < fI[yI] && (uI = !1)
            }
            return aI.add(SI.wy(GI, eI, !1))
          }, SI.wy = function(II, LI, eI) {
            return qI(II.map(bI), bI(LI || 10), eI)
          }, SI
        }();
        II.hasOwnProperty("exports") && (II.exports = LI)
      }(Me)), Me.exports),
      Ze = aI(Ne);

    function je(II, LI, eI) {
      let AI = 0;
      for (let XI = 0; XI < eI; XI++) {
        const eI = II[LI + XI];
        if (void 0 === eI) break;
        AI += eI * 16 ** XI
      }
      return AI
    }

    function Qe(II) {
      const LI = [];
      for (let eI = 0; eI < II.length; eI++) {
        let AI = Number(II[eI]);
        for (let II = 0; AI || II < LI.length; II++) AI += 10 * (LI[II] || 0), LI[II] = AI % 16, AI = (AI - LI[II]) / 16
      }
      return LI
    }
    class ie {
      static fromString(II) {
        return new ie(function(II) {
          const LI = Qe(II),
            eI = Array(4);
          for (let AI = 0; AI < 4; AI++) eI[3 - AI] = je(LI, 4 * AI, 4);
          return eI
        }(II), II)
      }
      static fromBit(II) {
        const LI = Array(4),
          eI = Math.floor(II / 16);
        for (let AI = 0; AI < 4; AI++) LI[3 - AI] = AI === eI ? 1 << II - 16 * eI : 0;
        return new ie(LI)
      }
      constructor(II, LI) {
        this.parts = II, this.str = LI
      }
      and(II) {
        let {
          parts: LI
        } = II;
        return new ie(this.parts.map(((II, eI) => II & LI[eI])))
      }
      or(II) {
        let {
          parts: LI
        } = II;
        return new ie(this.parts.map(((II, eI) => II | LI[eI])))
      }
      xor(II) {
        let {
          parts: LI
        } = II;
        return new ie(this.parts.map(((II, eI) => II ^ LI[eI])))
      }
      not() {
        return new ie(this.parts.map((II => ~II)))
      }
      equals(II) {
        let {
          parts: LI
        } = II;
        return this.parts.every(((II, eI) => II === LI[eI]))
      }
      toString() {
        if (null != this.str) return this.str;
        const II = new Array(16);
        return this.parts.forEach(((LI, eI) => {
          const AI = Qe(LI.toString());
          for (let XI = 0; XI < 4; XI++) II[XI + 4 * eI] = AI[3 - XI] || 0
        })), this.str = Ze.wy(II, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Ve = function() {
      try {
        return BigInt, !0
      } catch (II) {
        return !1
      }
    }();
    Ve && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Ee = {},
      xe = Ve ? function(II) {
        return BigInt(II)
      } : function(II) {
        return II instanceof ie ? II : ("number" === typeof II && (II = II.toString()), null != Ee[II] || (Ee[II] = ie.fromString(II)), Ee[II])
      },
      Ye = xe(0),
      re = Ve ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye).and(II)
      },
      Re = Ve ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye).or(II)
      },
      qe = Ve ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye).xor(II)
      },
      te = Ve ? function(II, LI) {
        return II === LI
      } : function(II, LI) {
        return null == II || null == LI ? II == LI : II.equals(LI)
      };
    var ge, Pe, be, ke, oe = {
      combine: function() {
        let II = arguments.length <= 0 ? void 0 : arguments[0];
        for (let LI = 1; LI < arguments.length; LI++) II = Re(II, LI < 0 || arguments.length <= LI ? void 0 : arguments[LI]);
        return II
      },
      add: function(II, LI) {
        return LI === Ye ? II : Re(II, LI)
      },
      remove: function(II, LI) {
        return LI === Ye ? II : qe(II, re(II, LI))
      },
      filter: re,
      invert: Ve ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye).not()
      },
      has: function(II, LI) {
        return te(re(II, LI), LI)
      },
      hasAny: function(II, LI) {
        return !te(re(II, LI), Ye)
      },
      equals: te,
      deserialize: xe,
      getFlag: Ve ? function(II) {
        return BigInt(1) << BigInt(II)
      } : function(II) {
        return ie.fromBit(II)
      }
    };
    ! function(II) {
      II[II.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", II[II.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", II[II.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", II[II.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", II[II.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", II[II.RATELIMITED = 4002] = "RATELIMITED", II[II.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", II[II.INVALID_VERSION = 4004] = "INVALID_VERSION", II[II.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(ge || (ge = {})),
    function(II) {
      II[II.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", II[II.INVALID_COMMAND = 4002] = "INVALID_COMMAND", II[II.INVALID_GUILD = 4003] = "INVALID_GUILD", II[II.INVALID_EVENT = 4004] = "INVALID_EVENT", II[II.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", II[II.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", II[II.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", II[II.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", II[II.INVALID_TOKEN = 4009] = "INVALID_TOKEN", II[II.INVALID_USER = 4010] = "INVALID_USER"
    }(Pe || (Pe = {})),
    function(II) {
      II.LANDSCAPE = "landscape", II.PORTRAIT = "portrait"
    }(be || (be = {})),
    function(II) {
      II.MOBILE = "mobile", II.DESKTOP = "desktop"
    }(ke || (ke = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: oe.getFlag(0),
      KICK_MEMBERS: oe.getFlag(1),
      BAN_MEMBERS: oe.getFlag(2),
      ADMINISTRATOR: oe.getFlag(3),
      MANAGE_CHANNELS: oe.getFlag(4),
      MANAGE_GUILD: oe.getFlag(5),
      ADD_REACTIONS: oe.getFlag(6),
      VIEW_AUDIT_LOG: oe.getFlag(7),
      PRIORITY_SPEAKER: oe.getFlag(8),
      STREAM: oe.getFlag(9),
      VIEW_CHANNEL: oe.getFlag(10),
      SEND_MESSAGES: oe.getFlag(11),
      SEND_TTS_MESSAGES: oe.getFlag(12),
      MANAGE_MESSAGES: oe.getFlag(13),
      EMBED_LINKS: oe.getFlag(14),
      ATTACH_FILES: oe.getFlag(15),
      READ_MESSAGE_HISTORY: oe.getFlag(16),
      MENTION_EVERYONE: oe.getFlag(17),
      USE_EXTERNAL_EMOJIS: oe.getFlag(18),
      VIEW_GUILD_INSIGHTS: oe.getFlag(19),
      CONNECT: oe.getFlag(20),
      SPEAK: oe.getFlag(21),
      MUTE_MEMBERS: oe.getFlag(22),
      DEAFEN_MEMBERS: oe.getFlag(23),
      MOVE_MEMBERS: oe.getFlag(24),
      USE_VAD: oe.getFlag(25),
      CHANGE_NICKNAME: oe.getFlag(26),
      MANAGE_NICKNAMES: oe.getFlag(27),
      MANAGE_ROLES: oe.getFlag(28),
      MANAGE_WEBHOOKS: oe.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: oe.getFlag(30),
      USE_APPLICATION_COMMANDS: oe.getFlag(31),
      REQUEST_TO_SPEAK: oe.getFlag(32),
      MANAGE_EVENTS: oe.getFlag(33),
      MANAGE_THREADS: oe.getFlag(34),
      CREATE_PUBLIC_THREADS: oe.getFlag(35),
      CREATE_PRIVATE_THREADS: oe.getFlag(36),
      USE_EXTERNAL_STICKERS: oe.getFlag(37),
      SEND_MESSAGES_IN_THREADS: oe.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: oe.getFlag(39),
      MODERATE_MEMBERS: oe.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: oe.getFlag(41),
      USE_SOUNDBOARD: oe.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: oe.getFlag(43),
      CREATE_EVENTS: oe.getFlag(44),
      USE_EXTERNAL_SOUNDS: oe.getFlag(45),
      SEND_VOICE_MESSAGES: oe.getFlag(46),
      SEND_POLLS: oe.getFlag(49),
      USE_EXTERNAL_APPS: oe.getFlag(50)
    });

    function IA(II) {
      return We((LI => {
        var eI;
        const [AI] = null !== (eI = Object.entries(II).find((II => {
          let [, eI] = II;
          return eI === LI
        }))) && void 0 !== eI ? eI : [];
        return null != LI && void 0 === AI ? II.UNHANDLED : LI
      }), gL().or(PL()))
    }

    function LA(II) {
      const LI = RL().transform((LI => {
        const eI = II.safeParse(LI);
        return eI.success ? eI.data : II._def.defaultValue()
      }));
      return LI.overlayType = II, LI
    }
    const eA = Oe.object({
        image_url: Oe.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      AA = Oe.object({
        mediaUrl: Oe.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      XA = Oe.object({
        access_token: Oe.union([Oe.string(), Oe.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      aA = Oe.object({
        access_token: Oe.string(),
        user: Oe.object({
          username: Oe.string(),
          discriminator: Oe.string(),
          id: Oe.string(),
          avatar: Oe.union([Oe.string(), Oe.null()]).optional(),
          public_flags: Oe.number(),
          global_name: Oe.union([Oe.string(), Oe.null()]).optional()
        }),
        scopes: Oe.array(LA(Oe.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Oe.literal(-1)).default(-1))),
        expires: Oe.string(),
        application: Oe.object({
          description: Oe.string(),
          icon: Oe.union([Oe.string(), Oe.null()]).optional(),
          id: Oe.string(),
          rpc_origins: Oe.array(Oe.string()).optional(),
          name: Oe.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      KA = Oe.object({
        participants: Oe.array(Oe.object({
          id: Oe.string(),
          username: Oe.string(),
          global_name: Oe.union([Oe.string(), Oe.null()]).optional(),
          discriminator: Oe.string(),
          avatar: Oe.union([Oe.string(), Oe.null()]).optional(),
          flags: Oe.number(),
          bot: Oe.boolean(),
          avatar_decoration_data: Oe.union([Oe.object({
            asset: Oe.union([Oe.string(), Oe.null()]).optional(),
            skuId: Oe.string().optional(),
            expiresAt: Oe.number().optional()
          }), Oe.null()]).optional(),
          premium_type: Oe.union([Oe.number(), Oe.null()]).optional(),
          nickname: Oe.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      SA = Oe.object({
        command: Oe.string(),
        options: Oe.array(Oe.object({
          name: Oe.string(),
          value: Oe.string()
        })).optional(),
        content: Oe.string().max(2e3).optional(),
        require_launch_channel: Oe.boolean().optional(),
        preview_image: Oe.object({
          height: Oe.number(),
          url: Oe.string(),
          width: Oe.number()
        }).optional(),
        components: Oe.array(Oe.object({
          type: Oe.literal(1),
          components: Oe.array(Oe.object({
            type: Oe.literal(2),
            style: Oe.number().gte(1).lte(5),
            label: Oe.string().max(80).optional(),
            custom_id: Oe.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Oe.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      fA = Oe.object({
        success: Oe.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      GA = Oe.object({
        custom_id: Oe.string().max(64).optional(),
        message: Oe.string().max(1e3),
        link_id: Oe.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      uA = Oe.object({
        success: Oe.boolean(),
        didCopyLink: Oe.boolean(),
        didSendMessage: Oe.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      yA = Oe.object({
        relationships: Oe.array(Oe.object({
          type: Oe.number(),
          user: Oe.object({
            id: Oe.string(),
            username: Oe.string(),
            global_name: Oe.union([Oe.string(), Oe.null()]).optional(),
            discriminator: Oe.string(),
            avatar: Oe.union([Oe.string(), Oe.null()]).optional(),
            flags: Oe.number(),
            bot: Oe.boolean(),
            avatar_decoration_data: Oe.union([Oe.object({
              asset: Oe.union([Oe.string(), Oe.null()]).optional(),
              skuId: Oe.string().optional(),
              expiresAt: Oe.number().optional()
            }), Oe.null()]).optional(),
            premium_type: Oe.union([Oe.number(), Oe.null()]).optional()
          }),
          presence: Oe.object({
            status: Oe.string(),
            activity: Oe.union([Oe.object({
              session_id: Oe.string().optional(),
              type: Oe.number().optional(),
              name: Oe.string(),
              url: Oe.union([Oe.string(), Oe.null()]).optional(),
              application_id: Oe.string().optional(),
              status_display_type: Oe.number().optional(),
              state: Oe.string().optional(),
              state_url: Oe.string().optional(),
              details: Oe.string().optional(),
              details_url: Oe.string().optional(),
              emoji: Oe.union([Oe.object({
                name: Oe.string(),
                id: Oe.union([Oe.string(), Oe.null()]).optional(),
                animated: Oe.union([Oe.boolean(), Oe.null()]).optional()
              }), Oe.null()]).optional(),
              assets: Oe.object({
                large_image: Oe.string().optional(),
                large_text: Oe.string().optional(),
                large_url: Oe.string().optional(),
                small_image: Oe.string().optional(),
                small_text: Oe.string().optional(),
                small_url: Oe.string().optional()
              }).optional(),
              timestamps: Oe.object({
                start: Oe.number().optional(),
                end: Oe.number().optional()
              }).optional(),
              party: Oe.object({
                id: Oe.string().optional(),
                size: Oe.array(Oe.number()).min(2).max(2).optional(),
                privacy: Oe.number().optional()
              }).optional(),
              secrets: Oe.object({
                match: Oe.string().optional(),
                join: Oe.string().optional()
              }).optional(),
              sync_id: Oe.string().optional(),
              created_at: Oe.number().optional(),
              instance: Oe.boolean().optional(),
              flags: Oe.number().optional(),
              metadata: Oe.object({}).optional(),
              platform: Oe.string().optional(),
              supported_platforms: Oe.array(Oe.string()).optional(),
              buttons: Oe.array(Oe.string()).optional(),
              hangStatus: Oe.string().optional()
            }), Oe.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      TA = Oe.object({
        user_id: Oe.string(),
        content: Oe.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      HA = Oe.object({
        id: Oe.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      vA = Oe.union([Oe.object({
        id: Oe.string(),
        username: Oe.string(),
        global_name: Oe.union([Oe.string(), Oe.null()]).optional(),
        discriminator: Oe.string(),
        avatar: Oe.union([Oe.string(), Oe.null()]).optional(),
        flags: Oe.number(),
        bot: Oe.boolean(),
        avatar_decoration_data: Oe.union([Oe.object({
          asset: Oe.union([Oe.string(), Oe.null()]).optional(),
          skuId: Oe.string().optional(),
          expiresAt: Oe.number().optional()
        }), Oe.null()]).optional(),
        premium_type: Oe.union([Oe.number(), Oe.null()]).optional()
      }), Oe.null()]),
      cA = Oe.object({
        quest_id: Oe.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      JA = Oe.object({
        quest_id: Oe.string(),
        is_enrolled: Oe.boolean(),
        enrolled_at: Oe.union([Oe.string(), Oe.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      BA = Oe.object({
        quest_id: Oe.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      hA = Oe.object({
        success: Oe.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      pA = Oe.object({
        quest_id: Oe.string(),
        enrolled_at: Oe.union([Oe.string(), Oe.null()]).optional(),
        completed_at: Oe.union([Oe.string(), Oe.null()]).optional(),
        external_cta_url: Oe.string()
      }).describe('Response for "GET_QUEST" Command'),
      zA = Oe.object({
        ticket: Oe.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var dA;
    ! function(II) {
      II.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", II.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", II.AUTHENTICATE = "AUTHENTICATE", II.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", II.SHARE_INTERACTION = "SHARE_INTERACTION", II.SHARE_LINK = "SHARE_LINK", II.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", II.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", II.GET_USER = "GET_USER", II.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", II.QUEST_START_TIMER = "QUEST_START_TIMER", II.GET_QUEST = "GET_QUEST", II.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(dA || (dA = {}));
    const CA = Oe.object({}).optional().nullable(),
      wA = Oe.void(),
      mA = {
        [dA.INITIATE_IMAGE_UPLOAD]: {
          request: wA,
          response: eA
        },
        [dA.OPEN_SHARE_MOMENT_DIALOG]: {
          request: AA,
          response: CA
        },
        [dA.AUTHENTICATE]: {
          request: XA,
          response: aA
        },
        [dA.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: wA,
          response: KA
        },
        [dA.SHARE_INTERACTION]: {
          request: SA,
          response: fA
        },
        [dA.SHARE_LINK]: {
          request: GA,
          response: uA
        },
        [dA.GET_RELATIONSHIPS]: {
          request: wA,
          response: yA
        },
        [dA.INVITE_USER_EMBEDDED]: {
          request: TA,
          response: CA
        },
        [dA.GET_USER]: {
          request: HA,
          response: vA
        },
        [dA.GET_QUEST_ENROLLMENT_STATUS]: {
          request: cA,
          response: JA
        },
        [dA.QUEST_START_TIMER]: {
          request: BA,
          response: hA
        },
        [dA.GET_QUEST]: {
          request: wA,
          response: pA
        },
        [dA.REQUEST_PROXY_TICKET_REFRESH]: {
          request: wA,
          response: zA
        }
      },
      UA = "DISPATCH";
    var sA;
    ! function(II) {
      II.AUTHORIZE = "AUTHORIZE", II.GET_GUILDS = "GET_GUILDS", II.GET_GUILD = "GET_GUILD", II.GET_CHANNEL = "GET_CHANNEL", II.GET_CHANNELS = "GET_CHANNELS", II.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", II.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", II.SUBSCRIBE = "SUBSCRIBE", II.UNSUBSCRIBE = "UNSUBSCRIBE", II.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", II.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", II.SET_ACTIVITY = "SET_ACTIVITY", II.GET_SKUS = "GET_SKUS", II.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", II.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", II.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", II.START_PURCHASE = "START_PURCHASE", II.SET_CONFIG = "SET_CONFIG", II.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", II.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", II.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", II.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", II.CAPTURE_LOG = "CAPTURE_LOG", II.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", II.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", II.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", II.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", II.AUTHENTICATE = "AUTHENTICATE", II.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", II.GET_QUEST = "GET_QUEST", II.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", II.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", II.GET_USER = "GET_USER", II.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", II.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", II.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", II.QUEST_START_TIMER = "QUEST_START_TIMER", II.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", II.SHARE_INTERACTION = "SHARE_INTERACTION", II.SHARE_LINK = "SHARE_LINK"
    }(sA || (sA = {}));
    const WA = Ge({
        cmd: gL(),
        data: ae(),
        evt: Ae(),
        nonce: gL()
      }).passthrough(),
      FA = (IA(Object.assign(Object.assign({}, aA.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), yA.shape.relationships.element),
      lA = Ge({
        id: gL(),
        username: gL(),
        discriminator: gL(),
        global_name: gL().optional().nullable(),
        avatar: gL().optional().nullable(),
        avatar_decoration_data: Ge({
          asset: gL(),
          sku_id: gL().optional()
        }).nullable(),
        bot: oL(),
        flags: PL().optional().nullable(),
        premium_type: PL().optional().nullable()
      }),
      nA = Ge({
        user: lA,
        nick: gL().optional().nullable(),
        roles: fe(gL()),
        joined_at: gL(),
        deaf: oL(),
        mute: oL()
      }),
      DA = Ge({
        user_id: gL(),
        nick: gL().optional().nullable(),
        guild_id: gL(),
        avatar: gL().optional().nullable(),
        avatar_decoration_data: Ge({
          asset: gL(),
          sku_id: gL().optional().nullable()
        }).optional().nullable(),
        color_string: gL().optional().nullable()
      }),
      OA = Ge({
        id: gL(),
        name: gL().optional().nullable(),
        roles: fe(gL()).optional().nullable(),
        user: lA.optional().nullable(),
        require_colons: oL().optional().nullable(),
        managed: oL().optional().nullable(),
        animated: oL().optional().nullable(),
        available: oL().optional().nullable()
      }),
      MA = Ge({
        mute: oL(),
        deaf: oL(),
        self_mute: oL(),
        self_deaf: oL(),
        suppress: oL()
      }),
      NA = Ge({
        mute: oL(),
        nick: gL(),
        user: lA,
        voice_state: MA,
        volume: PL()
      }),
      ZA = IA({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      jA = Ge({
        name: gL(),
        type: PL(),
        url: gL().optional().nullable(),
        created_at: PL().optional().nullable(),
        timestamps: Ge({
          start: PL(),
          end: PL()
        }).partial().optional().nullable(),
        application_id: gL().optional().nullable(),
        details: gL().optional().nullable(),
        details_url: gL().url().optional().nullable(),
        state: gL().optional().nullable(),
        state_url: gL().url().optional().nullable(),
        emoji: OA.optional().nullable(),
        party: Ge({
          id: gL().optional().nullable(),
          size: fe(PL()).optional().nullable()
        }).optional().nullable(),
        assets: Ge({
          large_image: gL().nullable(),
          large_text: gL().nullable(),
          large_url: gL().url().optional().nullable(),
          small_image: gL().nullable(),
          small_text: gL().nullable(),
          small_url: gL().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Ge({
          join: gL(),
          match: gL()
        }).partial().optional().nullable(),
        instance: oL().optional().nullable(),
        flags: PL().optional().nullable()
      }),
      QA = Ge({
        id: gL(),
        type: IA({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: gL(),
        deny: gL()
      }),
      iA = {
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
      VA = Ge({
        id: gL(),
        type: IA(iA),
        guild_id: gL().optional().nullable(),
        position: PL().optional().nullable(),
        permission_overwrites: fe(QA).optional().nullable(),
        name: gL().optional().nullable(),
        topic: gL().optional().nullable(),
        nsfw: oL().optional().nullable(),
        last_message_id: gL().optional().nullable(),
        bitrate: PL().optional().nullable(),
        user_limit: PL().optional().nullable(),
        rate_limit_per_user: PL().optional().nullable(),
        recipients: fe(lA).optional().nullable(),
        icon: gL().optional().nullable(),
        owner_id: gL().optional().nullable(),
        application_id: gL().optional().nullable(),
        parent_id: gL().optional().nullable(),
        last_pin_timestamp: gL().optional().nullable()
      }),
      EA = Ge({
        user: lA,
        guild_id: gL(),
        status: ZA,
        activities: fe(jA),
        client_status: Ge({
          desktop: ZA,
          mobile: ZA,
          web: ZA
        }).partial()
      }),
      xA = Ge({
        id: gL(),
        name: gL(),
        color: PL(),
        hoist: oL(),
        position: PL(),
        permissions: gL(),
        managed: oL(),
        mentionable: oL()
      }),
      YA = (Ge({
        id: gL(),
        name: gL(),
        owner_id: gL(),
        icon: gL().nullable(),
        icon_hash: gL().optional().nullable(),
        splash: gL().nullable(),
        discovery_splash: gL().nullable(),
        owner: oL().optional().nullable(),
        permissions: gL().optional().nullable(),
        region: gL(),
        afk_channel_id: gL().nullable(),
        afk_timeout: PL(),
        widget_enabled: oL().optional().nullable(),
        widget_channel_id: gL().optional().nullable(),
        verification_level: PL(),
        default_message_notifications: PL(),
        explicit_content_filter: PL(),
        roles: fe(xA),
        emojis: fe(OA),
        features: fe(gL()),
        mfa_level: PL(),
        application_id: gL().nullable(),
        system_channel_id: gL().nullable(),
        system_channel_flags: PL(),
        rules_channel_id: gL().nullable(),
        joined_at: gL().optional().nullable(),
        large: oL().optional().nullable(),
        unavailable: oL().optional().nullable(),
        member_count: PL().optional().nullable(),
        voice_states: fe(MA).optional().nullable(),
        members: fe(nA).optional().nullable(),
        channels: fe(VA).optional().nullable(),
        presences: fe(EA).optional().nullable(),
        max_presences: PL().optional().nullable(),
        max_members: PL().optional().nullable(),
        vanity_url_code: gL().nullable(),
        description: gL().nullable(),
        banner: gL().nullable(),
        premium_tier: PL(),
        premium_subscription_count: PL().optional().nullable(),
        preferred_locale: gL(),
        public_updates_channel_id: gL().nullable(),
        max_video_channel_users: PL().optional().nullable(),
        approximate_member_count: PL().optional().nullable(),
        approximate_presence_count: PL().optional().nullable()
      }), Ge({
        id: gL(),
        guild_id: gL(),
        type: PL(),
        name: gL()
      })),
      rA = Ge({
        id: gL(),
        filename: gL(),
        size: PL(),
        url: gL(),
        proxy_url: gL(),
        height: PL().optional().nullable(),
        width: PL().optional().nullable()
      }),
      RA = Ge({
        text: gL(),
        icon_url: gL().optional().nullable(),
        proxy_icon_url: gL().optional().nullable()
      }),
      qA = Ge({
        url: gL().optional().nullable(),
        proxy_url: gL().optional().nullable(),
        height: PL().optional().nullable(),
        width: PL().optional().nullable()
      }),
      tA = qA.omit({
        proxy_url: !0
      }),
      gA = Ge({
        name: gL().optional().nullable(),
        url: gL().optional().nullable()
      }),
      PA = Ge({
        name: gL().optional().nullable(),
        url: gL().optional().nullable(),
        icon_url: gL().optional().nullable(),
        proxy_icon_url: gL().optional().nullable()
      }),
      bA = Ge({
        name: gL(),
        value: gL(),
        inline: oL()
      }),
      kA = Ge({
        title: gL().optional().nullable(),
        type: gL().optional().nullable(),
        description: gL().optional().nullable(),
        url: gL().optional().nullable(),
        timestamp: gL().optional().nullable(),
        color: PL().optional().nullable(),
        footer: RA.optional().nullable(),
        image: qA.optional().nullable(),
        thumbnail: qA.optional().nullable(),
        video: tA.optional().nullable(),
        provider: gA.optional().nullable(),
        author: PA.optional().nullable(),
        fields: fe(bA).optional().nullable()
      }),
      oA = Ge({
        count: PL(),
        me: oL(),
        emoji: OA
      }),
      IX = Ge({
        type: PL(),
        party_id: gL().optional().nullable()
      }),
      LX = Ge({
        id: gL(),
        cover_image: gL().optional().nullable(),
        description: gL(),
        icon: gL().optional().nullable(),
        name: gL()
      }),
      eX = Ge({
        message_id: gL().optional().nullable(),
        channel_id: gL().optional().nullable(),
        guild_id: gL().optional().nullable()
      }),
      AX = Ge({
        id: gL(),
        channel_id: gL(),
        guild_id: gL().optional().nullable(),
        author: lA.optional().nullable(),
        member: nA.optional().nullable(),
        content: gL(),
        timestamp: gL(),
        edited_timestamp: gL().optional().nullable(),
        tts: oL(),
        mention_everyone: oL(),
        mentions: fe(lA),
        mention_roles: fe(gL()),
        mention_channels: fe(YA),
        attachments: fe(rA),
        embeds: fe(kA),
        reactions: fe(oA).optional().nullable(),
        nonce: ye([gL(), PL()]).optional().nullable(),
        pinned: oL(),
        webhook_id: gL().optional().nullable(),
        type: PL(),
        activity: IX.optional().nullable(),
        application: LX.optional().nullable(),
        message_reference: eX.optional().nullable(),
        flags: PL().optional().nullable(),
        stickers: fe(ae()).optional().nullable(),
        referenced_message: ae().optional().nullable()
      }),
      XX = Ge({
        id: gL(),
        name: gL()
      }),
      aX = Ge({
        type: IA({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: PL(),
        name: gL()
      }),
      KX = Ge({
        type: IA({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: oL(),
        threshold: PL(),
        shortcut: fe(aX),
        delay: PL()
      }),
      SX = Ge({
        device_id: gL(),
        volume: PL(),
        available_devices: fe(XX)
      }),
      fX = (Ge({
        type: IA({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: gL(),
        vendor: Ge({
          name: gL(),
          url: gL()
        }),
        model: Ge({
          name: gL(),
          url: gL()
        }),
        related: fe(gL()),
        echo_cancellation: oL().optional().nullable(),
        noise_suppression: oL().optional().nullable(),
        automatic_gain_control: oL().optional().nullable(),
        hardware_mute: oL().optional().nullable()
      }), Ge({
        id: gL(),
        name: gL(),
        type: IA({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Ge({
          amount: PL(),
          currency: gL()
        }),
        application_id: gL(),
        flags: PL(),
        release_date: gL().nullable()
      })),
      GX = Ge({
        id: gL(),
        sku_id: gL(),
        application_id: gL(),
        user_id: gL(),
        gift_code_flags: PL(),
        type: IA({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: gL().optional().nullable(),
        branches: fe(gL()).optional().nullable(),
        starts_at: gL().optional().nullable(),
        ends_at: gL().optional().nullable(),
        parent_id: gL().optional().nullable(),
        consumed: oL().optional().nullable(),
        deleted: oL().optional().nullable(),
        gift_code_batch_id: gL().optional().nullable()
      }),
      uX = (IA({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), IA({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      yX = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      TX = (IA(yX), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      HX = (IA(TX), "ERROR");
    var vX;
    ! function(II) {
      II.READY = "READY", II.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", II.SPEAKING_START = "SPEAKING_START", II.SPEAKING_STOP = "SPEAKING_STOP", II.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", II.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", II.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", II.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", II.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", II.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", II.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", II.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", II.ACTIVITY_JOIN = "ACTIVITY_JOIN", II.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(vX || (vX = {}));
    const cX = WA.extend({
        evt: Ce(vX),
        nonce: gL().nullable(),
        cmd: ze(UA),
        data: Ge({}).passthrough()
      }),
      JX = WA.extend({
        evt: ze(HX),
        data: Ge({
          code: PL(),
          message: gL().optional()
        }).passthrough(),
        cmd: Ce(sA),
        nonce: gL().nullable()
      }),
      BX = cX.extend({
        evt: gL()
      }),
      hX = ye([cX, BX, JX]);
    const pX = {
      [vX.READY]: {
        payload: cX.extend({
          evt: ze(vX.READY),
          data: Ge({
            v: PL(),
            config: Ge({
              cdn_host: gL().optional(),
              api_endpoint: gL(),
              environment: gL()
            }),
            user: Ge({
              id: gL(),
              username: gL(),
              discriminator: gL(),
              avatar: gL().optional()
            }).optional()
          })
        })
      },
      [vX.VOICE_STATE_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.VOICE_STATE_UPDATE),
          data: NA
        }),
        subscribeArgs: Ge({
          channel_id: gL()
        })
      },
      [vX.SPEAKING_START]: {
        payload: cX.extend({
          evt: ze(vX.SPEAKING_START),
          data: Ge({
            lobby_id: gL().optional(),
            channel_id: gL().optional(),
            user_id: gL()
          })
        }),
        subscribeArgs: Ge({
          lobby_id: gL().nullable().optional(),
          channel_id: gL().nullable().optional()
        })
      },
      [vX.SPEAKING_STOP]: {
        payload: cX.extend({
          evt: ze(vX.SPEAKING_STOP),
          data: Ge({
            lobby_id: gL().optional(),
            channel_id: gL().optional(),
            user_id: gL()
          })
        }),
        subscribeArgs: Ge({
          lobby_id: gL().nullable().optional(),
          channel_id: gL().nullable().optional()
        })
      },
      [vX.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Ge({
            layout_mode: IA(TX)
          })
        })
      },
      [vX.ORIENTATION_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.ORIENTATION_UPDATE),
          data: Ge({
            screen_orientation: IA(yX),
            orientation: Ce(be)
          })
        })
      },
      [vX.CURRENT_USER_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.CURRENT_USER_UPDATE),
          data: lA
        })
      },
      [vX.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.CURRENT_GUILD_MEMBER_UPDATE),
          data: DA
        }),
        subscribeArgs: Ge({
          guild_id: gL()
        })
      },
      [vX.ENTITLEMENT_CREATE]: {
        payload: cX.extend({
          evt: ze(vX.ENTITLEMENT_CREATE),
          data: Ge({
            entitlement: GX
          })
        })
      },
      [vX.THERMAL_STATE_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.THERMAL_STATE_UPDATE),
          data: Ge({
            thermal_state: uX
          })
        })
      },
      [vX.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Ge({
            participants: KA.shape.participants
          })
        })
      },
      [vX.RELATIONSHIP_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.RELATIONSHIP_UPDATE),
          data: FA
        })
      },
      [vX.ACTIVITY_JOIN]: {
        payload: cX.extend({
          evt: ze(vX.ACTIVITY_JOIN),
          data: Ge({
            applicationId: gL(),
            secret: gL()
          })
        })
      },
      [vX.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: cX.extend({
          evt: ze(vX.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Ge({
            quest_id: gL(),
            is_enrolled: oL(),
            enrolled_at: gL().date()
          })
        })
      }
    };
    const zX = Ge({}).nullable(),
      dX = Ge({
        code: gL()
      }),
      CX = Ge({
        guilds: fe(Ge({
          id: gL(),
          name: gL()
        }))
      }),
      wX = Ge({
        id: gL(),
        name: gL(),
        icon_url: gL().optional(),
        members: fe(nA)
      }),
      mX = Ge({
        id: gL(),
        type: IA(iA),
        guild_id: gL().optional().nullable(),
        name: gL().optional().nullable(),
        topic: gL().optional().nullable(),
        bitrate: PL().optional().nullable(),
        user_limit: PL().optional().nullable(),
        position: PL().optional().nullable(),
        voice_states: fe(NA),
        messages: fe(AX)
      }),
      UX = Ge({
        channels: fe(VA)
      }),
      sX = (mX.nullable(), mX.nullable()),
      WX = mX.nullable(),
      FX = (Ge({
        input: SX,
        output: SX,
        mode: KX,
        automatic_gain_control: oL(),
        echo_cancellation: oL(),
        noise_suppression: oL(),
        qos: oL(),
        silence_warning: oL(),
        deaf: oL(),
        mute: oL()
      }), Ge({
        evt: gL()
      })),
      lX = Ge({
        shortcut: aX
      }),
      nX = jA,
      DX = Ge({
        skus: fe(fX)
      }),
      OX = Ge({
        entitlements: fe(GX)
      }),
      MX = fe(GX).nullable(),
      NX = Ge({
        use_interactive_pip: oL()
      }),
      ZX = Ge({
        locale: gL()
      }),
      jX = Ge({
        enabled: oL()
      }),
      QX = Ge({
        permissions: kL().or(gL())
      }),
      iX = LA(Ge({
        opened: oL().or(Ae())
      }).default({
        opened: null
      })),
      VX = Ge({
        iosKeyboardResizesView: Ue(oL())
      }),
      EX = WA.extend({
        cmd: Ce(sA),
        evt: Ae()
      });

    function xX(II) {
      let {
        cmd: LI,
        data: eI
      } = II;
      switch (LI) {
        case sA.AUTHORIZE:
          return dX.parse(eI);
        case sA.CAPTURE_SHORTCUT:
          return lX.parse(eI);
        case sA.ENCOURAGE_HW_ACCELERATION:
          return jX.parse(eI);
        case sA.GET_CHANNEL:
          return mX.parse(eI);
        case sA.GET_CHANNELS:
          return UX.parse(eI);
        case sA.GET_CHANNEL_PERMISSIONS:
          return QX.parse(eI);
        case sA.GET_GUILD:
          return wX.parse(eI);
        case sA.GET_GUILDS:
          return CX.parse(eI);
        case sA.GET_PLATFORM_BEHAVIORS:
          return VX.parse(eI);
        case sA.GET_CHANNEL:
          return mX.parse(eI);
        case sA.SELECT_TEXT_CHANNEL:
          return WX.parse(eI);
        case sA.SELECT_VOICE_CHANNEL:
          return sX.parse(eI);
        case sA.SET_ACTIVITY:
          return nX.parse(eI);
        case sA.GET_SKUS_EMBEDDED:
          return DX.parse(eI);
        case sA.GET_ENTITLEMENTS_EMBEDDED:
          return OX.parse(eI);
        case sA.SET_CONFIG:
          return NX.parse(eI);
        case sA.START_PURCHASE:
          return MX.parse(eI);
        case sA.SUBSCRIBE:
        case sA.UNSUBSCRIBE:
          return FX.parse(eI);
        case sA.USER_SETTINGS_GET_LOCALE:
          return ZX.parse(eI);
        case sA.OPEN_EXTERNAL_LINK:
          return iX.parse(eI);
        case sA.SET_ORIENTATION_LOCK_STATE:
        case sA.SET_CERTIFIED_DEVICES:
        case sA.SEND_ANALYTICS_EVENT:
        case sA.OPEN_INVITE_DIALOG:
        case sA.CAPTURE_LOG:
        case sA.GET_SKUS:
        case sA.GET_ENTITLEMENTS:
          return zX.parse(eI);
        case sA.AUTHENTICATE:
        case sA.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case sA.GET_QUEST:
        case sA.GET_QUEST_ENROLLMENT_STATUS:
        case sA.GET_RELATIONSHIPS:
        case sA.GET_USER:
        case sA.INITIATE_IMAGE_UPLOAD:
        case sA.INVITE_USER_EMBEDDED:
        case sA.OPEN_SHARE_MOMENT_DIALOG:
        case sA.QUEST_START_TIMER:
        case sA.REQUEST_PROXY_TICKET_REFRESH:
        case sA.SHARE_INTERACTION:
        case sA.SHARE_LINK:
          const {
            response: II
          } = mA[LI];
          return II.parse(eI);
        default:
          ! function(II, LI) {
            throw LI
          }(0, new Error(`Unrecognized command ${LI}`))
      }
    }
    Ge({
      frame_id: gL(),
      platform: Ce(ke).optional().nullable()
    }), Ge({
      v: ze(1),
      encoding: ze("json").optional(),
      client_id: gL(),
      frame_id: gL()
    });
    const YX = Ge({
        code: PL(),
        message: gL().optional()
      }),
      rX = Ge({
        evt: gL().nullable(),
        nonce: gL().nullable(),
        data: ae().nullable(),
        cmd: gL()
      }).passthrough();

    function RX(II) {
      const LI = rX.parse(II);
      return null != LI.evt ? LI.evt === HX ? JX.parse(LI) : function(II) {
        const LI = II.evt;
        if (!(LI in vX)) throw new Error(`Unrecognized event type ${II.evt}`);
        return pX[LI].payload.parse(II)
      }(hX.parse(LI)) : function(II) {
        return Object.assign(Object.assign({}, II), {
          data: xX(II)
        })
      }(EX.passthrough().parse(LI))
    }

    function qX(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const XI = WA.extend({
        cmd: ze(LI),
        data: eI
      });
      return async eI => {
        const aI = await II({
          cmd: LI,
          args: eI,
          transfer: AI(eI)
        });
        return XI.parse(aI).data
      }
    }

    function tX(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const eI = mA[II].response,
        AI = WA.extend({
          cmd: ze(II),
          data: eI
        });
      return eI => async XI => {
        const aI = await eI({
          cmd: II,
          args: XI,
          transfer: LI(XI)
        });
        return AI.parse(aI).data
      }
    }
    const gX = II => qX(II, sA.AUTHORIZE, dX),
      PX = II => qX(II, sA.CAPTURE_LOG, zX),
      bX = II => qX(II, sA.ENCOURAGE_HW_ACCELERATION, jX),
      kX = II => qX(II, sA.GET_CHANNEL, mX),
      oX = II => qX(II, sA.GET_ENTITLEMENTS_EMBEDDED, OX),
      Ia = II => qX(II, sA.GET_SKUS_EMBEDDED, DX),
      La = II => qX(II, sA.GET_CHANNEL_PERMISSIONS, QX),
      ea = II => qX(II, sA.GET_PLATFORM_BEHAVIORS, VX),
      Aa = II => qX(II, sA.OPEN_EXTERNAL_LINK, iX),
      Xa = II => qX(II, sA.OPEN_INVITE_DIALOG, zX);
    jA.Xv({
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
      type: jA.shape.type.optional(),
      instance: jA.shape.instance.optional()
    }).nullable();
    const aa = II => qX(II, sA.SET_ACTIVITY, nX),
      Ka = II => qX(II, sA.SET_CONFIG, NX);
    const Sa = II => ({
        lock_state: II.lock_state,
        picture_in_picture_lock_state: II.picture_in_picture_lock_state
      }),
      fa = II => function(II) {
        let {
          sendCommand: LI,
          cmd: eI,
          response: AI,
          fallbackTransform: XI,
          transferTransform: aI = () => {}
        } = II;
        const KI = WA.extend({
          cmd: ze(eI),
          data: AI
        });
        return async II => {
          try {
            const AI = await LI({
              cmd: eI,
              args: II,
              transfer: aI(II)
            });
            return KI.parse(AI).data
          } catch (AI) {
            if (AI.code === Pe.INVALID_PAYLOAD) {
              const AI = XI(II),
                SI = await LI({
                  cmd: eI,
                  args: AI,
                  transfer: aI(AI)
                });
              return KI.parse(SI).data
            }
            throw AI
          }
        }
      }({
        sendCommand: II,
        cmd: sA.SET_ORIENTATION_LOCK_STATE,
        response: zX,
        fallbackTransform: Sa
      }),
      Ga = II => qX(II, sA.START_PURCHASE, MX),
      ua = II => qX(II, sA.USER_SETTINGS_GET_LOCALE, ZX),
      ya = tX(dA.AUTHENTICATE),
      Ta = tX(dA.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Ha = tX(dA.GET_QUEST),
      va = tX(dA.GET_QUEST_ENROLLMENT_STATUS),
      ca = tX(dA.GET_RELATIONSHIPS),
      Ja = tX(dA.GET_USER),
      Ba = tX(dA.INITIATE_IMAGE_UPLOAD),
      ha = tX(dA.INVITE_USER_EMBEDDED),
      pa = tX(dA.OPEN_SHARE_MOMENT_DIALOG),
      za = tX(dA.QUEST_START_TIMER),
      da = tX(dA.REQUEST_PROXY_TICKET_REFRESH),
      Ca = tX(dA.SHARE_INTERACTION),
      wa = tX(dA.SHARE_LINK);
    class ma extends Error {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(LI), this.code = II, this.message = LI, this.name = "Discord SDK Error"
      }
    }
    const Ua = ["log", "warn", "debug", "info", "error"];
    var sa = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let Wa;
    const Fa = new Uint8Array(16);
    const la = [];
    for (let hK = 0; hK < 256; ++hK) la.push((hK + 256).toString(16).slice(1));

    function na(II, LI, eI) {
      if (sa.randomUUID && !LI && !II) return sa.randomUUID();
      const AI = (II = II || {}).random ?? II.rng?.() ?? function() {
        if (!Wa) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          Wa = crypto.getRandomValues.bind(crypto)
        }
        return Wa(Fa)
      }();
      if (AI.length < 16) throw new Error("Random bytes length must be >= 16");
      return AI[6] = 15 & AI[6] | 64, AI[8] = 63 & AI[8] | 128,
        function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (la[II[LI + 0]] + la[II[LI + 1]] + la[II[LI + 2]] + la[II[LI + 3]] + "-" + la[II[LI + 4]] + la[II[LI + 5]] + "-" + la[II[LI + 6]] + la[II[LI + 7]] + "-" + la[II[LI + 8]] + la[II[LI + 9]] + "-" + la[II[LI + 10]] + la[II[LI + 11]] + la[II[LI + 12]] + la[II[LI + 13]] + la[II[LI + 14]] + la[II[LI + 15]]).toLowerCase()
        }(AI)
    }
    var Da;
    ! function(II) {
      II[II.HANDSHAKE = 0] = "HANDSHAKE", II[II.FRAME = 1] = "FRAME", II[II.CLOSE = 2] = "CLOSE", II[II.HELLO = 3] = "HELLO"
    }(Da || (Da = {}));
    const Oa = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Ma {
      getTransfer(II) {
        var LI;
        switch (II.cmd) {
          case sA.SUBSCRIBE:
          case sA.UNSUBSCRIBE:
            return;
          default:
            return null !== (LI = II.transfer) && void 0 !== LI ? LI : void 0
        }
      }
      constructor(II, LI) {
        var eI;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new yI, this.pendingCommands = new Map, this.sendCommand = II => {
            var LI;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const eI = na();
            null === (LI = this.source) || void 0 === LI || LI.postMessage([Da.FRAME, Object.assign(Object.assign({}, II), {
              nonce: eI
            })], this.sourceOrigin, this.getTransfer(II));
            return new Promise(((II, LI) => {
              this.pendingCommands.set(eI, {
                resolve: II,
                reject: LI
              })
            }))
          }, this.commands = (eI = this.sendCommand, {
            authorize: gX(eI),
            captureLog: PX(eI),
            encourageHardwareAcceleration: bX(eI),
            getChannel: kX(eI),
            getChannelPermissions: La(eI),
            getEntitlements: oX(eI),
            getPlatformBehaviors: ea(eI),
            getSkus: Ia(eI),
            openExternalLink: Aa(eI),
            openInviteDialog: Xa(eI),
            setActivity: aa(eI),
            setConfig: Ka(eI),
            setOrientationLockState: fa(eI),
            startPurchase: Ga(eI),
            userSettingsGetLocale: ua(eI),
            getInstanceConnectedParticipants: Ta(eI),
            authenticate: ya(eI),
            getActivityInstanceConnectedParticipants: Ta(eI),
            getQuest: Ha(eI),
            getQuestEnrollmentStatus: va(eI),
            getRelationships: ca(eI),
            getUser: Ja(eI),
            initiateImageUpload: Ba(eI),
            inviteUserEmbedded: ha(eI),
            openShareMomentDialog: pa(eI),
            questStartTimer: za(eI),
            requestProxyTicketRefresh: da(eI),
            shareInteraction: Ca(eI),
            shareLink: wa(eI)
          }), this.handleMessage = II => {
            if (!Oa.has(II.origin)) return;
            const LI = II.data;
            if (!Array.isArray(LI)) return;
            const [eI, AI] = LI;
            switch (eI) {
              case Da.HELLO:
                return;
              case Da.CLOSE:
                return this.handleClose(AI);
              case Da.HANDSHAKE:
                return this.handleHandshake();
              case Da.FRAME:
                return this.handleFrame(AI);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = II, this.configuration = null !== LI && void 0 !== LI ? LI : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = ke.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const AI = new URLSearchParams(this._getSearch()),
          XI = AI.get("frame_id");
        if (!XI) throw new Error("frame_id query param is not defined");
        this.frameId = XI;
        const aI = AI.get("instance_id");
        if (!aI) throw new Error("instance_id query param is not defined");
        this.instanceId = aI;
        const KI = AI.get("platform");
        if (!KI) throw new Error("platform query param is not defined");
        if (KI !== ke.DESKTOP && KI !== ke.MOBILE) throw new Error(`Invalid query param "platform" of "${KI}". Valid values are "${ke.DESKTOP}" or "${ke.MOBILE}"`);
        this.platform = KI, this.customId = AI.get("custom_id"), this.referrerId = AI.get("referrer_id"), this.guildId = AI.get("guild_id"), this.channelId = AI.get("channel_id"), this.locationId = AI.get("location_id"), this.mobileAppVersion = AI.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var II;
          return [null !== (II = window.parent.opener) && void 0 !== II ? II : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(II, LI) {
        var eI;
        window.removeEventListener("message", this.handleMessage);
        const AI = na();
        null === (eI = this.source) || void 0 === eI || eI.postMessage([Da.CLOSE, {
          code: II,
          message: LI,
          nonce: AI
        }], this.sourceOrigin)
      }
      async subscribe(II, LI) {
        for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI];
        const [aI] = AI, KI = this.eventBus.listenerCount(II), SI = this.eventBus.on(II, LI);
        return Object.values(vX).includes(II) && II !== vX.READY && 0 === KI && await this.sendCommand({
          cmd: sA.SUBSCRIBE,
          args: aI,
          evt: II
        }), SI
      }
      async unsubscribe(II, LI) {
        for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI];
        const [aI] = AI;
        return II !== vX.READY && 1 === this.eventBus.listenerCount(II) && await this.sendCommand({
          cmd: sA.UNSUBSCRIBE,
          evt: II,
          args: aI
        }), this.eventBus.off(II, LI)
      }
      async ready() {
        this.isReady || await new Promise((II => {
          this.eventBus.once(vX.READY, II)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (II) {
          return -1
        }
        return -1
      }
      handshake() {
        var II;
        const LI = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          eI = this.parseMajorMobileVersion();
        (this.platform === ke.DESKTOP || eI >= 250) && (LI.sdk_version = this.sdkVersion), null === (II = this.source) || void 0 === II || II.postMessage([Da.HANDSHAKE, LI], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(vX.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const II = (II, LI) => {
          this.commands.captureLog({
            level: II,
            message: LI
          })
        };
        Ua.forEach((LI => {
          ! function(II, LI, eI) {
            const AI = II[LI],
              XI = II;
            AI && (II[LI] = function() {
              const II = [].slice.call(arguments),
                aI = "" + II.join(" ");
              eI(LI, aI), AI.apply(XI, II)
            })
          }(console, LI, II)
        }))
      }
      handleClose(II) {
        YX.parse(II)
      }
      handleHandshake() {}
      handleFrame(II) {
        var LI, eI;
        let AI;
        try {
          AI = RX(II)
        } catch (XI) {
          return console.error("Failed to parse", II), void console.error(XI)
        }
        if ("DISPATCH" === AI.cmd) this.eventBus.emit(AI.evt, AI.data);
        else {
          if (AI.evt === HX) {
            if (null != AI.nonce) return null === (LI = this.pendingCommands.get(AI.nonce)) || void 0 === LI || LI.reject(AI.data), void this.pendingCommands.delete(AI.nonce);
            this.eventBus.emit("error", new ma(AI.data.code, AI.data.message))
          }
          if (null == AI.nonce) return void console.error("Missing nonce", II);
          null === (eI = this.pendingCommands.get(AI.nonce)) || void 0 === eI || eI.resolve(AI), this.pendingCommands.delete(AI.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Na, Za = 1e9,
      ja = !0,
      Qa = "[DecimalError] ",
      ia = Qa + "Invalid argument: ",
      Va = Qa + "Exponent out of range: ",
      Ea = Math.floor,
      xa = Math.pow,
      Ya = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      ra = 1e7,
      Ra = 9007199254740991,
      qa = Ea(1286742750677284.5),
      ta = {};

    function ga(II, LI) {
      var eI, AI, XI, aI, KI, SI, fI, GI, uI = II.constructor,
        yI = uI.precision;
      if (!II.s || !LI.s) return LI.s || (LI = new uI(II)), ja ? aK(LI, yI) : LI;
      if (fI = II.d, GI = LI.d, KI = II.e, XI = LI.e, fI = fI.slice(), aI = KI - XI) {
        for (aI < 0 ? (AI = fI, aI = -aI, SI = GI.length) : (AI = GI, XI = KI, SI = fI.length), aI > (SI = (KI = Math.ceil(yI / 7)) > SI ? KI + 1 : SI + 1) && (aI = SI, AI.length = 1), AI.reverse(); aI--;) AI.push(0);
        AI.reverse()
      }
      for ((SI = fI.length) - (aI = GI.length) < 0 && (aI = SI, AI = GI, GI = fI, fI = AI), eI = 0; aI;) eI = (fI[--aI] = fI[aI] + GI[aI] + eI) / ra | 0, fI[aI] %= ra;
      for (eI && (fI.unshift(eI), ++XI), SI = fI.length; 0 == fI[--SI];) fI.pop();
      return LI.d = fI, LI.e = XI, ja ? aK(LI, yI) : LI
    }

    function Pa(II, LI, eI) {
      if (II !== ~~II || II < LI || II > eI) throw Error(ia + II)
    }

    function ba(II) {
      var LI, eI, AI, XI = II.length - 1,
        aI = "",
        KI = II[0];
      if (XI > 0) {
        for (aI += KI, LI = 1; LI < XI; LI++)(eI = 7 - (AI = II[LI] + "").length) && (aI += eK(eI)), aI += AI;
        (eI = 7 - (AI = (KI = II[LI]) + "").length) && (aI += eK(eI))
      } else if (0 === KI) return "0";
      for (; KI % 10 === 0;) KI /= 10;
      return aI + KI
    }
    ta.absoluteValue = ta.abs = function() {
      var II = new this.constructor(this);
      return II.s && (II.s = 1), II
    }, ta.comparedTo = ta.cmp = function(II) {
      var LI, eI, AI, XI, aI = this;
      if (II = new aI.constructor(II), aI.s !== II.s) return aI.s || -II.s;
      if (aI.e !== II.e) return aI.e > II.e ^ aI.s < 0 ? 1 : -1;
      for (LI = 0, eI = (AI = aI.d.length) < (XI = II.d.length) ? AI : XI; LI < eI; ++LI)
        if (aI.d[LI] !== II.d[LI]) return aI.d[LI] > II.d[LI] ^ aI.s < 0 ? 1 : -1;
      return AI === XI ? 0 : AI > XI ^ aI.s < 0 ? 1 : -1
    }, ta.decimalPlaces = ta.dp = function() {
      var II = this,
        LI = II.d.length - 1,
        eI = 7 * (LI - II.e);
      if (LI = II.d[LI])
        for (; LI % 10 == 0; LI /= 10) eI--;
      return eI < 0 ? 0 : eI
    }, ta.dividedBy = ta.div = function(II) {
      return ka(this, new this.constructor(II))
    }, ta.dividedToIntegerBy = ta.idiv = function(II) {
      var LI = this.constructor;
      return aK(ka(this, new LI(II), 0, 1), LI.precision)
    }, ta.equals = ta.eq = function(II) {
      return !this.cmp(II)
    }, ta.exponent = function() {
      return IK(this)
    }, ta.greaterThan = ta.gt = function(II) {
      return this.cmp(II) > 0
    }, ta.greaterThanOrEqualTo = ta.gte = function(II) {
      return this.cmp(II) >= 0
    }, ta.isInteger = ta.isint = function() {
      return this.e > this.d.length - 2
    }, ta.isNegative = ta.isneg = function() {
      return this.s < 0
    }, ta.isPositive = ta.ispos = function() {
      return this.s > 0
    }, ta.isZero = function() {
      return 0 === this.s
    }, ta.lessThan = ta.lt = function(II) {
      return this.cmp(II) < 0
    }, ta.lessThanOrEqualTo = ta.lte = function(II) {
      return this.cmp(II) < 1
    }, ta.logarithm = ta.log = function(II) {
      var LI, eI = this,
        AI = eI.constructor,
        XI = AI.precision,
        aI = XI + 5;
      if (void 0 === II) II = new AI(10);
      else if ((II = new AI(II)).s < 1 || II.eq(Na)) throw Error(Qa + "NaN");
      if (eI.s < 1) throw Error(Qa + (eI.s ? "NaN" : "-Infinity"));
      return eI.eq(Na) ? new AI(0) : (ja = !1, LI = ka(AK(eI, aI), AK(II, aI), aI), ja = !0, aK(LI, XI))
    }, ta.minus = ta.sub = function(II) {
      var LI = this;
      return II = new LI.constructor(II), LI.s == II.s ? KK(LI, II) : ga(LI, (II.s = -II.s, II))
    }, ta.modulo = ta.mod = function(II) {
      var LI, eI = this,
        AI = eI.constructor,
        XI = AI.precision;
      if (!(II = new AI(II)).s) throw Error(Qa + "NaN");
      return eI.s ? (ja = !1, LI = ka(eI, II, 0, 1).times(II), ja = !0, eI.minus(LI)) : aK(new AI(eI), XI)
    }, ta.naturalExponential = ta.exp = function() {
      return oa(this)
    }, ta.naturalLogarithm = ta.ln = function() {
      return AK(this)
    }, ta.negated = ta.neg = function() {
      var II = new this.constructor(this);
      return II.s = -II.s || 0, II
    }, ta.plus = ta.add = function(II) {
      var LI = this;
      return II = new LI.constructor(II), LI.s == II.s ? ga(LI, II) : KK(LI, (II.s = -II.s, II))
    }, ta.precision = ta.sd = function(II) {
      var LI, eI, AI, XI = this;
      if (void 0 !== II && II !== !!II && 1 !== II && 0 !== II) throw Error(ia + II);
      if (LI = IK(XI) + 1, eI = 7 * (AI = XI.d.length - 1) + 1, AI = XI.d[AI]) {
        for (; AI % 10 == 0; AI /= 10) eI--;
        for (AI = XI.d[0]; AI >= 10; AI /= 10) eI++
      }
      return II && LI > eI ? LI : eI
    }, ta.squareRoot = ta.sqrt = function() {
      var II, LI, eI, AI, XI, aI, KI, SI = this,
        fI = SI.constructor;
      if (SI.s < 1) {
        if (!SI.s) return new fI(0);
        throw Error(Qa + "NaN")
      }
      for (II = IK(SI), ja = !1, 0 == (XI = Math.sqrt(+SI)) || XI == 1 / 0 ? (((LI = ba(SI.d)).length + II) % 2 == 0 && (LI += "0"), XI = Math.sqrt(LI), II = Ea((II + 1) / 2) - (II < 0 || II % 2), AI = new fI(LI = XI == 1 / 0 ? "5e" + II : (LI = XI.toExponential()).slice(0, LI.indexOf("e") + 1) + II)) : AI = new fI(XI.toString()), XI = KI = (eI = fI.precision) + 3;;)
        if (AI = (aI = AI).plus(ka(SI, aI, KI + 2)).times(.5), ba(aI.d).slice(0, KI) === (LI = ba(AI.d)).slice(0, KI)) {
          if (LI = LI.slice(KI - 3, KI + 1), XI == KI && "4999" == LI) {
            if (aK(aI, eI + 1, 0), aI.times(aI).eq(SI)) {
              AI = aI;
              break
            }
          } else if ("9999" != LI) break;
          KI += 4
        } return ja = !0, aK(AI, eI)
    }, ta.times = ta.mul = function(II) {
      var LI, eI, AI, XI, aI, KI, SI, fI, GI, uI = this,
        yI = uI.constructor,
        TI = uI.d,
        HI = (II = new yI(II)).d;
      if (!uI.s || !II.s) return new yI(0);
      for (II.s *= uI.s, eI = uI.e + II.e, (fI = TI.length) < (GI = HI.length) && (aI = TI, TI = HI, HI = aI, KI = fI, fI = GI, GI = KI), aI = [], AI = KI = fI + GI; AI--;) aI.push(0);
      for (AI = GI; --AI >= 0;) {
        for (LI = 0, XI = fI + AI; XI > AI;) SI = aI[XI] + HI[AI] * TI[XI - AI - 1] + LI, aI[XI--] = SI % ra | 0, LI = SI / ra | 0;
        aI[XI] = (aI[XI] + LI) % ra | 0
      }
      for (; !aI[--KI];) aI.pop();
      return LI ? ++eI : aI.shift(), II.d = aI, II.e = eI, ja ? aK(II, yI.precision) : II
    }, ta.toDecimalPlaces = ta.todp = function(II, LI) {
      var eI = this,
        AI = eI.constructor;
      return eI = new AI(eI), void 0 === II ? eI : (Pa(II, 0, Za), void 0 === LI ? LI = AI.rounding : Pa(LI, 0, 8), aK(eI, II + IK(eI) + 1, LI))
    }, ta.toExponential = function(II, LI) {
      var eI, AI = this,
        XI = AI.constructor;
      return void 0 === II ? eI = SK(AI, !0) : (Pa(II, 0, Za), void 0 === LI ? LI = XI.rounding : Pa(LI, 0, 8), eI = SK(AI = aK(new XI(AI), II + 1, LI), !0, II + 1)), eI
    }, ta.toFixed = function(II, LI) {
      var eI, AI, XI = this,
        aI = XI.constructor;
      return void 0 === II ? SK(XI) : (Pa(II, 0, Za), void 0 === LI ? LI = aI.rounding : Pa(LI, 0, 8), eI = SK((AI = aK(new aI(XI), II + IK(XI) + 1, LI)).abs(), !1, II + IK(AI) + 1), XI.isneg() && !XI.isZero() ? "-" + eI : eI)
    }, ta.toInteger = ta.toint = function() {
      var II = this,
        LI = II.constructor;
      return aK(new LI(II), IK(II) + 1, LI.rounding)
    }, ta.toNumber = function() {
      return +this
    }, ta.toPower = ta.pow = function(II) {
      var LI, eI, AI, XI, aI, KI, SI = this,
        fI = SI.constructor,
        GI = +(II = new fI(II));
      if (!II.s) return new fI(Na);
      if (!(SI = new fI(SI)).s) {
        if (II.s < 1) throw Error(Qa + "Infinity");
        return SI
      }
      if (SI.eq(Na)) return SI;
      if (AI = fI.precision, II.eq(Na)) return aK(SI, AI);
      if (KI = (LI = II.e) >= (eI = II.d.length - 1), aI = SI.s, KI) {
        if ((eI = GI < 0 ? -GI : GI) <= Ra) {
          for (XI = new fI(Na), LI = Math.ceil(AI / 7 + 4), ja = !1; eI % 2 && fK((XI = XI.times(SI)).d, LI), 0 !== (eI = Ea(eI / 2));) fK((SI = SI.times(SI)).d, LI);
          return ja = !0, II.s < 0 ? new fI(Na).div(XI) : aK(XI, AI)
        }
      } else if (aI < 0) throw Error(Qa + "NaN");
      return aI = aI < 0 && 1 & II.d[Math.max(LI, eI)] ? -1 : 1, SI.s = 1, ja = !1, XI = II.times(AK(SI, AI + 12)), ja = !0, (XI = oa(XI)).s = aI, XI
    }, ta.toPrecision = function(II, LI) {
      var eI, AI, XI = this,
        aI = XI.constructor;
      return void 0 === II ? AI = SK(XI, (eI = IK(XI)) <= aI.toExpNeg || eI >= aI.toExpPos) : (Pa(II, 1, Za), void 0 === LI ? LI = aI.rounding : Pa(LI, 0, 8), AI = SK(XI = aK(new aI(XI), II, LI), II <= (eI = IK(XI)) || eI <= aI.toExpNeg, II)), AI
    }, ta.toSignificantDigits = ta.tosd = function(II, LI) {
      var eI = this.constructor;
      return void 0 === II ? (II = eI.precision, LI = eI.rounding) : (Pa(II, 1, Za), void 0 === LI ? LI = eI.rounding : Pa(LI, 0, 8)), aK(new eI(this), II, LI)
    }, ta.toString = ta.valueOf = ta.val = ta.toJSON = ta[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var II = this,
        LI = IK(II),
        eI = II.constructor;
      return SK(II, LI <= eI.toExpNeg || LI >= eI.toExpPos)
    };
    var ka = function() {
      function II(II, LI) {
        var eI, AI = 0,
          XI = II.length;
        for (II = II.slice(); XI--;) eI = II[XI] * LI + AI, II[XI] = eI % ra | 0, AI = eI / ra | 0;
        return AI && II.unshift(AI), II
      }

      function LI(II, LI, eI, AI) {
        var XI, aI;
        if (eI != AI) aI = eI > AI ? 1 : -1;
        else
          for (XI = aI = 0; XI < eI; XI++)
            if (II[XI] != LI[XI]) {
              aI = II[XI] > LI[XI] ? 1 : -1;
              break
            } return aI
      }

      function eI(II, LI, eI) {
        for (var AI = 0; eI--;) II[eI] -= AI, AI = II[eI] < LI[eI] ? 1 : 0, II[eI] = AI * ra + II[eI] - LI[eI];
        for (; !II[0] && II.length > 1;) II.shift()
      }
      return function(AI, XI, aI, KI) {
        var SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI, hI, pI, zI, dI, CI, wI, mI, UI = AI.constructor,
          sI = AI.s == XI.s ? 1 : -1,
          WI = AI.d,
          FI = XI.d;
        if (!AI.s) return new UI(AI);
        if (!XI.s) throw Error(Qa + "Division by zero");
        for (fI = AI.e - XI.e, wI = FI.length, dI = WI.length, vI = (HI = new UI(sI)).d = [], GI = 0; FI[GI] == (WI[GI] || 0);) ++GI;
        if (FI[GI] > (WI[GI] || 0) && --fI, (hI = null == aI ? aI = UI.precision : KI ? aI + (IK(AI) - IK(XI)) + 1 : aI) < 0) return new UI(0);
        if (hI = hI / 7 + 2 | 0, GI = 0, 1 == wI)
          for (uI = 0, FI = FI[0], hI++;
            (GI < dI || uI) && hI--; GI++) pI = uI * ra + (WI[GI] || 0), vI[GI] = pI / FI | 0, uI = pI % FI | 0;
        else {
          for ((uI = ra / (FI[0] + 1) | 0) > 1 && (FI = II(FI, uI), WI = II(WI, uI), wI = FI.length, dI = WI.length), zI = wI, JI = (cI = WI.slice(0, wI)).length; JI < wI;) cI[JI++] = 0;
          (mI = FI.slice()).unshift(0), CI = FI[0], FI[1] >= ra / 2 && ++CI;
          do {
            uI = 0, (SI = LI(FI, cI, wI, JI)) < 0 ? (BI = cI[0], wI != JI && (BI = BI * ra + (cI[1] || 0)), (uI = BI / CI | 0) > 1 ? (uI >= ra && (uI = ra - 1), 1 == (SI = LI(yI = II(FI, uI), cI, TI = yI.length, JI = cI.length)) && (uI--, eI(yI, wI < TI ? mI : FI, TI))) : (0 == uI && (SI = uI = 1), yI = FI.slice()), (TI = yI.length) < JI && yI.unshift(0), eI(cI, yI, JI), -1 == SI && (SI = LI(FI, cI, wI, JI = cI.length)) < 1 && (uI++, eI(cI, wI < JI ? mI : FI, JI)), JI = cI.length) : 0 === SI && (uI++, cI = [0]), vI[GI++] = uI, SI && cI[0] ? cI[JI++] = WI[zI] || 0 : (cI = [WI[zI]], JI = 1)
          } while ((zI++ < dI || void 0 !== cI[0]) && hI--)
        }
        return vI[0] || vI.shift(), HI.e = fI, aK(HI, KI ? aI + IK(HI) + 1 : aI)
      }
    }();

    function oa(II, LI) {
      var eI, AI, XI, aI, KI, SI = 0,
        fI = 0,
        GI = II.constructor,
        uI = GI.precision;
      if (IK(II) > 16) throw Error(Va + IK(II));
      if (!II.s) return new GI(Na);
      for (null == LI ? (ja = !1, KI = uI) : KI = LI, aI = new GI(.03125); II.abs().gte(.1);) II = II.times(aI), fI += 5;
      for (KI += Math.log(xa(2, fI)) / Math.LN10 * 2 + 5 | 0, eI = AI = XI = new GI(Na), GI.precision = KI;;) {
        if (AI = aK(AI.times(II), KI), eI = eI.times(++SI), ba((aI = XI.plus(ka(AI, eI, KI))).d).slice(0, KI) === ba(XI.d).slice(0, KI)) {
          for (; fI--;) XI = aK(XI.times(XI), KI);
          return GI.precision = uI, null == LI ? (ja = !0, aK(XI, uI)) : XI
        }
        XI = aI
      }
    }

    function IK(II) {
      for (var LI = 7 * II.e, eI = II.d[0]; eI >= 10; eI /= 10) LI++;
      return LI
    }

    function LK(II, LI, eI) {
      if (LI > II.LN10.sd()) throw ja = !0, eI && (II.precision = eI), Error(Qa + "LN10 precision limit exceeded");
      return aK(new II(II.LN10), LI)
    }

    function eK(II) {
      for (var LI = ""; II--;) LI += "0";
      return LI
    }

    function AK(II, LI) {
      var eI, AI, XI, aI, KI, SI, fI, GI, uI, yI = 1,
        TI = II,
        HI = TI.d,
        vI = TI.constructor,
        cI = vI.precision;
      if (TI.s < 1) throw Error(Qa + (TI.s ? "NaN" : "-Infinity"));
      if (TI.eq(Na)) return new vI(0);
      if (null == LI ? (ja = !1, GI = cI) : GI = LI, TI.eq(10)) return null == LI && (ja = !0), LK(vI, GI);
      if (GI += 10, vI.precision = GI, AI = (eI = ba(HI)).charAt(0), aI = IK(TI), !(Math.abs(aI) < 15e14)) return fI = LK(vI, GI + 2, cI).times(aI + ""), TI = AK(new vI(AI + "." + eI.slice(1)), GI - 10).plus(fI), vI.precision = cI, null == LI ? (ja = !0, aK(TI, cI)) : TI;
      for (; AI < 7 && 1 != AI || 1 == AI && eI.charAt(1) > 3;) AI = (eI = ba((TI = TI.times(II)).d)).charAt(0), yI++;
      for (aI = IK(TI), AI > 1 ? (TI = new vI("0." + eI), aI++) : TI = new vI(AI + "." + eI.slice(1)), SI = KI = TI = ka(TI.minus(Na), TI.plus(Na), GI), uI = aK(TI.times(TI), GI), XI = 3;;) {
        if (KI = aK(KI.times(uI), GI), ba((fI = SI.plus(ka(KI, new vI(XI), GI))).d).slice(0, GI) === ba(SI.d).slice(0, GI)) return SI = SI.times(2), 0 !== aI && (SI = SI.plus(LK(vI, GI + 2, cI).times(aI + ""))), SI = ka(SI, new vI(yI), GI), vI.precision = cI, null == LI ? (ja = !0, aK(SI, cI)) : SI;
        SI = fI, XI += 2
      }
    }

    function XK(II, LI) {
      var eI, AI, XI;
      for ((eI = LI.indexOf(".")) > -1 && (LI = LI.replace(".", "")), (AI = LI.search(/e/i)) > 0 ? (eI < 0 && (eI = AI), eI += +LI.slice(AI + 1), LI = LI.substring(0, AI)) : eI < 0 && (eI = LI.length), AI = 0; 48 === LI.charCodeAt(AI);) ++AI;
      for (XI = LI.length; 48 === LI.charCodeAt(XI - 1);) --XI;
      if (LI = LI.slice(AI, XI)) {
        if (XI -= AI, eI = eI - AI - 1, II.e = Ea(eI / 7), II.d = [], AI = (eI + 1) % 7, eI < 0 && (AI += 7), AI < XI) {
          for (AI && II.d.push(+LI.slice(0, AI)), XI -= 7; AI < XI;) II.d.push(+LI.slice(AI, AI += 7));
          AI = 7 - (LI = LI.slice(AI)).length
        } else AI -= XI;
        for (; AI--;) LI += "0";
        if (II.d.push(+LI), ja && (II.e > qa || II.e < -qa)) throw Error(Va + eI)
      } else II.s = 0, II.e = 0, II.d = [0];
      return II
    }

    function aK(II, LI, eI) {
      var AI, XI, aI, KI, SI, fI, GI, uI, yI = II.d;
      for (KI = 1, aI = yI[0]; aI >= 10; aI /= 10) KI++;
      if ((AI = LI - KI) < 0) AI += 7, XI = LI, GI = yI[uI = 0];
      else {
        if ((uI = Math.ceil((AI + 1) / 7)) >= (aI = yI.length)) return II;
        for (GI = aI = yI[uI], KI = 1; aI >= 10; aI /= 10) KI++;
        XI = (AI %= 7) - 7 + KI
      }
      if (void 0 !== eI && (SI = GI / (aI = xa(10, KI - XI - 1)) % 10 | 0, fI = LI < 0 || void 0 !== yI[uI + 1] || GI % aI, fI = eI < 4 ? (SI || fI) && (0 == eI || eI == (II.s < 0 ? 3 : 2)) : SI > 5 || 5 == SI && (4 == eI || fI || 6 == eI && (AI > 0 ? XI > 0 ? GI / xa(10, KI - XI) : 0 : yI[uI - 1]) % 10 & 1 || eI == (II.s < 0 ? 8 : 7))), LI < 1 || !yI[0]) return fI ? (aI = IK(II), yI.length = 1, LI = LI - aI - 1, yI[0] = xa(10, (7 - LI % 7) % 7), II.e = Ea(-LI / 7) || 0) : (yI.length = 1, yI[0] = II.e = II.s = 0), II;
      if (0 == AI ? (yI.length = uI, aI = 1, uI--) : (yI.length = uI + 1, aI = xa(10, 7 - AI), yI[uI] = XI > 0 ? (GI / xa(10, KI - XI) % xa(10, XI) | 0) * aI : 0), fI)
        for (;;) {
          if (0 == uI) {
            (yI[0] += aI) == ra && (yI[0] = 1, ++II.e);
            break
          }
          if (yI[uI] += aI, yI[uI] != ra) break;
          yI[uI--] = 0, aI = 1
        }
      for (AI = yI.length; 0 === yI[--AI];) yI.pop();
      if (ja && (II.e > qa || II.e < -qa)) throw Error(Va + IK(II));
      return II
    }

    function KK(II, LI) {
      var eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI = II.constructor,
        HI = TI.precision;
      if (!II.s || !LI.s) return LI.s ? LI.s = -LI.s : LI = new TI(II), ja ? aK(LI, HI) : LI;
      if (fI = II.d, yI = LI.d, AI = LI.e, GI = II.e, fI = fI.slice(), KI = GI - AI) {
        for ((uI = KI < 0) ? (eI = fI, KI = -KI, SI = yI.length) : (eI = yI, AI = GI, SI = fI.length), KI > (XI = Math.max(Math.ceil(HI / 7), SI) + 2) && (KI = XI, eI.length = 1), eI.reverse(), XI = KI; XI--;) eI.push(0);
        eI.reverse()
      } else {
        for ((uI = (XI = fI.length) < (SI = yI.length)) && (SI = XI), XI = 0; XI < SI; XI++)
          if (fI[XI] != yI[XI]) {
            uI = fI[XI] < yI[XI];
            break
          } KI = 0
      }
      for (uI && (eI = fI, fI = yI, yI = eI, LI.s = -LI.s), SI = fI.length, XI = yI.length - SI; XI > 0; --XI) fI[SI++] = 0;
      for (XI = yI.length; XI > KI;) {
        if (fI[--XI] < yI[XI]) {
          for (aI = XI; aI && 0 === fI[--aI];) fI[aI] = ra - 1;
          --fI[aI], fI[XI] += ra
        }
        fI[XI] -= yI[XI]
      }
      for (; 0 === fI[--SI];) fI.pop();
      for (; 0 === fI[0]; fI.shift()) --AI;
      return fI[0] ? (LI.d = fI, LI.e = AI, ja ? aK(LI, HI) : LI) : new TI(0)
    }

    function SK(II, LI, eI) {
      var AI, XI = IK(II),
        aI = ba(II.d),
        KI = aI.length;
      return LI ? (eI && (AI = eI - KI) > 0 ? aI = aI.charAt(0) + "." + aI.slice(1) + eK(AI) : KI > 1 && (aI = aI.charAt(0) + "." + aI.slice(1)), aI = aI + (XI < 0 ? "e" : "e+") + XI) : XI < 0 ? (aI = "0." + eK(-XI - 1) + aI, eI && (AI = eI - KI) > 0 && (aI += eK(AI))) : XI >= KI ? (aI += eK(XI + 1 - KI), eI && (AI = eI - XI - 1) > 0 && (aI = aI + "." + eK(AI))) : ((AI = XI + 1) < KI && (aI = aI.slice(0, AI) + "." + aI.slice(AI)), eI && (AI = eI - KI) > 0 && (XI + 1 === KI && (aI += "."), aI += eK(AI))), II.s < 0 ? "-" + aI : aI
    }

    function fK(II, LI) {
      if (II.length > LI) return II.length = LI, !0
    }

    function GK(II) {
      if (!II || "object" !== typeof II) throw Error(Qa + "Object expected");
      var LI, eI, AI, XI = ["precision", 1, Za, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (LI = 0; LI < XI.length; LI += 3)
        if (void 0 !== (AI = II[eI = XI[LI]])) {
          if (!(Ea(AI) === AI && AI >= XI[LI + 1] && AI <= XI[LI + 2])) throw Error(ia + eI + ": " + AI);
          this[eI] = AI
        } if (void 0 !== (AI = II[eI = "LN10"])) {
        if (AI != Math.LN10) throw Error(ia + eI + ": " + AI);
        this[eI] = new this(AI)
      }
      return this
    }
    var uK = function II(LI) {
      var eI, AI, XI;

      function aI(II) {
        var LI = this;
        if (!(LI instanceof aI)) return new aI(II);
        if (LI.constructor = aI, II instanceof aI) return LI.s = II.s, LI.e = II.e, void(LI.d = (II = II.d) ? II.slice() : II);
        if ("number" === typeof II) {
          if (0 * II !== 0) throw Error(ia + II);
          if (II > 0) LI.s = 1;
          else {
            if (!(II < 0)) return LI.s = 0, LI.e = 0, void(LI.d = [0]);
            II = -II, LI.s = -1
          }
          return II === ~~II && II < 1e7 ? (LI.e = 0, void(LI.d = [II])) : XK(LI, II.toString())
        }
        if ("string" !== typeof II) throw Error(ia + II);
        if (45 === II.charCodeAt(0) ? (II = II.slice(1), LI.s = -1) : LI.s = 1, !Ya.test(II)) throw Error(ia + II);
        XK(LI, II)
      }
      if (aI.prototype = ta, aI.ROUND_UP = 0, aI.ROUND_DOWN = 1, aI.ROUND_CEIL = 2, aI.ROUND_FLOOR = 3, aI.ROUND_HALF_UP = 4, aI.ROUND_HALF_DOWN = 5, aI.ROUND_HALF_EVEN = 6, aI.ROUND_HALF_CEIL = 7, aI.ROUND_HALF_FLOOR = 8, aI.clone = II, aI.config = aI.set = GK, void 0 === LI && (LI = {}), LI)
        for (XI = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], eI = 0; eI < XI.length;) LI.hasOwnProperty(AI = XI[eI++]) || (LI[AI] = this[AI]);
      return aI.config(LI), aI
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Na = new uK(1);
    var yK, TK = uK;
    ! function(II) {
      II.AED = "aed", II.AFN = "afn", II.ALL = "all", II.AMD = "amd", II.ANG = "ang", II.AOA = "aoa", II.ARS = "ars", II.AUD = "aud", II.AWG = "awg", II.AZN = "azn", II.BAM = "bam", II.BBD = "bbd", II.BDT = "bdt", II.BGN = "bgn", II.BHD = "bhd", II.BIF = "bif", II.BMD = "bmd", II.BND = "bnd", II.BOB = "bob", II.BOV = "bov", II.BRL = "brl", II.BSD = "bsd", II.BTN = "btn", II.BWP = "bwp", II.BYN = "byn", II.BYR = "byr", II.BZD = "bzd", II.CAD = "cad", II.CDF = "cdf", II.CHE = "che", II.CHF = "chf", II.CHW = "chw", II.CLF = "clf", II.CLP = "clp", II.CNY = "cny", II.COP = "cop", II.COU = "cou", II.CRC = "crc", II.CUC = "cuc", II.CUP = "cup", II.CVE = "cve", II.CZK = "czk", II.DJF = "djf", II.DKK = "dkk", II.DOP = "dop", II.DZD = "dzd", II.EGP = "egp", II.ERN = "ern", II.ETB = "etb", II.EUR = "eur", II.FJD = "fjd", II.FKP = "fkp", II.GBP = "gbp", II.GEL = "gel", II.GHS = "ghs", II.GIP = "gip", II.GMD = "gmd", II.GNF = "gnf", II.GTQ = "gtq", II.GYD = "gyd", II.HKD = "hkd", II.HNL = "hnl", II.HRK = "hrk", II.HTG = "htg", II.HUF = "huf", II.IDR = "idr", II.ILS = "ils", II.INR = "inr", II.IQD = "iqd", II.IRR = "irr", II.ISK = "isk", II.JMD = "jmd", II.JOD = "jod", II.JPY = "jpy", II.KES = "kes", II.KGS = "kgs", II.KHR = "khr", II.KMF = "kmf", II.KPW = "kpw", II.KRW = "krw", II.KWD = "kwd", II.KYD = "kyd", II.KZT = "kzt", II.LAK = "lak", II.LBP = "lbp", II.LKR = "lkr", II.LRD = "lrd", II.LSL = "lsl", II.LTL = "ltl", II.LVL = "lvl", II.LYD = "lyd", II.MAD = "mad", II.MDL = "mdl", II.MGA = "mga", II.MKD = "mkd", II.MMK = "mmk", II.MNT = "mnt", II.MOP = "mop", II.MRO = "mro", II.MUR = "mur", II.MVR = "mvr", II.MWK = "mwk", II.MXN = "mxn", II.MXV = "mxv", II.MYR = "myr", II.MZN = "mzn", II.NAD = "nad", II.NGN = "ngn", II.NIO = "nio", II.NOK = "nok", II.NPR = "npr", II.NZD = "nzd", II.OMR = "omr", II.PAB = "pab", II.PEN = "pen", II.PGK = "pgk", II.PHP = "php", II.PKR = "pkr", II.PLN = "pln", II.PYG = "pyg", II.QAR = "qar", II.RON = "ron", II.RSD = "rsd", II.RUB = "rub", II.RWF = "rwf", II.SAR = "sar", II.SBD = "sbd", II.SCR = "scr", II.SDG = "sdg", II.SEK = "sek", II.SGD = "sgd", II.SHP = "shp", II.SLL = "sll", II.SOS = "sos", II.SRD = "srd", II.SSP = "ssp", II.STD = "std", II.SVC = "svc", II.SYP = "syp", II.SZL = "szl", II.THB = "thb", II.TJS = "tjs", II.TMT = "tmt", II.TND = "tnd", II.TOP = "top", II.TRY = "try", II.TTD = "ttd", II.TWD = "twd", II.TZS = "tzs", II.UAH = "uah", II.UGX = "ugx", II.USD = "usd", II.USN = "usn", II.USS = "uss", II.UYI = "uyi", II.UYU = "uyu", II.UZS = "uzs", II.VEF = "vef", II.VND = "vnd", II.VUV = "vuv", II.WST = "wst", II.XAF = "xaf", II.XAG = "xag", II.XAU = "xau", II.XBA = "xba", II.XBB = "xbb", II.XBC = "xbc", II.XBD = "xbd", II.XCD = "xcd", II.XDR = "xdr", II.XFU = "xfu", II.XOF = "xof", II.XPD = "xpd", II.XPF = "xpf", II.XPT = "xpt", II.XSU = "xsu", II.XTS = "xts", II.XUA = "xua", II.YER = "yer", II.ZAR = "zar", II.ZMW = "zmw", II.ZWL = "zwl"
    }(yK || (yK = {}));
    const HK = {
      [yK.AED]: 2,
      [yK.AFN]: 2,
      [yK.ALL]: 2,
      [yK.AMD]: 2,
      [yK.ANG]: 2,
      [yK.AOA]: 2,
      [yK.ARS]: 2,
      [yK.AUD]: 2,
      [yK.AWG]: 2,
      [yK.AZN]: 2,
      [yK.BAM]: 2,
      [yK.BBD]: 2,
      [yK.BDT]: 2,
      [yK.BGN]: 2,
      [yK.BHD]: 3,
      [yK.BIF]: 0,
      [yK.BMD]: 2,
      [yK.BND]: 2,
      [yK.BOB]: 2,
      [yK.BOV]: 2,
      [yK.BRL]: 2,
      [yK.BSD]: 2,
      [yK.BTN]: 2,
      [yK.BWP]: 2,
      [yK.BYR]: 0,
      [yK.BYN]: 2,
      [yK.BZD]: 2,
      [yK.CAD]: 2,
      [yK.CDF]: 2,
      [yK.CHE]: 2,
      [yK.CHF]: 2,
      [yK.CHW]: 2,
      [yK.CLF]: 0,
      [yK.CLP]: 0,
      [yK.CNY]: 2,
      [yK.COP]: 2,
      [yK.COU]: 2,
      [yK.CRC]: 2,
      [yK.CUC]: 2,
      [yK.CUP]: 2,
      [yK.CVE]: 2,
      [yK.CZK]: 2,
      [yK.DJF]: 0,
      [yK.DKK]: 2,
      [yK.DOP]: 2,
      [yK.DZD]: 2,
      [yK.EGP]: 2,
      [yK.ERN]: 2,
      [yK.ETB]: 2,
      [yK.EUR]: 2,
      [yK.FJD]: 2,
      [yK.FKP]: 2,
      [yK.GBP]: 2,
      [yK.GEL]: 2,
      [yK.GHS]: 2,
      [yK.GIP]: 2,
      [yK.GMD]: 2,
      [yK.GNF]: 0,
      [yK.GTQ]: 2,
      [yK.GYD]: 2,
      [yK.HKD]: 2,
      [yK.HNL]: 2,
      [yK.HRK]: 2,
      [yK.HTG]: 2,
      [yK.HUF]: 2,
      [yK.IDR]: 2,
      [yK.ILS]: 2,
      [yK.INR]: 2,
      [yK.IQD]: 3,
      [yK.IRR]: 2,
      [yK.ISK]: 0,
      [yK.JMD]: 2,
      [yK.JOD]: 3,
      [yK.JPY]: 0,
      [yK.KES]: 2,
      [yK.KGS]: 2,
      [yK.KHR]: 2,
      [yK.KMF]: 0,
      [yK.KPW]: 2,
      [yK.KRW]: 0,
      [yK.KWD]: 3,
      [yK.KYD]: 2,
      [yK.KZT]: 2,
      [yK.LAK]: 2,
      [yK.LBP]: 2,
      [yK.LKR]: 2,
      [yK.LRD]: 2,
      [yK.LSL]: 2,
      [yK.LTL]: 2,
      [yK.LVL]: 2,
      [yK.LYD]: 3,
      [yK.MAD]: 2,
      [yK.MDL]: 2,
      [yK.MGA]: 2,
      [yK.MKD]: 2,
      [yK.MMK]: 2,
      [yK.MNT]: 2,
      [yK.MOP]: 2,
      [yK.MRO]: 2,
      [yK.MUR]: 2,
      [yK.MVR]: 2,
      [yK.MWK]: 2,
      [yK.MXN]: 2,
      [yK.MXV]: 2,
      [yK.MYR]: 2,
      [yK.MZN]: 2,
      [yK.NAD]: 2,
      [yK.NGN]: 2,
      [yK.NIO]: 2,
      [yK.NOK]: 2,
      [yK.NPR]: 2,
      [yK.NZD]: 2,
      [yK.OMR]: 3,
      [yK.PAB]: 2,
      [yK.PEN]: 2,
      [yK.PGK]: 2,
      [yK.PHP]: 2,
      [yK.PKR]: 2,
      [yK.PLN]: 2,
      [yK.PYG]: 0,
      [yK.QAR]: 2,
      [yK.RON]: 2,
      [yK.RSD]: 2,
      [yK.RUB]: 2,
      [yK.RWF]: 0,
      [yK.SAR]: 2,
      [yK.SBD]: 2,
      [yK.SCR]: 2,
      [yK.SDG]: 2,
      [yK.SEK]: 2,
      [yK.SGD]: 2,
      [yK.SHP]: 2,
      [yK.SLL]: 2,
      [yK.SOS]: 2,
      [yK.SRD]: 2,
      [yK.SSP]: 2,
      [yK.STD]: 2,
      [yK.SVC]: 2,
      [yK.SYP]: 2,
      [yK.SZL]: 2,
      [yK.THB]: 2,
      [yK.TJS]: 2,
      [yK.TMT]: 2,
      [yK.TND]: 3,
      [yK.TOP]: 2,
      [yK.TRY]: 2,
      [yK.TTD]: 2,
      [yK.TWD]: 2,
      [yK.TZS]: 2,
      [yK.UAH]: 2,
      [yK.UGX]: 0,
      [yK.USD]: 2,
      [yK.USN]: 2,
      [yK.USS]: 2,
      [yK.UYI]: 0,
      [yK.UYU]: 2,
      [yK.UZS]: 2,
      [yK.VEF]: 2,
      [yK.VND]: 0,
      [yK.VUV]: 0,
      [yK.WST]: 2,
      [yK.XAF]: 0,
      [yK.XAG]: 0,
      [yK.XAU]: 0,
      [yK.XBA]: 0,
      [yK.XBB]: 0,
      [yK.XBC]: 0,
      [yK.XBD]: 0,
      [yK.XCD]: 2,
      [yK.XDR]: 0,
      [yK.XFU]: 0,
      [yK.XOF]: 0,
      [yK.XPD]: 0,
      [yK.XPF]: 0,
      [yK.XPT]: 0,
      [yK.XSU]: 0,
      [yK.XTS]: 0,
      [yK.XUA]: 0,
      [yK.YER]: 2,
      [yK.ZAR]: 2,
      [yK.ZMW]: 2,
      [yK.ZWL]: 2
    };
    var vK, cK = {
        formatPrice: function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: eI,
            currency: AI
          } = II;
          return Intl.NumberFormat(LI, {
            style: "currency",
            currency: AI
          }).format(function(II, LI) {
            const eI = HK[LI];
            if (null == eI) return console.warn(`Unexpected currency ${LI}`), II;
            return new TK(II).dividedBy(10 ** eI).toNumber()
          }(eI, AI))
        }
      },
      JK = {
        exports: {}
      };
    vK || (vK = 1, function(II, LI) {
      var eI = "__lodash_hash_undefined__",
        AI = 9007199254740991,
        aI = "[object Arguments]",
        KI = "[object Array]",
        SI = "[object Boolean]",
        fI = "[object Date]",
        GI = "[object Error]",
        uI = "[object Function]",
        yI = "[object Map]",
        TI = "[object Number]",
        HI = "[object Object]",
        vI = "[object Promise]",
        cI = "[object RegExp]",
        JI = "[object Set]",
        BI = "[object String]",
        hI = "[object Symbol]",
        pI = "[object WeakMap]",
        zI = "[object ArrayBuffer]",
        dI = "[object DataView]",
        CI = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        wI = /^\w*$/,
        mI = /^\./,
        UI = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        sI = /\\(\\)?/g,
        WI = /^\[object .+?Constructor\]$/,
        FI = /^(?:0|[1-9]\d*)$/,
        lI = {};
      lI["[object Float32Array]"] = lI["[object Float64Array]"] = lI["[object Int8Array]"] = lI["[object Int16Array]"] = lI["[object Int32Array]"] = lI["[object Uint8Array]"] = lI["[object Uint8ClampedArray]"] = lI["[object Uint16Array]"] = lI["[object Uint32Array]"] = !0, lI[aI] = lI[KI] = lI[zI] = lI[SI] = lI[dI] = lI[fI] = lI[GI] = lI[uI] = lI[yI] = lI[TI] = lI[HI] = lI[cI] = lI[JI] = lI[BI] = lI[pI] = !1;
      var nI = "object" == typeof XI && XI && XI.Object === Object && XI,
        DI = "object" == typeof self && self && self.Object === Object && self,
        OI = nI || DI || Function("return this")(),
        MI = LI && !LI.nodeType && LI,
        NI = MI && II && !II.nodeType && II,
        ZI = NI && NI.exports === MI && nI.process,
        jI = function() {
          try {
            return ZI && ZI.binding("util")
          } catch (II) {}
        }(),
        QI = jI && jI.isTypedArray;

      function iI(II, LI) {
        for (var eI = -1, AI = II ? II.length : 0; ++eI < AI && !1 !== LI(II[eI], eI, II););
        return II
      }

      function VI(II, LI) {
        for (var eI = -1, AI = II ? II.length : 0; ++eI < AI;)
          if (LI(II[eI], eI, II)) return !0;
        return !1
      }

      function EI(II) {
        var LI = !1;
        if (null != II && "function" != typeof II.toString) try {
          LI = !!(II + "")
        } catch (eI) {}
        return LI
      }

      function xI(II) {
        var LI = -1,
          eI = Array(II.size);
        return II.forEach((function(II, AI) {
          eI[++LI] = [AI, II]
        })), eI
      }

      function YI(II, LI) {
        return function(eI) {
          return II(LI(eI))
        }
      }

      function rI(II) {
        var LI = -1,
          eI = Array(II.size);
        return II.forEach((function(II) {
          eI[++LI] = II
        })), eI
      }
      var RI = Array.prototype,
        qI = Function.prototype,
        tI = Object.prototype,
        gI = OI["__core-js_shared__"],
        PI = function() {
          var II = /[^.]+$/.exec(gI && gI.keys && gI.keys.IE_PROTO || "");
          return II ? "Symbol(src)_1." + II : ""
        }(),
        bI = qI.toString,
        kI = tI.hasOwnProperty,
        oI = tI.toString,
        IL = RegExp("^" + bI.call(kI).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        LL = OI.Symbol,
        eL = OI.Uint8Array,
        AL = YI(Object.getPrototypeOf, Object),
        XL = Object.create,
        aL = tI.propertyIsEnumerable,
        KL = RI.splice,
        SL = YI(Object.keys, Object),
        fL = EL(OI, "DataView"),
        GL = EL(OI, "Map"),
        uL = EL(OI, "Promise"),
        yL = EL(OI, "Set"),
        TL = EL(OI, "WeakMap"),
        HL = EL(Object, "create"),
        vL = PL(fL),
        cL = PL(GL),
        JL = PL(uL),
        BL = PL(yL),
        hL = PL(TL),
        pL = LL ? LL.prototype : void 0,
        zL = pL ? pL.valueOf : void 0,
        dL = pL ? pL.toString : void 0;

      function CL(II) {
        var LI = -1,
          eI = II ? II.length : 0;
        for (this.clear(); ++LI < eI;) {
          var AI = II[LI];
          this.set(AI[0], AI[1])
        }
      }

      function wL(II) {
        var LI = -1,
          eI = II ? II.length : 0;
        for (this.clear(); ++LI < eI;) {
          var AI = II[LI];
          this.set(AI[0], AI[1])
        }
      }

      function mL(II) {
        var LI = -1,
          eI = II ? II.length : 0;
        for (this.clear(); ++LI < eI;) {
          var AI = II[LI];
          this.set(AI[0], AI[1])
        }
      }

      function UL(II) {
        var LI = -1,
          eI = II ? II.length : 0;
        for (this.__data__ = new mL; ++LI < eI;) this.add(II[LI])
      }

      function sL(II) {
        this.__data__ = new wL(II)
      }

      function WL(II, LI) {
        var eI = Ie(II) || oL(II) ? function(II, LI) {
            for (var eI = -1, AI = Array(II); ++eI < II;) AI[eI] = LI(eI);
            return AI
          }(II.length, String) : [],
          AI = eI.length,
          XI = !!AI;
        for (var aI in II) !kI.call(II, aI) || XI && ("length" == aI || YL(aI, AI)) || eI.push(aI);
        return eI
      }

      function FL(II, LI) {
        for (var eI = II.length; eI--;)
          if (kL(II[eI][0], LI)) return eI;
        return -1
      }
      CL.prototype.clear = function() {
        this.__data__ = HL ? HL(null) : {}
      }, CL.prototype.delete = function(II) {
        return this.has(II) && delete this.__data__[II]
      }, CL.prototype.get = function(II) {
        var LI = this.__data__;
        if (HL) {
          var AI = LI[II];
          return AI === eI ? void 0 : AI
        }
        return kI.call(LI, II) ? LI[II] : void 0
      }, CL.prototype.has = function(II) {
        var LI = this.__data__;
        return HL ? void 0 !== LI[II] : kI.call(LI, II)
      }, CL.prototype.set = function(II, LI) {
        return this.__data__[II] = HL && void 0 === LI ? eI : LI, this
      }, wL.prototype.clear = function() {
        this.__data__ = []
      }, wL.prototype.delete = function(II) {
        var LI = this.__data__,
          eI = FL(LI, II);
        return !(eI < 0) && (eI == LI.length - 1 ? LI.pop() : KL.call(LI, eI, 1), !0)
      }, wL.prototype.get = function(II) {
        var LI = this.__data__,
          eI = FL(LI, II);
        return eI < 0 ? void 0 : LI[eI][1]
      }, wL.prototype.has = function(II) {
        return FL(this.__data__, II) > -1
      }, wL.prototype.set = function(II, LI) {
        var eI = this.__data__,
          AI = FL(eI, II);
        return AI < 0 ? eI.push([II, LI]) : eI[AI][1] = LI, this
      }, mL.prototype.clear = function() {
        this.__data__ = {
          hash: new CL,
          map: new(GL || wL),
          string: new CL
        }
      }, mL.prototype.delete = function(II) {
        return VL(this, II).delete(II)
      }, mL.prototype.get = function(II) {
        return VL(this, II).get(II)
      }, mL.prototype.has = function(II) {
        return VL(this, II).has(II)
      }, mL.prototype.set = function(II, LI) {
        return VL(this, II).set(II, LI), this
      }, UL.prototype.add = UL.prototype.push = function(II) {
        return this.__data__.set(II, eI), this
      }, UL.prototype.has = function(II) {
        return this.__data__.has(II)
      }, sL.prototype.clear = function() {
        this.__data__ = new wL
      }, sL.prototype.delete = function(II) {
        return this.__data__.delete(II)
      }, sL.prototype.get = function(II) {
        return this.__data__.get(II)
      }, sL.prototype.has = function(II) {
        return this.__data__.has(II)
      }, sL.prototype.set = function(II, LI) {
        var eI = this.__data__;
        if (eI instanceof wL) {
          var AI = eI.__data__;
          if (!GL || AI.length < 199) return AI.push([II, LI]), this;
          eI = this.__data__ = new mL(AI)
        }
        return eI.set(II, LI), this
      };
      var lL = function(II, LI, eI) {
        for (var AI = -1, XI = Object(II), aI = eI(II), KI = aI.length; KI--;) {
          var SI = aI[++AI];
          if (!1 === LI(XI[SI], SI, XI)) break
        }
        return II
      };

      function nL(II, LI) {
        return II && lL(II, LI, Ge)
      }

      function DL(II, LI) {
        for (var eI = 0, AI = (LI = rL(LI, II) ? [LI] : QL(LI)).length; null != II && eI < AI;) II = II[gL(LI[eI++])];
        return eI && eI == AI ? II : void 0
      }

      function OL(II, LI) {
        return null != II && LI in Object(II)
      }

      function ML(II, LI, eI, AI, XI) {
        return II === LI || (null == II || null == LI || !Xe(II) && !ae(LI) ? II !== II && LI !== LI : function(II, LI, eI, AI, XI, uI) {
          var vI = Ie(II),
            pI = Ie(LI),
            CI = KI,
            wI = KI;
          vI || (CI = (CI = xL(II)) == aI ? HI : CI), pI || (wI = (wI = xL(LI)) == aI ? HI : wI);
          var mI = CI == HI && !EI(II),
            UI = wI == HI && !EI(LI),
            sI = CI == wI;
          if (sI && !mI) return uI || (uI = new sL), vI || fe(II) ? iL(II, LI, eI, AI, XI, uI) : function(II, LI, eI, AI, XI, aI, KI) {
            switch (eI) {
              case dI:
                if (II.byteLength != LI.byteLength || II.byteOffset != LI.byteOffset) return !1;
                II = II.buffer, LI = LI.buffer;
              case zI:
                return !(II.byteLength != LI.byteLength || !AI(new eL(II), new eL(LI)));
              case SI:
              case fI:
              case TI:
                return kL(+II, +LI);
              case GI:
                return II.name == LI.name && II.message == LI.message;
              case cI:
              case BI:
                return II == LI + "";
              case yI:
                var uI = xI;
              case JI:
                var HI = 2 & aI;
                if (uI || (uI = rI), II.size != LI.size && !HI) return !1;
                var vI = KI.get(II);
                if (vI) return vI == LI;
                aI |= 1, KI.set(II, LI);
                var pI = iL(uI(II), uI(LI), AI, XI, aI, KI);
                return KI.delete(II), pI;
              case hI:
                if (zL) return zL.call(II) == zL.call(LI)
            }
            return !1
          }(II, LI, CI, eI, AI, XI, uI);
          if (!(2 & XI)) {
            var WI = mI && kI.call(II, "__wrapped__"),
              FI = UI && kI.call(LI, "__wrapped__");
            if (WI || FI) {
              var lI = WI ? II.value() : II,
                nI = FI ? LI.value() : LI;
              return uI || (uI = new sL), eI(lI, nI, AI, XI, uI)
            }
          }
          return !!sI && (uI || (uI = new sL), function(II, LI, eI, AI, XI, aI) {
            var KI = 2 & XI,
              SI = Ge(II),
              fI = SI.length,
              GI = Ge(LI),
              uI = GI.length;
            if (fI != uI && !KI) return !1;
            for (var yI = fI; yI--;) {
              var TI = SI[yI];
              if (!(KI ? TI in LI : kI.call(LI, TI))) return !1
            }
            var HI = aI.get(II);
            if (HI && aI.get(LI)) return HI == LI;
            var vI = !0;
            aI.set(II, LI), aI.set(LI, II);
            for (var cI = KI; ++yI < fI;) {
              var JI = II[TI = SI[yI]],
                BI = LI[TI];
              if (AI) var hI = KI ? AI(BI, JI, TI, LI, II, aI) : AI(JI, BI, TI, II, LI, aI);
              if (!(void 0 === hI ? JI === BI || eI(JI, BI, AI, XI, aI) : hI)) {
                vI = !1;
                break
              }
              cI || (cI = "constructor" == TI)
            }
            if (vI && !cI) {
              var pI = II.constructor,
                zI = LI.constructor;
              pI == zI || !("constructor" in II) || !("constructor" in LI) || "function" == typeof pI && pI instanceof pI && "function" == typeof zI && zI instanceof zI || (vI = !1)
            }
            return aI.delete(II), aI.delete(LI), vI
          }(II, LI, eI, AI, XI, uI))
        }(II, LI, ML, eI, AI, XI))
      }

      function NL(II) {
        return !(!Xe(II) || (LI = II, PI && PI in LI)) && (ee(II) || EI(II) ? IL : WI).test(PL(II));
        var LI
      }

      function ZL(II) {
        return "function" == typeof II ? II : null == II ? ue : "object" == typeof II ? Ie(II) ? (LI = II[0], eI = II[1], rL(LI) && RL(eI) ? qL(gL(LI), eI) : function(II) {
          var AI = function(II, LI, eI) {
            var AI = null == II ? void 0 : DL(II, LI);
            return void 0 === AI ? eI : AI
          }(II, LI);
          return void 0 === AI && AI === eI ? function(II, LI) {
            return null != II && function(II, LI, eI) {
              LI = rL(LI, II) ? [LI] : QL(LI);
              for (var AI, XI = -1, aI = LI.length; ++XI < aI;) {
                var KI = gL(LI[XI]);
                if (!(AI = null != II && eI(II, KI))) break;
                II = II[KI]
              }
              return AI || !!(aI = II ? II.length : 0) && Ae(aI) && YL(KI, aI) && (Ie(II) || oL(II))
            }(II, LI, OL)
          }(II, LI) : ML(eI, AI, void 0, 3)
        }) : function(II) {
          var LI = function(II) {
            for (var LI = Ge(II), eI = LI.length; eI--;) {
              var AI = LI[eI],
                XI = II[AI];
              LI[eI] = [AI, XI, RL(XI)]
            }
            return LI
          }(II);
          return 1 == LI.length && LI[0][2] ? qL(LI[0][0], LI[0][1]) : function(eI) {
            return eI === II || function(II, LI, eI, AI) {
              var XI = eI.length,
                aI = XI;
              if (null == II) return !aI;
              for (II = Object(II); XI--;) {
                var KI = eI[XI];
                if (KI[2] ? KI[1] !== II[KI[0]] : !(KI[0] in II)) return !1
              }
              for (; ++XI < aI;) {
                var SI = (KI = eI[XI])[0],
                  fI = II[SI],
                  GI = KI[1];
                if (KI[2]) {
                  if (void 0 === fI && !(SI in II)) return !1
                } else if (!ML(GI, fI, AI, 3, new sL)) return !1
              }
              return !0
            }(eI, 0, LI)
          }
        }(II) : function(II) {
          return rL(II) ? (LI = gL(II), function(II) {
            return null == II ? void 0 : II[LI]
          }) : function(II) {
            return function(LI) {
              return DL(LI, II)
            }
          }(II);
          var LI
        }(II);
        var LI, eI
      }

      function jL(II) {
        if (! function(II) {
            var LI = II && II.constructor,
              eI = "function" == typeof LI && LI.prototype || tI;
            return II === eI
          }(II)) return SL(II);
        var LI = [];
        for (var eI in Object(II)) kI.call(II, eI) && "constructor" != eI && LI.push(eI);
        return LI
      }

      function QL(II) {
        return Ie(II) ? II : tL(II)
      }

      function iL(II, LI, eI, AI, XI, aI) {
        var KI = 2 & XI,
          SI = II.length,
          fI = LI.length;
        if (SI != fI && !(KI && fI > SI)) return !1;
        var GI = aI.get(II);
        if (GI && aI.get(LI)) return GI == LI;
        var uI = -1,
          yI = !0,
          TI = 1 & XI ? new UL : void 0;
        for (aI.set(II, LI), aI.set(LI, II); ++uI < SI;) {
          var HI = II[uI],
            vI = LI[uI];
          if (AI) var cI = KI ? AI(vI, HI, uI, LI, II, aI) : AI(HI, vI, uI, II, LI, aI);
          if (void 0 !== cI) {
            if (cI) continue;
            yI = !1;
            break
          }
          if (TI) {
            if (!VI(LI, (function(II, LI) {
                if (!TI.has(LI) && (HI === II || eI(HI, II, AI, XI, aI))) return TI.add(LI)
              }))) {
              yI = !1;
              break
            }
          } else if (HI !== vI && !eI(HI, vI, AI, XI, aI)) {
            yI = !1;
            break
          }
        }
        return aI.delete(II), aI.delete(LI), yI
      }

      function VL(II, LI) {
        var eI = II.__data__;
        return function(II) {
          var LI = typeof II;
          return "string" == LI || "number" == LI || "symbol" == LI || "boolean" == LI ? "__proto__" !== II : null === II
        }(LI) ? eI["string" == typeof LI ? "string" : "hash"] : eI.map
      }

      function EL(II, LI) {
        var eI = function(II, LI) {
          return null == II ? void 0 : II[LI]
        }(II, LI);
        return NL(eI) ? eI : void 0
      }
      var xL = function(II) {
        return oI.call(II)
      };

      function YL(II, LI) {
        return !!(LI = null == LI ? AI : LI) && ("number" == typeof II || FI.test(II)) && II > -1 && II % 1 == 0 && II < LI
      }

      function rL(II, LI) {
        if (Ie(II)) return !1;
        var eI = typeof II;
        return !("number" != eI && "symbol" != eI && "boolean" != eI && null != II && !Ke(II)) || wI.test(II) || !CI.test(II) || null != LI && II in Object(LI)
      }

      function RL(II) {
        return II === II && !Xe(II)
      }

      function qL(II, LI) {
        return function(eI) {
          return null != eI && eI[II] === LI && (void 0 !== LI || II in Object(eI))
        }
      }(fL && xL(new fL(new ArrayBuffer(1))) != dI || GL && xL(new GL) != yI || uL && xL(uL.resolve()) != vI || yL && xL(new yL) != JI || TL && xL(new TL) != pI) && (xL = function(II) {
        var LI = oI.call(II),
          eI = LI == HI ? II.constructor : void 0,
          AI = eI ? PL(eI) : void 0;
        if (AI) switch (AI) {
          case vL:
            return dI;
          case cL:
            return yI;
          case JL:
            return vI;
          case BL:
            return JI;
          case hL:
            return pI
        }
        return LI
      });
      var tL = bL((function(II) {
        var LI;
        II = null == (LI = II) ? "" : function(II) {
          if ("string" == typeof II) return II;
          if (Ke(II)) return dL ? dL.call(II) : "";
          var LI = II + "";
          return "0" == LI && 1 / II == -1 / 0 ? "-0" : LI
        }(LI);
        var eI = [];
        return mI.test(II) && eI.push(""), II.replace(UI, (function(II, LI, AI, XI) {
          eI.push(AI ? XI.replace(sI, "$1") : LI || II)
        })), eI
      }));

      function gL(II) {
        if ("string" == typeof II || Ke(II)) return II;
        var LI = II + "";
        return "0" == LI && 1 / II == -1 / 0 ? "-0" : LI
      }

      function PL(II) {
        if (null != II) {
          try {
            return bI.call(II)
          } catch (LI) {}
          try {
            return II + ""
          } catch (LI) {}
        }
        return ""
      }

      function bL(II, LI) {
        if ("function" != typeof II || LI && "function" != typeof LI) throw new TypeError("Expected a function");
        var eI = function() {
          var AI = arguments,
            XI = LI ? LI.apply(this, AI) : AI[0],
            aI = eI.cache;
          if (aI.has(XI)) return aI.get(XI);
          var KI = II.apply(this, AI);
          return eI.cache = aI.set(XI, KI), KI
        };
        return eI.cache = new(bL.Cache || mL), eI
      }

      function kL(II, LI) {
        return II === LI || II !== II && LI !== LI
      }

      function oL(II) {
        return function(II) {
          return ae(II) && Le(II)
        }(II) && kI.call(II, "callee") && (!aL.call(II, "callee") || oI.call(II) == aI)
      }
      bL.Cache = mL;
      var Ie = Array.isArray;

      function Le(II) {
        return null != II && Ae(II.length) && !ee(II)
      }

      function ee(II) {
        var LI = Xe(II) ? oI.call(II) : "";
        return LI == uI || "[object GeneratorFunction]" == LI
      }

      function Ae(II) {
        return "number" == typeof II && II > -1 && II % 1 == 0 && II <= AI
      }

      function Xe(II) {
        var LI = typeof II;
        return !!II && ("object" == LI || "function" == LI)
      }

      function ae(II) {
        return !!II && "object" == typeof II
      }

      function Ke(II) {
        return "symbol" == typeof II || ae(II) && oI.call(II) == hI
      }
      var Se, fe = QI ? (Se = QI, function(II) {
        return Se(II)
      }) : function(II) {
        return ae(II) && Ae(II.length) && !!lI[oI.call(II)]
      };

      function Ge(II) {
        return Le(II) ? WL(II) : jL(II)
      }

      function ue(II) {
        return II
      }
      II.exports = function(II, LI, eI) {
        var AI, XI = Ie(II) || fe(II);
        if (LI = ZL(LI), null == eI)
          if (XI || Xe(II)) {
            var aI = II.constructor;
            eI = XI ? Ie(II) ? new aI : [] : ee(aI) && Xe(AI = AL(II)) ? XL(AI) : {}
          } else eI = {};
        return (XI ? iI : nL)(II, (function(II, AI, XI) {
          return LI(eI, II, AI, XI)
        })), eI
      }
    }(JK, JK.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      n: BK
    } = AI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);