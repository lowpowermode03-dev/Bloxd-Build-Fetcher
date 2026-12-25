export const id = 216;
export const ids = [216];
export const modules = {
  10760: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => CN,
      e: () => EB,
      h: () => fg,
      j: () => IB
    });
    var kt = {};
    Bt.r(kt), Bt.d(kt, {
      d: () => Tk,
      i: () => Ak,
      e: () => Jk,
      m: () => ck,
      q: () => Pk,
      u: () => xS,
      z: () => Fk,
      w: () => pk,
      A: () => MS,
      E: () => NS,
      F: () => US,
      J: () => bk,
      M: () => mk,
      P: () => LS,
      Q: () => dS,
      S: () => nS,
      W: () => yk,
      T: () => Ck,
      _: () => DS,
      ab: () => YS
    });
    var St = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Nt(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }
    var gt, Lt = {
      exports: {}
    };
    var Yt, Dt, dt = (gt || (gt = 1, function(tt) {
        var rt = Object.prototype.hasOwnProperty,
          Bt = "~";

        function kt() {}

        function St(tt, rt, Bt) {
          this.fn = tt, this.context = rt, this.once = Bt || !1
        }

        function Nt(tt, rt, kt, Nt, gt) {
          if ("function" !== typeof kt) throw new TypeError("The listener must be a function");
          var Lt = new St(kt, Nt || tt, gt),
            Yt = Bt ? Bt + rt : rt;
          return tt._events[Yt] ? tt._events[Yt].fn ? tt._events[Yt] = [tt._events[Yt], Lt] : tt._events[Yt].push(Lt) : (tt._events[Yt] = Lt, tt._eventsCount++), tt
        }

        function gt(tt, rt) {
          0 === --tt._eventsCount ? tt._events = new kt : delete tt._events[rt]
        }

        function Lt() {
          this._events = new kt, this._eventsCount = 0
        }
        Object.create && (kt.prototype = Object.create(null), (new kt).__proto__ || (Bt = !1)), Lt.prototype.eventNames = function() {
          var tt, kt, St = [];
          if (0 === this._eventsCount) return St;
          for (kt in tt = this._events) rt.call(tt, kt) && St.push(Bt ? kt.slice(1) : kt);
          return Object.getOwnPropertySymbols ? St.concat(Object.getOwnPropertySymbols(tt)) : St
        }, Lt.prototype.listeners = function(tt) {
          var rt = Bt ? Bt + tt : tt,
            kt = this._events[rt];
          if (!kt) return [];
          if (kt.fn) return [kt.fn];
          for (var St = 0, Nt = kt.length, gt = new Array(Nt); St < Nt; St++) gt[St] = kt[St].fn;
          return gt
        }, Lt.prototype.listenerCount = function(tt) {
          var rt = Bt ? Bt + tt : tt,
            kt = this._events[rt];
          return kt ? kt.fn ? 1 : kt.length : 0
        }, Lt.prototype.emit = function(tt, rt, kt, St, Nt, gt) {
          var Lt = Bt ? Bt + tt : tt;
          if (!this._events[Lt]) return !1;
          var Yt, Dt, dt = this._events[Lt],
            xt = arguments.length;
          if (dt.fn) {
            switch (dt.once && this.removeListener(tt, dt.fn, void 0, !0), xt) {
              case 1:
                return dt.fn.call(dt.context), !0;
              case 2:
                return dt.fn.call(dt.context, rt), !0;
              case 3:
                return dt.fn.call(dt.context, rt, kt), !0;
              case 4:
                return dt.fn.call(dt.context, rt, kt, St), !0;
              case 5:
                return dt.fn.call(dt.context, rt, kt, St, Nt), !0;
              case 6:
                return dt.fn.call(dt.context, rt, kt, St, Nt, gt), !0
            }
            for (Dt = 1, Yt = new Array(xt - 1); Dt < xt; Dt++) Yt[Dt - 1] = arguments[Dt];
            dt.fn.apply(dt.context, Yt)
          } else {
            var nt, Ut = dt.length;
            for (Dt = 0; Dt < Ut; Dt++) switch (dt[Dt].once && this.removeListener(tt, dt[Dt].fn, void 0, !0), xt) {
              case 1:
                dt[Dt].fn.call(dt[Dt].context);
                break;
              case 2:
                dt[Dt].fn.call(dt[Dt].context, rt);
                break;
              case 3:
                dt[Dt].fn.call(dt[Dt].context, rt, kt);
                break;
              case 4:
                dt[Dt].fn.call(dt[Dt].context, rt, kt, St);
                break;
              default:
                if (!Yt)
                  for (nt = 1, Yt = new Array(xt - 1); nt < xt; nt++) Yt[nt - 1] = arguments[nt];
                dt[Dt].fn.apply(dt[Dt].context, Yt)
            }
          }
          return !0
        }, Lt.prototype.on = function(tt, rt, Bt) {
          return Nt(this, tt, rt, Bt, !1)
        }, Lt.prototype.once = function(tt, rt, Bt) {
          return Nt(this, tt, rt, Bt, !0)
        }, Lt.prototype.removeListener = function(tt, rt, kt, St) {
          var Nt = Bt ? Bt + tt : tt;
          if (!this._events[Nt]) return this;
          if (!rt) return gt(this, Nt), this;
          var Lt = this._events[Nt];
          if (Lt.fn) Lt.fn !== rt || St && !Lt.once || kt && Lt.context !== kt || gt(this, Nt);
          else {
            for (var Yt = 0, Dt = [], dt = Lt.length; Yt < dt; Yt++)(Lt[Yt].fn !== rt || St && !Lt[Yt].once || kt && Lt[Yt].context !== kt) && Dt.push(Lt[Yt]);
            Dt.length ? this._events[Nt] = 1 === Dt.length ? Dt[0] : Dt : gt(this, Nt)
          }
          return this
        }, Lt.prototype.Zn = function(tt) {
          var rt;
          return tt ? (rt = Bt ? Bt + tt : tt, this._events[rt] && gt(this, rt)) : (this._events = new kt, this._eventsCount = 0), this
        }, Lt.prototype.off = Lt.prototype.removeListener, Lt.prototype.addListener = Lt.prototype.on, Lt.prefixed = Bt, Lt.EventEmitter = Lt, tt.exports = Lt
      }(Lt)), Lt.exports),
      xt = Nt(dt);
    ! function(tt) {
      tt.assertEqual = tt => tt, tt.assertIs = function(tt) {}, tt.assertNever = function(tt) {
        throw new Error
      }, tt.arrayToEnum = tt => {
        const rt = {};
        for (const Bt of tt) rt[Bt] = Bt;
        return rt
      }, tt.getValidEnumValues = rt => {
        const Bt = tt.objectKeys(rt).filter((tt => "number" !== typeof rt[rt[tt]])),
          kt = {};
        for (const tt of Bt) kt[tt] = rt[tt];
        return tt.objectValues(kt)
      }, tt.objectValues = rt => tt.objectKeys(rt).map((function(tt) {
        return rt[tt]
      })), tt.objectKeys = "function" === typeof Object.keys ? tt => Object.keys(tt) : tt => {
        const rt = [];
        for (const Bt in tt) Object.prototype.hasOwnProperty.call(tt, Bt) && rt.push(Bt);
        return rt
      }, tt.find = (tt, rt) => {
        for (const Bt of tt)
          if (rt(Bt)) return Bt
      }, tt.isInteger = "function" === typeof Number.isInteger ? tt => Number.isInteger(tt) : tt => "number" === typeof tt && isFinite(tt) && Math.floor(tt) === tt, tt.joinValues = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return tt.map((tt => "string" === typeof tt ? `'${tt}'` : tt)).join(rt)
      }, tt.jsonStringifyReplacer = (tt, rt) => "bigint" === typeof rt ? rt.toString() : rt
    }(Yt || (Yt = {})),
    function(tt) {
      tt.mergeShapes = (tt, rt) => ({
        ...tt,
        ...rt
      })
    }(Dt || (Dt = {}));
    const nt = Yt.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Ut = tt => {
        switch (typeof tt) {
          case "undefined":
            return nt.undefined;
          case "string":
            return nt.string;
          case "number":
            return isNaN(tt) ? nt.nan : nt.number;
          case "boolean":
            return nt.boolean;
          case "function":
            return nt.function;
          case "bigint":
            return nt.bigint;
          case "symbol":
            return nt.symbol;
          case "object":
            return Array.isArray(tt) ? nt.array : null === tt ? nt.null : tt.then && "function" === typeof tt.then && tt.catch && "function" === typeof tt.catch ? nt.promise : "undefined" !== typeof Map && tt instanceof Map ? nt.map : "undefined" !== typeof Set && tt instanceof Set ? nt.set : "undefined" !== typeof Date && tt instanceof Date ? nt.date : nt.object;
          default:
            return nt.unknown
        }
      },
      Mt = Yt.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class it extends Error {
      constructor(tt) {
        var rt;
        super(), rt = this, this.issues = [], this.addIssue = tt => {
          this.issues = [...this.issues, tt]
        }, this.addIssues = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          rt.issues = [...rt.issues, ...tt]
        };
        const Bt = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Bt) : this.__proto__ = Bt, this.name = "ZodError", this.issues = tt
      }
      get errors() {
        return this.issues
      }
      format(tt) {
        const rt = tt || function(tt) {
            return tt.message
          },
          Bt = {
            _errors: []
          },
          kt = tt => {
            for (const St of tt.issues)
              if ("invalid_union" === St.code) St.unionErrors.map(kt);
              else if ("invalid_return_type" === St.code) kt(St.returnTypeError);
            else if ("invalid_arguments" === St.code) kt(St.argumentsError);
            else if (0 === St.path.length) Bt._errors.push(rt(St));
            else {
              let tt = Bt,
                kt = 0;
              for (; kt < St.path.length;) {
                const Bt = St.path[kt];
                kt === St.path.length - 1 ? (tt[Bt] = tt[Bt] || {
                  _errors: []
                }, tt[Bt]._errors.push(rt(St))) : tt[Bt] = tt[Bt] || {
                  _errors: []
                }, tt = tt[Bt], kt++
              }
            }
          };
        return kt(this), Bt
      }
      static assert(tt) {
        if (!(tt instanceof it)) throw new Error(`Not a ZodError: ${tt}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Yt.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tt => tt.message;
        const rt = {},
          Bt = [];
        for (const kt of this.issues) kt.path.length > 0 ? (rt[kt.path[0]] = rt[kt.path[0]] || [], rt[kt.path[0]].push(tt(kt))) : Bt.push(tt(kt));
        return {
          formErrors: Bt,
          fieldErrors: rt
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    it.create = tt => new it(tt);
    const Wt = (tt, rt) => {
      let Bt;
      switch (tt.code) {
        case Mt.invalid_type:
          Bt = tt.received === nt.undefined ? "Required" : `Expected ${tt.expected}, received ${tt.received}`;
          break;
        case Mt.invalid_literal:
          Bt = `Invalid literal value, expected ${JSON.stringify(tt.expected,Yt.jsonStringifyReplacer)}`;
          break;
        case Mt.unrecognized_keys:
          Bt = `Unrecognized key(s) in object: ${Yt.joinValues(tt.keys,", ")}`;
          break;
        case Mt.invalid_union:
          Bt = "Invalid input";
          break;
        case Mt.invalid_union_discriminator:
          Bt = `Invalid discriminator value. Expected ${Yt.joinValues(tt.options)}`;
          break;
        case Mt.invalid_enum_value:
          Bt = `Invalid enum value. Expected ${Yt.joinValues(tt.options)}, received '${tt.received}'`;
          break;
        case Mt.invalid_arguments:
          Bt = "Invalid function arguments";
          break;
        case Mt.invalid_return_type:
          Bt = "Invalid function return type";
          break;
        case Mt.invalid_date:
          Bt = "Invalid date";
          break;
        case Mt.invalid_string:
          "object" === typeof tt.validation ? "includes" in tt.validation ? (Bt = `Invalid input: must include "${tt.validation.includes}"`, "number" === typeof tt.validation.position && (Bt = `${Bt} at one or more positions greater than or equal to ${tt.validation.position}`)) : "startsWith" in tt.validation ? Bt = `Invalid input: must start with "${tt.validation.startsWith}"` : "endsWith" in tt.validation ? Bt = `Invalid input: must end with "${tt.validation.endsWith}"` : Yt.assertNever(tt.validation) : Bt = "regex" !== tt.validation ? `Invalid ${tt.validation}` : "Invalid";
          break;
        case Mt.too_small:
          Bt = "array" === tt.type ? `Array must contain ${tt.exact?"exactly":tt.inclusive?"at least":"more than"} ${tt.minimum} element(s)` : "string" === tt.type ? `String must contain ${tt.exact?"exactly":tt.inclusive?"at least":"over"} ${tt.minimum} character(s)` : "number" === tt.type ? `Number must be ${tt.exact?"exactly equal to ":tt.inclusive?"greater than or equal to ":"greater than "}${tt.minimum}` : "date" === tt.type ? `Date must be ${tt.exact?"exactly equal to ":tt.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(tt.minimum))}` : "Invalid input";
          break;
        case Mt.too_big:
          Bt = "array" === tt.type ? `Array must contain ${tt.exact?"exactly":tt.inclusive?"at most":"less than"} ${tt.maximum} element(s)` : "string" === tt.type ? `String must contain ${tt.exact?"exactly":tt.inclusive?"at most":"under"} ${tt.maximum} character(s)` : "number" === tt.type ? `Number must be ${tt.exact?"exactly":tt.inclusive?"less than or equal to":"less than"} ${tt.maximum}` : "bigint" === tt.type ? `BigInt must be ${tt.exact?"exactly":tt.inclusive?"less than or equal to":"less than"} ${tt.maximum}` : "date" === tt.type ? `Date must be ${tt.exact?"exactly":tt.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(tt.maximum))}` : "Invalid input";
          break;
        case Mt.custom:
          Bt = "Invalid input";
          break;
        case Mt.invalid_intersection_types:
          Bt = "Intersection results could not be merged";
          break;
        case Mt.not_multiple_of:
          Bt = `Number must be a multiple of ${tt.multipleOf}`;
          break;
        case Mt.not_finite:
          Bt = "Number must be finite";
          break;
        default:
          Bt = rt.defaultError, Yt.assertNever(tt)
      }
      return {
        message: Bt
      }
    };
    let ft = Wt;

    function Kt() {
      return ft
    }
    const Zt = tt => {
      const {
        data: rt,
        path: Bt,
        errorMaps: kt,
        issueData: St
      } = tt, Nt = [...Bt, ...St.path || []], gt = {
        ...St,
        path: Nt
      };
      if (void 0 !== St.message) return {
        ...St,
        path: Nt,
        message: St.message
      };
      let Lt = "";
      const Yt = kt.filter((tt => !!tt)).slice().reverse();
      for (const Dt of Yt) Lt = Dt(gt, {
        data: rt,
        defaultError: Lt
      }).message;
      return {
        ...St,
        path: Nt,
        message: Lt
      }
    };

    function Xt(tt, rt) {
      const Bt = Kt(),
        kt = Zt({
          issueData: rt,
          data: tt.data,
          path: tt.path,
          errorMaps: [tt.common.contextualErrorMap, tt.schemaErrorMap, Bt, Bt === Wt ? void 0 : Wt].filter((tt => !!tt))
        });
      tt.common.issues.push(kt)
    }
    class Qt {
      constructor() {
        this.value = "valid"
      }
      gC() {
        "valid" === this.value && (this.value = "gC")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(tt, rt) {
        const Bt = [];
        for (const kt of rt) {
          if ("aborted" === kt.status) return wt;
          "gC" === kt.status && tt.gC(), Bt.push(kt.value)
        }
        return {
          status: tt.value,
          value: Bt
        }
      }
      static async mergeObjectAsync(tt, rt) {
        const Bt = [];
        for (const kt of rt) {
          const tt = await kt.key,
            rt = await kt.value;
          Bt.push({
            key: tt,
            value: rt
          })
        }
        return Qt.mergeObjectSync(tt, Bt)
      }
      static mergeObjectSync(tt, rt) {
        const Bt = {};
        for (const kt of rt) {
          const {
            key: rt,
            value: St
          } = kt;
          if ("aborted" === rt.status) return wt;
          if ("aborted" === St.status) return wt;
          "gC" === rt.status && tt.gC(), "gC" === St.status && tt.gC(), "__proto__" === rt.value || "undefined" === typeof St.value && !kt.alwaysSet || (Bt[rt.value] = St.value)
        }
        return {
          status: tt.value,
          value: Bt
        }
      }
    }
    const wt = Object.freeze({
        status: "aborted"
      }),
      ht = tt => ({
        status: "gC",
        value: tt
      }),
      Ot = tt => ({
        status: "valid",
        value: tt
      }),
      jt = tt => "aborted" === tt.status,
      Pt = tt => "gC" === tt.status,
      ct = tt => "valid" === tt.status,
      bt = tt => "undefined" !== typeof Promise && tt instanceof Promise;

    function mt(tt, rt, Bt, kt) {
      if ("function" === typeof rt ? tt !== rt || !kt : !rt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return rt.get(tt)
    }

    function yt(tt, rt, Bt, kt, St) {
      if ("function" === typeof rt ? tt !== rt || !St : !rt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return rt.set(tt, Bt), Bt
    }
    var Ft, pt, st;
    "function" === typeof SuppressedError && SuppressedError,
      function(tt) {
        tt.errToObj = tt => "string" === typeof tt ? {
          message: tt
        } : tt || {}, tt.toString = tt => "string" === typeof tt ? tt : null === tt || void 0 === tt ? void 0 : tt.message
      }(Ft || (Ft = {}));
    class Ct {
      constructor(tt, rt, Bt, kt) {
        this._cachedPath = [], this.parent = tt, this.data = rt, this._path = Bt, this._key = kt
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Vt = (tt, rt) => {
      if (ct(rt)) return {
        success: !0,
        data: rt.value
      };
      if (!tt.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const rt = new it(tt.common.issues);
          return this._error = rt, this._error
        }
      }
    };

    function Tt(tt) {
      if (!tt) return {};
      const {
        errorMap: rt,
        invalid_type_error: Bt,
        required_error: kt,
        description: St
      } = tt;
      if (rt && (Bt || kt)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (rt) return {
        errorMap: rt,
        description: St
      };
      return {
        errorMap: (rt, St) => {
          var Nt, gt;
          const {
            message: Lt
          } = tt;
          return "invalid_enum_value" === rt.code ? {
            message: null !== Lt && void 0 !== Lt ? Lt : St.defaultError
          } : "undefined" === typeof St.data ? {
            message: null !== (Nt = null !== Lt && void 0 !== Lt ? Lt : kt) && void 0 !== Nt ? Nt : St.defaultError
          } : "invalid_type" !== rt.code ? {
            message: St.defaultError
          } : {
            message: null !== (gt = null !== Lt && void 0 !== Lt ? Lt : Bt) && void 0 !== gt ? gt : St.defaultError
          }
        },
        description: St
      }
    }
    class ut {
      constructor(tt) {
        this.spa = this.safeParseAsync, this._def = tt, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(tt) {
        return Ut(tt.data)
      }
      _getOrReturnCtx(tt, rt) {
        return rt || {
          common: tt.parent.common,
          data: tt.data,
          parsedType: Ut(tt.data),
          schemaErrorMap: this._def.errorMap,
          path: tt.path,
          parent: tt.parent
        }
      }
      _processInputParams(tt) {
        return {
          status: new Qt,
          ctx: {
            common: tt.parent.common,
            data: tt.data,
            parsedType: Ut(tt.data),
            schemaErrorMap: this._def.errorMap,
            path: tt.path,
            parent: tt.parent
          }
        }
      }
      _parseSync(tt) {
        const rt = this._parse(tt);
        if (bt(rt)) throw new Error("Synchronous parse encountered promise.");
        return rt
      }
      _parseAsync(tt) {
        const rt = this._parse(tt);
        return Promise.resolve(rt)
      }
      parse(tt, rt) {
        const Bt = this.safeParse(tt, rt);
        if (Bt.success) return Bt.data;
        throw Bt.error
      }
      safeParse(tt, rt) {
        var Bt;
        const kt = {
            common: {
              issues: [],
              async: null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.async) && void 0 !== Bt && Bt,
              contextualErrorMap: null === rt || void 0 === rt ? void 0 : rt.errorMap
            },
            path: (null === rt || void 0 === rt ? void 0 : rt.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: tt,
            parsedType: Ut(tt)
          },
          St = this._parseSync({
            data: tt,
            path: kt.path,
            parent: kt
          });
        return Vt(kt, St)
      }
      async parseAsync(tt, rt) {
        const Bt = await this.safeParseAsync(tt, rt);
        if (Bt.success) return Bt.data;
        throw Bt.error
      }
      async safeParseAsync(tt, rt) {
        const Bt = {
            common: {
              issues: [],
              contextualErrorMap: null === rt || void 0 === rt ? void 0 : rt.errorMap,
              async: !0
            },
            path: (null === rt || void 0 === rt ? void 0 : rt.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: tt,
            parsedType: Ut(tt)
          },
          kt = this._parse({
            data: tt,
            path: Bt.path,
            parent: Bt
          }),
          St = await (bt(kt) ? kt : Promise.resolve(kt));
        return Vt(Bt, St)
      }
      refine(tt, rt) {
        const Bt = tt => "string" === typeof rt || "undefined" === typeof rt ? {
          message: rt
        } : "function" === typeof rt ? rt(tt) : rt;
        return this._refinement(((rt, kt) => {
          const St = tt(rt),
            Nt = () => kt.addIssue({
              code: Mt.custom,
              ...Bt(rt)
            });
          return "undefined" !== typeof Promise && St instanceof Promise ? St.then((tt => !!tt || (Nt(), !1))) : !!St || (Nt(), !1)
        }))
      }
      refinement(tt, rt) {
        return this._refinement(((Bt, kt) => !!tt(Bt) || (kt.addIssue("function" === typeof rt ? rt(Bt, kt) : rt), !1)))
      }
      _refinement(tt) {
        return new Cr({
          schema: this,
          typeName: vr.ZodEffects,
          effect: {
            type: "refinement",
            refinement: tt
          }
        })
      }
      superRefine(tt) {
        return this._refinement(tt)
      }
      optional() {
        return Vr.create(this, this._def)
      }
      nullable() {
        return Tr.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Wr.create(this, this._def)
      }
      promise() {
        return sr.create(this, this._def)
      }
      or(tt) {
        return Zr.create([this, tt], this._def)
      }
      and(tt) {
        return hr.create(this, tt, this._def)
      }
      transform(tt) {
        return new Cr({
          ...Tt(this._def),
          schema: this,
          typeName: vr.ZodEffects,
          effect: {
            type: "transform",
            transform: tt
          }
        })
      }
      default (tt) {
        const rt = "function" === typeof tt ? tt : () => tt;
        return new ur({
          ...Tt(this._def),
          innerType: this,
          defaultValue: rt,
          typeName: vr.ZodDefault
        })
      }
      brand() {
        return new zr({
          typeName: vr.ZodBranded,
          type: this,
          ...Tt(this._def)
        })
      } catch (tt) {
        const rt = "function" === typeof tt ? tt : () => tt;
        return new Jr({
          ...Tt(this._def),
          innerType: this,
          catchValue: rt,
          typeName: vr.ZodCatch
        })
      }
      describe(tt) {
        return new(0, this.constructor)({
          ...this._def,
          description: tt
        })
      }
      pipe(tt) {
        return lr.create(this, tt)
      }
      readonly() {
        return or.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Jt = /^c[^\s-]{8,}$/i,
      At = /^[0-9a-z]+$/,
      qt = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      zt = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      lt = /^[a-z0-9_-]{21}$/i,
      ot = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      et = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Ht;
    const vt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      It = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Gt = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Rt = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Et = new RegExp(`^${Rt}$`);

    function tr(tt) {
      let rt = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return tt.precision ? rt = `${rt}\\.\\d{${tt.precision}}` : null == tt.precision && (rt = `${rt}(\\.\\d+)?`), rt
    }

    function rr(tt) {
      let rt = `${Rt}T${tr(tt)}`;
      const Bt = [];
      return Bt.push(tt.local ? "Z?" : "Z"), tt.offset && Bt.push("([+-]\\d{2}:?\\d{2})"), rt = `${rt}(${Bt.join("|")})`, new RegExp(`^${rt}$`)
    }

    function Br(tt, rt) {
      return !("v4" !== rt && rt || !vt.test(tt)) || !("v6" !== rt && rt || !It.test(tt))
    }
    class kr extends ut {
      _parse(tt) {
        this._def.coerce && (tt.data = String(tt.data));
        if (this._getType(tt) !== nt.string) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.string,
            received: rt.parsedType
          }), wt
        }
        const rt = new Qt;
        let Bt;
        for (const St of this._def.checks)
          if ("min" === St.kind) tt.data.length < St.value && (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
            code: Mt.too_small,
            minimum: St.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: St.message
          }), rt.gC());
          else if ("max" === St.kind) tt.data.length > St.value && (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          code: Mt.too_big,
          maximum: St.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: St.message
        }), rt.gC());
        else if ("length" === St.kind) {
          const kt = tt.data.length > St.value,
            Nt = tt.data.length < St.value;
          (kt || Nt) && (Bt = this._getOrReturnCtx(tt, Bt), kt ? Xt(Bt, {
            code: Mt.too_big,
            maximum: St.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: St.message
          }) : Nt && Xt(Bt, {
            code: Mt.too_small,
            minimum: St.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: St.message
          }), rt.gC())
        } else if ("email" === St.kind) et.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "email",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("emoji" === St.kind) Ht || (Ht = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Ht.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "emoji",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("uuid" === St.kind) zt.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "uuid",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("nanoid" === St.kind) lt.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "nanoid",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("cuid" === St.kind) Jt.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "cuid",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("cuid2" === St.kind) At.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "cuid2",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("ulid" === St.kind) qt.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "ulid",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC());
        else if ("url" === St.kind) try {
          new URL(tt.data)
        } catch (kt) {
          Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
            validation: "url",
            code: Mt.invalid_string,
            message: St.message
          }), rt.gC()
        } else if ("regex" === St.kind) {
          St.regex.lastIndex = 0;
          St.regex.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
            validation: "regex",
            code: Mt.invalid_string,
            message: St.message
          }), rt.gC())
        } else if ("trim" === St.kind) tt.data = tt.data.trim();
        else if ("includes" === St.kind) tt.data.includes(St.value, St.position) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          code: Mt.invalid_string,
          validation: {
            includes: St.value,
            position: St.position
          },
          message: St.message
        }), rt.gC());
        else if ("toLowerCase" === St.kind) tt.data = tt.data.toLowerCase();
        else if ("toUpperCase" === St.kind) tt.data = tt.data.toUpperCase();
        else if ("startsWith" === St.kind) tt.data.startsWith(St.value) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          code: Mt.invalid_string,
          validation: {
            startsWith: St.value
          },
          message: St.message
        }), rt.gC());
        else if ("endsWith" === St.kind) tt.data.endsWith(St.value) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          code: Mt.invalid_string,
          validation: {
            endsWith: St.value
          },
          message: St.message
        }), rt.gC());
        else if ("datetime" === St.kind) {
          rr(St).test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
            code: Mt.invalid_string,
            validation: "datetime",
            message: St.message
          }), rt.gC())
        } else if ("date" === St.kind) {
          Et.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
            code: Mt.invalid_string,
            validation: "date",
            message: St.message
          }), rt.gC())
        } else if ("time" === St.kind) {
          new RegExp(`^${tr(St)}$`).test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
            code: Mt.invalid_string,
            validation: "time",
            message: St.message
          }), rt.gC())
        } else "duration" === St.kind ? ot.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "duration",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC()) : "ip" === St.kind ? Br(tt.data, St.version) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "ip",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC()) : "base64" === St.kind ? Gt.test(tt.data) || (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          validation: "base64",
          code: Mt.invalid_string,
          message: St.message
        }), rt.gC()) : Yt.assertNever(St);
        return {
          status: rt.value,
          value: tt.data
        }
      }
      _regex(tt, rt, Bt) {
        return this.refinement((rt => tt.test(rt)), {
          validation: rt,
          code: Mt.invalid_string,
          ...Ft.errToObj(Bt)
        })
      }
      _addCheck(tt) {
        return new kr({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      email(tt) {
        return this._addCheck({
          kind: "email",
          ...Ft.errToObj(tt)
        })
      }
      url(tt) {
        return this._addCheck({
          kind: "url",
          ...Ft.errToObj(tt)
        })
      }
      emoji(tt) {
        return this._addCheck({
          kind: "emoji",
          ...Ft.errToObj(tt)
        })
      }
      uuid(tt) {
        return this._addCheck({
          kind: "uuid",
          ...Ft.errToObj(tt)
        })
      }
      nanoid(tt) {
        return this._addCheck({
          kind: "nanoid",
          ...Ft.errToObj(tt)
        })
      }
      cuid(tt) {
        return this._addCheck({
          kind: "cuid",
          ...Ft.errToObj(tt)
        })
      }
      cuid2(tt) {
        return this._addCheck({
          kind: "cuid2",
          ...Ft.errToObj(tt)
        })
      }
      ulid(tt) {
        return this._addCheck({
          kind: "ulid",
          ...Ft.errToObj(tt)
        })
      }
      base64(tt) {
        return this._addCheck({
          kind: "base64",
          ...Ft.errToObj(tt)
        })
      }
      ip(tt) {
        return this._addCheck({
          kind: "ip",
          ...Ft.errToObj(tt)
        })
      }
      datetime(tt) {
        var rt, Bt;
        return "string" === typeof tt ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: tt
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === tt || void 0 === tt ? void 0 : tt.precision) ? null : null === tt || void 0 === tt ? void 0 : tt.precision,
          offset: null !== (rt = null === tt || void 0 === tt ? void 0 : tt.offset) && void 0 !== rt && rt,
          local: null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.local) && void 0 !== Bt && Bt,
          ...Ft.errToObj(null === tt || void 0 === tt ? void 0 : tt.message)
        })
      }
      date(tt) {
        return this._addCheck({
          kind: "date",
          message: tt
        })
      }
      time(tt) {
        return "string" === typeof tt ? this._addCheck({
          kind: "time",
          precision: null,
          message: tt
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === tt || void 0 === tt ? void 0 : tt.precision) ? null : null === tt || void 0 === tt ? void 0 : tt.precision,
          ...Ft.errToObj(null === tt || void 0 === tt ? void 0 : tt.message)
        })
      }
      duration(tt) {
        return this._addCheck({
          kind: "duration",
          ...Ft.errToObj(tt)
        })
      }
      regex(tt, rt) {
        return this._addCheck({
          kind: "regex",
          regex: tt,
          ...Ft.errToObj(rt)
        })
      }
      includes(tt, rt) {
        return this._addCheck({
          kind: "includes",
          value: tt,
          position: null === rt || void 0 === rt ? void 0 : rt.position,
          ...Ft.errToObj(null === rt || void 0 === rt ? void 0 : rt.message)
        })
      }
      startsWith(tt, rt) {
        return this._addCheck({
          kind: "startsWith",
          value: tt,
          ...Ft.errToObj(rt)
        })
      }
      endsWith(tt, rt) {
        return this._addCheck({
          kind: "endsWith",
          value: tt,
          ...Ft.errToObj(rt)
        })
      }
      min(tt, rt) {
        return this._addCheck({
          kind: "min",
          value: tt,
          ...Ft.errToObj(rt)
        })
      }
      max(tt, rt) {
        return this._addCheck({
          kind: "max",
          value: tt,
          ...Ft.errToObj(rt)
        })
      }
      length(tt, rt) {
        return this._addCheck({
          kind: "length",
          value: tt,
          ...Ft.errToObj(rt)
        })
      }
      nonempty(tt) {
        return this.min(1, Ft.errToObj(tt))
      }
      trim() {
        return new kr({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new kr({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new kr({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((tt => "datetime" === tt.kind))
      }
      get isDate() {
        return !!this._def.checks.find((tt => "date" === tt.kind))
      }
      get isTime() {
        return !!this._def.checks.find((tt => "time" === tt.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((tt => "duration" === tt.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((tt => "email" === tt.kind))
      }
      get isURL() {
        return !!this._def.checks.find((tt => "url" === tt.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((tt => "emoji" === tt.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((tt => "uuid" === tt.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((tt => "nanoid" === tt.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((tt => "cuid" === tt.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((tt => "cuid2" === tt.kind))
      }
      get isULID() {
        return !!this._def.checks.find((tt => "ulid" === tt.kind))
      }
      get isIP() {
        return !!this._def.checks.find((tt => "ip" === tt.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((tt => "base64" === tt.kind))
      }
      get minLength() {
        let tt = null;
        for (const rt of this._def.checks) "min" === rt.kind && (null === tt || rt.value > tt) && (tt = rt.value);
        return tt
      }
      get maxLength() {
        let tt = null;
        for (const rt of this._def.checks) "max" === rt.kind && (null === tt || rt.value < tt) && (tt = rt.value);
        return tt
      }
    }

    function Sr(tt, rt) {
      const Bt = (tt.toString().split(".")[1] || "").length,
        kt = (rt.toString().split(".")[1] || "").length,
        St = Bt > kt ? Bt : kt;
      return parseInt(tt.toFixed(St).replace(".", "")) % parseInt(rt.toFixed(St).replace(".", "")) / Math.pow(10, St)
    }
    kr.create = tt => {
      var rt;
      return new kr({
        checks: [],
        typeName: vr.ZodString,
        coerce: null !== (rt = null === tt || void 0 === tt ? void 0 : tt.coerce) && void 0 !== rt && rt,
        ...Tt(tt)
      })
    };
    class Nr extends ut {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(tt) {
        this._def.coerce && (tt.data = Number(tt.data));
        if (this._getType(tt) !== nt.number) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.number,
            received: rt.parsedType
          }), wt
        }
        let rt;
        const Bt = new Qt;
        for (const kt of this._def.checks)
          if ("int" === kt.kind) Yt.isInteger(tt.data) || (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
            code: Mt.invalid_type,
            expected: "integer",
            received: "float",
            message: kt.message
          }), Bt.gC());
          else if ("min" === kt.kind) {
          (kt.inclusive ? tt.data < kt.value : tt.data <= kt.value) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
            code: Mt.too_small,
            minimum: kt.value,
            type: "number",
            inclusive: kt.inclusive,
            exact: !1,
            message: kt.message
          }), Bt.gC())
        } else if ("max" === kt.kind) {
          (kt.inclusive ? tt.data > kt.value : tt.data >= kt.value) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
            code: Mt.too_big,
            maximum: kt.value,
            type: "number",
            inclusive: kt.inclusive,
            exact: !1,
            message: kt.message
          }), Bt.gC())
        } else "multipleOf" === kt.kind ? 0 !== Sr(tt.data, kt.value) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
          code: Mt.not_multiple_of,
          multipleOf: kt.value,
          message: kt.message
        }), Bt.gC()) : "finite" === kt.kind ? Number.isFinite(tt.data) || (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
          code: Mt.not_finite,
          message: kt.message
        }), Bt.gC()) : Yt.assertNever(kt);
        return {
          status: Bt.value,
          value: tt.data
        }
      }
      gte(tt, rt) {
        return this.setLimit("min", tt, !0, Ft.toString(rt))
      }
      gt(tt, rt) {
        return this.setLimit("min", tt, !1, Ft.toString(rt))
      }
      lte(tt, rt) {
        return this.setLimit("max", tt, !0, Ft.toString(rt))
      }
      lt(tt, rt) {
        return this.setLimit("max", tt, !1, Ft.toString(rt))
      }
      setLimit(tt, rt, Bt, kt) {
        return new Nr({
          ...this._def,
          checks: [...this._def.checks, {
            kind: tt,
            value: rt,
            inclusive: Bt,
            message: Ft.toString(kt)
          }]
        })
      }
      _addCheck(tt) {
        return new Nr({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      int(tt) {
        return this._addCheck({
          kind: "int",
          message: Ft.toString(tt)
        })
      }
      positive(tt) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Ft.toString(tt)
        })
      }
      negative(tt) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Ft.toString(tt)
        })
      }
      nonpositive(tt) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Ft.toString(tt)
        })
      }
      nonnegative(tt) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Ft.toString(tt)
        })
      }
      multipleOf(tt, rt) {
        return this._addCheck({
          kind: "multipleOf",
          value: tt,
          message: Ft.toString(rt)
        })
      }
      finite(tt) {
        return this._addCheck({
          kind: "finite",
          message: Ft.toString(tt)
        })
      }
      safe(tt) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Ft.toString(tt)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Ft.toString(tt)
        })
      }
      get minValue() {
        let tt = null;
        for (const rt of this._def.checks) "min" === rt.kind && (null === tt || rt.value > tt) && (tt = rt.value);
        return tt
      }
      get maxValue() {
        let tt = null;
        for (const rt of this._def.checks) "max" === rt.kind && (null === tt || rt.value < tt) && (tt = rt.value);
        return tt
      }
      get isInt() {
        return !!this._def.checks.find((tt => "int" === tt.kind || "multipleOf" === tt.kind && Yt.isInteger(tt.value)))
      }
      get isFinite() {
        let tt = null,
          rt = null;
        for (const Bt of this._def.checks) {
          if ("finite" === Bt.kind || "int" === Bt.kind || "multipleOf" === Bt.kind) return !0;
          "min" === Bt.kind ? (null === rt || Bt.value > rt) && (rt = Bt.value) : "max" === Bt.kind && (null === tt || Bt.value < tt) && (tt = Bt.value)
        }
        return Number.isFinite(rt) && Number.isFinite(tt)
      }
    }
    Nr.create = tt => new Nr({
      checks: [],
      typeName: vr.ZodNumber,
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      ...Tt(tt)
    });
    class gr extends ut {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(tt) {
        this._def.coerce && (tt.data = BigInt(tt.data));
        if (this._getType(tt) !== nt.bigint) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.bigint,
            received: rt.parsedType
          }), wt
        }
        let rt;
        const Bt = new Qt;
        for (const kt of this._def.checks)
          if ("min" === kt.kind) {
            (kt.inclusive ? tt.data < kt.value : tt.data <= kt.value) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
              code: Mt.too_small,
              type: "bigint",
              minimum: kt.value,
              inclusive: kt.inclusive,
              message: kt.message
            }), Bt.gC())
          } else if ("max" === kt.kind) {
          (kt.inclusive ? tt.data > kt.value : tt.data >= kt.value) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
            code: Mt.too_big,
            type: "bigint",
            maximum: kt.value,
            inclusive: kt.inclusive,
            message: kt.message
          }), Bt.gC())
        } else "multipleOf" === kt.kind ? tt.data % kt.value !== BigInt(0) && (rt = this._getOrReturnCtx(tt, rt), Xt(rt, {
          code: Mt.not_multiple_of,
          multipleOf: kt.value,
          message: kt.message
        }), Bt.gC()) : Yt.assertNever(kt);
        return {
          status: Bt.value,
          value: tt.data
        }
      }
      gte(tt, rt) {
        return this.setLimit("min", tt, !0, Ft.toString(rt))
      }
      gt(tt, rt) {
        return this.setLimit("min", tt, !1, Ft.toString(rt))
      }
      lte(tt, rt) {
        return this.setLimit("max", tt, !0, Ft.toString(rt))
      }
      lt(tt, rt) {
        return this.setLimit("max", tt, !1, Ft.toString(rt))
      }
      setLimit(tt, rt, Bt, kt) {
        return new gr({
          ...this._def,
          checks: [...this._def.checks, {
            kind: tt,
            value: rt,
            inclusive: Bt,
            message: Ft.toString(kt)
          }]
        })
      }
      _addCheck(tt) {
        return new gr({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      positive(tt) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Ft.toString(tt)
        })
      }
      negative(tt) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Ft.toString(tt)
        })
      }
      nonpositive(tt) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Ft.toString(tt)
        })
      }
      nonnegative(tt) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Ft.toString(tt)
        })
      }
      multipleOf(tt, rt) {
        return this._addCheck({
          kind: "multipleOf",
          value: tt,
          message: Ft.toString(rt)
        })
      }
      get minValue() {
        let tt = null;
        for (const rt of this._def.checks) "min" === rt.kind && (null === tt || rt.value > tt) && (tt = rt.value);
        return tt
      }
      get maxValue() {
        let tt = null;
        for (const rt of this._def.checks) "max" === rt.kind && (null === tt || rt.value < tt) && (tt = rt.value);
        return tt
      }
    }
    gr.create = tt => {
      var rt;
      return new gr({
        checks: [],
        typeName: vr.ZodBigInt,
        coerce: null !== (rt = null === tt || void 0 === tt ? void 0 : tt.coerce) && void 0 !== rt && rt,
        ...Tt(tt)
      })
    };
    class Lr extends ut {
      _parse(tt) {
        this._def.coerce && (tt.data = Boolean(tt.data));
        if (this._getType(tt) !== nt.boolean) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.boolean,
            received: rt.parsedType
          }), wt
        }
        return Ot(tt.data)
      }
    }
    Lr.create = tt => new Lr({
      typeName: vr.ZodBoolean,
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      ...Tt(tt)
    });
    class Yr extends ut {
      _parse(tt) {
        this._def.coerce && (tt.data = new Date(tt.data));
        if (this._getType(tt) !== nt.date) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.date,
            received: rt.parsedType
          }), wt
        }
        if (isNaN(tt.data.getTime())) {
          return Xt(this._getOrReturnCtx(tt), {
            code: Mt.invalid_date
          }), wt
        }
        const rt = new Qt;
        let Bt;
        for (const kt of this._def.checks) "min" === kt.kind ? tt.data.getTime() < kt.value && (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          code: Mt.too_small,
          message: kt.message,
          inclusive: !0,
          exact: !1,
          minimum: kt.value,
          type: "date"
        }), rt.gC()) : "max" === kt.kind ? tt.data.getTime() > kt.value && (Bt = this._getOrReturnCtx(tt, Bt), Xt(Bt, {
          code: Mt.too_big,
          message: kt.message,
          inclusive: !0,
          exact: !1,
          maximum: kt.value,
          type: "date"
        }), rt.gC()) : Yt.assertNever(kt);
        return {
          status: rt.value,
          value: new Date(tt.data.getTime())
        }
      }
      _addCheck(tt) {
        return new Yr({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      min(tt, rt) {
        return this._addCheck({
          kind: "min",
          value: tt.getTime(),
          message: Ft.toString(rt)
        })
      }
      max(tt, rt) {
        return this._addCheck({
          kind: "max",
          value: tt.getTime(),
          message: Ft.toString(rt)
        })
      }
      get minDate() {
        let tt = null;
        for (const rt of this._def.checks) "min" === rt.kind && (null === tt || rt.value > tt) && (tt = rt.value);
        return null != tt ? new Date(tt) : null
      }
      get maxDate() {
        let tt = null;
        for (const rt of this._def.checks) "max" === rt.kind && (null === tt || rt.value < tt) && (tt = rt.value);
        return null != tt ? new Date(tt) : null
      }
    }
    Yr.create = tt => new Yr({
      checks: [],
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      typeName: vr.ZodDate,
      ...Tt(tt)
    });
    class Dr extends ut {
      _parse(tt) {
        if (this._getType(tt) !== nt.symbol) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.symbol,
            received: rt.parsedType
          }), wt
        }
        return Ot(tt.data)
      }
    }
    Dr.create = tt => new Dr({
      typeName: vr.ZodSymbol,
      ...Tt(tt)
    });
    class dr extends ut {
      _parse(tt) {
        if (this._getType(tt) !== nt.undefined) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.undefined,
            received: rt.parsedType
          }), wt
        }
        return Ot(tt.data)
      }
    }
    dr.create = tt => new dr({
      typeName: vr.ZodUndefined,
      ...Tt(tt)
    });
    class xr extends ut {
      _parse(tt) {
        if (this._getType(tt) !== nt.null) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.null,
            received: rt.parsedType
          }), wt
        }
        return Ot(tt.data)
      }
    }
    xr.create = tt => new xr({
      typeName: vr.ZodNull,
      ...Tt(tt)
    });
    class nr extends ut {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(tt) {
        return Ot(tt.data)
      }
    }
    nr.create = tt => new nr({
      typeName: vr.ZodAny,
      ...Tt(tt)
    });
    class Ur extends ut {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(tt) {
        return Ot(tt.data)
      }
    }
    Ur.create = tt => new Ur({
      typeName: vr.ZodUnknown,
      ...Tt(tt)
    });
    class Mr extends ut {
      _parse(tt) {
        const rt = this._getOrReturnCtx(tt);
        return Xt(rt, {
          code: Mt.invalid_type,
          expected: nt.never,
          received: rt.parsedType
        }), wt
      }
    }
    Mr.create = tt => new Mr({
      typeName: vr.ZodNever,
      ...Tt(tt)
    });
    class ir extends ut {
      _parse(tt) {
        if (this._getType(tt) !== nt.undefined) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.void,
            received: rt.parsedType
          }), wt
        }
        return Ot(tt.data)
      }
    }
    ir.create = tt => new ir({
      typeName: vr.ZodVoid,
      ...Tt(tt)
    });
    class Wr extends ut {
      _parse(tt) {
        const {
          ctx: rt,
          status: Bt
        } = this._processInputParams(tt), kt = this._def;
        if (rt.parsedType !== nt.array) return Xt(rt, {
          code: Mt.invalid_type,
          expected: nt.array,
          received: rt.parsedType
        }), wt;
        if (null !== kt.exactLength) {
          const tt = rt.data.length > kt.exactLength.value,
            St = rt.data.length < kt.exactLength.value;
          (tt || St) && (Xt(rt, {
            code: tt ? Mt.too_big : Mt.too_small,
            minimum: St ? kt.exactLength.value : void 0,
            maximum: tt ? kt.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: kt.exactLength.message
          }), Bt.gC())
        }
        if (null !== kt.minLength && rt.data.length < kt.minLength.value && (Xt(rt, {
            code: Mt.too_small,
            minimum: kt.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: kt.minLength.message
          }), Bt.gC()), null !== kt.maxLength && rt.data.length > kt.maxLength.value && (Xt(rt, {
            code: Mt.too_big,
            maximum: kt.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: kt.maxLength.message
          }), Bt.gC()), rt.common.async) return Promise.all([...rt.data].map(((tt, Bt) => kt.type._parseAsync(new Ct(rt, tt, rt.path, Bt))))).then((tt => Qt.mergeArray(Bt, tt)));
        const St = [...rt.data].map(((tt, Bt) => kt.type._parseSync(new Ct(rt, tt, rt.path, Bt))));
        return Qt.mergeArray(Bt, St)
      }
      get element() {
        return this._def.type
      }
      min(tt, rt) {
        return new Wr({
          ...this._def,
          minLength: {
            value: tt,
            message: Ft.toString(rt)
          }
        })
      }
      max(tt, rt) {
        return new Wr({
          ...this._def,
          maxLength: {
            value: tt,
            message: Ft.toString(rt)
          }
        })
      }
      length(tt, rt) {
        return new Wr({
          ...this._def,
          exactLength: {
            value: tt,
            message: Ft.toString(rt)
          }
        })
      }
      nonempty(tt) {
        return this.min(1, tt)
      }
    }

    function fr(tt) {
      if (tt instanceof Kr) {
        const rt = {};
        for (const Bt in tt.shape) {
          const kt = tt.shape[Bt];
          rt[Bt] = Vr.create(fr(kt))
        }
        return new Kr({
          ...tt._def,
          shape: () => rt
        })
      }
      return tt instanceof Wr ? new Wr({
        ...tt._def,
        type: fr(tt.element)
      }) : tt instanceof Vr ? Vr.create(fr(tt.unwrap())) : tt instanceof Tr ? Tr.create(fr(tt.unwrap())) : tt instanceof Or ? Or.create(tt.items.map((tt => fr(tt)))) : tt
    }
    Wr.create = (tt, rt) => new Wr({
      type: tt,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: vr.ZodArray,
      ...Tt(rt)
    });
    class Kr extends ut {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const tt = this._def.shape(),
          rt = Yt.objectKeys(tt);
        return this._cached = {
          shape: tt,
          keys: rt
        }
      }
      _parse(tt) {
        if (this._getType(tt) !== nt.object) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.object,
            received: rt.parsedType
          }), wt
        }
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt), {
          shape: kt,
          keys: St
        } = this._getCached(), Nt = [];
        if (!(this._def.catchall instanceof Mr && "strip" === this._def.unknownKeys))
          for (const Lt in Bt.data) St.includes(Lt) || Nt.push(Lt);
        const gt = [];
        for (const Lt of St) {
          const tt = kt[Lt],
            rt = Bt.data[Lt];
          gt.push({
            key: {
              status: "valid",
              value: Lt
            },
            value: tt._parse(new Ct(Bt, rt, Bt.path, Lt)),
            alwaysSet: Lt in Bt.data
          })
        }
        if (this._def.catchall instanceof Mr) {
          const tt = this._def.unknownKeys;
          if ("passthrough" === tt)
            for (const rt of Nt) gt.push({
              key: {
                status: "valid",
                value: rt
              },
              value: {
                status: "valid",
                value: Bt.data[rt]
              }
            });
          else if ("strict" === tt) Nt.length > 0 && (Xt(Bt, {
            code: Mt.unrecognized_keys,
            keys: Nt
          }), rt.gC());
          else if ("strip" !== tt) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const tt = this._def.catchall;
          for (const rt of Nt) {
            const kt = Bt.data[rt];
            gt.push({
              key: {
                status: "valid",
                value: rt
              },
              value: tt._parse(new Ct(Bt, kt, Bt.path, rt)),
              alwaysSet: rt in Bt.data
            })
          }
        }
        return Bt.common.async ? Promise.resolve().then((async () => {
          const tt = [];
          for (const rt of gt) {
            const Bt = await rt.key,
              kt = await rt.value;
            tt.push({
              key: Bt,
              value: kt,
              alwaysSet: rt.alwaysSet
            })
          }
          return tt
        })).then((tt => Qt.mergeObjectSync(rt, tt))) : Qt.mergeObjectSync(rt, gt)
      }
      get shape() {
        return this._def.shape()
      }
      strict(tt) {
        return Ft.errToObj, new Kr({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== tt ? {
            errorMap: (rt, Bt) => {
              var kt, St, Nt, gt;
              const Lt = null !== (Nt = null === (St = (kt = this._def).errorMap) || void 0 === St ? void 0 : St.call(kt, rt, Bt).message) && void 0 !== Nt ? Nt : Bt.defaultError;
              return "unrecognized_keys" === rt.code ? {
                message: null !== (gt = Ft.errToObj(tt).message) && void 0 !== gt ? gt : Lt
              } : {
                message: Lt
              }
            }
          } : {}
        })
      }
      strip() {
        return new Kr({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Kr({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(tt) {
        return new Kr({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...tt
          })
        })
      }
      merge(tt) {
        return new Kr({
          unknownKeys: tt._def.unknownKeys,
          catchall: tt._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...tt._def.shape()
          }),
          typeName: vr.ZodObject
        })
      }
      setKey(tt, rt) {
        return this.augment({
          [tt]: rt
        })
      }
      catchall(tt) {
        return new Kr({
          ...this._def,
          catchall: tt
        })
      }
      iM(tt) {
        const rt = {};
        return Yt.objectKeys(tt).forEach((Bt => {
          tt[Bt] && this.shape[Bt] && (rt[Bt] = this.shape[Bt])
        })), new Kr({
          ...this._def,
          shape: () => rt
        })
      }
      omit(tt) {
        const rt = {};
        return Yt.objectKeys(this.shape).forEach((Bt => {
          tt[Bt] || (rt[Bt] = this.shape[Bt])
        })), new Kr({
          ...this._def,
          shape: () => rt
        })
      }
      deepPartial() {
        return fr(this)
      }
      partial(tt) {
        const rt = {};
        return Yt.objectKeys(this.shape).forEach((Bt => {
          const kt = this.shape[Bt];
          tt && !tt[Bt] ? rt[Bt] = kt : rt[Bt] = kt.optional()
        })), new Kr({
          ...this._def,
          shape: () => rt
        })
      }
      required(tt) {
        const rt = {};
        return Yt.objectKeys(this.shape).forEach((Bt => {
          if (tt && !tt[Bt]) rt[Bt] = this.shape[Bt];
          else {
            let tt = this.shape[Bt];
            for (; tt instanceof Vr;) tt = tt._def.innerType;
            rt[Bt] = tt
          }
        })), new Kr({
          ...this._def,
          shape: () => rt
        })
      }
      keyof() {
        return Fr(Yt.objectKeys(this.shape))
      }
    }
    Kr.create = (tt, rt) => new Kr({
      shape: () => tt,
      unknownKeys: "strip",
      catchall: Mr.create(),
      typeName: vr.ZodObject,
      ...Tt(rt)
    }), Kr.strictCreate = (tt, rt) => new Kr({
      shape: () => tt,
      unknownKeys: "strict",
      catchall: Mr.create(),
      typeName: vr.ZodObject,
      ...Tt(rt)
    }), Kr.lazycreate = (tt, rt) => new Kr({
      shape: tt,
      unknownKeys: "strip",
      catchall: Mr.create(),
      typeName: vr.ZodObject,
      ...Tt(rt)
    });
    class Zr extends ut {
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt), Bt = this._def.options;
        if (rt.common.async) return Promise.all(Bt.map((async tt => {
          const Bt = {
            ...rt,
            common: {
              ...rt.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await tt._parseAsync({
              data: rt.data,
              path: rt.path,
              parent: Bt
            }),
            ctx: Bt
          }
        }))).then((function(tt) {
          for (const rt of tt)
            if ("valid" === rt.result.status) return rt.result;
          for (const kt of tt)
            if ("gC" === kt.result.status) return rt.common.issues.push(...kt.ctx.common.issues), kt.result;
          const Bt = tt.map((tt => new it(tt.ctx.common.issues)));
          return Xt(rt, {
            code: Mt.invalid_union,
            unionErrors: Bt
          }), wt
        }));
        {
          let tt;
          const kt = [];
          for (const Nt of Bt) {
            const Bt = {
                ...rt,
                common: {
                  ...rt.common,
                  issues: []
                },
                parent: null
              },
              St = Nt._parseSync({
                data: rt.data,
                path: rt.path,
                parent: Bt
              });
            if ("valid" === St.status) return St;
            "gC" !== St.status || tt || (tt = {
              result: St,
              ctx: Bt
            }), Bt.common.issues.length && kt.push(Bt.common.issues)
          }
          if (tt) return rt.common.issues.push(...tt.ctx.common.issues), tt.result;
          const St = kt.map((tt => new it(tt)));
          return Xt(rt, {
            code: Mt.invalid_union,
            unionErrors: St
          }), wt
        }
      }
      get options() {
        return this._def.options
      }
    }
    Zr.create = (tt, rt) => new Zr({
      options: tt,
      typeName: vr.ZodUnion,
      ...Tt(rt)
    });
    const Xr = tt => tt instanceof mr ? Xr(tt.schema) : tt instanceof Cr ? Xr(tt.innerType()) : tt instanceof yr ? [tt.value] : tt instanceof pr ? tt.options : tt instanceof ar ? Yt.objectValues(tt.enum) : tt instanceof ur ? Xr(tt._def.innerType) : tt instanceof dr ? [void 0] : tt instanceof xr ? [null] : tt instanceof Vr ? [void 0, ...Xr(tt.unwrap())] : tt instanceof Tr ? [null, ...Xr(tt.unwrap())] : tt instanceof zr || tt instanceof or ? Xr(tt.unwrap()) : tt instanceof Jr ? Xr(tt._def.innerType) : [];
    class Qr extends ut {
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt);
        if (rt.parsedType !== nt.object) return Xt(rt, {
          code: Mt.invalid_type,
          expected: nt.object,
          received: rt.parsedType
        }), wt;
        const Bt = this.discriminator,
          kt = rt.data[Bt],
          St = this.optionsMap.get(kt);
        return St ? rt.common.async ? St._parseAsync({
          data: rt.data,
          path: rt.path,
          parent: rt
        }) : St._parseSync({
          data: rt.data,
          path: rt.path,
          parent: rt
        }) : (Xt(rt, {
          code: Mt.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Bt]
        }), wt)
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
      static create(tt, rt, Bt) {
        const kt = new Map;
        for (const St of rt) {
          const rt = Xr(St.shape[tt]);
          if (!rt.length) throw new Error(`A discriminator value for key \`${tt}\` could not be extracted from all schema options`);
          for (const Bt of rt) {
            if (kt.has(Bt)) throw new Error(`Discriminator property ${String(tt)} has duplicate value ${String(Bt)}`);
            kt.set(Bt, St)
          }
        }
        return new Qr({
          typeName: vr.ZodDiscriminatedUnion,
          discriminator: tt,
          options: rt,
          optionsMap: kt,
          ...Tt(Bt)
        })
      }
    }

    function wr(tt, rt) {
      const Bt = Ut(tt),
        kt = Ut(rt);
      if (tt === rt) return {
        valid: !0,
        data: tt
      };
      if (Bt === nt.object && kt === nt.object) {
        const Bt = Yt.objectKeys(rt),
          kt = Yt.objectKeys(tt).filter((tt => -1 !== Bt.indexOf(tt))),
          St = {
            ...tt,
            ...rt
          };
        for (const Nt of kt) {
          const Bt = wr(tt[Nt], rt[Nt]);
          if (!Bt.valid) return {
            valid: !1
          };
          St[Nt] = Bt.data
        }
        return {
          valid: !0,
          data: St
        }
      }
      if (Bt === nt.array && kt === nt.array) {
        if (tt.length !== rt.length) return {
          valid: !1
        };
        const Bt = [];
        for (let kt = 0; kt < tt.length; kt++) {
          const St = wr(tt[kt], rt[kt]);
          if (!St.valid) return {
            valid: !1
          };
          Bt.push(St.data)
        }
        return {
          valid: !0,
          data: Bt
        }
      }
      return Bt === nt.date && kt === nt.date && +tt === +rt ? {
        valid: !0,
        data: tt
      } : {
        valid: !1
      }
    }
    class hr extends ut {
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt), kt = (tt, kt) => {
          if (jt(tt) || jt(kt)) return wt;
          const St = wr(tt.value, kt.value);
          return St.valid ? ((Pt(tt) || Pt(kt)) && rt.gC(), {
            status: rt.value,
            value: St.data
          }) : (Xt(Bt, {
            code: Mt.invalid_intersection_types
          }), wt)
        };
        return Bt.common.async ? Promise.all([this._def.left._parseAsync({
          data: Bt.data,
          path: Bt.path,
          parent: Bt
        }), this._def.right._parseAsync({
          data: Bt.data,
          path: Bt.path,
          parent: Bt
        })]).then((tt => {
          let [rt, Bt] = tt;
          return kt(rt, Bt)
        })) : kt(this._def.left._parseSync({
          data: Bt.data,
          path: Bt.path,
          parent: Bt
        }), this._def.right._parseSync({
          data: Bt.data,
          path: Bt.path,
          parent: Bt
        }))
      }
    }
    hr.create = (tt, rt, Bt) => new hr({
      left: tt,
      right: rt,
      typeName: vr.ZodIntersection,
      ...Tt(Bt)
    });
    class Or extends ut {
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt);
        if (Bt.parsedType !== nt.array) return Xt(Bt, {
          code: Mt.invalid_type,
          expected: nt.array,
          received: Bt.parsedType
        }), wt;
        if (Bt.data.length < this._def.items.length) return Xt(Bt, {
          code: Mt.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), wt;
        !this._def.rest && Bt.data.length > this._def.items.length && (Xt(Bt, {
          code: Mt.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), rt.gC());
        const kt = [...Bt.data].map(((tt, rt) => {
          const kt = this._def.items[rt] || this._def.rest;
          return kt ? kt._parse(new Ct(Bt, tt, Bt.path, rt)) : null
        })).filter((tt => !!tt));
        return Bt.common.async ? Promise.all(kt).then((tt => Qt.mergeArray(rt, tt))) : Qt.mergeArray(rt, kt)
      }
      get items() {
        return this._def.items
      }
      rest(tt) {
        return new Or({
          ...this._def,
          rest: tt
        })
      }
    }
    Or.create = (tt, rt) => {
      if (!Array.isArray(tt)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Or({
        items: tt,
        typeName: vr.ZodTuple,
        rest: null,
        ...Tt(rt)
      })
    };
    class jr extends ut {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt);
        if (Bt.parsedType !== nt.object) return Xt(Bt, {
          code: Mt.invalid_type,
          expected: nt.object,
          received: Bt.parsedType
        }), wt;
        const kt = [],
          St = this._def.keyType,
          Nt = this._def.valueType;
        for (const gt in Bt.data) kt.push({
          key: St._parse(new Ct(Bt, gt, Bt.path, gt)),
          value: Nt._parse(new Ct(Bt, Bt.data[gt], Bt.path, gt)),
          alwaysSet: gt in Bt.data
        });
        return Bt.common.async ? Qt.mergeObjectAsync(rt, kt) : Qt.mergeObjectSync(rt, kt)
      }
      get element() {
        return this._def.valueType
      }
      static create(tt, rt, Bt) {
        return new jr(rt instanceof ut ? {
          keyType: tt,
          valueType: rt,
          typeName: vr.ZodRecord,
          ...Tt(Bt)
        } : {
          keyType: kr.create(),
          valueType: tt,
          typeName: vr.ZodRecord,
          ...Tt(rt)
        })
      }
    }
    class Pr extends ut {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt);
        if (Bt.parsedType !== nt.map) return Xt(Bt, {
          code: Mt.invalid_type,
          expected: nt.map,
          received: Bt.parsedType
        }), wt;
        const kt = this._def.keyType,
          St = this._def.valueType,
          Nt = [...Bt.data.entries()].map(((tt, rt) => {
            let [Nt, gt] = tt;
            return {
              key: kt._parse(new Ct(Bt, Nt, Bt.path, [rt, "key"])),
              value: St._parse(new Ct(Bt, gt, Bt.path, [rt, "value"]))
            }
          }));
        if (Bt.common.async) {
          const tt = new Map;
          return Promise.resolve().then((async () => {
            for (const Bt of Nt) {
              const kt = await Bt.key,
                St = await Bt.value;
              if ("aborted" === kt.status || "aborted" === St.status) return wt;
              "gC" !== kt.status && "gC" !== St.status || rt.gC(), tt.set(kt.value, St.value)
            }
            return {
              status: rt.value,
              value: tt
            }
          }))
        } {
          const tt = new Map;
          for (const Bt of Nt) {
            const kt = Bt.key,
              St = Bt.value;
            if ("aborted" === kt.status || "aborted" === St.status) return wt;
            "gC" !== kt.status && "gC" !== St.status || rt.gC(), tt.set(kt.value, St.value)
          }
          return {
            status: rt.value,
            value: tt
          }
        }
      }
    }
    Pr.create = (tt, rt, Bt) => new Pr({
      valueType: rt,
      keyType: tt,
      typeName: vr.ZodMap,
      ...Tt(Bt)
    });
    class cr extends ut {
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt);
        if (Bt.parsedType !== nt.set) return Xt(Bt, {
          code: Mt.invalid_type,
          expected: nt.set,
          received: Bt.parsedType
        }), wt;
        const kt = this._def;
        null !== kt.minSize && Bt.data.size < kt.minSize.value && (Xt(Bt, {
          code: Mt.too_small,
          minimum: kt.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: kt.minSize.message
        }), rt.gC()), null !== kt.maxSize && Bt.data.size > kt.maxSize.value && (Xt(Bt, {
          code: Mt.too_big,
          maximum: kt.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: kt.maxSize.message
        }), rt.gC());
        const St = this._def.valueType;

        function Nt(tt) {
          const Bt = new Set;
          for (const kt of tt) {
            if ("aborted" === kt.status) return wt;
            "gC" === kt.status && rt.gC(), Bt.add(kt.value)
          }
          return {
            status: rt.value,
            value: Bt
          }
        }
        const gt = [...Bt.data.values()].map(((tt, rt) => St._parse(new Ct(Bt, tt, Bt.path, rt))));
        return Bt.common.async ? Promise.all(gt).then((tt => Nt(tt))) : Nt(gt)
      }
      min(tt, rt) {
        return new cr({
          ...this._def,
          minSize: {
            value: tt,
            message: Ft.toString(rt)
          }
        })
      }
      max(tt, rt) {
        return new cr({
          ...this._def,
          maxSize: {
            value: tt,
            message: Ft.toString(rt)
          }
        })
      }
      size(tt, rt) {
        return this.min(tt, rt).max(tt, rt)
      }
      nonempty(tt) {
        return this.min(1, tt)
      }
    }
    cr.create = (tt, rt) => new cr({
      valueType: tt,
      minSize: null,
      maxSize: null,
      typeName: vr.ZodSet,
      ...Tt(rt)
    });
    class br extends ut {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt);
        if (rt.parsedType !== nt.function) return Xt(rt, {
          code: Mt.invalid_type,
          expected: nt.function,
          received: rt.parsedType
        }), wt;

        function Bt(tt, Bt) {
          return Zt({
            data: tt,
            path: rt.path,
            errorMaps: [rt.common.contextualErrorMap, rt.schemaErrorMap, Kt(), Wt].filter((tt => !!tt)),
            issueData: {
              code: Mt.invalid_arguments,
              argumentsError: Bt
            }
          })
        }

        function kt(tt, Bt) {
          return Zt({
            data: tt,
            path: rt.path,
            errorMaps: [rt.common.contextualErrorMap, rt.schemaErrorMap, Kt(), Wt].filter((tt => !!tt)),
            issueData: {
              code: Mt.invalid_return_type,
              returnTypeError: Bt
            }
          })
        }
        const St = {
            errorMap: rt.common.contextualErrorMap
          },
          Nt = rt.data;
        if (this._def.returns instanceof sr) {
          const tt = this;
          return Ot((async function() {
            for (var rt = arguments.length, gt = new Array(rt), Lt = 0; Lt < rt; Lt++) gt[Lt] = arguments[Lt];
            const Yt = new it([]),
              Dt = await tt._def.args.parseAsync(gt, St).catch((tt => {
                throw Yt.addIssue(Bt(gt, tt)), Yt
              })),
              dt = await Reflect.apply(Nt, this, Dt);
            return await tt._def.returns._def.type.parseAsync(dt, St).catch((tt => {
              throw Yt.addIssue(kt(dt, tt)), Yt
            }))
          }))
        } {
          const tt = this;
          return Ot((function() {
            for (var rt = arguments.length, gt = new Array(rt), Lt = 0; Lt < rt; Lt++) gt[Lt] = arguments[Lt];
            const Yt = tt._def.args.safeParse(gt, St);
            if (!Yt.success) throw new it([Bt(gt, Yt.error)]);
            const Dt = Reflect.apply(Nt, this, Yt.data),
              dt = tt._def.returns.safeParse(Dt, St);
            if (!dt.success) throw new it([kt(Dt, dt.error)]);
            return dt.data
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
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return new br({
          ...this._def,
          args: Or.create(rt).rest(Ur.create())
        })
      }
      returns(tt) {
        return new br({
          ...this._def,
          returns: tt
        })
      }
      implement(tt) {
        return this.parse(tt)
      }
      strictImplement(tt) {
        return this.parse(tt)
      }
      static create(tt, rt, Bt) {
        return new br({
          args: tt || Or.create([]).rest(Ur.create()),
          returns: rt || Ur.create(),
          typeName: vr.ZodFunction,
          ...Tt(Bt)
        })
      }
    }
    class mr extends ut {
      get schema() {
        return this._def.getter()
      }
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt);
        return this._def.getter()._parse({
          data: rt.data,
          path: rt.path,
          parent: rt
        })
      }
    }
    mr.create = (tt, rt) => new mr({
      getter: tt,
      typeName: vr.ZodLazy,
      ...Tt(rt)
    });
    class yr extends ut {
      _parse(tt) {
        if (tt.data !== this._def.value) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            received: rt.data,
            code: Mt.invalid_literal,
            expected: this._def.value
          }), wt
        }
        return {
          status: "valid",
          value: tt.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Fr(tt, rt) {
      return new pr({
        values: tt,
        typeName: vr.ZodEnum,
        ...Tt(rt)
      })
    }
    yr.create = (tt, rt) => new yr({
      value: tt,
      typeName: vr.ZodLiteral,
      ...Tt(rt)
    });
    class pr extends ut {
      constructor() {
        super(...arguments), pt.set(this, void 0)
      }
      _parse(tt) {
        if ("string" !== typeof tt.data) {
          const rt = this._getOrReturnCtx(tt),
            Bt = this._def.values;
          return Xt(rt, {
            expected: Yt.joinValues(Bt),
            received: rt.parsedType,
            code: Mt.invalid_type
          }), wt
        }
        if (mt(this, pt) || yt(this, pt, new Set(this._def.values)), !mt(this, pt).has(tt.data)) {
          const rt = this._getOrReturnCtx(tt),
            Bt = this._def.values;
          return Xt(rt, {
            received: rt.data,
            code: Mt.invalid_enum_value,
            options: Bt
          }), wt
        }
        return Ot(tt.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const tt = {};
        for (const rt of this._def.values) tt[rt] = rt;
        return tt
      }
      get Values() {
        const tt = {};
        for (const rt of this._def.values) tt[rt] = rt;
        return tt
      }
      get Enum() {
        const tt = {};
        for (const rt of this._def.values) tt[rt] = rt;
        return tt
      }
      extract(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return pr.create(tt, {
          ...this._def,
          ...rt
        })
      }
      exclude(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return pr.create(this.options.filter((rt => !tt.includes(rt))), {
          ...this._def,
          ...rt
        })
      }
    }
    pt = new WeakMap, pr.create = Fr;
    class ar extends ut {
      constructor() {
        super(...arguments), st.set(this, void 0)
      }
      _parse(tt) {
        const rt = Yt.getValidEnumValues(this._def.values),
          Bt = this._getOrReturnCtx(tt);
        if (Bt.parsedType !== nt.string && Bt.parsedType !== nt.number) {
          const tt = Yt.objectValues(rt);
          return Xt(Bt, {
            expected: Yt.joinValues(tt),
            received: Bt.parsedType,
            code: Mt.invalid_type
          }), wt
        }
        if (mt(this, st) || yt(this, st, new Set(Yt.getValidEnumValues(this._def.values))), !mt(this, st).has(tt.data)) {
          const tt = Yt.objectValues(rt);
          return Xt(Bt, {
            received: Bt.data,
            code: Mt.invalid_enum_value,
            options: tt
          }), wt
        }
        return Ot(tt.data)
      }
      get enum() {
        return this._def.values
      }
    }
    st = new WeakMap, ar.create = (tt, rt) => new ar({
      values: tt,
      typeName: vr.ZodNativeEnum,
      ...Tt(rt)
    });
    class sr extends ut {
      unwrap() {
        return this._def.type
      }
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt);
        if (rt.parsedType !== nt.promise && !1 === rt.common.async) return Xt(rt, {
          code: Mt.invalid_type,
          expected: nt.promise,
          received: rt.parsedType
        }), wt;
        const Bt = rt.parsedType === nt.promise ? rt.data : Promise.resolve(rt.data);
        return Ot(Bt.then((tt => this._def.type.parseAsync(tt, {
          path: rt.path,
          errorMap: rt.common.contextualErrorMap
        }))))
      }
    }
    sr.create = (tt, rt) => new sr({
      type: tt,
      typeName: vr.ZodPromise,
      ...Tt(rt)
    });
    class Cr extends ut {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === vr.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt), kt = this._def.effect || null, St = {
          addIssue: tt => {
            Xt(Bt, tt), tt.fatal ? rt.abort() : rt.gC()
          },
          get path() {
            return Bt.path
          }
        };
        if (St.addIssue = St.addIssue.bind(St), "preprocess" === kt.type) {
          const tt = kt.transform(Bt.data, St);
          if (Bt.common.async) return Promise.resolve(tt).then((async tt => {
            if ("aborted" === rt.value) return wt;
            const kt = await this._def.schema._parseAsync({
              data: tt,
              path: Bt.path,
              parent: Bt
            });
            return "aborted" === kt.status ? wt : "gC" === kt.status || "gC" === rt.value ? ht(kt.value) : kt
          }));
          {
            if ("aborted" === rt.value) return wt;
            const kt = this._def.schema._parseSync({
              data: tt,
              path: Bt.path,
              parent: Bt
            });
            return "aborted" === kt.status ? wt : "gC" === kt.status || "gC" === rt.value ? ht(kt.value) : kt
          }
        }
        if ("refinement" === kt.type) {
          const tt = tt => {
            const rt = kt.refinement(tt, St);
            if (Bt.common.async) return Promise.resolve(rt);
            if (rt instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return tt
          };
          if (!1 === Bt.common.async) {
            const kt = this._def.schema._parseSync({
              data: Bt.data,
              path: Bt.path,
              parent: Bt
            });
            return "aborted" === kt.status ? wt : ("gC" === kt.status && rt.gC(), tt(kt.value), {
              status: rt.value,
              value: kt.value
            })
          }
          return this._def.schema._parseAsync({
            data: Bt.data,
            path: Bt.path,
            parent: Bt
          }).then((Bt => "aborted" === Bt.status ? wt : ("gC" === Bt.status && rt.gC(), tt(Bt.value).then((() => ({
            status: rt.value,
            value: Bt.value
          }))))))
        }
        if ("transform" === kt.type) {
          if (!1 === Bt.common.async) {
            const tt = this._def.schema._parseSync({
              data: Bt.data,
              path: Bt.path,
              parent: Bt
            });
            if (!ct(tt)) return tt;
            const Nt = kt.transform(tt.value, St);
            if (Nt instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: rt.value,
              value: Nt
            }
          }
          return this._def.schema._parseAsync({
            data: Bt.data,
            path: Bt.path,
            parent: Bt
          }).then((tt => ct(tt) ? Promise.resolve(kt.transform(tt.value, St)).then((tt => ({
            status: rt.value,
            value: tt
          }))) : tt))
        }
        Yt.assertNever(kt)
      }
    }
    Cr.create = (tt, rt, Bt) => new Cr({
      schema: tt,
      typeName: vr.ZodEffects,
      effect: rt,
      ...Tt(Bt)
    }), Cr.createWithPreprocess = (tt, rt, Bt) => new Cr({
      schema: rt,
      effect: {
        type: "preprocess",
        transform: tt
      },
      typeName: vr.ZodEffects,
      ...Tt(Bt)
    });
    class Vr extends ut {
      _parse(tt) {
        return this._getType(tt) === nt.undefined ? Ot(void 0) : this._def.innerType._parse(tt)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Vr.create = (tt, rt) => new Vr({
      innerType: tt,
      typeName: vr.ZodOptional,
      ...Tt(rt)
    });
    class Tr extends ut {
      _parse(tt) {
        return this._getType(tt) === nt.null ? Ot(null) : this._def.innerType._parse(tt)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Tr.create = (tt, rt) => new Tr({
      innerType: tt,
      typeName: vr.ZodNullable,
      ...Tt(rt)
    });
    class ur extends ut {
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt);
        let Bt = rt.data;
        return rt.parsedType === nt.undefined && (Bt = this._def.defaultValue()), this._def.innerType._parse({
          data: Bt,
          path: rt.path,
          parent: rt
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    ur.create = (tt, rt) => new ur({
      innerType: tt,
      typeName: vr.ZodDefault,
      defaultValue: "function" === typeof rt.default ? rt.default : () => rt.default,
      ...Tt(rt)
    });
    class Jr extends ut {
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt), Bt = {
          ...rt,
          common: {
            ...rt.common,
            issues: []
          }
        }, kt = this._def.innerType._parse({
          data: Bt.data,
          path: Bt.path,
          parent: {
            ...Bt
          }
        });
        return bt(kt) ? kt.then((tt => ({
          status: "valid",
          value: "valid" === tt.status ? tt.value : this._def.catchValue({
            get error() {
              return new it(Bt.common.issues)
            },
            input: Bt.data
          })
        }))) : {
          status: "valid",
          value: "valid" === kt.status ? kt.value : this._def.catchValue({
            get error() {
              return new it(Bt.common.issues)
            },
            input: Bt.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Jr.create = (tt, rt) => new Jr({
      innerType: tt,
      typeName: vr.ZodCatch,
      catchValue: "function" === typeof rt.catch ? rt.catch : () => rt.catch,
      ...Tt(rt)
    });
    class Ar extends ut {
      _parse(tt) {
        if (this._getType(tt) !== nt.nan) {
          const rt = this._getOrReturnCtx(tt);
          return Xt(rt, {
            code: Mt.invalid_type,
            expected: nt.nan,
            received: rt.parsedType
          }), wt
        }
        return {
          status: "valid",
          value: tt.data
        }
      }
    }
    Ar.create = tt => new Ar({
      typeName: vr.ZodNaN,
      ...Tt(tt)
    });
    const qr = Symbol("zod_brand");
    class zr extends ut {
      _parse(tt) {
        const {
          ctx: rt
        } = this._processInputParams(tt), Bt = rt.data;
        return this._def.type._parse({
          data: Bt,
          path: rt.path,
          parent: rt
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class lr extends ut {
      _parse(tt) {
        const {
          status: rt,
          ctx: Bt
        } = this._processInputParams(tt);
        if (Bt.common.async) {
          return (async () => {
            const tt = await this._def.in._parseAsync({
              data: Bt.data,
              path: Bt.path,
              parent: Bt
            });
            return "aborted" === tt.status ? wt : "gC" === tt.status ? (rt.gC(), ht(tt.value)) : this._def.out._parseAsync({
              data: tt.value,
              path: Bt.path,
              parent: Bt
            })
          })()
        } {
          const tt = this._def.in._parseSync({
            data: Bt.data,
            path: Bt.path,
            parent: Bt
          });
          return "aborted" === tt.status ? wt : "gC" === tt.status ? (rt.gC(), {
            status: "gC",
            value: tt.value
          }) : this._def.out._parseSync({
            data: tt.value,
            path: Bt.path,
            parent: Bt
          })
        }
      }
      static create(tt, rt) {
        return new lr({
          in: tt,
          out: rt,
          typeName: vr.ZodPipeline
        })
      }
    }
    class or extends ut {
      _parse(tt) {
        const rt = this._def.innerType._parse(tt),
          Bt = tt => (ct(tt) && (tt.value = Object.freeze(tt.value)), tt);
        return bt(rt) ? rt.then((tt => Bt(tt))) : Bt(rt)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function er(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Bt = arguments.length > 2 ? arguments[2] : void 0;
      return tt ? nr.create().superRefine(((kt, St) => {
        var Nt, gt;
        if (!tt(kt)) {
          const tt = "function" === typeof rt ? rt(kt) : "string" === typeof rt ? {
              message: rt
            } : rt,
            Lt = null === (gt = null !== (Nt = tt.fatal) && void 0 !== Nt ? Nt : Bt) || void 0 === gt || gt,
            Yt = "string" === typeof tt ? {
              message: tt
            } : tt;
          St.addIssue({
            code: "custom",
            ...Yt,
            fatal: Lt
          })
        }
      })) : nr.create()
    }
    or.create = (tt, rt) => new or({
      innerType: tt,
      typeName: vr.ZodReadonly,
      ...Tt(rt)
    });
    const Hr = {
      object: Kr.lazycreate
    };
    var vr;
    ! function(tt) {
      tt.ZodString = "ZodString", tt.ZodNumber = "ZodNumber", tt.ZodNaN = "ZodNaN", tt.ZodBigInt = "ZodBigInt", tt.ZodBoolean = "ZodBoolean", tt.ZodDate = "ZodDate", tt.ZodSymbol = "ZodSymbol", tt.ZodUndefined = "ZodUndefined", tt.ZodNull = "ZodNull", tt.ZodAny = "ZodAny", tt.ZodUnknown = "ZodUnknown", tt.ZodNever = "ZodNever", tt.ZodVoid = "ZodVoid", tt.ZodArray = "ZodArray", tt.ZodObject = "ZodObject", tt.ZodUnion = "ZodUnion", tt.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", tt.ZodIntersection = "ZodIntersection", tt.ZodTuple = "ZodTuple", tt.ZodRecord = "ZodRecord", tt.ZodMap = "ZodMap", tt.ZodSet = "ZodSet", tt.ZodFunction = "ZodFunction", tt.ZodLazy = "ZodLazy", tt.ZodLiteral = "ZodLiteral", tt.ZodEnum = "ZodEnum", tt.ZodEffects = "ZodEffects", tt.ZodNativeEnum = "ZodNativeEnum", tt.ZodOptional = "ZodOptional", tt.ZodNullable = "ZodNullable", tt.ZodDefault = "ZodDefault", tt.ZodCatch = "ZodCatch", tt.ZodPromise = "ZodPromise", tt.ZodBranded = "ZodBranded", tt.ZodPipeline = "ZodPipeline", tt.ZodReadonly = "ZodReadonly"
    }(vr || (vr = {}));
    const Ir = kr.create,
      Gr = Nr.create,
      Rr = Ar.create,
      Er = gr.create,
      tB = Lr.create,
      rB = Yr.create,
      BB = Dr.create,
      kB = dr.create,
      SB = xr.create,
      NB = nr.create,
      gB = Ur.create,
      LB = Mr.create,
      YB = ir.create,
      DB = Wr.create,
      dB = Kr.create,
      xB = Kr.strictCreate,
      nB = Zr.create,
      UB = Qr.create,
      MB = hr.create,
      iB = Or.create,
      WB = jr.create,
      fB = Pr.create,
      KB = cr.create,
      ZB = br.create,
      XB = mr.create,
      QB = yr.create,
      wB = pr.create,
      hB = ar.create,
      OB = sr.create,
      jB = Cr.create,
      PB = Vr.create,
      cB = Tr.create,
      bB = Cr.createWithPreprocess,
      mB = lr.create,
      yB = {
        string: tt => kr.create({
          ...tt,
          coerce: !0
        }),
        number: tt => Nr.create({
          ...tt,
          coerce: !0
        }),
        boolean: tt => Lr.create({
          ...tt,
          coerce: !0
        }),
        bigint: tt => gr.create({
          ...tt,
          coerce: !0
        }),
        date: tt => Yr.create({
          ...tt,
          coerce: !0
        })
      },
      FB = wt;
    var pB, aB = Object.freeze({
        __proto__: null,
        defaultErrorMap: Wt,
        setErrorMap: function(tt) {
          ft = tt
        },
        getErrorMap: Kt,
        makeIssue: Zt,
        EMPTY_PATH: [],
        addIssueToContext: Xt,
        ParseStatus: Qt,
        INVALID: wt,
        DIRTY: ht,
        OK: Ot,
        isAborted: jt,
        isDirty: Pt,
        isValid: ct,
        isAsync: bt,
        get util() {
          return Yt
        },
        get objectUtil() {
          return Dt
        },
        ZodParsedType: nt,
        getParsedType: Ut,
        ZodType: ut,
        datetimeRegex: rr,
        ZodString: kr,
        ZodNumber: Nr,
        ZodBigInt: gr,
        ZodBoolean: Lr,
        ZodDate: Yr,
        ZodSymbol: Dr,
        ZodUndefined: dr,
        ZodNull: xr,
        ZodAny: nr,
        ZodUnknown: Ur,
        ZodNever: Mr,
        ZodVoid: ir,
        ZodArray: Wr,
        ZodObject: Kr,
        ZodUnion: Zr,
        ZodDiscriminatedUnion: Qr,
        ZodIntersection: hr,
        ZodTuple: Or,
        ZodRecord: jr,
        ZodMap: Pr,
        ZodSet: cr,
        ZodFunction: br,
        ZodLazy: mr,
        ZodLiteral: yr,
        ZodEnum: pr,
        ZodNativeEnum: ar,
        ZodPromise: sr,
        ZodEffects: Cr,
        ZodTransformer: Cr,
        ZodOptional: Vr,
        ZodNullable: Tr,
        ZodDefault: ur,
        ZodCatch: Jr,
        ZodNaN: Ar,
        BRAND: qr,
        ZodBranded: zr,
        ZodPipeline: lr,
        ZodReadonly: or,
        custom: er,
        Schema: ut,
        ZodSchema: ut,
        late: Hr,
        get ZodFirstPartyTypeKind() {
          return vr
        },
        coerce: yB,
        any: NB,
        array: DB,
        bigint: Er,
        boolean: tB,
        date: rB,
        discriminatedUnion: UB,
        effect: jB,
        enum: wB,
        function: ZB,
        instanceof: function(tt) {
          return er((rt => rt instanceof tt), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${tt.name}`
          })
        },
        intersection: MB,
        lazy: XB,
        literal: QB,
        map: fB,
        nan: Rr,
        nativeEnum: hB,
        never: LB,
        null: SB,
        nullable: cB,
        number: Gr,
        object: dB,
        oboolean: () => tB().optional(),
        onumber: () => Gr().optional(),
        optional: PB,
        ostring: () => Ir().optional(),
        pipeline: mB,
        preprocess: bB,
        promise: OB,
        record: WB,
        set: KB,
        strictObject: xB,
        string: Ir,
        symbol: BB,
        transformer: jB,
        tuple: iB,
        undefined: kB,
        union: nB,
        unknown: gB,
        void: YB,
        NEVER: FB,
        ZodIssueCode: Mt,
        quotelessJson: tt => JSON.stringify(tt, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: it
      }),
      sB = {
        exports: {}
      };
    var CB = (pB || (pB = 1, function(tt) {
        var rt = function(tt) {
          var Bt = 1e7,
            kt = 9007199254740992,
            St = nt(kt),
            Nt = "0123456789abcdefghijklmnopqrstuvwxyz",
            gt = "function" === typeof BigInt;

          function Lt(tt, rt, Bt, kt) {
            return "undefined" === typeof tt ? Lt[0] : "undefined" === typeof rt || 10 === +rt && !Bt ? Rt(tt) : et(tt, rt, Bt, kt)
          }

          function Yt(tt, rt) {
            this.value = tt, this.sign = rt, this.isSmall = !1
          }

          function Dt(tt) {
            this.value = tt, this.sign = tt < 0, this.isSmall = !0
          }

          function dt(tt) {
            this.value = tt
          }

          function xt(tt) {
            return -kt < tt && tt < kt
          }

          function nt(tt) {
            return tt < 1e7 ? [tt] : tt < 1e14 ? [tt % 1e7, Math.floor(tt / 1e7)] : [tt % 1e7, Math.floor(tt / 1e7) % 1e7, Math.floor(tt / 1e14)]
          }

          function Ut(tt) {
            Mt(tt);
            var rt = tt.length;
            if (rt < 4 && yt(tt, St) < 0) switch (rt) {
              case 0:
                return 0;
              case 1:
                return tt[0];
              case 2:
                return tt[0] + tt[1] * Bt;
              default:
                return tt[0] + (tt[1] + tt[2] * Bt) * Bt
            }
            return tt
          }

          function Mt(tt) {
            for (var rt = tt.length; 0 === tt[--rt];);
            tt.length = rt + 1
          }

          function it(tt) {
            for (var rt = new Array(tt), Bt = -1; ++Bt < tt;) rt[Bt] = 0;
            return rt
          }

          function Wt(tt) {
            return tt > 0 ? Math.floor(tt) : Math.ceil(tt)
          }

          function ft(tt, rt) {
            var kt, St, Nt = tt.length,
              gt = rt.length,
              Lt = new Array(Nt),
              Yt = 0,
              Dt = Bt;
            for (St = 0; St < gt; St++) Yt = (kt = tt[St] + rt[St] + Yt) >= Dt ? 1 : 0, Lt[St] = kt - Yt * Dt;
            for (; St < Nt;) Yt = (kt = tt[St] + Yt) === Dt ? 1 : 0, Lt[St++] = kt - Yt * Dt;
            return Yt > 0 && Lt.push(Yt), Lt
          }

          function Kt(tt, rt) {
            return tt.length >= rt.length ? ft(tt, rt) : ft(rt, tt)
          }

          function Zt(tt, rt) {
            var kt, St, Nt = tt.length,
              gt = new Array(Nt),
              Lt = Bt;
            for (St = 0; St < Nt; St++) kt = tt[St] - Lt + rt, rt = Math.floor(kt / Lt), gt[St] = kt - rt * Lt, rt += 1;
            for (; rt > 0;) gt[St++] = rt % Lt, rt = Math.floor(rt / Lt);
            return gt
          }

          function Xt(tt, rt) {
            var kt, St, Nt = tt.length,
              gt = rt.length,
              Lt = new Array(Nt),
              Yt = 0,
              Dt = Bt;
            for (kt = 0; kt < gt; kt++)(St = tt[kt] - Yt - rt[kt]) < 0 ? (St += Dt, Yt = 1) : Yt = 0, Lt[kt] = St;
            for (kt = gt; kt < Nt; kt++) {
              if (!((St = tt[kt] - Yt) < 0)) {
                Lt[kt++] = St;
                break
              }
              St += Dt, Lt[kt] = St
            }
            for (; kt < Nt; kt++) Lt[kt] = tt[kt];
            return Mt(Lt), Lt
          }

          function Qt(tt, rt, kt) {
            var St, Nt, gt = tt.length,
              Lt = new Array(gt),
              dt = -rt,
              xt = Bt;
            for (St = 0; St < gt; St++) Nt = tt[St] + dt, dt = Math.floor(Nt / xt), Nt %= xt, Lt[St] = Nt < 0 ? Nt + xt : Nt;
            return "number" === typeof(Lt = Ut(Lt)) ? (kt && (Lt = -Lt), new Dt(Lt)) : new Yt(Lt, kt)
          }

          function wt(tt, rt) {
            var kt, St, Nt, gt, Lt = tt.length,
              Yt = rt.length,
              Dt = it(Lt + Yt),
              dt = Bt;
            for (Nt = 0; Nt < Lt; ++Nt) {
              gt = tt[Nt];
              for (var xt = 0; xt < Yt; ++xt) kt = gt * rt[xt] + Dt[Nt + xt], St = Math.floor(kt / dt), Dt[Nt + xt] = kt - St * dt, Dt[Nt + xt + 1] += St
            }
            return Mt(Dt), Dt
          }

          function ht(tt, rt) {
            var kt, St, Nt = tt.length,
              gt = new Array(Nt),
              Lt = Bt,
              Yt = 0;
            for (St = 0; St < Nt; St++) kt = tt[St] * rt + Yt, Yt = Math.floor(kt / Lt), gt[St] = kt - Yt * Lt;
            for (; Yt > 0;) gt[St++] = Yt % Lt, Yt = Math.floor(Yt / Lt);
            return gt
          }

          function Ot(tt, rt) {
            for (var Bt = []; rt-- > 0;) Bt.push(0);
            return Bt.concat(tt)
          }

          function jt(tt, rt) {
            var Bt = Math.max(tt.length, rt.length);
            if (Bt <= 30) return wt(tt, rt);
            Bt = Math.ceil(Bt / 2);
            var kt = tt.slice(Bt),
              St = tt.slice(0, Bt),
              Nt = rt.slice(Bt),
              gt = rt.slice(0, Bt),
              Lt = jt(St, gt),
              Yt = jt(kt, Nt),
              Dt = jt(Kt(St, kt), Kt(gt, Nt)),
              dt = Kt(Kt(Lt, Ot(Xt(Xt(Dt, Lt), Yt), Bt)), Ot(Yt, 2 * Bt));
            return Mt(dt), dt
          }

          function Pt(tt, rt, kt) {
            return new Yt(tt < Bt ? ht(rt, tt) : wt(rt, nt(tt)), kt)
          }

          function ct(tt) {
            var rt, kt, St, Nt, gt = tt.length,
              Lt = it(gt + gt),
              Yt = Bt;
            for (St = 0; St < gt; St++) {
              kt = 0 - (Nt = tt[St]) * Nt;
              for (var Dt = St; Dt < gt; Dt++) rt = Nt * tt[Dt] * 2 + Lt[St + Dt] + kt, kt = Math.floor(rt / Yt), Lt[St + Dt] = rt - kt * Yt;
              Lt[St + gt] = kt
            }
            return Mt(Lt), Lt
          }

          function bt(tt, rt) {
            var kt, St, Nt, gt, Lt = tt.length,
              Yt = it(Lt),
              Dt = Bt;
            for (Nt = 0, kt = Lt - 1; kt >= 0; --kt) Nt = (gt = Nt * Dt + tt[kt]) - (St = Wt(gt / rt)) * rt, Yt[kt] = 0 | St;
            return [Yt, 0 | Nt]
          }

          function mt(tt, rt) {
            var kt, St = Rt(rt);
            if (gt) return [new dt(tt.value / St.value), new dt(tt.value % St.value)];
            var Nt, xt = tt.value,
              ft = St.value;
            if (0 === ft) throw new Error("Cannot divide by zero");
            if (tt.isSmall) return St.isSmall ? [new Dt(Wt(xt / ft)), new Dt(xt % ft)] : [Lt[0], tt];
            if (St.isSmall) {
              if (1 === ft) return [tt, Lt[0]];
              if (-1 == ft) return [tt.negate(), Lt[0]];
              var Kt = Math.abs(ft);
              if (Kt < Bt) {
                Nt = Ut((kt = bt(xt, Kt))[0]);
                var Zt = kt[1];
                return tt.sign && (Zt = -Zt), "number" === typeof Nt ? (tt.sign !== St.sign && (Nt = -Nt), [new Dt(Nt), new Dt(Zt)]) : [new Yt(Nt, tt.sign !== St.sign), new Dt(Zt)]
              }
              ft = nt(Kt)
            }
            var Qt = yt(xt, ft);
            if (-1 === Qt) return [Lt[0], tt];
            if (0 === Qt) return [Lt[tt.sign === St.sign ? 1 : -1], Lt[0]];
            kt = xt.length + ft.length <= 200 ? function(tt, rt) {
              var kt, St, Nt, gt, Lt, Yt, Dt, dt = tt.length,
                xt = rt.length,
                nt = Bt,
                Mt = it(rt.length),
                Wt = rt[xt - 1],
                ft = Math.ceil(nt / (2 * Wt)),
                Kt = ht(tt, ft),
                Zt = ht(rt, ft);
              for (Kt.length <= dt && Kt.push(0), Zt.push(0), Wt = Zt[xt - 1], St = dt - xt; St >= 0; St--) {
                for (kt = nt - 1, Kt[St + xt] !== Wt && (kt = Math.floor((Kt[St + xt] * nt + Kt[St + xt - 1]) / Wt)), Nt = 0, gt = 0, Yt = Zt.length, Lt = 0; Lt < Yt; Lt++) Nt += kt * Zt[Lt], Dt = Math.floor(Nt / nt), gt += Kt[St + Lt] - (Nt - Dt * nt), Nt = Dt, gt < 0 ? (Kt[St + Lt] = gt + nt, gt = -1) : (Kt[St + Lt] = gt, gt = 0);
                for (; 0 !== gt;) {
                  for (kt -= 1, Nt = 0, Lt = 0; Lt < Yt; Lt++)(Nt += Kt[St + Lt] - nt + Zt[Lt]) < 0 ? (Kt[St + Lt] = Nt + nt, Nt = 0) : (Kt[St + Lt] = Nt, Nt = 1);
                  gt += Nt
                }
                Mt[St] = kt
              }
              return Kt = bt(Kt, ft)[0], [Ut(Mt), Ut(Kt)]
            }(xt, ft) : function(tt, rt) {
              for (var kt, St, Nt, gt, Lt, Yt = tt.length, Dt = rt.length, dt = [], xt = [], nt = Bt; Yt;)
                if (xt.unshift(tt[--Yt]), Mt(xt), yt(xt, rt) < 0) dt.push(0);
                else {
                  Nt = xt[(St = xt.length) - 1] * nt + xt[St - 2], gt = rt[Dt - 1] * nt + rt[Dt - 2], St > Dt && (Nt = (Nt + 1) * nt), kt = Math.ceil(Nt / gt);
                  do {
                    if (yt(Lt = ht(rt, kt), xt) <= 0) break;
                    kt--
                  } while (kt);
                  dt.push(kt), xt = Xt(xt, Lt)
                } return dt.reverse(), [Ut(dt), Ut(xt)]
            }(xt, ft), Nt = kt[0];
            var wt = tt.sign !== St.sign,
              Ot = kt[1],
              jt = tt.sign;
            return "number" === typeof Nt ? (wt && (Nt = -Nt), Nt = new Dt(Nt)) : Nt = new Yt(Nt, wt), "number" === typeof Ot ? (jt && (Ot = -Ot), Ot = new Dt(Ot)) : Ot = new Yt(Ot, jt), [Nt, Ot]
          }

          function yt(tt, rt) {
            if (tt.length !== rt.length) return tt.length > rt.length ? 1 : -1;
            for (var Bt = tt.length - 1; Bt >= 0; Bt--)
              if (tt[Bt] !== rt[Bt]) return tt[Bt] > rt[Bt] ? 1 : -1;
            return 0
          }

          function Ft(tt) {
            var rt = tt.abs();
            return !rt.isUnit() && (!!(rt.equals(2) || rt.equals(3) || rt.equals(5)) || !(rt.isEven() || rt.isDivisibleBy(3) || rt.isDivisibleBy(5)) && (!!rt.lesser(49) || void 0))
          }

          function pt(tt, Bt) {
            for (var kt, St, Nt, gt = tt.prev(), Lt = gt, Yt = 0; Lt.isEven();) Lt = Lt.divide(2), Yt++;
            tt: for (St = 0; St < Bt.length; St++)
              if (!tt.lesser(Bt[St]) && !(Nt = rt(Bt[St]).modPow(Lt, tt)).isUnit() && !Nt.equals(gt)) {
                for (kt = Yt - 1; 0 != kt; kt--) {
                  if ((Nt = Nt.square().mod(tt)).isUnit()) return !1;
                  if (Nt.equals(gt)) continue tt
                }
                return !1
              }
            return !0
          }
          Yt.prototype = Object.create(Lt.prototype), Dt.prototype = Object.create(Lt.prototype), dt.prototype = Object.create(Lt.prototype), Yt.prototype.add = function(tt) {
            var rt = Rt(tt);
            if (this.sign !== rt.sign) return this.subtract(rt.negate());
            var Bt = this.value,
              kt = rt.value;
            return rt.isSmall ? new Yt(Zt(Bt, Math.abs(kt)), this.sign) : new Yt(Kt(Bt, kt), this.sign)
          }, Yt.prototype.plus = Yt.prototype.add, Dt.prototype.add = function(tt) {
            var rt = Rt(tt),
              Bt = this.value;
            if (Bt < 0 !== rt.sign) return this.subtract(rt.negate());
            var kt = rt.value;
            if (rt.isSmall) {
              if (xt(Bt + kt)) return new Dt(Bt + kt);
              kt = nt(Math.abs(kt))
            }
            return new Yt(Zt(kt, Math.abs(Bt)), Bt < 0)
          }, Dt.prototype.plus = Dt.prototype.add, dt.prototype.add = function(tt) {
            return new dt(this.value + Rt(tt).value)
          }, dt.prototype.plus = dt.prototype.add, Yt.prototype.subtract = function(tt) {
            var rt = Rt(tt);
            if (this.sign !== rt.sign) return this.add(rt.negate());
            var Bt = this.value,
              kt = rt.value;
            return rt.isSmall ? Qt(Bt, Math.abs(kt), this.sign) : function(tt, rt, Bt) {
              var kt;
              return yt(tt, rt) >= 0 ? kt = Xt(tt, rt) : (kt = Xt(rt, tt), Bt = !Bt), "number" === typeof(kt = Ut(kt)) ? (Bt && (kt = -kt), new Dt(kt)) : new Yt(kt, Bt)
            }(Bt, kt, this.sign)
          }, Yt.prototype.minus = Yt.prototype.subtract, Dt.prototype.subtract = function(tt) {
            var rt = Rt(tt),
              Bt = this.value;
            if (Bt < 0 !== rt.sign) return this.add(rt.negate());
            var kt = rt.value;
            return rt.isSmall ? new Dt(Bt - kt) : Qt(kt, Math.abs(Bt), Bt >= 0)
          }, Dt.prototype.minus = Dt.prototype.subtract, dt.prototype.subtract = function(tt) {
            return new dt(this.value - Rt(tt).value)
          }, dt.prototype.minus = dt.prototype.subtract, Yt.prototype.negate = function() {
            return new Yt(this.value, !this.sign)
          }, Dt.prototype.negate = function() {
            var tt = this.sign,
              rt = new Dt(-this.value);
            return rt.sign = !tt, rt
          }, dt.prototype.negate = function() {
            return new dt(-this.value)
          }, Yt.prototype.abs = function() {
            return new Yt(this.value, !1)
          }, Dt.prototype.abs = function() {
            return new Dt(Math.abs(this.value))
          }, dt.prototype.abs = function() {
            return new dt(this.value >= 0 ? this.value : -this.value)
          }, Yt.prototype.multiply = function(tt) {
            var rt, kt, St, Nt = Rt(tt),
              gt = this.value,
              Dt = Nt.value,
              dt = this.sign !== Nt.sign;
            if (Nt.isSmall) {
              if (0 === Dt) return Lt[0];
              if (1 === Dt) return this;
              if (-1 === Dt) return this.negate();
              if ((rt = Math.abs(Dt)) < Bt) return new Yt(ht(gt, rt), dt);
              Dt = nt(rt)
            }
            return kt = gt.length, St = Dt.length, new Yt(-.012 * kt - .012 * St + 15e-6 * kt * St > 0 ? jt(gt, Dt) : wt(gt, Dt), dt)
          }, Yt.prototype.times = Yt.prototype.multiply, Dt.prototype._multiplyBySmall = function(tt) {
            return xt(tt.value * this.value) ? new Dt(tt.value * this.value) : Pt(Math.abs(tt.value), nt(Math.abs(this.value)), this.sign !== tt.sign)
          }, Yt.prototype._multiplyBySmall = function(tt) {
            return 0 === tt.value ? Lt[0] : 1 === tt.value ? this : -1 === tt.value ? this.negate() : Pt(Math.abs(tt.value), this.value, this.sign !== tt.sign)
          }, Dt.prototype.multiply = function(tt) {
            return Rt(tt)._multiplyBySmall(this)
          }, Dt.prototype.times = Dt.prototype.multiply, dt.prototype.multiply = function(tt) {
            return new dt(this.value * Rt(tt).value)
          }, dt.prototype.times = dt.prototype.multiply, Yt.prototype.square = function() {
            return new Yt(ct(this.value), !1)
          }, Dt.prototype.square = function() {
            var tt = this.value * this.value;
            return xt(tt) ? new Dt(tt) : new Yt(ct(nt(Math.abs(this.value))), !1)
          }, dt.prototype.square = function(tt) {
            return new dt(this.value * this.value)
          }, Yt.prototype.divmod = function(tt) {
            var rt = mt(this, tt);
            return {
              quotient: rt[0],
              remainder: rt[1]
            }
          }, dt.prototype.divmod = Dt.prototype.divmod = Yt.prototype.divmod, Yt.prototype.divide = function(tt) {
            return mt(this, tt)[0]
          }, dt.prototype.over = dt.prototype.divide = function(tt) {
            return new dt(this.value / Rt(tt).value)
          }, Dt.prototype.over = Dt.prototype.divide = Yt.prototype.over = Yt.prototype.divide, Yt.prototype.mod = function(tt) {
            return mt(this, tt)[1]
          }, dt.prototype.mod = dt.prototype.remainder = function(tt) {
            return new dt(this.value % Rt(tt).value)
          }, Dt.prototype.remainder = Dt.prototype.mod = Yt.prototype.remainder = Yt.prototype.mod, Yt.prototype.pow = function(tt) {
            var rt, Bt, kt, St = Rt(tt),
              Nt = this.value,
              gt = St.value;
            if (0 === gt) return Lt[1];
            if (0 === Nt) return Lt[0];
            if (1 === Nt) return Lt[1];
            if (-1 === Nt) return St.isEven() ? Lt[1] : Lt[-1];
            if (St.sign) return Lt[0];
            if (!St.isSmall) throw new Error("The exponent " + St.toString() + " is too large.");
            if (this.isSmall && xt(rt = Math.pow(Nt, gt))) return new Dt(Wt(rt));
            for (Bt = this, kt = Lt[1]; !0 & gt && (kt = kt.times(Bt), --gt), 0 !== gt;) gt /= 2, Bt = Bt.square();
            return kt
          }, Dt.prototype.pow = Yt.prototype.pow, dt.prototype.pow = function(tt) {
            var rt = Rt(tt),
              Bt = this.value,
              kt = rt.value,
              St = BigInt(0),
              Nt = BigInt(1),
              gt = BigInt(2);
            if (kt === St) return Lt[1];
            if (Bt === St) return Lt[0];
            if (Bt === Nt) return Lt[1];
            if (Bt === BigInt(-1)) return rt.isEven() ? Lt[1] : Lt[-1];
            if (rt.isNegative()) return new dt(St);
            for (var Yt = this, Dt = Lt[1];
              (kt & Nt) === Nt && (Dt = Dt.times(Yt), --kt), kt !== St;) kt /= gt, Yt = Yt.square();
            return Dt
          }, Yt.prototype.modPow = function(tt, rt) {
            if (tt = Rt(tt), (rt = Rt(rt)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Bt = Lt[1],
              kt = this.mod(rt);
            for (tt.isNegative() && (tt = tt.multiply(Lt[-1]), kt = kt.modInv(rt)); tt.isPositive();) {
              if (kt.isZero()) return Lt[0];
              tt.isOdd() && (Bt = Bt.multiply(kt).mod(rt)), tt = tt.divide(2), kt = kt.square().mod(rt)
            }
            return Bt
          }, dt.prototype.modPow = Dt.prototype.modPow = Yt.prototype.modPow, Yt.prototype.compareAbs = function(tt) {
            var rt = Rt(tt),
              Bt = this.value,
              kt = rt.value;
            return rt.isSmall ? 1 : yt(Bt, kt)
          }, Dt.prototype.compareAbs = function(tt) {
            var rt = Rt(tt),
              Bt = Math.abs(this.value),
              kt = rt.value;
            return rt.isSmall ? Bt === (kt = Math.abs(kt)) ? 0 : Bt > kt ? 1 : -1 : -1
          }, dt.prototype.compareAbs = function(tt) {
            var rt = this.value,
              Bt = Rt(tt).value;
            return (rt = rt >= 0 ? rt : -rt) === (Bt = Bt >= 0 ? Bt : -Bt) ? 0 : rt > Bt ? 1 : -1
          }, Yt.prototype.compare = function(tt) {
            if (tt === 1 / 0) return -1;
            if (tt === -1 / 0) return 1;
            var rt = Rt(tt),
              Bt = this.value,
              kt = rt.value;
            return this.sign !== rt.sign ? rt.sign ? 1 : -1 : rt.isSmall ? this.sign ? -1 : 1 : yt(Bt, kt) * (this.sign ? -1 : 1)
          }, Yt.prototype.compareTo = Yt.prototype.compare, Dt.prototype.compare = function(tt) {
            if (tt === 1 / 0) return -1;
            if (tt === -1 / 0) return 1;
            var rt = Rt(tt),
              Bt = this.value,
              kt = rt.value;
            return rt.isSmall ? Bt == kt ? 0 : Bt > kt ? 1 : -1 : Bt < 0 !== rt.sign ? Bt < 0 ? -1 : 1 : Bt < 0 ? 1 : -1
          }, Dt.prototype.compareTo = Dt.prototype.compare, dt.prototype.compare = function(tt) {
            if (tt === 1 / 0) return -1;
            if (tt === -1 / 0) return 1;
            var rt = this.value,
              Bt = Rt(tt).value;
            return rt === Bt ? 0 : rt > Bt ? 1 : -1
          }, dt.prototype.compareTo = dt.prototype.compare, Yt.prototype.equals = function(tt) {
            return 0 === this.compare(tt)
          }, dt.prototype.eq = dt.prototype.equals = Dt.prototype.eq = Dt.prototype.equals = Yt.prototype.eq = Yt.prototype.equals, Yt.prototype.notEquals = function(tt) {
            return 0 !== this.compare(tt)
          }, dt.prototype.neq = dt.prototype.notEquals = Dt.prototype.neq = Dt.prototype.notEquals = Yt.prototype.neq = Yt.prototype.notEquals, Yt.prototype.greater = function(tt) {
            return this.compare(tt) > 0
          }, dt.prototype.gt = dt.prototype.greater = Dt.prototype.gt = Dt.prototype.greater = Yt.prototype.gt = Yt.prototype.greater, Yt.prototype.lesser = function(tt) {
            return this.compare(tt) < 0
          }, dt.prototype.lt = dt.prototype.lesser = Dt.prototype.lt = Dt.prototype.lesser = Yt.prototype.lt = Yt.prototype.lesser, Yt.prototype.greaterOrEquals = function(tt) {
            return this.compare(tt) >= 0
          }, dt.prototype.geq = dt.prototype.greaterOrEquals = Dt.prototype.geq = Dt.prototype.greaterOrEquals = Yt.prototype.geq = Yt.prototype.greaterOrEquals, Yt.prototype.lesserOrEquals = function(tt) {
            return this.compare(tt) <= 0
          }, dt.prototype.leq = dt.prototype.lesserOrEquals = Dt.prototype.leq = Dt.prototype.lesserOrEquals = Yt.prototype.leq = Yt.prototype.lesserOrEquals, Yt.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Dt.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, dt.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Yt.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Dt.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, dt.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Yt.prototype.isPositive = function() {
            return !this.sign
          }, Dt.prototype.isPositive = function() {
            return this.value > 0
          }, dt.prototype.isPositive = Dt.prototype.isPositive, Yt.prototype.isNegative = function() {
            return this.sign
          }, Dt.prototype.isNegative = function() {
            return this.value < 0
          }, dt.prototype.isNegative = Dt.prototype.isNegative, Yt.prototype.isUnit = function() {
            return !1
          }, Dt.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, dt.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Yt.prototype.isZero = function() {
            return !1
          }, Dt.prototype.isZero = function() {
            return 0 === this.value
          }, dt.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Yt.prototype.isDivisibleBy = function(tt) {
            var rt = Rt(tt);
            return !rt.isZero() && (!!rt.isUnit() || (0 === rt.compareAbs(2) ? this.isEven() : this.mod(rt).isZero()))
          }, dt.prototype.isDivisibleBy = Dt.prototype.isDivisibleBy = Yt.prototype.isDivisibleBy, Yt.prototype.isPrime = function(Bt) {
            var kt = Ft(this);
            if (kt !== tt) return kt;
            var St = this.abs(),
              Nt = St.bitLength();
            if (Nt <= 64) return pt(St, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var gt = Math.log(2) * Nt.toJSNumber(), Lt = Math.ceil(!0 === Bt ? 2 * Math.pow(gt, 2) : gt), Yt = [], Dt = 0; Dt < Lt; Dt++) Yt.push(rt(Dt + 2));
            return pt(St, Yt)
          }, dt.prototype.isPrime = Dt.prototype.isPrime = Yt.prototype.isPrime, Yt.prototype.isProbablePrime = function(Bt, kt) {
            var St = Ft(this);
            if (St !== tt) return St;
            for (var Nt = this.abs(), gt = Bt === tt ? 5 : Bt, Lt = [], Yt = 0; Yt < gt; Yt++) Lt.push(rt.randBetween(2, Nt.minus(2), kt));
            return pt(Nt, Lt)
          }, dt.prototype.isProbablePrime = Dt.prototype.isProbablePrime = Yt.prototype.isProbablePrime, Yt.prototype.modInv = function(tt) {
            for (var Bt, kt, St, Nt = rt.zero, gt = rt.one, Lt = Rt(tt), Yt = this.abs(); !Yt.isZero();) Bt = Lt.divide(Yt), kt = Nt, St = Lt, Nt = gt, Lt = Yt, gt = kt.subtract(Bt.multiply(gt)), Yt = St.subtract(Bt.multiply(Yt));
            if (!Lt.isUnit()) throw new Error(this.toString() + " and " + tt.toString() + " are not co-prime");
            return -1 === Nt.compare(0) && (Nt = Nt.add(tt)), this.isNegative() ? Nt.negate() : Nt
          }, dt.prototype.modInv = Dt.prototype.modInv = Yt.prototype.modInv, Yt.prototype.next = function() {
            var tt = this.value;
            return this.sign ? Qt(tt, 1, this.sign) : new Yt(Zt(tt, 1), this.sign)
          }, Dt.prototype.next = function() {
            var tt = this.value;
            return tt + 1 < kt ? new Dt(tt + 1) : new Yt(St, !1)
          }, dt.prototype.next = function() {
            return new dt(this.value + BigInt(1))
          }, Yt.prototype.prev = function() {
            var tt = this.value;
            return this.sign ? new Yt(Zt(tt, 1), !0) : Qt(tt, 1, this.sign)
          }, Dt.prototype.prev = function() {
            var tt = this.value;
            return tt - 1 > -kt ? new Dt(tt - 1) : new Yt(St, !0)
          }, dt.prototype.prev = function() {
            return new dt(this.value - BigInt(1))
          };
          for (var st = [1]; 2 * st[st.length - 1] <= Bt;) st.push(2 * st[st.length - 1]);
          var Ct = st.length,
            Vt = st[Ct - 1];

          function Tt(tt) {
            return Math.abs(tt) <= Bt
          }

          function ut(tt, Bt, kt) {
            Bt = Rt(Bt);
            for (var St = tt.isNegative(), Nt = Bt.isNegative(), gt = St ? tt.not() : tt, Lt = Nt ? Bt.not() : Bt, Yt = 0, Dt = 0, dt = null, xt = null, nt = []; !gt.isZero() || !Lt.isZero();) Yt = (dt = mt(gt, Vt))[1].toJSNumber(), St && (Yt = Vt - 1 - Yt), Dt = (xt = mt(Lt, Vt))[1].toJSNumber(), Nt && (Dt = Vt - 1 - Dt), gt = dt[0], Lt = xt[0], nt.push(kt(Yt, Dt));
            for (var Ut = 0 !== kt(St ? 1 : 0, Nt ? 1 : 0) ? rt(-1) : rt(0), Mt = nt.length - 1; Mt >= 0; Mt -= 1) Ut = Ut.multiply(Vt).add(rt(nt[Mt]));
            return Ut
          }
          Yt.prototype.shiftLeft = function(tt) {
            var rt = Rt(tt).toJSNumber();
            if (!Tt(rt)) throw new Error(String(rt) + " is too large for shifting.");
            if (rt < 0) return this.shiftRight(-rt);
            var Bt = this;
            if (Bt.isZero()) return Bt;
            for (; rt >= Ct;) Bt = Bt.multiply(Vt), rt -= Ct - 1;
            return Bt.multiply(st[rt])
          }, dt.prototype.shiftLeft = Dt.prototype.shiftLeft = Yt.prototype.shiftLeft, Yt.prototype.shiftRight = function(tt) {
            var rt, Bt = Rt(tt).toJSNumber();
            if (!Tt(Bt)) throw new Error(String(Bt) + " is too large for shifting.");
            if (Bt < 0) return this.shiftLeft(-Bt);
            for (var kt = this; Bt >= Ct;) {
              if (kt.isZero() || kt.isNegative() && kt.isUnit()) return kt;
              kt = (rt = mt(kt, Vt))[1].isNegative() ? rt[0].prev() : rt[0], Bt -= Ct - 1
            }
            return (rt = mt(kt, st[Bt]))[1].isNegative() ? rt[0].prev() : rt[0]
          }, dt.prototype.shiftRight = Dt.prototype.shiftRight = Yt.prototype.shiftRight, Yt.prototype.not = function() {
            return this.negate().prev()
          }, dt.prototype.not = Dt.prototype.not = Yt.prototype.not, Yt.prototype.and = function(tt) {
            return ut(this, tt, (function(tt, rt) {
              return tt & rt
            }))
          }, dt.prototype.and = Dt.prototype.and = Yt.prototype.and, Yt.prototype.or = function(tt) {
            return ut(this, tt, (function(tt, rt) {
              return tt | rt
            }))
          }, dt.prototype.or = Dt.prototype.or = Yt.prototype.or, Yt.prototype.xor = function(tt) {
            return ut(this, tt, (function(tt, rt) {
              return tt ^ rt
            }))
          }, dt.prototype.xor = Dt.prototype.xor = Yt.prototype.xor;
          var Jt = 1 << 30;

          function At(tt) {
            var rt = tt.value,
              kt = "number" === typeof rt ? rt | Jt : "bigint" === typeof rt ? rt | BigInt(Jt) : rt[0] + rt[1] * Bt | 1073758208;
            return kt & -kt
          }

          function qt(tt, Bt) {
            if (Bt.compareTo(tt) <= 0) {
              var kt = qt(tt, Bt.square(Bt)),
                St = kt.p,
                Nt = kt.e,
                gt = St.multiply(Bt);
              return gt.compareTo(tt) <= 0 ? {
                p: gt,
                e: 2 * Nt + 1
              } : {
                p: St,
                e: 2 * Nt
              }
            }
            return {
              p: rt(1),
              e: 0
            }
          }

          function zt(tt, rt) {
            return tt = Rt(tt), rt = Rt(rt), tt.greater(rt) ? tt : rt
          }

          function lt(tt, rt) {
            return tt = Rt(tt), rt = Rt(rt), tt.lesser(rt) ? tt : rt
          }

          function ot(tt, rt) {
            if (tt = Rt(tt).abs(), rt = Rt(rt).abs(), tt.equals(rt)) return tt;
            if (tt.isZero()) return rt;
            if (rt.isZero()) return tt;
            for (var Bt, kt, St = Lt[1]; tt.isEven() && rt.isEven();) Bt = lt(At(tt), At(rt)), tt = tt.divide(Bt), rt = rt.divide(Bt), St = St.multiply(Bt);
            for (; tt.isEven();) tt = tt.divide(At(tt));
            do {
              for (; rt.isEven();) rt = rt.divide(At(rt));
              tt.greater(rt) && (kt = rt, rt = tt, tt = kt), rt = rt.subtract(tt)
            } while (!rt.isZero());
            return St.isUnit() ? tt : tt.multiply(St)
          }
          Yt.prototype.bitLength = function() {
            var tt = this;
            return tt.compareTo(rt(0)) < 0 && (tt = tt.negate().subtract(rt(1))), 0 === tt.compareTo(rt(0)) ? rt(0) : rt(qt(tt, rt(2)).e).add(rt(1))
          }, dt.prototype.bitLength = Dt.prototype.bitLength = Yt.prototype.bitLength;
          var et = function(tt, rt, Bt, kt) {
            Bt = Bt || Nt, tt = String(tt), kt || (tt = tt.toLowerCase(), Bt = Bt.toLowerCase());
            var St, gt = tt.length,
              Lt = Math.abs(rt),
              Yt = {};
            for (St = 0; St < Bt.length; St++) Yt[Bt[St]] = St;
            for (St = 0; St < gt; St++)
              if ("-" !== (xt = tt[St]) && xt in Yt && Yt[xt] >= Lt) {
                if ("1" === xt && 1 === Lt) continue;
                throw new Error(xt + " is not a valid digit in base " + rt + ".")
              } rt = Rt(rt);
            var Dt = [],
              dt = "-" === tt[0];
            for (St = dt ? 1 : 0; St < tt.length; St++) {
              var xt;
              if ((xt = tt[St]) in Yt) Dt.push(Rt(Yt[xt]));
              else {
                if ("<" !== xt) throw new Error(xt + " is not a valid character");
                var nt = St;
                do {
                  St++
                } while (">" !== tt[St] && St < tt.length);
                Dt.push(Rt(tt.slice(nt + 1, St)))
              }
            }
            return Ht(Dt, rt, dt)
          };

          function Ht(tt, rt, Bt) {
            var kt, St = Lt[0],
              Nt = Lt[1];
            for (kt = tt.length - 1; kt >= 0; kt--) St = St.add(tt[kt].times(Nt)), Nt = Nt.times(rt);
            return Bt ? St.negate() : St
          }

          function vt(tt, Bt) {
            if ((Bt = rt(Bt)).isZero()) {
              if (tt.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Bt.equals(-1)) {
              if (tt.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (tt.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-tt.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var kt = Array.apply(null, Array(tt.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return kt.unshift([1]), {
                value: [].concat.apply([], kt),
                isNegative: !1
              }
            }
            var St = !1;
            if (tt.isNegative() && Bt.isPositive() && (St = !0, tt = tt.abs()), Bt.isUnit()) return tt.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(tt.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: St
            };
            for (var Nt, gt = [], Lt = tt; Lt.isNegative() || Lt.compareAbs(Bt) >= 0;) {
              Nt = Lt.divmod(Bt), Lt = Nt.quotient;
              var Yt = Nt.remainder;
              Yt.isNegative() && (Yt = Bt.minus(Yt).abs(), Lt = Lt.next()), gt.push(Yt.toJSNumber())
            }
            return gt.push(Lt.toJSNumber()), {
              value: gt.reverse(),
              isNegative: St
            }
          }

          function It(tt, rt, Bt) {
            var kt = vt(tt, rt);
            return (kt.isNegative ? "-" : "") + kt.value.map((function(tt) {
              return function(tt, rt) {
                return tt < (rt = rt || Nt).length ? rt[tt] : "<" + tt + ">"
              }(tt, Bt)
            })).join("")
          }

          function Gt(tt) {
            if (xt(+tt)) {
              var rt = +tt;
              if (rt === Wt(rt)) return gt ? new dt(BigInt(rt)) : new Dt(rt);
              throw new Error("Invalid integer: " + tt)
            }
            var Bt = "-" === tt[0];
            Bt && (tt = tt.slice(1));
            var kt = tt.split(/e/i);
            if (kt.length > 2) throw new Error("Invalid integer: " + kt.join("e"));
            if (2 === kt.length) {
              var St = kt[1];
              if ("+" === St[0] && (St = St.slice(1)), (St = +St) !== Wt(St) || !xt(St)) throw new Error("Invalid integer: " + St + " is not a valid exponent.");
              var Nt = kt[0],
                Lt = Nt.indexOf(".");
              if (Lt >= 0 && (St -= Nt.length - Lt - 1, Nt = Nt.slice(0, Lt) + Nt.slice(Lt + 1)), St < 0) throw new Error("Cannot include negative exponent part for integers");
              tt = Nt += new Array(St + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(tt)) throw new Error("Invalid integer: " + tt);
            if (gt) return new dt(BigInt(Bt ? "-" + tt : tt));
            for (var nt = [], Ut = tt.length, it = Ut - 7; Ut > 0;) nt.push(+tt.slice(it, Ut)), (it -= 7) < 0 && (it = 0), Ut -= 7;
            return Mt(nt), new Yt(nt, Bt)
          }

          function Rt(tt) {
            return "number" === typeof tt ? function(tt) {
              if (gt) return new dt(BigInt(tt));
              if (xt(tt)) {
                if (tt !== Wt(tt)) throw new Error(tt + " is not an integer.");
                return new Dt(tt)
              }
              return Gt(tt.toString())
            }(tt) : "string" === typeof tt ? Gt(tt) : "bigint" === typeof tt ? new dt(tt) : tt
          }
          Yt.prototype.toArray = function(tt) {
            return vt(this, tt)
          }, Dt.prototype.toArray = function(tt) {
            return vt(this, tt)
          }, dt.prototype.toArray = function(tt) {
            return vt(this, tt)
          }, Yt.prototype.toString = function(rt, Bt) {
            if (rt === tt && (rt = 10), 10 !== rt || Bt) return It(this, rt, Bt);
            for (var kt, St = this.value, Nt = St.length, gt = String(St[--Nt]); --Nt >= 0;) kt = String(St[Nt]), gt += "0000000".slice(kt.length) + kt;
            return (this.sign ? "-" : "") + gt
          }, Dt.prototype.toString = function(rt, Bt) {
            return rt === tt && (rt = 10), 10 != rt || Bt ? It(this, rt, Bt) : String(this.value)
          }, dt.prototype.toString = Dt.prototype.toString, dt.prototype.toJSON = Yt.prototype.toJSON = Dt.prototype.toJSON = function() {
            return this.toString()
          }, Yt.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Yt.prototype.toJSNumber = Yt.prototype.valueOf, Dt.prototype.valueOf = function() {
            return this.value
          }, Dt.prototype.toJSNumber = Dt.prototype.valueOf, dt.prototype.valueOf = dt.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Et = 0; Et < 1e3; Et++) Lt[Et] = Rt(Et), Et > 0 && (Lt[-Et] = Rt(-Et));
          return Lt.one = Lt[1], Lt.zero = Lt[0], Lt.minusOne = Lt[-1], Lt.max = zt, Lt.min = lt, Lt.gcd = ot, Lt.lcm = function(tt, rt) {
            return tt = Rt(tt).abs(), rt = Rt(rt).abs(), tt.divide(ot(tt, rt)).multiply(rt)
          }, Lt.isInstance = function(tt) {
            return tt instanceof Yt || tt instanceof Dt || tt instanceof dt
          }, Lt.randBetween = function(tt, rt, kt) {
            tt = Rt(tt), rt = Rt(rt);
            var St = kt || Math.random,
              Nt = lt(tt, rt),
              gt = zt(tt, rt).subtract(Nt).add(1);
            if (gt.isSmall) return Nt.add(Math.floor(St() * gt));
            for (var Yt = vt(gt, Bt).value, Dt = [], dt = !0, xt = 0; xt < Yt.length; xt++) {
              var nt = dt ? Yt[xt] + (xt + 1 < Yt.length ? Yt[xt + 1] / Bt : 0) : Bt,
                Ut = Wt(St() * nt);
              Dt.push(Ut), Ut < Yt[xt] && (dt = !1)
            }
            return Nt.add(Lt.fromArray(Dt, Bt, !1))
          }, Lt.fromArray = function(tt, rt, Bt) {
            return Ht(tt.map(Rt), Rt(rt || 10), Bt)
          }, Lt
        }();
        tt.hasOwnProperty("exports") && (tt.exports = rt)
      }(sB)), sB.exports),
      VB = Nt(CB);

    function TB(tt, rt, Bt) {
      let kt = 0;
      for (let St = 0; St < Bt; St++) {
        const Bt = tt[rt + St];
        if (void 0 === Bt) break;
        kt += Bt * 16 ** St
      }
      return kt
    }

    function uB(tt) {
      const rt = [];
      for (let Bt = 0; Bt < tt.length; Bt++) {
        let kt = Number(tt[Bt]);
        for (let tt = 0; kt || tt < rt.length; tt++) kt += 10 * (rt[tt] || 0), rt[tt] = kt % 16, kt = (kt - rt[tt]) / 16
      }
      return rt
    }
    class JB {
      static fromString(tt) {
        return new JB(function(tt) {
          const rt = uB(tt),
            Bt = Array(4);
          for (let kt = 0; kt < 4; kt++) Bt[3 - kt] = TB(rt, 4 * kt, 4);
          return Bt
        }(tt), tt)
      }
      static fromBit(tt) {
        const rt = Array(4),
          Bt = Math.floor(tt / 16);
        for (let kt = 0; kt < 4; kt++) rt[3 - kt] = kt === Bt ? 1 << tt - 16 * Bt : 0;
        return new JB(rt)
      }
      constructor(tt, rt) {
        this.parts = tt, this.str = rt
      }
      and(tt) {
        let {
          parts: rt
        } = tt;
        return new JB(this.parts.map(((tt, Bt) => tt & rt[Bt])))
      }
      or(tt) {
        let {
          parts: rt
        } = tt;
        return new JB(this.parts.map(((tt, Bt) => tt | rt[Bt])))
      }
      xor(tt) {
        let {
          parts: rt
        } = tt;
        return new JB(this.parts.map(((tt, Bt) => tt ^ rt[Bt])))
      }
      not() {
        return new JB(this.parts.map((tt => ~tt)))
      }
      equals(tt) {
        let {
          parts: rt
        } = tt;
        return this.parts.every(((tt, Bt) => tt === rt[Bt]))
      }
      toString() {
        if (null != this.str) return this.str;
        const tt = new Array(16);
        return this.parts.forEach(((rt, Bt) => {
          const kt = uB(rt.toString());
          for (let St = 0; St < 4; St++) tt[St + 4 * Bt] = kt[3 - St] || 0
        })), this.str = VB.fromArray(tt, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const AB = function() {
      try {
        return BigInt, !0
      } catch (tt) {
        return !1
      }
    }();
    AB && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const qB = {},
      zB = AB ? function(tt) {
        return BigInt(tt)
      } : function(tt) {
        return tt instanceof JB ? tt : ("number" === typeof tt && (tt = tt.toString()), null != qB[tt] || (qB[tt] = JB.fromString(tt)), qB[tt])
      },
      lB = zB(0),
      oB = AB ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB).and(tt)
      },
      eB = AB ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB).or(tt)
      },
      HB = AB ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB).xor(tt)
      },
      vB = AB ? function(tt, rt) {
        return tt === rt
      } : function(tt, rt) {
        return null == tt || null == rt ? tt == rt : tt.equals(rt)
      };
    var IB, GB, RB, EB, tk = {
      combine: function() {
        let tt = arguments.length <= 0 ? void 0 : arguments[0];
        for (let rt = 1; rt < arguments.length; rt++) tt = eB(tt, rt < 0 || arguments.length <= rt ? void 0 : arguments[rt]);
        return tt
      },
      add: function(tt, rt) {
        return rt === lB ? tt : eB(tt, rt)
      },
      remove: function(tt, rt) {
        return rt === lB ? tt : HB(tt, oB(tt, rt))
      },
      filter: oB,
      invert: AB ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB).not()
      },
      has: function(tt, rt) {
        return vB(oB(tt, rt), rt)
      },
      hasAny: function(tt, rt) {
        return !vB(oB(tt, rt), lB)
      },
      equals: vB,
      deserialize: zB,
      getFlag: AB ? function(tt) {
        return BigInt(1) << BigInt(tt)
      } : function(tt) {
        return JB.fromBit(tt)
      }
    };
    ! function(tt) {
      tt[tt.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", tt[tt.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", tt[tt.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", tt[tt.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", tt[tt.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", tt[tt.RATELIMITED = 4002] = "RATELIMITED", tt[tt.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", tt[tt.INVALID_VERSION = 4004] = "INVALID_VERSION", tt[tt.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(IB || (IB = {})),
    function(tt) {
      tt[tt.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", tt[tt.INVALID_COMMAND = 4002] = "INVALID_COMMAND", tt[tt.INVALID_GUILD = 4003] = "INVALID_GUILD", tt[tt.INVALID_EVENT = 4004] = "INVALID_EVENT", tt[tt.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", tt[tt.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", tt[tt.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", tt[tt.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", tt[tt.INVALID_TOKEN = 4009] = "INVALID_TOKEN", tt[tt.INVALID_USER = 4010] = "INVALID_USER"
    }(GB || (GB = {})),
    function(tt) {
      tt.LANDSCAPE = "landscape", tt.PORTRAIT = "portrait"
    }(RB || (RB = {})),
    function(tt) {
      tt.MOBILE = "mobile", tt.DESKTOP = "desktop"
    }(EB || (EB = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: tk.getFlag(0),
      KICK_MEMBERS: tk.getFlag(1),
      BAN_MEMBERS: tk.getFlag(2),
      ADMINISTRATOR: tk.getFlag(3),
      MANAGE_CHANNELS: tk.getFlag(4),
      MANAGE_GUILD: tk.getFlag(5),
      ADD_REACTIONS: tk.getFlag(6),
      VIEW_AUDIT_LOG: tk.getFlag(7),
      PRIORITY_SPEAKER: tk.getFlag(8),
      STREAM: tk.getFlag(9),
      VIEW_CHANNEL: tk.getFlag(10),
      SEND_MESSAGES: tk.getFlag(11),
      SEND_TTS_MESSAGES: tk.getFlag(12),
      MANAGE_MESSAGES: tk.getFlag(13),
      EMBED_LINKS: tk.getFlag(14),
      ATTACH_FILES: tk.getFlag(15),
      READ_MESSAGE_HISTORY: tk.getFlag(16),
      MENTION_EVERYONE: tk.getFlag(17),
      USE_EXTERNAL_EMOJIS: tk.getFlag(18),
      VIEW_GUILD_INSIGHTS: tk.getFlag(19),
      CONNECT: tk.getFlag(20),
      SPEAK: tk.getFlag(21),
      MUTE_MEMBERS: tk.getFlag(22),
      DEAFEN_MEMBERS: tk.getFlag(23),
      MOVE_MEMBERS: tk.getFlag(24),
      USE_VAD: tk.getFlag(25),
      CHANGE_NICKNAME: tk.getFlag(26),
      MANAGE_NICKNAMES: tk.getFlag(27),
      MANAGE_ROLES: tk.getFlag(28),
      MANAGE_WEBHOOKS: tk.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: tk.getFlag(30),
      USE_APPLICATION_COMMANDS: tk.getFlag(31),
      REQUEST_TO_SPEAK: tk.getFlag(32),
      MANAGE_EVENTS: tk.getFlag(33),
      MANAGE_THREADS: tk.getFlag(34),
      CREATE_PUBLIC_THREADS: tk.getFlag(35),
      CREATE_PRIVATE_THREADS: tk.getFlag(36),
      USE_EXTERNAL_STICKERS: tk.getFlag(37),
      SEND_MESSAGES_IN_THREADS: tk.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: tk.getFlag(39),
      MODERATE_MEMBERS: tk.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: tk.getFlag(41),
      USE_SOUNDBOARD: tk.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: tk.getFlag(43),
      CREATE_EVENTS: tk.getFlag(44),
      USE_EXTERNAL_SOUNDS: tk.getFlag(45),
      SEND_VOICE_MESSAGES: tk.getFlag(46),
      SEND_POLLS: tk.getFlag(49),
      USE_EXTERNAL_APPS: tk.getFlag(50)
    });

    function rk(tt) {
      return bB((rt => {
        var Bt;
        const [kt] = null !== (Bt = Object.entries(tt).find((tt => {
          let [, Bt] = tt;
          return Bt === rt
        }))) && void 0 !== Bt ? Bt : [];
        return null != rt && void 0 === kt ? tt.UNHANDLED : rt
      }), Ir().or(Gr()))
    }

    function Bk(tt) {
      const rt = er().transform((rt => {
        const Bt = tt.safeParse(rt);
        return Bt.success ? Bt.data : tt._def.defaultValue()
      }));
      return rt.overlayType = tt, rt
    }
    const kk = aB.object({
        image_url: aB.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Sk = aB.object({
        mediaUrl: aB.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Nk = aB.object({
        access_token: aB.union([aB.string(), aB.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      gk = aB.object({
        access_token: aB.string(),
        user: aB.object({
          username: aB.string(),
          discriminator: aB.string(),
          id: aB.string(),
          avatar: aB.union([aB.string(), aB.null()]).optional(),
          public_flags: aB.number(),
          global_name: aB.union([aB.string(), aB.null()]).optional()
        }),
        scopes: aB.array(Bk(aB.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(aB.literal(-1)).default(-1))),
        expires: aB.string(),
        application: aB.object({
          description: aB.string(),
          icon: aB.union([aB.string(), aB.null()]).optional(),
          id: aB.string(),
          rpc_origins: aB.array(aB.string()).optional(),
          name: aB.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Lk = aB.object({
        participants: aB.array(aB.object({
          id: aB.string(),
          username: aB.string(),
          global_name: aB.union([aB.string(), aB.null()]).optional(),
          discriminator: aB.string(),
          avatar: aB.union([aB.string(), aB.null()]).optional(),
          flags: aB.number(),
          bot: aB.boolean(),
          avatar_decoration_data: aB.union([aB.object({
            asset: aB.union([aB.string(), aB.null()]).optional(),
            skuId: aB.string().optional(),
            expiresAt: aB.number().optional()
          }), aB.null()]).optional(),
          premium_type: aB.union([aB.number(), aB.null()]).optional(),
          nickname: aB.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Yk = aB.object({
        command: aB.string(),
        options: aB.array(aB.object({
          name: aB.string(),
          value: aB.string()
        })).optional(),
        content: aB.string().max(2e3).optional(),
        require_launch_channel: aB.boolean().optional(),
        preview_image: aB.object({
          height: aB.number(),
          url: aB.string(),
          width: aB.number()
        }).optional(),
        components: aB.array(aB.object({
          type: aB.literal(1),
          components: aB.array(aB.object({
            type: aB.literal(2),
            style: aB.number().gte(1).lte(5),
            label: aB.string().max(80).optional(),
            custom_id: aB.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: aB.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Dk = aB.object({
        success: aB.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      dk = aB.object({
        custom_id: aB.string().max(64).optional(),
        message: aB.string().max(1e3),
        link_id: aB.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      xk = aB.object({
        success: aB.boolean(),
        didCopyLink: aB.boolean(),
        didSendMessage: aB.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      nk = aB.object({
        relationships: aB.array(aB.object({
          type: aB.number(),
          user: aB.object({
            id: aB.string(),
            username: aB.string(),
            global_name: aB.union([aB.string(), aB.null()]).optional(),
            discriminator: aB.string(),
            avatar: aB.union([aB.string(), aB.null()]).optional(),
            flags: aB.number(),
            bot: aB.boolean(),
            avatar_decoration_data: aB.union([aB.object({
              asset: aB.union([aB.string(), aB.null()]).optional(),
              skuId: aB.string().optional(),
              expiresAt: aB.number().optional()
            }), aB.null()]).optional(),
            premium_type: aB.union([aB.number(), aB.null()]).optional()
          }),
          presence: aB.object({
            status: aB.string(),
            activity: aB.union([aB.object({
              session_id: aB.string().optional(),
              type: aB.number().optional(),
              name: aB.string(),
              url: aB.union([aB.string(), aB.null()]).optional(),
              application_id: aB.string().optional(),
              status_display_type: aB.number().optional(),
              state: aB.string().optional(),
              state_url: aB.string().optional(),
              details: aB.string().optional(),
              details_url: aB.string().optional(),
              emoji: aB.union([aB.object({
                name: aB.string(),
                id: aB.union([aB.string(), aB.null()]).optional(),
                animated: aB.union([aB.boolean(), aB.null()]).optional()
              }), aB.null()]).optional(),
              assets: aB.object({
                large_image: aB.string().optional(),
                large_text: aB.string().optional(),
                large_url: aB.string().optional(),
                small_image: aB.string().optional(),
                small_text: aB.string().optional(),
                small_url: aB.string().optional()
              }).optional(),
              timestamps: aB.object({
                start: aB.number().optional(),
                end: aB.number().optional()
              }).optional(),
              party: aB.object({
                id: aB.string().optional(),
                size: aB.array(aB.number()).min(2).max(2).optional(),
                privacy: aB.number().optional()
              }).optional(),
              secrets: aB.object({
                match: aB.string().optional(),
                join: aB.string().optional()
              }).optional(),
              sync_id: aB.string().optional(),
              created_at: aB.number().optional(),
              instance: aB.boolean().optional(),
              flags: aB.number().optional(),
              metadata: aB.object({}).optional(),
              platform: aB.string().optional(),
              supported_platforms: aB.array(aB.string()).optional(),
              buttons: aB.array(aB.string()).optional(),
              hangStatus: aB.string().optional()
            }), aB.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Uk = aB.object({
        user_id: aB.string(),
        content: aB.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Mk = aB.object({
        id: aB.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ik = aB.union([aB.object({
        id: aB.string(),
        username: aB.string(),
        global_name: aB.union([aB.string(), aB.null()]).optional(),
        discriminator: aB.string(),
        avatar: aB.union([aB.string(), aB.null()]).optional(),
        flags: aB.number(),
        bot: aB.boolean(),
        avatar_decoration_data: aB.union([aB.object({
          asset: aB.union([aB.string(), aB.null()]).optional(),
          skuId: aB.string().optional(),
          expiresAt: aB.number().optional()
        }), aB.null()]).optional(),
        premium_type: aB.union([aB.number(), aB.null()]).optional()
      }), aB.null()]),
      Wk = aB.object({
        quest_id: aB.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      fk = aB.object({
        quest_id: aB.string(),
        is_enrolled: aB.boolean(),
        enrolled_at: aB.union([aB.string(), aB.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Kk = aB.object({
        quest_id: aB.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Zk = aB.object({
        success: aB.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Xk = aB.object({
        quest_id: aB.string(),
        enrolled_at: aB.union([aB.string(), aB.null()]).optional(),
        completed_at: aB.union([aB.string(), aB.null()]).optional(),
        external_cta_url: aB.string()
      }).describe('Response for "GET_QUEST" Command'),
      Qk = aB.object({
        ticket: aB.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var wk;
    ! function(tt) {
      tt.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", tt.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", tt.AUTHENTICATE = "AUTHENTICATE", tt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", tt.SHARE_INTERACTION = "SHARE_INTERACTION", tt.SHARE_LINK = "SHARE_LINK", tt.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", tt.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", tt.GET_USER = "GET_USER", tt.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", tt.QUEST_START_TIMER = "QUEST_START_TIMER", tt.GET_QUEST = "GET_QUEST", tt.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(wk || (wk = {}));
    const hk = aB.object({}).optional().nullable(),
      Ok = aB.void(),
      jk = {
        [wk.INITIATE_IMAGE_UPLOAD]: {
          request: Ok,
          response: kk
        },
        [wk.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Sk,
          response: hk
        },
        [wk.AUTHENTICATE]: {
          request: Nk,
          response: gk
        },
        [wk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Ok,
          response: Lk
        },
        [wk.SHARE_INTERACTION]: {
          request: Yk,
          response: Dk
        },
        [wk.SHARE_LINK]: {
          request: dk,
          response: xk
        },
        [wk.GET_RELATIONSHIPS]: {
          request: Ok,
          response: nk
        },
        [wk.INVITE_USER_EMBEDDED]: {
          request: Uk,
          response: hk
        },
        [wk.GET_USER]: {
          request: Mk,
          response: ik
        },
        [wk.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Wk,
          response: fk
        },
        [wk.QUEST_START_TIMER]: {
          request: Kk,
          response: Zk
        },
        [wk.GET_QUEST]: {
          request: Ok,
          response: Xk
        },
        [wk.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Ok,
          response: Qk
        }
      },
      Pk = "DISPATCH";
    var ck;
    ! function(tt) {
      tt.AUTHORIZE = "AUTHORIZE", tt.GET_GUILDS = "GET_GUILDS", tt.GET_GUILD = "GET_GUILD", tt.GET_CHANNEL = "GET_CHANNEL", tt.GET_CHANNELS = "GET_CHANNELS", tt.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", tt.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", tt.SUBSCRIBE = "SUBSCRIBE", tt.UNSUBSCRIBE = "UNSUBSCRIBE", tt.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", tt.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", tt.SET_ACTIVITY = "SET_ACTIVITY", tt.GET_SKUS = "GET_SKUS", tt.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", tt.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", tt.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", tt.START_PURCHASE = "START_PURCHASE", tt.SET_CONFIG = "SET_CONFIG", tt.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", tt.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", tt.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", tt.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", tt.CAPTURE_LOG = "CAPTURE_LOG", tt.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", tt.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", tt.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", tt.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", tt.AUTHENTICATE = "AUTHENTICATE", tt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", tt.GET_QUEST = "GET_QUEST", tt.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", tt.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", tt.GET_USER = "GET_USER", tt.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", tt.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", tt.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", tt.QUEST_START_TIMER = "QUEST_START_TIMER", tt.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", tt.SHARE_INTERACTION = "SHARE_INTERACTION", tt.SHARE_LINK = "SHARE_LINK"
    }(ck || (ck = {}));
    const bk = dB({
        cmd: Ir(),
        data: gB(),
        evt: SB(),
        nonce: Ir()
      }).passthrough(),
      mk = (rk(Object.assign(Object.assign({}, gk.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), nk.shape.relationships.element),
      yk = dB({
        id: Ir(),
        username: Ir(),
        discriminator: Ir(),
        global_name: Ir().optional().nullable(),
        avatar: Ir().optional().nullable(),
        avatar_decoration_data: dB({
          asset: Ir(),
          sku_id: Ir().optional()
        }).nullable(),
        bot: tB(),
        flags: Gr().optional().nullable(),
        premium_type: Gr().optional().nullable()
      }),
      Fk = dB({
        user: yk,
        nick: Ir().optional().nullable(),
        roles: DB(Ir()),
        joined_at: Ir(),
        deaf: tB(),
        mute: tB()
      }),
      pk = dB({
        user_id: Ir(),
        nick: Ir().optional().nullable(),
        guild_id: Ir(),
        avatar: Ir().optional().nullable(),
        avatar_decoration_data: dB({
          asset: Ir(),
          sku_id: Ir().optional().nullable()
        }).optional().nullable(),
        color_string: Ir().optional().nullable()
      }),
      ak = dB({
        id: Ir(),
        name: Ir().optional().nullable(),
        roles: DB(Ir()).optional().nullable(),
        user: yk.optional().nullable(),
        require_colons: tB().optional().nullable(),
        managed: tB().optional().nullable(),
        animated: tB().optional().nullable(),
        available: tB().optional().nullable()
      }),
      sk = dB({
        mute: tB(),
        deaf: tB(),
        self_mute: tB(),
        self_deaf: tB(),
        suppress: tB()
      }),
      Ck = dB({
        mute: tB(),
        nick: Ir(),
        user: yk,
        voice_state: sk,
        volume: Gr()
      }),
      Vk = rk({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Tk = dB({
        name: Ir(),
        type: Gr(),
        url: Ir().optional().nullable(),
        created_at: Gr().optional().nullable(),
        timestamps: dB({
          start: Gr(),
          end: Gr()
        }).partial().optional().nullable(),
        application_id: Ir().optional().nullable(),
        details: Ir().optional().nullable(),
        details_url: Ir().url().optional().nullable(),
        state: Ir().optional().nullable(),
        state_url: Ir().url().optional().nullable(),
        emoji: ak.optional().nullable(),
        party: dB({
          id: Ir().optional().nullable(),
          size: DB(Gr()).optional().nullable()
        }).optional().nullable(),
        assets: dB({
          large_image: Ir().nullable(),
          large_text: Ir().nullable(),
          large_url: Ir().url().optional().nullable(),
          small_image: Ir().nullable(),
          small_text: Ir().nullable(),
          small_url: Ir().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: dB({
          join: Ir(),
          match: Ir()
        }).partial().optional().nullable(),
        instance: tB().optional().nullable(),
        flags: Gr().optional().nullable()
      }),
      uk = dB({
        id: Ir(),
        type: rk({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Ir(),
        deny: Ir()
      }),
      Jk = {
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
      Ak = dB({
        id: Ir(),
        type: rk(Jk),
        guild_id: Ir().optional().nullable(),
        position: Gr().optional().nullable(),
        permission_overwrites: DB(uk).optional().nullable(),
        name: Ir().optional().nullable(),
        topic: Ir().optional().nullable(),
        nsfw: tB().optional().nullable(),
        last_message_id: Ir().optional().nullable(),
        bitrate: Gr().optional().nullable(),
        user_limit: Gr().optional().nullable(),
        rate_limit_per_user: Gr().optional().nullable(),
        recipients: DB(yk).optional().nullable(),
        icon: Ir().optional().nullable(),
        owner_id: Ir().optional().nullable(),
        application_id: Ir().optional().nullable(),
        parent_id: Ir().optional().nullable(),
        last_pin_timestamp: Ir().optional().nullable()
      }),
      qk = dB({
        user: yk,
        guild_id: Ir(),
        status: Vk,
        activities: DB(Tk),
        client_status: dB({
          desktop: Vk,
          mobile: Vk,
          web: Vk
        }).partial()
      }),
      zk = dB({
        id: Ir(),
        name: Ir(),
        color: Gr(),
        hoist: tB(),
        position: Gr(),
        permissions: Ir(),
        managed: tB(),
        mentionable: tB()
      }),
      lk = (dB({
        id: Ir(),
        name: Ir(),
        owner_id: Ir(),
        icon: Ir().nullable(),
        icon_hash: Ir().optional().nullable(),
        splash: Ir().nullable(),
        discovery_splash: Ir().nullable(),
        owner: tB().optional().nullable(),
        permissions: Ir().optional().nullable(),
        region: Ir(),
        afk_channel_id: Ir().nullable(),
        afk_timeout: Gr(),
        widget_enabled: tB().optional().nullable(),
        widget_channel_id: Ir().optional().nullable(),
        verification_level: Gr(),
        default_message_notifications: Gr(),
        explicit_content_filter: Gr(),
        roles: DB(zk),
        emojis: DB(ak),
        features: DB(Ir()),
        mfa_level: Gr(),
        application_id: Ir().nullable(),
        system_channel_id: Ir().nullable(),
        system_channel_flags: Gr(),
        rules_channel_id: Ir().nullable(),
        joined_at: Ir().optional().nullable(),
        large: tB().optional().nullable(),
        unavailable: tB().optional().nullable(),
        member_count: Gr().optional().nullable(),
        voice_states: DB(sk).optional().nullable(),
        members: DB(Fk).optional().nullable(),
        channels: DB(Ak).optional().nullable(),
        presences: DB(qk).optional().nullable(),
        max_presences: Gr().optional().nullable(),
        max_members: Gr().optional().nullable(),
        vanity_url_code: Ir().nullable(),
        description: Ir().nullable(),
        banner: Ir().nullable(),
        premium_tier: Gr(),
        premium_subscription_count: Gr().optional().nullable(),
        preferred_locale: Ir(),
        public_updates_channel_id: Ir().nullable(),
        max_video_channel_users: Gr().optional().nullable(),
        approximate_member_count: Gr().optional().nullable(),
        approximate_presence_count: Gr().optional().nullable()
      }), dB({
        id: Ir(),
        guild_id: Ir(),
        type: Gr(),
        name: Ir()
      })),
      ek = dB({
        id: Ir(),
        filename: Ir(),
        size: Gr(),
        url: Ir(),
        proxy_url: Ir(),
        height: Gr().optional().nullable(),
        width: Gr().optional().nullable()
      }),
      Hk = dB({
        text: Ir(),
        icon_url: Ir().optional().nullable(),
        proxy_icon_url: Ir().optional().nullable()
      }),
      vk = dB({
        url: Ir().optional().nullable(),
        proxy_url: Ir().optional().nullable(),
        height: Gr().optional().nullable(),
        width: Gr().optional().nullable()
      }),
      Ik = vk.omit({
        proxy_url: !0
      }),
      Gk = dB({
        name: Ir().optional().nullable(),
        url: Ir().optional().nullable()
      }),
      Rk = dB({
        name: Ir().optional().nullable(),
        url: Ir().optional().nullable(),
        icon_url: Ir().optional().nullable(),
        proxy_icon_url: Ir().optional().nullable()
      }),
      Ek = dB({
        name: Ir(),
        value: Ir(),
        inline: tB()
      }),
      tS = dB({
        title: Ir().optional().nullable(),
        type: Ir().optional().nullable(),
        description: Ir().optional().nullable(),
        url: Ir().optional().nullable(),
        timestamp: Ir().optional().nullable(),
        color: Gr().optional().nullable(),
        footer: Hk.optional().nullable(),
        image: vk.optional().nullable(),
        thumbnail: vk.optional().nullable(),
        video: Ik.optional().nullable(),
        provider: Gk.optional().nullable(),
        author: Rk.optional().nullable(),
        fields: DB(Ek).optional().nullable()
      }),
      rS = dB({
        count: Gr(),
        me: tB(),
        emoji: ak
      }),
      BS = dB({
        type: Gr(),
        party_id: Ir().optional().nullable()
      }),
      kS = dB({
        id: Ir(),
        cover_image: Ir().optional().nullable(),
        description: Ir(),
        icon: Ir().optional().nullable(),
        name: Ir()
      }),
      SS = dB({
        message_id: Ir().optional().nullable(),
        channel_id: Ir().optional().nullable(),
        guild_id: Ir().optional().nullable()
      }),
      NS = dB({
        id: Ir(),
        channel_id: Ir(),
        guild_id: Ir().optional().nullable(),
        author: yk.optional().nullable(),
        member: Fk.optional().nullable(),
        content: Ir(),
        timestamp: Ir(),
        edited_timestamp: Ir().optional().nullable(),
        tts: tB(),
        mention_everyone: tB(),
        mentions: DB(yk),
        mention_roles: DB(Ir()),
        mention_channels: DB(lk),
        attachments: DB(ek),
        embeds: DB(tS),
        reactions: DB(rS).optional().nullable(),
        nonce: nB([Ir(), Gr()]).optional().nullable(),
        pinned: tB(),
        webhook_id: Ir().optional().nullable(),
        type: Gr(),
        activity: BS.optional().nullable(),
        application: kS.optional().nullable(),
        message_reference: SS.optional().nullable(),
        flags: Gr().optional().nullable(),
        stickers: DB(gB()).optional().nullable(),
        referenced_message: gB().optional().nullable()
      }),
      gS = dB({
        id: Ir(),
        name: Ir()
      }),
      LS = dB({
        type: rk({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Gr(),
        name: Ir()
      }),
      YS = dB({
        type: rk({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: tB(),
        threshold: Gr(),
        shortcut: DB(LS),
        delay: Gr()
      }),
      DS = dB({
        device_id: Ir(),
        volume: Gr(),
        available_devices: DB(gS)
      }),
      dS = (dB({
        type: rk({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Ir(),
        vendor: dB({
          name: Ir(),
          url: Ir()
        }),
        model: dB({
          name: Ir(),
          url: Ir()
        }),
        related: DB(Ir()),
        echo_cancellation: tB().optional().nullable(),
        noise_suppression: tB().optional().nullable(),
        automatic_gain_control: tB().optional().nullable(),
        hardware_mute: tB().optional().nullable()
      }), dB({
        id: Ir(),
        name: Ir(),
        type: rk({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: dB({
          amount: Gr(),
          currency: Ir()
        }),
        application_id: Ir(),
        flags: Gr(),
        release_date: Ir().nullable()
      })),
      xS = dB({
        id: Ir(),
        sku_id: Ir(),
        application_id: Ir(),
        user_id: Ir(),
        gift_code_flags: Gr(),
        type: rk({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Ir().optional().nullable(),
        branches: DB(Ir()).optional().nullable(),
        starts_at: Ir().optional().nullable(),
        ends_at: Ir().optional().nullable(),
        parent_id: Ir().optional().nullable(),
        consumed: tB().optional().nullable(),
        deleted: tB().optional().nullable(),
        gift_code_batch_id: Ir().optional().nullable()
      }),
      nS = (rk({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), rk({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      US = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      MS = (rk(US), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      iS = (rk(MS), "ERROR");
    var WS;
    ! function(tt) {
      tt.READY = "READY", tt.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", tt.SPEAKING_START = "SPEAKING_START", tt.SPEAKING_STOP = "SPEAKING_STOP", tt.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", tt.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", tt.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", tt.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", tt.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", tt.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", tt.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", tt.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", tt.ACTIVITY_JOIN = "ACTIVITY_JOIN", tt.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(WS || (WS = {}));
    const fS = bk.extend({
        evt: hB(WS),
        nonce: Ir().nullable(),
        cmd: QB(Pk),
        data: dB({}).passthrough()
      }),
      KS = bk.extend({
        evt: QB(iS),
        data: dB({
          code: Gr(),
          message: Ir().optional()
        }).passthrough(),
        cmd: hB(ck),
        nonce: Ir().nullable()
      }),
      ZS = fS.extend({
        evt: Ir()
      }),
      XS = nB([fS, ZS, KS]);
    const QS = {
      [WS.READY]: {
        payload: fS.extend({
          evt: QB(WS.READY),
          data: dB({
            v: Gr(),
            config: dB({
              cdn_host: Ir().optional(),
              api_endpoint: Ir(),
              environment: Ir()
            }),
            user: dB({
              id: Ir(),
              username: Ir(),
              discriminator: Ir(),
              avatar: Ir().optional()
            }).optional()
          })
        })
      },
      [WS.VOICE_STATE_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.VOICE_STATE_UPDATE),
          data: Ck
        }),
        subscribeArgs: dB({
          channel_id: Ir()
        })
      },
      [WS.SPEAKING_START]: {
        payload: fS.extend({
          evt: QB(WS.SPEAKING_START),
          data: dB({
            lobby_id: Ir().optional(),
            channel_id: Ir().optional(),
            user_id: Ir()
          })
        }),
        subscribeArgs: dB({
          lobby_id: Ir().nullable().optional(),
          channel_id: Ir().nullable().optional()
        })
      },
      [WS.SPEAKING_STOP]: {
        payload: fS.extend({
          evt: QB(WS.SPEAKING_STOP),
          data: dB({
            lobby_id: Ir().optional(),
            channel_id: Ir().optional(),
            user_id: Ir()
          })
        }),
        subscribeArgs: dB({
          lobby_id: Ir().nullable().optional(),
          channel_id: Ir().nullable().optional()
        })
      },
      [WS.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: dB({
            layout_mode: rk(MS)
          })
        })
      },
      [WS.ORIENTATION_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.ORIENTATION_UPDATE),
          data: dB({
            screen_orientation: rk(US),
            orientation: hB(RB)
          })
        })
      },
      [WS.CURRENT_USER_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.CURRENT_USER_UPDATE),
          data: yk
        })
      },
      [WS.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.CURRENT_GUILD_MEMBER_UPDATE),
          data: pk
        }),
        subscribeArgs: dB({
          guild_id: Ir()
        })
      },
      [WS.ENTITLEMENT_CREATE]: {
        payload: fS.extend({
          evt: QB(WS.ENTITLEMENT_CREATE),
          data: dB({
            entitlement: xS
          })
        })
      },
      [WS.THERMAL_STATE_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.THERMAL_STATE_UPDATE),
          data: dB({
            thermal_state: nS
          })
        })
      },
      [WS.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: dB({
            participants: Lk.shape.participants
          })
        })
      },
      [WS.RELATIONSHIP_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.RELATIONSHIP_UPDATE),
          data: mk
        })
      },
      [WS.ACTIVITY_JOIN]: {
        payload: fS.extend({
          evt: QB(WS.ACTIVITY_JOIN),
          data: dB({
            applicationId: Ir(),
            secret: Ir()
          })
        })
      },
      [WS.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: fS.extend({
          evt: QB(WS.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: dB({
            quest_id: Ir(),
            is_enrolled: tB(),
            enrolled_at: Ir().date()
          })
        })
      }
    };
    const wS = dB({}).nullable(),
      hS = dB({
        code: Ir()
      }),
      OS = dB({
        guilds: DB(dB({
          id: Ir(),
          name: Ir()
        }))
      }),
      jS = dB({
        id: Ir(),
        name: Ir(),
        icon_url: Ir().optional(),
        members: DB(Fk)
      }),
      PS = dB({
        id: Ir(),
        type: rk(Jk),
        guild_id: Ir().optional().nullable(),
        name: Ir().optional().nullable(),
        topic: Ir().optional().nullable(),
        bitrate: Gr().optional().nullable(),
        user_limit: Gr().optional().nullable(),
        position: Gr().optional().nullable(),
        voice_states: DB(Ck),
        messages: DB(NS)
      }),
      cS = dB({
        channels: DB(Ak)
      }),
      bS = (PS.nullable(), PS.nullable()),
      mS = PS.nullable(),
      yS = (dB({
        input: DS,
        output: DS,
        mode: YS,
        automatic_gain_control: tB(),
        echo_cancellation: tB(),
        noise_suppression: tB(),
        qos: tB(),
        silence_warning: tB(),
        deaf: tB(),
        mute: tB()
      }), dB({
        evt: Ir()
      })),
      FS = dB({
        shortcut: LS
      }),
      pS = Tk,
      aS = dB({
        skus: DB(dS)
      }),
      sS = dB({
        entitlements: DB(xS)
      }),
      CS = DB(xS).nullable(),
      VS = dB({
        use_interactive_pip: tB()
      }),
      TS = dB({
        locale: Ir()
      }),
      uS = dB({
        enabled: tB()
      }),
      JS = dB({
        permissions: Er().or(Ir())
      }),
      AS = Bk(dB({
        opened: tB().or(SB())
      }).default({
        opened: null
      })),
      qS = dB({
        iosKeyboardResizesView: PB(tB())
      }),
      zS = bk.extend({
        cmd: hB(ck),
        evt: SB()
      });

    function lS(tt) {
      let {
        cmd: rt,
        data: Bt
      } = tt;
      switch (rt) {
        case ck.AUTHORIZE:
          return hS.parse(Bt);
        case ck.CAPTURE_SHORTCUT:
          return FS.parse(Bt);
        case ck.ENCOURAGE_HW_ACCELERATION:
          return uS.parse(Bt);
        case ck.GET_CHANNEL:
          return PS.parse(Bt);
        case ck.GET_CHANNELS:
          return cS.parse(Bt);
        case ck.GET_CHANNEL_PERMISSIONS:
          return JS.parse(Bt);
        case ck.GET_GUILD:
          return jS.parse(Bt);
        case ck.GET_GUILDS:
          return OS.parse(Bt);
        case ck.GET_PLATFORM_BEHAVIORS:
          return qS.parse(Bt);
        case ck.GET_CHANNEL:
          return PS.parse(Bt);
        case ck.SELECT_TEXT_CHANNEL:
          return mS.parse(Bt);
        case ck.SELECT_VOICE_CHANNEL:
          return bS.parse(Bt);
        case ck.SET_ACTIVITY:
          return pS.parse(Bt);
        case ck.GET_SKUS_EMBEDDED:
          return aS.parse(Bt);
        case ck.GET_ENTITLEMENTS_EMBEDDED:
          return sS.parse(Bt);
        case ck.SET_CONFIG:
          return VS.parse(Bt);
        case ck.START_PURCHASE:
          return CS.parse(Bt);
        case ck.SUBSCRIBE:
        case ck.UNSUBSCRIBE:
          return yS.parse(Bt);
        case ck.USER_SETTINGS_GET_LOCALE:
          return TS.parse(Bt);
        case ck.OPEN_EXTERNAL_LINK:
          return AS.parse(Bt);
        case ck.SET_ORIENTATION_LOCK_STATE:
        case ck.SET_CERTIFIED_DEVICES:
        case ck.SEND_ANALYTICS_EVENT:
        case ck.OPEN_INVITE_DIALOG:
        case ck.CAPTURE_LOG:
        case ck.GET_SKUS:
        case ck.GET_ENTITLEMENTS:
          return wS.parse(Bt);
        case ck.AUTHENTICATE:
        case ck.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case ck.GET_QUEST:
        case ck.GET_QUEST_ENROLLMENT_STATUS:
        case ck.GET_RELATIONSHIPS:
        case ck.GET_USER:
        case ck.INITIATE_IMAGE_UPLOAD:
        case ck.INVITE_USER_EMBEDDED:
        case ck.OPEN_SHARE_MOMENT_DIALOG:
        case ck.QUEST_START_TIMER:
        case ck.REQUEST_PROXY_TICKET_REFRESH:
        case ck.SHARE_INTERACTION:
        case ck.SHARE_LINK:
          const {
            response: tt
          } = jk[rt];
          return tt.parse(Bt);
        default:
          ! function(tt, rt) {
            throw rt
          }(0, new Error(`Unrecognized command ${rt}`))
      }
    }
    dB({
      frame_id: Ir(),
      platform: hB(EB).optional().nullable()
    }), dB({
      v: QB(1),
      encoding: QB("json").optional(),
      client_id: Ir(),
      frame_id: Ir()
    });
    const oS = dB({
        code: Gr(),
        message: Ir().optional()
      }),
      eS = dB({
        evt: Ir().nullable(),
        nonce: Ir().nullable(),
        data: gB().nullable(),
        cmd: Ir()
      }).passthrough();

    function HS(tt) {
      const rt = eS.parse(tt);
      return null != rt.evt ? rt.evt === iS ? KS.parse(rt) : function(tt) {
        const rt = tt.evt;
        if (!(rt in WS)) throw new Error(`Unrecognized event type ${tt.evt}`);
        return QS[rt].payload.parse(tt)
      }(XS.parse(rt)) : function(tt) {
        return Object.assign(Object.assign({}, tt), {
          data: lS(tt)
        })
      }(zS.passthrough().parse(rt))
    }

    function vS(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const St = bk.extend({
        cmd: QB(rt),
        data: Bt
      });
      return async Bt => {
        const Nt = await tt({
          cmd: rt,
          args: Bt,
          transfer: kt(Bt)
        });
        return St.parse(Nt).data
      }
    }

    function IS(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Bt = jk[tt].response,
        kt = bk.extend({
          cmd: QB(tt),
          data: Bt
        });
      return Bt => async St => {
        const Nt = await Bt({
          cmd: tt,
          args: St,
          transfer: rt(St)
        });
        return kt.parse(Nt).data
      }
    }
    const GS = tt => vS(tt, ck.AUTHORIZE, hS),
      RS = tt => vS(tt, ck.CAPTURE_LOG, wS),
      ES = tt => vS(tt, ck.ENCOURAGE_HW_ACCELERATION, uS),
      tN = tt => vS(tt, ck.GET_CHANNEL, PS),
      rN = tt => vS(tt, ck.GET_ENTITLEMENTS_EMBEDDED, sS),
      BN = tt => vS(tt, ck.GET_SKUS_EMBEDDED, aS),
      kN = tt => vS(tt, ck.GET_CHANNEL_PERMISSIONS, JS),
      SN = tt => vS(tt, ck.GET_PLATFORM_BEHAVIORS, qS),
      NN = tt => vS(tt, ck.OPEN_EXTERNAL_LINK, AS),
      gN = tt => vS(tt, ck.OPEN_INVITE_DIALOG, wS);
    Tk.iM({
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
      type: Tk.shape.type.optional(),
      instance: Tk.shape.instance.optional()
    }).nullable();
    const LN = tt => vS(tt, ck.SET_ACTIVITY, pS),
      YN = tt => vS(tt, ck.SET_CONFIG, VS);
    const DN = tt => ({
        lock_state: tt.lock_state,
        picture_in_picture_lock_state: tt.picture_in_picture_lock_state
      }),
      dN = tt => function(tt) {
        let {
          sendCommand: rt,
          cmd: Bt,
          response: kt,
          fallbackTransform: St,
          transferTransform: Nt = () => {}
        } = tt;
        const gt = bk.extend({
          cmd: QB(Bt),
          data: kt
        });
        return async tt => {
          try {
            const kt = await rt({
              cmd: Bt,
              args: tt,
              transfer: Nt(tt)
            });
            return gt.parse(kt).data
          } catch (kt) {
            if (kt.code === GB.INVALID_PAYLOAD) {
              const kt = St(tt),
                Lt = await rt({
                  cmd: Bt,
                  args: kt,
                  transfer: Nt(kt)
                });
              return gt.parse(Lt).data
            }
            throw kt
          }
        }
      }({
        sendCommand: tt,
        cmd: ck.SET_ORIENTATION_LOCK_STATE,
        response: wS,
        fallbackTransform: DN
      }),
      xN = tt => vS(tt, ck.START_PURCHASE, CS),
      nN = tt => vS(tt, ck.USER_SETTINGS_GET_LOCALE, TS),
      UN = IS(wk.AUTHENTICATE),
      MN = IS(wk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      iN = IS(wk.GET_QUEST),
      WN = IS(wk.GET_QUEST_ENROLLMENT_STATUS),
      fN = IS(wk.GET_RELATIONSHIPS),
      KN = IS(wk.GET_USER),
      ZN = IS(wk.INITIATE_IMAGE_UPLOAD),
      XN = IS(wk.INVITE_USER_EMBEDDED),
      QN = IS(wk.OPEN_SHARE_MOMENT_DIALOG),
      wN = IS(wk.QUEST_START_TIMER),
      hN = IS(wk.REQUEST_PROXY_TICKET_REFRESH),
      ON = IS(wk.SHARE_INTERACTION),
      jN = IS(wk.SHARE_LINK);
    class PN extends Error {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(rt), this.code = tt, this.message = rt, this.name = "Discord SDK Error"
      }
    }
    const cN = ["log", "warn", "debug", "info", "error"];
    var bN = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let mN;
    const yN = new Uint8Array(16);
    const FN = [];
    for (let Xg = 0; Xg < 256; ++Xg) FN.push((Xg + 256).toString(16).slice(1));

    function pN(tt, rt, Bt) {
      if (bN.randomUUID && !rt && !tt) return bN.randomUUID();
      const kt = (tt = tt || {}).random ?? tt.rng?.() ?? function() {
        if (!mN) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          mN = crypto.getRandomValues.bind(crypto)
        }
        return mN(yN)
      }();
      if (kt.length < 16) throw new Error("Random bytes length must be >= 16");
      return kt[6] = 15 & kt[6] | 64, kt[8] = 63 & kt[8] | 128,
        function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (FN[tt[rt + 0]] + FN[tt[rt + 1]] + FN[tt[rt + 2]] + FN[tt[rt + 3]] + "-" + FN[tt[rt + 4]] + FN[tt[rt + 5]] + "-" + FN[tt[rt + 6]] + FN[tt[rt + 7]] + "-" + FN[tt[rt + 8]] + FN[tt[rt + 9]] + "-" + FN[tt[rt + 10]] + FN[tt[rt + 11]] + FN[tt[rt + 12]] + FN[tt[rt + 13]] + FN[tt[rt + 14]] + FN[tt[rt + 15]]).toLowerCase()
        }(kt)
    }
    var aN;
    ! function(tt) {
      tt[tt.HANDSHAKE = 0] = "HANDSHAKE", tt[tt.FRAME = 1] = "FRAME", tt[tt.CLOSE = 2] = "CLOSE", tt[tt.HELLO = 3] = "HELLO"
    }(aN || (aN = {}));
    const sN = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class CN {
      getTransfer(tt) {
        var rt;
        switch (tt.cmd) {
          case ck.SUBSCRIBE:
          case ck.UNSUBSCRIBE:
            return;
          default:
            return null !== (rt = tt.transfer) && void 0 !== rt ? rt : void 0
        }
      }
      constructor(tt, rt) {
        var Bt;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new xt, this.pendingCommands = new Map, this.sendCommand = tt => {
            var rt;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Bt = pN();
            null === (rt = this.source) || void 0 === rt || rt.postMessage([aN.FRAME, Object.assign(Object.assign({}, tt), {
              nonce: Bt
            })], this.sourceOrigin, this.getTransfer(tt));
            return new Promise(((tt, rt) => {
              this.pendingCommands.set(Bt, {
                resolve: tt,
                reject: rt
              })
            }))
          }, this.commands = (Bt = this.sendCommand, {
            authorize: GS(Bt),
            captureLog: RS(Bt),
            encourageHardwareAcceleration: ES(Bt),
            getChannel: tN(Bt),
            getChannelPermissions: kN(Bt),
            getEntitlements: rN(Bt),
            getPlatformBehaviors: SN(Bt),
            getSkus: BN(Bt),
            openExternalLink: NN(Bt),
            openInviteDialog: gN(Bt),
            setActivity: LN(Bt),
            setConfig: YN(Bt),
            setOrientationLockState: dN(Bt),
            startPurchase: xN(Bt),
            userSettingsGetLocale: nN(Bt),
            getInstanceConnectedParticipants: MN(Bt),
            authenticate: UN(Bt),
            getActivityInstanceConnectedParticipants: MN(Bt),
            getQuest: iN(Bt),
            getQuestEnrollmentStatus: WN(Bt),
            getRelationships: fN(Bt),
            getUser: KN(Bt),
            initiateImageUpload: ZN(Bt),
            inviteUserEmbedded: XN(Bt),
            openShareMomentDialog: QN(Bt),
            questStartTimer: wN(Bt),
            requestProxyTicketRefresh: hN(Bt),
            shareInteraction: ON(Bt),
            shareLink: jN(Bt)
          }), this.handleMessage = tt => {
            if (!sN.has(tt.origin)) return;
            const rt = tt.data;
            if (!Array.isArray(rt)) return;
            const [Bt, kt] = rt;
            switch (Bt) {
              case aN.HELLO:
                return;
              case aN.CLOSE:
                return this.handleClose(kt);
              case aN.HANDSHAKE:
                return this.handleHandshake();
              case aN.FRAME:
                return this.handleFrame(kt);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = tt, this.configuration = null !== rt && void 0 !== rt ? rt : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = EB.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const kt = new URLSearchParams(this._getSearch()),
          St = kt.get("frame_id");
        if (!St) throw new Error("frame_id query param is not defined");
        this.frameId = St;
        const Nt = kt.get("instance_id");
        if (!Nt) throw new Error("instance_id query param is not defined");
        this.instanceId = Nt;
        const gt = kt.get("platform");
        if (!gt) throw new Error("platform query param is not defined");
        if (gt !== EB.DESKTOP && gt !== EB.MOBILE) throw new Error(`Invalid query param "platform" of "${gt}". Valid values are "${EB.DESKTOP}" or "${EB.MOBILE}"`);
        this.platform = gt, this.customId = kt.get("custom_id"), this.referrerId = kt.get("referrer_id"), this.guildId = kt.get("guild_id"), this.channelId = kt.get("channel_id"), this.locationId = kt.get("location_id"), this.mobileAppVersion = kt.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var tt;
          return [null !== (tt = window.parent.opener) && void 0 !== tt ? tt : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(tt, rt) {
        var Bt;
        window.removeEventListener("message", this.handleMessage);
        const kt = pN();
        null === (Bt = this.source) || void 0 === Bt || Bt.postMessage([aN.CLOSE, {
          code: tt,
          message: rt,
          nonce: kt
        }], this.sourceOrigin)
      }
      async subscribe(tt, rt) {
        for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St];
        const [Nt] = kt, gt = this.eventBus.listenerCount(tt), Lt = this.eventBus.on(tt, rt);
        return Object.values(WS).includes(tt) && tt !== WS.READY && 0 === gt && await this.sendCommand({
          cmd: ck.SUBSCRIBE,
          args: Nt,
          evt: tt
        }), Lt
      }
      async unsubscribe(tt, rt) {
        for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St];
        const [Nt] = kt;
        return tt !== WS.READY && 1 === this.eventBus.listenerCount(tt) && await this.sendCommand({
          cmd: ck.UNSUBSCRIBE,
          evt: tt,
          args: Nt
        }), this.eventBus.off(tt, rt)
      }
      async ready() {
        this.isReady || await new Promise((tt => {
          this.eventBus.once(WS.READY, tt)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (tt) {
          return -1
        }
        return -1
      }
      handshake() {
        var tt;
        const rt = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Bt = this.parseMajorMobileVersion();
        (this.platform === EB.DESKTOP || Bt >= 250) && (rt.sdk_version = this.sdkVersion), null === (tt = this.source) || void 0 === tt || tt.postMessage([aN.HANDSHAKE, rt], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(WS.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const tt = (tt, rt) => {
          this.commands.captureLog({
            level: tt,
            message: rt
          })
        };
        cN.forEach((rt => {
          ! function(tt, rt, Bt) {
            const kt = tt[rt],
              St = tt;
            kt && (tt[rt] = function() {
              const tt = [].slice.call(arguments),
                Nt = "" + tt.join(" ");
              Bt(rt, Nt), kt.apply(St, tt)
            })
          }(console, rt, tt)
        }))
      }
      handleClose(tt) {
        oS.parse(tt)
      }
      handleHandshake() {}
      handleFrame(tt) {
        var rt, Bt;
        let kt;
        try {
          kt = HS(tt)
        } catch (St) {
          return console.error("Failed to parse", tt), void console.error(St)
        }
        if ("DISPATCH" === kt.cmd) this.eventBus.emit(kt.evt, kt.data);
        else {
          if (kt.evt === iS) {
            if (null != kt.nonce) return null === (rt = this.pendingCommands.get(kt.nonce)) || void 0 === rt || rt.reject(kt.data), void this.pendingCommands.delete(kt.nonce);
            this.eventBus.emit("error", new PN(kt.data.code, kt.data.message))
          }
          if (null == kt.nonce) return void console.error("Missing nonce", tt);
          null === (Bt = this.pendingCommands.get(kt.nonce)) || void 0 === Bt || Bt.resolve(kt), this.pendingCommands.delete(kt.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var VN, TN = 1e9,
      uN = !0,
      JN = "[DecimalError] ",
      AN = JN + "Invalid argument: ",
      qN = JN + "Exponent out of range: ",
      zN = Math.floor,
      lN = Math.pow,
      oN = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      eN = 1e7,
      HN = 9007199254740991,
      vN = zN(1286742750677284.5),
      IN = {};

    function GN(tt, rt) {
      var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt = tt.constructor,
        xt = dt.precision;
      if (!tt.s || !rt.s) return rt.s || (rt = new dt(tt)), uN ? Lg(rt, xt) : rt;
      if (Yt = tt.d, Dt = rt.d, gt = tt.e, St = rt.e, Yt = Yt.slice(), Nt = gt - St) {
        for (Nt < 0 ? (kt = Yt, Nt = -Nt, Lt = Dt.length) : (kt = Dt, St = gt, Lt = Yt.length), Nt > (Lt = (gt = Math.ceil(xt / 7)) > Lt ? gt + 1 : Lt + 1) && (Nt = Lt, kt.length = 1), kt.reverse(); Nt--;) kt.push(0);
        kt.reverse()
      }
      for ((Lt = Yt.length) - (Nt = Dt.length) < 0 && (Nt = Lt, kt = Dt, Dt = Yt, Yt = kt), Bt = 0; Nt;) Bt = (Yt[--Nt] = Yt[Nt] + Dt[Nt] + Bt) / eN | 0, Yt[Nt] %= eN;
      for (Bt && (Yt.unshift(Bt), ++St), Lt = Yt.length; 0 == Yt[--Lt];) Yt.pop();
      return rt.d = Yt, rt.e = St, uN ? Lg(rt, xt) : rt
    }

    function RN(tt, rt, Bt) {
      if (tt !== ~~tt || tt < rt || tt > Bt) throw Error(AN + tt)
    }

    function EN(tt) {
      var rt, Bt, kt, St = tt.length - 1,
        Nt = "",
        gt = tt[0];
      if (St > 0) {
        for (Nt += gt, rt = 1; rt < St; rt++)(Bt = 7 - (kt = tt[rt] + "").length) && (Nt += Sg(Bt)), Nt += kt;
        (Bt = 7 - (kt = (gt = tt[rt]) + "").length) && (Nt += Sg(Bt))
      } else if (0 === gt) return "0";
      for (; gt % 10 === 0;) gt /= 10;
      return Nt + gt
    }
    IN.absoluteValue = IN.abs = function() {
      var tt = new this.constructor(this);
      return tt.s && (tt.s = 1), tt
    }, IN.comparedTo = IN.cmp = function(tt) {
      var rt, Bt, kt, St, Nt = this;
      if (tt = new Nt.constructor(tt), Nt.s !== tt.s) return Nt.s || -tt.s;
      if (Nt.e !== tt.e) return Nt.e > tt.e ^ Nt.s < 0 ? 1 : -1;
      for (rt = 0, Bt = (kt = Nt.d.length) < (St = tt.d.length) ? kt : St; rt < Bt; ++rt)
        if (Nt.d[rt] !== tt.d[rt]) return Nt.d[rt] > tt.d[rt] ^ Nt.s < 0 ? 1 : -1;
      return kt === St ? 0 : kt > St ^ Nt.s < 0 ? 1 : -1
    }, IN.decimalPlaces = IN.dp = function() {
      var tt = this,
        rt = tt.d.length - 1,
        Bt = 7 * (rt - tt.e);
      if (rt = tt.d[rt])
        for (; rt % 10 == 0; rt /= 10) Bt--;
      return Bt < 0 ? 0 : Bt
    }, IN.dividedBy = IN.div = function(tt) {
      return tg(this, new this.constructor(tt))
    }, IN.dividedToIntegerBy = IN.idiv = function(tt) {
      var rt = this.constructor;
      return Lg(tg(this, new rt(tt), 0, 1), rt.precision)
    }, IN.equals = IN.eq = function(tt) {
      return !this.cmp(tt)
    }, IN.exponent = function() {
      return Bg(this)
    }, IN.greaterThan = IN.gt = function(tt) {
      return this.cmp(tt) > 0
    }, IN.greaterThanOrEqualTo = IN.gte = function(tt) {
      return this.cmp(tt) >= 0
    }, IN.isInteger = IN.isint = function() {
      return this.e > this.d.length - 2
    }, IN.isNegative = IN.isneg = function() {
      return this.s < 0
    }, IN.isPositive = IN.ispos = function() {
      return this.s > 0
    }, IN.isZero = function() {
      return 0 === this.s
    }, IN.lessThan = IN.lt = function(tt) {
      return this.cmp(tt) < 0
    }, IN.lessThanOrEqualTo = IN.lte = function(tt) {
      return this.cmp(tt) < 1
    }, IN.logarithm = IN.log = function(tt) {
      var rt, Bt = this,
        kt = Bt.constructor,
        St = kt.precision,
        Nt = St + 5;
      if (void 0 === tt) tt = new kt(10);
      else if ((tt = new kt(tt)).s < 1 || tt.eq(VN)) throw Error(JN + "NaN");
      if (Bt.s < 1) throw Error(JN + (Bt.s ? "NaN" : "-Infinity"));
      return Bt.eq(VN) ? new kt(0) : (uN = !1, rt = tg(Ng(Bt, Nt), Ng(tt, Nt), Nt), uN = !0, Lg(rt, St))
    }, IN.minus = IN.sub = function(tt) {
      var rt = this;
      return tt = new rt.constructor(tt), rt.s == tt.s ? Yg(rt, tt) : GN(rt, (tt.s = -tt.s, tt))
    }, IN.modulo = IN.mod = function(tt) {
      var rt, Bt = this,
        kt = Bt.constructor,
        St = kt.precision;
      if (!(tt = new kt(tt)).s) throw Error(JN + "NaN");
      return Bt.s ? (uN = !1, rt = tg(Bt, tt, 0, 1).times(tt), uN = !0, Bt.minus(rt)) : Lg(new kt(Bt), St)
    }, IN.naturalExponential = IN.exp = function() {
      return rg(this)
    }, IN.naturalLogarithm = IN.ln = function() {
      return Ng(this)
    }, IN.negated = IN.neg = function() {
      var tt = new this.constructor(this);
      return tt.s = -tt.s || 0, tt
    }, IN.plus = IN.add = function(tt) {
      var rt = this;
      return tt = new rt.constructor(tt), rt.s == tt.s ? GN(rt, tt) : Yg(rt, (tt.s = -tt.s, tt))
    }, IN.precision = IN.sd = function(tt) {
      var rt, Bt, kt, St = this;
      if (void 0 !== tt && tt !== !!tt && 1 !== tt && 0 !== tt) throw Error(AN + tt);
      if (rt = Bg(St) + 1, Bt = 7 * (kt = St.d.length - 1) + 1, kt = St.d[kt]) {
        for (; kt % 10 == 0; kt /= 10) Bt--;
        for (kt = St.d[0]; kt >= 10; kt /= 10) Bt++
      }
      return tt && rt > Bt ? rt : Bt
    }, IN.squareRoot = IN.sqrt = function() {
      var tt, rt, Bt, kt, St, Nt, gt, Lt = this,
        Yt = Lt.constructor;
      if (Lt.s < 1) {
        if (!Lt.s) return new Yt(0);
        throw Error(JN + "NaN")
      }
      for (tt = Bg(Lt), uN = !1, 0 == (St = Math.sqrt(+Lt)) || St == 1 / 0 ? (((rt = EN(Lt.d)).length + tt) % 2 == 0 && (rt += "0"), St = Math.sqrt(rt), tt = zN((tt + 1) / 2) - (tt < 0 || tt % 2), kt = new Yt(rt = St == 1 / 0 ? "5e" + tt : (rt = St.toExponential()).slice(0, rt.indexOf("e") + 1) + tt)) : kt = new Yt(St.toString()), St = gt = (Bt = Yt.precision) + 3;;)
        if (kt = (Nt = kt).plus(tg(Lt, Nt, gt + 2)).times(.5), EN(Nt.d).slice(0, gt) === (rt = EN(kt.d)).slice(0, gt)) {
          if (rt = rt.slice(gt - 3, gt + 1), St == gt && "4999" == rt) {
            if (Lg(Nt, Bt + 1, 0), Nt.times(Nt).eq(Lt)) {
              kt = Nt;
              break
            }
          } else if ("9999" != rt) break;
          gt += 4
        } return uN = !0, Lg(kt, Bt)
    }, IN.times = IN.mul = function(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt = this,
        xt = dt.constructor,
        nt = dt.d,
        Ut = (tt = new xt(tt)).d;
      if (!dt.s || !tt.s) return new xt(0);
      for (tt.s *= dt.s, Bt = dt.e + tt.e, (Yt = nt.length) < (Dt = Ut.length) && (Nt = nt, nt = Ut, Ut = Nt, gt = Yt, Yt = Dt, Dt = gt), Nt = [], kt = gt = Yt + Dt; kt--;) Nt.push(0);
      for (kt = Dt; --kt >= 0;) {
        for (rt = 0, St = Yt + kt; St > kt;) Lt = Nt[St] + Ut[kt] * nt[St - kt - 1] + rt, Nt[St--] = Lt % eN | 0, rt = Lt / eN | 0;
        Nt[St] = (Nt[St] + rt) % eN | 0
      }
      for (; !Nt[--gt];) Nt.pop();
      return rt ? ++Bt : Nt.shift(), tt.d = Nt, tt.e = Bt, uN ? Lg(tt, xt.precision) : tt
    }, IN.toDecimalPlaces = IN.todp = function(tt, rt) {
      var Bt = this,
        kt = Bt.constructor;
      return Bt = new kt(Bt), void 0 === tt ? Bt : (RN(tt, 0, TN), void 0 === rt ? rt = kt.rounding : RN(rt, 0, 8), Lg(Bt, tt + Bg(Bt) + 1, rt))
    }, IN.toExponential = function(tt, rt) {
      var Bt, kt = this,
        St = kt.constructor;
      return void 0 === tt ? Bt = Dg(kt, !0) : (RN(tt, 0, TN), void 0 === rt ? rt = St.rounding : RN(rt, 0, 8), Bt = Dg(kt = Lg(new St(kt), tt + 1, rt), !0, tt + 1)), Bt
    }, IN.toFixed = function(tt, rt) {
      var Bt, kt, St = this,
        Nt = St.constructor;
      return void 0 === tt ? Dg(St) : (RN(tt, 0, TN), void 0 === rt ? rt = Nt.rounding : RN(rt, 0, 8), Bt = Dg((kt = Lg(new Nt(St), tt + Bg(St) + 1, rt)).abs(), !1, tt + Bg(kt) + 1), St.isneg() && !St.isZero() ? "-" + Bt : Bt)
    }, IN.toInteger = IN.toint = function() {
      var tt = this,
        rt = tt.constructor;
      return Lg(new rt(tt), Bg(tt) + 1, rt.rounding)
    }, IN.toNumber = function() {
      return +this
    }, IN.toPower = IN.pow = function(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt = this,
        Yt = Lt.constructor,
        Dt = +(tt = new Yt(tt));
      if (!tt.s) return new Yt(VN);
      if (!(Lt = new Yt(Lt)).s) {
        if (tt.s < 1) throw Error(JN + "Infinity");
        return Lt
      }
      if (Lt.eq(VN)) return Lt;
      if (kt = Yt.precision, tt.eq(VN)) return Lg(Lt, kt);
      if (gt = (rt = tt.e) >= (Bt = tt.d.length - 1), Nt = Lt.s, gt) {
        if ((Bt = Dt < 0 ? -Dt : Dt) <= HN) {
          for (St = new Yt(VN), rt = Math.ceil(kt / 7 + 4), uN = !1; Bt % 2 && dg((St = St.times(Lt)).d, rt), 0 !== (Bt = zN(Bt / 2));) dg((Lt = Lt.times(Lt)).d, rt);
          return uN = !0, tt.s < 0 ? new Yt(VN).div(St) : Lg(St, kt)
        }
      } else if (Nt < 0) throw Error(JN + "NaN");
      return Nt = Nt < 0 && 1 & tt.d[Math.max(rt, Bt)] ? -1 : 1, Lt.s = 1, uN = !1, St = tt.times(Ng(Lt, kt + 12)), uN = !0, (St = rg(St)).s = Nt, St
    }, IN.toPrecision = function(tt, rt) {
      var Bt, kt, St = this,
        Nt = St.constructor;
      return void 0 === tt ? kt = Dg(St, (Bt = Bg(St)) <= Nt.toExpNeg || Bt >= Nt.toExpPos) : (RN(tt, 1, TN), void 0 === rt ? rt = Nt.rounding : RN(rt, 0, 8), kt = Dg(St = Lg(new Nt(St), tt, rt), tt <= (Bt = Bg(St)) || Bt <= Nt.toExpNeg, tt)), kt
    }, IN.toSignificantDigits = IN.tosd = function(tt, rt) {
      var Bt = this.constructor;
      return void 0 === tt ? (tt = Bt.precision, rt = Bt.rounding) : (RN(tt, 1, TN), void 0 === rt ? rt = Bt.rounding : RN(rt, 0, 8)), Lg(new Bt(this), tt, rt)
    }, IN.toString = IN.valueOf = IN.val = IN.toJSON = IN[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var tt = this,
        rt = Bg(tt),
        Bt = tt.constructor;
      return Dg(tt, rt <= Bt.toExpNeg || rt >= Bt.toExpPos)
    };
    var tg = function() {
      function tt(tt, rt) {
        var Bt, kt = 0,
          St = tt.length;
        for (tt = tt.slice(); St--;) Bt = tt[St] * rt + kt, tt[St] = Bt % eN | 0, kt = Bt / eN | 0;
        return kt && tt.unshift(kt), tt
      }

      function rt(tt, rt, Bt, kt) {
        var St, Nt;
        if (Bt != kt) Nt = Bt > kt ? 1 : -1;
        else
          for (St = Nt = 0; St < Bt; St++)
            if (tt[St] != rt[St]) {
              Nt = tt[St] > rt[St] ? 1 : -1;
              break
            } return Nt
      }

      function Bt(tt, rt, Bt) {
        for (var kt = 0; Bt--;) tt[Bt] -= kt, kt = tt[Bt] < rt[Bt] ? 1 : 0, tt[Bt] = kt * eN + tt[Bt] - rt[Bt];
        for (; !tt[0] && tt.length > 1;) tt.shift()
      }
      return function(kt, St, Nt, gt) {
        var Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, Ot, jt = kt.constructor,
          Pt = kt.s == St.s ? 1 : -1,
          ct = kt.d,
          bt = St.d;
        if (!kt.s) return new jt(kt);
        if (!St.s) throw Error(JN + "Division by zero");
        for (Yt = kt.e - St.e, ht = bt.length, Qt = ct.length, Mt = (Ut = new jt(Pt)).d = [], Dt = 0; bt[Dt] == (ct[Dt] || 0);) ++Dt;
        if (bt[Dt] > (ct[Dt] || 0) && --Yt, (Kt = null == Nt ? Nt = jt.precision : gt ? Nt + (Bg(kt) - Bg(St)) + 1 : Nt) < 0) return new jt(0);
        if (Kt = Kt / 7 + 2 | 0, Dt = 0, 1 == ht)
          for (dt = 0, bt = bt[0], Kt++;
            (Dt < Qt || dt) && Kt--; Dt++) Zt = dt * eN + (ct[Dt] || 0), Mt[Dt] = Zt / bt | 0, dt = Zt % bt | 0;
        else {
          for ((dt = eN / (bt[0] + 1) | 0) > 1 && (bt = tt(bt, dt), ct = tt(ct, dt), ht = bt.length, Qt = ct.length), Xt = ht, Wt = (it = ct.slice(0, ht)).length; Wt < ht;) it[Wt++] = 0;
          (Ot = bt.slice()).unshift(0), wt = bt[0], bt[1] >= eN / 2 && ++wt;
          do {
            dt = 0, (Lt = rt(bt, it, ht, Wt)) < 0 ? (ft = it[0], ht != Wt && (ft = ft * eN + (it[1] || 0)), (dt = ft / wt | 0) > 1 ? (dt >= eN && (dt = eN - 1), 1 == (Lt = rt(xt = tt(bt, dt), it, nt = xt.length, Wt = it.length)) && (dt--, Bt(xt, ht < nt ? Ot : bt, nt))) : (0 == dt && (Lt = dt = 1), xt = bt.slice()), (nt = xt.length) < Wt && xt.unshift(0), Bt(it, xt, Wt), -1 == Lt && (Lt = rt(bt, it, ht, Wt = it.length)) < 1 && (dt++, Bt(it, ht < Wt ? Ot : bt, Wt)), Wt = it.length) : 0 === Lt && (dt++, it = [0]), Mt[Dt++] = dt, Lt && it[0] ? it[Wt++] = ct[Xt] || 0 : (it = [ct[Xt]], Wt = 1)
          } while ((Xt++ < Qt || void 0 !== it[0]) && Kt--)
        }
        return Mt[0] || Mt.shift(), Ut.e = Yt, Lg(Ut, gt ? Nt + Bg(Ut) + 1 : Nt)
      }
    }();

    function rg(tt, rt) {
      var Bt, kt, St, Nt, gt, Lt = 0,
        Yt = 0,
        Dt = tt.constructor,
        dt = Dt.precision;
      if (Bg(tt) > 16) throw Error(qN + Bg(tt));
      if (!tt.s) return new Dt(VN);
      for (null == rt ? (uN = !1, gt = dt) : gt = rt, Nt = new Dt(.03125); tt.abs().gte(.1);) tt = tt.times(Nt), Yt += 5;
      for (gt += Math.log(lN(2, Yt)) / Math.LN10 * 2 + 5 | 0, Bt = kt = St = new Dt(VN), Dt.precision = gt;;) {
        if (kt = Lg(kt.times(tt), gt), Bt = Bt.times(++Lt), EN((Nt = St.plus(tg(kt, Bt, gt))).d).slice(0, gt) === EN(St.d).slice(0, gt)) {
          for (; Yt--;) St = Lg(St.times(St), gt);
          return Dt.precision = dt, null == rt ? (uN = !0, Lg(St, dt)) : St
        }
        St = Nt
      }
    }

    function Bg(tt) {
      for (var rt = 7 * tt.e, Bt = tt.d[0]; Bt >= 10; Bt /= 10) rt++;
      return rt
    }

    function kg(tt, rt, Bt) {
      if (rt > tt.LN10.sd()) throw uN = !0, Bt && (tt.precision = Bt), Error(JN + "LN10 precision limit exceeded");
      return Lg(new tt(tt.LN10), rt)
    }

    function Sg(tt) {
      for (var rt = ""; tt--;) rt += "0";
      return rt
    }

    function Ng(tt, rt) {
      var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt = 1,
        nt = tt,
        Ut = nt.d,
        Mt = nt.constructor,
        it = Mt.precision;
      if (nt.s < 1) throw Error(JN + (nt.s ? "NaN" : "-Infinity"));
      if (nt.eq(VN)) return new Mt(0);
      if (null == rt ? (uN = !1, Dt = it) : Dt = rt, nt.eq(10)) return null == rt && (uN = !0), kg(Mt, Dt);
      if (Dt += 10, Mt.precision = Dt, kt = (Bt = EN(Ut)).charAt(0), Nt = Bg(nt), !(Math.abs(Nt) < 15e14)) return Yt = kg(Mt, Dt + 2, it).times(Nt + ""), nt = Ng(new Mt(kt + "." + Bt.slice(1)), Dt - 10).plus(Yt), Mt.precision = it, null == rt ? (uN = !0, Lg(nt, it)) : nt;
      for (; kt < 7 && 1 != kt || 1 == kt && Bt.charAt(1) > 3;) kt = (Bt = EN((nt = nt.times(tt)).d)).charAt(0), xt++;
      for (Nt = Bg(nt), kt > 1 ? (nt = new Mt("0." + Bt), Nt++) : nt = new Mt(kt + "." + Bt.slice(1)), Lt = gt = nt = tg(nt.minus(VN), nt.plus(VN), Dt), dt = Lg(nt.times(nt), Dt), St = 3;;) {
        if (gt = Lg(gt.times(dt), Dt), EN((Yt = Lt.plus(tg(gt, new Mt(St), Dt))).d).slice(0, Dt) === EN(Lt.d).slice(0, Dt)) return Lt = Lt.times(2), 0 !== Nt && (Lt = Lt.plus(kg(Mt, Dt + 2, it).times(Nt + ""))), Lt = tg(Lt, new Mt(xt), Dt), Mt.precision = it, null == rt ? (uN = !0, Lg(Lt, it)) : Lt;
        Lt = Yt, St += 2
      }
    }

    function gg(tt, rt) {
      var Bt, kt, St;
      for ((Bt = rt.indexOf(".")) > -1 && (rt = rt.replace(".", "")), (kt = rt.search(/e/i)) > 0 ? (Bt < 0 && (Bt = kt), Bt += +rt.slice(kt + 1), rt = rt.substring(0, kt)) : Bt < 0 && (Bt = rt.length), kt = 0; 48 === rt.charCodeAt(kt);) ++kt;
      for (St = rt.length; 48 === rt.charCodeAt(St - 1);) --St;
      if (rt = rt.slice(kt, St)) {
        if (St -= kt, Bt = Bt - kt - 1, tt.e = zN(Bt / 7), tt.d = [], kt = (Bt + 1) % 7, Bt < 0 && (kt += 7), kt < St) {
          for (kt && tt.d.push(+rt.slice(0, kt)), St -= 7; kt < St;) tt.d.push(+rt.slice(kt, kt += 7));
          kt = 7 - (rt = rt.slice(kt)).length
        } else kt -= St;
        for (; kt--;) rt += "0";
        if (tt.d.push(+rt), uN && (tt.e > vN || tt.e < -vN)) throw Error(qN + Bt)
      } else tt.s = 0, tt.e = 0, tt.d = [0];
      return tt
    }

    function Lg(tt, rt, Bt) {
      var kt, St, Nt, gt, Lt, Yt, Dt, dt, xt = tt.d;
      for (gt = 1, Nt = xt[0]; Nt >= 10; Nt /= 10) gt++;
      if ((kt = rt - gt) < 0) kt += 7, St = rt, Dt = xt[dt = 0];
      else {
        if ((dt = Math.ceil((kt + 1) / 7)) >= (Nt = xt.length)) return tt;
        for (Dt = Nt = xt[dt], gt = 1; Nt >= 10; Nt /= 10) gt++;
        St = (kt %= 7) - 7 + gt
      }
      if (void 0 !== Bt && (Lt = Dt / (Nt = lN(10, gt - St - 1)) % 10 | 0, Yt = rt < 0 || void 0 !== xt[dt + 1] || Dt % Nt, Yt = Bt < 4 ? (Lt || Yt) && (0 == Bt || Bt == (tt.s < 0 ? 3 : 2)) : Lt > 5 || 5 == Lt && (4 == Bt || Yt || 6 == Bt && (kt > 0 ? St > 0 ? Dt / lN(10, gt - St) : 0 : xt[dt - 1]) % 10 & 1 || Bt == (tt.s < 0 ? 8 : 7))), rt < 1 || !xt[0]) return Yt ? (Nt = Bg(tt), xt.length = 1, rt = rt - Nt - 1, xt[0] = lN(10, (7 - rt % 7) % 7), tt.e = zN(-rt / 7) || 0) : (xt.length = 1, xt[0] = tt.e = tt.s = 0), tt;
      if (0 == kt ? (xt.length = dt, Nt = 1, dt--) : (xt.length = dt + 1, Nt = lN(10, 7 - kt), xt[dt] = St > 0 ? (Dt / lN(10, gt - St) % lN(10, St) | 0) * Nt : 0), Yt)
        for (;;) {
          if (0 == dt) {
            (xt[0] += Nt) == eN && (xt[0] = 1, ++tt.e);
            break
          }
          if (xt[dt] += Nt, xt[dt] != eN) break;
          xt[dt--] = 0, Nt = 1
        }
      for (kt = xt.length; 0 === xt[--kt];) xt.pop();
      if (uN && (tt.e > vN || tt.e < -vN)) throw Error(qN + Bg(tt));
      return tt
    }

    function Yg(tt, rt) {
      var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt = tt.constructor,
        Ut = nt.precision;
      if (!tt.s || !rt.s) return rt.s ? rt.s = -rt.s : rt = new nt(tt), uN ? Lg(rt, Ut) : rt;
      if (Yt = tt.d, xt = rt.d, kt = rt.e, Dt = tt.e, Yt = Yt.slice(), gt = Dt - kt) {
        for ((dt = gt < 0) ? (Bt = Yt, gt = -gt, Lt = xt.length) : (Bt = xt, kt = Dt, Lt = Yt.length), gt > (St = Math.max(Math.ceil(Ut / 7), Lt) + 2) && (gt = St, Bt.length = 1), Bt.reverse(), St = gt; St--;) Bt.push(0);
        Bt.reverse()
      } else {
        for ((dt = (St = Yt.length) < (Lt = xt.length)) && (Lt = St), St = 0; St < Lt; St++)
          if (Yt[St] != xt[St]) {
            dt = Yt[St] < xt[St];
            break
          } gt = 0
      }
      for (dt && (Bt = Yt, Yt = xt, xt = Bt, rt.s = -rt.s), Lt = Yt.length, St = xt.length - Lt; St > 0; --St) Yt[Lt++] = 0;
      for (St = xt.length; St > gt;) {
        if (Yt[--St] < xt[St]) {
          for (Nt = St; Nt && 0 === Yt[--Nt];) Yt[Nt] = eN - 1;
          --Yt[Nt], Yt[St] += eN
        }
        Yt[St] -= xt[St]
      }
      for (; 0 === Yt[--Lt];) Yt.pop();
      for (; 0 === Yt[0]; Yt.shift()) --kt;
      return Yt[0] ? (rt.d = Yt, rt.e = kt, uN ? Lg(rt, Ut) : rt) : new nt(0)
    }

    function Dg(tt, rt, Bt) {
      var kt, St = Bg(tt),
        Nt = EN(tt.d),
        gt = Nt.length;
      return rt ? (Bt && (kt = Bt - gt) > 0 ? Nt = Nt.charAt(0) + "." + Nt.slice(1) + Sg(kt) : gt > 1 && (Nt = Nt.charAt(0) + "." + Nt.slice(1)), Nt = Nt + (St < 0 ? "e" : "e+") + St) : St < 0 ? (Nt = "0." + Sg(-St - 1) + Nt, Bt && (kt = Bt - gt) > 0 && (Nt += Sg(kt))) : St >= gt ? (Nt += Sg(St + 1 - gt), Bt && (kt = Bt - St - 1) > 0 && (Nt = Nt + "." + Sg(kt))) : ((kt = St + 1) < gt && (Nt = Nt.slice(0, kt) + "." + Nt.slice(kt)), Bt && (kt = Bt - gt) > 0 && (St + 1 === gt && (Nt += "."), Nt += Sg(kt))), tt.s < 0 ? "-" + Nt : Nt
    }

    function dg(tt, rt) {
      if (tt.length > rt) return tt.length = rt, !0
    }

    function xg(tt) {
      if (!tt || "object" !== typeof tt) throw Error(JN + "Object expected");
      var rt, Bt, kt, St = ["precision", 1, TN, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (rt = 0; rt < St.length; rt += 3)
        if (void 0 !== (kt = tt[Bt = St[rt]])) {
          if (!(zN(kt) === kt && kt >= St[rt + 1] && kt <= St[rt + 2])) throw Error(AN + Bt + ": " + kt);
          this[Bt] = kt
        } if (void 0 !== (kt = tt[Bt = "LN10"])) {
        if (kt != Math.LN10) throw Error(AN + Bt + ": " + kt);
        this[Bt] = new this(kt)
      }
      return this
    }
    var ng = function tt(rt) {
      var Bt, kt, St;

      function Nt(tt) {
        var rt = this;
        if (!(rt instanceof Nt)) return new Nt(tt);
        if (rt.constructor = Nt, tt instanceof Nt) return rt.s = tt.s, rt.e = tt.e, void(rt.d = (tt = tt.d) ? tt.slice() : tt);
        if ("number" === typeof tt) {
          if (0 * tt !== 0) throw Error(AN + tt);
          if (tt > 0) rt.s = 1;
          else {
            if (!(tt < 0)) return rt.s = 0, rt.e = 0, void(rt.d = [0]);
            tt = -tt, rt.s = -1
          }
          return tt === ~~tt && tt < 1e7 ? (rt.e = 0, void(rt.d = [tt])) : gg(rt, tt.toString())
        }
        if ("string" !== typeof tt) throw Error(AN + tt);
        if (45 === tt.charCodeAt(0) ? (tt = tt.slice(1), rt.s = -1) : rt.s = 1, !oN.test(tt)) throw Error(AN + tt);
        gg(rt, tt)
      }
      if (Nt.prototype = IN, Nt.ROUND_UP = 0, Nt.ROUND_DOWN = 1, Nt.ROUND_CEIL = 2, Nt.ROUND_FLOOR = 3, Nt.ROUND_HALF_UP = 4, Nt.ROUND_HALF_DOWN = 5, Nt.ROUND_HALF_EVEN = 6, Nt.ROUND_HALF_CEIL = 7, Nt.ROUND_HALF_FLOOR = 8, Nt.clone = tt, Nt.config = Nt.set = xg, void 0 === rt && (rt = {}), rt)
        for (St = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Bt = 0; Bt < St.length;) rt.hasOwnProperty(kt = St[Bt++]) || (rt[kt] = this[kt]);
      return Nt.config(rt), Nt
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    VN = new ng(1);
    var Ug, Mg = ng;
    ! function(tt) {
      tt.AED = "aed", tt.AFN = "afn", tt.ALL = "all", tt.AMD = "amd", tt.ANG = "ang", tt.AOA = "aoa", tt.ARS = "ars", tt.AUD = "aud", tt.AWG = "awg", tt.AZN = "azn", tt.BAM = "bam", tt.BBD = "bbd", tt.BDT = "bdt", tt.BGN = "bgn", tt.BHD = "bhd", tt.BIF = "bif", tt.BMD = "bmd", tt.BND = "bnd", tt.BOB = "bob", tt.BOV = "bov", tt.BRL = "brl", tt.BSD = "bsd", tt.BTN = "btn", tt.BWP = "bwp", tt.BYN = "byn", tt.BYR = "byr", tt.BZD = "bzd", tt.CAD = "cad", tt.CDF = "cdf", tt.CHE = "che", tt.CHF = "chf", tt.CHW = "chw", tt.CLF = "clf", tt.CLP = "clp", tt.CNY = "cny", tt.COP = "cop", tt.COU = "cou", tt.CRC = "crc", tt.CUC = "cuc", tt.CUP = "cup", tt.CVE = "cve", tt.CZK = "czk", tt.DJF = "djf", tt.DKK = "dkk", tt.DOP = "dop", tt.DZD = "dzd", tt.EGP = "egp", tt.ERN = "ern", tt.ETB = "etb", tt.EUR = "eur", tt.FJD = "fjd", tt.FKP = "fkp", tt.GBP = "gbp", tt.GEL = "gel", tt.GHS = "ghs", tt.GIP = "gip", tt.GMD = "gmd", tt.GNF = "gnf", tt.GTQ = "gtq", tt.GYD = "gyd", tt.HKD = "hkd", tt.HNL = "hnl", tt.HRK = "hrk", tt.HTG = "htg", tt.HUF = "huf", tt.IDR = "idr", tt.ILS = "ils", tt.INR = "inr", tt.IQD = "iqd", tt.IRR = "irr", tt.ISK = "isk", tt.JMD = "jmd", tt.JOD = "jod", tt.JPY = "jpy", tt.KES = "kes", tt.KGS = "kgs", tt.KHR = "khr", tt.KMF = "kmf", tt.KPW = "kpw", tt.KRW = "krw", tt.KWD = "kwd", tt.KYD = "kyd", tt.KZT = "kzt", tt.LAK = "lak", tt.LBP = "lbp", tt.LKR = "lkr", tt.LRD = "lrd", tt.LSL = "lsl", tt.LTL = "ltl", tt.LVL = "lvl", tt.LYD = "lyd", tt.MAD = "mad", tt.MDL = "mdl", tt.MGA = "mga", tt.MKD = "mkd", tt.MMK = "mmk", tt.MNT = "mnt", tt.MOP = "mop", tt.MRO = "mro", tt.MUR = "mur", tt.MVR = "mvr", tt.MWK = "mwk", tt.MXN = "mxn", tt.MXV = "mxv", tt.MYR = "myr", tt.MZN = "mzn", tt.NAD = "nad", tt.NGN = "ngn", tt.NIO = "nio", tt.NOK = "nok", tt.NPR = "npr", tt.NZD = "nzd", tt.OMR = "omr", tt.PAB = "pab", tt.PEN = "pen", tt.PGK = "pgk", tt.PHP = "php", tt.PKR = "pkr", tt.PLN = "pln", tt.PYG = "pyg", tt.QAR = "qar", tt.RON = "ron", tt.RSD = "rsd", tt.RUB = "rub", tt.RWF = "rwf", tt.SAR = "sar", tt.SBD = "sbd", tt.SCR = "scr", tt.SDG = "sdg", tt.SEK = "sek", tt.SGD = "sgd", tt.SHP = "shp", tt.SLL = "sll", tt.SOS = "sos", tt.SRD = "srd", tt.SSP = "ssp", tt.STD = "std", tt.SVC = "svc", tt.SYP = "syp", tt.SZL = "szl", tt.THB = "thb", tt.TJS = "tjs", tt.TMT = "tmt", tt.TND = "tnd", tt.TOP = "top", tt.TRY = "try", tt.TTD = "ttd", tt.TWD = "twd", tt.TZS = "tzs", tt.UAH = "uah", tt.UGX = "ugx", tt.USD = "usd", tt.USN = "usn", tt.USS = "uss", tt.UYI = "uyi", tt.UYU = "uyu", tt.UZS = "uzs", tt.VEF = "vef", tt.VND = "vnd", tt.VUV = "vuv", tt.WST = "wst", tt.XAF = "xaf", tt.XAG = "xag", tt.XAU = "xau", tt.XBA = "xba", tt.XBB = "xbb", tt.XBC = "xbc", tt.XBD = "xbd", tt.XCD = "xcd", tt.XDR = "xdr", tt.XFU = "xfu", tt.XOF = "xof", tt.XPD = "xpd", tt.XPF = "xpf", tt.XPT = "xpt", tt.XSU = "xsu", tt.XTS = "xts", tt.XUA = "xua", tt.YER = "yer", tt.ZAR = "zar", tt.ZMW = "zmw", tt.ZWL = "zwl"
    }(Ug || (Ug = {}));
    const ig = {
      [Ug.AED]: 2,
      [Ug.AFN]: 2,
      [Ug.ALL]: 2,
      [Ug.AMD]: 2,
      [Ug.ANG]: 2,
      [Ug.AOA]: 2,
      [Ug.ARS]: 2,
      [Ug.AUD]: 2,
      [Ug.AWG]: 2,
      [Ug.AZN]: 2,
      [Ug.BAM]: 2,
      [Ug.BBD]: 2,
      [Ug.BDT]: 2,
      [Ug.BGN]: 2,
      [Ug.BHD]: 3,
      [Ug.BIF]: 0,
      [Ug.BMD]: 2,
      [Ug.BND]: 2,
      [Ug.BOB]: 2,
      [Ug.BOV]: 2,
      [Ug.BRL]: 2,
      [Ug.BSD]: 2,
      [Ug.BTN]: 2,
      [Ug.BWP]: 2,
      [Ug.BYR]: 0,
      [Ug.BYN]: 2,
      [Ug.BZD]: 2,
      [Ug.CAD]: 2,
      [Ug.CDF]: 2,
      [Ug.CHE]: 2,
      [Ug.CHF]: 2,
      [Ug.CHW]: 2,
      [Ug.CLF]: 0,
      [Ug.CLP]: 0,
      [Ug.CNY]: 2,
      [Ug.COP]: 2,
      [Ug.COU]: 2,
      [Ug.CRC]: 2,
      [Ug.CUC]: 2,
      [Ug.CUP]: 2,
      [Ug.CVE]: 2,
      [Ug.CZK]: 2,
      [Ug.DJF]: 0,
      [Ug.DKK]: 2,
      [Ug.DOP]: 2,
      [Ug.DZD]: 2,
      [Ug.EGP]: 2,
      [Ug.ERN]: 2,
      [Ug.ETB]: 2,
      [Ug.EUR]: 2,
      [Ug.FJD]: 2,
      [Ug.FKP]: 2,
      [Ug.GBP]: 2,
      [Ug.GEL]: 2,
      [Ug.GHS]: 2,
      [Ug.GIP]: 2,
      [Ug.GMD]: 2,
      [Ug.GNF]: 0,
      [Ug.GTQ]: 2,
      [Ug.GYD]: 2,
      [Ug.HKD]: 2,
      [Ug.HNL]: 2,
      [Ug.HRK]: 2,
      [Ug.HTG]: 2,
      [Ug.HUF]: 2,
      [Ug.IDR]: 2,
      [Ug.ILS]: 2,
      [Ug.INR]: 2,
      [Ug.IQD]: 3,
      [Ug.IRR]: 2,
      [Ug.ISK]: 0,
      [Ug.JMD]: 2,
      [Ug.JOD]: 3,
      [Ug.JPY]: 0,
      [Ug.KES]: 2,
      [Ug.KGS]: 2,
      [Ug.KHR]: 2,
      [Ug.KMF]: 0,
      [Ug.KPW]: 2,
      [Ug.KRW]: 0,
      [Ug.KWD]: 3,
      [Ug.KYD]: 2,
      [Ug.KZT]: 2,
      [Ug.LAK]: 2,
      [Ug.LBP]: 2,
      [Ug.LKR]: 2,
      [Ug.LRD]: 2,
      [Ug.LSL]: 2,
      [Ug.LTL]: 2,
      [Ug.LVL]: 2,
      [Ug.LYD]: 3,
      [Ug.MAD]: 2,
      [Ug.MDL]: 2,
      [Ug.MGA]: 2,
      [Ug.MKD]: 2,
      [Ug.MMK]: 2,
      [Ug.MNT]: 2,
      [Ug.MOP]: 2,
      [Ug.MRO]: 2,
      [Ug.MUR]: 2,
      [Ug.MVR]: 2,
      [Ug.MWK]: 2,
      [Ug.MXN]: 2,
      [Ug.MXV]: 2,
      [Ug.MYR]: 2,
      [Ug.MZN]: 2,
      [Ug.NAD]: 2,
      [Ug.NGN]: 2,
      [Ug.NIO]: 2,
      [Ug.NOK]: 2,
      [Ug.NPR]: 2,
      [Ug.NZD]: 2,
      [Ug.OMR]: 3,
      [Ug.PAB]: 2,
      [Ug.PEN]: 2,
      [Ug.PGK]: 2,
      [Ug.PHP]: 2,
      [Ug.PKR]: 2,
      [Ug.PLN]: 2,
      [Ug.PYG]: 0,
      [Ug.QAR]: 2,
      [Ug.RON]: 2,
      [Ug.RSD]: 2,
      [Ug.RUB]: 2,
      [Ug.RWF]: 0,
      [Ug.SAR]: 2,
      [Ug.SBD]: 2,
      [Ug.SCR]: 2,
      [Ug.SDG]: 2,
      [Ug.SEK]: 2,
      [Ug.SGD]: 2,
      [Ug.SHP]: 2,
      [Ug.SLL]: 2,
      [Ug.SOS]: 2,
      [Ug.SRD]: 2,
      [Ug.SSP]: 2,
      [Ug.STD]: 2,
      [Ug.SVC]: 2,
      [Ug.SYP]: 2,
      [Ug.SZL]: 2,
      [Ug.THB]: 2,
      [Ug.TJS]: 2,
      [Ug.TMT]: 2,
      [Ug.TND]: 3,
      [Ug.TOP]: 2,
      [Ug.TRY]: 2,
      [Ug.TTD]: 2,
      [Ug.TWD]: 2,
      [Ug.TZS]: 2,
      [Ug.UAH]: 2,
      [Ug.UGX]: 0,
      [Ug.USD]: 2,
      [Ug.USN]: 2,
      [Ug.USS]: 2,
      [Ug.UYI]: 0,
      [Ug.UYU]: 2,
      [Ug.UZS]: 2,
      [Ug.VEF]: 2,
      [Ug.VND]: 0,
      [Ug.VUV]: 0,
      [Ug.WST]: 2,
      [Ug.XAF]: 0,
      [Ug.XAG]: 0,
      [Ug.XAU]: 0,
      [Ug.XBA]: 0,
      [Ug.XBB]: 0,
      [Ug.XBC]: 0,
      [Ug.XBD]: 0,
      [Ug.XCD]: 2,
      [Ug.XDR]: 0,
      [Ug.XFU]: 0,
      [Ug.XOF]: 0,
      [Ug.XPD]: 0,
      [Ug.XPF]: 0,
      [Ug.XPT]: 0,
      [Ug.XSU]: 0,
      [Ug.XTS]: 0,
      [Ug.XUA]: 0,
      [Ug.YER]: 2,
      [Ug.ZAR]: 2,
      [Ug.ZMW]: 2,
      [Ug.ZWL]: 2
    };
    var Wg, fg = {
        formatPrice: function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Bt,
            currency: kt
          } = tt;
          return Intl.NumberFormat(rt, {
            style: "currency",
            currency: kt
          }).format(function(tt, rt) {
            const Bt = ig[rt];
            if (null == Bt) return console.warn(`Unexpected currency ${rt}`), tt;
            return new Mg(tt).dividedBy(10 ** Bt).toNumber()
          }(Bt, kt))
        }
      },
      Kg = {
        exports: {}
      };
    Wg || (Wg = 1, function(tt, rt) {
      var Bt = "__lodash_hash_undefined__",
        kt = 9007199254740991,
        Nt = "[object Arguments]",
        gt = "[object Array]",
        Lt = "[object Boolean]",
        Yt = "[object Date]",
        Dt = "[object Error]",
        dt = "[object Function]",
        xt = "[object Map]",
        nt = "[object Number]",
        Ut = "[object Object]",
        Mt = "[object Promise]",
        it = "[object RegExp]",
        Wt = "[object Set]",
        ft = "[object String]",
        Kt = "[object Symbol]",
        Zt = "[object WeakMap]",
        Xt = "[object ArrayBuffer]",
        Qt = "[object DataView]",
        wt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        ht = /^\w*$/,
        Ot = /^\./,
        jt = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Pt = /\\(\\)?/g,
        ct = /^\[object .+?Constructor\]$/,
        bt = /^(?:0|[1-9]\d*)$/,
        mt = {};
      mt["[object Float32Array]"] = mt["[object Float64Array]"] = mt["[object Int8Array]"] = mt["[object Int16Array]"] = mt["[object Int32Array]"] = mt["[object Uint8Array]"] = mt["[object Uint8ClampedArray]"] = mt["[object Uint16Array]"] = mt["[object Uint32Array]"] = !0, mt[Nt] = mt[gt] = mt[Xt] = mt[Lt] = mt[Qt] = mt[Yt] = mt[Dt] = mt[dt] = mt[xt] = mt[nt] = mt[Ut] = mt[it] = mt[Wt] = mt[ft] = mt[Zt] = !1;
      var yt = "object" == typeof St && St && St.Object === Object && St,
        Ft = "object" == typeof self && self && self.Object === Object && self,
        pt = yt || Ft || Function("return this")(),
        st = rt && !rt.nodeType && rt,
        Ct = st && tt && !tt.nodeType && tt,
        Vt = Ct && Ct.exports === st && yt.process,
        Tt = function() {
          try {
            return Vt && Vt.binding("util")
          } catch (tt) {}
        }(),
        ut = Tt && Tt.isTypedArray;

      function Jt(tt, rt) {
        for (var Bt = -1, kt = tt ? tt.length : 0; ++Bt < kt && !1 !== rt(tt[Bt], Bt, tt););
        return tt
      }

      function At(tt, rt) {
        for (var Bt = -1, kt = tt ? tt.length : 0; ++Bt < kt;)
          if (rt(tt[Bt], Bt, tt)) return !0;
        return !1
      }

      function qt(tt) {
        var rt = !1;
        if (null != tt && "function" != typeof tt.toString) try {
          rt = !!(tt + "")
        } catch (Bt) {}
        return rt
      }

      function zt(tt) {
        var rt = -1,
          Bt = Array(tt.size);
        return tt.forEach((function(tt, kt) {
          Bt[++rt] = [kt, tt]
        })), Bt
      }

      function lt(tt, rt) {
        return function(Bt) {
          return tt(rt(Bt))
        }
      }

      function ot(tt) {
        var rt = -1,
          Bt = Array(tt.size);
        return tt.forEach((function(tt) {
          Bt[++rt] = tt
        })), Bt
      }
      var et = Array.prototype,
        Ht = Function.prototype,
        vt = Object.prototype,
        It = pt["__core-js_shared__"],
        Gt = function() {
          var tt = /[^.]+$/.exec(It && It.keys && It.keys.IE_PROTO || "");
          return tt ? "Symbol(src)_1." + tt : ""
        }(),
        Rt = Ht.toString,
        Et = vt.hasOwnProperty,
        tr = vt.toString,
        rr = RegExp("^" + Rt.call(Et).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        Br = pt.Symbol,
        kr = pt.Uint8Array,
        Sr = lt(Object.getPrototypeOf, Object),
        Nr = Object.create,
        gr = vt.propertyIsEnumerable,
        Lr = et.splice,
        Yr = lt(Object.keys, Object),
        Dr = qr(pt, "DataView"),
        dr = qr(pt, "Map"),
        xr = qr(pt, "Promise"),
        nr = qr(pt, "Set"),
        Ur = qr(pt, "WeakMap"),
        Mr = qr(Object, "create"),
        ir = Gr(Dr),
        Wr = Gr(dr),
        fr = Gr(xr),
        Kr = Gr(nr),
        Zr = Gr(Ur),
        Xr = Br ? Br.prototype : void 0,
        Qr = Xr ? Xr.valueOf : void 0,
        wr = Xr ? Xr.toString : void 0;

      function hr(tt) {
        var rt = -1,
          Bt = tt ? tt.length : 0;
        for (this.clear(); ++rt < Bt;) {
          var kt = tt[rt];
          this.set(kt[0], kt[1])
        }
      }

      function Or(tt) {
        var rt = -1,
          Bt = tt ? tt.length : 0;
        for (this.clear(); ++rt < Bt;) {
          var kt = tt[rt];
          this.set(kt[0], kt[1])
        }
      }

      function jr(tt) {
        var rt = -1,
          Bt = tt ? tt.length : 0;
        for (this.clear(); ++rt < Bt;) {
          var kt = tt[rt];
          this.set(kt[0], kt[1])
        }
      }

      function Pr(tt) {
        var rt = -1,
          Bt = tt ? tt.length : 0;
        for (this.__data__ = new jr; ++rt < Bt;) this.add(tt[rt])
      }

      function cr(tt) {
        this.__data__ = new Or(tt)
      }

      function br(tt, rt) {
        var Bt = rB(tt) || tB(tt) ? function(tt, rt) {
            for (var Bt = -1, kt = Array(tt); ++Bt < tt;) kt[Bt] = rt(Bt);
            return kt
          }(tt.length, String) : [],
          kt = Bt.length,
          St = !!kt;
        for (var Nt in tt) !Et.call(tt, Nt) || St && ("length" == Nt || lr(Nt, kt)) || Bt.push(Nt);
        return Bt
      }

      function mr(tt, rt) {
        for (var Bt = tt.length; Bt--;)
          if (Er(tt[Bt][0], rt)) return Bt;
        return -1
      }
      hr.prototype.clear = function() {
        this.__data__ = Mr ? Mr(null) : {}
      }, hr.prototype.delete = function(tt) {
        return this.has(tt) && delete this.__data__[tt]
      }, hr.prototype.get = function(tt) {
        var rt = this.__data__;
        if (Mr) {
          var kt = rt[tt];
          return kt === Bt ? void 0 : kt
        }
        return Et.call(rt, tt) ? rt[tt] : void 0
      }, hr.prototype.has = function(tt) {
        var rt = this.__data__;
        return Mr ? void 0 !== rt[tt] : Et.call(rt, tt)
      }, hr.prototype.set = function(tt, rt) {
        return this.__data__[tt] = Mr && void 0 === rt ? Bt : rt, this
      }, Or.prototype.clear = function() {
        this.__data__ = []
      }, Or.prototype.delete = function(tt) {
        var rt = this.__data__,
          Bt = mr(rt, tt);
        return !(Bt < 0) && (Bt == rt.length - 1 ? rt.pop() : Lr.call(rt, Bt, 1), !0)
      }, Or.prototype.get = function(tt) {
        var rt = this.__data__,
          Bt = mr(rt, tt);
        return Bt < 0 ? void 0 : rt[Bt][1]
      }, Or.prototype.has = function(tt) {
        return mr(this.__data__, tt) > -1
      }, Or.prototype.set = function(tt, rt) {
        var Bt = this.__data__,
          kt = mr(Bt, tt);
        return kt < 0 ? Bt.push([tt, rt]) : Bt[kt][1] = rt, this
      }, jr.prototype.clear = function() {
        this.__data__ = {
          hash: new hr,
          map: new(dr || Or),
          string: new hr
        }
      }, jr.prototype.delete = function(tt) {
        return Ar(this, tt).delete(tt)
      }, jr.prototype.get = function(tt) {
        return Ar(this, tt).get(tt)
      }, jr.prototype.has = function(tt) {
        return Ar(this, tt).has(tt)
      }, jr.prototype.set = function(tt, rt) {
        return Ar(this, tt).set(tt, rt), this
      }, Pr.prototype.add = Pr.prototype.push = function(tt) {
        return this.__data__.set(tt, Bt), this
      }, Pr.prototype.has = function(tt) {
        return this.__data__.has(tt)
      }, cr.prototype.clear = function() {
        this.__data__ = new Or
      }, cr.prototype.delete = function(tt) {
        return this.__data__.delete(tt)
      }, cr.prototype.get = function(tt) {
        return this.__data__.get(tt)
      }, cr.prototype.has = function(tt) {
        return this.__data__.has(tt)
      }, cr.prototype.set = function(tt, rt) {
        var Bt = this.__data__;
        if (Bt instanceof Or) {
          var kt = Bt.__data__;
          if (!dr || kt.length < 199) return kt.push([tt, rt]), this;
          Bt = this.__data__ = new jr(kt)
        }
        return Bt.set(tt, rt), this
      };
      var yr = function(tt, rt, Bt) {
        for (var kt = -1, St = Object(tt), Nt = Bt(tt), gt = Nt.length; gt--;) {
          var Lt = Nt[++kt];
          if (!1 === rt(St[Lt], Lt, St)) break
        }
        return tt
      };

      function Fr(tt, rt) {
        return tt && yr(tt, rt, dB)
      }

      function pr(tt, rt) {
        for (var Bt = 0, kt = (rt = or(rt, tt) ? [rt] : ur(rt)).length; null != tt && Bt < kt;) tt = tt[Ir(rt[Bt++])];
        return Bt && Bt == kt ? tt : void 0
      }

      function ar(tt, rt) {
        return null != tt && rt in Object(tt)
      }

      function sr(tt, rt, Bt, kt, St) {
        return tt === rt || (null == tt || null == rt || !NB(tt) && !gB(rt) ? tt !== tt && rt !== rt : function(tt, rt, Bt, kt, St, dt) {
          var Mt = rB(tt),
            Zt = rB(rt),
            wt = gt,
            ht = gt;
          Mt || (wt = (wt = zr(tt)) == Nt ? Ut : wt), Zt || (ht = (ht = zr(rt)) == Nt ? Ut : ht);
          var Ot = wt == Ut && !qt(tt),
            jt = ht == Ut && !qt(rt),
            Pt = wt == ht;
          if (Pt && !Ot) return dt || (dt = new cr), Mt || DB(tt) ? Jr(tt, rt, Bt, kt, St, dt) : function(tt, rt, Bt, kt, St, Nt, gt) {
            switch (Bt) {
              case Qt:
                if (tt.byteLength != rt.byteLength || tt.byteOffset != rt.byteOffset) return !1;
                tt = tt.buffer, rt = rt.buffer;
              case Xt:
                return !(tt.byteLength != rt.byteLength || !kt(new kr(tt), new kr(rt)));
              case Lt:
              case Yt:
              case nt:
                return Er(+tt, +rt);
              case Dt:
                return tt.name == rt.name && tt.message == rt.message;
              case it:
              case ft:
                return tt == rt + "";
              case xt:
                var dt = zt;
              case Wt:
                var Ut = 2 & Nt;
                if (dt || (dt = ot), tt.size != rt.size && !Ut) return !1;
                var Mt = gt.get(tt);
                if (Mt) return Mt == rt;
                Nt |= 1, gt.set(tt, rt);
                var Zt = Jr(dt(tt), dt(rt), kt, St, Nt, gt);
                return gt.delete(tt), Zt;
              case Kt:
                if (Qr) return Qr.call(tt) == Qr.call(rt)
            }
            return !1
          }(tt, rt, wt, Bt, kt, St, dt);
          if (!(2 & St)) {
            var ct = Ot && Et.call(tt, "__wrapped__"),
              bt = jt && Et.call(rt, "__wrapped__");
            if (ct || bt) {
              var mt = ct ? tt.value() : tt,
                yt = bt ? rt.value() : rt;
              return dt || (dt = new cr), Bt(mt, yt, kt, St, dt)
            }
          }
          return !!Pt && (dt || (dt = new cr), function(tt, rt, Bt, kt, St, Nt) {
            var gt = 2 & St,
              Lt = dB(tt),
              Yt = Lt.length,
              Dt = dB(rt),
              dt = Dt.length;
            if (Yt != dt && !gt) return !1;
            for (var xt = Yt; xt--;) {
              var nt = Lt[xt];
              if (!(gt ? nt in rt : Et.call(rt, nt))) return !1
            }
            var Ut = Nt.get(tt);
            if (Ut && Nt.get(rt)) return Ut == rt;
            var Mt = !0;
            Nt.set(tt, rt), Nt.set(rt, tt);
            for (var it = gt; ++xt < Yt;) {
              var Wt = tt[nt = Lt[xt]],
                ft = rt[nt];
              if (kt) var Kt = gt ? kt(ft, Wt, nt, rt, tt, Nt) : kt(Wt, ft, nt, tt, rt, Nt);
              if (!(void 0 === Kt ? Wt === ft || Bt(Wt, ft, kt, St, Nt) : Kt)) {
                Mt = !1;
                break
              }
              it || (it = "constructor" == nt)
            }
            if (Mt && !it) {
              var Zt = tt.constructor,
                Xt = rt.constructor;
              Zt == Xt || !("constructor" in tt) || !("constructor" in rt) || "function" == typeof Zt && Zt instanceof Zt && "function" == typeof Xt && Xt instanceof Xt || (Mt = !1)
            }
            return Nt.delete(tt), Nt.delete(rt), Mt
          }(tt, rt, Bt, kt, St, dt))
        }(tt, rt, sr, Bt, kt, St))
      }

      function Cr(tt) {
        return !(!NB(tt) || (rt = tt, Gt && Gt in rt)) && (kB(tt) || qt(tt) ? rr : ct).test(Gr(tt));
        var rt
      }

      function Vr(tt) {
        return "function" == typeof tt ? tt : null == tt ? xB : "object" == typeof tt ? rB(tt) ? (rt = tt[0], Bt = tt[1], or(rt) && er(Bt) ? Hr(Ir(rt), Bt) : function(tt) {
          var kt = function(tt, rt, Bt) {
            var kt = null == tt ? void 0 : pr(tt, rt);
            return void 0 === kt ? Bt : kt
          }(tt, rt);
          return void 0 === kt && kt === Bt ? function(tt, rt) {
            return null != tt && function(tt, rt, Bt) {
              rt = or(rt, tt) ? [rt] : ur(rt);
              for (var kt, St = -1, Nt = rt.length; ++St < Nt;) {
                var gt = Ir(rt[St]);
                if (!(kt = null != tt && Bt(tt, gt))) break;
                tt = tt[gt]
              }
              return kt || !!(Nt = tt ? tt.length : 0) && SB(Nt) && lr(gt, Nt) && (rB(tt) || tB(tt))
            }(tt, rt, ar)
          }(tt, rt) : sr(Bt, kt, void 0, 3)
        }) : function(tt) {
          var rt = function(tt) {
            for (var rt = dB(tt), Bt = rt.length; Bt--;) {
              var kt = rt[Bt],
                St = tt[kt];
              rt[Bt] = [kt, St, er(St)]
            }
            return rt
          }(tt);
          return 1 == rt.length && rt[0][2] ? Hr(rt[0][0], rt[0][1]) : function(Bt) {
            return Bt === tt || function(tt, rt, Bt, kt) {
              var St = Bt.length,
                Nt = St;
              if (null == tt) return !Nt;
              for (tt = Object(tt); St--;) {
                var gt = Bt[St];
                if (gt[2] ? gt[1] !== tt[gt[0]] : !(gt[0] in tt)) return !1
              }
              for (; ++St < Nt;) {
                var Lt = (gt = Bt[St])[0],
                  Yt = tt[Lt],
                  Dt = gt[1];
                if (gt[2]) {
                  if (void 0 === Yt && !(Lt in tt)) return !1
                } else if (!sr(Dt, Yt, kt, 3, new cr)) return !1
              }
              return !0
            }(Bt, 0, rt)
          }
        }(tt) : function(tt) {
          return or(tt) ? (rt = Ir(tt), function(tt) {
            return null == tt ? void 0 : tt[rt]
          }) : function(tt) {
            return function(rt) {
              return pr(rt, tt)
            }
          }(tt);
          var rt
        }(tt);
        var rt, Bt
      }

      function Tr(tt) {
        if (! function(tt) {
            var rt = tt && tt.constructor,
              Bt = "function" == typeof rt && rt.prototype || vt;
            return tt === Bt
          }(tt)) return Yr(tt);
        var rt = [];
        for (var Bt in Object(tt)) Et.call(tt, Bt) && "constructor" != Bt && rt.push(Bt);
        return rt
      }

      function ur(tt) {
        return rB(tt) ? tt : vr(tt)
      }

      function Jr(tt, rt, Bt, kt, St, Nt) {
        var gt = 2 & St,
          Lt = tt.length,
          Yt = rt.length;
        if (Lt != Yt && !(gt && Yt > Lt)) return !1;
        var Dt = Nt.get(tt);
        if (Dt && Nt.get(rt)) return Dt == rt;
        var dt = -1,
          xt = !0,
          nt = 1 & St ? new Pr : void 0;
        for (Nt.set(tt, rt), Nt.set(rt, tt); ++dt < Lt;) {
          var Ut = tt[dt],
            Mt = rt[dt];
          if (kt) var it = gt ? kt(Mt, Ut, dt, rt, tt, Nt) : kt(Ut, Mt, dt, tt, rt, Nt);
          if (void 0 !== it) {
            if (it) continue;
            xt = !1;
            break
          }
          if (nt) {
            if (!At(rt, (function(tt, rt) {
                if (!nt.has(rt) && (Ut === tt || Bt(Ut, tt, kt, St, Nt))) return nt.add(rt)
              }))) {
              xt = !1;
              break
            }
          } else if (Ut !== Mt && !Bt(Ut, Mt, kt, St, Nt)) {
            xt = !1;
            break
          }
        }
        return Nt.delete(tt), Nt.delete(rt), xt
      }

      function Ar(tt, rt) {
        var Bt = tt.__data__;
        return function(tt) {
          var rt = typeof tt;
          return "string" == rt || "number" == rt || "symbol" == rt || "boolean" == rt ? "__proto__" !== tt : null === tt
        }(rt) ? Bt["string" == typeof rt ? "string" : "hash"] : Bt.map
      }

      function qr(tt, rt) {
        var Bt = function(tt, rt) {
          return null == tt ? void 0 : tt[rt]
        }(tt, rt);
        return Cr(Bt) ? Bt : void 0
      }
      var zr = function(tt) {
        return tr.call(tt)
      };

      function lr(tt, rt) {
        return !!(rt = null == rt ? kt : rt) && ("number" == typeof tt || bt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < rt
      }

      function or(tt, rt) {
        if (rB(tt)) return !1;
        var Bt = typeof tt;
        return !("number" != Bt && "symbol" != Bt && "boolean" != Bt && null != tt && !LB(tt)) || ht.test(tt) || !wt.test(tt) || null != rt && tt in Object(rt)
      }

      function er(tt) {
        return tt === tt && !NB(tt)
      }

      function Hr(tt, rt) {
        return function(Bt) {
          return null != Bt && Bt[tt] === rt && (void 0 !== rt || tt in Object(Bt))
        }
      }(Dr && zr(new Dr(new ArrayBuffer(1))) != Qt || dr && zr(new dr) != xt || xr && zr(xr.resolve()) != Mt || nr && zr(new nr) != Wt || Ur && zr(new Ur) != Zt) && (zr = function(tt) {
        var rt = tr.call(tt),
          Bt = rt == Ut ? tt.constructor : void 0,
          kt = Bt ? Gr(Bt) : void 0;
        if (kt) switch (kt) {
          case ir:
            return Qt;
          case Wr:
            return xt;
          case fr:
            return Mt;
          case Kr:
            return Wt;
          case Zr:
            return Zt
        }
        return rt
      });
      var vr = Rr((function(tt) {
        var rt;
        tt = null == (rt = tt) ? "" : function(tt) {
          if ("string" == typeof tt) return tt;
          if (LB(tt)) return wr ? wr.call(tt) : "";
          var rt = tt + "";
          return "0" == rt && 1 / tt == -1 / 0 ? "-0" : rt
        }(rt);
        var Bt = [];
        return Ot.test(tt) && Bt.push(""), tt.replace(jt, (function(tt, rt, kt, St) {
          Bt.push(kt ? St.replace(Pt, "$1") : rt || tt)
        })), Bt
      }));

      function Ir(tt) {
        if ("string" == typeof tt || LB(tt)) return tt;
        var rt = tt + "";
        return "0" == rt && 1 / tt == -1 / 0 ? "-0" : rt
      }

      function Gr(tt) {
        if (null != tt) {
          try {
            return Rt.call(tt)
          } catch (rt) {}
          try {
            return tt + ""
          } catch (rt) {}
        }
        return ""
      }

      function Rr(tt, rt) {
        if ("function" != typeof tt || rt && "function" != typeof rt) throw new TypeError("Expected a function");
        var Bt = function() {
          var kt = arguments,
            St = rt ? rt.apply(this, kt) : kt[0],
            Nt = Bt.cache;
          if (Nt.has(St)) return Nt.get(St);
          var gt = tt.apply(this, kt);
          return Bt.cache = Nt.set(St, gt), gt
        };
        return Bt.cache = new(Rr.Cache || jr), Bt
      }

      function Er(tt, rt) {
        return tt === rt || tt !== tt && rt !== rt
      }

      function tB(tt) {
        return function(tt) {
          return gB(tt) && BB(tt)
        }(tt) && Et.call(tt, "callee") && (!gr.call(tt, "callee") || tr.call(tt) == Nt)
      }
      Rr.Cache = jr;
      var rB = Array.isArray;

      function BB(tt) {
        return null != tt && SB(tt.length) && !kB(tt)
      }

      function kB(tt) {
        var rt = NB(tt) ? tr.call(tt) : "";
        return rt == dt || "[object GeneratorFunction]" == rt
      }

      function SB(tt) {
        return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= kt
      }

      function NB(tt) {
        var rt = typeof tt;
        return !!tt && ("object" == rt || "function" == rt)
      }

      function gB(tt) {
        return !!tt && "object" == typeof tt
      }

      function LB(tt) {
        return "symbol" == typeof tt || gB(tt) && tr.call(tt) == Kt
      }
      var YB, DB = ut ? (YB = ut, function(tt) {
        return YB(tt)
      }) : function(tt) {
        return gB(tt) && SB(tt.length) && !!mt[tr.call(tt)]
      };

      function dB(tt) {
        return BB(tt) ? br(tt) : Tr(tt)
      }

      function xB(tt) {
        return tt
      }
      tt.exports = function(tt, rt, Bt) {
        var kt, St = rB(tt) || DB(tt);
        if (rt = Vr(rt), null == Bt)
          if (St || NB(tt)) {
            var Nt = tt.constructor;
            Bt = St ? rB(tt) ? new Nt : [] : kB(Nt) && NB(kt = Sr(tt)) ? Nr(kt) : {}
          } else Bt = {};
        return (St ? Jt : Fr)(tt, (function(tt, kt, St) {
          return rt(Bt, tt, kt, St)
        })), Bt
      }
    }(Kg, Kg.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: Zg
    } = kt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);