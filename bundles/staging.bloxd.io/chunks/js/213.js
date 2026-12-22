export const id = 213;
export const ids = [213];
export const modules = {
  10498: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Ec,
      h: () => kQ,
      i: () => gx,
      k: () => fG
    });
    var Qk = {};
    Gk.r(Qk), Gk.d(Qk, {
      c: () => KQ,
      i: () => BQ,
      g: () => tQ,
      j: () => TQ,
      k: () => IQ,
      m: () => jh,
      p: () => DQ,
      n: () => aQ,
      t: () => eh,
      v: () => ch,
      z: () => nh,
      D: () => vQ,
      H: () => SQ,
      L: () => Hh,
      P: () => Zh,
      T: () => Mh,
      Z: () => uQ,
      V: () => YQ,
      $: () => dh,
      bb: () => Jh
    });
    var hk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function ck(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }
    var xk, Hk = {
      exports: {}
    };
    var Jk, dk, Zk = (xk || (xk = 1, function(kk) {
        var mk = Object.prototype.hasOwnProperty,
          Gk = "~";

        function Qk() {}

        function hk(kk, mk, Gk) {
          this.wj = kk, this.context = mk, this.once = Gk || !1
        }

        function ck(kk, mk, Qk, ck, xk) {
          if ("function" !== typeof Qk) throw new TypeError("The listener must be a function");
          var Hk = new hk(Qk, ck || kk, xk),
            Jk = Gk ? Gk + mk : mk;
          return kk._events[Jk] ? kk._events[Jk].wj ? kk._events[Jk] = [kk._events[Jk], Hk] : kk._events[Jk].push(Hk) : (kk._events[Jk] = Hk, kk._eventsCount++), kk
        }

        function xk(kk, mk) {
          0 === --kk._eventsCount ? kk._events = new Qk : delete kk._events[mk]
        }

        function Hk() {
          this._events = new Qk, this._eventsCount = 0
        }
        Object.create && (Qk.prototype = Object.create(null), (new Qk).__proto__ || (Gk = !1)), Hk.prototype.eventNames = function() {
          var kk, Qk, hk = [];
          if (0 === this._eventsCount) return hk;
          for (Qk in kk = this._events) mk.call(kk, Qk) && hk.push(Gk ? Qk.slice(1) : Qk);
          return Object.getOwnPropertySymbols ? hk.concat(Object.getOwnPropertySymbols(kk)) : hk
        }, Hk.prototype.listeners = function(kk) {
          var mk = Gk ? Gk + kk : kk,
            Qk = this._events[mk];
          if (!Qk) return [];
          if (Qk.wj) return [Qk.wj];
          for (var hk = 0, ck = Qk.length, xk = new Array(ck); hk < ck; hk++) xk[hk] = Qk[hk].wj;
          return xk
        }, Hk.prototype.listenerCount = function(kk) {
          var mk = Gk ? Gk + kk : kk,
            Qk = this._events[mk];
          return Qk ? Qk.wj ? 1 : Qk.length : 0
        }, Hk.prototype.emit = function(kk, mk, Qk, hk, ck, xk) {
          var Hk = Gk ? Gk + kk : kk;
          if (!this._events[Hk]) return !1;
          var Jk, dk, Zk = this._events[Hk],
            jk = arguments.length;
          if (Zk.wj) {
            switch (Zk.once && this.removeListener(kk, Zk.wj, void 0, !0), jk) {
              case 1:
                return Zk.wj.call(Zk.context), !0;
              case 2:
                return Zk.wj.call(Zk.context, mk), !0;
              case 3:
                return Zk.wj.call(Zk.context, mk, Qk), !0;
              case 4:
                return Zk.wj.call(Zk.context, mk, Qk, hk), !0;
              case 5:
                return Zk.wj.call(Zk.context, mk, Qk, hk, ck), !0;
              case 6:
                return Zk.wj.call(Zk.context, mk, Qk, hk, ck, xk), !0
            }
            for (dk = 1, Jk = new Array(jk - 1); dk < jk; dk++) Jk[dk - 1] = arguments[dk];
            Zk.wj.apply(Zk.context, Jk)
          } else {
            var Mk, nk = Zk.length;
            for (dk = 0; dk < nk; dk++) switch (Zk[dk].once && this.removeListener(kk, Zk[dk].wj, void 0, !0), jk) {
              case 1:
                Zk[dk].wj.call(Zk[dk].context);
                break;
              case 2:
                Zk[dk].wj.call(Zk[dk].context, mk);
                break;
              case 3:
                Zk[dk].wj.call(Zk[dk].context, mk, Qk);
                break;
              case 4:
                Zk[dk].wj.call(Zk[dk].context, mk, Qk, hk);
                break;
              default:
                if (!Jk)
                  for (Mk = 1, Jk = new Array(jk - 1); Mk < jk; Mk++) Jk[Mk - 1] = arguments[Mk];
                Zk[dk].wj.apply(Zk[dk].context, Jk)
            }
          }
          return !0
        }, Hk.prototype.on = function(kk, mk, Gk) {
          return ck(this, kk, mk, Gk, !1)
        }, Hk.prototype.once = function(kk, mk, Gk) {
          return ck(this, kk, mk, Gk, !0)
        }, Hk.prototype.removeListener = function(kk, mk, Qk, hk) {
          var ck = Gk ? Gk + kk : kk;
          if (!this._events[ck]) return this;
          if (!mk) return xk(this, ck), this;
          var Hk = this._events[ck];
          if (Hk.wj) Hk.wj !== mk || hk && !Hk.once || Qk && Hk.context !== Qk || xk(this, ck);
          else {
            for (var Jk = 0, dk = [], Zk = Hk.length; Jk < Zk; Jk++)(Hk[Jk].wj !== mk || hk && !Hk[Jk].once || Qk && Hk[Jk].context !== Qk) && dk.push(Hk[Jk]);
            dk.length ? this._events[ck] = 1 === dk.length ? dk[0] : dk : xk(this, ck)
          }
          return this
        }, Hk.prototype.PM = function(kk) {
          var mk;
          return kk ? (mk = Gk ? Gk + kk : kk, this._events[mk] && xk(this, mk)) : (this._events = new Qk, this._eventsCount = 0), this
        }, Hk.prototype.off = Hk.prototype.removeListener, Hk.prototype.addListener = Hk.prototype.on, Hk.prefixed = Gk, Hk.EventEmitter = Hk, kk.exports = Hk
      }(Hk)), Hk.exports),
      jk = ck(Zk);
    ! function(kk) {
      kk.assertEqual = kk => kk, kk.assertIs = function(kk) {}, kk.assertNever = function(kk) {
        throw new Error
      }, kk.arrayToEnum = kk => {
        const mk = {};
        for (const Gk of kk) mk[Gk] = Gk;
        return mk
      }, kk.getValidEnumValues = mk => {
        const Gk = kk.objectKeys(mk).filter((kk => "number" !== typeof mk[mk[kk]])),
          Qk = {};
        for (const kk of Gk) Qk[kk] = mk[kk];
        return kk.objectValues(Qk)
      }, kk.objectValues = mk => kk.objectKeys(mk).map((function(kk) {
        return mk[kk]
      })), kk.objectKeys = "function" === typeof Object.keys ? kk => Object.keys(kk) : kk => {
        const mk = [];
        for (const Gk in kk) Object.prototype.hasOwnProperty.call(kk, Gk) && mk.push(Gk);
        return mk
      }, kk.find = (kk, mk) => {
        for (const Gk of kk)
          if (mk(Gk)) return Gk
      }, kk.isInteger = "function" === typeof Number.isInteger ? kk => Number.isInteger(kk) : kk => "number" === typeof kk && isFinite(kk) && Math.floor(kk) === kk, kk.joinValues = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return kk.map((kk => "string" === typeof kk ? `'${kk}'` : kk)).join(mk)
      }, kk.jsonStringifyReplacer = (kk, mk) => "bigint" === typeof mk ? mk.toString() : mk
    }(Jk || (Jk = {})),
    function(kk) {
      kk.mergeShapes = (kk, mk) => ({
        ...kk,
        ...mk
      })
    }(dk || (dk = {}));
    const Mk = Jk.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      nk = kk => {
        switch (typeof kk) {
          case "undefined":
            return Mk.undefined;
          case "string":
            return Mk.string;
          case "number":
            return isNaN(kk) ? Mk.nan : Mk.number;
          case "boolean":
            return Mk.boolean;
          case "function":
            return Mk.function;
          case "bigint":
            return Mk.bigint;
          case "symbol":
            return Mk.symbol;
          case "object":
            return Array.isArray(kk) ? Mk.array : null === kk ? Mk.null : kk.then && "function" === typeof kk.then && kk.catch && "function" === typeof kk.catch ? Mk.promise : "undefined" !== typeof Map && kk instanceof Map ? Mk.map : "undefined" !== typeof Set && kk instanceof Set ? Mk.set : "undefined" !== typeof Date && kk instanceof Date ? Mk.date : Mk.object;
          default:
            return Mk.unknown
        }
      },
      ek = Jk.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Xk extends Error {
      constructor(kk) {
        var mk;
        super(), mk = this, this.issues = [], this.addIssue = kk => {
          this.issues = [...this.issues, kk]
        }, this.addIssues = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          mk.issues = [...mk.issues, ...kk]
        };
        const Gk = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Gk) : this.__proto__ = Gk, this.name = "ZodError", this.issues = kk
      }
      get errors() {
        return this.issues
      }
      format(kk) {
        const mk = kk || function(kk) {
            return kk.message
          },
          Gk = {
            _errors: []
          },
          Qk = kk => {
            for (const hk of kk.issues)
              if ("invalid_union" === hk.code) hk.unionErrors.map(Qk);
              else if ("invalid_return_type" === hk.code) Qk(hk.returnTypeError);
            else if ("invalid_arguments" === hk.code) Qk(hk.argumentsError);
            else if (0 === hk.path.length) Gk._errors.push(mk(hk));
            else {
              let kk = Gk,
                Qk = 0;
              for (; Qk < hk.path.length;) {
                const Gk = hk.path[Qk];
                Qk === hk.path.length - 1 ? (kk[Gk] = kk[Gk] || {
                  _errors: []
                }, kk[Gk]._errors.push(mk(hk))) : kk[Gk] = kk[Gk] || {
                  _errors: []
                }, kk = kk[Gk], Qk++
              }
            }
          };
        return Qk(this), Gk
      }
      static assert(kk) {
        if (!(kk instanceof Xk)) throw new Error(`Not a ZodError: ${kk}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Jk.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kk => kk.message;
        const mk = {},
          Gk = [];
        for (const Qk of this.issues) Qk.path.length > 0 ? (mk[Qk.path[0]] = mk[Qk.path[0]] || [], mk[Qk.path[0]].push(kk(Qk))) : Gk.push(kk(Qk));
        return {
          formErrors: Gk,
          fieldErrors: mk
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Xk.create = kk => new Xk(kk);
    const Uk = (kk, mk) => {
      let Gk;
      switch (kk.code) {
        case ek.invalid_type:
          Gk = kk.received === Mk.undefined ? "Required" : `Expected ${kk.expected}, received ${kk.received}`;
          break;
        case ek.invalid_literal:
          Gk = `Invalid literal value, expected ${JSON.stringify(kk.expected,Jk.jsonStringifyReplacer)}`;
          break;
        case ek.unrecognized_keys:
          Gk = `Unrecognized key(s) in object: ${Jk.joinValues(kk.keys,", ")}`;
          break;
        case ek.invalid_union:
          Gk = "Invalid input";
          break;
        case ek.invalid_union_discriminator:
          Gk = `Invalid discriminator value. Expected ${Jk.joinValues(kk.options)}`;
          break;
        case ek.invalid_enum_value:
          Gk = `Invalid enum value. Expected ${Jk.joinValues(kk.options)}, received '${kk.received}'`;
          break;
        case ek.invalid_arguments:
          Gk = "Invalid function arguments";
          break;
        case ek.invalid_return_type:
          Gk = "Invalid function return type";
          break;
        case ek.invalid_date:
          Gk = "Invalid date";
          break;
        case ek.invalid_string:
          "object" === typeof kk.validation ? "includes" in kk.validation ? (Gk = `Invalid input: must include "${kk.validation.includes}"`, "number" === typeof kk.validation.position && (Gk = `${Gk} at one or more positions greater than or equal to ${kk.validation.position}`)) : "startsWith" in kk.validation ? Gk = `Invalid input: must start with "${kk.validation.startsWith}"` : "endsWith" in kk.validation ? Gk = `Invalid input: must end with "${kk.validation.endsWith}"` : Jk.assertNever(kk.validation) : Gk = "regex" !== kk.validation ? `Invalid ${kk.validation}` : "Invalid";
          break;
        case ek.too_small:
          Gk = "array" === kk.type ? `Array must contain ${kk.exact?"exactly":kk.inclusive?"at least":"more than"} ${kk.minimum} element(s)` : "string" === kk.type ? `String must contain ${kk.exact?"exactly":kk.inclusive?"at least":"over"} ${kk.minimum} character(s)` : "number" === kk.type ? `Number must be ${kk.exact?"exactly equal to ":kk.inclusive?"greater than or equal to ":"greater than "}${kk.minimum}` : "date" === kk.type ? `Date must be ${kk.exact?"exactly equal to ":kk.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(kk.minimum))}` : "Invalid input";
          break;
        case ek.too_big:
          Gk = "array" === kk.type ? `Array must contain ${kk.exact?"exactly":kk.inclusive?"at most":"less than"} ${kk.maximum} element(s)` : "string" === kk.type ? `String must contain ${kk.exact?"exactly":kk.inclusive?"at most":"under"} ${kk.maximum} character(s)` : "number" === kk.type ? `Number must be ${kk.exact?"exactly":kk.inclusive?"less than or equal to":"less than"} ${kk.maximum}` : "bigint" === kk.type ? `BigInt must be ${kk.exact?"exactly":kk.inclusive?"less than or equal to":"less than"} ${kk.maximum}` : "date" === kk.type ? `Date must be ${kk.exact?"exactly":kk.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(kk.maximum))}` : "Invalid input";
          break;
        case ek.custom:
          Gk = "Invalid input";
          break;
        case ek.invalid_intersection_types:
          Gk = "Intersection results could not be merged";
          break;
        case ek.not_multiple_of:
          Gk = `Number must be a multiple of ${kk.multipleOf}`;
          break;
        case ek.not_finite:
          Gk = "Number must be finite";
          break;
        default:
          Gk = mk.defaultError, Jk.assertNever(kk)
      }
      return {
        message: Gk
      }
    };
    let gk = Uk;

    function lk() {
      return gk
    }
    const pk = kk => {
      const {
        data: mk,
        path: Gk,
        errorMaps: Qk,
        issueData: hk
      } = kk, ck = [...Gk, ...hk.path || []], xk = {
        ...hk,
        path: ck
      };
      if (void 0 !== hk.message) return {
        ...hk,
        path: ck,
        message: hk.message
      };
      let Hk = "";
      const Jk = Qk.filter((kk => !!kk)).slice().reverse();
      for (const dk of Jk) Hk = dk(xk, {
        data: mk,
        defaultError: Hk
      }).message;
      return {
        ...hk,
        path: ck,
        message: Hk
      }
    };

    function qk(kk, mk) {
      const Gk = lk(),
        Qk = pk({
          issueData: mk,
          data: kk.data,
          path: kk.path,
          errorMaps: [kk.common.contextualErrorMap, kk.schemaErrorMap, Gk, Gk === Uk ? void 0 : Uk].filter((kk => !!kk))
        });
      kk.common.issues.push(Qk)
    }
    class Ck {
      constructor() {
        this.value = "valid"
      }
      kE() {
        "valid" === this.value && (this.value = "kE")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(kk, mk) {
        const Gk = [];
        for (const Qk of mk) {
          if ("aborted" === Qk.status) return Rk;
          "kE" === Qk.status && kk.kE(), Gk.push(Qk.value)
        }
        return {
          status: kk.value,
          value: Gk
        }
      }
      static async mergeObjectAsync(kk, mk) {
        const Gk = [];
        for (const Qk of mk) {
          const kk = await Qk.key,
            mk = await Qk.value;
          Gk.push({
            key: kk,
            value: mk
          })
        }
        return Ck.mergeObjectSync(kk, Gk)
      }
      static mergeObjectSync(kk, mk) {
        const Gk = {};
        for (const Qk of mk) {
          const {
            key: mk,
            value: hk
          } = Qk;
          if ("aborted" === mk.status) return Rk;
          if ("aborted" === hk.status) return Rk;
          "kE" === mk.status && kk.kE(), "kE" === hk.status && kk.kE(), "__proto__" === mk.value || "undefined" === typeof hk.value && !Qk.alwaysSet || (Gk[mk.value] = hk.value)
        }
        return {
          status: kk.value,
          value: Gk
        }
      }
    }
    const Rk = Object.freeze({
        status: "aborted"
      }),
      Pk = kk => ({
        status: "kE",
        value: kk
      }),
      Lk = kk => ({
        status: "valid",
        value: kk
      }),
      ik = kk => "aborted" === kk.status,
      Ik = kk => "kE" === kk.status,
      Tk = kk => "valid" === kk.status,
      vk = kk => "undefined" !== typeof Promise && kk instanceof Promise;

    function Sk(kk, mk, Gk, Qk) {
      if ("function" === typeof mk ? kk !== mk || !Qk : !mk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return mk.get(kk)
    }

    function uk(kk, mk, Gk, Qk, hk) {
      if ("function" === typeof mk ? kk !== mk || !hk : !mk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return mk.set(kk, Gk), Gk
    }
    var Dk, ak, wk;
    "function" === typeof SuppressedError && SuppressedError,
      function(kk) {
        kk.errToObj = kk => "string" === typeof kk ? {
          message: kk
        } : kk || {}, kk.toString = kk => "string" === typeof kk ? kk : null === kk || void 0 === kk ? void 0 : kk.message
      }(Dk || (Dk = {}));
    class Ek {
      constructor(kk, mk, Gk, Qk) {
        this._cachedPath = [], this.parent = kk, this.data = mk, this._path = Gk, this._key = Qk
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Yk = (kk, mk) => {
      if (Tk(mk)) return {
        success: !0,
        data: mk.value
      };
      if (!kk.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const mk = new Xk(kk.common.issues);
          return this._error = mk, this._error
        }
      }
    };

    function Ok(kk) {
      if (!kk) return {};
      const {
        errorMap: mk,
        invalid_type_error: Gk,
        required_error: Qk,
        description: hk
      } = kk;
      if (mk && (Gk || Qk)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (mk) return {
        errorMap: mk,
        description: hk
      };
      return {
        errorMap: (mk, hk) => {
          var ck, xk;
          const {
            message: Hk
          } = kk;
          return "invalid_enum_value" === mk.code ? {
            message: null !== Hk && void 0 !== Hk ? Hk : hk.defaultError
          } : "undefined" === typeof hk.data ? {
            message: null !== (ck = null !== Hk && void 0 !== Hk ? Hk : Qk) && void 0 !== ck ? ck : hk.defaultError
          } : "invalid_type" !== mk.code ? {
            message: hk.defaultError
          } : {
            message: null !== (xk = null !== Hk && void 0 !== Hk ? Hk : Gk) && void 0 !== xk ? xk : hk.defaultError
          }
        },
        description: hk
      }
    }
    class Kk {
      constructor(kk) {
        this.spa = this.safeParseAsync, this._def = kk, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(kk) {
        return nk(kk.data)
      }
      _getOrReturnCtx(kk, mk) {
        return mk || {
          common: kk.parent.common,
          data: kk.data,
          parsedType: nk(kk.data),
          schemaErrorMap: this._def.errorMap,
          path: kk.path,
          parent: kk.parent
        }
      }
      _processInputParams(kk) {
        return {
          status: new Ck,
          ctx: {
            common: kk.parent.common,
            data: kk.data,
            parsedType: nk(kk.data),
            schemaErrorMap: this._def.errorMap,
            path: kk.path,
            parent: kk.parent
          }
        }
      }
      _parseSync(kk) {
        const mk = this._parse(kk);
        if (vk(mk)) throw new Error("Synchronous parse encountered promise.");
        return mk
      }
      _parseAsync(kk) {
        const mk = this._parse(kk);
        return Promise.resolve(mk)
      }
      parse(kk, mk) {
        const Gk = this.safeParse(kk, mk);
        if (Gk.success) return Gk.data;
        throw Gk.error
      }
      safeParse(kk, mk) {
        var Gk;
        const Qk = {
            common: {
              issues: [],
              async: null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.async) && void 0 !== Gk && Gk,
              contextualErrorMap: null === mk || void 0 === mk ? void 0 : mk.errorMap
            },
            path: (null === mk || void 0 === mk ? void 0 : mk.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: kk,
            parsedType: nk(kk)
          },
          hk = this._parseSync({
            data: kk,
            path: Qk.path,
            parent: Qk
          });
        return Yk(Qk, hk)
      }
      async parseAsync(kk, mk) {
        const Gk = await this.safeParseAsync(kk, mk);
        if (Gk.success) return Gk.data;
        throw Gk.error
      }
      async safeParseAsync(kk, mk) {
        const Gk = {
            common: {
              issues: [],
              contextualErrorMap: null === mk || void 0 === mk ? void 0 : mk.errorMap,
              async: !0
            },
            path: (null === mk || void 0 === mk ? void 0 : mk.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: kk,
            parsedType: nk(kk)
          },
          Qk = this._parse({
            data: kk,
            path: Gk.path,
            parent: Gk
          }),
          hk = await (vk(Qk) ? Qk : Promise.resolve(Qk));
        return Yk(Gk, hk)
      }
      refine(kk, mk) {
        const Gk = kk => "string" === typeof mk || "undefined" === typeof mk ? {
          message: mk
        } : "function" === typeof mk ? mk(kk) : mk;
        return this._refinement(((mk, Qk) => {
          const hk = kk(mk),
            ck = () => Qk.addIssue({
              code: ek.custom,
              ...Gk(mk)
            });
          return "undefined" !== typeof Promise && hk instanceof Promise ? hk.then((kk => !!kk || (ck(), !1))) : !!hk || (ck(), !1)
        }))
      }
      refinement(kk, mk) {
        return this._refinement(((Gk, Qk) => !!kk(Gk) || (Qk.addIssue("function" === typeof mk ? mk(Gk, Qk) : mk), !1)))
      }
      _refinement(kk) {
        return new Ym({
          schema: this,
          typeName: Fm.ZodEffects,
          effect: {
            type: "refinement",
            refinement: kk
          }
        })
      }
      superRefine(kk) {
        return this._refinement(kk)
      }
      optional() {
        return Om.create(this, this._def)
      }
      nullable() {
        return Km.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Um.create(this, this._def)
      }
      promise() {
        return Em.create(this, this._def)
      }
      or(kk) {
        return pm.create([this, kk], this._def)
      }
      and(kk) {
        return Rm.create(this, kk, this._def)
      }
      transform(kk) {
        return new Ym({
          ...Ok(this._def),
          schema: this,
          typeName: Fm.ZodEffects,
          effect: {
            type: "transform",
            transform: kk
          }
        })
      }
      default (kk) {
        const mk = "function" === typeof kk ? kk : () => kk;
        return new bm({
          ...Ok(this._def),
          innerType: this,
          defaultValue: mk,
          typeName: Fm.ZodDefault
        })
      }
      brand() {
        return new Wm({
          typeName: Fm.ZodBranded,
          type: this,
          ...Ok(this._def)
        })
      } catch (kk) {
        const mk = "function" === typeof kk ? kk : () => kk;
        return new tm({
          ...Ok(this._def),
          innerType: this,
          catchValue: mk,
          typeName: Fm.ZodCatch
        })
      }
      describe(kk) {
        return new(0, this.constructor)({
          ...this._def,
          description: kk
        })
      }
      pipe(kk) {
        return Vm.create(this, kk)
      }
      readonly() {
        return zm.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const bk = /^c[^\s-]{8,}$/i,
      tk = /^[0-9a-z]+$/,
      Bk = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Nk = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Wk = /^[a-z0-9_-]{21}$/i,
      Vk = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      zk = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Ak;
    const yk = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Fk = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      fk = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      rk = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      sk = new RegExp(`^${rk}$`);

    function km(kk) {
      let mk = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return kk.precision ? mk = `${mk}\\.\\d{${kk.precision}}` : null == kk.precision && (mk = `${mk}(\\.\\d+)?`), mk
    }

    function mm(kk) {
      let mk = `${rk}T${km(kk)}`;
      const Gk = [];
      return Gk.push(kk.local ? "Z?" : "Z"), kk.offset && Gk.push("([+-]\\d{2}:?\\d{2})"), mk = `${mk}(${Gk.join("|")})`, new RegExp(`^${mk}$`)
    }

    function Gm(kk, mk) {
      return !("v4" !== mk && mk || !yk.test(kk)) || !("v6" !== mk && mk || !Fk.test(kk))
    }
    class Qm extends Kk {
      _parse(kk) {
        this._def.coerce && (kk.data = String(kk.data));
        if (this._getType(kk) !== Mk.string) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.string,
            received: mk.parsedType
          }), Rk
        }
        const mk = new Ck;
        let Gk;
        for (const hk of this._def.checks)
          if ("min" === hk.kind) kk.data.length < hk.value && (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
            code: ek.too_small,
            minimum: hk.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: hk.message
          }), mk.kE());
          else if ("max" === hk.kind) kk.data.length > hk.value && (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          code: ek.too_big,
          maximum: hk.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: hk.message
        }), mk.kE());
        else if ("length" === hk.kind) {
          const Qk = kk.data.length > hk.value,
            ck = kk.data.length < hk.value;
          (Qk || ck) && (Gk = this._getOrReturnCtx(kk, Gk), Qk ? qk(Gk, {
            code: ek.too_big,
            maximum: hk.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: hk.message
          }) : ck && qk(Gk, {
            code: ek.too_small,
            minimum: hk.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: hk.message
          }), mk.kE())
        } else if ("email" === hk.kind) zk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "email",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("emoji" === hk.kind) Ak || (Ak = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Ak.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "emoji",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("uuid" === hk.kind) Nk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "uuid",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("nanoid" === hk.kind) Wk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "nanoid",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("cuid" === hk.kind) bk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "cuid",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("cuid2" === hk.kind) tk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "cuid2",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("ulid" === hk.kind) Bk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "ulid",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE());
        else if ("url" === hk.kind) try {
          new URL(kk.data)
        } catch (Qk) {
          Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
            validation: "url",
            code: ek.invalid_string,
            message: hk.message
          }), mk.kE()
        } else if ("regex" === hk.kind) {
          hk.regex.lastIndex = 0;
          hk.regex.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
            validation: "regex",
            code: ek.invalid_string,
            message: hk.message
          }), mk.kE())
        } else if ("trim" === hk.kind) kk.data = kk.data.trim();
        else if ("includes" === hk.kind) kk.data.includes(hk.value, hk.position) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          code: ek.invalid_string,
          validation: {
            includes: hk.value,
            position: hk.position
          },
          message: hk.message
        }), mk.kE());
        else if ("toLowerCase" === hk.kind) kk.data = kk.data.toLowerCase();
        else if ("toUpperCase" === hk.kind) kk.data = kk.data.toUpperCase();
        else if ("startsWith" === hk.kind) kk.data.startsWith(hk.value) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          code: ek.invalid_string,
          validation: {
            startsWith: hk.value
          },
          message: hk.message
        }), mk.kE());
        else if ("endsWith" === hk.kind) kk.data.endsWith(hk.value) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          code: ek.invalid_string,
          validation: {
            endsWith: hk.value
          },
          message: hk.message
        }), mk.kE());
        else if ("datetime" === hk.kind) {
          mm(hk).test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
            code: ek.invalid_string,
            validation: "datetime",
            message: hk.message
          }), mk.kE())
        } else if ("date" === hk.kind) {
          sk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
            code: ek.invalid_string,
            validation: "date",
            message: hk.message
          }), mk.kE())
        } else if ("time" === hk.kind) {
          new RegExp(`^${km(hk)}$`).test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
            code: ek.invalid_string,
            validation: "time",
            message: hk.message
          }), mk.kE())
        } else "duration" === hk.kind ? Vk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "duration",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE()) : "ip" === hk.kind ? Gm(kk.data, hk.version) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "ip",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE()) : "base64" === hk.kind ? fk.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          validation: "base64",
          code: ek.invalid_string,
          message: hk.message
        }), mk.kE()) : Jk.assertNever(hk);
        return {
          status: mk.value,
          value: kk.data
        }
      }
      _regex(kk, mk, Gk) {
        return this.refinement((mk => kk.test(mk)), {
          validation: mk,
          code: ek.invalid_string,
          ...Dk.errToObj(Gk)
        })
      }
      _addCheck(kk) {
        return new Qm({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      email(kk) {
        return this._addCheck({
          kind: "email",
          ...Dk.errToObj(kk)
        })
      }
      url(kk) {
        return this._addCheck({
          kind: "url",
          ...Dk.errToObj(kk)
        })
      }
      emoji(kk) {
        return this._addCheck({
          kind: "emoji",
          ...Dk.errToObj(kk)
        })
      }
      uuid(kk) {
        return this._addCheck({
          kind: "uuid",
          ...Dk.errToObj(kk)
        })
      }
      nanoid(kk) {
        return this._addCheck({
          kind: "nanoid",
          ...Dk.errToObj(kk)
        })
      }
      cuid(kk) {
        return this._addCheck({
          kind: "cuid",
          ...Dk.errToObj(kk)
        })
      }
      cuid2(kk) {
        return this._addCheck({
          kind: "cuid2",
          ...Dk.errToObj(kk)
        })
      }
      ulid(kk) {
        return this._addCheck({
          kind: "ulid",
          ...Dk.errToObj(kk)
        })
      }
      base64(kk) {
        return this._addCheck({
          kind: "base64",
          ...Dk.errToObj(kk)
        })
      }
      ip(kk) {
        return this._addCheck({
          kind: "ip",
          ...Dk.errToObj(kk)
        })
      }
      datetime(kk) {
        var mk, Gk;
        return "string" === typeof kk ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: kk
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === kk || void 0 === kk ? void 0 : kk.precision) ? null : null === kk || void 0 === kk ? void 0 : kk.precision,
          offset: null !== (mk = null === kk || void 0 === kk ? void 0 : kk.offset) && void 0 !== mk && mk,
          local: null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.local) && void 0 !== Gk && Gk,
          ...Dk.errToObj(null === kk || void 0 === kk ? void 0 : kk.message)
        })
      }
      date(kk) {
        return this._addCheck({
          kind: "date",
          message: kk
        })
      }
      time(kk) {
        return "string" === typeof kk ? this._addCheck({
          kind: "time",
          precision: null,
          message: kk
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === kk || void 0 === kk ? void 0 : kk.precision) ? null : null === kk || void 0 === kk ? void 0 : kk.precision,
          ...Dk.errToObj(null === kk || void 0 === kk ? void 0 : kk.message)
        })
      }
      duration(kk) {
        return this._addCheck({
          kind: "duration",
          ...Dk.errToObj(kk)
        })
      }
      regex(kk, mk) {
        return this._addCheck({
          kind: "regex",
          regex: kk,
          ...Dk.errToObj(mk)
        })
      }
      includes(kk, mk) {
        return this._addCheck({
          kind: "includes",
          value: kk,
          position: null === mk || void 0 === mk ? void 0 : mk.position,
          ...Dk.errToObj(null === mk || void 0 === mk ? void 0 : mk.message)
        })
      }
      startsWith(kk, mk) {
        return this._addCheck({
          kind: "startsWith",
          value: kk,
          ...Dk.errToObj(mk)
        })
      }
      endsWith(kk, mk) {
        return this._addCheck({
          kind: "endsWith",
          value: kk,
          ...Dk.errToObj(mk)
        })
      }
      min(kk, mk) {
        return this._addCheck({
          kind: "min",
          value: kk,
          ...Dk.errToObj(mk)
        })
      }
      max(kk, mk) {
        return this._addCheck({
          kind: "max",
          value: kk,
          ...Dk.errToObj(mk)
        })
      }
      length(kk, mk) {
        return this._addCheck({
          kind: "length",
          value: kk,
          ...Dk.errToObj(mk)
        })
      }
      nonempty(kk) {
        return this.min(1, Dk.errToObj(kk))
      }
      trim() {
        return new Qm({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Qm({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Qm({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((kk => "datetime" === kk.kind))
      }
      get isDate() {
        return !!this._def.checks.find((kk => "date" === kk.kind))
      }
      get isTime() {
        return !!this._def.checks.find((kk => "time" === kk.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((kk => "duration" === kk.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((kk => "email" === kk.kind))
      }
      get isURL() {
        return !!this._def.checks.find((kk => "url" === kk.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((kk => "emoji" === kk.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((kk => "uuid" === kk.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((kk => "nanoid" === kk.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((kk => "cuid" === kk.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((kk => "cuid2" === kk.kind))
      }
      get isULID() {
        return !!this._def.checks.find((kk => "ulid" === kk.kind))
      }
      get isIP() {
        return !!this._def.checks.find((kk => "ip" === kk.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((kk => "base64" === kk.kind))
      }
      get minLength() {
        let kk = null;
        for (const mk of this._def.checks) "min" === mk.kind && (null === kk || mk.value > kk) && (kk = mk.value);
        return kk
      }
      get maxLength() {
        let kk = null;
        for (const mk of this._def.checks) "max" === mk.kind && (null === kk || mk.value < kk) && (kk = mk.value);
        return kk
      }
    }

    function hm(kk, mk) {
      const Gk = (kk.toString().split(".")[1] || "").length,
        Qk = (mk.toString().split(".")[1] || "").length,
        hk = Gk > Qk ? Gk : Qk;
      return parseInt(kk.toFixed(hk).replace(".", "")) % parseInt(mk.toFixed(hk).replace(".", "")) / Math.pow(10, hk)
    }
    Qm.create = kk => {
      var mk;
      return new Qm({
        checks: [],
        typeName: Fm.ZodString,
        coerce: null !== (mk = null === kk || void 0 === kk ? void 0 : kk.coerce) && void 0 !== mk && mk,
        ...Ok(kk)
      })
    };
    class cm extends Kk {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(kk) {
        this._def.coerce && (kk.data = Number(kk.data));
        if (this._getType(kk) !== Mk.number) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.number,
            received: mk.parsedType
          }), Rk
        }
        let mk;
        const Gk = new Ck;
        for (const Qk of this._def.checks)
          if ("int" === Qk.kind) Jk.isInteger(kk.data) || (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
            code: ek.invalid_type,
            expected: "integer",
            received: "float",
            message: Qk.message
          }), Gk.kE());
          else if ("min" === Qk.kind) {
          (Qk.inclusive ? kk.data < Qk.value : kk.data <= Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
            code: ek.too_small,
            minimum: Qk.value,
            type: "number",
            inclusive: Qk.inclusive,
            exact: !1,
            message: Qk.message
          }), Gk.kE())
        } else if ("max" === Qk.kind) {
          (Qk.inclusive ? kk.data > Qk.value : kk.data >= Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
            code: ek.too_big,
            maximum: Qk.value,
            type: "number",
            inclusive: Qk.inclusive,
            exact: !1,
            message: Qk.message
          }), Gk.kE())
        } else "multipleOf" === Qk.kind ? 0 !== hm(kk.data, Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
          code: ek.not_multiple_of,
          multipleOf: Qk.value,
          message: Qk.message
        }), Gk.kE()) : "finite" === Qk.kind ? Number.isFinite(kk.data) || (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
          code: ek.not_finite,
          message: Qk.message
        }), Gk.kE()) : Jk.assertNever(Qk);
        return {
          status: Gk.value,
          value: kk.data
        }
      }
      gte(kk, mk) {
        return this.setLimit("min", kk, !0, Dk.toString(mk))
      }
      gt(kk, mk) {
        return this.setLimit("min", kk, !1, Dk.toString(mk))
      }
      lte(kk, mk) {
        return this.setLimit("max", kk, !0, Dk.toString(mk))
      }
      lt(kk, mk) {
        return this.setLimit("max", kk, !1, Dk.toString(mk))
      }
      setLimit(kk, mk, Gk, Qk) {
        return new cm({
          ...this._def,
          checks: [...this._def.checks, {
            kind: kk,
            value: mk,
            inclusive: Gk,
            message: Dk.toString(Qk)
          }]
        })
      }
      _addCheck(kk) {
        return new cm({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      int(kk) {
        return this._addCheck({
          kind: "int",
          message: Dk.toString(kk)
        })
      }
      positive(kk) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Dk.toString(kk)
        })
      }
      negative(kk) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Dk.toString(kk)
        })
      }
      nonpositive(kk) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Dk.toString(kk)
        })
      }
      nonnegative(kk) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Dk.toString(kk)
        })
      }
      multipleOf(kk, mk) {
        return this._addCheck({
          kind: "multipleOf",
          value: kk,
          message: Dk.toString(mk)
        })
      }
      finite(kk) {
        return this._addCheck({
          kind: "finite",
          message: Dk.toString(kk)
        })
      }
      safe(kk) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Dk.toString(kk)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Dk.toString(kk)
        })
      }
      get minValue() {
        let kk = null;
        for (const mk of this._def.checks) "min" === mk.kind && (null === kk || mk.value > kk) && (kk = mk.value);
        return kk
      }
      get maxValue() {
        let kk = null;
        for (const mk of this._def.checks) "max" === mk.kind && (null === kk || mk.value < kk) && (kk = mk.value);
        return kk
      }
      get isInt() {
        return !!this._def.checks.find((kk => "int" === kk.kind || "multipleOf" === kk.kind && Jk.isInteger(kk.value)))
      }
      get isFinite() {
        let kk = null,
          mk = null;
        for (const Gk of this._def.checks) {
          if ("finite" === Gk.kind || "int" === Gk.kind || "multipleOf" === Gk.kind) return !0;
          "min" === Gk.kind ? (null === mk || Gk.value > mk) && (mk = Gk.value) : "max" === Gk.kind && (null === kk || Gk.value < kk) && (kk = Gk.value)
        }
        return Number.isFinite(mk) && Number.isFinite(kk)
      }
    }
    cm.create = kk => new cm({
      checks: [],
      typeName: Fm.ZodNumber,
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      ...Ok(kk)
    });
    class xm extends Kk {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(kk) {
        this._def.coerce && (kk.data = BigInt(kk.data));
        if (this._getType(kk) !== Mk.bigint) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.bigint,
            received: mk.parsedType
          }), Rk
        }
        let mk;
        const Gk = new Ck;
        for (const Qk of this._def.checks)
          if ("min" === Qk.kind) {
            (Qk.inclusive ? kk.data < Qk.value : kk.data <= Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
              code: ek.too_small,
              type: "bigint",
              minimum: Qk.value,
              inclusive: Qk.inclusive,
              message: Qk.message
            }), Gk.kE())
          } else if ("max" === Qk.kind) {
          (Qk.inclusive ? kk.data > Qk.value : kk.data >= Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
            code: ek.too_big,
            type: "bigint",
            maximum: Qk.value,
            inclusive: Qk.inclusive,
            message: Qk.message
          }), Gk.kE())
        } else "multipleOf" === Qk.kind ? kk.data % Qk.value !== BigInt(0) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
          code: ek.not_multiple_of,
          multipleOf: Qk.value,
          message: Qk.message
        }), Gk.kE()) : Jk.assertNever(Qk);
        return {
          status: Gk.value,
          value: kk.data
        }
      }
      gte(kk, mk) {
        return this.setLimit("min", kk, !0, Dk.toString(mk))
      }
      gt(kk, mk) {
        return this.setLimit("min", kk, !1, Dk.toString(mk))
      }
      lte(kk, mk) {
        return this.setLimit("max", kk, !0, Dk.toString(mk))
      }
      lt(kk, mk) {
        return this.setLimit("max", kk, !1, Dk.toString(mk))
      }
      setLimit(kk, mk, Gk, Qk) {
        return new xm({
          ...this._def,
          checks: [...this._def.checks, {
            kind: kk,
            value: mk,
            inclusive: Gk,
            message: Dk.toString(Qk)
          }]
        })
      }
      _addCheck(kk) {
        return new xm({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      positive(kk) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Dk.toString(kk)
        })
      }
      negative(kk) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Dk.toString(kk)
        })
      }
      nonpositive(kk) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Dk.toString(kk)
        })
      }
      nonnegative(kk) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Dk.toString(kk)
        })
      }
      multipleOf(kk, mk) {
        return this._addCheck({
          kind: "multipleOf",
          value: kk,
          message: Dk.toString(mk)
        })
      }
      get minValue() {
        let kk = null;
        for (const mk of this._def.checks) "min" === mk.kind && (null === kk || mk.value > kk) && (kk = mk.value);
        return kk
      }
      get maxValue() {
        let kk = null;
        for (const mk of this._def.checks) "max" === mk.kind && (null === kk || mk.value < kk) && (kk = mk.value);
        return kk
      }
    }
    xm.create = kk => {
      var mk;
      return new xm({
        checks: [],
        typeName: Fm.ZodBigInt,
        coerce: null !== (mk = null === kk || void 0 === kk ? void 0 : kk.coerce) && void 0 !== mk && mk,
        ...Ok(kk)
      })
    };
    class Hm extends Kk {
      _parse(kk) {
        this._def.coerce && (kk.data = Boolean(kk.data));
        if (this._getType(kk) !== Mk.boolean) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.boolean,
            received: mk.parsedType
          }), Rk
        }
        return Lk(kk.data)
      }
    }
    Hm.create = kk => new Hm({
      typeName: Fm.ZodBoolean,
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      ...Ok(kk)
    });
    class Jm extends Kk {
      _parse(kk) {
        this._def.coerce && (kk.data = new Date(kk.data));
        if (this._getType(kk) !== Mk.date) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.date,
            received: mk.parsedType
          }), Rk
        }
        if (isNaN(kk.data.getTime())) {
          return qk(this._getOrReturnCtx(kk), {
            code: ek.invalid_date
          }), Rk
        }
        const mk = new Ck;
        let Gk;
        for (const Qk of this._def.checks) "min" === Qk.kind ? kk.data.getTime() < Qk.value && (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          code: ek.too_small,
          message: Qk.message,
          inclusive: !0,
          exact: !1,
          minimum: Qk.value,
          type: "date"
        }), mk.kE()) : "max" === Qk.kind ? kk.data.getTime() > Qk.value && (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
          code: ek.too_big,
          message: Qk.message,
          inclusive: !0,
          exact: !1,
          maximum: Qk.value,
          type: "date"
        }), mk.kE()) : Jk.assertNever(Qk);
        return {
          status: mk.value,
          value: new Date(kk.data.getTime())
        }
      }
      _addCheck(kk) {
        return new Jm({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      min(kk, mk) {
        return this._addCheck({
          kind: "min",
          value: kk.getTime(),
          message: Dk.toString(mk)
        })
      }
      max(kk, mk) {
        return this._addCheck({
          kind: "max",
          value: kk.getTime(),
          message: Dk.toString(mk)
        })
      }
      get minDate() {
        let kk = null;
        for (const mk of this._def.checks) "min" === mk.kind && (null === kk || mk.value > kk) && (kk = mk.value);
        return null != kk ? new Date(kk) : null
      }
      get maxDate() {
        let kk = null;
        for (const mk of this._def.checks) "max" === mk.kind && (null === kk || mk.value < kk) && (kk = mk.value);
        return null != kk ? new Date(kk) : null
      }
    }
    Jm.create = kk => new Jm({
      checks: [],
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      typeName: Fm.ZodDate,
      ...Ok(kk)
    });
    class dm extends Kk {
      _parse(kk) {
        if (this._getType(kk) !== Mk.symbol) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.symbol,
            received: mk.parsedType
          }), Rk
        }
        return Lk(kk.data)
      }
    }
    dm.create = kk => new dm({
      typeName: Fm.ZodSymbol,
      ...Ok(kk)
    });
    class Zm extends Kk {
      _parse(kk) {
        if (this._getType(kk) !== Mk.undefined) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.undefined,
            received: mk.parsedType
          }), Rk
        }
        return Lk(kk.data)
      }
    }
    Zm.create = kk => new Zm({
      typeName: Fm.ZodUndefined,
      ...Ok(kk)
    });
    class jm extends Kk {
      _parse(kk) {
        if (this._getType(kk) !== Mk.null) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.null,
            received: mk.parsedType
          }), Rk
        }
        return Lk(kk.data)
      }
    }
    jm.create = kk => new jm({
      typeName: Fm.ZodNull,
      ...Ok(kk)
    });
    class Mm extends Kk {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(kk) {
        return Lk(kk.data)
      }
    }
    Mm.create = kk => new Mm({
      typeName: Fm.ZodAny,
      ...Ok(kk)
    });
    class nm extends Kk {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(kk) {
        return Lk(kk.data)
      }
    }
    nm.create = kk => new nm({
      typeName: Fm.ZodUnknown,
      ...Ok(kk)
    });
    class em extends Kk {
      _parse(kk) {
        const mk = this._getOrReturnCtx(kk);
        return qk(mk, {
          code: ek.invalid_type,
          expected: Mk.never,
          received: mk.parsedType
        }), Rk
      }
    }
    em.create = kk => new em({
      typeName: Fm.ZodNever,
      ...Ok(kk)
    });
    class Xm extends Kk {
      _parse(kk) {
        if (this._getType(kk) !== Mk.undefined) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.void,
            received: mk.parsedType
          }), Rk
        }
        return Lk(kk.data)
      }
    }
    Xm.create = kk => new Xm({
      typeName: Fm.ZodVoid,
      ...Ok(kk)
    });
    class Um extends Kk {
      _parse(kk) {
        const {
          ctx: mk,
          status: Gk
        } = this._processInputParams(kk), Qk = this._def;
        if (mk.parsedType !== Mk.array) return qk(mk, {
          code: ek.invalid_type,
          expected: Mk.array,
          received: mk.parsedType
        }), Rk;
        if (null !== Qk.exactLength) {
          const kk = mk.data.length > Qk.exactLength.value,
            hk = mk.data.length < Qk.exactLength.value;
          (kk || hk) && (qk(mk, {
            code: kk ? ek.too_big : ek.too_small,
            minimum: hk ? Qk.exactLength.value : void 0,
            maximum: kk ? Qk.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Qk.exactLength.message
          }), Gk.kE())
        }
        if (null !== Qk.minLength && mk.data.length < Qk.minLength.value && (qk(mk, {
            code: ek.too_small,
            minimum: Qk.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Qk.minLength.message
          }), Gk.kE()), null !== Qk.maxLength && mk.data.length > Qk.maxLength.value && (qk(mk, {
            code: ek.too_big,
            maximum: Qk.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Qk.maxLength.message
          }), Gk.kE()), mk.common.async) return Promise.all([...mk.data].map(((kk, Gk) => Qk.type._parseAsync(new Ek(mk, kk, mk.path, Gk))))).then((kk => Ck.mergeArray(Gk, kk)));
        const hk = [...mk.data].map(((kk, Gk) => Qk.type._parseSync(new Ek(mk, kk, mk.path, Gk))));
        return Ck.mergeArray(Gk, hk)
      }
      get element() {
        return this._def.type
      }
      min(kk, mk) {
        return new Um({
          ...this._def,
          minLength: {
            value: kk,
            message: Dk.toString(mk)
          }
        })
      }
      max(kk, mk) {
        return new Um({
          ...this._def,
          maxLength: {
            value: kk,
            message: Dk.toString(mk)
          }
        })
      }
      length(kk, mk) {
        return new Um({
          ...this._def,
          exactLength: {
            value: kk,
            message: Dk.toString(mk)
          }
        })
      }
      nonempty(kk) {
        return this.min(1, kk)
      }
    }

    function gm(kk) {
      if (kk instanceof lm) {
        const mk = {};
        for (const Gk in kk.shape) {
          const Qk = kk.shape[Gk];
          mk[Gk] = Om.create(gm(Qk))
        }
        return new lm({
          ...kk._def,
          shape: () => mk
        })
      }
      return kk instanceof Um ? new Um({
        ...kk._def,
        type: gm(kk.element)
      }) : kk instanceof Om ? Om.create(gm(kk.unwrap())) : kk instanceof Km ? Km.create(gm(kk.unwrap())) : kk instanceof Pm ? Pm.create(kk.items.map((kk => gm(kk)))) : kk
    }
    Um.create = (kk, mk) => new Um({
      type: kk,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Fm.ZodArray,
      ...Ok(mk)
    });
    class lm extends Kk {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const kk = this._def.shape(),
          mk = Jk.objectKeys(kk);
        return this._cached = {
          shape: kk,
          keys: mk
        }
      }
      _parse(kk) {
        if (this._getType(kk) !== Mk.object) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.object,
            received: mk.parsedType
          }), Rk
        }
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk), {
          shape: Qk,
          keys: hk
        } = this._getCached(), ck = [];
        if (!(this._def.catchall instanceof em && "strip" === this._def.unknownKeys))
          for (const Hk in Gk.data) hk.includes(Hk) || ck.push(Hk);
        const xk = [];
        for (const Hk of hk) {
          const kk = Qk[Hk],
            mk = Gk.data[Hk];
          xk.push({
            key: {
              status: "valid",
              value: Hk
            },
            value: kk._parse(new Ek(Gk, mk, Gk.path, Hk)),
            alwaysSet: Hk in Gk.data
          })
        }
        if (this._def.catchall instanceof em) {
          const kk = this._def.unknownKeys;
          if ("passthrough" === kk)
            for (const mk of ck) xk.push({
              key: {
                status: "valid",
                value: mk
              },
              value: {
                status: "valid",
                value: Gk.data[mk]
              }
            });
          else if ("strict" === kk) ck.length > 0 && (qk(Gk, {
            code: ek.unrecognized_keys,
            keys: ck
          }), mk.kE());
          else if ("strip" !== kk) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const kk = this._def.catchall;
          for (const mk of ck) {
            const Qk = Gk.data[mk];
            xk.push({
              key: {
                status: "valid",
                value: mk
              },
              value: kk._parse(new Ek(Gk, Qk, Gk.path, mk)),
              alwaysSet: mk in Gk.data
            })
          }
        }
        return Gk.common.async ? Promise.resolve().then((async () => {
          const kk = [];
          for (const mk of xk) {
            const Gk = await mk.key,
              Qk = await mk.value;
            kk.push({
              key: Gk,
              value: Qk,
              alwaysSet: mk.alwaysSet
            })
          }
          return kk
        })).then((kk => Ck.mergeObjectSync(mk, kk))) : Ck.mergeObjectSync(mk, xk)
      }
      get shape() {
        return this._def.shape()
      }
      strict(kk) {
        return Dk.errToObj, new lm({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== kk ? {
            errorMap: (mk, Gk) => {
              var Qk, hk, ck, xk;
              const Hk = null !== (ck = null === (hk = (Qk = this._def).errorMap) || void 0 === hk ? void 0 : hk.call(Qk, mk, Gk).message) && void 0 !== ck ? ck : Gk.defaultError;
              return "unrecognized_keys" === mk.code ? {
                message: null !== (xk = Dk.errToObj(kk).message) && void 0 !== xk ? xk : Hk
              } : {
                message: Hk
              }
            }
          } : {}
        })
      }
      strip() {
        return new lm({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new lm({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(kk) {
        return new lm({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...kk
          })
        })
      }
      merge(kk) {
        return new lm({
          unknownKeys: kk._def.unknownKeys,
          catchall: kk._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...kk._def.shape()
          }),
          typeName: Fm.ZodObject
        })
      }
      setKey(kk, mk) {
        return this.augment({
          [kk]: mk
        })
      }
      catchall(kk) {
        return new lm({
          ...this._def,
          catchall: kk
        })
      }
      Ue(kk) {
        const mk = {};
        return Jk.objectKeys(kk).forEach((Gk => {
          kk[Gk] && this.shape[Gk] && (mk[Gk] = this.shape[Gk])
        })), new lm({
          ...this._def,
          shape: () => mk
        })
      }
      omit(kk) {
        const mk = {};
        return Jk.objectKeys(this.shape).forEach((Gk => {
          kk[Gk] || (mk[Gk] = this.shape[Gk])
        })), new lm({
          ...this._def,
          shape: () => mk
        })
      }
      deepPartial() {
        return gm(this)
      }
      partial(kk) {
        const mk = {};
        return Jk.objectKeys(this.shape).forEach((Gk => {
          const Qk = this.shape[Gk];
          kk && !kk[Gk] ? mk[Gk] = Qk : mk[Gk] = Qk.optional()
        })), new lm({
          ...this._def,
          shape: () => mk
        })
      }
      required(kk) {
        const mk = {};
        return Jk.objectKeys(this.shape).forEach((Gk => {
          if (kk && !kk[Gk]) mk[Gk] = this.shape[Gk];
          else {
            let kk = this.shape[Gk];
            for (; kk instanceof Om;) kk = kk._def.innerType;
            mk[Gk] = kk
          }
        })), new lm({
          ...this._def,
          shape: () => mk
        })
      }
      keyof() {
        return Dm(Jk.objectKeys(this.shape))
      }
    }
    lm.create = (kk, mk) => new lm({
      shape: () => kk,
      unknownKeys: "strip",
      catchall: em.create(),
      typeName: Fm.ZodObject,
      ...Ok(mk)
    }), lm.strictCreate = (kk, mk) => new lm({
      shape: () => kk,
      unknownKeys: "strict",
      catchall: em.create(),
      typeName: Fm.ZodObject,
      ...Ok(mk)
    }), lm.lazycreate = (kk, mk) => new lm({
      shape: kk,
      unknownKeys: "strip",
      catchall: em.create(),
      typeName: Fm.ZodObject,
      ...Ok(mk)
    });
    class pm extends Kk {
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk), Gk = this._def.options;
        if (mk.common.async) return Promise.all(Gk.map((async kk => {
          const Gk = {
            ...mk,
            common: {
              ...mk.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await kk._parseAsync({
              data: mk.data,
              path: mk.path,
              parent: Gk
            }),
            ctx: Gk
          }
        }))).then((function(kk) {
          for (const mk of kk)
            if ("valid" === mk.result.status) return mk.result;
          for (const Qk of kk)
            if ("kE" === Qk.result.status) return mk.common.issues.push(...Qk.ctx.common.issues), Qk.result;
          const Gk = kk.map((kk => new Xk(kk.ctx.common.issues)));
          return qk(mk, {
            code: ek.invalid_union,
            unionErrors: Gk
          }), Rk
        }));
        {
          let kk;
          const Qk = [];
          for (const ck of Gk) {
            const Gk = {
                ...mk,
                common: {
                  ...mk.common,
                  issues: []
                },
                parent: null
              },
              hk = ck._parseSync({
                data: mk.data,
                path: mk.path,
                parent: Gk
              });
            if ("valid" === hk.status) return hk;
            "kE" !== hk.status || kk || (kk = {
              result: hk,
              ctx: Gk
            }), Gk.common.issues.length && Qk.push(Gk.common.issues)
          }
          if (kk) return mk.common.issues.push(...kk.ctx.common.issues), kk.result;
          const hk = Qk.map((kk => new Xk(kk)));
          return qk(mk, {
            code: ek.invalid_union,
            unionErrors: hk
          }), Rk
        }
      }
      get options() {
        return this._def.options
      }
    }
    pm.create = (kk, mk) => new pm({
      options: kk,
      typeName: Fm.ZodUnion,
      ...Ok(mk)
    });
    const qm = kk => kk instanceof Sm ? qm(kk.schema) : kk instanceof Ym ? qm(kk.innerType()) : kk instanceof um ? [kk.value] : kk instanceof am ? kk.options : kk instanceof wm ? Jk.objectValues(kk.enum) : kk instanceof bm ? qm(kk._def.innerType) : kk instanceof Zm ? [void 0] : kk instanceof jm ? [null] : kk instanceof Om ? [void 0, ...qm(kk.unwrap())] : kk instanceof Km ? [null, ...qm(kk.unwrap())] : kk instanceof Wm || kk instanceof zm ? qm(kk.unwrap()) : kk instanceof tm ? qm(kk._def.innerType) : [];
    class Cm extends Kk {
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk);
        if (mk.parsedType !== Mk.object) return qk(mk, {
          code: ek.invalid_type,
          expected: Mk.object,
          received: mk.parsedType
        }), Rk;
        const Gk = this.discriminator,
          Qk = mk.data[Gk],
          hk = this.optionsMap.get(Qk);
        return hk ? mk.common.async ? hk._parseAsync({
          data: mk.data,
          path: mk.path,
          parent: mk
        }) : hk._parseSync({
          data: mk.data,
          path: mk.path,
          parent: mk
        }) : (qk(mk, {
          code: ek.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Gk]
        }), Rk)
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
      static create(kk, mk, Gk) {
        const Qk = new Map;
        for (const hk of mk) {
          const mk = qm(hk.shape[kk]);
          if (!mk.length) throw new Error(`A discriminator value for key \`${kk}\` could not be extracted from all schema options`);
          for (const Gk of mk) {
            if (Qk.has(Gk)) throw new Error(`Discriminator property ${String(kk)} has duplicate value ${String(Gk)}`);
            Qk.set(Gk, hk)
          }
        }
        return new Cm({
          typeName: Fm.ZodDiscriminatedUnion,
          discriminator: kk,
          options: mk,
          optionsMap: Qk,
          ...Ok(Gk)
        })
      }
    }

    function om(kk, mk) {
      const Gk = nk(kk),
        Qk = nk(mk);
      if (kk === mk) return {
        valid: !0,
        data: kk
      };
      if (Gk === Mk.object && Qk === Mk.object) {
        const Gk = Jk.objectKeys(mk),
          Qk = Jk.objectKeys(kk).filter((kk => -1 !== Gk.indexOf(kk))),
          hk = {
            ...kk,
            ...mk
          };
        for (const ck of Qk) {
          const Gk = om(kk[ck], mk[ck]);
          if (!Gk.valid) return {
            valid: !1
          };
          hk[ck] = Gk.data
        }
        return {
          valid: !0,
          data: hk
        }
      }
      if (Gk === Mk.array && Qk === Mk.array) {
        if (kk.length !== mk.length) return {
          valid: !1
        };
        const Gk = [];
        for (let Qk = 0; Qk < kk.length; Qk++) {
          const hk = om(kk[Qk], mk[Qk]);
          if (!hk.valid) return {
            valid: !1
          };
          Gk.push(hk.data)
        }
        return {
          valid: !0,
          data: Gk
        }
      }
      return Gk === Mk.date && Qk === Mk.date && +kk === +mk ? {
        valid: !0,
        data: kk
      } : {
        valid: !1
      }
    }
    class Rm extends Kk {
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk), Qk = (kk, Qk) => {
          if (ik(kk) || ik(Qk)) return Rk;
          const hk = om(kk.value, Qk.value);
          return hk.valid ? ((Ik(kk) || Ik(Qk)) && mk.kE(), {
            status: mk.value,
            value: hk.data
          }) : (qk(Gk, {
            code: ek.invalid_intersection_types
          }), Rk)
        };
        return Gk.common.async ? Promise.all([this._def.left._parseAsync({
          data: Gk.data,
          path: Gk.path,
          parent: Gk
        }), this._def.right._parseAsync({
          data: Gk.data,
          path: Gk.path,
          parent: Gk
        })]).then((kk => {
          let [mk, Gk] = kk;
          return Qk(mk, Gk)
        })) : Qk(this._def.left._parseSync({
          data: Gk.data,
          path: Gk.path,
          parent: Gk
        }), this._def.right._parseSync({
          data: Gk.data,
          path: Gk.path,
          parent: Gk
        }))
      }
    }
    Rm.create = (kk, mk, Gk) => new Rm({
      left: kk,
      right: mk,
      typeName: Fm.ZodIntersection,
      ...Ok(Gk)
    });
    class Pm extends Kk {
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk);
        if (Gk.parsedType !== Mk.array) return qk(Gk, {
          code: ek.invalid_type,
          expected: Mk.array,
          received: Gk.parsedType
        }), Rk;
        if (Gk.data.length < this._def.items.length) return qk(Gk, {
          code: ek.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Rk;
        !this._def.rest && Gk.data.length > this._def.items.length && (qk(Gk, {
          code: ek.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), mk.kE());
        const Qk = [...Gk.data].map(((kk, mk) => {
          const Qk = this._def.items[mk] || this._def.rest;
          return Qk ? Qk._parse(new Ek(Gk, kk, Gk.path, mk)) : null
        })).filter((kk => !!kk));
        return Gk.common.async ? Promise.all(Qk).then((kk => Ck.mergeArray(mk, kk))) : Ck.mergeArray(mk, Qk)
      }
      get items() {
        return this._def.items
      }
      rest(kk) {
        return new Pm({
          ...this._def,
          rest: kk
        })
      }
    }
    Pm.create = (kk, mk) => {
      if (!Array.isArray(kk)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Pm({
        items: kk,
        typeName: Fm.ZodTuple,
        rest: null,
        ...Ok(mk)
      })
    };
    class Lm extends Kk {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk);
        if (Gk.parsedType !== Mk.object) return qk(Gk, {
          code: ek.invalid_type,
          expected: Mk.object,
          received: Gk.parsedType
        }), Rk;
        const Qk = [],
          hk = this._def.keyType,
          ck = this._def.valueType;
        for (const xk in Gk.data) Qk.push({
          key: hk._parse(new Ek(Gk, xk, Gk.path, xk)),
          value: ck._parse(new Ek(Gk, Gk.data[xk], Gk.path, xk)),
          alwaysSet: xk in Gk.data
        });
        return Gk.common.async ? Ck.mergeObjectAsync(mk, Qk) : Ck.mergeObjectSync(mk, Qk)
      }
      get element() {
        return this._def.valueType
      }
      static create(kk, mk, Gk) {
        return new Lm(mk instanceof Kk ? {
          keyType: kk,
          valueType: mk,
          typeName: Fm.ZodRecord,
          ...Ok(Gk)
        } : {
          keyType: Qm.create(),
          valueType: kk,
          typeName: Fm.ZodRecord,
          ...Ok(mk)
        })
      }
    }
    class im extends Kk {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk);
        if (Gk.parsedType !== Mk.map) return qk(Gk, {
          code: ek.invalid_type,
          expected: Mk.map,
          received: Gk.parsedType
        }), Rk;
        const Qk = this._def.keyType,
          hk = this._def.valueType,
          ck = [...Gk.data.entries()].map(((kk, mk) => {
            let [ck, xk] = kk;
            return {
              key: Qk._parse(new Ek(Gk, ck, Gk.path, [mk, "key"])),
              value: hk._parse(new Ek(Gk, xk, Gk.path, [mk, "value"]))
            }
          }));
        if (Gk.common.async) {
          const kk = new Map;
          return Promise.resolve().then((async () => {
            for (const Gk of ck) {
              const Qk = await Gk.key,
                hk = await Gk.value;
              if ("aborted" === Qk.status || "aborted" === hk.status) return Rk;
              "kE" !== Qk.status && "kE" !== hk.status || mk.kE(), kk.set(Qk.value, hk.value)
            }
            return {
              status: mk.value,
              value: kk
            }
          }))
        } {
          const kk = new Map;
          for (const Gk of ck) {
            const Qk = Gk.key,
              hk = Gk.value;
            if ("aborted" === Qk.status || "aborted" === hk.status) return Rk;
            "kE" !== Qk.status && "kE" !== hk.status || mk.kE(), kk.set(Qk.value, hk.value)
          }
          return {
            status: mk.value,
            value: kk
          }
        }
      }
    }
    im.create = (kk, mk, Gk) => new im({
      valueType: mk,
      keyType: kk,
      typeName: Fm.ZodMap,
      ...Ok(Gk)
    });
    class Im extends Kk {
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk);
        if (Gk.parsedType !== Mk.set) return qk(Gk, {
          code: ek.invalid_type,
          expected: Mk.set,
          received: Gk.parsedType
        }), Rk;
        const Qk = this._def;
        null !== Qk.minSize && Gk.data.size < Qk.minSize.value && (qk(Gk, {
          code: ek.too_small,
          minimum: Qk.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Qk.minSize.message
        }), mk.kE()), null !== Qk.maxSize && Gk.data.size > Qk.maxSize.value && (qk(Gk, {
          code: ek.too_big,
          maximum: Qk.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Qk.maxSize.message
        }), mk.kE());
        const hk = this._def.valueType;

        function ck(kk) {
          const Gk = new Set;
          for (const Qk of kk) {
            if ("aborted" === Qk.status) return Rk;
            "kE" === Qk.status && mk.kE(), Gk.add(Qk.value)
          }
          return {
            status: mk.value,
            value: Gk
          }
        }
        const xk = [...Gk.data.values()].map(((kk, mk) => hk._parse(new Ek(Gk, kk, Gk.path, mk))));
        return Gk.common.async ? Promise.all(xk).then((kk => ck(kk))) : ck(xk)
      }
      min(kk, mk) {
        return new Im({
          ...this._def,
          minSize: {
            value: kk,
            message: Dk.toString(mk)
          }
        })
      }
      max(kk, mk) {
        return new Im({
          ...this._def,
          maxSize: {
            value: kk,
            message: Dk.toString(mk)
          }
        })
      }
      size(kk, mk) {
        return this.min(kk, mk).max(kk, mk)
      }
      nonempty(kk) {
        return this.min(1, kk)
      }
    }
    Im.create = (kk, mk) => new Im({
      valueType: kk,
      minSize: null,
      maxSize: null,
      typeName: Fm.ZodSet,
      ...Ok(mk)
    });
    class Tm extends Kk {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk);
        if (mk.parsedType !== Mk.function) return qk(mk, {
          code: ek.invalid_type,
          expected: Mk.function,
          received: mk.parsedType
        }), Rk;

        function Gk(kk, Gk) {
          return pk({
            data: kk,
            path: mk.path,
            errorMaps: [mk.common.contextualErrorMap, mk.schemaErrorMap, lk(), Uk].filter((kk => !!kk)),
            issueData: {
              code: ek.invalid_arguments,
              argumentsError: Gk
            }
          })
        }

        function Qk(kk, Gk) {
          return pk({
            data: kk,
            path: mk.path,
            errorMaps: [mk.common.contextualErrorMap, mk.schemaErrorMap, lk(), Uk].filter((kk => !!kk)),
            issueData: {
              code: ek.invalid_return_type,
              returnTypeError: Gk
            }
          })
        }
        const hk = {
            errorMap: mk.common.contextualErrorMap
          },
          ck = mk.data;
        if (this._def.returns instanceof Em) {
          const kk = this;
          return Lk((async function() {
            for (var mk = arguments.length, xk = new Array(mk), Hk = 0; Hk < mk; Hk++) xk[Hk] = arguments[Hk];
            const Jk = new Xk([]),
              dk = await kk._def.args.parseAsync(xk, hk).catch((kk => {
                throw Jk.addIssue(Gk(xk, kk)), Jk
              })),
              Zk = await Reflect.apply(ck, this, dk);
            return await kk._def.returns._def.type.parseAsync(Zk, hk).catch((kk => {
              throw Jk.addIssue(Qk(Zk, kk)), Jk
            }))
          }))
        } {
          const kk = this;
          return Lk((function() {
            for (var mk = arguments.length, xk = new Array(mk), Hk = 0; Hk < mk; Hk++) xk[Hk] = arguments[Hk];
            const Jk = kk._def.args.safeParse(xk, hk);
            if (!Jk.success) throw new Xk([Gk(xk, Jk.error)]);
            const dk = Reflect.apply(ck, this, Jk.data),
              Zk = kk._def.returns.safeParse(dk, hk);
            if (!Zk.success) throw new Xk([Qk(dk, Zk.error)]);
            return Zk.data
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
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return new Tm({
          ...this._def,
          args: Pm.create(mk).rest(nm.create())
        })
      }
      returns(kk) {
        return new Tm({
          ...this._def,
          returns: kk
        })
      }
      implement(kk) {
        return this.parse(kk)
      }
      strictImplement(kk) {
        return this.parse(kk)
      }
      static create(kk, mk, Gk) {
        return new Tm({
          args: kk || Pm.create([]).rest(nm.create()),
          returns: mk || nm.create(),
          typeName: Fm.ZodFunction,
          ...Ok(Gk)
        })
      }
    }
    class Sm extends Kk {
      get schema() {
        return this._def.getter()
      }
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk);
        return this._def.getter()._parse({
          data: mk.data,
          path: mk.path,
          parent: mk
        })
      }
    }
    Sm.create = (kk, mk) => new Sm({
      getter: kk,
      typeName: Fm.ZodLazy,
      ...Ok(mk)
    });
    class um extends Kk {
      _parse(kk) {
        if (kk.data !== this._def.value) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            received: mk.data,
            code: ek.invalid_literal,
            expected: this._def.value
          }), Rk
        }
        return {
          status: "valid",
          value: kk.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Dm(kk, mk) {
      return new am({
        values: kk,
        typeName: Fm.ZodEnum,
        ...Ok(mk)
      })
    }
    um.create = (kk, mk) => new um({
      value: kk,
      typeName: Fm.ZodLiteral,
      ...Ok(mk)
    });
    class am extends Kk {
      constructor() {
        super(...arguments), ak.set(this, void 0)
      }
      _parse(kk) {
        if ("string" !== typeof kk.data) {
          const mk = this._getOrReturnCtx(kk),
            Gk = this._def.values;
          return qk(mk, {
            expected: Jk.joinValues(Gk),
            received: mk.parsedType,
            code: ek.invalid_type
          }), Rk
        }
        if (Sk(this, ak) || uk(this, ak, new Set(this._def.values)), !Sk(this, ak).has(kk.data)) {
          const mk = this._getOrReturnCtx(kk),
            Gk = this._def.values;
          return qk(mk, {
            received: mk.data,
            code: ek.invalid_enum_value,
            options: Gk
          }), Rk
        }
        return Lk(kk.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const kk = {};
        for (const mk of this._def.values) kk[mk] = mk;
        return kk
      }
      get Values() {
        const kk = {};
        for (const mk of this._def.values) kk[mk] = mk;
        return kk
      }
      get Enum() {
        const kk = {};
        for (const mk of this._def.values) kk[mk] = mk;
        return kk
      }
      extract(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return am.create(kk, {
          ...this._def,
          ...mk
        })
      }
      exclude(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return am.create(this.options.filter((mk => !kk.includes(mk))), {
          ...this._def,
          ...mk
        })
      }
    }
    ak = new WeakMap, am.create = Dm;
    class wm extends Kk {
      constructor() {
        super(...arguments), wk.set(this, void 0)
      }
      _parse(kk) {
        const mk = Jk.getValidEnumValues(this._def.values),
          Gk = this._getOrReturnCtx(kk);
        if (Gk.parsedType !== Mk.string && Gk.parsedType !== Mk.number) {
          const kk = Jk.objectValues(mk);
          return qk(Gk, {
            expected: Jk.joinValues(kk),
            received: Gk.parsedType,
            code: ek.invalid_type
          }), Rk
        }
        if (Sk(this, wk) || uk(this, wk, new Set(Jk.getValidEnumValues(this._def.values))), !Sk(this, wk).has(kk.data)) {
          const kk = Jk.objectValues(mk);
          return qk(Gk, {
            received: Gk.data,
            code: ek.invalid_enum_value,
            options: kk
          }), Rk
        }
        return Lk(kk.data)
      }
      get enum() {
        return this._def.values
      }
    }
    wk = new WeakMap, wm.create = (kk, mk) => new wm({
      values: kk,
      typeName: Fm.ZodNativeEnum,
      ...Ok(mk)
    });
    class Em extends Kk {
      unwrap() {
        return this._def.type
      }
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk);
        if (mk.parsedType !== Mk.promise && !1 === mk.common.async) return qk(mk, {
          code: ek.invalid_type,
          expected: Mk.promise,
          received: mk.parsedType
        }), Rk;
        const Gk = mk.parsedType === Mk.promise ? mk.data : Promise.resolve(mk.data);
        return Lk(Gk.then((kk => this._def.type.parseAsync(kk, {
          path: mk.path,
          errorMap: mk.common.contextualErrorMap
        }))))
      }
    }
    Em.create = (kk, mk) => new Em({
      type: kk,
      typeName: Fm.ZodPromise,
      ...Ok(mk)
    });
    class Ym extends Kk {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Fm.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk), Qk = this._def.effect || null, hk = {
          addIssue: kk => {
            qk(Gk, kk), kk.fatal ? mk.abort() : mk.kE()
          },
          get path() {
            return Gk.path
          }
        };
        if (hk.addIssue = hk.addIssue.bind(hk), "preprocess" === Qk.type) {
          const kk = Qk.transform(Gk.data, hk);
          if (Gk.common.async) return Promise.resolve(kk).then((async kk => {
            if ("aborted" === mk.value) return Rk;
            const Qk = await this._def.schema._parseAsync({
              data: kk,
              path: Gk.path,
              parent: Gk
            });
            return "aborted" === Qk.status ? Rk : "kE" === Qk.status || "kE" === mk.value ? Pk(Qk.value) : Qk
          }));
          {
            if ("aborted" === mk.value) return Rk;
            const Qk = this._def.schema._parseSync({
              data: kk,
              path: Gk.path,
              parent: Gk
            });
            return "aborted" === Qk.status ? Rk : "kE" === Qk.status || "kE" === mk.value ? Pk(Qk.value) : Qk
          }
        }
        if ("refinement" === Qk.type) {
          const kk = kk => {
            const mk = Qk.refinement(kk, hk);
            if (Gk.common.async) return Promise.resolve(mk);
            if (mk instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return kk
          };
          if (!1 === Gk.common.async) {
            const Qk = this._def.schema._parseSync({
              data: Gk.data,
              path: Gk.path,
              parent: Gk
            });
            return "aborted" === Qk.status ? Rk : ("kE" === Qk.status && mk.kE(), kk(Qk.value), {
              status: mk.value,
              value: Qk.value
            })
          }
          return this._def.schema._parseAsync({
            data: Gk.data,
            path: Gk.path,
            parent: Gk
          }).then((Gk => "aborted" === Gk.status ? Rk : ("kE" === Gk.status && mk.kE(), kk(Gk.value).then((() => ({
            status: mk.value,
            value: Gk.value
          }))))))
        }
        if ("transform" === Qk.type) {
          if (!1 === Gk.common.async) {
            const kk = this._def.schema._parseSync({
              data: Gk.data,
              path: Gk.path,
              parent: Gk
            });
            if (!Tk(kk)) return kk;
            const ck = Qk.transform(kk.value, hk);
            if (ck instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: mk.value,
              value: ck
            }
          }
          return this._def.schema._parseAsync({
            data: Gk.data,
            path: Gk.path,
            parent: Gk
          }).then((kk => Tk(kk) ? Promise.resolve(Qk.transform(kk.value, hk)).then((kk => ({
            status: mk.value,
            value: kk
          }))) : kk))
        }
        Jk.assertNever(Qk)
      }
    }
    Ym.create = (kk, mk, Gk) => new Ym({
      schema: kk,
      typeName: Fm.ZodEffects,
      effect: mk,
      ...Ok(Gk)
    }), Ym.createWithPreprocess = (kk, mk, Gk) => new Ym({
      schema: mk,
      effect: {
        type: "preprocess",
        transform: kk
      },
      typeName: Fm.ZodEffects,
      ...Ok(Gk)
    });
    class Om extends Kk {
      _parse(kk) {
        return this._getType(kk) === Mk.undefined ? Lk(void 0) : this._def.innerType._parse(kk)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Om.create = (kk, mk) => new Om({
      innerType: kk,
      typeName: Fm.ZodOptional,
      ...Ok(mk)
    });
    class Km extends Kk {
      _parse(kk) {
        return this._getType(kk) === Mk.null ? Lk(null) : this._def.innerType._parse(kk)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Km.create = (kk, mk) => new Km({
      innerType: kk,
      typeName: Fm.ZodNullable,
      ...Ok(mk)
    });
    class bm extends Kk {
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk);
        let Gk = mk.data;
        return mk.parsedType === Mk.undefined && (Gk = this._def.defaultValue()), this._def.innerType._parse({
          data: Gk,
          path: mk.path,
          parent: mk
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    bm.create = (kk, mk) => new bm({
      innerType: kk,
      typeName: Fm.ZodDefault,
      defaultValue: "function" === typeof mk.default ? mk.default : () => mk.default,
      ...Ok(mk)
    });
    class tm extends Kk {
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk), Gk = {
          ...mk,
          common: {
            ...mk.common,
            issues: []
          }
        }, Qk = this._def.innerType._parse({
          data: Gk.data,
          path: Gk.path,
          parent: {
            ...Gk
          }
        });
        return vk(Qk) ? Qk.then((kk => ({
          status: "valid",
          value: "valid" === kk.status ? kk.value : this._def.catchValue({
            get error() {
              return new Xk(Gk.common.issues)
            },
            input: Gk.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Qk.status ? Qk.value : this._def.catchValue({
            get error() {
              return new Xk(Gk.common.issues)
            },
            input: Gk.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    tm.create = (kk, mk) => new tm({
      innerType: kk,
      typeName: Fm.ZodCatch,
      catchValue: "function" === typeof mk.catch ? mk.catch : () => mk.catch,
      ...Ok(mk)
    });
    class Bm extends Kk {
      _parse(kk) {
        if (this._getType(kk) !== Mk.nan) {
          const mk = this._getOrReturnCtx(kk);
          return qk(mk, {
            code: ek.invalid_type,
            expected: Mk.nan,
            received: mk.parsedType
          }), Rk
        }
        return {
          status: "valid",
          value: kk.data
        }
      }
    }
    Bm.create = kk => new Bm({
      typeName: Fm.ZodNaN,
      ...Ok(kk)
    });
    const Nm = Symbol("zod_brand");
    class Wm extends Kk {
      _parse(kk) {
        const {
          ctx: mk
        } = this._processInputParams(kk), Gk = mk.data;
        return this._def.type._parse({
          data: Gk,
          path: mk.path,
          parent: mk
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Vm extends Kk {
      _parse(kk) {
        const {
          status: mk,
          ctx: Gk
        } = this._processInputParams(kk);
        if (Gk.common.async) {
          return (async () => {
            const kk = await this._def.in._parseAsync({
              data: Gk.data,
              path: Gk.path,
              parent: Gk
            });
            return "aborted" === kk.status ? Rk : "kE" === kk.status ? (mk.kE(), Pk(kk.value)) : this._def.out._parseAsync({
              data: kk.value,
              path: Gk.path,
              parent: Gk
            })
          })()
        } {
          const kk = this._def.in._parseSync({
            data: Gk.data,
            path: Gk.path,
            parent: Gk
          });
          return "aborted" === kk.status ? Rk : "kE" === kk.status ? (mk.kE(), {
            status: "kE",
            value: kk.value
          }) : this._def.out._parseSync({
            data: kk.value,
            path: Gk.path,
            parent: Gk
          })
        }
      }
      static create(kk, mk) {
        return new Vm({
          in: kk,
          out: mk,
          typeName: Fm.ZodPipeline
        })
      }
    }
    class zm extends Kk {
      _parse(kk) {
        const mk = this._def.innerType._parse(kk),
          Gk = kk => (Tk(kk) && (kk.value = Object.freeze(kk.value)), kk);
        return vk(mk) ? mk.then((kk => Gk(kk))) : Gk(mk)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Am(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gk = arguments.length > 2 ? arguments[2] : void 0;
      return kk ? Mm.create().superRefine(((Qk, hk) => {
        var ck, xk;
        if (!kk(Qk)) {
          const kk = "function" === typeof mk ? mk(Qk) : "string" === typeof mk ? {
              message: mk
            } : mk,
            Hk = null === (xk = null !== (ck = kk.fatal) && void 0 !== ck ? ck : Gk) || void 0 === xk || xk,
            Jk = "string" === typeof kk ? {
              message: kk
            } : kk;
          hk.addIssue({
            code: "custom",
            ...Jk,
            fatal: Hk
          })
        }
      })) : Mm.create()
    }
    zm.create = (kk, mk) => new zm({
      innerType: kk,
      typeName: Fm.ZodReadonly,
      ...Ok(mk)
    });
    const ym = {
      object: lm.lazycreate
    };
    var Fm;
    ! function(kk) {
      kk.ZodString = "ZodString", kk.ZodNumber = "ZodNumber", kk.ZodNaN = "ZodNaN", kk.ZodBigInt = "ZodBigInt", kk.ZodBoolean = "ZodBoolean", kk.ZodDate = "ZodDate", kk.ZodSymbol = "ZodSymbol", kk.ZodUndefined = "ZodUndefined", kk.ZodNull = "ZodNull", kk.ZodAny = "ZodAny", kk.ZodUnknown = "ZodUnknown", kk.ZodNever = "ZodNever", kk.ZodVoid = "ZodVoid", kk.ZodArray = "ZodArray", kk.ZodObject = "ZodObject", kk.ZodUnion = "ZodUnion", kk.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", kk.ZodIntersection = "ZodIntersection", kk.ZodTuple = "ZodTuple", kk.ZodRecord = "ZodRecord", kk.ZodMap = "ZodMap", kk.ZodSet = "ZodSet", kk.ZodFunction = "ZodFunction", kk.ZodLazy = "ZodLazy", kk.ZodLiteral = "ZodLiteral", kk.ZodEnum = "ZodEnum", kk.ZodEffects = "ZodEffects", kk.ZodNativeEnum = "ZodNativeEnum", kk.ZodOptional = "ZodOptional", kk.ZodNullable = "ZodNullable", kk.ZodDefault = "ZodDefault", kk.ZodCatch = "ZodCatch", kk.ZodPromise = "ZodPromise", kk.ZodBranded = "ZodBranded", kk.ZodPipeline = "ZodPipeline", kk.ZodReadonly = "ZodReadonly"
    }(Fm || (Fm = {}));
    const fm = Qm.create,
      rm = cm.create,
      sm = Bm.create,
      kG = xm.create,
      mG = Hm.create,
      GG = Jm.create,
      QG = dm.create,
      hG = Zm.create,
      cG = jm.create,
      xG = Mm.create,
      HG = nm.create,
      JG = em.create,
      dG = Xm.create,
      ZG = Um.create,
      jG = lm.create,
      MG = lm.strictCreate,
      nG = pm.create,
      eG = Cm.create,
      XG = Rm.create,
      UG = Pm.create,
      gG = Lm.create,
      lG = im.create,
      pG = Im.create,
      qG = Tm.create,
      CG = Sm.create,
      oG = um.create,
      RG = am.create,
      PG = wm.create,
      LG = Em.create,
      iG = Ym.create,
      IG = Om.create,
      TG = Km.create,
      vG = Ym.createWithPreprocess,
      SG = Vm.create,
      uG = {
        string: kk => Qm.create({
          ...kk,
          coerce: !0
        }),
        number: kk => cm.create({
          ...kk,
          coerce: !0
        }),
        boolean: kk => Hm.create({
          ...kk,
          coerce: !0
        }),
        bigint: kk => xm.create({
          ...kk,
          coerce: !0
        }),
        date: kk => Jm.create({
          ...kk,
          coerce: !0
        })
      },
      DG = Rk;
    var aG, wG = Object.freeze({
        __proto__: null,
        defaultErrorMap: Uk,
        setErrorMap: function(kk) {
          gk = kk
        },
        getErrorMap: lk,
        makeIssue: pk,
        EMPTY_PATH: [],
        addIssueToContext: qk,
        ParseStatus: Ck,
        INVALID: Rk,
        DIRTY: Pk,
        OK: Lk,
        isAborted: ik,
        isDirty: Ik,
        isValid: Tk,
        isAsync: vk,
        get util() {
          return Jk
        },
        get objectUtil() {
          return dk
        },
        ZodParsedType: Mk,
        getParsedType: nk,
        ZodType: Kk,
        datetimeRegex: mm,
        ZodString: Qm,
        ZodNumber: cm,
        ZodBigInt: xm,
        ZodBoolean: Hm,
        ZodDate: Jm,
        ZodSymbol: dm,
        ZodUndefined: Zm,
        ZodNull: jm,
        ZodAny: Mm,
        ZodUnknown: nm,
        ZodNever: em,
        ZodVoid: Xm,
        ZodArray: Um,
        ZodObject: lm,
        ZodUnion: pm,
        ZodDiscriminatedUnion: Cm,
        ZodIntersection: Rm,
        ZodTuple: Pm,
        ZodRecord: Lm,
        ZodMap: im,
        ZodSet: Im,
        ZodFunction: Tm,
        ZodLazy: Sm,
        ZodLiteral: um,
        ZodEnum: am,
        ZodNativeEnum: wm,
        ZodPromise: Em,
        ZodEffects: Ym,
        ZodTransformer: Ym,
        ZodOptional: Om,
        ZodNullable: Km,
        ZodDefault: bm,
        ZodCatch: tm,
        ZodNaN: Bm,
        BRAND: Nm,
        ZodBranded: Wm,
        ZodPipeline: Vm,
        ZodReadonly: zm,
        custom: Am,
        Schema: Kk,
        ZodSchema: Kk,
        late: ym,
        get ZodFirstPartyTypeKind() {
          return Fm
        },
        coerce: uG,
        any: xG,
        array: ZG,
        bigint: kG,
        boolean: mG,
        date: GG,
        discriminatedUnion: eG,
        effect: iG,
        enum: RG,
        function: qG,
        instanceof: function(kk) {
          return Am((mk => mk instanceof kk), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${kk.name}`
          })
        },
        intersection: XG,
        lazy: CG,
        literal: oG,
        map: lG,
        nan: sm,
        nativeEnum: PG,
        never: JG,
        null: cG,
        nullable: TG,
        number: rm,
        object: jG,
        oboolean: () => mG().optional(),
        onumber: () => rm().optional(),
        optional: IG,
        ostring: () => fm().optional(),
        pipeline: SG,
        preprocess: vG,
        promise: LG,
        record: gG,
        set: pG,
        strictObject: MG,
        string: fm,
        symbol: QG,
        transformer: iG,
        tuple: UG,
        undefined: hG,
        union: nG,
        unknown: HG,
        void: dG,
        NEVER: DG,
        ZodIssueCode: ek,
        quotelessJson: kk => JSON.stringify(kk, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Xk
      }),
      EG = {
        exports: {}
      };
    var YG = (aG || (aG = 1, function(kk) {
        var mk = function(kk) {
          var Gk = 1e7,
            Qk = 9007199254740992,
            hk = Mk(Qk),
            ck = "0123456789abcdefghijklmnopqrstuvwxyz",
            xk = "function" === typeof BigInt;

          function Hk(kk, mk, Gk, Qk) {
            return "undefined" === typeof kk ? Hk[0] : "undefined" === typeof mk || 10 === +mk && !Gk ? rk(kk) : zk(kk, mk, Gk, Qk)
          }

          function Jk(kk, mk) {
            this.value = kk, this.sign = mk, this.isSmall = !1
          }

          function dk(kk) {
            this.value = kk, this.sign = kk < 0, this.isSmall = !0
          }

          function Zk(kk) {
            this.value = kk
          }

          function jk(kk) {
            return -Qk < kk && kk < Qk
          }

          function Mk(kk) {
            return kk < 1e7 ? [kk] : kk < 1e14 ? [kk % 1e7, Math.floor(kk / 1e7)] : [kk % 1e7, Math.floor(kk / 1e7) % 1e7, Math.floor(kk / 1e14)]
          }

          function nk(kk) {
            ek(kk);
            var mk = kk.length;
            if (mk < 4 && uk(kk, hk) < 0) switch (mk) {
              case 0:
                return 0;
              case 1:
                return kk[0];
              case 2:
                return kk[0] + kk[1] * Gk;
              default:
                return kk[0] + (kk[1] + kk[2] * Gk) * Gk
            }
            return kk
          }

          function ek(kk) {
            for (var mk = kk.length; 0 === kk[--mk];);
            kk.length = mk + 1
          }

          function Xk(kk) {
            for (var mk = new Array(kk), Gk = -1; ++Gk < kk;) mk[Gk] = 0;
            return mk
          }

          function Uk(kk) {
            return kk > 0 ? Math.floor(kk) : Math.ceil(kk)
          }

          function gk(kk, mk) {
            var Qk, hk, ck = kk.length,
              xk = mk.length,
              Hk = new Array(ck),
              Jk = 0,
              dk = Gk;
            for (hk = 0; hk < xk; hk++) Jk = (Qk = kk[hk] + mk[hk] + Jk) >= dk ? 1 : 0, Hk[hk] = Qk - Jk * dk;
            for (; hk < ck;) Jk = (Qk = kk[hk] + Jk) === dk ? 1 : 0, Hk[hk++] = Qk - Jk * dk;
            return Jk > 0 && Hk.push(Jk), Hk
          }

          function lk(kk, mk) {
            return kk.length >= mk.length ? gk(kk, mk) : gk(mk, kk)
          }

          function pk(kk, mk) {
            var Qk, hk, ck = kk.length,
              xk = new Array(ck),
              Hk = Gk;
            for (hk = 0; hk < ck; hk++) Qk = kk[hk] - Hk + mk, mk = Math.floor(Qk / Hk), xk[hk] = Qk - mk * Hk, mk += 1;
            for (; mk > 0;) xk[hk++] = mk % Hk, mk = Math.floor(mk / Hk);
            return xk
          }

          function qk(kk, mk) {
            var Qk, hk, ck = kk.length,
              xk = mk.length,
              Hk = new Array(ck),
              Jk = 0,
              dk = Gk;
            for (Qk = 0; Qk < xk; Qk++)(hk = kk[Qk] - Jk - mk[Qk]) < 0 ? (hk += dk, Jk = 1) : Jk = 0, Hk[Qk] = hk;
            for (Qk = xk; Qk < ck; Qk++) {
              if (!((hk = kk[Qk] - Jk) < 0)) {
                Hk[Qk++] = hk;
                break
              }
              hk += dk, Hk[Qk] = hk
            }
            for (; Qk < ck; Qk++) Hk[Qk] = kk[Qk];
            return ek(Hk), Hk
          }

          function Ck(kk, mk, Qk) {
            var hk, ck, xk = kk.length,
              Hk = new Array(xk),
              Zk = -mk,
              jk = Gk;
            for (hk = 0; hk < xk; hk++) ck = kk[hk] + Zk, Zk = Math.floor(ck / jk), ck %= jk, Hk[hk] = ck < 0 ? ck + jk : ck;
            return "number" === typeof(Hk = nk(Hk)) ? (Qk && (Hk = -Hk), new dk(Hk)) : new Jk(Hk, Qk)
          }

          function Rk(kk, mk) {
            var Qk, hk, ck, xk, Hk = kk.length,
              Jk = mk.length,
              dk = Xk(Hk + Jk),
              Zk = Gk;
            for (ck = 0; ck < Hk; ++ck) {
              xk = kk[ck];
              for (var jk = 0; jk < Jk; ++jk) Qk = xk * mk[jk] + dk[ck + jk], hk = Math.floor(Qk / Zk), dk[ck + jk] = Qk - hk * Zk, dk[ck + jk + 1] += hk
            }
            return ek(dk), dk
          }

          function Pk(kk, mk) {
            var Qk, hk, ck = kk.length,
              xk = new Array(ck),
              Hk = Gk,
              Jk = 0;
            for (hk = 0; hk < ck; hk++) Qk = kk[hk] * mk + Jk, Jk = Math.floor(Qk / Hk), xk[hk] = Qk - Jk * Hk;
            for (; Jk > 0;) xk[hk++] = Jk % Hk, Jk = Math.floor(Jk / Hk);
            return xk
          }

          function Lk(kk, mk) {
            for (var Gk = []; mk-- > 0;) Gk.push(0);
            return Gk.concat(kk)
          }

          function ik(kk, mk) {
            var Gk = Math.max(kk.length, mk.length);
            if (Gk <= 30) return Rk(kk, mk);
            Gk = Math.ceil(Gk / 2);
            var Qk = kk.slice(Gk),
              hk = kk.slice(0, Gk),
              ck = mk.slice(Gk),
              xk = mk.slice(0, Gk),
              Hk = ik(hk, xk),
              Jk = ik(Qk, ck),
              dk = ik(lk(hk, Qk), lk(xk, ck)),
              Zk = lk(lk(Hk, Lk(qk(qk(dk, Hk), Jk), Gk)), Lk(Jk, 2 * Gk));
            return ek(Zk), Zk
          }

          function Ik(kk, mk, Qk) {
            return new Jk(kk < Gk ? Pk(mk, kk) : Rk(mk, Mk(kk)), Qk)
          }

          function Tk(kk) {
            var mk, Qk, hk, ck, xk = kk.length,
              Hk = Xk(xk + xk),
              Jk = Gk;
            for (hk = 0; hk < xk; hk++) {
              Qk = 0 - (ck = kk[hk]) * ck;
              for (var dk = hk; dk < xk; dk++) mk = ck * kk[dk] * 2 + Hk[hk + dk] + Qk, Qk = Math.floor(mk / Jk), Hk[hk + dk] = mk - Qk * Jk;
              Hk[hk + xk] = Qk
            }
            return ek(Hk), Hk
          }

          function vk(kk, mk) {
            var Qk, hk, ck, xk, Hk = kk.length,
              Jk = Xk(Hk),
              dk = Gk;
            for (ck = 0, Qk = Hk - 1; Qk >= 0; --Qk) ck = (xk = ck * dk + kk[Qk]) - (hk = Uk(xk / mk)) * mk, Jk[Qk] = 0 | hk;
            return [Jk, 0 | ck]
          }

          function Sk(kk, mk) {
            var Qk, hk = rk(mk);
            if (xk) return [new Zk(kk.value / hk.value), new Zk(kk.value % hk.value)];
            var ck, jk = kk.value,
              gk = hk.value;
            if (0 === gk) throw new Error("Cannot divide by zero");
            if (kk.isSmall) return hk.isSmall ? [new dk(Uk(jk / gk)), new dk(jk % gk)] : [Hk[0], kk];
            if (hk.isSmall) {
              if (1 === gk) return [kk, Hk[0]];
              if (-1 == gk) return [kk.mq(), Hk[0]];
              var lk = Math.abs(gk);
              if (lk < Gk) {
                ck = nk((Qk = vk(jk, lk))[0]);
                var pk = Qk[1];
                return kk.sign && (pk = -pk), "number" === typeof ck ? (kk.sign !== hk.sign && (ck = -ck), [new dk(ck), new dk(pk)]) : [new Jk(ck, kk.sign !== hk.sign), new dk(pk)]
              }
              gk = Mk(lk)
            }
            var Ck = uk(jk, gk);
            if (-1 === Ck) return [Hk[0], kk];
            if (0 === Ck) return [Hk[kk.sign === hk.sign ? 1 : -1], Hk[0]];
            Qk = jk.length + gk.length <= 200 ? function(kk, mk) {
              var Qk, hk, ck, xk, Hk, Jk, dk, Zk = kk.length,
                jk = mk.length,
                Mk = Gk,
                ek = Xk(mk.length),
                Uk = mk[jk - 1],
                gk = Math.ceil(Mk / (2 * Uk)),
                lk = Pk(kk, gk),
                pk = Pk(mk, gk);
              for (lk.length <= Zk && lk.push(0), pk.push(0), Uk = pk[jk - 1], hk = Zk - jk; hk >= 0; hk--) {
                for (Qk = Mk - 1, lk[hk + jk] !== Uk && (Qk = Math.floor((lk[hk + jk] * Mk + lk[hk + jk - 1]) / Uk)), ck = 0, xk = 0, Jk = pk.length, Hk = 0; Hk < Jk; Hk++) ck += Qk * pk[Hk], dk = Math.floor(ck / Mk), xk += lk[hk + Hk] - (ck - dk * Mk), ck = dk, xk < 0 ? (lk[hk + Hk] = xk + Mk, xk = -1) : (lk[hk + Hk] = xk, xk = 0);
                for (; 0 !== xk;) {
                  for (Qk -= 1, ck = 0, Hk = 0; Hk < Jk; Hk++)(ck += lk[hk + Hk] - Mk + pk[Hk]) < 0 ? (lk[hk + Hk] = ck + Mk, ck = 0) : (lk[hk + Hk] = ck, ck = 1);
                  xk += ck
                }
                ek[hk] = Qk
              }
              return lk = vk(lk, gk)[0], [nk(ek), nk(lk)]
            }(jk, gk) : function(kk, mk) {
              for (var Qk, hk, ck, xk, Hk, Jk = kk.length, dk = mk.length, Zk = [], jk = [], Mk = Gk; Jk;)
                if (jk.unshift(kk[--Jk]), ek(jk), uk(jk, mk) < 0) Zk.push(0);
                else {
                  ck = jk[(hk = jk.length) - 1] * Mk + jk[hk - 2], xk = mk[dk - 1] * Mk + mk[dk - 2], hk > dk && (ck = (ck + 1) * Mk), Qk = Math.ceil(ck / xk);
                  do {
                    if (uk(Hk = Pk(mk, Qk), jk) <= 0) break;
                    Qk--
                  } while (Qk);
                  Zk.push(Qk), jk = qk(jk, Hk)
                } return Zk.reverse(), [nk(Zk), nk(jk)]
            }(jk, gk), ck = Qk[0];
            var Rk = kk.sign !== hk.sign,
              Lk = Qk[1],
              ik = kk.sign;
            return "number" === typeof ck ? (Rk && (ck = -ck), ck = new dk(ck)) : ck = new Jk(ck, Rk), "number" === typeof Lk ? (ik && (Lk = -Lk), Lk = new dk(Lk)) : Lk = new Jk(Lk, ik), [ck, Lk]
          }

          function uk(kk, mk) {
            if (kk.length !== mk.length) return kk.length > mk.length ? 1 : -1;
            for (var Gk = kk.length - 1; Gk >= 0; Gk--)
              if (kk[Gk] !== mk[Gk]) return kk[Gk] > mk[Gk] ? 1 : -1;
            return 0
          }

          function Dk(kk) {
            var mk = kk.abs();
            return !mk.isUnit() && (!!(mk.equals(2) || mk.equals(3) || mk.equals(5)) || !(mk.isEven() || mk.isDivisibleBy(3) || mk.isDivisibleBy(5)) && (!!mk.lesser(49) || void 0))
          }

          function ak(kk, Gk) {
            for (var Qk, hk, ck, xk = kk.prev(), Hk = xk, Jk = 0; Hk.isEven();) Hk = Hk.divide(2), Jk++;
            kk: for (hk = 0; hk < Gk.length; hk++)
              if (!kk.lesser(Gk[hk]) && !(ck = mk(Gk[hk]).modPow(Hk, kk)).isUnit() && !ck.equals(xk)) {
                for (Qk = Jk - 1; 0 != Qk; Qk--) {
                  if ((ck = ck.square().mod(kk)).isUnit()) return !1;
                  if (ck.equals(xk)) continue kk
                }
                return !1
              }
            return !0
          }
          Jk.prototype = Object.create(Hk.prototype), dk.prototype = Object.create(Hk.prototype), Zk.prototype = Object.create(Hk.prototype), Jk.prototype.add = function(kk) {
            var mk = rk(kk);
            if (this.sign !== mk.sign) return this.subtract(mk.mq());
            var Gk = this.value,
              Qk = mk.value;
            return mk.isSmall ? new Jk(pk(Gk, Math.abs(Qk)), this.sign) : new Jk(lk(Gk, Qk), this.sign)
          }, Jk.prototype.plus = Jk.prototype.add, dk.prototype.add = function(kk) {
            var mk = rk(kk),
              Gk = this.value;
            if (Gk < 0 !== mk.sign) return this.subtract(mk.mq());
            var Qk = mk.value;
            if (mk.isSmall) {
              if (jk(Gk + Qk)) return new dk(Gk + Qk);
              Qk = Mk(Math.abs(Qk))
            }
            return new Jk(pk(Qk, Math.abs(Gk)), Gk < 0)
          }, dk.prototype.plus = dk.prototype.add, Zk.prototype.add = function(kk) {
            return new Zk(this.value + rk(kk).value)
          }, Zk.prototype.plus = Zk.prototype.add, Jk.prototype.subtract = function(kk) {
            var mk = rk(kk);
            if (this.sign !== mk.sign) return this.add(mk.mq());
            var Gk = this.value,
              Qk = mk.value;
            return mk.isSmall ? Ck(Gk, Math.abs(Qk), this.sign) : function(kk, mk, Gk) {
              var Qk;
              return uk(kk, mk) >= 0 ? Qk = qk(kk, mk) : (Qk = qk(mk, kk), Gk = !Gk), "number" === typeof(Qk = nk(Qk)) ? (Gk && (Qk = -Qk), new dk(Qk)) : new Jk(Qk, Gk)
            }(Gk, Qk, this.sign)
          }, Jk.prototype.minus = Jk.prototype.subtract, dk.prototype.subtract = function(kk) {
            var mk = rk(kk),
              Gk = this.value;
            if (Gk < 0 !== mk.sign) return this.add(mk.mq());
            var Qk = mk.value;
            return mk.isSmall ? new dk(Gk - Qk) : Ck(Qk, Math.abs(Gk), Gk >= 0)
          }, dk.prototype.minus = dk.prototype.subtract, Zk.prototype.subtract = function(kk) {
            return new Zk(this.value - rk(kk).value)
          }, Zk.prototype.minus = Zk.prototype.subtract, Jk.prototype.mq = function() {
            return new Jk(this.value, !this.sign)
          }, dk.prototype.mq = function() {
            var kk = this.sign,
              mk = new dk(-this.value);
            return mk.sign = !kk, mk
          }, Zk.prototype.mq = function() {
            return new Zk(-this.value)
          }, Jk.prototype.abs = function() {
            return new Jk(this.value, !1)
          }, dk.prototype.abs = function() {
            return new dk(Math.abs(this.value))
          }, Zk.prototype.abs = function() {
            return new Zk(this.value >= 0 ? this.value : -this.value)
          }, Jk.prototype.multiply = function(kk) {
            var mk, Qk, hk, ck = rk(kk),
              xk = this.value,
              dk = ck.value,
              Zk = this.sign !== ck.sign;
            if (ck.isSmall) {
              if (0 === dk) return Hk[0];
              if (1 === dk) return this;
              if (-1 === dk) return this.mq();
              if ((mk = Math.abs(dk)) < Gk) return new Jk(Pk(xk, mk), Zk);
              dk = Mk(mk)
            }
            return Qk = xk.length, hk = dk.length, new Jk(-.012 * Qk - .012 * hk + 15e-6 * Qk * hk > 0 ? ik(xk, dk) : Rk(xk, dk), Zk)
          }, Jk.prototype.times = Jk.prototype.multiply, dk.prototype._multiplyBySmall = function(kk) {
            return jk(kk.value * this.value) ? new dk(kk.value * this.value) : Ik(Math.abs(kk.value), Mk(Math.abs(this.value)), this.sign !== kk.sign)
          }, Jk.prototype._multiplyBySmall = function(kk) {
            return 0 === kk.value ? Hk[0] : 1 === kk.value ? this : -1 === kk.value ? this.mq() : Ik(Math.abs(kk.value), this.value, this.sign !== kk.sign)
          }, dk.prototype.multiply = function(kk) {
            return rk(kk)._multiplyBySmall(this)
          }, dk.prototype.times = dk.prototype.multiply, Zk.prototype.multiply = function(kk) {
            return new Zk(this.value * rk(kk).value)
          }, Zk.prototype.times = Zk.prototype.multiply, Jk.prototype.square = function() {
            return new Jk(Tk(this.value), !1)
          }, dk.prototype.square = function() {
            var kk = this.value * this.value;
            return jk(kk) ? new dk(kk) : new Jk(Tk(Mk(Math.abs(this.value))), !1)
          }, Zk.prototype.square = function(kk) {
            return new Zk(this.value * this.value)
          }, Jk.prototype.divmod = function(kk) {
            var mk = Sk(this, kk);
            return {
              quotient: mk[0],
              remainder: mk[1]
            }
          }, Zk.prototype.divmod = dk.prototype.divmod = Jk.prototype.divmod, Jk.prototype.divide = function(kk) {
            return Sk(this, kk)[0]
          }, Zk.prototype.over = Zk.prototype.divide = function(kk) {
            return new Zk(this.value / rk(kk).value)
          }, dk.prototype.over = dk.prototype.divide = Jk.prototype.over = Jk.prototype.divide, Jk.prototype.mod = function(kk) {
            return Sk(this, kk)[1]
          }, Zk.prototype.mod = Zk.prototype.remainder = function(kk) {
            return new Zk(this.value % rk(kk).value)
          }, dk.prototype.remainder = dk.prototype.mod = Jk.prototype.remainder = Jk.prototype.mod, Jk.prototype.pow = function(kk) {
            var mk, Gk, Qk, hk = rk(kk),
              ck = this.value,
              xk = hk.value;
            if (0 === xk) return Hk[1];
            if (0 === ck) return Hk[0];
            if (1 === ck) return Hk[1];
            if (-1 === ck) return hk.isEven() ? Hk[1] : Hk[-1];
            if (hk.sign) return Hk[0];
            if (!hk.isSmall) throw new Error("The exponent " + hk.toString() + " is too large.");
            if (this.isSmall && jk(mk = Math.pow(ck, xk))) return new dk(Uk(mk));
            for (Gk = this, Qk = Hk[1]; !0 & xk && (Qk = Qk.times(Gk), --xk), 0 !== xk;) xk /= 2, Gk = Gk.square();
            return Qk
          }, dk.prototype.pow = Jk.prototype.pow, Zk.prototype.pow = function(kk) {
            var mk = rk(kk),
              Gk = this.value,
              Qk = mk.value,
              hk = BigInt(0),
              ck = BigInt(1),
              xk = BigInt(2);
            if (Qk === hk) return Hk[1];
            if (Gk === hk) return Hk[0];
            if (Gk === ck) return Hk[1];
            if (Gk === BigInt(-1)) return mk.isEven() ? Hk[1] : Hk[-1];
            if (mk.isNegative()) return new Zk(hk);
            for (var Jk = this, dk = Hk[1];
              (Qk & ck) === ck && (dk = dk.times(Jk), --Qk), Qk !== hk;) Qk /= xk, Jk = Jk.square();
            return dk
          }, Jk.prototype.modPow = function(kk, mk) {
            if (kk = rk(kk), (mk = rk(mk)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Gk = Hk[1],
              Qk = this.mod(mk);
            for (kk.isNegative() && (kk = kk.multiply(Hk[-1]), Qk = Qk.modInv(mk)); kk.isPositive();) {
              if (Qk.isZero()) return Hk[0];
              kk.isOdd() && (Gk = Gk.multiply(Qk).mod(mk)), kk = kk.divide(2), Qk = Qk.square().mod(mk)
            }
            return Gk
          }, Zk.prototype.modPow = dk.prototype.modPow = Jk.prototype.modPow, Jk.prototype.compareAbs = function(kk) {
            var mk = rk(kk),
              Gk = this.value,
              Qk = mk.value;
            return mk.isSmall ? 1 : uk(Gk, Qk)
          }, dk.prototype.compareAbs = function(kk) {
            var mk = rk(kk),
              Gk = Math.abs(this.value),
              Qk = mk.value;
            return mk.isSmall ? Gk === (Qk = Math.abs(Qk)) ? 0 : Gk > Qk ? 1 : -1 : -1
          }, Zk.prototype.compareAbs = function(kk) {
            var mk = this.value,
              Gk = rk(kk).value;
            return (mk = mk >= 0 ? mk : -mk) === (Gk = Gk >= 0 ? Gk : -Gk) ? 0 : mk > Gk ? 1 : -1
          }, Jk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var mk = rk(kk),
              Gk = this.value,
              Qk = mk.value;
            return this.sign !== mk.sign ? mk.sign ? 1 : -1 : mk.isSmall ? this.sign ? -1 : 1 : uk(Gk, Qk) * (this.sign ? -1 : 1)
          }, Jk.prototype.compareTo = Jk.prototype.compare, dk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var mk = rk(kk),
              Gk = this.value,
              Qk = mk.value;
            return mk.isSmall ? Gk == Qk ? 0 : Gk > Qk ? 1 : -1 : Gk < 0 !== mk.sign ? Gk < 0 ? -1 : 1 : Gk < 0 ? 1 : -1
          }, dk.prototype.compareTo = dk.prototype.compare, Zk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var mk = this.value,
              Gk = rk(kk).value;
            return mk === Gk ? 0 : mk > Gk ? 1 : -1
          }, Zk.prototype.compareTo = Zk.prototype.compare, Jk.prototype.equals = function(kk) {
            return 0 === this.compare(kk)
          }, Zk.prototype.eq = Zk.prototype.equals = dk.prototype.eq = dk.prototype.equals = Jk.prototype.eq = Jk.prototype.equals, Jk.prototype.notEquals = function(kk) {
            return 0 !== this.compare(kk)
          }, Zk.prototype.neq = Zk.prototype.notEquals = dk.prototype.neq = dk.prototype.notEquals = Jk.prototype.neq = Jk.prototype.notEquals, Jk.prototype.greater = function(kk) {
            return this.compare(kk) > 0
          }, Zk.prototype.gt = Zk.prototype.greater = dk.prototype.gt = dk.prototype.greater = Jk.prototype.gt = Jk.prototype.greater, Jk.prototype.lesser = function(kk) {
            return this.compare(kk) < 0
          }, Zk.prototype.lt = Zk.prototype.lesser = dk.prototype.lt = dk.prototype.lesser = Jk.prototype.lt = Jk.prototype.lesser, Jk.prototype.greaterOrEquals = function(kk) {
            return this.compare(kk) >= 0
          }, Zk.prototype.geq = Zk.prototype.greaterOrEquals = dk.prototype.geq = dk.prototype.greaterOrEquals = Jk.prototype.geq = Jk.prototype.greaterOrEquals, Jk.prototype.lesserOrEquals = function(kk) {
            return this.compare(kk) <= 0
          }, Zk.prototype.leq = Zk.prototype.lesserOrEquals = dk.prototype.leq = dk.prototype.lesserOrEquals = Jk.prototype.leq = Jk.prototype.lesserOrEquals, Jk.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, dk.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Zk.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Jk.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, dk.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Zk.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Jk.prototype.isPositive = function() {
            return !this.sign
          }, dk.prototype.isPositive = function() {
            return this.value > 0
          }, Zk.prototype.isPositive = dk.prototype.isPositive, Jk.prototype.isNegative = function() {
            return this.sign
          }, dk.prototype.isNegative = function() {
            return this.value < 0
          }, Zk.prototype.isNegative = dk.prototype.isNegative, Jk.prototype.isUnit = function() {
            return !1
          }, dk.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Zk.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Jk.prototype.isZero = function() {
            return !1
          }, dk.prototype.isZero = function() {
            return 0 === this.value
          }, Zk.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Jk.prototype.isDivisibleBy = function(kk) {
            var mk = rk(kk);
            return !mk.isZero() && (!!mk.isUnit() || (0 === mk.compareAbs(2) ? this.isEven() : this.mod(mk).isZero()))
          }, Zk.prototype.isDivisibleBy = dk.prototype.isDivisibleBy = Jk.prototype.isDivisibleBy, Jk.prototype.isPrime = function(Gk) {
            var Qk = Dk(this);
            if (Qk !== kk) return Qk;
            var hk = this.abs(),
              ck = hk.bitLength();
            if (ck <= 64) return ak(hk, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var xk = Math.log(2) * ck.toJSNumber(), Hk = Math.ceil(!0 === Gk ? 2 * Math.pow(xk, 2) : xk), Jk = [], dk = 0; dk < Hk; dk++) Jk.push(mk(dk + 2));
            return ak(hk, Jk)
          }, Zk.prototype.isPrime = dk.prototype.isPrime = Jk.prototype.isPrime, Jk.prototype.isProbablePrime = function(Gk, Qk) {
            var hk = Dk(this);
            if (hk !== kk) return hk;
            for (var ck = this.abs(), xk = Gk === kk ? 5 : Gk, Hk = [], Jk = 0; Jk < xk; Jk++) Hk.push(mk.randBetween(2, ck.minus(2), Qk));
            return ak(ck, Hk)
          }, Zk.prototype.isProbablePrime = dk.prototype.isProbablePrime = Jk.prototype.isProbablePrime, Jk.prototype.modInv = function(kk) {
            for (var Gk, Qk, hk, ck = mk.zero, xk = mk.one, Hk = rk(kk), Jk = this.abs(); !Jk.isZero();) Gk = Hk.divide(Jk), Qk = ck, hk = Hk, ck = xk, Hk = Jk, xk = Qk.subtract(Gk.multiply(xk)), Jk = hk.subtract(Gk.multiply(Jk));
            if (!Hk.isUnit()) throw new Error(this.toString() + " and " + kk.toString() + " are not co-prime");
            return -1 === ck.compare(0) && (ck = ck.add(kk)), this.isNegative() ? ck.mq() : ck
          }, Zk.prototype.modInv = dk.prototype.modInv = Jk.prototype.modInv, Jk.prototype.next = function() {
            var kk = this.value;
            return this.sign ? Ck(kk, 1, this.sign) : new Jk(pk(kk, 1), this.sign)
          }, dk.prototype.next = function() {
            var kk = this.value;
            return kk + 1 < Qk ? new dk(kk + 1) : new Jk(hk, !1)
          }, Zk.prototype.next = function() {
            return new Zk(this.value + BigInt(1))
          }, Jk.prototype.prev = function() {
            var kk = this.value;
            return this.sign ? new Jk(pk(kk, 1), !0) : Ck(kk, 1, this.sign)
          }, dk.prototype.prev = function() {
            var kk = this.value;
            return kk - 1 > -Qk ? new dk(kk - 1) : new Jk(hk, !0)
          }, Zk.prototype.prev = function() {
            return new Zk(this.value - BigInt(1))
          };
          for (var wk = [1]; 2 * wk[wk.length - 1] <= Gk;) wk.push(2 * wk[wk.length - 1]);
          var Ek = wk.length,
            Yk = wk[Ek - 1];

          function Ok(kk) {
            return Math.abs(kk) <= Gk
          }

          function Kk(kk, Gk, Qk) {
            Gk = rk(Gk);
            for (var hk = kk.isNegative(), ck = Gk.isNegative(), xk = hk ? kk.not() : kk, Hk = ck ? Gk.not() : Gk, Jk = 0, dk = 0, Zk = null, jk = null, Mk = []; !xk.isZero() || !Hk.isZero();) Jk = (Zk = Sk(xk, Yk))[1].toJSNumber(), hk && (Jk = Yk - 1 - Jk), dk = (jk = Sk(Hk, Yk))[1].toJSNumber(), ck && (dk = Yk - 1 - dk), xk = Zk[0], Hk = jk[0], Mk.push(Qk(Jk, dk));
            for (var nk = 0 !== Qk(hk ? 1 : 0, ck ? 1 : 0) ? mk(-1) : mk(0), ek = Mk.length - 1; ek >= 0; ek -= 1) nk = nk.multiply(Yk).add(mk(Mk[ek]));
            return nk
          }
          Jk.prototype.shiftLeft = function(kk) {
            var mk = rk(kk).toJSNumber();
            if (!Ok(mk)) throw new Error(String(mk) + " is too large for shifting.");
            if (mk < 0) return this.shiftRight(-mk);
            var Gk = this;
            if (Gk.isZero()) return Gk;
            for (; mk >= Ek;) Gk = Gk.multiply(Yk), mk -= Ek - 1;
            return Gk.multiply(wk[mk])
          }, Zk.prototype.shiftLeft = dk.prototype.shiftLeft = Jk.prototype.shiftLeft, Jk.prototype.shiftRight = function(kk) {
            var mk, Gk = rk(kk).toJSNumber();
            if (!Ok(Gk)) throw new Error(String(Gk) + " is too large for shifting.");
            if (Gk < 0) return this.shiftLeft(-Gk);
            for (var Qk = this; Gk >= Ek;) {
              if (Qk.isZero() || Qk.isNegative() && Qk.isUnit()) return Qk;
              Qk = (mk = Sk(Qk, Yk))[1].isNegative() ? mk[0].prev() : mk[0], Gk -= Ek - 1
            }
            return (mk = Sk(Qk, wk[Gk]))[1].isNegative() ? mk[0].prev() : mk[0]
          }, Zk.prototype.shiftRight = dk.prototype.shiftRight = Jk.prototype.shiftRight, Jk.prototype.not = function() {
            return this.mq().prev()
          }, Zk.prototype.not = dk.prototype.not = Jk.prototype.not, Jk.prototype.and = function(kk) {
            return Kk(this, kk, (function(kk, mk) {
              return kk & mk
            }))
          }, Zk.prototype.and = dk.prototype.and = Jk.prototype.and, Jk.prototype.or = function(kk) {
            return Kk(this, kk, (function(kk, mk) {
              return kk | mk
            }))
          }, Zk.prototype.or = dk.prototype.or = Jk.prototype.or, Jk.prototype.xor = function(kk) {
            return Kk(this, kk, (function(kk, mk) {
              return kk ^ mk
            }))
          }, Zk.prototype.xor = dk.prototype.xor = Jk.prototype.xor;
          var bk = 1 << 30;

          function tk(kk) {
            var mk = kk.value,
              Qk = "number" === typeof mk ? mk | bk : "bigint" === typeof mk ? mk | BigInt(bk) : mk[0] + mk[1] * Gk | 1073758208;
            return Qk & -Qk
          }

          function Bk(kk, Gk) {
            if (Gk.compareTo(kk) <= 0) {
              var Qk = Bk(kk, Gk.square(Gk)),
                hk = Qk.p,
                ck = Qk.e,
                xk = hk.multiply(Gk);
              return xk.compareTo(kk) <= 0 ? {
                p: xk,
                e: 2 * ck + 1
              } : {
                p: hk,
                e: 2 * ck
              }
            }
            return {
              p: mk(1),
              e: 0
            }
          }

          function Nk(kk, mk) {
            return kk = rk(kk), mk = rk(mk), kk.greater(mk) ? kk : mk
          }

          function Wk(kk, mk) {
            return kk = rk(kk), mk = rk(mk), kk.lesser(mk) ? kk : mk
          }

          function Vk(kk, mk) {
            if (kk = rk(kk).abs(), mk = rk(mk).abs(), kk.equals(mk)) return kk;
            if (kk.isZero()) return mk;
            if (mk.isZero()) return kk;
            for (var Gk, Qk, hk = Hk[1]; kk.isEven() && mk.isEven();) Gk = Wk(tk(kk), tk(mk)), kk = kk.divide(Gk), mk = mk.divide(Gk), hk = hk.multiply(Gk);
            for (; kk.isEven();) kk = kk.divide(tk(kk));
            do {
              for (; mk.isEven();) mk = mk.divide(tk(mk));
              kk.greater(mk) && (Qk = mk, mk = kk, kk = Qk), mk = mk.subtract(kk)
            } while (!mk.isZero());
            return hk.isUnit() ? kk : kk.multiply(hk)
          }
          Jk.prototype.bitLength = function() {
            var kk = this;
            return kk.compareTo(mk(0)) < 0 && (kk = kk.mq().subtract(mk(1))), 0 === kk.compareTo(mk(0)) ? mk(0) : mk(Bk(kk, mk(2)).e).add(mk(1))
          }, Zk.prototype.bitLength = dk.prototype.bitLength = Jk.prototype.bitLength;
          var zk = function(kk, mk, Gk, Qk) {
            Gk = Gk || ck, kk = String(kk), Qk || (kk = kk.toLowerCase(), Gk = Gk.toLowerCase());
            var hk, xk = kk.length,
              Hk = Math.abs(mk),
              Jk = {};
            for (hk = 0; hk < Gk.length; hk++) Jk[Gk[hk]] = hk;
            for (hk = 0; hk < xk; hk++)
              if ("-" !== (jk = kk[hk]) && jk in Jk && Jk[jk] >= Hk) {
                if ("1" === jk && 1 === Hk) continue;
                throw new Error(jk + " is not a valid digit in base " + mk + ".")
              } mk = rk(mk);
            var dk = [],
              Zk = "-" === kk[0];
            for (hk = Zk ? 1 : 0; hk < kk.length; hk++) {
              var jk;
              if ((jk = kk[hk]) in Jk) dk.push(rk(Jk[jk]));
              else {
                if ("<" !== jk) throw new Error(jk + " is not a valid character");
                var Mk = hk;
                do {
                  hk++
                } while (">" !== kk[hk] && hk < kk.length);
                dk.push(rk(kk.slice(Mk + 1, hk)))
              }
            }
            return Ak(dk, mk, Zk)
          };

          function Ak(kk, mk, Gk) {
            var Qk, hk = Hk[0],
              ck = Hk[1];
            for (Qk = kk.length - 1; Qk >= 0; Qk--) hk = hk.add(kk[Qk].times(ck)), ck = ck.times(mk);
            return Gk ? hk.mq() : hk
          }

          function yk(kk, Gk) {
            if ((Gk = mk(Gk)).isZero()) {
              if (kk.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Gk.equals(-1)) {
              if (kk.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (kk.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-kk.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Qk = Array.apply(null, Array(kk.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Qk.unshift([1]), {
                value: [].concat.apply([], Qk),
                isNegative: !1
              }
            }
            var hk = !1;
            if (kk.isNegative() && Gk.isPositive() && (hk = !0, kk = kk.abs()), Gk.isUnit()) return kk.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(kk.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: hk
            };
            for (var ck, xk = [], Hk = kk; Hk.isNegative() || Hk.compareAbs(Gk) >= 0;) {
              ck = Hk.divmod(Gk), Hk = ck.quotient;
              var Jk = ck.remainder;
              Jk.isNegative() && (Jk = Gk.minus(Jk).abs(), Hk = Hk.next()), xk.push(Jk.toJSNumber())
            }
            return xk.push(Hk.toJSNumber()), {
              value: xk.reverse(),
              isNegative: hk
            }
          }

          function Fk(kk, mk, Gk) {
            var Qk = yk(kk, mk);
            return (Qk.isNegative ? "-" : "") + Qk.value.map((function(kk) {
              return function(kk, mk) {
                return kk < (mk = mk || ck).length ? mk[kk] : "<" + kk + ">"
              }(kk, Gk)
            })).join("")
          }

          function fk(kk) {
            if (jk(+kk)) {
              var mk = +kk;
              if (mk === Uk(mk)) return xk ? new Zk(BigInt(mk)) : new dk(mk);
              throw new Error("Invalid integer: " + kk)
            }
            var Gk = "-" === kk[0];
            Gk && (kk = kk.slice(1));
            var Qk = kk.split(/e/i);
            if (Qk.length > 2) throw new Error("Invalid integer: " + Qk.join("e"));
            if (2 === Qk.length) {
              var hk = Qk[1];
              if ("+" === hk[0] && (hk = hk.slice(1)), (hk = +hk) !== Uk(hk) || !jk(hk)) throw new Error("Invalid integer: " + hk + " is not a valid exponent.");
              var ck = Qk[0],
                Hk = ck.indexOf(".");
              if (Hk >= 0 && (hk -= ck.length - Hk - 1, ck = ck.slice(0, Hk) + ck.slice(Hk + 1)), hk < 0) throw new Error("Cannot include negative exponent part for integers");
              kk = ck += new Array(hk + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(kk)) throw new Error("Invalid integer: " + kk);
            if (xk) return new Zk(BigInt(Gk ? "-" + kk : kk));
            for (var Mk = [], nk = kk.length, Xk = nk - 7; nk > 0;) Mk.push(+kk.slice(Xk, nk)), (Xk -= 7) < 0 && (Xk = 0), nk -= 7;
            return ek(Mk), new Jk(Mk, Gk)
          }

          function rk(kk) {
            return "number" === typeof kk ? function(kk) {
              if (xk) return new Zk(BigInt(kk));
              if (jk(kk)) {
                if (kk !== Uk(kk)) throw new Error(kk + " is not an integer.");
                return new dk(kk)
              }
              return fk(kk.toString())
            }(kk) : "string" === typeof kk ? fk(kk) : "bigint" === typeof kk ? new Zk(kk) : kk
          }
          Jk.prototype.toArray = function(kk) {
            return yk(this, kk)
          }, dk.prototype.toArray = function(kk) {
            return yk(this, kk)
          }, Zk.prototype.toArray = function(kk) {
            return yk(this, kk)
          }, Jk.prototype.toString = function(mk, Gk) {
            if (mk === kk && (mk = 10), 10 !== mk || Gk) return Fk(this, mk, Gk);
            for (var Qk, hk = this.value, ck = hk.length, xk = String(hk[--ck]); --ck >= 0;) Qk = String(hk[ck]), xk += "0000000".slice(Qk.length) + Qk;
            return (this.sign ? "-" : "") + xk
          }, dk.prototype.toString = function(mk, Gk) {
            return mk === kk && (mk = 10), 10 != mk || Gk ? Fk(this, mk, Gk) : String(this.value)
          }, Zk.prototype.toString = dk.prototype.toString, Zk.prototype.toJSON = Jk.prototype.toJSON = dk.prototype.toJSON = function() {
            return this.toString()
          }, Jk.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Jk.prototype.toJSNumber = Jk.prototype.valueOf, dk.prototype.valueOf = function() {
            return this.value
          }, dk.prototype.toJSNumber = dk.prototype.valueOf, Zk.prototype.valueOf = Zk.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var sk = 0; sk < 1e3; sk++) Hk[sk] = rk(sk), sk > 0 && (Hk[-sk] = rk(-sk));
          return Hk.one = Hk[1], Hk.zero = Hk[0], Hk.minusOne = Hk[-1], Hk.max = Nk, Hk.min = Wk, Hk.gcd = Vk, Hk.lcm = function(kk, mk) {
            return kk = rk(kk).abs(), mk = rk(mk).abs(), kk.divide(Vk(kk, mk)).multiply(mk)
          }, Hk.isInstance = function(kk) {
            return kk instanceof Jk || kk instanceof dk || kk instanceof Zk
          }, Hk.randBetween = function(kk, mk, Qk) {
            kk = rk(kk), mk = rk(mk);
            var hk = Qk || Math.random,
              ck = Wk(kk, mk),
              xk = Nk(kk, mk).subtract(ck).add(1);
            if (xk.isSmall) return ck.add(Math.floor(hk() * xk));
            for (var Jk = yk(xk, Gk).value, dk = [], Zk = !0, jk = 0; jk < Jk.length; jk++) {
              var Mk = Zk ? Jk[jk] + (jk + 1 < Jk.length ? Jk[jk + 1] / Gk : 0) : Gk,
                nk = Uk(hk() * Mk);
              dk.push(nk), nk < Jk[jk] && (Zk = !1)
            }
            return ck.add(Hk.vj(dk, Gk, !1))
          }, Hk.vj = function(kk, mk, Gk) {
            return Ak(kk.map(rk), rk(mk || 10), Gk)
          }, Hk
        }();
        kk.hasOwnProperty("exports") && (kk.exports = mk)
      }(EG)), EG.exports),
      OG = ck(YG);

    function KG(kk, mk, Gk) {
      let Qk = 0;
      for (let hk = 0; hk < Gk; hk++) {
        const Gk = kk[mk + hk];
        if (void 0 === Gk) break;
        Qk += Gk * 16 ** hk
      }
      return Qk
    }

    function bG(kk) {
      const mk = [];
      for (let Gk = 0; Gk < kk.length; Gk++) {
        let Qk = Number(kk[Gk]);
        for (let kk = 0; Qk || kk < mk.length; kk++) Qk += 10 * (mk[kk] || 0), mk[kk] = Qk % 16, Qk = (Qk - mk[kk]) / 16
      }
      return mk
    }
    class tG {
      static fromString(kk) {
        return new tG(function(kk) {
          const mk = bG(kk),
            Gk = Array(4);
          for (let Qk = 0; Qk < 4; Qk++) Gk[3 - Qk] = KG(mk, 4 * Qk, 4);
          return Gk
        }(kk), kk)
      }
      static fromBit(kk) {
        const mk = Array(4),
          Gk = Math.floor(kk / 16);
        for (let Qk = 0; Qk < 4; Qk++) mk[3 - Qk] = Qk === Gk ? 1 << kk - 16 * Gk : 0;
        return new tG(mk)
      }
      constructor(kk, mk) {
        this.parts = kk, this.str = mk
      }
      and(kk) {
        let {
          parts: mk
        } = kk;
        return new tG(this.parts.map(((kk, Gk) => kk & mk[Gk])))
      }
      or(kk) {
        let {
          parts: mk
        } = kk;
        return new tG(this.parts.map(((kk, Gk) => kk | mk[Gk])))
      }
      xor(kk) {
        let {
          parts: mk
        } = kk;
        return new tG(this.parts.map(((kk, Gk) => kk ^ mk[Gk])))
      }
      not() {
        return new tG(this.parts.map((kk => ~kk)))
      }
      equals(kk) {
        let {
          parts: mk
        } = kk;
        return this.parts.every(((kk, Gk) => kk === mk[Gk]))
      }
      toString() {
        if (null != this.str) return this.str;
        const kk = new Array(16);
        return this.parts.forEach(((mk, Gk) => {
          const Qk = bG(mk.toString());
          for (let hk = 0; hk < 4; hk++) kk[hk + 4 * Gk] = Qk[3 - hk] || 0
        })), this.str = OG.vj(kk, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const BG = function() {
      try {
        return BigInt, !0
      } catch (kk) {
        return !1
      }
    }();
    BG && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const NG = {},
      WG = BG ? function(kk) {
        return BigInt(kk)
      } : function(kk) {
        return kk instanceof tG ? kk : ("number" === typeof kk && (kk = kk.toString()), null != NG[kk] || (NG[kk] = tG.fromString(kk)), NG[kk])
      },
      VG = WG(0),
      zG = BG ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG).and(kk)
      },
      AG = BG ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG).or(kk)
      },
      yG = BG ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG).xor(kk)
      },
      FG = BG ? function(kk, mk) {
        return kk === mk
      } : function(kk, mk) {
        return null == kk || null == mk ? kk == mk : kk.equals(mk)
      };
    var fG, rG, sG, kQ, mQ = {
      combine: function() {
        let kk = arguments.length <= 0 ? void 0 : arguments[0];
        for (let mk = 1; mk < arguments.length; mk++) kk = AG(kk, mk < 0 || arguments.length <= mk ? void 0 : arguments[mk]);
        return kk
      },
      add: function(kk, mk) {
        return mk === VG ? kk : AG(kk, mk)
      },
      remove: function(kk, mk) {
        return mk === VG ? kk : yG(kk, zG(kk, mk))
      },
      filter: zG,
      invert: BG ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VG).not()
      },
      has: function(kk, mk) {
        return FG(zG(kk, mk), mk)
      },
      hasAny: function(kk, mk) {
        return !FG(zG(kk, mk), VG)
      },
      equals: FG,
      deserialize: WG,
      getFlag: BG ? function(kk) {
        return BigInt(1) << BigInt(kk)
      } : function(kk) {
        return tG.fromBit(kk)
      }
    };
    ! function(kk) {
      kk[kk.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", kk[kk.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", kk[kk.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", kk[kk.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", kk[kk.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", kk[kk.RATELIMITED = 4002] = "RATELIMITED", kk[kk.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", kk[kk.INVALID_VERSION = 4004] = "INVALID_VERSION", kk[kk.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(fG || (fG = {})),
    function(kk) {
      kk[kk.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", kk[kk.INVALID_COMMAND = 4002] = "INVALID_COMMAND", kk[kk.INVALID_GUILD = 4003] = "INVALID_GUILD", kk[kk.INVALID_EVENT = 4004] = "INVALID_EVENT", kk[kk.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", kk[kk.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", kk[kk.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", kk[kk.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", kk[kk.INVALID_TOKEN = 4009] = "INVALID_TOKEN", kk[kk.INVALID_USER = 4010] = "INVALID_USER"
    }(rG || (rG = {})),
    function(kk) {
      kk.LANDSCAPE = "landscape", kk.PORTRAIT = "portrait"
    }(sG || (sG = {})),
    function(kk) {
      kk.MOBILE = "mobile", kk.DESKTOP = "desktop"
    }(kQ || (kQ = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: mQ.getFlag(0),
      KICK_MEMBERS: mQ.getFlag(1),
      BAN_MEMBERS: mQ.getFlag(2),
      ADMINISTRATOR: mQ.getFlag(3),
      MANAGE_CHANNELS: mQ.getFlag(4),
      MANAGE_GUILD: mQ.getFlag(5),
      ADD_REACTIONS: mQ.getFlag(6),
      VIEW_AUDIT_LOG: mQ.getFlag(7),
      PRIORITY_SPEAKER: mQ.getFlag(8),
      STREAM: mQ.getFlag(9),
      VIEW_CHANNEL: mQ.getFlag(10),
      SEND_MESSAGES: mQ.getFlag(11),
      SEND_TTS_MESSAGES: mQ.getFlag(12),
      MANAGE_MESSAGES: mQ.getFlag(13),
      EMBED_LINKS: mQ.getFlag(14),
      ATTACH_FILES: mQ.getFlag(15),
      READ_MESSAGE_HISTORY: mQ.getFlag(16),
      MENTION_EVERYONE: mQ.getFlag(17),
      USE_EXTERNAL_EMOJIS: mQ.getFlag(18),
      VIEW_GUILD_INSIGHTS: mQ.getFlag(19),
      CONNECT: mQ.getFlag(20),
      SPEAK: mQ.getFlag(21),
      MUTE_MEMBERS: mQ.getFlag(22),
      DEAFEN_MEMBERS: mQ.getFlag(23),
      MOVE_MEMBERS: mQ.getFlag(24),
      USE_VAD: mQ.getFlag(25),
      CHANGE_NICKNAME: mQ.getFlag(26),
      MANAGE_NICKNAMES: mQ.getFlag(27),
      MANAGE_ROLES: mQ.getFlag(28),
      MANAGE_WEBHOOKS: mQ.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: mQ.getFlag(30),
      USE_APPLICATION_COMMANDS: mQ.getFlag(31),
      REQUEST_TO_SPEAK: mQ.getFlag(32),
      MANAGE_EVENTS: mQ.getFlag(33),
      MANAGE_THREADS: mQ.getFlag(34),
      CREATE_PUBLIC_THREADS: mQ.getFlag(35),
      CREATE_PRIVATE_THREADS: mQ.getFlag(36),
      USE_EXTERNAL_STICKERS: mQ.getFlag(37),
      SEND_MESSAGES_IN_THREADS: mQ.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: mQ.getFlag(39),
      MODERATE_MEMBERS: mQ.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: mQ.getFlag(41),
      USE_SOUNDBOARD: mQ.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: mQ.getFlag(43),
      CREATE_EVENTS: mQ.getFlag(44),
      USE_EXTERNAL_SOUNDS: mQ.getFlag(45),
      SEND_VOICE_MESSAGES: mQ.getFlag(46),
      SEND_POLLS: mQ.getFlag(49),
      USE_EXTERNAL_APPS: mQ.getFlag(50)
    });

    function GQ(kk) {
      return vG((mk => {
        var Gk;
        const [Qk] = null !== (Gk = Object.entries(kk).find((kk => {
          let [, Gk] = kk;
          return Gk === mk
        }))) && void 0 !== Gk ? Gk : [];
        return null != mk && void 0 === Qk ? kk.UNHANDLED : mk
      }), fm().or(rm()))
    }

    function QQ(kk) {
      const mk = Am().transform((mk => {
        const Gk = kk.safeParse(mk);
        return Gk.success ? Gk.data : kk._def.defaultValue()
      }));
      return mk.overlayType = kk, mk
    }
    const hQ = wG.object({
        image_url: wG.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      cQ = wG.object({
        mediaUrl: wG.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      xQ = wG.object({
        access_token: wG.union([wG.string(), wG.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      HQ = wG.object({
        access_token: wG.string(),
        user: wG.object({
          username: wG.string(),
          discriminator: wG.string(),
          id: wG.string(),
          avatar: wG.union([wG.string(), wG.null()]).optional(),
          public_flags: wG.number(),
          global_name: wG.union([wG.string(), wG.null()]).optional()
        }),
        scopes: wG.array(QQ(wG.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(wG.literal(-1)).default(-1))),
        expires: wG.string(),
        application: wG.object({
          description: wG.string(),
          icon: wG.union([wG.string(), wG.null()]).optional(),
          id: wG.string(),
          rpc_origins: wG.array(wG.string()).optional(),
          name: wG.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      JQ = wG.object({
        participants: wG.array(wG.object({
          id: wG.string(),
          username: wG.string(),
          global_name: wG.union([wG.string(), wG.null()]).optional(),
          discriminator: wG.string(),
          avatar: wG.union([wG.string(), wG.null()]).optional(),
          flags: wG.number(),
          bot: wG.boolean(),
          avatar_decoration_data: wG.union([wG.object({
            asset: wG.union([wG.string(), wG.null()]).optional(),
            skuId: wG.string().optional(),
            expiresAt: wG.number().optional()
          }), wG.null()]).optional(),
          premium_type: wG.union([wG.number(), wG.null()]).optional(),
          nickname: wG.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      dQ = wG.object({
        command: wG.string(),
        options: wG.array(wG.object({
          name: wG.string(),
          value: wG.string()
        })).optional(),
        content: wG.string().max(2e3).optional(),
        require_launch_channel: wG.boolean().optional(),
        preview_image: wG.object({
          height: wG.number(),
          url: wG.string(),
          width: wG.number()
        }).optional(),
        components: wG.array(wG.object({
          type: wG.literal(1),
          components: wG.array(wG.object({
            type: wG.literal(2),
            style: wG.number().gte(1).lte(5),
            label: wG.string().max(80).optional(),
            custom_id: wG.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: wG.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      ZQ = wG.object({
        success: wG.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      jQ = wG.object({
        custom_id: wG.string().max(64).optional(),
        message: wG.string().max(1e3),
        link_id: wG.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      MQ = wG.object({
        success: wG.boolean(),
        didCopyLink: wG.boolean(),
        didSendMessage: wG.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      nQ = wG.object({
        relationships: wG.array(wG.object({
          type: wG.number(),
          user: wG.object({
            id: wG.string(),
            username: wG.string(),
            global_name: wG.union([wG.string(), wG.null()]).optional(),
            discriminator: wG.string(),
            avatar: wG.union([wG.string(), wG.null()]).optional(),
            flags: wG.number(),
            bot: wG.boolean(),
            avatar_decoration_data: wG.union([wG.object({
              asset: wG.union([wG.string(), wG.null()]).optional(),
              skuId: wG.string().optional(),
              expiresAt: wG.number().optional()
            }), wG.null()]).optional(),
            premium_type: wG.union([wG.number(), wG.null()]).optional()
          }),
          presence: wG.object({
            status: wG.string(),
            activity: wG.union([wG.object({
              session_id: wG.string().optional(),
              type: wG.number().optional(),
              name: wG.string(),
              url: wG.union([wG.string(), wG.null()]).optional(),
              application_id: wG.string().optional(),
              status_display_type: wG.number().optional(),
              state: wG.string().optional(),
              state_url: wG.string().optional(),
              details: wG.string().optional(),
              details_url: wG.string().optional(),
              emoji: wG.union([wG.object({
                name: wG.string(),
                id: wG.union([wG.string(), wG.null()]).optional(),
                animated: wG.union([wG.boolean(), wG.null()]).optional()
              }), wG.null()]).optional(),
              assets: wG.object({
                large_image: wG.string().optional(),
                large_text: wG.string().optional(),
                large_url: wG.string().optional(),
                small_image: wG.string().optional(),
                small_text: wG.string().optional(),
                small_url: wG.string().optional()
              }).optional(),
              timestamps: wG.object({
                start: wG.number().optional(),
                end: wG.number().optional()
              }).optional(),
              party: wG.object({
                id: wG.string().optional(),
                size: wG.array(wG.number()).min(2).max(2).optional(),
                privacy: wG.number().optional()
              }).optional(),
              secrets: wG.object({
                match: wG.string().optional(),
                join: wG.string().optional()
              }).optional(),
              sync_id: wG.string().optional(),
              created_at: wG.number().optional(),
              instance: wG.boolean().optional(),
              flags: wG.number().optional(),
              metadata: wG.object({}).optional(),
              platform: wG.string().optional(),
              supported_platforms: wG.array(wG.string()).optional(),
              buttons: wG.array(wG.string()).optional(),
              hangStatus: wG.string().optional()
            }), wG.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      eQ = wG.object({
        user_id: wG.string(),
        content: wG.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      XQ = wG.object({
        id: wG.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      UQ = wG.union([wG.object({
        id: wG.string(),
        username: wG.string(),
        global_name: wG.union([wG.string(), wG.null()]).optional(),
        discriminator: wG.string(),
        avatar: wG.union([wG.string(), wG.null()]).optional(),
        flags: wG.number(),
        bot: wG.boolean(),
        avatar_decoration_data: wG.union([wG.object({
          asset: wG.union([wG.string(), wG.null()]).optional(),
          skuId: wG.string().optional(),
          expiresAt: wG.number().optional()
        }), wG.null()]).optional(),
        premium_type: wG.union([wG.number(), wG.null()]).optional()
      }), wG.null()]),
      gQ = wG.object({
        quest_id: wG.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      lQ = wG.object({
        quest_id: wG.string(),
        is_enrolled: wG.boolean(),
        enrolled_at: wG.union([wG.string(), wG.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      pQ = wG.object({
        quest_id: wG.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      qQ = wG.object({
        success: wG.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      CQ = wG.object({
        quest_id: wG.string(),
        enrolled_at: wG.union([wG.string(), wG.null()]).optional(),
        completed_at: wG.union([wG.string(), wG.null()]).optional(),
        external_cta_url: wG.string()
      }).describe('Response for "GET_QUEST" Command'),
      oQ = wG.object({
        ticket: wG.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var RQ;
    ! function(kk) {
      kk.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", kk.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", kk.AUTHENTICATE = "AUTHENTICATE", kk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", kk.SHARE_INTERACTION = "SHARE_INTERACTION", kk.SHARE_LINK = "SHARE_LINK", kk.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", kk.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", kk.GET_USER = "GET_USER", kk.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", kk.QUEST_START_TIMER = "QUEST_START_TIMER", kk.GET_QUEST = "GET_QUEST", kk.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(RQ || (RQ = {}));
    const PQ = wG.object({}).optional().nullable(),
      LQ = wG.void(),
      iQ = {
        [RQ.INITIATE_IMAGE_UPLOAD]: {
          request: LQ,
          response: hQ
        },
        [RQ.OPEN_SHARE_MOMENT_DIALOG]: {
          request: cQ,
          response: PQ
        },
        [RQ.AUTHENTICATE]: {
          request: xQ,
          response: HQ
        },
        [RQ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: LQ,
          response: JQ
        },
        [RQ.SHARE_INTERACTION]: {
          request: dQ,
          response: ZQ
        },
        [RQ.SHARE_LINK]: {
          request: jQ,
          response: MQ
        },
        [RQ.GET_RELATIONSHIPS]: {
          request: LQ,
          response: nQ
        },
        [RQ.INVITE_USER_EMBEDDED]: {
          request: eQ,
          response: PQ
        },
        [RQ.GET_USER]: {
          request: XQ,
          response: UQ
        },
        [RQ.GET_QUEST_ENROLLMENT_STATUS]: {
          request: gQ,
          response: lQ
        },
        [RQ.QUEST_START_TIMER]: {
          request: pQ,
          response: qQ
        },
        [RQ.GET_QUEST]: {
          request: LQ,
          response: CQ
        },
        [RQ.REQUEST_PROXY_TICKET_REFRESH]: {
          request: LQ,
          response: oQ
        }
      },
      IQ = "DISPATCH";
    var TQ;
    ! function(kk) {
      kk.AUTHORIZE = "AUTHORIZE", kk.GET_GUILDS = "GET_GUILDS", kk.GET_GUILD = "GET_GUILD", kk.GET_CHANNEL = "GET_CHANNEL", kk.GET_CHANNELS = "GET_CHANNELS", kk.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", kk.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", kk.SUBSCRIBE = "SUBSCRIBE", kk.UNSUBSCRIBE = "UNSUBSCRIBE", kk.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", kk.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", kk.SET_ACTIVITY = "SET_ACTIVITY", kk.GET_SKUS = "GET_SKUS", kk.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", kk.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", kk.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", kk.START_PURCHASE = "START_PURCHASE", kk.SET_CONFIG = "SET_CONFIG", kk.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", kk.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", kk.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", kk.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", kk.CAPTURE_LOG = "CAPTURE_LOG", kk.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", kk.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", kk.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", kk.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", kk.AUTHENTICATE = "AUTHENTICATE", kk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", kk.GET_QUEST = "GET_QUEST", kk.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", kk.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", kk.GET_USER = "GET_USER", kk.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", kk.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", kk.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", kk.QUEST_START_TIMER = "QUEST_START_TIMER", kk.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", kk.SHARE_INTERACTION = "SHARE_INTERACTION", kk.SHARE_LINK = "SHARE_LINK"
    }(TQ || (TQ = {}));
    const vQ = jG({
        cmd: fm(),
        data: HG(),
        evt: cG(),
        nonce: fm()
      }).passthrough(),
      SQ = (GQ(Object.assign(Object.assign({}, HQ.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), nQ.shape.relationships.element),
      uQ = jG({
        id: fm(),
        username: fm(),
        discriminator: fm(),
        global_name: fm().optional().nullable(),
        avatar: fm().optional().nullable(),
        avatar_decoration_data: jG({
          asset: fm(),
          sku_id: fm().optional()
        }).nullable(),
        bot: mG(),
        flags: rm().optional().nullable(),
        premium_type: rm().optional().nullable()
      }),
      DQ = jG({
        user: uQ,
        nick: fm().optional().nullable(),
        roles: ZG(fm()),
        joined_at: fm(),
        deaf: mG(),
        mute: mG()
      }),
      aQ = jG({
        user_id: fm(),
        nick: fm().optional().nullable(),
        guild_id: fm(),
        avatar: fm().optional().nullable(),
        avatar_decoration_data: jG({
          asset: fm(),
          sku_id: fm().optional().nullable()
        }).optional().nullable(),
        color_string: fm().optional().nullable()
      }),
      wQ = jG({
        id: fm(),
        name: fm().optional().nullable(),
        roles: ZG(fm()).optional().nullable(),
        user: uQ.optional().nullable(),
        require_colons: mG().optional().nullable(),
        managed: mG().optional().nullable(),
        animated: mG().optional().nullable(),
        available: mG().optional().nullable()
      }),
      EQ = jG({
        mute: mG(),
        deaf: mG(),
        self_mute: mG(),
        self_deaf: mG(),
        suppress: mG()
      }),
      YQ = jG({
        mute: mG(),
        nick: fm(),
        user: uQ,
        voice_state: EQ,
        volume: rm()
      }),
      OQ = GQ({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      KQ = jG({
        name: fm(),
        type: rm(),
        url: fm().optional().nullable(),
        created_at: rm().optional().nullable(),
        timestamps: jG({
          start: rm(),
          end: rm()
        }).partial().optional().nullable(),
        application_id: fm().optional().nullable(),
        details: fm().optional().nullable(),
        details_url: fm().url().optional().nullable(),
        state: fm().optional().nullable(),
        state_url: fm().url().optional().nullable(),
        emoji: wQ.optional().nullable(),
        party: jG({
          id: fm().optional().nullable(),
          size: ZG(rm()).optional().nullable()
        }).optional().nullable(),
        assets: jG({
          large_image: fm().nullable(),
          large_text: fm().nullable(),
          large_url: fm().url().optional().nullable(),
          small_image: fm().nullable(),
          small_text: fm().nullable(),
          small_url: fm().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: jG({
          join: fm(),
          match: fm()
        }).partial().optional().nullable(),
        instance: mG().optional().nullable(),
        flags: rm().optional().nullable()
      }),
      bQ = jG({
        id: fm(),
        type: GQ({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: fm(),
        deny: fm()
      }),
      tQ = {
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
      BQ = jG({
        id: fm(),
        type: GQ(tQ),
        guild_id: fm().optional().nullable(),
        position: rm().optional().nullable(),
        permission_overwrites: ZG(bQ).optional().nullable(),
        name: fm().optional().nullable(),
        topic: fm().optional().nullable(),
        nsfw: mG().optional().nullable(),
        last_message_id: fm().optional().nullable(),
        bitrate: rm().optional().nullable(),
        user_limit: rm().optional().nullable(),
        rate_limit_per_user: rm().optional().nullable(),
        recipients: ZG(uQ).optional().nullable(),
        icon: fm().optional().nullable(),
        owner_id: fm().optional().nullable(),
        application_id: fm().optional().nullable(),
        parent_id: fm().optional().nullable(),
        last_pin_timestamp: fm().optional().nullable()
      }),
      NQ = jG({
        user: uQ,
        guild_id: fm(),
        status: OQ,
        activities: ZG(KQ),
        client_status: jG({
          desktop: OQ,
          mobile: OQ,
          web: OQ
        }).partial()
      }),
      WQ = jG({
        id: fm(),
        name: fm(),
        color: rm(),
        hoist: mG(),
        position: rm(),
        permissions: fm(),
        managed: mG(),
        mentionable: mG()
      }),
      VQ = (jG({
        id: fm(),
        name: fm(),
        owner_id: fm(),
        icon: fm().nullable(),
        icon_hash: fm().optional().nullable(),
        splash: fm().nullable(),
        discovery_splash: fm().nullable(),
        owner: mG().optional().nullable(),
        permissions: fm().optional().nullable(),
        region: fm(),
        afk_channel_id: fm().nullable(),
        afk_timeout: rm(),
        widget_enabled: mG().optional().nullable(),
        widget_channel_id: fm().optional().nullable(),
        verification_level: rm(),
        default_message_notifications: rm(),
        explicit_content_filter: rm(),
        roles: ZG(WQ),
        emojis: ZG(wQ),
        features: ZG(fm()),
        mfa_level: rm(),
        application_id: fm().nullable(),
        system_channel_id: fm().nullable(),
        system_channel_flags: rm(),
        rules_channel_id: fm().nullable(),
        joined_at: fm().optional().nullable(),
        large: mG().optional().nullable(),
        unavailable: mG().optional().nullable(),
        member_count: rm().optional().nullable(),
        voice_states: ZG(EQ).optional().nullable(),
        members: ZG(DQ).optional().nullable(),
        channels: ZG(BQ).optional().nullable(),
        presences: ZG(NQ).optional().nullable(),
        max_presences: rm().optional().nullable(),
        max_members: rm().optional().nullable(),
        vanity_url_code: fm().nullable(),
        description: fm().nullable(),
        banner: fm().nullable(),
        premium_tier: rm(),
        premium_subscription_count: rm().optional().nullable(),
        preferred_locale: fm(),
        public_updates_channel_id: fm().nullable(),
        max_video_channel_users: rm().optional().nullable(),
        approximate_member_count: rm().optional().nullable(),
        approximate_presence_count: rm().optional().nullable()
      }), jG({
        id: fm(),
        guild_id: fm(),
        type: rm(),
        name: fm()
      })),
      zQ = jG({
        id: fm(),
        filename: fm(),
        size: rm(),
        url: fm(),
        proxy_url: fm(),
        height: rm().optional().nullable(),
        width: rm().optional().nullable()
      }),
      AQ = jG({
        text: fm(),
        icon_url: fm().optional().nullable(),
        proxy_icon_url: fm().optional().nullable()
      }),
      yQ = jG({
        url: fm().optional().nullable(),
        proxy_url: fm().optional().nullable(),
        height: rm().optional().nullable(),
        width: rm().optional().nullable()
      }),
      FQ = yQ.omit({
        proxy_url: !0
      }),
      fQ = jG({
        name: fm().optional().nullable(),
        url: fm().optional().nullable()
      }),
      rQ = jG({
        name: fm().optional().nullable(),
        url: fm().optional().nullable(),
        icon_url: fm().optional().nullable(),
        proxy_icon_url: fm().optional().nullable()
      }),
      sQ = jG({
        name: fm(),
        value: fm(),
        inline: mG()
      }),
      kh = jG({
        title: fm().optional().nullable(),
        type: fm().optional().nullable(),
        description: fm().optional().nullable(),
        url: fm().optional().nullable(),
        timestamp: fm().optional().nullable(),
        color: rm().optional().nullable(),
        footer: AQ.optional().nullable(),
        image: yQ.optional().nullable(),
        thumbnail: yQ.optional().nullable(),
        video: FQ.optional().nullable(),
        provider: fQ.optional().nullable(),
        author: rQ.optional().nullable(),
        fields: ZG(sQ).optional().nullable()
      }),
      mh = jG({
        count: rm(),
        me: mG(),
        emoji: wQ
      }),
      Gh = jG({
        type: rm(),
        party_id: fm().optional().nullable()
      }),
      Qh = jG({
        id: fm(),
        cover_image: fm().optional().nullable(),
        description: fm(),
        icon: fm().optional().nullable(),
        name: fm()
      }),
      hh = jG({
        message_id: fm().optional().nullable(),
        channel_id: fm().optional().nullable(),
        guild_id: fm().optional().nullable()
      }),
      ch = jG({
        id: fm(),
        channel_id: fm(),
        guild_id: fm().optional().nullable(),
        author: uQ.optional().nullable(),
        member: DQ.optional().nullable(),
        content: fm(),
        timestamp: fm(),
        edited_timestamp: fm().optional().nullable(),
        tts: mG(),
        mention_everyone: mG(),
        mentions: ZG(uQ),
        mention_roles: ZG(fm()),
        mention_channels: ZG(VQ),
        attachments: ZG(zQ),
        embeds: ZG(kh),
        reactions: ZG(mh).optional().nullable(),
        nonce: nG([fm(), rm()]).optional().nullable(),
        pinned: mG(),
        webhook_id: fm().optional().nullable(),
        type: rm(),
        activity: Gh.optional().nullable(),
        application: Qh.optional().nullable(),
        message_reference: hh.optional().nullable(),
        flags: rm().optional().nullable(),
        stickers: ZG(HG()).optional().nullable(),
        referenced_message: HG().optional().nullable()
      }),
      xh = jG({
        id: fm(),
        name: fm()
      }),
      Hh = jG({
        type: GQ({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: rm(),
        name: fm()
      }),
      Jh = jG({
        type: GQ({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: mG(),
        threshold: rm(),
        shortcut: ZG(Hh),
        delay: rm()
      }),
      dh = jG({
        device_id: fm(),
        volume: rm(),
        available_devices: ZG(xh)
      }),
      Zh = (jG({
        type: GQ({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: fm(),
        vendor: jG({
          name: fm(),
          url: fm()
        }),
        model: jG({
          name: fm(),
          url: fm()
        }),
        related: ZG(fm()),
        echo_cancellation: mG().optional().nullable(),
        noise_suppression: mG().optional().nullable(),
        automatic_gain_control: mG().optional().nullable(),
        hardware_mute: mG().optional().nullable()
      }), jG({
        id: fm(),
        name: fm(),
        type: GQ({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: jG({
          amount: rm(),
          currency: fm()
        }),
        application_id: fm(),
        flags: rm(),
        release_date: fm().nullable()
      })),
      jh = jG({
        id: fm(),
        sku_id: fm(),
        application_id: fm(),
        user_id: fm(),
        gift_code_flags: rm(),
        type: GQ({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: fm().optional().nullable(),
        branches: ZG(fm()).optional().nullable(),
        starts_at: fm().optional().nullable(),
        ends_at: fm().optional().nullable(),
        parent_id: fm().optional().nullable(),
        consumed: mG().optional().nullable(),
        deleted: mG().optional().nullable(),
        gift_code_batch_id: fm().optional().nullable()
      }),
      Mh = (GQ({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), GQ({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      nh = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      eh = (GQ(nh), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Xh = (GQ(eh), "ERROR");
    var Uh;
    ! function(kk) {
      kk.READY = "READY", kk.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", kk.SPEAKING_START = "SPEAKING_START", kk.SPEAKING_STOP = "SPEAKING_STOP", kk.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", kk.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", kk.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", kk.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", kk.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", kk.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", kk.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", kk.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", kk.ACTIVITY_JOIN = "ACTIVITY_JOIN", kk.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Uh || (Uh = {}));
    const gh = vQ.extend({
        evt: PG(Uh),
        nonce: fm().nullable(),
        cmd: oG(IQ),
        data: jG({}).passthrough()
      }),
      lh = vQ.extend({
        evt: oG(Xh),
        data: jG({
          code: rm(),
          message: fm().optional()
        }).passthrough(),
        cmd: PG(TQ),
        nonce: fm().nullable()
      }),
      ph = gh.extend({
        evt: fm()
      }),
      qh = nG([gh, ph, lh]);
    const Ch = {
      [Uh.READY]: {
        payload: gh.extend({
          evt: oG(Uh.READY),
          data: jG({
            v: rm(),
            config: jG({
              cdn_host: fm().optional(),
              api_endpoint: fm(),
              environment: fm()
            }),
            user: jG({
              id: fm(),
              username: fm(),
              discriminator: fm(),
              avatar: fm().optional()
            }).optional()
          })
        })
      },
      [Uh.VOICE_STATE_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.VOICE_STATE_UPDATE),
          data: YQ
        }),
        subscribeArgs: jG({
          channel_id: fm()
        })
      },
      [Uh.SPEAKING_START]: {
        payload: gh.extend({
          evt: oG(Uh.SPEAKING_START),
          data: jG({
            lobby_id: fm().optional(),
            channel_id: fm().optional(),
            user_id: fm()
          })
        }),
        subscribeArgs: jG({
          lobby_id: fm().nullable().optional(),
          channel_id: fm().nullable().optional()
        })
      },
      [Uh.SPEAKING_STOP]: {
        payload: gh.extend({
          evt: oG(Uh.SPEAKING_STOP),
          data: jG({
            lobby_id: fm().optional(),
            channel_id: fm().optional(),
            user_id: fm()
          })
        }),
        subscribeArgs: jG({
          lobby_id: fm().nullable().optional(),
          channel_id: fm().nullable().optional()
        })
      },
      [Uh.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: jG({
            layout_mode: GQ(eh)
          })
        })
      },
      [Uh.ORIENTATION_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.ORIENTATION_UPDATE),
          data: jG({
            screen_orientation: GQ(nh),
            orientation: PG(sG)
          })
        })
      },
      [Uh.CURRENT_USER_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.CURRENT_USER_UPDATE),
          data: uQ
        })
      },
      [Uh.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.CURRENT_GUILD_MEMBER_UPDATE),
          data: aQ
        }),
        subscribeArgs: jG({
          guild_id: fm()
        })
      },
      [Uh.ENTITLEMENT_CREATE]: {
        payload: gh.extend({
          evt: oG(Uh.ENTITLEMENT_CREATE),
          data: jG({
            entitlement: jh
          })
        })
      },
      [Uh.THERMAL_STATE_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.THERMAL_STATE_UPDATE),
          data: jG({
            thermal_state: Mh
          })
        })
      },
      [Uh.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: jG({
            participants: JQ.shape.participants
          })
        })
      },
      [Uh.RELATIONSHIP_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.RELATIONSHIP_UPDATE),
          data: SQ
        })
      },
      [Uh.ACTIVITY_JOIN]: {
        payload: gh.extend({
          evt: oG(Uh.ACTIVITY_JOIN),
          data: jG({
            applicationId: fm(),
            secret: fm()
          })
        })
      },
      [Uh.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: gh.extend({
          evt: oG(Uh.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: jG({
            quest_id: fm(),
            is_enrolled: mG(),
            enrolled_at: fm().date()
          })
        })
      }
    };
    const oh = jG({}).nullable(),
      Rh = jG({
        code: fm()
      }),
      Ph = jG({
        guilds: ZG(jG({
          id: fm(),
          name: fm()
        }))
      }),
      Lh = jG({
        id: fm(),
        name: fm(),
        icon_url: fm().optional(),
        members: ZG(DQ)
      }),
      ih = jG({
        id: fm(),
        type: GQ(tQ),
        guild_id: fm().optional().nullable(),
        name: fm().optional().nullable(),
        topic: fm().optional().nullable(),
        bitrate: rm().optional().nullable(),
        user_limit: rm().optional().nullable(),
        position: rm().optional().nullable(),
        voice_states: ZG(YQ),
        messages: ZG(ch)
      }),
      Ih = jG({
        channels: ZG(BQ)
      }),
      Th = (ih.nullable(), ih.nullable()),
      vh = ih.nullable(),
      Sh = (jG({
        input: dh,
        output: dh,
        mode: Jh,
        automatic_gain_control: mG(),
        echo_cancellation: mG(),
        noise_suppression: mG(),
        qos: mG(),
        silence_warning: mG(),
        deaf: mG(),
        mute: mG()
      }), jG({
        evt: fm()
      })),
      uh = jG({
        shortcut: Hh
      }),
      Dh = KQ,
      ah = jG({
        skus: ZG(Zh)
      }),
      wh = jG({
        entitlements: ZG(jh)
      }),
      Eh = ZG(jh).nullable(),
      Yh = jG({
        use_interactive_pip: mG()
      }),
      Oh = jG({
        locale: fm()
      }),
      Kh = jG({
        enabled: mG()
      }),
      bh = jG({
        permissions: kG().or(fm())
      }),
      th = QQ(jG({
        opened: mG().or(cG())
      }).default({
        opened: null
      })),
      Bh = jG({
        iosKeyboardResizesView: IG(mG())
      }),
      Nh = vQ.extend({
        cmd: PG(TQ),
        evt: cG()
      });

    function Wh(kk) {
      let {
        cmd: mk,
        data: Gk
      } = kk;
      switch (mk) {
        case TQ.AUTHORIZE:
          return Rh.parse(Gk);
        case TQ.CAPTURE_SHORTCUT:
          return uh.parse(Gk);
        case TQ.ENCOURAGE_HW_ACCELERATION:
          return Kh.parse(Gk);
        case TQ.GET_CHANNEL:
          return ih.parse(Gk);
        case TQ.GET_CHANNELS:
          return Ih.parse(Gk);
        case TQ.GET_CHANNEL_PERMISSIONS:
          return bh.parse(Gk);
        case TQ.GET_GUILD:
          return Lh.parse(Gk);
        case TQ.GET_GUILDS:
          return Ph.parse(Gk);
        case TQ.GET_PLATFORM_BEHAVIORS:
          return Bh.parse(Gk);
        case TQ.GET_CHANNEL:
          return ih.parse(Gk);
        case TQ.SELECT_TEXT_CHANNEL:
          return vh.parse(Gk);
        case TQ.SELECT_VOICE_CHANNEL:
          return Th.parse(Gk);
        case TQ.SET_ACTIVITY:
          return Dh.parse(Gk);
        case TQ.GET_SKUS_EMBEDDED:
          return ah.parse(Gk);
        case TQ.GET_ENTITLEMENTS_EMBEDDED:
          return wh.parse(Gk);
        case TQ.SET_CONFIG:
          return Yh.parse(Gk);
        case TQ.START_PURCHASE:
          return Eh.parse(Gk);
        case TQ.SUBSCRIBE:
        case TQ.UNSUBSCRIBE:
          return Sh.parse(Gk);
        case TQ.USER_SETTINGS_GET_LOCALE:
          return Oh.parse(Gk);
        case TQ.OPEN_EXTERNAL_LINK:
          return th.parse(Gk);
        case TQ.SET_ORIENTATION_LOCK_STATE:
        case TQ.SET_CERTIFIED_DEVICES:
        case TQ.SEND_ANALYTICS_EVENT:
        case TQ.OPEN_INVITE_DIALOG:
        case TQ.CAPTURE_LOG:
        case TQ.GET_SKUS:
        case TQ.GET_ENTITLEMENTS:
          return oh.parse(Gk);
        case TQ.AUTHENTICATE:
        case TQ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case TQ.GET_QUEST:
        case TQ.GET_QUEST_ENROLLMENT_STATUS:
        case TQ.GET_RELATIONSHIPS:
        case TQ.GET_USER:
        case TQ.INITIATE_IMAGE_UPLOAD:
        case TQ.INVITE_USER_EMBEDDED:
        case TQ.OPEN_SHARE_MOMENT_DIALOG:
        case TQ.QUEST_START_TIMER:
        case TQ.REQUEST_PROXY_TICKET_REFRESH:
        case TQ.SHARE_INTERACTION:
        case TQ.SHARE_LINK:
          const {
            response: kk
          } = iQ[mk];
          return kk.parse(Gk);
        default:
          ! function(kk, mk) {
            throw mk
          }(0, new Error(`Unrecognized command ${mk}`))
      }
    }
    jG({
      frame_id: fm(),
      platform: PG(kQ).optional().nullable()
    }), jG({
      v: oG(1),
      encoding: oG("json").optional(),
      client_id: fm(),
      frame_id: fm()
    });
    const Vh = jG({
        code: rm(),
        message: fm().optional()
      }),
      zh = jG({
        evt: fm().nullable(),
        nonce: fm().nullable(),
        data: HG().nullable(),
        cmd: fm()
      }).passthrough();

    function Ah(kk) {
      const mk = zh.parse(kk);
      return null != mk.evt ? mk.evt === Xh ? lh.parse(mk) : function(kk) {
        const mk = kk.evt;
        if (!(mk in Uh)) throw new Error(`Unrecognized event type ${kk.evt}`);
        return Ch[mk].payload.parse(kk)
      }(qh.parse(mk)) : function(kk) {
        return Object.assign(Object.assign({}, kk), {
          data: Wh(kk)
        })
      }(Nh.passthrough().parse(mk))
    }

    function yh(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const hk = vQ.extend({
        cmd: oG(mk),
        data: Gk
      });
      return async Gk => {
        const ck = await kk({
          cmd: mk,
          args: Gk,
          transfer: Qk(Gk)
        });
        return hk.parse(ck).data
      }
    }

    function Fh(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Gk = iQ[kk].response,
        Qk = vQ.extend({
          cmd: oG(kk),
          data: Gk
        });
      return Gk => async hk => {
        const ck = await Gk({
          cmd: kk,
          args: hk,
          transfer: mk(hk)
        });
        return Qk.parse(ck).data
      }
    }
    const fh = kk => yh(kk, TQ.AUTHORIZE, Rh),
      rh = kk => yh(kk, TQ.CAPTURE_LOG, oh),
      sh = kk => yh(kk, TQ.ENCOURAGE_HW_ACCELERATION, Kh),
      kc = kk => yh(kk, TQ.GET_CHANNEL, ih),
      mc = kk => yh(kk, TQ.GET_ENTITLEMENTS_EMBEDDED, wh),
      Gc = kk => yh(kk, TQ.GET_SKUS_EMBEDDED, ah),
      Qc = kk => yh(kk, TQ.GET_CHANNEL_PERMISSIONS, bh),
      hc = kk => yh(kk, TQ.GET_PLATFORM_BEHAVIORS, Bh),
      cc = kk => yh(kk, TQ.OPEN_EXTERNAL_LINK, th),
      xc = kk => yh(kk, TQ.OPEN_INVITE_DIALOG, oh);
    KQ.Ue({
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
      type: KQ.shape.type.optional(),
      instance: KQ.shape.instance.optional()
    }).nullable();
    const Hc = kk => yh(kk, TQ.SET_ACTIVITY, Dh),
      Jc = kk => yh(kk, TQ.SET_CONFIG, Yh);
    const dc = kk => ({
        lock_state: kk.lock_state,
        picture_in_picture_lock_state: kk.picture_in_picture_lock_state
      }),
      Zc = kk => function(kk) {
        let {
          sendCommand: mk,
          cmd: Gk,
          response: Qk,
          fallbackTransform: hk,
          transferTransform: ck = () => {}
        } = kk;
        const xk = vQ.extend({
          cmd: oG(Gk),
          data: Qk
        });
        return async kk => {
          try {
            const Qk = await mk({
              cmd: Gk,
              args: kk,
              transfer: ck(kk)
            });
            return xk.parse(Qk).data
          } catch (Qk) {
            if (Qk.code === rG.INVALID_PAYLOAD) {
              const Qk = hk(kk),
                Hk = await mk({
                  cmd: Gk,
                  args: Qk,
                  transfer: ck(Qk)
                });
              return xk.parse(Hk).data
            }
            throw Qk
          }
        }
      }({
        sendCommand: kk,
        cmd: TQ.SET_ORIENTATION_LOCK_STATE,
        response: oh,
        fallbackTransform: dc
      }),
      jc = kk => yh(kk, TQ.START_PURCHASE, Eh),
      Mc = kk => yh(kk, TQ.USER_SETTINGS_GET_LOCALE, Oh),
      nc = Fh(RQ.AUTHENTICATE),
      ec = Fh(RQ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Xc = Fh(RQ.GET_QUEST),
      Uc = Fh(RQ.GET_QUEST_ENROLLMENT_STATUS),
      gc = Fh(RQ.GET_RELATIONSHIPS),
      lc = Fh(RQ.GET_USER),
      pc = Fh(RQ.INITIATE_IMAGE_UPLOAD),
      qc = Fh(RQ.INVITE_USER_EMBEDDED),
      Cc = Fh(RQ.OPEN_SHARE_MOMENT_DIALOG),
      oc = Fh(RQ.QUEST_START_TIMER),
      Rc = Fh(RQ.REQUEST_PROXY_TICKET_REFRESH),
      Pc = Fh(RQ.SHARE_INTERACTION),
      Lc = Fh(RQ.SHARE_LINK);
    class ic extends Error {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(mk), this.code = kk, this.message = mk, this.name = "Discord SDK Error"
      }
    }
    const Ic = ["log", "warn", "debug", "info", "error"];
    var Tc = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let vc;
    const Sc = new Uint8Array(16);
    const uc = [];
    for (let qx = 0; qx < 256; ++qx) uc.push((qx + 256).toString(16).slice(1));

    function Dc(kk, mk, Gk) {
      if (Tc.randomUUID && !mk && !kk) return Tc.randomUUID();
      const Qk = (kk = kk || {}).random ?? kk.rng?.() ?? function() {
        if (!vc) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          vc = crypto.getRandomValues.bind(crypto)
        }
        return vc(Sc)
      }();
      if (Qk.length < 16) throw new Error("Random bytes length must be >= 16");
      return Qk[6] = 15 & Qk[6] | 64, Qk[8] = 63 & Qk[8] | 128,
        function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (uc[kk[mk + 0]] + uc[kk[mk + 1]] + uc[kk[mk + 2]] + uc[kk[mk + 3]] + "-" + uc[kk[mk + 4]] + uc[kk[mk + 5]] + "-" + uc[kk[mk + 6]] + uc[kk[mk + 7]] + "-" + uc[kk[mk + 8]] + uc[kk[mk + 9]] + "-" + uc[kk[mk + 10]] + uc[kk[mk + 11]] + uc[kk[mk + 12]] + uc[kk[mk + 13]] + uc[kk[mk + 14]] + uc[kk[mk + 15]]).toLowerCase()
        }(Qk)
    }
    var ac;
    ! function(kk) {
      kk[kk.HANDSHAKE = 0] = "HANDSHAKE", kk[kk.FRAME = 1] = "FRAME", kk[kk.CLOSE = 2] = "CLOSE", kk[kk.HELLO = 3] = "HELLO"
    }(ac || (ac = {}));
    const wc = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Ec {
      getTransfer(kk) {
        var mk;
        switch (kk.cmd) {
          case TQ.SUBSCRIBE:
          case TQ.UNSUBSCRIBE:
            return;
          default:
            return null !== (mk = kk.transfer) && void 0 !== mk ? mk : void 0
        }
      }
      constructor(kk, mk) {
        var Gk;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new jk, this.pendingCommands = new Map, this.sendCommand = kk => {
            var mk;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Gk = Dc();
            null === (mk = this.source) || void 0 === mk || mk.postMessage([ac.FRAME, Object.assign(Object.assign({}, kk), {
              nonce: Gk
            })], this.sourceOrigin, this.getTransfer(kk));
            return new Promise(((kk, mk) => {
              this.pendingCommands.set(Gk, {
                resolve: kk,
                reject: mk
              })
            }))
          }, this.commands = (Gk = this.sendCommand, {
            authorize: fh(Gk),
            captureLog: rh(Gk),
            encourageHardwareAcceleration: sh(Gk),
            getChannel: kc(Gk),
            getChannelPermissions: Qc(Gk),
            getEntitlements: mc(Gk),
            getPlatformBehaviors: hc(Gk),
            getSkus: Gc(Gk),
            openExternalLink: cc(Gk),
            openInviteDialog: xc(Gk),
            setActivity: Hc(Gk),
            setConfig: Jc(Gk),
            setOrientationLockState: Zc(Gk),
            startPurchase: jc(Gk),
            userSettingsGetLocale: Mc(Gk),
            getInstanceConnectedParticipants: ec(Gk),
            authenticate: nc(Gk),
            getActivityInstanceConnectedParticipants: ec(Gk),
            getQuest: Xc(Gk),
            getQuestEnrollmentStatus: Uc(Gk),
            getRelationships: gc(Gk),
            getUser: lc(Gk),
            initiateImageUpload: pc(Gk),
            inviteUserEmbedded: qc(Gk),
            openShareMomentDialog: Cc(Gk),
            questStartTimer: oc(Gk),
            requestProxyTicketRefresh: Rc(Gk),
            shareInteraction: Pc(Gk),
            shareLink: Lc(Gk)
          }), this.handleMessage = kk => {
            if (!wc.has(kk.origin)) return;
            const mk = kk.data;
            if (!Array.isArray(mk)) return;
            const [Gk, Qk] = mk;
            switch (Gk) {
              case ac.HELLO:
                return;
              case ac.CLOSE:
                return this.handleClose(Qk);
              case ac.HANDSHAKE:
                return this.handleHandshake();
              case ac.FRAME:
                return this.handleFrame(Qk);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = kk, this.configuration = null !== mk && void 0 !== mk ? mk : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = kQ.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Qk = new URLSearchParams(this._getSearch()),
          hk = Qk.get("frame_id");
        if (!hk) throw new Error("frame_id query param is not defined");
        this.frameId = hk;
        const ck = Qk.get("instance_id");
        if (!ck) throw new Error("instance_id query param is not defined");
        this.instanceId = ck;
        const xk = Qk.get("platform");
        if (!xk) throw new Error("platform query param is not defined");
        if (xk !== kQ.DESKTOP && xk !== kQ.MOBILE) throw new Error(`Invalid query param "platform" of "${xk}". Valid values are "${kQ.DESKTOP}" or "${kQ.MOBILE}"`);
        this.platform = xk, this.customId = Qk.get("custom_id"), this.referrerId = Qk.get("referrer_id"), this.guildId = Qk.get("guild_id"), this.channelId = Qk.get("channel_id"), this.locationId = Qk.get("location_id"), this.mobileAppVersion = Qk.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var kk;
          return [null !== (kk = window.parent.opener) && void 0 !== kk ? kk : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(kk, mk) {
        var Gk;
        window.removeEventListener("message", this.handleMessage);
        const Qk = Dc();
        null === (Gk = this.source) || void 0 === Gk || Gk.postMessage([ac.CLOSE, {
          code: kk,
          message: mk,
          nonce: Qk
        }], this.sourceOrigin)
      }
      async subscribe(kk, mk) {
        for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk];
        const [ck] = Qk, xk = this.eventBus.listenerCount(kk), Hk = this.eventBus.on(kk, mk);
        return Object.values(Uh).includes(kk) && kk !== Uh.READY && 0 === xk && await this.sendCommand({
          cmd: TQ.SUBSCRIBE,
          args: ck,
          evt: kk
        }), Hk
      }
      async unsubscribe(kk, mk) {
        for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk];
        const [ck] = Qk;
        return kk !== Uh.READY && 1 === this.eventBus.listenerCount(kk) && await this.sendCommand({
          cmd: TQ.UNSUBSCRIBE,
          evt: kk,
          args: ck
        }), this.eventBus.off(kk, mk)
      }
      async ready() {
        this.isReady || await new Promise((kk => {
          this.eventBus.once(Uh.READY, kk)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (kk) {
          return -1
        }
        return -1
      }
      handshake() {
        var kk;
        const mk = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Gk = this.parseMajorMobileVersion();
        (this.platform === kQ.DESKTOP || Gk >= 250) && (mk.sdk_version = this.sdkVersion), null === (kk = this.source) || void 0 === kk || kk.postMessage([ac.HANDSHAKE, mk], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Uh.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const kk = (kk, mk) => {
          this.commands.captureLog({
            level: kk,
            message: mk
          })
        };
        Ic.forEach((mk => {
          ! function(kk, mk, Gk) {
            const Qk = kk[mk],
              hk = kk;
            Qk && (kk[mk] = function() {
              const kk = [].slice.call(arguments),
                ck = "" + kk.join(" ");
              Gk(mk, ck), Qk.apply(hk, kk)
            })
          }(console, mk, kk)
        }))
      }
      handleClose(kk) {
        Vh.parse(kk)
      }
      handleHandshake() {}
      handleFrame(kk) {
        var mk, Gk;
        let Qk;
        try {
          Qk = Ah(kk)
        } catch (hk) {
          return console.error("Failed to parse", kk), void console.error(hk)
        }
        if ("DISPATCH" === Qk.cmd) this.eventBus.emit(Qk.evt, Qk.data);
        else {
          if (Qk.evt === Xh) {
            if (null != Qk.nonce) return null === (mk = this.pendingCommands.get(Qk.nonce)) || void 0 === mk || mk.reject(Qk.data), void this.pendingCommands.delete(Qk.nonce);
            this.eventBus.emit("error", new ic(Qk.data.code, Qk.data.message))
          }
          if (null == Qk.nonce) return void console.error("Missing nonce", kk);
          null === (Gk = this.pendingCommands.get(Qk.nonce)) || void 0 === Gk || Gk.resolve(Qk), this.pendingCommands.delete(Qk.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Yc, Oc = 1e9,
      Kc = !0,
      bc = "[DecimalError] ",
      tc = bc + "Invalid argument: ",
      Bc = bc + "Exponent out of range: ",
      Nc = Math.floor,
      Wc = Math.pow,
      Vc = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      zc = 1e7,
      Ac = 9007199254740991,
      yc = Nc(1286742750677284.5),
      Fc = {};

    function fc(kk, mk) {
      var Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk = kk.constructor,
        jk = Zk.precision;
      if (!kk.s || !mk.s) return mk.s || (mk = new Zk(kk)), Kc ? Hx(mk, jk) : mk;
      if (Jk = kk.d, dk = mk.d, xk = kk.e, hk = mk.e, Jk = Jk.slice(), ck = xk - hk) {
        for (ck < 0 ? (Qk = Jk, ck = -ck, Hk = dk.length) : (Qk = dk, hk = xk, Hk = Jk.length), ck > (Hk = (xk = Math.ceil(jk / 7)) > Hk ? xk + 1 : Hk + 1) && (ck = Hk, Qk.length = 1), Qk.reverse(); ck--;) Qk.push(0);
        Qk.reverse()
      }
      for ((Hk = Jk.length) - (ck = dk.length) < 0 && (ck = Hk, Qk = dk, dk = Jk, Jk = Qk), Gk = 0; ck;) Gk = (Jk[--ck] = Jk[ck] + dk[ck] + Gk) / zc | 0, Jk[ck] %= zc;
      for (Gk && (Jk.unshift(Gk), ++hk), Hk = Jk.length; 0 == Jk[--Hk];) Jk.pop();
      return mk.d = Jk, mk.e = hk, Kc ? Hx(mk, jk) : mk
    }

    function rc(kk, mk, Gk) {
      if (kk !== ~~kk || kk < mk || kk > Gk) throw Error(tc + kk)
    }

    function sc(kk) {
      var mk, Gk, Qk, hk = kk.length - 1,
        ck = "",
        xk = kk[0];
      if (hk > 0) {
        for (ck += xk, mk = 1; mk < hk; mk++)(Gk = 7 - (Qk = kk[mk] + "").length) && (ck += hx(Gk)), ck += Qk;
        (Gk = 7 - (Qk = (xk = kk[mk]) + "").length) && (ck += hx(Gk))
      } else if (0 === xk) return "0";
      for (; xk % 10 === 0;) xk /= 10;
      return ck + xk
    }
    Fc.absoluteValue = Fc.abs = function() {
      var kk = new this.constructor(this);
      return kk.s && (kk.s = 1), kk
    }, Fc.comparedTo = Fc.cmp = function(kk) {
      var mk, Gk, Qk, hk, ck = this;
      if (kk = new ck.constructor(kk), ck.s !== kk.s) return ck.s || -kk.s;
      if (ck.e !== kk.e) return ck.e > kk.e ^ ck.s < 0 ? 1 : -1;
      for (mk = 0, Gk = (Qk = ck.d.length) < (hk = kk.d.length) ? Qk : hk; mk < Gk; ++mk)
        if (ck.d[mk] !== kk.d[mk]) return ck.d[mk] > kk.d[mk] ^ ck.s < 0 ? 1 : -1;
      return Qk === hk ? 0 : Qk > hk ^ ck.s < 0 ? 1 : -1
    }, Fc.decimalPlaces = Fc.dp = function() {
      var kk = this,
        mk = kk.d.length - 1,
        Gk = 7 * (mk - kk.e);
      if (mk = kk.d[mk])
        for (; mk % 10 == 0; mk /= 10) Gk--;
      return Gk < 0 ? 0 : Gk
    }, Fc.dividedBy = Fc.div = function(kk) {
      return kx(this, new this.constructor(kk))
    }, Fc.dividedToIntegerBy = Fc.idiv = function(kk) {
      var mk = this.constructor;
      return Hx(kx(this, new mk(kk), 0, 1), mk.precision)
    }, Fc.equals = Fc.eq = function(kk) {
      return !this.cmp(kk)
    }, Fc.exponent = function() {
      return Gx(this)
    }, Fc.greaterThan = Fc.gt = function(kk) {
      return this.cmp(kk) > 0
    }, Fc.greaterThanOrEqualTo = Fc.gte = function(kk) {
      return this.cmp(kk) >= 0
    }, Fc.isInteger = Fc.isint = function() {
      return this.e > this.d.length - 2
    }, Fc.isNegative = Fc.isneg = function() {
      return this.s < 0
    }, Fc.isPositive = Fc.ispos = function() {
      return this.s > 0
    }, Fc.isZero = function() {
      return 0 === this.s
    }, Fc.lessThan = Fc.lt = function(kk) {
      return this.cmp(kk) < 0
    }, Fc.lessThanOrEqualTo = Fc.lte = function(kk) {
      return this.cmp(kk) < 1
    }, Fc.logarithm = Fc.log = function(kk) {
      var mk, Gk = this,
        Qk = Gk.constructor,
        hk = Qk.precision,
        ck = hk + 5;
      if (void 0 === kk) kk = new Qk(10);
      else if ((kk = new Qk(kk)).s < 1 || kk.eq(Yc)) throw Error(bc + "NaN");
      if (Gk.s < 1) throw Error(bc + (Gk.s ? "NaN" : "-Infinity"));
      return Gk.eq(Yc) ? new Qk(0) : (Kc = !1, mk = kx(cx(Gk, ck), cx(kk, ck), ck), Kc = !0, Hx(mk, hk))
    }, Fc.minus = Fc.sub = function(kk) {
      var mk = this;
      return kk = new mk.constructor(kk), mk.s == kk.s ? Jx(mk, kk) : fc(mk, (kk.s = -kk.s, kk))
    }, Fc.modulo = Fc.mod = function(kk) {
      var mk, Gk = this,
        Qk = Gk.constructor,
        hk = Qk.precision;
      if (!(kk = new Qk(kk)).s) throw Error(bc + "NaN");
      return Gk.s ? (Kc = !1, mk = kx(Gk, kk, 0, 1).times(kk), Kc = !0, Gk.minus(mk)) : Hx(new Qk(Gk), hk)
    }, Fc.naturalExponential = Fc.exp = function() {
      return mx(this)
    }, Fc.naturalLogarithm = Fc.ln = function() {
      return cx(this)
    }, Fc.negated = Fc.neg = function() {
      var kk = new this.constructor(this);
      return kk.s = -kk.s || 0, kk
    }, Fc.plus = Fc.add = function(kk) {
      var mk = this;
      return kk = new mk.constructor(kk), mk.s == kk.s ? fc(mk, kk) : Jx(mk, (kk.s = -kk.s, kk))
    }, Fc.precision = Fc.sd = function(kk) {
      var mk, Gk, Qk, hk = this;
      if (void 0 !== kk && kk !== !!kk && 1 !== kk && 0 !== kk) throw Error(tc + kk);
      if (mk = Gx(hk) + 1, Gk = 7 * (Qk = hk.d.length - 1) + 1, Qk = hk.d[Qk]) {
        for (; Qk % 10 == 0; Qk /= 10) Gk--;
        for (Qk = hk.d[0]; Qk >= 10; Qk /= 10) Gk++
      }
      return kk && mk > Gk ? mk : Gk
    }, Fc.squareRoot = Fc.sqrt = function() {
      var kk, mk, Gk, Qk, hk, ck, xk, Hk = this,
        Jk = Hk.constructor;
      if (Hk.s < 1) {
        if (!Hk.s) return new Jk(0);
        throw Error(bc + "NaN")
      }
      for (kk = Gx(Hk), Kc = !1, 0 == (hk = Math.sqrt(+Hk)) || hk == 1 / 0 ? (((mk = sc(Hk.d)).length + kk) % 2 == 0 && (mk += "0"), hk = Math.sqrt(mk), kk = Nc((kk + 1) / 2) - (kk < 0 || kk % 2), Qk = new Jk(mk = hk == 1 / 0 ? "5e" + kk : (mk = hk.toExponential()).slice(0, mk.indexOf("e") + 1) + kk)) : Qk = new Jk(hk.toString()), hk = xk = (Gk = Jk.precision) + 3;;)
        if (Qk = (ck = Qk).plus(kx(Hk, ck, xk + 2)).times(.5), sc(ck.d).slice(0, xk) === (mk = sc(Qk.d)).slice(0, xk)) {
          if (mk = mk.slice(xk - 3, xk + 1), hk == xk && "4999" == mk) {
            if (Hx(ck, Gk + 1, 0), ck.times(ck).eq(Hk)) {
              Qk = ck;
              break
            }
          } else if ("9999" != mk) break;
          xk += 4
        } return Kc = !0, Hx(Qk, Gk)
    }, Fc.times = Fc.mul = function(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk = this,
        jk = Zk.constructor,
        Mk = Zk.d,
        nk = (kk = new jk(kk)).d;
      if (!Zk.s || !kk.s) return new jk(0);
      for (kk.s *= Zk.s, Gk = Zk.e + kk.e, (Jk = Mk.length) < (dk = nk.length) && (ck = Mk, Mk = nk, nk = ck, xk = Jk, Jk = dk, dk = xk), ck = [], Qk = xk = Jk + dk; Qk--;) ck.push(0);
      for (Qk = dk; --Qk >= 0;) {
        for (mk = 0, hk = Jk + Qk; hk > Qk;) Hk = ck[hk] + nk[Qk] * Mk[hk - Qk - 1] + mk, ck[hk--] = Hk % zc | 0, mk = Hk / zc | 0;
        ck[hk] = (ck[hk] + mk) % zc | 0
      }
      for (; !ck[--xk];) ck.pop();
      return mk ? ++Gk : ck.shift(), kk.d = ck, kk.e = Gk, Kc ? Hx(kk, jk.precision) : kk
    }, Fc.toDecimalPlaces = Fc.todp = function(kk, mk) {
      var Gk = this,
        Qk = Gk.constructor;
      return Gk = new Qk(Gk), void 0 === kk ? Gk : (rc(kk, 0, Oc), void 0 === mk ? mk = Qk.rounding : rc(mk, 0, 8), Hx(Gk, kk + Gx(Gk) + 1, mk))
    }, Fc.toExponential = function(kk, mk) {
      var Gk, Qk = this,
        hk = Qk.constructor;
      return void 0 === kk ? Gk = dx(Qk, !0) : (rc(kk, 0, Oc), void 0 === mk ? mk = hk.rounding : rc(mk, 0, 8), Gk = dx(Qk = Hx(new hk(Qk), kk + 1, mk), !0, kk + 1)), Gk
    }, Fc.toFixed = function(kk, mk) {
      var Gk, Qk, hk = this,
        ck = hk.constructor;
      return void 0 === kk ? dx(hk) : (rc(kk, 0, Oc), void 0 === mk ? mk = ck.rounding : rc(mk, 0, 8), Gk = dx((Qk = Hx(new ck(hk), kk + Gx(hk) + 1, mk)).abs(), !1, kk + Gx(Qk) + 1), hk.isneg() && !hk.isZero() ? "-" + Gk : Gk)
    }, Fc.toInteger = Fc.toint = function() {
      var kk = this,
        mk = kk.constructor;
      return Hx(new mk(kk), Gx(kk) + 1, mk.rounding)
    }, Fc.toNumber = function() {
      return +this
    }, Fc.toPower = Fc.pow = function(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk = this,
        Jk = Hk.constructor,
        dk = +(kk = new Jk(kk));
      if (!kk.s) return new Jk(Yc);
      if (!(Hk = new Jk(Hk)).s) {
        if (kk.s < 1) throw Error(bc + "Infinity");
        return Hk
      }
      if (Hk.eq(Yc)) return Hk;
      if (Qk = Jk.precision, kk.eq(Yc)) return Hx(Hk, Qk);
      if (xk = (mk = kk.e) >= (Gk = kk.d.length - 1), ck = Hk.s, xk) {
        if ((Gk = dk < 0 ? -dk : dk) <= Ac) {
          for (hk = new Jk(Yc), mk = Math.ceil(Qk / 7 + 4), Kc = !1; Gk % 2 && Zx((hk = hk.times(Hk)).d, mk), 0 !== (Gk = Nc(Gk / 2));) Zx((Hk = Hk.times(Hk)).d, mk);
          return Kc = !0, kk.s < 0 ? new Jk(Yc).div(hk) : Hx(hk, Qk)
        }
      } else if (ck < 0) throw Error(bc + "NaN");
      return ck = ck < 0 && 1 & kk.d[Math.max(mk, Gk)] ? -1 : 1, Hk.s = 1, Kc = !1, hk = kk.times(cx(Hk, Qk + 12)), Kc = !0, (hk = mx(hk)).s = ck, hk
    }, Fc.toPrecision = function(kk, mk) {
      var Gk, Qk, hk = this,
        ck = hk.constructor;
      return void 0 === kk ? Qk = dx(hk, (Gk = Gx(hk)) <= ck.toExpNeg || Gk >= ck.toExpPos) : (rc(kk, 1, Oc), void 0 === mk ? mk = ck.rounding : rc(mk, 0, 8), Qk = dx(hk = Hx(new ck(hk), kk, mk), kk <= (Gk = Gx(hk)) || Gk <= ck.toExpNeg, kk)), Qk
    }, Fc.toSignificantDigits = Fc.tosd = function(kk, mk) {
      var Gk = this.constructor;
      return void 0 === kk ? (kk = Gk.precision, mk = Gk.rounding) : (rc(kk, 1, Oc), void 0 === mk ? mk = Gk.rounding : rc(mk, 0, 8)), Hx(new Gk(this), kk, mk)
    }, Fc.toString = Fc.valueOf = Fc.val = Fc.toJSON = Fc[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var kk = this,
        mk = Gx(kk),
        Gk = kk.constructor;
      return dx(kk, mk <= Gk.toExpNeg || mk >= Gk.toExpPos)
    };
    var kx = function() {
      function kk(kk, mk) {
        var Gk, Qk = 0,
          hk = kk.length;
        for (kk = kk.slice(); hk--;) Gk = kk[hk] * mk + Qk, kk[hk] = Gk % zc | 0, Qk = Gk / zc | 0;
        return Qk && kk.unshift(Qk), kk
      }

      function mk(kk, mk, Gk, Qk) {
        var hk, ck;
        if (Gk != Qk) ck = Gk > Qk ? 1 : -1;
        else
          for (hk = ck = 0; hk < Gk; hk++)
            if (kk[hk] != mk[hk]) {
              ck = kk[hk] > mk[hk] ? 1 : -1;
              break
            } return ck
      }

      function Gk(kk, mk, Gk) {
        for (var Qk = 0; Gk--;) kk[Gk] -= Qk, Qk = kk[Gk] < mk[Gk] ? 1 : 0, kk[Gk] = Qk * zc + kk[Gk] - mk[Gk];
        for (; !kk[0] && kk.length > 1;) kk.shift()
      }
      return function(Qk, hk, ck, xk) {
        var Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk, lk, pk, qk, Ck, Rk, Pk, Lk, ik = Qk.constructor,
          Ik = Qk.s == hk.s ? 1 : -1,
          Tk = Qk.d,
          vk = hk.d;
        if (!Qk.s) return new ik(Qk);
        if (!hk.s) throw Error(bc + "Division by zero");
        for (Jk = Qk.e - hk.e, Pk = vk.length, Ck = Tk.length, ek = (nk = new ik(Ik)).d = [], dk = 0; vk[dk] == (Tk[dk] || 0);) ++dk;
        if (vk[dk] > (Tk[dk] || 0) && --Jk, (lk = null == ck ? ck = ik.precision : xk ? ck + (Gx(Qk) - Gx(hk)) + 1 : ck) < 0) return new ik(0);
        if (lk = lk / 7 + 2 | 0, dk = 0, 1 == Pk)
          for (Zk = 0, vk = vk[0], lk++;
            (dk < Ck || Zk) && lk--; dk++) pk = Zk * zc + (Tk[dk] || 0), ek[dk] = pk / vk | 0, Zk = pk % vk | 0;
        else {
          for ((Zk = zc / (vk[0] + 1) | 0) > 1 && (vk = kk(vk, Zk), Tk = kk(Tk, Zk), Pk = vk.length, Ck = Tk.length), qk = Pk, Uk = (Xk = Tk.slice(0, Pk)).length; Uk < Pk;) Xk[Uk++] = 0;
          (Lk = vk.slice()).unshift(0), Rk = vk[0], vk[1] >= zc / 2 && ++Rk;
          do {
            Zk = 0, (Hk = mk(vk, Xk, Pk, Uk)) < 0 ? (gk = Xk[0], Pk != Uk && (gk = gk * zc + (Xk[1] || 0)), (Zk = gk / Rk | 0) > 1 ? (Zk >= zc && (Zk = zc - 1), 1 == (Hk = mk(jk = kk(vk, Zk), Xk, Mk = jk.length, Uk = Xk.length)) && (Zk--, Gk(jk, Pk < Mk ? Lk : vk, Mk))) : (0 == Zk && (Hk = Zk = 1), jk = vk.slice()), (Mk = jk.length) < Uk && jk.unshift(0), Gk(Xk, jk, Uk), -1 == Hk && (Hk = mk(vk, Xk, Pk, Uk = Xk.length)) < 1 && (Zk++, Gk(Xk, Pk < Uk ? Lk : vk, Uk)), Uk = Xk.length) : 0 === Hk && (Zk++, Xk = [0]), ek[dk++] = Zk, Hk && Xk[0] ? Xk[Uk++] = Tk[qk] || 0 : (Xk = [Tk[qk]], Uk = 1)
          } while ((qk++ < Ck || void 0 !== Xk[0]) && lk--)
        }
        return ek[0] || ek.shift(), nk.e = Jk, Hx(nk, xk ? ck + Gx(nk) + 1 : ck)
      }
    }();

    function mx(kk, mk) {
      var Gk, Qk, hk, ck, xk, Hk = 0,
        Jk = 0,
        dk = kk.constructor,
        Zk = dk.precision;
      if (Gx(kk) > 16) throw Error(Bc + Gx(kk));
      if (!kk.s) return new dk(Yc);
      for (null == mk ? (Kc = !1, xk = Zk) : xk = mk, ck = new dk(.03125); kk.abs().gte(.1);) kk = kk.times(ck), Jk += 5;
      for (xk += Math.log(Wc(2, Jk)) / Math.LN10 * 2 + 5 | 0, Gk = Qk = hk = new dk(Yc), dk.precision = xk;;) {
        if (Qk = Hx(Qk.times(kk), xk), Gk = Gk.times(++Hk), sc((ck = hk.plus(kx(Qk, Gk, xk))).d).slice(0, xk) === sc(hk.d).slice(0, xk)) {
          for (; Jk--;) hk = Hx(hk.times(hk), xk);
          return dk.precision = Zk, null == mk ? (Kc = !0, Hx(hk, Zk)) : hk
        }
        hk = ck
      }
    }

    function Gx(kk) {
      for (var mk = 7 * kk.e, Gk = kk.d[0]; Gk >= 10; Gk /= 10) mk++;
      return mk
    }

    function Qx(kk, mk, Gk) {
      if (mk > kk.LN10.sd()) throw Kc = !0, Gk && (kk.precision = Gk), Error(bc + "LN10 precision limit exceeded");
      return Hx(new kk(kk.LN10), mk)
    }

    function hx(kk) {
      for (var mk = ""; kk--;) mk += "0";
      return mk
    }

    function cx(kk, mk) {
      var Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk = 1,
        Mk = kk,
        nk = Mk.d,
        ek = Mk.constructor,
        Xk = ek.precision;
      if (Mk.s < 1) throw Error(bc + (Mk.s ? "NaN" : "-Infinity"));
      if (Mk.eq(Yc)) return new ek(0);
      if (null == mk ? (Kc = !1, dk = Xk) : dk = mk, Mk.eq(10)) return null == mk && (Kc = !0), Qx(ek, dk);
      if (dk += 10, ek.precision = dk, Qk = (Gk = sc(nk)).charAt(0), ck = Gx(Mk), !(Math.abs(ck) < 15e14)) return Jk = Qx(ek, dk + 2, Xk).times(ck + ""), Mk = cx(new ek(Qk + "." + Gk.slice(1)), dk - 10).plus(Jk), ek.precision = Xk, null == mk ? (Kc = !0, Hx(Mk, Xk)) : Mk;
      for (; Qk < 7 && 1 != Qk || 1 == Qk && Gk.charAt(1) > 3;) Qk = (Gk = sc((Mk = Mk.times(kk)).d)).charAt(0), jk++;
      for (ck = Gx(Mk), Qk > 1 ? (Mk = new ek("0." + Gk), ck++) : Mk = new ek(Qk + "." + Gk.slice(1)), Hk = xk = Mk = kx(Mk.minus(Yc), Mk.plus(Yc), dk), Zk = Hx(Mk.times(Mk), dk), hk = 3;;) {
        if (xk = Hx(xk.times(Zk), dk), sc((Jk = Hk.plus(kx(xk, new ek(hk), dk))).d).slice(0, dk) === sc(Hk.d).slice(0, dk)) return Hk = Hk.times(2), 0 !== ck && (Hk = Hk.plus(Qx(ek, dk + 2, Xk).times(ck + ""))), Hk = kx(Hk, new ek(jk), dk), ek.precision = Xk, null == mk ? (Kc = !0, Hx(Hk, Xk)) : Hk;
        Hk = Jk, hk += 2
      }
    }

    function xx(kk, mk) {
      var Gk, Qk, hk;
      for ((Gk = mk.indexOf(".")) > -1 && (mk = mk.replace(".", "")), (Qk = mk.search(/e/i)) > 0 ? (Gk < 0 && (Gk = Qk), Gk += +mk.slice(Qk + 1), mk = mk.substring(0, Qk)) : Gk < 0 && (Gk = mk.length), Qk = 0; 48 === mk.charCodeAt(Qk);) ++Qk;
      for (hk = mk.length; 48 === mk.charCodeAt(hk - 1);) --hk;
      if (mk = mk.slice(Qk, hk)) {
        if (hk -= Qk, Gk = Gk - Qk - 1, kk.e = Nc(Gk / 7), kk.d = [], Qk = (Gk + 1) % 7, Gk < 0 && (Qk += 7), Qk < hk) {
          for (Qk && kk.d.push(+mk.slice(0, Qk)), hk -= 7; Qk < hk;) kk.d.push(+mk.slice(Qk, Qk += 7));
          Qk = 7 - (mk = mk.slice(Qk)).length
        } else Qk -= hk;
        for (; Qk--;) mk += "0";
        if (kk.d.push(+mk), Kc && (kk.e > yc || kk.e < -yc)) throw Error(Bc + Gk)
      } else kk.s = 0, kk.e = 0, kk.d = [0];
      return kk
    }

    function Hx(kk, mk, Gk) {
      var Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk = kk.d;
      for (xk = 1, ck = jk[0]; ck >= 10; ck /= 10) xk++;
      if ((Qk = mk - xk) < 0) Qk += 7, hk = mk, dk = jk[Zk = 0];
      else {
        if ((Zk = Math.ceil((Qk + 1) / 7)) >= (ck = jk.length)) return kk;
        for (dk = ck = jk[Zk], xk = 1; ck >= 10; ck /= 10) xk++;
        hk = (Qk %= 7) - 7 + xk
      }
      if (void 0 !== Gk && (Hk = dk / (ck = Wc(10, xk - hk - 1)) % 10 | 0, Jk = mk < 0 || void 0 !== jk[Zk + 1] || dk % ck, Jk = Gk < 4 ? (Hk || Jk) && (0 == Gk || Gk == (kk.s < 0 ? 3 : 2)) : Hk > 5 || 5 == Hk && (4 == Gk || Jk || 6 == Gk && (Qk > 0 ? hk > 0 ? dk / Wc(10, xk - hk) : 0 : jk[Zk - 1]) % 10 & 1 || Gk == (kk.s < 0 ? 8 : 7))), mk < 1 || !jk[0]) return Jk ? (ck = Gx(kk), jk.length = 1, mk = mk - ck - 1, jk[0] = Wc(10, (7 - mk % 7) % 7), kk.e = Nc(-mk / 7) || 0) : (jk.length = 1, jk[0] = kk.e = kk.s = 0), kk;
      if (0 == Qk ? (jk.length = Zk, ck = 1, Zk--) : (jk.length = Zk + 1, ck = Wc(10, 7 - Qk), jk[Zk] = hk > 0 ? (dk / Wc(10, xk - hk) % Wc(10, hk) | 0) * ck : 0), Jk)
        for (;;) {
          if (0 == Zk) {
            (jk[0] += ck) == zc && (jk[0] = 1, ++kk.e);
            break
          }
          if (jk[Zk] += ck, jk[Zk] != zc) break;
          jk[Zk--] = 0, ck = 1
        }
      for (Qk = jk.length; 0 === jk[--Qk];) jk.pop();
      if (Kc && (kk.e > yc || kk.e < -yc)) throw Error(Bc + Gx(kk));
      return kk
    }

    function Jx(kk, mk) {
      var Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk = kk.constructor,
        nk = Mk.precision;
      if (!kk.s || !mk.s) return mk.s ? mk.s = -mk.s : mk = new Mk(kk), Kc ? Hx(mk, nk) : mk;
      if (Jk = kk.d, jk = mk.d, Qk = mk.e, dk = kk.e, Jk = Jk.slice(), xk = dk - Qk) {
        for ((Zk = xk < 0) ? (Gk = Jk, xk = -xk, Hk = jk.length) : (Gk = jk, Qk = dk, Hk = Jk.length), xk > (hk = Math.max(Math.ceil(nk / 7), Hk) + 2) && (xk = hk, Gk.length = 1), Gk.reverse(), hk = xk; hk--;) Gk.push(0);
        Gk.reverse()
      } else {
        for ((Zk = (hk = Jk.length) < (Hk = jk.length)) && (Hk = hk), hk = 0; hk < Hk; hk++)
          if (Jk[hk] != jk[hk]) {
            Zk = Jk[hk] < jk[hk];
            break
          } xk = 0
      }
      for (Zk && (Gk = Jk, Jk = jk, jk = Gk, mk.s = -mk.s), Hk = Jk.length, hk = jk.length - Hk; hk > 0; --hk) Jk[Hk++] = 0;
      for (hk = jk.length; hk > xk;) {
        if (Jk[--hk] < jk[hk]) {
          for (ck = hk; ck && 0 === Jk[--ck];) Jk[ck] = zc - 1;
          --Jk[ck], Jk[hk] += zc
        }
        Jk[hk] -= jk[hk]
      }
      for (; 0 === Jk[--Hk];) Jk.pop();
      for (; 0 === Jk[0]; Jk.shift()) --Qk;
      return Jk[0] ? (mk.d = Jk, mk.e = Qk, Kc ? Hx(mk, nk) : mk) : new Mk(0)
    }

    function dx(kk, mk, Gk) {
      var Qk, hk = Gx(kk),
        ck = sc(kk.d),
        xk = ck.length;
      return mk ? (Gk && (Qk = Gk - xk) > 0 ? ck = ck.charAt(0) + "." + ck.slice(1) + hx(Qk) : xk > 1 && (ck = ck.charAt(0) + "." + ck.slice(1)), ck = ck + (hk < 0 ? "e" : "e+") + hk) : hk < 0 ? (ck = "0." + hx(-hk - 1) + ck, Gk && (Qk = Gk - xk) > 0 && (ck += hx(Qk))) : hk >= xk ? (ck += hx(hk + 1 - xk), Gk && (Qk = Gk - hk - 1) > 0 && (ck = ck + "." + hx(Qk))) : ((Qk = hk + 1) < xk && (ck = ck.slice(0, Qk) + "." + ck.slice(Qk)), Gk && (Qk = Gk - xk) > 0 && (hk + 1 === xk && (ck += "."), ck += hx(Qk))), kk.s < 0 ? "-" + ck : ck
    }

    function Zx(kk, mk) {
      if (kk.length > mk) return kk.length = mk, !0
    }

    function jx(kk) {
      if (!kk || "object" !== typeof kk) throw Error(bc + "Object expected");
      var mk, Gk, Qk, hk = ["precision", 1, Oc, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (mk = 0; mk < hk.length; mk += 3)
        if (void 0 !== (Qk = kk[Gk = hk[mk]])) {
          if (!(Nc(Qk) === Qk && Qk >= hk[mk + 1] && Qk <= hk[mk + 2])) throw Error(tc + Gk + ": " + Qk);
          this[Gk] = Qk
        } if (void 0 !== (Qk = kk[Gk = "LN10"])) {
        if (Qk != Math.LN10) throw Error(tc + Gk + ": " + Qk);
        this[Gk] = new this(Qk)
      }
      return this
    }
    var Mx = function kk(mk) {
      var Gk, Qk, hk;

      function ck(kk) {
        var mk = this;
        if (!(mk instanceof ck)) return new ck(kk);
        if (mk.constructor = ck, kk instanceof ck) return mk.s = kk.s, mk.e = kk.e, void(mk.d = (kk = kk.d) ? kk.slice() : kk);
        if ("number" === typeof kk) {
          if (0 * kk !== 0) throw Error(tc + kk);
          if (kk > 0) mk.s = 1;
          else {
            if (!(kk < 0)) return mk.s = 0, mk.e = 0, void(mk.d = [0]);
            kk = -kk, mk.s = -1
          }
          return kk === ~~kk && kk < 1e7 ? (mk.e = 0, void(mk.d = [kk])) : xx(mk, kk.toString())
        }
        if ("string" !== typeof kk) throw Error(tc + kk);
        if (45 === kk.charCodeAt(0) ? (kk = kk.slice(1), mk.s = -1) : mk.s = 1, !Vc.test(kk)) throw Error(tc + kk);
        xx(mk, kk)
      }
      if (ck.prototype = Fc, ck.ROUND_UP = 0, ck.ROUND_DOWN = 1, ck.ROUND_CEIL = 2, ck.ROUND_FLOOR = 3, ck.ROUND_HALF_UP = 4, ck.ROUND_HALF_DOWN = 5, ck.ROUND_HALF_EVEN = 6, ck.ROUND_HALF_CEIL = 7, ck.ROUND_HALF_FLOOR = 8, ck.clone = kk, ck.config = ck.set = jx, void 0 === mk && (mk = {}), mk)
        for (hk = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Gk = 0; Gk < hk.length;) mk.hasOwnProperty(Qk = hk[Gk++]) || (mk[Qk] = this[Qk]);
      return ck.config(mk), ck
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Yc = new Mx(1);
    var nx, ex = Mx;
    ! function(kk) {
      kk.AED = "aed", kk.AFN = "afn", kk.ALL = "all", kk.AMD = "amd", kk.ANG = "ang", kk.AOA = "aoa", kk.ARS = "ars", kk.AUD = "aud", kk.AWG = "awg", kk.AZN = "azn", kk.BAM = "bam", kk.BBD = "bbd", kk.BDT = "bdt", kk.BGN = "bgn", kk.BHD = "bhd", kk.BIF = "bif", kk.BMD = "bmd", kk.BND = "bnd", kk.BOB = "bob", kk.BOV = "bov", kk.BRL = "brl", kk.BSD = "bsd", kk.BTN = "btn", kk.BWP = "bwp", kk.BYN = "byn", kk.BYR = "byr", kk.BZD = "bzd", kk.CAD = "cad", kk.CDF = "cdf", kk.CHE = "che", kk.CHF = "chf", kk.CHW = "chw", kk.CLF = "clf", kk.CLP = "clp", kk.CNY = "cny", kk.COP = "cop", kk.COU = "cou", kk.CRC = "crc", kk.CUC = "cuc", kk.CUP = "cup", kk.CVE = "cve", kk.CZK = "czk", kk.DJF = "djf", kk.DKK = "dkk", kk.DOP = "dop", kk.DZD = "dzd", kk.EGP = "egp", kk.ERN = "ern", kk.ETB = "etb", kk.EUR = "eur", kk.FJD = "fjd", kk.FKP = "fkp", kk.GBP = "gbp", kk.GEL = "gel", kk.GHS = "ghs", kk.GIP = "gip", kk.GMD = "gmd", kk.GNF = "gnf", kk.GTQ = "gtq", kk.GYD = "gyd", kk.HKD = "hkd", kk.HNL = "hnl", kk.HRK = "hrk", kk.HTG = "htg", kk.HUF = "huf", kk.IDR = "idr", kk.ILS = "ils", kk.INR = "inr", kk.IQD = "iqd", kk.IRR = "irr", kk.ISK = "isk", kk.JMD = "jmd", kk.JOD = "jod", kk.JPY = "jpy", kk.KES = "kes", kk.KGS = "kgs", kk.KHR = "khr", kk.KMF = "kmf", kk.KPW = "kpw", kk.KRW = "krw", kk.KWD = "kwd", kk.KYD = "kyd", kk.KZT = "kzt", kk.LAK = "lak", kk.LBP = "lbp", kk.LKR = "lkr", kk.LRD = "lrd", kk.LSL = "lsl", kk.LTL = "ltl", kk.LVL = "lvl", kk.LYD = "lyd", kk.MAD = "mad", kk.MDL = "mdl", kk.MGA = "mga", kk.MKD = "mkd", kk.MMK = "mmk", kk.MNT = "mnt", kk.MOP = "mop", kk.MRO = "mro", kk.MUR = "mur", kk.MVR = "mvr", kk.MWK = "mwk", kk.MXN = "mxn", kk.MXV = "mxv", kk.MYR = "myr", kk.MZN = "mzn", kk.NAD = "nad", kk.NGN = "ngn", kk.NIO = "nio", kk.NOK = "nok", kk.NPR = "npr", kk.NZD = "nzd", kk.OMR = "omr", kk.PAB = "pab", kk.PEN = "pen", kk.PGK = "pgk", kk.PHP = "php", kk.PKR = "pkr", kk.PLN = "pln", kk.PYG = "pyg", kk.QAR = "qar", kk.RON = "ron", kk.RSD = "rsd", kk.RUB = "rub", kk.RWF = "rwf", kk.SAR = "sar", kk.SBD = "sbd", kk.SCR = "scr", kk.SDG = "sdg", kk.SEK = "sek", kk.SGD = "sgd", kk.SHP = "shp", kk.SLL = "sll", kk.SOS = "sos", kk.SRD = "srd", kk.SSP = "ssp", kk.STD = "std", kk.SVC = "svc", kk.SYP = "syp", kk.SZL = "szl", kk.THB = "thb", kk.TJS = "tjs", kk.TMT = "tmt", kk.TND = "tnd", kk.TOP = "top", kk.TRY = "try", kk.TTD = "ttd", kk.TWD = "twd", kk.TZS = "tzs", kk.UAH = "uah", kk.UGX = "ugx", kk.USD = "usd", kk.USN = "usn", kk.USS = "uss", kk.UYI = "uyi", kk.UYU = "uyu", kk.UZS = "uzs", kk.VEF = "vef", kk.VND = "vnd", kk.VUV = "vuv", kk.WST = "wst", kk.XAF = "xaf", kk.XAG = "xag", kk.XAU = "xau", kk.XBA = "xba", kk.XBB = "xbb", kk.XBC = "xbc", kk.XBD = "xbd", kk.XCD = "xcd", kk.XDR = "xdr", kk.XFU = "xfu", kk.XOF = "xof", kk.XPD = "xpd", kk.XPF = "xpf", kk.XPT = "xpt", kk.XSU = "xsu", kk.XTS = "xts", kk.XUA = "xua", kk.YER = "yer", kk.ZAR = "zar", kk.ZMW = "zmw", kk.ZWL = "zwl"
    }(nx || (nx = {}));
    const Xx = {
      [nx.AED]: 2,
      [nx.AFN]: 2,
      [nx.ALL]: 2,
      [nx.AMD]: 2,
      [nx.ANG]: 2,
      [nx.AOA]: 2,
      [nx.ARS]: 2,
      [nx.AUD]: 2,
      [nx.AWG]: 2,
      [nx.AZN]: 2,
      [nx.BAM]: 2,
      [nx.BBD]: 2,
      [nx.BDT]: 2,
      [nx.BGN]: 2,
      [nx.BHD]: 3,
      [nx.BIF]: 0,
      [nx.BMD]: 2,
      [nx.BND]: 2,
      [nx.BOB]: 2,
      [nx.BOV]: 2,
      [nx.BRL]: 2,
      [nx.BSD]: 2,
      [nx.BTN]: 2,
      [nx.BWP]: 2,
      [nx.BYR]: 0,
      [nx.BYN]: 2,
      [nx.BZD]: 2,
      [nx.CAD]: 2,
      [nx.CDF]: 2,
      [nx.CHE]: 2,
      [nx.CHF]: 2,
      [nx.CHW]: 2,
      [nx.CLF]: 0,
      [nx.CLP]: 0,
      [nx.CNY]: 2,
      [nx.COP]: 2,
      [nx.COU]: 2,
      [nx.CRC]: 2,
      [nx.CUC]: 2,
      [nx.CUP]: 2,
      [nx.CVE]: 2,
      [nx.CZK]: 2,
      [nx.DJF]: 0,
      [nx.DKK]: 2,
      [nx.DOP]: 2,
      [nx.DZD]: 2,
      [nx.EGP]: 2,
      [nx.ERN]: 2,
      [nx.ETB]: 2,
      [nx.EUR]: 2,
      [nx.FJD]: 2,
      [nx.FKP]: 2,
      [nx.GBP]: 2,
      [nx.GEL]: 2,
      [nx.GHS]: 2,
      [nx.GIP]: 2,
      [nx.GMD]: 2,
      [nx.GNF]: 0,
      [nx.GTQ]: 2,
      [nx.GYD]: 2,
      [nx.HKD]: 2,
      [nx.HNL]: 2,
      [nx.HRK]: 2,
      [nx.HTG]: 2,
      [nx.HUF]: 2,
      [nx.IDR]: 2,
      [nx.ILS]: 2,
      [nx.INR]: 2,
      [nx.IQD]: 3,
      [nx.IRR]: 2,
      [nx.ISK]: 0,
      [nx.JMD]: 2,
      [nx.JOD]: 3,
      [nx.JPY]: 0,
      [nx.KES]: 2,
      [nx.KGS]: 2,
      [nx.KHR]: 2,
      [nx.KMF]: 0,
      [nx.KPW]: 2,
      [nx.KRW]: 0,
      [nx.KWD]: 3,
      [nx.KYD]: 2,
      [nx.KZT]: 2,
      [nx.LAK]: 2,
      [nx.LBP]: 2,
      [nx.LKR]: 2,
      [nx.LRD]: 2,
      [nx.LSL]: 2,
      [nx.LTL]: 2,
      [nx.LVL]: 2,
      [nx.LYD]: 3,
      [nx.MAD]: 2,
      [nx.MDL]: 2,
      [nx.MGA]: 2,
      [nx.MKD]: 2,
      [nx.MMK]: 2,
      [nx.MNT]: 2,
      [nx.MOP]: 2,
      [nx.MRO]: 2,
      [nx.MUR]: 2,
      [nx.MVR]: 2,
      [nx.MWK]: 2,
      [nx.MXN]: 2,
      [nx.MXV]: 2,
      [nx.MYR]: 2,
      [nx.MZN]: 2,
      [nx.NAD]: 2,
      [nx.NGN]: 2,
      [nx.NIO]: 2,
      [nx.NOK]: 2,
      [nx.NPR]: 2,
      [nx.NZD]: 2,
      [nx.OMR]: 3,
      [nx.PAB]: 2,
      [nx.PEN]: 2,
      [nx.PGK]: 2,
      [nx.PHP]: 2,
      [nx.PKR]: 2,
      [nx.PLN]: 2,
      [nx.PYG]: 0,
      [nx.QAR]: 2,
      [nx.RON]: 2,
      [nx.RSD]: 2,
      [nx.RUB]: 2,
      [nx.RWF]: 0,
      [nx.SAR]: 2,
      [nx.SBD]: 2,
      [nx.SCR]: 2,
      [nx.SDG]: 2,
      [nx.SEK]: 2,
      [nx.SGD]: 2,
      [nx.SHP]: 2,
      [nx.SLL]: 2,
      [nx.SOS]: 2,
      [nx.SRD]: 2,
      [nx.SSP]: 2,
      [nx.STD]: 2,
      [nx.SVC]: 2,
      [nx.SYP]: 2,
      [nx.SZL]: 2,
      [nx.THB]: 2,
      [nx.TJS]: 2,
      [nx.TMT]: 2,
      [nx.TND]: 3,
      [nx.TOP]: 2,
      [nx.TRY]: 2,
      [nx.TTD]: 2,
      [nx.TWD]: 2,
      [nx.TZS]: 2,
      [nx.UAH]: 2,
      [nx.UGX]: 0,
      [nx.USD]: 2,
      [nx.USN]: 2,
      [nx.USS]: 2,
      [nx.UYI]: 0,
      [nx.UYU]: 2,
      [nx.UZS]: 2,
      [nx.VEF]: 2,
      [nx.VND]: 0,
      [nx.VUV]: 0,
      [nx.WST]: 2,
      [nx.XAF]: 0,
      [nx.XAG]: 0,
      [nx.XAU]: 0,
      [nx.XBA]: 0,
      [nx.XBB]: 0,
      [nx.XBC]: 0,
      [nx.XBD]: 0,
      [nx.XCD]: 2,
      [nx.XDR]: 0,
      [nx.XFU]: 0,
      [nx.XOF]: 0,
      [nx.XPD]: 0,
      [nx.XPF]: 0,
      [nx.XPT]: 0,
      [nx.XSU]: 0,
      [nx.XTS]: 0,
      [nx.XUA]: 0,
      [nx.YER]: 2,
      [nx.ZAR]: 2,
      [nx.ZMW]: 2,
      [nx.ZWL]: 2
    };
    var Ux, gx = {
        formatPrice: function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Gk,
            currency: Qk
          } = kk;
          return Intl.NumberFormat(mk, {
            style: "currency",
            currency: Qk
          }).format(function(kk, mk) {
            const Gk = Xx[mk];
            if (null == Gk) return console.warn(`Unexpected currency ${mk}`), kk;
            return new ex(kk).dividedBy(10 ** Gk).toNumber()
          }(Gk, Qk))
        }
      },
      lx = {
        exports: {}
      };
    Ux || (Ux = 1, function(kk, mk) {
      var Gk = "__lodash_hash_undefined__",
        Qk = 9007199254740991,
        ck = "[object Arguments]",
        xk = "[object Array]",
        Hk = "[object Boolean]",
        Jk = "[object Date]",
        dk = "[object Error]",
        Zk = "[object Function]",
        jk = "[object Map]",
        Mk = "[object Number]",
        nk = "[object Object]",
        ek = "[object Promise]",
        Xk = "[object RegExp]",
        Uk = "[object Set]",
        gk = "[object String]",
        lk = "[object Symbol]",
        pk = "[object WeakMap]",
        qk = "[object ArrayBuffer]",
        Ck = "[object DataView]",
        Rk = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Pk = /^\w*$/,
        Lk = /^\./,
        ik = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Ik = /\\(\\)?/g,
        Tk = /^\[object .+?Constructor\]$/,
        vk = /^(?:0|[1-9]\d*)$/,
        Sk = {};
      Sk["[object Float32Array]"] = Sk["[object Float64Array]"] = Sk["[object Int8Array]"] = Sk["[object Int16Array]"] = Sk["[object Int32Array]"] = Sk["[object Uint8Array]"] = Sk["[object Uint8ClampedArray]"] = Sk["[object Uint16Array]"] = Sk["[object Uint32Array]"] = !0, Sk[ck] = Sk[xk] = Sk[qk] = Sk[Hk] = Sk[Ck] = Sk[Jk] = Sk[dk] = Sk[Zk] = Sk[jk] = Sk[Mk] = Sk[nk] = Sk[Xk] = Sk[Uk] = Sk[gk] = Sk[pk] = !1;
      var uk = "object" == typeof hk && hk && hk.Object === Object && hk,
        Dk = "object" == typeof self && self && self.Object === Object && self,
        ak = uk || Dk || Function("return this")(),
        wk = mk && !mk.nodeType && mk,
        Ek = wk && kk && !kk.nodeType && kk,
        Yk = Ek && Ek.exports === wk && uk.process,
        Ok = function() {
          try {
            return Yk && Yk.binding("util")
          } catch (kk) {}
        }(),
        Kk = Ok && Ok.isTypedArray;

      function bk(kk, mk) {
        for (var Gk = -1, Qk = kk ? kk.length : 0; ++Gk < Qk && !1 !== mk(kk[Gk], Gk, kk););
        return kk
      }

      function tk(kk, mk) {
        for (var Gk = -1, Qk = kk ? kk.length : 0; ++Gk < Qk;)
          if (mk(kk[Gk], Gk, kk)) return !0;
        return !1
      }

      function Bk(kk) {
        var mk = !1;
        if (null != kk && "function" != typeof kk.toString) try {
          mk = !!(kk + "")
        } catch (Gk) {}
        return mk
      }

      function Nk(kk) {
        var mk = -1,
          Gk = Array(kk.size);
        return kk.forEach((function(kk, Qk) {
          Gk[++mk] = [Qk, kk]
        })), Gk
      }

      function Wk(kk, mk) {
        return function(Gk) {
          return kk(mk(Gk))
        }
      }

      function Vk(kk) {
        var mk = -1,
          Gk = Array(kk.size);
        return kk.forEach((function(kk) {
          Gk[++mk] = kk
        })), Gk
      }
      var zk = Array.prototype,
        Ak = Function.prototype,
        yk = Object.prototype,
        Fk = ak["__core-js_shared__"],
        fk = function() {
          var kk = /[^.]+$/.exec(Fk && Fk.keys && Fk.keys.IE_PROTO || "");
          return kk ? "Symbol(src)_1." + kk : ""
        }(),
        rk = Ak.toString,
        sk = yk.hasOwnProperty,
        km = yk.toString,
        mm = RegExp("^" + rk.call(sk).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        Gm = ak.Symbol,
        Qm = ak.Uint8Array,
        hm = Wk(Object.getPrototypeOf, Object),
        cm = Object.create,
        xm = yk.propertyIsEnumerable,
        Hm = zk.splice,
        Jm = Wk(Object.keys, Object),
        dm = Nm(ak, "DataView"),
        Zm = Nm(ak, "Map"),
        jm = Nm(ak, "Promise"),
        Mm = Nm(ak, "Set"),
        nm = Nm(ak, "WeakMap"),
        em = Nm(Object, "create"),
        Xm = rm(dm),
        Um = rm(Zm),
        gm = rm(jm),
        lm = rm(Mm),
        pm = rm(nm),
        qm = Gm ? Gm.prototype : void 0,
        Cm = qm ? qm.valueOf : void 0,
        om = qm ? qm.toString : void 0;

      function Rm(kk) {
        var mk = -1,
          Gk = kk ? kk.length : 0;
        for (this.clear(); ++mk < Gk;) {
          var Qk = kk[mk];
          this.set(Qk[0], Qk[1])
        }
      }

      function Pm(kk) {
        var mk = -1,
          Gk = kk ? kk.length : 0;
        for (this.clear(); ++mk < Gk;) {
          var Qk = kk[mk];
          this.set(Qk[0], Qk[1])
        }
      }

      function Lm(kk) {
        var mk = -1,
          Gk = kk ? kk.length : 0;
        for (this.clear(); ++mk < Gk;) {
          var Qk = kk[mk];
          this.set(Qk[0], Qk[1])
        }
      }

      function im(kk) {
        var mk = -1,
          Gk = kk ? kk.length : 0;
        for (this.__data__ = new Lm; ++mk < Gk;) this.add(kk[mk])
      }

      function Im(kk) {
        this.__data__ = new Pm(kk)
      }

      function Tm(kk, mk) {
        var Gk = GG(kk) || mG(kk) ? function(kk, mk) {
            for (var Gk = -1, Qk = Array(kk); ++Gk < kk;) Qk[Gk] = mk(Gk);
            return Qk
          }(kk.length, String) : [],
          Qk = Gk.length,
          hk = !!Qk;
        for (var ck in kk) !sk.call(kk, ck) || hk && ("length" == ck || Vm(ck, Qk)) || Gk.push(ck);
        return Gk
      }

      function Sm(kk, mk) {
        for (var Gk = kk.length; Gk--;)
          if (kG(kk[Gk][0], mk)) return Gk;
        return -1
      }
      Rm.prototype.clear = function() {
        this.__data__ = em ? em(null) : {}
      }, Rm.prototype.delete = function(kk) {
        return this.has(kk) && delete this.__data__[kk]
      }, Rm.prototype.get = function(kk) {
        var mk = this.__data__;
        if (em) {
          var Qk = mk[kk];
          return Qk === Gk ? void 0 : Qk
        }
        return sk.call(mk, kk) ? mk[kk] : void 0
      }, Rm.prototype.has = function(kk) {
        var mk = this.__data__;
        return em ? void 0 !== mk[kk] : sk.call(mk, kk)
      }, Rm.prototype.set = function(kk, mk) {
        return this.__data__[kk] = em && void 0 === mk ? Gk : mk, this
      }, Pm.prototype.clear = function() {
        this.__data__ = []
      }, Pm.prototype.delete = function(kk) {
        var mk = this.__data__,
          Gk = Sm(mk, kk);
        return !(Gk < 0) && (Gk == mk.length - 1 ? mk.pop() : Hm.call(mk, Gk, 1), !0)
      }, Pm.prototype.get = function(kk) {
        var mk = this.__data__,
          Gk = Sm(mk, kk);
        return Gk < 0 ? void 0 : mk[Gk][1]
      }, Pm.prototype.has = function(kk) {
        return Sm(this.__data__, kk) > -1
      }, Pm.prototype.set = function(kk, mk) {
        var Gk = this.__data__,
          Qk = Sm(Gk, kk);
        return Qk < 0 ? Gk.push([kk, mk]) : Gk[Qk][1] = mk, this
      }, Lm.prototype.clear = function() {
        this.__data__ = {
          hash: new Rm,
          map: new(Zm || Pm),
          string: new Rm
        }
      }, Lm.prototype.delete = function(kk) {
        return Bm(this, kk).delete(kk)
      }, Lm.prototype.get = function(kk) {
        return Bm(this, kk).get(kk)
      }, Lm.prototype.has = function(kk) {
        return Bm(this, kk).has(kk)
      }, Lm.prototype.set = function(kk, mk) {
        return Bm(this, kk).set(kk, mk), this
      }, im.prototype.add = im.prototype.push = function(kk) {
        return this.__data__.set(kk, Gk), this
      }, im.prototype.has = function(kk) {
        return this.__data__.has(kk)
      }, Im.prototype.clear = function() {
        this.__data__ = new Pm
      }, Im.prototype.delete = function(kk) {
        return this.__data__.delete(kk)
      }, Im.prototype.get = function(kk) {
        return this.__data__.get(kk)
      }, Im.prototype.has = function(kk) {
        return this.__data__.has(kk)
      }, Im.prototype.set = function(kk, mk) {
        var Gk = this.__data__;
        if (Gk instanceof Pm) {
          var Qk = Gk.__data__;
          if (!Zm || Qk.length < 199) return Qk.push([kk, mk]), this;
          Gk = this.__data__ = new Lm(Qk)
        }
        return Gk.set(kk, mk), this
      };
      var um = function(kk, mk, Gk) {
        for (var Qk = -1, hk = Object(kk), ck = Gk(kk), xk = ck.length; xk--;) {
          var Hk = ck[++Qk];
          if (!1 === mk(hk[Hk], Hk, hk)) break
        }
        return kk
      };

      function Dm(kk, mk) {
        return kk && um(kk, mk, jG)
      }

      function am(kk, mk) {
        for (var Gk = 0, Qk = (mk = zm(mk, kk) ? [mk] : bm(mk)).length; null != kk && Gk < Qk;) kk = kk[fm(mk[Gk++])];
        return Gk && Gk == Qk ? kk : void 0
      }

      function wm(kk, mk) {
        return null != kk && mk in Object(kk)
      }

      function Em(kk, mk, Gk, Qk, hk) {
        return kk === mk || (null == kk || null == mk || !xG(kk) && !HG(mk) ? kk !== kk && mk !== mk : function(kk, mk, Gk, Qk, hk, Zk) {
          var ek = GG(kk),
            pk = GG(mk),
            Rk = xk,
            Pk = xk;
          ek || (Rk = (Rk = Wm(kk)) == ck ? nk : Rk), pk || (Pk = (Pk = Wm(mk)) == ck ? nk : Pk);
          var Lk = Rk == nk && !Bk(kk),
            ik = Pk == nk && !Bk(mk),
            Ik = Rk == Pk;
          if (Ik && !Lk) return Zk || (Zk = new Im), ek || ZG(kk) ? tm(kk, mk, Gk, Qk, hk, Zk) : function(kk, mk, Gk, Qk, hk, ck, xk) {
            switch (Gk) {
              case Ck:
                if (kk.byteLength != mk.byteLength || kk.byteOffset != mk.byteOffset) return !1;
                kk = kk.buffer, mk = mk.buffer;
              case qk:
                return !(kk.byteLength != mk.byteLength || !Qk(new Qm(kk), new Qm(mk)));
              case Hk:
              case Jk:
              case Mk:
                return kG(+kk, +mk);
              case dk:
                return kk.name == mk.name && kk.message == mk.message;
              case Xk:
              case gk:
                return kk == mk + "";
              case jk:
                var Zk = Nk;
              case Uk:
                var nk = 2 & ck;
                if (Zk || (Zk = Vk), kk.size != mk.size && !nk) return !1;
                var ek = xk.get(kk);
                if (ek) return ek == mk;
                ck |= 1, xk.set(kk, mk);
                var pk = tm(Zk(kk), Zk(mk), Qk, hk, ck, xk);
                return xk.delete(kk), pk;
              case lk:
                if (Cm) return Cm.call(kk) == Cm.call(mk)
            }
            return !1
          }(kk, mk, Rk, Gk, Qk, hk, Zk);
          if (!(2 & hk)) {
            var Tk = Lk && sk.call(kk, "__wrapped__"),
              vk = ik && sk.call(mk, "__wrapped__");
            if (Tk || vk) {
              var Sk = Tk ? kk.value() : kk,
                uk = vk ? mk.value() : mk;
              return Zk || (Zk = new Im), Gk(Sk, uk, Qk, hk, Zk)
            }
          }
          return !!Ik && (Zk || (Zk = new Im), function(kk, mk, Gk, Qk, hk, ck) {
            var xk = 2 & hk,
              Hk = jG(kk),
              Jk = Hk.length,
              dk = jG(mk),
              Zk = dk.length;
            if (Jk != Zk && !xk) return !1;
            for (var jk = Jk; jk--;) {
              var Mk = Hk[jk];
              if (!(xk ? Mk in mk : sk.call(mk, Mk))) return !1
            }
            var nk = ck.get(kk);
            if (nk && ck.get(mk)) return nk == mk;
            var ek = !0;
            ck.set(kk, mk), ck.set(mk, kk);
            for (var Xk = xk; ++jk < Jk;) {
              var Uk = kk[Mk = Hk[jk]],
                gk = mk[Mk];
              if (Qk) var lk = xk ? Qk(gk, Uk, Mk, mk, kk, ck) : Qk(Uk, gk, Mk, kk, mk, ck);
              if (!(void 0 === lk ? Uk === gk || Gk(Uk, gk, Qk, hk, ck) : lk)) {
                ek = !1;
                break
              }
              Xk || (Xk = "constructor" == Mk)
            }
            if (ek && !Xk) {
              var pk = kk.constructor,
                qk = mk.constructor;
              pk == qk || !("constructor" in kk) || !("constructor" in mk) || "function" == typeof pk && pk instanceof pk && "function" == typeof qk && qk instanceof qk || (ek = !1)
            }
            return ck.delete(kk), ck.delete(mk), ek
          }(kk, mk, Gk, Qk, hk, Zk))
        }(kk, mk, Em, Gk, Qk, hk))
      }

      function Ym(kk) {
        return !(!xG(kk) || (mk = kk, fk && fk in mk)) && (hG(kk) || Bk(kk) ? mm : Tk).test(rm(kk));
        var mk
      }

      function Om(kk) {
        return "function" == typeof kk ? kk : null == kk ? MG : "object" == typeof kk ? GG(kk) ? (mk = kk[0], Gk = kk[1], zm(mk) && Am(Gk) ? ym(fm(mk), Gk) : function(kk) {
          var Qk = function(kk, mk, Gk) {
            var Qk = null == kk ? void 0 : am(kk, mk);
            return void 0 === Qk ? Gk : Qk
          }(kk, mk);
          return void 0 === Qk && Qk === Gk ? function(kk, mk) {
            return null != kk && function(kk, mk, Gk) {
              mk = zm(mk, kk) ? [mk] : bm(mk);
              for (var Qk, hk = -1, ck = mk.length; ++hk < ck;) {
                var xk = fm(mk[hk]);
                if (!(Qk = null != kk && Gk(kk, xk))) break;
                kk = kk[xk]
              }
              return Qk || !!(ck = kk ? kk.length : 0) && cG(ck) && Vm(xk, ck) && (GG(kk) || mG(kk))
            }(kk, mk, wm)
          }(kk, mk) : Em(Gk, Qk, void 0, 3)
        }) : function(kk) {
          var mk = function(kk) {
            for (var mk = jG(kk), Gk = mk.length; Gk--;) {
              var Qk = mk[Gk],
                hk = kk[Qk];
              mk[Gk] = [Qk, hk, Am(hk)]
            }
            return mk
          }(kk);
          return 1 == mk.length && mk[0][2] ? ym(mk[0][0], mk[0][1]) : function(Gk) {
            return Gk === kk || function(kk, mk, Gk, Qk) {
              var hk = Gk.length,
                ck = hk;
              if (null == kk) return !ck;
              for (kk = Object(kk); hk--;) {
                var xk = Gk[hk];
                if (xk[2] ? xk[1] !== kk[xk[0]] : !(xk[0] in kk)) return !1
              }
              for (; ++hk < ck;) {
                var Hk = (xk = Gk[hk])[0],
                  Jk = kk[Hk],
                  dk = xk[1];
                if (xk[2]) {
                  if (void 0 === Jk && !(Hk in kk)) return !1
                } else if (!Em(dk, Jk, Qk, 3, new Im)) return !1
              }
              return !0
            }(Gk, 0, mk)
          }
        }(kk) : function(kk) {
          return zm(kk) ? (mk = fm(kk), function(kk) {
            return null == kk ? void 0 : kk[mk]
          }) : function(kk) {
            return function(mk) {
              return am(mk, kk)
            }
          }(kk);
          var mk
        }(kk);
        var mk, Gk
      }

      function Km(kk) {
        if (! function(kk) {
            var mk = kk && kk.constructor,
              Gk = "function" == typeof mk && mk.prototype || yk;
            return kk === Gk
          }(kk)) return Jm(kk);
        var mk = [];
        for (var Gk in Object(kk)) sk.call(kk, Gk) && "constructor" != Gk && mk.push(Gk);
        return mk
      }

      function bm(kk) {
        return GG(kk) ? kk : Fm(kk)
      }

      function tm(kk, mk, Gk, Qk, hk, ck) {
        var xk = 2 & hk,
          Hk = kk.length,
          Jk = mk.length;
        if (Hk != Jk && !(xk && Jk > Hk)) return !1;
        var dk = ck.get(kk);
        if (dk && ck.get(mk)) return dk == mk;
        var Zk = -1,
          jk = !0,
          Mk = 1 & hk ? new im : void 0;
        for (ck.set(kk, mk), ck.set(mk, kk); ++Zk < Hk;) {
          var nk = kk[Zk],
            ek = mk[Zk];
          if (Qk) var Xk = xk ? Qk(ek, nk, Zk, mk, kk, ck) : Qk(nk, ek, Zk, kk, mk, ck);
          if (void 0 !== Xk) {
            if (Xk) continue;
            jk = !1;
            break
          }
          if (Mk) {
            if (!tk(mk, (function(kk, mk) {
                if (!Mk.has(mk) && (nk === kk || Gk(nk, kk, Qk, hk, ck))) return Mk.add(mk)
              }))) {
              jk = !1;
              break
            }
          } else if (nk !== ek && !Gk(nk, ek, Qk, hk, ck)) {
            jk = !1;
            break
          }
        }
        return ck.delete(kk), ck.delete(mk), jk
      }

      function Bm(kk, mk) {
        var Gk = kk.__data__;
        return function(kk) {
          var mk = typeof kk;
          return "string" == mk || "number" == mk || "symbol" == mk || "boolean" == mk ? "__proto__" !== kk : null === kk
        }(mk) ? Gk["string" == typeof mk ? "string" : "hash"] : Gk.map
      }

      function Nm(kk, mk) {
        var Gk = function(kk, mk) {
          return null == kk ? void 0 : kk[mk]
        }(kk, mk);
        return Ym(Gk) ? Gk : void 0
      }
      var Wm = function(kk) {
        return km.call(kk)
      };

      function Vm(kk, mk) {
        return !!(mk = null == mk ? Qk : mk) && ("number" == typeof kk || vk.test(kk)) && kk > -1 && kk % 1 == 0 && kk < mk
      }

      function zm(kk, mk) {
        if (GG(kk)) return !1;
        var Gk = typeof kk;
        return !("number" != Gk && "symbol" != Gk && "boolean" != Gk && null != kk && !JG(kk)) || Pk.test(kk) || !Rk.test(kk) || null != mk && kk in Object(mk)
      }

      function Am(kk) {
        return kk === kk && !xG(kk)
      }

      function ym(kk, mk) {
        return function(Gk) {
          return null != Gk && Gk[kk] === mk && (void 0 !== mk || kk in Object(Gk))
        }
      }(dm && Wm(new dm(new ArrayBuffer(1))) != Ck || Zm && Wm(new Zm) != jk || jm && Wm(jm.resolve()) != ek || Mm && Wm(new Mm) != Uk || nm && Wm(new nm) != pk) && (Wm = function(kk) {
        var mk = km.call(kk),
          Gk = mk == nk ? kk.constructor : void 0,
          Qk = Gk ? rm(Gk) : void 0;
        if (Qk) switch (Qk) {
          case Xm:
            return Ck;
          case Um:
            return jk;
          case gm:
            return ek;
          case lm:
            return Uk;
          case pm:
            return pk
        }
        return mk
      });
      var Fm = sm((function(kk) {
        var mk;
        kk = null == (mk = kk) ? "" : function(kk) {
          if ("string" == typeof kk) return kk;
          if (JG(kk)) return om ? om.call(kk) : "";
          var mk = kk + "";
          return "0" == mk && 1 / kk == -1 / 0 ? "-0" : mk
        }(mk);
        var Gk = [];
        return Lk.test(kk) && Gk.push(""), kk.replace(ik, (function(kk, mk, Qk, hk) {
          Gk.push(Qk ? hk.replace(Ik, "$1") : mk || kk)
        })), Gk
      }));

      function fm(kk) {
        if ("string" == typeof kk || JG(kk)) return kk;
        var mk = kk + "";
        return "0" == mk && 1 / kk == -1 / 0 ? "-0" : mk
      }

      function rm(kk) {
        if (null != kk) {
          try {
            return rk.call(kk)
          } catch (mk) {}
          try {
            return kk + ""
          } catch (mk) {}
        }
        return ""
      }

      function sm(kk, mk) {
        if ("function" != typeof kk || mk && "function" != typeof mk) throw new TypeError("Expected a function");
        var Gk = function() {
          var Qk = arguments,
            hk = mk ? mk.apply(this, Qk) : Qk[0],
            ck = Gk.cache;
          if (ck.has(hk)) return ck.get(hk);
          var xk = kk.apply(this, Qk);
          return Gk.cache = ck.set(hk, xk), xk
        };
        return Gk.cache = new(sm.Cache || Lm), Gk
      }

      function kG(kk, mk) {
        return kk === mk || kk !== kk && mk !== mk
      }

      function mG(kk) {
        return function(kk) {
          return HG(kk) && QG(kk)
        }(kk) && sk.call(kk, "callee") && (!xm.call(kk, "callee") || km.call(kk) == ck)
      }
      sm.Cache = Lm;
      var GG = Array.isArray;

      function QG(kk) {
        return null != kk && cG(kk.length) && !hG(kk)
      }

      function hG(kk) {
        var mk = xG(kk) ? km.call(kk) : "";
        return mk == Zk || "[object GeneratorFunction]" == mk
      }

      function cG(kk) {
        return "number" == typeof kk && kk > -1 && kk % 1 == 0 && kk <= Qk
      }

      function xG(kk) {
        var mk = typeof kk;
        return !!kk && ("object" == mk || "function" == mk)
      }

      function HG(kk) {
        return !!kk && "object" == typeof kk
      }

      function JG(kk) {
        return "symbol" == typeof kk || HG(kk) && km.call(kk) == lk
      }
      var dG, ZG = Kk ? (dG = Kk, function(kk) {
        return dG(kk)
      }) : function(kk) {
        return HG(kk) && cG(kk.length) && !!Sk[km.call(kk)]
      };

      function jG(kk) {
        return QG(kk) ? Tm(kk) : Km(kk)
      }

      function MG(kk) {
        return kk
      }
      kk.exports = function(kk, mk, Gk) {
        var Qk, hk = GG(kk) || ZG(kk);
        if (mk = Om(mk), null == Gk)
          if (hk || xG(kk)) {
            var ck = kk.constructor;
            Gk = hk ? GG(kk) ? new ck : [] : hG(ck) && xG(Qk = hm(kk)) ? cm(Qk) : {}
          } else Gk = {};
        return (hk ? bk : Dm)(kk, (function(kk, Qk, hk) {
          return mk(Gk, kk, Qk, hk)
        })), Gk
      }
    }(lx, lx.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: px
    } = Qk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);