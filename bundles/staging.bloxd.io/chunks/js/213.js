export const id = 213;
export const ids = [213];
export const modules = {
  10450: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => DU,
      g: () => iy,
      k: () => GZ,
      l: () => Yy
    });
    var EF = {};
    yF.r(EF), yF.d(EF, {
      c: () => cE,
      f: () => zE,
      e: () => hE,
      g: () => fE,
      k: () => gE,
      n: () => HV,
      s: () => PE,
      p: () => nE,
      u: () => AV,
      x: () => EV,
      B: () => rV,
      F: () => tE,
      H: () => XE,
      I: () => UV,
      K: () => uV,
      M: () => NV,
      R: () => kE,
      N: () => WE,
      U: () => pV,
      Y: () => ZV
    });
    var VF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function UF(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }
    var ZF, pF = {
      exports: {}
    };
    var uF, HF, NF = (ZF || (ZF = 1, function(FF) {
        var LF = Object.prototype.hasOwnProperty,
          yF = "~";

        function EF() {}

        function VF(FF, LF, yF) {
          this.er = FF, this.context = LF, this.once = yF || !1
        }

        function UF(FF, LF, EF, UF, ZF) {
          if ("function" !== typeof EF) throw new TypeError("The listener must be a function");
          var pF = new VF(EF, UF || FF, ZF),
            uF = yF ? yF + LF : LF;
          return FF._events[uF] ? FF._events[uF].er ? FF._events[uF] = [FF._events[uF], pF] : FF._events[uF].push(pF) : (FF._events[uF] = pF, FF._eventsCount++), FF
        }

        function ZF(FF, LF) {
          0 === --FF._eventsCount ? FF._events = new EF : delete FF._events[LF]
        }

        function pF() {
          this._events = new EF, this._eventsCount = 0
        }
        Object.create && (EF.prototype = Object.create(null), (new EF).__proto__ || (yF = !1)), pF.prototype.eventNames = function() {
          var FF, EF, VF = [];
          if (0 === this._eventsCount) return VF;
          for (EF in FF = this._events) LF.call(FF, EF) && VF.push(yF ? EF.slice(1) : EF);
          return Object.getOwnPropertySymbols ? VF.concat(Object.getOwnPropertySymbols(FF)) : VF
        }, pF.prototype.listeners = function(FF) {
          var LF = yF ? yF + FF : FF,
            EF = this._events[LF];
          if (!EF) return [];
          if (EF.er) return [EF.er];
          for (var VF = 0, UF = EF.length, ZF = new Array(UF); VF < UF; VF++) ZF[VF] = EF[VF].er;
          return ZF
        }, pF.prototype.listenerCount = function(FF) {
          var LF = yF ? yF + FF : FF,
            EF = this._events[LF];
          return EF ? EF.er ? 1 : EF.length : 0
        }, pF.prototype.emit = function(FF, LF, EF, VF, UF, ZF) {
          var pF = yF ? yF + FF : FF;
          if (!this._events[pF]) return !1;
          var uF, HF, NF = this._events[pF],
            rF = arguments.length;
          if (NF.er) {
            switch (NF.once && this.removeListener(FF, NF.er, void 0, !0), rF) {
              case 1:
                return NF.er.call(NF.context), !0;
              case 2:
                return NF.er.call(NF.context, LF), !0;
              case 3:
                return NF.er.call(NF.context, LF, EF), !0;
              case 4:
                return NF.er.call(NF.context, LF, EF, VF), !0;
              case 5:
                return NF.er.call(NF.context, LF, EF, VF, UF), !0;
              case 6:
                return NF.er.call(NF.context, LF, EF, VF, UF, ZF), !0
            }
            for (HF = 1, uF = new Array(rF - 1); HF < rF; HF++) uF[HF - 1] = arguments[HF];
            NF.er.apply(NF.context, uF)
          } else {
            var AF, CF = NF.length;
            for (HF = 0; HF < CF; HF++) switch (NF[HF].once && this.removeListener(FF, NF[HF].er, void 0, !0), rF) {
              case 1:
                NF[HF].er.call(NF[HF].context);
                break;
              case 2:
                NF[HF].er.call(NF[HF].context, LF);
                break;
              case 3:
                NF[HF].er.call(NF[HF].context, LF, EF);
                break;
              case 4:
                NF[HF].er.call(NF[HF].context, LF, EF, VF);
                break;
              default:
                if (!uF)
                  for (AF = 1, uF = new Array(rF - 1); AF < rF; AF++) uF[AF - 1] = arguments[AF];
                NF[HF].er.apply(NF[HF].context, uF)
            }
          }
          return !0
        }, pF.prototype.on = function(FF, LF, yF) {
          return UF(this, FF, LF, yF, !1)
        }, pF.prototype.once = function(FF, LF, yF) {
          return UF(this, FF, LF, yF, !0)
        }, pF.prototype.removeListener = function(FF, LF, EF, VF) {
          var UF = yF ? yF + FF : FF;
          if (!this._events[UF]) return this;
          if (!LF) return ZF(this, UF), this;
          var pF = this._events[UF];
          if (pF.er) pF.er !== LF || VF && !pF.once || EF && pF.context !== EF || ZF(this, UF);
          else {
            for (var uF = 0, HF = [], NF = pF.length; uF < NF; uF++)(pF[uF].er !== LF || VF && !pF[uF].once || EF && pF[uF].context !== EF) && HF.push(pF[uF]);
            HF.length ? this._events[UF] = 1 === HF.length ? HF[0] : HF : ZF(this, UF)
          }
          return this
        }, pF.prototype.CA = function(FF) {
          var LF;
          return FF ? (LF = yF ? yF + FF : FF, this._events[LF] && ZF(this, LF)) : (this._events = new EF, this._eventsCount = 0), this
        }, pF.prototype.off = pF.prototype.removeListener, pF.prototype.addListener = pF.prototype.on, pF.prefixed = yF, pF.EventEmitter = pF, FF.exports = pF
      }(pF)), pF.exports),
      rF = UF(NF);
    ! function(FF) {
      FF.assertEqual = FF => FF, FF.assertIs = function(FF) {}, FF.assertNever = function(FF) {
        throw new Error
      }, FF.arrayToEnum = FF => {
        const LF = {};
        for (const yF of FF) LF[yF] = yF;
        return LF
      }, FF.getValidEnumValues = LF => {
        const yF = FF.objectKeys(LF).filter((FF => "number" !== typeof LF[LF[FF]])),
          EF = {};
        for (const FF of yF) EF[FF] = LF[FF];
        return FF.objectValues(EF)
      }, FF.objectValues = LF => FF.objectKeys(LF).map((function(FF) {
        return LF[FF]
      })), FF.objectKeys = "function" === typeof Object.keys ? FF => Object.keys(FF) : FF => {
        const LF = [];
        for (const yF in FF) Object.prototype.hasOwnProperty.call(FF, yF) && LF.push(yF);
        return LF
      }, FF.find = (FF, LF) => {
        for (const yF of FF)
          if (LF(yF)) return yF
      }, FF.isInteger = "function" === typeof Number.isInteger ? FF => Number.isInteger(FF) : FF => "number" === typeof FF && isFinite(FF) && Math.floor(FF) === FF, FF.joinValues = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return FF.map((FF => "string" === typeof FF ? `'${FF}'` : FF)).join(LF)
      }, FF.jsonStringifyReplacer = (FF, LF) => "bigint" === typeof LF ? LF.toString() : LF
    }(uF || (uF = {})),
    function(FF) {
      FF.mergeShapes = (FF, LF) => ({
        ...FF,
        ...LF
      })
    }(HF || (HF = {}));
    const AF = uF.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      CF = FF => {
        switch (typeof FF) {
          case "undefined":
            return AF.undefined;
          case "string":
            return AF.string;
          case "number":
            return isNaN(FF) ? AF.nan : AF.number;
          case "boolean":
            return AF.boolean;
          case "function":
            return AF.function;
          case "bigint":
            return AF.bigint;
          case "symbol":
            return AF.symbol;
          case "object":
            return Array.isArray(FF) ? AF.array : null === FF ? AF.null : FF.then && "function" === typeof FF.then && FF.catch && "function" === typeof FF.catch ? AF.promise : "undefined" !== typeof Map && FF instanceof Map ? AF.map : "undefined" !== typeof Set && FF instanceof Set ? AF.set : "undefined" !== typeof Date && FF instanceof Date ? AF.date : AF.object;
          default:
            return AF.unknown
        }
      },
      JF = uF.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class GF extends Error {
      constructor(FF) {
        var LF;
        super(), LF = this, this.issues = [], this.addIssue = FF => {
          this.issues = [...this.issues, FF]
        }, this.addIssues = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          LF.issues = [...LF.issues, ...FF]
        };
        const yF = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, yF) : this.__proto__ = yF, this.name = "ZodError", this.issues = FF
      }
      get errors() {
        return this.issues
      }
      format(FF) {
        const LF = FF || function(FF) {
            return FF.message
          },
          yF = {
            _errors: []
          },
          EF = FF => {
            for (const VF of FF.issues)
              if ("invalid_union" === VF.code) VF.unionErrors.map(EF);
              else if ("invalid_return_type" === VF.code) EF(VF.returnTypeError);
            else if ("invalid_arguments" === VF.code) EF(VF.argumentsError);
            else if (0 === VF.path.length) yF._errors.push(LF(VF));
            else {
              let FF = yF,
                EF = 0;
              for (; EF < VF.path.length;) {
                const yF = VF.path[EF];
                EF === VF.path.length - 1 ? (FF[yF] = FF[yF] || {
                  _errors: []
                }, FF[yF]._errors.push(LF(VF))) : FF[yF] = FF[yF] || {
                  _errors: []
                }, FF = FF[yF], EF++
              }
            }
          };
        return EF(this), yF
      }
      static assert(FF) {
        if (!(FF instanceof GF)) throw new Error(`Not a ZodError: ${FF}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, uF.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FF => FF.message;
        const LF = {},
          yF = [];
        for (const EF of this.issues) EF.path.length > 0 ? (LF[EF.path[0]] = LF[EF.path[0]] || [], LF[EF.path[0]].push(FF(EF))) : yF.push(FF(EF));
        return {
          formErrors: yF,
          fieldErrors: LF
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    GF.create = FF => new GF(FF);
    const eF = (FF, LF) => {
      let yF;
      switch (FF.code) {
        case JF.invalid_type:
          yF = FF.received === AF.undefined ? "Required" : `Expected ${FF.expected}, received ${FF.received}`;
          break;
        case JF.invalid_literal:
          yF = `Invalid literal value, expected ${JSON.stringify(FF.expected,uF.jsonStringifyReplacer)}`;
          break;
        case JF.unrecognized_keys:
          yF = `Unrecognized key(s) in object: ${uF.joinValues(FF.keys,", ")}`;
          break;
        case JF.invalid_union:
          yF = "Invalid input";
          break;
        case JF.invalid_union_discriminator:
          yF = `Invalid discriminator value. Expected ${uF.joinValues(FF.options)}`;
          break;
        case JF.invalid_enum_value:
          yF = `Invalid enum value. Expected ${uF.joinValues(FF.options)}, received '${FF.received}'`;
          break;
        case JF.invalid_arguments:
          yF = "Invalid function arguments";
          break;
        case JF.invalid_return_type:
          yF = "Invalid function return type";
          break;
        case JF.invalid_date:
          yF = "Invalid date";
          break;
        case JF.invalid_string:
          "object" === typeof FF.validation ? "includes" in FF.validation ? (yF = `Invalid input: must include "${FF.validation.includes}"`, "number" === typeof FF.validation.position && (yF = `${yF} at one or more positions greater than or equal to ${FF.validation.position}`)) : "startsWith" in FF.validation ? yF = `Invalid input: must start with "${FF.validation.startsWith}"` : "endsWith" in FF.validation ? yF = `Invalid input: must end with "${FF.validation.endsWith}"` : uF.assertNever(FF.validation) : yF = "regex" !== FF.validation ? `Invalid ${FF.validation}` : "Invalid";
          break;
        case JF.too_small:
          yF = "array" === FF.type ? `Array must contain ${FF.exact?"exactly":FF.inclusive?"at least":"more than"} ${FF.minimum} element(s)` : "string" === FF.type ? `String must contain ${FF.exact?"exactly":FF.inclusive?"at least":"over"} ${FF.minimum} character(s)` : "number" === FF.type ? `Number must be ${FF.exact?"exactly equal to ":FF.inclusive?"greater than or equal to ":"greater than "}${FF.minimum}` : "date" === FF.type ? `Date must be ${FF.exact?"exactly equal to ":FF.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(FF.minimum))}` : "Invalid input";
          break;
        case JF.too_big:
          yF = "array" === FF.type ? `Array must contain ${FF.exact?"exactly":FF.inclusive?"at most":"less than"} ${FF.maximum} element(s)` : "string" === FF.type ? `String must contain ${FF.exact?"exactly":FF.inclusive?"at most":"under"} ${FF.maximum} character(s)` : "number" === FF.type ? `Number must be ${FF.exact?"exactly":FF.inclusive?"less than or equal to":"less than"} ${FF.maximum}` : "bigint" === FF.type ? `BigInt must be ${FF.exact?"exactly":FF.inclusive?"less than or equal to":"less than"} ${FF.maximum}` : "date" === FF.type ? `Date must be ${FF.exact?"exactly":FF.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(FF.maximum))}` : "Invalid input";
          break;
        case JF.custom:
          yF = "Invalid input";
          break;
        case JF.invalid_intersection_types:
          yF = "Intersection results could not be merged";
          break;
        case JF.not_multiple_of:
          yF = `Number must be a multiple of ${FF.multipleOf}`;
          break;
        case JF.not_finite:
          yF = "Number must be finite";
          break;
        default:
          yF = LF.defaultError, uF.assertNever(FF)
      }
      return {
        message: yF
      }
    };
    let bF = eF;

    function vF() {
      return bF
    }
    const QF = FF => {
      const {
        data: LF,
        path: yF,
        errorMaps: EF,
        issueData: VF
      } = FF, UF = [...yF, ...VF.path || []], ZF = {
        ...VF,
        path: UF
      };
      if (void 0 !== VF.message) return {
        ...VF,
        path: UF,
        message: VF.message
      };
      let pF = "";
      const uF = EF.filter((FF => !!FF)).slice().reverse();
      for (const HF of uF) pF = HF(ZF, {
        data: LF,
        defaultError: pF
      }).message;
      return {
        ...VF,
        path: UF,
        message: pF
      }
    };

    function MF(FF, LF) {
      const yF = vF(),
        EF = QF({
          issueData: LF,
          data: FF.data,
          path: FF.path,
          errorMaps: [FF.common.contextualErrorMap, FF.schemaErrorMap, yF, yF === eF ? void 0 : eF].filter((FF => !!FF))
        });
      FF.common.issues.push(EF)
    }
    class wF {
      constructor() {
        this.value = "valid"
      }
      FW() {
        "valid" === this.value && (this.value = "FW")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(FF, LF) {
        const yF = [];
        for (const EF of LF) {
          if ("aborted" === EF.status) return aF;
          "FW" === EF.status && FF.FW(), yF.push(EF.value)
        }
        return {
          status: FF.value,
          value: yF
        }
      }
      static async mergeObjectAsync(FF, LF) {
        const yF = [];
        for (const EF of LF) {
          const FF = await EF.key,
            LF = await EF.value;
          yF.push({
            key: FF,
            value: LF
          })
        }
        return wF.mergeObjectSync(FF, yF)
      }
      static mergeObjectSync(FF, LF) {
        const yF = {};
        for (const EF of LF) {
          const {
            key: LF,
            value: VF
          } = EF;
          if ("aborted" === LF.status) return aF;
          if ("aborted" === VF.status) return aF;
          "FW" === LF.status && FF.FW(), "FW" === VF.status && FF.FW(), "__proto__" === LF.value || "undefined" === typeof VF.value && !EF.alwaysSet || (yF[LF.value] = VF.value)
        }
        return {
          status: FF.value,
          value: yF
        }
      }
    }
    const aF = Object.freeze({
        status: "aborted"
      }),
      RF = FF => ({
        status: "FW",
        value: FF
      }),
      qF = FF => ({
        status: "valid",
        value: FF
      }),
      gF = FF => "aborted" === FF.status,
      fF = FF => "FW" === FF.status,
      tF = FF => "valid" === FF.status,
      XF = FF => "undefined" !== typeof Promise && FF instanceof Promise;

    function kF(FF, LF, yF, EF) {
      if ("function" === typeof LF ? FF !== LF || !EF : !LF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return LF.get(FF)
    }

    function PF(FF, LF, yF, EF, VF) {
      if ("function" === typeof LF ? FF !== LF || !VF : !LF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return LF.set(FF, yF), yF
    }
    var nF, IF, DF;
    "function" === typeof SuppressedError && SuppressedError,
      function(FF) {
        FF.errToObj = FF => "string" === typeof FF ? {
          message: FF
        } : FF || {}, FF.toString = FF => "string" === typeof FF ? FF : null === FF || void 0 === FF ? void 0 : FF.message
      }(nF || (nF = {}));
    class WF {
      constructor(FF, LF, yF, EF) {
        this._cachedPath = [], this.parent = FF, this.data = LF, this._path = yF, this._key = EF
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const KF = (FF, LF) => {
      if (tF(LF)) return {
        success: !0,
        data: LF.value
      };
      if (!FF.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const LF = new GF(FF.common.issues);
          return this._error = LF, this._error
        }
      }
    };

    function cF(FF) {
      if (!FF) return {};
      const {
        errorMap: LF,
        invalid_type_error: yF,
        required_error: EF,
        description: VF
      } = FF;
      if (LF && (yF || EF)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (LF) return {
        errorMap: LF,
        description: VF
      };
      return {
        errorMap: (LF, VF) => {
          var UF, ZF;
          const {
            message: pF
          } = FF;
          return "invalid_enum_value" === LF.code ? {
            message: null !== pF && void 0 !== pF ? pF : VF.defaultError
          } : "undefined" === typeof VF.data ? {
            message: null !== (UF = null !== pF && void 0 !== pF ? pF : EF) && void 0 !== UF ? UF : VF.defaultError
          } : "invalid_type" !== LF.code ? {
            message: VF.defaultError
          } : {
            message: null !== (ZF = null !== pF && void 0 !== pF ? pF : yF) && void 0 !== ZF ? ZF : VF.defaultError
          }
        },
        description: VF
      }
    }
    class mF {
      constructor(FF) {
        this.spa = this.safeParseAsync, this._def = FF, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(FF) {
        return CF(FF.data)
      }
      _getOrReturnCtx(FF, LF) {
        return LF || {
          common: FF.parent.common,
          data: FF.data,
          parsedType: CF(FF.data),
          schemaErrorMap: this._def.errorMap,
          path: FF.path,
          parent: FF.parent
        }
      }
      _processInputParams(FF) {
        return {
          status: new wF,
          ctx: {
            common: FF.parent.common,
            data: FF.data,
            parsedType: CF(FF.data),
            schemaErrorMap: this._def.errorMap,
            path: FF.path,
            parent: FF.parent
          }
        }
      }
      _parseSync(FF) {
        const LF = this._parse(FF);
        if (XF(LF)) throw new Error("Synchronous parse encountered promise.");
        return LF
      }
      _parseAsync(FF) {
        const LF = this._parse(FF);
        return Promise.resolve(LF)
      }
      parse(FF, LF) {
        const yF = this.safeParse(FF, LF);
        if (yF.success) return yF.data;
        throw yF.error
      }
      safeParse(FF, LF) {
        var yF;
        const EF = {
            common: {
              issues: [],
              async: null !== (yF = null === LF || void 0 === LF ? void 0 : LF.async) && void 0 !== yF && yF,
              contextualErrorMap: null === LF || void 0 === LF ? void 0 : LF.errorMap
            },
            path: (null === LF || void 0 === LF ? void 0 : LF.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: FF,
            parsedType: CF(FF)
          },
          VF = this._parseSync({
            data: FF,
            path: EF.path,
            parent: EF
          });
        return KF(EF, VF)
      }
      async parseAsync(FF, LF) {
        const yF = await this.safeParseAsync(FF, LF);
        if (yF.success) return yF.data;
        throw yF.error
      }
      async safeParseAsync(FF, LF) {
        const yF = {
            common: {
              issues: [],
              contextualErrorMap: null === LF || void 0 === LF ? void 0 : LF.errorMap,
              async: !0
            },
            path: (null === LF || void 0 === LF ? void 0 : LF.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: FF,
            parsedType: CF(FF)
          },
          EF = this._parse({
            data: FF,
            path: yF.path,
            parent: yF
          }),
          VF = await (XF(EF) ? EF : Promise.resolve(EF));
        return KF(yF, VF)
      }
      refine(FF, LF) {
        const yF = FF => "string" === typeof LF || "undefined" === typeof LF ? {
          message: LF
        } : "function" === typeof LF ? LF(FF) : LF;
        return this._refinement(((LF, EF) => {
          const VF = FF(LF),
            UF = () => EF.addIssue({
              code: JF.custom,
              ...yF(LF)
            });
          return "undefined" !== typeof Promise && VF instanceof Promise ? VF.then((FF => !!FF || (UF(), !1))) : !!VF || (UF(), !1)
        }))
      }
      refinement(FF, LF) {
        return this._refinement(((yF, EF) => !!FF(yF) || (EF.addIssue("function" === typeof LF ? LF(yF, EF) : LF), !1)))
      }
      _refinement(FF) {
        return new WL({
          schema: this,
          typeName: jL.ZodEffects,
          effect: {
            type: "refinement",
            refinement: FF
          }
        })
      }
      superRefine(FF) {
        return this._refinement(FF)
      }
      optional() {
        return KL.create(this, this._def)
      }
      nullable() {
        return cL.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return GL.create(this, this._def)
      }
      promise() {
        return DL.create(this, this._def)
      }
      or(FF) {
        return vL.create([this, FF], this._def)
      }
      and(FF) {
        return aL.create(this, FF, this._def)
      }
      transform(FF) {
        return new WL({
          ...cF(this._def),
          schema: this,
          typeName: jL.ZodEffects,
          effect: {
            type: "transform",
            transform: FF
          }
        })
      }
      default (FF) {
        const LF = "function" === typeof FF ? FF : () => FF;
        return new mL({
          ...cF(this._def),
          innerType: this,
          defaultValue: LF,
          typeName: jL.ZodDefault
        })
      }
      brand() {
        return new oL({
          typeName: jL.ZodBranded,
          type: this,
          ...cF(this._def)
        })
      } catch (FF) {
        const LF = "function" === typeof FF ? FF : () => FF;
        return new hL({
          ...cF(this._def),
          innerType: this,
          catchValue: LF,
          typeName: jL.ZodCatch
        })
      }
      describe(FF) {
        return new(0, this.constructor)({
          ...this._def,
          description: FF
        })
      }
      pipe(FF) {
        return sL.create(this, FF)
      }
      readonly() {
        return SL.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const hF = /^c[^\s-]{8,}$/i,
      zF = /^[0-9a-z]+$/,
      BF = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      oF = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      sF = /^[a-z0-9_-]{21}$/i,
      SF = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      lF = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let OF;
    const jF = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      YF = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      xF = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      TF = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      iF = new RegExp(`^${TF}$`);

    function dF(FF) {
      let LF = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return FF.precision ? LF = `${LF}\\.\\d{${FF.precision}}` : null == FF.precision && (LF = `${LF}(\\.\\d+)?`), LF
    }

    function FL(FF) {
      let LF = `${TF}T${dF(FF)}`;
      const yF = [];
      return yF.push(FF.local ? "Z?" : "Z"), FF.offset && yF.push("([+-]\\d{2}:?\\d{2})"), LF = `${LF}(${yF.join("|")})`, new RegExp(`^${LF}$`)
    }

    function LL(FF, LF) {
      return !("v4" !== LF && LF || !jF.test(FF)) || !("v6" !== LF && LF || !YF.test(FF))
    }
    class yL extends mF {
      _parse(FF) {
        this._def.coerce && (FF.data = String(FF.data));
        if (this._getType(FF) !== AF.string) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.string,
            received: LF.parsedType
          }), aF
        }
        const LF = new wF;
        let yF;
        for (const VF of this._def.checks)
          if ("min" === VF.kind) FF.data.length < VF.value && (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
            code: JF.too_small,
            minimum: VF.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: VF.message
          }), LF.FW());
          else if ("max" === VF.kind) FF.data.length > VF.value && (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          code: JF.too_big,
          maximum: VF.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: VF.message
        }), LF.FW());
        else if ("length" === VF.kind) {
          const EF = FF.data.length > VF.value,
            UF = FF.data.length < VF.value;
          (EF || UF) && (yF = this._getOrReturnCtx(FF, yF), EF ? MF(yF, {
            code: JF.too_big,
            maximum: VF.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: VF.message
          }) : UF && MF(yF, {
            code: JF.too_small,
            minimum: VF.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: VF.message
          }), LF.FW())
        } else if ("email" === VF.kind) lF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "email",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("emoji" === VF.kind) OF || (OF = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), OF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "emoji",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("uuid" === VF.kind) oF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "uuid",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("nanoid" === VF.kind) sF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "nanoid",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("cuid" === VF.kind) hF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "cuid",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("cuid2" === VF.kind) zF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "cuid2",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("ulid" === VF.kind) BF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "ulid",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW());
        else if ("url" === VF.kind) try {
          new URL(FF.data)
        } catch (EF) {
          yF = this._getOrReturnCtx(FF, yF), MF(yF, {
            validation: "url",
            code: JF.invalid_string,
            message: VF.message
          }), LF.FW()
        } else if ("regex" === VF.kind) {
          VF.regex.lastIndex = 0;
          VF.regex.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
            validation: "regex",
            code: JF.invalid_string,
            message: VF.message
          }), LF.FW())
        } else if ("trim" === VF.kind) FF.data = FF.data.trim();
        else if ("includes" === VF.kind) FF.data.includes(VF.value, VF.position) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          code: JF.invalid_string,
          validation: {
            includes: VF.value,
            position: VF.position
          },
          message: VF.message
        }), LF.FW());
        else if ("toLowerCase" === VF.kind) FF.data = FF.data.toLowerCase();
        else if ("toUpperCase" === VF.kind) FF.data = FF.data.toUpperCase();
        else if ("startsWith" === VF.kind) FF.data.startsWith(VF.value) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          code: JF.invalid_string,
          validation: {
            startsWith: VF.value
          },
          message: VF.message
        }), LF.FW());
        else if ("endsWith" === VF.kind) FF.data.endsWith(VF.value) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          code: JF.invalid_string,
          validation: {
            endsWith: VF.value
          },
          message: VF.message
        }), LF.FW());
        else if ("datetime" === VF.kind) {
          FL(VF).test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
            code: JF.invalid_string,
            validation: "datetime",
            message: VF.message
          }), LF.FW())
        } else if ("date" === VF.kind) {
          iF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
            code: JF.invalid_string,
            validation: "date",
            message: VF.message
          }), LF.FW())
        } else if ("time" === VF.kind) {
          new RegExp(`^${dF(VF)}$`).test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
            code: JF.invalid_string,
            validation: "time",
            message: VF.message
          }), LF.FW())
        } else "duration" === VF.kind ? SF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "duration",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW()) : "ip" === VF.kind ? LL(FF.data, VF.version) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "ip",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW()) : "base64" === VF.kind ? xF.test(FF.data) || (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          validation: "base64",
          code: JF.invalid_string,
          message: VF.message
        }), LF.FW()) : uF.assertNever(VF);
        return {
          status: LF.value,
          value: FF.data
        }
      }
      _regex(FF, LF, yF) {
        return this.refinement((LF => FF.test(LF)), {
          validation: LF,
          code: JF.invalid_string,
          ...nF.errToObj(yF)
        })
      }
      _addCheck(FF) {
        return new yL({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      email(FF) {
        return this._addCheck({
          kind: "email",
          ...nF.errToObj(FF)
        })
      }
      url(FF) {
        return this._addCheck({
          kind: "url",
          ...nF.errToObj(FF)
        })
      }
      emoji(FF) {
        return this._addCheck({
          kind: "emoji",
          ...nF.errToObj(FF)
        })
      }
      uuid(FF) {
        return this._addCheck({
          kind: "uuid",
          ...nF.errToObj(FF)
        })
      }
      nanoid(FF) {
        return this._addCheck({
          kind: "nanoid",
          ...nF.errToObj(FF)
        })
      }
      cuid(FF) {
        return this._addCheck({
          kind: "cuid",
          ...nF.errToObj(FF)
        })
      }
      cuid2(FF) {
        return this._addCheck({
          kind: "cuid2",
          ...nF.errToObj(FF)
        })
      }
      ulid(FF) {
        return this._addCheck({
          kind: "ulid",
          ...nF.errToObj(FF)
        })
      }
      base64(FF) {
        return this._addCheck({
          kind: "base64",
          ...nF.errToObj(FF)
        })
      }
      ip(FF) {
        return this._addCheck({
          kind: "ip",
          ...nF.errToObj(FF)
        })
      }
      datetime(FF) {
        var LF, yF;
        return "string" === typeof FF ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: FF
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === FF || void 0 === FF ? void 0 : FF.precision) ? null : null === FF || void 0 === FF ? void 0 : FF.precision,
          offset: null !== (LF = null === FF || void 0 === FF ? void 0 : FF.offset) && void 0 !== LF && LF,
          local: null !== (yF = null === FF || void 0 === FF ? void 0 : FF.local) && void 0 !== yF && yF,
          ...nF.errToObj(null === FF || void 0 === FF ? void 0 : FF.message)
        })
      }
      date(FF) {
        return this._addCheck({
          kind: "date",
          message: FF
        })
      }
      time(FF) {
        return "string" === typeof FF ? this._addCheck({
          kind: "time",
          precision: null,
          message: FF
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === FF || void 0 === FF ? void 0 : FF.precision) ? null : null === FF || void 0 === FF ? void 0 : FF.precision,
          ...nF.errToObj(null === FF || void 0 === FF ? void 0 : FF.message)
        })
      }
      duration(FF) {
        return this._addCheck({
          kind: "duration",
          ...nF.errToObj(FF)
        })
      }
      regex(FF, LF) {
        return this._addCheck({
          kind: "regex",
          regex: FF,
          ...nF.errToObj(LF)
        })
      }
      includes(FF, LF) {
        return this._addCheck({
          kind: "includes",
          value: FF,
          position: null === LF || void 0 === LF ? void 0 : LF.position,
          ...nF.errToObj(null === LF || void 0 === LF ? void 0 : LF.message)
        })
      }
      startsWith(FF, LF) {
        return this._addCheck({
          kind: "startsWith",
          value: FF,
          ...nF.errToObj(LF)
        })
      }
      endsWith(FF, LF) {
        return this._addCheck({
          kind: "endsWith",
          value: FF,
          ...nF.errToObj(LF)
        })
      }
      min(FF, LF) {
        return this._addCheck({
          kind: "min",
          value: FF,
          ...nF.errToObj(LF)
        })
      }
      max(FF, LF) {
        return this._addCheck({
          kind: "max",
          value: FF,
          ...nF.errToObj(LF)
        })
      }
      length(FF, LF) {
        return this._addCheck({
          kind: "length",
          value: FF,
          ...nF.errToObj(LF)
        })
      }
      nonempty(FF) {
        return this.min(1, nF.errToObj(FF))
      }
      trim() {
        return new yL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new yL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new yL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((FF => "datetime" === FF.kind))
      }
      get isDate() {
        return !!this._def.checks.find((FF => "date" === FF.kind))
      }
      get isTime() {
        return !!this._def.checks.find((FF => "time" === FF.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((FF => "duration" === FF.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((FF => "email" === FF.kind))
      }
      get isURL() {
        return !!this._def.checks.find((FF => "url" === FF.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((FF => "emoji" === FF.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((FF => "uuid" === FF.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((FF => "nanoid" === FF.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((FF => "cuid" === FF.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((FF => "cuid2" === FF.kind))
      }
      get isULID() {
        return !!this._def.checks.find((FF => "ulid" === FF.kind))
      }
      get isIP() {
        return !!this._def.checks.find((FF => "ip" === FF.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((FF => "base64" === FF.kind))
      }
      get minLength() {
        let FF = null;
        for (const LF of this._def.checks) "min" === LF.kind && (null === FF || LF.value > FF) && (FF = LF.value);
        return FF
      }
      get maxLength() {
        let FF = null;
        for (const LF of this._def.checks) "max" === LF.kind && (null === FF || LF.value < FF) && (FF = LF.value);
        return FF
      }
    }

    function EL(FF, LF) {
      const yF = (FF.toString().split(".")[1] || "").length,
        EF = (LF.toString().split(".")[1] || "").length,
        VF = yF > EF ? yF : EF;
      return parseInt(FF.toFixed(VF).replace(".", "")) % parseInt(LF.toFixed(VF).replace(".", "")) / Math.pow(10, VF)
    }
    yL.create = FF => {
      var LF;
      return new yL({
        checks: [],
        typeName: jL.ZodString,
        coerce: null !== (LF = null === FF || void 0 === FF ? void 0 : FF.coerce) && void 0 !== LF && LF,
        ...cF(FF)
      })
    };
    class VL extends mF {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(FF) {
        this._def.coerce && (FF.data = Number(FF.data));
        if (this._getType(FF) !== AF.number) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.number,
            received: LF.parsedType
          }), aF
        }
        let LF;
        const yF = new wF;
        for (const EF of this._def.checks)
          if ("int" === EF.kind) uF.isInteger(FF.data) || (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
            code: JF.invalid_type,
            expected: "integer",
            received: "float",
            message: EF.message
          }), yF.FW());
          else if ("min" === EF.kind) {
          (EF.inclusive ? FF.data < EF.value : FF.data <= EF.value) && (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
            code: JF.too_small,
            minimum: EF.value,
            type: "number",
            inclusive: EF.inclusive,
            exact: !1,
            message: EF.message
          }), yF.FW())
        } else if ("max" === EF.kind) {
          (EF.inclusive ? FF.data > EF.value : FF.data >= EF.value) && (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
            code: JF.too_big,
            maximum: EF.value,
            type: "number",
            inclusive: EF.inclusive,
            exact: !1,
            message: EF.message
          }), yF.FW())
        } else "multipleOf" === EF.kind ? 0 !== EL(FF.data, EF.value) && (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
          code: JF.not_multiple_of,
          multipleOf: EF.value,
          message: EF.message
        }), yF.FW()) : "finite" === EF.kind ? Number.isFinite(FF.data) || (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
          code: JF.not_finite,
          message: EF.message
        }), yF.FW()) : uF.assertNever(EF);
        return {
          status: yF.value,
          value: FF.data
        }
      }
      gte(FF, LF) {
        return this.setLimit("min", FF, !0, nF.toString(LF))
      }
      gt(FF, LF) {
        return this.setLimit("min", FF, !1, nF.toString(LF))
      }
      lte(FF, LF) {
        return this.setLimit("max", FF, !0, nF.toString(LF))
      }
      lt(FF, LF) {
        return this.setLimit("max", FF, !1, nF.toString(LF))
      }
      setLimit(FF, LF, yF, EF) {
        return new VL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: FF,
            value: LF,
            inclusive: yF,
            message: nF.toString(EF)
          }]
        })
      }
      _addCheck(FF) {
        return new VL({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      int(FF) {
        return this._addCheck({
          kind: "int",
          message: nF.toString(FF)
        })
      }
      positive(FF) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: nF.toString(FF)
        })
      }
      negative(FF) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: nF.toString(FF)
        })
      }
      nonpositive(FF) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: nF.toString(FF)
        })
      }
      nonnegative(FF) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: nF.toString(FF)
        })
      }
      multipleOf(FF, LF) {
        return this._addCheck({
          kind: "multipleOf",
          value: FF,
          message: nF.toString(LF)
        })
      }
      finite(FF) {
        return this._addCheck({
          kind: "finite",
          message: nF.toString(FF)
        })
      }
      safe(FF) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: nF.toString(FF)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: nF.toString(FF)
        })
      }
      get minValue() {
        let FF = null;
        for (const LF of this._def.checks) "min" === LF.kind && (null === FF || LF.value > FF) && (FF = LF.value);
        return FF
      }
      get maxValue() {
        let FF = null;
        for (const LF of this._def.checks) "max" === LF.kind && (null === FF || LF.value < FF) && (FF = LF.value);
        return FF
      }
      get isInt() {
        return !!this._def.checks.find((FF => "int" === FF.kind || "multipleOf" === FF.kind && uF.isInteger(FF.value)))
      }
      get isFinite() {
        let FF = null,
          LF = null;
        for (const yF of this._def.checks) {
          if ("finite" === yF.kind || "int" === yF.kind || "multipleOf" === yF.kind) return !0;
          "min" === yF.kind ? (null === LF || yF.value > LF) && (LF = yF.value) : "max" === yF.kind && (null === FF || yF.value < FF) && (FF = yF.value)
        }
        return Number.isFinite(LF) && Number.isFinite(FF)
      }
    }
    VL.create = FF => new VL({
      checks: [],
      typeName: jL.ZodNumber,
      coerce: (null === FF || void 0 === FF ? void 0 : FF.coerce) || !1,
      ...cF(FF)
    });
    class UL extends mF {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(FF) {
        this._def.coerce && (FF.data = BigInt(FF.data));
        if (this._getType(FF) !== AF.bigint) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.bigint,
            received: LF.parsedType
          }), aF
        }
        let LF;
        const yF = new wF;
        for (const EF of this._def.checks)
          if ("min" === EF.kind) {
            (EF.inclusive ? FF.data < EF.value : FF.data <= EF.value) && (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
              code: JF.too_small,
              type: "bigint",
              minimum: EF.value,
              inclusive: EF.inclusive,
              message: EF.message
            }), yF.FW())
          } else if ("max" === EF.kind) {
          (EF.inclusive ? FF.data > EF.value : FF.data >= EF.value) && (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
            code: JF.too_big,
            type: "bigint",
            maximum: EF.value,
            inclusive: EF.inclusive,
            message: EF.message
          }), yF.FW())
        } else "multipleOf" === EF.kind ? FF.data % EF.value !== BigInt(0) && (LF = this._getOrReturnCtx(FF, LF), MF(LF, {
          code: JF.not_multiple_of,
          multipleOf: EF.value,
          message: EF.message
        }), yF.FW()) : uF.assertNever(EF);
        return {
          status: yF.value,
          value: FF.data
        }
      }
      gte(FF, LF) {
        return this.setLimit("min", FF, !0, nF.toString(LF))
      }
      gt(FF, LF) {
        return this.setLimit("min", FF, !1, nF.toString(LF))
      }
      lte(FF, LF) {
        return this.setLimit("max", FF, !0, nF.toString(LF))
      }
      lt(FF, LF) {
        return this.setLimit("max", FF, !1, nF.toString(LF))
      }
      setLimit(FF, LF, yF, EF) {
        return new UL({
          ...this._def,
          checks: [...this._def.checks, {
            kind: FF,
            value: LF,
            inclusive: yF,
            message: nF.toString(EF)
          }]
        })
      }
      _addCheck(FF) {
        return new UL({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      positive(FF) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: nF.toString(FF)
        })
      }
      negative(FF) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: nF.toString(FF)
        })
      }
      nonpositive(FF) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: nF.toString(FF)
        })
      }
      nonnegative(FF) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: nF.toString(FF)
        })
      }
      multipleOf(FF, LF) {
        return this._addCheck({
          kind: "multipleOf",
          value: FF,
          message: nF.toString(LF)
        })
      }
      get minValue() {
        let FF = null;
        for (const LF of this._def.checks) "min" === LF.kind && (null === FF || LF.value > FF) && (FF = LF.value);
        return FF
      }
      get maxValue() {
        let FF = null;
        for (const LF of this._def.checks) "max" === LF.kind && (null === FF || LF.value < FF) && (FF = LF.value);
        return FF
      }
    }
    UL.create = FF => {
      var LF;
      return new UL({
        checks: [],
        typeName: jL.ZodBigInt,
        coerce: null !== (LF = null === FF || void 0 === FF ? void 0 : FF.coerce) && void 0 !== LF && LF,
        ...cF(FF)
      })
    };
    class ZL extends mF {
      _parse(FF) {
        this._def.coerce && (FF.data = Boolean(FF.data));
        if (this._getType(FF) !== AF.boolean) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.boolean,
            received: LF.parsedType
          }), aF
        }
        return qF(FF.data)
      }
    }
    ZL.create = FF => new ZL({
      typeName: jL.ZodBoolean,
      coerce: (null === FF || void 0 === FF ? void 0 : FF.coerce) || !1,
      ...cF(FF)
    });
    class pL extends mF {
      _parse(FF) {
        this._def.coerce && (FF.data = new Date(FF.data));
        if (this._getType(FF) !== AF.date) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.date,
            received: LF.parsedType
          }), aF
        }
        if (isNaN(FF.data.getTime())) {
          return MF(this._getOrReturnCtx(FF), {
            code: JF.invalid_date
          }), aF
        }
        const LF = new wF;
        let yF;
        for (const EF of this._def.checks) "min" === EF.kind ? FF.data.getTime() < EF.value && (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          code: JF.too_small,
          message: EF.message,
          inclusive: !0,
          exact: !1,
          minimum: EF.value,
          type: "date"
        }), LF.FW()) : "max" === EF.kind ? FF.data.getTime() > EF.value && (yF = this._getOrReturnCtx(FF, yF), MF(yF, {
          code: JF.too_big,
          message: EF.message,
          inclusive: !0,
          exact: !1,
          maximum: EF.value,
          type: "date"
        }), LF.FW()) : uF.assertNever(EF);
        return {
          status: LF.value,
          value: new Date(FF.data.getTime())
        }
      }
      _addCheck(FF) {
        return new pL({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      min(FF, LF) {
        return this._addCheck({
          kind: "min",
          value: FF.getTime(),
          message: nF.toString(LF)
        })
      }
      max(FF, LF) {
        return this._addCheck({
          kind: "max",
          value: FF.getTime(),
          message: nF.toString(LF)
        })
      }
      get minDate() {
        let FF = null;
        for (const LF of this._def.checks) "min" === LF.kind && (null === FF || LF.value > FF) && (FF = LF.value);
        return null != FF ? new Date(FF) : null
      }
      get maxDate() {
        let FF = null;
        for (const LF of this._def.checks) "max" === LF.kind && (null === FF || LF.value < FF) && (FF = LF.value);
        return null != FF ? new Date(FF) : null
      }
    }
    pL.create = FF => new pL({
      checks: [],
      coerce: (null === FF || void 0 === FF ? void 0 : FF.coerce) || !1,
      typeName: jL.ZodDate,
      ...cF(FF)
    });
    class uL extends mF {
      _parse(FF) {
        if (this._getType(FF) !== AF.symbol) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.symbol,
            received: LF.parsedType
          }), aF
        }
        return qF(FF.data)
      }
    }
    uL.create = FF => new uL({
      typeName: jL.ZodSymbol,
      ...cF(FF)
    });
    class HL extends mF {
      _parse(FF) {
        if (this._getType(FF) !== AF.undefined) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.undefined,
            received: LF.parsedType
          }), aF
        }
        return qF(FF.data)
      }
    }
    HL.create = FF => new HL({
      typeName: jL.ZodUndefined,
      ...cF(FF)
    });
    class NL extends mF {
      _parse(FF) {
        if (this._getType(FF) !== AF.null) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.null,
            received: LF.parsedType
          }), aF
        }
        return qF(FF.data)
      }
    }
    NL.create = FF => new NL({
      typeName: jL.ZodNull,
      ...cF(FF)
    });
    class rL extends mF {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(FF) {
        return qF(FF.data)
      }
    }
    rL.create = FF => new rL({
      typeName: jL.ZodAny,
      ...cF(FF)
    });
    class AL extends mF {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(FF) {
        return qF(FF.data)
      }
    }
    AL.create = FF => new AL({
      typeName: jL.ZodUnknown,
      ...cF(FF)
    });
    class CL extends mF {
      _parse(FF) {
        const LF = this._getOrReturnCtx(FF);
        return MF(LF, {
          code: JF.invalid_type,
          expected: AF.never,
          received: LF.parsedType
        }), aF
      }
    }
    CL.create = FF => new CL({
      typeName: jL.ZodNever,
      ...cF(FF)
    });
    class JL extends mF {
      _parse(FF) {
        if (this._getType(FF) !== AF.undefined) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.void,
            received: LF.parsedType
          }), aF
        }
        return qF(FF.data)
      }
    }
    JL.create = FF => new JL({
      typeName: jL.ZodVoid,
      ...cF(FF)
    });
    class GL extends mF {
      _parse(FF) {
        const {
          ctx: LF,
          status: yF
        } = this._processInputParams(FF), EF = this._def;
        if (LF.parsedType !== AF.array) return MF(LF, {
          code: JF.invalid_type,
          expected: AF.array,
          received: LF.parsedType
        }), aF;
        if (null !== EF.exactLength) {
          const FF = LF.data.length > EF.exactLength.value,
            VF = LF.data.length < EF.exactLength.value;
          (FF || VF) && (MF(LF, {
            code: FF ? JF.too_big : JF.too_small,
            minimum: VF ? EF.exactLength.value : void 0,
            maximum: FF ? EF.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: EF.exactLength.message
          }), yF.FW())
        }
        if (null !== EF.minLength && LF.data.length < EF.minLength.value && (MF(LF, {
            code: JF.too_small,
            minimum: EF.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: EF.minLength.message
          }), yF.FW()), null !== EF.maxLength && LF.data.length > EF.maxLength.value && (MF(LF, {
            code: JF.too_big,
            maximum: EF.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: EF.maxLength.message
          }), yF.FW()), LF.common.async) return Promise.all([...LF.data].map(((FF, yF) => EF.type._parseAsync(new WF(LF, FF, LF.path, yF))))).then((FF => wF.mergeArray(yF, FF)));
        const VF = [...LF.data].map(((FF, yF) => EF.type._parseSync(new WF(LF, FF, LF.path, yF))));
        return wF.mergeArray(yF, VF)
      }
      get element() {
        return this._def.type
      }
      min(FF, LF) {
        return new GL({
          ...this._def,
          minLength: {
            value: FF,
            message: nF.toString(LF)
          }
        })
      }
      max(FF, LF) {
        return new GL({
          ...this._def,
          maxLength: {
            value: FF,
            message: nF.toString(LF)
          }
        })
      }
      length(FF, LF) {
        return new GL({
          ...this._def,
          exactLength: {
            value: FF,
            message: nF.toString(LF)
          }
        })
      }
      nonempty(FF) {
        return this.min(1, FF)
      }
    }

    function eL(FF) {
      if (FF instanceof bL) {
        const LF = {};
        for (const yF in FF.shape) {
          const EF = FF.shape[yF];
          LF[yF] = KL.create(eL(EF))
        }
        return new bL({
          ...FF._def,
          shape: () => LF
        })
      }
      return FF instanceof GL ? new GL({
        ...FF._def,
        type: eL(FF.element)
      }) : FF instanceof KL ? KL.create(eL(FF.unwrap())) : FF instanceof cL ? cL.create(eL(FF.unwrap())) : FF instanceof RL ? RL.create(FF.items.map((FF => eL(FF)))) : FF
    }
    GL.create = (FF, LF) => new GL({
      type: FF,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: jL.ZodArray,
      ...cF(LF)
    });
    class bL extends mF {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const FF = this._def.shape(),
          LF = uF.objectKeys(FF);
        return this._cached = {
          shape: FF,
          keys: LF
        }
      }
      _parse(FF) {
        if (this._getType(FF) !== AF.object) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.object,
            received: LF.parsedType
          }), aF
        }
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF), {
          shape: EF,
          keys: VF
        } = this._getCached(), UF = [];
        if (!(this._def.catchall instanceof CL && "strip" === this._def.unknownKeys))
          for (const pF in yF.data) VF.includes(pF) || UF.push(pF);
        const ZF = [];
        for (const pF of VF) {
          const FF = EF[pF],
            LF = yF.data[pF];
          ZF.push({
            key: {
              status: "valid",
              value: pF
            },
            value: FF._parse(new WF(yF, LF, yF.path, pF)),
            alwaysSet: pF in yF.data
          })
        }
        if (this._def.catchall instanceof CL) {
          const FF = this._def.unknownKeys;
          if ("passthrough" === FF)
            for (const LF of UF) ZF.push({
              key: {
                status: "valid",
                value: LF
              },
              value: {
                status: "valid",
                value: yF.data[LF]
              }
            });
          else if ("strict" === FF) UF.length > 0 && (MF(yF, {
            code: JF.unrecognized_keys,
            keys: UF
          }), LF.FW());
          else if ("strip" !== FF) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const FF = this._def.catchall;
          for (const LF of UF) {
            const EF = yF.data[LF];
            ZF.push({
              key: {
                status: "valid",
                value: LF
              },
              value: FF._parse(new WF(yF, EF, yF.path, LF)),
              alwaysSet: LF in yF.data
            })
          }
        }
        return yF.common.async ? Promise.resolve().then((async () => {
          const FF = [];
          for (const LF of ZF) {
            const yF = await LF.key,
              EF = await LF.value;
            FF.push({
              key: yF,
              value: EF,
              alwaysSet: LF.alwaysSet
            })
          }
          return FF
        })).then((FF => wF.mergeObjectSync(LF, FF))) : wF.mergeObjectSync(LF, ZF)
      }
      get shape() {
        return this._def.shape()
      }
      strict(FF) {
        return nF.errToObj, new bL({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== FF ? {
            errorMap: (LF, yF) => {
              var EF, VF, UF, ZF;
              const pF = null !== (UF = null === (VF = (EF = this._def).errorMap) || void 0 === VF ? void 0 : VF.call(EF, LF, yF).message) && void 0 !== UF ? UF : yF.defaultError;
              return "unrecognized_keys" === LF.code ? {
                message: null !== (ZF = nF.errToObj(FF).message) && void 0 !== ZF ? ZF : pF
              } : {
                message: pF
              }
            }
          } : {}
        })
      }
      strip() {
        return new bL({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new bL({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(FF) {
        return new bL({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...FF
          })
        })
      }
      merge(FF) {
        return new bL({
          unknownKeys: FF._def.unknownKeys,
          catchall: FF._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...FF._def.shape()
          }),
          typeName: jL.ZodObject
        })
      }
      setKey(FF, LF) {
        return this.augment({
          [FF]: LF
        })
      }
      catchall(FF) {
        return new bL({
          ...this._def,
          catchall: FF
        })
      }
      EJ(FF) {
        const LF = {};
        return uF.objectKeys(FF).forEach((yF => {
          FF[yF] && this.shape[yF] && (LF[yF] = this.shape[yF])
        })), new bL({
          ...this._def,
          shape: () => LF
        })
      }
      omit(FF) {
        const LF = {};
        return uF.objectKeys(this.shape).forEach((yF => {
          FF[yF] || (LF[yF] = this.shape[yF])
        })), new bL({
          ...this._def,
          shape: () => LF
        })
      }
      deepPartial() {
        return eL(this)
      }
      partial(FF) {
        const LF = {};
        return uF.objectKeys(this.shape).forEach((yF => {
          const EF = this.shape[yF];
          FF && !FF[yF] ? LF[yF] = EF : LF[yF] = EF.optional()
        })), new bL({
          ...this._def,
          shape: () => LF
        })
      }
      required(FF) {
        const LF = {};
        return uF.objectKeys(this.shape).forEach((yF => {
          if (FF && !FF[yF]) LF[yF] = this.shape[yF];
          else {
            let FF = this.shape[yF];
            for (; FF instanceof KL;) FF = FF._def.innerType;
            LF[yF] = FF
          }
        })), new bL({
          ...this._def,
          shape: () => LF
        })
      }
      keyof() {
        return PL(uF.objectKeys(this.shape))
      }
    }
    bL.create = (FF, LF) => new bL({
      shape: () => FF,
      unknownKeys: "strip",
      catchall: CL.create(),
      typeName: jL.ZodObject,
      ...cF(LF)
    }), bL.strictCreate = (FF, LF) => new bL({
      shape: () => FF,
      unknownKeys: "strict",
      catchall: CL.create(),
      typeName: jL.ZodObject,
      ...cF(LF)
    }), bL.lazycreate = (FF, LF) => new bL({
      shape: FF,
      unknownKeys: "strip",
      catchall: CL.create(),
      typeName: jL.ZodObject,
      ...cF(LF)
    });
    class vL extends mF {
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF), yF = this._def.options;
        if (LF.common.async) return Promise.all(yF.map((async FF => {
          const yF = {
            ...LF,
            common: {
              ...LF.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await FF._parseAsync({
              data: LF.data,
              path: LF.path,
              parent: yF
            }),
            ctx: yF
          }
        }))).then((function(FF) {
          for (const LF of FF)
            if ("valid" === LF.result.status) return LF.result;
          for (const EF of FF)
            if ("FW" === EF.result.status) return LF.common.issues.push(...EF.ctx.common.issues), EF.result;
          const yF = FF.map((FF => new GF(FF.ctx.common.issues)));
          return MF(LF, {
            code: JF.invalid_union,
            unionErrors: yF
          }), aF
        }));
        {
          let FF;
          const EF = [];
          for (const UF of yF) {
            const yF = {
                ...LF,
                common: {
                  ...LF.common,
                  issues: []
                },
                parent: null
              },
              VF = UF._parseSync({
                data: LF.data,
                path: LF.path,
                parent: yF
              });
            if ("valid" === VF.status) return VF;
            "FW" !== VF.status || FF || (FF = {
              result: VF,
              ctx: yF
            }), yF.common.issues.length && EF.push(yF.common.issues)
          }
          if (FF) return LF.common.issues.push(...FF.ctx.common.issues), FF.result;
          const VF = EF.map((FF => new GF(FF)));
          return MF(LF, {
            code: JF.invalid_union,
            unionErrors: VF
          }), aF
        }
      }
      get options() {
        return this._def.options
      }
    }
    vL.create = (FF, LF) => new vL({
      options: FF,
      typeName: jL.ZodUnion,
      ...cF(LF)
    });
    const QL = FF => FF instanceof XL ? QL(FF.schema) : FF instanceof WL ? QL(FF.innerType()) : FF instanceof kL ? [FF.value] : FF instanceof nL ? FF.options : FF instanceof IL ? uF.objectValues(FF.enum) : FF instanceof mL ? QL(FF._def.innerType) : FF instanceof HL ? [void 0] : FF instanceof NL ? [null] : FF instanceof KL ? [void 0, ...QL(FF.unwrap())] : FF instanceof cL ? [null, ...QL(FF.unwrap())] : FF instanceof oL || FF instanceof SL ? QL(FF.unwrap()) : FF instanceof hL ? QL(FF._def.innerType) : [];
    class ML extends mF {
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF);
        if (LF.parsedType !== AF.object) return MF(LF, {
          code: JF.invalid_type,
          expected: AF.object,
          received: LF.parsedType
        }), aF;
        const yF = this.discriminator,
          EF = LF.data[yF],
          VF = this.optionsMap.get(EF);
        return VF ? LF.common.async ? VF._parseAsync({
          data: LF.data,
          path: LF.path,
          parent: LF
        }) : VF._parseSync({
          data: LF.data,
          path: LF.path,
          parent: LF
        }) : (MF(LF, {
          code: JF.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [yF]
        }), aF)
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
      static create(FF, LF, yF) {
        const EF = new Map;
        for (const VF of LF) {
          const LF = QL(VF.shape[FF]);
          if (!LF.length) throw new Error(`A discriminator value for key \`${FF}\` could not be extracted from all schema options`);
          for (const yF of LF) {
            if (EF.has(yF)) throw new Error(`Discriminator property ${String(FF)} has duplicate value ${String(yF)}`);
            EF.set(yF, VF)
          }
        }
        return new ML({
          typeName: jL.ZodDiscriminatedUnion,
          discriminator: FF,
          options: LF,
          optionsMap: EF,
          ...cF(yF)
        })
      }
    }

    function wL(FF, LF) {
      const yF = CF(FF),
        EF = CF(LF);
      if (FF === LF) return {
        valid: !0,
        data: FF
      };
      if (yF === AF.object && EF === AF.object) {
        const yF = uF.objectKeys(LF),
          EF = uF.objectKeys(FF).filter((FF => -1 !== yF.indexOf(FF))),
          VF = {
            ...FF,
            ...LF
          };
        for (const UF of EF) {
          const yF = wL(FF[UF], LF[UF]);
          if (!yF.valid) return {
            valid: !1
          };
          VF[UF] = yF.data
        }
        return {
          valid: !0,
          data: VF
        }
      }
      if (yF === AF.array && EF === AF.array) {
        if (FF.length !== LF.length) return {
          valid: !1
        };
        const yF = [];
        for (let EF = 0; EF < FF.length; EF++) {
          const VF = wL(FF[EF], LF[EF]);
          if (!VF.valid) return {
            valid: !1
          };
          yF.push(VF.data)
        }
        return {
          valid: !0,
          data: yF
        }
      }
      return yF === AF.date && EF === AF.date && +FF === +LF ? {
        valid: !0,
        data: FF
      } : {
        valid: !1
      }
    }
    class aL extends mF {
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF), EF = (FF, EF) => {
          if (gF(FF) || gF(EF)) return aF;
          const VF = wL(FF.value, EF.value);
          return VF.valid ? ((fF(FF) || fF(EF)) && LF.FW(), {
            status: LF.value,
            value: VF.data
          }) : (MF(yF, {
            code: JF.invalid_intersection_types
          }), aF)
        };
        return yF.common.async ? Promise.all([this._def.left._parseAsync({
          data: yF.data,
          path: yF.path,
          parent: yF
        }), this._def.right._parseAsync({
          data: yF.data,
          path: yF.path,
          parent: yF
        })]).then((FF => {
          let [LF, yF] = FF;
          return EF(LF, yF)
        })) : EF(this._def.left._parseSync({
          data: yF.data,
          path: yF.path,
          parent: yF
        }), this._def.right._parseSync({
          data: yF.data,
          path: yF.path,
          parent: yF
        }))
      }
    }
    aL.create = (FF, LF, yF) => new aL({
      left: FF,
      right: LF,
      typeName: jL.ZodIntersection,
      ...cF(yF)
    });
    class RL extends mF {
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF);
        if (yF.parsedType !== AF.array) return MF(yF, {
          code: JF.invalid_type,
          expected: AF.array,
          received: yF.parsedType
        }), aF;
        if (yF.data.length < this._def.items.length) return MF(yF, {
          code: JF.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), aF;
        !this._def.rest && yF.data.length > this._def.items.length && (MF(yF, {
          code: JF.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), LF.FW());
        const EF = [...yF.data].map(((FF, LF) => {
          const EF = this._def.items[LF] || this._def.rest;
          return EF ? EF._parse(new WF(yF, FF, yF.path, LF)) : null
        })).filter((FF => !!FF));
        return yF.common.async ? Promise.all(EF).then((FF => wF.mergeArray(LF, FF))) : wF.mergeArray(LF, EF)
      }
      get items() {
        return this._def.items
      }
      rest(FF) {
        return new RL({
          ...this._def,
          rest: FF
        })
      }
    }
    RL.create = (FF, LF) => {
      if (!Array.isArray(FF)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new RL({
        items: FF,
        typeName: jL.ZodTuple,
        rest: null,
        ...cF(LF)
      })
    };
    class qL extends mF {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF);
        if (yF.parsedType !== AF.object) return MF(yF, {
          code: JF.invalid_type,
          expected: AF.object,
          received: yF.parsedType
        }), aF;
        const EF = [],
          VF = this._def.keyType,
          UF = this._def.valueType;
        for (const ZF in yF.data) EF.push({
          key: VF._parse(new WF(yF, ZF, yF.path, ZF)),
          value: UF._parse(new WF(yF, yF.data[ZF], yF.path, ZF)),
          alwaysSet: ZF in yF.data
        });
        return yF.common.async ? wF.mergeObjectAsync(LF, EF) : wF.mergeObjectSync(LF, EF)
      }
      get element() {
        return this._def.valueType
      }
      static create(FF, LF, yF) {
        return new qL(LF instanceof mF ? {
          keyType: FF,
          valueType: LF,
          typeName: jL.ZodRecord,
          ...cF(yF)
        } : {
          keyType: yL.create(),
          valueType: FF,
          typeName: jL.ZodRecord,
          ...cF(LF)
        })
      }
    }
    class gL extends mF {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF);
        if (yF.parsedType !== AF.map) return MF(yF, {
          code: JF.invalid_type,
          expected: AF.map,
          received: yF.parsedType
        }), aF;
        const EF = this._def.keyType,
          VF = this._def.valueType,
          UF = [...yF.data.entries()].map(((FF, LF) => {
            let [UF, ZF] = FF;
            return {
              key: EF._parse(new WF(yF, UF, yF.path, [LF, "key"])),
              value: VF._parse(new WF(yF, ZF, yF.path, [LF, "value"]))
            }
          }));
        if (yF.common.async) {
          const FF = new Map;
          return Promise.resolve().then((async () => {
            for (const yF of UF) {
              const EF = await yF.key,
                VF = await yF.value;
              if ("aborted" === EF.status || "aborted" === VF.status) return aF;
              "FW" !== EF.status && "FW" !== VF.status || LF.FW(), FF.set(EF.value, VF.value)
            }
            return {
              status: LF.value,
              value: FF
            }
          }))
        } {
          const FF = new Map;
          for (const yF of UF) {
            const EF = yF.key,
              VF = yF.value;
            if ("aborted" === EF.status || "aborted" === VF.status) return aF;
            "FW" !== EF.status && "FW" !== VF.status || LF.FW(), FF.set(EF.value, VF.value)
          }
          return {
            status: LF.value,
            value: FF
          }
        }
      }
    }
    gL.create = (FF, LF, yF) => new gL({
      valueType: LF,
      keyType: FF,
      typeName: jL.ZodMap,
      ...cF(yF)
    });
    class fL extends mF {
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF);
        if (yF.parsedType !== AF.set) return MF(yF, {
          code: JF.invalid_type,
          expected: AF.set,
          received: yF.parsedType
        }), aF;
        const EF = this._def;
        null !== EF.minSize && yF.data.size < EF.minSize.value && (MF(yF, {
          code: JF.too_small,
          minimum: EF.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: EF.minSize.message
        }), LF.FW()), null !== EF.maxSize && yF.data.size > EF.maxSize.value && (MF(yF, {
          code: JF.too_big,
          maximum: EF.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: EF.maxSize.message
        }), LF.FW());
        const VF = this._def.valueType;

        function UF(FF) {
          const yF = new Set;
          for (const EF of FF) {
            if ("aborted" === EF.status) return aF;
            "FW" === EF.status && LF.FW(), yF.add(EF.value)
          }
          return {
            status: LF.value,
            value: yF
          }
        }
        const ZF = [...yF.data.values()].map(((FF, LF) => VF._parse(new WF(yF, FF, yF.path, LF))));
        return yF.common.async ? Promise.all(ZF).then((FF => UF(FF))) : UF(ZF)
      }
      min(FF, LF) {
        return new fL({
          ...this._def,
          minSize: {
            value: FF,
            message: nF.toString(LF)
          }
        })
      }
      max(FF, LF) {
        return new fL({
          ...this._def,
          maxSize: {
            value: FF,
            message: nF.toString(LF)
          }
        })
      }
      size(FF, LF) {
        return this.min(FF, LF).max(FF, LF)
      }
      nonempty(FF) {
        return this.min(1, FF)
      }
    }
    fL.create = (FF, LF) => new fL({
      valueType: FF,
      minSize: null,
      maxSize: null,
      typeName: jL.ZodSet,
      ...cF(LF)
    });
    class tL extends mF {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF);
        if (LF.parsedType !== AF.function) return MF(LF, {
          code: JF.invalid_type,
          expected: AF.function,
          received: LF.parsedType
        }), aF;

        function yF(FF, yF) {
          return QF({
            data: FF,
            path: LF.path,
            errorMaps: [LF.common.contextualErrorMap, LF.schemaErrorMap, vF(), eF].filter((FF => !!FF)),
            issueData: {
              code: JF.invalid_arguments,
              argumentsError: yF
            }
          })
        }

        function EF(FF, yF) {
          return QF({
            data: FF,
            path: LF.path,
            errorMaps: [LF.common.contextualErrorMap, LF.schemaErrorMap, vF(), eF].filter((FF => !!FF)),
            issueData: {
              code: JF.invalid_return_type,
              returnTypeError: yF
            }
          })
        }
        const VF = {
            errorMap: LF.common.contextualErrorMap
          },
          UF = LF.data;
        if (this._def.returns instanceof DL) {
          const FF = this;
          return qF((async function() {
            for (var LF = arguments.length, ZF = new Array(LF), pF = 0; pF < LF; pF++) ZF[pF] = arguments[pF];
            const uF = new GF([]),
              HF = await FF._def.args.parseAsync(ZF, VF).catch((FF => {
                throw uF.addIssue(yF(ZF, FF)), uF
              })),
              NF = await Reflect.apply(UF, this, HF);
            return await FF._def.returns._def.type.parseAsync(NF, VF).catch((FF => {
              throw uF.addIssue(EF(NF, FF)), uF
            }))
          }))
        } {
          const FF = this;
          return qF((function() {
            for (var LF = arguments.length, ZF = new Array(LF), pF = 0; pF < LF; pF++) ZF[pF] = arguments[pF];
            const uF = FF._def.args.safeParse(ZF, VF);
            if (!uF.success) throw new GF([yF(ZF, uF.error)]);
            const HF = Reflect.apply(UF, this, uF.data),
              NF = FF._def.returns.safeParse(HF, VF);
            if (!NF.success) throw new GF([EF(HF, NF.error)]);
            return NF.data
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
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return new tL({
          ...this._def,
          args: RL.create(LF).rest(AL.create())
        })
      }
      returns(FF) {
        return new tL({
          ...this._def,
          returns: FF
        })
      }
      implement(FF) {
        return this.parse(FF)
      }
      strictImplement(FF) {
        return this.parse(FF)
      }
      static create(FF, LF, yF) {
        return new tL({
          args: FF || RL.create([]).rest(AL.create()),
          returns: LF || AL.create(),
          typeName: jL.ZodFunction,
          ...cF(yF)
        })
      }
    }
    class XL extends mF {
      get schema() {
        return this._def.getter()
      }
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF);
        return this._def.getter()._parse({
          data: LF.data,
          path: LF.path,
          parent: LF
        })
      }
    }
    XL.create = (FF, LF) => new XL({
      getter: FF,
      typeName: jL.ZodLazy,
      ...cF(LF)
    });
    class kL extends mF {
      _parse(FF) {
        if (FF.data !== this._def.value) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            received: LF.data,
            code: JF.invalid_literal,
            expected: this._def.value
          }), aF
        }
        return {
          status: "valid",
          value: FF.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function PL(FF, LF) {
      return new nL({
        values: FF,
        typeName: jL.ZodEnum,
        ...cF(LF)
      })
    }
    kL.create = (FF, LF) => new kL({
      value: FF,
      typeName: jL.ZodLiteral,
      ...cF(LF)
    });
    class nL extends mF {
      constructor() {
        super(...arguments), IF.set(this, void 0)
      }
      _parse(FF) {
        if ("string" !== typeof FF.data) {
          const LF = this._getOrReturnCtx(FF),
            yF = this._def.values;
          return MF(LF, {
            expected: uF.joinValues(yF),
            received: LF.parsedType,
            code: JF.invalid_type
          }), aF
        }
        if (kF(this, IF) || PF(this, IF, new Set(this._def.values)), !kF(this, IF).has(FF.data)) {
          const LF = this._getOrReturnCtx(FF),
            yF = this._def.values;
          return MF(LF, {
            received: LF.data,
            code: JF.invalid_enum_value,
            options: yF
          }), aF
        }
        return qF(FF.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const FF = {};
        for (const LF of this._def.values) FF[LF] = LF;
        return FF
      }
      get Values() {
        const FF = {};
        for (const LF of this._def.values) FF[LF] = LF;
        return FF
      }
      get Enum() {
        const FF = {};
        for (const LF of this._def.values) FF[LF] = LF;
        return FF
      }
      extract(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return nL.create(FF, {
          ...this._def,
          ...LF
        })
      }
      exclude(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return nL.create(this.options.filter((LF => !FF.includes(LF))), {
          ...this._def,
          ...LF
        })
      }
    }
    IF = new WeakMap, nL.create = PL;
    class IL extends mF {
      constructor() {
        super(...arguments), DF.set(this, void 0)
      }
      _parse(FF) {
        const LF = uF.getValidEnumValues(this._def.values),
          yF = this._getOrReturnCtx(FF);
        if (yF.parsedType !== AF.string && yF.parsedType !== AF.number) {
          const FF = uF.objectValues(LF);
          return MF(yF, {
            expected: uF.joinValues(FF),
            received: yF.parsedType,
            code: JF.invalid_type
          }), aF
        }
        if (kF(this, DF) || PF(this, DF, new Set(uF.getValidEnumValues(this._def.values))), !kF(this, DF).has(FF.data)) {
          const FF = uF.objectValues(LF);
          return MF(yF, {
            received: yF.data,
            code: JF.invalid_enum_value,
            options: FF
          }), aF
        }
        return qF(FF.data)
      }
      get enum() {
        return this._def.values
      }
    }
    DF = new WeakMap, IL.create = (FF, LF) => new IL({
      values: FF,
      typeName: jL.ZodNativeEnum,
      ...cF(LF)
    });
    class DL extends mF {
      unwrap() {
        return this._def.type
      }
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF);
        if (LF.parsedType !== AF.promise && !1 === LF.common.async) return MF(LF, {
          code: JF.invalid_type,
          expected: AF.promise,
          received: LF.parsedType
        }), aF;
        const yF = LF.parsedType === AF.promise ? LF.data : Promise.resolve(LF.data);
        return qF(yF.then((FF => this._def.type.parseAsync(FF, {
          path: LF.path,
          errorMap: LF.common.contextualErrorMap
        }))))
      }
    }
    DL.create = (FF, LF) => new DL({
      type: FF,
      typeName: jL.ZodPromise,
      ...cF(LF)
    });
    class WL extends mF {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === jL.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF), EF = this._def.effect || null, VF = {
          addIssue: FF => {
            MF(yF, FF), FF.fatal ? LF.abort() : LF.FW()
          },
          get path() {
            return yF.path
          }
        };
        if (VF.addIssue = VF.addIssue.bind(VF), "preprocess" === EF.type) {
          const FF = EF.transform(yF.data, VF);
          if (yF.common.async) return Promise.resolve(FF).then((async FF => {
            if ("aborted" === LF.value) return aF;
            const EF = await this._def.schema._parseAsync({
              data: FF,
              path: yF.path,
              parent: yF
            });
            return "aborted" === EF.status ? aF : "FW" === EF.status || "FW" === LF.value ? RF(EF.value) : EF
          }));
          {
            if ("aborted" === LF.value) return aF;
            const EF = this._def.schema._parseSync({
              data: FF,
              path: yF.path,
              parent: yF
            });
            return "aborted" === EF.status ? aF : "FW" === EF.status || "FW" === LF.value ? RF(EF.value) : EF
          }
        }
        if ("refinement" === EF.type) {
          const FF = FF => {
            const LF = EF.refinement(FF, VF);
            if (yF.common.async) return Promise.resolve(LF);
            if (LF instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return FF
          };
          if (!1 === yF.common.async) {
            const EF = this._def.schema._parseSync({
              data: yF.data,
              path: yF.path,
              parent: yF
            });
            return "aborted" === EF.status ? aF : ("FW" === EF.status && LF.FW(), FF(EF.value), {
              status: LF.value,
              value: EF.value
            })
          }
          return this._def.schema._parseAsync({
            data: yF.data,
            path: yF.path,
            parent: yF
          }).then((yF => "aborted" === yF.status ? aF : ("FW" === yF.status && LF.FW(), FF(yF.value).then((() => ({
            status: LF.value,
            value: yF.value
          }))))))
        }
        if ("transform" === EF.type) {
          if (!1 === yF.common.async) {
            const FF = this._def.schema._parseSync({
              data: yF.data,
              path: yF.path,
              parent: yF
            });
            if (!tF(FF)) return FF;
            const UF = EF.transform(FF.value, VF);
            if (UF instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: LF.value,
              value: UF
            }
          }
          return this._def.schema._parseAsync({
            data: yF.data,
            path: yF.path,
            parent: yF
          }).then((FF => tF(FF) ? Promise.resolve(EF.transform(FF.value, VF)).then((FF => ({
            status: LF.value,
            value: FF
          }))) : FF))
        }
        uF.assertNever(EF)
      }
    }
    WL.create = (FF, LF, yF) => new WL({
      schema: FF,
      typeName: jL.ZodEffects,
      effect: LF,
      ...cF(yF)
    }), WL.createWithPreprocess = (FF, LF, yF) => new WL({
      schema: LF,
      effect: {
        type: "preprocess",
        transform: FF
      },
      typeName: jL.ZodEffects,
      ...cF(yF)
    });
    class KL extends mF {
      _parse(FF) {
        return this._getType(FF) === AF.undefined ? qF(void 0) : this._def.innerType._parse(FF)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    KL.create = (FF, LF) => new KL({
      innerType: FF,
      typeName: jL.ZodOptional,
      ...cF(LF)
    });
    class cL extends mF {
      _parse(FF) {
        return this._getType(FF) === AF.null ? qF(null) : this._def.innerType._parse(FF)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    cL.create = (FF, LF) => new cL({
      innerType: FF,
      typeName: jL.ZodNullable,
      ...cF(LF)
    });
    class mL extends mF {
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF);
        let yF = LF.data;
        return LF.parsedType === AF.undefined && (yF = this._def.defaultValue()), this._def.innerType._parse({
          data: yF,
          path: LF.path,
          parent: LF
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    mL.create = (FF, LF) => new mL({
      innerType: FF,
      typeName: jL.ZodDefault,
      defaultValue: "function" === typeof LF.default ? LF.default : () => LF.default,
      ...cF(LF)
    });
    class hL extends mF {
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF), yF = {
          ...LF,
          common: {
            ...LF.common,
            issues: []
          }
        }, EF = this._def.innerType._parse({
          data: yF.data,
          path: yF.path,
          parent: {
            ...yF
          }
        });
        return XF(EF) ? EF.then((FF => ({
          status: "valid",
          value: "valid" === FF.status ? FF.value : this._def.catchValue({
            get error() {
              return new GF(yF.common.issues)
            },
            input: yF.data
          })
        }))) : {
          status: "valid",
          value: "valid" === EF.status ? EF.value : this._def.catchValue({
            get error() {
              return new GF(yF.common.issues)
            },
            input: yF.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    hL.create = (FF, LF) => new hL({
      innerType: FF,
      typeName: jL.ZodCatch,
      catchValue: "function" === typeof LF.catch ? LF.catch : () => LF.catch,
      ...cF(LF)
    });
    class zL extends mF {
      _parse(FF) {
        if (this._getType(FF) !== AF.nan) {
          const LF = this._getOrReturnCtx(FF);
          return MF(LF, {
            code: JF.invalid_type,
            expected: AF.nan,
            received: LF.parsedType
          }), aF
        }
        return {
          status: "valid",
          value: FF.data
        }
      }
    }
    zL.create = FF => new zL({
      typeName: jL.ZodNaN,
      ...cF(FF)
    });
    const BL = Symbol("zod_brand");
    class oL extends mF {
      _parse(FF) {
        const {
          ctx: LF
        } = this._processInputParams(FF), yF = LF.data;
        return this._def.type._parse({
          data: yF,
          path: LF.path,
          parent: LF
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class sL extends mF {
      _parse(FF) {
        const {
          status: LF,
          ctx: yF
        } = this._processInputParams(FF);
        if (yF.common.async) {
          return (async () => {
            const FF = await this._def.in._parseAsync({
              data: yF.data,
              path: yF.path,
              parent: yF
            });
            return "aborted" === FF.status ? aF : "FW" === FF.status ? (LF.FW(), RF(FF.value)) : this._def.out._parseAsync({
              data: FF.value,
              path: yF.path,
              parent: yF
            })
          })()
        } {
          const FF = this._def.in._parseSync({
            data: yF.data,
            path: yF.path,
            parent: yF
          });
          return "aborted" === FF.status ? aF : "FW" === FF.status ? (LF.FW(), {
            status: "FW",
            value: FF.value
          }) : this._def.out._parseSync({
            data: FF.value,
            path: yF.path,
            parent: yF
          })
        }
      }
      static create(FF, LF) {
        return new sL({
          in: FF,
          out: LF,
          typeName: jL.ZodPipeline
        })
      }
    }
    class SL extends mF {
      _parse(FF) {
        const LF = this._def.innerType._parse(FF),
          yF = FF => (tF(FF) && (FF.value = Object.freeze(FF.value)), FF);
        return XF(LF) ? LF.then((FF => yF(FF))) : yF(LF)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function lL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        yF = arguments.length > 2 ? arguments[2] : void 0;
      return FF ? rL.create().superRefine(((EF, VF) => {
        var UF, ZF;
        if (!FF(EF)) {
          const FF = "function" === typeof LF ? LF(EF) : "string" === typeof LF ? {
              message: LF
            } : LF,
            pF = null === (ZF = null !== (UF = FF.fatal) && void 0 !== UF ? UF : yF) || void 0 === ZF || ZF,
            uF = "string" === typeof FF ? {
              message: FF
            } : FF;
          VF.addIssue({
            code: "custom",
            ...uF,
            fatal: pF
          })
        }
      })) : rL.create()
    }
    SL.create = (FF, LF) => new SL({
      innerType: FF,
      typeName: jL.ZodReadonly,
      ...cF(LF)
    });
    const OL = {
      object: bL.lazycreate
    };
    var jL;
    ! function(FF) {
      FF.ZodString = "ZodString", FF.ZodNumber = "ZodNumber", FF.ZodNaN = "ZodNaN", FF.ZodBigInt = "ZodBigInt", FF.ZodBoolean = "ZodBoolean", FF.ZodDate = "ZodDate", FF.ZodSymbol = "ZodSymbol", FF.ZodUndefined = "ZodUndefined", FF.ZodNull = "ZodNull", FF.ZodAny = "ZodAny", FF.ZodUnknown = "ZodUnknown", FF.ZodNever = "ZodNever", FF.ZodVoid = "ZodVoid", FF.ZodArray = "ZodArray", FF.ZodObject = "ZodObject", FF.ZodUnion = "ZodUnion", FF.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", FF.ZodIntersection = "ZodIntersection", FF.ZodTuple = "ZodTuple", FF.ZodRecord = "ZodRecord", FF.ZodMap = "ZodMap", FF.ZodSet = "ZodSet", FF.ZodFunction = "ZodFunction", FF.ZodLazy = "ZodLazy", FF.ZodLiteral = "ZodLiteral", FF.ZodEnum = "ZodEnum", FF.ZodEffects = "ZodEffects", FF.ZodNativeEnum = "ZodNativeEnum", FF.ZodOptional = "ZodOptional", FF.ZodNullable = "ZodNullable", FF.ZodDefault = "ZodDefault", FF.ZodCatch = "ZodCatch", FF.ZodPromise = "ZodPromise", FF.ZodBranded = "ZodBranded", FF.ZodPipeline = "ZodPipeline", FF.ZodReadonly = "ZodReadonly"
    }(jL || (jL = {}));
    const YL = yL.create,
      xL = VL.create,
      TL = zL.create,
      iL = UL.create,
      dL = ZL.create,
      Fy = pL.create,
      Ly = uL.create,
      yy = HL.create,
      Ey = NL.create,
      Vy = rL.create,
      Uy = AL.create,
      Zy = CL.create,
      py = JL.create,
      uy = GL.create,
      Hy = bL.create,
      Ny = bL.strictCreate,
      ry = vL.create,
      Ay = ML.create,
      Cy = aL.create,
      Jy = RL.create,
      Gy = qL.create,
      ey = gL.create,
      by = fL.create,
      vy = tL.create,
      Qy = XL.create,
      My = kL.create,
      wy = nL.create,
      ay = IL.create,
      Ry = DL.create,
      qy = WL.create,
      gy = KL.create,
      fy = cL.create,
      ty = WL.createWithPreprocess,
      Xy = sL.create,
      ky = {
        string: FF => yL.create({
          ...FF,
          coerce: !0
        }),
        number: FF => VL.create({
          ...FF,
          coerce: !0
        }),
        boolean: FF => ZL.create({
          ...FF,
          coerce: !0
        }),
        bigint: FF => UL.create({
          ...FF,
          coerce: !0
        }),
        date: FF => pL.create({
          ...FF,
          coerce: !0
        })
      },
      Py = aF;
    var ny, Iy = Object.freeze({
        __proto__: null,
        defaultErrorMap: eF,
        setErrorMap: function(FF) {
          bF = FF
        },
        getErrorMap: vF,
        makeIssue: QF,
        EMPTY_PATH: [],
        addIssueToContext: MF,
        ParseStatus: wF,
        INVALID: aF,
        DIRTY: RF,
        OK: qF,
        isAborted: gF,
        isDirty: fF,
        isValid: tF,
        isAsync: XF,
        get util() {
          return uF
        },
        get objectUtil() {
          return HF
        },
        ZodParsedType: AF,
        getParsedType: CF,
        ZodType: mF,
        datetimeRegex: FL,
        ZodString: yL,
        ZodNumber: VL,
        ZodBigInt: UL,
        ZodBoolean: ZL,
        ZodDate: pL,
        ZodSymbol: uL,
        ZodUndefined: HL,
        ZodNull: NL,
        ZodAny: rL,
        ZodUnknown: AL,
        ZodNever: CL,
        ZodVoid: JL,
        ZodArray: GL,
        ZodObject: bL,
        ZodUnion: vL,
        ZodDiscriminatedUnion: ML,
        ZodIntersection: aL,
        ZodTuple: RL,
        ZodRecord: qL,
        ZodMap: gL,
        ZodSet: fL,
        ZodFunction: tL,
        ZodLazy: XL,
        ZodLiteral: kL,
        ZodEnum: nL,
        ZodNativeEnum: IL,
        ZodPromise: DL,
        ZodEffects: WL,
        ZodTransformer: WL,
        ZodOptional: KL,
        ZodNullable: cL,
        ZodDefault: mL,
        ZodCatch: hL,
        ZodNaN: zL,
        BRAND: BL,
        ZodBranded: oL,
        ZodPipeline: sL,
        ZodReadonly: SL,
        custom: lL,
        Schema: mF,
        ZodSchema: mF,
        late: OL,
        get ZodFirstPartyTypeKind() {
          return jL
        },
        coerce: ky,
        any: Vy,
        array: uy,
        bigint: iL,
        boolean: dL,
        date: Fy,
        discriminatedUnion: Ay,
        effect: qy,
        enum: wy,
        function: vy,
        instanceof: function(FF) {
          return lL((LF => LF instanceof FF), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${FF.name}`
          })
        },
        intersection: Cy,
        lazy: Qy,
        literal: My,
        map: ey,
        nan: TL,
        nativeEnum: ay,
        never: Zy,
        null: Ey,
        nullable: fy,
        number: xL,
        object: Hy,
        oboolean: () => dL().optional(),
        onumber: () => xL().optional(),
        optional: gy,
        ostring: () => YL().optional(),
        pipeline: Xy,
        preprocess: ty,
        promise: Ry,
        record: Gy,
        set: by,
        strictObject: Ny,
        string: YL,
        symbol: Ly,
        transformer: qy,
        tuple: Jy,
        undefined: yy,
        union: ry,
        unknown: Uy,
        void: py,
        NEVER: Py,
        ZodIssueCode: JF,
        quotelessJson: FF => JSON.stringify(FF, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: GF
      }),
      Dy = {
        exports: {}
      };
    var Wy = (ny || (ny = 1, function(FF) {
        var LF = function(FF) {
          var yF = 1e7,
            EF = 9007199254740992,
            VF = AF(EF),
            UF = "0123456789abcdefghijklmnopqrstuvwxyz",
            ZF = "function" === typeof BigInt;

          function pF(FF, LF, yF, EF) {
            return "undefined" === typeof FF ? pF[0] : "undefined" === typeof LF || 10 === +LF && !yF ? TF(FF) : lF(FF, LF, yF, EF)
          }

          function uF(FF, LF) {
            this.value = FF, this.sign = LF, this.isSmall = !1
          }

          function HF(FF) {
            this.value = FF, this.sign = FF < 0, this.isSmall = !0
          }

          function NF(FF) {
            this.value = FF
          }

          function rF(FF) {
            return -EF < FF && FF < EF
          }

          function AF(FF) {
            return FF < 1e7 ? [FF] : FF < 1e14 ? [FF % 1e7, Math.floor(FF / 1e7)] : [FF % 1e7, Math.floor(FF / 1e7) % 1e7, Math.floor(FF / 1e14)]
          }

          function CF(FF) {
            JF(FF);
            var LF = FF.length;
            if (LF < 4 && PF(FF, VF) < 0) switch (LF) {
              case 0:
                return 0;
              case 1:
                return FF[0];
              case 2:
                return FF[0] + FF[1] * yF;
              default:
                return FF[0] + (FF[1] + FF[2] * yF) * yF
            }
            return FF
          }

          function JF(FF) {
            for (var LF = FF.length; 0 === FF[--LF];);
            FF.length = LF + 1
          }

          function GF(FF) {
            for (var LF = new Array(FF), yF = -1; ++yF < FF;) LF[yF] = 0;
            return LF
          }

          function eF(FF) {
            return FF > 0 ? Math.floor(FF) : Math.ceil(FF)
          }

          function bF(FF, LF) {
            var EF, VF, UF = FF.length,
              ZF = LF.length,
              pF = new Array(UF),
              uF = 0,
              HF = yF;
            for (VF = 0; VF < ZF; VF++) uF = (EF = FF[VF] + LF[VF] + uF) >= HF ? 1 : 0, pF[VF] = EF - uF * HF;
            for (; VF < UF;) uF = (EF = FF[VF] + uF) === HF ? 1 : 0, pF[VF++] = EF - uF * HF;
            return uF > 0 && pF.push(uF), pF
          }

          function vF(FF, LF) {
            return FF.length >= LF.length ? bF(FF, LF) : bF(LF, FF)
          }

          function QF(FF, LF) {
            var EF, VF, UF = FF.length,
              ZF = new Array(UF),
              pF = yF;
            for (VF = 0; VF < UF; VF++) EF = FF[VF] - pF + LF, LF = Math.floor(EF / pF), ZF[VF] = EF - LF * pF, LF += 1;
            for (; LF > 0;) ZF[VF++] = LF % pF, LF = Math.floor(LF / pF);
            return ZF
          }

          function MF(FF, LF) {
            var EF, VF, UF = FF.length,
              ZF = LF.length,
              pF = new Array(UF),
              uF = 0,
              HF = yF;
            for (EF = 0; EF < ZF; EF++)(VF = FF[EF] - uF - LF[EF]) < 0 ? (VF += HF, uF = 1) : uF = 0, pF[EF] = VF;
            for (EF = ZF; EF < UF; EF++) {
              if (!((VF = FF[EF] - uF) < 0)) {
                pF[EF++] = VF;
                break
              }
              VF += HF, pF[EF] = VF
            }
            for (; EF < UF; EF++) pF[EF] = FF[EF];
            return JF(pF), pF
          }

          function wF(FF, LF, EF) {
            var VF, UF, ZF = FF.length,
              pF = new Array(ZF),
              NF = -LF,
              rF = yF;
            for (VF = 0; VF < ZF; VF++) UF = FF[VF] + NF, NF = Math.floor(UF / rF), UF %= rF, pF[VF] = UF < 0 ? UF + rF : UF;
            return "number" === typeof(pF = CF(pF)) ? (EF && (pF = -pF), new HF(pF)) : new uF(pF, EF)
          }

          function aF(FF, LF) {
            var EF, VF, UF, ZF, pF = FF.length,
              uF = LF.length,
              HF = GF(pF + uF),
              NF = yF;
            for (UF = 0; UF < pF; ++UF) {
              ZF = FF[UF];
              for (var rF = 0; rF < uF; ++rF) EF = ZF * LF[rF] + HF[UF + rF], VF = Math.floor(EF / NF), HF[UF + rF] = EF - VF * NF, HF[UF + rF + 1] += VF
            }
            return JF(HF), HF
          }

          function RF(FF, LF) {
            var EF, VF, UF = FF.length,
              ZF = new Array(UF),
              pF = yF,
              uF = 0;
            for (VF = 0; VF < UF; VF++) EF = FF[VF] * LF + uF, uF = Math.floor(EF / pF), ZF[VF] = EF - uF * pF;
            for (; uF > 0;) ZF[VF++] = uF % pF, uF = Math.floor(uF / pF);
            return ZF
          }

          function qF(FF, LF) {
            for (var yF = []; LF-- > 0;) yF.push(0);
            return yF.concat(FF)
          }

          function gF(FF, LF) {
            var yF = Math.max(FF.length, LF.length);
            if (yF <= 30) return aF(FF, LF);
            yF = Math.ceil(yF / 2);
            var EF = FF.slice(yF),
              VF = FF.slice(0, yF),
              UF = LF.slice(yF),
              ZF = LF.slice(0, yF),
              pF = gF(VF, ZF),
              uF = gF(EF, UF),
              HF = gF(vF(VF, EF), vF(ZF, UF)),
              NF = vF(vF(pF, qF(MF(MF(HF, pF), uF), yF)), qF(uF, 2 * yF));
            return JF(NF), NF
          }

          function fF(FF, LF, EF) {
            return new uF(FF < yF ? RF(LF, FF) : aF(LF, AF(FF)), EF)
          }

          function tF(FF) {
            var LF, EF, VF, UF, ZF = FF.length,
              pF = GF(ZF + ZF),
              uF = yF;
            for (VF = 0; VF < ZF; VF++) {
              EF = 0 - (UF = FF[VF]) * UF;
              for (var HF = VF; HF < ZF; HF++) LF = UF * FF[HF] * 2 + pF[VF + HF] + EF, EF = Math.floor(LF / uF), pF[VF + HF] = LF - EF * uF;
              pF[VF + ZF] = EF
            }
            return JF(pF), pF
          }

          function XF(FF, LF) {
            var EF, VF, UF, ZF, pF = FF.length,
              uF = GF(pF),
              HF = yF;
            for (UF = 0, EF = pF - 1; EF >= 0; --EF) UF = (ZF = UF * HF + FF[EF]) - (VF = eF(ZF / LF)) * LF, uF[EF] = 0 | VF;
            return [uF, 0 | UF]
          }

          function kF(FF, LF) {
            var EF, VF = TF(LF);
            if (ZF) return [new NF(FF.value / VF.value), new NF(FF.value % VF.value)];
            var UF, rF = FF.value,
              bF = VF.value;
            if (0 === bF) throw new Error("Cannot divide by zero");
            if (FF.isSmall) return VF.isSmall ? [new HF(eF(rF / bF)), new HF(rF % bF)] : [pF[0], FF];
            if (VF.isSmall) {
              if (1 === bF) return [FF, pF[0]];
              if (-1 == bF) return [FF.QG(), pF[0]];
              var vF = Math.abs(bF);
              if (vF < yF) {
                UF = CF((EF = XF(rF, vF))[0]);
                var QF = EF[1];
                return FF.sign && (QF = -QF), "number" === typeof UF ? (FF.sign !== VF.sign && (UF = -UF), [new HF(UF), new HF(QF)]) : [new uF(UF, FF.sign !== VF.sign), new HF(QF)]
              }
              bF = AF(vF)
            }
            var wF = PF(rF, bF);
            if (-1 === wF) return [pF[0], FF];
            if (0 === wF) return [pF[FF.sign === VF.sign ? 1 : -1], pF[0]];
            EF = rF.length + bF.length <= 200 ? function(FF, LF) {
              var EF, VF, UF, ZF, pF, uF, HF, NF = FF.length,
                rF = LF.length,
                AF = yF,
                JF = GF(LF.length),
                eF = LF[rF - 1],
                bF = Math.ceil(AF / (2 * eF)),
                vF = RF(FF, bF),
                QF = RF(LF, bF);
              for (vF.length <= NF && vF.push(0), QF.push(0), eF = QF[rF - 1], VF = NF - rF; VF >= 0; VF--) {
                for (EF = AF - 1, vF[VF + rF] !== eF && (EF = Math.floor((vF[VF + rF] * AF + vF[VF + rF - 1]) / eF)), UF = 0, ZF = 0, uF = QF.length, pF = 0; pF < uF; pF++) UF += EF * QF[pF], HF = Math.floor(UF / AF), ZF += vF[VF + pF] - (UF - HF * AF), UF = HF, ZF < 0 ? (vF[VF + pF] = ZF + AF, ZF = -1) : (vF[VF + pF] = ZF, ZF = 0);
                for (; 0 !== ZF;) {
                  for (EF -= 1, UF = 0, pF = 0; pF < uF; pF++)(UF += vF[VF + pF] - AF + QF[pF]) < 0 ? (vF[VF + pF] = UF + AF, UF = 0) : (vF[VF + pF] = UF, UF = 1);
                  ZF += UF
                }
                JF[VF] = EF
              }
              return vF = XF(vF, bF)[0], [CF(JF), CF(vF)]
            }(rF, bF) : function(FF, LF) {
              for (var EF, VF, UF, ZF, pF, uF = FF.length, HF = LF.length, NF = [], rF = [], AF = yF; uF;)
                if (rF.unshift(FF[--uF]), JF(rF), PF(rF, LF) < 0) NF.push(0);
                else {
                  UF = rF[(VF = rF.length) - 1] * AF + rF[VF - 2], ZF = LF[HF - 1] * AF + LF[HF - 2], VF > HF && (UF = (UF + 1) * AF), EF = Math.ceil(UF / ZF);
                  do {
                    if (PF(pF = RF(LF, EF), rF) <= 0) break;
                    EF--
                  } while (EF);
                  NF.push(EF), rF = MF(rF, pF)
                } return NF.reverse(), [CF(NF), CF(rF)]
            }(rF, bF), UF = EF[0];
            var aF = FF.sign !== VF.sign,
              qF = EF[1],
              gF = FF.sign;
            return "number" === typeof UF ? (aF && (UF = -UF), UF = new HF(UF)) : UF = new uF(UF, aF), "number" === typeof qF ? (gF && (qF = -qF), qF = new HF(qF)) : qF = new uF(qF, gF), [UF, qF]
          }

          function PF(FF, LF) {
            if (FF.length !== LF.length) return FF.length > LF.length ? 1 : -1;
            for (var yF = FF.length - 1; yF >= 0; yF--)
              if (FF[yF] !== LF[yF]) return FF[yF] > LF[yF] ? 1 : -1;
            return 0
          }

          function nF(FF) {
            var LF = FF.abs();
            return !LF.isUnit() && (!!(LF.equals(2) || LF.equals(3) || LF.equals(5)) || !(LF.isEven() || LF.isDivisibleBy(3) || LF.isDivisibleBy(5)) && (!!LF.lesser(49) || void 0))
          }

          function IF(FF, yF) {
            for (var EF, VF, UF, ZF = FF.prev(), pF = ZF, uF = 0; pF.isEven();) pF = pF.divide(2), uF++;
            FF: for (VF = 0; VF < yF.length; VF++)
              if (!FF.lesser(yF[VF]) && !(UF = LF(yF[VF]).modPow(pF, FF)).isUnit() && !UF.equals(ZF)) {
                for (EF = uF - 1; 0 != EF; EF--) {
                  if ((UF = UF.square().mod(FF)).isUnit()) return !1;
                  if (UF.equals(ZF)) continue FF
                }
                return !1
              }
            return !0
          }
          uF.prototype = Object.create(pF.prototype), HF.prototype = Object.create(pF.prototype), NF.prototype = Object.create(pF.prototype), uF.prototype.add = function(FF) {
            var LF = TF(FF);
            if (this.sign !== LF.sign) return this.subtract(LF.QG());
            var yF = this.value,
              EF = LF.value;
            return LF.isSmall ? new uF(QF(yF, Math.abs(EF)), this.sign) : new uF(vF(yF, EF), this.sign)
          }, uF.prototype.plus = uF.prototype.add, HF.prototype.add = function(FF) {
            var LF = TF(FF),
              yF = this.value;
            if (yF < 0 !== LF.sign) return this.subtract(LF.QG());
            var EF = LF.value;
            if (LF.isSmall) {
              if (rF(yF + EF)) return new HF(yF + EF);
              EF = AF(Math.abs(EF))
            }
            return new uF(QF(EF, Math.abs(yF)), yF < 0)
          }, HF.prototype.plus = HF.prototype.add, NF.prototype.add = function(FF) {
            return new NF(this.value + TF(FF).value)
          }, NF.prototype.plus = NF.prototype.add, uF.prototype.subtract = function(FF) {
            var LF = TF(FF);
            if (this.sign !== LF.sign) return this.add(LF.QG());
            var yF = this.value,
              EF = LF.value;
            return LF.isSmall ? wF(yF, Math.abs(EF), this.sign) : function(FF, LF, yF) {
              var EF;
              return PF(FF, LF) >= 0 ? EF = MF(FF, LF) : (EF = MF(LF, FF), yF = !yF), "number" === typeof(EF = CF(EF)) ? (yF && (EF = -EF), new HF(EF)) : new uF(EF, yF)
            }(yF, EF, this.sign)
          }, uF.prototype.minus = uF.prototype.subtract, HF.prototype.subtract = function(FF) {
            var LF = TF(FF),
              yF = this.value;
            if (yF < 0 !== LF.sign) return this.add(LF.QG());
            var EF = LF.value;
            return LF.isSmall ? new HF(yF - EF) : wF(EF, Math.abs(yF), yF >= 0)
          }, HF.prototype.minus = HF.prototype.subtract, NF.prototype.subtract = function(FF) {
            return new NF(this.value - TF(FF).value)
          }, NF.prototype.minus = NF.prototype.subtract, uF.prototype.QG = function() {
            return new uF(this.value, !this.sign)
          }, HF.prototype.QG = function() {
            var FF = this.sign,
              LF = new HF(-this.value);
            return LF.sign = !FF, LF
          }, NF.prototype.QG = function() {
            return new NF(-this.value)
          }, uF.prototype.abs = function() {
            return new uF(this.value, !1)
          }, HF.prototype.abs = function() {
            return new HF(Math.abs(this.value))
          }, NF.prototype.abs = function() {
            return new NF(this.value >= 0 ? this.value : -this.value)
          }, uF.prototype.multiply = function(FF) {
            var LF, EF, VF, UF = TF(FF),
              ZF = this.value,
              HF = UF.value,
              NF = this.sign !== UF.sign;
            if (UF.isSmall) {
              if (0 === HF) return pF[0];
              if (1 === HF) return this;
              if (-1 === HF) return this.QG();
              if ((LF = Math.abs(HF)) < yF) return new uF(RF(ZF, LF), NF);
              HF = AF(LF)
            }
            return EF = ZF.length, VF = HF.length, new uF(-.012 * EF - .012 * VF + 15e-6 * EF * VF > 0 ? gF(ZF, HF) : aF(ZF, HF), NF)
          }, uF.prototype.times = uF.prototype.multiply, HF.prototype._multiplyBySmall = function(FF) {
            return rF(FF.value * this.value) ? new HF(FF.value * this.value) : fF(Math.abs(FF.value), AF(Math.abs(this.value)), this.sign !== FF.sign)
          }, uF.prototype._multiplyBySmall = function(FF) {
            return 0 === FF.value ? pF[0] : 1 === FF.value ? this : -1 === FF.value ? this.QG() : fF(Math.abs(FF.value), this.value, this.sign !== FF.sign)
          }, HF.prototype.multiply = function(FF) {
            return TF(FF)._multiplyBySmall(this)
          }, HF.prototype.times = HF.prototype.multiply, NF.prototype.multiply = function(FF) {
            return new NF(this.value * TF(FF).value)
          }, NF.prototype.times = NF.prototype.multiply, uF.prototype.square = function() {
            return new uF(tF(this.value), !1)
          }, HF.prototype.square = function() {
            var FF = this.value * this.value;
            return rF(FF) ? new HF(FF) : new uF(tF(AF(Math.abs(this.value))), !1)
          }, NF.prototype.square = function(FF) {
            return new NF(this.value * this.value)
          }, uF.prototype.divmod = function(FF) {
            var LF = kF(this, FF);
            return {
              quotient: LF[0],
              remainder: LF[1]
            }
          }, NF.prototype.divmod = HF.prototype.divmod = uF.prototype.divmod, uF.prototype.divide = function(FF) {
            return kF(this, FF)[0]
          }, NF.prototype.over = NF.prototype.divide = function(FF) {
            return new NF(this.value / TF(FF).value)
          }, HF.prototype.over = HF.prototype.divide = uF.prototype.over = uF.prototype.divide, uF.prototype.mod = function(FF) {
            return kF(this, FF)[1]
          }, NF.prototype.mod = NF.prototype.remainder = function(FF) {
            return new NF(this.value % TF(FF).value)
          }, HF.prototype.remainder = HF.prototype.mod = uF.prototype.remainder = uF.prototype.mod, uF.prototype.pow = function(FF) {
            var LF, yF, EF, VF = TF(FF),
              UF = this.value,
              ZF = VF.value;
            if (0 === ZF) return pF[1];
            if (0 === UF) return pF[0];
            if (1 === UF) return pF[1];
            if (-1 === UF) return VF.isEven() ? pF[1] : pF[-1];
            if (VF.sign) return pF[0];
            if (!VF.isSmall) throw new Error("The exponent " + VF.toString() + " is too large.");
            if (this.isSmall && rF(LF = Math.pow(UF, ZF))) return new HF(eF(LF));
            for (yF = this, EF = pF[1]; !0 & ZF && (EF = EF.times(yF), --ZF), 0 !== ZF;) ZF /= 2, yF = yF.square();
            return EF
          }, HF.prototype.pow = uF.prototype.pow, NF.prototype.pow = function(FF) {
            var LF = TF(FF),
              yF = this.value,
              EF = LF.value,
              VF = BigInt(0),
              UF = BigInt(1),
              ZF = BigInt(2);
            if (EF === VF) return pF[1];
            if (yF === VF) return pF[0];
            if (yF === UF) return pF[1];
            if (yF === BigInt(-1)) return LF.isEven() ? pF[1] : pF[-1];
            if (LF.isNegative()) return new NF(VF);
            for (var uF = this, HF = pF[1];
              (EF & UF) === UF && (HF = HF.times(uF), --EF), EF !== VF;) EF /= ZF, uF = uF.square();
            return HF
          }, uF.prototype.modPow = function(FF, LF) {
            if (FF = TF(FF), (LF = TF(LF)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var yF = pF[1],
              EF = this.mod(LF);
            for (FF.isNegative() && (FF = FF.multiply(pF[-1]), EF = EF.modInv(LF)); FF.isPositive();) {
              if (EF.isZero()) return pF[0];
              FF.isOdd() && (yF = yF.multiply(EF).mod(LF)), FF = FF.divide(2), EF = EF.square().mod(LF)
            }
            return yF
          }, NF.prototype.modPow = HF.prototype.modPow = uF.prototype.modPow, uF.prototype.compareAbs = function(FF) {
            var LF = TF(FF),
              yF = this.value,
              EF = LF.value;
            return LF.isSmall ? 1 : PF(yF, EF)
          }, HF.prototype.compareAbs = function(FF) {
            var LF = TF(FF),
              yF = Math.abs(this.value),
              EF = LF.value;
            return LF.isSmall ? yF === (EF = Math.abs(EF)) ? 0 : yF > EF ? 1 : -1 : -1
          }, NF.prototype.compareAbs = function(FF) {
            var LF = this.value,
              yF = TF(FF).value;
            return (LF = LF >= 0 ? LF : -LF) === (yF = yF >= 0 ? yF : -yF) ? 0 : LF > yF ? 1 : -1
          }, uF.prototype.compare = function(FF) {
            if (FF === 1 / 0) return -1;
            if (FF === -1 / 0) return 1;
            var LF = TF(FF),
              yF = this.value,
              EF = LF.value;
            return this.sign !== LF.sign ? LF.sign ? 1 : -1 : LF.isSmall ? this.sign ? -1 : 1 : PF(yF, EF) * (this.sign ? -1 : 1)
          }, uF.prototype.compareTo = uF.prototype.compare, HF.prototype.compare = function(FF) {
            if (FF === 1 / 0) return -1;
            if (FF === -1 / 0) return 1;
            var LF = TF(FF),
              yF = this.value,
              EF = LF.value;
            return LF.isSmall ? yF == EF ? 0 : yF > EF ? 1 : -1 : yF < 0 !== LF.sign ? yF < 0 ? -1 : 1 : yF < 0 ? 1 : -1
          }, HF.prototype.compareTo = HF.prototype.compare, NF.prototype.compare = function(FF) {
            if (FF === 1 / 0) return -1;
            if (FF === -1 / 0) return 1;
            var LF = this.value,
              yF = TF(FF).value;
            return LF === yF ? 0 : LF > yF ? 1 : -1
          }, NF.prototype.compareTo = NF.prototype.compare, uF.prototype.equals = function(FF) {
            return 0 === this.compare(FF)
          }, NF.prototype.eq = NF.prototype.equals = HF.prototype.eq = HF.prototype.equals = uF.prototype.eq = uF.prototype.equals, uF.prototype.notEquals = function(FF) {
            return 0 !== this.compare(FF)
          }, NF.prototype.neq = NF.prototype.notEquals = HF.prototype.neq = HF.prototype.notEquals = uF.prototype.neq = uF.prototype.notEquals, uF.prototype.greater = function(FF) {
            return this.compare(FF) > 0
          }, NF.prototype.gt = NF.prototype.greater = HF.prototype.gt = HF.prototype.greater = uF.prototype.gt = uF.prototype.greater, uF.prototype.lesser = function(FF) {
            return this.compare(FF) < 0
          }, NF.prototype.lt = NF.prototype.lesser = HF.prototype.lt = HF.prototype.lesser = uF.prototype.lt = uF.prototype.lesser, uF.prototype.greaterOrEquals = function(FF) {
            return this.compare(FF) >= 0
          }, NF.prototype.geq = NF.prototype.greaterOrEquals = HF.prototype.geq = HF.prototype.greaterOrEquals = uF.prototype.geq = uF.prototype.greaterOrEquals, uF.prototype.lesserOrEquals = function(FF) {
            return this.compare(FF) <= 0
          }, NF.prototype.leq = NF.prototype.lesserOrEquals = HF.prototype.leq = HF.prototype.lesserOrEquals = uF.prototype.leq = uF.prototype.lesserOrEquals, uF.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, HF.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, NF.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, uF.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, HF.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, NF.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, uF.prototype.isPositive = function() {
            return !this.sign
          }, HF.prototype.isPositive = function() {
            return this.value > 0
          }, NF.prototype.isPositive = HF.prototype.isPositive, uF.prototype.isNegative = function() {
            return this.sign
          }, HF.prototype.isNegative = function() {
            return this.value < 0
          }, NF.prototype.isNegative = HF.prototype.isNegative, uF.prototype.isUnit = function() {
            return !1
          }, HF.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, NF.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, uF.prototype.isZero = function() {
            return !1
          }, HF.prototype.isZero = function() {
            return 0 === this.value
          }, NF.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, uF.prototype.isDivisibleBy = function(FF) {
            var LF = TF(FF);
            return !LF.isZero() && (!!LF.isUnit() || (0 === LF.compareAbs(2) ? this.isEven() : this.mod(LF).isZero()))
          }, NF.prototype.isDivisibleBy = HF.prototype.isDivisibleBy = uF.prototype.isDivisibleBy, uF.prototype.isPrime = function(yF) {
            var EF = nF(this);
            if (EF !== FF) return EF;
            var VF = this.abs(),
              UF = VF.bitLength();
            if (UF <= 64) return IF(VF, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var ZF = Math.log(2) * UF.toJSNumber(), pF = Math.ceil(!0 === yF ? 2 * Math.pow(ZF, 2) : ZF), uF = [], HF = 0; HF < pF; HF++) uF.push(LF(HF + 2));
            return IF(VF, uF)
          }, NF.prototype.isPrime = HF.prototype.isPrime = uF.prototype.isPrime, uF.prototype.isProbablePrime = function(yF, EF) {
            var VF = nF(this);
            if (VF !== FF) return VF;
            for (var UF = this.abs(), ZF = yF === FF ? 5 : yF, pF = [], uF = 0; uF < ZF; uF++) pF.push(LF.randBetween(2, UF.minus(2), EF));
            return IF(UF, pF)
          }, NF.prototype.isProbablePrime = HF.prototype.isProbablePrime = uF.prototype.isProbablePrime, uF.prototype.modInv = function(FF) {
            for (var yF, EF, VF, UF = LF.zero, ZF = LF.one, pF = TF(FF), uF = this.abs(); !uF.isZero();) yF = pF.divide(uF), EF = UF, VF = pF, UF = ZF, pF = uF, ZF = EF.subtract(yF.multiply(ZF)), uF = VF.subtract(yF.multiply(uF));
            if (!pF.isUnit()) throw new Error(this.toString() + " and " + FF.toString() + " are not co-prime");
            return -1 === UF.compare(0) && (UF = UF.add(FF)), this.isNegative() ? UF.QG() : UF
          }, NF.prototype.modInv = HF.prototype.modInv = uF.prototype.modInv, uF.prototype.next = function() {
            var FF = this.value;
            return this.sign ? wF(FF, 1, this.sign) : new uF(QF(FF, 1), this.sign)
          }, HF.prototype.next = function() {
            var FF = this.value;
            return FF + 1 < EF ? new HF(FF + 1) : new uF(VF, !1)
          }, NF.prototype.next = function() {
            return new NF(this.value + BigInt(1))
          }, uF.prototype.prev = function() {
            var FF = this.value;
            return this.sign ? new uF(QF(FF, 1), !0) : wF(FF, 1, this.sign)
          }, HF.prototype.prev = function() {
            var FF = this.value;
            return FF - 1 > -EF ? new HF(FF - 1) : new uF(VF, !0)
          }, NF.prototype.prev = function() {
            return new NF(this.value - BigInt(1))
          };
          for (var DF = [1]; 2 * DF[DF.length - 1] <= yF;) DF.push(2 * DF[DF.length - 1]);
          var WF = DF.length,
            KF = DF[WF - 1];

          function cF(FF) {
            return Math.abs(FF) <= yF
          }

          function mF(FF, yF, EF) {
            yF = TF(yF);
            for (var VF = FF.isNegative(), UF = yF.isNegative(), ZF = VF ? FF.not() : FF, pF = UF ? yF.not() : yF, uF = 0, HF = 0, NF = null, rF = null, AF = []; !ZF.isZero() || !pF.isZero();) uF = (NF = kF(ZF, KF))[1].toJSNumber(), VF && (uF = KF - 1 - uF), HF = (rF = kF(pF, KF))[1].toJSNumber(), UF && (HF = KF - 1 - HF), ZF = NF[0], pF = rF[0], AF.push(EF(uF, HF));
            for (var CF = 0 !== EF(VF ? 1 : 0, UF ? 1 : 0) ? LF(-1) : LF(0), JF = AF.length - 1; JF >= 0; JF -= 1) CF = CF.multiply(KF).add(LF(AF[JF]));
            return CF
          }
          uF.prototype.shiftLeft = function(FF) {
            var LF = TF(FF).toJSNumber();
            if (!cF(LF)) throw new Error(String(LF) + " is too large for shifting.");
            if (LF < 0) return this.shiftRight(-LF);
            var yF = this;
            if (yF.isZero()) return yF;
            for (; LF >= WF;) yF = yF.multiply(KF), LF -= WF - 1;
            return yF.multiply(DF[LF])
          }, NF.prototype.shiftLeft = HF.prototype.shiftLeft = uF.prototype.shiftLeft, uF.prototype.shiftRight = function(FF) {
            var LF, yF = TF(FF).toJSNumber();
            if (!cF(yF)) throw new Error(String(yF) + " is too large for shifting.");
            if (yF < 0) return this.shiftLeft(-yF);
            for (var EF = this; yF >= WF;) {
              if (EF.isZero() || EF.isNegative() && EF.isUnit()) return EF;
              EF = (LF = kF(EF, KF))[1].isNegative() ? LF[0].prev() : LF[0], yF -= WF - 1
            }
            return (LF = kF(EF, DF[yF]))[1].isNegative() ? LF[0].prev() : LF[0]
          }, NF.prototype.shiftRight = HF.prototype.shiftRight = uF.prototype.shiftRight, uF.prototype.not = function() {
            return this.QG().prev()
          }, NF.prototype.not = HF.prototype.not = uF.prototype.not, uF.prototype.and = function(FF) {
            return mF(this, FF, (function(FF, LF) {
              return FF & LF
            }))
          }, NF.prototype.and = HF.prototype.and = uF.prototype.and, uF.prototype.or = function(FF) {
            return mF(this, FF, (function(FF, LF) {
              return FF | LF
            }))
          }, NF.prototype.or = HF.prototype.or = uF.prototype.or, uF.prototype.xor = function(FF) {
            return mF(this, FF, (function(FF, LF) {
              return FF ^ LF
            }))
          }, NF.prototype.xor = HF.prototype.xor = uF.prototype.xor;
          var hF = 1 << 30;

          function zF(FF) {
            var LF = FF.value,
              EF = "number" === typeof LF ? LF | hF : "bigint" === typeof LF ? LF | BigInt(hF) : LF[0] + LF[1] * yF | 1073758208;
            return EF & -EF
          }

          function BF(FF, yF) {
            if (yF.compareTo(FF) <= 0) {
              var EF = BF(FF, yF.square(yF)),
                VF = EF.p,
                UF = EF.e,
                ZF = VF.multiply(yF);
              return ZF.compareTo(FF) <= 0 ? {
                p: ZF,
                e: 2 * UF + 1
              } : {
                p: VF,
                e: 2 * UF
              }
            }
            return {
              p: LF(1),
              e: 0
            }
          }

          function oF(FF, LF) {
            return FF = TF(FF), LF = TF(LF), FF.greater(LF) ? FF : LF
          }

          function sF(FF, LF) {
            return FF = TF(FF), LF = TF(LF), FF.lesser(LF) ? FF : LF
          }

          function SF(FF, LF) {
            if (FF = TF(FF).abs(), LF = TF(LF).abs(), FF.equals(LF)) return FF;
            if (FF.isZero()) return LF;
            if (LF.isZero()) return FF;
            for (var yF, EF, VF = pF[1]; FF.isEven() && LF.isEven();) yF = sF(zF(FF), zF(LF)), FF = FF.divide(yF), LF = LF.divide(yF), VF = VF.multiply(yF);
            for (; FF.isEven();) FF = FF.divide(zF(FF));
            do {
              for (; LF.isEven();) LF = LF.divide(zF(LF));
              FF.greater(LF) && (EF = LF, LF = FF, FF = EF), LF = LF.subtract(FF)
            } while (!LF.isZero());
            return VF.isUnit() ? FF : FF.multiply(VF)
          }
          uF.prototype.bitLength = function() {
            var FF = this;
            return FF.compareTo(LF(0)) < 0 && (FF = FF.QG().subtract(LF(1))), 0 === FF.compareTo(LF(0)) ? LF(0) : LF(BF(FF, LF(2)).e).add(LF(1))
          }, NF.prototype.bitLength = HF.prototype.bitLength = uF.prototype.bitLength;
          var lF = function(FF, LF, yF, EF) {
            yF = yF || UF, FF = String(FF), EF || (FF = FF.toLowerCase(), yF = yF.toLowerCase());
            var VF, ZF = FF.length,
              pF = Math.abs(LF),
              uF = {};
            for (VF = 0; VF < yF.length; VF++) uF[yF[VF]] = VF;
            for (VF = 0; VF < ZF; VF++)
              if ("-" !== (rF = FF[VF]) && rF in uF && uF[rF] >= pF) {
                if ("1" === rF && 1 === pF) continue;
                throw new Error(rF + " is not a valid digit in base " + LF + ".")
              } LF = TF(LF);
            var HF = [],
              NF = "-" === FF[0];
            for (VF = NF ? 1 : 0; VF < FF.length; VF++) {
              var rF;
              if ((rF = FF[VF]) in uF) HF.push(TF(uF[rF]));
              else {
                if ("<" !== rF) throw new Error(rF + " is not a valid character");
                var AF = VF;
                do {
                  VF++
                } while (">" !== FF[VF] && VF < FF.length);
                HF.push(TF(FF.slice(AF + 1, VF)))
              }
            }
            return OF(HF, LF, NF)
          };

          function OF(FF, LF, yF) {
            var EF, VF = pF[0],
              UF = pF[1];
            for (EF = FF.length - 1; EF >= 0; EF--) VF = VF.add(FF[EF].times(UF)), UF = UF.times(LF);
            return yF ? VF.QG() : VF
          }

          function jF(FF, yF) {
            if ((yF = LF(yF)).isZero()) {
              if (FF.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (yF.equals(-1)) {
              if (FF.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (FF.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-FF.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var EF = Array.apply(null, Array(FF.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return EF.unshift([1]), {
                value: [].concat.apply([], EF),
                isNegative: !1
              }
            }
            var VF = !1;
            if (FF.isNegative() && yF.isPositive() && (VF = !0, FF = FF.abs()), yF.isUnit()) return FF.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(FF.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: VF
            };
            for (var UF, ZF = [], pF = FF; pF.isNegative() || pF.compareAbs(yF) >= 0;) {
              UF = pF.divmod(yF), pF = UF.quotient;
              var uF = UF.remainder;
              uF.isNegative() && (uF = yF.minus(uF).abs(), pF = pF.next()), ZF.push(uF.toJSNumber())
            }
            return ZF.push(pF.toJSNumber()), {
              value: ZF.reverse(),
              isNegative: VF
            }
          }

          function YF(FF, LF, yF) {
            var EF = jF(FF, LF);
            return (EF.isNegative ? "-" : "") + EF.value.map((function(FF) {
              return function(FF, LF) {
                return FF < (LF = LF || UF).length ? LF[FF] : "<" + FF + ">"
              }(FF, yF)
            })).join("")
          }

          function xF(FF) {
            if (rF(+FF)) {
              var LF = +FF;
              if (LF === eF(LF)) return ZF ? new NF(BigInt(LF)) : new HF(LF);
              throw new Error("Invalid integer: " + FF)
            }
            var yF = "-" === FF[0];
            yF && (FF = FF.slice(1));
            var EF = FF.split(/e/i);
            if (EF.length > 2) throw new Error("Invalid integer: " + EF.join("e"));
            if (2 === EF.length) {
              var VF = EF[1];
              if ("+" === VF[0] && (VF = VF.slice(1)), (VF = +VF) !== eF(VF) || !rF(VF)) throw new Error("Invalid integer: " + VF + " is not a valid exponent.");
              var UF = EF[0],
                pF = UF.indexOf(".");
              if (pF >= 0 && (VF -= UF.length - pF - 1, UF = UF.slice(0, pF) + UF.slice(pF + 1)), VF < 0) throw new Error("Cannot include negative exponent part for integers");
              FF = UF += new Array(VF + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(FF)) throw new Error("Invalid integer: " + FF);
            if (ZF) return new NF(BigInt(yF ? "-" + FF : FF));
            for (var AF = [], CF = FF.length, GF = CF - 7; CF > 0;) AF.push(+FF.slice(GF, CF)), (GF -= 7) < 0 && (GF = 0), CF -= 7;
            return JF(AF), new uF(AF, yF)
          }

          function TF(FF) {
            return "number" === typeof FF ? function(FF) {
              if (ZF) return new NF(BigInt(FF));
              if (rF(FF)) {
                if (FF !== eF(FF)) throw new Error(FF + " is not an integer.");
                return new HF(FF)
              }
              return xF(FF.toString())
            }(FF) : "string" === typeof FF ? xF(FF) : "bigint" === typeof FF ? new NF(FF) : FF
          }
          uF.prototype.toArray = function(FF) {
            return jF(this, FF)
          }, HF.prototype.toArray = function(FF) {
            return jF(this, FF)
          }, NF.prototype.toArray = function(FF) {
            return jF(this, FF)
          }, uF.prototype.toString = function(LF, yF) {
            if (LF === FF && (LF = 10), 10 !== LF || yF) return YF(this, LF, yF);
            for (var EF, VF = this.value, UF = VF.length, ZF = String(VF[--UF]); --UF >= 0;) EF = String(VF[UF]), ZF += "0000000".slice(EF.length) + EF;
            return (this.sign ? "-" : "") + ZF
          }, HF.prototype.toString = function(LF, yF) {
            return LF === FF && (LF = 10), 10 != LF || yF ? YF(this, LF, yF) : String(this.value)
          }, NF.prototype.toString = HF.prototype.toString, NF.prototype.toJSON = uF.prototype.toJSON = HF.prototype.toJSON = function() {
            return this.toString()
          }, uF.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, uF.prototype.toJSNumber = uF.prototype.valueOf, HF.prototype.valueOf = function() {
            return this.value
          }, HF.prototype.toJSNumber = HF.prototype.valueOf, NF.prototype.valueOf = NF.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var iF = 0; iF < 1e3; iF++) pF[iF] = TF(iF), iF > 0 && (pF[-iF] = TF(-iF));
          return pF.one = pF[1], pF.zero = pF[0], pF.minusOne = pF[-1], pF.max = oF, pF.min = sF, pF.gcd = SF, pF.lcm = function(FF, LF) {
            return FF = TF(FF).abs(), LF = TF(LF).abs(), FF.divide(SF(FF, LF)).multiply(LF)
          }, pF.isInstance = function(FF) {
            return FF instanceof uF || FF instanceof HF || FF instanceof NF
          }, pF.randBetween = function(FF, LF, EF) {
            FF = TF(FF), LF = TF(LF);
            var VF = EF || Math.random,
              UF = sF(FF, LF),
              ZF = oF(FF, LF).subtract(UF).add(1);
            if (ZF.isSmall) return UF.add(Math.floor(VF() * ZF));
            for (var uF = jF(ZF, yF).value, HF = [], NF = !0, rF = 0; rF < uF.length; rF++) {
              var AF = NF ? uF[rF] + (rF + 1 < uF.length ? uF[rF + 1] / yF : 0) : yF,
                CF = eF(VF() * AF);
              HF.push(CF), CF < uF[rF] && (NF = !1)
            }
            return UF.add(pF.rr(HF, yF, !1))
          }, pF.rr = function(FF, LF, yF) {
            return OF(FF.map(TF), TF(LF || 10), yF)
          }, pF
        }();
        FF.hasOwnProperty("exports") && (FF.exports = LF)
      }(Dy)), Dy.exports),
      Ky = UF(Wy);

    function cy(FF, LF, yF) {
      let EF = 0;
      for (let VF = 0; VF < yF; VF++) {
        const yF = FF[LF + VF];
        if (void 0 === yF) break;
        EF += yF * 16 ** VF
      }
      return EF
    }

    function my(FF) {
      const LF = [];
      for (let yF = 0; yF < FF.length; yF++) {
        let EF = Number(FF[yF]);
        for (let FF = 0; EF || FF < LF.length; FF++) EF += 10 * (LF[FF] || 0), LF[FF] = EF % 16, EF = (EF - LF[FF]) / 16
      }
      return LF
    }
    class hy {
      static fromString(FF) {
        return new hy(function(FF) {
          const LF = my(FF),
            yF = Array(4);
          for (let EF = 0; EF < 4; EF++) yF[3 - EF] = cy(LF, 4 * EF, 4);
          return yF
        }(FF), FF)
      }
      static fromBit(FF) {
        const LF = Array(4),
          yF = Math.floor(FF / 16);
        for (let EF = 0; EF < 4; EF++) LF[3 - EF] = EF === yF ? 1 << FF - 16 * yF : 0;
        return new hy(LF)
      }
      constructor(FF, LF) {
        this.parts = FF, this.str = LF
      }
      and(FF) {
        let {
          parts: LF
        } = FF;
        return new hy(this.parts.map(((FF, yF) => FF & LF[yF])))
      }
      or(FF) {
        let {
          parts: LF
        } = FF;
        return new hy(this.parts.map(((FF, yF) => FF | LF[yF])))
      }
      xor(FF) {
        let {
          parts: LF
        } = FF;
        return new hy(this.parts.map(((FF, yF) => FF ^ LF[yF])))
      }
      not() {
        return new hy(this.parts.map((FF => ~FF)))
      }
      equals(FF) {
        let {
          parts: LF
        } = FF;
        return this.parts.every(((FF, yF) => FF === LF[yF]))
      }
      toString() {
        if (null != this.str) return this.str;
        const FF = new Array(16);
        return this.parts.forEach(((LF, yF) => {
          const EF = my(LF.toString());
          for (let VF = 0; VF < 4; VF++) FF[VF + 4 * yF] = EF[3 - VF] || 0
        })), this.str = Ky.rr(FF, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const zy = function() {
      try {
        return BigInt, !0
      } catch (FF) {
        return !1
      }
    }();
    zy && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const By = {},
      oy = zy ? function(FF) {
        return BigInt(FF)
      } : function(FF) {
        return FF instanceof hy ? FF : ("number" === typeof FF && (FF = FF.toString()), null != By[FF] || (By[FF] = hy.fromString(FF)), By[FF])
      },
      sy = oy(0),
      Sy = zy ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy)
      } : function() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy).and(FF)
      },
      ly = zy ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy)
      } : function() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy).or(FF)
      },
      Oy = zy ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy)
      } : function() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy).xor(FF)
      },
      jy = zy ? function(FF, LF) {
        return FF === LF
      } : function(FF, LF) {
        return null == FF || null == LF ? FF == LF : FF.equals(LF)
      };
    var Yy, xy, Ty, iy, dy = {
      combine: function() {
        let FF = arguments.length <= 0 ? void 0 : arguments[0];
        for (let LF = 1; LF < arguments.length; LF++) FF = ly(FF, LF < 0 || arguments.length <= LF ? void 0 : arguments[LF]);
        return FF
      },
      add: function(FF, LF) {
        return LF === sy ? FF : ly(FF, LF)
      },
      remove: function(FF, LF) {
        return LF === sy ? FF : Oy(FF, Sy(FF, LF))
      },
      filter: Sy,
      invert: zy ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sy).not()
      },
      has: function(FF, LF) {
        return jy(Sy(FF, LF), LF)
      },
      hasAny: function(FF, LF) {
        return !jy(Sy(FF, LF), sy)
      },
      equals: jy,
      deserialize: oy,
      getFlag: zy ? function(FF) {
        return BigInt(1) << BigInt(FF)
      } : function(FF) {
        return hy.fromBit(FF)
      }
    };
    ! function(FF) {
      FF[FF.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", FF[FF.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", FF[FF.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", FF[FF.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", FF[FF.RATELIMITED = 4002] = "RATELIMITED", FF[FF.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", FF[FF.INVALID_VERSION = 4004] = "INVALID_VERSION", FF[FF.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Yy || (Yy = {})),
    function(FF) {
      FF[FF.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", FF[FF.INVALID_COMMAND = 4002] = "INVALID_COMMAND", FF[FF.INVALID_GUILD = 4003] = "INVALID_GUILD", FF[FF.INVALID_EVENT = 4004] = "INVALID_EVENT", FF[FF.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", FF[FF.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", FF[FF.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", FF[FF.INVALID_TOKEN = 4009] = "INVALID_TOKEN", FF[FF.INVALID_USER = 4010] = "INVALID_USER"
    }(xy || (xy = {})),
    function(FF) {
      FF.LANDSCAPE = "landscape", FF.PORTRAIT = "portrait"
    }(Ty || (Ty = {})),
    function(FF) {
      FF.MOBILE = "mobile", FF.DESKTOP = "desktop"
    }(iy || (iy = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: dy.getFlag(0),
      KICK_MEMBERS: dy.getFlag(1),
      BAN_MEMBERS: dy.getFlag(2),
      ADMINISTRATOR: dy.getFlag(3),
      MANAGE_CHANNELS: dy.getFlag(4),
      MANAGE_GUILD: dy.getFlag(5),
      ADD_REACTIONS: dy.getFlag(6),
      VIEW_AUDIT_LOG: dy.getFlag(7),
      PRIORITY_SPEAKER: dy.getFlag(8),
      STREAM: dy.getFlag(9),
      VIEW_CHANNEL: dy.getFlag(10),
      SEND_MESSAGES: dy.getFlag(11),
      SEND_TTS_MESSAGES: dy.getFlag(12),
      MANAGE_MESSAGES: dy.getFlag(13),
      EMBED_LINKS: dy.getFlag(14),
      ATTACH_FILES: dy.getFlag(15),
      READ_MESSAGE_HISTORY: dy.getFlag(16),
      MENTION_EVERYONE: dy.getFlag(17),
      USE_EXTERNAL_EMOJIS: dy.getFlag(18),
      VIEW_GUILD_INSIGHTS: dy.getFlag(19),
      CONNECT: dy.getFlag(20),
      SPEAK: dy.getFlag(21),
      MUTE_MEMBERS: dy.getFlag(22),
      DEAFEN_MEMBERS: dy.getFlag(23),
      MOVE_MEMBERS: dy.getFlag(24),
      USE_VAD: dy.getFlag(25),
      CHANGE_NICKNAME: dy.getFlag(26),
      MANAGE_NICKNAMES: dy.getFlag(27),
      MANAGE_ROLES: dy.getFlag(28),
      MANAGE_WEBHOOKS: dy.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: dy.getFlag(30),
      USE_APPLICATION_COMMANDS: dy.getFlag(31),
      REQUEST_TO_SPEAK: dy.getFlag(32),
      MANAGE_EVENTS: dy.getFlag(33),
      MANAGE_THREADS: dy.getFlag(34),
      CREATE_PUBLIC_THREADS: dy.getFlag(35),
      CREATE_PRIVATE_THREADS: dy.getFlag(36),
      USE_EXTERNAL_STICKERS: dy.getFlag(37),
      SEND_MESSAGES_IN_THREADS: dy.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: dy.getFlag(39),
      MODERATE_MEMBERS: dy.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: dy.getFlag(41),
      USE_SOUNDBOARD: dy.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: dy.getFlag(43),
      CREATE_EVENTS: dy.getFlag(44),
      USE_EXTERNAL_SOUNDS: dy.getFlag(45),
      SEND_VOICE_MESSAGES: dy.getFlag(46),
      SEND_POLLS: dy.getFlag(49),
      USE_EXTERNAL_APPS: dy.getFlag(50)
    });

    function FE(FF) {
      return ty((LF => {
        var yF;
        const [EF] = null !== (yF = Object.entries(FF).find((FF => {
          let [, yF] = FF;
          return yF === LF
        }))) && void 0 !== yF ? yF : [];
        return null != LF && void 0 === EF ? FF.UNHANDLED : LF
      }), YL().or(xL()))
    }

    function LE(FF) {
      const LF = lL().transform((LF => {
        const yF = FF.safeParse(LF);
        return yF.success ? yF.data : FF._def.defaultValue()
      }));
      return LF.overlayType = FF, LF
    }
    const yE = Iy.object({
        image_url: Iy.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      EE = Iy.object({
        mediaUrl: Iy.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      VE = Iy.object({
        access_token: Iy.union([Iy.string(), Iy.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      UE = Iy.object({
        access_token: Iy.string(),
        user: Iy.object({
          username: Iy.string(),
          discriminator: Iy.string(),
          id: Iy.string(),
          avatar: Iy.union([Iy.string(), Iy.null()]).optional(),
          public_flags: Iy.number(),
          global_name: Iy.union([Iy.string(), Iy.null()]).optional()
        }),
        scopes: Iy.array(LE(Iy.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Iy.literal(-1)).default(-1))),
        expires: Iy.string(),
        application: Iy.object({
          description: Iy.string(),
          icon: Iy.union([Iy.string(), Iy.null()]).optional(),
          id: Iy.string(),
          rpc_origins: Iy.array(Iy.string()).optional(),
          name: Iy.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      ZE = Iy.object({
        participants: Iy.array(Iy.object({
          id: Iy.string(),
          username: Iy.string(),
          global_name: Iy.union([Iy.string(), Iy.null()]).optional(),
          discriminator: Iy.string(),
          avatar: Iy.union([Iy.string(), Iy.null()]).optional(),
          flags: Iy.number(),
          bot: Iy.boolean(),
          avatar_decoration_data: Iy.union([Iy.object({
            asset: Iy.union([Iy.string(), Iy.null()]).optional(),
            skuId: Iy.string().optional(),
            expiresAt: Iy.number().optional()
          }), Iy.null()]).optional(),
          premium_type: Iy.union([Iy.number(), Iy.null()]).optional(),
          nickname: Iy.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      pE = Iy.object({
        command: Iy.string(),
        options: Iy.array(Iy.object({
          name: Iy.string(),
          value: Iy.string()
        })).optional(),
        content: Iy.string().max(2e3).optional(),
        require_launch_channel: Iy.boolean().optional(),
        preview_image: Iy.object({
          height: Iy.number(),
          url: Iy.string(),
          width: Iy.number()
        }).optional(),
        components: Iy.array(Iy.object({
          type: Iy.literal(1),
          components: Iy.array(Iy.object({
            type: Iy.literal(2),
            style: Iy.number().gte(1).lte(5),
            label: Iy.string().max(80).optional(),
            custom_id: Iy.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Iy.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      uE = Iy.object({
        success: Iy.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      HE = Iy.object({
        custom_id: Iy.string().max(64).optional(),
        message: Iy.string().max(1e3),
        link_id: Iy.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      NE = Iy.object({
        success: Iy.boolean(),
        didCopyLink: Iy.boolean(),
        didSendMessage: Iy.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      rE = Iy.object({
        relationships: Iy.array(Iy.object({
          type: Iy.number(),
          user: Iy.object({
            id: Iy.string(),
            username: Iy.string(),
            global_name: Iy.union([Iy.string(), Iy.null()]).optional(),
            discriminator: Iy.string(),
            avatar: Iy.union([Iy.string(), Iy.null()]).optional(),
            flags: Iy.number(),
            bot: Iy.boolean(),
            avatar_decoration_data: Iy.union([Iy.object({
              asset: Iy.union([Iy.string(), Iy.null()]).optional(),
              skuId: Iy.string().optional(),
              expiresAt: Iy.number().optional()
            }), Iy.null()]).optional(),
            premium_type: Iy.union([Iy.number(), Iy.null()]).optional()
          }),
          presence: Iy.object({
            status: Iy.string(),
            activity: Iy.union([Iy.object({
              session_id: Iy.string().optional(),
              type: Iy.number().optional(),
              name: Iy.string(),
              url: Iy.union([Iy.string(), Iy.null()]).optional(),
              application_id: Iy.string().optional(),
              status_display_type: Iy.number().optional(),
              state: Iy.string().optional(),
              state_url: Iy.string().optional(),
              details: Iy.string().optional(),
              details_url: Iy.string().optional(),
              emoji: Iy.union([Iy.object({
                name: Iy.string(),
                id: Iy.union([Iy.string(), Iy.null()]).optional(),
                animated: Iy.union([Iy.boolean(), Iy.null()]).optional()
              }), Iy.null()]).optional(),
              assets: Iy.object({
                large_image: Iy.string().optional(),
                large_text: Iy.string().optional(),
                large_url: Iy.string().optional(),
                small_image: Iy.string().optional(),
                small_text: Iy.string().optional(),
                small_url: Iy.string().optional()
              }).optional(),
              timestamps: Iy.object({
                start: Iy.number().optional(),
                end: Iy.number().optional()
              }).optional(),
              party: Iy.object({
                id: Iy.string().optional(),
                size: Iy.array(Iy.number()).min(2).max(2).optional(),
                privacy: Iy.number().optional()
              }).optional(),
              secrets: Iy.object({
                match: Iy.string().optional(),
                join: Iy.string().optional()
              }).optional(),
              sync_id: Iy.string().optional(),
              created_at: Iy.number().optional(),
              instance: Iy.boolean().optional(),
              flags: Iy.number().optional(),
              metadata: Iy.object({}).optional(),
              platform: Iy.string().optional(),
              supported_platforms: Iy.array(Iy.string()).optional(),
              buttons: Iy.array(Iy.string()).optional(),
              hangStatus: Iy.string().optional()
            }), Iy.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      AE = Iy.object({
        user_id: Iy.string(),
        content: Iy.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      CE = Iy.object({
        id: Iy.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      JE = Iy.union([Iy.object({
        id: Iy.string(),
        username: Iy.string(),
        global_name: Iy.union([Iy.string(), Iy.null()]).optional(),
        discriminator: Iy.string(),
        avatar: Iy.union([Iy.string(), Iy.null()]).optional(),
        flags: Iy.number(),
        bot: Iy.boolean(),
        avatar_decoration_data: Iy.union([Iy.object({
          asset: Iy.union([Iy.string(), Iy.null()]).optional(),
          skuId: Iy.string().optional(),
          expiresAt: Iy.number().optional()
        }), Iy.null()]).optional(),
        premium_type: Iy.union([Iy.number(), Iy.null()]).optional()
      }), Iy.null()]),
      GE = Iy.object({
        quest_id: Iy.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      eE = Iy.object({
        quest_id: Iy.string(),
        is_enrolled: Iy.boolean(),
        enrolled_at: Iy.union([Iy.string(), Iy.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      bE = Iy.object({
        quest_id: Iy.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      vE = Iy.object({
        success: Iy.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      QE = Iy.object({
        quest_id: Iy.string(),
        enrolled_at: Iy.union([Iy.string(), Iy.null()]).optional(),
        completed_at: Iy.union([Iy.string(), Iy.null()]).optional(),
        external_cta_url: Iy.string()
      }).describe('Response for "GET_QUEST" Command'),
      ME = Iy.object({
        ticket: Iy.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var wE;
    ! function(FF) {
      FF.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", FF.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", FF.AUTHENTICATE = "AUTHENTICATE", FF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", FF.SHARE_INTERACTION = "SHARE_INTERACTION", FF.SHARE_LINK = "SHARE_LINK", FF.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", FF.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", FF.GET_USER = "GET_USER", FF.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", FF.QUEST_START_TIMER = "QUEST_START_TIMER", FF.GET_QUEST = "GET_QUEST", FF.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(wE || (wE = {}));
    const aE = Iy.object({}).optional().nullable(),
      RE = Iy.void(),
      qE = {
        [wE.INITIATE_IMAGE_UPLOAD]: {
          request: RE,
          response: yE
        },
        [wE.OPEN_SHARE_MOMENT_DIALOG]: {
          request: EE,
          response: aE
        },
        [wE.AUTHENTICATE]: {
          request: VE,
          response: UE
        },
        [wE.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: RE,
          response: ZE
        },
        [wE.SHARE_INTERACTION]: {
          request: pE,
          response: uE
        },
        [wE.SHARE_LINK]: {
          request: HE,
          response: NE
        },
        [wE.GET_RELATIONSHIPS]: {
          request: RE,
          response: rE
        },
        [wE.INVITE_USER_EMBEDDED]: {
          request: AE,
          response: aE
        },
        [wE.GET_USER]: {
          request: CE,
          response: JE
        },
        [wE.GET_QUEST_ENROLLMENT_STATUS]: {
          request: GE,
          response: eE
        },
        [wE.QUEST_START_TIMER]: {
          request: bE,
          response: vE
        },
        [wE.GET_QUEST]: {
          request: RE,
          response: QE
        },
        [wE.REQUEST_PROXY_TICKET_REFRESH]: {
          request: RE,
          response: ME
        }
      },
      gE = "DISPATCH";
    var fE;
    ! function(FF) {
      FF.AUTHORIZE = "AUTHORIZE", FF.GET_GUILDS = "GET_GUILDS", FF.GET_GUILD = "GET_GUILD", FF.GET_CHANNEL = "GET_CHANNEL", FF.GET_CHANNELS = "GET_CHANNELS", FF.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", FF.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", FF.SUBSCRIBE = "SUBSCRIBE", FF.UNSUBSCRIBE = "UNSUBSCRIBE", FF.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", FF.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", FF.SET_ACTIVITY = "SET_ACTIVITY", FF.GET_SKUS = "GET_SKUS", FF.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", FF.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", FF.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", FF.START_PURCHASE = "START_PURCHASE", FF.SET_CONFIG = "SET_CONFIG", FF.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", FF.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", FF.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", FF.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", FF.CAPTURE_LOG = "CAPTURE_LOG", FF.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", FF.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", FF.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", FF.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", FF.AUTHENTICATE = "AUTHENTICATE", FF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", FF.GET_QUEST = "GET_QUEST", FF.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", FF.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", FF.GET_USER = "GET_USER", FF.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", FF.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", FF.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", FF.QUEST_START_TIMER = "QUEST_START_TIMER", FF.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", FF.SHARE_INTERACTION = "SHARE_INTERACTION", FF.SHARE_LINK = "SHARE_LINK"
    }(fE || (fE = {}));
    const tE = Hy({
        cmd: YL(),
        data: Uy(),
        evt: Ey(),
        nonce: YL()
      }).passthrough(),
      XE = (FE(Object.assign(Object.assign({}, UE.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), rE.shape.relationships.element),
      kE = Hy({
        id: YL(),
        username: YL(),
        discriminator: YL(),
        global_name: YL().optional().nullable(),
        avatar: YL().optional().nullable(),
        avatar_decoration_data: Hy({
          asset: YL(),
          sku_id: YL().optional()
        }).nullable(),
        bot: dL(),
        flags: xL().optional().nullable(),
        premium_type: xL().optional().nullable()
      }),
      PE = Hy({
        user: kE,
        nick: YL().optional().nullable(),
        roles: uy(YL()),
        joined_at: YL(),
        deaf: dL(),
        mute: dL()
      }),
      nE = Hy({
        user_id: YL(),
        nick: YL().optional().nullable(),
        guild_id: YL(),
        avatar: YL().optional().nullable(),
        avatar_decoration_data: Hy({
          asset: YL(),
          sku_id: YL().optional().nullable()
        }).optional().nullable(),
        color_string: YL().optional().nullable()
      }),
      IE = Hy({
        id: YL(),
        name: YL().optional().nullable(),
        roles: uy(YL()).optional().nullable(),
        user: kE.optional().nullable(),
        require_colons: dL().optional().nullable(),
        managed: dL().optional().nullable(),
        animated: dL().optional().nullable(),
        available: dL().optional().nullable()
      }),
      DE = Hy({
        mute: dL(),
        deaf: dL(),
        self_mute: dL(),
        self_deaf: dL(),
        suppress: dL()
      }),
      WE = Hy({
        mute: dL(),
        nick: YL(),
        user: kE,
        voice_state: DE,
        volume: xL()
      }),
      KE = FE({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      cE = Hy({
        name: YL(),
        type: xL(),
        url: YL().optional().nullable(),
        created_at: xL().optional().nullable(),
        timestamps: Hy({
          start: xL(),
          end: xL()
        }).partial().optional().nullable(),
        application_id: YL().optional().nullable(),
        details: YL().optional().nullable(),
        details_url: YL().url().optional().nullable(),
        state: YL().optional().nullable(),
        state_url: YL().url().optional().nullable(),
        emoji: IE.optional().nullable(),
        party: Hy({
          id: YL().optional().nullable(),
          size: uy(xL()).optional().nullable()
        }).optional().nullable(),
        assets: Hy({
          large_image: YL().nullable(),
          large_text: YL().nullable(),
          large_url: YL().url().optional().nullable(),
          small_image: YL().nullable(),
          small_text: YL().nullable(),
          small_url: YL().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Hy({
          join: YL(),
          match: YL()
        }).partial().optional().nullable(),
        instance: dL().optional().nullable(),
        flags: xL().optional().nullable()
      }),
      mE = Hy({
        id: YL(),
        type: FE({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: YL(),
        deny: YL()
      }),
      hE = {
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
      zE = Hy({
        id: YL(),
        type: FE(hE),
        guild_id: YL().optional().nullable(),
        position: xL().optional().nullable(),
        permission_overwrites: uy(mE).optional().nullable(),
        name: YL().optional().nullable(),
        topic: YL().optional().nullable(),
        nsfw: dL().optional().nullable(),
        last_message_id: YL().optional().nullable(),
        bitrate: xL().optional().nullable(),
        user_limit: xL().optional().nullable(),
        rate_limit_per_user: xL().optional().nullable(),
        recipients: uy(kE).optional().nullable(),
        icon: YL().optional().nullable(),
        owner_id: YL().optional().nullable(),
        application_id: YL().optional().nullable(),
        parent_id: YL().optional().nullable(),
        last_pin_timestamp: YL().optional().nullable()
      }),
      BE = Hy({
        user: kE,
        guild_id: YL(),
        status: KE,
        activities: uy(cE),
        client_status: Hy({
          desktop: KE,
          mobile: KE,
          web: KE
        }).partial()
      }),
      oE = Hy({
        id: YL(),
        name: YL(),
        color: xL(),
        hoist: dL(),
        position: xL(),
        permissions: YL(),
        managed: dL(),
        mentionable: dL()
      }),
      sE = (Hy({
        id: YL(),
        name: YL(),
        owner_id: YL(),
        icon: YL().nullable(),
        icon_hash: YL().optional().nullable(),
        splash: YL().nullable(),
        discovery_splash: YL().nullable(),
        owner: dL().optional().nullable(),
        permissions: YL().optional().nullable(),
        region: YL(),
        afk_channel_id: YL().nullable(),
        afk_timeout: xL(),
        widget_enabled: dL().optional().nullable(),
        widget_channel_id: YL().optional().nullable(),
        verification_level: xL(),
        default_message_notifications: xL(),
        explicit_content_filter: xL(),
        roles: uy(oE),
        emojis: uy(IE),
        features: uy(YL()),
        mfa_level: xL(),
        application_id: YL().nullable(),
        system_channel_id: YL().nullable(),
        system_channel_flags: xL(),
        rules_channel_id: YL().nullable(),
        joined_at: YL().optional().nullable(),
        large: dL().optional().nullable(),
        unavailable: dL().optional().nullable(),
        member_count: xL().optional().nullable(),
        voice_states: uy(DE).optional().nullable(),
        members: uy(PE).optional().nullable(),
        channels: uy(zE).optional().nullable(),
        presences: uy(BE).optional().nullable(),
        max_presences: xL().optional().nullable(),
        max_members: xL().optional().nullable(),
        vanity_url_code: YL().nullable(),
        description: YL().nullable(),
        banner: YL().nullable(),
        premium_tier: xL(),
        premium_subscription_count: xL().optional().nullable(),
        preferred_locale: YL(),
        public_updates_channel_id: YL().nullable(),
        max_video_channel_users: xL().optional().nullable(),
        approximate_member_count: xL().optional().nullable(),
        approximate_presence_count: xL().optional().nullable()
      }), Hy({
        id: YL(),
        guild_id: YL(),
        type: xL(),
        name: YL()
      })),
      SE = Hy({
        id: YL(),
        filename: YL(),
        size: xL(),
        url: YL(),
        proxy_url: YL(),
        height: xL().optional().nullable(),
        width: xL().optional().nullable()
      }),
      lE = Hy({
        text: YL(),
        icon_url: YL().optional().nullable(),
        proxy_icon_url: YL().optional().nullable()
      }),
      OE = Hy({
        url: YL().optional().nullable(),
        proxy_url: YL().optional().nullable(),
        height: xL().optional().nullable(),
        width: xL().optional().nullable()
      }),
      jE = OE.omit({
        proxy_url: !0
      }),
      YE = Hy({
        name: YL().optional().nullable(),
        url: YL().optional().nullable()
      }),
      xE = Hy({
        name: YL().optional().nullable(),
        url: YL().optional().nullable(),
        icon_url: YL().optional().nullable(),
        proxy_icon_url: YL().optional().nullable()
      }),
      TE = Hy({
        name: YL(),
        value: YL(),
        inline: dL()
      }),
      iE = Hy({
        title: YL().optional().nullable(),
        type: YL().optional().nullable(),
        description: YL().optional().nullable(),
        url: YL().optional().nullable(),
        timestamp: YL().optional().nullable(),
        color: xL().optional().nullable(),
        footer: lE.optional().nullable(),
        image: OE.optional().nullable(),
        thumbnail: OE.optional().nullable(),
        video: jE.optional().nullable(),
        provider: YE.optional().nullable(),
        author: xE.optional().nullable(),
        fields: uy(TE).optional().nullable()
      }),
      dE = Hy({
        count: xL(),
        me: dL(),
        emoji: IE
      }),
      FV = Hy({
        type: xL(),
        party_id: YL().optional().nullable()
      }),
      LV = Hy({
        id: YL(),
        cover_image: YL().optional().nullable(),
        description: YL(),
        icon: YL().optional().nullable(),
        name: YL()
      }),
      yV = Hy({
        message_id: YL().optional().nullable(),
        channel_id: YL().optional().nullable(),
        guild_id: YL().optional().nullable()
      }),
      EV = Hy({
        id: YL(),
        channel_id: YL(),
        guild_id: YL().optional().nullable(),
        author: kE.optional().nullable(),
        member: PE.optional().nullable(),
        content: YL(),
        timestamp: YL(),
        edited_timestamp: YL().optional().nullable(),
        tts: dL(),
        mention_everyone: dL(),
        mentions: uy(kE),
        mention_roles: uy(YL()),
        mention_channels: uy(sE),
        attachments: uy(SE),
        embeds: uy(iE),
        reactions: uy(dE).optional().nullable(),
        nonce: ry([YL(), xL()]).optional().nullable(),
        pinned: dL(),
        webhook_id: YL().optional().nullable(),
        type: xL(),
        activity: FV.optional().nullable(),
        application: LV.optional().nullable(),
        message_reference: yV.optional().nullable(),
        flags: xL().optional().nullable(),
        stickers: uy(Uy()).optional().nullable(),
        referenced_message: Uy().optional().nullable()
      }),
      VV = Hy({
        id: YL(),
        name: YL()
      }),
      UV = Hy({
        type: FE({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: xL(),
        name: YL()
      }),
      ZV = Hy({
        type: FE({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: dL(),
        threshold: xL(),
        shortcut: uy(UV),
        delay: xL()
      }),
      pV = Hy({
        device_id: YL(),
        volume: xL(),
        available_devices: uy(VV)
      }),
      uV = (Hy({
        type: FE({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: YL(),
        vendor: Hy({
          name: YL(),
          url: YL()
        }),
        model: Hy({
          name: YL(),
          url: YL()
        }),
        related: uy(YL()),
        echo_cancellation: dL().optional().nullable(),
        noise_suppression: dL().optional().nullable(),
        automatic_gain_control: dL().optional().nullable(),
        hardware_mute: dL().optional().nullable()
      }), Hy({
        id: YL(),
        name: YL(),
        type: FE({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Hy({
          amount: xL(),
          currency: YL()
        }),
        application_id: YL(),
        flags: xL(),
        release_date: YL().nullable()
      })),
      HV = Hy({
        id: YL(),
        sku_id: YL(),
        application_id: YL(),
        user_id: YL(),
        gift_code_flags: xL(),
        type: FE({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: YL().optional().nullable(),
        branches: uy(YL()).optional().nullable(),
        starts_at: YL().optional().nullable(),
        ends_at: YL().optional().nullable(),
        parent_id: YL().optional().nullable(),
        consumed: dL().optional().nullable(),
        deleted: dL().optional().nullable(),
        gift_code_batch_id: YL().optional().nullable()
      }),
      NV = (FE({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), FE({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      rV = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      AV = (FE(rV), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      CV = (FE(AV), "ERROR");
    var JV;
    ! function(FF) {
      FF.READY = "READY", FF.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", FF.SPEAKING_START = "SPEAKING_START", FF.SPEAKING_STOP = "SPEAKING_STOP", FF.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", FF.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", FF.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", FF.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", FF.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", FF.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", FF.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", FF.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", FF.ACTIVITY_JOIN = "ACTIVITY_JOIN", FF.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(JV || (JV = {}));
    const GV = tE.extend({
        evt: ay(JV),
        nonce: YL().nullable(),
        cmd: My(gE),
        data: Hy({}).passthrough()
      }),
      eV = tE.extend({
        evt: My(CV),
        data: Hy({
          code: xL(),
          message: YL().optional()
        }).passthrough(),
        cmd: ay(fE),
        nonce: YL().nullable()
      }),
      bV = GV.extend({
        evt: YL()
      }),
      vV = ry([GV, bV, eV]);
    const QV = {
      [JV.READY]: {
        payload: GV.extend({
          evt: My(JV.READY),
          data: Hy({
            v: xL(),
            config: Hy({
              cdn_host: YL().optional(),
              api_endpoint: YL(),
              environment: YL()
            }),
            user: Hy({
              id: YL(),
              username: YL(),
              discriminator: YL(),
              avatar: YL().optional()
            }).optional()
          })
        })
      },
      [JV.VOICE_STATE_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.VOICE_STATE_UPDATE),
          data: WE
        }),
        subscribeArgs: Hy({
          channel_id: YL()
        })
      },
      [JV.SPEAKING_START]: {
        payload: GV.extend({
          evt: My(JV.SPEAKING_START),
          data: Hy({
            lobby_id: YL().optional(),
            channel_id: YL().optional(),
            user_id: YL()
          })
        }),
        subscribeArgs: Hy({
          lobby_id: YL().nullable().optional(),
          channel_id: YL().nullable().optional()
        })
      },
      [JV.SPEAKING_STOP]: {
        payload: GV.extend({
          evt: My(JV.SPEAKING_STOP),
          data: Hy({
            lobby_id: YL().optional(),
            channel_id: YL().optional(),
            user_id: YL()
          })
        }),
        subscribeArgs: Hy({
          lobby_id: YL().nullable().optional(),
          channel_id: YL().nullable().optional()
        })
      },
      [JV.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Hy({
            layout_mode: FE(AV)
          })
        })
      },
      [JV.ORIENTATION_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.ORIENTATION_UPDATE),
          data: Hy({
            screen_orientation: FE(rV),
            orientation: ay(Ty)
          })
        })
      },
      [JV.CURRENT_USER_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.CURRENT_USER_UPDATE),
          data: kE
        })
      },
      [JV.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.CURRENT_GUILD_MEMBER_UPDATE),
          data: nE
        }),
        subscribeArgs: Hy({
          guild_id: YL()
        })
      },
      [JV.ENTITLEMENT_CREATE]: {
        payload: GV.extend({
          evt: My(JV.ENTITLEMENT_CREATE),
          data: Hy({
            entitlement: HV
          })
        })
      },
      [JV.THERMAL_STATE_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.THERMAL_STATE_UPDATE),
          data: Hy({
            thermal_state: NV
          })
        })
      },
      [JV.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Hy({
            participants: ZE.shape.participants
          })
        })
      },
      [JV.RELATIONSHIP_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.RELATIONSHIP_UPDATE),
          data: XE
        })
      },
      [JV.ACTIVITY_JOIN]: {
        payload: GV.extend({
          evt: My(JV.ACTIVITY_JOIN),
          data: Hy({
            applicationId: YL(),
            secret: YL()
          })
        })
      },
      [JV.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: GV.extend({
          evt: My(JV.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Hy({
            quest_id: YL(),
            is_enrolled: dL(),
            enrolled_at: YL().date()
          })
        })
      }
    };
    const MV = Hy({}).nullable(),
      wV = Hy({
        code: YL()
      }),
      aV = Hy({
        guilds: uy(Hy({
          id: YL(),
          name: YL()
        }))
      }),
      RV = Hy({
        id: YL(),
        name: YL(),
        icon_url: YL().optional(),
        members: uy(PE)
      }),
      qV = Hy({
        id: YL(),
        type: FE(hE),
        guild_id: YL().optional().nullable(),
        name: YL().optional().nullable(),
        topic: YL().optional().nullable(),
        bitrate: xL().optional().nullable(),
        user_limit: xL().optional().nullable(),
        position: xL().optional().nullable(),
        voice_states: uy(WE),
        messages: uy(EV)
      }),
      gV = Hy({
        channels: uy(zE)
      }),
      fV = (qV.nullable(), qV.nullable()),
      tV = qV.nullable(),
      XV = (Hy({
        input: pV,
        output: pV,
        mode: ZV,
        automatic_gain_control: dL(),
        echo_cancellation: dL(),
        noise_suppression: dL(),
        qos: dL(),
        silence_warning: dL(),
        deaf: dL(),
        mute: dL()
      }), Hy({
        evt: YL()
      })),
      kV = Hy({
        shortcut: UV
      }),
      PV = cE,
      nV = Hy({
        skus: uy(uV)
      }),
      IV = Hy({
        entitlements: uy(HV)
      }),
      DV = uy(HV).nullable(),
      WV = Hy({
        use_interactive_pip: dL()
      }),
      KV = Hy({
        locale: YL()
      }),
      cV = Hy({
        enabled: dL()
      }),
      mV = Hy({
        permissions: iL().or(YL())
      }),
      hV = LE(Hy({
        opened: dL().or(Ey())
      }).default({
        opened: null
      })),
      zV = Hy({
        iosKeyboardResizesView: gy(dL())
      }),
      BV = tE.extend({
        cmd: ay(fE),
        evt: Ey()
      });

    function oV(FF) {
      let {
        cmd: LF,
        data: yF
      } = FF;
      switch (LF) {
        case fE.AUTHORIZE:
          return wV.parse(yF);
        case fE.CAPTURE_SHORTCUT:
          return kV.parse(yF);
        case fE.ENCOURAGE_HW_ACCELERATION:
          return cV.parse(yF);
        case fE.GET_CHANNEL:
          return qV.parse(yF);
        case fE.GET_CHANNELS:
          return gV.parse(yF);
        case fE.GET_CHANNEL_PERMISSIONS:
          return mV.parse(yF);
        case fE.GET_GUILD:
          return RV.parse(yF);
        case fE.GET_GUILDS:
          return aV.parse(yF);
        case fE.GET_PLATFORM_BEHAVIORS:
          return zV.parse(yF);
        case fE.GET_CHANNEL:
          return qV.parse(yF);
        case fE.SELECT_TEXT_CHANNEL:
          return tV.parse(yF);
        case fE.SELECT_VOICE_CHANNEL:
          return fV.parse(yF);
        case fE.SET_ACTIVITY:
          return PV.parse(yF);
        case fE.GET_SKUS_EMBEDDED:
          return nV.parse(yF);
        case fE.GET_ENTITLEMENTS_EMBEDDED:
          return IV.parse(yF);
        case fE.SET_CONFIG:
          return WV.parse(yF);
        case fE.START_PURCHASE:
          return DV.parse(yF);
        case fE.SUBSCRIBE:
        case fE.UNSUBSCRIBE:
          return XV.parse(yF);
        case fE.USER_SETTINGS_GET_LOCALE:
          return KV.parse(yF);
        case fE.OPEN_EXTERNAL_LINK:
          return hV.parse(yF);
        case fE.SET_ORIENTATION_LOCK_STATE:
        case fE.SET_CERTIFIED_DEVICES:
        case fE.SEND_ANALYTICS_EVENT:
        case fE.OPEN_INVITE_DIALOG:
        case fE.CAPTURE_LOG:
        case fE.GET_SKUS:
        case fE.GET_ENTITLEMENTS:
          return MV.parse(yF);
        case fE.AUTHENTICATE:
        case fE.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case fE.GET_QUEST:
        case fE.GET_QUEST_ENROLLMENT_STATUS:
        case fE.GET_RELATIONSHIPS:
        case fE.GET_USER:
        case fE.INITIATE_IMAGE_UPLOAD:
        case fE.INVITE_USER_EMBEDDED:
        case fE.OPEN_SHARE_MOMENT_DIALOG:
        case fE.QUEST_START_TIMER:
        case fE.REQUEST_PROXY_TICKET_REFRESH:
        case fE.SHARE_INTERACTION:
        case fE.SHARE_LINK:
          const {
            response: FF
          } = qE[LF];
          return FF.parse(yF);
        default:
          ! function(FF, LF) {
            throw LF
          }(0, new Error(`Unrecognized command ${LF}`))
      }
    }
    Hy({
      frame_id: YL(),
      platform: ay(iy).optional().nullable()
    }), Hy({
      v: My(1),
      encoding: My("json").optional(),
      client_id: YL(),
      frame_id: YL()
    });
    const sV = Hy({
        code: xL(),
        message: YL().optional()
      }),
      SV = Hy({
        evt: YL().nullable(),
        nonce: YL().nullable(),
        data: Uy().nullable(),
        cmd: YL()
      }).passthrough();

    function lV(FF) {
      const LF = SV.parse(FF);
      return null != LF.evt ? LF.evt === CV ? eV.parse(LF) : function(FF) {
        const LF = FF.evt;
        if (!(LF in JV)) throw new Error(`Unrecognized event type ${FF.evt}`);
        return QV[LF].payload.parse(FF)
      }(vV.parse(LF)) : function(FF) {
        return Object.assign(Object.assign({}, FF), {
          data: oV(FF)
        })
      }(BV.passthrough().parse(LF))
    }

    function OV(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const VF = tE.extend({
        cmd: My(LF),
        data: yF
      });
      return async yF => {
        const UF = await FF({
          cmd: LF,
          args: yF,
          transfer: EF(yF)
        });
        return VF.parse(UF).data
      }
    }

    function jV(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const yF = qE[FF].response,
        EF = tE.extend({
          cmd: My(FF),
          data: yF
        });
      return yF => async VF => {
        const UF = await yF({
          cmd: FF,
          args: VF,
          transfer: LF(VF)
        });
        return EF.parse(UF).data
      }
    }
    const YV = FF => OV(FF, fE.AUTHORIZE, wV),
      xV = FF => OV(FF, fE.CAPTURE_LOG, MV),
      TV = FF => OV(FF, fE.ENCOURAGE_HW_ACCELERATION, cV),
      iV = FF => OV(FF, fE.GET_CHANNEL, qV),
      dV = FF => OV(FF, fE.GET_ENTITLEMENTS_EMBEDDED, IV),
      FU = FF => OV(FF, fE.GET_SKUS_EMBEDDED, nV),
      LU = FF => OV(FF, fE.GET_CHANNEL_PERMISSIONS, mV),
      yU = FF => OV(FF, fE.GET_PLATFORM_BEHAVIORS, zV),
      EU = FF => OV(FF, fE.OPEN_EXTERNAL_LINK, hV),
      VU = FF => OV(FF, fE.OPEN_INVITE_DIALOG, MV);
    cE.EJ({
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
      type: cE.shape.type.optional(),
      instance: cE.shape.instance.optional()
    }).nullable();
    const UU = FF => OV(FF, fE.SET_ACTIVITY, PV),
      ZU = FF => OV(FF, fE.SET_CONFIG, WV);
    const pU = FF => ({
        lock_state: FF.lock_state,
        picture_in_picture_lock_state: FF.picture_in_picture_lock_state
      }),
      uU = FF => function(FF) {
        let {
          sendCommand: LF,
          cmd: yF,
          response: EF,
          fallbackTransform: VF,
          transferTransform: UF = () => {}
        } = FF;
        const ZF = tE.extend({
          cmd: My(yF),
          data: EF
        });
        return async FF => {
          try {
            const EF = await LF({
              cmd: yF,
              args: FF,
              transfer: UF(FF)
            });
            return ZF.parse(EF).data
          } catch (EF) {
            if (EF.code === xy.INVALID_PAYLOAD) {
              const EF = VF(FF),
                pF = await LF({
                  cmd: yF,
                  args: EF,
                  transfer: UF(EF)
                });
              return ZF.parse(pF).data
            }
            throw EF
          }
        }
      }({
        sendCommand: FF,
        cmd: fE.SET_ORIENTATION_LOCK_STATE,
        response: MV,
        fallbackTransform: pU
      }),
      HU = FF => OV(FF, fE.START_PURCHASE, DV),
      NU = FF => OV(FF, fE.USER_SETTINGS_GET_LOCALE, KV),
      rU = jV(wE.AUTHENTICATE),
      AU = jV(wE.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      CU = jV(wE.GET_QUEST),
      JU = jV(wE.GET_QUEST_ENROLLMENT_STATUS),
      GU = jV(wE.GET_RELATIONSHIPS),
      eU = jV(wE.GET_USER),
      bU = jV(wE.INITIATE_IMAGE_UPLOAD),
      vU = jV(wE.INVITE_USER_EMBEDDED),
      QU = jV(wE.OPEN_SHARE_MOMENT_DIALOG),
      MU = jV(wE.QUEST_START_TIMER),
      wU = jV(wE.REQUEST_PROXY_TICKET_REFRESH),
      aU = jV(wE.SHARE_INTERACTION),
      RU = jV(wE.SHARE_LINK);
    class qU extends Error {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(LF), this.code = FF, this.message = LF, this.name = "Discord SDK Error"
      }
    }
    const gU = ["log", "warn", "debug", "info", "error"];
    var fU = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let tU;
    const XU = new Uint8Array(16);
    const kU = [];
    for (let vZ = 0; vZ < 256; ++vZ) kU.push((vZ + 256).toString(16).slice(1));

    function PU(FF, LF, yF) {
      if (fU.randomUUID && !LF && !FF) return fU.randomUUID();
      const EF = (FF = FF || {}).random ?? FF.rng?.() ?? function() {
        if (!tU) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          tU = crypto.getRandomValues.bind(crypto)
        }
        return tU(XU)
      }();
      if (EF.length < 16) throw new Error("Random bytes length must be >= 16");
      return EF[6] = 15 & EF[6] | 64, EF[8] = 63 & EF[8] | 128,
        function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (kU[FF[LF + 0]] + kU[FF[LF + 1]] + kU[FF[LF + 2]] + kU[FF[LF + 3]] + "-" + kU[FF[LF + 4]] + kU[FF[LF + 5]] + "-" + kU[FF[LF + 6]] + kU[FF[LF + 7]] + "-" + kU[FF[LF + 8]] + kU[FF[LF + 9]] + "-" + kU[FF[LF + 10]] + kU[FF[LF + 11]] + kU[FF[LF + 12]] + kU[FF[LF + 13]] + kU[FF[LF + 14]] + kU[FF[LF + 15]]).toLowerCase()
        }(EF)
    }
    var nU;
    ! function(FF) {
      FF[FF.HANDSHAKE = 0] = "HANDSHAKE", FF[FF.FRAME = 1] = "FRAME", FF[FF.CLOSE = 2] = "CLOSE", FF[FF.HELLO = 3] = "HELLO"
    }(nU || (nU = {}));
    const IU = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class DU {
      getTransfer(FF) {
        var LF;
        switch (FF.cmd) {
          case fE.SUBSCRIBE:
          case fE.UNSUBSCRIBE:
            return;
          default:
            return null !== (LF = FF.transfer) && void 0 !== LF ? LF : void 0
        }
      }
      constructor(FF, LF) {
        var yF;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new rF, this.pendingCommands = new Map, this.sendCommand = FF => {
            var LF;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const yF = PU();
            null === (LF = this.source) || void 0 === LF || LF.postMessage([nU.FRAME, Object.assign(Object.assign({}, FF), {
              nonce: yF
            })], this.sourceOrigin, this.getTransfer(FF));
            return new Promise(((FF, LF) => {
              this.pendingCommands.set(yF, {
                resolve: FF,
                reject: LF
              })
            }))
          }, this.commands = (yF = this.sendCommand, {
            authorize: YV(yF),
            captureLog: xV(yF),
            encourageHardwareAcceleration: TV(yF),
            getChannel: iV(yF),
            getChannelPermissions: LU(yF),
            getEntitlements: dV(yF),
            getPlatformBehaviors: yU(yF),
            getSkus: FU(yF),
            openExternalLink: EU(yF),
            openInviteDialog: VU(yF),
            setActivity: UU(yF),
            setConfig: ZU(yF),
            setOrientationLockState: uU(yF),
            startPurchase: HU(yF),
            userSettingsGetLocale: NU(yF),
            getInstanceConnectedParticipants: AU(yF),
            authenticate: rU(yF),
            getActivityInstanceConnectedParticipants: AU(yF),
            getQuest: CU(yF),
            getQuestEnrollmentStatus: JU(yF),
            getRelationships: GU(yF),
            getUser: eU(yF),
            initiateImageUpload: bU(yF),
            inviteUserEmbedded: vU(yF),
            openShareMomentDialog: QU(yF),
            questStartTimer: MU(yF),
            requestProxyTicketRefresh: wU(yF),
            shareInteraction: aU(yF),
            shareLink: RU(yF)
          }), this.handleMessage = FF => {
            if (!IU.has(FF.origin)) return;
            const LF = FF.data;
            if (!Array.isArray(LF)) return;
            const [yF, EF] = LF;
            switch (yF) {
              case nU.HELLO:
                return;
              case nU.CLOSE:
                return this.handleClose(EF);
              case nU.HANDSHAKE:
                return this.handleHandshake();
              case nU.FRAME:
                return this.handleFrame(EF);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = FF, this.configuration = null !== LF && void 0 !== LF ? LF : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = iy.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const EF = new URLSearchParams(this._getSearch()),
          VF = EF.get("frame_id");
        if (!VF) throw new Error("frame_id query param is not defined");
        this.frameId = VF;
        const UF = EF.get("instance_id");
        if (!UF) throw new Error("instance_id query param is not defined");
        this.instanceId = UF;
        const ZF = EF.get("platform");
        if (!ZF) throw new Error("platform query param is not defined");
        if (ZF !== iy.DESKTOP && ZF !== iy.MOBILE) throw new Error(`Invalid query param "platform" of "${ZF}". Valid values are "${iy.DESKTOP}" or "${iy.MOBILE}"`);
        this.platform = ZF, this.customId = EF.get("custom_id"), this.referrerId = EF.get("referrer_id"), this.guildId = EF.get("guild_id"), this.channelId = EF.get("channel_id"), this.locationId = EF.get("location_id"), this.mobileAppVersion = EF.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var FF;
          return [null !== (FF = window.parent.opener) && void 0 !== FF ? FF : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(FF, LF) {
        var yF;
        window.removeEventListener("message", this.handleMessage);
        const EF = PU();
        null === (yF = this.source) || void 0 === yF || yF.postMessage([nU.CLOSE, {
          code: FF,
          message: LF,
          nonce: EF
        }], this.sourceOrigin)
      }
      async subscribe(FF, LF) {
        for (var yF = arguments.length, EF = new Array(yF > 2 ? yF - 2 : 0), VF = 2; VF < yF; VF++) EF[VF - 2] = arguments[VF];
        const [UF] = EF, ZF = this.eventBus.listenerCount(FF), pF = this.eventBus.on(FF, LF);
        return Object.values(JV).includes(FF) && FF !== JV.READY && 0 === ZF && await this.sendCommand({
          cmd: fE.SUBSCRIBE,
          args: UF,
          evt: FF
        }), pF
      }
      async unsubscribe(FF, LF) {
        for (var yF = arguments.length, EF = new Array(yF > 2 ? yF - 2 : 0), VF = 2; VF < yF; VF++) EF[VF - 2] = arguments[VF];
        const [UF] = EF;
        return FF !== JV.READY && 1 === this.eventBus.listenerCount(FF) && await this.sendCommand({
          cmd: fE.UNSUBSCRIBE,
          evt: FF,
          args: UF
        }), this.eventBus.off(FF, LF)
      }
      async ready() {
        this.isReady || await new Promise((FF => {
          this.eventBus.once(JV.READY, FF)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (FF) {
          return -1
        }
        return -1
      }
      handshake() {
        var FF;
        const LF = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          yF = this.parseMajorMobileVersion();
        (this.platform === iy.DESKTOP || yF >= 250) && (LF.sdk_version = this.sdkVersion), null === (FF = this.source) || void 0 === FF || FF.postMessage([nU.HANDSHAKE, LF], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(JV.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const FF = (FF, LF) => {
          this.commands.captureLog({
            level: FF,
            message: LF
          })
        };
        gU.forEach((LF => {
          ! function(FF, LF, yF) {
            const EF = FF[LF],
              VF = FF;
            EF && (FF[LF] = function() {
              const FF = [].slice.call(arguments),
                UF = "" + FF.join(" ");
              yF(LF, UF), EF.apply(VF, FF)
            })
          }(console, LF, FF)
        }))
      }
      handleClose(FF) {
        sV.parse(FF)
      }
      handleHandshake() {}
      handleFrame(FF) {
        var LF, yF;
        let EF;
        try {
          EF = lV(FF)
        } catch (VF) {
          return console.error("Failed to parse", FF), void console.error(VF)
        }
        if ("DISPATCH" === EF.cmd) this.eventBus.emit(EF.evt, EF.data);
        else {
          if (EF.evt === CV) {
            if (null != EF.nonce) return null === (LF = this.pendingCommands.get(EF.nonce)) || void 0 === LF || LF.reject(EF.data), void this.pendingCommands.delete(EF.nonce);
            this.eventBus.emit("error", new qU(EF.data.code, EF.data.message))
          }
          if (null == EF.nonce) return void console.error("Missing nonce", FF);
          null === (yF = this.pendingCommands.get(EF.nonce)) || void 0 === yF || yF.resolve(EF), this.pendingCommands.delete(EF.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var WU, KU = 1e9,
      cU = !0,
      mU = "[DecimalError] ",
      hU = mU + "Invalid argument: ",
      zU = mU + "Exponent out of range: ",
      BU = Math.floor,
      oU = Math.pow,
      sU = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      SU = 1e7,
      lU = 9007199254740991,
      OU = BU(1286742750677284.5),
      jU = {};

    function YU(FF, LF) {
      var yF, EF, VF, UF, ZF, pF, uF, HF, NF = FF.constructor,
        rF = NF.precision;
      if (!FF.s || !LF.s) return LF.s || (LF = new NF(FF)), cU ? UZ(LF, rF) : LF;
      if (uF = FF.d, HF = LF.d, ZF = FF.e, VF = LF.e, uF = uF.slice(), UF = ZF - VF) {
        for (UF < 0 ? (EF = uF, UF = -UF, pF = HF.length) : (EF = HF, VF = ZF, pF = uF.length), UF > (pF = (ZF = Math.ceil(rF / 7)) > pF ? ZF + 1 : pF + 1) && (UF = pF, EF.length = 1), EF.reverse(); UF--;) EF.push(0);
        EF.reverse()
      }
      for ((pF = uF.length) - (UF = HF.length) < 0 && (UF = pF, EF = HF, HF = uF, uF = EF), yF = 0; UF;) yF = (uF[--UF] = uF[UF] + HF[UF] + yF) / SU | 0, uF[UF] %= SU;
      for (yF && (uF.unshift(yF), ++VF), pF = uF.length; 0 == uF[--pF];) uF.pop();
      return LF.d = uF, LF.e = VF, cU ? UZ(LF, rF) : LF
    }

    function xU(FF, LF, yF) {
      if (FF !== ~~FF || FF < LF || FF > yF) throw Error(hU + FF)
    }

    function TU(FF) {
      var LF, yF, EF, VF = FF.length - 1,
        UF = "",
        ZF = FF[0];
      if (VF > 0) {
        for (UF += ZF, LF = 1; LF < VF; LF++)(yF = 7 - (EF = FF[LF] + "").length) && (UF += yZ(yF)), UF += EF;
        (yF = 7 - (EF = (ZF = FF[LF]) + "").length) && (UF += yZ(yF))
      } else if (0 === ZF) return "0";
      for (; ZF % 10 === 0;) ZF /= 10;
      return UF + ZF
    }
    jU.absoluteValue = jU.abs = function() {
      var FF = new this.constructor(this);
      return FF.s && (FF.s = 1), FF
    }, jU.comparedTo = jU.cmp = function(FF) {
      var LF, yF, EF, VF, UF = this;
      if (FF = new UF.constructor(FF), UF.s !== FF.s) return UF.s || -FF.s;
      if (UF.e !== FF.e) return UF.e > FF.e ^ UF.s < 0 ? 1 : -1;
      for (LF = 0, yF = (EF = UF.d.length) < (VF = FF.d.length) ? EF : VF; LF < yF; ++LF)
        if (UF.d[LF] !== FF.d[LF]) return UF.d[LF] > FF.d[LF] ^ UF.s < 0 ? 1 : -1;
      return EF === VF ? 0 : EF > VF ^ UF.s < 0 ? 1 : -1
    }, jU.decimalPlaces = jU.dp = function() {
      var FF = this,
        LF = FF.d.length - 1,
        yF = 7 * (LF - FF.e);
      if (LF = FF.d[LF])
        for (; LF % 10 == 0; LF /= 10) yF--;
      return yF < 0 ? 0 : yF
    }, jU.dividedBy = jU.div = function(FF) {
      return iU(this, new this.constructor(FF))
    }, jU.dividedToIntegerBy = jU.idiv = function(FF) {
      var LF = this.constructor;
      return UZ(iU(this, new LF(FF), 0, 1), LF.precision)
    }, jU.equals = jU.eq = function(FF) {
      return !this.cmp(FF)
    }, jU.exponent = function() {
      return FZ(this)
    }, jU.greaterThan = jU.gt = function(FF) {
      return this.cmp(FF) > 0
    }, jU.greaterThanOrEqualTo = jU.gte = function(FF) {
      return this.cmp(FF) >= 0
    }, jU.isInteger = jU.isint = function() {
      return this.e > this.d.length - 2
    }, jU.isNegative = jU.isneg = function() {
      return this.s < 0
    }, jU.isPositive = jU.ispos = function() {
      return this.s > 0
    }, jU.isZero = function() {
      return 0 === this.s
    }, jU.lessThan = jU.lt = function(FF) {
      return this.cmp(FF) < 0
    }, jU.lessThanOrEqualTo = jU.lte = function(FF) {
      return this.cmp(FF) < 1
    }, jU.logarithm = jU.log = function(FF) {
      var LF, yF = this,
        EF = yF.constructor,
        VF = EF.precision,
        UF = VF + 5;
      if (void 0 === FF) FF = new EF(10);
      else if ((FF = new EF(FF)).s < 1 || FF.eq(WU)) throw Error(mU + "NaN");
      if (yF.s < 1) throw Error(mU + (yF.s ? "NaN" : "-Infinity"));
      return yF.eq(WU) ? new EF(0) : (cU = !1, LF = iU(EZ(yF, UF), EZ(FF, UF), UF), cU = !0, UZ(LF, VF))
    }, jU.minus = jU.sub = function(FF) {
      var LF = this;
      return FF = new LF.constructor(FF), LF.s == FF.s ? ZZ(LF, FF) : YU(LF, (FF.s = -FF.s, FF))
    }, jU.modulo = jU.mod = function(FF) {
      var LF, yF = this,
        EF = yF.constructor,
        VF = EF.precision;
      if (!(FF = new EF(FF)).s) throw Error(mU + "NaN");
      return yF.s ? (cU = !1, LF = iU(yF, FF, 0, 1).times(FF), cU = !0, yF.minus(LF)) : UZ(new EF(yF), VF)
    }, jU.naturalExponential = jU.exp = function() {
      return dU(this)
    }, jU.naturalLogarithm = jU.ln = function() {
      return EZ(this)
    }, jU.negated = jU.neg = function() {
      var FF = new this.constructor(this);
      return FF.s = -FF.s || 0, FF
    }, jU.plus = jU.add = function(FF) {
      var LF = this;
      return FF = new LF.constructor(FF), LF.s == FF.s ? YU(LF, FF) : ZZ(LF, (FF.s = -FF.s, FF))
    }, jU.precision = jU.sd = function(FF) {
      var LF, yF, EF, VF = this;
      if (void 0 !== FF && FF !== !!FF && 1 !== FF && 0 !== FF) throw Error(hU + FF);
      if (LF = FZ(VF) + 1, yF = 7 * (EF = VF.d.length - 1) + 1, EF = VF.d[EF]) {
        for (; EF % 10 == 0; EF /= 10) yF--;
        for (EF = VF.d[0]; EF >= 10; EF /= 10) yF++
      }
      return FF && LF > yF ? LF : yF
    }, jU.squareRoot = jU.sqrt = function() {
      var FF, LF, yF, EF, VF, UF, ZF, pF = this,
        uF = pF.constructor;
      if (pF.s < 1) {
        if (!pF.s) return new uF(0);
        throw Error(mU + "NaN")
      }
      for (FF = FZ(pF), cU = !1, 0 == (VF = Math.sqrt(+pF)) || VF == 1 / 0 ? (((LF = TU(pF.d)).length + FF) % 2 == 0 && (LF += "0"), VF = Math.sqrt(LF), FF = BU((FF + 1) / 2) - (FF < 0 || FF % 2), EF = new uF(LF = VF == 1 / 0 ? "5e" + FF : (LF = VF.toExponential()).slice(0, LF.indexOf("e") + 1) + FF)) : EF = new uF(VF.toString()), VF = ZF = (yF = uF.precision) + 3;;)
        if (EF = (UF = EF).plus(iU(pF, UF, ZF + 2)).times(.5), TU(UF.d).slice(0, ZF) === (LF = TU(EF.d)).slice(0, ZF)) {
          if (LF = LF.slice(ZF - 3, ZF + 1), VF == ZF && "4999" == LF) {
            if (UZ(UF, yF + 1, 0), UF.times(UF).eq(pF)) {
              EF = UF;
              break
            }
          } else if ("9999" != LF) break;
          ZF += 4
        } return cU = !0, UZ(EF, yF)
    }, jU.times = jU.mul = function(FF) {
      var LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF = this,
        rF = NF.constructor,
        AF = NF.d,
        CF = (FF = new rF(FF)).d;
      if (!NF.s || !FF.s) return new rF(0);
      for (FF.s *= NF.s, yF = NF.e + FF.e, (uF = AF.length) < (HF = CF.length) && (UF = AF, AF = CF, CF = UF, ZF = uF, uF = HF, HF = ZF), UF = [], EF = ZF = uF + HF; EF--;) UF.push(0);
      for (EF = HF; --EF >= 0;) {
        for (LF = 0, VF = uF + EF; VF > EF;) pF = UF[VF] + CF[EF] * AF[VF - EF - 1] + LF, UF[VF--] = pF % SU | 0, LF = pF / SU | 0;
        UF[VF] = (UF[VF] + LF) % SU | 0
      }
      for (; !UF[--ZF];) UF.pop();
      return LF ? ++yF : UF.shift(), FF.d = UF, FF.e = yF, cU ? UZ(FF, rF.precision) : FF
    }, jU.toDecimalPlaces = jU.todp = function(FF, LF) {
      var yF = this,
        EF = yF.constructor;
      return yF = new EF(yF), void 0 === FF ? yF : (xU(FF, 0, KU), void 0 === LF ? LF = EF.rounding : xU(LF, 0, 8), UZ(yF, FF + FZ(yF) + 1, LF))
    }, jU.toExponential = function(FF, LF) {
      var yF, EF = this,
        VF = EF.constructor;
      return void 0 === FF ? yF = pZ(EF, !0) : (xU(FF, 0, KU), void 0 === LF ? LF = VF.rounding : xU(LF, 0, 8), yF = pZ(EF = UZ(new VF(EF), FF + 1, LF), !0, FF + 1)), yF
    }, jU.toFixed = function(FF, LF) {
      var yF, EF, VF = this,
        UF = VF.constructor;
      return void 0 === FF ? pZ(VF) : (xU(FF, 0, KU), void 0 === LF ? LF = UF.rounding : xU(LF, 0, 8), yF = pZ((EF = UZ(new UF(VF), FF + FZ(VF) + 1, LF)).abs(), !1, FF + FZ(EF) + 1), VF.isneg() && !VF.isZero() ? "-" + yF : yF)
    }, jU.toInteger = jU.toint = function() {
      var FF = this,
        LF = FF.constructor;
      return UZ(new LF(FF), FZ(FF) + 1, LF.rounding)
    }, jU.toNumber = function() {
      return +this
    }, jU.toPower = jU.pow = function(FF) {
      var LF, yF, EF, VF, UF, ZF, pF = this,
        uF = pF.constructor,
        HF = +(FF = new uF(FF));
      if (!FF.s) return new uF(WU);
      if (!(pF = new uF(pF)).s) {
        if (FF.s < 1) throw Error(mU + "Infinity");
        return pF
      }
      if (pF.eq(WU)) return pF;
      if (EF = uF.precision, FF.eq(WU)) return UZ(pF, EF);
      if (ZF = (LF = FF.e) >= (yF = FF.d.length - 1), UF = pF.s, ZF) {
        if ((yF = HF < 0 ? -HF : HF) <= lU) {
          for (VF = new uF(WU), LF = Math.ceil(EF / 7 + 4), cU = !1; yF % 2 && uZ((VF = VF.times(pF)).d, LF), 0 !== (yF = BU(yF / 2));) uZ((pF = pF.times(pF)).d, LF);
          return cU = !0, FF.s < 0 ? new uF(WU).div(VF) : UZ(VF, EF)
        }
      } else if (UF < 0) throw Error(mU + "NaN");
      return UF = UF < 0 && 1 & FF.d[Math.max(LF, yF)] ? -1 : 1, pF.s = 1, cU = !1, VF = FF.times(EZ(pF, EF + 12)), cU = !0, (VF = dU(VF)).s = UF, VF
    }, jU.toPrecision = function(FF, LF) {
      var yF, EF, VF = this,
        UF = VF.constructor;
      return void 0 === FF ? EF = pZ(VF, (yF = FZ(VF)) <= UF.toExpNeg || yF >= UF.toExpPos) : (xU(FF, 1, KU), void 0 === LF ? LF = UF.rounding : xU(LF, 0, 8), EF = pZ(VF = UZ(new UF(VF), FF, LF), FF <= (yF = FZ(VF)) || yF <= UF.toExpNeg, FF)), EF
    }, jU.toSignificantDigits = jU.tosd = function(FF, LF) {
      var yF = this.constructor;
      return void 0 === FF ? (FF = yF.precision, LF = yF.rounding) : (xU(FF, 1, KU), void 0 === LF ? LF = yF.rounding : xU(LF, 0, 8)), UZ(new yF(this), FF, LF)
    }, jU.toString = jU.valueOf = jU.val = jU.toJSON = jU[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var FF = this,
        LF = FZ(FF),
        yF = FF.constructor;
      return pZ(FF, LF <= yF.toExpNeg || LF >= yF.toExpPos)
    };
    var iU = function() {
      function FF(FF, LF) {
        var yF, EF = 0,
          VF = FF.length;
        for (FF = FF.slice(); VF--;) yF = FF[VF] * LF + EF, FF[VF] = yF % SU | 0, EF = yF / SU | 0;
        return EF && FF.unshift(EF), FF
      }

      function LF(FF, LF, yF, EF) {
        var VF, UF;
        if (yF != EF) UF = yF > EF ? 1 : -1;
        else
          for (VF = UF = 0; VF < yF; VF++)
            if (FF[VF] != LF[VF]) {
              UF = FF[VF] > LF[VF] ? 1 : -1;
              break
            } return UF
      }

      function yF(FF, LF, yF) {
        for (var EF = 0; yF--;) FF[yF] -= EF, EF = FF[yF] < LF[yF] ? 1 : 0, FF[yF] = EF * SU + FF[yF] - LF[yF];
        for (; !FF[0] && FF.length > 1;) FF.shift()
      }
      return function(EF, VF, UF, ZF) {
        var pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF, vF, QF, MF, wF, aF, RF, qF, gF = EF.constructor,
          fF = EF.s == VF.s ? 1 : -1,
          tF = EF.d,
          XF = VF.d;
        if (!EF.s) return new gF(EF);
        if (!VF.s) throw Error(mU + "Division by zero");
        for (uF = EF.e - VF.e, RF = XF.length, wF = tF.length, JF = (CF = new gF(fF)).d = [], HF = 0; XF[HF] == (tF[HF] || 0);) ++HF;
        if (XF[HF] > (tF[HF] || 0) && --uF, (vF = null == UF ? UF = gF.precision : ZF ? UF + (FZ(EF) - FZ(VF)) + 1 : UF) < 0) return new gF(0);
        if (vF = vF / 7 + 2 | 0, HF = 0, 1 == RF)
          for (NF = 0, XF = XF[0], vF++;
            (HF < wF || NF) && vF--; HF++) QF = NF * SU + (tF[HF] || 0), JF[HF] = QF / XF | 0, NF = QF % XF | 0;
        else {
          for ((NF = SU / (XF[0] + 1) | 0) > 1 && (XF = FF(XF, NF), tF = FF(tF, NF), RF = XF.length, wF = tF.length), MF = RF, eF = (GF = tF.slice(0, RF)).length; eF < RF;) GF[eF++] = 0;
          (qF = XF.slice()).unshift(0), aF = XF[0], XF[1] >= SU / 2 && ++aF;
          do {
            NF = 0, (pF = LF(XF, GF, RF, eF)) < 0 ? (bF = GF[0], RF != eF && (bF = bF * SU + (GF[1] || 0)), (NF = bF / aF | 0) > 1 ? (NF >= SU && (NF = SU - 1), 1 == (pF = LF(rF = FF(XF, NF), GF, AF = rF.length, eF = GF.length)) && (NF--, yF(rF, RF < AF ? qF : XF, AF))) : (0 == NF && (pF = NF = 1), rF = XF.slice()), (AF = rF.length) < eF && rF.unshift(0), yF(GF, rF, eF), -1 == pF && (pF = LF(XF, GF, RF, eF = GF.length)) < 1 && (NF++, yF(GF, RF < eF ? qF : XF, eF)), eF = GF.length) : 0 === pF && (NF++, GF = [0]), JF[HF++] = NF, pF && GF[0] ? GF[eF++] = tF[MF] || 0 : (GF = [tF[MF]], eF = 1)
          } while ((MF++ < wF || void 0 !== GF[0]) && vF--)
        }
        return JF[0] || JF.shift(), CF.e = uF, UZ(CF, ZF ? UF + FZ(CF) + 1 : UF)
      }
    }();

    function dU(FF, LF) {
      var yF, EF, VF, UF, ZF, pF = 0,
        uF = 0,
        HF = FF.constructor,
        NF = HF.precision;
      if (FZ(FF) > 16) throw Error(zU + FZ(FF));
      if (!FF.s) return new HF(WU);
      for (null == LF ? (cU = !1, ZF = NF) : ZF = LF, UF = new HF(.03125); FF.abs().gte(.1);) FF = FF.times(UF), uF += 5;
      for (ZF += Math.log(oU(2, uF)) / Math.LN10 * 2 + 5 | 0, yF = EF = VF = new HF(WU), HF.precision = ZF;;) {
        if (EF = UZ(EF.times(FF), ZF), yF = yF.times(++pF), TU((UF = VF.plus(iU(EF, yF, ZF))).d).slice(0, ZF) === TU(VF.d).slice(0, ZF)) {
          for (; uF--;) VF = UZ(VF.times(VF), ZF);
          return HF.precision = NF, null == LF ? (cU = !0, UZ(VF, NF)) : VF
        }
        VF = UF
      }
    }

    function FZ(FF) {
      for (var LF = 7 * FF.e, yF = FF.d[0]; yF >= 10; yF /= 10) LF++;
      return LF
    }

    function LZ(FF, LF, yF) {
      if (LF > FF.LN10.sd()) throw cU = !0, yF && (FF.precision = yF), Error(mU + "LN10 precision limit exceeded");
      return UZ(new FF(FF.LN10), LF)
    }

    function yZ(FF) {
      for (var LF = ""; FF--;) LF += "0";
      return LF
    }

    function EZ(FF, LF) {
      var yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF = 1,
        AF = FF,
        CF = AF.d,
        JF = AF.constructor,
        GF = JF.precision;
      if (AF.s < 1) throw Error(mU + (AF.s ? "NaN" : "-Infinity"));
      if (AF.eq(WU)) return new JF(0);
      if (null == LF ? (cU = !1, HF = GF) : HF = LF, AF.eq(10)) return null == LF && (cU = !0), LZ(JF, HF);
      if (HF += 10, JF.precision = HF, EF = (yF = TU(CF)).charAt(0), UF = FZ(AF), !(Math.abs(UF) < 15e14)) return uF = LZ(JF, HF + 2, GF).times(UF + ""), AF = EZ(new JF(EF + "." + yF.slice(1)), HF - 10).plus(uF), JF.precision = GF, null == LF ? (cU = !0, UZ(AF, GF)) : AF;
      for (; EF < 7 && 1 != EF || 1 == EF && yF.charAt(1) > 3;) EF = (yF = TU((AF = AF.times(FF)).d)).charAt(0), rF++;
      for (UF = FZ(AF), EF > 1 ? (AF = new JF("0." + yF), UF++) : AF = new JF(EF + "." + yF.slice(1)), pF = ZF = AF = iU(AF.minus(WU), AF.plus(WU), HF), NF = UZ(AF.times(AF), HF), VF = 3;;) {
        if (ZF = UZ(ZF.times(NF), HF), TU((uF = pF.plus(iU(ZF, new JF(VF), HF))).d).slice(0, HF) === TU(pF.d).slice(0, HF)) return pF = pF.times(2), 0 !== UF && (pF = pF.plus(LZ(JF, HF + 2, GF).times(UF + ""))), pF = iU(pF, new JF(rF), HF), JF.precision = GF, null == LF ? (cU = !0, UZ(pF, GF)) : pF;
        pF = uF, VF += 2
      }
    }

    function VZ(FF, LF) {
      var yF, EF, VF;
      for ((yF = LF.indexOf(".")) > -1 && (LF = LF.replace(".", "")), (EF = LF.search(/e/i)) > 0 ? (yF < 0 && (yF = EF), yF += +LF.slice(EF + 1), LF = LF.substring(0, EF)) : yF < 0 && (yF = LF.length), EF = 0; 48 === LF.charCodeAt(EF);) ++EF;
      for (VF = LF.length; 48 === LF.charCodeAt(VF - 1);) --VF;
      if (LF = LF.slice(EF, VF)) {
        if (VF -= EF, yF = yF - EF - 1, FF.e = BU(yF / 7), FF.d = [], EF = (yF + 1) % 7, yF < 0 && (EF += 7), EF < VF) {
          for (EF && FF.d.push(+LF.slice(0, EF)), VF -= 7; EF < VF;) FF.d.push(+LF.slice(EF, EF += 7));
          EF = 7 - (LF = LF.slice(EF)).length
        } else EF -= VF;
        for (; EF--;) LF += "0";
        if (FF.d.push(+LF), cU && (FF.e > OU || FF.e < -OU)) throw Error(zU + yF)
      } else FF.s = 0, FF.e = 0, FF.d = [0];
      return FF
    }

    function UZ(FF, LF, yF) {
      var EF, VF, UF, ZF, pF, uF, HF, NF, rF = FF.d;
      for (ZF = 1, UF = rF[0]; UF >= 10; UF /= 10) ZF++;
      if ((EF = LF - ZF) < 0) EF += 7, VF = LF, HF = rF[NF = 0];
      else {
        if ((NF = Math.ceil((EF + 1) / 7)) >= (UF = rF.length)) return FF;
        for (HF = UF = rF[NF], ZF = 1; UF >= 10; UF /= 10) ZF++;
        VF = (EF %= 7) - 7 + ZF
      }
      if (void 0 !== yF && (pF = HF / (UF = oU(10, ZF - VF - 1)) % 10 | 0, uF = LF < 0 || void 0 !== rF[NF + 1] || HF % UF, uF = yF < 4 ? (pF || uF) && (0 == yF || yF == (FF.s < 0 ? 3 : 2)) : pF > 5 || 5 == pF && (4 == yF || uF || 6 == yF && (EF > 0 ? VF > 0 ? HF / oU(10, ZF - VF) : 0 : rF[NF - 1]) % 10 & 1 || yF == (FF.s < 0 ? 8 : 7))), LF < 1 || !rF[0]) return uF ? (UF = FZ(FF), rF.length = 1, LF = LF - UF - 1, rF[0] = oU(10, (7 - LF % 7) % 7), FF.e = BU(-LF / 7) || 0) : (rF.length = 1, rF[0] = FF.e = FF.s = 0), FF;
      if (0 == EF ? (rF.length = NF, UF = 1, NF--) : (rF.length = NF + 1, UF = oU(10, 7 - EF), rF[NF] = VF > 0 ? (HF / oU(10, ZF - VF) % oU(10, VF) | 0) * UF : 0), uF)
        for (;;) {
          if (0 == NF) {
            (rF[0] += UF) == SU && (rF[0] = 1, ++FF.e);
            break
          }
          if (rF[NF] += UF, rF[NF] != SU) break;
          rF[NF--] = 0, UF = 1
        }
      for (EF = rF.length; 0 === rF[--EF];) rF.pop();
      if (cU && (FF.e > OU || FF.e < -OU)) throw Error(zU + FZ(FF));
      return FF
    }

    function ZZ(FF, LF) {
      var yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF = FF.constructor,
        CF = AF.precision;
      if (!FF.s || !LF.s) return LF.s ? LF.s = -LF.s : LF = new AF(FF), cU ? UZ(LF, CF) : LF;
      if (uF = FF.d, rF = LF.d, EF = LF.e, HF = FF.e, uF = uF.slice(), ZF = HF - EF) {
        for ((NF = ZF < 0) ? (yF = uF, ZF = -ZF, pF = rF.length) : (yF = rF, EF = HF, pF = uF.length), ZF > (VF = Math.max(Math.ceil(CF / 7), pF) + 2) && (ZF = VF, yF.length = 1), yF.reverse(), VF = ZF; VF--;) yF.push(0);
        yF.reverse()
      } else {
        for ((NF = (VF = uF.length) < (pF = rF.length)) && (pF = VF), VF = 0; VF < pF; VF++)
          if (uF[VF] != rF[VF]) {
            NF = uF[VF] < rF[VF];
            break
          } ZF = 0
      }
      for (NF && (yF = uF, uF = rF, rF = yF, LF.s = -LF.s), pF = uF.length, VF = rF.length - pF; VF > 0; --VF) uF[pF++] = 0;
      for (VF = rF.length; VF > ZF;) {
        if (uF[--VF] < rF[VF]) {
          for (UF = VF; UF && 0 === uF[--UF];) uF[UF] = SU - 1;
          --uF[UF], uF[VF] += SU
        }
        uF[VF] -= rF[VF]
      }
      for (; 0 === uF[--pF];) uF.pop();
      for (; 0 === uF[0]; uF.shift()) --EF;
      return uF[0] ? (LF.d = uF, LF.e = EF, cU ? UZ(LF, CF) : LF) : new AF(0)
    }

    function pZ(FF, LF, yF) {
      var EF, VF = FZ(FF),
        UF = TU(FF.d),
        ZF = UF.length;
      return LF ? (yF && (EF = yF - ZF) > 0 ? UF = UF.charAt(0) + "." + UF.slice(1) + yZ(EF) : ZF > 1 && (UF = UF.charAt(0) + "." + UF.slice(1)), UF = UF + (VF < 0 ? "e" : "e+") + VF) : VF < 0 ? (UF = "0." + yZ(-VF - 1) + UF, yF && (EF = yF - ZF) > 0 && (UF += yZ(EF))) : VF >= ZF ? (UF += yZ(VF + 1 - ZF), yF && (EF = yF - VF - 1) > 0 && (UF = UF + "." + yZ(EF))) : ((EF = VF + 1) < ZF && (UF = UF.slice(0, EF) + "." + UF.slice(EF)), yF && (EF = yF - ZF) > 0 && (VF + 1 === ZF && (UF += "."), UF += yZ(EF))), FF.s < 0 ? "-" + UF : UF
    }

    function uZ(FF, LF) {
      if (FF.length > LF) return FF.length = LF, !0
    }

    function HZ(FF) {
      if (!FF || "object" !== typeof FF) throw Error(mU + "Object expected");
      var LF, yF, EF, VF = ["precision", 1, KU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (LF = 0; LF < VF.length; LF += 3)
        if (void 0 !== (EF = FF[yF = VF[LF]])) {
          if (!(BU(EF) === EF && EF >= VF[LF + 1] && EF <= VF[LF + 2])) throw Error(hU + yF + ": " + EF);
          this[yF] = EF
        } if (void 0 !== (EF = FF[yF = "LN10"])) {
        if (EF != Math.LN10) throw Error(hU + yF + ": " + EF);
        this[yF] = new this(EF)
      }
      return this
    }
    var NZ = function FF(LF) {
      var yF, EF, VF;

      function UF(FF) {
        var LF = this;
        if (!(LF instanceof UF)) return new UF(FF);
        if (LF.constructor = UF, FF instanceof UF) return LF.s = FF.s, LF.e = FF.e, void(LF.d = (FF = FF.d) ? FF.slice() : FF);
        if ("number" === typeof FF) {
          if (0 * FF !== 0) throw Error(hU + FF);
          if (FF > 0) LF.s = 1;
          else {
            if (!(FF < 0)) return LF.s = 0, LF.e = 0, void(LF.d = [0]);
            FF = -FF, LF.s = -1
          }
          return FF === ~~FF && FF < 1e7 ? (LF.e = 0, void(LF.d = [FF])) : VZ(LF, FF.toString())
        }
        if ("string" !== typeof FF) throw Error(hU + FF);
        if (45 === FF.charCodeAt(0) ? (FF = FF.slice(1), LF.s = -1) : LF.s = 1, !sU.test(FF)) throw Error(hU + FF);
        VZ(LF, FF)
      }
      if (UF.prototype = jU, UF.ROUND_UP = 0, UF.ROUND_DOWN = 1, UF.ROUND_CEIL = 2, UF.ROUND_FLOOR = 3, UF.ROUND_HALF_UP = 4, UF.ROUND_HALF_DOWN = 5, UF.ROUND_HALF_EVEN = 6, UF.ROUND_HALF_CEIL = 7, UF.ROUND_HALF_FLOOR = 8, UF.clone = FF, UF.config = UF.set = HZ, void 0 === LF && (LF = {}), LF)
        for (VF = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], yF = 0; yF < VF.length;) LF.hasOwnProperty(EF = VF[yF++]) || (LF[EF] = this[EF]);
      return UF.config(LF), UF
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    WU = new NZ(1);
    var rZ, AZ = NZ;
    ! function(FF) {
      FF.AED = "aed", FF.AFN = "afn", FF.ALL = "all", FF.AMD = "amd", FF.ANG = "ang", FF.AOA = "aoa", FF.ARS = "ars", FF.AUD = "aud", FF.AWG = "awg", FF.AZN = "azn", FF.BAM = "bam", FF.BBD = "bbd", FF.BDT = "bdt", FF.BGN = "bgn", FF.BHD = "bhd", FF.BIF = "bif", FF.BMD = "bmd", FF.BND = "bnd", FF.BOB = "bob", FF.BOV = "bov", FF.BRL = "brl", FF.BSD = "bsd", FF.BTN = "btn", FF.BWP = "bwp", FF.BYN = "byn", FF.BYR = "byr", FF.BZD = "bzd", FF.CAD = "cad", FF.CDF = "cdf", FF.CHE = "che", FF.CHF = "chf", FF.CHW = "chw", FF.CLF = "clf", FF.CLP = "clp", FF.CNY = "cny", FF.COP = "cop", FF.COU = "cou", FF.CRC = "crc", FF.CUC = "cuc", FF.CUP = "cup", FF.CVE = "cve", FF.CZK = "czk", FF.DJF = "djf", FF.DKK = "dkk", FF.DOP = "dop", FF.DZD = "dzd", FF.EGP = "egp", FF.ERN = "ern", FF.ETB = "etb", FF.EUR = "eur", FF.FJD = "fjd", FF.FKP = "fkp", FF.GBP = "gbp", FF.GEL = "gel", FF.GHS = "ghs", FF.GIP = "gip", FF.GMD = "gmd", FF.GNF = "gnf", FF.GTQ = "gtq", FF.GYD = "gyd", FF.HKD = "hkd", FF.HNL = "hnl", FF.HRK = "hrk", FF.HTG = "htg", FF.HUF = "huf", FF.IDR = "idr", FF.ILS = "ils", FF.INR = "inr", FF.IQD = "iqd", FF.IRR = "irr", FF.ISK = "isk", FF.JMD = "jmd", FF.JOD = "jod", FF.JPY = "jpy", FF.KES = "kes", FF.KGS = "kgs", FF.KHR = "khr", FF.KMF = "kmf", FF.KPW = "kpw", FF.KRW = "krw", FF.KWD = "kwd", FF.KYD = "kyd", FF.KZT = "kzt", FF.LAK = "lak", FF.LBP = "lbp", FF.LKR = "lkr", FF.LRD = "lrd", FF.LSL = "lsl", FF.LTL = "ltl", FF.LVL = "lvl", FF.LYD = "lyd", FF.MAD = "mad", FF.MDL = "mdl", FF.MGA = "mga", FF.MKD = "mkd", FF.MMK = "mmk", FF.MNT = "mnt", FF.MOP = "mop", FF.MRO = "mro", FF.MUR = "mur", FF.MVR = "mvr", FF.MWK = "mwk", FF.MXN = "mxn", FF.MXV = "mxv", FF.MYR = "myr", FF.MZN = "mzn", FF.NAD = "nad", FF.NGN = "ngn", FF.NIO = "nio", FF.NOK = "nok", FF.NPR = "npr", FF.NZD = "nzd", FF.OMR = "omr", FF.PAB = "pab", FF.PEN = "pen", FF.PGK = "pgk", FF.PHP = "php", FF.PKR = "pkr", FF.PLN = "pln", FF.PYG = "pyg", FF.QAR = "qar", FF.RON = "ron", FF.RSD = "rsd", FF.RUB = "rub", FF.RWF = "rwf", FF.SAR = "sar", FF.SBD = "sbd", FF.SCR = "scr", FF.SDG = "sdg", FF.SEK = "sek", FF.SGD = "sgd", FF.SHP = "shp", FF.SLL = "sll", FF.SOS = "sos", FF.SRD = "srd", FF.SSP = "ssp", FF.STD = "std", FF.SVC = "svc", FF.SYP = "syp", FF.SZL = "szl", FF.THB = "thb", FF.TJS = "tjs", FF.TMT = "tmt", FF.TND = "tnd", FF.TOP = "top", FF.TRY = "try", FF.TTD = "ttd", FF.TWD = "twd", FF.TZS = "tzs", FF.UAH = "uah", FF.UGX = "ugx", FF.USD = "usd", FF.USN = "usn", FF.USS = "uss", FF.UYI = "uyi", FF.UYU = "uyu", FF.UZS = "uzs", FF.VEF = "vef", FF.VND = "vnd", FF.VUV = "vuv", FF.WST = "wst", FF.XAF = "xaf", FF.XAG = "xag", FF.XAU = "xau", FF.XBA = "xba", FF.XBB = "xbb", FF.XBC = "xbc", FF.XBD = "xbd", FF.XCD = "xcd", FF.XDR = "xdr", FF.XFU = "xfu", FF.XOF = "xof", FF.XPD = "xpd", FF.XPF = "xpf", FF.XPT = "xpt", FF.XSU = "xsu", FF.XTS = "xts", FF.XUA = "xua", FF.YER = "yer", FF.ZAR = "zar", FF.ZMW = "zmw", FF.ZWL = "zwl"
    }(rZ || (rZ = {}));
    const CZ = {
      [rZ.AED]: 2,
      [rZ.AFN]: 2,
      [rZ.ALL]: 2,
      [rZ.AMD]: 2,
      [rZ.ANG]: 2,
      [rZ.AOA]: 2,
      [rZ.ARS]: 2,
      [rZ.AUD]: 2,
      [rZ.AWG]: 2,
      [rZ.AZN]: 2,
      [rZ.BAM]: 2,
      [rZ.BBD]: 2,
      [rZ.BDT]: 2,
      [rZ.BGN]: 2,
      [rZ.BHD]: 3,
      [rZ.BIF]: 0,
      [rZ.BMD]: 2,
      [rZ.BND]: 2,
      [rZ.BOB]: 2,
      [rZ.BOV]: 2,
      [rZ.BRL]: 2,
      [rZ.BSD]: 2,
      [rZ.BTN]: 2,
      [rZ.BWP]: 2,
      [rZ.BYR]: 0,
      [rZ.BYN]: 2,
      [rZ.BZD]: 2,
      [rZ.CAD]: 2,
      [rZ.CDF]: 2,
      [rZ.CHE]: 2,
      [rZ.CHF]: 2,
      [rZ.CHW]: 2,
      [rZ.CLF]: 0,
      [rZ.CLP]: 0,
      [rZ.CNY]: 2,
      [rZ.COP]: 2,
      [rZ.COU]: 2,
      [rZ.CRC]: 2,
      [rZ.CUC]: 2,
      [rZ.CUP]: 2,
      [rZ.CVE]: 2,
      [rZ.CZK]: 2,
      [rZ.DJF]: 0,
      [rZ.DKK]: 2,
      [rZ.DOP]: 2,
      [rZ.DZD]: 2,
      [rZ.EGP]: 2,
      [rZ.ERN]: 2,
      [rZ.ETB]: 2,
      [rZ.EUR]: 2,
      [rZ.FJD]: 2,
      [rZ.FKP]: 2,
      [rZ.GBP]: 2,
      [rZ.GEL]: 2,
      [rZ.GHS]: 2,
      [rZ.GIP]: 2,
      [rZ.GMD]: 2,
      [rZ.GNF]: 0,
      [rZ.GTQ]: 2,
      [rZ.GYD]: 2,
      [rZ.HKD]: 2,
      [rZ.HNL]: 2,
      [rZ.HRK]: 2,
      [rZ.HTG]: 2,
      [rZ.HUF]: 2,
      [rZ.IDR]: 2,
      [rZ.ILS]: 2,
      [rZ.INR]: 2,
      [rZ.IQD]: 3,
      [rZ.IRR]: 2,
      [rZ.ISK]: 0,
      [rZ.JMD]: 2,
      [rZ.JOD]: 3,
      [rZ.JPY]: 0,
      [rZ.KES]: 2,
      [rZ.KGS]: 2,
      [rZ.KHR]: 2,
      [rZ.KMF]: 0,
      [rZ.KPW]: 2,
      [rZ.KRW]: 0,
      [rZ.KWD]: 3,
      [rZ.KYD]: 2,
      [rZ.KZT]: 2,
      [rZ.LAK]: 2,
      [rZ.LBP]: 2,
      [rZ.LKR]: 2,
      [rZ.LRD]: 2,
      [rZ.LSL]: 2,
      [rZ.LTL]: 2,
      [rZ.LVL]: 2,
      [rZ.LYD]: 3,
      [rZ.MAD]: 2,
      [rZ.MDL]: 2,
      [rZ.MGA]: 2,
      [rZ.MKD]: 2,
      [rZ.MMK]: 2,
      [rZ.MNT]: 2,
      [rZ.MOP]: 2,
      [rZ.MRO]: 2,
      [rZ.MUR]: 2,
      [rZ.MVR]: 2,
      [rZ.MWK]: 2,
      [rZ.MXN]: 2,
      [rZ.MXV]: 2,
      [rZ.MYR]: 2,
      [rZ.MZN]: 2,
      [rZ.NAD]: 2,
      [rZ.NGN]: 2,
      [rZ.NIO]: 2,
      [rZ.NOK]: 2,
      [rZ.NPR]: 2,
      [rZ.NZD]: 2,
      [rZ.OMR]: 3,
      [rZ.PAB]: 2,
      [rZ.PEN]: 2,
      [rZ.PGK]: 2,
      [rZ.PHP]: 2,
      [rZ.PKR]: 2,
      [rZ.PLN]: 2,
      [rZ.PYG]: 0,
      [rZ.QAR]: 2,
      [rZ.RON]: 2,
      [rZ.RSD]: 2,
      [rZ.RUB]: 2,
      [rZ.RWF]: 0,
      [rZ.SAR]: 2,
      [rZ.SBD]: 2,
      [rZ.SCR]: 2,
      [rZ.SDG]: 2,
      [rZ.SEK]: 2,
      [rZ.SGD]: 2,
      [rZ.SHP]: 2,
      [rZ.SLL]: 2,
      [rZ.SOS]: 2,
      [rZ.SRD]: 2,
      [rZ.SSP]: 2,
      [rZ.STD]: 2,
      [rZ.SVC]: 2,
      [rZ.SYP]: 2,
      [rZ.SZL]: 2,
      [rZ.THB]: 2,
      [rZ.TJS]: 2,
      [rZ.TMT]: 2,
      [rZ.TND]: 3,
      [rZ.TOP]: 2,
      [rZ.TRY]: 2,
      [rZ.TTD]: 2,
      [rZ.TWD]: 2,
      [rZ.TZS]: 2,
      [rZ.UAH]: 2,
      [rZ.UGX]: 0,
      [rZ.USD]: 2,
      [rZ.USN]: 2,
      [rZ.USS]: 2,
      [rZ.UYI]: 0,
      [rZ.UYU]: 2,
      [rZ.UZS]: 2,
      [rZ.VEF]: 2,
      [rZ.VND]: 0,
      [rZ.VUV]: 0,
      [rZ.WST]: 2,
      [rZ.XAF]: 0,
      [rZ.XAG]: 0,
      [rZ.XAU]: 0,
      [rZ.XBA]: 0,
      [rZ.XBB]: 0,
      [rZ.XBC]: 0,
      [rZ.XBD]: 0,
      [rZ.XCD]: 2,
      [rZ.XDR]: 0,
      [rZ.XFU]: 0,
      [rZ.XOF]: 0,
      [rZ.XPD]: 0,
      [rZ.XPF]: 0,
      [rZ.XPT]: 0,
      [rZ.XSU]: 0,
      [rZ.XTS]: 0,
      [rZ.XUA]: 0,
      [rZ.YER]: 2,
      [rZ.ZAR]: 2,
      [rZ.ZMW]: 2,
      [rZ.ZWL]: 2
    };
    var JZ, GZ = {
        formatPrice: function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: yF,
            currency: EF
          } = FF;
          return Intl.NumberFormat(LF, {
            style: "currency",
            currency: EF
          }).format(function(FF, LF) {
            const yF = CZ[LF];
            if (null == yF) return console.warn(`Unexpected currency ${LF}`), FF;
            return new AZ(FF).dividedBy(10 ** yF).toNumber()
          }(yF, EF))
        }
      },
      eZ = {
        exports: {}
      };
    JZ || (JZ = 1, function(FF, LF) {
      var yF = "__lodash_hash_undefined__",
        EF = 9007199254740991,
        UF = "[object Arguments]",
        ZF = "[object Array]",
        pF = "[object Boolean]",
        uF = "[object Date]",
        HF = "[object Error]",
        NF = "[object Function]",
        rF = "[object Map]",
        AF = "[object Number]",
        CF = "[object Object]",
        JF = "[object Promise]",
        GF = "[object RegExp]",
        eF = "[object Set]",
        bF = "[object String]",
        vF = "[object Symbol]",
        QF = "[object WeakMap]",
        MF = "[object ArrayBuffer]",
        wF = "[object DataView]",
        aF = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        RF = /^\w*$/,
        qF = /^\./,
        gF = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        fF = /\\(\\)?/g,
        tF = /^\[object .+?Constructor\]$/,
        XF = /^(?:0|[1-9]\d*)$/,
        kF = {};
      kF["[object Float32Array]"] = kF["[object Float64Array]"] = kF["[object Int8Array]"] = kF["[object Int16Array]"] = kF["[object Int32Array]"] = kF["[object Uint8Array]"] = kF["[object Uint8ClampedArray]"] = kF["[object Uint16Array]"] = kF["[object Uint32Array]"] = !0, kF[UF] = kF[ZF] = kF[MF] = kF[pF] = kF[wF] = kF[uF] = kF[HF] = kF[NF] = kF[rF] = kF[AF] = kF[CF] = kF[GF] = kF[eF] = kF[bF] = kF[QF] = !1;
      var PF = "object" == typeof VF && VF && VF.Object === Object && VF,
        nF = "object" == typeof self && self && self.Object === Object && self,
        IF = PF || nF || Function("return this")(),
        DF = LF && !LF.nodeType && LF,
        WF = DF && FF && !FF.nodeType && FF,
        KF = WF && WF.exports === DF && PF.process,
        cF = function() {
          try {
            return KF && KF.binding("util")
          } catch (FF) {}
        }(),
        mF = cF && cF.isTypedArray;

      function hF(FF, LF) {
        for (var yF = -1, EF = FF ? FF.length : 0; ++yF < EF && !1 !== LF(FF[yF], yF, FF););
        return FF
      }

      function zF(FF, LF) {
        for (var yF = -1, EF = FF ? FF.length : 0; ++yF < EF;)
          if (LF(FF[yF], yF, FF)) return !0;
        return !1
      }

      function BF(FF) {
        var LF = !1;
        if (null != FF && "function" != typeof FF.toString) try {
          LF = !!(FF + "")
        } catch (yF) {}
        return LF
      }

      function oF(FF) {
        var LF = -1,
          yF = Array(FF.size);
        return FF.forEach((function(FF, EF) {
          yF[++LF] = [EF, FF]
        })), yF
      }

      function sF(FF, LF) {
        return function(yF) {
          return FF(LF(yF))
        }
      }

      function SF(FF) {
        var LF = -1,
          yF = Array(FF.size);
        return FF.forEach((function(FF) {
          yF[++LF] = FF
        })), yF
      }
      var lF = Array.prototype,
        OF = Function.prototype,
        jF = Object.prototype,
        YF = IF["__core-js_shared__"],
        xF = function() {
          var FF = /[^.]+$/.exec(YF && YF.keys && YF.keys.IE_PROTO || "");
          return FF ? "Symbol(src)_1." + FF : ""
        }(),
        TF = OF.toString,
        iF = jF.hasOwnProperty,
        dF = jF.toString,
        FL = RegExp("^" + TF.call(iF).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        LL = IF.Symbol,
        yL = IF.Uint8Array,
        EL = sF(Object.getPrototypeOf, Object),
        VL = Object.create,
        UL = jF.propertyIsEnumerable,
        ZL = lF.splice,
        pL = sF(Object.keys, Object),
        uL = BL(IF, "DataView"),
        HL = BL(IF, "Map"),
        NL = BL(IF, "Promise"),
        rL = BL(IF, "Set"),
        AL = BL(IF, "WeakMap"),
        CL = BL(Object, "create"),
        JL = xL(uL),
        GL = xL(HL),
        eL = xL(NL),
        bL = xL(rL),
        vL = xL(AL),
        QL = LL ? LL.prototype : void 0,
        ML = QL ? QL.valueOf : void 0,
        wL = QL ? QL.toString : void 0;

      function aL(FF) {
        var LF = -1,
          yF = FF ? FF.length : 0;
        for (this.clear(); ++LF < yF;) {
          var EF = FF[LF];
          this.set(EF[0], EF[1])
        }
      }

      function RL(FF) {
        var LF = -1,
          yF = FF ? FF.length : 0;
        for (this.clear(); ++LF < yF;) {
          var EF = FF[LF];
          this.set(EF[0], EF[1])
        }
      }

      function qL(FF) {
        var LF = -1,
          yF = FF ? FF.length : 0;
        for (this.clear(); ++LF < yF;) {
          var EF = FF[LF];
          this.set(EF[0], EF[1])
        }
      }

      function gL(FF) {
        var LF = -1,
          yF = FF ? FF.length : 0;
        for (this.__data__ = new qL; ++LF < yF;) this.add(FF[LF])
      }

      function fL(FF) {
        this.__data__ = new RL(FF)
      }

      function tL(FF, LF) {
        var yF = Fy(FF) || dL(FF) ? function(FF, LF) {
            for (var yF = -1, EF = Array(FF); ++yF < FF;) EF[yF] = LF(yF);
            return EF
          }(FF.length, String) : [],
          EF = yF.length,
          VF = !!EF;
        for (var UF in FF) !iF.call(FF, UF) || VF && ("length" == UF || sL(UF, EF)) || yF.push(UF);
        return yF
      }

      function XL(FF, LF) {
        for (var yF = FF.length; yF--;)
          if (iL(FF[yF][0], LF)) return yF;
        return -1
      }
      aL.prototype.clear = function() {
        this.__data__ = CL ? CL(null) : {}
      }, aL.prototype.delete = function(FF) {
        return this.has(FF) && delete this.__data__[FF]
      }, aL.prototype.get = function(FF) {
        var LF = this.__data__;
        if (CL) {
          var EF = LF[FF];
          return EF === yF ? void 0 : EF
        }
        return iF.call(LF, FF) ? LF[FF] : void 0
      }, aL.prototype.has = function(FF) {
        var LF = this.__data__;
        return CL ? void 0 !== LF[FF] : iF.call(LF, FF)
      }, aL.prototype.set = function(FF, LF) {
        return this.__data__[FF] = CL && void 0 === LF ? yF : LF, this
      }, RL.prototype.clear = function() {
        this.__data__ = []
      }, RL.prototype.delete = function(FF) {
        var LF = this.__data__,
          yF = XL(LF, FF);
        return !(yF < 0) && (yF == LF.length - 1 ? LF.pop() : ZL.call(LF, yF, 1), !0)
      }, RL.prototype.get = function(FF) {
        var LF = this.__data__,
          yF = XL(LF, FF);
        return yF < 0 ? void 0 : LF[yF][1]
      }, RL.prototype.has = function(FF) {
        return XL(this.__data__, FF) > -1
      }, RL.prototype.set = function(FF, LF) {
        var yF = this.__data__,
          EF = XL(yF, FF);
        return EF < 0 ? yF.push([FF, LF]) : yF[EF][1] = LF, this
      }, qL.prototype.clear = function() {
        this.__data__ = {
          hash: new aL,
          map: new(HL || RL),
          string: new aL
        }
      }, qL.prototype.delete = function(FF) {
        return zL(this, FF).delete(FF)
      }, qL.prototype.get = function(FF) {
        return zL(this, FF).get(FF)
      }, qL.prototype.has = function(FF) {
        return zL(this, FF).has(FF)
      }, qL.prototype.set = function(FF, LF) {
        return zL(this, FF).set(FF, LF), this
      }, gL.prototype.add = gL.prototype.push = function(FF) {
        return this.__data__.set(FF, yF), this
      }, gL.prototype.has = function(FF) {
        return this.__data__.has(FF)
      }, fL.prototype.clear = function() {
        this.__data__ = new RL
      }, fL.prototype.delete = function(FF) {
        return this.__data__.delete(FF)
      }, fL.prototype.get = function(FF) {
        return this.__data__.get(FF)
      }, fL.prototype.has = function(FF) {
        return this.__data__.has(FF)
      }, fL.prototype.set = function(FF, LF) {
        var yF = this.__data__;
        if (yF instanceof RL) {
          var EF = yF.__data__;
          if (!HL || EF.length < 199) return EF.push([FF, LF]), this;
          yF = this.__data__ = new qL(EF)
        }
        return yF.set(FF, LF), this
      };
      var kL = function(FF, LF, yF) {
        for (var EF = -1, VF = Object(FF), UF = yF(FF), ZF = UF.length; ZF--;) {
          var pF = UF[++EF];
          if (!1 === LF(VF[pF], pF, VF)) break
        }
        return FF
      };

      function PL(FF, LF) {
        return FF && kL(FF, LF, Hy)
      }

      function nL(FF, LF) {
        for (var yF = 0, EF = (LF = SL(LF, FF) ? [LF] : mL(LF)).length; null != FF && yF < EF;) FF = FF[YL(LF[yF++])];
        return yF && yF == EF ? FF : void 0
      }

      function IL(FF, LF) {
        return null != FF && LF in Object(FF)
      }

      function DL(FF, LF, yF, EF, VF) {
        return FF === LF || (null == FF || null == LF || !Vy(FF) && !Uy(LF) ? FF !== FF && LF !== LF : function(FF, LF, yF, EF, VF, NF) {
          var JF = Fy(FF),
            QF = Fy(LF),
            aF = ZF,
            RF = ZF;
          JF || (aF = (aF = oL(FF)) == UF ? CF : aF), QF || (RF = (RF = oL(LF)) == UF ? CF : RF);
          var qF = aF == CF && !BF(FF),
            gF = RF == CF && !BF(LF),
            fF = aF == RF;
          if (fF && !qF) return NF || (NF = new fL), JF || uy(FF) ? hL(FF, LF, yF, EF, VF, NF) : function(FF, LF, yF, EF, VF, UF, ZF) {
            switch (yF) {
              case wF:
                if (FF.byteLength != LF.byteLength || FF.byteOffset != LF.byteOffset) return !1;
                FF = FF.buffer, LF = LF.buffer;
              case MF:
                return !(FF.byteLength != LF.byteLength || !EF(new yL(FF), new yL(LF)));
              case pF:
              case uF:
              case AF:
                return iL(+FF, +LF);
              case HF:
                return FF.name == LF.name && FF.message == LF.message;
              case GF:
              case bF:
                return FF == LF + "";
              case rF:
                var NF = oF;
              case eF:
                var CF = 2 & UF;
                if (NF || (NF = SF), FF.size != LF.size && !CF) return !1;
                var JF = ZF.get(FF);
                if (JF) return JF == LF;
                UF |= 1, ZF.set(FF, LF);
                var QF = hL(NF(FF), NF(LF), EF, VF, UF, ZF);
                return ZF.delete(FF), QF;
              case vF:
                if (ML) return ML.call(FF) == ML.call(LF)
            }
            return !1
          }(FF, LF, aF, yF, EF, VF, NF);
          if (!(2 & VF)) {
            var tF = qF && iF.call(FF, "__wrapped__"),
              XF = gF && iF.call(LF, "__wrapped__");
            if (tF || XF) {
              var kF = tF ? FF.value() : FF,
                PF = XF ? LF.value() : LF;
              return NF || (NF = new fL), yF(kF, PF, EF, VF, NF)
            }
          }
          return !!fF && (NF || (NF = new fL), function(FF, LF, yF, EF, VF, UF) {
            var ZF = 2 & VF,
              pF = Hy(FF),
              uF = pF.length,
              HF = Hy(LF),
              NF = HF.length;
            if (uF != NF && !ZF) return !1;
            for (var rF = uF; rF--;) {
              var AF = pF[rF];
              if (!(ZF ? AF in LF : iF.call(LF, AF))) return !1
            }
            var CF = UF.get(FF);
            if (CF && UF.get(LF)) return CF == LF;
            var JF = !0;
            UF.set(FF, LF), UF.set(LF, FF);
            for (var GF = ZF; ++rF < uF;) {
              var eF = FF[AF = pF[rF]],
                bF = LF[AF];
              if (EF) var vF = ZF ? EF(bF, eF, AF, LF, FF, UF) : EF(eF, bF, AF, FF, LF, UF);
              if (!(void 0 === vF ? eF === bF || yF(eF, bF, EF, VF, UF) : vF)) {
                JF = !1;
                break
              }
              GF || (GF = "constructor" == AF)
            }
            if (JF && !GF) {
              var QF = FF.constructor,
                MF = LF.constructor;
              QF == MF || !("constructor" in FF) || !("constructor" in LF) || "function" == typeof QF && QF instanceof QF && "function" == typeof MF && MF instanceof MF || (JF = !1)
            }
            return UF.delete(FF), UF.delete(LF), JF
          }(FF, LF, yF, EF, VF, NF))
        }(FF, LF, DL, yF, EF, VF))
      }

      function WL(FF) {
        return !(!Vy(FF) || (LF = FF, xF && xF in LF)) && (yy(FF) || BF(FF) ? FL : tF).test(xL(FF));
        var LF
      }

      function KL(FF) {
        return "function" == typeof FF ? FF : null == FF ? Ny : "object" == typeof FF ? Fy(FF) ? (LF = FF[0], yF = FF[1], SL(LF) && lL(yF) ? OL(YL(LF), yF) : function(FF) {
          var EF = function(FF, LF, yF) {
            var EF = null == FF ? void 0 : nL(FF, LF);
            return void 0 === EF ? yF : EF
          }(FF, LF);
          return void 0 === EF && EF === yF ? function(FF, LF) {
            return null != FF && function(FF, LF, yF) {
              LF = SL(LF, FF) ? [LF] : mL(LF);
              for (var EF, VF = -1, UF = LF.length; ++VF < UF;) {
                var ZF = YL(LF[VF]);
                if (!(EF = null != FF && yF(FF, ZF))) break;
                FF = FF[ZF]
              }
              return EF || !!(UF = FF ? FF.length : 0) && Ey(UF) && sL(ZF, UF) && (Fy(FF) || dL(FF))
            }(FF, LF, IL)
          }(FF, LF) : DL(yF, EF, void 0, 3)
        }) : function(FF) {
          var LF = function(FF) {
            for (var LF = Hy(FF), yF = LF.length; yF--;) {
              var EF = LF[yF],
                VF = FF[EF];
              LF[yF] = [EF, VF, lL(VF)]
            }
            return LF
          }(FF);
          return 1 == LF.length && LF[0][2] ? OL(LF[0][0], LF[0][1]) : function(yF) {
            return yF === FF || function(FF, LF, yF, EF) {
              var VF = yF.length,
                UF = VF;
              if (null == FF) return !UF;
              for (FF = Object(FF); VF--;) {
                var ZF = yF[VF];
                if (ZF[2] ? ZF[1] !== FF[ZF[0]] : !(ZF[0] in FF)) return !1
              }
              for (; ++VF < UF;) {
                var pF = (ZF = yF[VF])[0],
                  uF = FF[pF],
                  HF = ZF[1];
                if (ZF[2]) {
                  if (void 0 === uF && !(pF in FF)) return !1
                } else if (!DL(HF, uF, EF, 3, new fL)) return !1
              }
              return !0
            }(yF, 0, LF)
          }
        }(FF) : function(FF) {
          return SL(FF) ? (LF = YL(FF), function(FF) {
            return null == FF ? void 0 : FF[LF]
          }) : function(FF) {
            return function(LF) {
              return nL(LF, FF)
            }
          }(FF);
          var LF
        }(FF);
        var LF, yF
      }

      function cL(FF) {
        if (! function(FF) {
            var LF = FF && FF.constructor,
              yF = "function" == typeof LF && LF.prototype || jF;
            return FF === yF
          }(FF)) return pL(FF);
        var LF = [];
        for (var yF in Object(FF)) iF.call(FF, yF) && "constructor" != yF && LF.push(yF);
        return LF
      }

      function mL(FF) {
        return Fy(FF) ? FF : jL(FF)
      }

      function hL(FF, LF, yF, EF, VF, UF) {
        var ZF = 2 & VF,
          pF = FF.length,
          uF = LF.length;
        if (pF != uF && !(ZF && uF > pF)) return !1;
        var HF = UF.get(FF);
        if (HF && UF.get(LF)) return HF == LF;
        var NF = -1,
          rF = !0,
          AF = 1 & VF ? new gL : void 0;
        for (UF.set(FF, LF), UF.set(LF, FF); ++NF < pF;) {
          var CF = FF[NF],
            JF = LF[NF];
          if (EF) var GF = ZF ? EF(JF, CF, NF, LF, FF, UF) : EF(CF, JF, NF, FF, LF, UF);
          if (void 0 !== GF) {
            if (GF) continue;
            rF = !1;
            break
          }
          if (AF) {
            if (!zF(LF, (function(FF, LF) {
                if (!AF.has(LF) && (CF === FF || yF(CF, FF, EF, VF, UF))) return AF.add(LF)
              }))) {
              rF = !1;
              break
            }
          } else if (CF !== JF && !yF(CF, JF, EF, VF, UF)) {
            rF = !1;
            break
          }
        }
        return UF.delete(FF), UF.delete(LF), rF
      }

      function zL(FF, LF) {
        var yF = FF.__data__;
        return function(FF) {
          var LF = typeof FF;
          return "string" == LF || "number" == LF || "symbol" == LF || "boolean" == LF ? "__proto__" !== FF : null === FF
        }(LF) ? yF["string" == typeof LF ? "string" : "hash"] : yF.map
      }

      function BL(FF, LF) {
        var yF = function(FF, LF) {
          return null == FF ? void 0 : FF[LF]
        }(FF, LF);
        return WL(yF) ? yF : void 0
      }
      var oL = function(FF) {
        return dF.call(FF)
      };

      function sL(FF, LF) {
        return !!(LF = null == LF ? EF : LF) && ("number" == typeof FF || XF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < LF
      }

      function SL(FF, LF) {
        if (Fy(FF)) return !1;
        var yF = typeof FF;
        return !("number" != yF && "symbol" != yF && "boolean" != yF && null != FF && !Zy(FF)) || RF.test(FF) || !aF.test(FF) || null != LF && FF in Object(LF)
      }

      function lL(FF) {
        return FF === FF && !Vy(FF)
      }

      function OL(FF, LF) {
        return function(yF) {
          return null != yF && yF[FF] === LF && (void 0 !== LF || FF in Object(yF))
        }
      }(uL && oL(new uL(new ArrayBuffer(1))) != wF || HL && oL(new HL) != rF || NL && oL(NL.resolve()) != JF || rL && oL(new rL) != eF || AL && oL(new AL) != QF) && (oL = function(FF) {
        var LF = dF.call(FF),
          yF = LF == CF ? FF.constructor : void 0,
          EF = yF ? xL(yF) : void 0;
        if (EF) switch (EF) {
          case JL:
            return wF;
          case GL:
            return rF;
          case eL:
            return JF;
          case bL:
            return eF;
          case vL:
            return QF
        }
        return LF
      });
      var jL = TL((function(FF) {
        var LF;
        FF = null == (LF = FF) ? "" : function(FF) {
          if ("string" == typeof FF) return FF;
          if (Zy(FF)) return wL ? wL.call(FF) : "";
          var LF = FF + "";
          return "0" == LF && 1 / FF == -1 / 0 ? "-0" : LF
        }(LF);
        var yF = [];
        return qF.test(FF) && yF.push(""), FF.replace(gF, (function(FF, LF, EF, VF) {
          yF.push(EF ? VF.replace(fF, "$1") : LF || FF)
        })), yF
      }));

      function YL(FF) {
        if ("string" == typeof FF || Zy(FF)) return FF;
        var LF = FF + "";
        return "0" == LF && 1 / FF == -1 / 0 ? "-0" : LF
      }

      function xL(FF) {
        if (null != FF) {
          try {
            return TF.call(FF)
          } catch (LF) {}
          try {
            return FF + ""
          } catch (LF) {}
        }
        return ""
      }

      function TL(FF, LF) {
        if ("function" != typeof FF || LF && "function" != typeof LF) throw new TypeError("Expected a function");
        var yF = function() {
          var EF = arguments,
            VF = LF ? LF.apply(this, EF) : EF[0],
            UF = yF.cache;
          if (UF.has(VF)) return UF.get(VF);
          var ZF = FF.apply(this, EF);
          return yF.cache = UF.set(VF, ZF), ZF
        };
        return yF.cache = new(TL.Cache || qL), yF
      }

      function iL(FF, LF) {
        return FF === LF || FF !== FF && LF !== LF
      }

      function dL(FF) {
        return function(FF) {
          return Uy(FF) && Ly(FF)
        }(FF) && iF.call(FF, "callee") && (!UL.call(FF, "callee") || dF.call(FF) == UF)
      }
      TL.Cache = qL;
      var Fy = Array.isArray;

      function Ly(FF) {
        return null != FF && Ey(FF.length) && !yy(FF)
      }

      function yy(FF) {
        var LF = Vy(FF) ? dF.call(FF) : "";
        return LF == NF || "[object GeneratorFunction]" == LF
      }

      function Ey(FF) {
        return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= EF
      }

      function Vy(FF) {
        var LF = typeof FF;
        return !!FF && ("object" == LF || "function" == LF)
      }

      function Uy(FF) {
        return !!FF && "object" == typeof FF
      }

      function Zy(FF) {
        return "symbol" == typeof FF || Uy(FF) && dF.call(FF) == vF
      }
      var py, uy = mF ? (py = mF, function(FF) {
        return py(FF)
      }) : function(FF) {
        return Uy(FF) && Ey(FF.length) && !!kF[dF.call(FF)]
      };

      function Hy(FF) {
        return Ly(FF) ? tL(FF) : cL(FF)
      }

      function Ny(FF) {
        return FF
      }
      FF.exports = function(FF, LF, yF) {
        var EF, VF = Fy(FF) || uy(FF);
        if (LF = KL(LF), null == yF)
          if (VF || Vy(FF)) {
            var UF = FF.constructor;
            yF = VF ? Fy(FF) ? new UF : [] : yy(UF) && Vy(EF = EL(FF)) ? VL(EF) : {}
          } else yF = {};
        return (VF ? hF : PL)(FF, (function(FF, EF, VF) {
          return LF(yF, FF, EF, VF)
        })), yF
      }
    }(eZ, eZ.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      g: bZ
    } = EF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);