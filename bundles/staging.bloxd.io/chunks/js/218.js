export const id = 218;
export const ids = [218];
export const modules = {
  11215: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => uA,
      d: () => iU,
      f: () => ND,
      j: () => GU
    });
    var dm = {};
    Um.r(dm), Um.d(dm, {
      b: () => ed,
      e: () => gd,
      d: () => rd,
      i: () => td,
      j: () => Xd,
      m: () => bx,
      s: () => nd,
      p: () => od,
      u: () => Rx,
      x: () => Dx,
      z: () => kx,
      C: () => jd,
      D: () => Zd,
      E: () => Px,
      G: () => hx,
      K: () => ax,
      Q: () => Cd,
      N: () => ud,
      S: () => Fx,
      V: () => Lx
    });
    var xm = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Am(mm) {
      return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
    }
    var Dm, Bm = {
      exports: {}
    };
    var Pm, Lm, Fm = (Dm || (Dm = 1, function(mm) {
        var Hm = Object.prototype.hasOwnProperty,
          Um = "~";

        function dm() {}

        function xm(mm, Hm, Um) {
          this.fn = mm, this.context = Hm, this.once = Um || !1
        }

        function Am(mm, Hm, dm, Am, Dm) {
          if ("function" !== typeof dm) throw new TypeError("The listener must be a function");
          var Bm = new xm(dm, Am || mm, Dm),
            Pm = Um ? Um + Hm : Hm;
          return mm._events[Pm] ? mm._events[Pm].fn ? mm._events[Pm] = [mm._events[Pm], Bm] : mm._events[Pm].push(Bm) : (mm._events[Pm] = Bm, mm._eventsCount++), mm
        }

        function Dm(mm, Hm) {
          0 === --mm._eventsCount ? mm._events = new dm : delete mm._events[Hm]
        }

        function Bm() {
          this._events = new dm, this._eventsCount = 0
        }
        Object.create && (dm.prototype = Object.create(null), (new dm).__proto__ || (Um = !1)), Bm.prototype.eventNames = function() {
          var mm, dm, xm = [];
          if (0 === this._eventsCount) return xm;
          for (dm in mm = this._events) Hm.call(mm, dm) && xm.push(Um ? dm.slice(1) : dm);
          return Object.getOwnPropertySymbols ? xm.concat(Object.getOwnPropertySymbols(mm)) : xm
        }, Bm.prototype.listeners = function(mm) {
          var Hm = Um ? Um + mm : mm,
            dm = this._events[Hm];
          if (!dm) return [];
          if (dm.fn) return [dm.fn];
          for (var xm = 0, Am = dm.length, Dm = new Array(Am); xm < Am; xm++) Dm[xm] = dm[xm].fn;
          return Dm
        }, Bm.prototype.listenerCount = function(mm) {
          var Hm = Um ? Um + mm : mm,
            dm = this._events[Hm];
          return dm ? dm.fn ? 1 : dm.length : 0
        }, Bm.prototype.emit = function(mm, Hm, dm, xm, Am, Dm) {
          var Bm = Um ? Um + mm : mm;
          if (!this._events[Bm]) return !1;
          var Pm, Lm, Fm = this._events[Bm],
            hm = arguments.length;
          if (Fm.fn) {
            switch (Fm.once && this.removeListener(mm, Fm.fn, void 0, !0), hm) {
              case 1:
                return Fm.fn.call(Fm.context), !0;
              case 2:
                return Fm.fn.call(Fm.context, Hm), !0;
              case 3:
                return Fm.fn.call(Fm.context, Hm, dm), !0;
              case 4:
                return Fm.fn.call(Fm.context, Hm, dm, xm), !0;
              case 5:
                return Fm.fn.call(Fm.context, Hm, dm, xm, Am), !0;
              case 6:
                return Fm.fn.call(Fm.context, Hm, dm, xm, Am, Dm), !0
            }
            for (Lm = 1, Pm = new Array(hm - 1); Lm < hm; Lm++) Pm[Lm - 1] = arguments[Lm];
            Fm.fn.apply(Fm.context, Pm)
          } else {
            var bm, am = Fm.length;
            for (Lm = 0; Lm < am; Lm++) switch (Fm[Lm].once && this.removeListener(mm, Fm[Lm].fn, void 0, !0), hm) {
              case 1:
                Fm[Lm].fn.call(Fm[Lm].context);
                break;
              case 2:
                Fm[Lm].fn.call(Fm[Lm].context, Hm);
                break;
              case 3:
                Fm[Lm].fn.call(Fm[Lm].context, Hm, dm);
                break;
              case 4:
                Fm[Lm].fn.call(Fm[Lm].context, Hm, dm, xm);
                break;
              default:
                if (!Pm)
                  for (bm = 1, Pm = new Array(hm - 1); bm < hm; bm++) Pm[bm - 1] = arguments[bm];
                Fm[Lm].fn.apply(Fm[Lm].context, Pm)
            }
          }
          return !0
        }, Bm.prototype.on = function(mm, Hm, Um) {
          return Am(this, mm, Hm, Um, !1)
        }, Bm.prototype.once = function(mm, Hm, Um) {
          return Am(this, mm, Hm, Um, !0)
        }, Bm.prototype.removeListener = function(mm, Hm, dm, xm) {
          var Am = Um ? Um + mm : mm;
          if (!this._events[Am]) return this;
          if (!Hm) return Dm(this, Am), this;
          var Bm = this._events[Am];
          if (Bm.fn) Bm.fn !== Hm || xm && !Bm.once || dm && Bm.context !== dm || Dm(this, Am);
          else {
            for (var Pm = 0, Lm = [], Fm = Bm.length; Pm < Fm; Pm++)(Bm[Pm].fn !== Hm || xm && !Bm[Pm].once || dm && Bm[Pm].context !== dm) && Lm.push(Bm[Pm]);
            Lm.length ? this._events[Am] = 1 === Lm.length ? Lm[0] : Lm : Dm(this, Am)
          }
          return this
        }, Bm.prototype.Tb = function(mm) {
          var Hm;
          return mm ? (Hm = Um ? Um + mm : mm, this._events[Hm] && Dm(this, Hm)) : (this._events = new dm, this._eventsCount = 0), this
        }, Bm.prototype.off = Bm.prototype.removeListener, Bm.prototype.addListener = Bm.prototype.on, Bm.prefixed = Um, Bm.EventEmitter = Bm, mm.exports = Bm
      }(Bm)), Bm.exports),
      hm = Am(Fm);
    ! function(mm) {
      mm.assertEqual = mm => mm, mm.assertIs = function(mm) {}, mm.assertNever = function(mm) {
        throw new Error
      }, mm.arrayToEnum = mm => {
        const Hm = {};
        for (const Um of mm) Hm[Um] = Um;
        return Hm
      }, mm.getValidEnumValues = Hm => {
        const Um = mm.objectKeys(Hm).filter((mm => "number" !== typeof Hm[Hm[mm]])),
          dm = {};
        for (const mm of Um) dm[mm] = Hm[mm];
        return mm.objectValues(dm)
      }, mm.objectValues = Hm => mm.objectKeys(Hm).map((function(mm) {
        return Hm[mm]
      })), mm.objectKeys = "function" === typeof Object.keys ? mm => Object.keys(mm) : mm => {
        const Hm = [];
        for (const Um in mm) Object.prototype.hasOwnProperty.call(mm, Um) && Hm.push(Um);
        return Hm
      }, mm.find = (mm, Hm) => {
        for (const Um of mm)
          if (Hm(Um)) return Um
      }, mm.isInteger = "function" === typeof Number.isInteger ? mm => Number.isInteger(mm) : mm => "number" === typeof mm && isFinite(mm) && Math.floor(mm) === mm, mm.joinValues = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return mm.map((mm => "string" === typeof mm ? `'${mm}'` : mm)).join(Hm)
      }, mm.jsonStringifyReplacer = (mm, Hm) => "bigint" === typeof Hm ? Hm.toString() : Hm
    }(Pm || (Pm = {})),
    function(mm) {
      mm.mergeShapes = (mm, Hm) => ({
        ...mm,
        ...Hm
      })
    }(Lm || (Lm = {}));
    const bm = Pm.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      am = mm => {
        switch (typeof mm) {
          case "undefined":
            return bm.undefined;
          case "string":
            return bm.string;
          case "number":
            return isNaN(mm) ? bm.nan : bm.number;
          case "boolean":
            return bm.boolean;
          case "function":
            return bm.function;
          case "bigint":
            return bm.bigint;
          case "symbol":
            return bm.symbol;
          case "object":
            return Array.isArray(mm) ? bm.array : null === mm ? bm.null : mm.then && "function" === typeof mm.then && mm.catch && "function" === typeof mm.catch ? bm.promise : "undefined" !== typeof Map && mm instanceof Map ? bm.map : "undefined" !== typeof Set && mm instanceof Set ? bm.set : "undefined" !== typeof Date && mm instanceof Date ? bm.date : bm.object;
          default:
            return bm.unknown
        }
      },
      km = Pm.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Rm extends Error {
      constructor(mm) {
        var Hm;
        super(), Hm = this, this.issues = [], this.addIssue = mm => {
          this.issues = [...this.issues, mm]
        }, this.addIssues = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Hm.issues = [...Hm.issues, ...mm]
        };
        const Um = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Um) : this.__proto__ = Um, this.name = "ZodError", this.issues = mm
      }
      get errors() {
        return this.issues
      }
      format(mm) {
        const Hm = mm || function(mm) {
            return mm.message
          },
          Um = {
            _errors: []
          },
          dm = mm => {
            for (const xm of mm.issues)
              if ("invalid_union" === xm.code) xm.unionErrors.map(dm);
              else if ("invalid_return_type" === xm.code) dm(xm.returnTypeError);
            else if ("invalid_arguments" === xm.code) dm(xm.argumentsError);
            else if (0 === xm.path.length) Um._errors.push(Hm(xm));
            else {
              let mm = Um,
                dm = 0;
              for (; dm < xm.path.length;) {
                const Um = xm.path[dm];
                dm === xm.path.length - 1 ? (mm[Um] = mm[Um] || {
                  _errors: []
                }, mm[Um]._errors.push(Hm(xm))) : mm[Um] = mm[Um] || {
                  _errors: []
                }, mm = mm[Um], dm++
              }
            }
          };
        return dm(this), Um
      }
      static assert(mm) {
        if (!(mm instanceof Rm)) throw new Error(`Not a ZodError: ${mm}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Pm.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mm => mm.message;
        const Hm = {},
          Um = [];
        for (const dm of this.issues) dm.path.length > 0 ? (Hm[dm.path[0]] = Hm[dm.path[0]] || [], Hm[dm.path[0]].push(mm(dm))) : Um.push(mm(dm));
        return {
          formErrors: Um,
          fieldErrors: Hm
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Rm.create = mm => new Rm(mm);
    const lm = (mm, Hm) => {
      let Um;
      switch (mm.code) {
        case km.invalid_type:
          Um = mm.received === bm.undefined ? "Required" : `Expected ${mm.expected}, received ${mm.received}`;
          break;
        case km.invalid_literal:
          Um = `Invalid literal value, expected ${JSON.stringify(mm.expected,Pm.jsonStringifyReplacer)}`;
          break;
        case km.unrecognized_keys:
          Um = `Unrecognized key(s) in object: ${Pm.joinValues(mm.keys,", ")}`;
          break;
        case km.invalid_union:
          Um = "Invalid input";
          break;
        case km.invalid_union_discriminator:
          Um = `Invalid discriminator value. Expected ${Pm.joinValues(mm.options)}`;
          break;
        case km.invalid_enum_value:
          Um = `Invalid enum value. Expected ${Pm.joinValues(mm.options)}, received '${mm.received}'`;
          break;
        case km.invalid_arguments:
          Um = "Invalid function arguments";
          break;
        case km.invalid_return_type:
          Um = "Invalid function return type";
          break;
        case km.invalid_date:
          Um = "Invalid date";
          break;
        case km.invalid_string:
          "object" === typeof mm.validation ? "includes" in mm.validation ? (Um = `Invalid input: must include "${mm.validation.includes}"`, "number" === typeof mm.validation.position && (Um = `${Um} at one or more positions greater than or equal to ${mm.validation.position}`)) : "startsWith" in mm.validation ? Um = `Invalid input: must start with "${mm.validation.startsWith}"` : "endsWith" in mm.validation ? Um = `Invalid input: must end with "${mm.validation.endsWith}"` : Pm.assertNever(mm.validation) : Um = "regex" !== mm.validation ? `Invalid ${mm.validation}` : "Invalid";
          break;
        case km.too_small:
          Um = "array" === mm.type ? `Array must contain ${mm.exact?"exactly":mm.inclusive?"at least":"more than"} ${mm.minimum} element(s)` : "string" === mm.type ? `String must contain ${mm.exact?"exactly":mm.inclusive?"at least":"over"} ${mm.minimum} character(s)` : "number" === mm.type ? `Number must be ${mm.exact?"exactly equal to ":mm.inclusive?"greater than or equal to ":"greater than "}${mm.minimum}` : "date" === mm.type ? `Date must be ${mm.exact?"exactly equal to ":mm.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(mm.minimum))}` : "Invalid input";
          break;
        case km.too_big:
          Um = "array" === mm.type ? `Array must contain ${mm.exact?"exactly":mm.inclusive?"at most":"less than"} ${mm.maximum} element(s)` : "string" === mm.type ? `String must contain ${mm.exact?"exactly":mm.inclusive?"at most":"under"} ${mm.maximum} character(s)` : "number" === mm.type ? `Number must be ${mm.exact?"exactly":mm.inclusive?"less than or equal to":"less than"} ${mm.maximum}` : "bigint" === mm.type ? `BigInt must be ${mm.exact?"exactly":mm.inclusive?"less than or equal to":"less than"} ${mm.maximum}` : "date" === mm.type ? `Date must be ${mm.exact?"exactly":mm.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(mm.maximum))}` : "Invalid input";
          break;
        case km.custom:
          Um = "Invalid input";
          break;
        case km.invalid_intersection_types:
          Um = "Intersection results could not be merged";
          break;
        case km.not_multiple_of:
          Um = `Number must be a multiple of ${mm.multipleOf}`;
          break;
        case km.not_finite:
          Um = "Number must be finite";
          break;
        default:
          Um = Hm.defaultError, Pm.assertNever(mm)
      }
      return {
        message: Um
      }
    };
    let Im = lm;

    function Nm() {
      return Im
    }
    const sm = mm => {
      const {
        data: Hm,
        path: Um,
        errorMaps: dm,
        issueData: xm
      } = mm, Am = [...Um, ...xm.path || []], Dm = {
        ...xm,
        path: Am
      };
      if (void 0 !== xm.message) return {
        ...xm,
        path: Am,
        message: xm.message
      };
      let Bm = "";
      const Pm = dm.filter((mm => !!mm)).slice().reverse();
      for (const Lm of Pm) Bm = Lm(Dm, {
        data: Hm,
        defaultError: Bm
      }).message;
      return {
        ...xm,
        path: Am,
        message: Bm
      }
    };

    function pm(mm, Hm) {
      const Um = Nm(),
        dm = sm({
          issueData: Hm,
          data: mm.data,
          path: mm.path,
          errorMaps: [mm.common.contextualErrorMap, mm.schemaErrorMap, Um, Um === lm ? void 0 : lm].filter((mm => !!mm))
        });
      mm.common.issues.push(dm)
    }
    class Mm {
      constructor() {
        this.value = "valid"
      }
      rC() {
        "valid" === this.value && (this.value = "rC")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(mm, Hm) {
        const Um = [];
        for (const dm of Hm) {
          if ("aborted" === dm.status) return Km;
          "rC" === dm.status && mm.rC(), Um.push(dm.value)
        }
        return {
          status: mm.value,
          value: Um
        }
      }
      static async mergeObjectAsync(mm, Hm) {
        const Um = [];
        for (const dm of Hm) {
          const mm = await dm.key,
            Hm = await dm.value;
          Um.push({
            key: mm,
            value: Hm
          })
        }
        return Mm.mergeObjectSync(mm, Um)
      }
      static mergeObjectSync(mm, Hm) {
        const Um = {};
        for (const dm of Hm) {
          const {
            key: Hm,
            value: xm
          } = dm;
          if ("aborted" === Hm.status) return Km;
          if ("aborted" === xm.status) return Km;
          "rC" === Hm.status && mm.rC(), "rC" === xm.status && mm.rC(), "__proto__" === Hm.value || "undefined" === typeof xm.value && !dm.alwaysSet || (Um[Hm.value] = xm.value)
        }
        return {
          status: mm.value,
          value: Um
        }
      }
    }
    const Km = Object.freeze({
        status: "aborted"
      }),
      Qm = mm => ({
        status: "rC",
        value: mm
      }),
      qm = mm => ({
        status: "valid",
        value: mm
      }),
      cm = mm => "aborted" === mm.status,
      Xm = mm => "rC" === mm.status,
      tm = mm => "valid" === mm.status,
      jm = mm => "undefined" !== typeof Promise && mm instanceof Promise;

    function Zm(mm, Hm, Um, dm) {
      if ("function" === typeof Hm ? mm !== Hm || !dm : !Hm.has(mm)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Hm.get(mm)
    }

    function Cm(mm, Hm, Um, dm, xm) {
      if ("function" === typeof Hm ? mm !== Hm || !xm : !Hm.has(mm)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Hm.set(mm, Um), Um
    }
    var nm, om, zm;
    "function" === typeof SuppressedError && SuppressedError,
      function(mm) {
        mm.errToObj = mm => "string" === typeof mm ? {
          message: mm
        } : mm || {}, mm.toString = mm => "string" === typeof mm ? mm : null === mm || void 0 === mm ? void 0 : mm.message
      }(nm || (nm = {}));
    class Jm {
      constructor(mm, Hm, Um, dm) {
        this._cachedPath = [], this.parent = mm, this.data = Hm, this._path = Um, this._key = dm
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const um = (mm, Hm) => {
      if (tm(Hm)) return {
        success: !0,
        data: Hm.value
      };
      if (!mm.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Hm = new Rm(mm.common.issues);
          return this._error = Hm, this._error
        }
      }
    };

    function Tm(mm) {
      if (!mm) return {};
      const {
        errorMap: Hm,
        invalid_type_error: Um,
        required_error: dm,
        description: xm
      } = mm;
      if (Hm && (Um || dm)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Hm) return {
        errorMap: Hm,
        description: xm
      };
      return {
        errorMap: (Hm, xm) => {
          var Am, Dm;
          const {
            message: Bm
          } = mm;
          return "invalid_enum_value" === Hm.code ? {
            message: null !== Bm && void 0 !== Bm ? Bm : xm.defaultError
          } : "undefined" === typeof xm.data ? {
            message: null !== (Am = null !== Bm && void 0 !== Bm ? Bm : dm) && void 0 !== Am ? Am : xm.defaultError
          } : "invalid_type" !== Hm.code ? {
            message: xm.defaultError
          } : {
            message: null !== (Dm = null !== Bm && void 0 !== Bm ? Bm : Um) && void 0 !== Dm ? Dm : xm.defaultError
          }
        },
        description: xm
      }
    }
    class em {
      constructor(mm) {
        this.spa = this.safeParseAsync, this._def = mm, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(mm) {
        return am(mm.data)
      }
      _getOrReturnCtx(mm, Hm) {
        return Hm || {
          common: mm.parent.common,
          data: mm.data,
          parsedType: am(mm.data),
          schemaErrorMap: this._def.errorMap,
          path: mm.path,
          parent: mm.parent
        }
      }
      _processInputParams(mm) {
        return {
          status: new Mm,
          ctx: {
            common: mm.parent.common,
            data: mm.data,
            parsedType: am(mm.data),
            schemaErrorMap: this._def.errorMap,
            path: mm.path,
            parent: mm.parent
          }
        }
      }
      _parseSync(mm) {
        const Hm = this._parse(mm);
        if (jm(Hm)) throw new Error("Synchronous parse encountered promise.");
        return Hm
      }
      _parseAsync(mm) {
        const Hm = this._parse(mm);
        return Promise.resolve(Hm)
      }
      parse(mm, Hm) {
        const Um = this.safeParse(mm, Hm);
        if (Um.success) return Um.data;
        throw Um.error
      }
      safeParse(mm, Hm) {
        var Um;
        const dm = {
            common: {
              issues: [],
              async: null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.async) && void 0 !== Um && Um,
              contextualErrorMap: null === Hm || void 0 === Hm ? void 0 : Hm.errorMap
            },
            path: (null === Hm || void 0 === Hm ? void 0 : Hm.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: mm,
            parsedType: am(mm)
          },
          xm = this._parseSync({
            data: mm,
            path: dm.path,
            parent: dm
          });
        return um(dm, xm)
      }
      async parseAsync(mm, Hm) {
        const Um = await this.safeParseAsync(mm, Hm);
        if (Um.success) return Um.data;
        throw Um.error
      }
      async safeParseAsync(mm, Hm) {
        const Um = {
            common: {
              issues: [],
              contextualErrorMap: null === Hm || void 0 === Hm ? void 0 : Hm.errorMap,
              async: !0
            },
            path: (null === Hm || void 0 === Hm ? void 0 : Hm.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: mm,
            parsedType: am(mm)
          },
          dm = this._parse({
            data: mm,
            path: Um.path,
            parent: Um
          }),
          xm = await (jm(dm) ? dm : Promise.resolve(dm));
        return um(Um, xm)
      }
      refine(mm, Hm) {
        const Um = mm => "string" === typeof Hm || "undefined" === typeof Hm ? {
          message: Hm
        } : "function" === typeof Hm ? Hm(mm) : Hm;
        return this._refinement(((Hm, dm) => {
          const xm = mm(Hm),
            Am = () => dm.addIssue({
              code: km.custom,
              ...Um(Hm)
            });
          return "undefined" !== typeof Promise && xm instanceof Promise ? xm.then((mm => !!mm || (Am(), !1))) : !!xm || (Am(), !1)
        }))
      }
      refinement(mm, Hm) {
        return this._refinement(((Um, dm) => !!mm(Um) || (dm.addIssue("function" === typeof Hm ? Hm(Um, dm) : Hm), !1)))
      }
      _refinement(mm) {
        return new JH({
          schema: this,
          typeName: fH.ZodEffects,
          effect: {
            type: "refinement",
            refinement: mm
          }
        })
      }
      superRefine(mm) {
        return this._refinement(mm)
      }
      optional() {
        return uH.create(this, this._def)
      }
      nullable() {
        return TH.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return lH.create(this, this._def)
      }
      promise() {
        return zH.create(this, this._def)
      }
      or(mm) {
        return sH.create([this, mm], this._def)
      }
      and(mm) {
        return QH.create(this, mm, this._def)
      }
      transform(mm) {
        return new JH({
          ...Tm(this._def),
          schema: this,
          typeName: fH.ZodEffects,
          effect: {
            type: "transform",
            transform: mm
          }
        })
      }
      default (mm) {
        const Hm = "function" === typeof mm ? mm : () => mm;
        return new eH({
          ...Tm(this._def),
          innerType: this,
          defaultValue: Hm,
          typeName: fH.ZodDefault
        })
      }
      brand() {
        return new yH({
          typeName: fH.ZodBranded,
          type: this,
          ...Tm(this._def)
        })
      } catch (mm) {
        const Hm = "function" === typeof mm ? mm : () => mm;
        return new SH({
          ...Tm(this._def),
          innerType: this,
          catchValue: Hm,
          typeName: fH.ZodCatch
        })
      }
      describe(mm) {
        return new(0, this.constructor)({
          ...this._def,
          description: mm
        })
      }
      pipe(mm) {
        return EH.create(this, mm)
      }
      readonly() {
        return VH.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Sm = /^c[^\s-]{8,}$/i,
      rm = /^[0-9a-z]+$/,
      gm = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      ym = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Em = /^[a-z0-9_-]{21}$/i,
      Vm = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Wm = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Om;
    const fm = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Gm = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      wm = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Ym = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      im = new RegExp(`^${Ym}$`);

    function mH(mm) {
      let Hm = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return mm.precision ? Hm = `${Hm}\\.\\d{${mm.precision}}` : null == mm.precision && (Hm = `${Hm}(\\.\\d+)?`), Hm
    }

    function HH(mm) {
      let Hm = `${Ym}T${mH(mm)}`;
      const Um = [];
      return Um.push(mm.local ? "Z?" : "Z"), mm.offset && Um.push("([+-]\\d{2}:?\\d{2})"), Hm = `${Hm}(${Um.join("|")})`, new RegExp(`^${Hm}$`)
    }

    function UH(mm, Hm) {
      return !("v4" !== Hm && Hm || !fm.test(mm)) || !("v6" !== Hm && Hm || !Gm.test(mm))
    }
    class dH extends em {
      _parse(mm) {
        this._def.coerce && (mm.data = String(mm.data));
        if (this._getType(mm) !== bm.string) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.string,
            received: Hm.parsedType
          }), Km
        }
        const Hm = new Mm;
        let Um;
        for (const xm of this._def.checks)
          if ("min" === xm.kind) mm.data.length < xm.value && (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
            code: km.too_small,
            minimum: xm.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: xm.message
          }), Hm.rC());
          else if ("max" === xm.kind) mm.data.length > xm.value && (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          code: km.too_big,
          maximum: xm.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: xm.message
        }), Hm.rC());
        else if ("length" === xm.kind) {
          const dm = mm.data.length > xm.value,
            Am = mm.data.length < xm.value;
          (dm || Am) && (Um = this._getOrReturnCtx(mm, Um), dm ? pm(Um, {
            code: km.too_big,
            maximum: xm.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: xm.message
          }) : Am && pm(Um, {
            code: km.too_small,
            minimum: xm.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: xm.message
          }), Hm.rC())
        } else if ("email" === xm.kind) Wm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "email",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("emoji" === xm.kind) Om || (Om = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Om.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "emoji",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("uuid" === xm.kind) ym.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "uuid",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("nanoid" === xm.kind) Em.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "nanoid",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("cuid" === xm.kind) Sm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "cuid",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("cuid2" === xm.kind) rm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "cuid2",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("ulid" === xm.kind) gm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "ulid",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC());
        else if ("url" === xm.kind) try {
          new URL(mm.data)
        } catch (dm) {
          Um = this._getOrReturnCtx(mm, Um), pm(Um, {
            validation: "url",
            code: km.invalid_string,
            message: xm.message
          }), Hm.rC()
        } else if ("regex" === xm.kind) {
          xm.regex.lastIndex = 0;
          xm.regex.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
            validation: "regex",
            code: km.invalid_string,
            message: xm.message
          }), Hm.rC())
        } else if ("trim" === xm.kind) mm.data = mm.data.trim();
        else if ("includes" === xm.kind) mm.data.includes(xm.value, xm.position) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          code: km.invalid_string,
          validation: {
            includes: xm.value,
            position: xm.position
          },
          message: xm.message
        }), Hm.rC());
        else if ("toLowerCase" === xm.kind) mm.data = mm.data.toLowerCase();
        else if ("toUpperCase" === xm.kind) mm.data = mm.data.toUpperCase();
        else if ("startsWith" === xm.kind) mm.data.startsWith(xm.value) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          code: km.invalid_string,
          validation: {
            startsWith: xm.value
          },
          message: xm.message
        }), Hm.rC());
        else if ("endsWith" === xm.kind) mm.data.endsWith(xm.value) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          code: km.invalid_string,
          validation: {
            endsWith: xm.value
          },
          message: xm.message
        }), Hm.rC());
        else if ("datetime" === xm.kind) {
          HH(xm).test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
            code: km.invalid_string,
            validation: "datetime",
            message: xm.message
          }), Hm.rC())
        } else if ("date" === xm.kind) {
          im.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
            code: km.invalid_string,
            validation: "date",
            message: xm.message
          }), Hm.rC())
        } else if ("time" === xm.kind) {
          new RegExp(`^${mH(xm)}$`).test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
            code: km.invalid_string,
            validation: "time",
            message: xm.message
          }), Hm.rC())
        } else "duration" === xm.kind ? Vm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "duration",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC()) : "ip" === xm.kind ? UH(mm.data, xm.version) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "ip",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC()) : "base64" === xm.kind ? wm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          validation: "base64",
          code: km.invalid_string,
          message: xm.message
        }), Hm.rC()) : Pm.assertNever(xm);
        return {
          status: Hm.value,
          value: mm.data
        }
      }
      _regex(mm, Hm, Um) {
        return this.refinement((Hm => mm.test(Hm)), {
          validation: Hm,
          code: km.invalid_string,
          ...nm.errToObj(Um)
        })
      }
      _addCheck(mm) {
        return new dH({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      email(mm) {
        return this._addCheck({
          kind: "email",
          ...nm.errToObj(mm)
        })
      }
      url(mm) {
        return this._addCheck({
          kind: "url",
          ...nm.errToObj(mm)
        })
      }
      emoji(mm) {
        return this._addCheck({
          kind: "emoji",
          ...nm.errToObj(mm)
        })
      }
      uuid(mm) {
        return this._addCheck({
          kind: "uuid",
          ...nm.errToObj(mm)
        })
      }
      nanoid(mm) {
        return this._addCheck({
          kind: "nanoid",
          ...nm.errToObj(mm)
        })
      }
      cuid(mm) {
        return this._addCheck({
          kind: "cuid",
          ...nm.errToObj(mm)
        })
      }
      cuid2(mm) {
        return this._addCheck({
          kind: "cuid2",
          ...nm.errToObj(mm)
        })
      }
      ulid(mm) {
        return this._addCheck({
          kind: "ulid",
          ...nm.errToObj(mm)
        })
      }
      base64(mm) {
        return this._addCheck({
          kind: "base64",
          ...nm.errToObj(mm)
        })
      }
      ip(mm) {
        return this._addCheck({
          kind: "ip",
          ...nm.errToObj(mm)
        })
      }
      datetime(mm) {
        var Hm, Um;
        return "string" === typeof mm ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: mm
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === mm || void 0 === mm ? void 0 : mm.precision) ? null : null === mm || void 0 === mm ? void 0 : mm.precision,
          offset: null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.offset) && void 0 !== Hm && Hm,
          local: null !== (Um = null === mm || void 0 === mm ? void 0 : mm.local) && void 0 !== Um && Um,
          ...nm.errToObj(null === mm || void 0 === mm ? void 0 : mm.message)
        })
      }
      date(mm) {
        return this._addCheck({
          kind: "date",
          message: mm
        })
      }
      time(mm) {
        return "string" === typeof mm ? this._addCheck({
          kind: "time",
          precision: null,
          message: mm
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === mm || void 0 === mm ? void 0 : mm.precision) ? null : null === mm || void 0 === mm ? void 0 : mm.precision,
          ...nm.errToObj(null === mm || void 0 === mm ? void 0 : mm.message)
        })
      }
      duration(mm) {
        return this._addCheck({
          kind: "duration",
          ...nm.errToObj(mm)
        })
      }
      regex(mm, Hm) {
        return this._addCheck({
          kind: "regex",
          regex: mm,
          ...nm.errToObj(Hm)
        })
      }
      includes(mm, Hm) {
        return this._addCheck({
          kind: "includes",
          value: mm,
          position: null === Hm || void 0 === Hm ? void 0 : Hm.position,
          ...nm.errToObj(null === Hm || void 0 === Hm ? void 0 : Hm.message)
        })
      }
      startsWith(mm, Hm) {
        return this._addCheck({
          kind: "startsWith",
          value: mm,
          ...nm.errToObj(Hm)
        })
      }
      endsWith(mm, Hm) {
        return this._addCheck({
          kind: "endsWith",
          value: mm,
          ...nm.errToObj(Hm)
        })
      }
      min(mm, Hm) {
        return this._addCheck({
          kind: "min",
          value: mm,
          ...nm.errToObj(Hm)
        })
      }
      max(mm, Hm) {
        return this._addCheck({
          kind: "max",
          value: mm,
          ...nm.errToObj(Hm)
        })
      }
      length(mm, Hm) {
        return this._addCheck({
          kind: "length",
          value: mm,
          ...nm.errToObj(Hm)
        })
      }
      nonempty(mm) {
        return this.min(1, nm.errToObj(mm))
      }
      trim() {
        return new dH({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new dH({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new dH({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((mm => "datetime" === mm.kind))
      }
      get isDate() {
        return !!this._def.checks.find((mm => "date" === mm.kind))
      }
      get isTime() {
        return !!this._def.checks.find((mm => "time" === mm.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((mm => "duration" === mm.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((mm => "email" === mm.kind))
      }
      get isURL() {
        return !!this._def.checks.find((mm => "url" === mm.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((mm => "emoji" === mm.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((mm => "uuid" === mm.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((mm => "nanoid" === mm.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((mm => "cuid" === mm.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((mm => "cuid2" === mm.kind))
      }
      get isULID() {
        return !!this._def.checks.find((mm => "ulid" === mm.kind))
      }
      get isIP() {
        return !!this._def.checks.find((mm => "ip" === mm.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((mm => "base64" === mm.kind))
      }
      get minLength() {
        let mm = null;
        for (const Hm of this._def.checks) "min" === Hm.kind && (null === mm || Hm.value > mm) && (mm = Hm.value);
        return mm
      }
      get maxLength() {
        let mm = null;
        for (const Hm of this._def.checks) "max" === Hm.kind && (null === mm || Hm.value < mm) && (mm = Hm.value);
        return mm
      }
    }

    function xH(mm, Hm) {
      const Um = (mm.toString().split(".")[1] || "").length,
        dm = (Hm.toString().split(".")[1] || "").length,
        xm = Um > dm ? Um : dm;
      return parseInt(mm.toFixed(xm).replace(".", "")) % parseInt(Hm.toFixed(xm).replace(".", "")) / Math.pow(10, xm)
    }
    dH.create = mm => {
      var Hm;
      return new dH({
        checks: [],
        typeName: fH.ZodString,
        coerce: null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.coerce) && void 0 !== Hm && Hm,
        ...Tm(mm)
      })
    };
    class AH extends em {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(mm) {
        this._def.coerce && (mm.data = Number(mm.data));
        if (this._getType(mm) !== bm.number) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.number,
            received: Hm.parsedType
          }), Km
        }
        let Hm;
        const Um = new Mm;
        for (const dm of this._def.checks)
          if ("int" === dm.kind) Pm.isInteger(mm.data) || (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
            code: km.invalid_type,
            expected: "integer",
            received: "float",
            message: dm.message
          }), Um.rC());
          else if ("min" === dm.kind) {
          (dm.inclusive ? mm.data < dm.value : mm.data <= dm.value) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
            code: km.too_small,
            minimum: dm.value,
            type: "number",
            inclusive: dm.inclusive,
            exact: !1,
            message: dm.message
          }), Um.rC())
        } else if ("max" === dm.kind) {
          (dm.inclusive ? mm.data > dm.value : mm.data >= dm.value) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
            code: km.too_big,
            maximum: dm.value,
            type: "number",
            inclusive: dm.inclusive,
            exact: !1,
            message: dm.message
          }), Um.rC())
        } else "multipleOf" === dm.kind ? 0 !== xH(mm.data, dm.value) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
          code: km.not_multiple_of,
          multipleOf: dm.value,
          message: dm.message
        }), Um.rC()) : "finite" === dm.kind ? Number.isFinite(mm.data) || (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
          code: km.not_finite,
          message: dm.message
        }), Um.rC()) : Pm.assertNever(dm);
        return {
          status: Um.value,
          value: mm.data
        }
      }
      gte(mm, Hm) {
        return this.setLimit("min", mm, !0, nm.toString(Hm))
      }
      gt(mm, Hm) {
        return this.setLimit("min", mm, !1, nm.toString(Hm))
      }
      lte(mm, Hm) {
        return this.setLimit("max", mm, !0, nm.toString(Hm))
      }
      lt(mm, Hm) {
        return this.setLimit("max", mm, !1, nm.toString(Hm))
      }
      setLimit(mm, Hm, Um, dm) {
        return new AH({
          ...this._def,
          checks: [...this._def.checks, {
            kind: mm,
            value: Hm,
            inclusive: Um,
            message: nm.toString(dm)
          }]
        })
      }
      _addCheck(mm) {
        return new AH({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      int(mm) {
        return this._addCheck({
          kind: "int",
          message: nm.toString(mm)
        })
      }
      positive(mm) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: nm.toString(mm)
        })
      }
      negative(mm) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: nm.toString(mm)
        })
      }
      nonpositive(mm) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: nm.toString(mm)
        })
      }
      nonnegative(mm) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: nm.toString(mm)
        })
      }
      multipleOf(mm, Hm) {
        return this._addCheck({
          kind: "multipleOf",
          value: mm,
          message: nm.toString(Hm)
        })
      }
      finite(mm) {
        return this._addCheck({
          kind: "finite",
          message: nm.toString(mm)
        })
      }
      safe(mm) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: nm.toString(mm)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: nm.toString(mm)
        })
      }
      get minValue() {
        let mm = null;
        for (const Hm of this._def.checks) "min" === Hm.kind && (null === mm || Hm.value > mm) && (mm = Hm.value);
        return mm
      }
      get maxValue() {
        let mm = null;
        for (const Hm of this._def.checks) "max" === Hm.kind && (null === mm || Hm.value < mm) && (mm = Hm.value);
        return mm
      }
      get isInt() {
        return !!this._def.checks.find((mm => "int" === mm.kind || "multipleOf" === mm.kind && Pm.isInteger(mm.value)))
      }
      get isFinite() {
        let mm = null,
          Hm = null;
        for (const Um of this._def.checks) {
          if ("finite" === Um.kind || "int" === Um.kind || "multipleOf" === Um.kind) return !0;
          "min" === Um.kind ? (null === Hm || Um.value > Hm) && (Hm = Um.value) : "max" === Um.kind && (null === mm || Um.value < mm) && (mm = Um.value)
        }
        return Number.isFinite(Hm) && Number.isFinite(mm)
      }
    }
    AH.create = mm => new AH({
      checks: [],
      typeName: fH.ZodNumber,
      coerce: (null === mm || void 0 === mm ? void 0 : mm.coerce) || !1,
      ...Tm(mm)
    });
    class DH extends em {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(mm) {
        this._def.coerce && (mm.data = BigInt(mm.data));
        if (this._getType(mm) !== bm.bigint) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.bigint,
            received: Hm.parsedType
          }), Km
        }
        let Hm;
        const Um = new Mm;
        for (const dm of this._def.checks)
          if ("min" === dm.kind) {
            (dm.inclusive ? mm.data < dm.value : mm.data <= dm.value) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
              code: km.too_small,
              type: "bigint",
              minimum: dm.value,
              inclusive: dm.inclusive,
              message: dm.message
            }), Um.rC())
          } else if ("max" === dm.kind) {
          (dm.inclusive ? mm.data > dm.value : mm.data >= dm.value) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
            code: km.too_big,
            type: "bigint",
            maximum: dm.value,
            inclusive: dm.inclusive,
            message: dm.message
          }), Um.rC())
        } else "multipleOf" === dm.kind ? mm.data % dm.value !== BigInt(0) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
          code: km.not_multiple_of,
          multipleOf: dm.value,
          message: dm.message
        }), Um.rC()) : Pm.assertNever(dm);
        return {
          status: Um.value,
          value: mm.data
        }
      }
      gte(mm, Hm) {
        return this.setLimit("min", mm, !0, nm.toString(Hm))
      }
      gt(mm, Hm) {
        return this.setLimit("min", mm, !1, nm.toString(Hm))
      }
      lte(mm, Hm) {
        return this.setLimit("max", mm, !0, nm.toString(Hm))
      }
      lt(mm, Hm) {
        return this.setLimit("max", mm, !1, nm.toString(Hm))
      }
      setLimit(mm, Hm, Um, dm) {
        return new DH({
          ...this._def,
          checks: [...this._def.checks, {
            kind: mm,
            value: Hm,
            inclusive: Um,
            message: nm.toString(dm)
          }]
        })
      }
      _addCheck(mm) {
        return new DH({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      positive(mm) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: nm.toString(mm)
        })
      }
      negative(mm) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: nm.toString(mm)
        })
      }
      nonpositive(mm) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: nm.toString(mm)
        })
      }
      nonnegative(mm) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: nm.toString(mm)
        })
      }
      multipleOf(mm, Hm) {
        return this._addCheck({
          kind: "multipleOf",
          value: mm,
          message: nm.toString(Hm)
        })
      }
      get minValue() {
        let mm = null;
        for (const Hm of this._def.checks) "min" === Hm.kind && (null === mm || Hm.value > mm) && (mm = Hm.value);
        return mm
      }
      get maxValue() {
        let mm = null;
        for (const Hm of this._def.checks) "max" === Hm.kind && (null === mm || Hm.value < mm) && (mm = Hm.value);
        return mm
      }
    }
    DH.create = mm => {
      var Hm;
      return new DH({
        checks: [],
        typeName: fH.ZodBigInt,
        coerce: null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.coerce) && void 0 !== Hm && Hm,
        ...Tm(mm)
      })
    };
    class BH extends em {
      _parse(mm) {
        this._def.coerce && (mm.data = Boolean(mm.data));
        if (this._getType(mm) !== bm.boolean) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.boolean,
            received: Hm.parsedType
          }), Km
        }
        return qm(mm.data)
      }
    }
    BH.create = mm => new BH({
      typeName: fH.ZodBoolean,
      coerce: (null === mm || void 0 === mm ? void 0 : mm.coerce) || !1,
      ...Tm(mm)
    });
    class PH extends em {
      _parse(mm) {
        this._def.coerce && (mm.data = new Date(mm.data));
        if (this._getType(mm) !== bm.date) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.date,
            received: Hm.parsedType
          }), Km
        }
        if (isNaN(mm.data.getTime())) {
          return pm(this._getOrReturnCtx(mm), {
            code: km.invalid_date
          }), Km
        }
        const Hm = new Mm;
        let Um;
        for (const dm of this._def.checks) "min" === dm.kind ? mm.data.getTime() < dm.value && (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          code: km.too_small,
          message: dm.message,
          inclusive: !0,
          exact: !1,
          minimum: dm.value,
          type: "date"
        }), Hm.rC()) : "max" === dm.kind ? mm.data.getTime() > dm.value && (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
          code: km.too_big,
          message: dm.message,
          inclusive: !0,
          exact: !1,
          maximum: dm.value,
          type: "date"
        }), Hm.rC()) : Pm.assertNever(dm);
        return {
          status: Hm.value,
          value: new Date(mm.data.getTime())
        }
      }
      _addCheck(mm) {
        return new PH({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      min(mm, Hm) {
        return this._addCheck({
          kind: "min",
          value: mm.getTime(),
          message: nm.toString(Hm)
        })
      }
      max(mm, Hm) {
        return this._addCheck({
          kind: "max",
          value: mm.getTime(),
          message: nm.toString(Hm)
        })
      }
      get minDate() {
        let mm = null;
        for (const Hm of this._def.checks) "min" === Hm.kind && (null === mm || Hm.value > mm) && (mm = Hm.value);
        return null != mm ? new Date(mm) : null
      }
      get maxDate() {
        let mm = null;
        for (const Hm of this._def.checks) "max" === Hm.kind && (null === mm || Hm.value < mm) && (mm = Hm.value);
        return null != mm ? new Date(mm) : null
      }
    }
    PH.create = mm => new PH({
      checks: [],
      coerce: (null === mm || void 0 === mm ? void 0 : mm.coerce) || !1,
      typeName: fH.ZodDate,
      ...Tm(mm)
    });
    class LH extends em {
      _parse(mm) {
        if (this._getType(mm) !== bm.symbol) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.symbol,
            received: Hm.parsedType
          }), Km
        }
        return qm(mm.data)
      }
    }
    LH.create = mm => new LH({
      typeName: fH.ZodSymbol,
      ...Tm(mm)
    });
    class FH extends em {
      _parse(mm) {
        if (this._getType(mm) !== bm.undefined) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.undefined,
            received: Hm.parsedType
          }), Km
        }
        return qm(mm.data)
      }
    }
    FH.create = mm => new FH({
      typeName: fH.ZodUndefined,
      ...Tm(mm)
    });
    class hH extends em {
      _parse(mm) {
        if (this._getType(mm) !== bm.null) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.null,
            received: Hm.parsedType
          }), Km
        }
        return qm(mm.data)
      }
    }
    hH.create = mm => new hH({
      typeName: fH.ZodNull,
      ...Tm(mm)
    });
    class bH extends em {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(mm) {
        return qm(mm.data)
      }
    }
    bH.create = mm => new bH({
      typeName: fH.ZodAny,
      ...Tm(mm)
    });
    class aH extends em {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(mm) {
        return qm(mm.data)
      }
    }
    aH.create = mm => new aH({
      typeName: fH.ZodUnknown,
      ...Tm(mm)
    });
    class kH extends em {
      _parse(mm) {
        const Hm = this._getOrReturnCtx(mm);
        return pm(Hm, {
          code: km.invalid_type,
          expected: bm.never,
          received: Hm.parsedType
        }), Km
      }
    }
    kH.create = mm => new kH({
      typeName: fH.ZodNever,
      ...Tm(mm)
    });
    class RH extends em {
      _parse(mm) {
        if (this._getType(mm) !== bm.undefined) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.void,
            received: Hm.parsedType
          }), Km
        }
        return qm(mm.data)
      }
    }
    RH.create = mm => new RH({
      typeName: fH.ZodVoid,
      ...Tm(mm)
    });
    class lH extends em {
      _parse(mm) {
        const {
          ctx: Hm,
          status: Um
        } = this._processInputParams(mm), dm = this._def;
        if (Hm.parsedType !== bm.array) return pm(Hm, {
          code: km.invalid_type,
          expected: bm.array,
          received: Hm.parsedType
        }), Km;
        if (null !== dm.exactLength) {
          const mm = Hm.data.length > dm.exactLength.value,
            xm = Hm.data.length < dm.exactLength.value;
          (mm || xm) && (pm(Hm, {
            code: mm ? km.too_big : km.too_small,
            minimum: xm ? dm.exactLength.value : void 0,
            maximum: mm ? dm.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: dm.exactLength.message
          }), Um.rC())
        }
        if (null !== dm.minLength && Hm.data.length < dm.minLength.value && (pm(Hm, {
            code: km.too_small,
            minimum: dm.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: dm.minLength.message
          }), Um.rC()), null !== dm.maxLength && Hm.data.length > dm.maxLength.value && (pm(Hm, {
            code: km.too_big,
            maximum: dm.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: dm.maxLength.message
          }), Um.rC()), Hm.common.async) return Promise.all([...Hm.data].map(((mm, Um) => dm.type._parseAsync(new Jm(Hm, mm, Hm.path, Um))))).then((mm => Mm.mergeArray(Um, mm)));
        const xm = [...Hm.data].map(((mm, Um) => dm.type._parseSync(new Jm(Hm, mm, Hm.path, Um))));
        return Mm.mergeArray(Um, xm)
      }
      get element() {
        return this._def.type
      }
      min(mm, Hm) {
        return new lH({
          ...this._def,
          minLength: {
            value: mm,
            message: nm.toString(Hm)
          }
        })
      }
      max(mm, Hm) {
        return new lH({
          ...this._def,
          maxLength: {
            value: mm,
            message: nm.toString(Hm)
          }
        })
      }
      length(mm, Hm) {
        return new lH({
          ...this._def,
          exactLength: {
            value: mm,
            message: nm.toString(Hm)
          }
        })
      }
      nonempty(mm) {
        return this.min(1, mm)
      }
    }

    function IH(mm) {
      if (mm instanceof NH) {
        const Hm = {};
        for (const Um in mm.shape) {
          const dm = mm.shape[Um];
          Hm[Um] = uH.create(IH(dm))
        }
        return new NH({
          ...mm._def,
          shape: () => Hm
        })
      }
      return mm instanceof lH ? new lH({
        ...mm._def,
        type: IH(mm.element)
      }) : mm instanceof uH ? uH.create(IH(mm.unwrap())) : mm instanceof TH ? TH.create(IH(mm.unwrap())) : mm instanceof qH ? qH.create(mm.items.map((mm => IH(mm)))) : mm
    }
    lH.create = (mm, Hm) => new lH({
      type: mm,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: fH.ZodArray,
      ...Tm(Hm)
    });
    class NH extends em {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const mm = this._def.shape(),
          Hm = Pm.objectKeys(mm);
        return this._cached = {
          shape: mm,
          keys: Hm
        }
      }
      _parse(mm) {
        if (this._getType(mm) !== bm.object) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.object,
            received: Hm.parsedType
          }), Km
        }
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm), {
          shape: dm,
          keys: xm
        } = this._getCached(), Am = [];
        if (!(this._def.catchall instanceof kH && "strip" === this._def.unknownKeys))
          for (const Bm in Um.data) xm.includes(Bm) || Am.push(Bm);
        const Dm = [];
        for (const Bm of xm) {
          const mm = dm[Bm],
            Hm = Um.data[Bm];
          Dm.push({
            key: {
              status: "valid",
              value: Bm
            },
            value: mm._parse(new Jm(Um, Hm, Um.path, Bm)),
            alwaysSet: Bm in Um.data
          })
        }
        if (this._def.catchall instanceof kH) {
          const mm = this._def.unknownKeys;
          if ("passthrough" === mm)
            for (const Hm of Am) Dm.push({
              key: {
                status: "valid",
                value: Hm
              },
              value: {
                status: "valid",
                value: Um.data[Hm]
              }
            });
          else if ("strict" === mm) Am.length > 0 && (pm(Um, {
            code: km.unrecognized_keys,
            keys: Am
          }), Hm.rC());
          else if ("strip" !== mm) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const mm = this._def.catchall;
          for (const Hm of Am) {
            const dm = Um.data[Hm];
            Dm.push({
              key: {
                status: "valid",
                value: Hm
              },
              value: mm._parse(new Jm(Um, dm, Um.path, Hm)),
              alwaysSet: Hm in Um.data
            })
          }
        }
        return Um.common.async ? Promise.resolve().then((async () => {
          const mm = [];
          for (const Hm of Dm) {
            const Um = await Hm.key,
              dm = await Hm.value;
            mm.push({
              key: Um,
              value: dm,
              alwaysSet: Hm.alwaysSet
            })
          }
          return mm
        })).then((mm => Mm.mergeObjectSync(Hm, mm))) : Mm.mergeObjectSync(Hm, Dm)
      }
      get shape() {
        return this._def.shape()
      }
      strict(mm) {
        return nm.errToObj, new NH({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== mm ? {
            errorMap: (Hm, Um) => {
              var dm, xm, Am, Dm;
              const Bm = null !== (Am = null === (xm = (dm = this._def).errorMap) || void 0 === xm ? void 0 : xm.call(dm, Hm, Um).message) && void 0 !== Am ? Am : Um.defaultError;
              return "unrecognized_keys" === Hm.code ? {
                message: null !== (Dm = nm.errToObj(mm).message) && void 0 !== Dm ? Dm : Bm
              } : {
                message: Bm
              }
            }
          } : {}
        })
      }
      strip() {
        return new NH({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new NH({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(mm) {
        return new NH({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...mm
          })
        })
      }
      merge(mm) {
        return new NH({
          unknownKeys: mm._def.unknownKeys,
          catchall: mm._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...mm._def.shape()
          }),
          typeName: fH.ZodObject
        })
      }
      setKey(mm, Hm) {
        return this.augment({
          [mm]: Hm
        })
      }
      catchall(mm) {
        return new NH({
          ...this._def,
          catchall: mm
        })
      }
      Mk(mm) {
        const Hm = {};
        return Pm.objectKeys(mm).forEach((Um => {
          mm[Um] && this.shape[Um] && (Hm[Um] = this.shape[Um])
        })), new NH({
          ...this._def,
          shape: () => Hm
        })
      }
      omit(mm) {
        const Hm = {};
        return Pm.objectKeys(this.shape).forEach((Um => {
          mm[Um] || (Hm[Um] = this.shape[Um])
        })), new NH({
          ...this._def,
          shape: () => Hm
        })
      }
      deepPartial() {
        return IH(this)
      }
      partial(mm) {
        const Hm = {};
        return Pm.objectKeys(this.shape).forEach((Um => {
          const dm = this.shape[Um];
          mm && !mm[Um] ? Hm[Um] = dm : Hm[Um] = dm.optional()
        })), new NH({
          ...this._def,
          shape: () => Hm
        })
      }
      required(mm) {
        const Hm = {};
        return Pm.objectKeys(this.shape).forEach((Um => {
          if (mm && !mm[Um]) Hm[Um] = this.shape[Um];
          else {
            let mm = this.shape[Um];
            for (; mm instanceof uH;) mm = mm._def.innerType;
            Hm[Um] = mm
          }
        })), new NH({
          ...this._def,
          shape: () => Hm
        })
      }
      keyof() {
        return CH(Pm.objectKeys(this.shape))
      }
    }
    NH.create = (mm, Hm) => new NH({
      shape: () => mm,
      unknownKeys: "strip",
      catchall: kH.create(),
      typeName: fH.ZodObject,
      ...Tm(Hm)
    }), NH.strictCreate = (mm, Hm) => new NH({
      shape: () => mm,
      unknownKeys: "strict",
      catchall: kH.create(),
      typeName: fH.ZodObject,
      ...Tm(Hm)
    }), NH.lazycreate = (mm, Hm) => new NH({
      shape: mm,
      unknownKeys: "strip",
      catchall: kH.create(),
      typeName: fH.ZodObject,
      ...Tm(Hm)
    });
    class sH extends em {
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm), Um = this._def.options;
        if (Hm.common.async) return Promise.all(Um.map((async mm => {
          const Um = {
            ...Hm,
            common: {
              ...Hm.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await mm._parseAsync({
              data: Hm.data,
              path: Hm.path,
              parent: Um
            }),
            ctx: Um
          }
        }))).then((function(mm) {
          for (const Hm of mm)
            if ("valid" === Hm.result.status) return Hm.result;
          for (const dm of mm)
            if ("rC" === dm.result.status) return Hm.common.issues.push(...dm.ctx.common.issues), dm.result;
          const Um = mm.map((mm => new Rm(mm.ctx.common.issues)));
          return pm(Hm, {
            code: km.invalid_union,
            unionErrors: Um
          }), Km
        }));
        {
          let mm;
          const dm = [];
          for (const Am of Um) {
            const Um = {
                ...Hm,
                common: {
                  ...Hm.common,
                  issues: []
                },
                parent: null
              },
              xm = Am._parseSync({
                data: Hm.data,
                path: Hm.path,
                parent: Um
              });
            if ("valid" === xm.status) return xm;
            "rC" !== xm.status || mm || (mm = {
              result: xm,
              ctx: Um
            }), Um.common.issues.length && dm.push(Um.common.issues)
          }
          if (mm) return Hm.common.issues.push(...mm.ctx.common.issues), mm.result;
          const xm = dm.map((mm => new Rm(mm)));
          return pm(Hm, {
            code: km.invalid_union,
            unionErrors: xm
          }), Km
        }
      }
      get options() {
        return this._def.options
      }
    }
    sH.create = (mm, Hm) => new sH({
      options: mm,
      typeName: fH.ZodUnion,
      ...Tm(Hm)
    });
    const pH = mm => mm instanceof jH ? pH(mm.schema) : mm instanceof JH ? pH(mm.innerType()) : mm instanceof ZH ? [mm.value] : mm instanceof nH ? mm.options : mm instanceof oH ? Pm.objectValues(mm.enum) : mm instanceof eH ? pH(mm._def.innerType) : mm instanceof FH ? [void 0] : mm instanceof hH ? [null] : mm instanceof uH ? [void 0, ...pH(mm.unwrap())] : mm instanceof TH ? [null, ...pH(mm.unwrap())] : mm instanceof yH || mm instanceof VH ? pH(mm.unwrap()) : mm instanceof SH ? pH(mm._def.innerType) : [];
    class MH extends em {
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm);
        if (Hm.parsedType !== bm.object) return pm(Hm, {
          code: km.invalid_type,
          expected: bm.object,
          received: Hm.parsedType
        }), Km;
        const Um = this.discriminator,
          dm = Hm.data[Um],
          xm = this.optionsMap.get(dm);
        return xm ? Hm.common.async ? xm._parseAsync({
          data: Hm.data,
          path: Hm.path,
          parent: Hm
        }) : xm._parseSync({
          data: Hm.data,
          path: Hm.path,
          parent: Hm
        }) : (pm(Hm, {
          code: km.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Um]
        }), Km)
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
      static create(mm, Hm, Um) {
        const dm = new Map;
        for (const xm of Hm) {
          const Hm = pH(xm.shape[mm]);
          if (!Hm.length) throw new Error(`A discriminator value for key \`${mm}\` could not be extracted from all schema options`);
          for (const Um of Hm) {
            if (dm.has(Um)) throw new Error(`Discriminator property ${String(mm)} has duplicate value ${String(Um)}`);
            dm.set(Um, xm)
          }
        }
        return new MH({
          typeName: fH.ZodDiscriminatedUnion,
          discriminator: mm,
          options: Hm,
          optionsMap: dm,
          ...Tm(Um)
        })
      }
    }

    function KH(mm, Hm) {
      const Um = am(mm),
        dm = am(Hm);
      if (mm === Hm) return {
        valid: !0,
        data: mm
      };
      if (Um === bm.object && dm === bm.object) {
        const Um = Pm.objectKeys(Hm),
          dm = Pm.objectKeys(mm).filter((mm => -1 !== Um.indexOf(mm))),
          xm = {
            ...mm,
            ...Hm
          };
        for (const Am of dm) {
          const Um = KH(mm[Am], Hm[Am]);
          if (!Um.valid) return {
            valid: !1
          };
          xm[Am] = Um.data
        }
        return {
          valid: !0,
          data: xm
        }
      }
      if (Um === bm.array && dm === bm.array) {
        if (mm.length !== Hm.length) return {
          valid: !1
        };
        const Um = [];
        for (let dm = 0; dm < mm.length; dm++) {
          const xm = KH(mm[dm], Hm[dm]);
          if (!xm.valid) return {
            valid: !1
          };
          Um.push(xm.data)
        }
        return {
          valid: !0,
          data: Um
        }
      }
      return Um === bm.date && dm === bm.date && +mm === +Hm ? {
        valid: !0,
        data: mm
      } : {
        valid: !1
      }
    }
    class QH extends em {
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm), dm = (mm, dm) => {
          if (cm(mm) || cm(dm)) return Km;
          const xm = KH(mm.value, dm.value);
          return xm.valid ? ((Xm(mm) || Xm(dm)) && Hm.rC(), {
            status: Hm.value,
            value: xm.data
          }) : (pm(Um, {
            code: km.invalid_intersection_types
          }), Km)
        };
        return Um.common.async ? Promise.all([this._def.left._parseAsync({
          data: Um.data,
          path: Um.path,
          parent: Um
        }), this._def.right._parseAsync({
          data: Um.data,
          path: Um.path,
          parent: Um
        })]).then((mm => {
          let [Hm, Um] = mm;
          return dm(Hm, Um)
        })) : dm(this._def.left._parseSync({
          data: Um.data,
          path: Um.path,
          parent: Um
        }), this._def.right._parseSync({
          data: Um.data,
          path: Um.path,
          parent: Um
        }))
      }
    }
    QH.create = (mm, Hm, Um) => new QH({
      left: mm,
      right: Hm,
      typeName: fH.ZodIntersection,
      ...Tm(Um)
    });
    class qH extends em {
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm);
        if (Um.parsedType !== bm.array) return pm(Um, {
          code: km.invalid_type,
          expected: bm.array,
          received: Um.parsedType
        }), Km;
        if (Um.data.length < this._def.items.length) return pm(Um, {
          code: km.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Km;
        !this._def.rest && Um.data.length > this._def.items.length && (pm(Um, {
          code: km.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Hm.rC());
        const dm = [...Um.data].map(((mm, Hm) => {
          const dm = this._def.items[Hm] || this._def.rest;
          return dm ? dm._parse(new Jm(Um, mm, Um.path, Hm)) : null
        })).filter((mm => !!mm));
        return Um.common.async ? Promise.all(dm).then((mm => Mm.mergeArray(Hm, mm))) : Mm.mergeArray(Hm, dm)
      }
      get items() {
        return this._def.items
      }
      rest(mm) {
        return new qH({
          ...this._def,
          rest: mm
        })
      }
    }
    qH.create = (mm, Hm) => {
      if (!Array.isArray(mm)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new qH({
        items: mm,
        typeName: fH.ZodTuple,
        rest: null,
        ...Tm(Hm)
      })
    };
    class cH extends em {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm);
        if (Um.parsedType !== bm.object) return pm(Um, {
          code: km.invalid_type,
          expected: bm.object,
          received: Um.parsedType
        }), Km;
        const dm = [],
          xm = this._def.keyType,
          Am = this._def.valueType;
        for (const Dm in Um.data) dm.push({
          key: xm._parse(new Jm(Um, Dm, Um.path, Dm)),
          value: Am._parse(new Jm(Um, Um.data[Dm], Um.path, Dm)),
          alwaysSet: Dm in Um.data
        });
        return Um.common.async ? Mm.mergeObjectAsync(Hm, dm) : Mm.mergeObjectSync(Hm, dm)
      }
      get element() {
        return this._def.valueType
      }
      static create(mm, Hm, Um) {
        return new cH(Hm instanceof em ? {
          keyType: mm,
          valueType: Hm,
          typeName: fH.ZodRecord,
          ...Tm(Um)
        } : {
          keyType: dH.create(),
          valueType: mm,
          typeName: fH.ZodRecord,
          ...Tm(Hm)
        })
      }
    }
    class vH extends em {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm);
        if (Um.parsedType !== bm.map) return pm(Um, {
          code: km.invalid_type,
          expected: bm.map,
          received: Um.parsedType
        }), Km;
        const dm = this._def.keyType,
          xm = this._def.valueType,
          Am = [...Um.data.entries()].map(((mm, Hm) => {
            let [Am, Dm] = mm;
            return {
              key: dm._parse(new Jm(Um, Am, Um.path, [Hm, "key"])),
              value: xm._parse(new Jm(Um, Dm, Um.path, [Hm, "value"]))
            }
          }));
        if (Um.common.async) {
          const mm = new Map;
          return Promise.resolve().then((async () => {
            for (const Um of Am) {
              const dm = await Um.key,
                xm = await Um.value;
              if ("aborted" === dm.status || "aborted" === xm.status) return Km;
              "rC" !== dm.status && "rC" !== xm.status || Hm.rC(), mm.set(dm.value, xm.value)
            }
            return {
              status: Hm.value,
              value: mm
            }
          }))
        } {
          const mm = new Map;
          for (const Um of Am) {
            const dm = Um.key,
              xm = Um.value;
            if ("aborted" === dm.status || "aborted" === xm.status) return Km;
            "rC" !== dm.status && "rC" !== xm.status || Hm.rC(), mm.set(dm.value, xm.value)
          }
          return {
            status: Hm.value,
            value: mm
          }
        }
      }
    }
    vH.create = (mm, Hm, Um) => new vH({
      valueType: Hm,
      keyType: mm,
      typeName: fH.ZodMap,
      ...Tm(Um)
    });
    class XH extends em {
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm);
        if (Um.parsedType !== bm.set) return pm(Um, {
          code: km.invalid_type,
          expected: bm.set,
          received: Um.parsedType
        }), Km;
        const dm = this._def;
        null !== dm.minSize && Um.data.size < dm.minSize.value && (pm(Um, {
          code: km.too_small,
          minimum: dm.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: dm.minSize.message
        }), Hm.rC()), null !== dm.maxSize && Um.data.size > dm.maxSize.value && (pm(Um, {
          code: km.too_big,
          maximum: dm.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: dm.maxSize.message
        }), Hm.rC());
        const xm = this._def.valueType;

        function Am(mm) {
          const Um = new Set;
          for (const dm of mm) {
            if ("aborted" === dm.status) return Km;
            "rC" === dm.status && Hm.rC(), Um.add(dm.value)
          }
          return {
            status: Hm.value,
            value: Um
          }
        }
        const Dm = [...Um.data.values()].map(((mm, Hm) => xm._parse(new Jm(Um, mm, Um.path, Hm))));
        return Um.common.async ? Promise.all(Dm).then((mm => Am(mm))) : Am(Dm)
      }
      min(mm, Hm) {
        return new XH({
          ...this._def,
          minSize: {
            value: mm,
            message: nm.toString(Hm)
          }
        })
      }
      max(mm, Hm) {
        return new XH({
          ...this._def,
          maxSize: {
            value: mm,
            message: nm.toString(Hm)
          }
        })
      }
      size(mm, Hm) {
        return this.min(mm, Hm).max(mm, Hm)
      }
      nonempty(mm) {
        return this.min(1, mm)
      }
    }
    XH.create = (mm, Hm) => new XH({
      valueType: mm,
      minSize: null,
      maxSize: null,
      typeName: fH.ZodSet,
      ...Tm(Hm)
    });
    class tH extends em {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm);
        if (Hm.parsedType !== bm.function) return pm(Hm, {
          code: km.invalid_type,
          expected: bm.function,
          received: Hm.parsedType
        }), Km;

        function Um(mm, Um) {
          return sm({
            data: mm,
            path: Hm.path,
            errorMaps: [Hm.common.contextualErrorMap, Hm.schemaErrorMap, Nm(), lm].filter((mm => !!mm)),
            issueData: {
              code: km.invalid_arguments,
              argumentsError: Um
            }
          })
        }

        function dm(mm, Um) {
          return sm({
            data: mm,
            path: Hm.path,
            errorMaps: [Hm.common.contextualErrorMap, Hm.schemaErrorMap, Nm(), lm].filter((mm => !!mm)),
            issueData: {
              code: km.invalid_return_type,
              returnTypeError: Um
            }
          })
        }
        const xm = {
            errorMap: Hm.common.contextualErrorMap
          },
          Am = Hm.data;
        if (this._def.returns instanceof zH) {
          const mm = this;
          return qm((async function() {
            for (var Hm = arguments.length, Dm = new Array(Hm), Bm = 0; Bm < Hm; Bm++) Dm[Bm] = arguments[Bm];
            const Pm = new Rm([]),
              Lm = await mm._def.args.parseAsync(Dm, xm).catch((mm => {
                throw Pm.addIssue(Um(Dm, mm)), Pm
              })),
              Fm = await Reflect.apply(Am, this, Lm);
            return await mm._def.returns._def.type.parseAsync(Fm, xm).catch((mm => {
              throw Pm.addIssue(dm(Fm, mm)), Pm
            }))
          }))
        } {
          const mm = this;
          return qm((function() {
            for (var Hm = arguments.length, Dm = new Array(Hm), Bm = 0; Bm < Hm; Bm++) Dm[Bm] = arguments[Bm];
            const Pm = mm._def.args.safeParse(Dm, xm);
            if (!Pm.success) throw new Rm([Um(Dm, Pm.error)]);
            const Lm = Reflect.apply(Am, this, Pm.data),
              Fm = mm._def.returns.safeParse(Lm, xm);
            if (!Fm.success) throw new Rm([dm(Lm, Fm.error)]);
            return Fm.data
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
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return new tH({
          ...this._def,
          args: qH.create(Hm).rest(aH.create())
        })
      }
      returns(mm) {
        return new tH({
          ...this._def,
          returns: mm
        })
      }
      implement(mm) {
        return this.parse(mm)
      }
      strictImplement(mm) {
        return this.parse(mm)
      }
      static create(mm, Hm, Um) {
        return new tH({
          args: mm || qH.create([]).rest(aH.create()),
          returns: Hm || aH.create(),
          typeName: fH.ZodFunction,
          ...Tm(Um)
        })
      }
    }
    class jH extends em {
      get schema() {
        return this._def.getter()
      }
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm);
        return this._def.getter()._parse({
          data: Hm.data,
          path: Hm.path,
          parent: Hm
        })
      }
    }
    jH.create = (mm, Hm) => new jH({
      getter: mm,
      typeName: fH.ZodLazy,
      ...Tm(Hm)
    });
    class ZH extends em {
      _parse(mm) {
        if (mm.data !== this._def.value) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            received: Hm.data,
            code: km.invalid_literal,
            expected: this._def.value
          }), Km
        }
        return {
          status: "valid",
          value: mm.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function CH(mm, Hm) {
      return new nH({
        values: mm,
        typeName: fH.ZodEnum,
        ...Tm(Hm)
      })
    }
    ZH.create = (mm, Hm) => new ZH({
      value: mm,
      typeName: fH.ZodLiteral,
      ...Tm(Hm)
    });
    class nH extends em {
      constructor() {
        super(...arguments), om.set(this, void 0)
      }
      _parse(mm) {
        if ("string" !== typeof mm.data) {
          const Hm = this._getOrReturnCtx(mm),
            Um = this._def.values;
          return pm(Hm, {
            expected: Pm.joinValues(Um),
            received: Hm.parsedType,
            code: km.invalid_type
          }), Km
        }
        if (Zm(this, om) || Cm(this, om, new Set(this._def.values)), !Zm(this, om).has(mm.data)) {
          const Hm = this._getOrReturnCtx(mm),
            Um = this._def.values;
          return pm(Hm, {
            received: Hm.data,
            code: km.invalid_enum_value,
            options: Um
          }), Km
        }
        return qm(mm.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const mm = {};
        for (const Hm of this._def.values) mm[Hm] = Hm;
        return mm
      }
      get Values() {
        const mm = {};
        for (const Hm of this._def.values) mm[Hm] = Hm;
        return mm
      }
      get Enum() {
        const mm = {};
        for (const Hm of this._def.values) mm[Hm] = Hm;
        return mm
      }
      extract(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return nH.create(mm, {
          ...this._def,
          ...Hm
        })
      }
      exclude(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return nH.create(this.options.filter((Hm => !mm.includes(Hm))), {
          ...this._def,
          ...Hm
        })
      }
    }
    om = new WeakMap, nH.create = CH;
    class oH extends em {
      constructor() {
        super(...arguments), zm.set(this, void 0)
      }
      _parse(mm) {
        const Hm = Pm.getValidEnumValues(this._def.values),
          Um = this._getOrReturnCtx(mm);
        if (Um.parsedType !== bm.string && Um.parsedType !== bm.number) {
          const mm = Pm.objectValues(Hm);
          return pm(Um, {
            expected: Pm.joinValues(mm),
            received: Um.parsedType,
            code: km.invalid_type
          }), Km
        }
        if (Zm(this, zm) || Cm(this, zm, new Set(Pm.getValidEnumValues(this._def.values))), !Zm(this, zm).has(mm.data)) {
          const mm = Pm.objectValues(Hm);
          return pm(Um, {
            received: Um.data,
            code: km.invalid_enum_value,
            options: mm
          }), Km
        }
        return qm(mm.data)
      }
      get enum() {
        return this._def.values
      }
    }
    zm = new WeakMap, oH.create = (mm, Hm) => new oH({
      values: mm,
      typeName: fH.ZodNativeEnum,
      ...Tm(Hm)
    });
    class zH extends em {
      unwrap() {
        return this._def.type
      }
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm);
        if (Hm.parsedType !== bm.promise && !1 === Hm.common.async) return pm(Hm, {
          code: km.invalid_type,
          expected: bm.promise,
          received: Hm.parsedType
        }), Km;
        const Um = Hm.parsedType === bm.promise ? Hm.data : Promise.resolve(Hm.data);
        return qm(Um.then((mm => this._def.type.parseAsync(mm, {
          path: Hm.path,
          errorMap: Hm.common.contextualErrorMap
        }))))
      }
    }
    zH.create = (mm, Hm) => new zH({
      type: mm,
      typeName: fH.ZodPromise,
      ...Tm(Hm)
    });
    class JH extends em {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === fH.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm), dm = this._def.effect || null, xm = {
          addIssue: mm => {
            pm(Um, mm), mm.fatal ? Hm.abort() : Hm.rC()
          },
          get path() {
            return Um.path
          }
        };
        if (xm.addIssue = xm.addIssue.bind(xm), "preprocess" === dm.type) {
          const mm = dm.transform(Um.data, xm);
          if (Um.common.async) return Promise.resolve(mm).then((async mm => {
            if ("aborted" === Hm.value) return Km;
            const dm = await this._def.schema._parseAsync({
              data: mm,
              path: Um.path,
              parent: Um
            });
            return "aborted" === dm.status ? Km : "rC" === dm.status || "rC" === Hm.value ? Qm(dm.value) : dm
          }));
          {
            if ("aborted" === Hm.value) return Km;
            const dm = this._def.schema._parseSync({
              data: mm,
              path: Um.path,
              parent: Um
            });
            return "aborted" === dm.status ? Km : "rC" === dm.status || "rC" === Hm.value ? Qm(dm.value) : dm
          }
        }
        if ("refinement" === dm.type) {
          const mm = mm => {
            const Hm = dm.refinement(mm, xm);
            if (Um.common.async) return Promise.resolve(Hm);
            if (Hm instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return mm
          };
          if (!1 === Um.common.async) {
            const dm = this._def.schema._parseSync({
              data: Um.data,
              path: Um.path,
              parent: Um
            });
            return "aborted" === dm.status ? Km : ("rC" === dm.status && Hm.rC(), mm(dm.value), {
              status: Hm.value,
              value: dm.value
            })
          }
          return this._def.schema._parseAsync({
            data: Um.data,
            path: Um.path,
            parent: Um
          }).then((Um => "aborted" === Um.status ? Km : ("rC" === Um.status && Hm.rC(), mm(Um.value).then((() => ({
            status: Hm.value,
            value: Um.value
          }))))))
        }
        if ("transform" === dm.type) {
          if (!1 === Um.common.async) {
            const mm = this._def.schema._parseSync({
              data: Um.data,
              path: Um.path,
              parent: Um
            });
            if (!tm(mm)) return mm;
            const Am = dm.transform(mm.value, xm);
            if (Am instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Hm.value,
              value: Am
            }
          }
          return this._def.schema._parseAsync({
            data: Um.data,
            path: Um.path,
            parent: Um
          }).then((mm => tm(mm) ? Promise.resolve(dm.transform(mm.value, xm)).then((mm => ({
            status: Hm.value,
            value: mm
          }))) : mm))
        }
        Pm.assertNever(dm)
      }
    }
    JH.create = (mm, Hm, Um) => new JH({
      schema: mm,
      typeName: fH.ZodEffects,
      effect: Hm,
      ...Tm(Um)
    }), JH.createWithPreprocess = (mm, Hm, Um) => new JH({
      schema: Hm,
      effect: {
        type: "preprocess",
        transform: mm
      },
      typeName: fH.ZodEffects,
      ...Tm(Um)
    });
    class uH extends em {
      _parse(mm) {
        return this._getType(mm) === bm.undefined ? qm(void 0) : this._def.innerType._parse(mm)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    uH.create = (mm, Hm) => new uH({
      innerType: mm,
      typeName: fH.ZodOptional,
      ...Tm(Hm)
    });
    class TH extends em {
      _parse(mm) {
        return this._getType(mm) === bm.null ? qm(null) : this._def.innerType._parse(mm)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    TH.create = (mm, Hm) => new TH({
      innerType: mm,
      typeName: fH.ZodNullable,
      ...Tm(Hm)
    });
    class eH extends em {
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm);
        let Um = Hm.data;
        return Hm.parsedType === bm.undefined && (Um = this._def.defaultValue()), this._def.innerType._parse({
          data: Um,
          path: Hm.path,
          parent: Hm
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    eH.create = (mm, Hm) => new eH({
      innerType: mm,
      typeName: fH.ZodDefault,
      defaultValue: "function" === typeof Hm.default ? Hm.default : () => Hm.default,
      ...Tm(Hm)
    });
    class SH extends em {
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm), Um = {
          ...Hm,
          common: {
            ...Hm.common,
            issues: []
          }
        }, dm = this._def.innerType._parse({
          data: Um.data,
          path: Um.path,
          parent: {
            ...Um
          }
        });
        return jm(dm) ? dm.then((mm => ({
          status: "valid",
          value: "valid" === mm.status ? mm.value : this._def.catchValue({
            get error() {
              return new Rm(Um.common.issues)
            },
            input: Um.data
          })
        }))) : {
          status: "valid",
          value: "valid" === dm.status ? dm.value : this._def.catchValue({
            get error() {
              return new Rm(Um.common.issues)
            },
            input: Um.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    SH.create = (mm, Hm) => new SH({
      innerType: mm,
      typeName: fH.ZodCatch,
      catchValue: "function" === typeof Hm.catch ? Hm.catch : () => Hm.catch,
      ...Tm(Hm)
    });
    class rH extends em {
      _parse(mm) {
        if (this._getType(mm) !== bm.nan) {
          const Hm = this._getOrReturnCtx(mm);
          return pm(Hm, {
            code: km.invalid_type,
            expected: bm.nan,
            received: Hm.parsedType
          }), Km
        }
        return {
          status: "valid",
          value: mm.data
        }
      }
    }
    rH.create = mm => new rH({
      typeName: fH.ZodNaN,
      ...Tm(mm)
    });
    const gH = Symbol("zod_brand");
    class yH extends em {
      _parse(mm) {
        const {
          ctx: Hm
        } = this._processInputParams(mm), Um = Hm.data;
        return this._def.type._parse({
          data: Um,
          path: Hm.path,
          parent: Hm
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class EH extends em {
      _parse(mm) {
        const {
          status: Hm,
          ctx: Um
        } = this._processInputParams(mm);
        if (Um.common.async) {
          return (async () => {
            const mm = await this._def.in._parseAsync({
              data: Um.data,
              path: Um.path,
              parent: Um
            });
            return "aborted" === mm.status ? Km : "rC" === mm.status ? (Hm.rC(), Qm(mm.value)) : this._def.out._parseAsync({
              data: mm.value,
              path: Um.path,
              parent: Um
            })
          })()
        } {
          const mm = this._def.in._parseSync({
            data: Um.data,
            path: Um.path,
            parent: Um
          });
          return "aborted" === mm.status ? Km : "rC" === mm.status ? (Hm.rC(), {
            status: "rC",
            value: mm.value
          }) : this._def.out._parseSync({
            data: mm.value,
            path: Um.path,
            parent: Um
          })
        }
      }
      static create(mm, Hm) {
        return new EH({
          in: mm,
          out: Hm,
          typeName: fH.ZodPipeline
        })
      }
    }
    class VH extends em {
      _parse(mm) {
        const Hm = this._def.innerType._parse(mm),
          Um = mm => (tm(mm) && (mm.value = Object.freeze(mm.value)), mm);
        return jm(Hm) ? Hm.then((mm => Um(mm))) : Um(Hm)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function WH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Um = arguments.length > 2 ? arguments[2] : void 0;
      return mm ? bH.create().superRefine(((dm, xm) => {
        var Am, Dm;
        if (!mm(dm)) {
          const mm = "function" === typeof Hm ? Hm(dm) : "string" === typeof Hm ? {
              message: Hm
            } : Hm,
            Bm = null === (Dm = null !== (Am = mm.fatal) && void 0 !== Am ? Am : Um) || void 0 === Dm || Dm,
            Pm = "string" === typeof mm ? {
              message: mm
            } : mm;
          xm.addIssue({
            code: "custom",
            ...Pm,
            fatal: Bm
          })
        }
      })) : bH.create()
    }
    VH.create = (mm, Hm) => new VH({
      innerType: mm,
      typeName: fH.ZodReadonly,
      ...Tm(Hm)
    });
    const OH = {
      object: NH.lazycreate
    };
    var fH;
    ! function(mm) {
      mm.ZodString = "ZodString", mm.ZodNumber = "ZodNumber", mm.ZodNaN = "ZodNaN", mm.ZodBigInt = "ZodBigInt", mm.ZodBoolean = "ZodBoolean", mm.ZodDate = "ZodDate", mm.ZodSymbol = "ZodSymbol", mm.ZodUndefined = "ZodUndefined", mm.ZodNull = "ZodNull", mm.ZodAny = "ZodAny", mm.ZodUnknown = "ZodUnknown", mm.ZodNever = "ZodNever", mm.ZodVoid = "ZodVoid", mm.ZodArray = "ZodArray", mm.ZodObject = "ZodObject", mm.ZodUnion = "ZodUnion", mm.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", mm.ZodIntersection = "ZodIntersection", mm.ZodTuple = "ZodTuple", mm.ZodRecord = "ZodRecord", mm.ZodMap = "ZodMap", mm.ZodSet = "ZodSet", mm.ZodFunction = "ZodFunction", mm.ZodLazy = "ZodLazy", mm.ZodLiteral = "ZodLiteral", mm.ZodEnum = "ZodEnum", mm.ZodEffects = "ZodEffects", mm.ZodNativeEnum = "ZodNativeEnum", mm.ZodOptional = "ZodOptional", mm.ZodNullable = "ZodNullable", mm.ZodDefault = "ZodDefault", mm.ZodCatch = "ZodCatch", mm.ZodPromise = "ZodPromise", mm.ZodBranded = "ZodBranded", mm.ZodPipeline = "ZodPipeline", mm.ZodReadonly = "ZodReadonly"
    }(fH || (fH = {}));
    const GH = dH.create,
      wH = AH.create,
      YH = rH.create,
      iH = DH.create,
      mU = BH.create,
      HU = PH.create,
      UU = LH.create,
      dU = FH.create,
      xU = hH.create,
      AU = bH.create,
      DU = aH.create,
      BU = kH.create,
      PU = RH.create,
      LU = lH.create,
      FU = NH.create,
      hU = NH.strictCreate,
      bU = sH.create,
      aU = MH.create,
      kU = QH.create,
      RU = qH.create,
      lU = cH.create,
      IU = vH.create,
      NU = XH.create,
      sU = tH.create,
      pU = jH.create,
      MU = ZH.create,
      KU = nH.create,
      QU = oH.create,
      qU = zH.create,
      cU = JH.create,
      vU = uH.create,
      XU = TH.create,
      tU = JH.createWithPreprocess,
      jU = EH.create,
      ZU = {
        string: mm => dH.create({
          ...mm,
          coerce: !0
        }),
        number: mm => AH.create({
          ...mm,
          coerce: !0
        }),
        boolean: mm => BH.create({
          ...mm,
          coerce: !0
        }),
        bigint: mm => DH.create({
          ...mm,
          coerce: !0
        }),
        date: mm => PH.create({
          ...mm,
          coerce: !0
        })
      },
      CU = Km;
    var nU, oU = Object.freeze({
        __proto__: null,
        defaultErrorMap: lm,
        setErrorMap: function(mm) {
          Im = mm
        },
        getErrorMap: Nm,
        makeIssue: sm,
        EMPTY_PATH: [],
        addIssueToContext: pm,
        ParseStatus: Mm,
        INVALID: Km,
        DIRTY: Qm,
        OK: qm,
        isAborted: cm,
        isDirty: Xm,
        isValid: tm,
        isAsync: jm,
        get util() {
          return Pm
        },
        get objectUtil() {
          return Lm
        },
        ZodParsedType: bm,
        getParsedType: am,
        ZodType: em,
        datetimeRegex: HH,
        ZodString: dH,
        ZodNumber: AH,
        ZodBigInt: DH,
        ZodBoolean: BH,
        ZodDate: PH,
        ZodSymbol: LH,
        ZodUndefined: FH,
        ZodNull: hH,
        ZodAny: bH,
        ZodUnknown: aH,
        ZodNever: kH,
        ZodVoid: RH,
        ZodArray: lH,
        ZodObject: NH,
        ZodUnion: sH,
        ZodDiscriminatedUnion: MH,
        ZodIntersection: QH,
        ZodTuple: qH,
        ZodRecord: cH,
        ZodMap: vH,
        ZodSet: XH,
        ZodFunction: tH,
        ZodLazy: jH,
        ZodLiteral: ZH,
        ZodEnum: nH,
        ZodNativeEnum: oH,
        ZodPromise: zH,
        ZodEffects: JH,
        ZodTransformer: JH,
        ZodOptional: uH,
        ZodNullable: TH,
        ZodDefault: eH,
        ZodCatch: SH,
        ZodNaN: rH,
        BRAND: gH,
        ZodBranded: yH,
        ZodPipeline: EH,
        ZodReadonly: VH,
        custom: WH,
        Schema: em,
        ZodSchema: em,
        late: OH,
        get ZodFirstPartyTypeKind() {
          return fH
        },
        coerce: ZU,
        any: AU,
        array: LU,
        bigint: iH,
        boolean: mU,
        date: HU,
        discriminatedUnion: aU,
        effect: cU,
        enum: KU,
        function: sU,
        instanceof: function(mm) {
          return WH((Hm => Hm instanceof mm), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${mm.name}`
          })
        },
        intersection: kU,
        lazy: pU,
        literal: MU,
        map: IU,
        nan: YH,
        nativeEnum: QU,
        never: BU,
        null: xU,
        nullable: XU,
        number: wH,
        object: FU,
        oboolean: () => mU().optional(),
        onumber: () => wH().optional(),
        optional: vU,
        ostring: () => GH().optional(),
        pipeline: jU,
        preprocess: tU,
        promise: qU,
        record: lU,
        set: NU,
        strictObject: hU,
        string: GH,
        symbol: UU,
        transformer: cU,
        tuple: RU,
        undefined: dU,
        union: bU,
        unknown: DU,
        void: PU,
        NEVER: CU,
        ZodIssueCode: km,
        quotelessJson: mm => JSON.stringify(mm, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Rm
      }),
      zU = {
        exports: {}
      };
    var JU = (nU || (nU = 1, function(mm) {
        var Hm = function(mm) {
          var Um = 1e7,
            dm = 9007199254740992,
            xm = bm(dm),
            Am = "0123456789abcdefghijklmnopqrstuvwxyz",
            Dm = "function" === typeof BigInt;

          function Bm(mm, Hm, Um, dm) {
            return "undefined" === typeof mm ? Bm[0] : "undefined" === typeof Hm || 10 === +Hm && !Um ? Ym(mm) : Wm(mm, Hm, Um, dm)
          }

          function Pm(mm, Hm) {
            this.value = mm, this.sign = Hm, this.isSmall = !1
          }

          function Lm(mm) {
            this.value = mm, this.sign = mm < 0, this.isSmall = !0
          }

          function Fm(mm) {
            this.value = mm
          }

          function hm(mm) {
            return -dm < mm && mm < dm
          }

          function bm(mm) {
            return mm < 1e7 ? [mm] : mm < 1e14 ? [mm % 1e7, Math.floor(mm / 1e7)] : [mm % 1e7, Math.floor(mm / 1e7) % 1e7, Math.floor(mm / 1e14)]
          }

          function am(mm) {
            km(mm);
            var Hm = mm.length;
            if (Hm < 4 && Cm(mm, xm) < 0) switch (Hm) {
              case 0:
                return 0;
              case 1:
                return mm[0];
              case 2:
                return mm[0] + mm[1] * Um;
              default:
                return mm[0] + (mm[1] + mm[2] * Um) * Um
            }
            return mm
          }

          function km(mm) {
            for (var Hm = mm.length; 0 === mm[--Hm];);
            mm.length = Hm + 1
          }

          function Rm(mm) {
            for (var Hm = new Array(mm), Um = -1; ++Um < mm;) Hm[Um] = 0;
            return Hm
          }

          function lm(mm) {
            return mm > 0 ? Math.floor(mm) : Math.ceil(mm)
          }

          function Im(mm, Hm) {
            var dm, xm, Am = mm.length,
              Dm = Hm.length,
              Bm = new Array(Am),
              Pm = 0,
              Lm = Um;
            for (xm = 0; xm < Dm; xm++) Pm = (dm = mm[xm] + Hm[xm] + Pm) >= Lm ? 1 : 0, Bm[xm] = dm - Pm * Lm;
            for (; xm < Am;) Pm = (dm = mm[xm] + Pm) === Lm ? 1 : 0, Bm[xm++] = dm - Pm * Lm;
            return Pm > 0 && Bm.push(Pm), Bm
          }

          function Nm(mm, Hm) {
            return mm.length >= Hm.length ? Im(mm, Hm) : Im(Hm, mm)
          }

          function sm(mm, Hm) {
            var dm, xm, Am = mm.length,
              Dm = new Array(Am),
              Bm = Um;
            for (xm = 0; xm < Am; xm++) dm = mm[xm] - Bm + Hm, Hm = Math.floor(dm / Bm), Dm[xm] = dm - Hm * Bm, Hm += 1;
            for (; Hm > 0;) Dm[xm++] = Hm % Bm, Hm = Math.floor(Hm / Bm);
            return Dm
          }

          function pm(mm, Hm) {
            var dm, xm, Am = mm.length,
              Dm = Hm.length,
              Bm = new Array(Am),
              Pm = 0,
              Lm = Um;
            for (dm = 0; dm < Dm; dm++)(xm = mm[dm] - Pm - Hm[dm]) < 0 ? (xm += Lm, Pm = 1) : Pm = 0, Bm[dm] = xm;
            for (dm = Dm; dm < Am; dm++) {
              if (!((xm = mm[dm] - Pm) < 0)) {
                Bm[dm++] = xm;
                break
              }
              xm += Lm, Bm[dm] = xm
            }
            for (; dm < Am; dm++) Bm[dm] = mm[dm];
            return km(Bm), Bm
          }

          function Mm(mm, Hm, dm) {
            var xm, Am, Dm = mm.length,
              Bm = new Array(Dm),
              Fm = -Hm,
              hm = Um;
            for (xm = 0; xm < Dm; xm++) Am = mm[xm] + Fm, Fm = Math.floor(Am / hm), Am %= hm, Bm[xm] = Am < 0 ? Am + hm : Am;
            return "number" === typeof(Bm = am(Bm)) ? (dm && (Bm = -Bm), new Lm(Bm)) : new Pm(Bm, dm)
          }

          function Km(mm, Hm) {
            var dm, xm, Am, Dm, Bm = mm.length,
              Pm = Hm.length,
              Lm = Rm(Bm + Pm),
              Fm = Um;
            for (Am = 0; Am < Bm; ++Am) {
              Dm = mm[Am];
              for (var hm = 0; hm < Pm; ++hm) dm = Dm * Hm[hm] + Lm[Am + hm], xm = Math.floor(dm / Fm), Lm[Am + hm] = dm - xm * Fm, Lm[Am + hm + 1] += xm
            }
            return km(Lm), Lm
          }

          function Qm(mm, Hm) {
            var dm, xm, Am = mm.length,
              Dm = new Array(Am),
              Bm = Um,
              Pm = 0;
            for (xm = 0; xm < Am; xm++) dm = mm[xm] * Hm + Pm, Pm = Math.floor(dm / Bm), Dm[xm] = dm - Pm * Bm;
            for (; Pm > 0;) Dm[xm++] = Pm % Bm, Pm = Math.floor(Pm / Bm);
            return Dm
          }

          function qm(mm, Hm) {
            for (var Um = []; Hm-- > 0;) Um.push(0);
            return Um.concat(mm)
          }

          function cm(mm, Hm) {
            var Um = Math.max(mm.length, Hm.length);
            if (Um <= 30) return Km(mm, Hm);
            Um = Math.ceil(Um / 2);
            var dm = mm.slice(Um),
              xm = mm.slice(0, Um),
              Am = Hm.slice(Um),
              Dm = Hm.slice(0, Um),
              Bm = cm(xm, Dm),
              Pm = cm(dm, Am),
              Lm = cm(Nm(xm, dm), Nm(Dm, Am)),
              Fm = Nm(Nm(Bm, qm(pm(pm(Lm, Bm), Pm), Um)), qm(Pm, 2 * Um));
            return km(Fm), Fm
          }

          function Xm(mm, Hm, dm) {
            return new Pm(mm < Um ? Qm(Hm, mm) : Km(Hm, bm(mm)), dm)
          }

          function tm(mm) {
            var Hm, dm, xm, Am, Dm = mm.length,
              Bm = Rm(Dm + Dm),
              Pm = Um;
            for (xm = 0; xm < Dm; xm++) {
              dm = 0 - (Am = mm[xm]) * Am;
              for (var Lm = xm; Lm < Dm; Lm++) Hm = Am * mm[Lm] * 2 + Bm[xm + Lm] + dm, dm = Math.floor(Hm / Pm), Bm[xm + Lm] = Hm - dm * Pm;
              Bm[xm + Dm] = dm
            }
            return km(Bm), Bm
          }

          function jm(mm, Hm) {
            var dm, xm, Am, Dm, Bm = mm.length,
              Pm = Rm(Bm),
              Lm = Um;
            for (Am = 0, dm = Bm - 1; dm >= 0; --dm) Am = (Dm = Am * Lm + mm[dm]) - (xm = lm(Dm / Hm)) * Hm, Pm[dm] = 0 | xm;
            return [Pm, 0 | Am]
          }

          function Zm(mm, Hm) {
            var dm, xm = Ym(Hm);
            if (Dm) return [new Fm(mm.value / xm.value), new Fm(mm.value % xm.value)];
            var Am, hm = mm.value,
              Im = xm.value;
            if (0 === Im) throw new Error("Cannot divide by zero");
            if (mm.isSmall) return xm.isSmall ? [new Lm(lm(hm / Im)), new Lm(hm % Im)] : [Bm[0], mm];
            if (xm.isSmall) {
              if (1 === Im) return [mm, Bm[0]];
              if (-1 == Im) return [mm.negate(), Bm[0]];
              var Nm = Math.abs(Im);
              if (Nm < Um) {
                Am = am((dm = jm(hm, Nm))[0]);
                var sm = dm[1];
                return mm.sign && (sm = -sm), "number" === typeof Am ? (mm.sign !== xm.sign && (Am = -Am), [new Lm(Am), new Lm(sm)]) : [new Pm(Am, mm.sign !== xm.sign), new Lm(sm)]
              }
              Im = bm(Nm)
            }
            var Mm = Cm(hm, Im);
            if (-1 === Mm) return [Bm[0], mm];
            if (0 === Mm) return [Bm[mm.sign === xm.sign ? 1 : -1], Bm[0]];
            dm = hm.length + Im.length <= 200 ? function(mm, Hm) {
              var dm, xm, Am, Dm, Bm, Pm, Lm, Fm = mm.length,
                hm = Hm.length,
                bm = Um,
                km = Rm(Hm.length),
                lm = Hm[hm - 1],
                Im = Math.ceil(bm / (2 * lm)),
                Nm = Qm(mm, Im),
                sm = Qm(Hm, Im);
              for (Nm.length <= Fm && Nm.push(0), sm.push(0), lm = sm[hm - 1], xm = Fm - hm; xm >= 0; xm--) {
                for (dm = bm - 1, Nm[xm + hm] !== lm && (dm = Math.floor((Nm[xm + hm] * bm + Nm[xm + hm - 1]) / lm)), Am = 0, Dm = 0, Pm = sm.length, Bm = 0; Bm < Pm; Bm++) Am += dm * sm[Bm], Lm = Math.floor(Am / bm), Dm += Nm[xm + Bm] - (Am - Lm * bm), Am = Lm, Dm < 0 ? (Nm[xm + Bm] = Dm + bm, Dm = -1) : (Nm[xm + Bm] = Dm, Dm = 0);
                for (; 0 !== Dm;) {
                  for (dm -= 1, Am = 0, Bm = 0; Bm < Pm; Bm++)(Am += Nm[xm + Bm] - bm + sm[Bm]) < 0 ? (Nm[xm + Bm] = Am + bm, Am = 0) : (Nm[xm + Bm] = Am, Am = 1);
                  Dm += Am
                }
                km[xm] = dm
              }
              return Nm = jm(Nm, Im)[0], [am(km), am(Nm)]
            }(hm, Im) : function(mm, Hm) {
              for (var dm, xm, Am, Dm, Bm, Pm = mm.length, Lm = Hm.length, Fm = [], hm = [], bm = Um; Pm;)
                if (hm.unshift(mm[--Pm]), km(hm), Cm(hm, Hm) < 0) Fm.push(0);
                else {
                  Am = hm[(xm = hm.length) - 1] * bm + hm[xm - 2], Dm = Hm[Lm - 1] * bm + Hm[Lm - 2], xm > Lm && (Am = (Am + 1) * bm), dm = Math.ceil(Am / Dm);
                  do {
                    if (Cm(Bm = Qm(Hm, dm), hm) <= 0) break;
                    dm--
                  } while (dm);
                  Fm.push(dm), hm = pm(hm, Bm)
                } return Fm.reverse(), [am(Fm), am(hm)]
            }(hm, Im), Am = dm[0];
            var Km = mm.sign !== xm.sign,
              qm = dm[1],
              cm = mm.sign;
            return "number" === typeof Am ? (Km && (Am = -Am), Am = new Lm(Am)) : Am = new Pm(Am, Km), "number" === typeof qm ? (cm && (qm = -qm), qm = new Lm(qm)) : qm = new Pm(qm, cm), [Am, qm]
          }

          function Cm(mm, Hm) {
            if (mm.length !== Hm.length) return mm.length > Hm.length ? 1 : -1;
            for (var Um = mm.length - 1; Um >= 0; Um--)
              if (mm[Um] !== Hm[Um]) return mm[Um] > Hm[Um] ? 1 : -1;
            return 0
          }

          function nm(mm) {
            var Hm = mm.abs();
            return !Hm.isUnit() && (!!(Hm.equals(2) || Hm.equals(3) || Hm.equals(5)) || !(Hm.isEven() || Hm.isDivisibleBy(3) || Hm.isDivisibleBy(5)) && (!!Hm.lesser(49) || void 0))
          }

          function om(mm, Um) {
            for (var dm, xm, Am, Dm = mm.prev(), Bm = Dm, Pm = 0; Bm.isEven();) Bm = Bm.divide(2), Pm++;
            mm: for (xm = 0; xm < Um.length; xm++)
              if (!mm.lesser(Um[xm]) && !(Am = Hm(Um[xm]).modPow(Bm, mm)).isUnit() && !Am.equals(Dm)) {
                for (dm = Pm - 1; 0 != dm; dm--) {
                  if ((Am = Am.square().mod(mm)).isUnit()) return !1;
                  if (Am.equals(Dm)) continue mm
                }
                return !1
              }
            return !0
          }
          Pm.prototype = Object.create(Bm.prototype), Lm.prototype = Object.create(Bm.prototype), Fm.prototype = Object.create(Bm.prototype), Pm.prototype.add = function(mm) {
            var Hm = Ym(mm);
            if (this.sign !== Hm.sign) return this.subtract(Hm.negate());
            var Um = this.value,
              dm = Hm.value;
            return Hm.isSmall ? new Pm(sm(Um, Math.abs(dm)), this.sign) : new Pm(Nm(Um, dm), this.sign)
          }, Pm.prototype.plus = Pm.prototype.add, Lm.prototype.add = function(mm) {
            var Hm = Ym(mm),
              Um = this.value;
            if (Um < 0 !== Hm.sign) return this.subtract(Hm.negate());
            var dm = Hm.value;
            if (Hm.isSmall) {
              if (hm(Um + dm)) return new Lm(Um + dm);
              dm = bm(Math.abs(dm))
            }
            return new Pm(sm(dm, Math.abs(Um)), Um < 0)
          }, Lm.prototype.plus = Lm.prototype.add, Fm.prototype.add = function(mm) {
            return new Fm(this.value + Ym(mm).value)
          }, Fm.prototype.plus = Fm.prototype.add, Pm.prototype.subtract = function(mm) {
            var Hm = Ym(mm);
            if (this.sign !== Hm.sign) return this.add(Hm.negate());
            var Um = this.value,
              dm = Hm.value;
            return Hm.isSmall ? Mm(Um, Math.abs(dm), this.sign) : function(mm, Hm, Um) {
              var dm;
              return Cm(mm, Hm) >= 0 ? dm = pm(mm, Hm) : (dm = pm(Hm, mm), Um = !Um), "number" === typeof(dm = am(dm)) ? (Um && (dm = -dm), new Lm(dm)) : new Pm(dm, Um)
            }(Um, dm, this.sign)
          }, Pm.prototype.minus = Pm.prototype.subtract, Lm.prototype.subtract = function(mm) {
            var Hm = Ym(mm),
              Um = this.value;
            if (Um < 0 !== Hm.sign) return this.add(Hm.negate());
            var dm = Hm.value;
            return Hm.isSmall ? new Lm(Um - dm) : Mm(dm, Math.abs(Um), Um >= 0)
          }, Lm.prototype.minus = Lm.prototype.subtract, Fm.prototype.subtract = function(mm) {
            return new Fm(this.value - Ym(mm).value)
          }, Fm.prototype.minus = Fm.prototype.subtract, Pm.prototype.negate = function() {
            return new Pm(this.value, !this.sign)
          }, Lm.prototype.negate = function() {
            var mm = this.sign,
              Hm = new Lm(-this.value);
            return Hm.sign = !mm, Hm
          }, Fm.prototype.negate = function() {
            return new Fm(-this.value)
          }, Pm.prototype.abs = function() {
            return new Pm(this.value, !1)
          }, Lm.prototype.abs = function() {
            return new Lm(Math.abs(this.value))
          }, Fm.prototype.abs = function() {
            return new Fm(this.value >= 0 ? this.value : -this.value)
          }, Pm.prototype.multiply = function(mm) {
            var Hm, dm, xm, Am = Ym(mm),
              Dm = this.value,
              Lm = Am.value,
              Fm = this.sign !== Am.sign;
            if (Am.isSmall) {
              if (0 === Lm) return Bm[0];
              if (1 === Lm) return this;
              if (-1 === Lm) return this.negate();
              if ((Hm = Math.abs(Lm)) < Um) return new Pm(Qm(Dm, Hm), Fm);
              Lm = bm(Hm)
            }
            return dm = Dm.length, xm = Lm.length, new Pm(-.012 * dm - .012 * xm + 15e-6 * dm * xm > 0 ? cm(Dm, Lm) : Km(Dm, Lm), Fm)
          }, Pm.prototype.times = Pm.prototype.multiply, Lm.prototype._multiplyBySmall = function(mm) {
            return hm(mm.value * this.value) ? new Lm(mm.value * this.value) : Xm(Math.abs(mm.value), bm(Math.abs(this.value)), this.sign !== mm.sign)
          }, Pm.prototype._multiplyBySmall = function(mm) {
            return 0 === mm.value ? Bm[0] : 1 === mm.value ? this : -1 === mm.value ? this.negate() : Xm(Math.abs(mm.value), this.value, this.sign !== mm.sign)
          }, Lm.prototype.multiply = function(mm) {
            return Ym(mm)._multiplyBySmall(this)
          }, Lm.prototype.times = Lm.prototype.multiply, Fm.prototype.multiply = function(mm) {
            return new Fm(this.value * Ym(mm).value)
          }, Fm.prototype.times = Fm.prototype.multiply, Pm.prototype.square = function() {
            return new Pm(tm(this.value), !1)
          }, Lm.prototype.square = function() {
            var mm = this.value * this.value;
            return hm(mm) ? new Lm(mm) : new Pm(tm(bm(Math.abs(this.value))), !1)
          }, Fm.prototype.square = function(mm) {
            return new Fm(this.value * this.value)
          }, Pm.prototype.divmod = function(mm) {
            var Hm = Zm(this, mm);
            return {
              quotient: Hm[0],
              remainder: Hm[1]
            }
          }, Fm.prototype.divmod = Lm.prototype.divmod = Pm.prototype.divmod, Pm.prototype.divide = function(mm) {
            return Zm(this, mm)[0]
          }, Fm.prototype.over = Fm.prototype.divide = function(mm) {
            return new Fm(this.value / Ym(mm).value)
          }, Lm.prototype.over = Lm.prototype.divide = Pm.prototype.over = Pm.prototype.divide, Pm.prototype.mod = function(mm) {
            return Zm(this, mm)[1]
          }, Fm.prototype.mod = Fm.prototype.remainder = function(mm) {
            return new Fm(this.value % Ym(mm).value)
          }, Lm.prototype.remainder = Lm.prototype.mod = Pm.prototype.remainder = Pm.prototype.mod, Pm.prototype.pow = function(mm) {
            var Hm, Um, dm, xm = Ym(mm),
              Am = this.value,
              Dm = xm.value;
            if (0 === Dm) return Bm[1];
            if (0 === Am) return Bm[0];
            if (1 === Am) return Bm[1];
            if (-1 === Am) return xm.isEven() ? Bm[1] : Bm[-1];
            if (xm.sign) return Bm[0];
            if (!xm.isSmall) throw new Error("The exponent " + xm.toString() + " is too large.");
            if (this.isSmall && hm(Hm = Math.pow(Am, Dm))) return new Lm(lm(Hm));
            for (Um = this, dm = Bm[1]; !0 & Dm && (dm = dm.times(Um), --Dm), 0 !== Dm;) Dm /= 2, Um = Um.square();
            return dm
          }, Lm.prototype.pow = Pm.prototype.pow, Fm.prototype.pow = function(mm) {
            var Hm = Ym(mm),
              Um = this.value,
              dm = Hm.value,
              xm = BigInt(0),
              Am = BigInt(1),
              Dm = BigInt(2);
            if (dm === xm) return Bm[1];
            if (Um === xm) return Bm[0];
            if (Um === Am) return Bm[1];
            if (Um === BigInt(-1)) return Hm.isEven() ? Bm[1] : Bm[-1];
            if (Hm.isNegative()) return new Fm(xm);
            for (var Pm = this, Lm = Bm[1];
              (dm & Am) === Am && (Lm = Lm.times(Pm), --dm), dm !== xm;) dm /= Dm, Pm = Pm.square();
            return Lm
          }, Pm.prototype.modPow = function(mm, Hm) {
            if (mm = Ym(mm), (Hm = Ym(Hm)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Um = Bm[1],
              dm = this.mod(Hm);
            for (mm.isNegative() && (mm = mm.multiply(Bm[-1]), dm = dm.modInv(Hm)); mm.isPositive();) {
              if (dm.isZero()) return Bm[0];
              mm.isOdd() && (Um = Um.multiply(dm).mod(Hm)), mm = mm.divide(2), dm = dm.square().mod(Hm)
            }
            return Um
          }, Fm.prototype.modPow = Lm.prototype.modPow = Pm.prototype.modPow, Pm.prototype.compareAbs = function(mm) {
            var Hm = Ym(mm),
              Um = this.value,
              dm = Hm.value;
            return Hm.isSmall ? 1 : Cm(Um, dm)
          }, Lm.prototype.compareAbs = function(mm) {
            var Hm = Ym(mm),
              Um = Math.abs(this.value),
              dm = Hm.value;
            return Hm.isSmall ? Um === (dm = Math.abs(dm)) ? 0 : Um > dm ? 1 : -1 : -1
          }, Fm.prototype.compareAbs = function(mm) {
            var Hm = this.value,
              Um = Ym(mm).value;
            return (Hm = Hm >= 0 ? Hm : -Hm) === (Um = Um >= 0 ? Um : -Um) ? 0 : Hm > Um ? 1 : -1
          }, Pm.prototype.compare = function(mm) {
            if (mm === 1 / 0) return -1;
            if (mm === -1 / 0) return 1;
            var Hm = Ym(mm),
              Um = this.value,
              dm = Hm.value;
            return this.sign !== Hm.sign ? Hm.sign ? 1 : -1 : Hm.isSmall ? this.sign ? -1 : 1 : Cm(Um, dm) * (this.sign ? -1 : 1)
          }, Pm.prototype.compareTo = Pm.prototype.compare, Lm.prototype.compare = function(mm) {
            if (mm === 1 / 0) return -1;
            if (mm === -1 / 0) return 1;
            var Hm = Ym(mm),
              Um = this.value,
              dm = Hm.value;
            return Hm.isSmall ? Um == dm ? 0 : Um > dm ? 1 : -1 : Um < 0 !== Hm.sign ? Um < 0 ? -1 : 1 : Um < 0 ? 1 : -1
          }, Lm.prototype.compareTo = Lm.prototype.compare, Fm.prototype.compare = function(mm) {
            if (mm === 1 / 0) return -1;
            if (mm === -1 / 0) return 1;
            var Hm = this.value,
              Um = Ym(mm).value;
            return Hm === Um ? 0 : Hm > Um ? 1 : -1
          }, Fm.prototype.compareTo = Fm.prototype.compare, Pm.prototype.equals = function(mm) {
            return 0 === this.compare(mm)
          }, Fm.prototype.eq = Fm.prototype.equals = Lm.prototype.eq = Lm.prototype.equals = Pm.prototype.eq = Pm.prototype.equals, Pm.prototype.notEquals = function(mm) {
            return 0 !== this.compare(mm)
          }, Fm.prototype.neq = Fm.prototype.notEquals = Lm.prototype.neq = Lm.prototype.notEquals = Pm.prototype.neq = Pm.prototype.notEquals, Pm.prototype.greater = function(mm) {
            return this.compare(mm) > 0
          }, Fm.prototype.gt = Fm.prototype.greater = Lm.prototype.gt = Lm.prototype.greater = Pm.prototype.gt = Pm.prototype.greater, Pm.prototype.lesser = function(mm) {
            return this.compare(mm) < 0
          }, Fm.prototype.lt = Fm.prototype.lesser = Lm.prototype.lt = Lm.prototype.lesser = Pm.prototype.lt = Pm.prototype.lesser, Pm.prototype.greaterOrEquals = function(mm) {
            return this.compare(mm) >= 0
          }, Fm.prototype.geq = Fm.prototype.greaterOrEquals = Lm.prototype.geq = Lm.prototype.greaterOrEquals = Pm.prototype.geq = Pm.prototype.greaterOrEquals, Pm.prototype.lesserOrEquals = function(mm) {
            return this.compare(mm) <= 0
          }, Fm.prototype.leq = Fm.prototype.lesserOrEquals = Lm.prototype.leq = Lm.prototype.lesserOrEquals = Pm.prototype.leq = Pm.prototype.lesserOrEquals, Pm.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Lm.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Fm.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Pm.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Lm.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Fm.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Pm.prototype.isPositive = function() {
            return !this.sign
          }, Lm.prototype.isPositive = function() {
            return this.value > 0
          }, Fm.prototype.isPositive = Lm.prototype.isPositive, Pm.prototype.isNegative = function() {
            return this.sign
          }, Lm.prototype.isNegative = function() {
            return this.value < 0
          }, Fm.prototype.isNegative = Lm.prototype.isNegative, Pm.prototype.isUnit = function() {
            return !1
          }, Lm.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Fm.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Pm.prototype.isZero = function() {
            return !1
          }, Lm.prototype.isZero = function() {
            return 0 === this.value
          }, Fm.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Pm.prototype.isDivisibleBy = function(mm) {
            var Hm = Ym(mm);
            return !Hm.isZero() && (!!Hm.isUnit() || (0 === Hm.compareAbs(2) ? this.isEven() : this.mod(Hm).isZero()))
          }, Fm.prototype.isDivisibleBy = Lm.prototype.isDivisibleBy = Pm.prototype.isDivisibleBy, Pm.prototype.isPrime = function(Um) {
            var dm = nm(this);
            if (dm !== mm) return dm;
            var xm = this.abs(),
              Am = xm.bitLength();
            if (Am <= 64) return om(xm, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Dm = Math.log(2) * Am.toJSNumber(), Bm = Math.ceil(!0 === Um ? 2 * Math.pow(Dm, 2) : Dm), Pm = [], Lm = 0; Lm < Bm; Lm++) Pm.push(Hm(Lm + 2));
            return om(xm, Pm)
          }, Fm.prototype.isPrime = Lm.prototype.isPrime = Pm.prototype.isPrime, Pm.prototype.isProbablePrime = function(Um, dm) {
            var xm = nm(this);
            if (xm !== mm) return xm;
            for (var Am = this.abs(), Dm = Um === mm ? 5 : Um, Bm = [], Pm = 0; Pm < Dm; Pm++) Bm.push(Hm.randBetween(2, Am.minus(2), dm));
            return om(Am, Bm)
          }, Fm.prototype.isProbablePrime = Lm.prototype.isProbablePrime = Pm.prototype.isProbablePrime, Pm.prototype.modInv = function(mm) {
            for (var Um, dm, xm, Am = Hm.zero, Dm = Hm.one, Bm = Ym(mm), Pm = this.abs(); !Pm.isZero();) Um = Bm.divide(Pm), dm = Am, xm = Bm, Am = Dm, Bm = Pm, Dm = dm.subtract(Um.multiply(Dm)), Pm = xm.subtract(Um.multiply(Pm));
            if (!Bm.isUnit()) throw new Error(this.toString() + " and " + mm.toString() + " are not co-prime");
            return -1 === Am.compare(0) && (Am = Am.add(mm)), this.isNegative() ? Am.negate() : Am
          }, Fm.prototype.modInv = Lm.prototype.modInv = Pm.prototype.modInv, Pm.prototype.next = function() {
            var mm = this.value;
            return this.sign ? Mm(mm, 1, this.sign) : new Pm(sm(mm, 1), this.sign)
          }, Lm.prototype.next = function() {
            var mm = this.value;
            return mm + 1 < dm ? new Lm(mm + 1) : new Pm(xm, !1)
          }, Fm.prototype.next = function() {
            return new Fm(this.value + BigInt(1))
          }, Pm.prototype.prev = function() {
            var mm = this.value;
            return this.sign ? new Pm(sm(mm, 1), !0) : Mm(mm, 1, this.sign)
          }, Lm.prototype.prev = function() {
            var mm = this.value;
            return mm - 1 > -dm ? new Lm(mm - 1) : new Pm(xm, !0)
          }, Fm.prototype.prev = function() {
            return new Fm(this.value - BigInt(1))
          };
          for (var zm = [1]; 2 * zm[zm.length - 1] <= Um;) zm.push(2 * zm[zm.length - 1]);
          var Jm = zm.length,
            um = zm[Jm - 1];

          function Tm(mm) {
            return Math.abs(mm) <= Um
          }

          function em(mm, Um, dm) {
            Um = Ym(Um);
            for (var xm = mm.isNegative(), Am = Um.isNegative(), Dm = xm ? mm.not() : mm, Bm = Am ? Um.not() : Um, Pm = 0, Lm = 0, Fm = null, hm = null, bm = []; !Dm.isZero() || !Bm.isZero();) Pm = (Fm = Zm(Dm, um))[1].toJSNumber(), xm && (Pm = um - 1 - Pm), Lm = (hm = Zm(Bm, um))[1].toJSNumber(), Am && (Lm = um - 1 - Lm), Dm = Fm[0], Bm = hm[0], bm.push(dm(Pm, Lm));
            for (var am = 0 !== dm(xm ? 1 : 0, Am ? 1 : 0) ? Hm(-1) : Hm(0), km = bm.length - 1; km >= 0; km -= 1) am = am.multiply(um).add(Hm(bm[km]));
            return am
          }
          Pm.prototype.shiftLeft = function(mm) {
            var Hm = Ym(mm).toJSNumber();
            if (!Tm(Hm)) throw new Error(String(Hm) + " is too large for shifting.");
            if (Hm < 0) return this.shiftRight(-Hm);
            var Um = this;
            if (Um.isZero()) return Um;
            for (; Hm >= Jm;) Um = Um.multiply(um), Hm -= Jm - 1;
            return Um.multiply(zm[Hm])
          }, Fm.prototype.shiftLeft = Lm.prototype.shiftLeft = Pm.prototype.shiftLeft, Pm.prototype.shiftRight = function(mm) {
            var Hm, Um = Ym(mm).toJSNumber();
            if (!Tm(Um)) throw new Error(String(Um) + " is too large for shifting.");
            if (Um < 0) return this.shiftLeft(-Um);
            for (var dm = this; Um >= Jm;) {
              if (dm.isZero() || dm.isNegative() && dm.isUnit()) return dm;
              dm = (Hm = Zm(dm, um))[1].isNegative() ? Hm[0].prev() : Hm[0], Um -= Jm - 1
            }
            return (Hm = Zm(dm, zm[Um]))[1].isNegative() ? Hm[0].prev() : Hm[0]
          }, Fm.prototype.shiftRight = Lm.prototype.shiftRight = Pm.prototype.shiftRight, Pm.prototype.not = function() {
            return this.negate().prev()
          }, Fm.prototype.not = Lm.prototype.not = Pm.prototype.not, Pm.prototype.and = function(mm) {
            return em(this, mm, (function(mm, Hm) {
              return mm & Hm
            }))
          }, Fm.prototype.and = Lm.prototype.and = Pm.prototype.and, Pm.prototype.or = function(mm) {
            return em(this, mm, (function(mm, Hm) {
              return mm | Hm
            }))
          }, Fm.prototype.or = Lm.prototype.or = Pm.prototype.or, Pm.prototype.xor = function(mm) {
            return em(this, mm, (function(mm, Hm) {
              return mm ^ Hm
            }))
          }, Fm.prototype.xor = Lm.prototype.xor = Pm.prototype.xor;
          var Sm = 1 << 30;

          function rm(mm) {
            var Hm = mm.value,
              dm = "number" === typeof Hm ? Hm | Sm : "bigint" === typeof Hm ? Hm | BigInt(Sm) : Hm[0] + Hm[1] * Um | 1073758208;
            return dm & -dm
          }

          function gm(mm, Um) {
            if (Um.compareTo(mm) <= 0) {
              var dm = gm(mm, Um.square(Um)),
                xm = dm.p,
                Am = dm.e,
                Dm = xm.multiply(Um);
              return Dm.compareTo(mm) <= 0 ? {
                p: Dm,
                e: 2 * Am + 1
              } : {
                p: xm,
                e: 2 * Am
              }
            }
            return {
              p: Hm(1),
              e: 0
            }
          }

          function ym(mm, Hm) {
            return mm = Ym(mm), Hm = Ym(Hm), mm.greater(Hm) ? mm : Hm
          }

          function Em(mm, Hm) {
            return mm = Ym(mm), Hm = Ym(Hm), mm.lesser(Hm) ? mm : Hm
          }

          function Vm(mm, Hm) {
            if (mm = Ym(mm).abs(), Hm = Ym(Hm).abs(), mm.equals(Hm)) return mm;
            if (mm.isZero()) return Hm;
            if (Hm.isZero()) return mm;
            for (var Um, dm, xm = Bm[1]; mm.isEven() && Hm.isEven();) Um = Em(rm(mm), rm(Hm)), mm = mm.divide(Um), Hm = Hm.divide(Um), xm = xm.multiply(Um);
            for (; mm.isEven();) mm = mm.divide(rm(mm));
            do {
              for (; Hm.isEven();) Hm = Hm.divide(rm(Hm));
              mm.greater(Hm) && (dm = Hm, Hm = mm, mm = dm), Hm = Hm.subtract(mm)
            } while (!Hm.isZero());
            return xm.isUnit() ? mm : mm.multiply(xm)
          }
          Pm.prototype.bitLength = function() {
            var mm = this;
            return mm.compareTo(Hm(0)) < 0 && (mm = mm.negate().subtract(Hm(1))), 0 === mm.compareTo(Hm(0)) ? Hm(0) : Hm(gm(mm, Hm(2)).e).add(Hm(1))
          }, Fm.prototype.bitLength = Lm.prototype.bitLength = Pm.prototype.bitLength;
          var Wm = function(mm, Hm, Um, dm) {
            Um = Um || Am, mm = String(mm), dm || (mm = mm.toLowerCase(), Um = Um.toLowerCase());
            var xm, Dm = mm.length,
              Bm = Math.abs(Hm),
              Pm = {};
            for (xm = 0; xm < Um.length; xm++) Pm[Um[xm]] = xm;
            for (xm = 0; xm < Dm; xm++)
              if ("-" !== (hm = mm[xm]) && hm in Pm && Pm[hm] >= Bm) {
                if ("1" === hm && 1 === Bm) continue;
                throw new Error(hm + " is not a valid digit in base " + Hm + ".")
              } Hm = Ym(Hm);
            var Lm = [],
              Fm = "-" === mm[0];
            for (xm = Fm ? 1 : 0; xm < mm.length; xm++) {
              var hm;
              if ((hm = mm[xm]) in Pm) Lm.push(Ym(Pm[hm]));
              else {
                if ("<" !== hm) throw new Error(hm + " is not a valid character");
                var bm = xm;
                do {
                  xm++
                } while (">" !== mm[xm] && xm < mm.length);
                Lm.push(Ym(mm.slice(bm + 1, xm)))
              }
            }
            return Om(Lm, Hm, Fm)
          };

          function Om(mm, Hm, Um) {
            var dm, xm = Bm[0],
              Am = Bm[1];
            for (dm = mm.length - 1; dm >= 0; dm--) xm = xm.add(mm[dm].times(Am)), Am = Am.times(Hm);
            return Um ? xm.negate() : xm
          }

          function fm(mm, Um) {
            if ((Um = Hm(Um)).isZero()) {
              if (mm.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Um.equals(-1)) {
              if (mm.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (mm.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-mm.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var dm = Array.apply(null, Array(mm.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return dm.unshift([1]), {
                value: [].concat.apply([], dm),
                isNegative: !1
              }
            }
            var xm = !1;
            if (mm.isNegative() && Um.isPositive() && (xm = !0, mm = mm.abs()), Um.isUnit()) return mm.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(mm.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: xm
            };
            for (var Am, Dm = [], Bm = mm; Bm.isNegative() || Bm.compareAbs(Um) >= 0;) {
              Am = Bm.divmod(Um), Bm = Am.quotient;
              var Pm = Am.remainder;
              Pm.isNegative() && (Pm = Um.minus(Pm).abs(), Bm = Bm.next()), Dm.push(Pm.toJSNumber())
            }
            return Dm.push(Bm.toJSNumber()), {
              value: Dm.reverse(),
              isNegative: xm
            }
          }

          function Gm(mm, Hm, Um) {
            var dm = fm(mm, Hm);
            return (dm.isNegative ? "-" : "") + dm.value.map((function(mm) {
              return function(mm, Hm) {
                return mm < (Hm = Hm || Am).length ? Hm[mm] : "<" + mm + ">"
              }(mm, Um)
            })).join("")
          }

          function wm(mm) {
            if (hm(+mm)) {
              var Hm = +mm;
              if (Hm === lm(Hm)) return Dm ? new Fm(BigInt(Hm)) : new Lm(Hm);
              throw new Error("Invalid integer: " + mm)
            }
            var Um = "-" === mm[0];
            Um && (mm = mm.slice(1));
            var dm = mm.split(/e/i);
            if (dm.length > 2) throw new Error("Invalid integer: " + dm.join("e"));
            if (2 === dm.length) {
              var xm = dm[1];
              if ("+" === xm[0] && (xm = xm.slice(1)), (xm = +xm) !== lm(xm) || !hm(xm)) throw new Error("Invalid integer: " + xm + " is not a valid exponent.");
              var Am = dm[0],
                Bm = Am.indexOf(".");
              if (Bm >= 0 && (xm -= Am.length - Bm - 1, Am = Am.slice(0, Bm) + Am.slice(Bm + 1)), xm < 0) throw new Error("Cannot include negative exponent part for integers");
              mm = Am += new Array(xm + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(mm)) throw new Error("Invalid integer: " + mm);
            if (Dm) return new Fm(BigInt(Um ? "-" + mm : mm));
            for (var bm = [], am = mm.length, Rm = am - 7; am > 0;) bm.push(+mm.slice(Rm, am)), (Rm -= 7) < 0 && (Rm = 0), am -= 7;
            return km(bm), new Pm(bm, Um)
          }

          function Ym(mm) {
            return "number" === typeof mm ? function(mm) {
              if (Dm) return new Fm(BigInt(mm));
              if (hm(mm)) {
                if (mm !== lm(mm)) throw new Error(mm + " is not an integer.");
                return new Lm(mm)
              }
              return wm(mm.toString())
            }(mm) : "string" === typeof mm ? wm(mm) : "bigint" === typeof mm ? new Fm(mm) : mm
          }
          Pm.prototype.toArray = function(mm) {
            return fm(this, mm)
          }, Lm.prototype.toArray = function(mm) {
            return fm(this, mm)
          }, Fm.prototype.toArray = function(mm) {
            return fm(this, mm)
          }, Pm.prototype.toString = function(Hm, Um) {
            if (Hm === mm && (Hm = 10), 10 !== Hm || Um) return Gm(this, Hm, Um);
            for (var dm, xm = this.value, Am = xm.length, Dm = String(xm[--Am]); --Am >= 0;) dm = String(xm[Am]), Dm += "0000000".slice(dm.length) + dm;
            return (this.sign ? "-" : "") + Dm
          }, Lm.prototype.toString = function(Hm, Um) {
            return Hm === mm && (Hm = 10), 10 != Hm || Um ? Gm(this, Hm, Um) : String(this.value)
          }, Fm.prototype.toString = Lm.prototype.toString, Fm.prototype.toJSON = Pm.prototype.toJSON = Lm.prototype.toJSON = function() {
            return this.toString()
          }, Pm.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Pm.prototype.toJSNumber = Pm.prototype.valueOf, Lm.prototype.valueOf = function() {
            return this.value
          }, Lm.prototype.toJSNumber = Lm.prototype.valueOf, Fm.prototype.valueOf = Fm.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var im = 0; im < 1e3; im++) Bm[im] = Ym(im), im > 0 && (Bm[-im] = Ym(-im));
          return Bm.one = Bm[1], Bm.zero = Bm[0], Bm.minusOne = Bm[-1], Bm.max = ym, Bm.min = Em, Bm.gcd = Vm, Bm.lcm = function(mm, Hm) {
            return mm = Ym(mm).abs(), Hm = Ym(Hm).abs(), mm.divide(Vm(mm, Hm)).multiply(Hm)
          }, Bm.isInstance = function(mm) {
            return mm instanceof Pm || mm instanceof Lm || mm instanceof Fm
          }, Bm.randBetween = function(mm, Hm, dm) {
            mm = Ym(mm), Hm = Ym(Hm);
            var xm = dm || Math.random,
              Am = Em(mm, Hm),
              Dm = ym(mm, Hm).subtract(Am).add(1);
            if (Dm.isSmall) return Am.add(Math.floor(xm() * Dm));
            for (var Pm = fm(Dm, Um).value, Lm = [], Fm = !0, hm = 0; hm < Pm.length; hm++) {
              var bm = Fm ? Pm[hm] + (hm + 1 < Pm.length ? Pm[hm + 1] / Um : 0) : Um,
                am = lm(xm() * bm);
              Lm.push(am), am < Pm[hm] && (Fm = !1)
            }
            return Am.add(Bm.fromArray(Lm, Um, !1))
          }, Bm.fromArray = function(mm, Hm, Um) {
            return Om(mm.map(Ym), Ym(Hm || 10), Um)
          }, Bm
        }();
        mm.hasOwnProperty("exports") && (mm.exports = Hm)
      }(zU)), zU.exports),
      uU = Am(JU);

    function TU(mm, Hm, Um) {
      let dm = 0;
      for (let xm = 0; xm < Um; xm++) {
        const Um = mm[Hm + xm];
        if (void 0 === Um) break;
        dm += Um * 16 ** xm
      }
      return dm
    }

    function eU(mm) {
      const Hm = [];
      for (let Um = 0; Um < mm.length; Um++) {
        let dm = Number(mm[Um]);
        for (let mm = 0; dm || mm < Hm.length; mm++) dm += 10 * (Hm[mm] || 0), Hm[mm] = dm % 16, dm = (dm - Hm[mm]) / 16
      }
      return Hm
    }
    class SU {
      static fromString(mm) {
        return new SU(function(mm) {
          const Hm = eU(mm),
            Um = Array(4);
          for (let dm = 0; dm < 4; dm++) Um[3 - dm] = TU(Hm, 4 * dm, 4);
          return Um
        }(mm), mm)
      }
      static fromBit(mm) {
        const Hm = Array(4),
          Um = Math.floor(mm / 16);
        for (let dm = 0; dm < 4; dm++) Hm[3 - dm] = dm === Um ? 1 << mm - 16 * Um : 0;
        return new SU(Hm)
      }
      constructor(mm, Hm) {
        this.parts = mm, this.str = Hm
      }
      and(mm) {
        let {
          parts: Hm
        } = mm;
        return new SU(this.parts.map(((mm, Um) => mm & Hm[Um])))
      }
      or(mm) {
        let {
          parts: Hm
        } = mm;
        return new SU(this.parts.map(((mm, Um) => mm | Hm[Um])))
      }
      xor(mm) {
        let {
          parts: Hm
        } = mm;
        return new SU(this.parts.map(((mm, Um) => mm ^ Hm[Um])))
      }
      not() {
        return new SU(this.parts.map((mm => ~mm)))
      }
      equals(mm) {
        let {
          parts: Hm
        } = mm;
        return this.parts.every(((mm, Um) => mm === Hm[Um]))
      }
      toString() {
        if (null != this.str) return this.str;
        const mm = new Array(16);
        return this.parts.forEach(((Hm, Um) => {
          const dm = eU(Hm.toString());
          for (let xm = 0; xm < 4; xm++) mm[xm + 4 * Um] = dm[3 - xm] || 0
        })), this.str = uU.fromArray(mm, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const rU = function() {
      try {
        return BigInt, !0
      } catch (mm) {
        return !1
      }
    }();
    rU && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const gU = {},
      yU = rU ? function(mm) {
        return BigInt(mm)
      } : function(mm) {
        return mm instanceof SU ? mm : ("number" === typeof mm && (mm = mm.toString()), null != gU[mm] || (gU[mm] = SU.fromString(mm)), gU[mm])
      },
      EU = yU(0),
      VU = rU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU)
      } : function() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU).and(mm)
      },
      WU = rU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU)
      } : function() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU).or(mm)
      },
      OU = rU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU)
      } : function() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU).xor(mm)
      },
      fU = rU ? function(mm, Hm) {
        return mm === Hm
      } : function(mm, Hm) {
        return null == mm || null == Hm ? mm == Hm : mm.equals(Hm)
      };
    var GU, wU, YU, iU, md = {
      combine: function() {
        let mm = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Hm = 1; Hm < arguments.length; Hm++) mm = WU(mm, Hm < 0 || arguments.length <= Hm ? void 0 : arguments[Hm]);
        return mm
      },
      add: function(mm, Hm) {
        return Hm === EU ? mm : WU(mm, Hm)
      },
      remove: function(mm, Hm) {
        return Hm === EU ? mm : OU(mm, VU(mm, Hm))
      },
      filter: VU,
      invert: rU ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU).not()
      },
      has: function(mm, Hm) {
        return fU(VU(mm, Hm), Hm)
      },
      hasAny: function(mm, Hm) {
        return !fU(VU(mm, Hm), EU)
      },
      equals: fU,
      deserialize: yU,
      getFlag: rU ? function(mm) {
        return BigInt(1) << BigInt(mm)
      } : function(mm) {
        return SU.fromBit(mm)
      }
    };
    ! function(mm) {
      mm[mm.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", mm[mm.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", mm[mm.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", mm[mm.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", mm[mm.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", mm[mm.RATELIMITED = 4002] = "RATELIMITED", mm[mm.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", mm[mm.INVALID_VERSION = 4004] = "INVALID_VERSION", mm[mm.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(GU || (GU = {})),
    function(mm) {
      mm[mm.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", mm[mm.INVALID_COMMAND = 4002] = "INVALID_COMMAND", mm[mm.INVALID_GUILD = 4003] = "INVALID_GUILD", mm[mm.INVALID_EVENT = 4004] = "INVALID_EVENT", mm[mm.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", mm[mm.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", mm[mm.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", mm[mm.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", mm[mm.INVALID_TOKEN = 4009] = "INVALID_TOKEN", mm[mm.INVALID_USER = 4010] = "INVALID_USER"
    }(wU || (wU = {})),
    function(mm) {
      mm.LANDSCAPE = "landscape", mm.PORTRAIT = "portrait"
    }(YU || (YU = {})),
    function(mm) {
      mm.MOBILE = "mobile", mm.DESKTOP = "desktop"
    }(iU || (iU = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: md.getFlag(0),
      KICK_MEMBERS: md.getFlag(1),
      BAN_MEMBERS: md.getFlag(2),
      ADMINISTRATOR: md.getFlag(3),
      MANAGE_CHANNELS: md.getFlag(4),
      MANAGE_GUILD: md.getFlag(5),
      ADD_REACTIONS: md.getFlag(6),
      VIEW_AUDIT_LOG: md.getFlag(7),
      PRIORITY_SPEAKER: md.getFlag(8),
      STREAM: md.getFlag(9),
      VIEW_CHANNEL: md.getFlag(10),
      SEND_MESSAGES: md.getFlag(11),
      SEND_TTS_MESSAGES: md.getFlag(12),
      MANAGE_MESSAGES: md.getFlag(13),
      EMBED_LINKS: md.getFlag(14),
      ATTACH_FILES: md.getFlag(15),
      READ_MESSAGE_HISTORY: md.getFlag(16),
      MENTION_EVERYONE: md.getFlag(17),
      USE_EXTERNAL_EMOJIS: md.getFlag(18),
      VIEW_GUILD_INSIGHTS: md.getFlag(19),
      CONNECT: md.getFlag(20),
      SPEAK: md.getFlag(21),
      MUTE_MEMBERS: md.getFlag(22),
      DEAFEN_MEMBERS: md.getFlag(23),
      MOVE_MEMBERS: md.getFlag(24),
      USE_VAD: md.getFlag(25),
      CHANGE_NICKNAME: md.getFlag(26),
      MANAGE_NICKNAMES: md.getFlag(27),
      MANAGE_ROLES: md.getFlag(28),
      MANAGE_WEBHOOKS: md.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: md.getFlag(30),
      USE_APPLICATION_COMMANDS: md.getFlag(31),
      REQUEST_TO_SPEAK: md.getFlag(32),
      MANAGE_EVENTS: md.getFlag(33),
      MANAGE_THREADS: md.getFlag(34),
      CREATE_PUBLIC_THREADS: md.getFlag(35),
      CREATE_PRIVATE_THREADS: md.getFlag(36),
      USE_EXTERNAL_STICKERS: md.getFlag(37),
      SEND_MESSAGES_IN_THREADS: md.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: md.getFlag(39),
      MODERATE_MEMBERS: md.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: md.getFlag(41),
      USE_SOUNDBOARD: md.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: md.getFlag(43),
      CREATE_EVENTS: md.getFlag(44),
      USE_EXTERNAL_SOUNDS: md.getFlag(45),
      SEND_VOICE_MESSAGES: md.getFlag(46),
      SEND_POLLS: md.getFlag(49),
      USE_EXTERNAL_APPS: md.getFlag(50)
    });

    function Hd(mm) {
      return tU((Hm => {
        var Um;
        const [dm] = null !== (Um = Object.entries(mm).find((mm => {
          let [, Um] = mm;
          return Um === Hm
        }))) && void 0 !== Um ? Um : [];
        return null != Hm && void 0 === dm ? mm.UNHANDLED : Hm
      }), GH().or(wH()))
    }

    function Ud(mm) {
      const Hm = WH().transform((Hm => {
        const Um = mm.safeParse(Hm);
        return Um.success ? Um.data : mm._def.defaultValue()
      }));
      return Hm.overlayType = mm, Hm
    }
    const dd = oU.object({
        image_url: oU.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      xd = oU.object({
        mediaUrl: oU.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Ad = oU.object({
        access_token: oU.union([oU.string(), oU.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      Dd = oU.object({
        access_token: oU.string(),
        user: oU.object({
          username: oU.string(),
          discriminator: oU.string(),
          id: oU.string(),
          avatar: oU.union([oU.string(), oU.null()]).optional(),
          public_flags: oU.number(),
          global_name: oU.union([oU.string(), oU.null()]).optional()
        }),
        scopes: oU.array(Ud(oU.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(oU.literal(-1)).default(-1))),
        expires: oU.string(),
        application: oU.object({
          description: oU.string(),
          icon: oU.union([oU.string(), oU.null()]).optional(),
          id: oU.string(),
          rpc_origins: oU.array(oU.string()).optional(),
          name: oU.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Bd = oU.object({
        participants: oU.array(oU.object({
          id: oU.string(),
          username: oU.string(),
          global_name: oU.union([oU.string(), oU.null()]).optional(),
          discriminator: oU.string(),
          avatar: oU.union([oU.string(), oU.null()]).optional(),
          flags: oU.number(),
          bot: oU.boolean(),
          avatar_decoration_data: oU.union([oU.object({
            asset: oU.union([oU.string(), oU.null()]).optional(),
            skuId: oU.string().optional(),
            expiresAt: oU.number().optional()
          }), oU.null()]).optional(),
          premium_type: oU.union([oU.number(), oU.null()]).optional(),
          nickname: oU.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Pd = oU.object({
        command: oU.string(),
        options: oU.array(oU.object({
          name: oU.string(),
          value: oU.string()
        })).optional(),
        content: oU.string().max(2e3).optional(),
        require_launch_channel: oU.boolean().optional(),
        preview_image: oU.object({
          height: oU.number(),
          url: oU.string(),
          width: oU.number()
        }).optional(),
        components: oU.array(oU.object({
          type: oU.literal(1),
          components: oU.array(oU.object({
            type: oU.literal(2),
            style: oU.number().gte(1).lte(5),
            label: oU.string().max(80).optional(),
            custom_id: oU.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: oU.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Ld = oU.object({
        success: oU.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Fd = oU.object({
        custom_id: oU.string().max(64).optional(),
        message: oU.string().max(1e3),
        link_id: oU.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      hd = oU.object({
        success: oU.boolean(),
        didCopyLink: oU.boolean(),
        didSendMessage: oU.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      bd = oU.object({
        relationships: oU.array(oU.object({
          type: oU.number(),
          user: oU.object({
            id: oU.string(),
            username: oU.string(),
            global_name: oU.union([oU.string(), oU.null()]).optional(),
            discriminator: oU.string(),
            avatar: oU.union([oU.string(), oU.null()]).optional(),
            flags: oU.number(),
            bot: oU.boolean(),
            avatar_decoration_data: oU.union([oU.object({
              asset: oU.union([oU.string(), oU.null()]).optional(),
              skuId: oU.string().optional(),
              expiresAt: oU.number().optional()
            }), oU.null()]).optional(),
            premium_type: oU.union([oU.number(), oU.null()]).optional()
          }),
          presence: oU.object({
            status: oU.string(),
            activity: oU.union([oU.object({
              session_id: oU.string().optional(),
              type: oU.number().optional(),
              name: oU.string(),
              url: oU.union([oU.string(), oU.null()]).optional(),
              application_id: oU.string().optional(),
              status_display_type: oU.number().optional(),
              state: oU.string().optional(),
              state_url: oU.string().optional(),
              details: oU.string().optional(),
              details_url: oU.string().optional(),
              emoji: oU.union([oU.object({
                name: oU.string(),
                id: oU.union([oU.string(), oU.null()]).optional(),
                animated: oU.union([oU.boolean(), oU.null()]).optional()
              }), oU.null()]).optional(),
              assets: oU.object({
                large_image: oU.string().optional(),
                large_text: oU.string().optional(),
                large_url: oU.string().optional(),
                small_image: oU.string().optional(),
                small_text: oU.string().optional(),
                small_url: oU.string().optional()
              }).optional(),
              timestamps: oU.object({
                start: oU.number().optional(),
                end: oU.number().optional()
              }).optional(),
              party: oU.object({
                id: oU.string().optional(),
                size: oU.array(oU.number()).min(2).max(2).optional(),
                privacy: oU.number().optional()
              }).optional(),
              secrets: oU.object({
                match: oU.string().optional(),
                join: oU.string().optional()
              }).optional(),
              sync_id: oU.string().optional(),
              created_at: oU.number().optional(),
              instance: oU.boolean().optional(),
              flags: oU.number().optional(),
              metadata: oU.object({}).optional(),
              platform: oU.string().optional(),
              supported_platforms: oU.array(oU.string()).optional(),
              buttons: oU.array(oU.string()).optional(),
              hangStatus: oU.string().optional()
            }), oU.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      kd = oU.object({
        user_id: oU.string(),
        content: oU.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Rd = oU.object({
        id: oU.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ld = oU.union([oU.object({
        id: oU.string(),
        username: oU.string(),
        global_name: oU.union([oU.string(), oU.null()]).optional(),
        discriminator: oU.string(),
        avatar: oU.union([oU.string(), oU.null()]).optional(),
        flags: oU.number(),
        bot: oU.boolean(),
        avatar_decoration_data: oU.union([oU.object({
          asset: oU.union([oU.string(), oU.null()]).optional(),
          skuId: oU.string().optional(),
          expiresAt: oU.number().optional()
        }), oU.null()]).optional(),
        premium_type: oU.union([oU.number(), oU.null()]).optional()
      }), oU.null()]),
      Id = oU.object({
        quest_id: oU.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Nd = oU.object({
        quest_id: oU.string(),
        is_enrolled: oU.boolean(),
        enrolled_at: oU.union([oU.string(), oU.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      sd = oU.object({
        quest_id: oU.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      pd = oU.object({
        success: oU.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Md = oU.object({
        quest_id: oU.string(),
        enrolled_at: oU.union([oU.string(), oU.null()]).optional(),
        completed_at: oU.union([oU.string(), oU.null()]).optional(),
        external_cta_url: oU.string()
      }).describe('Response for "GET_QUEST" Command'),
      Kd = oU.object({
        ticket: oU.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Qd;
    ! function(mm) {
      mm.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", mm.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", mm.AUTHENTICATE = "AUTHENTICATE", mm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", mm.SHARE_INTERACTION = "SHARE_INTERACTION", mm.SHARE_LINK = "SHARE_LINK", mm.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", mm.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", mm.GET_USER = "GET_USER", mm.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", mm.QUEST_START_TIMER = "QUEST_START_TIMER", mm.GET_QUEST = "GET_QUEST", mm.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Qd || (Qd = {}));
    const qd = oU.object({}).optional().nullable(),
      cd = oU.void(),
      vd = {
        [Qd.INITIATE_IMAGE_UPLOAD]: {
          request: cd,
          response: dd
        },
        [Qd.OPEN_SHARE_MOMENT_DIALOG]: {
          request: xd,
          response: qd
        },
        [Qd.AUTHENTICATE]: {
          request: Ad,
          response: Dd
        },
        [Qd.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: cd,
          response: Bd
        },
        [Qd.SHARE_INTERACTION]: {
          request: Pd,
          response: Ld
        },
        [Qd.SHARE_LINK]: {
          request: Fd,
          response: hd
        },
        [Qd.GET_RELATIONSHIPS]: {
          request: cd,
          response: bd
        },
        [Qd.INVITE_USER_EMBEDDED]: {
          request: kd,
          response: qd
        },
        [Qd.GET_USER]: {
          request: Rd,
          response: ld
        },
        [Qd.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Id,
          response: Nd
        },
        [Qd.QUEST_START_TIMER]: {
          request: sd,
          response: pd
        },
        [Qd.GET_QUEST]: {
          request: cd,
          response: Md
        },
        [Qd.REQUEST_PROXY_TICKET_REFRESH]: {
          request: cd,
          response: Kd
        }
      },
      Xd = "DISPATCH";
    var td;
    ! function(mm) {
      mm.AUTHORIZE = "AUTHORIZE", mm.GET_GUILDS = "GET_GUILDS", mm.GET_GUILD = "GET_GUILD", mm.GET_CHANNEL = "GET_CHANNEL", mm.GET_CHANNELS = "GET_CHANNELS", mm.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", mm.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", mm.SUBSCRIBE = "SUBSCRIBE", mm.UNSUBSCRIBE = "UNSUBSCRIBE", mm.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", mm.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", mm.SET_ACTIVITY = "SET_ACTIVITY", mm.GET_SKUS = "GET_SKUS", mm.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", mm.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", mm.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", mm.START_PURCHASE = "START_PURCHASE", mm.SET_CONFIG = "SET_CONFIG", mm.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", mm.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", mm.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", mm.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", mm.CAPTURE_LOG = "CAPTURE_LOG", mm.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", mm.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", mm.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", mm.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", mm.AUTHENTICATE = "AUTHENTICATE", mm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", mm.GET_QUEST = "GET_QUEST", mm.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", mm.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", mm.GET_USER = "GET_USER", mm.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", mm.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", mm.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", mm.QUEST_START_TIMER = "QUEST_START_TIMER", mm.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", mm.SHARE_INTERACTION = "SHARE_INTERACTION", mm.SHARE_LINK = "SHARE_LINK"
    }(td || (td = {}));
    const jd = FU({
        cmd: GH(),
        data: DU(),
        evt: xU(),
        nonce: GH()
      }).passthrough(),
      Zd = (Hd(Object.assign(Object.assign({}, Dd.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), bd.shape.relationships.element),
      Cd = FU({
        id: GH(),
        username: GH(),
        discriminator: GH(),
        global_name: GH().optional().nullable(),
        avatar: GH().optional().nullable(),
        avatar_decoration_data: FU({
          asset: GH(),
          sku_id: GH().optional()
        }).nullable(),
        bot: mU(),
        flags: wH().optional().nullable(),
        premium_type: wH().optional().nullable()
      }),
      nd = FU({
        user: Cd,
        nick: GH().optional().nullable(),
        roles: LU(GH()),
        joined_at: GH(),
        deaf: mU(),
        mute: mU()
      }),
      od = FU({
        user_id: GH(),
        nick: GH().optional().nullable(),
        guild_id: GH(),
        avatar: GH().optional().nullable(),
        avatar_decoration_data: FU({
          asset: GH(),
          sku_id: GH().optional().nullable()
        }).optional().nullable(),
        color_string: GH().optional().nullable()
      }),
      zd = FU({
        id: GH(),
        name: GH().optional().nullable(),
        roles: LU(GH()).optional().nullable(),
        user: Cd.optional().nullable(),
        require_colons: mU().optional().nullable(),
        managed: mU().optional().nullable(),
        animated: mU().optional().nullable(),
        available: mU().optional().nullable()
      }),
      Jd = FU({
        mute: mU(),
        deaf: mU(),
        self_mute: mU(),
        self_deaf: mU(),
        suppress: mU()
      }),
      ud = FU({
        mute: mU(),
        nick: GH(),
        user: Cd,
        voice_state: Jd,
        volume: wH()
      }),
      Td = Hd({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      ed = FU({
        name: GH(),
        type: wH(),
        url: GH().optional().nullable(),
        created_at: wH().optional().nullable(),
        timestamps: FU({
          start: wH(),
          end: wH()
        }).partial().optional().nullable(),
        application_id: GH().optional().nullable(),
        details: GH().optional().nullable(),
        details_url: GH().url().optional().nullable(),
        state: GH().optional().nullable(),
        state_url: GH().url().optional().nullable(),
        emoji: zd.optional().nullable(),
        party: FU({
          id: GH().optional().nullable(),
          size: LU(wH()).optional().nullable()
        }).optional().nullable(),
        assets: FU({
          large_image: GH().nullable(),
          large_text: GH().nullable(),
          large_url: GH().url().optional().nullable(),
          small_image: GH().nullable(),
          small_text: GH().nullable(),
          small_url: GH().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: FU({
          join: GH(),
          match: GH()
        }).partial().optional().nullable(),
        instance: mU().optional().nullable(),
        flags: wH().optional().nullable()
      }),
      Sd = FU({
        id: GH(),
        type: Hd({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: GH(),
        deny: GH()
      }),
      rd = {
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
      gd = FU({
        id: GH(),
        type: Hd(rd),
        guild_id: GH().optional().nullable(),
        position: wH().optional().nullable(),
        permission_overwrites: LU(Sd).optional().nullable(),
        name: GH().optional().nullable(),
        topic: GH().optional().nullable(),
        nsfw: mU().optional().nullable(),
        last_message_id: GH().optional().nullable(),
        bitrate: wH().optional().nullable(),
        user_limit: wH().optional().nullable(),
        rate_limit_per_user: wH().optional().nullable(),
        recipients: LU(Cd).optional().nullable(),
        icon: GH().optional().nullable(),
        owner_id: GH().optional().nullable(),
        application_id: GH().optional().nullable(),
        parent_id: GH().optional().nullable(),
        last_pin_timestamp: GH().optional().nullable()
      }),
      yd = FU({
        user: Cd,
        guild_id: GH(),
        status: Td,
        activities: LU(ed),
        client_status: FU({
          desktop: Td,
          mobile: Td,
          web: Td
        }).partial()
      }),
      Ed = FU({
        id: GH(),
        name: GH(),
        color: wH(),
        hoist: mU(),
        position: wH(),
        permissions: GH(),
        managed: mU(),
        mentionable: mU()
      }),
      Vd = (FU({
        id: GH(),
        name: GH(),
        owner_id: GH(),
        icon: GH().nullable(),
        icon_hash: GH().optional().nullable(),
        splash: GH().nullable(),
        discovery_splash: GH().nullable(),
        owner: mU().optional().nullable(),
        permissions: GH().optional().nullable(),
        region: GH(),
        afk_channel_id: GH().nullable(),
        afk_timeout: wH(),
        widget_enabled: mU().optional().nullable(),
        widget_channel_id: GH().optional().nullable(),
        verification_level: wH(),
        default_message_notifications: wH(),
        explicit_content_filter: wH(),
        roles: LU(Ed),
        emojis: LU(zd),
        features: LU(GH()),
        mfa_level: wH(),
        application_id: GH().nullable(),
        system_channel_id: GH().nullable(),
        system_channel_flags: wH(),
        rules_channel_id: GH().nullable(),
        joined_at: GH().optional().nullable(),
        large: mU().optional().nullable(),
        unavailable: mU().optional().nullable(),
        member_count: wH().optional().nullable(),
        voice_states: LU(Jd).optional().nullable(),
        members: LU(nd).optional().nullable(),
        channels: LU(gd).optional().nullable(),
        presences: LU(yd).optional().nullable(),
        max_presences: wH().optional().nullable(),
        max_members: wH().optional().nullable(),
        vanity_url_code: GH().nullable(),
        description: GH().nullable(),
        banner: GH().nullable(),
        premium_tier: wH(),
        premium_subscription_count: wH().optional().nullable(),
        preferred_locale: GH(),
        public_updates_channel_id: GH().nullable(),
        max_video_channel_users: wH().optional().nullable(),
        approximate_member_count: wH().optional().nullable(),
        approximate_presence_count: wH().optional().nullable()
      }), FU({
        id: GH(),
        guild_id: GH(),
        type: wH(),
        name: GH()
      })),
      Wd = FU({
        id: GH(),
        filename: GH(),
        size: wH(),
        url: GH(),
        proxy_url: GH(),
        height: wH().optional().nullable(),
        width: wH().optional().nullable()
      }),
      Od = FU({
        text: GH(),
        icon_url: GH().optional().nullable(),
        proxy_icon_url: GH().optional().nullable()
      }),
      fd = FU({
        url: GH().optional().nullable(),
        proxy_url: GH().optional().nullable(),
        height: wH().optional().nullable(),
        width: wH().optional().nullable()
      }),
      Gd = fd.omit({
        proxy_url: !0
      }),
      wd = FU({
        name: GH().optional().nullable(),
        url: GH().optional().nullable()
      }),
      Yd = FU({
        name: GH().optional().nullable(),
        url: GH().optional().nullable(),
        icon_url: GH().optional().nullable(),
        proxy_icon_url: GH().optional().nullable()
      }),
      mx = FU({
        name: GH(),
        value: GH(),
        inline: mU()
      }),
      Hx = FU({
        title: GH().optional().nullable(),
        type: GH().optional().nullable(),
        description: GH().optional().nullable(),
        url: GH().optional().nullable(),
        timestamp: GH().optional().nullable(),
        color: wH().optional().nullable(),
        footer: Od.optional().nullable(),
        image: fd.optional().nullable(),
        thumbnail: fd.optional().nullable(),
        video: Gd.optional().nullable(),
        provider: wd.optional().nullable(),
        author: Yd.optional().nullable(),
        fields: LU(mx).optional().nullable()
      }),
      Ux = FU({
        count: wH(),
        me: mU(),
        emoji: zd
      }),
      dx = FU({
        type: wH(),
        party_id: GH().optional().nullable()
      }),
      xx = FU({
        id: GH(),
        cover_image: GH().optional().nullable(),
        description: GH(),
        icon: GH().optional().nullable(),
        name: GH()
      }),
      Ax = FU({
        message_id: GH().optional().nullable(),
        channel_id: GH().optional().nullable(),
        guild_id: GH().optional().nullable()
      }),
      Dx = FU({
        id: GH(),
        channel_id: GH(),
        guild_id: GH().optional().nullable(),
        author: Cd.optional().nullable(),
        member: nd.optional().nullable(),
        content: GH(),
        timestamp: GH(),
        edited_timestamp: GH().optional().nullable(),
        tts: mU(),
        mention_everyone: mU(),
        mentions: LU(Cd),
        mention_roles: LU(GH()),
        mention_channels: LU(Vd),
        attachments: LU(Wd),
        embeds: LU(Hx),
        reactions: LU(Ux).optional().nullable(),
        nonce: bU([GH(), wH()]).optional().nullable(),
        pinned: mU(),
        webhook_id: GH().optional().nullable(),
        type: wH(),
        activity: dx.optional().nullable(),
        application: xx.optional().nullable(),
        message_reference: Ax.optional().nullable(),
        flags: wH().optional().nullable(),
        stickers: LU(DU()).optional().nullable(),
        referenced_message: DU().optional().nullable()
      }),
      Bx = FU({
        id: GH(),
        name: GH()
      }),
      Px = FU({
        type: Hd({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: wH(),
        name: GH()
      }),
      Lx = FU({
        type: Hd({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: mU(),
        threshold: wH(),
        shortcut: LU(Px),
        delay: wH()
      }),
      Fx = FU({
        device_id: GH(),
        volume: wH(),
        available_devices: LU(Bx)
      }),
      hx = (FU({
        type: Hd({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: GH(),
        vendor: FU({
          name: GH(),
          url: GH()
        }),
        model: FU({
          name: GH(),
          url: GH()
        }),
        related: LU(GH()),
        echo_cancellation: mU().optional().nullable(),
        noise_suppression: mU().optional().nullable(),
        automatic_gain_control: mU().optional().nullable(),
        hardware_mute: mU().optional().nullable()
      }), FU({
        id: GH(),
        name: GH(),
        type: Hd({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: FU({
          amount: wH(),
          currency: GH()
        }),
        application_id: GH(),
        flags: wH(),
        release_date: GH().nullable()
      })),
      bx = FU({
        id: GH(),
        sku_id: GH(),
        application_id: GH(),
        user_id: GH(),
        gift_code_flags: wH(),
        type: Hd({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: GH().optional().nullable(),
        branches: LU(GH()).optional().nullable(),
        starts_at: GH().optional().nullable(),
        ends_at: GH().optional().nullable(),
        parent_id: GH().optional().nullable(),
        consumed: mU().optional().nullable(),
        deleted: mU().optional().nullable(),
        gift_code_batch_id: GH().optional().nullable()
      }),
      ax = (Hd({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Hd({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      kx = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Rx = (Hd(kx), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      lx = (Hd(Rx), "ERROR");
    var Ix;
    ! function(mm) {
      mm.READY = "READY", mm.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", mm.SPEAKING_START = "SPEAKING_START", mm.SPEAKING_STOP = "SPEAKING_STOP", mm.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", mm.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", mm.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", mm.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", mm.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", mm.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", mm.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", mm.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", mm.ACTIVITY_JOIN = "ACTIVITY_JOIN", mm.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Ix || (Ix = {}));
    const Nx = jd.extend({
        evt: QU(Ix),
        nonce: GH().nullable(),
        cmd: MU(Xd),
        data: FU({}).passthrough()
      }),
      sx = jd.extend({
        evt: MU(lx),
        data: FU({
          code: wH(),
          message: GH().optional()
        }).passthrough(),
        cmd: QU(td),
        nonce: GH().nullable()
      }),
      px = Nx.extend({
        evt: GH()
      }),
      Mx = bU([Nx, px, sx]);
    const Kx = {
      [Ix.READY]: {
        payload: Nx.extend({
          evt: MU(Ix.READY),
          data: FU({
            v: wH(),
            config: FU({
              cdn_host: GH().optional(),
              api_endpoint: GH(),
              environment: GH()
            }),
            user: FU({
              id: GH(),
              username: GH(),
              discriminator: GH(),
              avatar: GH().optional()
            }).optional()
          })
        })
      },
      [Ix.VOICE_STATE_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.VOICE_STATE_UPDATE),
          data: ud
        }),
        subscribeArgs: FU({
          channel_id: GH()
        })
      },
      [Ix.SPEAKING_START]: {
        payload: Nx.extend({
          evt: MU(Ix.SPEAKING_START),
          data: FU({
            lobby_id: GH().optional(),
            channel_id: GH().optional(),
            user_id: GH()
          })
        }),
        subscribeArgs: FU({
          lobby_id: GH().nullable().optional(),
          channel_id: GH().nullable().optional()
        })
      },
      [Ix.SPEAKING_STOP]: {
        payload: Nx.extend({
          evt: MU(Ix.SPEAKING_STOP),
          data: FU({
            lobby_id: GH().optional(),
            channel_id: GH().optional(),
            user_id: GH()
          })
        }),
        subscribeArgs: FU({
          lobby_id: GH().nullable().optional(),
          channel_id: GH().nullable().optional()
        })
      },
      [Ix.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: FU({
            layout_mode: Hd(Rx)
          })
        })
      },
      [Ix.ORIENTATION_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.ORIENTATION_UPDATE),
          data: FU({
            screen_orientation: Hd(kx),
            orientation: QU(YU)
          })
        })
      },
      [Ix.CURRENT_USER_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.CURRENT_USER_UPDATE),
          data: Cd
        })
      },
      [Ix.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.CURRENT_GUILD_MEMBER_UPDATE),
          data: od
        }),
        subscribeArgs: FU({
          guild_id: GH()
        })
      },
      [Ix.ENTITLEMENT_CREATE]: {
        payload: Nx.extend({
          evt: MU(Ix.ENTITLEMENT_CREATE),
          data: FU({
            entitlement: bx
          })
        })
      },
      [Ix.THERMAL_STATE_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.THERMAL_STATE_UPDATE),
          data: FU({
            thermal_state: ax
          })
        })
      },
      [Ix.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: FU({
            participants: Bd.shape.participants
          })
        })
      },
      [Ix.RELATIONSHIP_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.RELATIONSHIP_UPDATE),
          data: Zd
        })
      },
      [Ix.ACTIVITY_JOIN]: {
        payload: Nx.extend({
          evt: MU(Ix.ACTIVITY_JOIN),
          data: FU({
            applicationId: GH(),
            secret: GH()
          })
        })
      },
      [Ix.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Nx.extend({
          evt: MU(Ix.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: FU({
            quest_id: GH(),
            is_enrolled: mU(),
            enrolled_at: GH().date()
          })
        })
      }
    };
    const Qx = FU({}).nullable(),
      qx = FU({
        code: GH()
      }),
      cx = FU({
        guilds: LU(FU({
          id: GH(),
          name: GH()
        }))
      }),
      vx = FU({
        id: GH(),
        name: GH(),
        icon_url: GH().optional(),
        members: LU(nd)
      }),
      Xx = FU({
        id: GH(),
        type: Hd(rd),
        guild_id: GH().optional().nullable(),
        name: GH().optional().nullable(),
        topic: GH().optional().nullable(),
        bitrate: wH().optional().nullable(),
        user_limit: wH().optional().nullable(),
        position: wH().optional().nullable(),
        voice_states: LU(ud),
        messages: LU(Dx)
      }),
      tx = FU({
        channels: LU(gd)
      }),
      jx = (Xx.nullable(), Xx.nullable()),
      Zx = Xx.nullable(),
      Cx = (FU({
        input: Fx,
        output: Fx,
        mode: Lx,
        automatic_gain_control: mU(),
        echo_cancellation: mU(),
        noise_suppression: mU(),
        qos: mU(),
        silence_warning: mU(),
        deaf: mU(),
        mute: mU()
      }), FU({
        evt: GH()
      })),
      nx = FU({
        shortcut: Px
      }),
      ox = ed,
      zx = FU({
        skus: LU(hx)
      }),
      Jx = FU({
        entitlements: LU(bx)
      }),
      ux = LU(bx).nullable(),
      Tx = FU({
        use_interactive_pip: mU()
      }),
      ex = FU({
        locale: GH()
      }),
      Sx = FU({
        enabled: mU()
      }),
      rx = FU({
        permissions: iH().or(GH())
      }),
      gx = Ud(FU({
        opened: mU().or(xU())
      }).default({
        opened: null
      })),
      yx = FU({
        iosKeyboardResizesView: vU(mU())
      }),
      Ex = jd.extend({
        cmd: QU(td),
        evt: xU()
      });

    function Vx(mm) {
      let {
        cmd: Hm,
        data: Um
      } = mm;
      switch (Hm) {
        case td.AUTHORIZE:
          return qx.parse(Um);
        case td.CAPTURE_SHORTCUT:
          return nx.parse(Um);
        case td.ENCOURAGE_HW_ACCELERATION:
          return Sx.parse(Um);
        case td.GET_CHANNEL:
          return Xx.parse(Um);
        case td.GET_CHANNELS:
          return tx.parse(Um);
        case td.GET_CHANNEL_PERMISSIONS:
          return rx.parse(Um);
        case td.GET_GUILD:
          return vx.parse(Um);
        case td.GET_GUILDS:
          return cx.parse(Um);
        case td.GET_PLATFORM_BEHAVIORS:
          return yx.parse(Um);
        case td.GET_CHANNEL:
          return Xx.parse(Um);
        case td.SELECT_TEXT_CHANNEL:
          return Zx.parse(Um);
        case td.SELECT_VOICE_CHANNEL:
          return jx.parse(Um);
        case td.SET_ACTIVITY:
          return ox.parse(Um);
        case td.GET_SKUS_EMBEDDED:
          return zx.parse(Um);
        case td.GET_ENTITLEMENTS_EMBEDDED:
          return Jx.parse(Um);
        case td.SET_CONFIG:
          return Tx.parse(Um);
        case td.START_PURCHASE:
          return ux.parse(Um);
        case td.SUBSCRIBE:
        case td.UNSUBSCRIBE:
          return Cx.parse(Um);
        case td.USER_SETTINGS_GET_LOCALE:
          return ex.parse(Um);
        case td.OPEN_EXTERNAL_LINK:
          return gx.parse(Um);
        case td.SET_ORIENTATION_LOCK_STATE:
        case td.SET_CERTIFIED_DEVICES:
        case td.SEND_ANALYTICS_EVENT:
        case td.OPEN_INVITE_DIALOG:
        case td.CAPTURE_LOG:
        case td.GET_SKUS:
        case td.GET_ENTITLEMENTS:
          return Qx.parse(Um);
        case td.AUTHENTICATE:
        case td.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case td.GET_QUEST:
        case td.GET_QUEST_ENROLLMENT_STATUS:
        case td.GET_RELATIONSHIPS:
        case td.GET_USER:
        case td.INITIATE_IMAGE_UPLOAD:
        case td.INVITE_USER_EMBEDDED:
        case td.OPEN_SHARE_MOMENT_DIALOG:
        case td.QUEST_START_TIMER:
        case td.REQUEST_PROXY_TICKET_REFRESH:
        case td.SHARE_INTERACTION:
        case td.SHARE_LINK:
          const {
            response: mm
          } = vd[Hm];
          return mm.parse(Um);
        default:
          ! function(mm, Hm) {
            throw Hm
          }(0, new Error(`Unrecognized command ${Hm}`))
      }
    }
    FU({
      frame_id: GH(),
      platform: QU(iU).optional().nullable()
    }), FU({
      v: MU(1),
      encoding: MU("json").optional(),
      client_id: GH(),
      frame_id: GH()
    });
    const Wx = FU({
        code: wH(),
        message: GH().optional()
      }),
      Ox = FU({
        evt: GH().nullable(),
        nonce: GH().nullable(),
        data: DU().nullable(),
        cmd: GH()
      }).passthrough();

    function fx(mm) {
      const Hm = Ox.parse(mm);
      return null != Hm.evt ? Hm.evt === lx ? sx.parse(Hm) : function(mm) {
        const Hm = mm.evt;
        if (!(Hm in Ix)) throw new Error(`Unrecognized event type ${mm.evt}`);
        return Kx[Hm].payload.parse(mm)
      }(Mx.parse(Hm)) : function(mm) {
        return Object.assign(Object.assign({}, mm), {
          data: Vx(mm)
        })
      }(Ex.passthrough().parse(Hm))
    }

    function Gx(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const xm = jd.extend({
        cmd: MU(Hm),
        data: Um
      });
      return async Um => {
        const Am = await mm({
          cmd: Hm,
          args: Um,
          transfer: dm(Um)
        });
        return xm.parse(Am).data
      }
    }

    function wx(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Um = vd[mm].response,
        dm = jd.extend({
          cmd: MU(mm),
          data: Um
        });
      return Um => async xm => {
        const Am = await Um({
          cmd: mm,
          args: xm,
          transfer: Hm(xm)
        });
        return dm.parse(Am).data
      }
    }
    const Yx = mm => Gx(mm, td.AUTHORIZE, qx),
      ix = mm => Gx(mm, td.CAPTURE_LOG, Qx),
      mA = mm => Gx(mm, td.ENCOURAGE_HW_ACCELERATION, Sx),
      HA = mm => Gx(mm, td.GET_CHANNEL, Xx),
      UA = mm => Gx(mm, td.GET_ENTITLEMENTS_EMBEDDED, Jx),
      dA = mm => Gx(mm, td.GET_SKUS_EMBEDDED, zx),
      xA = mm => Gx(mm, td.GET_CHANNEL_PERMISSIONS, rx),
      AA = mm => Gx(mm, td.GET_PLATFORM_BEHAVIORS, yx),
      DA = mm => Gx(mm, td.OPEN_EXTERNAL_LINK, gx),
      BA = mm => Gx(mm, td.OPEN_INVITE_DIALOG, Qx);
    ed.Mk({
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
      type: ed.shape.type.optional(),
      instance: ed.shape.instance.optional()
    }).nullable();
    const PA = mm => Gx(mm, td.SET_ACTIVITY, ox),
      LA = mm => Gx(mm, td.SET_CONFIG, Tx);
    const FA = mm => ({
        lock_state: mm.lock_state,
        picture_in_picture_lock_state: mm.picture_in_picture_lock_state
      }),
      hA = mm => function(mm) {
        let {
          sendCommand: Hm,
          cmd: Um,
          response: dm,
          fallbackTransform: xm,
          transferTransform: Am = () => {}
        } = mm;
        const Dm = jd.extend({
          cmd: MU(Um),
          data: dm
        });
        return async mm => {
          try {
            const dm = await Hm({
              cmd: Um,
              args: mm,
              transfer: Am(mm)
            });
            return Dm.parse(dm).data
          } catch (dm) {
            if (dm.code === wU.INVALID_PAYLOAD) {
              const dm = xm(mm),
                Bm = await Hm({
                  cmd: Um,
                  args: dm,
                  transfer: Am(dm)
                });
              return Dm.parse(Bm).data
            }
            throw dm
          }
        }
      }({
        sendCommand: mm,
        cmd: td.SET_ORIENTATION_LOCK_STATE,
        response: Qx,
        fallbackTransform: FA
      }),
      bA = mm => Gx(mm, td.START_PURCHASE, ux),
      aA = mm => Gx(mm, td.USER_SETTINGS_GET_LOCALE, ex),
      kA = wx(Qd.AUTHENTICATE),
      RA = wx(Qd.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      lA = wx(Qd.GET_QUEST),
      IA = wx(Qd.GET_QUEST_ENROLLMENT_STATUS),
      NA = wx(Qd.GET_RELATIONSHIPS),
      sA = wx(Qd.GET_USER),
      pA = wx(Qd.INITIATE_IMAGE_UPLOAD),
      MA = wx(Qd.INVITE_USER_EMBEDDED),
      KA = wx(Qd.OPEN_SHARE_MOMENT_DIALOG),
      QA = wx(Qd.QUEST_START_TIMER),
      qA = wx(Qd.REQUEST_PROXY_TICKET_REFRESH),
      cA = wx(Qd.SHARE_INTERACTION),
      vA = wx(Qd.SHARE_LINK);
    class XA extends Error {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Hm), this.code = mm, this.message = Hm, this.name = "Discord SDK Error"
      }
    }
    const tA = ["log", "warn", "debug", "info", "error"];
    var jA = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let ZA;
    const CA = new Uint8Array(16);
    const nA = [];
    for (let MD = 0; MD < 256; ++MD) nA.push((MD + 256).toString(16).slice(1));

    function oA(mm, Hm, Um) {
      if (jA.randomUUID && !Hm && !mm) return jA.randomUUID();
      const dm = (mm = mm || {}).random ?? mm.rng?.() ?? function() {
        if (!ZA) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          ZA = crypto.getRandomValues.bind(crypto)
        }
        return ZA(CA)
      }();
      if (dm.length < 16) throw new Error("Random bytes length must be >= 16");
      return dm[6] = 15 & dm[6] | 64, dm[8] = 63 & dm[8] | 128,
        function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (nA[mm[Hm + 0]] + nA[mm[Hm + 1]] + nA[mm[Hm + 2]] + nA[mm[Hm + 3]] + "-" + nA[mm[Hm + 4]] + nA[mm[Hm + 5]] + "-" + nA[mm[Hm + 6]] + nA[mm[Hm + 7]] + "-" + nA[mm[Hm + 8]] + nA[mm[Hm + 9]] + "-" + nA[mm[Hm + 10]] + nA[mm[Hm + 11]] + nA[mm[Hm + 12]] + nA[mm[Hm + 13]] + nA[mm[Hm + 14]] + nA[mm[Hm + 15]]).toLowerCase()
        }(dm)
    }
    var zA;
    ! function(mm) {
      mm[mm.HANDSHAKE = 0] = "HANDSHAKE", mm[mm.FRAME = 1] = "FRAME", mm[mm.CLOSE = 2] = "CLOSE", mm[mm.HELLO = 3] = "HELLO"
    }(zA || (zA = {}));
    const JA = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class uA {
      getTransfer(mm) {
        var Hm;
        switch (mm.cmd) {
          case td.SUBSCRIBE:
          case td.UNSUBSCRIBE:
            return;
          default:
            return null !== (Hm = mm.transfer) && void 0 !== Hm ? Hm : void 0
        }
      }
      constructor(mm, Hm) {
        var Um;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new hm, this.pendingCommands = new Map, this.sendCommand = mm => {
            var Hm;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Um = oA();
            null === (Hm = this.source) || void 0 === Hm || Hm.postMessage([zA.FRAME, Object.assign(Object.assign({}, mm), {
              nonce: Um
            })], this.sourceOrigin, this.getTransfer(mm));
            return new Promise(((mm, Hm) => {
              this.pendingCommands.set(Um, {
                resolve: mm,
                reject: Hm
              })
            }))
          }, this.commands = (Um = this.sendCommand, {
            authorize: Yx(Um),
            captureLog: ix(Um),
            encourageHardwareAcceleration: mA(Um),
            getChannel: HA(Um),
            getChannelPermissions: xA(Um),
            getEntitlements: UA(Um),
            getPlatformBehaviors: AA(Um),
            getSkus: dA(Um),
            openExternalLink: DA(Um),
            openInviteDialog: BA(Um),
            setActivity: PA(Um),
            setConfig: LA(Um),
            setOrientationLockState: hA(Um),
            startPurchase: bA(Um),
            userSettingsGetLocale: aA(Um),
            getInstanceConnectedParticipants: RA(Um),
            authenticate: kA(Um),
            getActivityInstanceConnectedParticipants: RA(Um),
            getQuest: lA(Um),
            getQuestEnrollmentStatus: IA(Um),
            getRelationships: NA(Um),
            getUser: sA(Um),
            initiateImageUpload: pA(Um),
            inviteUserEmbedded: MA(Um),
            openShareMomentDialog: KA(Um),
            questStartTimer: QA(Um),
            requestProxyTicketRefresh: qA(Um),
            shareInteraction: cA(Um),
            shareLink: vA(Um)
          }), this.handleMessage = mm => {
            if (!JA.has(mm.origin)) return;
            const Hm = mm.data;
            if (!Array.isArray(Hm)) return;
            const [Um, dm] = Hm;
            switch (Um) {
              case zA.HELLO:
                return;
              case zA.CLOSE:
                return this.handleClose(dm);
              case zA.HANDSHAKE:
                return this.handleHandshake();
              case zA.FRAME:
                return this.handleFrame(dm);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = mm, this.configuration = null !== Hm && void 0 !== Hm ? Hm : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = iU.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const dm = new URLSearchParams(this._getSearch()),
          xm = dm.get("frame_id");
        if (!xm) throw new Error("frame_id query param is not defined");
        this.frameId = xm;
        const Am = dm.get("instance_id");
        if (!Am) throw new Error("instance_id query param is not defined");
        this.instanceId = Am;
        const Dm = dm.get("platform");
        if (!Dm) throw new Error("platform query param is not defined");
        if (Dm !== iU.DESKTOP && Dm !== iU.MOBILE) throw new Error(`Invalid query param "platform" of "${Dm}". Valid values are "${iU.DESKTOP}" or "${iU.MOBILE}"`);
        this.platform = Dm, this.customId = dm.get("custom_id"), this.referrerId = dm.get("referrer_id"), this.guildId = dm.get("guild_id"), this.channelId = dm.get("channel_id"), this.locationId = dm.get("location_id"), this.mobileAppVersion = dm.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var mm;
          return [null !== (mm = window.parent.opener) && void 0 !== mm ? mm : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(mm, Hm) {
        var Um;
        window.removeEventListener("message", this.handleMessage);
        const dm = oA();
        null === (Um = this.source) || void 0 === Um || Um.postMessage([zA.CLOSE, {
          code: mm,
          message: Hm,
          nonce: dm
        }], this.sourceOrigin)
      }
      async subscribe(mm, Hm) {
        for (var Um = arguments.length, dm = new Array(Um > 2 ? Um - 2 : 0), xm = 2; xm < Um; xm++) dm[xm - 2] = arguments[xm];
        const [Am] = dm, Dm = this.eventBus.listenerCount(mm), Bm = this.eventBus.on(mm, Hm);
        return Object.values(Ix).includes(mm) && mm !== Ix.READY && 0 === Dm && await this.sendCommand({
          cmd: td.SUBSCRIBE,
          args: Am,
          evt: mm
        }), Bm
      }
      async unsubscribe(mm, Hm) {
        for (var Um = arguments.length, dm = new Array(Um > 2 ? Um - 2 : 0), xm = 2; xm < Um; xm++) dm[xm - 2] = arguments[xm];
        const [Am] = dm;
        return mm !== Ix.READY && 1 === this.eventBus.listenerCount(mm) && await this.sendCommand({
          cmd: td.UNSUBSCRIBE,
          evt: mm,
          args: Am
        }), this.eventBus.off(mm, Hm)
      }
      async ready() {
        this.isReady || await new Promise((mm => {
          this.eventBus.once(Ix.READY, mm)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (mm) {
          return -1
        }
        return -1
      }
      handshake() {
        var mm;
        const Hm = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Um = this.parseMajorMobileVersion();
        (this.platform === iU.DESKTOP || Um >= 250) && (Hm.sdk_version = this.sdkVersion), null === (mm = this.source) || void 0 === mm || mm.postMessage([zA.HANDSHAKE, Hm], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Ix.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const mm = (mm, Hm) => {
          this.commands.captureLog({
            level: mm,
            message: Hm
          })
        };
        tA.forEach((Hm => {
          ! function(mm, Hm, Um) {
            const dm = mm[Hm],
              xm = mm;
            dm && (mm[Hm] = function() {
              const mm = [].slice.call(arguments),
                Am = "" + mm.join(" ");
              Um(Hm, Am), dm.apply(xm, mm)
            })
          }(console, Hm, mm)
        }))
      }
      handleClose(mm) {
        Wx.parse(mm)
      }
      handleHandshake() {}
      handleFrame(mm) {
        var Hm, Um;
        let dm;
        try {
          dm = fx(mm)
        } catch (xm) {
          return console.error("Failed to parse", mm), void console.error(xm)
        }
        if ("DISPATCH" === dm.cmd) this.eventBus.emit(dm.evt, dm.data);
        else {
          if (dm.evt === lx) {
            if (null != dm.nonce) return null === (Hm = this.pendingCommands.get(dm.nonce)) || void 0 === Hm || Hm.reject(dm.data), void this.pendingCommands.delete(dm.nonce);
            this.eventBus.emit("error", new XA(dm.data.code, dm.data.message))
          }
          if (null == dm.nonce) return void console.error("Missing nonce", mm);
          null === (Um = this.pendingCommands.get(dm.nonce)) || void 0 === Um || Um.resolve(dm), this.pendingCommands.delete(dm.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var TA, eA = 1e9,
      SA = !0,
      rA = "[DecimalError] ",
      gA = rA + "Invalid argument: ",
      yA = rA + "Exponent out of range: ",
      EA = Math.floor,
      VA = Math.pow,
      WA = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      OA = 1e7,
      fA = 9007199254740991,
      GA = EA(1286742750677284.5),
      wA = {};

    function YA(mm, Hm) {
      var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm = mm.constructor,
        hm = Fm.precision;
      if (!mm.s || !Hm.s) return Hm.s || (Hm = new Fm(mm)), SA ? PD(Hm, hm) : Hm;
      if (Pm = mm.d, Lm = Hm.d, Dm = mm.e, xm = Hm.e, Pm = Pm.slice(), Am = Dm - xm) {
        for (Am < 0 ? (dm = Pm, Am = -Am, Bm = Lm.length) : (dm = Lm, xm = Dm, Bm = Pm.length), Am > (Bm = (Dm = Math.ceil(hm / 7)) > Bm ? Dm + 1 : Bm + 1) && (Am = Bm, dm.length = 1), dm.reverse(); Am--;) dm.push(0);
        dm.reverse()
      }
      for ((Bm = Pm.length) - (Am = Lm.length) < 0 && (Am = Bm, dm = Lm, Lm = Pm, Pm = dm), Um = 0; Am;) Um = (Pm[--Am] = Pm[Am] + Lm[Am] + Um) / OA | 0, Pm[Am] %= OA;
      for (Um && (Pm.unshift(Um), ++xm), Bm = Pm.length; 0 == Pm[--Bm];) Pm.pop();
      return Hm.d = Pm, Hm.e = xm, SA ? PD(Hm, hm) : Hm
    }

    function iA(mm, Hm, Um) {
      if (mm !== ~~mm || mm < Hm || mm > Um) throw Error(gA + mm)
    }

    function mD(mm) {
      var Hm, Um, dm, xm = mm.length - 1,
        Am = "",
        Dm = mm[0];
      if (xm > 0) {
        for (Am += Dm, Hm = 1; Hm < xm; Hm++)(Um = 7 - (dm = mm[Hm] + "").length) && (Am += AD(Um)), Am += dm;
        (Um = 7 - (dm = (Dm = mm[Hm]) + "").length) && (Am += AD(Um))
      } else if (0 === Dm) return "0";
      for (; Dm % 10 === 0;) Dm /= 10;
      return Am + Dm
    }
    wA.absoluteValue = wA.abs = function() {
      var mm = new this.constructor(this);
      return mm.s && (mm.s = 1), mm
    }, wA.comparedTo = wA.cmp = function(mm) {
      var Hm, Um, dm, xm, Am = this;
      if (mm = new Am.constructor(mm), Am.s !== mm.s) return Am.s || -mm.s;
      if (Am.e !== mm.e) return Am.e > mm.e ^ Am.s < 0 ? 1 : -1;
      for (Hm = 0, Um = (dm = Am.d.length) < (xm = mm.d.length) ? dm : xm; Hm < Um; ++Hm)
        if (Am.d[Hm] !== mm.d[Hm]) return Am.d[Hm] > mm.d[Hm] ^ Am.s < 0 ? 1 : -1;
      return dm === xm ? 0 : dm > xm ^ Am.s < 0 ? 1 : -1
    }, wA.decimalPlaces = wA.dp = function() {
      var mm = this,
        Hm = mm.d.length - 1,
        Um = 7 * (Hm - mm.e);
      if (Hm = mm.d[Hm])
        for (; Hm % 10 == 0; Hm /= 10) Um--;
      return Um < 0 ? 0 : Um
    }, wA.dividedBy = wA.div = function(mm) {
      return HD(this, new this.constructor(mm))
    }, wA.dividedToIntegerBy = wA.idiv = function(mm) {
      var Hm = this.constructor;
      return PD(HD(this, new Hm(mm), 0, 1), Hm.precision)
    }, wA.equals = wA.eq = function(mm) {
      return !this.cmp(mm)
    }, wA.exponent = function() {
      return dD(this)
    }, wA.greaterThan = wA.gt = function(mm) {
      return this.cmp(mm) > 0
    }, wA.greaterThanOrEqualTo = wA.gte = function(mm) {
      return this.cmp(mm) >= 0
    }, wA.isInteger = wA.isint = function() {
      return this.e > this.d.length - 2
    }, wA.isNegative = wA.isneg = function() {
      return this.s < 0
    }, wA.isPositive = wA.ispos = function() {
      return this.s > 0
    }, wA.isZero = function() {
      return 0 === this.s
    }, wA.lessThan = wA.lt = function(mm) {
      return this.cmp(mm) < 0
    }, wA.lessThanOrEqualTo = wA.lte = function(mm) {
      return this.cmp(mm) < 1
    }, wA.logarithm = wA.log = function(mm) {
      var Hm, Um = this,
        dm = Um.constructor,
        xm = dm.precision,
        Am = xm + 5;
      if (void 0 === mm) mm = new dm(10);
      else if ((mm = new dm(mm)).s < 1 || mm.eq(TA)) throw Error(rA + "NaN");
      if (Um.s < 1) throw Error(rA + (Um.s ? "NaN" : "-Infinity"));
      return Um.eq(TA) ? new dm(0) : (SA = !1, Hm = HD(DD(Um, Am), DD(mm, Am), Am), SA = !0, PD(Hm, xm))
    }, wA.minus = wA.sub = function(mm) {
      var Hm = this;
      return mm = new Hm.constructor(mm), Hm.s == mm.s ? LD(Hm, mm) : YA(Hm, (mm.s = -mm.s, mm))
    }, wA.modulo = wA.mod = function(mm) {
      var Hm, Um = this,
        dm = Um.constructor,
        xm = dm.precision;
      if (!(mm = new dm(mm)).s) throw Error(rA + "NaN");
      return Um.s ? (SA = !1, Hm = HD(Um, mm, 0, 1).times(mm), SA = !0, Um.minus(Hm)) : PD(new dm(Um), xm)
    }, wA.naturalExponential = wA.exp = function() {
      return UD(this)
    }, wA.naturalLogarithm = wA.ln = function() {
      return DD(this)
    }, wA.negated = wA.neg = function() {
      var mm = new this.constructor(this);
      return mm.s = -mm.s || 0, mm
    }, wA.plus = wA.add = function(mm) {
      var Hm = this;
      return mm = new Hm.constructor(mm), Hm.s == mm.s ? YA(Hm, mm) : LD(Hm, (mm.s = -mm.s, mm))
    }, wA.precision = wA.sd = function(mm) {
      var Hm, Um, dm, xm = this;
      if (void 0 !== mm && mm !== !!mm && 1 !== mm && 0 !== mm) throw Error(gA + mm);
      if (Hm = dD(xm) + 1, Um = 7 * (dm = xm.d.length - 1) + 1, dm = xm.d[dm]) {
        for (; dm % 10 == 0; dm /= 10) Um--;
        for (dm = xm.d[0]; dm >= 10; dm /= 10) Um++
      }
      return mm && Hm > Um ? Hm : Um
    }, wA.squareRoot = wA.sqrt = function() {
      var mm, Hm, Um, dm, xm, Am, Dm, Bm = this,
        Pm = Bm.constructor;
      if (Bm.s < 1) {
        if (!Bm.s) return new Pm(0);
        throw Error(rA + "NaN")
      }
      for (mm = dD(Bm), SA = !1, 0 == (xm = Math.sqrt(+Bm)) || xm == 1 / 0 ? (((Hm = mD(Bm.d)).length + mm) % 2 == 0 && (Hm += "0"), xm = Math.sqrt(Hm), mm = EA((mm + 1) / 2) - (mm < 0 || mm % 2), dm = new Pm(Hm = xm == 1 / 0 ? "5e" + mm : (Hm = xm.toExponential()).slice(0, Hm.indexOf("e") + 1) + mm)) : dm = new Pm(xm.toString()), xm = Dm = (Um = Pm.precision) + 3;;)
        if (dm = (Am = dm).plus(HD(Bm, Am, Dm + 2)).times(.5), mD(Am.d).slice(0, Dm) === (Hm = mD(dm.d)).slice(0, Dm)) {
          if (Hm = Hm.slice(Dm - 3, Dm + 1), xm == Dm && "4999" == Hm) {
            if (PD(Am, Um + 1, 0), Am.times(Am).eq(Bm)) {
              dm = Am;
              break
            }
          } else if ("9999" != Hm) break;
          Dm += 4
        } return SA = !0, PD(dm, Um)
    }, wA.times = wA.mul = function(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm = this,
        hm = Fm.constructor,
        bm = Fm.d,
        am = (mm = new hm(mm)).d;
      if (!Fm.s || !mm.s) return new hm(0);
      for (mm.s *= Fm.s, Um = Fm.e + mm.e, (Pm = bm.length) < (Lm = am.length) && (Am = bm, bm = am, am = Am, Dm = Pm, Pm = Lm, Lm = Dm), Am = [], dm = Dm = Pm + Lm; dm--;) Am.push(0);
      for (dm = Lm; --dm >= 0;) {
        for (Hm = 0, xm = Pm + dm; xm > dm;) Bm = Am[xm] + am[dm] * bm[xm - dm - 1] + Hm, Am[xm--] = Bm % OA | 0, Hm = Bm / OA | 0;
        Am[xm] = (Am[xm] + Hm) % OA | 0
      }
      for (; !Am[--Dm];) Am.pop();
      return Hm ? ++Um : Am.shift(), mm.d = Am, mm.e = Um, SA ? PD(mm, hm.precision) : mm
    }, wA.toDecimalPlaces = wA.todp = function(mm, Hm) {
      var Um = this,
        dm = Um.constructor;
      return Um = new dm(Um), void 0 === mm ? Um : (iA(mm, 0, eA), void 0 === Hm ? Hm = dm.rounding : iA(Hm, 0, 8), PD(Um, mm + dD(Um) + 1, Hm))
    }, wA.toExponential = function(mm, Hm) {
      var Um, dm = this,
        xm = dm.constructor;
      return void 0 === mm ? Um = FD(dm, !0) : (iA(mm, 0, eA), void 0 === Hm ? Hm = xm.rounding : iA(Hm, 0, 8), Um = FD(dm = PD(new xm(dm), mm + 1, Hm), !0, mm + 1)), Um
    }, wA.toFixed = function(mm, Hm) {
      var Um, dm, xm = this,
        Am = xm.constructor;
      return void 0 === mm ? FD(xm) : (iA(mm, 0, eA), void 0 === Hm ? Hm = Am.rounding : iA(Hm, 0, 8), Um = FD((dm = PD(new Am(xm), mm + dD(xm) + 1, Hm)).abs(), !1, mm + dD(dm) + 1), xm.isneg() && !xm.isZero() ? "-" + Um : Um)
    }, wA.toInteger = wA.toint = function() {
      var mm = this,
        Hm = mm.constructor;
      return PD(new Hm(mm), dD(mm) + 1, Hm.rounding)
    }, wA.toNumber = function() {
      return +this
    }, wA.toPower = wA.pow = function(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm = this,
        Pm = Bm.constructor,
        Lm = +(mm = new Pm(mm));
      if (!mm.s) return new Pm(TA);
      if (!(Bm = new Pm(Bm)).s) {
        if (mm.s < 1) throw Error(rA + "Infinity");
        return Bm
      }
      if (Bm.eq(TA)) return Bm;
      if (dm = Pm.precision, mm.eq(TA)) return PD(Bm, dm);
      if (Dm = (Hm = mm.e) >= (Um = mm.d.length - 1), Am = Bm.s, Dm) {
        if ((Um = Lm < 0 ? -Lm : Lm) <= fA) {
          for (xm = new Pm(TA), Hm = Math.ceil(dm / 7 + 4), SA = !1; Um % 2 && hD((xm = xm.times(Bm)).d, Hm), 0 !== (Um = EA(Um / 2));) hD((Bm = Bm.times(Bm)).d, Hm);
          return SA = !0, mm.s < 0 ? new Pm(TA).div(xm) : PD(xm, dm)
        }
      } else if (Am < 0) throw Error(rA + "NaN");
      return Am = Am < 0 && 1 & mm.d[Math.max(Hm, Um)] ? -1 : 1, Bm.s = 1, SA = !1, xm = mm.times(DD(Bm, dm + 12)), SA = !0, (xm = UD(xm)).s = Am, xm
    }, wA.toPrecision = function(mm, Hm) {
      var Um, dm, xm = this,
        Am = xm.constructor;
      return void 0 === mm ? dm = FD(xm, (Um = dD(xm)) <= Am.toExpNeg || Um >= Am.toExpPos) : (iA(mm, 1, eA), void 0 === Hm ? Hm = Am.rounding : iA(Hm, 0, 8), dm = FD(xm = PD(new Am(xm), mm, Hm), mm <= (Um = dD(xm)) || Um <= Am.toExpNeg, mm)), dm
    }, wA.toSignificantDigits = wA.tosd = function(mm, Hm) {
      var Um = this.constructor;
      return void 0 === mm ? (mm = Um.precision, Hm = Um.rounding) : (iA(mm, 1, eA), void 0 === Hm ? Hm = Um.rounding : iA(Hm, 0, 8)), PD(new Um(this), mm, Hm)
    }, wA.toString = wA.valueOf = wA.val = wA.toJSON = wA[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var mm = this,
        Hm = dD(mm),
        Um = mm.constructor;
      return FD(mm, Hm <= Um.toExpNeg || Hm >= Um.toExpPos)
    };
    var HD = function() {
      function mm(mm, Hm) {
        var Um, dm = 0,
          xm = mm.length;
        for (mm = mm.slice(); xm--;) Um = mm[xm] * Hm + dm, mm[xm] = Um % OA | 0, dm = Um / OA | 0;
        return dm && mm.unshift(dm), mm
      }

      function Hm(mm, Hm, Um, dm) {
        var xm, Am;
        if (Um != dm) Am = Um > dm ? 1 : -1;
        else
          for (xm = Am = 0; xm < Um; xm++)
            if (mm[xm] != Hm[xm]) {
              Am = mm[xm] > Hm[xm] ? 1 : -1;
              break
            } return Am
      }

      function Um(mm, Hm, Um) {
        for (var dm = 0; Um--;) mm[Um] -= dm, dm = mm[Um] < Hm[Um] ? 1 : 0, mm[Um] = dm * OA + mm[Um] - Hm[Um];
        for (; !mm[0] && mm.length > 1;) mm.shift()
      }
      return function(dm, xm, Am, Dm) {
        var Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm = dm.constructor,
          Xm = dm.s == xm.s ? 1 : -1,
          tm = dm.d,
          jm = xm.d;
        if (!dm.s) return new cm(dm);
        if (!xm.s) throw Error(rA + "Division by zero");
        for (Pm = dm.e - xm.e, Qm = jm.length, Mm = tm.length, km = (am = new cm(Xm)).d = [], Lm = 0; jm[Lm] == (tm[Lm] || 0);) ++Lm;
        if (jm[Lm] > (tm[Lm] || 0) && --Pm, (Nm = null == Am ? Am = cm.precision : Dm ? Am + (dD(dm) - dD(xm)) + 1 : Am) < 0) return new cm(0);
        if (Nm = Nm / 7 + 2 | 0, Lm = 0, 1 == Qm)
          for (Fm = 0, jm = jm[0], Nm++;
            (Lm < Mm || Fm) && Nm--; Lm++) sm = Fm * OA + (tm[Lm] || 0), km[Lm] = sm / jm | 0, Fm = sm % jm | 0;
        else {
          for ((Fm = OA / (jm[0] + 1) | 0) > 1 && (jm = mm(jm, Fm), tm = mm(tm, Fm), Qm = jm.length, Mm = tm.length), pm = Qm, lm = (Rm = tm.slice(0, Qm)).length; lm < Qm;) Rm[lm++] = 0;
          (qm = jm.slice()).unshift(0), Km = jm[0], jm[1] >= OA / 2 && ++Km;
          do {
            Fm = 0, (Bm = Hm(jm, Rm, Qm, lm)) < 0 ? (Im = Rm[0], Qm != lm && (Im = Im * OA + (Rm[1] || 0)), (Fm = Im / Km | 0) > 1 ? (Fm >= OA && (Fm = OA - 1), 1 == (Bm = Hm(hm = mm(jm, Fm), Rm, bm = hm.length, lm = Rm.length)) && (Fm--, Um(hm, Qm < bm ? qm : jm, bm))) : (0 == Fm && (Bm = Fm = 1), hm = jm.slice()), (bm = hm.length) < lm && hm.unshift(0), Um(Rm, hm, lm), -1 == Bm && (Bm = Hm(jm, Rm, Qm, lm = Rm.length)) < 1 && (Fm++, Um(Rm, Qm < lm ? qm : jm, lm)), lm = Rm.length) : 0 === Bm && (Fm++, Rm = [0]), km[Lm++] = Fm, Bm && Rm[0] ? Rm[lm++] = tm[pm] || 0 : (Rm = [tm[pm]], lm = 1)
          } while ((pm++ < Mm || void 0 !== Rm[0]) && Nm--)
        }
        return km[0] || km.shift(), am.e = Pm, PD(am, Dm ? Am + dD(am) + 1 : Am)
      }
    }();

    function UD(mm, Hm) {
      var Um, dm, xm, Am, Dm, Bm = 0,
        Pm = 0,
        Lm = mm.constructor,
        Fm = Lm.precision;
      if (dD(mm) > 16) throw Error(yA + dD(mm));
      if (!mm.s) return new Lm(TA);
      for (null == Hm ? (SA = !1, Dm = Fm) : Dm = Hm, Am = new Lm(.03125); mm.abs().gte(.1);) mm = mm.times(Am), Pm += 5;
      for (Dm += Math.log(VA(2, Pm)) / Math.LN10 * 2 + 5 | 0, Um = dm = xm = new Lm(TA), Lm.precision = Dm;;) {
        if (dm = PD(dm.times(mm), Dm), Um = Um.times(++Bm), mD((Am = xm.plus(HD(dm, Um, Dm))).d).slice(0, Dm) === mD(xm.d).slice(0, Dm)) {
          for (; Pm--;) xm = PD(xm.times(xm), Dm);
          return Lm.precision = Fm, null == Hm ? (SA = !0, PD(xm, Fm)) : xm
        }
        xm = Am
      }
    }

    function dD(mm) {
      for (var Hm = 7 * mm.e, Um = mm.d[0]; Um >= 10; Um /= 10) Hm++;
      return Hm
    }

    function xD(mm, Hm, Um) {
      if (Hm > mm.LN10.sd()) throw SA = !0, Um && (mm.precision = Um), Error(rA + "LN10 precision limit exceeded");
      return PD(new mm(mm.LN10), Hm)
    }

    function AD(mm) {
      for (var Hm = ""; mm--;) Hm += "0";
      return Hm
    }

    function DD(mm, Hm) {
      var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm = 1,
        bm = mm,
        am = bm.d,
        km = bm.constructor,
        Rm = km.precision;
      if (bm.s < 1) throw Error(rA + (bm.s ? "NaN" : "-Infinity"));
      if (bm.eq(TA)) return new km(0);
      if (null == Hm ? (SA = !1, Lm = Rm) : Lm = Hm, bm.eq(10)) return null == Hm && (SA = !0), xD(km, Lm);
      if (Lm += 10, km.precision = Lm, dm = (Um = mD(am)).charAt(0), Am = dD(bm), !(Math.abs(Am) < 15e14)) return Pm = xD(km, Lm + 2, Rm).times(Am + ""), bm = DD(new km(dm + "." + Um.slice(1)), Lm - 10).plus(Pm), km.precision = Rm, null == Hm ? (SA = !0, PD(bm, Rm)) : bm;
      for (; dm < 7 && 1 != dm || 1 == dm && Um.charAt(1) > 3;) dm = (Um = mD((bm = bm.times(mm)).d)).charAt(0), hm++;
      for (Am = dD(bm), dm > 1 ? (bm = new km("0." + Um), Am++) : bm = new km(dm + "." + Um.slice(1)), Bm = Dm = bm = HD(bm.minus(TA), bm.plus(TA), Lm), Fm = PD(bm.times(bm), Lm), xm = 3;;) {
        if (Dm = PD(Dm.times(Fm), Lm), mD((Pm = Bm.plus(HD(Dm, new km(xm), Lm))).d).slice(0, Lm) === mD(Bm.d).slice(0, Lm)) return Bm = Bm.times(2), 0 !== Am && (Bm = Bm.plus(xD(km, Lm + 2, Rm).times(Am + ""))), Bm = HD(Bm, new km(hm), Lm), km.precision = Rm, null == Hm ? (SA = !0, PD(Bm, Rm)) : Bm;
        Bm = Pm, xm += 2
      }
    }

    function BD(mm, Hm) {
      var Um, dm, xm;
      for ((Um = Hm.indexOf(".")) > -1 && (Hm = Hm.replace(".", "")), (dm = Hm.search(/e/i)) > 0 ? (Um < 0 && (Um = dm), Um += +Hm.slice(dm + 1), Hm = Hm.substring(0, dm)) : Um < 0 && (Um = Hm.length), dm = 0; 48 === Hm.charCodeAt(dm);) ++dm;
      for (xm = Hm.length; 48 === Hm.charCodeAt(xm - 1);) --xm;
      if (Hm = Hm.slice(dm, xm)) {
        if (xm -= dm, Um = Um - dm - 1, mm.e = EA(Um / 7), mm.d = [], dm = (Um + 1) % 7, Um < 0 && (dm += 7), dm < xm) {
          for (dm && mm.d.push(+Hm.slice(0, dm)), xm -= 7; dm < xm;) mm.d.push(+Hm.slice(dm, dm += 7));
          dm = 7 - (Hm = Hm.slice(dm)).length
        } else dm -= xm;
        for (; dm--;) Hm += "0";
        if (mm.d.push(+Hm), SA && (mm.e > GA || mm.e < -GA)) throw Error(yA + Um)
      } else mm.s = 0, mm.e = 0, mm.d = [0];
      return mm
    }

    function PD(mm, Hm, Um) {
      var dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm = mm.d;
      for (Dm = 1, Am = hm[0]; Am >= 10; Am /= 10) Dm++;
      if ((dm = Hm - Dm) < 0) dm += 7, xm = Hm, Lm = hm[Fm = 0];
      else {
        if ((Fm = Math.ceil((dm + 1) / 7)) >= (Am = hm.length)) return mm;
        for (Lm = Am = hm[Fm], Dm = 1; Am >= 10; Am /= 10) Dm++;
        xm = (dm %= 7) - 7 + Dm
      }
      if (void 0 !== Um && (Bm = Lm / (Am = VA(10, Dm - xm - 1)) % 10 | 0, Pm = Hm < 0 || void 0 !== hm[Fm + 1] || Lm % Am, Pm = Um < 4 ? (Bm || Pm) && (0 == Um || Um == (mm.s < 0 ? 3 : 2)) : Bm > 5 || 5 == Bm && (4 == Um || Pm || 6 == Um && (dm > 0 ? xm > 0 ? Lm / VA(10, Dm - xm) : 0 : hm[Fm - 1]) % 10 & 1 || Um == (mm.s < 0 ? 8 : 7))), Hm < 1 || !hm[0]) return Pm ? (Am = dD(mm), hm.length = 1, Hm = Hm - Am - 1, hm[0] = VA(10, (7 - Hm % 7) % 7), mm.e = EA(-Hm / 7) || 0) : (hm.length = 1, hm[0] = mm.e = mm.s = 0), mm;
      if (0 == dm ? (hm.length = Fm, Am = 1, Fm--) : (hm.length = Fm + 1, Am = VA(10, 7 - dm), hm[Fm] = xm > 0 ? (Lm / VA(10, Dm - xm) % VA(10, xm) | 0) * Am : 0), Pm)
        for (;;) {
          if (0 == Fm) {
            (hm[0] += Am) == OA && (hm[0] = 1, ++mm.e);
            break
          }
          if (hm[Fm] += Am, hm[Fm] != OA) break;
          hm[Fm--] = 0, Am = 1
        }
      for (dm = hm.length; 0 === hm[--dm];) hm.pop();
      if (SA && (mm.e > GA || mm.e < -GA)) throw Error(yA + dD(mm));
      return mm
    }

    function LD(mm, Hm) {
      var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm = mm.constructor,
        am = bm.precision;
      if (!mm.s || !Hm.s) return Hm.s ? Hm.s = -Hm.s : Hm = new bm(mm), SA ? PD(Hm, am) : Hm;
      if (Pm = mm.d, hm = Hm.d, dm = Hm.e, Lm = mm.e, Pm = Pm.slice(), Dm = Lm - dm) {
        for ((Fm = Dm < 0) ? (Um = Pm, Dm = -Dm, Bm = hm.length) : (Um = hm, dm = Lm, Bm = Pm.length), Dm > (xm = Math.max(Math.ceil(am / 7), Bm) + 2) && (Dm = xm, Um.length = 1), Um.reverse(), xm = Dm; xm--;) Um.push(0);
        Um.reverse()
      } else {
        for ((Fm = (xm = Pm.length) < (Bm = hm.length)) && (Bm = xm), xm = 0; xm < Bm; xm++)
          if (Pm[xm] != hm[xm]) {
            Fm = Pm[xm] < hm[xm];
            break
          } Dm = 0
      }
      for (Fm && (Um = Pm, Pm = hm, hm = Um, Hm.s = -Hm.s), Bm = Pm.length, xm = hm.length - Bm; xm > 0; --xm) Pm[Bm++] = 0;
      for (xm = hm.length; xm > Dm;) {
        if (Pm[--xm] < hm[xm]) {
          for (Am = xm; Am && 0 === Pm[--Am];) Pm[Am] = OA - 1;
          --Pm[Am], Pm[xm] += OA
        }
        Pm[xm] -= hm[xm]
      }
      for (; 0 === Pm[--Bm];) Pm.pop();
      for (; 0 === Pm[0]; Pm.shift()) --dm;
      return Pm[0] ? (Hm.d = Pm, Hm.e = dm, SA ? PD(Hm, am) : Hm) : new bm(0)
    }

    function FD(mm, Hm, Um) {
      var dm, xm = dD(mm),
        Am = mD(mm.d),
        Dm = Am.length;
      return Hm ? (Um && (dm = Um - Dm) > 0 ? Am = Am.charAt(0) + "." + Am.slice(1) + AD(dm) : Dm > 1 && (Am = Am.charAt(0) + "." + Am.slice(1)), Am = Am + (xm < 0 ? "e" : "e+") + xm) : xm < 0 ? (Am = "0." + AD(-xm - 1) + Am, Um && (dm = Um - Dm) > 0 && (Am += AD(dm))) : xm >= Dm ? (Am += AD(xm + 1 - Dm), Um && (dm = Um - xm - 1) > 0 && (Am = Am + "." + AD(dm))) : ((dm = xm + 1) < Dm && (Am = Am.slice(0, dm) + "." + Am.slice(dm)), Um && (dm = Um - Dm) > 0 && (xm + 1 === Dm && (Am += "."), Am += AD(dm))), mm.s < 0 ? "-" + Am : Am
    }

    function hD(mm, Hm) {
      if (mm.length > Hm) return mm.length = Hm, !0
    }

    function bD(mm) {
      if (!mm || "object" !== typeof mm) throw Error(rA + "Object expected");
      var Hm, Um, dm, xm = ["precision", 1, eA, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Hm = 0; Hm < xm.length; Hm += 3)
        if (void 0 !== (dm = mm[Um = xm[Hm]])) {
          if (!(EA(dm) === dm && dm >= xm[Hm + 1] && dm <= xm[Hm + 2])) throw Error(gA + Um + ": " + dm);
          this[Um] = dm
        } if (void 0 !== (dm = mm[Um = "LN10"])) {
        if (dm != Math.LN10) throw Error(gA + Um + ": " + dm);
        this[Um] = new this(dm)
      }
      return this
    }
    var aD = function mm(Hm) {
      var Um, dm, xm;

      function Am(mm) {
        var Hm = this;
        if (!(Hm instanceof Am)) return new Am(mm);
        if (Hm.constructor = Am, mm instanceof Am) return Hm.s = mm.s, Hm.e = mm.e, void(Hm.d = (mm = mm.d) ? mm.slice() : mm);
        if ("number" === typeof mm) {
          if (0 * mm !== 0) throw Error(gA + mm);
          if (mm > 0) Hm.s = 1;
          else {
            if (!(mm < 0)) return Hm.s = 0, Hm.e = 0, void(Hm.d = [0]);
            mm = -mm, Hm.s = -1
          }
          return mm === ~~mm && mm < 1e7 ? (Hm.e = 0, void(Hm.d = [mm])) : BD(Hm, mm.toString())
        }
        if ("string" !== typeof mm) throw Error(gA + mm);
        if (45 === mm.charCodeAt(0) ? (mm = mm.slice(1), Hm.s = -1) : Hm.s = 1, !WA.test(mm)) throw Error(gA + mm);
        BD(Hm, mm)
      }
      if (Am.prototype = wA, Am.ROUND_UP = 0, Am.ROUND_DOWN = 1, Am.ROUND_CEIL = 2, Am.ROUND_FLOOR = 3, Am.ROUND_HALF_UP = 4, Am.ROUND_HALF_DOWN = 5, Am.ROUND_HALF_EVEN = 6, Am.ROUND_HALF_CEIL = 7, Am.ROUND_HALF_FLOOR = 8, Am.clone = mm, Am.config = Am.set = bD, void 0 === Hm && (Hm = {}), Hm)
        for (xm = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Um = 0; Um < xm.length;) Hm.hasOwnProperty(dm = xm[Um++]) || (Hm[dm] = this[dm]);
      return Am.config(Hm), Am
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    TA = new aD(1);
    var kD, RD = aD;
    ! function(mm) {
      mm.AED = "aed", mm.AFN = "afn", mm.ALL = "all", mm.AMD = "amd", mm.ANG = "ang", mm.AOA = "aoa", mm.ARS = "ars", mm.AUD = "aud", mm.AWG = "awg", mm.AZN = "azn", mm.BAM = "bam", mm.BBD = "bbd", mm.BDT = "bdt", mm.BGN = "bgn", mm.BHD = "bhd", mm.BIF = "bif", mm.BMD = "bmd", mm.BND = "bnd", mm.BOB = "bob", mm.BOV = "bov", mm.BRL = "brl", mm.BSD = "bsd", mm.BTN = "btn", mm.BWP = "bwp", mm.BYN = "byn", mm.BYR = "byr", mm.BZD = "bzd", mm.CAD = "cad", mm.CDF = "cdf", mm.CHE = "che", mm.CHF = "chf", mm.CHW = "chw", mm.CLF = "clf", mm.CLP = "clp", mm.CNY = "cny", mm.COP = "cop", mm.COU = "cou", mm.CRC = "crc", mm.CUC = "cuc", mm.CUP = "cup", mm.CVE = "cve", mm.CZK = "czk", mm.DJF = "djf", mm.DKK = "dkk", mm.DOP = "dop", mm.DZD = "dzd", mm.EGP = "egp", mm.ERN = "ern", mm.ETB = "etb", mm.EUR = "eur", mm.FJD = "fjd", mm.FKP = "fkp", mm.GBP = "gbp", mm.GEL = "gel", mm.GHS = "ghs", mm.GIP = "gip", mm.GMD = "gmd", mm.GNF = "gnf", mm.GTQ = "gtq", mm.GYD = "gyd", mm.HKD = "hkd", mm.HNL = "hnl", mm.HRK = "hrk", mm.HTG = "htg", mm.HUF = "huf", mm.IDR = "idr", mm.ILS = "ils", mm.INR = "inr", mm.IQD = "iqd", mm.IRR = "irr", mm.ISK = "isk", mm.JMD = "jmd", mm.JOD = "jod", mm.JPY = "jpy", mm.KES = "kes", mm.KGS = "kgs", mm.KHR = "khr", mm.KMF = "kmf", mm.KPW = "kpw", mm.KRW = "krw", mm.KWD = "kwd", mm.KYD = "kyd", mm.KZT = "kzt", mm.LAK = "lak", mm.LBP = "lbp", mm.LKR = "lkr", mm.LRD = "lrd", mm.LSL = "lsl", mm.LTL = "ltl", mm.LVL = "lvl", mm.LYD = "lyd", mm.MAD = "mad", mm.MDL = "mdl", mm.MGA = "mga", mm.MKD = "mkd", mm.MMK = "mmk", mm.MNT = "mnt", mm.MOP = "mop", mm.MRO = "mro", mm.MUR = "mur", mm.MVR = "mvr", mm.MWK = "mwk", mm.MXN = "mxn", mm.MXV = "mxv", mm.MYR = "myr", mm.MZN = "mzn", mm.NAD = "nad", mm.NGN = "ngn", mm.NIO = "nio", mm.NOK = "nok", mm.NPR = "npr", mm.NZD = "nzd", mm.OMR = "omr", mm.PAB = "pab", mm.PEN = "pen", mm.PGK = "pgk", mm.PHP = "php", mm.PKR = "pkr", mm.PLN = "pln", mm.PYG = "pyg", mm.QAR = "qar", mm.RON = "ron", mm.RSD = "rsd", mm.RUB = "rub", mm.RWF = "rwf", mm.SAR = "sar", mm.SBD = "sbd", mm.SCR = "scr", mm.SDG = "sdg", mm.SEK = "sek", mm.SGD = "sgd", mm.SHP = "shp", mm.SLL = "sll", mm.SOS = "sos", mm.SRD = "srd", mm.SSP = "ssp", mm.STD = "std", mm.SVC = "svc", mm.SYP = "syp", mm.SZL = "szl", mm.THB = "thb", mm.TJS = "tjs", mm.TMT = "tmt", mm.TND = "tnd", mm.TOP = "top", mm.TRY = "try", mm.TTD = "ttd", mm.TWD = "twd", mm.TZS = "tzs", mm.UAH = "uah", mm.UGX = "ugx", mm.USD = "usd", mm.USN = "usn", mm.USS = "uss", mm.UYI = "uyi", mm.UYU = "uyu", mm.UZS = "uzs", mm.VEF = "vef", mm.VND = "vnd", mm.VUV = "vuv", mm.WST = "wst", mm.XAF = "xaf", mm.XAG = "xag", mm.XAU = "xau", mm.XBA = "xba", mm.XBB = "xbb", mm.XBC = "xbc", mm.XBD = "xbd", mm.XCD = "xcd", mm.XDR = "xdr", mm.XFU = "xfu", mm.XOF = "xof", mm.XPD = "xpd", mm.XPF = "xpf", mm.XPT = "xpt", mm.XSU = "xsu", mm.XTS = "xts", mm.XUA = "xua", mm.YER = "yer", mm.ZAR = "zar", mm.ZMW = "zmw", mm.ZWL = "zwl"
    }(kD || (kD = {}));
    const lD = {
      [kD.AED]: 2,
      [kD.AFN]: 2,
      [kD.ALL]: 2,
      [kD.AMD]: 2,
      [kD.ANG]: 2,
      [kD.AOA]: 2,
      [kD.ARS]: 2,
      [kD.AUD]: 2,
      [kD.AWG]: 2,
      [kD.AZN]: 2,
      [kD.BAM]: 2,
      [kD.BBD]: 2,
      [kD.BDT]: 2,
      [kD.BGN]: 2,
      [kD.BHD]: 3,
      [kD.BIF]: 0,
      [kD.BMD]: 2,
      [kD.BND]: 2,
      [kD.BOB]: 2,
      [kD.BOV]: 2,
      [kD.BRL]: 2,
      [kD.BSD]: 2,
      [kD.BTN]: 2,
      [kD.BWP]: 2,
      [kD.BYR]: 0,
      [kD.BYN]: 2,
      [kD.BZD]: 2,
      [kD.CAD]: 2,
      [kD.CDF]: 2,
      [kD.CHE]: 2,
      [kD.CHF]: 2,
      [kD.CHW]: 2,
      [kD.CLF]: 0,
      [kD.CLP]: 0,
      [kD.CNY]: 2,
      [kD.COP]: 2,
      [kD.COU]: 2,
      [kD.CRC]: 2,
      [kD.CUC]: 2,
      [kD.CUP]: 2,
      [kD.CVE]: 2,
      [kD.CZK]: 2,
      [kD.DJF]: 0,
      [kD.DKK]: 2,
      [kD.DOP]: 2,
      [kD.DZD]: 2,
      [kD.EGP]: 2,
      [kD.ERN]: 2,
      [kD.ETB]: 2,
      [kD.EUR]: 2,
      [kD.FJD]: 2,
      [kD.FKP]: 2,
      [kD.GBP]: 2,
      [kD.GEL]: 2,
      [kD.GHS]: 2,
      [kD.GIP]: 2,
      [kD.GMD]: 2,
      [kD.GNF]: 0,
      [kD.GTQ]: 2,
      [kD.GYD]: 2,
      [kD.HKD]: 2,
      [kD.HNL]: 2,
      [kD.HRK]: 2,
      [kD.HTG]: 2,
      [kD.HUF]: 2,
      [kD.IDR]: 2,
      [kD.ILS]: 2,
      [kD.INR]: 2,
      [kD.IQD]: 3,
      [kD.IRR]: 2,
      [kD.ISK]: 0,
      [kD.JMD]: 2,
      [kD.JOD]: 3,
      [kD.JPY]: 0,
      [kD.KES]: 2,
      [kD.KGS]: 2,
      [kD.KHR]: 2,
      [kD.KMF]: 0,
      [kD.KPW]: 2,
      [kD.KRW]: 0,
      [kD.KWD]: 3,
      [kD.KYD]: 2,
      [kD.KZT]: 2,
      [kD.LAK]: 2,
      [kD.LBP]: 2,
      [kD.LKR]: 2,
      [kD.LRD]: 2,
      [kD.LSL]: 2,
      [kD.LTL]: 2,
      [kD.LVL]: 2,
      [kD.LYD]: 3,
      [kD.MAD]: 2,
      [kD.MDL]: 2,
      [kD.MGA]: 2,
      [kD.MKD]: 2,
      [kD.MMK]: 2,
      [kD.MNT]: 2,
      [kD.MOP]: 2,
      [kD.MRO]: 2,
      [kD.MUR]: 2,
      [kD.MVR]: 2,
      [kD.MWK]: 2,
      [kD.MXN]: 2,
      [kD.MXV]: 2,
      [kD.MYR]: 2,
      [kD.MZN]: 2,
      [kD.NAD]: 2,
      [kD.NGN]: 2,
      [kD.NIO]: 2,
      [kD.NOK]: 2,
      [kD.NPR]: 2,
      [kD.NZD]: 2,
      [kD.OMR]: 3,
      [kD.PAB]: 2,
      [kD.PEN]: 2,
      [kD.PGK]: 2,
      [kD.PHP]: 2,
      [kD.PKR]: 2,
      [kD.PLN]: 2,
      [kD.PYG]: 0,
      [kD.QAR]: 2,
      [kD.RON]: 2,
      [kD.RSD]: 2,
      [kD.RUB]: 2,
      [kD.RWF]: 0,
      [kD.SAR]: 2,
      [kD.SBD]: 2,
      [kD.SCR]: 2,
      [kD.SDG]: 2,
      [kD.SEK]: 2,
      [kD.SGD]: 2,
      [kD.SHP]: 2,
      [kD.SLL]: 2,
      [kD.SOS]: 2,
      [kD.SRD]: 2,
      [kD.SSP]: 2,
      [kD.STD]: 2,
      [kD.SVC]: 2,
      [kD.SYP]: 2,
      [kD.SZL]: 2,
      [kD.THB]: 2,
      [kD.TJS]: 2,
      [kD.TMT]: 2,
      [kD.TND]: 3,
      [kD.TOP]: 2,
      [kD.TRY]: 2,
      [kD.TTD]: 2,
      [kD.TWD]: 2,
      [kD.TZS]: 2,
      [kD.UAH]: 2,
      [kD.UGX]: 0,
      [kD.USD]: 2,
      [kD.USN]: 2,
      [kD.USS]: 2,
      [kD.UYI]: 0,
      [kD.UYU]: 2,
      [kD.UZS]: 2,
      [kD.VEF]: 2,
      [kD.VND]: 0,
      [kD.VUV]: 0,
      [kD.WST]: 2,
      [kD.XAF]: 0,
      [kD.XAG]: 0,
      [kD.XAU]: 0,
      [kD.XBA]: 0,
      [kD.XBB]: 0,
      [kD.XBC]: 0,
      [kD.XBD]: 0,
      [kD.XCD]: 2,
      [kD.XDR]: 0,
      [kD.XFU]: 0,
      [kD.XOF]: 0,
      [kD.XPD]: 0,
      [kD.XPF]: 0,
      [kD.XPT]: 0,
      [kD.XSU]: 0,
      [kD.XTS]: 0,
      [kD.XUA]: 0,
      [kD.YER]: 2,
      [kD.ZAR]: 2,
      [kD.ZMW]: 2,
      [kD.ZWL]: 2
    };
    var ID, ND = {
        formatPrice: function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Um,
            currency: dm
          } = mm;
          return Intl.NumberFormat(Hm, {
            style: "currency",
            currency: dm
          }).format(function(mm, Hm) {
            const Um = lD[Hm];
            if (null == Um) return console.warn(`Unexpected currency ${Hm}`), mm;
            return new RD(mm).dividedBy(10 ** Um).toNumber()
          }(Um, dm))
        }
      },
      sD = {
        exports: {}
      };
    ID || (ID = 1, function(mm, Hm) {
      var Um = "__lodash_hash_undefined__",
        dm = 9007199254740991,
        Am = "[object Arguments]",
        Dm = "[object Array]",
        Bm = "[object Boolean]",
        Pm = "[object Date]",
        Lm = "[object Error]",
        Fm = "[object Function]",
        hm = "[object Map]",
        bm = "[object Number]",
        am = "[object Object]",
        km = "[object Promise]",
        Rm = "[object RegExp]",
        lm = "[object Set]",
        Im = "[object String]",
        Nm = "[object Symbol]",
        sm = "[object WeakMap]",
        pm = "[object ArrayBuffer]",
        Mm = "[object DataView]",
        Km = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Qm = /^\w*$/,
        qm = /^\./,
        cm = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Xm = /\\(\\)?/g,
        tm = /^\[object .+?Constructor\]$/,
        jm = /^(?:0|[1-9]\d*)$/,
        Zm = {};
      Zm["[object Float32Array]"] = Zm["[object Float64Array]"] = Zm["[object Int8Array]"] = Zm["[object Int16Array]"] = Zm["[object Int32Array]"] = Zm["[object Uint8Array]"] = Zm["[object Uint8ClampedArray]"] = Zm["[object Uint16Array]"] = Zm["[object Uint32Array]"] = !0, Zm[Am] = Zm[Dm] = Zm[pm] = Zm[Bm] = Zm[Mm] = Zm[Pm] = Zm[Lm] = Zm[Fm] = Zm[hm] = Zm[bm] = Zm[am] = Zm[Rm] = Zm[lm] = Zm[Im] = Zm[sm] = !1;
      var Cm = "object" == typeof xm && xm && xm.Object === Object && xm,
        nm = "object" == typeof self && self && self.Object === Object && self,
        om = Cm || nm || Function("return this")(),
        zm = Hm && !Hm.nodeType && Hm,
        Jm = zm && mm && !mm.nodeType && mm,
        um = Jm && Jm.exports === zm && Cm.process,
        Tm = function() {
          try {
            return um && um.binding("util")
          } catch (mm) {}
        }(),
        em = Tm && Tm.isTypedArray;

      function Sm(mm, Hm) {
        for (var Um = -1, dm = mm ? mm.length : 0; ++Um < dm && !1 !== Hm(mm[Um], Um, mm););
        return mm
      }

      function rm(mm, Hm) {
        for (var Um = -1, dm = mm ? mm.length : 0; ++Um < dm;)
          if (Hm(mm[Um], Um, mm)) return !0;
        return !1
      }

      function gm(mm) {
        var Hm = !1;
        if (null != mm && "function" != typeof mm.toString) try {
          Hm = !!(mm + "")
        } catch (Um) {}
        return Hm
      }

      function ym(mm) {
        var Hm = -1,
          Um = Array(mm.size);
        return mm.forEach((function(mm, dm) {
          Um[++Hm] = [dm, mm]
        })), Um
      }

      function Em(mm, Hm) {
        return function(Um) {
          return mm(Hm(Um))
        }
      }

      function Vm(mm) {
        var Hm = -1,
          Um = Array(mm.size);
        return mm.forEach((function(mm) {
          Um[++Hm] = mm
        })), Um
      }
      var Wm = Array.prototype,
        Om = Function.prototype,
        fm = Object.prototype,
        Gm = om["__core-js_shared__"],
        wm = function() {
          var mm = /[^.]+$/.exec(Gm && Gm.keys && Gm.keys.IE_PROTO || "");
          return mm ? "Symbol(src)_1." + mm : ""
        }(),
        Ym = Om.toString,
        im = fm.hasOwnProperty,
        mH = fm.toString,
        HH = RegExp("^" + Ym.call(im).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        UH = om.Symbol,
        dH = om.Uint8Array,
        xH = Em(Object.getPrototypeOf, Object),
        AH = Object.create,
        DH = fm.propertyIsEnumerable,
        BH = Wm.splice,
        PH = Em(Object.keys, Object),
        LH = gH(om, "DataView"),
        FH = gH(om, "Map"),
        hH = gH(om, "Promise"),
        bH = gH(om, "Set"),
        aH = gH(om, "WeakMap"),
        kH = gH(Object, "create"),
        RH = wH(LH),
        lH = wH(FH),
        IH = wH(hH),
        NH = wH(bH),
        sH = wH(aH),
        pH = UH ? UH.prototype : void 0,
        MH = pH ? pH.valueOf : void 0,
        KH = pH ? pH.toString : void 0;

      function QH(mm) {
        var Hm = -1,
          Um = mm ? mm.length : 0;
        for (this.clear(); ++Hm < Um;) {
          var dm = mm[Hm];
          this.set(dm[0], dm[1])
        }
      }

      function qH(mm) {
        var Hm = -1,
          Um = mm ? mm.length : 0;
        for (this.clear(); ++Hm < Um;) {
          var dm = mm[Hm];
          this.set(dm[0], dm[1])
        }
      }

      function cH(mm) {
        var Hm = -1,
          Um = mm ? mm.length : 0;
        for (this.clear(); ++Hm < Um;) {
          var dm = mm[Hm];
          this.set(dm[0], dm[1])
        }
      }

      function vH(mm) {
        var Hm = -1,
          Um = mm ? mm.length : 0;
        for (this.__data__ = new cH; ++Hm < Um;) this.add(mm[Hm])
      }

      function XH(mm) {
        this.__data__ = new qH(mm)
      }

      function tH(mm, Hm) {
        var Um = HU(mm) || mU(mm) ? function(mm, Hm) {
            for (var Um = -1, dm = Array(mm); ++Um < mm;) dm[Um] = Hm(Um);
            return dm
          }(mm.length, String) : [],
          dm = Um.length,
          xm = !!dm;
        for (var Am in mm) !im.call(mm, Am) || xm && ("length" == Am || EH(Am, dm)) || Um.push(Am);
        return Um
      }

      function jH(mm, Hm) {
        for (var Um = mm.length; Um--;)
          if (iH(mm[Um][0], Hm)) return Um;
        return -1
      }
      QH.prototype.clear = function() {
        this.__data__ = kH ? kH(null) : {}
      }, QH.prototype.delete = function(mm) {
        return this.has(mm) && delete this.__data__[mm]
      }, QH.prototype.get = function(mm) {
        var Hm = this.__data__;
        if (kH) {
          var dm = Hm[mm];
          return dm === Um ? void 0 : dm
        }
        return im.call(Hm, mm) ? Hm[mm] : void 0
      }, QH.prototype.has = function(mm) {
        var Hm = this.__data__;
        return kH ? void 0 !== Hm[mm] : im.call(Hm, mm)
      }, QH.prototype.set = function(mm, Hm) {
        return this.__data__[mm] = kH && void 0 === Hm ? Um : Hm, this
      }, qH.prototype.clear = function() {
        this.__data__ = []
      }, qH.prototype.delete = function(mm) {
        var Hm = this.__data__,
          Um = jH(Hm, mm);
        return !(Um < 0) && (Um == Hm.length - 1 ? Hm.pop() : BH.call(Hm, Um, 1), !0)
      }, qH.prototype.get = function(mm) {
        var Hm = this.__data__,
          Um = jH(Hm, mm);
        return Um < 0 ? void 0 : Hm[Um][1]
      }, qH.prototype.has = function(mm) {
        return jH(this.__data__, mm) > -1
      }, qH.prototype.set = function(mm, Hm) {
        var Um = this.__data__,
          dm = jH(Um, mm);
        return dm < 0 ? Um.push([mm, Hm]) : Um[dm][1] = Hm, this
      }, cH.prototype.clear = function() {
        this.__data__ = {
          hash: new QH,
          map: new(FH || qH),
          string: new QH
        }
      }, cH.prototype.delete = function(mm) {
        return rH(this, mm).delete(mm)
      }, cH.prototype.get = function(mm) {
        return rH(this, mm).get(mm)
      }, cH.prototype.has = function(mm) {
        return rH(this, mm).has(mm)
      }, cH.prototype.set = function(mm, Hm) {
        return rH(this, mm).set(mm, Hm), this
      }, vH.prototype.add = vH.prototype.push = function(mm) {
        return this.__data__.set(mm, Um), this
      }, vH.prototype.has = function(mm) {
        return this.__data__.has(mm)
      }, XH.prototype.clear = function() {
        this.__data__ = new qH
      }, XH.prototype.delete = function(mm) {
        return this.__data__.delete(mm)
      }, XH.prototype.get = function(mm) {
        return this.__data__.get(mm)
      }, XH.prototype.has = function(mm) {
        return this.__data__.has(mm)
      }, XH.prototype.set = function(mm, Hm) {
        var Um = this.__data__;
        if (Um instanceof qH) {
          var dm = Um.__data__;
          if (!FH || dm.length < 199) return dm.push([mm, Hm]), this;
          Um = this.__data__ = new cH(dm)
        }
        return Um.set(mm, Hm), this
      };
      var ZH = function(mm, Hm, Um) {
        for (var dm = -1, xm = Object(mm), Am = Um(mm), Dm = Am.length; Dm--;) {
          var Bm = Am[++dm];
          if (!1 === Hm(xm[Bm], Bm, xm)) break
        }
        return mm
      };

      function CH(mm, Hm) {
        return mm && ZH(mm, Hm, FU)
      }

      function nH(mm, Hm) {
        for (var Um = 0, dm = (Hm = VH(Hm, mm) ? [Hm] : eH(Hm)).length; null != mm && Um < dm;) mm = mm[GH(Hm[Um++])];
        return Um && Um == dm ? mm : void 0
      }

      function oH(mm, Hm) {
        return null != mm && Hm in Object(mm)
      }

      function zH(mm, Hm, Um, dm, xm) {
        return mm === Hm || (null == mm || null == Hm || !AU(mm) && !DU(Hm) ? mm !== mm && Hm !== Hm : function(mm, Hm, Um, dm, xm, Fm) {
          var km = HU(mm),
            sm = HU(Hm),
            Km = Dm,
            Qm = Dm;
          km || (Km = (Km = yH(mm)) == Am ? am : Km), sm || (Qm = (Qm = yH(Hm)) == Am ? am : Qm);
          var qm = Km == am && !gm(mm),
            cm = Qm == am && !gm(Hm),
            Xm = Km == Qm;
          if (Xm && !qm) return Fm || (Fm = new XH), km || LU(mm) ? SH(mm, Hm, Um, dm, xm, Fm) : function(mm, Hm, Um, dm, xm, Am, Dm) {
            switch (Um) {
              case Mm:
                if (mm.byteLength != Hm.byteLength || mm.byteOffset != Hm.byteOffset) return !1;
                mm = mm.buffer, Hm = Hm.buffer;
              case pm:
                return !(mm.byteLength != Hm.byteLength || !dm(new dH(mm), new dH(Hm)));
              case Bm:
              case Pm:
              case bm:
                return iH(+mm, +Hm);
              case Lm:
                return mm.name == Hm.name && mm.message == Hm.message;
              case Rm:
              case Im:
                return mm == Hm + "";
              case hm:
                var Fm = ym;
              case lm:
                var am = 2 & Am;
                if (Fm || (Fm = Vm), mm.size != Hm.size && !am) return !1;
                var km = Dm.get(mm);
                if (km) return km == Hm;
                Am |= 1, Dm.set(mm, Hm);
                var sm = SH(Fm(mm), Fm(Hm), dm, xm, Am, Dm);
                return Dm.delete(mm), sm;
              case Nm:
                if (MH) return MH.call(mm) == MH.call(Hm)
            }
            return !1
          }(mm, Hm, Km, Um, dm, xm, Fm);
          if (!(2 & xm)) {
            var tm = qm && im.call(mm, "__wrapped__"),
              jm = cm && im.call(Hm, "__wrapped__");
            if (tm || jm) {
              var Zm = tm ? mm.value() : mm,
                Cm = jm ? Hm.value() : Hm;
              return Fm || (Fm = new XH), Um(Zm, Cm, dm, xm, Fm)
            }
          }
          return !!Xm && (Fm || (Fm = new XH), function(mm, Hm, Um, dm, xm, Am) {
            var Dm = 2 & xm,
              Bm = FU(mm),
              Pm = Bm.length,
              Lm = FU(Hm),
              Fm = Lm.length;
            if (Pm != Fm && !Dm) return !1;
            for (var hm = Pm; hm--;) {
              var bm = Bm[hm];
              if (!(Dm ? bm in Hm : im.call(Hm, bm))) return !1
            }
            var am = Am.get(mm);
            if (am && Am.get(Hm)) return am == Hm;
            var km = !0;
            Am.set(mm, Hm), Am.set(Hm, mm);
            for (var Rm = Dm; ++hm < Pm;) {
              var lm = mm[bm = Bm[hm]],
                Im = Hm[bm];
              if (dm) var Nm = Dm ? dm(Im, lm, bm, Hm, mm, Am) : dm(lm, Im, bm, mm, Hm, Am);
              if (!(void 0 === Nm ? lm === Im || Um(lm, Im, dm, xm, Am) : Nm)) {
                km = !1;
                break
              }
              Rm || (Rm = "constructor" == bm)
            }
            if (km && !Rm) {
              var sm = mm.constructor,
                pm = Hm.constructor;
              sm == pm || !("constructor" in mm) || !("constructor" in Hm) || "function" == typeof sm && sm instanceof sm && "function" == typeof pm && pm instanceof pm || (km = !1)
            }
            return Am.delete(mm), Am.delete(Hm), km
          }(mm, Hm, Um, dm, xm, Fm))
        }(mm, Hm, zH, Um, dm, xm))
      }

      function JH(mm) {
        return !(!AU(mm) || (Hm = mm, wm && wm in Hm)) && (dU(mm) || gm(mm) ? HH : tm).test(wH(mm));
        var Hm
      }

      function uH(mm) {
        return "function" == typeof mm ? mm : null == mm ? hU : "object" == typeof mm ? HU(mm) ? (Hm = mm[0], Um = mm[1], VH(Hm) && WH(Um) ? OH(GH(Hm), Um) : function(mm) {
          var dm = function(mm, Hm, Um) {
            var dm = null == mm ? void 0 : nH(mm, Hm);
            return void 0 === dm ? Um : dm
          }(mm, Hm);
          return void 0 === dm && dm === Um ? function(mm, Hm) {
            return null != mm && function(mm, Hm, Um) {
              Hm = VH(Hm, mm) ? [Hm] : eH(Hm);
              for (var dm, xm = -1, Am = Hm.length; ++xm < Am;) {
                var Dm = GH(Hm[xm]);
                if (!(dm = null != mm && Um(mm, Dm))) break;
                mm = mm[Dm]
              }
              return dm || !!(Am = mm ? mm.length : 0) && xU(Am) && EH(Dm, Am) && (HU(mm) || mU(mm))
            }(mm, Hm, oH)
          }(mm, Hm) : zH(Um, dm, void 0, 3)
        }) : function(mm) {
          var Hm = function(mm) {
            for (var Hm = FU(mm), Um = Hm.length; Um--;) {
              var dm = Hm[Um],
                xm = mm[dm];
              Hm[Um] = [dm, xm, WH(xm)]
            }
            return Hm
          }(mm);
          return 1 == Hm.length && Hm[0][2] ? OH(Hm[0][0], Hm[0][1]) : function(Um) {
            return Um === mm || function(mm, Hm, Um, dm) {
              var xm = Um.length,
                Am = xm;
              if (null == mm) return !Am;
              for (mm = Object(mm); xm--;) {
                var Dm = Um[xm];
                if (Dm[2] ? Dm[1] !== mm[Dm[0]] : !(Dm[0] in mm)) return !1
              }
              for (; ++xm < Am;) {
                var Bm = (Dm = Um[xm])[0],
                  Pm = mm[Bm],
                  Lm = Dm[1];
                if (Dm[2]) {
                  if (void 0 === Pm && !(Bm in mm)) return !1
                } else if (!zH(Lm, Pm, dm, 3, new XH)) return !1
              }
              return !0
            }(Um, 0, Hm)
          }
        }(mm) : function(mm) {
          return VH(mm) ? (Hm = GH(mm), function(mm) {
            return null == mm ? void 0 : mm[Hm]
          }) : function(mm) {
            return function(Hm) {
              return nH(Hm, mm)
            }
          }(mm);
          var Hm
        }(mm);
        var Hm, Um
      }

      function TH(mm) {
        if (! function(mm) {
            var Hm = mm && mm.constructor,
              Um = "function" == typeof Hm && Hm.prototype || fm;
            return mm === Um
          }(mm)) return PH(mm);
        var Hm = [];
        for (var Um in Object(mm)) im.call(mm, Um) && "constructor" != Um && Hm.push(Um);
        return Hm
      }

      function eH(mm) {
        return HU(mm) ? mm : fH(mm)
      }

      function SH(mm, Hm, Um, dm, xm, Am) {
        var Dm = 2 & xm,
          Bm = mm.length,
          Pm = Hm.length;
        if (Bm != Pm && !(Dm && Pm > Bm)) return !1;
        var Lm = Am.get(mm);
        if (Lm && Am.get(Hm)) return Lm == Hm;
        var Fm = -1,
          hm = !0,
          bm = 1 & xm ? new vH : void 0;
        for (Am.set(mm, Hm), Am.set(Hm, mm); ++Fm < Bm;) {
          var am = mm[Fm],
            km = Hm[Fm];
          if (dm) var Rm = Dm ? dm(km, am, Fm, Hm, mm, Am) : dm(am, km, Fm, mm, Hm, Am);
          if (void 0 !== Rm) {
            if (Rm) continue;
            hm = !1;
            break
          }
          if (bm) {
            if (!rm(Hm, (function(mm, Hm) {
                if (!bm.has(Hm) && (am === mm || Um(am, mm, dm, xm, Am))) return bm.add(Hm)
              }))) {
              hm = !1;
              break
            }
          } else if (am !== km && !Um(am, km, dm, xm, Am)) {
            hm = !1;
            break
          }
        }
        return Am.delete(mm), Am.delete(Hm), hm
      }

      function rH(mm, Hm) {
        var Um = mm.__data__;
        return function(mm) {
          var Hm = typeof mm;
          return "string" == Hm || "number" == Hm || "symbol" == Hm || "boolean" == Hm ? "__proto__" !== mm : null === mm
        }(Hm) ? Um["string" == typeof Hm ? "string" : "hash"] : Um.map
      }

      function gH(mm, Hm) {
        var Um = function(mm, Hm) {
          return null == mm ? void 0 : mm[Hm]
        }(mm, Hm);
        return JH(Um) ? Um : void 0
      }
      var yH = function(mm) {
        return mH.call(mm)
      };

      function EH(mm, Hm) {
        return !!(Hm = null == Hm ? dm : Hm) && ("number" == typeof mm || jm.test(mm)) && mm > -1 && mm % 1 == 0 && mm < Hm
      }

      function VH(mm, Hm) {
        if (HU(mm)) return !1;
        var Um = typeof mm;
        return !("number" != Um && "symbol" != Um && "boolean" != Um && null != mm && !BU(mm)) || Qm.test(mm) || !Km.test(mm) || null != Hm && mm in Object(Hm)
      }

      function WH(mm) {
        return mm === mm && !AU(mm)
      }

      function OH(mm, Hm) {
        return function(Um) {
          return null != Um && Um[mm] === Hm && (void 0 !== Hm || mm in Object(Um))
        }
      }(LH && yH(new LH(new ArrayBuffer(1))) != Mm || FH && yH(new FH) != hm || hH && yH(hH.resolve()) != km || bH && yH(new bH) != lm || aH && yH(new aH) != sm) && (yH = function(mm) {
        var Hm = mH.call(mm),
          Um = Hm == am ? mm.constructor : void 0,
          dm = Um ? wH(Um) : void 0;
        if (dm) switch (dm) {
          case RH:
            return Mm;
          case lH:
            return hm;
          case IH:
            return km;
          case NH:
            return lm;
          case sH:
            return sm
        }
        return Hm
      });
      var fH = YH((function(mm) {
        var Hm;
        mm = null == (Hm = mm) ? "" : function(mm) {
          if ("string" == typeof mm) return mm;
          if (BU(mm)) return KH ? KH.call(mm) : "";
          var Hm = mm + "";
          return "0" == Hm && 1 / mm == -1 / 0 ? "-0" : Hm
        }(Hm);
        var Um = [];
        return qm.test(mm) && Um.push(""), mm.replace(cm, (function(mm, Hm, dm, xm) {
          Um.push(dm ? xm.replace(Xm, "$1") : Hm || mm)
        })), Um
      }));

      function GH(mm) {
        if ("string" == typeof mm || BU(mm)) return mm;
        var Hm = mm + "";
        return "0" == Hm && 1 / mm == -1 / 0 ? "-0" : Hm
      }

      function wH(mm) {
        if (null != mm) {
          try {
            return Ym.call(mm)
          } catch (Hm) {}
          try {
            return mm + ""
          } catch (Hm) {}
        }
        return ""
      }

      function YH(mm, Hm) {
        if ("function" != typeof mm || Hm && "function" != typeof Hm) throw new TypeError("Expected a function");
        var Um = function() {
          var dm = arguments,
            xm = Hm ? Hm.apply(this, dm) : dm[0],
            Am = Um.cache;
          if (Am.has(xm)) return Am.get(xm);
          var Dm = mm.apply(this, dm);
          return Um.cache = Am.set(xm, Dm), Dm
        };
        return Um.cache = new(YH.Cache || cH), Um
      }

      function iH(mm, Hm) {
        return mm === Hm || mm !== mm && Hm !== Hm
      }

      function mU(mm) {
        return function(mm) {
          return DU(mm) && UU(mm)
        }(mm) && im.call(mm, "callee") && (!DH.call(mm, "callee") || mH.call(mm) == Am)
      }
      YH.Cache = cH;
      var HU = Array.isArray;

      function UU(mm) {
        return null != mm && xU(mm.length) && !dU(mm)
      }

      function dU(mm) {
        var Hm = AU(mm) ? mH.call(mm) : "";
        return Hm == Fm || "[object GeneratorFunction]" == Hm
      }

      function xU(mm) {
        return "number" == typeof mm && mm > -1 && mm % 1 == 0 && mm <= dm
      }

      function AU(mm) {
        var Hm = typeof mm;
        return !!mm && ("object" == Hm || "function" == Hm)
      }

      function DU(mm) {
        return !!mm && "object" == typeof mm
      }

      function BU(mm) {
        return "symbol" == typeof mm || DU(mm) && mH.call(mm) == Nm
      }
      var PU, LU = em ? (PU = em, function(mm) {
        return PU(mm)
      }) : function(mm) {
        return DU(mm) && xU(mm.length) && !!Zm[mH.call(mm)]
      };

      function FU(mm) {
        return UU(mm) ? tH(mm) : TH(mm)
      }

      function hU(mm) {
        return mm
      }
      mm.exports = function(mm, Hm, Um) {
        var dm, xm = HU(mm) || LU(mm);
        if (Hm = uH(Hm), null == Um)
          if (xm || AU(mm)) {
            var Am = mm.constructor;
            Um = xm ? HU(mm) ? new Am : [] : dU(Am) && AU(dm = xH(mm)) ? AH(dm) : {}
          } else Um = {};
        return (xm ? Sm : CH)(mm, (function(mm, dm, xm) {
          return Hm(Um, mm, dm, xm)
        })), Um
      }
    }(sD, sD.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      i: pD
    } = dm
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);