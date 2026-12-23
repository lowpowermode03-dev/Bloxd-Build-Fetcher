export const id = 214;
export const ids = [214];
export const modules = {
  10517: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => ul,
      c: () => hF,
      g: () => wf,
      k: () => NF
    });
    var kV = {};
    FV.r(kV), FV.d(kV, {
      e: () => rk,
      j: () => vk,
      i: () => Wk,
      k: () => pk,
      o: () => ck,
      q: () => di,
      t: () => Dk,
      s: () => Ck,
      u: () => Li,
      v: () => ii,
      w: () => Mi,
      z: () => ak,
      D: () => Bk,
      F: () => fi,
      I: () => Ii,
      K: () => Xi,
      P: () => mk,
      O: () => Ek,
      T: () => yi,
      W: () => Ki
    });
    var iV = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function lV(VV) {
      return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
    }
    var fV, KV = {
      exports: {}
    };
    var yV, IV, dV = (fV || (fV = 1, function(VV) {
        var GV = Object.prototype.hasOwnProperty,
          FV = "~";

        function kV() {}

        function iV(VV, GV, FV) {
          this.cX = VV, this.context = GV, this.once = FV || !1
        }

        function lV(VV, GV, kV, lV, fV) {
          if ("function" !== typeof kV) throw new TypeError("The listener must be a function");
          var KV = new iV(kV, lV || VV, fV),
            yV = FV ? FV + GV : GV;
          return VV._events[yV] ? VV._events[yV].cX ? VV._events[yV] = [VV._events[yV], KV] : VV._events[yV].push(KV) : (VV._events[yV] = KV, VV._eventsCount++), VV
        }

        function fV(VV, GV) {
          0 === --VV._eventsCount ? VV._events = new kV : delete VV._events[GV]
        }

        function KV() {
          this._events = new kV, this._eventsCount = 0
        }
        Object.create && (kV.prototype = Object.create(null), (new kV).__proto__ || (FV = !1)), KV.prototype.eventNames = function() {
          var VV, kV, iV = [];
          if (0 === this._eventsCount) return iV;
          for (kV in VV = this._events) GV.call(VV, kV) && iV.push(FV ? kV.slice(1) : kV);
          return Object.getOwnPropertySymbols ? iV.concat(Object.getOwnPropertySymbols(VV)) : iV
        }, KV.prototype.listeners = function(VV) {
          var GV = FV ? FV + VV : VV,
            kV = this._events[GV];
          if (!kV) return [];
          if (kV.cX) return [kV.cX];
          for (var iV = 0, lV = kV.length, fV = new Array(lV); iV < lV; iV++) fV[iV] = kV[iV].cX;
          return fV
        }, KV.prototype.listenerCount = function(VV) {
          var GV = FV ? FV + VV : VV,
            kV = this._events[GV];
          return kV ? kV.cX ? 1 : kV.length : 0
        }, KV.prototype.emit = function(VV, GV, kV, iV, lV, fV) {
          var KV = FV ? FV + VV : VV;
          if (!this._events[KV]) return !1;
          var yV, IV, dV = this._events[KV],
            XV = arguments.length;
          if (dV.cX) {
            switch (dV.once && this.removeListener(VV, dV.cX, void 0, !0), XV) {
              case 1:
                return dV.cX.call(dV.context), !0;
              case 2:
                return dV.cX.call(dV.context, GV), !0;
              case 3:
                return dV.cX.call(dV.context, GV, kV), !0;
              case 4:
                return dV.cX.call(dV.context, GV, kV, iV), !0;
              case 5:
                return dV.cX.call(dV.context, GV, kV, iV, lV), !0;
              case 6:
                return dV.cX.call(dV.context, GV, kV, iV, lV, fV), !0
            }
            for (IV = 1, yV = new Array(XV - 1); IV < XV; IV++) yV[IV - 1] = arguments[IV];
            dV.cX.apply(dV.context, yV)
          } else {
            var MV, LV = dV.length;
            for (IV = 0; IV < LV; IV++) switch (dV[IV].once && this.removeListener(VV, dV[IV].cX, void 0, !0), XV) {
              case 1:
                dV[IV].cX.call(dV[IV].context);
                break;
              case 2:
                dV[IV].cX.call(dV[IV].context, GV);
                break;
              case 3:
                dV[IV].cX.call(dV[IV].context, GV, kV);
                break;
              case 4:
                dV[IV].cX.call(dV[IV].context, GV, kV, iV);
                break;
              default:
                if (!yV)
                  for (MV = 1, yV = new Array(XV - 1); MV < XV; MV++) yV[MV - 1] = arguments[MV];
                dV[IV].cX.apply(dV[IV].context, yV)
            }
          }
          return !0
        }, KV.prototype.on = function(VV, GV, FV) {
          return lV(this, VV, GV, FV, !1)
        }, KV.prototype.once = function(VV, GV, FV) {
          return lV(this, VV, GV, FV, !0)
        }, KV.prototype.removeListener = function(VV, GV, kV, iV) {
          var lV = FV ? FV + VV : VV;
          if (!this._events[lV]) return this;
          if (!GV) return fV(this, lV), this;
          var KV = this._events[lV];
          if (KV.cX) KV.cX !== GV || iV && !KV.once || kV && KV.context !== kV || fV(this, lV);
          else {
            for (var yV = 0, IV = [], dV = KV.length; yV < dV; yV++)(KV[yV].cX !== GV || iV && !KV[yV].once || kV && KV[yV].context !== kV) && IV.push(KV[yV]);
            IV.length ? this._events[lV] = 1 === IV.length ? IV[0] : IV : fV(this, lV)
          }
          return this
        }, KV.prototype.wM = function(VV) {
          var GV;
          return VV ? (GV = FV ? FV + VV : VV, this._events[GV] && fV(this, GV)) : (this._events = new kV, this._eventsCount = 0), this
        }, KV.prototype.off = KV.prototype.removeListener, KV.prototype.addListener = KV.prototype.on, KV.prefixed = FV, KV.EventEmitter = KV, VV.exports = KV
      }(KV)), KV.exports),
      XV = lV(dV);
    ! function(VV) {
      VV.assertEqual = VV => VV, VV.assertIs = function(VV) {}, VV.assertNever = function(VV) {
        throw new Error
      }, VV.arrayToEnum = VV => {
        const GV = {};
        for (const FV of VV) GV[FV] = FV;
        return GV
      }, VV.getValidEnumValues = GV => {
        const FV = VV.objectKeys(GV).filter((VV => "number" !== typeof GV[GV[VV]])),
          kV = {};
        for (const VV of FV) kV[VV] = GV[VV];
        return VV.objectValues(kV)
      }, VV.objectValues = GV => VV.objectKeys(GV).map((function(VV) {
        return GV[VV]
      })), VV.objectKeys = "function" === typeof Object.keys ? VV => Object.keys(VV) : VV => {
        const GV = [];
        for (const FV in VV) Object.prototype.hasOwnProperty.call(VV, FV) && GV.push(FV);
        return GV
      }, VV.find = (VV, GV) => {
        for (const FV of VV)
          if (GV(FV)) return FV
      }, VV.isInteger = "function" === typeof Number.isInteger ? VV => Number.isInteger(VV) : VV => "number" === typeof VV && isFinite(VV) && Math.floor(VV) === VV, VV.joinValues = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return VV.map((VV => "string" === typeof VV ? `'${VV}'` : VV)).join(GV)
      }, VV.jsonStringifyReplacer = (VV, GV) => "bigint" === typeof GV ? GV.toString() : GV
    }(yV || (yV = {})),
    function(VV) {
      VV.mergeShapes = (VV, GV) => ({
        ...VV,
        ...GV
      })
    }(IV || (IV = {}));
    const MV = yV.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      LV = VV => {
        switch (typeof VV) {
          case "undefined":
            return MV.undefined;
          case "string":
            return MV.string;
          case "number":
            return isNaN(VV) ? MV.nan : MV.number;
          case "boolean":
            return MV.boolean;
          case "function":
            return MV.function;
          case "bigint":
            return MV.bigint;
          case "symbol":
            return MV.symbol;
          case "object":
            return Array.isArray(VV) ? MV.array : null === VV ? MV.null : VV.then && "function" === typeof VV.then && VV.catch && "function" === typeof VV.catch ? MV.promise : "undefined" !== typeof Map && VV instanceof Map ? MV.map : "undefined" !== typeof Set && VV instanceof Set ? MV.set : "undefined" !== typeof Date && VV instanceof Date ? MV.date : MV.object;
          default:
            return MV.unknown
        }
      },
      jV = yV.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class RV extends Error {
      constructor(VV) {
        var GV;
        super(), GV = this, this.issues = [], this.addIssue = VV => {
          this.issues = [...this.issues, VV]
        }, this.addIssues = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          GV.issues = [...GV.issues, ...VV]
        };
        const FV = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, FV) : this.__proto__ = FV, this.name = "ZodError", this.issues = VV
      }
      get errors() {
        return this.issues
      }
      format(VV) {
        const GV = VV || function(VV) {
            return VV.message
          },
          FV = {
            _errors: []
          },
          kV = VV => {
            for (const iV of VV.issues)
              if ("invalid_union" === iV.code) iV.unionErrors.map(kV);
              else if ("invalid_return_type" === iV.code) kV(iV.returnTypeError);
            else if ("invalid_arguments" === iV.code) kV(iV.argumentsError);
            else if (0 === iV.path.length) FV._errors.push(GV(iV));
            else {
              let VV = FV,
                kV = 0;
              for (; kV < iV.path.length;) {
                const FV = iV.path[kV];
                kV === iV.path.length - 1 ? (VV[FV] = VV[FV] || {
                  _errors: []
                }, VV[FV]._errors.push(GV(iV))) : VV[FV] = VV[FV] || {
                  _errors: []
                }, VV = VV[FV], kV++
              }
            }
          };
        return kV(this), FV
      }
      static assert(VV) {
        if (!(VV instanceof RV)) throw new Error(`Not a ZodError: ${VV}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, yV.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VV => VV.message;
        const GV = {},
          FV = [];
        for (const kV of this.issues) kV.path.length > 0 ? (GV[kV.path[0]] = GV[kV.path[0]] || [], GV[kV.path[0]].push(VV(kV))) : FV.push(VV(kV));
        return {
          formErrors: FV,
          fieldErrors: GV
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    RV.create = VV => new RV(VV);
    const eV = (VV, GV) => {
      let FV;
      switch (VV.code) {
        case jV.invalid_type:
          FV = VV.received === MV.undefined ? "Required" : `Expected ${VV.expected}, received ${VV.received}`;
          break;
        case jV.invalid_literal:
          FV = `Invalid literal value, expected ${JSON.stringify(VV.expected,yV.jsonStringifyReplacer)}`;
          break;
        case jV.unrecognized_keys:
          FV = `Unrecognized key(s) in object: ${yV.joinValues(VV.keys,", ")}`;
          break;
        case jV.invalid_union:
          FV = "Invalid input";
          break;
        case jV.invalid_union_discriminator:
          FV = `Invalid discriminator value. Expected ${yV.joinValues(VV.options)}`;
          break;
        case jV.invalid_enum_value:
          FV = `Invalid enum value. Expected ${yV.joinValues(VV.options)}, received '${VV.received}'`;
          break;
        case jV.invalid_arguments:
          FV = "Invalid function arguments";
          break;
        case jV.invalid_return_type:
          FV = "Invalid function return type";
          break;
        case jV.invalid_date:
          FV = "Invalid date";
          break;
        case jV.invalid_string:
          "object" === typeof VV.validation ? "includes" in VV.validation ? (FV = `Invalid input: must include "${VV.validation.includes}"`, "number" === typeof VV.validation.position && (FV = `${FV} at one or more positions greater than or equal to ${VV.validation.position}`)) : "startsWith" in VV.validation ? FV = `Invalid input: must start with "${VV.validation.startsWith}"` : "endsWith" in VV.validation ? FV = `Invalid input: must end with "${VV.validation.endsWith}"` : yV.assertNever(VV.validation) : FV = "regex" !== VV.validation ? `Invalid ${VV.validation}` : "Invalid";
          break;
        case jV.too_small:
          FV = "array" === VV.type ? `Array must contain ${VV.exact?"exactly":VV.inclusive?"at least":"more than"} ${VV.minimum} element(s)` : "string" === VV.type ? `String must contain ${VV.exact?"exactly":VV.inclusive?"at least":"over"} ${VV.minimum} character(s)` : "number" === VV.type ? `Number must be ${VV.exact?"exactly equal to ":VV.inclusive?"greater than or equal to ":"greater than "}${VV.minimum}` : "date" === VV.type ? `Date must be ${VV.exact?"exactly equal to ":VV.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(VV.minimum))}` : "Invalid input";
          break;
        case jV.too_big:
          FV = "array" === VV.type ? `Array must contain ${VV.exact?"exactly":VV.inclusive?"at most":"less than"} ${VV.maximum} element(s)` : "string" === VV.type ? `String must contain ${VV.exact?"exactly":VV.inclusive?"at most":"under"} ${VV.maximum} character(s)` : "number" === VV.type ? `Number must be ${VV.exact?"exactly":VV.inclusive?"less than or equal to":"less than"} ${VV.maximum}` : "bigint" === VV.type ? `BigInt must be ${VV.exact?"exactly":VV.inclusive?"less than or equal to":"less than"} ${VV.maximum}` : "date" === VV.type ? `Date must be ${VV.exact?"exactly":VV.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(VV.maximum))}` : "Invalid input";
          break;
        case jV.custom:
          FV = "Invalid input";
          break;
        case jV.invalid_intersection_types:
          FV = "Intersection results could not be merged";
          break;
        case jV.not_multiple_of:
          FV = `Number must be a multiple of ${VV.multipleOf}`;
          break;
        case jV.not_finite:
          FV = "Number must be finite";
          break;
        default:
          FV = GV.defaultError, yV.assertNever(VV)
      }
      return {
        message: FV
      }
    };
    let gV = eV;

    function YV() {
      return gV
    }
    const wV = VV => {
      const {
        data: GV,
        path: FV,
        errorMaps: kV,
        issueData: iV
      } = VV, lV = [...FV, ...iV.path || []], fV = {
        ...iV,
        path: lV
      };
      if (void 0 !== iV.message) return {
        ...iV,
        path: lV,
        message: iV.message
      };
      let KV = "";
      const yV = kV.filter((VV => !!VV)).slice().reverse();
      for (const IV of yV) KV = IV(fV, {
        data: GV,
        defaultError: KV
      }).message;
      return {
        ...iV,
        path: lV,
        message: KV
      }
    };

    function oV(VV, GV) {
      const FV = YV(),
        kV = wV({
          issueData: GV,
          data: VV.data,
          path: VV.path,
          errorMaps: [VV.common.contextualErrorMap, VV.schemaErrorMap, FV, FV === eV ? void 0 : eV].filter((VV => !!VV))
        });
      VV.common.issues.push(kV)
    }
    class OV {
      constructor() {
        this.value = "valid"
      }
      bC() {
        "valid" === this.value && (this.value = "bC")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(VV, GV) {
        const FV = [];
        for (const kV of GV) {
          if ("aborted" === kV.status) return tV;
          "bC" === kV.status && VV.bC(), FV.push(kV.value)
        }
        return {
          status: VV.value,
          value: FV
        }
      }
      static async mergeObjectAsync(VV, GV) {
        const FV = [];
        for (const kV of GV) {
          const VV = await kV.key,
            GV = await kV.value;
          FV.push({
            key: VV,
            value: GV
          })
        }
        return OV.mergeObjectSync(VV, FV)
      }
      static mergeObjectSync(VV, GV) {
        const FV = {};
        for (const kV of GV) {
          const {
            key: GV,
            value: iV
          } = kV;
          if ("aborted" === GV.status) return tV;
          if ("aborted" === iV.status) return tV;
          "bC" === GV.status && VV.bC(), "bC" === iV.status && VV.bC(), "__proto__" === GV.value || "undefined" === typeof iV.value && !kV.alwaysSet || (FV[GV.value] = iV.value)
        }
        return {
          status: VV.value,
          value: FV
        }
      }
    }
    const tV = Object.freeze({
        status: "aborted"
      }),
      qV = VV => ({
        status: "bC",
        value: VV
      }),
      AV = VV => ({
        status: "valid",
        value: VV
      }),
      TV = VV => "aborted" === VV.status,
      cV = VV => "bC" === VV.status,
      pV = VV => "valid" === VV.status,
      aV = VV => "undefined" !== typeof Promise && VV instanceof Promise;

    function BV(VV, GV, FV, kV) {
      if ("function" === typeof GV ? VV !== GV || !kV : !GV.has(VV)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return GV.get(VV)
    }

    function mV(VV, GV, FV, kV, iV) {
      if ("function" === typeof GV ? VV !== GV || !iV : !GV.has(VV)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return GV.set(VV, FV), FV
    }
    var DV, CV, UV;
    "function" === typeof SuppressedError && SuppressedError,
      function(VV) {
        VV.errToObj = VV => "string" === typeof VV ? {
          message: VV
        } : VV || {}, VV.toString = VV => "string" === typeof VV ? VV : null === VV || void 0 === VV ? void 0 : VV.message
      }(DV || (DV = {}));
    class JV {
      constructor(VV, GV, FV, kV) {
        this._cachedPath = [], this.parent = VV, this.data = GV, this._path = FV, this._key = kV
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const EV = (VV, GV) => {
      if (pV(GV)) return {
        success: !0,
        data: GV.value
      };
      if (!VV.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const GV = new RV(VV.common.issues);
          return this._error = GV, this._error
        }
      }
    };

    function uV(VV) {
      if (!VV) return {};
      const {
        errorMap: GV,
        invalid_type_error: FV,
        required_error: kV,
        description: iV
      } = VV;
      if (GV && (FV || kV)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (GV) return {
        errorMap: GV,
        description: iV
      };
      return {
        errorMap: (GV, iV) => {
          var lV, fV;
          const {
            message: KV
          } = VV;
          return "invalid_enum_value" === GV.code ? {
            message: null !== KV && void 0 !== KV ? KV : iV.defaultError
          } : "undefined" === typeof iV.data ? {
            message: null !== (lV = null !== KV && void 0 !== KV ? KV : kV) && void 0 !== lV ? lV : iV.defaultError
          } : "invalid_type" !== GV.code ? {
            message: iV.defaultError
          } : {
            message: null !== (fV = null !== KV && void 0 !== KV ? KV : FV) && void 0 !== fV ? fV : iV.defaultError
          }
        },
        description: iV
      }
    }
    class rV {
      constructor(VV) {
        this.spa = this.safeParseAsync, this._def = VV, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(VV) {
        return LV(VV.data)
      }
      _getOrReturnCtx(VV, GV) {
        return GV || {
          common: VV.parent.common,
          data: VV.data,
          parsedType: LV(VV.data),
          schemaErrorMap: this._def.errorMap,
          path: VV.path,
          parent: VV.parent
        }
      }
      _processInputParams(VV) {
        return {
          status: new OV,
          ctx: {
            common: VV.parent.common,
            data: VV.data,
            parsedType: LV(VV.data),
            schemaErrorMap: this._def.errorMap,
            path: VV.path,
            parent: VV.parent
          }
        }
      }
      _parseSync(VV) {
        const GV = this._parse(VV);
        if (aV(GV)) throw new Error("Synchronous parse encountered promise.");
        return GV
      }
      _parseAsync(VV) {
        const GV = this._parse(VV);
        return Promise.resolve(GV)
      }
      parse(VV, GV) {
        const FV = this.safeParse(VV, GV);
        if (FV.success) return FV.data;
        throw FV.error
      }
      safeParse(VV, GV) {
        var FV;
        const kV = {
            common: {
              issues: [],
              async: null !== (FV = null === GV || void 0 === GV ? void 0 : GV.async) && void 0 !== FV && FV,
              contextualErrorMap: null === GV || void 0 === GV ? void 0 : GV.errorMap
            },
            path: (null === GV || void 0 === GV ? void 0 : GV.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: VV,
            parsedType: LV(VV)
          },
          iV = this._parseSync({
            data: VV,
            path: kV.path,
            parent: kV
          });
        return EV(kV, iV)
      }
      async parseAsync(VV, GV) {
        const FV = await this.safeParseAsync(VV, GV);
        if (FV.success) return FV.data;
        throw FV.error
      }
      async safeParseAsync(VV, GV) {
        const FV = {
            common: {
              issues: [],
              contextualErrorMap: null === GV || void 0 === GV ? void 0 : GV.errorMap,
              async: !0
            },
            path: (null === GV || void 0 === GV ? void 0 : GV.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: VV,
            parsedType: LV(VV)
          },
          kV = this._parse({
            data: VV,
            path: FV.path,
            parent: FV
          }),
          iV = await (aV(kV) ? kV : Promise.resolve(kV));
        return EV(FV, iV)
      }
      refine(VV, GV) {
        const FV = VV => "string" === typeof GV || "undefined" === typeof GV ? {
          message: GV
        } : "function" === typeof GV ? GV(VV) : GV;
        return this._refinement(((GV, kV) => {
          const iV = VV(GV),
            lV = () => kV.addIssue({
              code: jV.custom,
              ...FV(GV)
            });
          return "undefined" !== typeof Promise && iV instanceof Promise ? iV.then((VV => !!VV || (lV(), !1))) : !!iV || (lV(), !1)
        }))
      }
      refinement(VV, GV) {
        return this._refinement(((FV, kV) => !!VV(FV) || (kV.addIssue("function" === typeof GV ? GV(FV, kV) : GV), !1)))
      }
      _refinement(VV) {
        return new JG({
          schema: this,
          typeName: sG.ZodEffects,
          effect: {
            type: "refinement",
            refinement: VV
          }
        })
      }
      superRefine(VV) {
        return this._refinement(VV)
      }
      optional() {
        return EG.create(this, this._def)
      }
      nullable() {
        return uG.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return RG.create(this, this._def)
      }
      promise() {
        return UG.create(this, this._def)
      }
      or(VV) {
        return YG.create([this, VV], this._def)
      }
      and(VV) {
        return tG.create(this, VV, this._def)
      }
      transform(VV) {
        return new JG({
          ...uV(this._def),
          schema: this,
          typeName: sG.ZodEffects,
          effect: {
            type: "transform",
            transform: VV
          }
        })
      }
      default (VV) {
        const GV = "function" === typeof VV ? VV : () => VV;
        return new rG({
          ...uV(this._def),
          innerType: this,
          defaultValue: GV,
          typeName: sG.ZodDefault
        })
      }
      brand() {
        return new SG({
          typeName: sG.ZodBranded,
          type: this,
          ...uV(this._def)
        })
      } catch (VV) {
        const GV = "function" === typeof VV ? VV : () => VV;
        return new ZG({
          ...uV(this._def),
          innerType: this,
          catchValue: GV,
          typeName: sG.ZodCatch
        })
      }
      describe(VV) {
        return new(0, this.constructor)({
          ...this._def,
          description: VV
        })
      }
      pipe(VV) {
        return PG.create(this, VV)
      }
      readonly() {
        return HG.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const ZV = /^c[^\s-]{8,}$/i,
      WV = /^[0-9a-z]+$/,
      vV = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      SV = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      PV = /^[a-z0-9_-]{21}$/i,
      HV = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      nV = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let xV;
    const sV = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      NV = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      zV = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      bV = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      hV = new RegExp(`^${bV}$`);

    function QV(VV) {
      let GV = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return VV.precision ? GV = `${GV}\\.\\d{${VV.precision}}` : null == VV.precision && (GV = `${GV}(\\.\\d+)?`), GV
    }

    function VG(VV) {
      let GV = `${bV}T${QV(VV)}`;
      const FV = [];
      return FV.push(VV.local ? "Z?" : "Z"), VV.offset && FV.push("([+-]\\d{2}:?\\d{2})"), GV = `${GV}(${FV.join("|")})`, new RegExp(`^${GV}$`)
    }

    function GG(VV, GV) {
      return !("v4" !== GV && GV || !sV.test(VV)) || !("v6" !== GV && GV || !NV.test(VV))
    }
    class FG extends rV {
      _parse(VV) {
        this._def.coerce && (VV.data = String(VV.data));
        if (this._getType(VV) !== MV.string) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.string,
            received: GV.parsedType
          }), tV
        }
        const GV = new OV;
        let FV;
        for (const iV of this._def.checks)
          if ("min" === iV.kind) VV.data.length < iV.value && (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
            code: jV.too_small,
            minimum: iV.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: iV.message
          }), GV.bC());
          else if ("max" === iV.kind) VV.data.length > iV.value && (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          code: jV.too_big,
          maximum: iV.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: iV.message
        }), GV.bC());
        else if ("length" === iV.kind) {
          const kV = VV.data.length > iV.value,
            lV = VV.data.length < iV.value;
          (kV || lV) && (FV = this._getOrReturnCtx(VV, FV), kV ? oV(FV, {
            code: jV.too_big,
            maximum: iV.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: iV.message
          }) : lV && oV(FV, {
            code: jV.too_small,
            minimum: iV.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: iV.message
          }), GV.bC())
        } else if ("email" === iV.kind) nV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "email",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("emoji" === iV.kind) xV || (xV = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), xV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "emoji",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("uuid" === iV.kind) SV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "uuid",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("nanoid" === iV.kind) PV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "nanoid",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("cuid" === iV.kind) ZV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "cuid",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("cuid2" === iV.kind) WV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "cuid2",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("ulid" === iV.kind) vV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "ulid",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC());
        else if ("url" === iV.kind) try {
          new URL(VV.data)
        } catch (kV) {
          FV = this._getOrReturnCtx(VV, FV), oV(FV, {
            validation: "url",
            code: jV.invalid_string,
            message: iV.message
          }), GV.bC()
        } else if ("regex" === iV.kind) {
          iV.regex.lastIndex = 0;
          iV.regex.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
            validation: "regex",
            code: jV.invalid_string,
            message: iV.message
          }), GV.bC())
        } else if ("trim" === iV.kind) VV.data = VV.data.trim();
        else if ("includes" === iV.kind) VV.data.includes(iV.value, iV.position) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          code: jV.invalid_string,
          validation: {
            includes: iV.value,
            position: iV.position
          },
          message: iV.message
        }), GV.bC());
        else if ("toLowerCase" === iV.kind) VV.data = VV.data.toLowerCase();
        else if ("toUpperCase" === iV.kind) VV.data = VV.data.toUpperCase();
        else if ("startsWith" === iV.kind) VV.data.startsWith(iV.value) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          code: jV.invalid_string,
          validation: {
            startsWith: iV.value
          },
          message: iV.message
        }), GV.bC());
        else if ("endsWith" === iV.kind) VV.data.endsWith(iV.value) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          code: jV.invalid_string,
          validation: {
            endsWith: iV.value
          },
          message: iV.message
        }), GV.bC());
        else if ("datetime" === iV.kind) {
          VG(iV).test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
            code: jV.invalid_string,
            validation: "datetime",
            message: iV.message
          }), GV.bC())
        } else if ("date" === iV.kind) {
          hV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
            code: jV.invalid_string,
            validation: "date",
            message: iV.message
          }), GV.bC())
        } else if ("time" === iV.kind) {
          new RegExp(`^${QV(iV)}$`).test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
            code: jV.invalid_string,
            validation: "time",
            message: iV.message
          }), GV.bC())
        } else "duration" === iV.kind ? HV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "duration",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC()) : "ip" === iV.kind ? GG(VV.data, iV.version) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "ip",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC()) : "base64" === iV.kind ? zV.test(VV.data) || (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          validation: "base64",
          code: jV.invalid_string,
          message: iV.message
        }), GV.bC()) : yV.assertNever(iV);
        return {
          status: GV.value,
          value: VV.data
        }
      }
      _regex(VV, GV, FV) {
        return this.refinement((GV => VV.test(GV)), {
          validation: GV,
          code: jV.invalid_string,
          ...DV.errToObj(FV)
        })
      }
      _addCheck(VV) {
        return new FG({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      email(VV) {
        return this._addCheck({
          kind: "email",
          ...DV.errToObj(VV)
        })
      }
      url(VV) {
        return this._addCheck({
          kind: "url",
          ...DV.errToObj(VV)
        })
      }
      emoji(VV) {
        return this._addCheck({
          kind: "emoji",
          ...DV.errToObj(VV)
        })
      }
      uuid(VV) {
        return this._addCheck({
          kind: "uuid",
          ...DV.errToObj(VV)
        })
      }
      nanoid(VV) {
        return this._addCheck({
          kind: "nanoid",
          ...DV.errToObj(VV)
        })
      }
      cuid(VV) {
        return this._addCheck({
          kind: "cuid",
          ...DV.errToObj(VV)
        })
      }
      cuid2(VV) {
        return this._addCheck({
          kind: "cuid2",
          ...DV.errToObj(VV)
        })
      }
      ulid(VV) {
        return this._addCheck({
          kind: "ulid",
          ...DV.errToObj(VV)
        })
      }
      base64(VV) {
        return this._addCheck({
          kind: "base64",
          ...DV.errToObj(VV)
        })
      }
      ip(VV) {
        return this._addCheck({
          kind: "ip",
          ...DV.errToObj(VV)
        })
      }
      datetime(VV) {
        var GV, FV;
        return "string" === typeof VV ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: VV
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === VV || void 0 === VV ? void 0 : VV.precision) ? null : null === VV || void 0 === VV ? void 0 : VV.precision,
          offset: null !== (GV = null === VV || void 0 === VV ? void 0 : VV.offset) && void 0 !== GV && GV,
          local: null !== (FV = null === VV || void 0 === VV ? void 0 : VV.local) && void 0 !== FV && FV,
          ...DV.errToObj(null === VV || void 0 === VV ? void 0 : VV.message)
        })
      }
      date(VV) {
        return this._addCheck({
          kind: "date",
          message: VV
        })
      }
      time(VV) {
        return "string" === typeof VV ? this._addCheck({
          kind: "time",
          precision: null,
          message: VV
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === VV || void 0 === VV ? void 0 : VV.precision) ? null : null === VV || void 0 === VV ? void 0 : VV.precision,
          ...DV.errToObj(null === VV || void 0 === VV ? void 0 : VV.message)
        })
      }
      duration(VV) {
        return this._addCheck({
          kind: "duration",
          ...DV.errToObj(VV)
        })
      }
      regex(VV, GV) {
        return this._addCheck({
          kind: "regex",
          regex: VV,
          ...DV.errToObj(GV)
        })
      }
      includes(VV, GV) {
        return this._addCheck({
          kind: "includes",
          value: VV,
          position: null === GV || void 0 === GV ? void 0 : GV.position,
          ...DV.errToObj(null === GV || void 0 === GV ? void 0 : GV.message)
        })
      }
      startsWith(VV, GV) {
        return this._addCheck({
          kind: "startsWith",
          value: VV,
          ...DV.errToObj(GV)
        })
      }
      endsWith(VV, GV) {
        return this._addCheck({
          kind: "endsWith",
          value: VV,
          ...DV.errToObj(GV)
        })
      }
      min(VV, GV) {
        return this._addCheck({
          kind: "min",
          value: VV,
          ...DV.errToObj(GV)
        })
      }
      max(VV, GV) {
        return this._addCheck({
          kind: "max",
          value: VV,
          ...DV.errToObj(GV)
        })
      }
      length(VV, GV) {
        return this._addCheck({
          kind: "length",
          value: VV,
          ...DV.errToObj(GV)
        })
      }
      nonempty(VV) {
        return this.min(1, DV.errToObj(VV))
      }
      trim() {
        return new FG({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new FG({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new FG({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((VV => "datetime" === VV.kind))
      }
      get isDate() {
        return !!this._def.checks.find((VV => "date" === VV.kind))
      }
      get isTime() {
        return !!this._def.checks.find((VV => "time" === VV.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((VV => "duration" === VV.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((VV => "email" === VV.kind))
      }
      get isURL() {
        return !!this._def.checks.find((VV => "url" === VV.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((VV => "emoji" === VV.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((VV => "uuid" === VV.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((VV => "nanoid" === VV.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((VV => "cuid" === VV.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((VV => "cuid2" === VV.kind))
      }
      get isULID() {
        return !!this._def.checks.find((VV => "ulid" === VV.kind))
      }
      get isIP() {
        return !!this._def.checks.find((VV => "ip" === VV.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((VV => "base64" === VV.kind))
      }
      get minLength() {
        let VV = null;
        for (const GV of this._def.checks) "min" === GV.kind && (null === VV || GV.value > VV) && (VV = GV.value);
        return VV
      }
      get maxLength() {
        let VV = null;
        for (const GV of this._def.checks) "max" === GV.kind && (null === VV || GV.value < VV) && (VV = GV.value);
        return VV
      }
    }

    function kG(VV, GV) {
      const FV = (VV.toString().split(".")[1] || "").length,
        kV = (GV.toString().split(".")[1] || "").length,
        iV = FV > kV ? FV : kV;
      return parseInt(VV.toFixed(iV).replace(".", "")) % parseInt(GV.toFixed(iV).replace(".", "")) / Math.pow(10, iV)
    }
    FG.create = VV => {
      var GV;
      return new FG({
        checks: [],
        typeName: sG.ZodString,
        coerce: null !== (GV = null === VV || void 0 === VV ? void 0 : VV.coerce) && void 0 !== GV && GV,
        ...uV(VV)
      })
    };
    class iG extends rV {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(VV) {
        this._def.coerce && (VV.data = Number(VV.data));
        if (this._getType(VV) !== MV.number) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.number,
            received: GV.parsedType
          }), tV
        }
        let GV;
        const FV = new OV;
        for (const kV of this._def.checks)
          if ("int" === kV.kind) yV.isInteger(VV.data) || (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
            code: jV.invalid_type,
            expected: "integer",
            received: "float",
            message: kV.message
          }), FV.bC());
          else if ("min" === kV.kind) {
          (kV.inclusive ? VV.data < kV.value : VV.data <= kV.value) && (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
            code: jV.too_small,
            minimum: kV.value,
            type: "number",
            inclusive: kV.inclusive,
            exact: !1,
            message: kV.message
          }), FV.bC())
        } else if ("max" === kV.kind) {
          (kV.inclusive ? VV.data > kV.value : VV.data >= kV.value) && (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
            code: jV.too_big,
            maximum: kV.value,
            type: "number",
            inclusive: kV.inclusive,
            exact: !1,
            message: kV.message
          }), FV.bC())
        } else "multipleOf" === kV.kind ? 0 !== kG(VV.data, kV.value) && (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
          code: jV.not_multiple_of,
          multipleOf: kV.value,
          message: kV.message
        }), FV.bC()) : "finite" === kV.kind ? Number.isFinite(VV.data) || (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
          code: jV.not_finite,
          message: kV.message
        }), FV.bC()) : yV.assertNever(kV);
        return {
          status: FV.value,
          value: VV.data
        }
      }
      gte(VV, GV) {
        return this.setLimit("min", VV, !0, DV.toString(GV))
      }
      gt(VV, GV) {
        return this.setLimit("min", VV, !1, DV.toString(GV))
      }
      lte(VV, GV) {
        return this.setLimit("max", VV, !0, DV.toString(GV))
      }
      lt(VV, GV) {
        return this.setLimit("max", VV, !1, DV.toString(GV))
      }
      setLimit(VV, GV, FV, kV) {
        return new iG({
          ...this._def,
          checks: [...this._def.checks, {
            kind: VV,
            value: GV,
            inclusive: FV,
            message: DV.toString(kV)
          }]
        })
      }
      _addCheck(VV) {
        return new iG({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      int(VV) {
        return this._addCheck({
          kind: "int",
          message: DV.toString(VV)
        })
      }
      positive(VV) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: DV.toString(VV)
        })
      }
      negative(VV) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: DV.toString(VV)
        })
      }
      nonpositive(VV) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: DV.toString(VV)
        })
      }
      nonnegative(VV) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: DV.toString(VV)
        })
      }
      multipleOf(VV, GV) {
        return this._addCheck({
          kind: "multipleOf",
          value: VV,
          message: DV.toString(GV)
        })
      }
      finite(VV) {
        return this._addCheck({
          kind: "finite",
          message: DV.toString(VV)
        })
      }
      safe(VV) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: DV.toString(VV)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: DV.toString(VV)
        })
      }
      get minValue() {
        let VV = null;
        for (const GV of this._def.checks) "min" === GV.kind && (null === VV || GV.value > VV) && (VV = GV.value);
        return VV
      }
      get maxValue() {
        let VV = null;
        for (const GV of this._def.checks) "max" === GV.kind && (null === VV || GV.value < VV) && (VV = GV.value);
        return VV
      }
      get isInt() {
        return !!this._def.checks.find((VV => "int" === VV.kind || "multipleOf" === VV.kind && yV.isInteger(VV.value)))
      }
      get isFinite() {
        let VV = null,
          GV = null;
        for (const FV of this._def.checks) {
          if ("finite" === FV.kind || "int" === FV.kind || "multipleOf" === FV.kind) return !0;
          "min" === FV.kind ? (null === GV || FV.value > GV) && (GV = FV.value) : "max" === FV.kind && (null === VV || FV.value < VV) && (VV = FV.value)
        }
        return Number.isFinite(GV) && Number.isFinite(VV)
      }
    }
    iG.create = VV => new iG({
      checks: [],
      typeName: sG.ZodNumber,
      coerce: (null === VV || void 0 === VV ? void 0 : VV.coerce) || !1,
      ...uV(VV)
    });
    class lG extends rV {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(VV) {
        this._def.coerce && (VV.data = BigInt(VV.data));
        if (this._getType(VV) !== MV.bigint) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.bigint,
            received: GV.parsedType
          }), tV
        }
        let GV;
        const FV = new OV;
        for (const kV of this._def.checks)
          if ("min" === kV.kind) {
            (kV.inclusive ? VV.data < kV.value : VV.data <= kV.value) && (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
              code: jV.too_small,
              type: "bigint",
              minimum: kV.value,
              inclusive: kV.inclusive,
              message: kV.message
            }), FV.bC())
          } else if ("max" === kV.kind) {
          (kV.inclusive ? VV.data > kV.value : VV.data >= kV.value) && (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
            code: jV.too_big,
            type: "bigint",
            maximum: kV.value,
            inclusive: kV.inclusive,
            message: kV.message
          }), FV.bC())
        } else "multipleOf" === kV.kind ? VV.data % kV.value !== BigInt(0) && (GV = this._getOrReturnCtx(VV, GV), oV(GV, {
          code: jV.not_multiple_of,
          multipleOf: kV.value,
          message: kV.message
        }), FV.bC()) : yV.assertNever(kV);
        return {
          status: FV.value,
          value: VV.data
        }
      }
      gte(VV, GV) {
        return this.setLimit("min", VV, !0, DV.toString(GV))
      }
      gt(VV, GV) {
        return this.setLimit("min", VV, !1, DV.toString(GV))
      }
      lte(VV, GV) {
        return this.setLimit("max", VV, !0, DV.toString(GV))
      }
      lt(VV, GV) {
        return this.setLimit("max", VV, !1, DV.toString(GV))
      }
      setLimit(VV, GV, FV, kV) {
        return new lG({
          ...this._def,
          checks: [...this._def.checks, {
            kind: VV,
            value: GV,
            inclusive: FV,
            message: DV.toString(kV)
          }]
        })
      }
      _addCheck(VV) {
        return new lG({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      positive(VV) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: DV.toString(VV)
        })
      }
      negative(VV) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: DV.toString(VV)
        })
      }
      nonpositive(VV) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: DV.toString(VV)
        })
      }
      nonnegative(VV) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: DV.toString(VV)
        })
      }
      multipleOf(VV, GV) {
        return this._addCheck({
          kind: "multipleOf",
          value: VV,
          message: DV.toString(GV)
        })
      }
      get minValue() {
        let VV = null;
        for (const GV of this._def.checks) "min" === GV.kind && (null === VV || GV.value > VV) && (VV = GV.value);
        return VV
      }
      get maxValue() {
        let VV = null;
        for (const GV of this._def.checks) "max" === GV.kind && (null === VV || GV.value < VV) && (VV = GV.value);
        return VV
      }
    }
    lG.create = VV => {
      var GV;
      return new lG({
        checks: [],
        typeName: sG.ZodBigInt,
        coerce: null !== (GV = null === VV || void 0 === VV ? void 0 : VV.coerce) && void 0 !== GV && GV,
        ...uV(VV)
      })
    };
    class fG extends rV {
      _parse(VV) {
        this._def.coerce && (VV.data = Boolean(VV.data));
        if (this._getType(VV) !== MV.boolean) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.boolean,
            received: GV.parsedType
          }), tV
        }
        return AV(VV.data)
      }
    }
    fG.create = VV => new fG({
      typeName: sG.ZodBoolean,
      coerce: (null === VV || void 0 === VV ? void 0 : VV.coerce) || !1,
      ...uV(VV)
    });
    class KG extends rV {
      _parse(VV) {
        this._def.coerce && (VV.data = new Date(VV.data));
        if (this._getType(VV) !== MV.date) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.date,
            received: GV.parsedType
          }), tV
        }
        if (isNaN(VV.data.getTime())) {
          return oV(this._getOrReturnCtx(VV), {
            code: jV.invalid_date
          }), tV
        }
        const GV = new OV;
        let FV;
        for (const kV of this._def.checks) "min" === kV.kind ? VV.data.getTime() < kV.value && (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          code: jV.too_small,
          message: kV.message,
          inclusive: !0,
          exact: !1,
          minimum: kV.value,
          type: "date"
        }), GV.bC()) : "max" === kV.kind ? VV.data.getTime() > kV.value && (FV = this._getOrReturnCtx(VV, FV), oV(FV, {
          code: jV.too_big,
          message: kV.message,
          inclusive: !0,
          exact: !1,
          maximum: kV.value,
          type: "date"
        }), GV.bC()) : yV.assertNever(kV);
        return {
          status: GV.value,
          value: new Date(VV.data.getTime())
        }
      }
      _addCheck(VV) {
        return new KG({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      min(VV, GV) {
        return this._addCheck({
          kind: "min",
          value: VV.getTime(),
          message: DV.toString(GV)
        })
      }
      max(VV, GV) {
        return this._addCheck({
          kind: "max",
          value: VV.getTime(),
          message: DV.toString(GV)
        })
      }
      get minDate() {
        let VV = null;
        for (const GV of this._def.checks) "min" === GV.kind && (null === VV || GV.value > VV) && (VV = GV.value);
        return null != VV ? new Date(VV) : null
      }
      get maxDate() {
        let VV = null;
        for (const GV of this._def.checks) "max" === GV.kind && (null === VV || GV.value < VV) && (VV = GV.value);
        return null != VV ? new Date(VV) : null
      }
    }
    KG.create = VV => new KG({
      checks: [],
      coerce: (null === VV || void 0 === VV ? void 0 : VV.coerce) || !1,
      typeName: sG.ZodDate,
      ...uV(VV)
    });
    class yG extends rV {
      _parse(VV) {
        if (this._getType(VV) !== MV.symbol) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.symbol,
            received: GV.parsedType
          }), tV
        }
        return AV(VV.data)
      }
    }
    yG.create = VV => new yG({
      typeName: sG.ZodSymbol,
      ...uV(VV)
    });
    class IG extends rV {
      _parse(VV) {
        if (this._getType(VV) !== MV.undefined) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.undefined,
            received: GV.parsedType
          }), tV
        }
        return AV(VV.data)
      }
    }
    IG.create = VV => new IG({
      typeName: sG.ZodUndefined,
      ...uV(VV)
    });
    class dG extends rV {
      _parse(VV) {
        if (this._getType(VV) !== MV.null) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.null,
            received: GV.parsedType
          }), tV
        }
        return AV(VV.data)
      }
    }
    dG.create = VV => new dG({
      typeName: sG.ZodNull,
      ...uV(VV)
    });
    class XG extends rV {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(VV) {
        return AV(VV.data)
      }
    }
    XG.create = VV => new XG({
      typeName: sG.ZodAny,
      ...uV(VV)
    });
    class MG extends rV {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(VV) {
        return AV(VV.data)
      }
    }
    MG.create = VV => new MG({
      typeName: sG.ZodUnknown,
      ...uV(VV)
    });
    class LG extends rV {
      _parse(VV) {
        const GV = this._getOrReturnCtx(VV);
        return oV(GV, {
          code: jV.invalid_type,
          expected: MV.never,
          received: GV.parsedType
        }), tV
      }
    }
    LG.create = VV => new LG({
      typeName: sG.ZodNever,
      ...uV(VV)
    });
    class jG extends rV {
      _parse(VV) {
        if (this._getType(VV) !== MV.undefined) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.void,
            received: GV.parsedType
          }), tV
        }
        return AV(VV.data)
      }
    }
    jG.create = VV => new jG({
      typeName: sG.ZodVoid,
      ...uV(VV)
    });
    class RG extends rV {
      _parse(VV) {
        const {
          ctx: GV,
          status: FV
        } = this._processInputParams(VV), kV = this._def;
        if (GV.parsedType !== MV.array) return oV(GV, {
          code: jV.invalid_type,
          expected: MV.array,
          received: GV.parsedType
        }), tV;
        if (null !== kV.exactLength) {
          const VV = GV.data.length > kV.exactLength.value,
            iV = GV.data.length < kV.exactLength.value;
          (VV || iV) && (oV(GV, {
            code: VV ? jV.too_big : jV.too_small,
            minimum: iV ? kV.exactLength.value : void 0,
            maximum: VV ? kV.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: kV.exactLength.message
          }), FV.bC())
        }
        if (null !== kV.minLength && GV.data.length < kV.minLength.value && (oV(GV, {
            code: jV.too_small,
            minimum: kV.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: kV.minLength.message
          }), FV.bC()), null !== kV.maxLength && GV.data.length > kV.maxLength.value && (oV(GV, {
            code: jV.too_big,
            maximum: kV.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: kV.maxLength.message
          }), FV.bC()), GV.common.async) return Promise.all([...GV.data].map(((VV, FV) => kV.type._parseAsync(new JV(GV, VV, GV.path, FV))))).then((VV => OV.mergeArray(FV, VV)));
        const iV = [...GV.data].map(((VV, FV) => kV.type._parseSync(new JV(GV, VV, GV.path, FV))));
        return OV.mergeArray(FV, iV)
      }
      get element() {
        return this._def.type
      }
      min(VV, GV) {
        return new RG({
          ...this._def,
          minLength: {
            value: VV,
            message: DV.toString(GV)
          }
        })
      }
      max(VV, GV) {
        return new RG({
          ...this._def,
          maxLength: {
            value: VV,
            message: DV.toString(GV)
          }
        })
      }
      length(VV, GV) {
        return new RG({
          ...this._def,
          exactLength: {
            value: VV,
            message: DV.toString(GV)
          }
        })
      }
      nonempty(VV) {
        return this.min(1, VV)
      }
    }

    function eG(VV) {
      if (VV instanceof gG) {
        const GV = {};
        for (const FV in VV.shape) {
          const kV = VV.shape[FV];
          GV[FV] = EG.create(eG(kV))
        }
        return new gG({
          ...VV._def,
          shape: () => GV
        })
      }
      return VV instanceof RG ? new RG({
        ...VV._def,
        type: eG(VV.element)
      }) : VV instanceof EG ? EG.create(eG(VV.unwrap())) : VV instanceof uG ? uG.create(eG(VV.unwrap())) : VV instanceof qG ? qG.create(VV.items.map((VV => eG(VV)))) : VV
    }
    RG.create = (VV, GV) => new RG({
      type: VV,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: sG.ZodArray,
      ...uV(GV)
    });
    class gG extends rV {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const VV = this._def.shape(),
          GV = yV.objectKeys(VV);
        return this._cached = {
          shape: VV,
          keys: GV
        }
      }
      _parse(VV) {
        if (this._getType(VV) !== MV.object) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.object,
            received: GV.parsedType
          }), tV
        }
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV), {
          shape: kV,
          keys: iV
        } = this._getCached(), lV = [];
        if (!(this._def.catchall instanceof LG && "strip" === this._def.unknownKeys))
          for (const KV in FV.data) iV.includes(KV) || lV.push(KV);
        const fV = [];
        for (const KV of iV) {
          const VV = kV[KV],
            GV = FV.data[KV];
          fV.push({
            key: {
              status: "valid",
              value: KV
            },
            value: VV._parse(new JV(FV, GV, FV.path, KV)),
            alwaysSet: KV in FV.data
          })
        }
        if (this._def.catchall instanceof LG) {
          const VV = this._def.unknownKeys;
          if ("passthrough" === VV)
            for (const GV of lV) fV.push({
              key: {
                status: "valid",
                value: GV
              },
              value: {
                status: "valid",
                value: FV.data[GV]
              }
            });
          else if ("strict" === VV) lV.length > 0 && (oV(FV, {
            code: jV.unrecognized_keys,
            keys: lV
          }), GV.bC());
          else if ("strip" !== VV) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const VV = this._def.catchall;
          for (const GV of lV) {
            const kV = FV.data[GV];
            fV.push({
              key: {
                status: "valid",
                value: GV
              },
              value: VV._parse(new JV(FV, kV, FV.path, GV)),
              alwaysSet: GV in FV.data
            })
          }
        }
        return FV.common.async ? Promise.resolve().then((async () => {
          const VV = [];
          for (const GV of fV) {
            const FV = await GV.key,
              kV = await GV.value;
            VV.push({
              key: FV,
              value: kV,
              alwaysSet: GV.alwaysSet
            })
          }
          return VV
        })).then((VV => OV.mergeObjectSync(GV, VV))) : OV.mergeObjectSync(GV, fV)
      }
      get shape() {
        return this._def.shape()
      }
      strict(VV) {
        return DV.errToObj, new gG({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== VV ? {
            errorMap: (GV, FV) => {
              var kV, iV, lV, fV;
              const KV = null !== (lV = null === (iV = (kV = this._def).errorMap) || void 0 === iV ? void 0 : iV.call(kV, GV, FV).message) && void 0 !== lV ? lV : FV.defaultError;
              return "unrecognized_keys" === GV.code ? {
                message: null !== (fV = DV.errToObj(VV).message) && void 0 !== fV ? fV : KV
              } : {
                message: KV
              }
            }
          } : {}
        })
      }
      strip() {
        return new gG({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new gG({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(VV) {
        return new gG({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...VV
          })
        })
      }
      merge(VV) {
        return new gG({
          unknownKeys: VV._def.unknownKeys,
          catchall: VV._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...VV._def.shape()
          }),
          typeName: sG.ZodObject
        })
      }
      setKey(VV, GV) {
        return this.augment({
          [VV]: GV
        })
      }
      catchall(VV) {
        return new gG({
          ...this._def,
          catchall: VV
        })
      }
      Rj(VV) {
        const GV = {};
        return yV.objectKeys(VV).forEach((FV => {
          VV[FV] && this.shape[FV] && (GV[FV] = this.shape[FV])
        })), new gG({
          ...this._def,
          shape: () => GV
        })
      }
      omit(VV) {
        const GV = {};
        return yV.objectKeys(this.shape).forEach((FV => {
          VV[FV] || (GV[FV] = this.shape[FV])
        })), new gG({
          ...this._def,
          shape: () => GV
        })
      }
      deepPartial() {
        return eG(this)
      }
      partial(VV) {
        const GV = {};
        return yV.objectKeys(this.shape).forEach((FV => {
          const kV = this.shape[FV];
          VV && !VV[FV] ? GV[FV] = kV : GV[FV] = kV.optional()
        })), new gG({
          ...this._def,
          shape: () => GV
        })
      }
      required(VV) {
        const GV = {};
        return yV.objectKeys(this.shape).forEach((FV => {
          if (VV && !VV[FV]) GV[FV] = this.shape[FV];
          else {
            let VV = this.shape[FV];
            for (; VV instanceof EG;) VV = VV._def.innerType;
            GV[FV] = VV
          }
        })), new gG({
          ...this._def,
          shape: () => GV
        })
      }
      keyof() {
        return mG(yV.objectKeys(this.shape))
      }
    }
    gG.create = (VV, GV) => new gG({
      shape: () => VV,
      unknownKeys: "strip",
      catchall: LG.create(),
      typeName: sG.ZodObject,
      ...uV(GV)
    }), gG.strictCreate = (VV, GV) => new gG({
      shape: () => VV,
      unknownKeys: "strict",
      catchall: LG.create(),
      typeName: sG.ZodObject,
      ...uV(GV)
    }), gG.lazycreate = (VV, GV) => new gG({
      shape: VV,
      unknownKeys: "strip",
      catchall: LG.create(),
      typeName: sG.ZodObject,
      ...uV(GV)
    });
    class YG extends rV {
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV), FV = this._def.options;
        if (GV.common.async) return Promise.all(FV.map((async VV => {
          const FV = {
            ...GV,
            common: {
              ...GV.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await VV._parseAsync({
              data: GV.data,
              path: GV.path,
              parent: FV
            }),
            ctx: FV
          }
        }))).then((function(VV) {
          for (const GV of VV)
            if ("valid" === GV.result.status) return GV.result;
          for (const kV of VV)
            if ("bC" === kV.result.status) return GV.common.issues.push(...kV.ctx.common.issues), kV.result;
          const FV = VV.map((VV => new RV(VV.ctx.common.issues)));
          return oV(GV, {
            code: jV.invalid_union,
            unionErrors: FV
          }), tV
        }));
        {
          let VV;
          const kV = [];
          for (const lV of FV) {
            const FV = {
                ...GV,
                common: {
                  ...GV.common,
                  issues: []
                },
                parent: null
              },
              iV = lV._parseSync({
                data: GV.data,
                path: GV.path,
                parent: FV
              });
            if ("valid" === iV.status) return iV;
            "bC" !== iV.status || VV || (VV = {
              result: iV,
              ctx: FV
            }), FV.common.issues.length && kV.push(FV.common.issues)
          }
          if (VV) return GV.common.issues.push(...VV.ctx.common.issues), VV.result;
          const iV = kV.map((VV => new RV(VV)));
          return oV(GV, {
            code: jV.invalid_union,
            unionErrors: iV
          }), tV
        }
      }
      get options() {
        return this._def.options
      }
    }
    YG.create = (VV, GV) => new YG({
      options: VV,
      typeName: sG.ZodUnion,
      ...uV(GV)
    });
    const wG = VV => VV instanceof aG ? wG(VV.schema) : VV instanceof JG ? wG(VV.innerType()) : VV instanceof BG ? [VV.value] : VV instanceof DG ? VV.options : VV instanceof CG ? yV.objectValues(VV.enum) : VV instanceof rG ? wG(VV._def.innerType) : VV instanceof IG ? [void 0] : VV instanceof dG ? [null] : VV instanceof EG ? [void 0, ...wG(VV.unwrap())] : VV instanceof uG ? [null, ...wG(VV.unwrap())] : VV instanceof SG || VV instanceof HG ? wG(VV.unwrap()) : VV instanceof ZG ? wG(VV._def.innerType) : [];
    class oG extends rV {
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV);
        if (GV.parsedType !== MV.object) return oV(GV, {
          code: jV.invalid_type,
          expected: MV.object,
          received: GV.parsedType
        }), tV;
        const FV = this.discriminator,
          kV = GV.data[FV],
          iV = this.optionsMap.get(kV);
        return iV ? GV.common.async ? iV._parseAsync({
          data: GV.data,
          path: GV.path,
          parent: GV
        }) : iV._parseSync({
          data: GV.data,
          path: GV.path,
          parent: GV
        }) : (oV(GV, {
          code: jV.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [FV]
        }), tV)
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
      static create(VV, GV, FV) {
        const kV = new Map;
        for (const iV of GV) {
          const GV = wG(iV.shape[VV]);
          if (!GV.length) throw new Error(`A discriminator value for key \`${VV}\` could not be extracted from all schema options`);
          for (const FV of GV) {
            if (kV.has(FV)) throw new Error(`Discriminator property ${String(VV)} has duplicate value ${String(FV)}`);
            kV.set(FV, iV)
          }
        }
        return new oG({
          typeName: sG.ZodDiscriminatedUnion,
          discriminator: VV,
          options: GV,
          optionsMap: kV,
          ...uV(FV)
        })
      }
    }

    function OG(VV, GV) {
      const FV = LV(VV),
        kV = LV(GV);
      if (VV === GV) return {
        valid: !0,
        data: VV
      };
      if (FV === MV.object && kV === MV.object) {
        const FV = yV.objectKeys(GV),
          kV = yV.objectKeys(VV).filter((VV => -1 !== FV.indexOf(VV))),
          iV = {
            ...VV,
            ...GV
          };
        for (const lV of kV) {
          const FV = OG(VV[lV], GV[lV]);
          if (!FV.valid) return {
            valid: !1
          };
          iV[lV] = FV.data
        }
        return {
          valid: !0,
          data: iV
        }
      }
      if (FV === MV.array && kV === MV.array) {
        if (VV.length !== GV.length) return {
          valid: !1
        };
        const FV = [];
        for (let kV = 0; kV < VV.length; kV++) {
          const iV = OG(VV[kV], GV[kV]);
          if (!iV.valid) return {
            valid: !1
          };
          FV.push(iV.data)
        }
        return {
          valid: !0,
          data: FV
        }
      }
      return FV === MV.date && kV === MV.date && +VV === +GV ? {
        valid: !0,
        data: VV
      } : {
        valid: !1
      }
    }
    class tG extends rV {
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV), kV = (VV, kV) => {
          if (TV(VV) || TV(kV)) return tV;
          const iV = OG(VV.value, kV.value);
          return iV.valid ? ((cV(VV) || cV(kV)) && GV.bC(), {
            status: GV.value,
            value: iV.data
          }) : (oV(FV, {
            code: jV.invalid_intersection_types
          }), tV)
        };
        return FV.common.async ? Promise.all([this._def.left._parseAsync({
          data: FV.data,
          path: FV.path,
          parent: FV
        }), this._def.right._parseAsync({
          data: FV.data,
          path: FV.path,
          parent: FV
        })]).then((VV => {
          let [GV, FV] = VV;
          return kV(GV, FV)
        })) : kV(this._def.left._parseSync({
          data: FV.data,
          path: FV.path,
          parent: FV
        }), this._def.right._parseSync({
          data: FV.data,
          path: FV.path,
          parent: FV
        }))
      }
    }
    tG.create = (VV, GV, FV) => new tG({
      left: VV,
      right: GV,
      typeName: sG.ZodIntersection,
      ...uV(FV)
    });
    class qG extends rV {
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV);
        if (FV.parsedType !== MV.array) return oV(FV, {
          code: jV.invalid_type,
          expected: MV.array,
          received: FV.parsedType
        }), tV;
        if (FV.data.length < this._def.items.length) return oV(FV, {
          code: jV.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), tV;
        !this._def.rest && FV.data.length > this._def.items.length && (oV(FV, {
          code: jV.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), GV.bC());
        const kV = [...FV.data].map(((VV, GV) => {
          const kV = this._def.items[GV] || this._def.rest;
          return kV ? kV._parse(new JV(FV, VV, FV.path, GV)) : null
        })).filter((VV => !!VV));
        return FV.common.async ? Promise.all(kV).then((VV => OV.mergeArray(GV, VV))) : OV.mergeArray(GV, kV)
      }
      get items() {
        return this._def.items
      }
      rest(VV) {
        return new qG({
          ...this._def,
          rest: VV
        })
      }
    }
    qG.create = (VV, GV) => {
      if (!Array.isArray(VV)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new qG({
        items: VV,
        typeName: sG.ZodTuple,
        rest: null,
        ...uV(GV)
      })
    };
    class AG extends rV {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV);
        if (FV.parsedType !== MV.object) return oV(FV, {
          code: jV.invalid_type,
          expected: MV.object,
          received: FV.parsedType
        }), tV;
        const kV = [],
          iV = this._def.keyType,
          lV = this._def.valueType;
        for (const fV in FV.data) kV.push({
          key: iV._parse(new JV(FV, fV, FV.path, fV)),
          value: lV._parse(new JV(FV, FV.data[fV], FV.path, fV)),
          alwaysSet: fV in FV.data
        });
        return FV.common.async ? OV.mergeObjectAsync(GV, kV) : OV.mergeObjectSync(GV, kV)
      }
      get element() {
        return this._def.valueType
      }
      static create(VV, GV, FV) {
        return new AG(GV instanceof rV ? {
          keyType: VV,
          valueType: GV,
          typeName: sG.ZodRecord,
          ...uV(FV)
        } : {
          keyType: FG.create(),
          valueType: VV,
          typeName: sG.ZodRecord,
          ...uV(GV)
        })
      }
    }
    class TG extends rV {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV);
        if (FV.parsedType !== MV.map) return oV(FV, {
          code: jV.invalid_type,
          expected: MV.map,
          received: FV.parsedType
        }), tV;
        const kV = this._def.keyType,
          iV = this._def.valueType,
          lV = [...FV.data.entries()].map(((VV, GV) => {
            let [lV, fV] = VV;
            return {
              key: kV._parse(new JV(FV, lV, FV.path, [GV, "key"])),
              value: iV._parse(new JV(FV, fV, FV.path, [GV, "value"]))
            }
          }));
        if (FV.common.async) {
          const VV = new Map;
          return Promise.resolve().then((async () => {
            for (const FV of lV) {
              const kV = await FV.key,
                iV = await FV.value;
              if ("aborted" === kV.status || "aborted" === iV.status) return tV;
              "bC" !== kV.status && "bC" !== iV.status || GV.bC(), VV.set(kV.value, iV.value)
            }
            return {
              status: GV.value,
              value: VV
            }
          }))
        } {
          const VV = new Map;
          for (const FV of lV) {
            const kV = FV.key,
              iV = FV.value;
            if ("aborted" === kV.status || "aborted" === iV.status) return tV;
            "bC" !== kV.status && "bC" !== iV.status || GV.bC(), VV.set(kV.value, iV.value)
          }
          return {
            status: GV.value,
            value: VV
          }
        }
      }
    }
    TG.create = (VV, GV, FV) => new TG({
      valueType: GV,
      keyType: VV,
      typeName: sG.ZodMap,
      ...uV(FV)
    });
    class cG extends rV {
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV);
        if (FV.parsedType !== MV.set) return oV(FV, {
          code: jV.invalid_type,
          expected: MV.set,
          received: FV.parsedType
        }), tV;
        const kV = this._def;
        null !== kV.minSize && FV.data.size < kV.minSize.value && (oV(FV, {
          code: jV.too_small,
          minimum: kV.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: kV.minSize.message
        }), GV.bC()), null !== kV.maxSize && FV.data.size > kV.maxSize.value && (oV(FV, {
          code: jV.too_big,
          maximum: kV.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: kV.maxSize.message
        }), GV.bC());
        const iV = this._def.valueType;

        function lV(VV) {
          const FV = new Set;
          for (const kV of VV) {
            if ("aborted" === kV.status) return tV;
            "bC" === kV.status && GV.bC(), FV.add(kV.value)
          }
          return {
            status: GV.value,
            value: FV
          }
        }
        const fV = [...FV.data.values()].map(((VV, GV) => iV._parse(new JV(FV, VV, FV.path, GV))));
        return FV.common.async ? Promise.all(fV).then((VV => lV(VV))) : lV(fV)
      }
      min(VV, GV) {
        return new cG({
          ...this._def,
          minSize: {
            value: VV,
            message: DV.toString(GV)
          }
        })
      }
      max(VV, GV) {
        return new cG({
          ...this._def,
          maxSize: {
            value: VV,
            message: DV.toString(GV)
          }
        })
      }
      size(VV, GV) {
        return this.min(VV, GV).max(VV, GV)
      }
      nonempty(VV) {
        return this.min(1, VV)
      }
    }
    cG.create = (VV, GV) => new cG({
      valueType: VV,
      minSize: null,
      maxSize: null,
      typeName: sG.ZodSet,
      ...uV(GV)
    });
    class pG extends rV {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV);
        if (GV.parsedType !== MV.function) return oV(GV, {
          code: jV.invalid_type,
          expected: MV.function,
          received: GV.parsedType
        }), tV;

        function FV(VV, FV) {
          return wV({
            data: VV,
            path: GV.path,
            errorMaps: [GV.common.contextualErrorMap, GV.schemaErrorMap, YV(), eV].filter((VV => !!VV)),
            issueData: {
              code: jV.invalid_arguments,
              argumentsError: FV
            }
          })
        }

        function kV(VV, FV) {
          return wV({
            data: VV,
            path: GV.path,
            errorMaps: [GV.common.contextualErrorMap, GV.schemaErrorMap, YV(), eV].filter((VV => !!VV)),
            issueData: {
              code: jV.invalid_return_type,
              returnTypeError: FV
            }
          })
        }
        const iV = {
            errorMap: GV.common.contextualErrorMap
          },
          lV = GV.data;
        if (this._def.returns instanceof UG) {
          const VV = this;
          return AV((async function() {
            for (var GV = arguments.length, fV = new Array(GV), KV = 0; KV < GV; KV++) fV[KV] = arguments[KV];
            const yV = new RV([]),
              IV = await VV._def.args.parseAsync(fV, iV).catch((VV => {
                throw yV.addIssue(FV(fV, VV)), yV
              })),
              dV = await Reflect.apply(lV, this, IV);
            return await VV._def.returns._def.type.parseAsync(dV, iV).catch((VV => {
              throw yV.addIssue(kV(dV, VV)), yV
            }))
          }))
        } {
          const VV = this;
          return AV((function() {
            for (var GV = arguments.length, fV = new Array(GV), KV = 0; KV < GV; KV++) fV[KV] = arguments[KV];
            const yV = VV._def.args.safeParse(fV, iV);
            if (!yV.success) throw new RV([FV(fV, yV.error)]);
            const IV = Reflect.apply(lV, this, yV.data),
              dV = VV._def.returns.safeParse(IV, iV);
            if (!dV.success) throw new RV([kV(IV, dV.error)]);
            return dV.data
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
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return new pG({
          ...this._def,
          args: qG.create(GV).rest(MG.create())
        })
      }
      returns(VV) {
        return new pG({
          ...this._def,
          returns: VV
        })
      }
      implement(VV) {
        return this.parse(VV)
      }
      strictImplement(VV) {
        return this.parse(VV)
      }
      static create(VV, GV, FV) {
        return new pG({
          args: VV || qG.create([]).rest(MG.create()),
          returns: GV || MG.create(),
          typeName: sG.ZodFunction,
          ...uV(FV)
        })
      }
    }
    class aG extends rV {
      get schema() {
        return this._def.getter()
      }
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV);
        return this._def.getter()._parse({
          data: GV.data,
          path: GV.path,
          parent: GV
        })
      }
    }
    aG.create = (VV, GV) => new aG({
      getter: VV,
      typeName: sG.ZodLazy,
      ...uV(GV)
    });
    class BG extends rV {
      _parse(VV) {
        if (VV.data !== this._def.value) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            received: GV.data,
            code: jV.invalid_literal,
            expected: this._def.value
          }), tV
        }
        return {
          status: "valid",
          value: VV.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function mG(VV, GV) {
      return new DG({
        values: VV,
        typeName: sG.ZodEnum,
        ...uV(GV)
      })
    }
    BG.create = (VV, GV) => new BG({
      value: VV,
      typeName: sG.ZodLiteral,
      ...uV(GV)
    });
    class DG extends rV {
      constructor() {
        super(...arguments), CV.set(this, void 0)
      }
      _parse(VV) {
        if ("string" !== typeof VV.data) {
          const GV = this._getOrReturnCtx(VV),
            FV = this._def.values;
          return oV(GV, {
            expected: yV.joinValues(FV),
            received: GV.parsedType,
            code: jV.invalid_type
          }), tV
        }
        if (BV(this, CV) || mV(this, CV, new Set(this._def.values)), !BV(this, CV).has(VV.data)) {
          const GV = this._getOrReturnCtx(VV),
            FV = this._def.values;
          return oV(GV, {
            received: GV.data,
            code: jV.invalid_enum_value,
            options: FV
          }), tV
        }
        return AV(VV.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const VV = {};
        for (const GV of this._def.values) VV[GV] = GV;
        return VV
      }
      get Values() {
        const VV = {};
        for (const GV of this._def.values) VV[GV] = GV;
        return VV
      }
      get Enum() {
        const VV = {};
        for (const GV of this._def.values) VV[GV] = GV;
        return VV
      }
      extract(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return DG.create(VV, {
          ...this._def,
          ...GV
        })
      }
      exclude(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return DG.create(this.options.filter((GV => !VV.includes(GV))), {
          ...this._def,
          ...GV
        })
      }
    }
    CV = new WeakMap, DG.create = mG;
    class CG extends rV {
      constructor() {
        super(...arguments), UV.set(this, void 0)
      }
      _parse(VV) {
        const GV = yV.getValidEnumValues(this._def.values),
          FV = this._getOrReturnCtx(VV);
        if (FV.parsedType !== MV.string && FV.parsedType !== MV.number) {
          const VV = yV.objectValues(GV);
          return oV(FV, {
            expected: yV.joinValues(VV),
            received: FV.parsedType,
            code: jV.invalid_type
          }), tV
        }
        if (BV(this, UV) || mV(this, UV, new Set(yV.getValidEnumValues(this._def.values))), !BV(this, UV).has(VV.data)) {
          const VV = yV.objectValues(GV);
          return oV(FV, {
            received: FV.data,
            code: jV.invalid_enum_value,
            options: VV
          }), tV
        }
        return AV(VV.data)
      }
      get enum() {
        return this._def.values
      }
    }
    UV = new WeakMap, CG.create = (VV, GV) => new CG({
      values: VV,
      typeName: sG.ZodNativeEnum,
      ...uV(GV)
    });
    class UG extends rV {
      unwrap() {
        return this._def.type
      }
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV);
        if (GV.parsedType !== MV.promise && !1 === GV.common.async) return oV(GV, {
          code: jV.invalid_type,
          expected: MV.promise,
          received: GV.parsedType
        }), tV;
        const FV = GV.parsedType === MV.promise ? GV.data : Promise.resolve(GV.data);
        return AV(FV.then((VV => this._def.type.parseAsync(VV, {
          path: GV.path,
          errorMap: GV.common.contextualErrorMap
        }))))
      }
    }
    UG.create = (VV, GV) => new UG({
      type: VV,
      typeName: sG.ZodPromise,
      ...uV(GV)
    });
    class JG extends rV {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === sG.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV), kV = this._def.effect || null, iV = {
          addIssue: VV => {
            oV(FV, VV), VV.fatal ? GV.abort() : GV.bC()
          },
          get path() {
            return FV.path
          }
        };
        if (iV.addIssue = iV.addIssue.bind(iV), "preprocess" === kV.type) {
          const VV = kV.transform(FV.data, iV);
          if (FV.common.async) return Promise.resolve(VV).then((async VV => {
            if ("aborted" === GV.value) return tV;
            const kV = await this._def.schema._parseAsync({
              data: VV,
              path: FV.path,
              parent: FV
            });
            return "aborted" === kV.status ? tV : "bC" === kV.status || "bC" === GV.value ? qV(kV.value) : kV
          }));
          {
            if ("aborted" === GV.value) return tV;
            const kV = this._def.schema._parseSync({
              data: VV,
              path: FV.path,
              parent: FV
            });
            return "aborted" === kV.status ? tV : "bC" === kV.status || "bC" === GV.value ? qV(kV.value) : kV
          }
        }
        if ("refinement" === kV.type) {
          const VV = VV => {
            const GV = kV.refinement(VV, iV);
            if (FV.common.async) return Promise.resolve(GV);
            if (GV instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return VV
          };
          if (!1 === FV.common.async) {
            const kV = this._def.schema._parseSync({
              data: FV.data,
              path: FV.path,
              parent: FV
            });
            return "aborted" === kV.status ? tV : ("bC" === kV.status && GV.bC(), VV(kV.value), {
              status: GV.value,
              value: kV.value
            })
          }
          return this._def.schema._parseAsync({
            data: FV.data,
            path: FV.path,
            parent: FV
          }).then((FV => "aborted" === FV.status ? tV : ("bC" === FV.status && GV.bC(), VV(FV.value).then((() => ({
            status: GV.value,
            value: FV.value
          }))))))
        }
        if ("transform" === kV.type) {
          if (!1 === FV.common.async) {
            const VV = this._def.schema._parseSync({
              data: FV.data,
              path: FV.path,
              parent: FV
            });
            if (!pV(VV)) return VV;
            const lV = kV.transform(VV.value, iV);
            if (lV instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: GV.value,
              value: lV
            }
          }
          return this._def.schema._parseAsync({
            data: FV.data,
            path: FV.path,
            parent: FV
          }).then((VV => pV(VV) ? Promise.resolve(kV.transform(VV.value, iV)).then((VV => ({
            status: GV.value,
            value: VV
          }))) : VV))
        }
        yV.assertNever(kV)
      }
    }
    JG.create = (VV, GV, FV) => new JG({
      schema: VV,
      typeName: sG.ZodEffects,
      effect: GV,
      ...uV(FV)
    }), JG.createWithPreprocess = (VV, GV, FV) => new JG({
      schema: GV,
      effect: {
        type: "preprocess",
        transform: VV
      },
      typeName: sG.ZodEffects,
      ...uV(FV)
    });
    class EG extends rV {
      _parse(VV) {
        return this._getType(VV) === MV.undefined ? AV(void 0) : this._def.innerType._parse(VV)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    EG.create = (VV, GV) => new EG({
      innerType: VV,
      typeName: sG.ZodOptional,
      ...uV(GV)
    });
    class uG extends rV {
      _parse(VV) {
        return this._getType(VV) === MV.null ? AV(null) : this._def.innerType._parse(VV)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    uG.create = (VV, GV) => new uG({
      innerType: VV,
      typeName: sG.ZodNullable,
      ...uV(GV)
    });
    class rG extends rV {
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV);
        let FV = GV.data;
        return GV.parsedType === MV.undefined && (FV = this._def.defaultValue()), this._def.innerType._parse({
          data: FV,
          path: GV.path,
          parent: GV
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    rG.create = (VV, GV) => new rG({
      innerType: VV,
      typeName: sG.ZodDefault,
      defaultValue: "function" === typeof GV.default ? GV.default : () => GV.default,
      ...uV(GV)
    });
    class ZG extends rV {
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV), FV = {
          ...GV,
          common: {
            ...GV.common,
            issues: []
          }
        }, kV = this._def.innerType._parse({
          data: FV.data,
          path: FV.path,
          parent: {
            ...FV
          }
        });
        return aV(kV) ? kV.then((VV => ({
          status: "valid",
          value: "valid" === VV.status ? VV.value : this._def.catchValue({
            get error() {
              return new RV(FV.common.issues)
            },
            input: FV.data
          })
        }))) : {
          status: "valid",
          value: "valid" === kV.status ? kV.value : this._def.catchValue({
            get error() {
              return new RV(FV.common.issues)
            },
            input: FV.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    ZG.create = (VV, GV) => new ZG({
      innerType: VV,
      typeName: sG.ZodCatch,
      catchValue: "function" === typeof GV.catch ? GV.catch : () => GV.catch,
      ...uV(GV)
    });
    class WG extends rV {
      _parse(VV) {
        if (this._getType(VV) !== MV.nan) {
          const GV = this._getOrReturnCtx(VV);
          return oV(GV, {
            code: jV.invalid_type,
            expected: MV.nan,
            received: GV.parsedType
          }), tV
        }
        return {
          status: "valid",
          value: VV.data
        }
      }
    }
    WG.create = VV => new WG({
      typeName: sG.ZodNaN,
      ...uV(VV)
    });
    const vG = Symbol("zod_brand");
    class SG extends rV {
      _parse(VV) {
        const {
          ctx: GV
        } = this._processInputParams(VV), FV = GV.data;
        return this._def.type._parse({
          data: FV,
          path: GV.path,
          parent: GV
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class PG extends rV {
      _parse(VV) {
        const {
          status: GV,
          ctx: FV
        } = this._processInputParams(VV);
        if (FV.common.async) {
          return (async () => {
            const VV = await this._def.in._parseAsync({
              data: FV.data,
              path: FV.path,
              parent: FV
            });
            return "aborted" === VV.status ? tV : "bC" === VV.status ? (GV.bC(), qV(VV.value)) : this._def.out._parseAsync({
              data: VV.value,
              path: FV.path,
              parent: FV
            })
          })()
        } {
          const VV = this._def.in._parseSync({
            data: FV.data,
            path: FV.path,
            parent: FV
          });
          return "aborted" === VV.status ? tV : "bC" === VV.status ? (GV.bC(), {
            status: "bC",
            value: VV.value
          }) : this._def.out._parseSync({
            data: VV.value,
            path: FV.path,
            parent: FV
          })
        }
      }
      static create(VV, GV) {
        return new PG({
          in: VV,
          out: GV,
          typeName: sG.ZodPipeline
        })
      }
    }
    class HG extends rV {
      _parse(VV) {
        const GV = this._def.innerType._parse(VV),
          FV = VV => (pV(VV) && (VV.value = Object.freeze(VV.value)), VV);
        return aV(GV) ? GV.then((VV => FV(VV))) : FV(GV)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function nG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FV = arguments.length > 2 ? arguments[2] : void 0;
      return VV ? XG.create().superRefine(((kV, iV) => {
        var lV, fV;
        if (!VV(kV)) {
          const VV = "function" === typeof GV ? GV(kV) : "string" === typeof GV ? {
              message: GV
            } : GV,
            KV = null === (fV = null !== (lV = VV.fatal) && void 0 !== lV ? lV : FV) || void 0 === fV || fV,
            yV = "string" === typeof VV ? {
              message: VV
            } : VV;
          iV.addIssue({
            code: "custom",
            ...yV,
            fatal: KV
          })
        }
      })) : XG.create()
    }
    HG.create = (VV, GV) => new HG({
      innerType: VV,
      typeName: sG.ZodReadonly,
      ...uV(GV)
    });
    const xG = {
      object: gG.lazycreate
    };
    var sG;
    ! function(VV) {
      VV.ZodString = "ZodString", VV.ZodNumber = "ZodNumber", VV.ZodNaN = "ZodNaN", VV.ZodBigInt = "ZodBigInt", VV.ZodBoolean = "ZodBoolean", VV.ZodDate = "ZodDate", VV.ZodSymbol = "ZodSymbol", VV.ZodUndefined = "ZodUndefined", VV.ZodNull = "ZodNull", VV.ZodAny = "ZodAny", VV.ZodUnknown = "ZodUnknown", VV.ZodNever = "ZodNever", VV.ZodVoid = "ZodVoid", VV.ZodArray = "ZodArray", VV.ZodObject = "ZodObject", VV.ZodUnion = "ZodUnion", VV.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", VV.ZodIntersection = "ZodIntersection", VV.ZodTuple = "ZodTuple", VV.ZodRecord = "ZodRecord", VV.ZodMap = "ZodMap", VV.ZodSet = "ZodSet", VV.ZodFunction = "ZodFunction", VV.ZodLazy = "ZodLazy", VV.ZodLiteral = "ZodLiteral", VV.ZodEnum = "ZodEnum", VV.ZodEffects = "ZodEffects", VV.ZodNativeEnum = "ZodNativeEnum", VV.ZodOptional = "ZodOptional", VV.ZodNullable = "ZodNullable", VV.ZodDefault = "ZodDefault", VV.ZodCatch = "ZodCatch", VV.ZodPromise = "ZodPromise", VV.ZodBranded = "ZodBranded", VV.ZodPipeline = "ZodPipeline", VV.ZodReadonly = "ZodReadonly"
    }(sG || (sG = {}));
    const NG = FG.create,
      zG = iG.create,
      bG = WG.create,
      hG = lG.create,
      QG = fG.create,
      VF = KG.create,
      GF = yG.create,
      FF = IG.create,
      kF = dG.create,
      iF = XG.create,
      lF = MG.create,
      fF = LG.create,
      KF = jG.create,
      yF = RG.create,
      IF = gG.create,
      dF = gG.strictCreate,
      XF = YG.create,
      MF = oG.create,
      LF = tG.create,
      jF = qG.create,
      RF = AG.create,
      eF = TG.create,
      gF = cG.create,
      YF = pG.create,
      wF = aG.create,
      oF = BG.create,
      OF = DG.create,
      tF = CG.create,
      qF = UG.create,
      AF = JG.create,
      TF = EG.create,
      cF = uG.create,
      pF = JG.createWithPreprocess,
      aF = PG.create,
      BF = {
        string: VV => FG.create({
          ...VV,
          coerce: !0
        }),
        number: VV => iG.create({
          ...VV,
          coerce: !0
        }),
        boolean: VV => fG.create({
          ...VV,
          coerce: !0
        }),
        bigint: VV => lG.create({
          ...VV,
          coerce: !0
        }),
        date: VV => KG.create({
          ...VV,
          coerce: !0
        })
      },
      mF = tV;
    var DF, CF = Object.freeze({
        __proto__: null,
        defaultErrorMap: eV,
        setErrorMap: function(VV) {
          gV = VV
        },
        getErrorMap: YV,
        makeIssue: wV,
        EMPTY_PATH: [],
        addIssueToContext: oV,
        ParseStatus: OV,
        INVALID: tV,
        DIRTY: qV,
        OK: AV,
        isAborted: TV,
        isDirty: cV,
        isValid: pV,
        isAsync: aV,
        get util() {
          return yV
        },
        get objectUtil() {
          return IV
        },
        ZodParsedType: MV,
        getParsedType: LV,
        ZodType: rV,
        datetimeRegex: VG,
        ZodString: FG,
        ZodNumber: iG,
        ZodBigInt: lG,
        ZodBoolean: fG,
        ZodDate: KG,
        ZodSymbol: yG,
        ZodUndefined: IG,
        ZodNull: dG,
        ZodAny: XG,
        ZodUnknown: MG,
        ZodNever: LG,
        ZodVoid: jG,
        ZodArray: RG,
        ZodObject: gG,
        ZodUnion: YG,
        ZodDiscriminatedUnion: oG,
        ZodIntersection: tG,
        ZodTuple: qG,
        ZodRecord: AG,
        ZodMap: TG,
        ZodSet: cG,
        ZodFunction: pG,
        ZodLazy: aG,
        ZodLiteral: BG,
        ZodEnum: DG,
        ZodNativeEnum: CG,
        ZodPromise: UG,
        ZodEffects: JG,
        ZodTransformer: JG,
        ZodOptional: EG,
        ZodNullable: uG,
        ZodDefault: rG,
        ZodCatch: ZG,
        ZodNaN: WG,
        BRAND: vG,
        ZodBranded: SG,
        ZodPipeline: PG,
        ZodReadonly: HG,
        custom: nG,
        Schema: rV,
        ZodSchema: rV,
        late: xG,
        get ZodFirstPartyTypeKind() {
          return sG
        },
        coerce: BF,
        any: iF,
        array: yF,
        bigint: hG,
        boolean: QG,
        date: VF,
        discriminatedUnion: MF,
        effect: AF,
        enum: OF,
        function: YF,
        instanceof: function(VV) {
          return nG((GV => GV instanceof VV), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${VV.name}`
          })
        },
        intersection: LF,
        lazy: wF,
        literal: oF,
        map: eF,
        nan: bG,
        nativeEnum: tF,
        never: fF,
        null: kF,
        nullable: cF,
        number: zG,
        object: IF,
        oboolean: () => QG().optional(),
        onumber: () => zG().optional(),
        optional: TF,
        ostring: () => NG().optional(),
        pipeline: aF,
        preprocess: pF,
        promise: qF,
        record: RF,
        set: gF,
        strictObject: dF,
        string: NG,
        symbol: GF,
        transformer: AF,
        tuple: jF,
        undefined: FF,
        union: XF,
        unknown: lF,
        void: KF,
        NEVER: mF,
        ZodIssueCode: jV,
        quotelessJson: VV => JSON.stringify(VV, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: RV
      }),
      UF = {
        exports: {}
      };
    var JF = (DF || (DF = 1, function(VV) {
        var GV = function(VV) {
          var FV = 1e7,
            kV = 9007199254740992,
            iV = MV(kV),
            lV = "0123456789abcdefghijklmnopqrstuvwxyz",
            fV = "function" === typeof BigInt;

          function KV(VV, GV, FV, kV) {
            return "undefined" === typeof VV ? KV[0] : "undefined" === typeof GV || 10 === +GV && !FV ? bV(VV) : nV(VV, GV, FV, kV)
          }

          function yV(VV, GV) {
            this.value = VV, this.sign = GV, this.isSmall = !1
          }

          function IV(VV) {
            this.value = VV, this.sign = VV < 0, this.isSmall = !0
          }

          function dV(VV) {
            this.value = VV
          }

          function XV(VV) {
            return -kV < VV && VV < kV
          }

          function MV(VV) {
            return VV < 1e7 ? [VV] : VV < 1e14 ? [VV % 1e7, Math.floor(VV / 1e7)] : [VV % 1e7, Math.floor(VV / 1e7) % 1e7, Math.floor(VV / 1e14)]
          }

          function LV(VV) {
            jV(VV);
            var GV = VV.length;
            if (GV < 4 && mV(VV, iV) < 0) switch (GV) {
              case 0:
                return 0;
              case 1:
                return VV[0];
              case 2:
                return VV[0] + VV[1] * FV;
              default:
                return VV[0] + (VV[1] + VV[2] * FV) * FV
            }
            return VV
          }

          function jV(VV) {
            for (var GV = VV.length; 0 === VV[--GV];);
            VV.length = GV + 1
          }

          function RV(VV) {
            for (var GV = new Array(VV), FV = -1; ++FV < VV;) GV[FV] = 0;
            return GV
          }

          function eV(VV) {
            return VV > 0 ? Math.floor(VV) : Math.ceil(VV)
          }

          function gV(VV, GV) {
            var kV, iV, lV = VV.length,
              fV = GV.length,
              KV = new Array(lV),
              yV = 0,
              IV = FV;
            for (iV = 0; iV < fV; iV++) yV = (kV = VV[iV] + GV[iV] + yV) >= IV ? 1 : 0, KV[iV] = kV - yV * IV;
            for (; iV < lV;) yV = (kV = VV[iV] + yV) === IV ? 1 : 0, KV[iV++] = kV - yV * IV;
            return yV > 0 && KV.push(yV), KV
          }

          function YV(VV, GV) {
            return VV.length >= GV.length ? gV(VV, GV) : gV(GV, VV)
          }

          function wV(VV, GV) {
            var kV, iV, lV = VV.length,
              fV = new Array(lV),
              KV = FV;
            for (iV = 0; iV < lV; iV++) kV = VV[iV] - KV + GV, GV = Math.floor(kV / KV), fV[iV] = kV - GV * KV, GV += 1;
            for (; GV > 0;) fV[iV++] = GV % KV, GV = Math.floor(GV / KV);
            return fV
          }

          function oV(VV, GV) {
            var kV, iV, lV = VV.length,
              fV = GV.length,
              KV = new Array(lV),
              yV = 0,
              IV = FV;
            for (kV = 0; kV < fV; kV++)(iV = VV[kV] - yV - GV[kV]) < 0 ? (iV += IV, yV = 1) : yV = 0, KV[kV] = iV;
            for (kV = fV; kV < lV; kV++) {
              if (!((iV = VV[kV] - yV) < 0)) {
                KV[kV++] = iV;
                break
              }
              iV += IV, KV[kV] = iV
            }
            for (; kV < lV; kV++) KV[kV] = VV[kV];
            return jV(KV), KV
          }

          function OV(VV, GV, kV) {
            var iV, lV, fV = VV.length,
              KV = new Array(fV),
              dV = -GV,
              XV = FV;
            for (iV = 0; iV < fV; iV++) lV = VV[iV] + dV, dV = Math.floor(lV / XV), lV %= XV, KV[iV] = lV < 0 ? lV + XV : lV;
            return "number" === typeof(KV = LV(KV)) ? (kV && (KV = -KV), new IV(KV)) : new yV(KV, kV)
          }

          function tV(VV, GV) {
            var kV, iV, lV, fV, KV = VV.length,
              yV = GV.length,
              IV = RV(KV + yV),
              dV = FV;
            for (lV = 0; lV < KV; ++lV) {
              fV = VV[lV];
              for (var XV = 0; XV < yV; ++XV) kV = fV * GV[XV] + IV[lV + XV], iV = Math.floor(kV / dV), IV[lV + XV] = kV - iV * dV, IV[lV + XV + 1] += iV
            }
            return jV(IV), IV
          }

          function qV(VV, GV) {
            var kV, iV, lV = VV.length,
              fV = new Array(lV),
              KV = FV,
              yV = 0;
            for (iV = 0; iV < lV; iV++) kV = VV[iV] * GV + yV, yV = Math.floor(kV / KV), fV[iV] = kV - yV * KV;
            for (; yV > 0;) fV[iV++] = yV % KV, yV = Math.floor(yV / KV);
            return fV
          }

          function AV(VV, GV) {
            for (var FV = []; GV-- > 0;) FV.push(0);
            return FV.concat(VV)
          }

          function TV(VV, GV) {
            var FV = Math.max(VV.length, GV.length);
            if (FV <= 30) return tV(VV, GV);
            FV = Math.ceil(FV / 2);
            var kV = VV.slice(FV),
              iV = VV.slice(0, FV),
              lV = GV.slice(FV),
              fV = GV.slice(0, FV),
              KV = TV(iV, fV),
              yV = TV(kV, lV),
              IV = TV(YV(iV, kV), YV(fV, lV)),
              dV = YV(YV(KV, AV(oV(oV(IV, KV), yV), FV)), AV(yV, 2 * FV));
            return jV(dV), dV
          }

          function cV(VV, GV, kV) {
            return new yV(VV < FV ? qV(GV, VV) : tV(GV, MV(VV)), kV)
          }

          function pV(VV) {
            var GV, kV, iV, lV, fV = VV.length,
              KV = RV(fV + fV),
              yV = FV;
            for (iV = 0; iV < fV; iV++) {
              kV = 0 - (lV = VV[iV]) * lV;
              for (var IV = iV; IV < fV; IV++) GV = lV * VV[IV] * 2 + KV[iV + IV] + kV, kV = Math.floor(GV / yV), KV[iV + IV] = GV - kV * yV;
              KV[iV + fV] = kV
            }
            return jV(KV), KV
          }

          function aV(VV, GV) {
            var kV, iV, lV, fV, KV = VV.length,
              yV = RV(KV),
              IV = FV;
            for (lV = 0, kV = KV - 1; kV >= 0; --kV) lV = (fV = lV * IV + VV[kV]) - (iV = eV(fV / GV)) * GV, yV[kV] = 0 | iV;
            return [yV, 0 | lV]
          }

          function BV(VV, GV) {
            var kV, iV = bV(GV);
            if (fV) return [new dV(VV.value / iV.value), new dV(VV.value % iV.value)];
            var lV, XV = VV.value,
              gV = iV.value;
            if (0 === gV) throw new Error("Cannot divide by zero");
            if (VV.isSmall) return iV.isSmall ? [new IV(eV(XV / gV)), new IV(XV % gV)] : [KV[0], VV];
            if (iV.isSmall) {
              if (1 === gV) return [VV, KV[0]];
              if (-1 == gV) return [VV.RY(), KV[0]];
              var YV = Math.abs(gV);
              if (YV < FV) {
                lV = LV((kV = aV(XV, YV))[0]);
                var wV = kV[1];
                return VV.sign && (wV = -wV), "number" === typeof lV ? (VV.sign !== iV.sign && (lV = -lV), [new IV(lV), new IV(wV)]) : [new yV(lV, VV.sign !== iV.sign), new IV(wV)]
              }
              gV = MV(YV)
            }
            var OV = mV(XV, gV);
            if (-1 === OV) return [KV[0], VV];
            if (0 === OV) return [KV[VV.sign === iV.sign ? 1 : -1], KV[0]];
            kV = XV.length + gV.length <= 200 ? function(VV, GV) {
              var kV, iV, lV, fV, KV, yV, IV, dV = VV.length,
                XV = GV.length,
                MV = FV,
                jV = RV(GV.length),
                eV = GV[XV - 1],
                gV = Math.ceil(MV / (2 * eV)),
                YV = qV(VV, gV),
                wV = qV(GV, gV);
              for (YV.length <= dV && YV.push(0), wV.push(0), eV = wV[XV - 1], iV = dV - XV; iV >= 0; iV--) {
                for (kV = MV - 1, YV[iV + XV] !== eV && (kV = Math.floor((YV[iV + XV] * MV + YV[iV + XV - 1]) / eV)), lV = 0, fV = 0, yV = wV.length, KV = 0; KV < yV; KV++) lV += kV * wV[KV], IV = Math.floor(lV / MV), fV += YV[iV + KV] - (lV - IV * MV), lV = IV, fV < 0 ? (YV[iV + KV] = fV + MV, fV = -1) : (YV[iV + KV] = fV, fV = 0);
                for (; 0 !== fV;) {
                  for (kV -= 1, lV = 0, KV = 0; KV < yV; KV++)(lV += YV[iV + KV] - MV + wV[KV]) < 0 ? (YV[iV + KV] = lV + MV, lV = 0) : (YV[iV + KV] = lV, lV = 1);
                  fV += lV
                }
                jV[iV] = kV
              }
              return YV = aV(YV, gV)[0], [LV(jV), LV(YV)]
            }(XV, gV) : function(VV, GV) {
              for (var kV, iV, lV, fV, KV, yV = VV.length, IV = GV.length, dV = [], XV = [], MV = FV; yV;)
                if (XV.unshift(VV[--yV]), jV(XV), mV(XV, GV) < 0) dV.push(0);
                else {
                  lV = XV[(iV = XV.length) - 1] * MV + XV[iV - 2], fV = GV[IV - 1] * MV + GV[IV - 2], iV > IV && (lV = (lV + 1) * MV), kV = Math.ceil(lV / fV);
                  do {
                    if (mV(KV = qV(GV, kV), XV) <= 0) break;
                    kV--
                  } while (kV);
                  dV.push(kV), XV = oV(XV, KV)
                } return dV.reverse(), [LV(dV), LV(XV)]
            }(XV, gV), lV = kV[0];
            var tV = VV.sign !== iV.sign,
              AV = kV[1],
              TV = VV.sign;
            return "number" === typeof lV ? (tV && (lV = -lV), lV = new IV(lV)) : lV = new yV(lV, tV), "number" === typeof AV ? (TV && (AV = -AV), AV = new IV(AV)) : AV = new yV(AV, TV), [lV, AV]
          }

          function mV(VV, GV) {
            if (VV.length !== GV.length) return VV.length > GV.length ? 1 : -1;
            for (var FV = VV.length - 1; FV >= 0; FV--)
              if (VV[FV] !== GV[FV]) return VV[FV] > GV[FV] ? 1 : -1;
            return 0
          }

          function DV(VV) {
            var GV = VV.abs();
            return !GV.isUnit() && (!!(GV.equals(2) || GV.equals(3) || GV.equals(5)) || !(GV.isEven() || GV.isDivisibleBy(3) || GV.isDivisibleBy(5)) && (!!GV.lesser(49) || void 0))
          }

          function CV(VV, FV) {
            for (var kV, iV, lV, fV = VV.prev(), KV = fV, yV = 0; KV.isEven();) KV = KV.divide(2), yV++;
            VV: for (iV = 0; iV < FV.length; iV++)
              if (!VV.lesser(FV[iV]) && !(lV = GV(FV[iV]).modPow(KV, VV)).isUnit() && !lV.equals(fV)) {
                for (kV = yV - 1; 0 != kV; kV--) {
                  if ((lV = lV.square().mod(VV)).isUnit()) return !1;
                  if (lV.equals(fV)) continue VV
                }
                return !1
              }
            return !0
          }
          yV.prototype = Object.create(KV.prototype), IV.prototype = Object.create(KV.prototype), dV.prototype = Object.create(KV.prototype), yV.prototype.add = function(VV) {
            var GV = bV(VV);
            if (this.sign !== GV.sign) return this.subtract(GV.RY());
            var FV = this.value,
              kV = GV.value;
            return GV.isSmall ? new yV(wV(FV, Math.abs(kV)), this.sign) : new yV(YV(FV, kV), this.sign)
          }, yV.prototype.plus = yV.prototype.add, IV.prototype.add = function(VV) {
            var GV = bV(VV),
              FV = this.value;
            if (FV < 0 !== GV.sign) return this.subtract(GV.RY());
            var kV = GV.value;
            if (GV.isSmall) {
              if (XV(FV + kV)) return new IV(FV + kV);
              kV = MV(Math.abs(kV))
            }
            return new yV(wV(kV, Math.abs(FV)), FV < 0)
          }, IV.prototype.plus = IV.prototype.add, dV.prototype.add = function(VV) {
            return new dV(this.value + bV(VV).value)
          }, dV.prototype.plus = dV.prototype.add, yV.prototype.subtract = function(VV) {
            var GV = bV(VV);
            if (this.sign !== GV.sign) return this.add(GV.RY());
            var FV = this.value,
              kV = GV.value;
            return GV.isSmall ? OV(FV, Math.abs(kV), this.sign) : function(VV, GV, FV) {
              var kV;
              return mV(VV, GV) >= 0 ? kV = oV(VV, GV) : (kV = oV(GV, VV), FV = !FV), "number" === typeof(kV = LV(kV)) ? (FV && (kV = -kV), new IV(kV)) : new yV(kV, FV)
            }(FV, kV, this.sign)
          }, yV.prototype.minus = yV.prototype.subtract, IV.prototype.subtract = function(VV) {
            var GV = bV(VV),
              FV = this.value;
            if (FV < 0 !== GV.sign) return this.add(GV.RY());
            var kV = GV.value;
            return GV.isSmall ? new IV(FV - kV) : OV(kV, Math.abs(FV), FV >= 0)
          }, IV.prototype.minus = IV.prototype.subtract, dV.prototype.subtract = function(VV) {
            return new dV(this.value - bV(VV).value)
          }, dV.prototype.minus = dV.prototype.subtract, yV.prototype.RY = function() {
            return new yV(this.value, !this.sign)
          }, IV.prototype.RY = function() {
            var VV = this.sign,
              GV = new IV(-this.value);
            return GV.sign = !VV, GV
          }, dV.prototype.RY = function() {
            return new dV(-this.value)
          }, yV.prototype.abs = function() {
            return new yV(this.value, !1)
          }, IV.prototype.abs = function() {
            return new IV(Math.abs(this.value))
          }, dV.prototype.abs = function() {
            return new dV(this.value >= 0 ? this.value : -this.value)
          }, yV.prototype.multiply = function(VV) {
            var GV, kV, iV, lV = bV(VV),
              fV = this.value,
              IV = lV.value,
              dV = this.sign !== lV.sign;
            if (lV.isSmall) {
              if (0 === IV) return KV[0];
              if (1 === IV) return this;
              if (-1 === IV) return this.RY();
              if ((GV = Math.abs(IV)) < FV) return new yV(qV(fV, GV), dV);
              IV = MV(GV)
            }
            return kV = fV.length, iV = IV.length, new yV(-.012 * kV - .012 * iV + 15e-6 * kV * iV > 0 ? TV(fV, IV) : tV(fV, IV), dV)
          }, yV.prototype.times = yV.prototype.multiply, IV.prototype._multiplyBySmall = function(VV) {
            return XV(VV.value * this.value) ? new IV(VV.value * this.value) : cV(Math.abs(VV.value), MV(Math.abs(this.value)), this.sign !== VV.sign)
          }, yV.prototype._multiplyBySmall = function(VV) {
            return 0 === VV.value ? KV[0] : 1 === VV.value ? this : -1 === VV.value ? this.RY() : cV(Math.abs(VV.value), this.value, this.sign !== VV.sign)
          }, IV.prototype.multiply = function(VV) {
            return bV(VV)._multiplyBySmall(this)
          }, IV.prototype.times = IV.prototype.multiply, dV.prototype.multiply = function(VV) {
            return new dV(this.value * bV(VV).value)
          }, dV.prototype.times = dV.prototype.multiply, yV.prototype.square = function() {
            return new yV(pV(this.value), !1)
          }, IV.prototype.square = function() {
            var VV = this.value * this.value;
            return XV(VV) ? new IV(VV) : new yV(pV(MV(Math.abs(this.value))), !1)
          }, dV.prototype.square = function(VV) {
            return new dV(this.value * this.value)
          }, yV.prototype.divmod = function(VV) {
            var GV = BV(this, VV);
            return {
              quotient: GV[0],
              remainder: GV[1]
            }
          }, dV.prototype.divmod = IV.prototype.divmod = yV.prototype.divmod, yV.prototype.divide = function(VV) {
            return BV(this, VV)[0]
          }, dV.prototype.over = dV.prototype.divide = function(VV) {
            return new dV(this.value / bV(VV).value)
          }, IV.prototype.over = IV.prototype.divide = yV.prototype.over = yV.prototype.divide, yV.prototype.mod = function(VV) {
            return BV(this, VV)[1]
          }, dV.prototype.mod = dV.prototype.remainder = function(VV) {
            return new dV(this.value % bV(VV).value)
          }, IV.prototype.remainder = IV.prototype.mod = yV.prototype.remainder = yV.prototype.mod, yV.prototype.pow = function(VV) {
            var GV, FV, kV, iV = bV(VV),
              lV = this.value,
              fV = iV.value;
            if (0 === fV) return KV[1];
            if (0 === lV) return KV[0];
            if (1 === lV) return KV[1];
            if (-1 === lV) return iV.isEven() ? KV[1] : KV[-1];
            if (iV.sign) return KV[0];
            if (!iV.isSmall) throw new Error("The exponent " + iV.toString() + " is too large.");
            if (this.isSmall && XV(GV = Math.pow(lV, fV))) return new IV(eV(GV));
            for (FV = this, kV = KV[1]; !0 & fV && (kV = kV.times(FV), --fV), 0 !== fV;) fV /= 2, FV = FV.square();
            return kV
          }, IV.prototype.pow = yV.prototype.pow, dV.prototype.pow = function(VV) {
            var GV = bV(VV),
              FV = this.value,
              kV = GV.value,
              iV = BigInt(0),
              lV = BigInt(1),
              fV = BigInt(2);
            if (kV === iV) return KV[1];
            if (FV === iV) return KV[0];
            if (FV === lV) return KV[1];
            if (FV === BigInt(-1)) return GV.isEven() ? KV[1] : KV[-1];
            if (GV.isNegative()) return new dV(iV);
            for (var yV = this, IV = KV[1];
              (kV & lV) === lV && (IV = IV.times(yV), --kV), kV !== iV;) kV /= fV, yV = yV.square();
            return IV
          }, yV.prototype.modPow = function(VV, GV) {
            if (VV = bV(VV), (GV = bV(GV)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var FV = KV[1],
              kV = this.mod(GV);
            for (VV.isNegative() && (VV = VV.multiply(KV[-1]), kV = kV.modInv(GV)); VV.isPositive();) {
              if (kV.isZero()) return KV[0];
              VV.isOdd() && (FV = FV.multiply(kV).mod(GV)), VV = VV.divide(2), kV = kV.square().mod(GV)
            }
            return FV
          }, dV.prototype.modPow = IV.prototype.modPow = yV.prototype.modPow, yV.prototype.compareAbs = function(VV) {
            var GV = bV(VV),
              FV = this.value,
              kV = GV.value;
            return GV.isSmall ? 1 : mV(FV, kV)
          }, IV.prototype.compareAbs = function(VV) {
            var GV = bV(VV),
              FV = Math.abs(this.value),
              kV = GV.value;
            return GV.isSmall ? FV === (kV = Math.abs(kV)) ? 0 : FV > kV ? 1 : -1 : -1
          }, dV.prototype.compareAbs = function(VV) {
            var GV = this.value,
              FV = bV(VV).value;
            return (GV = GV >= 0 ? GV : -GV) === (FV = FV >= 0 ? FV : -FV) ? 0 : GV > FV ? 1 : -1
          }, yV.prototype.compare = function(VV) {
            if (VV === 1 / 0) return -1;
            if (VV === -1 / 0) return 1;
            var GV = bV(VV),
              FV = this.value,
              kV = GV.value;
            return this.sign !== GV.sign ? GV.sign ? 1 : -1 : GV.isSmall ? this.sign ? -1 : 1 : mV(FV, kV) * (this.sign ? -1 : 1)
          }, yV.prototype.compareTo = yV.prototype.compare, IV.prototype.compare = function(VV) {
            if (VV === 1 / 0) return -1;
            if (VV === -1 / 0) return 1;
            var GV = bV(VV),
              FV = this.value,
              kV = GV.value;
            return GV.isSmall ? FV == kV ? 0 : FV > kV ? 1 : -1 : FV < 0 !== GV.sign ? FV < 0 ? -1 : 1 : FV < 0 ? 1 : -1
          }, IV.prototype.compareTo = IV.prototype.compare, dV.prototype.compare = function(VV) {
            if (VV === 1 / 0) return -1;
            if (VV === -1 / 0) return 1;
            var GV = this.value,
              FV = bV(VV).value;
            return GV === FV ? 0 : GV > FV ? 1 : -1
          }, dV.prototype.compareTo = dV.prototype.compare, yV.prototype.equals = function(VV) {
            return 0 === this.compare(VV)
          }, dV.prototype.eq = dV.prototype.equals = IV.prototype.eq = IV.prototype.equals = yV.prototype.eq = yV.prototype.equals, yV.prototype.notEquals = function(VV) {
            return 0 !== this.compare(VV)
          }, dV.prototype.neq = dV.prototype.notEquals = IV.prototype.neq = IV.prototype.notEquals = yV.prototype.neq = yV.prototype.notEquals, yV.prototype.greater = function(VV) {
            return this.compare(VV) > 0
          }, dV.prototype.gt = dV.prototype.greater = IV.prototype.gt = IV.prototype.greater = yV.prototype.gt = yV.prototype.greater, yV.prototype.lesser = function(VV) {
            return this.compare(VV) < 0
          }, dV.prototype.lt = dV.prototype.lesser = IV.prototype.lt = IV.prototype.lesser = yV.prototype.lt = yV.prototype.lesser, yV.prototype.greaterOrEquals = function(VV) {
            return this.compare(VV) >= 0
          }, dV.prototype.geq = dV.prototype.greaterOrEquals = IV.prototype.geq = IV.prototype.greaterOrEquals = yV.prototype.geq = yV.prototype.greaterOrEquals, yV.prototype.lesserOrEquals = function(VV) {
            return this.compare(VV) <= 0
          }, dV.prototype.leq = dV.prototype.lesserOrEquals = IV.prototype.leq = IV.prototype.lesserOrEquals = yV.prototype.leq = yV.prototype.lesserOrEquals, yV.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, IV.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, dV.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, yV.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, IV.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, dV.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, yV.prototype.isPositive = function() {
            return !this.sign
          }, IV.prototype.isPositive = function() {
            return this.value > 0
          }, dV.prototype.isPositive = IV.prototype.isPositive, yV.prototype.isNegative = function() {
            return this.sign
          }, IV.prototype.isNegative = function() {
            return this.value < 0
          }, dV.prototype.isNegative = IV.prototype.isNegative, yV.prototype.isUnit = function() {
            return !1
          }, IV.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, dV.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, yV.prototype.isZero = function() {
            return !1
          }, IV.prototype.isZero = function() {
            return 0 === this.value
          }, dV.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, yV.prototype.isDivisibleBy = function(VV) {
            var GV = bV(VV);
            return !GV.isZero() && (!!GV.isUnit() || (0 === GV.compareAbs(2) ? this.isEven() : this.mod(GV).isZero()))
          }, dV.prototype.isDivisibleBy = IV.prototype.isDivisibleBy = yV.prototype.isDivisibleBy, yV.prototype.isPrime = function(FV) {
            var kV = DV(this);
            if (kV !== VV) return kV;
            var iV = this.abs(),
              lV = iV.bitLength();
            if (lV <= 64) return CV(iV, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var fV = Math.log(2) * lV.toJSNumber(), KV = Math.ceil(!0 === FV ? 2 * Math.pow(fV, 2) : fV), yV = [], IV = 0; IV < KV; IV++) yV.push(GV(IV + 2));
            return CV(iV, yV)
          }, dV.prototype.isPrime = IV.prototype.isPrime = yV.prototype.isPrime, yV.prototype.isProbablePrime = function(FV, kV) {
            var iV = DV(this);
            if (iV !== VV) return iV;
            for (var lV = this.abs(), fV = FV === VV ? 5 : FV, KV = [], yV = 0; yV < fV; yV++) KV.push(GV.randBetween(2, lV.minus(2), kV));
            return CV(lV, KV)
          }, dV.prototype.isProbablePrime = IV.prototype.isProbablePrime = yV.prototype.isProbablePrime, yV.prototype.modInv = function(VV) {
            for (var FV, kV, iV, lV = GV.zero, fV = GV.one, KV = bV(VV), yV = this.abs(); !yV.isZero();) FV = KV.divide(yV), kV = lV, iV = KV, lV = fV, KV = yV, fV = kV.subtract(FV.multiply(fV)), yV = iV.subtract(FV.multiply(yV));
            if (!KV.isUnit()) throw new Error(this.toString() + " and " + VV.toString() + " are not co-prime");
            return -1 === lV.compare(0) && (lV = lV.add(VV)), this.isNegative() ? lV.RY() : lV
          }, dV.prototype.modInv = IV.prototype.modInv = yV.prototype.modInv, yV.prototype.next = function() {
            var VV = this.value;
            return this.sign ? OV(VV, 1, this.sign) : new yV(wV(VV, 1), this.sign)
          }, IV.prototype.next = function() {
            var VV = this.value;
            return VV + 1 < kV ? new IV(VV + 1) : new yV(iV, !1)
          }, dV.prototype.next = function() {
            return new dV(this.value + BigInt(1))
          }, yV.prototype.prev = function() {
            var VV = this.value;
            return this.sign ? new yV(wV(VV, 1), !0) : OV(VV, 1, this.sign)
          }, IV.prototype.prev = function() {
            var VV = this.value;
            return VV - 1 > -kV ? new IV(VV - 1) : new yV(iV, !0)
          }, dV.prototype.prev = function() {
            return new dV(this.value - BigInt(1))
          };
          for (var UV = [1]; 2 * UV[UV.length - 1] <= FV;) UV.push(2 * UV[UV.length - 1]);
          var JV = UV.length,
            EV = UV[JV - 1];

          function uV(VV) {
            return Math.abs(VV) <= FV
          }

          function rV(VV, FV, kV) {
            FV = bV(FV);
            for (var iV = VV.isNegative(), lV = FV.isNegative(), fV = iV ? VV.not() : VV, KV = lV ? FV.not() : FV, yV = 0, IV = 0, dV = null, XV = null, MV = []; !fV.isZero() || !KV.isZero();) yV = (dV = BV(fV, EV))[1].toJSNumber(), iV && (yV = EV - 1 - yV), IV = (XV = BV(KV, EV))[1].toJSNumber(), lV && (IV = EV - 1 - IV), fV = dV[0], KV = XV[0], MV.push(kV(yV, IV));
            for (var LV = 0 !== kV(iV ? 1 : 0, lV ? 1 : 0) ? GV(-1) : GV(0), jV = MV.length - 1; jV >= 0; jV -= 1) LV = LV.multiply(EV).add(GV(MV[jV]));
            return LV
          }
          yV.prototype.shiftLeft = function(VV) {
            var GV = bV(VV).toJSNumber();
            if (!uV(GV)) throw new Error(String(GV) + " is too large for shifting.");
            if (GV < 0) return this.shiftRight(-GV);
            var FV = this;
            if (FV.isZero()) return FV;
            for (; GV >= JV;) FV = FV.multiply(EV), GV -= JV - 1;
            return FV.multiply(UV[GV])
          }, dV.prototype.shiftLeft = IV.prototype.shiftLeft = yV.prototype.shiftLeft, yV.prototype.shiftRight = function(VV) {
            var GV, FV = bV(VV).toJSNumber();
            if (!uV(FV)) throw new Error(String(FV) + " is too large for shifting.");
            if (FV < 0) return this.shiftLeft(-FV);
            for (var kV = this; FV >= JV;) {
              if (kV.isZero() || kV.isNegative() && kV.isUnit()) return kV;
              kV = (GV = BV(kV, EV))[1].isNegative() ? GV[0].prev() : GV[0], FV -= JV - 1
            }
            return (GV = BV(kV, UV[FV]))[1].isNegative() ? GV[0].prev() : GV[0]
          }, dV.prototype.shiftRight = IV.prototype.shiftRight = yV.prototype.shiftRight, yV.prototype.not = function() {
            return this.RY().prev()
          }, dV.prototype.not = IV.prototype.not = yV.prototype.not, yV.prototype.and = function(VV) {
            return rV(this, VV, (function(VV, GV) {
              return VV & GV
            }))
          }, dV.prototype.and = IV.prototype.and = yV.prototype.and, yV.prototype.or = function(VV) {
            return rV(this, VV, (function(VV, GV) {
              return VV | GV
            }))
          }, dV.prototype.or = IV.prototype.or = yV.prototype.or, yV.prototype.xor = function(VV) {
            return rV(this, VV, (function(VV, GV) {
              return VV ^ GV
            }))
          }, dV.prototype.xor = IV.prototype.xor = yV.prototype.xor;
          var ZV = 1 << 30;

          function WV(VV) {
            var GV = VV.value,
              kV = "number" === typeof GV ? GV | ZV : "bigint" === typeof GV ? GV | BigInt(ZV) : GV[0] + GV[1] * FV | 1073758208;
            return kV & -kV
          }

          function vV(VV, FV) {
            if (FV.compareTo(VV) <= 0) {
              var kV = vV(VV, FV.square(FV)),
                iV = kV.p,
                lV = kV.e,
                fV = iV.multiply(FV);
              return fV.compareTo(VV) <= 0 ? {
                p: fV,
                e: 2 * lV + 1
              } : {
                p: iV,
                e: 2 * lV
              }
            }
            return {
              p: GV(1),
              e: 0
            }
          }

          function SV(VV, GV) {
            return VV = bV(VV), GV = bV(GV), VV.greater(GV) ? VV : GV
          }

          function PV(VV, GV) {
            return VV = bV(VV), GV = bV(GV), VV.lesser(GV) ? VV : GV
          }

          function HV(VV, GV) {
            if (VV = bV(VV).abs(), GV = bV(GV).abs(), VV.equals(GV)) return VV;
            if (VV.isZero()) return GV;
            if (GV.isZero()) return VV;
            for (var FV, kV, iV = KV[1]; VV.isEven() && GV.isEven();) FV = PV(WV(VV), WV(GV)), VV = VV.divide(FV), GV = GV.divide(FV), iV = iV.multiply(FV);
            for (; VV.isEven();) VV = VV.divide(WV(VV));
            do {
              for (; GV.isEven();) GV = GV.divide(WV(GV));
              VV.greater(GV) && (kV = GV, GV = VV, VV = kV), GV = GV.subtract(VV)
            } while (!GV.isZero());
            return iV.isUnit() ? VV : VV.multiply(iV)
          }
          yV.prototype.bitLength = function() {
            var VV = this;
            return VV.compareTo(GV(0)) < 0 && (VV = VV.RY().subtract(GV(1))), 0 === VV.compareTo(GV(0)) ? GV(0) : GV(vV(VV, GV(2)).e).add(GV(1))
          }, dV.prototype.bitLength = IV.prototype.bitLength = yV.prototype.bitLength;
          var nV = function(VV, GV, FV, kV) {
            FV = FV || lV, VV = String(VV), kV || (VV = VV.toLowerCase(), FV = FV.toLowerCase());
            var iV, fV = VV.length,
              KV = Math.abs(GV),
              yV = {};
            for (iV = 0; iV < FV.length; iV++) yV[FV[iV]] = iV;
            for (iV = 0; iV < fV; iV++)
              if ("-" !== (XV = VV[iV]) && XV in yV && yV[XV] >= KV) {
                if ("1" === XV && 1 === KV) continue;
                throw new Error(XV + " is not a valid digit in base " + GV + ".")
              } GV = bV(GV);
            var IV = [],
              dV = "-" === VV[0];
            for (iV = dV ? 1 : 0; iV < VV.length; iV++) {
              var XV;
              if ((XV = VV[iV]) in yV) IV.push(bV(yV[XV]));
              else {
                if ("<" !== XV) throw new Error(XV + " is not a valid character");
                var MV = iV;
                do {
                  iV++
                } while (">" !== VV[iV] && iV < VV.length);
                IV.push(bV(VV.slice(MV + 1, iV)))
              }
            }
            return xV(IV, GV, dV)
          };

          function xV(VV, GV, FV) {
            var kV, iV = KV[0],
              lV = KV[1];
            for (kV = VV.length - 1; kV >= 0; kV--) iV = iV.add(VV[kV].times(lV)), lV = lV.times(GV);
            return FV ? iV.RY() : iV
          }

          function sV(VV, FV) {
            if ((FV = GV(FV)).isZero()) {
              if (VV.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (FV.equals(-1)) {
              if (VV.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (VV.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-VV.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var kV = Array.apply(null, Array(VV.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return kV.unshift([1]), {
                value: [].concat.apply([], kV),
                isNegative: !1
              }
            }
            var iV = !1;
            if (VV.isNegative() && FV.isPositive() && (iV = !0, VV = VV.abs()), FV.isUnit()) return VV.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(VV.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: iV
            };
            for (var lV, fV = [], KV = VV; KV.isNegative() || KV.compareAbs(FV) >= 0;) {
              lV = KV.divmod(FV), KV = lV.quotient;
              var yV = lV.remainder;
              yV.isNegative() && (yV = FV.minus(yV).abs(), KV = KV.next()), fV.push(yV.toJSNumber())
            }
            return fV.push(KV.toJSNumber()), {
              value: fV.reverse(),
              isNegative: iV
            }
          }

          function NV(VV, GV, FV) {
            var kV = sV(VV, GV);
            return (kV.isNegative ? "-" : "") + kV.value.map((function(VV) {
              return function(VV, GV) {
                return VV < (GV = GV || lV).length ? GV[VV] : "<" + VV + ">"
              }(VV, FV)
            })).join("")
          }

          function zV(VV) {
            if (XV(+VV)) {
              var GV = +VV;
              if (GV === eV(GV)) return fV ? new dV(BigInt(GV)) : new IV(GV);
              throw new Error("Invalid integer: " + VV)
            }
            var FV = "-" === VV[0];
            FV && (VV = VV.slice(1));
            var kV = VV.split(/e/i);
            if (kV.length > 2) throw new Error("Invalid integer: " + kV.join("e"));
            if (2 === kV.length) {
              var iV = kV[1];
              if ("+" === iV[0] && (iV = iV.slice(1)), (iV = +iV) !== eV(iV) || !XV(iV)) throw new Error("Invalid integer: " + iV + " is not a valid exponent.");
              var lV = kV[0],
                KV = lV.indexOf(".");
              if (KV >= 0 && (iV -= lV.length - KV - 1, lV = lV.slice(0, KV) + lV.slice(KV + 1)), iV < 0) throw new Error("Cannot include negative exponent part for integers");
              VV = lV += new Array(iV + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(VV)) throw new Error("Invalid integer: " + VV);
            if (fV) return new dV(BigInt(FV ? "-" + VV : VV));
            for (var MV = [], LV = VV.length, RV = LV - 7; LV > 0;) MV.push(+VV.slice(RV, LV)), (RV -= 7) < 0 && (RV = 0), LV -= 7;
            return jV(MV), new yV(MV, FV)
          }

          function bV(VV) {
            return "number" === typeof VV ? function(VV) {
              if (fV) return new dV(BigInt(VV));
              if (XV(VV)) {
                if (VV !== eV(VV)) throw new Error(VV + " is not an integer.");
                return new IV(VV)
              }
              return zV(VV.toString())
            }(VV) : "string" === typeof VV ? zV(VV) : "bigint" === typeof VV ? new dV(VV) : VV
          }
          yV.prototype.toArray = function(VV) {
            return sV(this, VV)
          }, IV.prototype.toArray = function(VV) {
            return sV(this, VV)
          }, dV.prototype.toArray = function(VV) {
            return sV(this, VV)
          }, yV.prototype.toString = function(GV, FV) {
            if (GV === VV && (GV = 10), 10 !== GV || FV) return NV(this, GV, FV);
            for (var kV, iV = this.value, lV = iV.length, fV = String(iV[--lV]); --lV >= 0;) kV = String(iV[lV]), fV += "0000000".slice(kV.length) + kV;
            return (this.sign ? "-" : "") + fV
          }, IV.prototype.toString = function(GV, FV) {
            return GV === VV && (GV = 10), 10 != GV || FV ? NV(this, GV, FV) : String(this.value)
          }, dV.prototype.toString = IV.prototype.toString, dV.prototype.toJSON = yV.prototype.toJSON = IV.prototype.toJSON = function() {
            return this.toString()
          }, yV.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, yV.prototype.toJSNumber = yV.prototype.valueOf, IV.prototype.valueOf = function() {
            return this.value
          }, IV.prototype.toJSNumber = IV.prototype.valueOf, dV.prototype.valueOf = dV.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var hV = 0; hV < 1e3; hV++) KV[hV] = bV(hV), hV > 0 && (KV[-hV] = bV(-hV));
          return KV.one = KV[1], KV.zero = KV[0], KV.minusOne = KV[-1], KV.max = SV, KV.min = PV, KV.gcd = HV, KV.lcm = function(VV, GV) {
            return VV = bV(VV).abs(), GV = bV(GV).abs(), VV.divide(HV(VV, GV)).multiply(GV)
          }, KV.isInstance = function(VV) {
            return VV instanceof yV || VV instanceof IV || VV instanceof dV
          }, KV.randBetween = function(VV, GV, kV) {
            VV = bV(VV), GV = bV(GV);
            var iV = kV || Math.random,
              lV = PV(VV, GV),
              fV = SV(VV, GV).subtract(lV).add(1);
            if (fV.isSmall) return lV.add(Math.floor(iV() * fV));
            for (var yV = sV(fV, FV).value, IV = [], dV = !0, XV = 0; XV < yV.length; XV++) {
              var MV = dV ? yV[XV] + (XV + 1 < yV.length ? yV[XV + 1] / FV : 0) : FV,
                LV = eV(iV() * MV);
              IV.push(LV), LV < yV[XV] && (dV = !1)
            }
            return lV.add(KV.OX(IV, FV, !1))
          }, KV.OX = function(VV, GV, FV) {
            return xV(VV.map(bV), bV(GV || 10), FV)
          }, KV
        }();
        VV.hasOwnProperty("exports") && (VV.exports = GV)
      }(UF)), UF.exports),
      EF = lV(JF);

    function uF(VV, GV, FV) {
      let kV = 0;
      for (let iV = 0; iV < FV; iV++) {
        const FV = VV[GV + iV];
        if (void 0 === FV) break;
        kV += FV * 16 ** iV
      }
      return kV
    }

    function rF(VV) {
      const GV = [];
      for (let FV = 0; FV < VV.length; FV++) {
        let kV = Number(VV[FV]);
        for (let VV = 0; kV || VV < GV.length; VV++) kV += 10 * (GV[VV] || 0), GV[VV] = kV % 16, kV = (kV - GV[VV]) / 16
      }
      return GV
    }
    class ZF {
      static fromString(VV) {
        return new ZF(function(VV) {
          const GV = rF(VV),
            FV = Array(4);
          for (let kV = 0; kV < 4; kV++) FV[3 - kV] = uF(GV, 4 * kV, 4);
          return FV
        }(VV), VV)
      }
      static fromBit(VV) {
        const GV = Array(4),
          FV = Math.floor(VV / 16);
        for (let kV = 0; kV < 4; kV++) GV[3 - kV] = kV === FV ? 1 << VV - 16 * FV : 0;
        return new ZF(GV)
      }
      constructor(VV, GV) {
        this.parts = VV, this.str = GV
      }
      and(VV) {
        let {
          parts: GV
        } = VV;
        return new ZF(this.parts.map(((VV, FV) => VV & GV[FV])))
      }
      or(VV) {
        let {
          parts: GV
        } = VV;
        return new ZF(this.parts.map(((VV, FV) => VV | GV[FV])))
      }
      xor(VV) {
        let {
          parts: GV
        } = VV;
        return new ZF(this.parts.map(((VV, FV) => VV ^ GV[FV])))
      }
      not() {
        return new ZF(this.parts.map((VV => ~VV)))
      }
      equals(VV) {
        let {
          parts: GV
        } = VV;
        return this.parts.every(((VV, FV) => VV === GV[FV]))
      }
      toString() {
        if (null != this.str) return this.str;
        const VV = new Array(16);
        return this.parts.forEach(((GV, FV) => {
          const kV = rF(GV.toString());
          for (let iV = 0; iV < 4; iV++) VV[iV + 4 * FV] = kV[3 - iV] || 0
        })), this.str = EF.OX(VV, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const WF = function() {
      try {
        return BigInt, !0
      } catch (VV) {
        return !1
      }
    }();
    WF && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const vF = {},
      SF = WF ? function(VV) {
        return BigInt(VV)
      } : function(VV) {
        return VV instanceof ZF ? VV : ("number" === typeof VV && (VV = VV.toString()), null != vF[VV] || (vF[VV] = ZF.fromString(VV)), vF[VV])
      },
      PF = SF(0),
      HF = WF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF)
      } : function() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF).and(VV)
      },
      nF = WF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF)
      } : function() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF).or(VV)
      },
      xF = WF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF)
      } : function() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF).xor(VV)
      },
      sF = WF ? function(VV, GV) {
        return VV === GV
      } : function(VV, GV) {
        return null == VV || null == GV ? VV == GV : VV.equals(GV)
      };
    var NF, zF, bF, hF, QF = {
      combine: function() {
        let VV = arguments.length <= 0 ? void 0 : arguments[0];
        for (let GV = 1; GV < arguments.length; GV++) VV = nF(VV, GV < 0 || arguments.length <= GV ? void 0 : arguments[GV]);
        return VV
      },
      add: function(VV, GV) {
        return GV === PF ? VV : nF(VV, GV)
      },
      remove: function(VV, GV) {
        return GV === PF ? VV : xF(VV, HF(VV, GV))
      },
      filter: HF,
      invert: WF ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF).not()
      },
      has: function(VV, GV) {
        return sF(HF(VV, GV), GV)
      },
      hasAny: function(VV, GV) {
        return !sF(HF(VV, GV), PF)
      },
      equals: sF,
      deserialize: SF,
      getFlag: WF ? function(VV) {
        return BigInt(1) << BigInt(VV)
      } : function(VV) {
        return ZF.fromBit(VV)
      }
    };
    ! function(VV) {
      VV[VV.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", VV[VV.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", VV[VV.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", VV[VV.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", VV[VV.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", VV[VV.RATELIMITED = 4002] = "RATELIMITED", VV[VV.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", VV[VV.INVALID_VERSION = 4004] = "INVALID_VERSION", VV[VV.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(NF || (NF = {})),
    function(VV) {
      VV[VV.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", VV[VV.INVALID_COMMAND = 4002] = "INVALID_COMMAND", VV[VV.INVALID_GUILD = 4003] = "INVALID_GUILD", VV[VV.INVALID_EVENT = 4004] = "INVALID_EVENT", VV[VV.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", VV[VV.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", VV[VV.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", VV[VV.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", VV[VV.INVALID_TOKEN = 4009] = "INVALID_TOKEN", VV[VV.INVALID_USER = 4010] = "INVALID_USER"
    }(zF || (zF = {})),
    function(VV) {
      VV.LANDSCAPE = "landscape", VV.PORTRAIT = "portrait"
    }(bF || (bF = {})),
    function(VV) {
      VV.MOBILE = "mobile", VV.DESKTOP = "desktop"
    }(hF || (hF = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: QF.getFlag(0),
      KICK_MEMBERS: QF.getFlag(1),
      BAN_MEMBERS: QF.getFlag(2),
      ADMINISTRATOR: QF.getFlag(3),
      MANAGE_CHANNELS: QF.getFlag(4),
      MANAGE_GUILD: QF.getFlag(5),
      ADD_REACTIONS: QF.getFlag(6),
      VIEW_AUDIT_LOG: QF.getFlag(7),
      PRIORITY_SPEAKER: QF.getFlag(8),
      STREAM: QF.getFlag(9),
      VIEW_CHANNEL: QF.getFlag(10),
      SEND_MESSAGES: QF.getFlag(11),
      SEND_TTS_MESSAGES: QF.getFlag(12),
      MANAGE_MESSAGES: QF.getFlag(13),
      EMBED_LINKS: QF.getFlag(14),
      ATTACH_FILES: QF.getFlag(15),
      READ_MESSAGE_HISTORY: QF.getFlag(16),
      MENTION_EVERYONE: QF.getFlag(17),
      USE_EXTERNAL_EMOJIS: QF.getFlag(18),
      VIEW_GUILD_INSIGHTS: QF.getFlag(19),
      CONNECT: QF.getFlag(20),
      SPEAK: QF.getFlag(21),
      MUTE_MEMBERS: QF.getFlag(22),
      DEAFEN_MEMBERS: QF.getFlag(23),
      MOVE_MEMBERS: QF.getFlag(24),
      USE_VAD: QF.getFlag(25),
      CHANGE_NICKNAME: QF.getFlag(26),
      MANAGE_NICKNAMES: QF.getFlag(27),
      MANAGE_ROLES: QF.getFlag(28),
      MANAGE_WEBHOOKS: QF.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: QF.getFlag(30),
      USE_APPLICATION_COMMANDS: QF.getFlag(31),
      REQUEST_TO_SPEAK: QF.getFlag(32),
      MANAGE_EVENTS: QF.getFlag(33),
      MANAGE_THREADS: QF.getFlag(34),
      CREATE_PUBLIC_THREADS: QF.getFlag(35),
      CREATE_PRIVATE_THREADS: QF.getFlag(36),
      USE_EXTERNAL_STICKERS: QF.getFlag(37),
      SEND_MESSAGES_IN_THREADS: QF.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: QF.getFlag(39),
      MODERATE_MEMBERS: QF.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: QF.getFlag(41),
      USE_SOUNDBOARD: QF.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: QF.getFlag(43),
      CREATE_EVENTS: QF.getFlag(44),
      USE_EXTERNAL_SOUNDS: QF.getFlag(45),
      SEND_VOICE_MESSAGES: QF.getFlag(46),
      SEND_POLLS: QF.getFlag(49),
      USE_EXTERNAL_APPS: QF.getFlag(50)
    });

    function Vk(VV) {
      return pF((GV => {
        var FV;
        const [kV] = null !== (FV = Object.entries(VV).find((VV => {
          let [, FV] = VV;
          return FV === GV
        }))) && void 0 !== FV ? FV : [];
        return null != GV && void 0 === kV ? VV.UNHANDLED : GV
      }), NG().or(zG()))
    }

    function Gk(VV) {
      const GV = nG().transform((GV => {
        const FV = VV.safeParse(GV);
        return FV.success ? FV.data : VV._def.defaultValue()
      }));
      return GV.overlayType = VV, GV
    }
    const Fk = CF.object({
        image_url: CF.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      kk = CF.object({
        mediaUrl: CF.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      ik = CF.object({
        access_token: CF.union([CF.string(), CF.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      lk = CF.object({
        access_token: CF.string(),
        user: CF.object({
          username: CF.string(),
          discriminator: CF.string(),
          id: CF.string(),
          avatar: CF.union([CF.string(), CF.null()]).optional(),
          public_flags: CF.number(),
          global_name: CF.union([CF.string(), CF.null()]).optional()
        }),
        scopes: CF.array(Gk(CF.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(CF.literal(-1)).default(-1))),
        expires: CF.string(),
        application: CF.object({
          description: CF.string(),
          icon: CF.union([CF.string(), CF.null()]).optional(),
          id: CF.string(),
          rpc_origins: CF.array(CF.string()).optional(),
          name: CF.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      fk = CF.object({
        participants: CF.array(CF.object({
          id: CF.string(),
          username: CF.string(),
          global_name: CF.union([CF.string(), CF.null()]).optional(),
          discriminator: CF.string(),
          avatar: CF.union([CF.string(), CF.null()]).optional(),
          flags: CF.number(),
          bot: CF.boolean(),
          avatar_decoration_data: CF.union([CF.object({
            asset: CF.union([CF.string(), CF.null()]).optional(),
            skuId: CF.string().optional(),
            expiresAt: CF.number().optional()
          }), CF.null()]).optional(),
          premium_type: CF.union([CF.number(), CF.null()]).optional(),
          nickname: CF.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Kk = CF.object({
        command: CF.string(),
        options: CF.array(CF.object({
          name: CF.string(),
          value: CF.string()
        })).optional(),
        content: CF.string().max(2e3).optional(),
        require_launch_channel: CF.boolean().optional(),
        preview_image: CF.object({
          height: CF.number(),
          url: CF.string(),
          width: CF.number()
        }).optional(),
        components: CF.array(CF.object({
          type: CF.literal(1),
          components: CF.array(CF.object({
            type: CF.literal(2),
            style: CF.number().gte(1).lte(5),
            label: CF.string().max(80).optional(),
            custom_id: CF.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: CF.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      yk = CF.object({
        success: CF.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Ik = CF.object({
        custom_id: CF.string().max(64).optional(),
        message: CF.string().max(1e3),
        link_id: CF.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      dk = CF.object({
        success: CF.boolean(),
        didCopyLink: CF.boolean(),
        didSendMessage: CF.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Xk = CF.object({
        relationships: CF.array(CF.object({
          type: CF.number(),
          user: CF.object({
            id: CF.string(),
            username: CF.string(),
            global_name: CF.union([CF.string(), CF.null()]).optional(),
            discriminator: CF.string(),
            avatar: CF.union([CF.string(), CF.null()]).optional(),
            flags: CF.number(),
            bot: CF.boolean(),
            avatar_decoration_data: CF.union([CF.object({
              asset: CF.union([CF.string(), CF.null()]).optional(),
              skuId: CF.string().optional(),
              expiresAt: CF.number().optional()
            }), CF.null()]).optional(),
            premium_type: CF.union([CF.number(), CF.null()]).optional()
          }),
          presence: CF.object({
            status: CF.string(),
            activity: CF.union([CF.object({
              session_id: CF.string().optional(),
              type: CF.number().optional(),
              name: CF.string(),
              url: CF.union([CF.string(), CF.null()]).optional(),
              application_id: CF.string().optional(),
              status_display_type: CF.number().optional(),
              state: CF.string().optional(),
              state_url: CF.string().optional(),
              details: CF.string().optional(),
              details_url: CF.string().optional(),
              emoji: CF.union([CF.object({
                name: CF.string(),
                id: CF.union([CF.string(), CF.null()]).optional(),
                animated: CF.union([CF.boolean(), CF.null()]).optional()
              }), CF.null()]).optional(),
              assets: CF.object({
                large_image: CF.string().optional(),
                large_text: CF.string().optional(),
                large_url: CF.string().optional(),
                small_image: CF.string().optional(),
                small_text: CF.string().optional(),
                small_url: CF.string().optional()
              }).optional(),
              timestamps: CF.object({
                start: CF.number().optional(),
                end: CF.number().optional()
              }).optional(),
              party: CF.object({
                id: CF.string().optional(),
                size: CF.array(CF.number()).min(2).max(2).optional(),
                privacy: CF.number().optional()
              }).optional(),
              secrets: CF.object({
                match: CF.string().optional(),
                join: CF.string().optional()
              }).optional(),
              sync_id: CF.string().optional(),
              created_at: CF.number().optional(),
              instance: CF.boolean().optional(),
              flags: CF.number().optional(),
              metadata: CF.object({}).optional(),
              platform: CF.string().optional(),
              supported_platforms: CF.array(CF.string()).optional(),
              buttons: CF.array(CF.string()).optional(),
              hangStatus: CF.string().optional()
            }), CF.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Mk = CF.object({
        user_id: CF.string(),
        content: CF.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Lk = CF.object({
        id: CF.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      jk = CF.union([CF.object({
        id: CF.string(),
        username: CF.string(),
        global_name: CF.union([CF.string(), CF.null()]).optional(),
        discriminator: CF.string(),
        avatar: CF.union([CF.string(), CF.null()]).optional(),
        flags: CF.number(),
        bot: CF.boolean(),
        avatar_decoration_data: CF.union([CF.object({
          asset: CF.union([CF.string(), CF.null()]).optional(),
          skuId: CF.string().optional(),
          expiresAt: CF.number().optional()
        }), CF.null()]).optional(),
        premium_type: CF.union([CF.number(), CF.null()]).optional()
      }), CF.null()]),
      Rk = CF.object({
        quest_id: CF.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      ek = CF.object({
        quest_id: CF.string(),
        is_enrolled: CF.boolean(),
        enrolled_at: CF.union([CF.string(), CF.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      gk = CF.object({
        quest_id: CF.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Yk = CF.object({
        success: CF.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      wk = CF.object({
        quest_id: CF.string(),
        enrolled_at: CF.union([CF.string(), CF.null()]).optional(),
        completed_at: CF.union([CF.string(), CF.null()]).optional(),
        external_cta_url: CF.string()
      }).describe('Response for "GET_QUEST" Command'),
      Ok = CF.object({
        ticket: CF.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var tk;
    ! function(VV) {
      VV.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", VV.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", VV.AUTHENTICATE = "AUTHENTICATE", VV.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", VV.SHARE_INTERACTION = "SHARE_INTERACTION", VV.SHARE_LINK = "SHARE_LINK", VV.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", VV.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", VV.GET_USER = "GET_USER", VV.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", VV.QUEST_START_TIMER = "QUEST_START_TIMER", VV.GET_QUEST = "GET_QUEST", VV.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(tk || (tk = {}));
    const qk = CF.object({}).optional().nullable(),
      Ak = CF.void(),
      Tk = {
        [tk.INITIATE_IMAGE_UPLOAD]: {
          request: Ak,
          response: Fk
        },
        [tk.OPEN_SHARE_MOMENT_DIALOG]: {
          request: kk,
          response: qk
        },
        [tk.AUTHENTICATE]: {
          request: ik,
          response: lk
        },
        [tk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Ak,
          response: fk
        },
        [tk.SHARE_INTERACTION]: {
          request: Kk,
          response: yk
        },
        [tk.SHARE_LINK]: {
          request: Ik,
          response: dk
        },
        [tk.GET_RELATIONSHIPS]: {
          request: Ak,
          response: Xk
        },
        [tk.INVITE_USER_EMBEDDED]: {
          request: Mk,
          response: qk
        },
        [tk.GET_USER]: {
          request: Lk,
          response: jk
        },
        [tk.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Rk,
          response: ek
        },
        [tk.QUEST_START_TIMER]: {
          request: gk,
          response: Yk
        },
        [tk.GET_QUEST]: {
          request: Ak,
          response: wk
        },
        [tk.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Ak,
          response: Ok
        }
      },
      ck = "DISPATCH";
    var pk;
    ! function(VV) {
      VV.AUTHORIZE = "AUTHORIZE", VV.GET_GUILDS = "GET_GUILDS", VV.GET_GUILD = "GET_GUILD", VV.GET_CHANNEL = "GET_CHANNEL", VV.GET_CHANNELS = "GET_CHANNELS", VV.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", VV.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", VV.SUBSCRIBE = "SUBSCRIBE", VV.UNSUBSCRIBE = "UNSUBSCRIBE", VV.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", VV.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", VV.SET_ACTIVITY = "SET_ACTIVITY", VV.GET_SKUS = "GET_SKUS", VV.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", VV.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", VV.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", VV.START_PURCHASE = "START_PURCHASE", VV.SET_CONFIG = "SET_CONFIG", VV.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", VV.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", VV.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", VV.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", VV.CAPTURE_LOG = "CAPTURE_LOG", VV.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", VV.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", VV.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", VV.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", VV.AUTHENTICATE = "AUTHENTICATE", VV.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", VV.GET_QUEST = "GET_QUEST", VV.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", VV.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", VV.GET_USER = "GET_USER", VV.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", VV.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", VV.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", VV.QUEST_START_TIMER = "QUEST_START_TIMER", VV.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", VV.SHARE_INTERACTION = "SHARE_INTERACTION", VV.SHARE_LINK = "SHARE_LINK"
    }(pk || (pk = {}));
    const ak = IF({
        cmd: NG(),
        data: lF(),
        evt: kF(),
        nonce: NG()
      }).passthrough(),
      Bk = (Vk(Object.assign(Object.assign({}, lk.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Xk.shape.relationships.element),
      mk = IF({
        id: NG(),
        username: NG(),
        discriminator: NG(),
        global_name: NG().optional().nullable(),
        avatar: NG().optional().nullable(),
        avatar_decoration_data: IF({
          asset: NG(),
          sku_id: NG().optional()
        }).nullable(),
        bot: QG(),
        flags: zG().optional().nullable(),
        premium_type: zG().optional().nullable()
      }),
      Dk = IF({
        user: mk,
        nick: NG().optional().nullable(),
        roles: yF(NG()),
        joined_at: NG(),
        deaf: QG(),
        mute: QG()
      }),
      Ck = IF({
        user_id: NG(),
        nick: NG().optional().nullable(),
        guild_id: NG(),
        avatar: NG().optional().nullable(),
        avatar_decoration_data: IF({
          asset: NG(),
          sku_id: NG().optional().nullable()
        }).optional().nullable(),
        color_string: NG().optional().nullable()
      }),
      Uk = IF({
        id: NG(),
        name: NG().optional().nullable(),
        roles: yF(NG()).optional().nullable(),
        user: mk.optional().nullable(),
        require_colons: QG().optional().nullable(),
        managed: QG().optional().nullable(),
        animated: QG().optional().nullable(),
        available: QG().optional().nullable()
      }),
      Jk = IF({
        mute: QG(),
        deaf: QG(),
        self_mute: QG(),
        self_deaf: QG(),
        suppress: QG()
      }),
      Ek = IF({
        mute: QG(),
        nick: NG(),
        user: mk,
        voice_state: Jk,
        volume: zG()
      }),
      uk = Vk({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      rk = IF({
        name: NG(),
        type: zG(),
        url: NG().optional().nullable(),
        created_at: zG().optional().nullable(),
        timestamps: IF({
          start: zG(),
          end: zG()
        }).partial().optional().nullable(),
        application_id: NG().optional().nullable(),
        details: NG().optional().nullable(),
        details_url: NG().url().optional().nullable(),
        state: NG().optional().nullable(),
        state_url: NG().url().optional().nullable(),
        emoji: Uk.optional().nullable(),
        party: IF({
          id: NG().optional().nullable(),
          size: yF(zG()).optional().nullable()
        }).optional().nullable(),
        assets: IF({
          large_image: NG().nullable(),
          large_text: NG().nullable(),
          large_url: NG().url().optional().nullable(),
          small_image: NG().nullable(),
          small_text: NG().nullable(),
          small_url: NG().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: IF({
          join: NG(),
          match: NG()
        }).partial().optional().nullable(),
        instance: QG().optional().nullable(),
        flags: zG().optional().nullable()
      }),
      Zk = IF({
        id: NG(),
        type: Vk({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: NG(),
        deny: NG()
      }),
      Wk = {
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
      vk = IF({
        id: NG(),
        type: Vk(Wk),
        guild_id: NG().optional().nullable(),
        position: zG().optional().nullable(),
        permission_overwrites: yF(Zk).optional().nullable(),
        name: NG().optional().nullable(),
        topic: NG().optional().nullable(),
        nsfw: QG().optional().nullable(),
        last_message_id: NG().optional().nullable(),
        bitrate: zG().optional().nullable(),
        user_limit: zG().optional().nullable(),
        rate_limit_per_user: zG().optional().nullable(),
        recipients: yF(mk).optional().nullable(),
        icon: NG().optional().nullable(),
        owner_id: NG().optional().nullable(),
        application_id: NG().optional().nullable(),
        parent_id: NG().optional().nullable(),
        last_pin_timestamp: NG().optional().nullable()
      }),
      Sk = IF({
        user: mk,
        guild_id: NG(),
        status: uk,
        activities: yF(rk),
        client_status: IF({
          desktop: uk,
          mobile: uk,
          web: uk
        }).partial()
      }),
      Pk = IF({
        id: NG(),
        name: NG(),
        color: zG(),
        hoist: QG(),
        position: zG(),
        permissions: NG(),
        managed: QG(),
        mentionable: QG()
      }),
      Hk = (IF({
        id: NG(),
        name: NG(),
        owner_id: NG(),
        icon: NG().nullable(),
        icon_hash: NG().optional().nullable(),
        splash: NG().nullable(),
        discovery_splash: NG().nullable(),
        owner: QG().optional().nullable(),
        permissions: NG().optional().nullable(),
        region: NG(),
        afk_channel_id: NG().nullable(),
        afk_timeout: zG(),
        widget_enabled: QG().optional().nullable(),
        widget_channel_id: NG().optional().nullable(),
        verification_level: zG(),
        default_message_notifications: zG(),
        explicit_content_filter: zG(),
        roles: yF(Pk),
        emojis: yF(Uk),
        features: yF(NG()),
        mfa_level: zG(),
        application_id: NG().nullable(),
        system_channel_id: NG().nullable(),
        system_channel_flags: zG(),
        rules_channel_id: NG().nullable(),
        joined_at: NG().optional().nullable(),
        large: QG().optional().nullable(),
        unavailable: QG().optional().nullable(),
        member_count: zG().optional().nullable(),
        voice_states: yF(Jk).optional().nullable(),
        members: yF(Dk).optional().nullable(),
        channels: yF(vk).optional().nullable(),
        presences: yF(Sk).optional().nullable(),
        max_presences: zG().optional().nullable(),
        max_members: zG().optional().nullable(),
        vanity_url_code: NG().nullable(),
        description: NG().nullable(),
        banner: NG().nullable(),
        premium_tier: zG(),
        premium_subscription_count: zG().optional().nullable(),
        preferred_locale: NG(),
        public_updates_channel_id: NG().nullable(),
        max_video_channel_users: zG().optional().nullable(),
        approximate_member_count: zG().optional().nullable(),
        approximate_presence_count: zG().optional().nullable()
      }), IF({
        id: NG(),
        guild_id: NG(),
        type: zG(),
        name: NG()
      })),
      nk = IF({
        id: NG(),
        filename: NG(),
        size: zG(),
        url: NG(),
        proxy_url: NG(),
        height: zG().optional().nullable(),
        width: zG().optional().nullable()
      }),
      xk = IF({
        text: NG(),
        icon_url: NG().optional().nullable(),
        proxy_icon_url: NG().optional().nullable()
      }),
      sk = IF({
        url: NG().optional().nullable(),
        proxy_url: NG().optional().nullable(),
        height: zG().optional().nullable(),
        width: zG().optional().nullable()
      }),
      Nk = sk.omit({
        proxy_url: !0
      }),
      zk = IF({
        name: NG().optional().nullable(),
        url: NG().optional().nullable()
      }),
      bk = IF({
        name: NG().optional().nullable(),
        url: NG().optional().nullable(),
        icon_url: NG().optional().nullable(),
        proxy_icon_url: NG().optional().nullable()
      }),
      hk = IF({
        name: NG(),
        value: NG(),
        inline: QG()
      }),
      Qk = IF({
        title: NG().optional().nullable(),
        type: NG().optional().nullable(),
        description: NG().optional().nullable(),
        url: NG().optional().nullable(),
        timestamp: NG().optional().nullable(),
        color: zG().optional().nullable(),
        footer: xk.optional().nullable(),
        image: sk.optional().nullable(),
        thumbnail: sk.optional().nullable(),
        video: Nk.optional().nullable(),
        provider: zk.optional().nullable(),
        author: bk.optional().nullable(),
        fields: yF(hk).optional().nullable()
      }),
      Vi = IF({
        count: zG(),
        me: QG(),
        emoji: Uk
      }),
      Gi = IF({
        type: zG(),
        party_id: NG().optional().nullable()
      }),
      Fi = IF({
        id: NG(),
        cover_image: NG().optional().nullable(),
        description: NG(),
        icon: NG().optional().nullable(),
        name: NG()
      }),
      ki = IF({
        message_id: NG().optional().nullable(),
        channel_id: NG().optional().nullable(),
        guild_id: NG().optional().nullable()
      }),
      ii = IF({
        id: NG(),
        channel_id: NG(),
        guild_id: NG().optional().nullable(),
        author: mk.optional().nullable(),
        member: Dk.optional().nullable(),
        content: NG(),
        timestamp: NG(),
        edited_timestamp: NG().optional().nullable(),
        tts: QG(),
        mention_everyone: QG(),
        mentions: yF(mk),
        mention_roles: yF(NG()),
        mention_channels: yF(Hk),
        attachments: yF(nk),
        embeds: yF(Qk),
        reactions: yF(Vi).optional().nullable(),
        nonce: XF([NG(), zG()]).optional().nullable(),
        pinned: QG(),
        webhook_id: NG().optional().nullable(),
        type: zG(),
        activity: Gi.optional().nullable(),
        application: Fi.optional().nullable(),
        message_reference: ki.optional().nullable(),
        flags: zG().optional().nullable(),
        stickers: yF(lF()).optional().nullable(),
        referenced_message: lF().optional().nullable()
      }),
      li = IF({
        id: NG(),
        name: NG()
      }),
      fi = IF({
        type: Vk({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: zG(),
        name: NG()
      }),
      Ki = IF({
        type: Vk({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: QG(),
        threshold: zG(),
        shortcut: yF(fi),
        delay: zG()
      }),
      yi = IF({
        device_id: NG(),
        volume: zG(),
        available_devices: yF(li)
      }),
      Ii = (IF({
        type: Vk({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: NG(),
        vendor: IF({
          name: NG(),
          url: NG()
        }),
        model: IF({
          name: NG(),
          url: NG()
        }),
        related: yF(NG()),
        echo_cancellation: QG().optional().nullable(),
        noise_suppression: QG().optional().nullable(),
        automatic_gain_control: QG().optional().nullable(),
        hardware_mute: QG().optional().nullable()
      }), IF({
        id: NG(),
        name: NG(),
        type: Vk({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: IF({
          amount: zG(),
          currency: NG()
        }),
        application_id: NG(),
        flags: zG(),
        release_date: NG().nullable()
      })),
      di = IF({
        id: NG(),
        sku_id: NG(),
        application_id: NG(),
        user_id: NG(),
        gift_code_flags: zG(),
        type: Vk({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: NG().optional().nullable(),
        branches: yF(NG()).optional().nullable(),
        starts_at: NG().optional().nullable(),
        ends_at: NG().optional().nullable(),
        parent_id: NG().optional().nullable(),
        consumed: QG().optional().nullable(),
        deleted: QG().optional().nullable(),
        gift_code_batch_id: NG().optional().nullable()
      }),
      Xi = (Vk({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Vk({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Mi = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Li = (Vk(Mi), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      ji = (Vk(Li), "ERROR");
    var Ri;
    ! function(VV) {
      VV.READY = "READY", VV.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", VV.SPEAKING_START = "SPEAKING_START", VV.SPEAKING_STOP = "SPEAKING_STOP", VV.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", VV.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", VV.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", VV.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", VV.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", VV.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", VV.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", VV.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", VV.ACTIVITY_JOIN = "ACTIVITY_JOIN", VV.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Ri || (Ri = {}));
    const ei = ak.extend({
        evt: tF(Ri),
        nonce: NG().nullable(),
        cmd: oF(ck),
        data: IF({}).passthrough()
      }),
      gi = ak.extend({
        evt: oF(ji),
        data: IF({
          code: zG(),
          message: NG().optional()
        }).passthrough(),
        cmd: tF(pk),
        nonce: NG().nullable()
      }),
      Yi = ei.extend({
        evt: NG()
      }),
      wi = XF([ei, Yi, gi]);
    const oi = {
      [Ri.READY]: {
        payload: ei.extend({
          evt: oF(Ri.READY),
          data: IF({
            v: zG(),
            config: IF({
              cdn_host: NG().optional(),
              api_endpoint: NG(),
              environment: NG()
            }),
            user: IF({
              id: NG(),
              username: NG(),
              discriminator: NG(),
              avatar: NG().optional()
            }).optional()
          })
        })
      },
      [Ri.VOICE_STATE_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.VOICE_STATE_UPDATE),
          data: Ek
        }),
        subscribeArgs: IF({
          channel_id: NG()
        })
      },
      [Ri.SPEAKING_START]: {
        payload: ei.extend({
          evt: oF(Ri.SPEAKING_START),
          data: IF({
            lobby_id: NG().optional(),
            channel_id: NG().optional(),
            user_id: NG()
          })
        }),
        subscribeArgs: IF({
          lobby_id: NG().nullable().optional(),
          channel_id: NG().nullable().optional()
        })
      },
      [Ri.SPEAKING_STOP]: {
        payload: ei.extend({
          evt: oF(Ri.SPEAKING_STOP),
          data: IF({
            lobby_id: NG().optional(),
            channel_id: NG().optional(),
            user_id: NG()
          })
        }),
        subscribeArgs: IF({
          lobby_id: NG().nullable().optional(),
          channel_id: NG().nullable().optional()
        })
      },
      [Ri.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: IF({
            layout_mode: Vk(Li)
          })
        })
      },
      [Ri.ORIENTATION_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.ORIENTATION_UPDATE),
          data: IF({
            screen_orientation: Vk(Mi),
            orientation: tF(bF)
          })
        })
      },
      [Ri.CURRENT_USER_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.CURRENT_USER_UPDATE),
          data: mk
        })
      },
      [Ri.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.CURRENT_GUILD_MEMBER_UPDATE),
          data: Ck
        }),
        subscribeArgs: IF({
          guild_id: NG()
        })
      },
      [Ri.ENTITLEMENT_CREATE]: {
        payload: ei.extend({
          evt: oF(Ri.ENTITLEMENT_CREATE),
          data: IF({
            entitlement: di
          })
        })
      },
      [Ri.THERMAL_STATE_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.THERMAL_STATE_UPDATE),
          data: IF({
            thermal_state: Xi
          })
        })
      },
      [Ri.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: IF({
            participants: fk.shape.participants
          })
        })
      },
      [Ri.RELATIONSHIP_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.RELATIONSHIP_UPDATE),
          data: Bk
        })
      },
      [Ri.ACTIVITY_JOIN]: {
        payload: ei.extend({
          evt: oF(Ri.ACTIVITY_JOIN),
          data: IF({
            applicationId: NG(),
            secret: NG()
          })
        })
      },
      [Ri.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: ei.extend({
          evt: oF(Ri.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: IF({
            quest_id: NG(),
            is_enrolled: QG(),
            enrolled_at: NG().date()
          })
        })
      }
    };
    const Oi = IF({}).nullable(),
      ti = IF({
        code: NG()
      }),
      qi = IF({
        guilds: yF(IF({
          id: NG(),
          name: NG()
        }))
      }),
      Ai = IF({
        id: NG(),
        name: NG(),
        icon_url: NG().optional(),
        members: yF(Dk)
      }),
      Ti = IF({
        id: NG(),
        type: Vk(Wk),
        guild_id: NG().optional().nullable(),
        name: NG().optional().nullable(),
        topic: NG().optional().nullable(),
        bitrate: zG().optional().nullable(),
        user_limit: zG().optional().nullable(),
        position: zG().optional().nullable(),
        voice_states: yF(Ek),
        messages: yF(ii)
      }),
      ci = IF({
        channels: yF(vk)
      }),
      ai = (Ti.nullable(), Ti.nullable()),
      Bi = Ti.nullable(),
      mi = (IF({
        input: yi,
        output: yi,
        mode: Ki,
        automatic_gain_control: QG(),
        echo_cancellation: QG(),
        noise_suppression: QG(),
        qos: QG(),
        silence_warning: QG(),
        deaf: QG(),
        mute: QG()
      }), IF({
        evt: NG()
      })),
      Di = IF({
        shortcut: fi
      }),
      Ci = rk,
      Ui = IF({
        skus: yF(Ii)
      }),
      Ji = IF({
        entitlements: yF(di)
      }),
      Ei = yF(di).nullable(),
      ui = IF({
        use_interactive_pip: QG()
      }),
      ri = IF({
        locale: NG()
      }),
      Zi = IF({
        enabled: QG()
      }),
      Wi = IF({
        permissions: hG().or(NG())
      }),
      vi = Gk(IF({
        opened: QG().or(kF())
      }).default({
        opened: null
      })),
      Si = IF({
        iosKeyboardResizesView: TF(QG())
      }),
      Pi = ak.extend({
        cmd: tF(pk),
        evt: kF()
      });

    function Hi(VV) {
      let {
        cmd: GV,
        data: FV
      } = VV;
      switch (GV) {
        case pk.AUTHORIZE:
          return ti.parse(FV);
        case pk.CAPTURE_SHORTCUT:
          return Di.parse(FV);
        case pk.ENCOURAGE_HW_ACCELERATION:
          return Zi.parse(FV);
        case pk.GET_CHANNEL:
          return Ti.parse(FV);
        case pk.GET_CHANNELS:
          return ci.parse(FV);
        case pk.GET_CHANNEL_PERMISSIONS:
          return Wi.parse(FV);
        case pk.GET_GUILD:
          return Ai.parse(FV);
        case pk.GET_GUILDS:
          return qi.parse(FV);
        case pk.GET_PLATFORM_BEHAVIORS:
          return Si.parse(FV);
        case pk.GET_CHANNEL:
          return Ti.parse(FV);
        case pk.SELECT_TEXT_CHANNEL:
          return Bi.parse(FV);
        case pk.SELECT_VOICE_CHANNEL:
          return ai.parse(FV);
        case pk.SET_ACTIVITY:
          return Ci.parse(FV);
        case pk.GET_SKUS_EMBEDDED:
          return Ui.parse(FV);
        case pk.GET_ENTITLEMENTS_EMBEDDED:
          return Ji.parse(FV);
        case pk.SET_CONFIG:
          return ui.parse(FV);
        case pk.START_PURCHASE:
          return Ei.parse(FV);
        case pk.SUBSCRIBE:
        case pk.UNSUBSCRIBE:
          return mi.parse(FV);
        case pk.USER_SETTINGS_GET_LOCALE:
          return ri.parse(FV);
        case pk.OPEN_EXTERNAL_LINK:
          return vi.parse(FV);
        case pk.SET_ORIENTATION_LOCK_STATE:
        case pk.SET_CERTIFIED_DEVICES:
        case pk.SEND_ANALYTICS_EVENT:
        case pk.OPEN_INVITE_DIALOG:
        case pk.CAPTURE_LOG:
        case pk.GET_SKUS:
        case pk.GET_ENTITLEMENTS:
          return Oi.parse(FV);
        case pk.AUTHENTICATE:
        case pk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case pk.GET_QUEST:
        case pk.GET_QUEST_ENROLLMENT_STATUS:
        case pk.GET_RELATIONSHIPS:
        case pk.GET_USER:
        case pk.INITIATE_IMAGE_UPLOAD:
        case pk.INVITE_USER_EMBEDDED:
        case pk.OPEN_SHARE_MOMENT_DIALOG:
        case pk.QUEST_START_TIMER:
        case pk.REQUEST_PROXY_TICKET_REFRESH:
        case pk.SHARE_INTERACTION:
        case pk.SHARE_LINK:
          const {
            response: VV
          } = Tk[GV];
          return VV.parse(FV);
        default:
          ! function(VV, GV) {
            throw GV
          }(0, new Error(`Unrecognized command ${GV}`))
      }
    }
    IF({
      frame_id: NG(),
      platform: tF(hF).optional().nullable()
    }), IF({
      v: oF(1),
      encoding: oF("json").optional(),
      client_id: NG(),
      frame_id: NG()
    });
    const ni = IF({
        code: zG(),
        message: NG().optional()
      }),
      xi = IF({
        evt: NG().nullable(),
        nonce: NG().nullable(),
        data: lF().nullable(),
        cmd: NG()
      }).passthrough();

    function si(VV) {
      const GV = xi.parse(VV);
      return null != GV.evt ? GV.evt === ji ? gi.parse(GV) : function(VV) {
        const GV = VV.evt;
        if (!(GV in Ri)) throw new Error(`Unrecognized event type ${VV.evt}`);
        return oi[GV].payload.parse(VV)
      }(wi.parse(GV)) : function(VV) {
        return Object.assign(Object.assign({}, VV), {
          data: Hi(VV)
        })
      }(Pi.passthrough().parse(GV))
    }

    function Ni(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const iV = ak.extend({
        cmd: oF(GV),
        data: FV
      });
      return async FV => {
        const lV = await VV({
          cmd: GV,
          args: FV,
          transfer: kV(FV)
        });
        return iV.parse(lV).data
      }
    }

    function zi(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const FV = Tk[VV].response,
        kV = ak.extend({
          cmd: oF(VV),
          data: FV
        });
      return FV => async iV => {
        const lV = await FV({
          cmd: VV,
          args: iV,
          transfer: GV(iV)
        });
        return kV.parse(lV).data
      }
    }
    const bi = VV => Ni(VV, pk.AUTHORIZE, ti),
      Qi = VV => Ni(VV, pk.CAPTURE_LOG, Oi),
      Vl = VV => Ni(VV, pk.ENCOURAGE_HW_ACCELERATION, Zi),
      Gl = VV => Ni(VV, pk.GET_CHANNEL, Ti),
      Fl = VV => Ni(VV, pk.GET_ENTITLEMENTS_EMBEDDED, Ji),
      kl = VV => Ni(VV, pk.GET_SKUS_EMBEDDED, Ui),
      il = VV => Ni(VV, pk.GET_CHANNEL_PERMISSIONS, Wi),
      ll = VV => Ni(VV, pk.GET_PLATFORM_BEHAVIORS, Si),
      fl = VV => Ni(VV, pk.OPEN_EXTERNAL_LINK, vi),
      Kl = VV => Ni(VV, pk.OPEN_INVITE_DIALOG, Oi);
    rk.Rj({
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
      type: rk.shape.type.optional(),
      instance: rk.shape.instance.optional()
    }).nullable();
    const yl = VV => Ni(VV, pk.SET_ACTIVITY, Ci),
      Il = VV => Ni(VV, pk.SET_CONFIG, ui);
    const dl = VV => ({
        lock_state: VV.lock_state,
        picture_in_picture_lock_state: VV.picture_in_picture_lock_state
      }),
      Xl = VV => function(VV) {
        let {
          sendCommand: GV,
          cmd: FV,
          response: kV,
          fallbackTransform: iV,
          transferTransform: lV = () => {}
        } = VV;
        const fV = ak.extend({
          cmd: oF(FV),
          data: kV
        });
        return async VV => {
          try {
            const kV = await GV({
              cmd: FV,
              args: VV,
              transfer: lV(VV)
            });
            return fV.parse(kV).data
          } catch (kV) {
            if (kV.code === zF.INVALID_PAYLOAD) {
              const kV = iV(VV),
                KV = await GV({
                  cmd: FV,
                  args: kV,
                  transfer: lV(kV)
                });
              return fV.parse(KV).data
            }
            throw kV
          }
        }
      }({
        sendCommand: VV,
        cmd: pk.SET_ORIENTATION_LOCK_STATE,
        response: Oi,
        fallbackTransform: dl
      }),
      Ml = VV => Ni(VV, pk.START_PURCHASE, Ei),
      Ll = VV => Ni(VV, pk.USER_SETTINGS_GET_LOCALE, ri),
      jl = zi(tk.AUTHENTICATE),
      Rl = zi(tk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      el = zi(tk.GET_QUEST),
      gl = zi(tk.GET_QUEST_ENROLLMENT_STATUS),
      Yl = zi(tk.GET_RELATIONSHIPS),
      wl = zi(tk.GET_USER),
      ol = zi(tk.INITIATE_IMAGE_UPLOAD),
      Ol = zi(tk.INVITE_USER_EMBEDDED),
      tl = zi(tk.OPEN_SHARE_MOMENT_DIALOG),
      ql = zi(tk.QUEST_START_TIMER),
      Al = zi(tk.REQUEST_PROXY_TICKET_REFRESH),
      Tl = zi(tk.SHARE_INTERACTION),
      cl = zi(tk.SHARE_LINK);
    class pl extends Error {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(GV), this.code = VV, this.message = GV, this.name = "Discord SDK Error"
      }
    }
    const al = ["log", "warn", "debug", "info", "error"];
    var Bl = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let ml;
    const Dl = new Uint8Array(16);
    const Cl = [];
    for (let tf = 0; tf < 256; ++tf) Cl.push((tf + 256).toString(16).slice(1));

    function Ul(VV, GV, FV) {
      if (Bl.randomUUID && !GV && !VV) return Bl.randomUUID();
      const kV = (VV = VV || {}).random ?? VV.rng?.() ?? function() {
        if (!ml) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          ml = crypto.getRandomValues.bind(crypto)
        }
        return ml(Dl)
      }();
      if (kV.length < 16) throw new Error("Random bytes length must be >= 16");
      return kV[6] = 15 & kV[6] | 64, kV[8] = 63 & kV[8] | 128,
        function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (Cl[VV[GV + 0]] + Cl[VV[GV + 1]] + Cl[VV[GV + 2]] + Cl[VV[GV + 3]] + "-" + Cl[VV[GV + 4]] + Cl[VV[GV + 5]] + "-" + Cl[VV[GV + 6]] + Cl[VV[GV + 7]] + "-" + Cl[VV[GV + 8]] + Cl[VV[GV + 9]] + "-" + Cl[VV[GV + 10]] + Cl[VV[GV + 11]] + Cl[VV[GV + 12]] + Cl[VV[GV + 13]] + Cl[VV[GV + 14]] + Cl[VV[GV + 15]]).toLowerCase()
        }(kV)
    }
    var Jl;
    ! function(VV) {
      VV[VV.HANDSHAKE = 0] = "HANDSHAKE", VV[VV.FRAME = 1] = "FRAME", VV[VV.CLOSE = 2] = "CLOSE", VV[VV.HELLO = 3] = "HELLO"
    }(Jl || (Jl = {}));
    const El = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class ul {
      getTransfer(VV) {
        var GV;
        switch (VV.cmd) {
          case pk.SUBSCRIBE:
          case pk.UNSUBSCRIBE:
            return;
          default:
            return null !== (GV = VV.transfer) && void 0 !== GV ? GV : void 0
        }
      }
      constructor(VV, GV) {
        var FV;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new XV, this.pendingCommands = new Map, this.sendCommand = VV => {
            var GV;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const FV = Ul();
            null === (GV = this.source) || void 0 === GV || GV.postMessage([Jl.FRAME, Object.assign(Object.assign({}, VV), {
              nonce: FV
            })], this.sourceOrigin, this.getTransfer(VV));
            return new Promise(((VV, GV) => {
              this.pendingCommands.set(FV, {
                resolve: VV,
                reject: GV
              })
            }))
          }, this.commands = (FV = this.sendCommand, {
            authorize: bi(FV),
            captureLog: Qi(FV),
            encourageHardwareAcceleration: Vl(FV),
            getChannel: Gl(FV),
            getChannelPermissions: il(FV),
            getEntitlements: Fl(FV),
            getPlatformBehaviors: ll(FV),
            getSkus: kl(FV),
            openExternalLink: fl(FV),
            openInviteDialog: Kl(FV),
            setActivity: yl(FV),
            setConfig: Il(FV),
            setOrientationLockState: Xl(FV),
            startPurchase: Ml(FV),
            userSettingsGetLocale: Ll(FV),
            getInstanceConnectedParticipants: Rl(FV),
            authenticate: jl(FV),
            getActivityInstanceConnectedParticipants: Rl(FV),
            getQuest: el(FV),
            getQuestEnrollmentStatus: gl(FV),
            getRelationships: Yl(FV),
            getUser: wl(FV),
            initiateImageUpload: ol(FV),
            inviteUserEmbedded: Ol(FV),
            openShareMomentDialog: tl(FV),
            questStartTimer: ql(FV),
            requestProxyTicketRefresh: Al(FV),
            shareInteraction: Tl(FV),
            shareLink: cl(FV)
          }), this.handleMessage = VV => {
            if (!El.has(VV.origin)) return;
            const GV = VV.data;
            if (!Array.isArray(GV)) return;
            const [FV, kV] = GV;
            switch (FV) {
              case Jl.HELLO:
                return;
              case Jl.CLOSE:
                return this.handleClose(kV);
              case Jl.HANDSHAKE:
                return this.handleHandshake();
              case Jl.FRAME:
                return this.handleFrame(kV);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = VV, this.configuration = null !== GV && void 0 !== GV ? GV : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = hF.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const kV = new URLSearchParams(this._getSearch()),
          iV = kV.get("frame_id");
        if (!iV) throw new Error("frame_id query param is not defined");
        this.frameId = iV;
        const lV = kV.get("instance_id");
        if (!lV) throw new Error("instance_id query param is not defined");
        this.instanceId = lV;
        const fV = kV.get("platform");
        if (!fV) throw new Error("platform query param is not defined");
        if (fV !== hF.DESKTOP && fV !== hF.MOBILE) throw new Error(`Invalid query param "platform" of "${fV}". Valid values are "${hF.DESKTOP}" or "${hF.MOBILE}"`);
        this.platform = fV, this.customId = kV.get("custom_id"), this.referrerId = kV.get("referrer_id"), this.guildId = kV.get("guild_id"), this.channelId = kV.get("channel_id"), this.locationId = kV.get("location_id"), this.mobileAppVersion = kV.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var VV;
          return [null !== (VV = window.parent.opener) && void 0 !== VV ? VV : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(VV, GV) {
        var FV;
        window.removeEventListener("message", this.handleMessage);
        const kV = Ul();
        null === (FV = this.source) || void 0 === FV || FV.postMessage([Jl.CLOSE, {
          code: VV,
          message: GV,
          nonce: kV
        }], this.sourceOrigin)
      }
      async subscribe(VV, GV) {
        for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV];
        const [lV] = kV, fV = this.eventBus.listenerCount(VV), KV = this.eventBus.on(VV, GV);
        return Object.values(Ri).includes(VV) && VV !== Ri.READY && 0 === fV && await this.sendCommand({
          cmd: pk.SUBSCRIBE,
          args: lV,
          evt: VV
        }), KV
      }
      async unsubscribe(VV, GV) {
        for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV];
        const [lV] = kV;
        return VV !== Ri.READY && 1 === this.eventBus.listenerCount(VV) && await this.sendCommand({
          cmd: pk.UNSUBSCRIBE,
          evt: VV,
          args: lV
        }), this.eventBus.off(VV, GV)
      }
      async ready() {
        this.isReady || await new Promise((VV => {
          this.eventBus.once(Ri.READY, VV)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (VV) {
          return -1
        }
        return -1
      }
      handshake() {
        var VV;
        const GV = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          FV = this.parseMajorMobileVersion();
        (this.platform === hF.DESKTOP || FV >= 250) && (GV.sdk_version = this.sdkVersion), null === (VV = this.source) || void 0 === VV || VV.postMessage([Jl.HANDSHAKE, GV], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Ri.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const VV = (VV, GV) => {
          this.commands.captureLog({
            level: VV,
            message: GV
          })
        };
        al.forEach((GV => {
          ! function(VV, GV, FV) {
            const kV = VV[GV],
              iV = VV;
            kV && (VV[GV] = function() {
              const VV = [].slice.call(arguments),
                lV = "" + VV.join(" ");
              FV(GV, lV), kV.apply(iV, VV)
            })
          }(console, GV, VV)
        }))
      }
      handleClose(VV) {
        ni.parse(VV)
      }
      handleHandshake() {}
      handleFrame(VV) {
        var GV, FV;
        let kV;
        try {
          kV = si(VV)
        } catch (iV) {
          return console.error("Failed to parse", VV), void console.error(iV)
        }
        if ("DISPATCH" === kV.cmd) this.eventBus.emit(kV.evt, kV.data);
        else {
          if (kV.evt === ji) {
            if (null != kV.nonce) return null === (GV = this.pendingCommands.get(kV.nonce)) || void 0 === GV || GV.reject(kV.data), void this.pendingCommands.delete(kV.nonce);
            this.eventBus.emit("error", new pl(kV.data.code, kV.data.message))
          }
          if (null == kV.nonce) return void console.error("Missing nonce", VV);
          null === (FV = this.pendingCommands.get(kV.nonce)) || void 0 === FV || FV.resolve(kV), this.pendingCommands.delete(kV.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var rl, Zl = 1e9,
      Wl = !0,
      vl = "[DecimalError] ",
      Sl = vl + "Invalid argument: ",
      Pl = vl + "Exponent out of range: ",
      Hl = Math.floor,
      nl = Math.pow,
      xl = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      sl = 1e7,
      Nl = 9007199254740991,
      zl = Hl(1286742750677284.5),
      bl = {};

    function hl(VV, GV) {
      var FV, kV, iV, lV, fV, KV, yV, IV, dV = VV.constructor,
        XV = dV.precision;
      if (!VV.s || !GV.s) return GV.s || (GV = new dV(VV)), Wl ? If(GV, XV) : GV;
      if (yV = VV.d, IV = GV.d, fV = VV.e, iV = GV.e, yV = yV.slice(), lV = fV - iV) {
        for (lV < 0 ? (kV = yV, lV = -lV, KV = IV.length) : (kV = IV, iV = fV, KV = yV.length), lV > (KV = (fV = Math.ceil(XV / 7)) > KV ? fV + 1 : KV + 1) && (lV = KV, kV.length = 1), kV.reverse(); lV--;) kV.push(0);
        kV.reverse()
      }
      for ((KV = yV.length) - (lV = IV.length) < 0 && (lV = KV, kV = IV, IV = yV, yV = kV), FV = 0; lV;) FV = (yV[--lV] = yV[lV] + IV[lV] + FV) / sl | 0, yV[lV] %= sl;
      for (FV && (yV.unshift(FV), ++iV), KV = yV.length; 0 == yV[--KV];) yV.pop();
      return GV.d = yV, GV.e = iV, Wl ? If(GV, XV) : GV
    }

    function Ql(VV, GV, FV) {
      if (VV !== ~~VV || VV < GV || VV > FV) throw Error(Sl + VV)
    }

    function Vf(VV) {
      var GV, FV, kV, iV = VV.length - 1,
        lV = "",
        fV = VV[0];
      if (iV > 0) {
        for (lV += fV, GV = 1; GV < iV; GV++)(FV = 7 - (kV = VV[GV] + "").length) && (lV += ff(FV)), lV += kV;
        (FV = 7 - (kV = (fV = VV[GV]) + "").length) && (lV += ff(FV))
      } else if (0 === fV) return "0";
      for (; fV % 10 === 0;) fV /= 10;
      return lV + fV
    }
    bl.absoluteValue = bl.abs = function() {
      var VV = new this.constructor(this);
      return VV.s && (VV.s = 1), VV
    }, bl.comparedTo = bl.cmp = function(VV) {
      var GV, FV, kV, iV, lV = this;
      if (VV = new lV.constructor(VV), lV.s !== VV.s) return lV.s || -VV.s;
      if (lV.e !== VV.e) return lV.e > VV.e ^ lV.s < 0 ? 1 : -1;
      for (GV = 0, FV = (kV = lV.d.length) < (iV = VV.d.length) ? kV : iV; GV < FV; ++GV)
        if (lV.d[GV] !== VV.d[GV]) return lV.d[GV] > VV.d[GV] ^ lV.s < 0 ? 1 : -1;
      return kV === iV ? 0 : kV > iV ^ lV.s < 0 ? 1 : -1
    }, bl.decimalPlaces = bl.dp = function() {
      var VV = this,
        GV = VV.d.length - 1,
        FV = 7 * (GV - VV.e);
      if (GV = VV.d[GV])
        for (; GV % 10 == 0; GV /= 10) FV--;
      return FV < 0 ? 0 : FV
    }, bl.dividedBy = bl.div = function(VV) {
      return Gf(this, new this.constructor(VV))
    }, bl.dividedToIntegerBy = bl.idiv = function(VV) {
      var GV = this.constructor;
      return If(Gf(this, new GV(VV), 0, 1), GV.precision)
    }, bl.equals = bl.eq = function(VV) {
      return !this.cmp(VV)
    }, bl.exponent = function() {
      return kf(this)
    }, bl.greaterThan = bl.gt = function(VV) {
      return this.cmp(VV) > 0
    }, bl.greaterThanOrEqualTo = bl.gte = function(VV) {
      return this.cmp(VV) >= 0
    }, bl.isInteger = bl.isint = function() {
      return this.e > this.d.length - 2
    }, bl.isNegative = bl.isneg = function() {
      return this.s < 0
    }, bl.isPositive = bl.ispos = function() {
      return this.s > 0
    }, bl.isZero = function() {
      return 0 === this.s
    }, bl.lessThan = bl.lt = function(VV) {
      return this.cmp(VV) < 0
    }, bl.lessThanOrEqualTo = bl.lte = function(VV) {
      return this.cmp(VV) < 1
    }, bl.logarithm = bl.log = function(VV) {
      var GV, FV = this,
        kV = FV.constructor,
        iV = kV.precision,
        lV = iV + 5;
      if (void 0 === VV) VV = new kV(10);
      else if ((VV = new kV(VV)).s < 1 || VV.eq(rl)) throw Error(vl + "NaN");
      if (FV.s < 1) throw Error(vl + (FV.s ? "NaN" : "-Infinity"));
      return FV.eq(rl) ? new kV(0) : (Wl = !1, GV = Gf(Kf(FV, lV), Kf(VV, lV), lV), Wl = !0, If(GV, iV))
    }, bl.minus = bl.sub = function(VV) {
      var GV = this;
      return VV = new GV.constructor(VV), GV.s == VV.s ? df(GV, VV) : hl(GV, (VV.s = -VV.s, VV))
    }, bl.modulo = bl.mod = function(VV) {
      var GV, FV = this,
        kV = FV.constructor,
        iV = kV.precision;
      if (!(VV = new kV(VV)).s) throw Error(vl + "NaN");
      return FV.s ? (Wl = !1, GV = Gf(FV, VV, 0, 1).times(VV), Wl = !0, FV.minus(GV)) : If(new kV(FV), iV)
    }, bl.naturalExponential = bl.exp = function() {
      return Ff(this)
    }, bl.naturalLogarithm = bl.ln = function() {
      return Kf(this)
    }, bl.negated = bl.neg = function() {
      var VV = new this.constructor(this);
      return VV.s = -VV.s || 0, VV
    }, bl.plus = bl.add = function(VV) {
      var GV = this;
      return VV = new GV.constructor(VV), GV.s == VV.s ? hl(GV, VV) : df(GV, (VV.s = -VV.s, VV))
    }, bl.precision = bl.sd = function(VV) {
      var GV, FV, kV, iV = this;
      if (void 0 !== VV && VV !== !!VV && 1 !== VV && 0 !== VV) throw Error(Sl + VV);
      if (GV = kf(iV) + 1, FV = 7 * (kV = iV.d.length - 1) + 1, kV = iV.d[kV]) {
        for (; kV % 10 == 0; kV /= 10) FV--;
        for (kV = iV.d[0]; kV >= 10; kV /= 10) FV++
      }
      return VV && GV > FV ? GV : FV
    }, bl.squareRoot = bl.sqrt = function() {
      var VV, GV, FV, kV, iV, lV, fV, KV = this,
        yV = KV.constructor;
      if (KV.s < 1) {
        if (!KV.s) return new yV(0);
        throw Error(vl + "NaN")
      }
      for (VV = kf(KV), Wl = !1, 0 == (iV = Math.sqrt(+KV)) || iV == 1 / 0 ? (((GV = Vf(KV.d)).length + VV) % 2 == 0 && (GV += "0"), iV = Math.sqrt(GV), VV = Hl((VV + 1) / 2) - (VV < 0 || VV % 2), kV = new yV(GV = iV == 1 / 0 ? "5e" + VV : (GV = iV.toExponential()).slice(0, GV.indexOf("e") + 1) + VV)) : kV = new yV(iV.toString()), iV = fV = (FV = yV.precision) + 3;;)
        if (kV = (lV = kV).plus(Gf(KV, lV, fV + 2)).times(.5), Vf(lV.d).slice(0, fV) === (GV = Vf(kV.d)).slice(0, fV)) {
          if (GV = GV.slice(fV - 3, fV + 1), iV == fV && "4999" == GV) {
            if (If(lV, FV + 1, 0), lV.times(lV).eq(KV)) {
              kV = lV;
              break
            }
          } else if ("9999" != GV) break;
          fV += 4
        } return Wl = !0, If(kV, FV)
    }, bl.times = bl.mul = function(VV) {
      var GV, FV, kV, iV, lV, fV, KV, yV, IV, dV = this,
        XV = dV.constructor,
        MV = dV.d,
        LV = (VV = new XV(VV)).d;
      if (!dV.s || !VV.s) return new XV(0);
      for (VV.s *= dV.s, FV = dV.e + VV.e, (yV = MV.length) < (IV = LV.length) && (lV = MV, MV = LV, LV = lV, fV = yV, yV = IV, IV = fV), lV = [], kV = fV = yV + IV; kV--;) lV.push(0);
      for (kV = IV; --kV >= 0;) {
        for (GV = 0, iV = yV + kV; iV > kV;) KV = lV[iV] + LV[kV] * MV[iV - kV - 1] + GV, lV[iV--] = KV % sl | 0, GV = KV / sl | 0;
        lV[iV] = (lV[iV] + GV) % sl | 0
      }
      for (; !lV[--fV];) lV.pop();
      return GV ? ++FV : lV.shift(), VV.d = lV, VV.e = FV, Wl ? If(VV, XV.precision) : VV
    }, bl.toDecimalPlaces = bl.todp = function(VV, GV) {
      var FV = this,
        kV = FV.constructor;
      return FV = new kV(FV), void 0 === VV ? FV : (Ql(VV, 0, Zl), void 0 === GV ? GV = kV.rounding : Ql(GV, 0, 8), If(FV, VV + kf(FV) + 1, GV))
    }, bl.toExponential = function(VV, GV) {
      var FV, kV = this,
        iV = kV.constructor;
      return void 0 === VV ? FV = Xf(kV, !0) : (Ql(VV, 0, Zl), void 0 === GV ? GV = iV.rounding : Ql(GV, 0, 8), FV = Xf(kV = If(new iV(kV), VV + 1, GV), !0, VV + 1)), FV
    }, bl.toFixed = function(VV, GV) {
      var FV, kV, iV = this,
        lV = iV.constructor;
      return void 0 === VV ? Xf(iV) : (Ql(VV, 0, Zl), void 0 === GV ? GV = lV.rounding : Ql(GV, 0, 8), FV = Xf((kV = If(new lV(iV), VV + kf(iV) + 1, GV)).abs(), !1, VV + kf(kV) + 1), iV.isneg() && !iV.isZero() ? "-" + FV : FV)
    }, bl.toInteger = bl.toint = function() {
      var VV = this,
        GV = VV.constructor;
      return If(new GV(VV), kf(VV) + 1, GV.rounding)
    }, bl.toNumber = function() {
      return +this
    }, bl.toPower = bl.pow = function(VV) {
      var GV, FV, kV, iV, lV, fV, KV = this,
        yV = KV.constructor,
        IV = +(VV = new yV(VV));
      if (!VV.s) return new yV(rl);
      if (!(KV = new yV(KV)).s) {
        if (VV.s < 1) throw Error(vl + "Infinity");
        return KV
      }
      if (KV.eq(rl)) return KV;
      if (kV = yV.precision, VV.eq(rl)) return If(KV, kV);
      if (fV = (GV = VV.e) >= (FV = VV.d.length - 1), lV = KV.s, fV) {
        if ((FV = IV < 0 ? -IV : IV) <= Nl) {
          for (iV = new yV(rl), GV = Math.ceil(kV / 7 + 4), Wl = !1; FV % 2 && Mf((iV = iV.times(KV)).d, GV), 0 !== (FV = Hl(FV / 2));) Mf((KV = KV.times(KV)).d, GV);
          return Wl = !0, VV.s < 0 ? new yV(rl).div(iV) : If(iV, kV)
        }
      } else if (lV < 0) throw Error(vl + "NaN");
      return lV = lV < 0 && 1 & VV.d[Math.max(GV, FV)] ? -1 : 1, KV.s = 1, Wl = !1, iV = VV.times(Kf(KV, kV + 12)), Wl = !0, (iV = Ff(iV)).s = lV, iV
    }, bl.toPrecision = function(VV, GV) {
      var FV, kV, iV = this,
        lV = iV.constructor;
      return void 0 === VV ? kV = Xf(iV, (FV = kf(iV)) <= lV.toExpNeg || FV >= lV.toExpPos) : (Ql(VV, 1, Zl), void 0 === GV ? GV = lV.rounding : Ql(GV, 0, 8), kV = Xf(iV = If(new lV(iV), VV, GV), VV <= (FV = kf(iV)) || FV <= lV.toExpNeg, VV)), kV
    }, bl.toSignificantDigits = bl.tosd = function(VV, GV) {
      var FV = this.constructor;
      return void 0 === VV ? (VV = FV.precision, GV = FV.rounding) : (Ql(VV, 1, Zl), void 0 === GV ? GV = FV.rounding : Ql(GV, 0, 8)), If(new FV(this), VV, GV)
    }, bl.toString = bl.valueOf = bl.val = bl.toJSON = bl[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var VV = this,
        GV = kf(VV),
        FV = VV.constructor;
      return Xf(VV, GV <= FV.toExpNeg || GV >= FV.toExpPos)
    };
    var Gf = function() {
      function VV(VV, GV) {
        var FV, kV = 0,
          iV = VV.length;
        for (VV = VV.slice(); iV--;) FV = VV[iV] * GV + kV, VV[iV] = FV % sl | 0, kV = FV / sl | 0;
        return kV && VV.unshift(kV), VV
      }

      function GV(VV, GV, FV, kV) {
        var iV, lV;
        if (FV != kV) lV = FV > kV ? 1 : -1;
        else
          for (iV = lV = 0; iV < FV; iV++)
            if (VV[iV] != GV[iV]) {
              lV = VV[iV] > GV[iV] ? 1 : -1;
              break
            } return lV
      }

      function FV(VV, GV, FV) {
        for (var kV = 0; FV--;) VV[FV] -= kV, kV = VV[FV] < GV[FV] ? 1 : 0, VV[FV] = kV * sl + VV[FV] - GV[FV];
        for (; !VV[0] && VV.length > 1;) VV.shift()
      }
      return function(kV, iV, lV, fV) {
        var KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV = kV.constructor,
          cV = kV.s == iV.s ? 1 : -1,
          pV = kV.d,
          aV = iV.d;
        if (!kV.s) return new TV(kV);
        if (!iV.s) throw Error(vl + "Division by zero");
        for (yV = kV.e - iV.e, qV = aV.length, OV = pV.length, jV = (LV = new TV(cV)).d = [], IV = 0; aV[IV] == (pV[IV] || 0);) ++IV;
        if (aV[IV] > (pV[IV] || 0) && --yV, (YV = null == lV ? lV = TV.precision : fV ? lV + (kf(kV) - kf(iV)) + 1 : lV) < 0) return new TV(0);
        if (YV = YV / 7 + 2 | 0, IV = 0, 1 == qV)
          for (dV = 0, aV = aV[0], YV++;
            (IV < OV || dV) && YV--; IV++) wV = dV * sl + (pV[IV] || 0), jV[IV] = wV / aV | 0, dV = wV % aV | 0;
        else {
          for ((dV = sl / (aV[0] + 1) | 0) > 1 && (aV = VV(aV, dV), pV = VV(pV, dV), qV = aV.length, OV = pV.length), oV = qV, eV = (RV = pV.slice(0, qV)).length; eV < qV;) RV[eV++] = 0;
          (AV = aV.slice()).unshift(0), tV = aV[0], aV[1] >= sl / 2 && ++tV;
          do {
            dV = 0, (KV = GV(aV, RV, qV, eV)) < 0 ? (gV = RV[0], qV != eV && (gV = gV * sl + (RV[1] || 0)), (dV = gV / tV | 0) > 1 ? (dV >= sl && (dV = sl - 1), 1 == (KV = GV(XV = VV(aV, dV), RV, MV = XV.length, eV = RV.length)) && (dV--, FV(XV, qV < MV ? AV : aV, MV))) : (0 == dV && (KV = dV = 1), XV = aV.slice()), (MV = XV.length) < eV && XV.unshift(0), FV(RV, XV, eV), -1 == KV && (KV = GV(aV, RV, qV, eV = RV.length)) < 1 && (dV++, FV(RV, qV < eV ? AV : aV, eV)), eV = RV.length) : 0 === KV && (dV++, RV = [0]), jV[IV++] = dV, KV && RV[0] ? RV[eV++] = pV[oV] || 0 : (RV = [pV[oV]], eV = 1)
          } while ((oV++ < OV || void 0 !== RV[0]) && YV--)
        }
        return jV[0] || jV.shift(), LV.e = yV, If(LV, fV ? lV + kf(LV) + 1 : lV)
      }
    }();

    function Ff(VV, GV) {
      var FV, kV, iV, lV, fV, KV = 0,
        yV = 0,
        IV = VV.constructor,
        dV = IV.precision;
      if (kf(VV) > 16) throw Error(Pl + kf(VV));
      if (!VV.s) return new IV(rl);
      for (null == GV ? (Wl = !1, fV = dV) : fV = GV, lV = new IV(.03125); VV.abs().gte(.1);) VV = VV.times(lV), yV += 5;
      for (fV += Math.log(nl(2, yV)) / Math.LN10 * 2 + 5 | 0, FV = kV = iV = new IV(rl), IV.precision = fV;;) {
        if (kV = If(kV.times(VV), fV), FV = FV.times(++KV), Vf((lV = iV.plus(Gf(kV, FV, fV))).d).slice(0, fV) === Vf(iV.d).slice(0, fV)) {
          for (; yV--;) iV = If(iV.times(iV), fV);
          return IV.precision = dV, null == GV ? (Wl = !0, If(iV, dV)) : iV
        }
        iV = lV
      }
    }

    function kf(VV) {
      for (var GV = 7 * VV.e, FV = VV.d[0]; FV >= 10; FV /= 10) GV++;
      return GV
    }

    function lf(VV, GV, FV) {
      if (GV > VV.LN10.sd()) throw Wl = !0, FV && (VV.precision = FV), Error(vl + "LN10 precision limit exceeded");
      return If(new VV(VV.LN10), GV)
    }

    function ff(VV) {
      for (var GV = ""; VV--;) GV += "0";
      return GV
    }

    function Kf(VV, GV) {
      var FV, kV, iV, lV, fV, KV, yV, IV, dV, XV = 1,
        MV = VV,
        LV = MV.d,
        jV = MV.constructor,
        RV = jV.precision;
      if (MV.s < 1) throw Error(vl + (MV.s ? "NaN" : "-Infinity"));
      if (MV.eq(rl)) return new jV(0);
      if (null == GV ? (Wl = !1, IV = RV) : IV = GV, MV.eq(10)) return null == GV && (Wl = !0), lf(jV, IV);
      if (IV += 10, jV.precision = IV, kV = (FV = Vf(LV)).charAt(0), lV = kf(MV), !(Math.abs(lV) < 15e14)) return yV = lf(jV, IV + 2, RV).times(lV + ""), MV = Kf(new jV(kV + "." + FV.slice(1)), IV - 10).plus(yV), jV.precision = RV, null == GV ? (Wl = !0, If(MV, RV)) : MV;
      for (; kV < 7 && 1 != kV || 1 == kV && FV.charAt(1) > 3;) kV = (FV = Vf((MV = MV.times(VV)).d)).charAt(0), XV++;
      for (lV = kf(MV), kV > 1 ? (MV = new jV("0." + FV), lV++) : MV = new jV(kV + "." + FV.slice(1)), KV = fV = MV = Gf(MV.minus(rl), MV.plus(rl), IV), dV = If(MV.times(MV), IV), iV = 3;;) {
        if (fV = If(fV.times(dV), IV), Vf((yV = KV.plus(Gf(fV, new jV(iV), IV))).d).slice(0, IV) === Vf(KV.d).slice(0, IV)) return KV = KV.times(2), 0 !== lV && (KV = KV.plus(lf(jV, IV + 2, RV).times(lV + ""))), KV = Gf(KV, new jV(XV), IV), jV.precision = RV, null == GV ? (Wl = !0, If(KV, RV)) : KV;
        KV = yV, iV += 2
      }
    }

    function yf(VV, GV) {
      var FV, kV, iV;
      for ((FV = GV.indexOf(".")) > -1 && (GV = GV.replace(".", "")), (kV = GV.search(/e/i)) > 0 ? (FV < 0 && (FV = kV), FV += +GV.slice(kV + 1), GV = GV.substring(0, kV)) : FV < 0 && (FV = GV.length), kV = 0; 48 === GV.charCodeAt(kV);) ++kV;
      for (iV = GV.length; 48 === GV.charCodeAt(iV - 1);) --iV;
      if (GV = GV.slice(kV, iV)) {
        if (iV -= kV, FV = FV - kV - 1, VV.e = Hl(FV / 7), VV.d = [], kV = (FV + 1) % 7, FV < 0 && (kV += 7), kV < iV) {
          for (kV && VV.d.push(+GV.slice(0, kV)), iV -= 7; kV < iV;) VV.d.push(+GV.slice(kV, kV += 7));
          kV = 7 - (GV = GV.slice(kV)).length
        } else kV -= iV;
        for (; kV--;) GV += "0";
        if (VV.d.push(+GV), Wl && (VV.e > zl || VV.e < -zl)) throw Error(Pl + FV)
      } else VV.s = 0, VV.e = 0, VV.d = [0];
      return VV
    }

    function If(VV, GV, FV) {
      var kV, iV, lV, fV, KV, yV, IV, dV, XV = VV.d;
      for (fV = 1, lV = XV[0]; lV >= 10; lV /= 10) fV++;
      if ((kV = GV - fV) < 0) kV += 7, iV = GV, IV = XV[dV = 0];
      else {
        if ((dV = Math.ceil((kV + 1) / 7)) >= (lV = XV.length)) return VV;
        for (IV = lV = XV[dV], fV = 1; lV >= 10; lV /= 10) fV++;
        iV = (kV %= 7) - 7 + fV
      }
      if (void 0 !== FV && (KV = IV / (lV = nl(10, fV - iV - 1)) % 10 | 0, yV = GV < 0 || void 0 !== XV[dV + 1] || IV % lV, yV = FV < 4 ? (KV || yV) && (0 == FV || FV == (VV.s < 0 ? 3 : 2)) : KV > 5 || 5 == KV && (4 == FV || yV || 6 == FV && (kV > 0 ? iV > 0 ? IV / nl(10, fV - iV) : 0 : XV[dV - 1]) % 10 & 1 || FV == (VV.s < 0 ? 8 : 7))), GV < 1 || !XV[0]) return yV ? (lV = kf(VV), XV.length = 1, GV = GV - lV - 1, XV[0] = nl(10, (7 - GV % 7) % 7), VV.e = Hl(-GV / 7) || 0) : (XV.length = 1, XV[0] = VV.e = VV.s = 0), VV;
      if (0 == kV ? (XV.length = dV, lV = 1, dV--) : (XV.length = dV + 1, lV = nl(10, 7 - kV), XV[dV] = iV > 0 ? (IV / nl(10, fV - iV) % nl(10, iV) | 0) * lV : 0), yV)
        for (;;) {
          if (0 == dV) {
            (XV[0] += lV) == sl && (XV[0] = 1, ++VV.e);
            break
          }
          if (XV[dV] += lV, XV[dV] != sl) break;
          XV[dV--] = 0, lV = 1
        }
      for (kV = XV.length; 0 === XV[--kV];) XV.pop();
      if (Wl && (VV.e > zl || VV.e < -zl)) throw Error(Pl + kf(VV));
      return VV
    }

    function df(VV, GV) {
      var FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV = VV.constructor,
        LV = MV.precision;
      if (!VV.s || !GV.s) return GV.s ? GV.s = -GV.s : GV = new MV(VV), Wl ? If(GV, LV) : GV;
      if (yV = VV.d, XV = GV.d, kV = GV.e, IV = VV.e, yV = yV.slice(), fV = IV - kV) {
        for ((dV = fV < 0) ? (FV = yV, fV = -fV, KV = XV.length) : (FV = XV, kV = IV, KV = yV.length), fV > (iV = Math.max(Math.ceil(LV / 7), KV) + 2) && (fV = iV, FV.length = 1), FV.reverse(), iV = fV; iV--;) FV.push(0);
        FV.reverse()
      } else {
        for ((dV = (iV = yV.length) < (KV = XV.length)) && (KV = iV), iV = 0; iV < KV; iV++)
          if (yV[iV] != XV[iV]) {
            dV = yV[iV] < XV[iV];
            break
          } fV = 0
      }
      for (dV && (FV = yV, yV = XV, XV = FV, GV.s = -GV.s), KV = yV.length, iV = XV.length - KV; iV > 0; --iV) yV[KV++] = 0;
      for (iV = XV.length; iV > fV;) {
        if (yV[--iV] < XV[iV]) {
          for (lV = iV; lV && 0 === yV[--lV];) yV[lV] = sl - 1;
          --yV[lV], yV[iV] += sl
        }
        yV[iV] -= XV[iV]
      }
      for (; 0 === yV[--KV];) yV.pop();
      for (; 0 === yV[0]; yV.shift()) --kV;
      return yV[0] ? (GV.d = yV, GV.e = kV, Wl ? If(GV, LV) : GV) : new MV(0)
    }

    function Xf(VV, GV, FV) {
      var kV, iV = kf(VV),
        lV = Vf(VV.d),
        fV = lV.length;
      return GV ? (FV && (kV = FV - fV) > 0 ? lV = lV.charAt(0) + "." + lV.slice(1) + ff(kV) : fV > 1 && (lV = lV.charAt(0) + "." + lV.slice(1)), lV = lV + (iV < 0 ? "e" : "e+") + iV) : iV < 0 ? (lV = "0." + ff(-iV - 1) + lV, FV && (kV = FV - fV) > 0 && (lV += ff(kV))) : iV >= fV ? (lV += ff(iV + 1 - fV), FV && (kV = FV - iV - 1) > 0 && (lV = lV + "." + ff(kV))) : ((kV = iV + 1) < fV && (lV = lV.slice(0, kV) + "." + lV.slice(kV)), FV && (kV = FV - fV) > 0 && (iV + 1 === fV && (lV += "."), lV += ff(kV))), VV.s < 0 ? "-" + lV : lV
    }

    function Mf(VV, GV) {
      if (VV.length > GV) return VV.length = GV, !0
    }

    function Lf(VV) {
      if (!VV || "object" !== typeof VV) throw Error(vl + "Object expected");
      var GV, FV, kV, iV = ["precision", 1, Zl, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (GV = 0; GV < iV.length; GV += 3)
        if (void 0 !== (kV = VV[FV = iV[GV]])) {
          if (!(Hl(kV) === kV && kV >= iV[GV + 1] && kV <= iV[GV + 2])) throw Error(Sl + FV + ": " + kV);
          this[FV] = kV
        } if (void 0 !== (kV = VV[FV = "LN10"])) {
        if (kV != Math.LN10) throw Error(Sl + FV + ": " + kV);
        this[FV] = new this(kV)
      }
      return this
    }
    var jf = function VV(GV) {
      var FV, kV, iV;

      function lV(VV) {
        var GV = this;
        if (!(GV instanceof lV)) return new lV(VV);
        if (GV.constructor = lV, VV instanceof lV) return GV.s = VV.s, GV.e = VV.e, void(GV.d = (VV = VV.d) ? VV.slice() : VV);
        if ("number" === typeof VV) {
          if (0 * VV !== 0) throw Error(Sl + VV);
          if (VV > 0) GV.s = 1;
          else {
            if (!(VV < 0)) return GV.s = 0, GV.e = 0, void(GV.d = [0]);
            VV = -VV, GV.s = -1
          }
          return VV === ~~VV && VV < 1e7 ? (GV.e = 0, void(GV.d = [VV])) : yf(GV, VV.toString())
        }
        if ("string" !== typeof VV) throw Error(Sl + VV);
        if (45 === VV.charCodeAt(0) ? (VV = VV.slice(1), GV.s = -1) : GV.s = 1, !xl.test(VV)) throw Error(Sl + VV);
        yf(GV, VV)
      }
      if (lV.prototype = bl, lV.ROUND_UP = 0, lV.ROUND_DOWN = 1, lV.ROUND_CEIL = 2, lV.ROUND_FLOOR = 3, lV.ROUND_HALF_UP = 4, lV.ROUND_HALF_DOWN = 5, lV.ROUND_HALF_EVEN = 6, lV.ROUND_HALF_CEIL = 7, lV.ROUND_HALF_FLOOR = 8, lV.clone = VV, lV.config = lV.set = Lf, void 0 === GV && (GV = {}), GV)
        for (iV = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FV = 0; FV < iV.length;) GV.hasOwnProperty(kV = iV[FV++]) || (GV[kV] = this[kV]);
      return lV.config(GV), lV
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    rl = new jf(1);
    var Rf, ef = jf;
    ! function(VV) {
      VV.AED = "aed", VV.AFN = "afn", VV.ALL = "all", VV.AMD = "amd", VV.ANG = "ang", VV.AOA = "aoa", VV.ARS = "ars", VV.AUD = "aud", VV.AWG = "awg", VV.AZN = "azn", VV.BAM = "bam", VV.BBD = "bbd", VV.BDT = "bdt", VV.BGN = "bgn", VV.BHD = "bhd", VV.BIF = "bif", VV.BMD = "bmd", VV.BND = "bnd", VV.BOB = "bob", VV.BOV = "bov", VV.BRL = "brl", VV.BSD = "bsd", VV.BTN = "btn", VV.BWP = "bwp", VV.BYN = "byn", VV.BYR = "byr", VV.BZD = "bzd", VV.CAD = "cad", VV.CDF = "cdf", VV.CHE = "che", VV.CHF = "chf", VV.CHW = "chw", VV.CLF = "clf", VV.CLP = "clp", VV.CNY = "cny", VV.COP = "cop", VV.COU = "cou", VV.CRC = "crc", VV.CUC = "cuc", VV.CUP = "cup", VV.CVE = "cve", VV.CZK = "czk", VV.DJF = "djf", VV.DKK = "dkk", VV.DOP = "dop", VV.DZD = "dzd", VV.EGP = "egp", VV.ERN = "ern", VV.ETB = "etb", VV.EUR = "eur", VV.FJD = "fjd", VV.FKP = "fkp", VV.GBP = "gbp", VV.GEL = "gel", VV.GHS = "ghs", VV.GIP = "gip", VV.GMD = "gmd", VV.GNF = "gnf", VV.GTQ = "gtq", VV.GYD = "gyd", VV.HKD = "hkd", VV.HNL = "hnl", VV.HRK = "hrk", VV.HTG = "htg", VV.HUF = "huf", VV.IDR = "idr", VV.ILS = "ils", VV.INR = "inr", VV.IQD = "iqd", VV.IRR = "irr", VV.ISK = "isk", VV.JMD = "jmd", VV.JOD = "jod", VV.JPY = "jpy", VV.KES = "kes", VV.KGS = "kgs", VV.KHR = "khr", VV.KMF = "kmf", VV.KPW = "kpw", VV.KRW = "krw", VV.KWD = "kwd", VV.KYD = "kyd", VV.KZT = "kzt", VV.LAK = "lak", VV.LBP = "lbp", VV.LKR = "lkr", VV.LRD = "lrd", VV.LSL = "lsl", VV.LTL = "ltl", VV.LVL = "lvl", VV.LYD = "lyd", VV.MAD = "mad", VV.MDL = "mdl", VV.MGA = "mga", VV.MKD = "mkd", VV.MMK = "mmk", VV.MNT = "mnt", VV.MOP = "mop", VV.MRO = "mro", VV.MUR = "mur", VV.MVR = "mvr", VV.MWK = "mwk", VV.MXN = "mxn", VV.MXV = "mxv", VV.MYR = "myr", VV.MZN = "mzn", VV.NAD = "nad", VV.NGN = "ngn", VV.NIO = "nio", VV.NOK = "nok", VV.NPR = "npr", VV.NZD = "nzd", VV.OMR = "omr", VV.PAB = "pab", VV.PEN = "pen", VV.PGK = "pgk", VV.PHP = "php", VV.PKR = "pkr", VV.PLN = "pln", VV.PYG = "pyg", VV.QAR = "qar", VV.RON = "ron", VV.RSD = "rsd", VV.RUB = "rub", VV.RWF = "rwf", VV.SAR = "sar", VV.SBD = "sbd", VV.SCR = "scr", VV.SDG = "sdg", VV.SEK = "sek", VV.SGD = "sgd", VV.SHP = "shp", VV.SLL = "sll", VV.SOS = "sos", VV.SRD = "srd", VV.SSP = "ssp", VV.STD = "std", VV.SVC = "svc", VV.SYP = "syp", VV.SZL = "szl", VV.THB = "thb", VV.TJS = "tjs", VV.TMT = "tmt", VV.TND = "tnd", VV.TOP = "top", VV.TRY = "try", VV.TTD = "ttd", VV.TWD = "twd", VV.TZS = "tzs", VV.UAH = "uah", VV.UGX = "ugx", VV.USD = "usd", VV.USN = "usn", VV.USS = "uss", VV.UYI = "uyi", VV.UYU = "uyu", VV.UZS = "uzs", VV.VEF = "vef", VV.VND = "vnd", VV.VUV = "vuv", VV.WST = "wst", VV.XAF = "xaf", VV.XAG = "xag", VV.XAU = "xau", VV.XBA = "xba", VV.XBB = "xbb", VV.XBC = "xbc", VV.XBD = "xbd", VV.XCD = "xcd", VV.XDR = "xdr", VV.XFU = "xfu", VV.XOF = "xof", VV.XPD = "xpd", VV.XPF = "xpf", VV.XPT = "xpt", VV.XSU = "xsu", VV.XTS = "xts", VV.XUA = "xua", VV.YER = "yer", VV.ZAR = "zar", VV.ZMW = "zmw", VV.ZWL = "zwl"
    }(Rf || (Rf = {}));
    const gf = {
      [Rf.AED]: 2,
      [Rf.AFN]: 2,
      [Rf.ALL]: 2,
      [Rf.AMD]: 2,
      [Rf.ANG]: 2,
      [Rf.AOA]: 2,
      [Rf.ARS]: 2,
      [Rf.AUD]: 2,
      [Rf.AWG]: 2,
      [Rf.AZN]: 2,
      [Rf.BAM]: 2,
      [Rf.BBD]: 2,
      [Rf.BDT]: 2,
      [Rf.BGN]: 2,
      [Rf.BHD]: 3,
      [Rf.BIF]: 0,
      [Rf.BMD]: 2,
      [Rf.BND]: 2,
      [Rf.BOB]: 2,
      [Rf.BOV]: 2,
      [Rf.BRL]: 2,
      [Rf.BSD]: 2,
      [Rf.BTN]: 2,
      [Rf.BWP]: 2,
      [Rf.BYR]: 0,
      [Rf.BYN]: 2,
      [Rf.BZD]: 2,
      [Rf.CAD]: 2,
      [Rf.CDF]: 2,
      [Rf.CHE]: 2,
      [Rf.CHF]: 2,
      [Rf.CHW]: 2,
      [Rf.CLF]: 0,
      [Rf.CLP]: 0,
      [Rf.CNY]: 2,
      [Rf.COP]: 2,
      [Rf.COU]: 2,
      [Rf.CRC]: 2,
      [Rf.CUC]: 2,
      [Rf.CUP]: 2,
      [Rf.CVE]: 2,
      [Rf.CZK]: 2,
      [Rf.DJF]: 0,
      [Rf.DKK]: 2,
      [Rf.DOP]: 2,
      [Rf.DZD]: 2,
      [Rf.EGP]: 2,
      [Rf.ERN]: 2,
      [Rf.ETB]: 2,
      [Rf.EUR]: 2,
      [Rf.FJD]: 2,
      [Rf.FKP]: 2,
      [Rf.GBP]: 2,
      [Rf.GEL]: 2,
      [Rf.GHS]: 2,
      [Rf.GIP]: 2,
      [Rf.GMD]: 2,
      [Rf.GNF]: 0,
      [Rf.GTQ]: 2,
      [Rf.GYD]: 2,
      [Rf.HKD]: 2,
      [Rf.HNL]: 2,
      [Rf.HRK]: 2,
      [Rf.HTG]: 2,
      [Rf.HUF]: 2,
      [Rf.IDR]: 2,
      [Rf.ILS]: 2,
      [Rf.INR]: 2,
      [Rf.IQD]: 3,
      [Rf.IRR]: 2,
      [Rf.ISK]: 0,
      [Rf.JMD]: 2,
      [Rf.JOD]: 3,
      [Rf.JPY]: 0,
      [Rf.KES]: 2,
      [Rf.KGS]: 2,
      [Rf.KHR]: 2,
      [Rf.KMF]: 0,
      [Rf.KPW]: 2,
      [Rf.KRW]: 0,
      [Rf.KWD]: 3,
      [Rf.KYD]: 2,
      [Rf.KZT]: 2,
      [Rf.LAK]: 2,
      [Rf.LBP]: 2,
      [Rf.LKR]: 2,
      [Rf.LRD]: 2,
      [Rf.LSL]: 2,
      [Rf.LTL]: 2,
      [Rf.LVL]: 2,
      [Rf.LYD]: 3,
      [Rf.MAD]: 2,
      [Rf.MDL]: 2,
      [Rf.MGA]: 2,
      [Rf.MKD]: 2,
      [Rf.MMK]: 2,
      [Rf.MNT]: 2,
      [Rf.MOP]: 2,
      [Rf.MRO]: 2,
      [Rf.MUR]: 2,
      [Rf.MVR]: 2,
      [Rf.MWK]: 2,
      [Rf.MXN]: 2,
      [Rf.MXV]: 2,
      [Rf.MYR]: 2,
      [Rf.MZN]: 2,
      [Rf.NAD]: 2,
      [Rf.NGN]: 2,
      [Rf.NIO]: 2,
      [Rf.NOK]: 2,
      [Rf.NPR]: 2,
      [Rf.NZD]: 2,
      [Rf.OMR]: 3,
      [Rf.PAB]: 2,
      [Rf.PEN]: 2,
      [Rf.PGK]: 2,
      [Rf.PHP]: 2,
      [Rf.PKR]: 2,
      [Rf.PLN]: 2,
      [Rf.PYG]: 0,
      [Rf.QAR]: 2,
      [Rf.RON]: 2,
      [Rf.RSD]: 2,
      [Rf.RUB]: 2,
      [Rf.RWF]: 0,
      [Rf.SAR]: 2,
      [Rf.SBD]: 2,
      [Rf.SCR]: 2,
      [Rf.SDG]: 2,
      [Rf.SEK]: 2,
      [Rf.SGD]: 2,
      [Rf.SHP]: 2,
      [Rf.SLL]: 2,
      [Rf.SOS]: 2,
      [Rf.SRD]: 2,
      [Rf.SSP]: 2,
      [Rf.STD]: 2,
      [Rf.SVC]: 2,
      [Rf.SYP]: 2,
      [Rf.SZL]: 2,
      [Rf.THB]: 2,
      [Rf.TJS]: 2,
      [Rf.TMT]: 2,
      [Rf.TND]: 3,
      [Rf.TOP]: 2,
      [Rf.TRY]: 2,
      [Rf.TTD]: 2,
      [Rf.TWD]: 2,
      [Rf.TZS]: 2,
      [Rf.UAH]: 2,
      [Rf.UGX]: 0,
      [Rf.USD]: 2,
      [Rf.USN]: 2,
      [Rf.USS]: 2,
      [Rf.UYI]: 0,
      [Rf.UYU]: 2,
      [Rf.UZS]: 2,
      [Rf.VEF]: 2,
      [Rf.VND]: 0,
      [Rf.VUV]: 0,
      [Rf.WST]: 2,
      [Rf.XAF]: 0,
      [Rf.XAG]: 0,
      [Rf.XAU]: 0,
      [Rf.XBA]: 0,
      [Rf.XBB]: 0,
      [Rf.XBC]: 0,
      [Rf.XBD]: 0,
      [Rf.XCD]: 2,
      [Rf.XDR]: 0,
      [Rf.XFU]: 0,
      [Rf.XOF]: 0,
      [Rf.XPD]: 0,
      [Rf.XPF]: 0,
      [Rf.XPT]: 0,
      [Rf.XSU]: 0,
      [Rf.XTS]: 0,
      [Rf.XUA]: 0,
      [Rf.YER]: 2,
      [Rf.ZAR]: 2,
      [Rf.ZMW]: 2,
      [Rf.ZWL]: 2
    };
    var Yf, wf = {
        formatPrice: function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: FV,
            currency: kV
          } = VV;
          return Intl.NumberFormat(GV, {
            style: "currency",
            currency: kV
          }).format(function(VV, GV) {
            const FV = gf[GV];
            if (null == FV) return console.warn(`Unexpected currency ${GV}`), VV;
            return new ef(VV).dividedBy(10 ** FV).toNumber()
          }(FV, kV))
        }
      },
      of = {
        exports: {}
      };
    Yf || (Yf = 1, function(VV, GV) {
      var FV = "__lodash_hash_undefined__",
        kV = 9007199254740991,
        lV = "[object Arguments]",
        fV = "[object Array]",
        KV = "[object Boolean]",
        yV = "[object Date]",
        IV = "[object Error]",
        dV = "[object Function]",
        XV = "[object Map]",
        MV = "[object Number]",
        LV = "[object Object]",
        jV = "[object Promise]",
        RV = "[object RegExp]",
        eV = "[object Set]",
        gV = "[object String]",
        YV = "[object Symbol]",
        wV = "[object WeakMap]",
        oV = "[object ArrayBuffer]",
        OV = "[object DataView]",
        tV = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        qV = /^\w*$/,
        AV = /^\./,
        TV = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        cV = /\\(\\)?/g,
        pV = /^\[object .+?Constructor\]$/,
        aV = /^(?:0|[1-9]\d*)$/,
        BV = {};
      BV["[object Float32Array]"] = BV["[object Float64Array]"] = BV["[object Int8Array]"] = BV["[object Int16Array]"] = BV["[object Int32Array]"] = BV["[object Uint8Array]"] = BV["[object Uint8ClampedArray]"] = BV["[object Uint16Array]"] = BV["[object Uint32Array]"] = !0, BV[lV] = BV[fV] = BV[oV] = BV[KV] = BV[OV] = BV[yV] = BV[IV] = BV[dV] = BV[XV] = BV[MV] = BV[LV] = BV[RV] = BV[eV] = BV[gV] = BV[wV] = !1;
      var mV = "object" == typeof iV && iV && iV.Object === Object && iV,
        DV = "object" == typeof self && self && self.Object === Object && self,
        CV = mV || DV || Function("return this")(),
        UV = GV && !GV.nodeType && GV,
        JV = UV && VV && !VV.nodeType && VV,
        EV = JV && JV.exports === UV && mV.process,
        uV = function() {
          try {
            return EV && EV.binding("util")
          } catch (VV) {}
        }(),
        rV = uV && uV.isTypedArray;

      function ZV(VV, GV) {
        for (var FV = -1, kV = VV ? VV.length : 0; ++FV < kV && !1 !== GV(VV[FV], FV, VV););
        return VV
      }

      function WV(VV, GV) {
        for (var FV = -1, kV = VV ? VV.length : 0; ++FV < kV;)
          if (GV(VV[FV], FV, VV)) return !0;
        return !1
      }

      function vV(VV) {
        var GV = !1;
        if (null != VV && "function" != typeof VV.toString) try {
          GV = !!(VV + "")
        } catch (FV) {}
        return GV
      }

      function SV(VV) {
        var GV = -1,
          FV = Array(VV.size);
        return VV.forEach((function(VV, kV) {
          FV[++GV] = [kV, VV]
        })), FV
      }

      function PV(VV, GV) {
        return function(FV) {
          return VV(GV(FV))
        }
      }

      function HV(VV) {
        var GV = -1,
          FV = Array(VV.size);
        return VV.forEach((function(VV) {
          FV[++GV] = VV
        })), FV
      }
      var nV = Array.prototype,
        xV = Function.prototype,
        sV = Object.prototype,
        NV = CV["__core-js_shared__"],
        zV = function() {
          var VV = /[^.]+$/.exec(NV && NV.keys && NV.keys.IE_PROTO || "");
          return VV ? "Symbol(src)_1." + VV : ""
        }(),
        bV = xV.toString,
        hV = sV.hasOwnProperty,
        QV = sV.toString,
        VG = RegExp("^" + bV.call(hV).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        GG = CV.Symbol,
        FG = CV.Uint8Array,
        kG = PV(Object.getPrototypeOf, Object),
        iG = Object.create,
        lG = sV.propertyIsEnumerable,
        fG = nV.splice,
        KG = PV(Object.keys, Object),
        yG = vG(CV, "DataView"),
        IG = vG(CV, "Map"),
        dG = vG(CV, "Promise"),
        XG = vG(CV, "Set"),
        MG = vG(CV, "WeakMap"),
        LG = vG(Object, "create"),
        jG = zG(yG),
        RG = zG(IG),
        eG = zG(dG),
        gG = zG(XG),
        YG = zG(MG),
        wG = GG ? GG.prototype : void 0,
        oG = wG ? wG.valueOf : void 0,
        OG = wG ? wG.toString : void 0;

      function tG(VV) {
        var GV = -1,
          FV = VV ? VV.length : 0;
        for (this.clear(); ++GV < FV;) {
          var kV = VV[GV];
          this.set(kV[0], kV[1])
        }
      }

      function qG(VV) {
        var GV = -1,
          FV = VV ? VV.length : 0;
        for (this.clear(); ++GV < FV;) {
          var kV = VV[GV];
          this.set(kV[0], kV[1])
        }
      }

      function AG(VV) {
        var GV = -1,
          FV = VV ? VV.length : 0;
        for (this.clear(); ++GV < FV;) {
          var kV = VV[GV];
          this.set(kV[0], kV[1])
        }
      }

      function TG(VV) {
        var GV = -1,
          FV = VV ? VV.length : 0;
        for (this.__data__ = new AG; ++GV < FV;) this.add(VV[GV])
      }

      function cG(VV) {
        this.__data__ = new qG(VV)
      }

      function pG(VV, GV) {
        var FV = VF(VV) || QG(VV) ? function(VV, GV) {
            for (var FV = -1, kV = Array(VV); ++FV < VV;) kV[FV] = GV(FV);
            return kV
          }(VV.length, String) : [],
          kV = FV.length,
          iV = !!kV;
        for (var lV in VV) !hV.call(VV, lV) || iV && ("length" == lV || PG(lV, kV)) || FV.push(lV);
        return FV
      }

      function aG(VV, GV) {
        for (var FV = VV.length; FV--;)
          if (hG(VV[FV][0], GV)) return FV;
        return -1
      }
      tG.prototype.clear = function() {
        this.__data__ = LG ? LG(null) : {}
      }, tG.prototype.delete = function(VV) {
        return this.has(VV) && delete this.__data__[VV]
      }, tG.prototype.get = function(VV) {
        var GV = this.__data__;
        if (LG) {
          var kV = GV[VV];
          return kV === FV ? void 0 : kV
        }
        return hV.call(GV, VV) ? GV[VV] : void 0
      }, tG.prototype.has = function(VV) {
        var GV = this.__data__;
        return LG ? void 0 !== GV[VV] : hV.call(GV, VV)
      }, tG.prototype.set = function(VV, GV) {
        return this.__data__[VV] = LG && void 0 === GV ? FV : GV, this
      }, qG.prototype.clear = function() {
        this.__data__ = []
      }, qG.prototype.delete = function(VV) {
        var GV = this.__data__,
          FV = aG(GV, VV);
        return !(FV < 0) && (FV == GV.length - 1 ? GV.pop() : fG.call(GV, FV, 1), !0)
      }, qG.prototype.get = function(VV) {
        var GV = this.__data__,
          FV = aG(GV, VV);
        return FV < 0 ? void 0 : GV[FV][1]
      }, qG.prototype.has = function(VV) {
        return aG(this.__data__, VV) > -1
      }, qG.prototype.set = function(VV, GV) {
        var FV = this.__data__,
          kV = aG(FV, VV);
        return kV < 0 ? FV.push([VV, GV]) : FV[kV][1] = GV, this
      }, AG.prototype.clear = function() {
        this.__data__ = {
          hash: new tG,
          map: new(IG || qG),
          string: new tG
        }
      }, AG.prototype.delete = function(VV) {
        return WG(this, VV).delete(VV)
      }, AG.prototype.get = function(VV) {
        return WG(this, VV).get(VV)
      }, AG.prototype.has = function(VV) {
        return WG(this, VV).has(VV)
      }, AG.prototype.set = function(VV, GV) {
        return WG(this, VV).set(VV, GV), this
      }, TG.prototype.add = TG.prototype.push = function(VV) {
        return this.__data__.set(VV, FV), this
      }, TG.prototype.has = function(VV) {
        return this.__data__.has(VV)
      }, cG.prototype.clear = function() {
        this.__data__ = new qG
      }, cG.prototype.delete = function(VV) {
        return this.__data__.delete(VV)
      }, cG.prototype.get = function(VV) {
        return this.__data__.get(VV)
      }, cG.prototype.has = function(VV) {
        return this.__data__.has(VV)
      }, cG.prototype.set = function(VV, GV) {
        var FV = this.__data__;
        if (FV instanceof qG) {
          var kV = FV.__data__;
          if (!IG || kV.length < 199) return kV.push([VV, GV]), this;
          FV = this.__data__ = new AG(kV)
        }
        return FV.set(VV, GV), this
      };
      var BG = function(VV, GV, FV) {
        for (var kV = -1, iV = Object(VV), lV = FV(VV), fV = lV.length; fV--;) {
          var KV = lV[++kV];
          if (!1 === GV(iV[KV], KV, iV)) break
        }
        return VV
      };

      function mG(VV, GV) {
        return VV && BG(VV, GV, IF)
      }

      function DG(VV, GV) {
        for (var FV = 0, kV = (GV = HG(GV, VV) ? [GV] : rG(GV)).length; null != VV && FV < kV;) VV = VV[NG(GV[FV++])];
        return FV && FV == kV ? VV : void 0
      }

      function CG(VV, GV) {
        return null != VV && GV in Object(VV)
      }

      function UG(VV, GV, FV, kV, iV) {
        return VV === GV || (null == VV || null == GV || !iF(VV) && !lF(GV) ? VV !== VV && GV !== GV : function(VV, GV, FV, kV, iV, dV) {
          var jV = VF(VV),
            wV = VF(GV),
            tV = fV,
            qV = fV;
          jV || (tV = (tV = SG(VV)) == lV ? LV : tV), wV || (qV = (qV = SG(GV)) == lV ? LV : qV);
          var AV = tV == LV && !vV(VV),
            TV = qV == LV && !vV(GV),
            cV = tV == qV;
          if (cV && !AV) return dV || (dV = new cG), jV || yF(VV) ? ZG(VV, GV, FV, kV, iV, dV) : function(VV, GV, FV, kV, iV, lV, fV) {
            switch (FV) {
              case OV:
                if (VV.byteLength != GV.byteLength || VV.byteOffset != GV.byteOffset) return !1;
                VV = VV.buffer, GV = GV.buffer;
              case oV:
                return !(VV.byteLength != GV.byteLength || !kV(new FG(VV), new FG(GV)));
              case KV:
              case yV:
              case MV:
                return hG(+VV, +GV);
              case IV:
                return VV.name == GV.name && VV.message == GV.message;
              case RV:
              case gV:
                return VV == GV + "";
              case XV:
                var dV = SV;
              case eV:
                var LV = 2 & lV;
                if (dV || (dV = HV), VV.size != GV.size && !LV) return !1;
                var jV = fV.get(VV);
                if (jV) return jV == GV;
                lV |= 1, fV.set(VV, GV);
                var wV = ZG(dV(VV), dV(GV), kV, iV, lV, fV);
                return fV.delete(VV), wV;
              case YV:
                if (oG) return oG.call(VV) == oG.call(GV)
            }
            return !1
          }(VV, GV, tV, FV, kV, iV, dV);
          if (!(2 & iV)) {
            var pV = AV && hV.call(VV, "__wrapped__"),
              aV = TV && hV.call(GV, "__wrapped__");
            if (pV || aV) {
              var BV = pV ? VV.value() : VV,
                mV = aV ? GV.value() : GV;
              return dV || (dV = new cG), FV(BV, mV, kV, iV, dV)
            }
          }
          return !!cV && (dV || (dV = new cG), function(VV, GV, FV, kV, iV, lV) {
            var fV = 2 & iV,
              KV = IF(VV),
              yV = KV.length,
              IV = IF(GV),
              dV = IV.length;
            if (yV != dV && !fV) return !1;
            for (var XV = yV; XV--;) {
              var MV = KV[XV];
              if (!(fV ? MV in GV : hV.call(GV, MV))) return !1
            }
            var LV = lV.get(VV);
            if (LV && lV.get(GV)) return LV == GV;
            var jV = !0;
            lV.set(VV, GV), lV.set(GV, VV);
            for (var RV = fV; ++XV < yV;) {
              var eV = VV[MV = KV[XV]],
                gV = GV[MV];
              if (kV) var YV = fV ? kV(gV, eV, MV, GV, VV, lV) : kV(eV, gV, MV, VV, GV, lV);
              if (!(void 0 === YV ? eV === gV || FV(eV, gV, kV, iV, lV) : YV)) {
                jV = !1;
                break
              }
              RV || (RV = "constructor" == MV)
            }
            if (jV && !RV) {
              var wV = VV.constructor,
                oV = GV.constructor;
              wV == oV || !("constructor" in VV) || !("constructor" in GV) || "function" == typeof wV && wV instanceof wV && "function" == typeof oV && oV instanceof oV || (jV = !1)
            }
            return lV.delete(VV), lV.delete(GV), jV
          }(VV, GV, FV, kV, iV, dV))
        }(VV, GV, UG, FV, kV, iV))
      }

      function JG(VV) {
        return !(!iF(VV) || (GV = VV, zV && zV in GV)) && (FF(VV) || vV(VV) ? VG : pV).test(zG(VV));
        var GV
      }

      function EG(VV) {
        return "function" == typeof VV ? VV : null == VV ? dF : "object" == typeof VV ? VF(VV) ? (GV = VV[0], FV = VV[1], HG(GV) && nG(FV) ? xG(NG(GV), FV) : function(VV) {
          var kV = function(VV, GV, FV) {
            var kV = null == VV ? void 0 : DG(VV, GV);
            return void 0 === kV ? FV : kV
          }(VV, GV);
          return void 0 === kV && kV === FV ? function(VV, GV) {
            return null != VV && function(VV, GV, FV) {
              GV = HG(GV, VV) ? [GV] : rG(GV);
              for (var kV, iV = -1, lV = GV.length; ++iV < lV;) {
                var fV = NG(GV[iV]);
                if (!(kV = null != VV && FV(VV, fV))) break;
                VV = VV[fV]
              }
              return kV || !!(lV = VV ? VV.length : 0) && kF(lV) && PG(fV, lV) && (VF(VV) || QG(VV))
            }(VV, GV, CG)
          }(VV, GV) : UG(FV, kV, void 0, 3)
        }) : function(VV) {
          var GV = function(VV) {
            for (var GV = IF(VV), FV = GV.length; FV--;) {
              var kV = GV[FV],
                iV = VV[kV];
              GV[FV] = [kV, iV, nG(iV)]
            }
            return GV
          }(VV);
          return 1 == GV.length && GV[0][2] ? xG(GV[0][0], GV[0][1]) : function(FV) {
            return FV === VV || function(VV, GV, FV, kV) {
              var iV = FV.length,
                lV = iV;
              if (null == VV) return !lV;
              for (VV = Object(VV); iV--;) {
                var fV = FV[iV];
                if (fV[2] ? fV[1] !== VV[fV[0]] : !(fV[0] in VV)) return !1
              }
              for (; ++iV < lV;) {
                var KV = (fV = FV[iV])[0],
                  yV = VV[KV],
                  IV = fV[1];
                if (fV[2]) {
                  if (void 0 === yV && !(KV in VV)) return !1
                } else if (!UG(IV, yV, kV, 3, new cG)) return !1
              }
              return !0
            }(FV, 0, GV)
          }
        }(VV) : function(VV) {
          return HG(VV) ? (GV = NG(VV), function(VV) {
            return null == VV ? void 0 : VV[GV]
          }) : function(VV) {
            return function(GV) {
              return DG(GV, VV)
            }
          }(VV);
          var GV
        }(VV);
        var GV, FV
      }

      function uG(VV) {
        if (! function(VV) {
            var GV = VV && VV.constructor,
              FV = "function" == typeof GV && GV.prototype || sV;
            return VV === FV
          }(VV)) return KG(VV);
        var GV = [];
        for (var FV in Object(VV)) hV.call(VV, FV) && "constructor" != FV && GV.push(FV);
        return GV
      }

      function rG(VV) {
        return VF(VV) ? VV : sG(VV)
      }

      function ZG(VV, GV, FV, kV, iV, lV) {
        var fV = 2 & iV,
          KV = VV.length,
          yV = GV.length;
        if (KV != yV && !(fV && yV > KV)) return !1;
        var IV = lV.get(VV);
        if (IV && lV.get(GV)) return IV == GV;
        var dV = -1,
          XV = !0,
          MV = 1 & iV ? new TG : void 0;
        for (lV.set(VV, GV), lV.set(GV, VV); ++dV < KV;) {
          var LV = VV[dV],
            jV = GV[dV];
          if (kV) var RV = fV ? kV(jV, LV, dV, GV, VV, lV) : kV(LV, jV, dV, VV, GV, lV);
          if (void 0 !== RV) {
            if (RV) continue;
            XV = !1;
            break
          }
          if (MV) {
            if (!WV(GV, (function(VV, GV) {
                if (!MV.has(GV) && (LV === VV || FV(LV, VV, kV, iV, lV))) return MV.add(GV)
              }))) {
              XV = !1;
              break
            }
          } else if (LV !== jV && !FV(LV, jV, kV, iV, lV)) {
            XV = !1;
            break
          }
        }
        return lV.delete(VV), lV.delete(GV), XV
      }

      function WG(VV, GV) {
        var FV = VV.__data__;
        return function(VV) {
          var GV = typeof VV;
          return "string" == GV || "number" == GV || "symbol" == GV || "boolean" == GV ? "__proto__" !== VV : null === VV
        }(GV) ? FV["string" == typeof GV ? "string" : "hash"] : FV.map
      }

      function vG(VV, GV) {
        var FV = function(VV, GV) {
          return null == VV ? void 0 : VV[GV]
        }(VV, GV);
        return JG(FV) ? FV : void 0
      }
      var SG = function(VV) {
        return QV.call(VV)
      };

      function PG(VV, GV) {
        return !!(GV = null == GV ? kV : GV) && ("number" == typeof VV || aV.test(VV)) && VV > -1 && VV % 1 == 0 && VV < GV
      }

      function HG(VV, GV) {
        if (VF(VV)) return !1;
        var FV = typeof VV;
        return !("number" != FV && "symbol" != FV && "boolean" != FV && null != VV && !fF(VV)) || qV.test(VV) || !tV.test(VV) || null != GV && VV in Object(GV)
      }

      function nG(VV) {
        return VV === VV && !iF(VV)
      }

      function xG(VV, GV) {
        return function(FV) {
          return null != FV && FV[VV] === GV && (void 0 !== GV || VV in Object(FV))
        }
      }(yG && SG(new yG(new ArrayBuffer(1))) != OV || IG && SG(new IG) != XV || dG && SG(dG.resolve()) != jV || XG && SG(new XG) != eV || MG && SG(new MG) != wV) && (SG = function(VV) {
        var GV = QV.call(VV),
          FV = GV == LV ? VV.constructor : void 0,
          kV = FV ? zG(FV) : void 0;
        if (kV) switch (kV) {
          case jG:
            return OV;
          case RG:
            return XV;
          case eG:
            return jV;
          case gG:
            return eV;
          case YG:
            return wV
        }
        return GV
      });
      var sG = bG((function(VV) {
        var GV;
        VV = null == (GV = VV) ? "" : function(VV) {
          if ("string" == typeof VV) return VV;
          if (fF(VV)) return OG ? OG.call(VV) : "";
          var GV = VV + "";
          return "0" == GV && 1 / VV == -1 / 0 ? "-0" : GV
        }(GV);
        var FV = [];
        return AV.test(VV) && FV.push(""), VV.replace(TV, (function(VV, GV, kV, iV) {
          FV.push(kV ? iV.replace(cV, "$1") : GV || VV)
        })), FV
      }));

      function NG(VV) {
        if ("string" == typeof VV || fF(VV)) return VV;
        var GV = VV + "";
        return "0" == GV && 1 / VV == -1 / 0 ? "-0" : GV
      }

      function zG(VV) {
        if (null != VV) {
          try {
            return bV.call(VV)
          } catch (GV) {}
          try {
            return VV + ""
          } catch (GV) {}
        }
        return ""
      }

      function bG(VV, GV) {
        if ("function" != typeof VV || GV && "function" != typeof GV) throw new TypeError("Expected a function");
        var FV = function() {
          var kV = arguments,
            iV = GV ? GV.apply(this, kV) : kV[0],
            lV = FV.cache;
          if (lV.has(iV)) return lV.get(iV);
          var fV = VV.apply(this, kV);
          return FV.cache = lV.set(iV, fV), fV
        };
        return FV.cache = new(bG.Cache || AG), FV
      }

      function hG(VV, GV) {
        return VV === GV || VV !== VV && GV !== GV
      }

      function QG(VV) {
        return function(VV) {
          return lF(VV) && GF(VV)
        }(VV) && hV.call(VV, "callee") && (!lG.call(VV, "callee") || QV.call(VV) == lV)
      }
      bG.Cache = AG;
      var VF = Array.isArray;

      function GF(VV) {
        return null != VV && kF(VV.length) && !FF(VV)
      }

      function FF(VV) {
        var GV = iF(VV) ? QV.call(VV) : "";
        return GV == dV || "[object GeneratorFunction]" == GV
      }

      function kF(VV) {
        return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= kV
      }

      function iF(VV) {
        var GV = typeof VV;
        return !!VV && ("object" == GV || "function" == GV)
      }

      function lF(VV) {
        return !!VV && "object" == typeof VV
      }

      function fF(VV) {
        return "symbol" == typeof VV || lF(VV) && QV.call(VV) == YV
      }
      var KF, yF = rV ? (KF = rV, function(VV) {
        return KF(VV)
      }) : function(VV) {
        return lF(VV) && kF(VV.length) && !!BV[QV.call(VV)]
      };

      function IF(VV) {
        return GF(VV) ? pG(VV) : uG(VV)
      }

      function dF(VV) {
        return VV
      }
      VV.exports = function(VV, GV, FV) {
        var kV, iV = VF(VV) || yF(VV);
        if (GV = EG(GV), null == FV)
          if (iV || iF(VV)) {
            var lV = VV.constructor;
            FV = iV ? VF(VV) ? new lV : [] : FF(lV) && iF(kV = kG(VV)) ? iG(kV) : {}
          } else FV = {};
        return (iV ? ZV : mG)(VV, (function(VV, kV, iV) {
          return GV(FV, VV, kV, iV)
        })), FV
      }
    }(of, of.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      k: Of
    } = kV
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);