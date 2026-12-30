export const id = 219;
export const ids = [219];
export const modules = {
  11217: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => UO,
      f: () => HQ,
      h: () => Vn,
      k: () => LQ
    });
    var am = {};
    Qm.r(am), Qm.d(am, {
      c: () => Ia,
      g: () => pa,
      f: () => Ba,
      j: () => Ta,
      l: () => Sa,
      p: () => cX,
      u: () => Ga,
      s: () => fa,
      v: () => eX,
      z: () => XX,
      D: () => yX,
      F: () => ra,
      H: () => da,
      J: () => nX,
      L: () => vX,
      P: () => KX,
      T: () => sa,
      Q: () => Na,
      X: () => YX,
      Z: () => gX
    });
    var Xm = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Om(mm) {
      return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
    }
    var nm, gm = {
      exports: {}
    };
    var Ym, cm, Km = (nm || (nm = 1, function(mm) {
        var xm = Object.prototype.hasOwnProperty,
          Qm = "~";

        function am() {}

        function Xm(mm, xm, Qm) {
          this.fn = mm, this.context = xm, this.once = Qm || !1
        }

        function Om(mm, xm, am, Om, nm) {
          if ("function" !== typeof am) throw new TypeError("The listener must be a function");
          var gm = new Xm(am, Om || mm, nm),
            Ym = Qm ? Qm + xm : xm;
          return mm._events[Ym] ? mm._events[Ym].fn ? mm._events[Ym] = [mm._events[Ym], gm] : mm._events[Ym].push(gm) : (mm._events[Ym] = gm, mm._eventsCount++), mm
        }

        function nm(mm, xm) {
          0 === --mm._eventsCount ? mm._events = new am : delete mm._events[xm]
        }

        function gm() {
          this._events = new am, this._eventsCount = 0
        }
        Object.create && (am.prototype = Object.create(null), (new am).__proto__ || (Qm = !1)), gm.prototype.eventNames = function() {
          var mm, am, Xm = [];
          if (0 === this._eventsCount) return Xm;
          for (am in mm = this._events) xm.call(mm, am) && Xm.push(Qm ? am.slice(1) : am);
          return Object.getOwnPropertySymbols ? Xm.concat(Object.getOwnPropertySymbols(mm)) : Xm
        }, gm.prototype.listeners = function(mm) {
          var xm = Qm ? Qm + mm : mm,
            am = this._events[xm];
          if (!am) return [];
          if (am.fn) return [am.fn];
          for (var Xm = 0, Om = am.length, nm = new Array(Om); Xm < Om; Xm++) nm[Xm] = am[Xm].fn;
          return nm
        }, gm.prototype.listenerCount = function(mm) {
          var xm = Qm ? Qm + mm : mm,
            am = this._events[xm];
          return am ? am.fn ? 1 : am.length : 0
        }, gm.prototype.emit = function(mm, xm, am, Xm, Om, nm) {
          var gm = Qm ? Qm + mm : mm;
          if (!this._events[gm]) return !1;
          var Ym, cm, Km = this._events[gm],
            ym = arguments.length;
          if (Km.fn) {
            switch (Km.once && this.removeListener(mm, Km.fn, void 0, !0), ym) {
              case 1:
                return Km.fn.call(Km.context), !0;
              case 2:
                return Km.fn.call(Km.context, xm), !0;
              case 3:
                return Km.fn.call(Km.context, xm, am), !0;
              case 4:
                return Km.fn.call(Km.context, xm, am, Xm), !0;
              case 5:
                return Km.fn.call(Km.context, xm, am, Xm, Om), !0;
              case 6:
                return Km.fn.call(Km.context, xm, am, Xm, Om, nm), !0
            }
            for (cm = 1, Ym = new Array(ym - 1); cm < ym; cm++) Ym[cm - 1] = arguments[cm];
            Km.fn.apply(Km.context, Ym)
          } else {
            var em, Fm = Km.length;
            for (cm = 0; cm < Fm; cm++) switch (Km[cm].once && this.removeListener(mm, Km[cm].fn, void 0, !0), ym) {
              case 1:
                Km[cm].fn.call(Km[cm].context);
                break;
              case 2:
                Km[cm].fn.call(Km[cm].context, xm);
                break;
              case 3:
                Km[cm].fn.call(Km[cm].context, xm, am);
                break;
              case 4:
                Km[cm].fn.call(Km[cm].context, xm, am, Xm);
                break;
              default:
                if (!Ym)
                  for (em = 1, Ym = new Array(ym - 1); em < ym; em++) Ym[em - 1] = arguments[em];
                Km[cm].fn.apply(Km[cm].context, Ym)
            }
          }
          return !0
        }, gm.prototype.on = function(mm, xm, Qm) {
          return Om(this, mm, xm, Qm, !1)
        }, gm.prototype.once = function(mm, xm, Qm) {
          return Om(this, mm, xm, Qm, !0)
        }, gm.prototype.removeListener = function(mm, xm, am, Xm) {
          var Om = Qm ? Qm + mm : mm;
          if (!this._events[Om]) return this;
          if (!xm) return nm(this, Om), this;
          var gm = this._events[Om];
          if (gm.fn) gm.fn !== xm || Xm && !gm.once || am && gm.context !== am || nm(this, Om);
          else {
            for (var Ym = 0, cm = [], Km = gm.length; Ym < Km; Ym++)(gm[Ym].fn !== xm || Xm && !gm[Ym].once || am && gm[Ym].context !== am) && cm.push(gm[Ym]);
            cm.length ? this._events[Om] = 1 === cm.length ? cm[0] : cm : nm(this, Om)
          }
          return this
        }, gm.prototype.Wy = function(mm) {
          var xm;
          return mm ? (xm = Qm ? Qm + mm : mm, this._events[xm] && nm(this, xm)) : (this._events = new am, this._eventsCount = 0), this
        }, gm.prototype.off = gm.prototype.removeListener, gm.prototype.addListener = gm.prototype.on, gm.prefixed = Qm, gm.EventEmitter = gm, mm.exports = gm
      }(gm)), gm.exports),
      ym = Om(Km);
    ! function(mm) {
      mm.assertEqual = mm => mm, mm.assertIs = function(mm) {}, mm.assertNever = function(mm) {
        throw new Error
      }, mm.arrayToEnum = mm => {
        const xm = {};
        for (const Qm of mm) xm[Qm] = Qm;
        return xm
      }, mm.getValidEnumValues = xm => {
        const Qm = mm.objectKeys(xm).filter((mm => "number" !== typeof xm[xm[mm]])),
          am = {};
        for (const mm of Qm) am[mm] = xm[mm];
        return mm.objectValues(am)
      }, mm.objectValues = xm => mm.objectKeys(xm).map((function(mm) {
        return xm[mm]
      })), mm.objectKeys = "function" === typeof Object.keys ? mm => Object.keys(mm) : mm => {
        const xm = [];
        for (const Qm in mm) Object.prototype.hasOwnProperty.call(mm, Qm) && xm.push(Qm);
        return xm
      }, mm.find = (mm, xm) => {
        for (const Qm of mm)
          if (xm(Qm)) return Qm
      }, mm.isInteger = "function" === typeof Number.isInteger ? mm => Number.isInteger(mm) : mm => "number" === typeof mm && isFinite(mm) && Math.floor(mm) === mm, mm.joinValues = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return mm.map((mm => "string" === typeof mm ? `'${mm}'` : mm)).join(xm)
      }, mm.jsonStringifyReplacer = (mm, xm) => "bigint" === typeof xm ? xm.toString() : xm
    }(Ym || (Ym = {})),
    function(mm) {
      mm.mergeShapes = (mm, xm) => ({
        ...mm,
        ...xm
      })
    }(cm || (cm = {}));
    const em = Ym.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Fm = mm => {
        switch (typeof mm) {
          case "undefined":
            return em.undefined;
          case "string":
            return em.string;
          case "number":
            return isNaN(mm) ? em.nan : em.number;
          case "boolean":
            return em.boolean;
          case "function":
            return em.function;
          case "bigint":
            return em.bigint;
          case "symbol":
            return em.symbol;
          case "object":
            return Array.isArray(mm) ? em.array : null === mm ? em.null : mm.then && "function" === typeof mm.then && mm.catch && "function" === typeof mm.catch ? em.promise : "undefined" !== typeof Map && mm instanceof Map ? em.map : "undefined" !== typeof Set && mm instanceof Set ? em.set : "undefined" !== typeof Date && mm instanceof Date ? em.date : em.object;
          default:
            return em.unknown
        }
      },
      bm = Ym.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Vm extends Error {
      constructor(mm) {
        var xm;
        super(), xm = this, this.issues = [], this.addIssue = mm => {
          this.issues = [...this.issues, mm]
        }, this.addIssues = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          xm.issues = [...xm.issues, ...mm]
        };
        const Qm = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Qm) : this.__proto__ = Qm, this.name = "ZodError", this.issues = mm
      }
      get errors() {
        return this.issues
      }
      format(mm) {
        const xm = mm || function(mm) {
            return mm.message
          },
          Qm = {
            _errors: []
          },
          am = mm => {
            for (const Xm of mm.issues)
              if ("invalid_union" === Xm.code) Xm.unionErrors.map(am);
              else if ("invalid_return_type" === Xm.code) am(Xm.returnTypeError);
            else if ("invalid_arguments" === Xm.code) am(Xm.argumentsError);
            else if (0 === Xm.path.length) Qm._errors.push(xm(Xm));
            else {
              let mm = Qm,
                am = 0;
              for (; am < Xm.path.length;) {
                const Qm = Xm.path[am];
                am === Xm.path.length - 1 ? (mm[Qm] = mm[Qm] || {
                  _errors: []
                }, mm[Qm]._errors.push(xm(Xm))) : mm[Qm] = mm[Qm] || {
                  _errors: []
                }, mm = mm[Qm], am++
              }
            }
          };
        return am(this), Qm
      }
      static assert(mm) {
        if (!(mm instanceof Vm)) throw new Error(`Not a ZodError: ${mm}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Ym.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mm => mm.message;
        const xm = {},
          Qm = [];
        for (const am of this.issues) am.path.length > 0 ? (xm[am.path[0]] = xm[am.path[0]] || [], xm[am.path[0]].push(mm(am))) : Qm.push(mm(am));
        return {
          formErrors: Qm,
          fieldErrors: xm
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Vm.create = mm => new Vm(mm);
    const Dm = (mm, xm) => {
      let Qm;
      switch (mm.code) {
        case bm.invalid_type:
          Qm = mm.received === em.undefined ? "Required" : `Expected ${mm.expected}, received ${mm.received}`;
          break;
        case bm.invalid_literal:
          Qm = `Invalid literal value, expected ${JSON.stringify(mm.expected,Ym.jsonStringifyReplacer)}`;
          break;
        case bm.unrecognized_keys:
          Qm = `Unrecognized key(s) in object: ${Ym.joinValues(mm.keys,", ")}`;
          break;
        case bm.invalid_union:
          Qm = "Invalid input";
          break;
        case bm.invalid_union_discriminator:
          Qm = `Invalid discriminator value. Expected ${Ym.joinValues(mm.options)}`;
          break;
        case bm.invalid_enum_value:
          Qm = `Invalid enum value. Expected ${Ym.joinValues(mm.options)}, received '${mm.received}'`;
          break;
        case bm.invalid_arguments:
          Qm = "Invalid function arguments";
          break;
        case bm.invalid_return_type:
          Qm = "Invalid function return type";
          break;
        case bm.invalid_date:
          Qm = "Invalid date";
          break;
        case bm.invalid_string:
          "object" === typeof mm.validation ? "includes" in mm.validation ? (Qm = `Invalid input: must include "${mm.validation.includes}"`, "number" === typeof mm.validation.position && (Qm = `${Qm} at one or more positions greater than or equal to ${mm.validation.position}`)) : "startsWith" in mm.validation ? Qm = `Invalid input: must start with "${mm.validation.startsWith}"` : "endsWith" in mm.validation ? Qm = `Invalid input: must end with "${mm.validation.endsWith}"` : Ym.assertNever(mm.validation) : Qm = "regex" !== mm.validation ? `Invalid ${mm.validation}` : "Invalid";
          break;
        case bm.too_small:
          Qm = "array" === mm.type ? `Array must contain ${mm.exact?"exactly":mm.inclusive?"at least":"more than"} ${mm.minimum} element(s)` : "string" === mm.type ? `String must contain ${mm.exact?"exactly":mm.inclusive?"at least":"over"} ${mm.minimum} character(s)` : "number" === mm.type ? `Number must be ${mm.exact?"exactly equal to ":mm.inclusive?"greater than or equal to ":"greater than "}${mm.minimum}` : "date" === mm.type ? `Date must be ${mm.exact?"exactly equal to ":mm.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(mm.minimum))}` : "Invalid input";
          break;
        case bm.too_big:
          Qm = "array" === mm.type ? `Array must contain ${mm.exact?"exactly":mm.inclusive?"at most":"less than"} ${mm.maximum} element(s)` : "string" === mm.type ? `String must contain ${mm.exact?"exactly":mm.inclusive?"at most":"under"} ${mm.maximum} character(s)` : "number" === mm.type ? `Number must be ${mm.exact?"exactly":mm.inclusive?"less than or equal to":"less than"} ${mm.maximum}` : "bigint" === mm.type ? `BigInt must be ${mm.exact?"exactly":mm.inclusive?"less than or equal to":"less than"} ${mm.maximum}` : "date" === mm.type ? `Date must be ${mm.exact?"exactly":mm.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(mm.maximum))}` : "Invalid input";
          break;
        case bm.custom:
          Qm = "Invalid input";
          break;
        case bm.invalid_intersection_types:
          Qm = "Intersection results could not be merged";
          break;
        case bm.not_multiple_of:
          Qm = `Number must be a multiple of ${mm.multipleOf}`;
          break;
        case bm.not_finite:
          Qm = "Number must be finite";
          break;
        default:
          Qm = xm.defaultError, Ym.assertNever(mm)
      }
      return {
        message: Qm
      }
    };
    let um = Dm;

    function Pm() {
      return um
    }
    const tm = mm => {
      const {
        data: xm,
        path: Qm,
        errorMaps: am,
        issueData: Xm
      } = mm, Om = [...Qm, ...Xm.path || []], nm = {
        ...Xm,
        path: Om
      };
      if (void 0 !== Xm.message) return {
        ...Xm,
        path: Om,
        message: Xm.message
      };
      let gm = "";
      const Ym = am.filter((mm => !!mm)).slice().reverse();
      for (const cm of Ym) gm = cm(nm, {
        data: xm,
        defaultError: gm
      }).message;
      return {
        ...Xm,
        path: Om,
        message: gm
      }
    };

    function Jm(mm, xm) {
      const Qm = Pm(),
        am = tm({
          issueData: xm,
          data: mm.data,
          path: mm.path,
          errorMaps: [mm.common.contextualErrorMap, mm.schemaErrorMap, Qm, Qm === Dm ? void 0 : Dm].filter((mm => !!mm))
        });
      mm.common.issues.push(am)
    }
    class Am {
      constructor() {
        this.value = "valid"
      }
      iG() {
        "valid" === this.value && (this.value = "iG")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(mm, xm) {
        const Qm = [];
        for (const am of xm) {
          if ("aborted" === am.status) return Zm;
          "iG" === am.status && mm.iG(), Qm.push(am.value)
        }
        return {
          status: mm.value,
          value: Qm
        }
      }
      static async mergeObjectAsync(mm, xm) {
        const Qm = [];
        for (const am of xm) {
          const mm = await am.key,
            xm = await am.value;
          Qm.push({
            key: mm,
            value: xm
          })
        }
        return Am.mergeObjectSync(mm, Qm)
      }
      static mergeObjectSync(mm, xm) {
        const Qm = {};
        for (const am of xm) {
          const {
            key: xm,
            value: Xm
          } = am;
          if ("aborted" === xm.status) return Zm;
          if ("aborted" === Xm.status) return Zm;
          "iG" === xm.status && mm.iG(), "iG" === Xm.status && mm.iG(), "__proto__" === xm.value || "undefined" === typeof Xm.value && !am.alwaysSet || (Qm[xm.value] = Xm.value)
        }
        return {
          status: mm.value,
          value: Qm
        }
      }
    }
    const Zm = Object.freeze({
        status: "aborted"
      }),
      km = mm => ({
        status: "iG",
        value: mm
      }),
      om = mm => ({
        status: "valid",
        value: mm
      }),
      Sm = mm => "aborted" === mm.status,
      Tm = mm => "iG" === mm.status,
      rm = mm => "valid" === mm.status,
      dm = mm => "undefined" !== typeof Promise && mm instanceof Promise;

    function sm(mm, xm, Qm, am) {
      if ("function" === typeof xm ? mm !== xm || !am : !xm.has(mm)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return xm.get(mm)
    }

    function Gm(mm, xm, Qm, am, Xm) {
      if ("function" === typeof xm ? mm !== xm || !Xm : !xm.has(mm)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return xm.set(mm, Qm), Qm
    }
    var fm, hm, Um;
    "function" === typeof SuppressedError && SuppressedError,
      function(mm) {
        mm.errToObj = mm => "string" === typeof mm ? {
          message: mm
        } : mm || {}, mm.toString = mm => "string" === typeof mm ? mm : null === mm || void 0 === mm ? void 0 : mm.message
      }(fm || (fm = {}));
    class Nm {
      constructor(mm, xm, Qm, am) {
        this._cachedPath = [], this.parent = mm, this.data = xm, this._path = Qm, this._key = am
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const wm = (mm, xm) => {
      if (rm(xm)) return {
        success: !0,
        data: xm.value
      };
      if (!mm.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const xm = new Vm(mm.common.issues);
          return this._error = xm, this._error
        }
      }
    };

    function Im(mm) {
      if (!mm) return {};
      const {
        errorMap: xm,
        invalid_type_error: Qm,
        required_error: am,
        description: Xm
      } = mm;
      if (xm && (Qm || am)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (xm) return {
        errorMap: xm,
        description: Xm
      };
      return {
        errorMap: (xm, Xm) => {
          var Om, nm;
          const {
            message: gm
          } = mm;
          return "invalid_enum_value" === xm.code ? {
            message: null !== gm && void 0 !== gm ? gm : Xm.defaultError
          } : "undefined" === typeof Xm.data ? {
            message: null !== (Om = null !== gm && void 0 !== gm ? gm : am) && void 0 !== Om ? Om : Xm.defaultError
          } : "invalid_type" !== xm.code ? {
            message: Xm.defaultError
          } : {
            message: null !== (nm = null !== gm && void 0 !== gm ? gm : Qm) && void 0 !== nm ? nm : Xm.defaultError
          }
        },
        description: Xm
      }
    }
    class Em {
      constructor(mm) {
        this.spa = this.safeParseAsync, this._def = mm, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(mm) {
        return Fm(mm.data)
      }
      _getOrReturnCtx(mm, xm) {
        return xm || {
          common: mm.parent.common,
          data: mm.data,
          parsedType: Fm(mm.data),
          schemaErrorMap: this._def.errorMap,
          path: mm.path,
          parent: mm.parent
        }
      }
      _processInputParams(mm) {
        return {
          status: new Am,
          ctx: {
            common: mm.parent.common,
            data: mm.data,
            parsedType: Fm(mm.data),
            schemaErrorMap: this._def.errorMap,
            path: mm.path,
            parent: mm.parent
          }
        }
      }
      _parseSync(mm) {
        const xm = this._parse(mm);
        if (dm(xm)) throw new Error("Synchronous parse encountered promise.");
        return xm
      }
      _parseAsync(mm) {
        const xm = this._parse(mm);
        return Promise.resolve(xm)
      }
      parse(mm, xm) {
        const Qm = this.safeParse(mm, xm);
        if (Qm.success) return Qm.data;
        throw Qm.error
      }
      safeParse(mm, xm) {
        var Qm;
        const am = {
            common: {
              issues: [],
              async: null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.async) && void 0 !== Qm && Qm,
              contextualErrorMap: null === xm || void 0 === xm ? void 0 : xm.errorMap
            },
            path: (null === xm || void 0 === xm ? void 0 : xm.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: mm,
            parsedType: Fm(mm)
          },
          Xm = this._parseSync({
            data: mm,
            path: am.path,
            parent: am
          });
        return wm(am, Xm)
      }
      async parseAsync(mm, xm) {
        const Qm = await this.safeParseAsync(mm, xm);
        if (Qm.success) return Qm.data;
        throw Qm.error
      }
      async safeParseAsync(mm, xm) {
        const Qm = {
            common: {
              issues: [],
              contextualErrorMap: null === xm || void 0 === xm ? void 0 : xm.errorMap,
              async: !0
            },
            path: (null === xm || void 0 === xm ? void 0 : xm.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: mm,
            parsedType: Fm(mm)
          },
          am = this._parse({
            data: mm,
            path: Qm.path,
            parent: Qm
          }),
          Xm = await (dm(am) ? am : Promise.resolve(am));
        return wm(Qm, Xm)
      }
      refine(mm, xm) {
        const Qm = mm => "string" === typeof xm || "undefined" === typeof xm ? {
          message: xm
        } : "function" === typeof xm ? xm(mm) : xm;
        return this._refinement(((xm, am) => {
          const Xm = mm(xm),
            Om = () => am.addIssue({
              code: bm.custom,
              ...Qm(xm)
            });
          return "undefined" !== typeof Promise && Xm instanceof Promise ? Xm.then((mm => !!mm || (Om(), !1))) : !!Xm || (Om(), !1)
        }))
      }
      refinement(mm, xm) {
        return this._refinement(((Qm, am) => !!mm(Qm) || (am.addIssue("function" === typeof xm ? xm(Qm, am) : xm), !1)))
      }
      _refinement(mm) {
        return new Nx({
          schema: this,
          typeName: zx.ZodEffects,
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
        return wx.create(this, this._def)
      }
      nullable() {
        return Ix.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Vx.create(this, this._def)
      }
      promise() {
        return Ux.create(this, this._def)
      }
      or(mm) {
        return Px.create([this, mm], this._def)
      }
      and(mm) {
        return Zx.create(this, mm, this._def)
      }
      transform(mm) {
        return new Nx({
          ...Im(this._def),
          schema: this,
          typeName: zx.ZodEffects,
          effect: {
            type: "transform",
            transform: mm
          }
        })
      }
      default (mm) {
        const xm = "function" === typeof mm ? mm : () => mm;
        return new Ex({
          ...Im(this._def),
          innerType: this,
          defaultValue: xm,
          typeName: zx.ZodDefault
        })
      }
      brand() {
        return new Mx({
          typeName: zx.ZodBranded,
          type: this,
          ...Im(this._def)
        })
      } catch (mm) {
        const xm = "function" === typeof mm ? mm : () => mm;
        return new Bx({
          ...Im(this._def),
          innerType: this,
          catchValue: xm,
          typeName: zx.ZodCatch
        })
      }
      describe(mm) {
        return new(0, this.constructor)({
          ...this._def,
          description: mm
        })
      }
      pipe(mm) {
        return ix.create(this, mm)
      }
      readonly() {
        return Wx.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Bm = /^c[^\s-]{8,}$/i,
      pm = /^[0-9a-z]+$/,
      lm = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Mm = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      im = /^[a-z0-9_-]{21}$/i,
      Wm = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      jm = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let qm;
    const zm = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Lm = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Cm = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Rm = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Hm = new RegExp(`^${Rm}$`);

    function mx(mm) {
      let xm = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return mm.precision ? xm = `${xm}\\.\\d{${mm.precision}}` : null == mm.precision && (xm = `${xm}(\\.\\d+)?`), xm
    }

    function xx(mm) {
      let xm = `${Rm}T${mx(mm)}`;
      const Qm = [];
      return Qm.push(mm.local ? "Z?" : "Z"), mm.offset && Qm.push("([+-]\\d{2}:?\\d{2})"), xm = `${xm}(${Qm.join("|")})`, new RegExp(`^${xm}$`)
    }

    function Qx(mm, xm) {
      return !("v4" !== xm && xm || !zm.test(mm)) || !("v6" !== xm && xm || !Lm.test(mm))
    }
    class ax extends Em {
      _parse(mm) {
        this._def.coerce && (mm.data = String(mm.data));
        if (this._getType(mm) !== em.string) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.string,
            received: xm.parsedType
          }), Zm
        }
        const xm = new Am;
        let Qm;
        for (const Xm of this._def.checks)
          if ("min" === Xm.kind) mm.data.length < Xm.value && (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
            code: bm.too_small,
            minimum: Xm.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Xm.message
          }), xm.iG());
          else if ("max" === Xm.kind) mm.data.length > Xm.value && (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          code: bm.too_big,
          maximum: Xm.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Xm.message
        }), xm.iG());
        else if ("length" === Xm.kind) {
          const am = mm.data.length > Xm.value,
            Om = mm.data.length < Xm.value;
          (am || Om) && (Qm = this._getOrReturnCtx(mm, Qm), am ? Jm(Qm, {
            code: bm.too_big,
            maximum: Xm.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Xm.message
          }) : Om && Jm(Qm, {
            code: bm.too_small,
            minimum: Xm.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Xm.message
          }), xm.iG())
        } else if ("email" === Xm.kind) jm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "email",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("emoji" === Xm.kind) qm || (qm = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), qm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "emoji",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("uuid" === Xm.kind) Mm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "uuid",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("nanoid" === Xm.kind) im.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "nanoid",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("cuid" === Xm.kind) Bm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "cuid",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("cuid2" === Xm.kind) pm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "cuid2",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("ulid" === Xm.kind) lm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "ulid",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG());
        else if ("url" === Xm.kind) try {
          new URL(mm.data)
        } catch (am) {
          Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
            validation: "url",
            code: bm.invalid_string,
            message: Xm.message
          }), xm.iG()
        } else if ("regex" === Xm.kind) {
          Xm.regex.lastIndex = 0;
          Xm.regex.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
            validation: "regex",
            code: bm.invalid_string,
            message: Xm.message
          }), xm.iG())
        } else if ("trim" === Xm.kind) mm.data = mm.data.trim();
        else if ("includes" === Xm.kind) mm.data.includes(Xm.value, Xm.position) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          code: bm.invalid_string,
          validation: {
            includes: Xm.value,
            position: Xm.position
          },
          message: Xm.message
        }), xm.iG());
        else if ("toLowerCase" === Xm.kind) mm.data = mm.data.toLowerCase();
        else if ("toUpperCase" === Xm.kind) mm.data = mm.data.toUpperCase();
        else if ("startsWith" === Xm.kind) mm.data.startsWith(Xm.value) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          code: bm.invalid_string,
          validation: {
            startsWith: Xm.value
          },
          message: Xm.message
        }), xm.iG());
        else if ("endsWith" === Xm.kind) mm.data.endsWith(Xm.value) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          code: bm.invalid_string,
          validation: {
            endsWith: Xm.value
          },
          message: Xm.message
        }), xm.iG());
        else if ("datetime" === Xm.kind) {
          xx(Xm).test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
            code: bm.invalid_string,
            validation: "datetime",
            message: Xm.message
          }), xm.iG())
        } else if ("date" === Xm.kind) {
          Hm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
            code: bm.invalid_string,
            validation: "date",
            message: Xm.message
          }), xm.iG())
        } else if ("time" === Xm.kind) {
          new RegExp(`^${mx(Xm)}$`).test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
            code: bm.invalid_string,
            validation: "time",
            message: Xm.message
          }), xm.iG())
        } else "duration" === Xm.kind ? Wm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "duration",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG()) : "ip" === Xm.kind ? Qx(mm.data, Xm.version) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "ip",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG()) : "base64" === Xm.kind ? Cm.test(mm.data) || (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          validation: "base64",
          code: bm.invalid_string,
          message: Xm.message
        }), xm.iG()) : Ym.assertNever(Xm);
        return {
          status: xm.value,
          value: mm.data
        }
      }
      _regex(mm, xm, Qm) {
        return this.refinement((xm => mm.test(xm)), {
          validation: xm,
          code: bm.invalid_string,
          ...fm.errToObj(Qm)
        })
      }
      _addCheck(mm) {
        return new ax({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      email(mm) {
        return this._addCheck({
          kind: "email",
          ...fm.errToObj(mm)
        })
      }
      url(mm) {
        return this._addCheck({
          kind: "url",
          ...fm.errToObj(mm)
        })
      }
      emoji(mm) {
        return this._addCheck({
          kind: "emoji",
          ...fm.errToObj(mm)
        })
      }
      uuid(mm) {
        return this._addCheck({
          kind: "uuid",
          ...fm.errToObj(mm)
        })
      }
      nanoid(mm) {
        return this._addCheck({
          kind: "nanoid",
          ...fm.errToObj(mm)
        })
      }
      cuid(mm) {
        return this._addCheck({
          kind: "cuid",
          ...fm.errToObj(mm)
        })
      }
      cuid2(mm) {
        return this._addCheck({
          kind: "cuid2",
          ...fm.errToObj(mm)
        })
      }
      ulid(mm) {
        return this._addCheck({
          kind: "ulid",
          ...fm.errToObj(mm)
        })
      }
      base64(mm) {
        return this._addCheck({
          kind: "base64",
          ...fm.errToObj(mm)
        })
      }
      ip(mm) {
        return this._addCheck({
          kind: "ip",
          ...fm.errToObj(mm)
        })
      }
      datetime(mm) {
        var xm, Qm;
        return "string" === typeof mm ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: mm
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === mm || void 0 === mm ? void 0 : mm.precision) ? null : null === mm || void 0 === mm ? void 0 : mm.precision,
          offset: null !== (xm = null === mm || void 0 === mm ? void 0 : mm.offset) && void 0 !== xm && xm,
          local: null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.local) && void 0 !== Qm && Qm,
          ...fm.errToObj(null === mm || void 0 === mm ? void 0 : mm.message)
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
          ...fm.errToObj(null === mm || void 0 === mm ? void 0 : mm.message)
        })
      }
      duration(mm) {
        return this._addCheck({
          kind: "duration",
          ...fm.errToObj(mm)
        })
      }
      regex(mm, xm) {
        return this._addCheck({
          kind: "regex",
          regex: mm,
          ...fm.errToObj(xm)
        })
      }
      includes(mm, xm) {
        return this._addCheck({
          kind: "includes",
          value: mm,
          position: null === xm || void 0 === xm ? void 0 : xm.position,
          ...fm.errToObj(null === xm || void 0 === xm ? void 0 : xm.message)
        })
      }
      startsWith(mm, xm) {
        return this._addCheck({
          kind: "startsWith",
          value: mm,
          ...fm.errToObj(xm)
        })
      }
      endsWith(mm, xm) {
        return this._addCheck({
          kind: "endsWith",
          value: mm,
          ...fm.errToObj(xm)
        })
      }
      min(mm, xm) {
        return this._addCheck({
          kind: "min",
          value: mm,
          ...fm.errToObj(xm)
        })
      }
      max(mm, xm) {
        return this._addCheck({
          kind: "max",
          value: mm,
          ...fm.errToObj(xm)
        })
      }
      length(mm, xm) {
        return this._addCheck({
          kind: "length",
          value: mm,
          ...fm.errToObj(xm)
        })
      }
      nonempty(mm) {
        return this.min(1, fm.errToObj(mm))
      }
      trim() {
        return new ax({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new ax({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new ax({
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
        for (const xm of this._def.checks) "min" === xm.kind && (null === mm || xm.value > mm) && (mm = xm.value);
        return mm
      }
      get maxLength() {
        let mm = null;
        for (const xm of this._def.checks) "max" === xm.kind && (null === mm || xm.value < mm) && (mm = xm.value);
        return mm
      }
    }

    function Xx(mm, xm) {
      const Qm = (mm.toString().split(".")[1] || "").length,
        am = (xm.toString().split(".")[1] || "").length,
        Xm = Qm > am ? Qm : am;
      return parseInt(mm.toFixed(Xm).replace(".", "")) % parseInt(xm.toFixed(Xm).replace(".", "")) / Math.pow(10, Xm)
    }
    ax.create = mm => {
      var xm;
      return new ax({
        checks: [],
        typeName: zx.ZodString,
        coerce: null !== (xm = null === mm || void 0 === mm ? void 0 : mm.coerce) && void 0 !== xm && xm,
        ...Im(mm)
      })
    };
    class Ox extends Em {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(mm) {
        this._def.coerce && (mm.data = Number(mm.data));
        if (this._getType(mm) !== em.number) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.number,
            received: xm.parsedType
          }), Zm
        }
        let xm;
        const Qm = new Am;
        for (const am of this._def.checks)
          if ("int" === am.kind) Ym.isInteger(mm.data) || (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
            code: bm.invalid_type,
            expected: "integer",
            received: "float",
            message: am.message
          }), Qm.iG());
          else if ("min" === am.kind) {
          (am.inclusive ? mm.data < am.value : mm.data <= am.value) && (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
            code: bm.too_small,
            minimum: am.value,
            type: "number",
            inclusive: am.inclusive,
            exact: !1,
            message: am.message
          }), Qm.iG())
        } else if ("max" === am.kind) {
          (am.inclusive ? mm.data > am.value : mm.data >= am.value) && (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
            code: bm.too_big,
            maximum: am.value,
            type: "number",
            inclusive: am.inclusive,
            exact: !1,
            message: am.message
          }), Qm.iG())
        } else "multipleOf" === am.kind ? 0 !== Xx(mm.data, am.value) && (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
          code: bm.not_multiple_of,
          multipleOf: am.value,
          message: am.message
        }), Qm.iG()) : "finite" === am.kind ? Number.isFinite(mm.data) || (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
          code: bm.not_finite,
          message: am.message
        }), Qm.iG()) : Ym.assertNever(am);
        return {
          status: Qm.value,
          value: mm.data
        }
      }
      gte(mm, xm) {
        return this.setLimit("min", mm, !0, fm.toString(xm))
      }
      gt(mm, xm) {
        return this.setLimit("min", mm, !1, fm.toString(xm))
      }
      lte(mm, xm) {
        return this.setLimit("max", mm, !0, fm.toString(xm))
      }
      lt(mm, xm) {
        return this.setLimit("max", mm, !1, fm.toString(xm))
      }
      setLimit(mm, xm, Qm, am) {
        return new Ox({
          ...this._def,
          checks: [...this._def.checks, {
            kind: mm,
            value: xm,
            inclusive: Qm,
            message: fm.toString(am)
          }]
        })
      }
      _addCheck(mm) {
        return new Ox({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      int(mm) {
        return this._addCheck({
          kind: "int",
          message: fm.toString(mm)
        })
      }
      positive(mm) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: fm.toString(mm)
        })
      }
      negative(mm) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: fm.toString(mm)
        })
      }
      nonpositive(mm) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: fm.toString(mm)
        })
      }
      nonnegative(mm) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: fm.toString(mm)
        })
      }
      multipleOf(mm, xm) {
        return this._addCheck({
          kind: "multipleOf",
          value: mm,
          message: fm.toString(xm)
        })
      }
      finite(mm) {
        return this._addCheck({
          kind: "finite",
          message: fm.toString(mm)
        })
      }
      safe(mm) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: fm.toString(mm)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: fm.toString(mm)
        })
      }
      get minValue() {
        let mm = null;
        for (const xm of this._def.checks) "min" === xm.kind && (null === mm || xm.value > mm) && (mm = xm.value);
        return mm
      }
      get maxValue() {
        let mm = null;
        for (const xm of this._def.checks) "max" === xm.kind && (null === mm || xm.value < mm) && (mm = xm.value);
        return mm
      }
      get isInt() {
        return !!this._def.checks.find((mm => "int" === mm.kind || "multipleOf" === mm.kind && Ym.isInteger(mm.value)))
      }
      get isFinite() {
        let mm = null,
          xm = null;
        for (const Qm of this._def.checks) {
          if ("finite" === Qm.kind || "int" === Qm.kind || "multipleOf" === Qm.kind) return !0;
          "min" === Qm.kind ? (null === xm || Qm.value > xm) && (xm = Qm.value) : "max" === Qm.kind && (null === mm || Qm.value < mm) && (mm = Qm.value)
        }
        return Number.isFinite(xm) && Number.isFinite(mm)
      }
    }
    Ox.create = mm => new Ox({
      checks: [],
      typeName: zx.ZodNumber,
      coerce: (null === mm || void 0 === mm ? void 0 : mm.coerce) || !1,
      ...Im(mm)
    });
    class nx extends Em {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(mm) {
        this._def.coerce && (mm.data = BigInt(mm.data));
        if (this._getType(mm) !== em.bigint) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.bigint,
            received: xm.parsedType
          }), Zm
        }
        let xm;
        const Qm = new Am;
        for (const am of this._def.checks)
          if ("min" === am.kind) {
            (am.inclusive ? mm.data < am.value : mm.data <= am.value) && (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
              code: bm.too_small,
              type: "bigint",
              minimum: am.value,
              inclusive: am.inclusive,
              message: am.message
            }), Qm.iG())
          } else if ("max" === am.kind) {
          (am.inclusive ? mm.data > am.value : mm.data >= am.value) && (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
            code: bm.too_big,
            type: "bigint",
            maximum: am.value,
            inclusive: am.inclusive,
            message: am.message
          }), Qm.iG())
        } else "multipleOf" === am.kind ? mm.data % am.value !== BigInt(0) && (xm = this._getOrReturnCtx(mm, xm), Jm(xm, {
          code: bm.not_multiple_of,
          multipleOf: am.value,
          message: am.message
        }), Qm.iG()) : Ym.assertNever(am);
        return {
          status: Qm.value,
          value: mm.data
        }
      }
      gte(mm, xm) {
        return this.setLimit("min", mm, !0, fm.toString(xm))
      }
      gt(mm, xm) {
        return this.setLimit("min", mm, !1, fm.toString(xm))
      }
      lte(mm, xm) {
        return this.setLimit("max", mm, !0, fm.toString(xm))
      }
      lt(mm, xm) {
        return this.setLimit("max", mm, !1, fm.toString(xm))
      }
      setLimit(mm, xm, Qm, am) {
        return new nx({
          ...this._def,
          checks: [...this._def.checks, {
            kind: mm,
            value: xm,
            inclusive: Qm,
            message: fm.toString(am)
          }]
        })
      }
      _addCheck(mm) {
        return new nx({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      positive(mm) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: fm.toString(mm)
        })
      }
      negative(mm) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: fm.toString(mm)
        })
      }
      nonpositive(mm) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: fm.toString(mm)
        })
      }
      nonnegative(mm) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: fm.toString(mm)
        })
      }
      multipleOf(mm, xm) {
        return this._addCheck({
          kind: "multipleOf",
          value: mm,
          message: fm.toString(xm)
        })
      }
      get minValue() {
        let mm = null;
        for (const xm of this._def.checks) "min" === xm.kind && (null === mm || xm.value > mm) && (mm = xm.value);
        return mm
      }
      get maxValue() {
        let mm = null;
        for (const xm of this._def.checks) "max" === xm.kind && (null === mm || xm.value < mm) && (mm = xm.value);
        return mm
      }
    }
    nx.create = mm => {
      var xm;
      return new nx({
        checks: [],
        typeName: zx.ZodBigInt,
        coerce: null !== (xm = null === mm || void 0 === mm ? void 0 : mm.coerce) && void 0 !== xm && xm,
        ...Im(mm)
      })
    };
    class gx extends Em {
      _parse(mm) {
        this._def.coerce && (mm.data = Boolean(mm.data));
        if (this._getType(mm) !== em.boolean) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.boolean,
            received: xm.parsedType
          }), Zm
        }
        return om(mm.data)
      }
    }
    gx.create = mm => new gx({
      typeName: zx.ZodBoolean,
      coerce: (null === mm || void 0 === mm ? void 0 : mm.coerce) || !1,
      ...Im(mm)
    });
    class Yx extends Em {
      _parse(mm) {
        this._def.coerce && (mm.data = new Date(mm.data));
        if (this._getType(mm) !== em.date) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.date,
            received: xm.parsedType
          }), Zm
        }
        if (isNaN(mm.data.getTime())) {
          return Jm(this._getOrReturnCtx(mm), {
            code: bm.invalid_date
          }), Zm
        }
        const xm = new Am;
        let Qm;
        for (const am of this._def.checks) "min" === am.kind ? mm.data.getTime() < am.value && (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          code: bm.too_small,
          message: am.message,
          inclusive: !0,
          exact: !1,
          minimum: am.value,
          type: "date"
        }), xm.iG()) : "max" === am.kind ? mm.data.getTime() > am.value && (Qm = this._getOrReturnCtx(mm, Qm), Jm(Qm, {
          code: bm.too_big,
          message: am.message,
          inclusive: !0,
          exact: !1,
          maximum: am.value,
          type: "date"
        }), xm.iG()) : Ym.assertNever(am);
        return {
          status: xm.value,
          value: new Date(mm.data.getTime())
        }
      }
      _addCheck(mm) {
        return new Yx({
          ...this._def,
          checks: [...this._def.checks, mm]
        })
      }
      min(mm, xm) {
        return this._addCheck({
          kind: "min",
          value: mm.getTime(),
          message: fm.toString(xm)
        })
      }
      max(mm, xm) {
        return this._addCheck({
          kind: "max",
          value: mm.getTime(),
          message: fm.toString(xm)
        })
      }
      get minDate() {
        let mm = null;
        for (const xm of this._def.checks) "min" === xm.kind && (null === mm || xm.value > mm) && (mm = xm.value);
        return null != mm ? new Date(mm) : null
      }
      get maxDate() {
        let mm = null;
        for (const xm of this._def.checks) "max" === xm.kind && (null === mm || xm.value < mm) && (mm = xm.value);
        return null != mm ? new Date(mm) : null
      }
    }
    Yx.create = mm => new Yx({
      checks: [],
      coerce: (null === mm || void 0 === mm ? void 0 : mm.coerce) || !1,
      typeName: zx.ZodDate,
      ...Im(mm)
    });
    class vx extends Em {
      _parse(mm) {
        if (this._getType(mm) !== em.symbol) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.symbol,
            received: xm.parsedType
          }), Zm
        }
        return om(mm.data)
      }
    }
    vx.create = mm => new vx({
      typeName: zx.ZodSymbol,
      ...Im(mm)
    });
    class cx extends Em {
      _parse(mm) {
        if (this._getType(mm) !== em.undefined) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.undefined,
            received: xm.parsedType
          }), Zm
        }
        return om(mm.data)
      }
    }
    cx.create = mm => new cx({
      typeName: zx.ZodUndefined,
      ...Im(mm)
    });
    class Kx extends Em {
      _parse(mm) {
        if (this._getType(mm) !== em.null) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.null,
            received: xm.parsedType
          }), Zm
        }
        return om(mm.data)
      }
    }
    Kx.create = mm => new Kx({
      typeName: zx.ZodNull,
      ...Im(mm)
    });
    class yx extends Em {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(mm) {
        return om(mm.data)
      }
    }
    yx.create = mm => new yx({
      typeName: zx.ZodAny,
      ...Im(mm)
    });
    class ex extends Em {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(mm) {
        return om(mm.data)
      }
    }
    ex.create = mm => new ex({
      typeName: zx.ZodUnknown,
      ...Im(mm)
    });
    class Fx extends Em {
      _parse(mm) {
        const xm = this._getOrReturnCtx(mm);
        return Jm(xm, {
          code: bm.invalid_type,
          expected: em.never,
          received: xm.parsedType
        }), Zm
      }
    }
    Fx.create = mm => new Fx({
      typeName: zx.ZodNever,
      ...Im(mm)
    });
    class bx extends Em {
      _parse(mm) {
        if (this._getType(mm) !== em.undefined) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.void,
            received: xm.parsedType
          }), Zm
        }
        return om(mm.data)
      }
    }
    bx.create = mm => new bx({
      typeName: zx.ZodVoid,
      ...Im(mm)
    });
    class Vx extends Em {
      _parse(mm) {
        const {
          ctx: xm,
          status: Qm
        } = this._processInputParams(mm), am = this._def;
        if (xm.parsedType !== em.array) return Jm(xm, {
          code: bm.invalid_type,
          expected: em.array,
          received: xm.parsedType
        }), Zm;
        if (null !== am.exactLength) {
          const mm = xm.data.length > am.exactLength.value,
            Xm = xm.data.length < am.exactLength.value;
          (mm || Xm) && (Jm(xm, {
            code: mm ? bm.too_big : bm.too_small,
            minimum: Xm ? am.exactLength.value : void 0,
            maximum: mm ? am.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: am.exactLength.message
          }), Qm.iG())
        }
        if (null !== am.minLength && xm.data.length < am.minLength.value && (Jm(xm, {
            code: bm.too_small,
            minimum: am.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: am.minLength.message
          }), Qm.iG()), null !== am.maxLength && xm.data.length > am.maxLength.value && (Jm(xm, {
            code: bm.too_big,
            maximum: am.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: am.maxLength.message
          }), Qm.iG()), xm.common.async) return Promise.all([...xm.data].map(((mm, Qm) => am.type._parseAsync(new Nm(xm, mm, xm.path, Qm))))).then((mm => Am.mergeArray(Qm, mm)));
        const Xm = [...xm.data].map(((mm, Qm) => am.type._parseSync(new Nm(xm, mm, xm.path, Qm))));
        return Am.mergeArray(Qm, Xm)
      }
      get element() {
        return this._def.type
      }
      min(mm, xm) {
        return new Vx({
          ...this._def,
          minLength: {
            value: mm,
            message: fm.toString(xm)
          }
        })
      }
      max(mm, xm) {
        return new Vx({
          ...this._def,
          maxLength: {
            value: mm,
            message: fm.toString(xm)
          }
        })
      }
      length(mm, xm) {
        return new Vx({
          ...this._def,
          exactLength: {
            value: mm,
            message: fm.toString(xm)
          }
        })
      }
      nonempty(mm) {
        return this.min(1, mm)
      }
    }

    function Dx(mm) {
      if (mm instanceof ux) {
        const xm = {};
        for (const Qm in mm.shape) {
          const am = mm.shape[Qm];
          xm[Qm] = wx.create(Dx(am))
        }
        return new ux({
          ...mm._def,
          shape: () => xm
        })
      }
      return mm instanceof Vx ? new Vx({
        ...mm._def,
        type: Dx(mm.element)
      }) : mm instanceof wx ? wx.create(Dx(mm.unwrap())) : mm instanceof Ix ? Ix.create(Dx(mm.unwrap())) : mm instanceof kx ? kx.create(mm.items.map((mm => Dx(mm)))) : mm
    }
    Vx.create = (mm, xm) => new Vx({
      type: mm,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: zx.ZodArray,
      ...Im(xm)
    });
    class ux extends Em {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const mm = this._def.shape(),
          xm = Ym.objectKeys(mm);
        return this._cached = {
          shape: mm,
          keys: xm
        }
      }
      _parse(mm) {
        if (this._getType(mm) !== em.object) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.object,
            received: xm.parsedType
          }), Zm
        }
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm), {
          shape: am,
          keys: Xm
        } = this._getCached(), Om = [];
        if (!(this._def.catchall instanceof Fx && "strip" === this._def.unknownKeys))
          for (const gm in Qm.data) Xm.includes(gm) || Om.push(gm);
        const nm = [];
        for (const gm of Xm) {
          const mm = am[gm],
            xm = Qm.data[gm];
          nm.push({
            key: {
              status: "valid",
              value: gm
            },
            value: mm._parse(new Nm(Qm, xm, Qm.path, gm)),
            alwaysSet: gm in Qm.data
          })
        }
        if (this._def.catchall instanceof Fx) {
          const mm = this._def.unknownKeys;
          if ("passthrough" === mm)
            for (const xm of Om) nm.push({
              key: {
                status: "valid",
                value: xm
              },
              value: {
                status: "valid",
                value: Qm.data[xm]
              }
            });
          else if ("strict" === mm) Om.length > 0 && (Jm(Qm, {
            code: bm.unrecognized_keys,
            keys: Om
          }), xm.iG());
          else if ("strip" !== mm) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const mm = this._def.catchall;
          for (const xm of Om) {
            const am = Qm.data[xm];
            nm.push({
              key: {
                status: "valid",
                value: xm
              },
              value: mm._parse(new Nm(Qm, am, Qm.path, xm)),
              alwaysSet: xm in Qm.data
            })
          }
        }
        return Qm.common.async ? Promise.resolve().then((async () => {
          const mm = [];
          for (const xm of nm) {
            const Qm = await xm.key,
              am = await xm.value;
            mm.push({
              key: Qm,
              value: am,
              alwaysSet: xm.alwaysSet
            })
          }
          return mm
        })).then((mm => Am.mergeObjectSync(xm, mm))) : Am.mergeObjectSync(xm, nm)
      }
      get shape() {
        return this._def.shape()
      }
      strict(mm) {
        return fm.errToObj, new ux({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== mm ? {
            errorMap: (xm, Qm) => {
              var am, Xm, Om, nm;
              const gm = null !== (Om = null === (Xm = (am = this._def).errorMap) || void 0 === Xm ? void 0 : Xm.call(am, xm, Qm).message) && void 0 !== Om ? Om : Qm.defaultError;
              return "unrecognized_keys" === xm.code ? {
                message: null !== (nm = fm.errToObj(mm).message) && void 0 !== nm ? nm : gm
              } : {
                message: gm
              }
            }
          } : {}
        })
      }
      strip() {
        return new ux({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new ux({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(mm) {
        return new ux({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...mm
          })
        })
      }
      merge(mm) {
        return new ux({
          unknownKeys: mm._def.unknownKeys,
          catchall: mm._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...mm._def.shape()
          }),
          typeName: zx.ZodObject
        })
      }
      setKey(mm, xm) {
        return this.augment({
          [mm]: xm
        })
      }
      catchall(mm) {
        return new ux({
          ...this._def,
          catchall: mm
        })
      }
      wF(mm) {
        const xm = {};
        return Ym.objectKeys(mm).forEach((Qm => {
          mm[Qm] && this.shape[Qm] && (xm[Qm] = this.shape[Qm])
        })), new ux({
          ...this._def,
          shape: () => xm
        })
      }
      omit(mm) {
        const xm = {};
        return Ym.objectKeys(this.shape).forEach((Qm => {
          mm[Qm] || (xm[Qm] = this.shape[Qm])
        })), new ux({
          ...this._def,
          shape: () => xm
        })
      }
      deepPartial() {
        return Dx(this)
      }
      partial(mm) {
        const xm = {};
        return Ym.objectKeys(this.shape).forEach((Qm => {
          const am = this.shape[Qm];
          mm && !mm[Qm] ? xm[Qm] = am : xm[Qm] = am.optional()
        })), new ux({
          ...this._def,
          shape: () => xm
        })
      }
      required(mm) {
        const xm = {};
        return Ym.objectKeys(this.shape).forEach((Qm => {
          if (mm && !mm[Qm]) xm[Qm] = this.shape[Qm];
          else {
            let mm = this.shape[Qm];
            for (; mm instanceof wx;) mm = mm._def.innerType;
            xm[Qm] = mm
          }
        })), new ux({
          ...this._def,
          shape: () => xm
        })
      }
      keyof() {
        return Gx(Ym.objectKeys(this.shape))
      }
    }
    ux.create = (mm, xm) => new ux({
      shape: () => mm,
      unknownKeys: "strip",
      catchall: Fx.create(),
      typeName: zx.ZodObject,
      ...Im(xm)
    }), ux.strictCreate = (mm, xm) => new ux({
      shape: () => mm,
      unknownKeys: "strict",
      catchall: Fx.create(),
      typeName: zx.ZodObject,
      ...Im(xm)
    }), ux.lazycreate = (mm, xm) => new ux({
      shape: mm,
      unknownKeys: "strip",
      catchall: Fx.create(),
      typeName: zx.ZodObject,
      ...Im(xm)
    });
    class Px extends Em {
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm), Qm = this._def.options;
        if (xm.common.async) return Promise.all(Qm.map((async mm => {
          const Qm = {
            ...xm,
            common: {
              ...xm.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await mm._parseAsync({
              data: xm.data,
              path: xm.path,
              parent: Qm
            }),
            ctx: Qm
          }
        }))).then((function(mm) {
          for (const xm of mm)
            if ("valid" === xm.result.status) return xm.result;
          for (const am of mm)
            if ("iG" === am.result.status) return xm.common.issues.push(...am.ctx.common.issues), am.result;
          const Qm = mm.map((mm => new Vm(mm.ctx.common.issues)));
          return Jm(xm, {
            code: bm.invalid_union,
            unionErrors: Qm
          }), Zm
        }));
        {
          let mm;
          const am = [];
          for (const Om of Qm) {
            const Qm = {
                ...xm,
                common: {
                  ...xm.common,
                  issues: []
                },
                parent: null
              },
              Xm = Om._parseSync({
                data: xm.data,
                path: xm.path,
                parent: Qm
              });
            if ("valid" === Xm.status) return Xm;
            "iG" !== Xm.status || mm || (mm = {
              result: Xm,
              ctx: Qm
            }), Qm.common.issues.length && am.push(Qm.common.issues)
          }
          if (mm) return xm.common.issues.push(...mm.ctx.common.issues), mm.result;
          const Xm = am.map((mm => new Vm(mm)));
          return Jm(xm, {
            code: bm.invalid_union,
            unionErrors: Xm
          }), Zm
        }
      }
      get options() {
        return this._def.options
      }
    }
    Px.create = (mm, xm) => new Px({
      options: mm,
      typeName: zx.ZodUnion,
      ...Im(xm)
    });
    const tx = mm => mm instanceof dx ? tx(mm.schema) : mm instanceof Nx ? tx(mm.innerType()) : mm instanceof sx ? [mm.value] : mm instanceof fx ? mm.options : mm instanceof hx ? Ym.objectValues(mm.enum) : mm instanceof Ex ? tx(mm._def.innerType) : mm instanceof cx ? [void 0] : mm instanceof Kx ? [null] : mm instanceof wx ? [void 0, ...tx(mm.unwrap())] : mm instanceof Ix ? [null, ...tx(mm.unwrap())] : mm instanceof Mx || mm instanceof Wx ? tx(mm.unwrap()) : mm instanceof Bx ? tx(mm._def.innerType) : [];
    class Jx extends Em {
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm);
        if (xm.parsedType !== em.object) return Jm(xm, {
          code: bm.invalid_type,
          expected: em.object,
          received: xm.parsedType
        }), Zm;
        const Qm = this.discriminator,
          am = xm.data[Qm],
          Xm = this.optionsMap.get(am);
        return Xm ? xm.common.async ? Xm._parseAsync({
          data: xm.data,
          path: xm.path,
          parent: xm
        }) : Xm._parseSync({
          data: xm.data,
          path: xm.path,
          parent: xm
        }) : (Jm(xm, {
          code: bm.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Qm]
        }), Zm)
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
      static create(mm, xm, Qm) {
        const am = new Map;
        for (const Xm of xm) {
          const xm = tx(Xm.shape[mm]);
          if (!xm.length) throw new Error(`A discriminator value for key \`${mm}\` could not be extracted from all schema options`);
          for (const Qm of xm) {
            if (am.has(Qm)) throw new Error(`Discriminator property ${String(mm)} has duplicate value ${String(Qm)}`);
            am.set(Qm, Xm)
          }
        }
        return new Jx({
          typeName: zx.ZodDiscriminatedUnion,
          discriminator: mm,
          options: xm,
          optionsMap: am,
          ...Im(Qm)
        })
      }
    }

    function Ax(mm, xm) {
      const Qm = Fm(mm),
        am = Fm(xm);
      if (mm === xm) return {
        valid: !0,
        data: mm
      };
      if (Qm === em.object && am === em.object) {
        const Qm = Ym.objectKeys(xm),
          am = Ym.objectKeys(mm).filter((mm => -1 !== Qm.indexOf(mm))),
          Xm = {
            ...mm,
            ...xm
          };
        for (const Om of am) {
          const Qm = Ax(mm[Om], xm[Om]);
          if (!Qm.valid) return {
            valid: !1
          };
          Xm[Om] = Qm.data
        }
        return {
          valid: !0,
          data: Xm
        }
      }
      if (Qm === em.array && am === em.array) {
        if (mm.length !== xm.length) return {
          valid: !1
        };
        const Qm = [];
        for (let am = 0; am < mm.length; am++) {
          const Xm = Ax(mm[am], xm[am]);
          if (!Xm.valid) return {
            valid: !1
          };
          Qm.push(Xm.data)
        }
        return {
          valid: !0,
          data: Qm
        }
      }
      return Qm === em.date && am === em.date && +mm === +xm ? {
        valid: !0,
        data: mm
      } : {
        valid: !1
      }
    }
    class Zx extends Em {
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm), am = (mm, am) => {
          if (Sm(mm) || Sm(am)) return Zm;
          const Xm = Ax(mm.value, am.value);
          return Xm.valid ? ((Tm(mm) || Tm(am)) && xm.iG(), {
            status: xm.value,
            value: Xm.data
          }) : (Jm(Qm, {
            code: bm.invalid_intersection_types
          }), Zm)
        };
        return Qm.common.async ? Promise.all([this._def.left._parseAsync({
          data: Qm.data,
          path: Qm.path,
          parent: Qm
        }), this._def.right._parseAsync({
          data: Qm.data,
          path: Qm.path,
          parent: Qm
        })]).then((mm => {
          let [xm, Qm] = mm;
          return am(xm, Qm)
        })) : am(this._def.left._parseSync({
          data: Qm.data,
          path: Qm.path,
          parent: Qm
        }), this._def.right._parseSync({
          data: Qm.data,
          path: Qm.path,
          parent: Qm
        }))
      }
    }
    Zx.create = (mm, xm, Qm) => new Zx({
      left: mm,
      right: xm,
      typeName: zx.ZodIntersection,
      ...Im(Qm)
    });
    class kx extends Em {
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm);
        if (Qm.parsedType !== em.array) return Jm(Qm, {
          code: bm.invalid_type,
          expected: em.array,
          received: Qm.parsedType
        }), Zm;
        if (Qm.data.length < this._def.items.length) return Jm(Qm, {
          code: bm.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Zm;
        !this._def.rest && Qm.data.length > this._def.items.length && (Jm(Qm, {
          code: bm.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), xm.iG());
        const am = [...Qm.data].map(((mm, xm) => {
          const am = this._def.items[xm] || this._def.rest;
          return am ? am._parse(new Nm(Qm, mm, Qm.path, xm)) : null
        })).filter((mm => !!mm));
        return Qm.common.async ? Promise.all(am).then((mm => Am.mergeArray(xm, mm))) : Am.mergeArray(xm, am)
      }
      get items() {
        return this._def.items
      }
      rest(mm) {
        return new kx({
          ...this._def,
          rest: mm
        })
      }
    }
    kx.create = (mm, xm) => {
      if (!Array.isArray(mm)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new kx({
        items: mm,
        typeName: zx.ZodTuple,
        rest: null,
        ...Im(xm)
      })
    };
    class ox extends Em {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm);
        if (Qm.parsedType !== em.object) return Jm(Qm, {
          code: bm.invalid_type,
          expected: em.object,
          received: Qm.parsedType
        }), Zm;
        const am = [],
          Xm = this._def.keyType,
          Om = this._def.valueType;
        for (const nm in Qm.data) am.push({
          key: Xm._parse(new Nm(Qm, nm, Qm.path, nm)),
          value: Om._parse(new Nm(Qm, Qm.data[nm], Qm.path, nm)),
          alwaysSet: nm in Qm.data
        });
        return Qm.common.async ? Am.mergeObjectAsync(xm, am) : Am.mergeObjectSync(xm, am)
      }
      get element() {
        return this._def.valueType
      }
      static create(mm, xm, Qm) {
        return new ox(xm instanceof Em ? {
          keyType: mm,
          valueType: xm,
          typeName: zx.ZodRecord,
          ...Im(Qm)
        } : {
          keyType: ax.create(),
          valueType: mm,
          typeName: zx.ZodRecord,
          ...Im(xm)
        })
      }
    }
    class Sx extends Em {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm);
        if (Qm.parsedType !== em.map) return Jm(Qm, {
          code: bm.invalid_type,
          expected: em.map,
          received: Qm.parsedType
        }), Zm;
        const am = this._def.keyType,
          Xm = this._def.valueType,
          Om = [...Qm.data.entries()].map(((mm, xm) => {
            let [Om, nm] = mm;
            return {
              key: am._parse(new Nm(Qm, Om, Qm.path, [xm, "key"])),
              value: Xm._parse(new Nm(Qm, nm, Qm.path, [xm, "value"]))
            }
          }));
        if (Qm.common.async) {
          const mm = new Map;
          return Promise.resolve().then((async () => {
            for (const Qm of Om) {
              const am = await Qm.key,
                Xm = await Qm.value;
              if ("aborted" === am.status || "aborted" === Xm.status) return Zm;
              "iG" !== am.status && "iG" !== Xm.status || xm.iG(), mm.set(am.value, Xm.value)
            }
            return {
              status: xm.value,
              value: mm
            }
          }))
        } {
          const mm = new Map;
          for (const Qm of Om) {
            const am = Qm.key,
              Xm = Qm.value;
            if ("aborted" === am.status || "aborted" === Xm.status) return Zm;
            "iG" !== am.status && "iG" !== Xm.status || xm.iG(), mm.set(am.value, Xm.value)
          }
          return {
            status: xm.value,
            value: mm
          }
        }
      }
    }
    Sx.create = (mm, xm, Qm) => new Sx({
      valueType: xm,
      keyType: mm,
      typeName: zx.ZodMap,
      ...Im(Qm)
    });
    class Tx extends Em {
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm);
        if (Qm.parsedType !== em.set) return Jm(Qm, {
          code: bm.invalid_type,
          expected: em.set,
          received: Qm.parsedType
        }), Zm;
        const am = this._def;
        null !== am.minSize && Qm.data.size < am.minSize.value && (Jm(Qm, {
          code: bm.too_small,
          minimum: am.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: am.minSize.message
        }), xm.iG()), null !== am.maxSize && Qm.data.size > am.maxSize.value && (Jm(Qm, {
          code: bm.too_big,
          maximum: am.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: am.maxSize.message
        }), xm.iG());
        const Xm = this._def.valueType;

        function Om(mm) {
          const Qm = new Set;
          for (const am of mm) {
            if ("aborted" === am.status) return Zm;
            "iG" === am.status && xm.iG(), Qm.add(am.value)
          }
          return {
            status: xm.value,
            value: Qm
          }
        }
        const nm = [...Qm.data.values()].map(((mm, xm) => Xm._parse(new Nm(Qm, mm, Qm.path, xm))));
        return Qm.common.async ? Promise.all(nm).then((mm => Om(mm))) : Om(nm)
      }
      min(mm, xm) {
        return new Tx({
          ...this._def,
          minSize: {
            value: mm,
            message: fm.toString(xm)
          }
        })
      }
      max(mm, xm) {
        return new Tx({
          ...this._def,
          maxSize: {
            value: mm,
            message: fm.toString(xm)
          }
        })
      }
      size(mm, xm) {
        return this.min(mm, xm).max(mm, xm)
      }
      nonempty(mm) {
        return this.min(1, mm)
      }
    }
    Tx.create = (mm, xm) => new Tx({
      valueType: mm,
      minSize: null,
      maxSize: null,
      typeName: zx.ZodSet,
      ...Im(xm)
    });
    class rx extends Em {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm);
        if (xm.parsedType !== em.function) return Jm(xm, {
          code: bm.invalid_type,
          expected: em.function,
          received: xm.parsedType
        }), Zm;

        function Qm(mm, Qm) {
          return tm({
            data: mm,
            path: xm.path,
            errorMaps: [xm.common.contextualErrorMap, xm.schemaErrorMap, Pm(), Dm].filter((mm => !!mm)),
            issueData: {
              code: bm.invalid_arguments,
              argumentsError: Qm
            }
          })
        }

        function am(mm, Qm) {
          return tm({
            data: mm,
            path: xm.path,
            errorMaps: [xm.common.contextualErrorMap, xm.schemaErrorMap, Pm(), Dm].filter((mm => !!mm)),
            issueData: {
              code: bm.invalid_return_type,
              returnTypeError: Qm
            }
          })
        }
        const Xm = {
            errorMap: xm.common.contextualErrorMap
          },
          Om = xm.data;
        if (this._def.returns instanceof Ux) {
          const mm = this;
          return om((async function() {
            for (var xm = arguments.length, nm = new Array(xm), gm = 0; gm < xm; gm++) nm[gm] = arguments[gm];
            const Ym = new Vm([]),
              cm = await mm._def.args.parseAsync(nm, Xm).catch((mm => {
                throw Ym.addIssue(Qm(nm, mm)), Ym
              })),
              Km = await Reflect.apply(Om, this, cm);
            return await mm._def.returns._def.type.parseAsync(Km, Xm).catch((mm => {
              throw Ym.addIssue(am(Km, mm)), Ym
            }))
          }))
        } {
          const mm = this;
          return om((function() {
            for (var xm = arguments.length, nm = new Array(xm), gm = 0; gm < xm; gm++) nm[gm] = arguments[gm];
            const Ym = mm._def.args.safeParse(nm, Xm);
            if (!Ym.success) throw new Vm([Qm(nm, Ym.error)]);
            const cm = Reflect.apply(Om, this, Ym.data),
              Km = mm._def.returns.safeParse(cm, Xm);
            if (!Km.success) throw new Vm([am(cm, Km.error)]);
            return Km.data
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
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return new rx({
          ...this._def,
          args: kx.create(xm).rest(ex.create())
        })
      }
      returns(mm) {
        return new rx({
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
      static create(mm, xm, Qm) {
        return new rx({
          args: mm || kx.create([]).rest(ex.create()),
          returns: xm || ex.create(),
          typeName: zx.ZodFunction,
          ...Im(Qm)
        })
      }
    }
    class dx extends Em {
      get schema() {
        return this._def.getter()
      }
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm);
        return this._def.getter()._parse({
          data: xm.data,
          path: xm.path,
          parent: xm
        })
      }
    }
    dx.create = (mm, xm) => new dx({
      getter: mm,
      typeName: zx.ZodLazy,
      ...Im(xm)
    });
    class sx extends Em {
      _parse(mm) {
        if (mm.data !== this._def.value) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            received: xm.data,
            code: bm.invalid_literal,
            expected: this._def.value
          }), Zm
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

    function Gx(mm, xm) {
      return new fx({
        values: mm,
        typeName: zx.ZodEnum,
        ...Im(xm)
      })
    }
    sx.create = (mm, xm) => new sx({
      value: mm,
      typeName: zx.ZodLiteral,
      ...Im(xm)
    });
    class fx extends Em {
      constructor() {
        super(...arguments), hm.set(this, void 0)
      }
      _parse(mm) {
        if ("string" !== typeof mm.data) {
          const xm = this._getOrReturnCtx(mm),
            Qm = this._def.values;
          return Jm(xm, {
            expected: Ym.joinValues(Qm),
            received: xm.parsedType,
            code: bm.invalid_type
          }), Zm
        }
        if (sm(this, hm) || Gm(this, hm, new Set(this._def.values)), !sm(this, hm).has(mm.data)) {
          const xm = this._getOrReturnCtx(mm),
            Qm = this._def.values;
          return Jm(xm, {
            received: xm.data,
            code: bm.invalid_enum_value,
            options: Qm
          }), Zm
        }
        return om(mm.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const mm = {};
        for (const xm of this._def.values) mm[xm] = xm;
        return mm
      }
      get Values() {
        const mm = {};
        for (const xm of this._def.values) mm[xm] = xm;
        return mm
      }
      get Enum() {
        const mm = {};
        for (const xm of this._def.values) mm[xm] = xm;
        return mm
      }
      extract(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return fx.create(mm, {
          ...this._def,
          ...xm
        })
      }
      exclude(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return fx.create(this.options.filter((xm => !mm.includes(xm))), {
          ...this._def,
          ...xm
        })
      }
    }
    hm = new WeakMap, fx.create = Gx;
    class hx extends Em {
      constructor() {
        super(...arguments), Um.set(this, void 0)
      }
      _parse(mm) {
        const xm = Ym.getValidEnumValues(this._def.values),
          Qm = this._getOrReturnCtx(mm);
        if (Qm.parsedType !== em.string && Qm.parsedType !== em.number) {
          const mm = Ym.objectValues(xm);
          return Jm(Qm, {
            expected: Ym.joinValues(mm),
            received: Qm.parsedType,
            code: bm.invalid_type
          }), Zm
        }
        if (sm(this, Um) || Gm(this, Um, new Set(Ym.getValidEnumValues(this._def.values))), !sm(this, Um).has(mm.data)) {
          const mm = Ym.objectValues(xm);
          return Jm(Qm, {
            received: Qm.data,
            code: bm.invalid_enum_value,
            options: mm
          }), Zm
        }
        return om(mm.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Um = new WeakMap, hx.create = (mm, xm) => new hx({
      values: mm,
      typeName: zx.ZodNativeEnum,
      ...Im(xm)
    });
    class Ux extends Em {
      unwrap() {
        return this._def.type
      }
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm);
        if (xm.parsedType !== em.promise && !1 === xm.common.async) return Jm(xm, {
          code: bm.invalid_type,
          expected: em.promise,
          received: xm.parsedType
        }), Zm;
        const Qm = xm.parsedType === em.promise ? xm.data : Promise.resolve(xm.data);
        return om(Qm.then((mm => this._def.type.parseAsync(mm, {
          path: xm.path,
          errorMap: xm.common.contextualErrorMap
        }))))
      }
    }
    Ux.create = (mm, xm) => new Ux({
      type: mm,
      typeName: zx.ZodPromise,
      ...Im(xm)
    });
    class Nx extends Em {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === zx.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm), am = this._def.effect || null, Xm = {
          addIssue: mm => {
            Jm(Qm, mm), mm.fatal ? xm.abort() : xm.iG()
          },
          get path() {
            return Qm.path
          }
        };
        if (Xm.addIssue = Xm.addIssue.bind(Xm), "preprocess" === am.type) {
          const mm = am.transform(Qm.data, Xm);
          if (Qm.common.async) return Promise.resolve(mm).then((async mm => {
            if ("aborted" === xm.value) return Zm;
            const am = await this._def.schema._parseAsync({
              data: mm,
              path: Qm.path,
              parent: Qm
            });
            return "aborted" === am.status ? Zm : "iG" === am.status || "iG" === xm.value ? km(am.value) : am
          }));
          {
            if ("aborted" === xm.value) return Zm;
            const am = this._def.schema._parseSync({
              data: mm,
              path: Qm.path,
              parent: Qm
            });
            return "aborted" === am.status ? Zm : "iG" === am.status || "iG" === xm.value ? km(am.value) : am
          }
        }
        if ("refinement" === am.type) {
          const mm = mm => {
            const xm = am.refinement(mm, Xm);
            if (Qm.common.async) return Promise.resolve(xm);
            if (xm instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return mm
          };
          if (!1 === Qm.common.async) {
            const am = this._def.schema._parseSync({
              data: Qm.data,
              path: Qm.path,
              parent: Qm
            });
            return "aborted" === am.status ? Zm : ("iG" === am.status && xm.iG(), mm(am.value), {
              status: xm.value,
              value: am.value
            })
          }
          return this._def.schema._parseAsync({
            data: Qm.data,
            path: Qm.path,
            parent: Qm
          }).then((Qm => "aborted" === Qm.status ? Zm : ("iG" === Qm.status && xm.iG(), mm(Qm.value).then((() => ({
            status: xm.value,
            value: Qm.value
          }))))))
        }
        if ("transform" === am.type) {
          if (!1 === Qm.common.async) {
            const mm = this._def.schema._parseSync({
              data: Qm.data,
              path: Qm.path,
              parent: Qm
            });
            if (!rm(mm)) return mm;
            const Om = am.transform(mm.value, Xm);
            if (Om instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: xm.value,
              value: Om
            }
          }
          return this._def.schema._parseAsync({
            data: Qm.data,
            path: Qm.path,
            parent: Qm
          }).then((mm => rm(mm) ? Promise.resolve(am.transform(mm.value, Xm)).then((mm => ({
            status: xm.value,
            value: mm
          }))) : mm))
        }
        Ym.assertNever(am)
      }
    }
    Nx.create = (mm, xm, Qm) => new Nx({
      schema: mm,
      typeName: zx.ZodEffects,
      effect: xm,
      ...Im(Qm)
    }), Nx.createWithPreprocess = (mm, xm, Qm) => new Nx({
      schema: xm,
      effect: {
        type: "preprocess",
        transform: mm
      },
      typeName: zx.ZodEffects,
      ...Im(Qm)
    });
    class wx extends Em {
      _parse(mm) {
        return this._getType(mm) === em.undefined ? om(void 0) : this._def.innerType._parse(mm)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    wx.create = (mm, xm) => new wx({
      innerType: mm,
      typeName: zx.ZodOptional,
      ...Im(xm)
    });
    class Ix extends Em {
      _parse(mm) {
        return this._getType(mm) === em.null ? om(null) : this._def.innerType._parse(mm)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Ix.create = (mm, xm) => new Ix({
      innerType: mm,
      typeName: zx.ZodNullable,
      ...Im(xm)
    });
    class Ex extends Em {
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm);
        let Qm = xm.data;
        return xm.parsedType === em.undefined && (Qm = this._def.defaultValue()), this._def.innerType._parse({
          data: Qm,
          path: xm.path,
          parent: xm
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Ex.create = (mm, xm) => new Ex({
      innerType: mm,
      typeName: zx.ZodDefault,
      defaultValue: "function" === typeof xm.default ? xm.default : () => xm.default,
      ...Im(xm)
    });
    class Bx extends Em {
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm), Qm = {
          ...xm,
          common: {
            ...xm.common,
            issues: []
          }
        }, am = this._def.innerType._parse({
          data: Qm.data,
          path: Qm.path,
          parent: {
            ...Qm
          }
        });
        return dm(am) ? am.then((mm => ({
          status: "valid",
          value: "valid" === mm.status ? mm.value : this._def.catchValue({
            get error() {
              return new Vm(Qm.common.issues)
            },
            input: Qm.data
          })
        }))) : {
          status: "valid",
          value: "valid" === am.status ? am.value : this._def.catchValue({
            get error() {
              return new Vm(Qm.common.issues)
            },
            input: Qm.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Bx.create = (mm, xm) => new Bx({
      innerType: mm,
      typeName: zx.ZodCatch,
      catchValue: "function" === typeof xm.catch ? xm.catch : () => xm.catch,
      ...Im(xm)
    });
    class px extends Em {
      _parse(mm) {
        if (this._getType(mm) !== em.nan) {
          const xm = this._getOrReturnCtx(mm);
          return Jm(xm, {
            code: bm.invalid_type,
            expected: em.nan,
            received: xm.parsedType
          }), Zm
        }
        return {
          status: "valid",
          value: mm.data
        }
      }
    }
    px.create = mm => new px({
      typeName: zx.ZodNaN,
      ...Im(mm)
    });
    const lx = Symbol("zod_brand");
    class Mx extends Em {
      _parse(mm) {
        const {
          ctx: xm
        } = this._processInputParams(mm), Qm = xm.data;
        return this._def.type._parse({
          data: Qm,
          path: xm.path,
          parent: xm
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class ix extends Em {
      _parse(mm) {
        const {
          status: xm,
          ctx: Qm
        } = this._processInputParams(mm);
        if (Qm.common.async) {
          return (async () => {
            const mm = await this._def.in._parseAsync({
              data: Qm.data,
              path: Qm.path,
              parent: Qm
            });
            return "aborted" === mm.status ? Zm : "iG" === mm.status ? (xm.iG(), km(mm.value)) : this._def.out._parseAsync({
              data: mm.value,
              path: Qm.path,
              parent: Qm
            })
          })()
        } {
          const mm = this._def.in._parseSync({
            data: Qm.data,
            path: Qm.path,
            parent: Qm
          });
          return "aborted" === mm.status ? Zm : "iG" === mm.status ? (xm.iG(), {
            status: "iG",
            value: mm.value
          }) : this._def.out._parseSync({
            data: mm.value,
            path: Qm.path,
            parent: Qm
          })
        }
      }
      static create(mm, xm) {
        return new ix({
          in: mm,
          out: xm,
          typeName: zx.ZodPipeline
        })
      }
    }
    class Wx extends Em {
      _parse(mm) {
        const xm = this._def.innerType._parse(mm),
          Qm = mm => (rm(mm) && (mm.value = Object.freeze(mm.value)), mm);
        return dm(xm) ? xm.then((mm => Qm(mm))) : Qm(xm)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function jx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qm = arguments.length > 2 ? arguments[2] : void 0;
      return mm ? yx.create().superRefine(((am, Xm) => {
        var Om, nm;
        if (!mm(am)) {
          const mm = "function" === typeof xm ? xm(am) : "string" === typeof xm ? {
              message: xm
            } : xm,
            gm = null === (nm = null !== (Om = mm.fatal) && void 0 !== Om ? Om : Qm) || void 0 === nm || nm,
            Ym = "string" === typeof mm ? {
              message: mm
            } : mm;
          Xm.addIssue({
            code: "custom",
            ...Ym,
            fatal: gm
          })
        }
      })) : yx.create()
    }
    Wx.create = (mm, xm) => new Wx({
      innerType: mm,
      typeName: zx.ZodReadonly,
      ...Im(xm)
    });
    const qx = {
      object: ux.lazycreate
    };
    var zx;
    ! function(mm) {
      mm.ZodString = "ZodString", mm.ZodNumber = "ZodNumber", mm.ZodNaN = "ZodNaN", mm.ZodBigInt = "ZodBigInt", mm.ZodBoolean = "ZodBoolean", mm.ZodDate = "ZodDate", mm.ZodSymbol = "ZodSymbol", mm.ZodUndefined = "ZodUndefined", mm.ZodNull = "ZodNull", mm.ZodAny = "ZodAny", mm.ZodUnknown = "ZodUnknown", mm.ZodNever = "ZodNever", mm.ZodVoid = "ZodVoid", mm.ZodArray = "ZodArray", mm.ZodObject = "ZodObject", mm.ZodUnion = "ZodUnion", mm.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", mm.ZodIntersection = "ZodIntersection", mm.ZodTuple = "ZodTuple", mm.ZodRecord = "ZodRecord", mm.ZodMap = "ZodMap", mm.ZodSet = "ZodSet", mm.ZodFunction = "ZodFunction", mm.ZodLazy = "ZodLazy", mm.ZodLiteral = "ZodLiteral", mm.ZodEnum = "ZodEnum", mm.ZodEffects = "ZodEffects", mm.ZodNativeEnum = "ZodNativeEnum", mm.ZodOptional = "ZodOptional", mm.ZodNullable = "ZodNullable", mm.ZodDefault = "ZodDefault", mm.ZodCatch = "ZodCatch", mm.ZodPromise = "ZodPromise", mm.ZodBranded = "ZodBranded", mm.ZodPipeline = "ZodPipeline", mm.ZodReadonly = "ZodReadonly"
    }(zx || (zx = {}));
    const Lx = ax.create,
      Cx = Ox.create,
      Rx = px.create,
      Hx = nx.create,
      mQ = gx.create,
      xQ = Yx.create,
      QQ = vx.create,
      aQ = cx.create,
      XQ = Kx.create,
      OQ = yx.create,
      nQ = ex.create,
      gQ = Fx.create,
      YQ = bx.create,
      vQ = Vx.create,
      cQ = ux.create,
      KQ = ux.strictCreate,
      yQ = Px.create,
      eQ = Jx.create,
      FQ = Zx.create,
      bQ = kx.create,
      VQ = ox.create,
      DQ = Sx.create,
      uQ = Tx.create,
      PQ = rx.create,
      tQ = dx.create,
      JQ = sx.create,
      AQ = fx.create,
      ZQ = hx.create,
      kQ = Ux.create,
      oQ = Nx.create,
      SQ = wx.create,
      TQ = Ix.create,
      rQ = Nx.createWithPreprocess,
      dQ = ix.create,
      sQ = {
        string: mm => ax.create({
          ...mm,
          coerce: !0
        }),
        number: mm => Ox.create({
          ...mm,
          coerce: !0
        }),
        boolean: mm => gx.create({
          ...mm,
          coerce: !0
        }),
        bigint: mm => nx.create({
          ...mm,
          coerce: !0
        }),
        date: mm => Yx.create({
          ...mm,
          coerce: !0
        })
      },
      GQ = Zm;
    var fQ, hQ = Object.freeze({
        __proto__: null,
        defaultErrorMap: Dm,
        setErrorMap: function(mm) {
          um = mm
        },
        getErrorMap: Pm,
        makeIssue: tm,
        EMPTY_PATH: [],
        addIssueToContext: Jm,
        ParseStatus: Am,
        INVALID: Zm,
        DIRTY: km,
        OK: om,
        isAborted: Sm,
        isDirty: Tm,
        isValid: rm,
        isAsync: dm,
        get util() {
          return Ym
        },
        get objectUtil() {
          return cm
        },
        ZodParsedType: em,
        getParsedType: Fm,
        ZodType: Em,
        datetimeRegex: xx,
        ZodString: ax,
        ZodNumber: Ox,
        ZodBigInt: nx,
        ZodBoolean: gx,
        ZodDate: Yx,
        ZodSymbol: vx,
        ZodUndefined: cx,
        ZodNull: Kx,
        ZodAny: yx,
        ZodUnknown: ex,
        ZodNever: Fx,
        ZodVoid: bx,
        ZodArray: Vx,
        ZodObject: ux,
        ZodUnion: Px,
        ZodDiscriminatedUnion: Jx,
        ZodIntersection: Zx,
        ZodTuple: kx,
        ZodRecord: ox,
        ZodMap: Sx,
        ZodSet: Tx,
        ZodFunction: rx,
        ZodLazy: dx,
        ZodLiteral: sx,
        ZodEnum: fx,
        ZodNativeEnum: hx,
        ZodPromise: Ux,
        ZodEffects: Nx,
        ZodTransformer: Nx,
        ZodOptional: wx,
        ZodNullable: Ix,
        ZodDefault: Ex,
        ZodCatch: Bx,
        ZodNaN: px,
        BRAND: lx,
        ZodBranded: Mx,
        ZodPipeline: ix,
        ZodReadonly: Wx,
        custom: jx,
        Schema: Em,
        ZodSchema: Em,
        late: qx,
        get ZodFirstPartyTypeKind() {
          return zx
        },
        coerce: sQ,
        any: OQ,
        array: vQ,
        bigint: Hx,
        boolean: mQ,
        date: xQ,
        discriminatedUnion: eQ,
        effect: oQ,
        enum: AQ,
        function: PQ,
        instanceof: function(mm) {
          return jx((xm => xm instanceof mm), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${mm.name}`
          })
        },
        intersection: FQ,
        lazy: tQ,
        literal: JQ,
        map: DQ,
        nan: Rx,
        nativeEnum: ZQ,
        never: gQ,
        null: XQ,
        nullable: TQ,
        number: Cx,
        object: cQ,
        oboolean: () => mQ().optional(),
        onumber: () => Cx().optional(),
        optional: SQ,
        ostring: () => Lx().optional(),
        pipeline: dQ,
        preprocess: rQ,
        promise: kQ,
        record: VQ,
        set: uQ,
        strictObject: KQ,
        string: Lx,
        symbol: QQ,
        transformer: oQ,
        tuple: bQ,
        undefined: aQ,
        union: yQ,
        unknown: nQ,
        void: YQ,
        NEVER: GQ,
        ZodIssueCode: bm,
        quotelessJson: mm => JSON.stringify(mm, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Vm
      }),
      UQ = {
        exports: {}
      };
    var NQ = (fQ || (fQ = 1, function(mm) {
        var xm = function(mm) {
          var Qm = 1e7,
            am = 9007199254740992,
            Xm = em(am),
            Om = "0123456789abcdefghijklmnopqrstuvwxyz",
            nm = "function" === typeof BigInt;

          function gm(mm, xm, Qm, am) {
            return "undefined" === typeof mm ? gm[0] : "undefined" === typeof xm || 10 === +xm && !Qm ? Rm(mm) : jm(mm, xm, Qm, am)
          }

          function Ym(mm, xm) {
            this.value = mm, this.sign = xm, this.isSmall = !1
          }

          function cm(mm) {
            this.value = mm, this.sign = mm < 0, this.isSmall = !0
          }

          function Km(mm) {
            this.value = mm
          }

          function ym(mm) {
            return -am < mm && mm < am
          }

          function em(mm) {
            return mm < 1e7 ? [mm] : mm < 1e14 ? [mm % 1e7, Math.floor(mm / 1e7)] : [mm % 1e7, Math.floor(mm / 1e7) % 1e7, Math.floor(mm / 1e14)]
          }

          function Fm(mm) {
            bm(mm);
            var xm = mm.length;
            if (xm < 4 && Gm(mm, Xm) < 0) switch (xm) {
              case 0:
                return 0;
              case 1:
                return mm[0];
              case 2:
                return mm[0] + mm[1] * Qm;
              default:
                return mm[0] + (mm[1] + mm[2] * Qm) * Qm
            }
            return mm
          }

          function bm(mm) {
            for (var xm = mm.length; 0 === mm[--xm];);
            mm.length = xm + 1
          }

          function Vm(mm) {
            for (var xm = new Array(mm), Qm = -1; ++Qm < mm;) xm[Qm] = 0;
            return xm
          }

          function Dm(mm) {
            return mm > 0 ? Math.floor(mm) : Math.ceil(mm)
          }

          function um(mm, xm) {
            var am, Xm, Om = mm.length,
              nm = xm.length,
              gm = new Array(Om),
              Ym = 0,
              cm = Qm;
            for (Xm = 0; Xm < nm; Xm++) Ym = (am = mm[Xm] + xm[Xm] + Ym) >= cm ? 1 : 0, gm[Xm] = am - Ym * cm;
            for (; Xm < Om;) Ym = (am = mm[Xm] + Ym) === cm ? 1 : 0, gm[Xm++] = am - Ym * cm;
            return Ym > 0 && gm.push(Ym), gm
          }

          function Pm(mm, xm) {
            return mm.length >= xm.length ? um(mm, xm) : um(xm, mm)
          }

          function tm(mm, xm) {
            var am, Xm, Om = mm.length,
              nm = new Array(Om),
              gm = Qm;
            for (Xm = 0; Xm < Om; Xm++) am = mm[Xm] - gm + xm, xm = Math.floor(am / gm), nm[Xm] = am - xm * gm, xm += 1;
            for (; xm > 0;) nm[Xm++] = xm % gm, xm = Math.floor(xm / gm);
            return nm
          }

          function Jm(mm, xm) {
            var am, Xm, Om = mm.length,
              nm = xm.length,
              gm = new Array(Om),
              Ym = 0,
              cm = Qm;
            for (am = 0; am < nm; am++)(Xm = mm[am] - Ym - xm[am]) < 0 ? (Xm += cm, Ym = 1) : Ym = 0, gm[am] = Xm;
            for (am = nm; am < Om; am++) {
              if (!((Xm = mm[am] - Ym) < 0)) {
                gm[am++] = Xm;
                break
              }
              Xm += cm, gm[am] = Xm
            }
            for (; am < Om; am++) gm[am] = mm[am];
            return bm(gm), gm
          }

          function Am(mm, xm, am) {
            var Xm, Om, nm = mm.length,
              gm = new Array(nm),
              Km = -xm,
              ym = Qm;
            for (Xm = 0; Xm < nm; Xm++) Om = mm[Xm] + Km, Km = Math.floor(Om / ym), Om %= ym, gm[Xm] = Om < 0 ? Om + ym : Om;
            return "number" === typeof(gm = Fm(gm)) ? (am && (gm = -gm), new cm(gm)) : new Ym(gm, am)
          }

          function Zm(mm, xm) {
            var am, Xm, Om, nm, gm = mm.length,
              Ym = xm.length,
              cm = Vm(gm + Ym),
              Km = Qm;
            for (Om = 0; Om < gm; ++Om) {
              nm = mm[Om];
              for (var ym = 0; ym < Ym; ++ym) am = nm * xm[ym] + cm[Om + ym], Xm = Math.floor(am / Km), cm[Om + ym] = am - Xm * Km, cm[Om + ym + 1] += Xm
            }
            return bm(cm), cm
          }

          function km(mm, xm) {
            var am, Xm, Om = mm.length,
              nm = new Array(Om),
              gm = Qm,
              Ym = 0;
            for (Xm = 0; Xm < Om; Xm++) am = mm[Xm] * xm + Ym, Ym = Math.floor(am / gm), nm[Xm] = am - Ym * gm;
            for (; Ym > 0;) nm[Xm++] = Ym % gm, Ym = Math.floor(Ym / gm);
            return nm
          }

          function om(mm, xm) {
            for (var Qm = []; xm-- > 0;) Qm.push(0);
            return Qm.concat(mm)
          }

          function Sm(mm, xm) {
            var Qm = Math.max(mm.length, xm.length);
            if (Qm <= 30) return Zm(mm, xm);
            Qm = Math.ceil(Qm / 2);
            var am = mm.slice(Qm),
              Xm = mm.slice(0, Qm),
              Om = xm.slice(Qm),
              nm = xm.slice(0, Qm),
              gm = Sm(Xm, nm),
              Ym = Sm(am, Om),
              cm = Sm(Pm(Xm, am), Pm(nm, Om)),
              Km = Pm(Pm(gm, om(Jm(Jm(cm, gm), Ym), Qm)), om(Ym, 2 * Qm));
            return bm(Km), Km
          }

          function Tm(mm, xm, am) {
            return new Ym(mm < Qm ? km(xm, mm) : Zm(xm, em(mm)), am)
          }

          function rm(mm) {
            var xm, am, Xm, Om, nm = mm.length,
              gm = Vm(nm + nm),
              Ym = Qm;
            for (Xm = 0; Xm < nm; Xm++) {
              am = 0 - (Om = mm[Xm]) * Om;
              for (var cm = Xm; cm < nm; cm++) xm = Om * mm[cm] * 2 + gm[Xm + cm] + am, am = Math.floor(xm / Ym), gm[Xm + cm] = xm - am * Ym;
              gm[Xm + nm] = am
            }
            return bm(gm), gm
          }

          function dm(mm, xm) {
            var am, Xm, Om, nm, gm = mm.length,
              Ym = Vm(gm),
              cm = Qm;
            for (Om = 0, am = gm - 1; am >= 0; --am) Om = (nm = Om * cm + mm[am]) - (Xm = Dm(nm / xm)) * xm, Ym[am] = 0 | Xm;
            return [Ym, 0 | Om]
          }

          function sm(mm, xm) {
            var am, Xm = Rm(xm);
            if (nm) return [new Km(mm.value / Xm.value), new Km(mm.value % Xm.value)];
            var Om, ym = mm.value,
              um = Xm.value;
            if (0 === um) throw new Error("Cannot divide by zero");
            if (mm.isSmall) return Xm.isSmall ? [new cm(Dm(ym / um)), new cm(ym % um)] : [gm[0], mm];
            if (Xm.isSmall) {
              if (1 === um) return [mm, gm[0]];
              if (-1 == um) return [mm.negate(), gm[0]];
              var Pm = Math.abs(um);
              if (Pm < Qm) {
                Om = Fm((am = dm(ym, Pm))[0]);
                var tm = am[1];
                return mm.sign && (tm = -tm), "number" === typeof Om ? (mm.sign !== Xm.sign && (Om = -Om), [new cm(Om), new cm(tm)]) : [new Ym(Om, mm.sign !== Xm.sign), new cm(tm)]
              }
              um = em(Pm)
            }
            var Am = Gm(ym, um);
            if (-1 === Am) return [gm[0], mm];
            if (0 === Am) return [gm[mm.sign === Xm.sign ? 1 : -1], gm[0]];
            am = ym.length + um.length <= 200 ? function(mm, xm) {
              var am, Xm, Om, nm, gm, Ym, cm, Km = mm.length,
                ym = xm.length,
                em = Qm,
                bm = Vm(xm.length),
                Dm = xm[ym - 1],
                um = Math.ceil(em / (2 * Dm)),
                Pm = km(mm, um),
                tm = km(xm, um);
              for (Pm.length <= Km && Pm.push(0), tm.push(0), Dm = tm[ym - 1], Xm = Km - ym; Xm >= 0; Xm--) {
                for (am = em - 1, Pm[Xm + ym] !== Dm && (am = Math.floor((Pm[Xm + ym] * em + Pm[Xm + ym - 1]) / Dm)), Om = 0, nm = 0, Ym = tm.length, gm = 0; gm < Ym; gm++) Om += am * tm[gm], cm = Math.floor(Om / em), nm += Pm[Xm + gm] - (Om - cm * em), Om = cm, nm < 0 ? (Pm[Xm + gm] = nm + em, nm = -1) : (Pm[Xm + gm] = nm, nm = 0);
                for (; 0 !== nm;) {
                  for (am -= 1, Om = 0, gm = 0; gm < Ym; gm++)(Om += Pm[Xm + gm] - em + tm[gm]) < 0 ? (Pm[Xm + gm] = Om + em, Om = 0) : (Pm[Xm + gm] = Om, Om = 1);
                  nm += Om
                }
                bm[Xm] = am
              }
              return Pm = dm(Pm, um)[0], [Fm(bm), Fm(Pm)]
            }(ym, um) : function(mm, xm) {
              for (var am, Xm, Om, nm, gm, Ym = mm.length, cm = xm.length, Km = [], ym = [], em = Qm; Ym;)
                if (ym.unshift(mm[--Ym]), bm(ym), Gm(ym, xm) < 0) Km.push(0);
                else {
                  Om = ym[(Xm = ym.length) - 1] * em + ym[Xm - 2], nm = xm[cm - 1] * em + xm[cm - 2], Xm > cm && (Om = (Om + 1) * em), am = Math.ceil(Om / nm);
                  do {
                    if (Gm(gm = km(xm, am), ym) <= 0) break;
                    am--
                  } while (am);
                  Km.push(am), ym = Jm(ym, gm)
                } return Km.reverse(), [Fm(Km), Fm(ym)]
            }(ym, um), Om = am[0];
            var Zm = mm.sign !== Xm.sign,
              om = am[1],
              Sm = mm.sign;
            return "number" === typeof Om ? (Zm && (Om = -Om), Om = new cm(Om)) : Om = new Ym(Om, Zm), "number" === typeof om ? (Sm && (om = -om), om = new cm(om)) : om = new Ym(om, Sm), [Om, om]
          }

          function Gm(mm, xm) {
            if (mm.length !== xm.length) return mm.length > xm.length ? 1 : -1;
            for (var Qm = mm.length - 1; Qm >= 0; Qm--)
              if (mm[Qm] !== xm[Qm]) return mm[Qm] > xm[Qm] ? 1 : -1;
            return 0
          }

          function fm(mm) {
            var xm = mm.abs();
            return !xm.isUnit() && (!!(xm.equals(2) || xm.equals(3) || xm.equals(5)) || !(xm.isEven() || xm.isDivisibleBy(3) || xm.isDivisibleBy(5)) && (!!xm.lesser(49) || void 0))
          }

          function hm(mm, Qm) {
            for (var am, Xm, Om, nm = mm.prev(), gm = nm, Ym = 0; gm.isEven();) gm = gm.divide(2), Ym++;
            mm: for (Xm = 0; Xm < Qm.length; Xm++)
              if (!mm.lesser(Qm[Xm]) && !(Om = xm(Qm[Xm]).modPow(gm, mm)).isUnit() && !Om.equals(nm)) {
                for (am = Ym - 1; 0 != am; am--) {
                  if ((Om = Om.square().mod(mm)).isUnit()) return !1;
                  if (Om.equals(nm)) continue mm
                }
                return !1
              }
            return !0
          }
          Ym.prototype = Object.create(gm.prototype), cm.prototype = Object.create(gm.prototype), Km.prototype = Object.create(gm.prototype), Ym.prototype.add = function(mm) {
            var xm = Rm(mm);
            if (this.sign !== xm.sign) return this.subtract(xm.negate());
            var Qm = this.value,
              am = xm.value;
            return xm.isSmall ? new Ym(tm(Qm, Math.abs(am)), this.sign) : new Ym(Pm(Qm, am), this.sign)
          }, Ym.prototype.plus = Ym.prototype.add, cm.prototype.add = function(mm) {
            var xm = Rm(mm),
              Qm = this.value;
            if (Qm < 0 !== xm.sign) return this.subtract(xm.negate());
            var am = xm.value;
            if (xm.isSmall) {
              if (ym(Qm + am)) return new cm(Qm + am);
              am = em(Math.abs(am))
            }
            return new Ym(tm(am, Math.abs(Qm)), Qm < 0)
          }, cm.prototype.plus = cm.prototype.add, Km.prototype.add = function(mm) {
            return new Km(this.value + Rm(mm).value)
          }, Km.prototype.plus = Km.prototype.add, Ym.prototype.subtract = function(mm) {
            var xm = Rm(mm);
            if (this.sign !== xm.sign) return this.add(xm.negate());
            var Qm = this.value,
              am = xm.value;
            return xm.isSmall ? Am(Qm, Math.abs(am), this.sign) : function(mm, xm, Qm) {
              var am;
              return Gm(mm, xm) >= 0 ? am = Jm(mm, xm) : (am = Jm(xm, mm), Qm = !Qm), "number" === typeof(am = Fm(am)) ? (Qm && (am = -am), new cm(am)) : new Ym(am, Qm)
            }(Qm, am, this.sign)
          }, Ym.prototype.minus = Ym.prototype.subtract, cm.prototype.subtract = function(mm) {
            var xm = Rm(mm),
              Qm = this.value;
            if (Qm < 0 !== xm.sign) return this.add(xm.negate());
            var am = xm.value;
            return xm.isSmall ? new cm(Qm - am) : Am(am, Math.abs(Qm), Qm >= 0)
          }, cm.prototype.minus = cm.prototype.subtract, Km.prototype.subtract = function(mm) {
            return new Km(this.value - Rm(mm).value)
          }, Km.prototype.minus = Km.prototype.subtract, Ym.prototype.negate = function() {
            return new Ym(this.value, !this.sign)
          }, cm.prototype.negate = function() {
            var mm = this.sign,
              xm = new cm(-this.value);
            return xm.sign = !mm, xm
          }, Km.prototype.negate = function() {
            return new Km(-this.value)
          }, Ym.prototype.abs = function() {
            return new Ym(this.value, !1)
          }, cm.prototype.abs = function() {
            return new cm(Math.abs(this.value))
          }, Km.prototype.abs = function() {
            return new Km(this.value >= 0 ? this.value : -this.value)
          }, Ym.prototype.multiply = function(mm) {
            var xm, am, Xm, Om = Rm(mm),
              nm = this.value,
              cm = Om.value,
              Km = this.sign !== Om.sign;
            if (Om.isSmall) {
              if (0 === cm) return gm[0];
              if (1 === cm) return this;
              if (-1 === cm) return this.negate();
              if ((xm = Math.abs(cm)) < Qm) return new Ym(km(nm, xm), Km);
              cm = em(xm)
            }
            return am = nm.length, Xm = cm.length, new Ym(-.012 * am - .012 * Xm + 15e-6 * am * Xm > 0 ? Sm(nm, cm) : Zm(nm, cm), Km)
          }, Ym.prototype.times = Ym.prototype.multiply, cm.prototype._multiplyBySmall = function(mm) {
            return ym(mm.value * this.value) ? new cm(mm.value * this.value) : Tm(Math.abs(mm.value), em(Math.abs(this.value)), this.sign !== mm.sign)
          }, Ym.prototype._multiplyBySmall = function(mm) {
            return 0 === mm.value ? gm[0] : 1 === mm.value ? this : -1 === mm.value ? this.negate() : Tm(Math.abs(mm.value), this.value, this.sign !== mm.sign)
          }, cm.prototype.multiply = function(mm) {
            return Rm(mm)._multiplyBySmall(this)
          }, cm.prototype.times = cm.prototype.multiply, Km.prototype.multiply = function(mm) {
            return new Km(this.value * Rm(mm).value)
          }, Km.prototype.times = Km.prototype.multiply, Ym.prototype.square = function() {
            return new Ym(rm(this.value), !1)
          }, cm.prototype.square = function() {
            var mm = this.value * this.value;
            return ym(mm) ? new cm(mm) : new Ym(rm(em(Math.abs(this.value))), !1)
          }, Km.prototype.square = function(mm) {
            return new Km(this.value * this.value)
          }, Ym.prototype.divmod = function(mm) {
            var xm = sm(this, mm);
            return {
              quotient: xm[0],
              remainder: xm[1]
            }
          }, Km.prototype.divmod = cm.prototype.divmod = Ym.prototype.divmod, Ym.prototype.divide = function(mm) {
            return sm(this, mm)[0]
          }, Km.prototype.over = Km.prototype.divide = function(mm) {
            return new Km(this.value / Rm(mm).value)
          }, cm.prototype.over = cm.prototype.divide = Ym.prototype.over = Ym.prototype.divide, Ym.prototype.mod = function(mm) {
            return sm(this, mm)[1]
          }, Km.prototype.mod = Km.prototype.remainder = function(mm) {
            return new Km(this.value % Rm(mm).value)
          }, cm.prototype.remainder = cm.prototype.mod = Ym.prototype.remainder = Ym.prototype.mod, Ym.prototype.pow = function(mm) {
            var xm, Qm, am, Xm = Rm(mm),
              Om = this.value,
              nm = Xm.value;
            if (0 === nm) return gm[1];
            if (0 === Om) return gm[0];
            if (1 === Om) return gm[1];
            if (-1 === Om) return Xm.isEven() ? gm[1] : gm[-1];
            if (Xm.sign) return gm[0];
            if (!Xm.isSmall) throw new Error("The exponent " + Xm.toString() + " is too large.");
            if (this.isSmall && ym(xm = Math.pow(Om, nm))) return new cm(Dm(xm));
            for (Qm = this, am = gm[1]; !0 & nm && (am = am.times(Qm), --nm), 0 !== nm;) nm /= 2, Qm = Qm.square();
            return am
          }, cm.prototype.pow = Ym.prototype.pow, Km.prototype.pow = function(mm) {
            var xm = Rm(mm),
              Qm = this.value,
              am = xm.value,
              Xm = BigInt(0),
              Om = BigInt(1),
              nm = BigInt(2);
            if (am === Xm) return gm[1];
            if (Qm === Xm) return gm[0];
            if (Qm === Om) return gm[1];
            if (Qm === BigInt(-1)) return xm.isEven() ? gm[1] : gm[-1];
            if (xm.isNegative()) return new Km(Xm);
            for (var Ym = this, cm = gm[1];
              (am & Om) === Om && (cm = cm.times(Ym), --am), am !== Xm;) am /= nm, Ym = Ym.square();
            return cm
          }, Ym.prototype.modPow = function(mm, xm) {
            if (mm = Rm(mm), (xm = Rm(xm)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Qm = gm[1],
              am = this.mod(xm);
            for (mm.isNegative() && (mm = mm.multiply(gm[-1]), am = am.modInv(xm)); mm.isPositive();) {
              if (am.isZero()) return gm[0];
              mm.isOdd() && (Qm = Qm.multiply(am).mod(xm)), mm = mm.divide(2), am = am.square().mod(xm)
            }
            return Qm
          }, Km.prototype.modPow = cm.prototype.modPow = Ym.prototype.modPow, Ym.prototype.compareAbs = function(mm) {
            var xm = Rm(mm),
              Qm = this.value,
              am = xm.value;
            return xm.isSmall ? 1 : Gm(Qm, am)
          }, cm.prototype.compareAbs = function(mm) {
            var xm = Rm(mm),
              Qm = Math.abs(this.value),
              am = xm.value;
            return xm.isSmall ? Qm === (am = Math.abs(am)) ? 0 : Qm > am ? 1 : -1 : -1
          }, Km.prototype.compareAbs = function(mm) {
            var xm = this.value,
              Qm = Rm(mm).value;
            return (xm = xm >= 0 ? xm : -xm) === (Qm = Qm >= 0 ? Qm : -Qm) ? 0 : xm > Qm ? 1 : -1
          }, Ym.prototype.compare = function(mm) {
            if (mm === 1 / 0) return -1;
            if (mm === -1 / 0) return 1;
            var xm = Rm(mm),
              Qm = this.value,
              am = xm.value;
            return this.sign !== xm.sign ? xm.sign ? 1 : -1 : xm.isSmall ? this.sign ? -1 : 1 : Gm(Qm, am) * (this.sign ? -1 : 1)
          }, Ym.prototype.compareTo = Ym.prototype.compare, cm.prototype.compare = function(mm) {
            if (mm === 1 / 0) return -1;
            if (mm === -1 / 0) return 1;
            var xm = Rm(mm),
              Qm = this.value,
              am = xm.value;
            return xm.isSmall ? Qm == am ? 0 : Qm > am ? 1 : -1 : Qm < 0 !== xm.sign ? Qm < 0 ? -1 : 1 : Qm < 0 ? 1 : -1
          }, cm.prototype.compareTo = cm.prototype.compare, Km.prototype.compare = function(mm) {
            if (mm === 1 / 0) return -1;
            if (mm === -1 / 0) return 1;
            var xm = this.value,
              Qm = Rm(mm).value;
            return xm === Qm ? 0 : xm > Qm ? 1 : -1
          }, Km.prototype.compareTo = Km.prototype.compare, Ym.prototype.equals = function(mm) {
            return 0 === this.compare(mm)
          }, Km.prototype.eq = Km.prototype.equals = cm.prototype.eq = cm.prototype.equals = Ym.prototype.eq = Ym.prototype.equals, Ym.prototype.notEquals = function(mm) {
            return 0 !== this.compare(mm)
          }, Km.prototype.neq = Km.prototype.notEquals = cm.prototype.neq = cm.prototype.notEquals = Ym.prototype.neq = Ym.prototype.notEquals, Ym.prototype.greater = function(mm) {
            return this.compare(mm) > 0
          }, Km.prototype.gt = Km.prototype.greater = cm.prototype.gt = cm.prototype.greater = Ym.prototype.gt = Ym.prototype.greater, Ym.prototype.lesser = function(mm) {
            return this.compare(mm) < 0
          }, Km.prototype.lt = Km.prototype.lesser = cm.prototype.lt = cm.prototype.lesser = Ym.prototype.lt = Ym.prototype.lesser, Ym.prototype.greaterOrEquals = function(mm) {
            return this.compare(mm) >= 0
          }, Km.prototype.geq = Km.prototype.greaterOrEquals = cm.prototype.geq = cm.prototype.greaterOrEquals = Ym.prototype.geq = Ym.prototype.greaterOrEquals, Ym.prototype.lesserOrEquals = function(mm) {
            return this.compare(mm) <= 0
          }, Km.prototype.leq = Km.prototype.lesserOrEquals = cm.prototype.leq = cm.prototype.lesserOrEquals = Ym.prototype.leq = Ym.prototype.lesserOrEquals, Ym.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, cm.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Km.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Ym.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, cm.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Km.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Ym.prototype.isPositive = function() {
            return !this.sign
          }, cm.prototype.isPositive = function() {
            return this.value > 0
          }, Km.prototype.isPositive = cm.prototype.isPositive, Ym.prototype.isNegative = function() {
            return this.sign
          }, cm.prototype.isNegative = function() {
            return this.value < 0
          }, Km.prototype.isNegative = cm.prototype.isNegative, Ym.prototype.isUnit = function() {
            return !1
          }, cm.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Km.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Ym.prototype.isZero = function() {
            return !1
          }, cm.prototype.isZero = function() {
            return 0 === this.value
          }, Km.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Ym.prototype.isDivisibleBy = function(mm) {
            var xm = Rm(mm);
            return !xm.isZero() && (!!xm.isUnit() || (0 === xm.compareAbs(2) ? this.isEven() : this.mod(xm).isZero()))
          }, Km.prototype.isDivisibleBy = cm.prototype.isDivisibleBy = Ym.prototype.isDivisibleBy, Ym.prototype.isPrime = function(Qm) {
            var am = fm(this);
            if (am !== mm) return am;
            var Xm = this.abs(),
              Om = Xm.bitLength();
            if (Om <= 64) return hm(Xm, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var nm = Math.log(2) * Om.toJSNumber(), gm = Math.ceil(!0 === Qm ? 2 * Math.pow(nm, 2) : nm), Ym = [], cm = 0; cm < gm; cm++) Ym.push(xm(cm + 2));
            return hm(Xm, Ym)
          }, Km.prototype.isPrime = cm.prototype.isPrime = Ym.prototype.isPrime, Ym.prototype.isProbablePrime = function(Qm, am) {
            var Xm = fm(this);
            if (Xm !== mm) return Xm;
            for (var Om = this.abs(), nm = Qm === mm ? 5 : Qm, gm = [], Ym = 0; Ym < nm; Ym++) gm.push(xm.randBetween(2, Om.minus(2), am));
            return hm(Om, gm)
          }, Km.prototype.isProbablePrime = cm.prototype.isProbablePrime = Ym.prototype.isProbablePrime, Ym.prototype.modInv = function(mm) {
            for (var Qm, am, Xm, Om = xm.zero, nm = xm.one, gm = Rm(mm), Ym = this.abs(); !Ym.isZero();) Qm = gm.divide(Ym), am = Om, Xm = gm, Om = nm, gm = Ym, nm = am.subtract(Qm.multiply(nm)), Ym = Xm.subtract(Qm.multiply(Ym));
            if (!gm.isUnit()) throw new Error(this.toString() + " and " + mm.toString() + " are not co-prime");
            return -1 === Om.compare(0) && (Om = Om.add(mm)), this.isNegative() ? Om.negate() : Om
          }, Km.prototype.modInv = cm.prototype.modInv = Ym.prototype.modInv, Ym.prototype.next = function() {
            var mm = this.value;
            return this.sign ? Am(mm, 1, this.sign) : new Ym(tm(mm, 1), this.sign)
          }, cm.prototype.next = function() {
            var mm = this.value;
            return mm + 1 < am ? new cm(mm + 1) : new Ym(Xm, !1)
          }, Km.prototype.next = function() {
            return new Km(this.value + BigInt(1))
          }, Ym.prototype.prev = function() {
            var mm = this.value;
            return this.sign ? new Ym(tm(mm, 1), !0) : Am(mm, 1, this.sign)
          }, cm.prototype.prev = function() {
            var mm = this.value;
            return mm - 1 > -am ? new cm(mm - 1) : new Ym(Xm, !0)
          }, Km.prototype.prev = function() {
            return new Km(this.value - BigInt(1))
          };
          for (var Um = [1]; 2 * Um[Um.length - 1] <= Qm;) Um.push(2 * Um[Um.length - 1]);
          var Nm = Um.length,
            wm = Um[Nm - 1];

          function Im(mm) {
            return Math.abs(mm) <= Qm
          }

          function Em(mm, Qm, am) {
            Qm = Rm(Qm);
            for (var Xm = mm.isNegative(), Om = Qm.isNegative(), nm = Xm ? mm.not() : mm, gm = Om ? Qm.not() : Qm, Ym = 0, cm = 0, Km = null, ym = null, em = []; !nm.isZero() || !gm.isZero();) Ym = (Km = sm(nm, wm))[1].toJSNumber(), Xm && (Ym = wm - 1 - Ym), cm = (ym = sm(gm, wm))[1].toJSNumber(), Om && (cm = wm - 1 - cm), nm = Km[0], gm = ym[0], em.push(am(Ym, cm));
            for (var Fm = 0 !== am(Xm ? 1 : 0, Om ? 1 : 0) ? xm(-1) : xm(0), bm = em.length - 1; bm >= 0; bm -= 1) Fm = Fm.multiply(wm).add(xm(em[bm]));
            return Fm
          }
          Ym.prototype.shiftLeft = function(mm) {
            var xm = Rm(mm).toJSNumber();
            if (!Im(xm)) throw new Error(String(xm) + " is too large for shifting.");
            if (xm < 0) return this.shiftRight(-xm);
            var Qm = this;
            if (Qm.isZero()) return Qm;
            for (; xm >= Nm;) Qm = Qm.multiply(wm), xm -= Nm - 1;
            return Qm.multiply(Um[xm])
          }, Km.prototype.shiftLeft = cm.prototype.shiftLeft = Ym.prototype.shiftLeft, Ym.prototype.shiftRight = function(mm) {
            var xm, Qm = Rm(mm).toJSNumber();
            if (!Im(Qm)) throw new Error(String(Qm) + " is too large for shifting.");
            if (Qm < 0) return this.shiftLeft(-Qm);
            for (var am = this; Qm >= Nm;) {
              if (am.isZero() || am.isNegative() && am.isUnit()) return am;
              am = (xm = sm(am, wm))[1].isNegative() ? xm[0].prev() : xm[0], Qm -= Nm - 1
            }
            return (xm = sm(am, Um[Qm]))[1].isNegative() ? xm[0].prev() : xm[0]
          }, Km.prototype.shiftRight = cm.prototype.shiftRight = Ym.prototype.shiftRight, Ym.prototype.not = function() {
            return this.negate().prev()
          }, Km.prototype.not = cm.prototype.not = Ym.prototype.not, Ym.prototype.and = function(mm) {
            return Em(this, mm, (function(mm, xm) {
              return mm & xm
            }))
          }, Km.prototype.and = cm.prototype.and = Ym.prototype.and, Ym.prototype.or = function(mm) {
            return Em(this, mm, (function(mm, xm) {
              return mm | xm
            }))
          }, Km.prototype.or = cm.prototype.or = Ym.prototype.or, Ym.prototype.xor = function(mm) {
            return Em(this, mm, (function(mm, xm) {
              return mm ^ xm
            }))
          }, Km.prototype.xor = cm.prototype.xor = Ym.prototype.xor;
          var Bm = 1 << 30;

          function pm(mm) {
            var xm = mm.value,
              am = "number" === typeof xm ? xm | Bm : "bigint" === typeof xm ? xm | BigInt(Bm) : xm[0] + xm[1] * Qm | 1073758208;
            return am & -am
          }

          function lm(mm, Qm) {
            if (Qm.compareTo(mm) <= 0) {
              var am = lm(mm, Qm.square(Qm)),
                Xm = am.p,
                Om = am.e,
                nm = Xm.multiply(Qm);
              return nm.compareTo(mm) <= 0 ? {
                p: nm,
                e: 2 * Om + 1
              } : {
                p: Xm,
                e: 2 * Om
              }
            }
            return {
              p: xm(1),
              e: 0
            }
          }

          function Mm(mm, xm) {
            return mm = Rm(mm), xm = Rm(xm), mm.greater(xm) ? mm : xm
          }

          function im(mm, xm) {
            return mm = Rm(mm), xm = Rm(xm), mm.lesser(xm) ? mm : xm
          }

          function Wm(mm, xm) {
            if (mm = Rm(mm).abs(), xm = Rm(xm).abs(), mm.equals(xm)) return mm;
            if (mm.isZero()) return xm;
            if (xm.isZero()) return mm;
            for (var Qm, am, Xm = gm[1]; mm.isEven() && xm.isEven();) Qm = im(pm(mm), pm(xm)), mm = mm.divide(Qm), xm = xm.divide(Qm), Xm = Xm.multiply(Qm);
            for (; mm.isEven();) mm = mm.divide(pm(mm));
            do {
              for (; xm.isEven();) xm = xm.divide(pm(xm));
              mm.greater(xm) && (am = xm, xm = mm, mm = am), xm = xm.subtract(mm)
            } while (!xm.isZero());
            return Xm.isUnit() ? mm : mm.multiply(Xm)
          }
          Ym.prototype.bitLength = function() {
            var mm = this;
            return mm.compareTo(xm(0)) < 0 && (mm = mm.negate().subtract(xm(1))), 0 === mm.compareTo(xm(0)) ? xm(0) : xm(lm(mm, xm(2)).e).add(xm(1))
          }, Km.prototype.bitLength = cm.prototype.bitLength = Ym.prototype.bitLength;
          var jm = function(mm, xm, Qm, am) {
            Qm = Qm || Om, mm = String(mm), am || (mm = mm.toLowerCase(), Qm = Qm.toLowerCase());
            var Xm, nm = mm.length,
              gm = Math.abs(xm),
              Ym = {};
            for (Xm = 0; Xm < Qm.length; Xm++) Ym[Qm[Xm]] = Xm;
            for (Xm = 0; Xm < nm; Xm++)
              if ("-" !== (ym = mm[Xm]) && ym in Ym && Ym[ym] >= gm) {
                if ("1" === ym && 1 === gm) continue;
                throw new Error(ym + " is not a valid digit in base " + xm + ".")
              } xm = Rm(xm);
            var cm = [],
              Km = "-" === mm[0];
            for (Xm = Km ? 1 : 0; Xm < mm.length; Xm++) {
              var ym;
              if ((ym = mm[Xm]) in Ym) cm.push(Rm(Ym[ym]));
              else {
                if ("<" !== ym) throw new Error(ym + " is not a valid character");
                var em = Xm;
                do {
                  Xm++
                } while (">" !== mm[Xm] && Xm < mm.length);
                cm.push(Rm(mm.slice(em + 1, Xm)))
              }
            }
            return qm(cm, xm, Km)
          };

          function qm(mm, xm, Qm) {
            var am, Xm = gm[0],
              Om = gm[1];
            for (am = mm.length - 1; am >= 0; am--) Xm = Xm.add(mm[am].times(Om)), Om = Om.times(xm);
            return Qm ? Xm.negate() : Xm
          }

          function zm(mm, Qm) {
            if ((Qm = xm(Qm)).isZero()) {
              if (mm.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Qm.equals(-1)) {
              if (mm.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (mm.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-mm.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var am = Array.apply(null, Array(mm.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return am.unshift([1]), {
                value: [].concat.apply([], am),
                isNegative: !1
              }
            }
            var Xm = !1;
            if (mm.isNegative() && Qm.isPositive() && (Xm = !0, mm = mm.abs()), Qm.isUnit()) return mm.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(mm.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Xm
            };
            for (var Om, nm = [], gm = mm; gm.isNegative() || gm.compareAbs(Qm) >= 0;) {
              Om = gm.divmod(Qm), gm = Om.quotient;
              var Ym = Om.remainder;
              Ym.isNegative() && (Ym = Qm.minus(Ym).abs(), gm = gm.next()), nm.push(Ym.toJSNumber())
            }
            return nm.push(gm.toJSNumber()), {
              value: nm.reverse(),
              isNegative: Xm
            }
          }

          function Lm(mm, xm, Qm) {
            var am = zm(mm, xm);
            return (am.isNegative ? "-" : "") + am.value.map((function(mm) {
              return function(mm, xm) {
                return mm < (xm = xm || Om).length ? xm[mm] : "<" + mm + ">"
              }(mm, Qm)
            })).join("")
          }

          function Cm(mm) {
            if (ym(+mm)) {
              var xm = +mm;
              if (xm === Dm(xm)) return nm ? new Km(BigInt(xm)) : new cm(xm);
              throw new Error("Invalid integer: " + mm)
            }
            var Qm = "-" === mm[0];
            Qm && (mm = mm.slice(1));
            var am = mm.split(/e/i);
            if (am.length > 2) throw new Error("Invalid integer: " + am.join("e"));
            if (2 === am.length) {
              var Xm = am[1];
              if ("+" === Xm[0] && (Xm = Xm.slice(1)), (Xm = +Xm) !== Dm(Xm) || !ym(Xm)) throw new Error("Invalid integer: " + Xm + " is not a valid exponent.");
              var Om = am[0],
                gm = Om.indexOf(".");
              if (gm >= 0 && (Xm -= Om.length - gm - 1, Om = Om.slice(0, gm) + Om.slice(gm + 1)), Xm < 0) throw new Error("Cannot include negative exponent part for integers");
              mm = Om += new Array(Xm + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(mm)) throw new Error("Invalid integer: " + mm);
            if (nm) return new Km(BigInt(Qm ? "-" + mm : mm));
            for (var em = [], Fm = mm.length, Vm = Fm - 7; Fm > 0;) em.push(+mm.slice(Vm, Fm)), (Vm -= 7) < 0 && (Vm = 0), Fm -= 7;
            return bm(em), new Ym(em, Qm)
          }

          function Rm(mm) {
            return "number" === typeof mm ? function(mm) {
              if (nm) return new Km(BigInt(mm));
              if (ym(mm)) {
                if (mm !== Dm(mm)) throw new Error(mm + " is not an integer.");
                return new cm(mm)
              }
              return Cm(mm.toString())
            }(mm) : "string" === typeof mm ? Cm(mm) : "bigint" === typeof mm ? new Km(mm) : mm
          }
          Ym.prototype.toArray = function(mm) {
            return zm(this, mm)
          }, cm.prototype.toArray = function(mm) {
            return zm(this, mm)
          }, Km.prototype.toArray = function(mm) {
            return zm(this, mm)
          }, Ym.prototype.toString = function(xm, Qm) {
            if (xm === mm && (xm = 10), 10 !== xm || Qm) return Lm(this, xm, Qm);
            for (var am, Xm = this.value, Om = Xm.length, nm = String(Xm[--Om]); --Om >= 0;) am = String(Xm[Om]), nm += "0000000".slice(am.length) + am;
            return (this.sign ? "-" : "") + nm
          }, cm.prototype.toString = function(xm, Qm) {
            return xm === mm && (xm = 10), 10 != xm || Qm ? Lm(this, xm, Qm) : String(this.value)
          }, Km.prototype.toString = cm.prototype.toString, Km.prototype.toJSON = Ym.prototype.toJSON = cm.prototype.toJSON = function() {
            return this.toString()
          }, Ym.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Ym.prototype.toJSNumber = Ym.prototype.valueOf, cm.prototype.valueOf = function() {
            return this.value
          }, cm.prototype.toJSNumber = cm.prototype.valueOf, Km.prototype.valueOf = Km.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Hm = 0; Hm < 1e3; Hm++) gm[Hm] = Rm(Hm), Hm > 0 && (gm[-Hm] = Rm(-Hm));
          return gm.one = gm[1], gm.zero = gm[0], gm.minusOne = gm[-1], gm.max = Mm, gm.min = im, gm.gcd = Wm, gm.lcm = function(mm, xm) {
            return mm = Rm(mm).abs(), xm = Rm(xm).abs(), mm.divide(Wm(mm, xm)).multiply(xm)
          }, gm.isInstance = function(mm) {
            return mm instanceof Ym || mm instanceof cm || mm instanceof Km
          }, gm.randBetween = function(mm, xm, am) {
            mm = Rm(mm), xm = Rm(xm);
            var Xm = am || Math.random,
              Om = im(mm, xm),
              nm = Mm(mm, xm).subtract(Om).add(1);
            if (nm.isSmall) return Om.add(Math.floor(Xm() * nm));
            for (var Ym = zm(nm, Qm).value, cm = [], Km = !0, ym = 0; ym < Ym.length; ym++) {
              var em = Km ? Ym[ym] + (ym + 1 < Ym.length ? Ym[ym + 1] / Qm : 0) : Qm,
                Fm = Dm(Xm() * em);
              cm.push(Fm), Fm < Ym[ym] && (Km = !1)
            }
            return Om.add(gm.fromArray(cm, Qm, !1))
          }, gm.fromArray = function(mm, xm, Qm) {
            return qm(mm.map(Rm), Rm(xm || 10), Qm)
          }, gm
        }();
        mm.hasOwnProperty("exports") && (mm.exports = xm)
      }(UQ)), UQ.exports),
      wQ = Om(NQ);

    function IQ(mm, xm, Qm) {
      let am = 0;
      for (let Xm = 0; Xm < Qm; Xm++) {
        const Qm = mm[xm + Xm];
        if (void 0 === Qm) break;
        am += Qm * 16 ** Xm
      }
      return am
    }

    function EQ(mm) {
      const xm = [];
      for (let Qm = 0; Qm < mm.length; Qm++) {
        let am = Number(mm[Qm]);
        for (let mm = 0; am || mm < xm.length; mm++) am += 10 * (xm[mm] || 0), xm[mm] = am % 16, am = (am - xm[mm]) / 16
      }
      return xm
    }
    class BQ {
      static fromString(mm) {
        return new BQ(function(mm) {
          const xm = EQ(mm),
            Qm = Array(4);
          for (let am = 0; am < 4; am++) Qm[3 - am] = IQ(xm, 4 * am, 4);
          return Qm
        }(mm), mm)
      }
      static fromBit(mm) {
        const xm = Array(4),
          Qm = Math.floor(mm / 16);
        for (let am = 0; am < 4; am++) xm[3 - am] = am === Qm ? 1 << mm - 16 * Qm : 0;
        return new BQ(xm)
      }
      constructor(mm, xm) {
        this.parts = mm, this.str = xm
      }
      and(mm) {
        let {
          parts: xm
        } = mm;
        return new BQ(this.parts.map(((mm, Qm) => mm & xm[Qm])))
      }
      or(mm) {
        let {
          parts: xm
        } = mm;
        return new BQ(this.parts.map(((mm, Qm) => mm | xm[Qm])))
      }
      xor(mm) {
        let {
          parts: xm
        } = mm;
        return new BQ(this.parts.map(((mm, Qm) => mm ^ xm[Qm])))
      }
      not() {
        return new BQ(this.parts.map((mm => ~mm)))
      }
      equals(mm) {
        let {
          parts: xm
        } = mm;
        return this.parts.every(((mm, Qm) => mm === xm[Qm]))
      }
      toString() {
        if (null != this.str) return this.str;
        const mm = new Array(16);
        return this.parts.forEach(((xm, Qm) => {
          const am = EQ(xm.toString());
          for (let Xm = 0; Xm < 4; Xm++) mm[Xm + 4 * Qm] = am[3 - Xm] || 0
        })), this.str = wQ.fromArray(mm, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const pQ = function() {
      try {
        return BigInt, !0
      } catch (mm) {
        return !1
      }
    }();
    pQ && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const lQ = {},
      MQ = pQ ? function(mm) {
        return BigInt(mm)
      } : function(mm) {
        return mm instanceof BQ ? mm : ("number" === typeof mm && (mm = mm.toString()), null != lQ[mm] || (lQ[mm] = BQ.fromString(mm)), lQ[mm])
      },
      iQ = MQ(0),
      WQ = pQ ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ)
      } : function() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ).and(mm)
      },
      jQ = pQ ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ)
      } : function() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ).or(mm)
      },
      qQ = pQ ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ)
      } : function() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ).xor(mm)
      },
      zQ = pQ ? function(mm, xm) {
        return mm === xm
      } : function(mm, xm) {
        return null == mm || null == xm ? mm == xm : mm.equals(xm)
      };
    var LQ, CQ, RQ, HQ, ma = {
      combine: function() {
        let mm = arguments.length <= 0 ? void 0 : arguments[0];
        for (let xm = 1; xm < arguments.length; xm++) mm = jQ(mm, xm < 0 || arguments.length <= xm ? void 0 : arguments[xm]);
        return mm
      },
      add: function(mm, xm) {
        return xm === iQ ? mm : jQ(mm, xm)
      },
      remove: function(mm, xm) {
        return xm === iQ ? mm : qQ(mm, WQ(mm, xm))
      },
      filter: WQ,
      invert: pQ ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ).not()
      },
      has: function(mm, xm) {
        return zQ(WQ(mm, xm), xm)
      },
      hasAny: function(mm, xm) {
        return !zQ(WQ(mm, xm), iQ)
      },
      equals: zQ,
      deserialize: MQ,
      getFlag: pQ ? function(mm) {
        return BigInt(1) << BigInt(mm)
      } : function(mm) {
        return BQ.fromBit(mm)
      }
    };
    ! function(mm) {
      mm[mm.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", mm[mm.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", mm[mm.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", mm[mm.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", mm[mm.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", mm[mm.RATELIMITED = 4002] = "RATELIMITED", mm[mm.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", mm[mm.INVALID_VERSION = 4004] = "INVALID_VERSION", mm[mm.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(LQ || (LQ = {})),
    function(mm) {
      mm[mm.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", mm[mm.INVALID_COMMAND = 4002] = "INVALID_COMMAND", mm[mm.INVALID_GUILD = 4003] = "INVALID_GUILD", mm[mm.INVALID_EVENT = 4004] = "INVALID_EVENT", mm[mm.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", mm[mm.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", mm[mm.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", mm[mm.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", mm[mm.INVALID_TOKEN = 4009] = "INVALID_TOKEN", mm[mm.INVALID_USER = 4010] = "INVALID_USER"
    }(CQ || (CQ = {})),
    function(mm) {
      mm.LANDSCAPE = "landscape", mm.PORTRAIT = "portrait"
    }(RQ || (RQ = {})),
    function(mm) {
      mm.MOBILE = "mobile", mm.DESKTOP = "desktop"
    }(HQ || (HQ = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: ma.getFlag(0),
      KICK_MEMBERS: ma.getFlag(1),
      BAN_MEMBERS: ma.getFlag(2),
      ADMINISTRATOR: ma.getFlag(3),
      MANAGE_CHANNELS: ma.getFlag(4),
      MANAGE_GUILD: ma.getFlag(5),
      ADD_REACTIONS: ma.getFlag(6),
      VIEW_AUDIT_LOG: ma.getFlag(7),
      PRIORITY_SPEAKER: ma.getFlag(8),
      STREAM: ma.getFlag(9),
      VIEW_CHANNEL: ma.getFlag(10),
      SEND_MESSAGES: ma.getFlag(11),
      SEND_TTS_MESSAGES: ma.getFlag(12),
      MANAGE_MESSAGES: ma.getFlag(13),
      EMBED_LINKS: ma.getFlag(14),
      ATTACH_FILES: ma.getFlag(15),
      READ_MESSAGE_HISTORY: ma.getFlag(16),
      MENTION_EVERYONE: ma.getFlag(17),
      USE_EXTERNAL_EMOJIS: ma.getFlag(18),
      VIEW_GUILD_INSIGHTS: ma.getFlag(19),
      CONNECT: ma.getFlag(20),
      SPEAK: ma.getFlag(21),
      MUTE_MEMBERS: ma.getFlag(22),
      DEAFEN_MEMBERS: ma.getFlag(23),
      MOVE_MEMBERS: ma.getFlag(24),
      USE_VAD: ma.getFlag(25),
      CHANGE_NICKNAME: ma.getFlag(26),
      MANAGE_NICKNAMES: ma.getFlag(27),
      MANAGE_ROLES: ma.getFlag(28),
      MANAGE_WEBHOOKS: ma.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: ma.getFlag(30),
      USE_APPLICATION_COMMANDS: ma.getFlag(31),
      REQUEST_TO_SPEAK: ma.getFlag(32),
      MANAGE_EVENTS: ma.getFlag(33),
      MANAGE_THREADS: ma.getFlag(34),
      CREATE_PUBLIC_THREADS: ma.getFlag(35),
      CREATE_PRIVATE_THREADS: ma.getFlag(36),
      USE_EXTERNAL_STICKERS: ma.getFlag(37),
      SEND_MESSAGES_IN_THREADS: ma.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: ma.getFlag(39),
      MODERATE_MEMBERS: ma.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: ma.getFlag(41),
      USE_SOUNDBOARD: ma.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: ma.getFlag(43),
      CREATE_EVENTS: ma.getFlag(44),
      USE_EXTERNAL_SOUNDS: ma.getFlag(45),
      SEND_VOICE_MESSAGES: ma.getFlag(46),
      SEND_POLLS: ma.getFlag(49),
      USE_EXTERNAL_APPS: ma.getFlag(50)
    });

    function xa(mm) {
      return rQ((xm => {
        var Qm;
        const [am] = null !== (Qm = Object.entries(mm).find((mm => {
          let [, Qm] = mm;
          return Qm === xm
        }))) && void 0 !== Qm ? Qm : [];
        return null != xm && void 0 === am ? mm.UNHANDLED : xm
      }), Lx().or(Cx()))
    }

    function Qa(mm) {
      const xm = jx().transform((xm => {
        const Qm = mm.safeParse(xm);
        return Qm.success ? Qm.data : mm._def.defaultValue()
      }));
      return xm.overlayType = mm, xm
    }
    const aa = hQ.object({
        image_url: hQ.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Xa = hQ.object({
        mediaUrl: hQ.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Oa = hQ.object({
        access_token: hQ.union([hQ.string(), hQ.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      na = hQ.object({
        access_token: hQ.string(),
        user: hQ.object({
          username: hQ.string(),
          discriminator: hQ.string(),
          id: hQ.string(),
          avatar: hQ.union([hQ.string(), hQ.null()]).optional(),
          public_flags: hQ.number(),
          global_name: hQ.union([hQ.string(), hQ.null()]).optional()
        }),
        scopes: hQ.array(Qa(hQ.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(hQ.literal(-1)).default(-1))),
        expires: hQ.string(),
        application: hQ.object({
          description: hQ.string(),
          icon: hQ.union([hQ.string(), hQ.null()]).optional(),
          id: hQ.string(),
          rpc_origins: hQ.array(hQ.string()).optional(),
          name: hQ.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      ga = hQ.object({
        participants: hQ.array(hQ.object({
          id: hQ.string(),
          username: hQ.string(),
          global_name: hQ.union([hQ.string(), hQ.null()]).optional(),
          discriminator: hQ.string(),
          avatar: hQ.union([hQ.string(), hQ.null()]).optional(),
          flags: hQ.number(),
          bot: hQ.boolean(),
          avatar_decoration_data: hQ.union([hQ.object({
            asset: hQ.union([hQ.string(), hQ.null()]).optional(),
            skuId: hQ.string().optional(),
            expiresAt: hQ.number().optional()
          }), hQ.null()]).optional(),
          premium_type: hQ.union([hQ.number(), hQ.null()]).optional(),
          nickname: hQ.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Ya = hQ.object({
        command: hQ.string(),
        options: hQ.array(hQ.object({
          name: hQ.string(),
          value: hQ.string()
        })).optional(),
        content: hQ.string().max(2e3).optional(),
        require_launch_channel: hQ.boolean().optional(),
        preview_image: hQ.object({
          height: hQ.number(),
          url: hQ.string(),
          width: hQ.number()
        }).optional(),
        components: hQ.array(hQ.object({
          type: hQ.literal(1),
          components: hQ.array(hQ.object({
            type: hQ.literal(2),
            style: hQ.number().gte(1).lte(5),
            label: hQ.string().max(80).optional(),
            custom_id: hQ.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: hQ.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      va = hQ.object({
        success: hQ.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      ca = hQ.object({
        custom_id: hQ.string().max(64).optional(),
        message: hQ.string().max(1e3),
        link_id: hQ.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Ka = hQ.object({
        success: hQ.boolean(),
        didCopyLink: hQ.boolean(),
        didSendMessage: hQ.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      ya = hQ.object({
        relationships: hQ.array(hQ.object({
          type: hQ.number(),
          user: hQ.object({
            id: hQ.string(),
            username: hQ.string(),
            global_name: hQ.union([hQ.string(), hQ.null()]).optional(),
            discriminator: hQ.string(),
            avatar: hQ.union([hQ.string(), hQ.null()]).optional(),
            flags: hQ.number(),
            bot: hQ.boolean(),
            avatar_decoration_data: hQ.union([hQ.object({
              asset: hQ.union([hQ.string(), hQ.null()]).optional(),
              skuId: hQ.string().optional(),
              expiresAt: hQ.number().optional()
            }), hQ.null()]).optional(),
            premium_type: hQ.union([hQ.number(), hQ.null()]).optional()
          }),
          presence: hQ.object({
            status: hQ.string(),
            activity: hQ.union([hQ.object({
              session_id: hQ.string().optional(),
              type: hQ.number().optional(),
              name: hQ.string(),
              url: hQ.union([hQ.string(), hQ.null()]).optional(),
              application_id: hQ.string().optional(),
              status_display_type: hQ.number().optional(),
              state: hQ.string().optional(),
              state_url: hQ.string().optional(),
              details: hQ.string().optional(),
              details_url: hQ.string().optional(),
              emoji: hQ.union([hQ.object({
                name: hQ.string(),
                id: hQ.union([hQ.string(), hQ.null()]).optional(),
                animated: hQ.union([hQ.boolean(), hQ.null()]).optional()
              }), hQ.null()]).optional(),
              assets: hQ.object({
                large_image: hQ.string().optional(),
                large_text: hQ.string().optional(),
                large_url: hQ.string().optional(),
                small_image: hQ.string().optional(),
                small_text: hQ.string().optional(),
                small_url: hQ.string().optional()
              }).optional(),
              timestamps: hQ.object({
                start: hQ.number().optional(),
                end: hQ.number().optional()
              }).optional(),
              party: hQ.object({
                id: hQ.string().optional(),
                size: hQ.array(hQ.number()).min(2).max(2).optional(),
                privacy: hQ.number().optional()
              }).optional(),
              secrets: hQ.object({
                match: hQ.string().optional(),
                join: hQ.string().optional()
              }).optional(),
              sync_id: hQ.string().optional(),
              created_at: hQ.number().optional(),
              instance: hQ.boolean().optional(),
              flags: hQ.number().optional(),
              metadata: hQ.object({}).optional(),
              platform: hQ.string().optional(),
              supported_platforms: hQ.array(hQ.string()).optional(),
              buttons: hQ.array(hQ.string()).optional(),
              hangStatus: hQ.string().optional()
            }), hQ.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      ea = hQ.object({
        user_id: hQ.string(),
        content: hQ.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Fa = hQ.object({
        id: hQ.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ba = hQ.union([hQ.object({
        id: hQ.string(),
        username: hQ.string(),
        global_name: hQ.union([hQ.string(), hQ.null()]).optional(),
        discriminator: hQ.string(),
        avatar: hQ.union([hQ.string(), hQ.null()]).optional(),
        flags: hQ.number(),
        bot: hQ.boolean(),
        avatar_decoration_data: hQ.union([hQ.object({
          asset: hQ.union([hQ.string(), hQ.null()]).optional(),
          skuId: hQ.string().optional(),
          expiresAt: hQ.number().optional()
        }), hQ.null()]).optional(),
        premium_type: hQ.union([hQ.number(), hQ.null()]).optional()
      }), hQ.null()]),
      Va = hQ.object({
        quest_id: hQ.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Da = hQ.object({
        quest_id: hQ.string(),
        is_enrolled: hQ.boolean(),
        enrolled_at: hQ.union([hQ.string(), hQ.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      ua = hQ.object({
        quest_id: hQ.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Pa = hQ.object({
        success: hQ.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      ta = hQ.object({
        quest_id: hQ.string(),
        enrolled_at: hQ.union([hQ.string(), hQ.null()]).optional(),
        completed_at: hQ.union([hQ.string(), hQ.null()]).optional(),
        external_cta_url: hQ.string()
      }).describe('Response for "GET_QUEST" Command'),
      Ja = hQ.object({
        ticket: hQ.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Aa;
    ! function(mm) {
      mm.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", mm.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", mm.AUTHENTICATE = "AUTHENTICATE", mm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", mm.SHARE_INTERACTION = "SHARE_INTERACTION", mm.SHARE_LINK = "SHARE_LINK", mm.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", mm.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", mm.GET_USER = "GET_USER", mm.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", mm.QUEST_START_TIMER = "QUEST_START_TIMER", mm.GET_QUEST = "GET_QUEST", mm.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Aa || (Aa = {}));
    const Za = hQ.object({}).optional().nullable(),
      ka = hQ.void(),
      oa = {
        [Aa.INITIATE_IMAGE_UPLOAD]: {
          request: ka,
          response: aa
        },
        [Aa.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Xa,
          response: Za
        },
        [Aa.AUTHENTICATE]: {
          request: Oa,
          response: na
        },
        [Aa.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: ka,
          response: ga
        },
        [Aa.SHARE_INTERACTION]: {
          request: Ya,
          response: va
        },
        [Aa.SHARE_LINK]: {
          request: ca,
          response: Ka
        },
        [Aa.GET_RELATIONSHIPS]: {
          request: ka,
          response: ya
        },
        [Aa.INVITE_USER_EMBEDDED]: {
          request: ea,
          response: Za
        },
        [Aa.GET_USER]: {
          request: Fa,
          response: ba
        },
        [Aa.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Va,
          response: Da
        },
        [Aa.QUEST_START_TIMER]: {
          request: ua,
          response: Pa
        },
        [Aa.GET_QUEST]: {
          request: ka,
          response: ta
        },
        [Aa.REQUEST_PROXY_TICKET_REFRESH]: {
          request: ka,
          response: Ja
        }
      },
      Sa = "DISPATCH";
    var Ta;
    ! function(mm) {
      mm.AUTHORIZE = "AUTHORIZE", mm.GET_GUILDS = "GET_GUILDS", mm.GET_GUILD = "GET_GUILD", mm.GET_CHANNEL = "GET_CHANNEL", mm.GET_CHANNELS = "GET_CHANNELS", mm.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", mm.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", mm.SUBSCRIBE = "SUBSCRIBE", mm.UNSUBSCRIBE = "UNSUBSCRIBE", mm.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", mm.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", mm.SET_ACTIVITY = "SET_ACTIVITY", mm.GET_SKUS = "GET_SKUS", mm.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", mm.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", mm.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", mm.START_PURCHASE = "START_PURCHASE", mm.SET_CONFIG = "SET_CONFIG", mm.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", mm.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", mm.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", mm.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", mm.CAPTURE_LOG = "CAPTURE_LOG", mm.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", mm.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", mm.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", mm.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", mm.AUTHENTICATE = "AUTHENTICATE", mm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", mm.GET_QUEST = "GET_QUEST", mm.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", mm.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", mm.GET_USER = "GET_USER", mm.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", mm.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", mm.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", mm.QUEST_START_TIMER = "QUEST_START_TIMER", mm.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", mm.SHARE_INTERACTION = "SHARE_INTERACTION", mm.SHARE_LINK = "SHARE_LINK"
    }(Ta || (Ta = {}));
    const ra = cQ({
        cmd: Lx(),
        data: nQ(),
        evt: XQ(),
        nonce: Lx()
      }).passthrough(),
      da = (xa(Object.assign(Object.assign({}, na.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), ya.shape.relationships.element),
      sa = cQ({
        id: Lx(),
        username: Lx(),
        discriminator: Lx(),
        global_name: Lx().optional().nullable(),
        avatar: Lx().optional().nullable(),
        avatar_decoration_data: cQ({
          asset: Lx(),
          sku_id: Lx().optional()
        }).nullable(),
        bot: mQ(),
        flags: Cx().optional().nullable(),
        premium_type: Cx().optional().nullable()
      }),
      Ga = cQ({
        user: sa,
        nick: Lx().optional().nullable(),
        roles: vQ(Lx()),
        joined_at: Lx(),
        deaf: mQ(),
        mute: mQ()
      }),
      fa = cQ({
        user_id: Lx(),
        nick: Lx().optional().nullable(),
        guild_id: Lx(),
        avatar: Lx().optional().nullable(),
        avatar_decoration_data: cQ({
          asset: Lx(),
          sku_id: Lx().optional().nullable()
        }).optional().nullable(),
        color_string: Lx().optional().nullable()
      }),
      ha = cQ({
        id: Lx(),
        name: Lx().optional().nullable(),
        roles: vQ(Lx()).optional().nullable(),
        user: sa.optional().nullable(),
        require_colons: mQ().optional().nullable(),
        managed: mQ().optional().nullable(),
        animated: mQ().optional().nullable(),
        available: mQ().optional().nullable()
      }),
      Ua = cQ({
        mute: mQ(),
        deaf: mQ(),
        self_mute: mQ(),
        self_deaf: mQ(),
        suppress: mQ()
      }),
      Na = cQ({
        mute: mQ(),
        nick: Lx(),
        user: sa,
        voice_state: Ua,
        volume: Cx()
      }),
      wa = xa({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Ia = cQ({
        name: Lx(),
        type: Cx(),
        url: Lx().optional().nullable(),
        created_at: Cx().optional().nullable(),
        timestamps: cQ({
          start: Cx(),
          end: Cx()
        }).partial().optional().nullable(),
        application_id: Lx().optional().nullable(),
        details: Lx().optional().nullable(),
        details_url: Lx().url().optional().nullable(),
        state: Lx().optional().nullable(),
        state_url: Lx().url().optional().nullable(),
        emoji: ha.optional().nullable(),
        party: cQ({
          id: Lx().optional().nullable(),
          size: vQ(Cx()).optional().nullable()
        }).optional().nullable(),
        assets: cQ({
          large_image: Lx().nullable(),
          large_text: Lx().nullable(),
          large_url: Lx().url().optional().nullable(),
          small_image: Lx().nullable(),
          small_text: Lx().nullable(),
          small_url: Lx().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: cQ({
          join: Lx(),
          match: Lx()
        }).partial().optional().nullable(),
        instance: mQ().optional().nullable(),
        flags: Cx().optional().nullable()
      }),
      Ea = cQ({
        id: Lx(),
        type: xa({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Lx(),
        deny: Lx()
      }),
      Ba = {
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
      pa = cQ({
        id: Lx(),
        type: xa(Ba),
        guild_id: Lx().optional().nullable(),
        position: Cx().optional().nullable(),
        permission_overwrites: vQ(Ea).optional().nullable(),
        name: Lx().optional().nullable(),
        topic: Lx().optional().nullable(),
        nsfw: mQ().optional().nullable(),
        last_message_id: Lx().optional().nullable(),
        bitrate: Cx().optional().nullable(),
        user_limit: Cx().optional().nullable(),
        rate_limit_per_user: Cx().optional().nullable(),
        recipients: vQ(sa).optional().nullable(),
        icon: Lx().optional().nullable(),
        owner_id: Lx().optional().nullable(),
        application_id: Lx().optional().nullable(),
        parent_id: Lx().optional().nullable(),
        last_pin_timestamp: Lx().optional().nullable()
      }),
      la = cQ({
        user: sa,
        guild_id: Lx(),
        status: wa,
        activities: vQ(Ia),
        client_status: cQ({
          desktop: wa,
          mobile: wa,
          web: wa
        }).partial()
      }),
      Ma = cQ({
        id: Lx(),
        name: Lx(),
        color: Cx(),
        hoist: mQ(),
        position: Cx(),
        permissions: Lx(),
        managed: mQ(),
        mentionable: mQ()
      }),
      ia = (cQ({
        id: Lx(),
        name: Lx(),
        owner_id: Lx(),
        icon: Lx().nullable(),
        icon_hash: Lx().optional().nullable(),
        splash: Lx().nullable(),
        discovery_splash: Lx().nullable(),
        owner: mQ().optional().nullable(),
        permissions: Lx().optional().nullable(),
        region: Lx(),
        afk_channel_id: Lx().nullable(),
        afk_timeout: Cx(),
        widget_enabled: mQ().optional().nullable(),
        widget_channel_id: Lx().optional().nullable(),
        verification_level: Cx(),
        default_message_notifications: Cx(),
        explicit_content_filter: Cx(),
        roles: vQ(Ma),
        emojis: vQ(ha),
        features: vQ(Lx()),
        mfa_level: Cx(),
        application_id: Lx().nullable(),
        system_channel_id: Lx().nullable(),
        system_channel_flags: Cx(),
        rules_channel_id: Lx().nullable(),
        joined_at: Lx().optional().nullable(),
        large: mQ().optional().nullable(),
        unavailable: mQ().optional().nullable(),
        member_count: Cx().optional().nullable(),
        voice_states: vQ(Ua).optional().nullable(),
        members: vQ(Ga).optional().nullable(),
        channels: vQ(pa).optional().nullable(),
        presences: vQ(la).optional().nullable(),
        max_presences: Cx().optional().nullable(),
        max_members: Cx().optional().nullable(),
        vanity_url_code: Lx().nullable(),
        description: Lx().nullable(),
        banner: Lx().nullable(),
        premium_tier: Cx(),
        premium_subscription_count: Cx().optional().nullable(),
        preferred_locale: Lx(),
        public_updates_channel_id: Lx().nullable(),
        max_video_channel_users: Cx().optional().nullable(),
        approximate_member_count: Cx().optional().nullable(),
        approximate_presence_count: Cx().optional().nullable()
      }), cQ({
        id: Lx(),
        guild_id: Lx(),
        type: Cx(),
        name: Lx()
      })),
      Wa = cQ({
        id: Lx(),
        filename: Lx(),
        size: Cx(),
        url: Lx(),
        proxy_url: Lx(),
        height: Cx().optional().nullable(),
        width: Cx().optional().nullable()
      }),
      ja = cQ({
        text: Lx(),
        icon_url: Lx().optional().nullable(),
        proxy_icon_url: Lx().optional().nullable()
      }),
      qa = cQ({
        url: Lx().optional().nullable(),
        proxy_url: Lx().optional().nullable(),
        height: Cx().optional().nullable(),
        width: Cx().optional().nullable()
      }),
      za = qa.omit({
        proxy_url: !0
      }),
      La = cQ({
        name: Lx().optional().nullable(),
        url: Lx().optional().nullable()
      }),
      Ca = cQ({
        name: Lx().optional().nullable(),
        url: Lx().optional().nullable(),
        icon_url: Lx().optional().nullable(),
        proxy_icon_url: Lx().optional().nullable()
      }),
      Ra = cQ({
        name: Lx(),
        value: Lx(),
        inline: mQ()
      }),
      Ha = cQ({
        title: Lx().optional().nullable(),
        type: Lx().optional().nullable(),
        description: Lx().optional().nullable(),
        url: Lx().optional().nullable(),
        timestamp: Lx().optional().nullable(),
        color: Cx().optional().nullable(),
        footer: ja.optional().nullable(),
        image: qa.optional().nullable(),
        thumbnail: qa.optional().nullable(),
        video: za.optional().nullable(),
        provider: La.optional().nullable(),
        author: Ca.optional().nullable(),
        fields: vQ(Ra).optional().nullable()
      }),
      mX = cQ({
        count: Cx(),
        me: mQ(),
        emoji: ha
      }),
      xX = cQ({
        type: Cx(),
        party_id: Lx().optional().nullable()
      }),
      QX = cQ({
        id: Lx(),
        cover_image: Lx().optional().nullable(),
        description: Lx(),
        icon: Lx().optional().nullable(),
        name: Lx()
      }),
      aX = cQ({
        message_id: Lx().optional().nullable(),
        channel_id: Lx().optional().nullable(),
        guild_id: Lx().optional().nullable()
      }),
      XX = cQ({
        id: Lx(),
        channel_id: Lx(),
        guild_id: Lx().optional().nullable(),
        author: sa.optional().nullable(),
        member: Ga.optional().nullable(),
        content: Lx(),
        timestamp: Lx(),
        edited_timestamp: Lx().optional().nullable(),
        tts: mQ(),
        mention_everyone: mQ(),
        mentions: vQ(sa),
        mention_roles: vQ(Lx()),
        mention_channels: vQ(ia),
        attachments: vQ(Wa),
        embeds: vQ(Ha),
        reactions: vQ(mX).optional().nullable(),
        nonce: yQ([Lx(), Cx()]).optional().nullable(),
        pinned: mQ(),
        webhook_id: Lx().optional().nullable(),
        type: Cx(),
        activity: xX.optional().nullable(),
        application: QX.optional().nullable(),
        message_reference: aX.optional().nullable(),
        flags: Cx().optional().nullable(),
        stickers: vQ(nQ()).optional().nullable(),
        referenced_message: nQ().optional().nullable()
      }),
      OX = cQ({
        id: Lx(),
        name: Lx()
      }),
      nX = cQ({
        type: xa({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Cx(),
        name: Lx()
      }),
      gX = cQ({
        type: xa({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: mQ(),
        threshold: Cx(),
        shortcut: vQ(nX),
        delay: Cx()
      }),
      YX = cQ({
        device_id: Lx(),
        volume: Cx(),
        available_devices: vQ(OX)
      }),
      vX = (cQ({
        type: xa({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Lx(),
        vendor: cQ({
          name: Lx(),
          url: Lx()
        }),
        model: cQ({
          name: Lx(),
          url: Lx()
        }),
        related: vQ(Lx()),
        echo_cancellation: mQ().optional().nullable(),
        noise_suppression: mQ().optional().nullable(),
        automatic_gain_control: mQ().optional().nullable(),
        hardware_mute: mQ().optional().nullable()
      }), cQ({
        id: Lx(),
        name: Lx(),
        type: xa({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: cQ({
          amount: Cx(),
          currency: Lx()
        }),
        application_id: Lx(),
        flags: Cx(),
        release_date: Lx().nullable()
      })),
      cX = cQ({
        id: Lx(),
        sku_id: Lx(),
        application_id: Lx(),
        user_id: Lx(),
        gift_code_flags: Cx(),
        type: xa({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Lx().optional().nullable(),
        branches: vQ(Lx()).optional().nullable(),
        starts_at: Lx().optional().nullable(),
        ends_at: Lx().optional().nullable(),
        parent_id: Lx().optional().nullable(),
        consumed: mQ().optional().nullable(),
        deleted: mQ().optional().nullable(),
        gift_code_batch_id: Lx().optional().nullable()
      }),
      KX = (xa({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), xa({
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
      eX = (xa(yX), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      FX = (xa(eX), "ERROR");
    var bX;
    ! function(mm) {
      mm.READY = "READY", mm.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", mm.SPEAKING_START = "SPEAKING_START", mm.SPEAKING_STOP = "SPEAKING_STOP", mm.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", mm.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", mm.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", mm.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", mm.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", mm.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", mm.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", mm.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", mm.ACTIVITY_JOIN = "ACTIVITY_JOIN", mm.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(bX || (bX = {}));
    const VX = ra.extend({
        evt: ZQ(bX),
        nonce: Lx().nullable(),
        cmd: JQ(Sa),
        data: cQ({}).passthrough()
      }),
      DX = ra.extend({
        evt: JQ(FX),
        data: cQ({
          code: Cx(),
          message: Lx().optional()
        }).passthrough(),
        cmd: ZQ(Ta),
        nonce: Lx().nullable()
      }),
      uX = VX.extend({
        evt: Lx()
      }),
      PX = yQ([VX, uX, DX]);
    const tX = {
      [bX.READY]: {
        payload: VX.extend({
          evt: JQ(bX.READY),
          data: cQ({
            v: Cx(),
            config: cQ({
              cdn_host: Lx().optional(),
              api_endpoint: Lx(),
              environment: Lx()
            }),
            user: cQ({
              id: Lx(),
              username: Lx(),
              discriminator: Lx(),
              avatar: Lx().optional()
            }).optional()
          })
        })
      },
      [bX.VOICE_STATE_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.VOICE_STATE_UPDATE),
          data: Na
        }),
        subscribeArgs: cQ({
          channel_id: Lx()
        })
      },
      [bX.SPEAKING_START]: {
        payload: VX.extend({
          evt: JQ(bX.SPEAKING_START),
          data: cQ({
            lobby_id: Lx().optional(),
            channel_id: Lx().optional(),
            user_id: Lx()
          })
        }),
        subscribeArgs: cQ({
          lobby_id: Lx().nullable().optional(),
          channel_id: Lx().nullable().optional()
        })
      },
      [bX.SPEAKING_STOP]: {
        payload: VX.extend({
          evt: JQ(bX.SPEAKING_STOP),
          data: cQ({
            lobby_id: Lx().optional(),
            channel_id: Lx().optional(),
            user_id: Lx()
          })
        }),
        subscribeArgs: cQ({
          lobby_id: Lx().nullable().optional(),
          channel_id: Lx().nullable().optional()
        })
      },
      [bX.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: cQ({
            layout_mode: xa(eX)
          })
        })
      },
      [bX.ORIENTATION_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.ORIENTATION_UPDATE),
          data: cQ({
            screen_orientation: xa(yX),
            orientation: ZQ(RQ)
          })
        })
      },
      [bX.CURRENT_USER_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.CURRENT_USER_UPDATE),
          data: sa
        })
      },
      [bX.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.CURRENT_GUILD_MEMBER_UPDATE),
          data: fa
        }),
        subscribeArgs: cQ({
          guild_id: Lx()
        })
      },
      [bX.ENTITLEMENT_CREATE]: {
        payload: VX.extend({
          evt: JQ(bX.ENTITLEMENT_CREATE),
          data: cQ({
            entitlement: cX
          })
        })
      },
      [bX.THERMAL_STATE_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.THERMAL_STATE_UPDATE),
          data: cQ({
            thermal_state: KX
          })
        })
      },
      [bX.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: cQ({
            participants: ga.shape.participants
          })
        })
      },
      [bX.RELATIONSHIP_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.RELATIONSHIP_UPDATE),
          data: da
        })
      },
      [bX.ACTIVITY_JOIN]: {
        payload: VX.extend({
          evt: JQ(bX.ACTIVITY_JOIN),
          data: cQ({
            applicationId: Lx(),
            secret: Lx()
          })
        })
      },
      [bX.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: VX.extend({
          evt: JQ(bX.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: cQ({
            quest_id: Lx(),
            is_enrolled: mQ(),
            enrolled_at: Lx().date()
          })
        })
      }
    };
    const JX = cQ({}).nullable(),
      AX = cQ({
        code: Lx()
      }),
      ZX = cQ({
        guilds: vQ(cQ({
          id: Lx(),
          name: Lx()
        }))
      }),
      kX = cQ({
        id: Lx(),
        name: Lx(),
        icon_url: Lx().optional(),
        members: vQ(Ga)
      }),
      oX = cQ({
        id: Lx(),
        type: xa(Ba),
        guild_id: Lx().optional().nullable(),
        name: Lx().optional().nullable(),
        topic: Lx().optional().nullable(),
        bitrate: Cx().optional().nullable(),
        user_limit: Cx().optional().nullable(),
        position: Cx().optional().nullable(),
        voice_states: vQ(Na),
        messages: vQ(XX)
      }),
      SX = cQ({
        channels: vQ(pa)
      }),
      TX = (oX.nullable(), oX.nullable()),
      rX = oX.nullable(),
      dX = (cQ({
        input: YX,
        output: YX,
        mode: gX,
        automatic_gain_control: mQ(),
        echo_cancellation: mQ(),
        noise_suppression: mQ(),
        qos: mQ(),
        silence_warning: mQ(),
        deaf: mQ(),
        mute: mQ()
      }), cQ({
        evt: Lx()
      })),
      sX = cQ({
        shortcut: nX
      }),
      GX = Ia,
      fX = cQ({
        skus: vQ(vX)
      }),
      hX = cQ({
        entitlements: vQ(cX)
      }),
      UX = vQ(cX).nullable(),
      NX = cQ({
        use_interactive_pip: mQ()
      }),
      wX = cQ({
        locale: Lx()
      }),
      IX = cQ({
        enabled: mQ()
      }),
      EX = cQ({
        permissions: Hx().or(Lx())
      }),
      BX = Qa(cQ({
        opened: mQ().or(XQ())
      }).default({
        opened: null
      })),
      pX = cQ({
        iosKeyboardResizesView: SQ(mQ())
      }),
      lX = ra.extend({
        cmd: ZQ(Ta),
        evt: XQ()
      });

    function MX(mm) {
      let {
        cmd: xm,
        data: Qm
      } = mm;
      switch (xm) {
        case Ta.AUTHORIZE:
          return AX.parse(Qm);
        case Ta.CAPTURE_SHORTCUT:
          return sX.parse(Qm);
        case Ta.ENCOURAGE_HW_ACCELERATION:
          return IX.parse(Qm);
        case Ta.GET_CHANNEL:
          return oX.parse(Qm);
        case Ta.GET_CHANNELS:
          return SX.parse(Qm);
        case Ta.GET_CHANNEL_PERMISSIONS:
          return EX.parse(Qm);
        case Ta.GET_GUILD:
          return kX.parse(Qm);
        case Ta.GET_GUILDS:
          return ZX.parse(Qm);
        case Ta.GET_PLATFORM_BEHAVIORS:
          return pX.parse(Qm);
        case Ta.GET_CHANNEL:
          return oX.parse(Qm);
        case Ta.SELECT_TEXT_CHANNEL:
          return rX.parse(Qm);
        case Ta.SELECT_VOICE_CHANNEL:
          return TX.parse(Qm);
        case Ta.SET_ACTIVITY:
          return GX.parse(Qm);
        case Ta.GET_SKUS_EMBEDDED:
          return fX.parse(Qm);
        case Ta.GET_ENTITLEMENTS_EMBEDDED:
          return hX.parse(Qm);
        case Ta.SET_CONFIG:
          return NX.parse(Qm);
        case Ta.START_PURCHASE:
          return UX.parse(Qm);
        case Ta.SUBSCRIBE:
        case Ta.UNSUBSCRIBE:
          return dX.parse(Qm);
        case Ta.USER_SETTINGS_GET_LOCALE:
          return wX.parse(Qm);
        case Ta.OPEN_EXTERNAL_LINK:
          return BX.parse(Qm);
        case Ta.SET_ORIENTATION_LOCK_STATE:
        case Ta.SET_CERTIFIED_DEVICES:
        case Ta.SEND_ANALYTICS_EVENT:
        case Ta.OPEN_INVITE_DIALOG:
        case Ta.CAPTURE_LOG:
        case Ta.GET_SKUS:
        case Ta.GET_ENTITLEMENTS:
          return JX.parse(Qm);
        case Ta.AUTHENTICATE:
        case Ta.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Ta.GET_QUEST:
        case Ta.GET_QUEST_ENROLLMENT_STATUS:
        case Ta.GET_RELATIONSHIPS:
        case Ta.GET_USER:
        case Ta.INITIATE_IMAGE_UPLOAD:
        case Ta.INVITE_USER_EMBEDDED:
        case Ta.OPEN_SHARE_MOMENT_DIALOG:
        case Ta.QUEST_START_TIMER:
        case Ta.REQUEST_PROXY_TICKET_REFRESH:
        case Ta.SHARE_INTERACTION:
        case Ta.SHARE_LINK:
          const {
            response: mm
          } = oa[xm];
          return mm.parse(Qm);
        default:
          ! function(mm, xm) {
            throw xm
          }(0, new Error(`Unrecognized command ${xm}`))
      }
    }
    cQ({
      frame_id: Lx(),
      platform: ZQ(HQ).optional().nullable()
    }), cQ({
      v: JQ(1),
      encoding: JQ("json").optional(),
      client_id: Lx(),
      frame_id: Lx()
    });
    const iX = cQ({
        code: Cx(),
        message: Lx().optional()
      }),
      WX = cQ({
        evt: Lx().nullable(),
        nonce: Lx().nullable(),
        data: nQ().nullable(),
        cmd: Lx()
      }).passthrough();

    function jX(mm) {
      const xm = WX.parse(mm);
      return null != xm.evt ? xm.evt === FX ? DX.parse(xm) : function(mm) {
        const xm = mm.evt;
        if (!(xm in bX)) throw new Error(`Unrecognized event type ${mm.evt}`);
        return tX[xm].payload.parse(mm)
      }(PX.parse(xm)) : function(mm) {
        return Object.assign(Object.assign({}, mm), {
          data: MX(mm)
        })
      }(lX.passthrough().parse(xm))
    }

    function qX(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Xm = ra.extend({
        cmd: JQ(xm),
        data: Qm
      });
      return async Qm => {
        const Om = await mm({
          cmd: xm,
          args: Qm,
          transfer: am(Qm)
        });
        return Xm.parse(Om).data
      }
    }

    function zX(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Qm = oa[mm].response,
        am = ra.extend({
          cmd: JQ(mm),
          data: Qm
        });
      return Qm => async Xm => {
        const Om = await Qm({
          cmd: mm,
          args: Xm,
          transfer: xm(Xm)
        });
        return am.parse(Om).data
      }
    }
    const LX = mm => qX(mm, Ta.AUTHORIZE, AX),
      CX = mm => qX(mm, Ta.CAPTURE_LOG, JX),
      RX = mm => qX(mm, Ta.ENCOURAGE_HW_ACCELERATION, IX),
      HX = mm => qX(mm, Ta.GET_CHANNEL, oX),
      mO = mm => qX(mm, Ta.GET_ENTITLEMENTS_EMBEDDED, hX),
      xO = mm => qX(mm, Ta.GET_SKUS_EMBEDDED, fX),
      QO = mm => qX(mm, Ta.GET_CHANNEL_PERMISSIONS, EX),
      aO = mm => qX(mm, Ta.GET_PLATFORM_BEHAVIORS, pX),
      XO = mm => qX(mm, Ta.OPEN_EXTERNAL_LINK, BX),
      OO = mm => qX(mm, Ta.OPEN_INVITE_DIALOG, JX);
    Ia.wF({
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
      type: Ia.shape.type.optional(),
      instance: Ia.shape.instance.optional()
    }).nullable();
    const nO = mm => qX(mm, Ta.SET_ACTIVITY, GX),
      gO = mm => qX(mm, Ta.SET_CONFIG, NX);
    const YO = mm => ({
        lock_state: mm.lock_state,
        picture_in_picture_lock_state: mm.picture_in_picture_lock_state
      }),
      vO = mm => function(mm) {
        let {
          sendCommand: xm,
          cmd: Qm,
          response: am,
          fallbackTransform: Xm,
          transferTransform: Om = () => {}
        } = mm;
        const nm = ra.extend({
          cmd: JQ(Qm),
          data: am
        });
        return async mm => {
          try {
            const am = await xm({
              cmd: Qm,
              args: mm,
              transfer: Om(mm)
            });
            return nm.parse(am).data
          } catch (am) {
            if (am.code === CQ.INVALID_PAYLOAD) {
              const am = Xm(mm),
                gm = await xm({
                  cmd: Qm,
                  args: am,
                  transfer: Om(am)
                });
              return nm.parse(gm).data
            }
            throw am
          }
        }
      }({
        sendCommand: mm,
        cmd: Ta.SET_ORIENTATION_LOCK_STATE,
        response: JX,
        fallbackTransform: YO
      }),
      cO = mm => qX(mm, Ta.START_PURCHASE, UX),
      KO = mm => qX(mm, Ta.USER_SETTINGS_GET_LOCALE, wX),
      yO = zX(Aa.AUTHENTICATE),
      eO = zX(Aa.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      FO = zX(Aa.GET_QUEST),
      bO = zX(Aa.GET_QUEST_ENROLLMENT_STATUS),
      VO = zX(Aa.GET_RELATIONSHIPS),
      DO = zX(Aa.GET_USER),
      uO = zX(Aa.INITIATE_IMAGE_UPLOAD),
      PO = zX(Aa.INVITE_USER_EMBEDDED),
      tO = zX(Aa.OPEN_SHARE_MOMENT_DIALOG),
      JO = zX(Aa.QUEST_START_TIMER),
      AO = zX(Aa.REQUEST_PROXY_TICKET_REFRESH),
      ZO = zX(Aa.SHARE_INTERACTION),
      kO = zX(Aa.SHARE_LINK);
    class oO extends Error {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(xm), this.code = mm, this.message = xm, this.name = "Discord SDK Error"
      }
    }
    const SO = ["log", "warn", "debug", "info", "error"];
    var TO = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let rO;
    const dO = new Uint8Array(16);
    const sO = [];
    for (let Pn = 0; Pn < 256; ++Pn) sO.push((Pn + 256).toString(16).slice(1));

    function GO(mm, xm, Qm) {
      if (TO.randomUUID && !xm && !mm) return TO.randomUUID();
      const am = (mm = mm || {}).random ?? mm.rng?.() ?? function() {
        if (!rO) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          rO = crypto.getRandomValues.bind(crypto)
        }
        return rO(dO)
      }();
      if (am.length < 16) throw new Error("Random bytes length must be >= 16");
      return am[6] = 15 & am[6] | 64, am[8] = 63 & am[8] | 128,
        function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (sO[mm[xm + 0]] + sO[mm[xm + 1]] + sO[mm[xm + 2]] + sO[mm[xm + 3]] + "-" + sO[mm[xm + 4]] + sO[mm[xm + 5]] + "-" + sO[mm[xm + 6]] + sO[mm[xm + 7]] + "-" + sO[mm[xm + 8]] + sO[mm[xm + 9]] + "-" + sO[mm[xm + 10]] + sO[mm[xm + 11]] + sO[mm[xm + 12]] + sO[mm[xm + 13]] + sO[mm[xm + 14]] + sO[mm[xm + 15]]).toLowerCase()
        }(am)
    }
    var fO;
    ! function(mm) {
      mm[mm.HANDSHAKE = 0] = "HANDSHAKE", mm[mm.FRAME = 1] = "FRAME", mm[mm.CLOSE = 2] = "CLOSE", mm[mm.HELLO = 3] = "HELLO"
    }(fO || (fO = {}));
    const hO = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class UO {
      getTransfer(mm) {
        var xm;
        switch (mm.cmd) {
          case Ta.SUBSCRIBE:
          case Ta.UNSUBSCRIBE:
            return;
          default:
            return null !== (xm = mm.transfer) && void 0 !== xm ? xm : void 0
        }
      }
      constructor(mm, xm) {
        var Qm;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new ym, this.pendingCommands = new Map, this.sendCommand = mm => {
            var xm;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Qm = GO();
            null === (xm = this.source) || void 0 === xm || xm.postMessage([fO.FRAME, Object.assign(Object.assign({}, mm), {
              nonce: Qm
            })], this.sourceOrigin, this.getTransfer(mm));
            return new Promise(((mm, xm) => {
              this.pendingCommands.set(Qm, {
                resolve: mm,
                reject: xm
              })
            }))
          }, this.commands = (Qm = this.sendCommand, {
            authorize: LX(Qm),
            captureLog: CX(Qm),
            encourageHardwareAcceleration: RX(Qm),
            getChannel: HX(Qm),
            getChannelPermissions: QO(Qm),
            getEntitlements: mO(Qm),
            getPlatformBehaviors: aO(Qm),
            getSkus: xO(Qm),
            openExternalLink: XO(Qm),
            openInviteDialog: OO(Qm),
            setActivity: nO(Qm),
            setConfig: gO(Qm),
            setOrientationLockState: vO(Qm),
            startPurchase: cO(Qm),
            userSettingsGetLocale: KO(Qm),
            getInstanceConnectedParticipants: eO(Qm),
            authenticate: yO(Qm),
            getActivityInstanceConnectedParticipants: eO(Qm),
            getQuest: FO(Qm),
            getQuestEnrollmentStatus: bO(Qm),
            getRelationships: VO(Qm),
            getUser: DO(Qm),
            initiateImageUpload: uO(Qm),
            inviteUserEmbedded: PO(Qm),
            openShareMomentDialog: tO(Qm),
            questStartTimer: JO(Qm),
            requestProxyTicketRefresh: AO(Qm),
            shareInteraction: ZO(Qm),
            shareLink: kO(Qm)
          }), this.handleMessage = mm => {
            if (!hO.has(mm.origin)) return;
            const xm = mm.data;
            if (!Array.isArray(xm)) return;
            const [Qm, am] = xm;
            switch (Qm) {
              case fO.HELLO:
                return;
              case fO.CLOSE:
                return this.handleClose(am);
              case fO.HANDSHAKE:
                return this.handleHandshake();
              case fO.FRAME:
                return this.handleFrame(am);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = mm, this.configuration = null !== xm && void 0 !== xm ? xm : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = HQ.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const am = new URLSearchParams(this._getSearch()),
          Xm = am.get("frame_id");
        if (!Xm) throw new Error("frame_id query param is not defined");
        this.frameId = Xm;
        const Om = am.get("instance_id");
        if (!Om) throw new Error("instance_id query param is not defined");
        this.instanceId = Om;
        const nm = am.get("platform");
        if (!nm) throw new Error("platform query param is not defined");
        if (nm !== HQ.DESKTOP && nm !== HQ.MOBILE) throw new Error(`Invalid query param "platform" of "${nm}". Valid values are "${HQ.DESKTOP}" or "${HQ.MOBILE}"`);
        this.platform = nm, this.customId = am.get("custom_id"), this.referrerId = am.get("referrer_id"), this.guildId = am.get("guild_id"), this.channelId = am.get("channel_id"), this.locationId = am.get("location_id"), this.mobileAppVersion = am.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var mm;
          return [null !== (mm = window.parent.opener) && void 0 !== mm ? mm : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(mm, xm) {
        var Qm;
        window.removeEventListener("message", this.handleMessage);
        const am = GO();
        null === (Qm = this.source) || void 0 === Qm || Qm.postMessage([fO.CLOSE, {
          code: mm,
          message: xm,
          nonce: am
        }], this.sourceOrigin)
      }
      async subscribe(mm, xm) {
        for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm];
        const [Om] = am, nm = this.eventBus.listenerCount(mm), gm = this.eventBus.on(mm, xm);
        return Object.values(bX).includes(mm) && mm !== bX.READY && 0 === nm && await this.sendCommand({
          cmd: Ta.SUBSCRIBE,
          args: Om,
          evt: mm
        }), gm
      }
      async unsubscribe(mm, xm) {
        for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm];
        const [Om] = am;
        return mm !== bX.READY && 1 === this.eventBus.listenerCount(mm) && await this.sendCommand({
          cmd: Ta.UNSUBSCRIBE,
          evt: mm,
          args: Om
        }), this.eventBus.off(mm, xm)
      }
      async ready() {
        this.isReady || await new Promise((mm => {
          this.eventBus.once(bX.READY, mm)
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
        const xm = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Qm = this.parseMajorMobileVersion();
        (this.platform === HQ.DESKTOP || Qm >= 250) && (xm.sdk_version = this.sdkVersion), null === (mm = this.source) || void 0 === mm || mm.postMessage([fO.HANDSHAKE, xm], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(bX.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const mm = (mm, xm) => {
          this.commands.captureLog({
            level: mm,
            message: xm
          })
        };
        SO.forEach((xm => {
          ! function(mm, xm, Qm) {
            const am = mm[xm],
              Xm = mm;
            am && (mm[xm] = function() {
              const mm = [].slice.call(arguments),
                Om = "" + mm.join(" ");
              Qm(xm, Om), am.apply(Xm, mm)
            })
          }(console, xm, mm)
        }))
      }
      handleClose(mm) {
        iX.parse(mm)
      }
      handleHandshake() {}
      handleFrame(mm) {
        var xm, Qm;
        let am;
        try {
          am = jX(mm)
        } catch (Xm) {
          return console.error("Failed to parse", mm), void console.error(Xm)
        }
        if ("DISPATCH" === am.cmd) this.eventBus.emit(am.evt, am.data);
        else {
          if (am.evt === FX) {
            if (null != am.nonce) return null === (xm = this.pendingCommands.get(am.nonce)) || void 0 === xm || xm.reject(am.data), void this.pendingCommands.delete(am.nonce);
            this.eventBus.emit("error", new oO(am.data.code, am.data.message))
          }
          if (null == am.nonce) return void console.error("Missing nonce", mm);
          null === (Qm = this.pendingCommands.get(am.nonce)) || void 0 === Qm || Qm.resolve(am), this.pendingCommands.delete(am.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var NO, wO = 1e9,
      IO = !0,
      EO = "[DecimalError] ",
      BO = EO + "Invalid argument: ",
      pO = EO + "Exponent out of range: ",
      lO = Math.floor,
      MO = Math.pow,
      iO = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      WO = 1e7,
      jO = 9007199254740991,
      qO = lO(1286742750677284.5),
      zO = {};

    function LO(mm, xm) {
      var Qm, am, Xm, Om, nm, gm, Ym, cm, Km = mm.constructor,
        ym = Km.precision;
      if (!mm.s || !xm.s) return xm.s || (xm = new Km(mm)), IO ? nn(xm, ym) : xm;
      if (Ym = mm.d, cm = xm.d, nm = mm.e, Xm = xm.e, Ym = Ym.slice(), Om = nm - Xm) {
        for (Om < 0 ? (am = Ym, Om = -Om, gm = cm.length) : (am = cm, Xm = nm, gm = Ym.length), Om > (gm = (nm = Math.ceil(ym / 7)) > gm ? nm + 1 : gm + 1) && (Om = gm, am.length = 1), am.reverse(); Om--;) am.push(0);
        am.reverse()
      }
      for ((gm = Ym.length) - (Om = cm.length) < 0 && (Om = gm, am = cm, cm = Ym, Ym = am), Qm = 0; Om;) Qm = (Ym[--Om] = Ym[Om] + cm[Om] + Qm) / WO | 0, Ym[Om] %= WO;
      for (Qm && (Ym.unshift(Qm), ++Xm), gm = Ym.length; 0 == Ym[--gm];) Ym.pop();
      return xm.d = Ym, xm.e = Xm, IO ? nn(xm, ym) : xm
    }

    function CO(mm, xm, Qm) {
      if (mm !== ~~mm || mm < xm || mm > Qm) throw Error(BO + mm)
    }

    function RO(mm) {
      var xm, Qm, am, Xm = mm.length - 1,
        Om = "",
        nm = mm[0];
      if (Xm > 0) {
        for (Om += nm, xm = 1; xm < Xm; xm++)(Qm = 7 - (am = mm[xm] + "").length) && (Om += an(Qm)), Om += am;
        (Qm = 7 - (am = (nm = mm[xm]) + "").length) && (Om += an(Qm))
      } else if (0 === nm) return "0";
      for (; nm % 10 === 0;) nm /= 10;
      return Om + nm
    }
    zO.absoluteValue = zO.abs = function() {
      var mm = new this.constructor(this);
      return mm.s && (mm.s = 1), mm
    }, zO.comparedTo = zO.cmp = function(mm) {
      var xm, Qm, am, Xm, Om = this;
      if (mm = new Om.constructor(mm), Om.s !== mm.s) return Om.s || -mm.s;
      if (Om.e !== mm.e) return Om.e > mm.e ^ Om.s < 0 ? 1 : -1;
      for (xm = 0, Qm = (am = Om.d.length) < (Xm = mm.d.length) ? am : Xm; xm < Qm; ++xm)
        if (Om.d[xm] !== mm.d[xm]) return Om.d[xm] > mm.d[xm] ^ Om.s < 0 ? 1 : -1;
      return am === Xm ? 0 : am > Xm ^ Om.s < 0 ? 1 : -1
    }, zO.decimalPlaces = zO.dp = function() {
      var mm = this,
        xm = mm.d.length - 1,
        Qm = 7 * (xm - mm.e);
      if (xm = mm.d[xm])
        for (; xm % 10 == 0; xm /= 10) Qm--;
      return Qm < 0 ? 0 : Qm
    }, zO.dividedBy = zO.div = function(mm) {
      return HO(this, new this.constructor(mm))
    }, zO.dividedToIntegerBy = zO.idiv = function(mm) {
      var xm = this.constructor;
      return nn(HO(this, new xm(mm), 0, 1), xm.precision)
    }, zO.equals = zO.eq = function(mm) {
      return !this.cmp(mm)
    }, zO.exponent = function() {
      return xn(this)
    }, zO.greaterThan = zO.gt = function(mm) {
      return this.cmp(mm) > 0
    }, zO.greaterThanOrEqualTo = zO.gte = function(mm) {
      return this.cmp(mm) >= 0
    }, zO.isInteger = zO.isint = function() {
      return this.e > this.d.length - 2
    }, zO.isNegative = zO.isneg = function() {
      return this.s < 0
    }, zO.isPositive = zO.ispos = function() {
      return this.s > 0
    }, zO.isZero = function() {
      return 0 === this.s
    }, zO.lessThan = zO.lt = function(mm) {
      return this.cmp(mm) < 0
    }, zO.lessThanOrEqualTo = zO.lte = function(mm) {
      return this.cmp(mm) < 1
    }, zO.logarithm = zO.log = function(mm) {
      var xm, Qm = this,
        am = Qm.constructor,
        Xm = am.precision,
        Om = Xm + 5;
      if (void 0 === mm) mm = new am(10);
      else if ((mm = new am(mm)).s < 1 || mm.eq(NO)) throw Error(EO + "NaN");
      if (Qm.s < 1) throw Error(EO + (Qm.s ? "NaN" : "-Infinity"));
      return Qm.eq(NO) ? new am(0) : (IO = !1, xm = HO(Xn(Qm, Om), Xn(mm, Om), Om), IO = !0, nn(xm, Xm))
    }, zO.minus = zO.sub = function(mm) {
      var xm = this;
      return mm = new xm.constructor(mm), xm.s == mm.s ? gn(xm, mm) : LO(xm, (mm.s = -mm.s, mm))
    }, zO.modulo = zO.mod = function(mm) {
      var xm, Qm = this,
        am = Qm.constructor,
        Xm = am.precision;
      if (!(mm = new am(mm)).s) throw Error(EO + "NaN");
      return Qm.s ? (IO = !1, xm = HO(Qm, mm, 0, 1).times(mm), IO = !0, Qm.minus(xm)) : nn(new am(Qm), Xm)
    }, zO.naturalExponential = zO.exp = function() {
      return mn(this)
    }, zO.naturalLogarithm = zO.ln = function() {
      return Xn(this)
    }, zO.negated = zO.neg = function() {
      var mm = new this.constructor(this);
      return mm.s = -mm.s || 0, mm
    }, zO.plus = zO.add = function(mm) {
      var xm = this;
      return mm = new xm.constructor(mm), xm.s == mm.s ? LO(xm, mm) : gn(xm, (mm.s = -mm.s, mm))
    }, zO.precision = zO.sd = function(mm) {
      var xm, Qm, am, Xm = this;
      if (void 0 !== mm && mm !== !!mm && 1 !== mm && 0 !== mm) throw Error(BO + mm);
      if (xm = xn(Xm) + 1, Qm = 7 * (am = Xm.d.length - 1) + 1, am = Xm.d[am]) {
        for (; am % 10 == 0; am /= 10) Qm--;
        for (am = Xm.d[0]; am >= 10; am /= 10) Qm++
      }
      return mm && xm > Qm ? xm : Qm
    }, zO.squareRoot = zO.sqrt = function() {
      var mm, xm, Qm, am, Xm, Om, nm, gm = this,
        Ym = gm.constructor;
      if (gm.s < 1) {
        if (!gm.s) return new Ym(0);
        throw Error(EO + "NaN")
      }
      for (mm = xn(gm), IO = !1, 0 == (Xm = Math.sqrt(+gm)) || Xm == 1 / 0 ? (((xm = RO(gm.d)).length + mm) % 2 == 0 && (xm += "0"), Xm = Math.sqrt(xm), mm = lO((mm + 1) / 2) - (mm < 0 || mm % 2), am = new Ym(xm = Xm == 1 / 0 ? "5e" + mm : (xm = Xm.toExponential()).slice(0, xm.indexOf("e") + 1) + mm)) : am = new Ym(Xm.toString()), Xm = nm = (Qm = Ym.precision) + 3;;)
        if (am = (Om = am).plus(HO(gm, Om, nm + 2)).times(.5), RO(Om.d).slice(0, nm) === (xm = RO(am.d)).slice(0, nm)) {
          if (xm = xm.slice(nm - 3, nm + 1), Xm == nm && "4999" == xm) {
            if (nn(Om, Qm + 1, 0), Om.times(Om).eq(gm)) {
              am = Om;
              break
            }
          } else if ("9999" != xm) break;
          nm += 4
        } return IO = !0, nn(am, Qm)
    }, zO.times = zO.mul = function(mm) {
      var xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km = this,
        ym = Km.constructor,
        em = Km.d,
        Fm = (mm = new ym(mm)).d;
      if (!Km.s || !mm.s) return new ym(0);
      for (mm.s *= Km.s, Qm = Km.e + mm.e, (Ym = em.length) < (cm = Fm.length) && (Om = em, em = Fm, Fm = Om, nm = Ym, Ym = cm, cm = nm), Om = [], am = nm = Ym + cm; am--;) Om.push(0);
      for (am = cm; --am >= 0;) {
        for (xm = 0, Xm = Ym + am; Xm > am;) gm = Om[Xm] + Fm[am] * em[Xm - am - 1] + xm, Om[Xm--] = gm % WO | 0, xm = gm / WO | 0;
        Om[Xm] = (Om[Xm] + xm) % WO | 0
      }
      for (; !Om[--nm];) Om.pop();
      return xm ? ++Qm : Om.shift(), mm.d = Om, mm.e = Qm, IO ? nn(mm, ym.precision) : mm
    }, zO.toDecimalPlaces = zO.todp = function(mm, xm) {
      var Qm = this,
        am = Qm.constructor;
      return Qm = new am(Qm), void 0 === mm ? Qm : (CO(mm, 0, wO), void 0 === xm ? xm = am.rounding : CO(xm, 0, 8), nn(Qm, mm + xn(Qm) + 1, xm))
    }, zO.toExponential = function(mm, xm) {
      var Qm, am = this,
        Xm = am.constructor;
      return void 0 === mm ? Qm = Yn(am, !0) : (CO(mm, 0, wO), void 0 === xm ? xm = Xm.rounding : CO(xm, 0, 8), Qm = Yn(am = nn(new Xm(am), mm + 1, xm), !0, mm + 1)), Qm
    }, zO.toFixed = function(mm, xm) {
      var Qm, am, Xm = this,
        Om = Xm.constructor;
      return void 0 === mm ? Yn(Xm) : (CO(mm, 0, wO), void 0 === xm ? xm = Om.rounding : CO(xm, 0, 8), Qm = Yn((am = nn(new Om(Xm), mm + xn(Xm) + 1, xm)).abs(), !1, mm + xn(am) + 1), Xm.isneg() && !Xm.isZero() ? "-" + Qm : Qm)
    }, zO.toInteger = zO.toint = function() {
      var mm = this,
        xm = mm.constructor;
      return nn(new xm(mm), xn(mm) + 1, xm.rounding)
    }, zO.toNumber = function() {
      return +this
    }, zO.toPower = zO.pow = function(mm) {
      var xm, Qm, am, Xm, Om, nm, gm = this,
        Ym = gm.constructor,
        cm = +(mm = new Ym(mm));
      if (!mm.s) return new Ym(NO);
      if (!(gm = new Ym(gm)).s) {
        if (mm.s < 1) throw Error(EO + "Infinity");
        return gm
      }
      if (gm.eq(NO)) return gm;
      if (am = Ym.precision, mm.eq(NO)) return nn(gm, am);
      if (nm = (xm = mm.e) >= (Qm = mm.d.length - 1), Om = gm.s, nm) {
        if ((Qm = cm < 0 ? -cm : cm) <= jO) {
          for (Xm = new Ym(NO), xm = Math.ceil(am / 7 + 4), IO = !1; Qm % 2 && vn((Xm = Xm.times(gm)).d, xm), 0 !== (Qm = lO(Qm / 2));) vn((gm = gm.times(gm)).d, xm);
          return IO = !0, mm.s < 0 ? new Ym(NO).div(Xm) : nn(Xm, am)
        }
      } else if (Om < 0) throw Error(EO + "NaN");
      return Om = Om < 0 && 1 & mm.d[Math.max(xm, Qm)] ? -1 : 1, gm.s = 1, IO = !1, Xm = mm.times(Xn(gm, am + 12)), IO = !0, (Xm = mn(Xm)).s = Om, Xm
    }, zO.toPrecision = function(mm, xm) {
      var Qm, am, Xm = this,
        Om = Xm.constructor;
      return void 0 === mm ? am = Yn(Xm, (Qm = xn(Xm)) <= Om.toExpNeg || Qm >= Om.toExpPos) : (CO(mm, 1, wO), void 0 === xm ? xm = Om.rounding : CO(xm, 0, 8), am = Yn(Xm = nn(new Om(Xm), mm, xm), mm <= (Qm = xn(Xm)) || Qm <= Om.toExpNeg, mm)), am
    }, zO.toSignificantDigits = zO.tosd = function(mm, xm) {
      var Qm = this.constructor;
      return void 0 === mm ? (mm = Qm.precision, xm = Qm.rounding) : (CO(mm, 1, wO), void 0 === xm ? xm = Qm.rounding : CO(xm, 0, 8)), nn(new Qm(this), mm, xm)
    }, zO.toString = zO.valueOf = zO.val = zO.toJSON = zO[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var mm = this,
        xm = xn(mm),
        Qm = mm.constructor;
      return Yn(mm, xm <= Qm.toExpNeg || xm >= Qm.toExpPos)
    };
    var HO = function() {
      function mm(mm, xm) {
        var Qm, am = 0,
          Xm = mm.length;
        for (mm = mm.slice(); Xm--;) Qm = mm[Xm] * xm + am, mm[Xm] = Qm % WO | 0, am = Qm / WO | 0;
        return am && mm.unshift(am), mm
      }

      function xm(mm, xm, Qm, am) {
        var Xm, Om;
        if (Qm != am) Om = Qm > am ? 1 : -1;
        else
          for (Xm = Om = 0; Xm < Qm; Xm++)
            if (mm[Xm] != xm[Xm]) {
              Om = mm[Xm] > xm[Xm] ? 1 : -1;
              break
            } return Om
      }

      function Qm(mm, xm, Qm) {
        for (var am = 0; Qm--;) mm[Qm] -= am, am = mm[Qm] < xm[Qm] ? 1 : 0, mm[Qm] = am * WO + mm[Qm] - xm[Qm];
        for (; !mm[0] && mm.length > 1;) mm.shift()
      }
      return function(am, Xm, Om, nm) {
        var gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm = am.constructor,
          Tm = am.s == Xm.s ? 1 : -1,
          rm = am.d,
          dm = Xm.d;
        if (!am.s) return new Sm(am);
        if (!Xm.s) throw Error(EO + "Division by zero");
        for (Ym = am.e - Xm.e, km = dm.length, Am = rm.length, bm = (Fm = new Sm(Tm)).d = [], cm = 0; dm[cm] == (rm[cm] || 0);) ++cm;
        if (dm[cm] > (rm[cm] || 0) && --Ym, (Pm = null == Om ? Om = Sm.precision : nm ? Om + (xn(am) - xn(Xm)) + 1 : Om) < 0) return new Sm(0);
        if (Pm = Pm / 7 + 2 | 0, cm = 0, 1 == km)
          for (Km = 0, dm = dm[0], Pm++;
            (cm < Am || Km) && Pm--; cm++) tm = Km * WO + (rm[cm] || 0), bm[cm] = tm / dm | 0, Km = tm % dm | 0;
        else {
          for ((Km = WO / (dm[0] + 1) | 0) > 1 && (dm = mm(dm, Km), rm = mm(rm, Km), km = dm.length, Am = rm.length), Jm = km, Dm = (Vm = rm.slice(0, km)).length; Dm < km;) Vm[Dm++] = 0;
          (om = dm.slice()).unshift(0), Zm = dm[0], dm[1] >= WO / 2 && ++Zm;
          do {
            Km = 0, (gm = xm(dm, Vm, km, Dm)) < 0 ? (um = Vm[0], km != Dm && (um = um * WO + (Vm[1] || 0)), (Km = um / Zm | 0) > 1 ? (Km >= WO && (Km = WO - 1), 1 == (gm = xm(ym = mm(dm, Km), Vm, em = ym.length, Dm = Vm.length)) && (Km--, Qm(ym, km < em ? om : dm, em))) : (0 == Km && (gm = Km = 1), ym = dm.slice()), (em = ym.length) < Dm && ym.unshift(0), Qm(Vm, ym, Dm), -1 == gm && (gm = xm(dm, Vm, km, Dm = Vm.length)) < 1 && (Km++, Qm(Vm, km < Dm ? om : dm, Dm)), Dm = Vm.length) : 0 === gm && (Km++, Vm = [0]), bm[cm++] = Km, gm && Vm[0] ? Vm[Dm++] = rm[Jm] || 0 : (Vm = [rm[Jm]], Dm = 1)
          } while ((Jm++ < Am || void 0 !== Vm[0]) && Pm--)
        }
        return bm[0] || bm.shift(), Fm.e = Ym, nn(Fm, nm ? Om + xn(Fm) + 1 : Om)
      }
    }();

    function mn(mm, xm) {
      var Qm, am, Xm, Om, nm, gm = 0,
        Ym = 0,
        cm = mm.constructor,
        Km = cm.precision;
      if (xn(mm) > 16) throw Error(pO + xn(mm));
      if (!mm.s) return new cm(NO);
      for (null == xm ? (IO = !1, nm = Km) : nm = xm, Om = new cm(.03125); mm.abs().gte(.1);) mm = mm.times(Om), Ym += 5;
      for (nm += Math.log(MO(2, Ym)) / Math.LN10 * 2 + 5 | 0, Qm = am = Xm = new cm(NO), cm.precision = nm;;) {
        if (am = nn(am.times(mm), nm), Qm = Qm.times(++gm), RO((Om = Xm.plus(HO(am, Qm, nm))).d).slice(0, nm) === RO(Xm.d).slice(0, nm)) {
          for (; Ym--;) Xm = nn(Xm.times(Xm), nm);
          return cm.precision = Km, null == xm ? (IO = !0, nn(Xm, Km)) : Xm
        }
        Xm = Om
      }
    }

    function xn(mm) {
      for (var xm = 7 * mm.e, Qm = mm.d[0]; Qm >= 10; Qm /= 10) xm++;
      return xm
    }

    function Qn(mm, xm, Qm) {
      if (xm > mm.LN10.sd()) throw IO = !0, Qm && (mm.precision = Qm), Error(EO + "LN10 precision limit exceeded");
      return nn(new mm(mm.LN10), xm)
    }

    function an(mm) {
      for (var xm = ""; mm--;) xm += "0";
      return xm
    }

    function Xn(mm, xm) {
      var Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym = 1,
        em = mm,
        Fm = em.d,
        bm = em.constructor,
        Vm = bm.precision;
      if (em.s < 1) throw Error(EO + (em.s ? "NaN" : "-Infinity"));
      if (em.eq(NO)) return new bm(0);
      if (null == xm ? (IO = !1, cm = Vm) : cm = xm, em.eq(10)) return null == xm && (IO = !0), Qn(bm, cm);
      if (cm += 10, bm.precision = cm, am = (Qm = RO(Fm)).charAt(0), Om = xn(em), !(Math.abs(Om) < 15e14)) return Ym = Qn(bm, cm + 2, Vm).times(Om + ""), em = Xn(new bm(am + "." + Qm.slice(1)), cm - 10).plus(Ym), bm.precision = Vm, null == xm ? (IO = !0, nn(em, Vm)) : em;
      for (; am < 7 && 1 != am || 1 == am && Qm.charAt(1) > 3;) am = (Qm = RO((em = em.times(mm)).d)).charAt(0), ym++;
      for (Om = xn(em), am > 1 ? (em = new bm("0." + Qm), Om++) : em = new bm(am + "." + Qm.slice(1)), gm = nm = em = HO(em.minus(NO), em.plus(NO), cm), Km = nn(em.times(em), cm), Xm = 3;;) {
        if (nm = nn(nm.times(Km), cm), RO((Ym = gm.plus(HO(nm, new bm(Xm), cm))).d).slice(0, cm) === RO(gm.d).slice(0, cm)) return gm = gm.times(2), 0 !== Om && (gm = gm.plus(Qn(bm, cm + 2, Vm).times(Om + ""))), gm = HO(gm, new bm(ym), cm), bm.precision = Vm, null == xm ? (IO = !0, nn(gm, Vm)) : gm;
        gm = Ym, Xm += 2
      }
    }

    function On(mm, xm) {
      var Qm, am, Xm;
      for ((Qm = xm.indexOf(".")) > -1 && (xm = xm.replace(".", "")), (am = xm.search(/e/i)) > 0 ? (Qm < 0 && (Qm = am), Qm += +xm.slice(am + 1), xm = xm.substring(0, am)) : Qm < 0 && (Qm = xm.length), am = 0; 48 === xm.charCodeAt(am);) ++am;
      for (Xm = xm.length; 48 === xm.charCodeAt(Xm - 1);) --Xm;
      if (xm = xm.slice(am, Xm)) {
        if (Xm -= am, Qm = Qm - am - 1, mm.e = lO(Qm / 7), mm.d = [], am = (Qm + 1) % 7, Qm < 0 && (am += 7), am < Xm) {
          for (am && mm.d.push(+xm.slice(0, am)), Xm -= 7; am < Xm;) mm.d.push(+xm.slice(am, am += 7));
          am = 7 - (xm = xm.slice(am)).length
        } else am -= Xm;
        for (; am--;) xm += "0";
        if (mm.d.push(+xm), IO && (mm.e > qO || mm.e < -qO)) throw Error(pO + Qm)
      } else mm.s = 0, mm.e = 0, mm.d = [0];
      return mm
    }

    function nn(mm, xm, Qm) {
      var am, Xm, Om, nm, gm, Ym, cm, Km, ym = mm.d;
      for (nm = 1, Om = ym[0]; Om >= 10; Om /= 10) nm++;
      if ((am = xm - nm) < 0) am += 7, Xm = xm, cm = ym[Km = 0];
      else {
        if ((Km = Math.ceil((am + 1) / 7)) >= (Om = ym.length)) return mm;
        for (cm = Om = ym[Km], nm = 1; Om >= 10; Om /= 10) nm++;
        Xm = (am %= 7) - 7 + nm
      }
      if (void 0 !== Qm && (gm = cm / (Om = MO(10, nm - Xm - 1)) % 10 | 0, Ym = xm < 0 || void 0 !== ym[Km + 1] || cm % Om, Ym = Qm < 4 ? (gm || Ym) && (0 == Qm || Qm == (mm.s < 0 ? 3 : 2)) : gm > 5 || 5 == gm && (4 == Qm || Ym || 6 == Qm && (am > 0 ? Xm > 0 ? cm / MO(10, nm - Xm) : 0 : ym[Km - 1]) % 10 & 1 || Qm == (mm.s < 0 ? 8 : 7))), xm < 1 || !ym[0]) return Ym ? (Om = xn(mm), ym.length = 1, xm = xm - Om - 1, ym[0] = MO(10, (7 - xm % 7) % 7), mm.e = lO(-xm / 7) || 0) : (ym.length = 1, ym[0] = mm.e = mm.s = 0), mm;
      if (0 == am ? (ym.length = Km, Om = 1, Km--) : (ym.length = Km + 1, Om = MO(10, 7 - am), ym[Km] = Xm > 0 ? (cm / MO(10, nm - Xm) % MO(10, Xm) | 0) * Om : 0), Ym)
        for (;;) {
          if (0 == Km) {
            (ym[0] += Om) == WO && (ym[0] = 1, ++mm.e);
            break
          }
          if (ym[Km] += Om, ym[Km] != WO) break;
          ym[Km--] = 0, Om = 1
        }
      for (am = ym.length; 0 === ym[--am];) ym.pop();
      if (IO && (mm.e > qO || mm.e < -qO)) throw Error(pO + xn(mm));
      return mm
    }

    function gn(mm, xm) {
      var Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em = mm.constructor,
        Fm = em.precision;
      if (!mm.s || !xm.s) return xm.s ? xm.s = -xm.s : xm = new em(mm), IO ? nn(xm, Fm) : xm;
      if (Ym = mm.d, ym = xm.d, am = xm.e, cm = mm.e, Ym = Ym.slice(), nm = cm - am) {
        for ((Km = nm < 0) ? (Qm = Ym, nm = -nm, gm = ym.length) : (Qm = ym, am = cm, gm = Ym.length), nm > (Xm = Math.max(Math.ceil(Fm / 7), gm) + 2) && (nm = Xm, Qm.length = 1), Qm.reverse(), Xm = nm; Xm--;) Qm.push(0);
        Qm.reverse()
      } else {
        for ((Km = (Xm = Ym.length) < (gm = ym.length)) && (gm = Xm), Xm = 0; Xm < gm; Xm++)
          if (Ym[Xm] != ym[Xm]) {
            Km = Ym[Xm] < ym[Xm];
            break
          } nm = 0
      }
      for (Km && (Qm = Ym, Ym = ym, ym = Qm, xm.s = -xm.s), gm = Ym.length, Xm = ym.length - gm; Xm > 0; --Xm) Ym[gm++] = 0;
      for (Xm = ym.length; Xm > nm;) {
        if (Ym[--Xm] < ym[Xm]) {
          for (Om = Xm; Om && 0 === Ym[--Om];) Ym[Om] = WO - 1;
          --Ym[Om], Ym[Xm] += WO
        }
        Ym[Xm] -= ym[Xm]
      }
      for (; 0 === Ym[--gm];) Ym.pop();
      for (; 0 === Ym[0]; Ym.shift()) --am;
      return Ym[0] ? (xm.d = Ym, xm.e = am, IO ? nn(xm, Fm) : xm) : new em(0)
    }

    function Yn(mm, xm, Qm) {
      var am, Xm = xn(mm),
        Om = RO(mm.d),
        nm = Om.length;
      return xm ? (Qm && (am = Qm - nm) > 0 ? Om = Om.charAt(0) + "." + Om.slice(1) + an(am) : nm > 1 && (Om = Om.charAt(0) + "." + Om.slice(1)), Om = Om + (Xm < 0 ? "e" : "e+") + Xm) : Xm < 0 ? (Om = "0." + an(-Xm - 1) + Om, Qm && (am = Qm - nm) > 0 && (Om += an(am))) : Xm >= nm ? (Om += an(Xm + 1 - nm), Qm && (am = Qm - Xm - 1) > 0 && (Om = Om + "." + an(am))) : ((am = Xm + 1) < nm && (Om = Om.slice(0, am) + "." + Om.slice(am)), Qm && (am = Qm - nm) > 0 && (Xm + 1 === nm && (Om += "."), Om += an(am))), mm.s < 0 ? "-" + Om : Om
    }

    function vn(mm, xm) {
      if (mm.length > xm) return mm.length = xm, !0
    }

    function cn(mm) {
      if (!mm || "object" !== typeof mm) throw Error(EO + "Object expected");
      var xm, Qm, am, Xm = ["precision", 1, wO, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (xm = 0; xm < Xm.length; xm += 3)
        if (void 0 !== (am = mm[Qm = Xm[xm]])) {
          if (!(lO(am) === am && am >= Xm[xm + 1] && am <= Xm[xm + 2])) throw Error(BO + Qm + ": " + am);
          this[Qm] = am
        } if (void 0 !== (am = mm[Qm = "LN10"])) {
        if (am != Math.LN10) throw Error(BO + Qm + ": " + am);
        this[Qm] = new this(am)
      }
      return this
    }
    var Kn = function mm(xm) {
      var Qm, am, Xm;

      function Om(mm) {
        var xm = this;
        if (!(xm instanceof Om)) return new Om(mm);
        if (xm.constructor = Om, mm instanceof Om) return xm.s = mm.s, xm.e = mm.e, void(xm.d = (mm = mm.d) ? mm.slice() : mm);
        if ("number" === typeof mm) {
          if (0 * mm !== 0) throw Error(BO + mm);
          if (mm > 0) xm.s = 1;
          else {
            if (!(mm < 0)) return xm.s = 0, xm.e = 0, void(xm.d = [0]);
            mm = -mm, xm.s = -1
          }
          return mm === ~~mm && mm < 1e7 ? (xm.e = 0, void(xm.d = [mm])) : On(xm, mm.toString())
        }
        if ("string" !== typeof mm) throw Error(BO + mm);
        if (45 === mm.charCodeAt(0) ? (mm = mm.slice(1), xm.s = -1) : xm.s = 1, !iO.test(mm)) throw Error(BO + mm);
        On(xm, mm)
      }
      if (Om.prototype = zO, Om.ROUND_UP = 0, Om.ROUND_DOWN = 1, Om.ROUND_CEIL = 2, Om.ROUND_FLOOR = 3, Om.ROUND_HALF_UP = 4, Om.ROUND_HALF_DOWN = 5, Om.ROUND_HALF_EVEN = 6, Om.ROUND_HALF_CEIL = 7, Om.ROUND_HALF_FLOOR = 8, Om.clone = mm, Om.config = Om.set = cn, void 0 === xm && (xm = {}), xm)
        for (Xm = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Qm = 0; Qm < Xm.length;) xm.hasOwnProperty(am = Xm[Qm++]) || (xm[am] = this[am]);
      return Om.config(xm), Om
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    NO = new Kn(1);
    var yn, en = Kn;
    ! function(mm) {
      mm.AED = "aed", mm.AFN = "afn", mm.ALL = "all", mm.AMD = "amd", mm.ANG = "ang", mm.AOA = "aoa", mm.ARS = "ars", mm.AUD = "aud", mm.AWG = "awg", mm.AZN = "azn", mm.BAM = "bam", mm.BBD = "bbd", mm.BDT = "bdt", mm.BGN = "bgn", mm.BHD = "bhd", mm.BIF = "bif", mm.BMD = "bmd", mm.BND = "bnd", mm.BOB = "bob", mm.BOV = "bov", mm.BRL = "brl", mm.BSD = "bsd", mm.BTN = "btn", mm.BWP = "bwp", mm.BYN = "byn", mm.BYR = "byr", mm.BZD = "bzd", mm.CAD = "cad", mm.CDF = "cdf", mm.CHE = "che", mm.CHF = "chf", mm.CHW = "chw", mm.CLF = "clf", mm.CLP = "clp", mm.CNY = "cny", mm.COP = "cop", mm.COU = "cou", mm.CRC = "crc", mm.CUC = "cuc", mm.CUP = "cup", mm.CVE = "cve", mm.CZK = "czk", mm.DJF = "djf", mm.DKK = "dkk", mm.DOP = "dop", mm.DZD = "dzd", mm.EGP = "egp", mm.ERN = "ern", mm.ETB = "etb", mm.EUR = "eur", mm.FJD = "fjd", mm.FKP = "fkp", mm.GBP = "gbp", mm.GEL = "gel", mm.GHS = "ghs", mm.GIP = "gip", mm.GMD = "gmd", mm.GNF = "gnf", mm.GTQ = "gtq", mm.GYD = "gyd", mm.HKD = "hkd", mm.HNL = "hnl", mm.HRK = "hrk", mm.HTG = "htg", mm.HUF = "huf", mm.IDR = "idr", mm.ILS = "ils", mm.INR = "inr", mm.IQD = "iqd", mm.IRR = "irr", mm.ISK = "isk", mm.JMD = "jmd", mm.JOD = "jod", mm.JPY = "jpy", mm.KES = "kes", mm.KGS = "kgs", mm.KHR = "khr", mm.KMF = "kmf", mm.KPW = "kpw", mm.KRW = "krw", mm.KWD = "kwd", mm.KYD = "kyd", mm.KZT = "kzt", mm.LAK = "lak", mm.LBP = "lbp", mm.LKR = "lkr", mm.LRD = "lrd", mm.LSL = "lsl", mm.LTL = "ltl", mm.LVL = "lvl", mm.LYD = "lyd", mm.MAD = "mad", mm.MDL = "mdl", mm.MGA = "mga", mm.MKD = "mkd", mm.MMK = "mmk", mm.MNT = "mnt", mm.MOP = "mop", mm.MRO = "mro", mm.MUR = "mur", mm.MVR = "mvr", mm.MWK = "mwk", mm.MXN = "mxn", mm.MXV = "mxv", mm.MYR = "myr", mm.MZN = "mzn", mm.NAD = "nad", mm.NGN = "ngn", mm.NIO = "nio", mm.NOK = "nok", mm.NPR = "npr", mm.NZD = "nzd", mm.OMR = "omr", mm.PAB = "pab", mm.PEN = "pen", mm.PGK = "pgk", mm.PHP = "php", mm.PKR = "pkr", mm.PLN = "pln", mm.PYG = "pyg", mm.QAR = "qar", mm.RON = "ron", mm.RSD = "rsd", mm.RUB = "rub", mm.RWF = "rwf", mm.SAR = "sar", mm.SBD = "sbd", mm.SCR = "scr", mm.SDG = "sdg", mm.SEK = "sek", mm.SGD = "sgd", mm.SHP = "shp", mm.SLL = "sll", mm.SOS = "sos", mm.SRD = "srd", mm.SSP = "ssp", mm.STD = "std", mm.SVC = "svc", mm.SYP = "syp", mm.SZL = "szl", mm.THB = "thb", mm.TJS = "tjs", mm.TMT = "tmt", mm.TND = "tnd", mm.TOP = "top", mm.TRY = "try", mm.TTD = "ttd", mm.TWD = "twd", mm.TZS = "tzs", mm.UAH = "uah", mm.UGX = "ugx", mm.USD = "usd", mm.USN = "usn", mm.USS = "uss", mm.UYI = "uyi", mm.UYU = "uyu", mm.UZS = "uzs", mm.VEF = "vef", mm.VND = "vnd", mm.VUV = "vuv", mm.WST = "wst", mm.XAF = "xaf", mm.XAG = "xag", mm.XAU = "xau", mm.XBA = "xba", mm.XBB = "xbb", mm.XBC = "xbc", mm.XBD = "xbd", mm.XCD = "xcd", mm.XDR = "xdr", mm.XFU = "xfu", mm.XOF = "xof", mm.XPD = "xpd", mm.XPF = "xpf", mm.XPT = "xpt", mm.XSU = "xsu", mm.XTS = "xts", mm.XUA = "xua", mm.YER = "yer", mm.ZAR = "zar", mm.ZMW = "zmw", mm.ZWL = "zwl"
    }(yn || (yn = {}));
    const Fn = {
      [yn.AED]: 2,
      [yn.AFN]: 2,
      [yn.ALL]: 2,
      [yn.AMD]: 2,
      [yn.ANG]: 2,
      [yn.AOA]: 2,
      [yn.ARS]: 2,
      [yn.AUD]: 2,
      [yn.AWG]: 2,
      [yn.AZN]: 2,
      [yn.BAM]: 2,
      [yn.BBD]: 2,
      [yn.BDT]: 2,
      [yn.BGN]: 2,
      [yn.BHD]: 3,
      [yn.BIF]: 0,
      [yn.BMD]: 2,
      [yn.BND]: 2,
      [yn.BOB]: 2,
      [yn.BOV]: 2,
      [yn.BRL]: 2,
      [yn.BSD]: 2,
      [yn.BTN]: 2,
      [yn.BWP]: 2,
      [yn.BYR]: 0,
      [yn.BYN]: 2,
      [yn.BZD]: 2,
      [yn.CAD]: 2,
      [yn.CDF]: 2,
      [yn.CHE]: 2,
      [yn.CHF]: 2,
      [yn.CHW]: 2,
      [yn.CLF]: 0,
      [yn.CLP]: 0,
      [yn.CNY]: 2,
      [yn.COP]: 2,
      [yn.COU]: 2,
      [yn.CRC]: 2,
      [yn.CUC]: 2,
      [yn.CUP]: 2,
      [yn.CVE]: 2,
      [yn.CZK]: 2,
      [yn.DJF]: 0,
      [yn.DKK]: 2,
      [yn.DOP]: 2,
      [yn.DZD]: 2,
      [yn.EGP]: 2,
      [yn.ERN]: 2,
      [yn.ETB]: 2,
      [yn.EUR]: 2,
      [yn.FJD]: 2,
      [yn.FKP]: 2,
      [yn.GBP]: 2,
      [yn.GEL]: 2,
      [yn.GHS]: 2,
      [yn.GIP]: 2,
      [yn.GMD]: 2,
      [yn.GNF]: 0,
      [yn.GTQ]: 2,
      [yn.GYD]: 2,
      [yn.HKD]: 2,
      [yn.HNL]: 2,
      [yn.HRK]: 2,
      [yn.HTG]: 2,
      [yn.HUF]: 2,
      [yn.IDR]: 2,
      [yn.ILS]: 2,
      [yn.INR]: 2,
      [yn.IQD]: 3,
      [yn.IRR]: 2,
      [yn.ISK]: 0,
      [yn.JMD]: 2,
      [yn.JOD]: 3,
      [yn.JPY]: 0,
      [yn.KES]: 2,
      [yn.KGS]: 2,
      [yn.KHR]: 2,
      [yn.KMF]: 0,
      [yn.KPW]: 2,
      [yn.KRW]: 0,
      [yn.KWD]: 3,
      [yn.KYD]: 2,
      [yn.KZT]: 2,
      [yn.LAK]: 2,
      [yn.LBP]: 2,
      [yn.LKR]: 2,
      [yn.LRD]: 2,
      [yn.LSL]: 2,
      [yn.LTL]: 2,
      [yn.LVL]: 2,
      [yn.LYD]: 3,
      [yn.MAD]: 2,
      [yn.MDL]: 2,
      [yn.MGA]: 2,
      [yn.MKD]: 2,
      [yn.MMK]: 2,
      [yn.MNT]: 2,
      [yn.MOP]: 2,
      [yn.MRO]: 2,
      [yn.MUR]: 2,
      [yn.MVR]: 2,
      [yn.MWK]: 2,
      [yn.MXN]: 2,
      [yn.MXV]: 2,
      [yn.MYR]: 2,
      [yn.MZN]: 2,
      [yn.NAD]: 2,
      [yn.NGN]: 2,
      [yn.NIO]: 2,
      [yn.NOK]: 2,
      [yn.NPR]: 2,
      [yn.NZD]: 2,
      [yn.OMR]: 3,
      [yn.PAB]: 2,
      [yn.PEN]: 2,
      [yn.PGK]: 2,
      [yn.PHP]: 2,
      [yn.PKR]: 2,
      [yn.PLN]: 2,
      [yn.PYG]: 0,
      [yn.QAR]: 2,
      [yn.RON]: 2,
      [yn.RSD]: 2,
      [yn.RUB]: 2,
      [yn.RWF]: 0,
      [yn.SAR]: 2,
      [yn.SBD]: 2,
      [yn.SCR]: 2,
      [yn.SDG]: 2,
      [yn.SEK]: 2,
      [yn.SGD]: 2,
      [yn.SHP]: 2,
      [yn.SLL]: 2,
      [yn.SOS]: 2,
      [yn.SRD]: 2,
      [yn.SSP]: 2,
      [yn.STD]: 2,
      [yn.SVC]: 2,
      [yn.SYP]: 2,
      [yn.SZL]: 2,
      [yn.THB]: 2,
      [yn.TJS]: 2,
      [yn.TMT]: 2,
      [yn.TND]: 3,
      [yn.TOP]: 2,
      [yn.TRY]: 2,
      [yn.TTD]: 2,
      [yn.TWD]: 2,
      [yn.TZS]: 2,
      [yn.UAH]: 2,
      [yn.UGX]: 0,
      [yn.USD]: 2,
      [yn.USN]: 2,
      [yn.USS]: 2,
      [yn.UYI]: 0,
      [yn.UYU]: 2,
      [yn.UZS]: 2,
      [yn.VEF]: 2,
      [yn.VND]: 0,
      [yn.VUV]: 0,
      [yn.WST]: 2,
      [yn.XAF]: 0,
      [yn.XAG]: 0,
      [yn.XAU]: 0,
      [yn.XBA]: 0,
      [yn.XBB]: 0,
      [yn.XBC]: 0,
      [yn.XBD]: 0,
      [yn.XCD]: 2,
      [yn.XDR]: 0,
      [yn.XFU]: 0,
      [yn.XOF]: 0,
      [yn.XPD]: 0,
      [yn.XPF]: 0,
      [yn.XPT]: 0,
      [yn.XSU]: 0,
      [yn.XTS]: 0,
      [yn.XUA]: 0,
      [yn.YER]: 2,
      [yn.ZAR]: 2,
      [yn.ZMW]: 2,
      [yn.ZWL]: 2
    };
    var bn, Vn = {
        formatPrice: function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Qm,
            currency: am
          } = mm;
          return Intl.NumberFormat(xm, {
            style: "currency",
            currency: am
          }).format(function(mm, xm) {
            const Qm = Fn[xm];
            if (null == Qm) return console.warn(`Unexpected currency ${xm}`), mm;
            return new en(mm).dividedBy(10 ** Qm).toNumber()
          }(Qm, am))
        }
      },
      Dn = {
        exports: {}
      };
    bn || (bn = 1, function(mm, xm) {
      var Qm = "__lodash_hash_undefined__",
        am = 9007199254740991,
        Om = "[object Arguments]",
        nm = "[object Array]",
        gm = "[object Boolean]",
        Ym = "[object Date]",
        cm = "[object Error]",
        Km = "[object Function]",
        ym = "[object Map]",
        em = "[object Number]",
        Fm = "[object Object]",
        bm = "[object Promise]",
        Vm = "[object RegExp]",
        Dm = "[object Set]",
        um = "[object String]",
        Pm = "[object Symbol]",
        tm = "[object WeakMap]",
        Jm = "[object ArrayBuffer]",
        Am = "[object DataView]",
        Zm = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        km = /^\w*$/,
        om = /^\./,
        Sm = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Tm = /\\(\\)?/g,
        rm = /^\[object .+?Constructor\]$/,
        dm = /^(?:0|[1-9]\d*)$/,
        sm = {};
      sm["[object Float32Array]"] = sm["[object Float64Array]"] = sm["[object Int8Array]"] = sm["[object Int16Array]"] = sm["[object Int32Array]"] = sm["[object Uint8Array]"] = sm["[object Uint8ClampedArray]"] = sm["[object Uint16Array]"] = sm["[object Uint32Array]"] = !0, sm[Om] = sm[nm] = sm[Jm] = sm[gm] = sm[Am] = sm[Ym] = sm[cm] = sm[Km] = sm[ym] = sm[em] = sm[Fm] = sm[Vm] = sm[Dm] = sm[um] = sm[tm] = !1;
      var Gm = "object" == typeof Xm && Xm && Xm.Object === Object && Xm,
        fm = "object" == typeof self && self && self.Object === Object && self,
        hm = Gm || fm || Function("return this")(),
        Um = xm && !xm.nodeType && xm,
        Nm = Um && mm && !mm.nodeType && mm,
        wm = Nm && Nm.exports === Um && Gm.process,
        Im = function() {
          try {
            return wm && wm.binding("util")
          } catch (mm) {}
        }(),
        Em = Im && Im.isTypedArray;

      function Bm(mm, xm) {
        for (var Qm = -1, am = mm ? mm.length : 0; ++Qm < am && !1 !== xm(mm[Qm], Qm, mm););
        return mm
      }

      function pm(mm, xm) {
        for (var Qm = -1, am = mm ? mm.length : 0; ++Qm < am;)
          if (xm(mm[Qm], Qm, mm)) return !0;
        return !1
      }

      function lm(mm) {
        var xm = !1;
        if (null != mm && "function" != typeof mm.toString) try {
          xm = !!(mm + "")
        } catch (Qm) {}
        return xm
      }

      function Mm(mm) {
        var xm = -1,
          Qm = Array(mm.size);
        return mm.forEach((function(mm, am) {
          Qm[++xm] = [am, mm]
        })), Qm
      }

      function im(mm, xm) {
        return function(Qm) {
          return mm(xm(Qm))
        }
      }

      function Wm(mm) {
        var xm = -1,
          Qm = Array(mm.size);
        return mm.forEach((function(mm) {
          Qm[++xm] = mm
        })), Qm
      }
      var jm = Array.prototype,
        qm = Function.prototype,
        zm = Object.prototype,
        Lm = hm["__core-js_shared__"],
        Cm = function() {
          var mm = /[^.]+$/.exec(Lm && Lm.keys && Lm.keys.IE_PROTO || "");
          return mm ? "Symbol(src)_1." + mm : ""
        }(),
        Rm = qm.toString,
        Hm = zm.hasOwnProperty,
        mx = zm.toString,
        xx = RegExp("^" + Rm.call(Hm).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        Qx = hm.Symbol,
        ax = hm.Uint8Array,
        Xx = im(Object.getPrototypeOf, Object),
        Ox = Object.create,
        nx = zm.propertyIsEnumerable,
        gx = jm.splice,
        Yx = im(Object.keys, Object),
        vx = lx(hm, "DataView"),
        cx = lx(hm, "Map"),
        Kx = lx(hm, "Promise"),
        yx = lx(hm, "Set"),
        ex = lx(hm, "WeakMap"),
        Fx = lx(Object, "create"),
        bx = Cx(vx),
        Vx = Cx(cx),
        Dx = Cx(Kx),
        ux = Cx(yx),
        Px = Cx(ex),
        tx = Qx ? Qx.prototype : void 0,
        Jx = tx ? tx.valueOf : void 0,
        Ax = tx ? tx.toString : void 0;

      function Zx(mm) {
        var xm = -1,
          Qm = mm ? mm.length : 0;
        for (this.clear(); ++xm < Qm;) {
          var am = mm[xm];
          this.set(am[0], am[1])
        }
      }

      function kx(mm) {
        var xm = -1,
          Qm = mm ? mm.length : 0;
        for (this.clear(); ++xm < Qm;) {
          var am = mm[xm];
          this.set(am[0], am[1])
        }
      }

      function ox(mm) {
        var xm = -1,
          Qm = mm ? mm.length : 0;
        for (this.clear(); ++xm < Qm;) {
          var am = mm[xm];
          this.set(am[0], am[1])
        }
      }

      function Sx(mm) {
        var xm = -1,
          Qm = mm ? mm.length : 0;
        for (this.__data__ = new ox; ++xm < Qm;) this.add(mm[xm])
      }

      function Tx(mm) {
        this.__data__ = new kx(mm)
      }

      function rx(mm, xm) {
        var Qm = xQ(mm) || mQ(mm) ? function(mm, xm) {
            for (var Qm = -1, am = Array(mm); ++Qm < mm;) am[Qm] = xm(Qm);
            return am
          }(mm.length, String) : [],
          am = Qm.length,
          Xm = !!am;
        for (var Om in mm) !Hm.call(mm, Om) || Xm && ("length" == Om || ix(Om, am)) || Qm.push(Om);
        return Qm
      }

      function dx(mm, xm) {
        for (var Qm = mm.length; Qm--;)
          if (Hx(mm[Qm][0], xm)) return Qm;
        return -1
      }
      Zx.prototype.clear = function() {
        this.__data__ = Fx ? Fx(null) : {}
      }, Zx.prototype.delete = function(mm) {
        return this.has(mm) && delete this.__data__[mm]
      }, Zx.prototype.get = function(mm) {
        var xm = this.__data__;
        if (Fx) {
          var am = xm[mm];
          return am === Qm ? void 0 : am
        }
        return Hm.call(xm, mm) ? xm[mm] : void 0
      }, Zx.prototype.has = function(mm) {
        var xm = this.__data__;
        return Fx ? void 0 !== xm[mm] : Hm.call(xm, mm)
      }, Zx.prototype.set = function(mm, xm) {
        return this.__data__[mm] = Fx && void 0 === xm ? Qm : xm, this
      }, kx.prototype.clear = function() {
        this.__data__ = []
      }, kx.prototype.delete = function(mm) {
        var xm = this.__data__,
          Qm = dx(xm, mm);
        return !(Qm < 0) && (Qm == xm.length - 1 ? xm.pop() : gx.call(xm, Qm, 1), !0)
      }, kx.prototype.get = function(mm) {
        var xm = this.__data__,
          Qm = dx(xm, mm);
        return Qm < 0 ? void 0 : xm[Qm][1]
      }, kx.prototype.has = function(mm) {
        return dx(this.__data__, mm) > -1
      }, kx.prototype.set = function(mm, xm) {
        var Qm = this.__data__,
          am = dx(Qm, mm);
        return am < 0 ? Qm.push([mm, xm]) : Qm[am][1] = xm, this
      }, ox.prototype.clear = function() {
        this.__data__ = {
          hash: new Zx,
          map: new(cx || kx),
          string: new Zx
        }
      }, ox.prototype.delete = function(mm) {
        return px(this, mm).delete(mm)
      }, ox.prototype.get = function(mm) {
        return px(this, mm).get(mm)
      }, ox.prototype.has = function(mm) {
        return px(this, mm).has(mm)
      }, ox.prototype.set = function(mm, xm) {
        return px(this, mm).set(mm, xm), this
      }, Sx.prototype.add = Sx.prototype.push = function(mm) {
        return this.__data__.set(mm, Qm), this
      }, Sx.prototype.has = function(mm) {
        return this.__data__.has(mm)
      }, Tx.prototype.clear = function() {
        this.__data__ = new kx
      }, Tx.prototype.delete = function(mm) {
        return this.__data__.delete(mm)
      }, Tx.prototype.get = function(mm) {
        return this.__data__.get(mm)
      }, Tx.prototype.has = function(mm) {
        return this.__data__.has(mm)
      }, Tx.prototype.set = function(mm, xm) {
        var Qm = this.__data__;
        if (Qm instanceof kx) {
          var am = Qm.__data__;
          if (!cx || am.length < 199) return am.push([mm, xm]), this;
          Qm = this.__data__ = new ox(am)
        }
        return Qm.set(mm, xm), this
      };
      var sx = function(mm, xm, Qm) {
        for (var am = -1, Xm = Object(mm), Om = Qm(mm), nm = Om.length; nm--;) {
          var gm = Om[++am];
          if (!1 === xm(Xm[gm], gm, Xm)) break
        }
        return mm
      };

      function Gx(mm, xm) {
        return mm && sx(mm, xm, cQ)
      }

      function fx(mm, xm) {
        for (var Qm = 0, am = (xm = Wx(xm, mm) ? [xm] : Ex(xm)).length; null != mm && Qm < am;) mm = mm[Lx(xm[Qm++])];
        return Qm && Qm == am ? mm : void 0
      }

      function hx(mm, xm) {
        return null != mm && xm in Object(mm)
      }

      function Ux(mm, xm, Qm, am, Xm) {
        return mm === xm || (null == mm || null == xm || !OQ(mm) && !nQ(xm) ? mm !== mm && xm !== xm : function(mm, xm, Qm, am, Xm, Km) {
          var bm = xQ(mm),
            tm = xQ(xm),
            Zm = nm,
            km = nm;
          bm || (Zm = (Zm = Mx(mm)) == Om ? Fm : Zm), tm || (km = (km = Mx(xm)) == Om ? Fm : km);
          var om = Zm == Fm && !lm(mm),
            Sm = km == Fm && !lm(xm),
            Tm = Zm == km;
          if (Tm && !om) return Km || (Km = new Tx), bm || vQ(mm) ? Bx(mm, xm, Qm, am, Xm, Km) : function(mm, xm, Qm, am, Xm, Om, nm) {
            switch (Qm) {
              case Am:
                if (mm.byteLength != xm.byteLength || mm.byteOffset != xm.byteOffset) return !1;
                mm = mm.buffer, xm = xm.buffer;
              case Jm:
                return !(mm.byteLength != xm.byteLength || !am(new ax(mm), new ax(xm)));
              case gm:
              case Ym:
              case em:
                return Hx(+mm, +xm);
              case cm:
                return mm.name == xm.name && mm.message == xm.message;
              case Vm:
              case um:
                return mm == xm + "";
              case ym:
                var Km = Mm;
              case Dm:
                var Fm = 2 & Om;
                if (Km || (Km = Wm), mm.size != xm.size && !Fm) return !1;
                var bm = nm.get(mm);
                if (bm) return bm == xm;
                Om |= 1, nm.set(mm, xm);
                var tm = Bx(Km(mm), Km(xm), am, Xm, Om, nm);
                return nm.delete(mm), tm;
              case Pm:
                if (Jx) return Jx.call(mm) == Jx.call(xm)
            }
            return !1
          }(mm, xm, Zm, Qm, am, Xm, Km);
          if (!(2 & Xm)) {
            var rm = om && Hm.call(mm, "__wrapped__"),
              dm = Sm && Hm.call(xm, "__wrapped__");
            if (rm || dm) {
              var sm = rm ? mm.value() : mm,
                Gm = dm ? xm.value() : xm;
              return Km || (Km = new Tx), Qm(sm, Gm, am, Xm, Km)
            }
          }
          return !!Tm && (Km || (Km = new Tx), function(mm, xm, Qm, am, Xm, Om) {
            var nm = 2 & Xm,
              gm = cQ(mm),
              Ym = gm.length,
              cm = cQ(xm),
              Km = cm.length;
            if (Ym != Km && !nm) return !1;
            for (var ym = Ym; ym--;) {
              var em = gm[ym];
              if (!(nm ? em in xm : Hm.call(xm, em))) return !1
            }
            var Fm = Om.get(mm);
            if (Fm && Om.get(xm)) return Fm == xm;
            var bm = !0;
            Om.set(mm, xm), Om.set(xm, mm);
            for (var Vm = nm; ++ym < Ym;) {
              var Dm = mm[em = gm[ym]],
                um = xm[em];
              if (am) var Pm = nm ? am(um, Dm, em, xm, mm, Om) : am(Dm, um, em, mm, xm, Om);
              if (!(void 0 === Pm ? Dm === um || Qm(Dm, um, am, Xm, Om) : Pm)) {
                bm = !1;
                break
              }
              Vm || (Vm = "constructor" == em)
            }
            if (bm && !Vm) {
              var tm = mm.constructor,
                Jm = xm.constructor;
              tm == Jm || !("constructor" in mm) || !("constructor" in xm) || "function" == typeof tm && tm instanceof tm && "function" == typeof Jm && Jm instanceof Jm || (bm = !1)
            }
            return Om.delete(mm), Om.delete(xm), bm
          }(mm, xm, Qm, am, Xm, Km))
        }(mm, xm, Ux, Qm, am, Xm))
      }

      function Nx(mm) {
        return !(!OQ(mm) || (xm = mm, Cm && Cm in xm)) && (aQ(mm) || lm(mm) ? xx : rm).test(Cx(mm));
        var xm
      }

      function wx(mm) {
        return "function" == typeof mm ? mm : null == mm ? KQ : "object" == typeof mm ? xQ(mm) ? (xm = mm[0], Qm = mm[1], Wx(xm) && jx(Qm) ? qx(Lx(xm), Qm) : function(mm) {
          var am = function(mm, xm, Qm) {
            var am = null == mm ? void 0 : fx(mm, xm);
            return void 0 === am ? Qm : am
          }(mm, xm);
          return void 0 === am && am === Qm ? function(mm, xm) {
            return null != mm && function(mm, xm, Qm) {
              xm = Wx(xm, mm) ? [xm] : Ex(xm);
              for (var am, Xm = -1, Om = xm.length; ++Xm < Om;) {
                var nm = Lx(xm[Xm]);
                if (!(am = null != mm && Qm(mm, nm))) break;
                mm = mm[nm]
              }
              return am || !!(Om = mm ? mm.length : 0) && XQ(Om) && ix(nm, Om) && (xQ(mm) || mQ(mm))
            }(mm, xm, hx)
          }(mm, xm) : Ux(Qm, am, void 0, 3)
        }) : function(mm) {
          var xm = function(mm) {
            for (var xm = cQ(mm), Qm = xm.length; Qm--;) {
              var am = xm[Qm],
                Xm = mm[am];
              xm[Qm] = [am, Xm, jx(Xm)]
            }
            return xm
          }(mm);
          return 1 == xm.length && xm[0][2] ? qx(xm[0][0], xm[0][1]) : function(Qm) {
            return Qm === mm || function(mm, xm, Qm, am) {
              var Xm = Qm.length,
                Om = Xm;
              if (null == mm) return !Om;
              for (mm = Object(mm); Xm--;) {
                var nm = Qm[Xm];
                if (nm[2] ? nm[1] !== mm[nm[0]] : !(nm[0] in mm)) return !1
              }
              for (; ++Xm < Om;) {
                var gm = (nm = Qm[Xm])[0],
                  Ym = mm[gm],
                  cm = nm[1];
                if (nm[2]) {
                  if (void 0 === Ym && !(gm in mm)) return !1
                } else if (!Ux(cm, Ym, am, 3, new Tx)) return !1
              }
              return !0
            }(Qm, 0, xm)
          }
        }(mm) : function(mm) {
          return Wx(mm) ? (xm = Lx(mm), function(mm) {
            return null == mm ? void 0 : mm[xm]
          }) : function(mm) {
            return function(xm) {
              return fx(xm, mm)
            }
          }(mm);
          var xm
        }(mm);
        var xm, Qm
      }

      function Ix(mm) {
        if (! function(mm) {
            var xm = mm && mm.constructor,
              Qm = "function" == typeof xm && xm.prototype || zm;
            return mm === Qm
          }(mm)) return Yx(mm);
        var xm = [];
        for (var Qm in Object(mm)) Hm.call(mm, Qm) && "constructor" != Qm && xm.push(Qm);
        return xm
      }

      function Ex(mm) {
        return xQ(mm) ? mm : zx(mm)
      }

      function Bx(mm, xm, Qm, am, Xm, Om) {
        var nm = 2 & Xm,
          gm = mm.length,
          Ym = xm.length;
        if (gm != Ym && !(nm && Ym > gm)) return !1;
        var cm = Om.get(mm);
        if (cm && Om.get(xm)) return cm == xm;
        var Km = -1,
          ym = !0,
          em = 1 & Xm ? new Sx : void 0;
        for (Om.set(mm, xm), Om.set(xm, mm); ++Km < gm;) {
          var Fm = mm[Km],
            bm = xm[Km];
          if (am) var Vm = nm ? am(bm, Fm, Km, xm, mm, Om) : am(Fm, bm, Km, mm, xm, Om);
          if (void 0 !== Vm) {
            if (Vm) continue;
            ym = !1;
            break
          }
          if (em) {
            if (!pm(xm, (function(mm, xm) {
                if (!em.has(xm) && (Fm === mm || Qm(Fm, mm, am, Xm, Om))) return em.add(xm)
              }))) {
              ym = !1;
              break
            }
          } else if (Fm !== bm && !Qm(Fm, bm, am, Xm, Om)) {
            ym = !1;
            break
          }
        }
        return Om.delete(mm), Om.delete(xm), ym
      }

      function px(mm, xm) {
        var Qm = mm.__data__;
        return function(mm) {
          var xm = typeof mm;
          return "string" == xm || "number" == xm || "symbol" == xm || "boolean" == xm ? "__proto__" !== mm : null === mm
        }(xm) ? Qm["string" == typeof xm ? "string" : "hash"] : Qm.map
      }

      function lx(mm, xm) {
        var Qm = function(mm, xm) {
          return null == mm ? void 0 : mm[xm]
        }(mm, xm);
        return Nx(Qm) ? Qm : void 0
      }
      var Mx = function(mm) {
        return mx.call(mm)
      };

      function ix(mm, xm) {
        return !!(xm = null == xm ? am : xm) && ("number" == typeof mm || dm.test(mm)) && mm > -1 && mm % 1 == 0 && mm < xm
      }

      function Wx(mm, xm) {
        if (xQ(mm)) return !1;
        var Qm = typeof mm;
        return !("number" != Qm && "symbol" != Qm && "boolean" != Qm && null != mm && !gQ(mm)) || km.test(mm) || !Zm.test(mm) || null != xm && mm in Object(xm)
      }

      function jx(mm) {
        return mm === mm && !OQ(mm)
      }

      function qx(mm, xm) {
        return function(Qm) {
          return null != Qm && Qm[mm] === xm && (void 0 !== xm || mm in Object(Qm))
        }
      }(vx && Mx(new vx(new ArrayBuffer(1))) != Am || cx && Mx(new cx) != ym || Kx && Mx(Kx.resolve()) != bm || yx && Mx(new yx) != Dm || ex && Mx(new ex) != tm) && (Mx = function(mm) {
        var xm = mx.call(mm),
          Qm = xm == Fm ? mm.constructor : void 0,
          am = Qm ? Cx(Qm) : void 0;
        if (am) switch (am) {
          case bx:
            return Am;
          case Vx:
            return ym;
          case Dx:
            return bm;
          case ux:
            return Dm;
          case Px:
            return tm
        }
        return xm
      });
      var zx = Rx((function(mm) {
        var xm;
        mm = null == (xm = mm) ? "" : function(mm) {
          if ("string" == typeof mm) return mm;
          if (gQ(mm)) return Ax ? Ax.call(mm) : "";
          var xm = mm + "";
          return "0" == xm && 1 / mm == -1 / 0 ? "-0" : xm
        }(xm);
        var Qm = [];
        return om.test(mm) && Qm.push(""), mm.replace(Sm, (function(mm, xm, am, Xm) {
          Qm.push(am ? Xm.replace(Tm, "$1") : xm || mm)
        })), Qm
      }));

      function Lx(mm) {
        if ("string" == typeof mm || gQ(mm)) return mm;
        var xm = mm + "";
        return "0" == xm && 1 / mm == -1 / 0 ? "-0" : xm
      }

      function Cx(mm) {
        if (null != mm) {
          try {
            return Rm.call(mm)
          } catch (xm) {}
          try {
            return mm + ""
          } catch (xm) {}
        }
        return ""
      }

      function Rx(mm, xm) {
        if ("function" != typeof mm || xm && "function" != typeof xm) throw new TypeError("Expected a function");
        var Qm = function() {
          var am = arguments,
            Xm = xm ? xm.apply(this, am) : am[0],
            Om = Qm.cache;
          if (Om.has(Xm)) return Om.get(Xm);
          var nm = mm.apply(this, am);
          return Qm.cache = Om.set(Xm, nm), nm
        };
        return Qm.cache = new(Rx.Cache || ox), Qm
      }

      function Hx(mm, xm) {
        return mm === xm || mm !== mm && xm !== xm
      }

      function mQ(mm) {
        return function(mm) {
          return nQ(mm) && QQ(mm)
        }(mm) && Hm.call(mm, "callee") && (!nx.call(mm, "callee") || mx.call(mm) == Om)
      }
      Rx.Cache = ox;
      var xQ = Array.isArray;

      function QQ(mm) {
        return null != mm && XQ(mm.length) && !aQ(mm)
      }

      function aQ(mm) {
        var xm = OQ(mm) ? mx.call(mm) : "";
        return xm == Km || "[object GeneratorFunction]" == xm
      }

      function XQ(mm) {
        return "number" == typeof mm && mm > -1 && mm % 1 == 0 && mm <= am
      }

      function OQ(mm) {
        var xm = typeof mm;
        return !!mm && ("object" == xm || "function" == xm)
      }

      function nQ(mm) {
        return !!mm && "object" == typeof mm
      }

      function gQ(mm) {
        return "symbol" == typeof mm || nQ(mm) && mx.call(mm) == Pm
      }
      var YQ, vQ = Em ? (YQ = Em, function(mm) {
        return YQ(mm)
      }) : function(mm) {
        return nQ(mm) && XQ(mm.length) && !!sm[mx.call(mm)]
      };

      function cQ(mm) {
        return QQ(mm) ? rx(mm) : Ix(mm)
      }

      function KQ(mm) {
        return mm
      }
      mm.exports = function(mm, xm, Qm) {
        var am, Xm = xQ(mm) || vQ(mm);
        if (xm = wx(xm), null == Qm)
          if (Xm || OQ(mm)) {
            var Om = mm.constructor;
            Qm = Xm ? xQ(mm) ? new Om : [] : aQ(Om) && OQ(am = Xx(mm)) ? Ox(am) : {}
          } else Qm = {};
        return (Xm ? Bm : Gx)(mm, (function(mm, am, Xm) {
          return xm(Qm, mm, am, Xm)
        })), Qm
      }
    }(Dn, Dn.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: un
    } = am
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);