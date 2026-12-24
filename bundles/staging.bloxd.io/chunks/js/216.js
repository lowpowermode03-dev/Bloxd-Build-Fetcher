export const id = 216;
export const ids = [216];
export const modules = {
  10783: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => NW,
      g: () => ie,
      k: () => Ym,
      l: () => pU
    });
    var ei = {};
    Ui.r(ei), Ui.d(ei, {
      b: () => ce,
      g: () => xe,
      f: () => Fe,
      j: () => ke,
      l: () => re,
      o: () => SR,
      v: () => He,
      r: () => Ee,
      x: () => ZR,
      y: () => WR,
      z: () => DR,
      C: () => je,
      G: () => ne,
      I: () => lR,
      J: () => vR,
      L: () => PR,
      S: () => Ve,
      O: () => ye,
      V: () => IR,
      X: () => GR
    });
    var Ri = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Wi(ii) {
      return ii && ii.__esModule && Object.prototype.hasOwnProperty.call(ii, "default") ? ii.default : ii
    }
    var mi, li = {
      exports: {}
    };
    var Gi, Ii, vi = (mi || (mi = 1, function(ii) {
        var ui = Object.prototype.hasOwnProperty,
          Ui = "~";

        function ei() {}

        function Ri(ii, ui, Ui) {
          this.fn = ii, this.context = ui, this.once = Ui || !1
        }

        function Wi(ii, ui, ei, Wi, mi) {
          if ("function" !== typeof ei) throw new TypeError("The listener must be a function");
          var li = new Ri(ei, Wi || ii, mi),
            Gi = Ui ? Ui + ui : ui;
          return ii._events[Gi] ? ii._events[Gi].fn ? ii._events[Gi] = [ii._events[Gi], li] : ii._events[Gi].push(li) : (ii._events[Gi] = li, ii._eventsCount++), ii
        }

        function mi(ii, ui) {
          0 === --ii._eventsCount ? ii._events = new ei : delete ii._events[ui]
        }

        function li() {
          this._events = new ei, this._eventsCount = 0
        }
        Object.create && (ei.prototype = Object.create(null), (new ei).__proto__ || (Ui = !1)), li.prototype.eventNames = function() {
          var ii, ei, Ri = [];
          if (0 === this._eventsCount) return Ri;
          for (ei in ii = this._events) ui.call(ii, ei) && Ri.push(Ui ? ei.slice(1) : ei);
          return Object.getOwnPropertySymbols ? Ri.concat(Object.getOwnPropertySymbols(ii)) : Ri
        }, li.prototype.listeners = function(ii) {
          var ui = Ui ? Ui + ii : ii,
            ei = this._events[ui];
          if (!ei) return [];
          if (ei.fn) return [ei.fn];
          for (var Ri = 0, Wi = ei.length, mi = new Array(Wi); Ri < Wi; Ri++) mi[Ri] = ei[Ri].fn;
          return mi
        }, li.prototype.listenerCount = function(ii) {
          var ui = Ui ? Ui + ii : ii,
            ei = this._events[ui];
          return ei ? ei.fn ? 1 : ei.length : 0
        }, li.prototype.emit = function(ii, ui, ei, Ri, Wi, mi) {
          var li = Ui ? Ui + ii : ii;
          if (!this._events[li]) return !1;
          var Gi, Ii, vi = this._events[li],
            Si = arguments.length;
          if (vi.fn) {
            switch (vi.once && this.removeListener(ii, vi.fn, void 0, !0), Si) {
              case 1:
                return vi.fn.call(vi.context), !0;
              case 2:
                return vi.fn.call(vi.context, ui), !0;
              case 3:
                return vi.fn.call(vi.context, ui, ei), !0;
              case 4:
                return vi.fn.call(vi.context, ui, ei, Ri), !0;
              case 5:
                return vi.fn.call(vi.context, ui, ei, Ri, Wi), !0;
              case 6:
                return vi.fn.call(vi.context, ui, ei, Ri, Wi, mi), !0
            }
            for (Ii = 1, Gi = new Array(Si - 1); Ii < Si; Ii++) Gi[Ii - 1] = arguments[Ii];
            vi.fn.apply(vi.context, Gi)
          } else {
            var Pi, Di = vi.length;
            for (Ii = 0; Ii < Di; Ii++) switch (vi[Ii].once && this.removeListener(ii, vi[Ii].fn, void 0, !0), Si) {
              case 1:
                vi[Ii].fn.call(vi[Ii].context);
                break;
              case 2:
                vi[Ii].fn.call(vi[Ii].context, ui);
                break;
              case 3:
                vi[Ii].fn.call(vi[Ii].context, ui, ei);
                break;
              case 4:
                vi[Ii].fn.call(vi[Ii].context, ui, ei, Ri);
                break;
              default:
                if (!Gi)
                  for (Pi = 1, Gi = new Array(Si - 1); Pi < Si; Pi++) Gi[Pi - 1] = arguments[Pi];
                vi[Ii].fn.apply(vi[Ii].context, Gi)
            }
          }
          return !0
        }, li.prototype.on = function(ii, ui, Ui) {
          return Wi(this, ii, ui, Ui, !1)
        }, li.prototype.once = function(ii, ui, Ui) {
          return Wi(this, ii, ui, Ui, !0)
        }, li.prototype.removeListener = function(ii, ui, ei, Ri) {
          var Wi = Ui ? Ui + ii : ii;
          if (!this._events[Wi]) return this;
          if (!ui) return mi(this, Wi), this;
          var li = this._events[Wi];
          if (li.fn) li.fn !== ui || Ri && !li.once || ei && li.context !== ei || mi(this, Wi);
          else {
            for (var Gi = 0, Ii = [], vi = li.length; Gi < vi; Gi++)(li[Gi].fn !== ui || Ri && !li[Gi].once || ei && li[Gi].context !== ei) && Ii.push(li[Gi]);
            Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
          }
          return this
        }, li.prototype.vP = function(ii) {
          var ui;
          return ii ? (ui = Ui ? Ui + ii : ii, this._events[ui] && mi(this, ui)) : (this._events = new ei, this._eventsCount = 0), this
        }, li.prototype.off = li.prototype.removeListener, li.prototype.addListener = li.prototype.on, li.prefixed = Ui, li.EventEmitter = li, ii.exports = li
      }(li)), li.exports),
      Si = Wi(vi);
    ! function(ii) {
      ii.assertEqual = ii => ii, ii.assertIs = function(ii) {}, ii.assertNever = function(ii) {
        throw new Error
      }, ii.arrayToEnum = ii => {
        const ui = {};
        for (const Ui of ii) ui[Ui] = Ui;
        return ui
      }, ii.getValidEnumValues = ui => {
        const Ui = ii.objectKeys(ui).filter((ii => "number" !== typeof ui[ui[ii]])),
          ei = {};
        for (const ii of Ui) ei[ii] = ui[ii];
        return ii.objectValues(ei)
      }, ii.objectValues = ui => ii.objectKeys(ui).map((function(ii) {
        return ui[ii]
      })), ii.objectKeys = "function" === typeof Object.keys ? ii => Object.keys(ii) : ii => {
        const ui = [];
        for (const Ui in ii) Object.prototype.hasOwnProperty.call(ii, Ui) && ui.push(Ui);
        return ui
      }, ii.find = (ii, ui) => {
        for (const Ui of ii)
          if (ui(Ui)) return Ui
      }, ii.isInteger = "function" === typeof Number.isInteger ? ii => Number.isInteger(ii) : ii => "number" === typeof ii && isFinite(ii) && Math.floor(ii) === ii, ii.joinValues = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ii.map((ii => "string" === typeof ii ? `'${ii}'` : ii)).join(ui)
      }, ii.jsonStringifyReplacer = (ii, ui) => "bigint" === typeof ui ? ui.toString() : ui
    }(Gi || (Gi = {})),
    function(ii) {
      ii.mergeShapes = (ii, ui) => ({
        ...ii,
        ...ui
      })
    }(Ii || (Ii = {}));
    const Pi = Gi.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Di = ii => {
        switch (typeof ii) {
          case "undefined":
            return Pi.undefined;
          case "string":
            return Pi.string;
          case "number":
            return isNaN(ii) ? Pi.nan : Pi.number;
          case "boolean":
            return Pi.boolean;
          case "function":
            return Pi.function;
          case "bigint":
            return Pi.bigint;
          case "symbol":
            return Pi.symbol;
          case "object":
            return Array.isArray(ii) ? Pi.array : null === ii ? Pi.null : ii.then && "function" === typeof ii.then && ii.catch && "function" === typeof ii.catch ? Pi.promise : "undefined" !== typeof Map && ii instanceof Map ? Pi.map : "undefined" !== typeof Set && ii instanceof Set ? Pi.set : "undefined" !== typeof Date && ii instanceof Date ? Pi.date : Pi.object;
          default:
            return Pi.unknown
        }
      },
      Zi = Gi.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Xi extends Error {
      constructor(ii) {
        var ui;
        super(), ui = this, this.issues = [], this.addIssue = ii => {
          this.issues = [...this.issues, ii]
        }, this.addIssues = function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          ui.issues = [...ui.issues, ...ii]
        };
        const Ui = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Ui) : this.__proto__ = Ui, this.name = "ZodError", this.issues = ii
      }
      get errors() {
        return this.issues
      }
      format(ii) {
        const ui = ii || function(ii) {
            return ii.message
          },
          Ui = {
            _errors: []
          },
          ei = ii => {
            for (const Ri of ii.issues)
              if ("invalid_union" === Ri.code) Ri.unionErrors.map(ei);
              else if ("invalid_return_type" === Ri.code) ei(Ri.returnTypeError);
            else if ("invalid_arguments" === Ri.code) ei(Ri.argumentsError);
            else if (0 === Ri.path.length) Ui._errors.push(ui(Ri));
            else {
              let ii = Ui,
                ei = 0;
              for (; ei < Ri.path.length;) {
                const Ui = Ri.path[ei];
                ei === Ri.path.length - 1 ? (ii[Ui] = ii[Ui] || {
                  _errors: []
                }, ii[Ui]._errors.push(ui(Ri))) : ii[Ui] = ii[Ui] || {
                  _errors: []
                }, ii = ii[Ui], ei++
              }
            }
          };
        return ei(this), Ui
      }
      static assert(ii) {
        if (!(ii instanceof Xi)) throw new Error(`Not a ZodError: ${ii}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Gi.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ii => ii.message;
        const ui = {},
          Ui = [];
        for (const ei of this.issues) ei.path.length > 0 ? (ui[ei.path[0]] = ui[ei.path[0]] || [], ui[ei.path[0]].push(ii(ei))) : Ui.push(ii(ei));
        return {
          formErrors: Ui,
          fieldErrors: ui
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Xi.create = ii => new Xi(ii);
    const Qi = (ii, ui) => {
      let Ui;
      switch (ii.code) {
        case Zi.invalid_type:
          Ui = ii.received === Pi.undefined ? "Required" : `Expected ${ii.expected}, received ${ii.received}`;
          break;
        case Zi.invalid_literal:
          Ui = `Invalid literal value, expected ${JSON.stringify(ii.expected,Gi.jsonStringifyReplacer)}`;
          break;
        case Zi.unrecognized_keys:
          Ui = `Unrecognized key(s) in object: ${Gi.joinValues(ii.keys,", ")}`;
          break;
        case Zi.invalid_union:
          Ui = "Invalid input";
          break;
        case Zi.invalid_union_discriminator:
          Ui = `Invalid discriminator value. Expected ${Gi.joinValues(ii.options)}`;
          break;
        case Zi.invalid_enum_value:
          Ui = `Invalid enum value. Expected ${Gi.joinValues(ii.options)}, received '${ii.received}'`;
          break;
        case Zi.invalid_arguments:
          Ui = "Invalid function arguments";
          break;
        case Zi.invalid_return_type:
          Ui = "Invalid function return type";
          break;
        case Zi.invalid_date:
          Ui = "Invalid date";
          break;
        case Zi.invalid_string:
          "object" === typeof ii.validation ? "includes" in ii.validation ? (Ui = `Invalid input: must include "${ii.validation.includes}"`, "number" === typeof ii.validation.position && (Ui = `${Ui} at one or more positions greater than or equal to ${ii.validation.position}`)) : "startsWith" in ii.validation ? Ui = `Invalid input: must start with "${ii.validation.startsWith}"` : "endsWith" in ii.validation ? Ui = `Invalid input: must end with "${ii.validation.endsWith}"` : Gi.assertNever(ii.validation) : Ui = "regex" !== ii.validation ? `Invalid ${ii.validation}` : "Invalid";
          break;
        case Zi.too_small:
          Ui = "array" === ii.type ? `Array must contain ${ii.exact?"exactly":ii.inclusive?"at least":"more than"} ${ii.minimum} element(s)` : "string" === ii.type ? `String must contain ${ii.exact?"exactly":ii.inclusive?"at least":"over"} ${ii.minimum} character(s)` : "number" === ii.type ? `Number must be ${ii.exact?"exactly equal to ":ii.inclusive?"greater than or equal to ":"greater than "}${ii.minimum}` : "date" === ii.type ? `Date must be ${ii.exact?"exactly equal to ":ii.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ii.minimum))}` : "Invalid input";
          break;
        case Zi.too_big:
          Ui = "array" === ii.type ? `Array must contain ${ii.exact?"exactly":ii.inclusive?"at most":"less than"} ${ii.maximum} element(s)` : "string" === ii.type ? `String must contain ${ii.exact?"exactly":ii.inclusive?"at most":"under"} ${ii.maximum} character(s)` : "number" === ii.type ? `Number must be ${ii.exact?"exactly":ii.inclusive?"less than or equal to":"less than"} ${ii.maximum}` : "bigint" === ii.type ? `BigInt must be ${ii.exact?"exactly":ii.inclusive?"less than or equal to":"less than"} ${ii.maximum}` : "date" === ii.type ? `Date must be ${ii.exact?"exactly":ii.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ii.maximum))}` : "Invalid input";
          break;
        case Zi.custom:
          Ui = "Invalid input";
          break;
        case Zi.invalid_intersection_types:
          Ui = "Intersection results could not be merged";
          break;
        case Zi.not_multiple_of:
          Ui = `Number must be a multiple of ${ii.multipleOf}`;
          break;
        case Zi.not_finite:
          Ui = "Number must be finite";
          break;
        default:
          Ui = ui.defaultError, Gi.assertNever(ii)
      }
      return {
        message: Ui
      }
    };
    let zi = Qi;

    function Yi() {
      return zi
    }
    const di = ii => {
      const {
        data: ui,
        path: Ui,
        errorMaps: ei,
        issueData: Ri
      } = ii, Wi = [...Ui, ...Ri.path || []], mi = {
        ...Ri,
        path: Wi
      };
      if (void 0 !== Ri.message) return {
        ...Ri,
        path: Wi,
        message: Ri.message
      };
      let li = "";
      const Gi = ei.filter((ii => !!ii)).slice().reverse();
      for (const Ii of Gi) li = Ii(mi, {
        data: ui,
        defaultError: li
      }).message;
      return {
        ...Ri,
        path: Wi,
        message: li
      }
    };

    function si(ii, ui) {
      const Ui = Yi(),
        ei = di({
          issueData: ui,
          data: ii.data,
          path: ii.path,
          errorMaps: [ii.common.contextualErrorMap, ii.schemaErrorMap, Ui, Ui === Qi ? void 0 : Qi].filter((ii => !!ii))
        });
      ii.common.issues.push(ei)
    }
    class Oi {
      constructor() {
        this.value = "valid"
      }
      iN() {
        "valid" === this.value && (this.value = "iN")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ii, ui) {
        const Ui = [];
        for (const ei of ui) {
          if ("aborted" === ei.status) return ti;
          "iN" === ei.status && ii.iN(), Ui.push(ei.value)
        }
        return {
          status: ii.value,
          value: Ui
        }
      }
      static async mergeObjectAsync(ii, ui) {
        const Ui = [];
        for (const ei of ui) {
          const ii = await ei.key,
            ui = await ei.value;
          Ui.push({
            key: ii,
            value: ui
          })
        }
        return Oi.mergeObjectSync(ii, Ui)
      }
      static mergeObjectSync(ii, ui) {
        const Ui = {};
        for (const ei of ui) {
          const {
            key: ui,
            value: Ri
          } = ei;
          if ("aborted" === ui.status) return ti;
          if ("aborted" === Ri.status) return ti;
          "iN" === ui.status && ii.iN(), "iN" === Ri.status && ii.iN(), "__proto__" === ui.value || "undefined" === typeof Ri.value && !ei.alwaysSet || (Ui[ui.value] = Ri.value)
        }
        return {
          status: ii.value,
          value: Ui
        }
      }
    }
    const ti = Object.freeze({
        status: "aborted"
      }),
      Ti = ii => ({
        status: "iN",
        value: ii
      }),
      qi = ii => ({
        status: "valid",
        value: ii
      }),
      gi = ii => "aborted" === ii.status,
      ri = ii => "iN" === ii.status,
      ki = ii => "valid" === ii.status,
      ji = ii => "undefined" !== typeof Promise && ii instanceof Promise;

    function ni(ii, ui, Ui, ei) {
      if ("function" === typeof ui ? ii !== ui || !ei : !ui.has(ii)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return ui.get(ii)
    }

    function Vi(ii, ui, Ui, ei, Ri) {
      if ("function" === typeof ui ? ii !== ui || !Ri : !ui.has(ii)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return ui.set(ii, Ui), Ui
    }
    var Hi, Ei, fi;
    "function" === typeof SuppressedError && SuppressedError,
      function(ii) {
        ii.errToObj = ii => "string" === typeof ii ? {
          message: ii
        } : ii || {}, ii.toString = ii => "string" === typeof ii ? ii : null === ii || void 0 === ii ? void 0 : ii.message
      }(Hi || (Hi = {}));
    class Ni {
      constructor(ii, ui, Ui, ei) {
        this._cachedPath = [], this.parent = ii, this.data = ui, this._path = Ui, this._key = ei
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const yi = (ii, ui) => {
      if (ki(ui)) return {
        success: !0,
        data: ui.value
      };
      if (!ii.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const ui = new Xi(ii.common.issues);
          return this._error = ui, this._error
        }
      }
    };

    function Ki(ii) {
      if (!ii) return {};
      const {
        errorMap: ui,
        invalid_type_error: Ui,
        required_error: ei,
        description: Ri
      } = ii;
      if (ui && (Ui || ei)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (ui) return {
        errorMap: ui,
        description: Ri
      };
      return {
        errorMap: (ui, Ri) => {
          var Wi, mi;
          const {
            message: li
          } = ii;
          return "invalid_enum_value" === ui.code ? {
            message: null !== li && void 0 !== li ? li : Ri.defaultError
          } : "undefined" === typeof Ri.data ? {
            message: null !== (Wi = null !== li && void 0 !== li ? li : ei) && void 0 !== Wi ? Wi : Ri.defaultError
          } : "invalid_type" !== ui.code ? {
            message: Ri.defaultError
          } : {
            message: null !== (mi = null !== li && void 0 !== li ? li : Ui) && void 0 !== mi ? mi : Ri.defaultError
          }
        },
        description: Ri
      }
    }
    class ci {
      constructor(ii) {
        this.spa = this.safeParseAsync, this._def = ii, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ii) {
        return Di(ii.data)
      }
      _getOrReturnCtx(ii, ui) {
        return ui || {
          common: ii.parent.common,
          data: ii.data,
          parsedType: Di(ii.data),
          schemaErrorMap: this._def.errorMap,
          path: ii.path,
          parent: ii.parent
        }
      }
      _processInputParams(ii) {
        return {
          status: new Oi,
          ctx: {
            common: ii.parent.common,
            data: ii.data,
            parsedType: Di(ii.data),
            schemaErrorMap: this._def.errorMap,
            path: ii.path,
            parent: ii.parent
          }
        }
      }
      _parseSync(ii) {
        const ui = this._parse(ii);
        if (ji(ui)) throw new Error("Synchronous parse encountered promise.");
        return ui
      }
      _parseAsync(ii) {
        const ui = this._parse(ii);
        return Promise.resolve(ui)
      }
      parse(ii, ui) {
        const Ui = this.safeParse(ii, ui);
        if (Ui.success) return Ui.data;
        throw Ui.error
      }
      safeParse(ii, ui) {
        var Ui;
        const ei = {
            common: {
              issues: [],
              async: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.async) && void 0 !== Ui && Ui,
              contextualErrorMap: null === ui || void 0 === ui ? void 0 : ui.errorMap
            },
            path: (null === ui || void 0 === ui ? void 0 : ui.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ii,
            parsedType: Di(ii)
          },
          Ri = this._parseSync({
            data: ii,
            path: ei.path,
            parent: ei
          });
        return yi(ei, Ri)
      }
      async parseAsync(ii, ui) {
        const Ui = await this.safeParseAsync(ii, ui);
        if (Ui.success) return Ui.data;
        throw Ui.error
      }
      async safeParseAsync(ii, ui) {
        const Ui = {
            common: {
              issues: [],
              contextualErrorMap: null === ui || void 0 === ui ? void 0 : ui.errorMap,
              async: !0
            },
            path: (null === ui || void 0 === ui ? void 0 : ui.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ii,
            parsedType: Di(ii)
          },
          ei = this._parse({
            data: ii,
            path: Ui.path,
            parent: Ui
          }),
          Ri = await (ji(ei) ? ei : Promise.resolve(ei));
        return yi(Ui, Ri)
      }
      refine(ii, ui) {
        const Ui = ii => "string" === typeof ui || "undefined" === typeof ui ? {
          message: ui
        } : "function" === typeof ui ? ui(ii) : ui;
        return this._refinement(((ui, ei) => {
          const Ri = ii(ui),
            Wi = () => ei.addIssue({
              code: Zi.custom,
              ...Ui(ui)
            });
          return "undefined" !== typeof Promise && Ri instanceof Promise ? Ri.then((ii => !!ii || (Wi(), !1))) : !!Ri || (Wi(), !1)
        }))
      }
      refinement(ii, ui) {
        return this._refinement(((Ui, ei) => !!ii(Ui) || (ei.addIssue("function" === typeof ui ? ui(Ui, ei) : ui), !1)))
      }
      _refinement(ii) {
        return new yu({
          schema: this,
          typeName: Bu.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ii
          }
        })
      }
      superRefine(ii) {
        return this._refinement(ii)
      }
      optional() {
        return Ku.create(this, this._def)
      }
      nullable() {
        return cu.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return zu.create(this, this._def)
      }
      promise() {
        return Nu.create(this, this._def)
      }
      or(ii) {
        return su.create([this, ii], this._def)
      }
      and(ii) {
        return qu.create(this, ii, this._def)
      }
      transform(ii) {
        return new yu({
          ...Ki(this._def),
          schema: this,
          typeName: Bu.ZodEffects,
          effect: {
            type: "transform",
            transform: ii
          }
        })
      }
      default (ii) {
        const ui = "function" === typeof ii ? ii : () => ii;
        return new ou({
          ...Ki(this._def),
          innerType: this,
          defaultValue: ui,
          typeName: Bu.ZodDefault
        })
      }
      brand() {
        return new Au({
          typeName: Bu.ZodBranded,
          type: this,
          ...Ki(this._def)
        })
      } catch (ii) {
        const ui = "function" === typeof ii ? ii : () => ii;
        return new Fu({
          ...Ki(this._def),
          innerType: this,
          catchValue: ui,
          typeName: Bu.ZodCatch
        })
      }
      describe(ii) {
        return new(0, this.constructor)({
          ...this._def,
          description: ii
        })
      }
      pipe(ii) {
        return Mu.create(this, ii)
      }
      readonly() {
        return bu.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const oi = /^c[^\s-]{8,}$/i,
      Fi = /^[0-9a-z]+$/,
      xi = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      ai = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Ai = /^[a-z0-9_-]{21}$/i,
      Mi = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      bi = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Ji;
    const wi = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Bi = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Li = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Ci = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      iu = new RegExp(`^${Ci}$`);

    function uu(ii) {
      let ui = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ii.precision ? ui = `${ui}\\.\\d{${ii.precision}}` : null == ii.precision && (ui = `${ui}(\\.\\d+)?`), ui
    }

    function Uu(ii) {
      let ui = `${Ci}T${uu(ii)}`;
      const Ui = [];
      return Ui.push(ii.local ? "Z?" : "Z"), ii.offset && Ui.push("([+-]\\d{2}:?\\d{2})"), ui = `${ui}(${Ui.join("|")})`, new RegExp(`^${ui}$`)
    }

    function eu(ii, ui) {
      return !("v4" !== ui && ui || !wi.test(ii)) || !("v6" !== ui && ui || !Bi.test(ii))
    }
    class Ru extends ci {
      _parse(ii) {
        this._def.coerce && (ii.data = String(ii.data));
        if (this._getType(ii) !== Pi.string) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.string,
            received: ui.parsedType
          }), ti
        }
        const ui = new Oi;
        let Ui;
        for (const Ri of this._def.checks)
          if ("min" === Ri.kind) ii.data.length < Ri.value && (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
            code: Zi.too_small,
            minimum: Ri.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Ri.message
          }), ui.iN());
          else if ("max" === Ri.kind) ii.data.length > Ri.value && (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          code: Zi.too_big,
          maximum: Ri.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Ri.message
        }), ui.iN());
        else if ("length" === Ri.kind) {
          const ei = ii.data.length > Ri.value,
            Wi = ii.data.length < Ri.value;
          (ei || Wi) && (Ui = this._getOrReturnCtx(ii, Ui), ei ? si(Ui, {
            code: Zi.too_big,
            maximum: Ri.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Ri.message
          }) : Wi && si(Ui, {
            code: Zi.too_small,
            minimum: Ri.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Ri.message
          }), ui.iN())
        } else if ("email" === Ri.kind) bi.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "email",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("emoji" === Ri.kind) Ji || (Ji = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Ji.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "emoji",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("uuid" === Ri.kind) ai.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "uuid",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("nanoid" === Ri.kind) Ai.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "nanoid",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("cuid" === Ri.kind) oi.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "cuid",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("cuid2" === Ri.kind) Fi.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "cuid2",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("ulid" === Ri.kind) xi.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "ulid",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN());
        else if ("url" === Ri.kind) try {
          new URL(ii.data)
        } catch (ei) {
          Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
            validation: "url",
            code: Zi.invalid_string,
            message: Ri.message
          }), ui.iN()
        } else if ("regex" === Ri.kind) {
          Ri.regex.lastIndex = 0;
          Ri.regex.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
            validation: "regex",
            code: Zi.invalid_string,
            message: Ri.message
          }), ui.iN())
        } else if ("trim" === Ri.kind) ii.data = ii.data.trim();
        else if ("includes" === Ri.kind) ii.data.includes(Ri.value, Ri.position) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          code: Zi.invalid_string,
          validation: {
            includes: Ri.value,
            position: Ri.position
          },
          message: Ri.message
        }), ui.iN());
        else if ("toLowerCase" === Ri.kind) ii.data = ii.data.toLowerCase();
        else if ("toUpperCase" === Ri.kind) ii.data = ii.data.toUpperCase();
        else if ("startsWith" === Ri.kind) ii.data.startsWith(Ri.value) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          code: Zi.invalid_string,
          validation: {
            startsWith: Ri.value
          },
          message: Ri.message
        }), ui.iN());
        else if ("endsWith" === Ri.kind) ii.data.endsWith(Ri.value) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          code: Zi.invalid_string,
          validation: {
            endsWith: Ri.value
          },
          message: Ri.message
        }), ui.iN());
        else if ("datetime" === Ri.kind) {
          Uu(Ri).test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
            code: Zi.invalid_string,
            validation: "datetime",
            message: Ri.message
          }), ui.iN())
        } else if ("date" === Ri.kind) {
          iu.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
            code: Zi.invalid_string,
            validation: "date",
            message: Ri.message
          }), ui.iN())
        } else if ("time" === Ri.kind) {
          new RegExp(`^${uu(Ri)}$`).test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
            code: Zi.invalid_string,
            validation: "time",
            message: Ri.message
          }), ui.iN())
        } else "duration" === Ri.kind ? Mi.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "duration",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN()) : "ip" === Ri.kind ? eu(ii.data, Ri.version) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "ip",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN()) : "base64" === Ri.kind ? Li.test(ii.data) || (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          validation: "base64",
          code: Zi.invalid_string,
          message: Ri.message
        }), ui.iN()) : Gi.assertNever(Ri);
        return {
          status: ui.value,
          value: ii.data
        }
      }
      _regex(ii, ui, Ui) {
        return this.refinement((ui => ii.test(ui)), {
          validation: ui,
          code: Zi.invalid_string,
          ...Hi.errToObj(Ui)
        })
      }
      _addCheck(ii) {
        return new Ru({
          ...this._def,
          checks: [...this._def.checks, ii]
        })
      }
      email(ii) {
        return this._addCheck({
          kind: "email",
          ...Hi.errToObj(ii)
        })
      }
      url(ii) {
        return this._addCheck({
          kind: "url",
          ...Hi.errToObj(ii)
        })
      }
      emoji(ii) {
        return this._addCheck({
          kind: "emoji",
          ...Hi.errToObj(ii)
        })
      }
      uuid(ii) {
        return this._addCheck({
          kind: "uuid",
          ...Hi.errToObj(ii)
        })
      }
      nanoid(ii) {
        return this._addCheck({
          kind: "nanoid",
          ...Hi.errToObj(ii)
        })
      }
      cuid(ii) {
        return this._addCheck({
          kind: "cuid",
          ...Hi.errToObj(ii)
        })
      }
      cuid2(ii) {
        return this._addCheck({
          kind: "cuid2",
          ...Hi.errToObj(ii)
        })
      }
      ulid(ii) {
        return this._addCheck({
          kind: "ulid",
          ...Hi.errToObj(ii)
        })
      }
      base64(ii) {
        return this._addCheck({
          kind: "base64",
          ...Hi.errToObj(ii)
        })
      }
      ip(ii) {
        return this._addCheck({
          kind: "ip",
          ...Hi.errToObj(ii)
        })
      }
      datetime(ii) {
        var ui, Ui;
        return "string" === typeof ii ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ii
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ii || void 0 === ii ? void 0 : ii.precision) ? null : null === ii || void 0 === ii ? void 0 : ii.precision,
          offset: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.offset) && void 0 !== ui && ui,
          local: null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.local) && void 0 !== Ui && Ui,
          ...Hi.errToObj(null === ii || void 0 === ii ? void 0 : ii.message)
        })
      }
      date(ii) {
        return this._addCheck({
          kind: "date",
          message: ii
        })
      }
      time(ii) {
        return "string" === typeof ii ? this._addCheck({
          kind: "time",
          precision: null,
          message: ii
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ii || void 0 === ii ? void 0 : ii.precision) ? null : null === ii || void 0 === ii ? void 0 : ii.precision,
          ...Hi.errToObj(null === ii || void 0 === ii ? void 0 : ii.message)
        })
      }
      duration(ii) {
        return this._addCheck({
          kind: "duration",
          ...Hi.errToObj(ii)
        })
      }
      regex(ii, ui) {
        return this._addCheck({
          kind: "regex",
          regex: ii,
          ...Hi.errToObj(ui)
        })
      }
      includes(ii, ui) {
        return this._addCheck({
          kind: "includes",
          value: ii,
          position: null === ui || void 0 === ui ? void 0 : ui.position,
          ...Hi.errToObj(null === ui || void 0 === ui ? void 0 : ui.message)
        })
      }
      startsWith(ii, ui) {
        return this._addCheck({
          kind: "startsWith",
          value: ii,
          ...Hi.errToObj(ui)
        })
      }
      endsWith(ii, ui) {
        return this._addCheck({
          kind: "endsWith",
          value: ii,
          ...Hi.errToObj(ui)
        })
      }
      min(ii, ui) {
        return this._addCheck({
          kind: "min",
          value: ii,
          ...Hi.errToObj(ui)
        })
      }
      max(ii, ui) {
        return this._addCheck({
          kind: "max",
          value: ii,
          ...Hi.errToObj(ui)
        })
      }
      length(ii, ui) {
        return this._addCheck({
          kind: "length",
          value: ii,
          ...Hi.errToObj(ui)
        })
      }
      nonempty(ii) {
        return this.min(1, Hi.errToObj(ii))
      }
      trim() {
        return new Ru({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Ru({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Ru({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ii => "datetime" === ii.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ii => "date" === ii.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ii => "time" === ii.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ii => "duration" === ii.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ii => "email" === ii.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ii => "url" === ii.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ii => "emoji" === ii.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ii => "uuid" === ii.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((ii => "nanoid" === ii.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ii => "cuid" === ii.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ii => "cuid2" === ii.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ii => "ulid" === ii.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ii => "ip" === ii.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((ii => "base64" === ii.kind))
      }
      get minLength() {
        let ii = null;
        for (const ui of this._def.checks) "min" === ui.kind && (null === ii || ui.value > ii) && (ii = ui.value);
        return ii
      }
      get maxLength() {
        let ii = null;
        for (const ui of this._def.checks) "max" === ui.kind && (null === ii || ui.value < ii) && (ii = ui.value);
        return ii
      }
    }

    function Wu(ii, ui) {
      const Ui = (ii.toString().split(".")[1] || "").length,
        ei = (ui.toString().split(".")[1] || "").length,
        Ri = Ui > ei ? Ui : ei;
      return parseInt(ii.toFixed(Ri).replace(".", "")) % parseInt(ui.toFixed(Ri).replace(".", "")) / Math.pow(10, Ri)
    }
    Ru.create = ii => {
      var ui;
      return new Ru({
        checks: [],
        typeName: Bu.ZodString,
        coerce: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.coerce) && void 0 !== ui && ui,
        ...Ki(ii)
      })
    };
    class mu extends ci {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ii) {
        this._def.coerce && (ii.data = Number(ii.data));
        if (this._getType(ii) !== Pi.number) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.number,
            received: ui.parsedType
          }), ti
        }
        let ui;
        const Ui = new Oi;
        for (const ei of this._def.checks)
          if ("int" === ei.kind) Gi.isInteger(ii.data) || (ui = this._getOrReturnCtx(ii, ui), si(ui, {
            code: Zi.invalid_type,
            expected: "integer",
            received: "float",
            message: ei.message
          }), Ui.iN());
          else if ("min" === ei.kind) {
          (ei.inclusive ? ii.data < ei.value : ii.data <= ei.value) && (ui = this._getOrReturnCtx(ii, ui), si(ui, {
            code: Zi.too_small,
            minimum: ei.value,
            type: "number",
            inclusive: ei.inclusive,
            exact: !1,
            message: ei.message
          }), Ui.iN())
        } else if ("max" === ei.kind) {
          (ei.inclusive ? ii.data > ei.value : ii.data >= ei.value) && (ui = this._getOrReturnCtx(ii, ui), si(ui, {
            code: Zi.too_big,
            maximum: ei.value,
            type: "number",
            inclusive: ei.inclusive,
            exact: !1,
            message: ei.message
          }), Ui.iN())
        } else "multipleOf" === ei.kind ? 0 !== Wu(ii.data, ei.value) && (ui = this._getOrReturnCtx(ii, ui), si(ui, {
          code: Zi.not_multiple_of,
          multipleOf: ei.value,
          message: ei.message
        }), Ui.iN()) : "finite" === ei.kind ? Number.isFinite(ii.data) || (ui = this._getOrReturnCtx(ii, ui), si(ui, {
          code: Zi.not_finite,
          message: ei.message
        }), Ui.iN()) : Gi.assertNever(ei);
        return {
          status: Ui.value,
          value: ii.data
        }
      }
      gte(ii, ui) {
        return this.setLimit("min", ii, !0, Hi.toString(ui))
      }
      gt(ii, ui) {
        return this.setLimit("min", ii, !1, Hi.toString(ui))
      }
      lte(ii, ui) {
        return this.setLimit("max", ii, !0, Hi.toString(ui))
      }
      lt(ii, ui) {
        return this.setLimit("max", ii, !1, Hi.toString(ui))
      }
      setLimit(ii, ui, Ui, ei) {
        return new mu({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ii,
            value: ui,
            inclusive: Ui,
            message: Hi.toString(ei)
          }]
        })
      }
      _addCheck(ii) {
        return new mu({
          ...this._def,
          checks: [...this._def.checks, ii]
        })
      }
      int(ii) {
        return this._addCheck({
          kind: "int",
          message: Hi.toString(ii)
        })
      }
      positive(ii) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Hi.toString(ii)
        })
      }
      negative(ii) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Hi.toString(ii)
        })
      }
      nonpositive(ii) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Hi.toString(ii)
        })
      }
      nonnegative(ii) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Hi.toString(ii)
        })
      }
      multipleOf(ii, ui) {
        return this._addCheck({
          kind: "multipleOf",
          value: ii,
          message: Hi.toString(ui)
        })
      }
      finite(ii) {
        return this._addCheck({
          kind: "finite",
          message: Hi.toString(ii)
        })
      }
      safe(ii) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Hi.toString(ii)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Hi.toString(ii)
        })
      }
      get minValue() {
        let ii = null;
        for (const ui of this._def.checks) "min" === ui.kind && (null === ii || ui.value > ii) && (ii = ui.value);
        return ii
      }
      get maxValue() {
        let ii = null;
        for (const ui of this._def.checks) "max" === ui.kind && (null === ii || ui.value < ii) && (ii = ui.value);
        return ii
      }
      get isInt() {
        return !!this._def.checks.find((ii => "int" === ii.kind || "multipleOf" === ii.kind && Gi.isInteger(ii.value)))
      }
      get isFinite() {
        let ii = null,
          ui = null;
        for (const Ui of this._def.checks) {
          if ("finite" === Ui.kind || "int" === Ui.kind || "multipleOf" === Ui.kind) return !0;
          "min" === Ui.kind ? (null === ui || Ui.value > ui) && (ui = Ui.value) : "max" === Ui.kind && (null === ii || Ui.value < ii) && (ii = Ui.value)
        }
        return Number.isFinite(ui) && Number.isFinite(ii)
      }
    }
    mu.create = ii => new mu({
      checks: [],
      typeName: Bu.ZodNumber,
      coerce: (null === ii || void 0 === ii ? void 0 : ii.coerce) || !1,
      ...Ki(ii)
    });
    class lu extends ci {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ii) {
        this._def.coerce && (ii.data = BigInt(ii.data));
        if (this._getType(ii) !== Pi.bigint) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.bigint,
            received: ui.parsedType
          }), ti
        }
        let ui;
        const Ui = new Oi;
        for (const ei of this._def.checks)
          if ("min" === ei.kind) {
            (ei.inclusive ? ii.data < ei.value : ii.data <= ei.value) && (ui = this._getOrReturnCtx(ii, ui), si(ui, {
              code: Zi.too_small,
              type: "bigint",
              minimum: ei.value,
              inclusive: ei.inclusive,
              message: ei.message
            }), Ui.iN())
          } else if ("max" === ei.kind) {
          (ei.inclusive ? ii.data > ei.value : ii.data >= ei.value) && (ui = this._getOrReturnCtx(ii, ui), si(ui, {
            code: Zi.too_big,
            type: "bigint",
            maximum: ei.value,
            inclusive: ei.inclusive,
            message: ei.message
          }), Ui.iN())
        } else "multipleOf" === ei.kind ? ii.data % ei.value !== BigInt(0) && (ui = this._getOrReturnCtx(ii, ui), si(ui, {
          code: Zi.not_multiple_of,
          multipleOf: ei.value,
          message: ei.message
        }), Ui.iN()) : Gi.assertNever(ei);
        return {
          status: Ui.value,
          value: ii.data
        }
      }
      gte(ii, ui) {
        return this.setLimit("min", ii, !0, Hi.toString(ui))
      }
      gt(ii, ui) {
        return this.setLimit("min", ii, !1, Hi.toString(ui))
      }
      lte(ii, ui) {
        return this.setLimit("max", ii, !0, Hi.toString(ui))
      }
      lt(ii, ui) {
        return this.setLimit("max", ii, !1, Hi.toString(ui))
      }
      setLimit(ii, ui, Ui, ei) {
        return new lu({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ii,
            value: ui,
            inclusive: Ui,
            message: Hi.toString(ei)
          }]
        })
      }
      _addCheck(ii) {
        return new lu({
          ...this._def,
          checks: [...this._def.checks, ii]
        })
      }
      positive(ii) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Hi.toString(ii)
        })
      }
      negative(ii) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Hi.toString(ii)
        })
      }
      nonpositive(ii) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Hi.toString(ii)
        })
      }
      nonnegative(ii) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Hi.toString(ii)
        })
      }
      multipleOf(ii, ui) {
        return this._addCheck({
          kind: "multipleOf",
          value: ii,
          message: Hi.toString(ui)
        })
      }
      get minValue() {
        let ii = null;
        for (const ui of this._def.checks) "min" === ui.kind && (null === ii || ui.value > ii) && (ii = ui.value);
        return ii
      }
      get maxValue() {
        let ii = null;
        for (const ui of this._def.checks) "max" === ui.kind && (null === ii || ui.value < ii) && (ii = ui.value);
        return ii
      }
    }
    lu.create = ii => {
      var ui;
      return new lu({
        checks: [],
        typeName: Bu.ZodBigInt,
        coerce: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.coerce) && void 0 !== ui && ui,
        ...Ki(ii)
      })
    };
    class Gu extends ci {
      _parse(ii) {
        this._def.coerce && (ii.data = Boolean(ii.data));
        if (this._getType(ii) !== Pi.boolean) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.boolean,
            received: ui.parsedType
          }), ti
        }
        return qi(ii.data)
      }
    }
    Gu.create = ii => new Gu({
      typeName: Bu.ZodBoolean,
      coerce: (null === ii || void 0 === ii ? void 0 : ii.coerce) || !1,
      ...Ki(ii)
    });
    class Iu extends ci {
      _parse(ii) {
        this._def.coerce && (ii.data = new Date(ii.data));
        if (this._getType(ii) !== Pi.date) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.date,
            received: ui.parsedType
          }), ti
        }
        if (isNaN(ii.data.getTime())) {
          return si(this._getOrReturnCtx(ii), {
            code: Zi.invalid_date
          }), ti
        }
        const ui = new Oi;
        let Ui;
        for (const ei of this._def.checks) "min" === ei.kind ? ii.data.getTime() < ei.value && (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          code: Zi.too_small,
          message: ei.message,
          inclusive: !0,
          exact: !1,
          minimum: ei.value,
          type: "date"
        }), ui.iN()) : "max" === ei.kind ? ii.data.getTime() > ei.value && (Ui = this._getOrReturnCtx(ii, Ui), si(Ui, {
          code: Zi.too_big,
          message: ei.message,
          inclusive: !0,
          exact: !1,
          maximum: ei.value,
          type: "date"
        }), ui.iN()) : Gi.assertNever(ei);
        return {
          status: ui.value,
          value: new Date(ii.data.getTime())
        }
      }
      _addCheck(ii) {
        return new Iu({
          ...this._def,
          checks: [...this._def.checks, ii]
        })
      }
      min(ii, ui) {
        return this._addCheck({
          kind: "min",
          value: ii.getTime(),
          message: Hi.toString(ui)
        })
      }
      max(ii, ui) {
        return this._addCheck({
          kind: "max",
          value: ii.getTime(),
          message: Hi.toString(ui)
        })
      }
      get minDate() {
        let ii = null;
        for (const ui of this._def.checks) "min" === ui.kind && (null === ii || ui.value > ii) && (ii = ui.value);
        return null != ii ? new Date(ii) : null
      }
      get maxDate() {
        let ii = null;
        for (const ui of this._def.checks) "max" === ui.kind && (null === ii || ui.value < ii) && (ii = ui.value);
        return null != ii ? new Date(ii) : null
      }
    }
    Iu.create = ii => new Iu({
      checks: [],
      coerce: (null === ii || void 0 === ii ? void 0 : ii.coerce) || !1,
      typeName: Bu.ZodDate,
      ...Ki(ii)
    });
    class vu extends ci {
      _parse(ii) {
        if (this._getType(ii) !== Pi.symbol) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.symbol,
            received: ui.parsedType
          }), ti
        }
        return qi(ii.data)
      }
    }
    vu.create = ii => new vu({
      typeName: Bu.ZodSymbol,
      ...Ki(ii)
    });
    class Su extends ci {
      _parse(ii) {
        if (this._getType(ii) !== Pi.undefined) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.undefined,
            received: ui.parsedType
          }), ti
        }
        return qi(ii.data)
      }
    }
    Su.create = ii => new Su({
      typeName: Bu.ZodUndefined,
      ...Ki(ii)
    });
    class Pu extends ci {
      _parse(ii) {
        if (this._getType(ii) !== Pi.null) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.null,
            received: ui.parsedType
          }), ti
        }
        return qi(ii.data)
      }
    }
    Pu.create = ii => new Pu({
      typeName: Bu.ZodNull,
      ...Ki(ii)
    });
    class Du extends ci {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ii) {
        return qi(ii.data)
      }
    }
    Du.create = ii => new Du({
      typeName: Bu.ZodAny,
      ...Ki(ii)
    });
    class Zu extends ci {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ii) {
        return qi(ii.data)
      }
    }
    Zu.create = ii => new Zu({
      typeName: Bu.ZodUnknown,
      ...Ki(ii)
    });
    class Xu extends ci {
      _parse(ii) {
        const ui = this._getOrReturnCtx(ii);
        return si(ui, {
          code: Zi.invalid_type,
          expected: Pi.never,
          received: ui.parsedType
        }), ti
      }
    }
    Xu.create = ii => new Xu({
      typeName: Bu.ZodNever,
      ...Ki(ii)
    });
    class Qu extends ci {
      _parse(ii) {
        if (this._getType(ii) !== Pi.undefined) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.void,
            received: ui.parsedType
          }), ti
        }
        return qi(ii.data)
      }
    }
    Qu.create = ii => new Qu({
      typeName: Bu.ZodVoid,
      ...Ki(ii)
    });
    class zu extends ci {
      _parse(ii) {
        const {
          ctx: ui,
          status: Ui
        } = this._processInputParams(ii), ei = this._def;
        if (ui.parsedType !== Pi.array) return si(ui, {
          code: Zi.invalid_type,
          expected: Pi.array,
          received: ui.parsedType
        }), ti;
        if (null !== ei.exactLength) {
          const ii = ui.data.length > ei.exactLength.value,
            Ri = ui.data.length < ei.exactLength.value;
          (ii || Ri) && (si(ui, {
            code: ii ? Zi.too_big : Zi.too_small,
            minimum: Ri ? ei.exactLength.value : void 0,
            maximum: ii ? ei.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: ei.exactLength.message
          }), Ui.iN())
        }
        if (null !== ei.minLength && ui.data.length < ei.minLength.value && (si(ui, {
            code: Zi.too_small,
            minimum: ei.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: ei.minLength.message
          }), Ui.iN()), null !== ei.maxLength && ui.data.length > ei.maxLength.value && (si(ui, {
            code: Zi.too_big,
            maximum: ei.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: ei.maxLength.message
          }), Ui.iN()), ui.common.async) return Promise.all([...ui.data].map(((ii, Ui) => ei.type._parseAsync(new Ni(ui, ii, ui.path, Ui))))).then((ii => Oi.mergeArray(Ui, ii)));
        const Ri = [...ui.data].map(((ii, Ui) => ei.type._parseSync(new Ni(ui, ii, ui.path, Ui))));
        return Oi.mergeArray(Ui, Ri)
      }
      get element() {
        return this._def.type
      }
      min(ii, ui) {
        return new zu({
          ...this._def,
          minLength: {
            value: ii,
            message: Hi.toString(ui)
          }
        })
      }
      max(ii, ui) {
        return new zu({
          ...this._def,
          maxLength: {
            value: ii,
            message: Hi.toString(ui)
          }
        })
      }
      length(ii, ui) {
        return new zu({
          ...this._def,
          exactLength: {
            value: ii,
            message: Hi.toString(ui)
          }
        })
      }
      nonempty(ii) {
        return this.min(1, ii)
      }
    }

    function Yu(ii) {
      if (ii instanceof du) {
        const ui = {};
        for (const Ui in ii.shape) {
          const ei = ii.shape[Ui];
          ui[Ui] = Ku.create(Yu(ei))
        }
        return new du({
          ...ii._def,
          shape: () => ui
        })
      }
      return ii instanceof zu ? new zu({
        ...ii._def,
        type: Yu(ii.element)
      }) : ii instanceof Ku ? Ku.create(Yu(ii.unwrap())) : ii instanceof cu ? cu.create(Yu(ii.unwrap())) : ii instanceof hu ? hu.create(ii.items.map((ii => Yu(ii)))) : ii
    }
    zu.create = (ii, ui) => new zu({
      type: ii,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Bu.ZodArray,
      ...Ki(ui)
    });
    class du extends ci {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ii = this._def.shape(),
          ui = Gi.objectKeys(ii);
        return this._cached = {
          shape: ii,
          keys: ui
        }
      }
      _parse(ii) {
        if (this._getType(ii) !== Pi.object) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.object,
            received: ui.parsedType
          }), ti
        }
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii), {
          shape: ei,
          keys: Ri
        } = this._getCached(), Wi = [];
        if (!(this._def.catchall instanceof Xu && "strip" === this._def.unknownKeys))
          for (const li in Ui.data) Ri.includes(li) || Wi.push(li);
        const mi = [];
        for (const li of Ri) {
          const ii = ei[li],
            ui = Ui.data[li];
          mi.push({
            key: {
              status: "valid",
              value: li
            },
            value: ii._parse(new Ni(Ui, ui, Ui.path, li)),
            alwaysSet: li in Ui.data
          })
        }
        if (this._def.catchall instanceof Xu) {
          const ii = this._def.unknownKeys;
          if ("passthrough" === ii)
            for (const ui of Wi) mi.push({
              key: {
                status: "valid",
                value: ui
              },
              value: {
                status: "valid",
                value: Ui.data[ui]
              }
            });
          else if ("strict" === ii) Wi.length > 0 && (si(Ui, {
            code: Zi.unrecognized_keys,
            keys: Wi
          }), ui.iN());
          else if ("strip" !== ii) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ii = this._def.catchall;
          for (const ui of Wi) {
            const ei = Ui.data[ui];
            mi.push({
              key: {
                status: "valid",
                value: ui
              },
              value: ii._parse(new Ni(Ui, ei, Ui.path, ui)),
              alwaysSet: ui in Ui.data
            })
          }
        }
        return Ui.common.async ? Promise.resolve().then((async () => {
          const ii = [];
          for (const ui of mi) {
            const Ui = await ui.key,
              ei = await ui.value;
            ii.push({
              key: Ui,
              value: ei,
              alwaysSet: ui.alwaysSet
            })
          }
          return ii
        })).then((ii => Oi.mergeObjectSync(ui, ii))) : Oi.mergeObjectSync(ui, mi)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ii) {
        return Hi.errToObj, new du({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ii ? {
            errorMap: (ui, Ui) => {
              var ei, Ri, Wi, mi;
              const li = null !== (Wi = null === (Ri = (ei = this._def).errorMap) || void 0 === Ri ? void 0 : Ri.call(ei, ui, Ui).message) && void 0 !== Wi ? Wi : Ui.defaultError;
              return "unrecognized_keys" === ui.code ? {
                message: null !== (mi = Hi.errToObj(ii).message) && void 0 !== mi ? mi : li
              } : {
                message: li
              }
            }
          } : {}
        })
      }
      strip() {
        return new du({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new du({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ii) {
        return new du({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ii
          })
        })
      }
      merge(ii) {
        return new du({
          unknownKeys: ii._def.unknownKeys,
          catchall: ii._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ii._def.shape()
          }),
          typeName: Bu.ZodObject
        })
      }
      setKey(ii, ui) {
        return this.augment({
          [ii]: ui
        })
      }
      catchall(ii) {
        return new du({
          ...this._def,
          catchall: ii
        })
      }
      wD(ii) {
        const ui = {};
        return Gi.objectKeys(ii).forEach((Ui => {
          ii[Ui] && this.shape[Ui] && (ui[Ui] = this.shape[Ui])
        })), new du({
          ...this._def,
          shape: () => ui
        })
      }
      omit(ii) {
        const ui = {};
        return Gi.objectKeys(this.shape).forEach((Ui => {
          ii[Ui] || (ui[Ui] = this.shape[Ui])
        })), new du({
          ...this._def,
          shape: () => ui
        })
      }
      deepPartial() {
        return Yu(this)
      }
      partial(ii) {
        const ui = {};
        return Gi.objectKeys(this.shape).forEach((Ui => {
          const ei = this.shape[Ui];
          ii && !ii[Ui] ? ui[Ui] = ei : ui[Ui] = ei.optional()
        })), new du({
          ...this._def,
          shape: () => ui
        })
      }
      required(ii) {
        const ui = {};
        return Gi.objectKeys(this.shape).forEach((Ui => {
          if (ii && !ii[Ui]) ui[Ui] = this.shape[Ui];
          else {
            let ii = this.shape[Ui];
            for (; ii instanceof Ku;) ii = ii._def.innerType;
            ui[Ui] = ii
          }
        })), new du({
          ...this._def,
          shape: () => ui
        })
      }
      keyof() {
        return Hu(Gi.objectKeys(this.shape))
      }
    }
    du.create = (ii, ui) => new du({
      shape: () => ii,
      unknownKeys: "strip",
      catchall: Xu.create(),
      typeName: Bu.ZodObject,
      ...Ki(ui)
    }), du.strictCreate = (ii, ui) => new du({
      shape: () => ii,
      unknownKeys: "strict",
      catchall: Xu.create(),
      typeName: Bu.ZodObject,
      ...Ki(ui)
    }), du.lazycreate = (ii, ui) => new du({
      shape: ii,
      unknownKeys: "strip",
      catchall: Xu.create(),
      typeName: Bu.ZodObject,
      ...Ki(ui)
    });
    class su extends ci {
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii), Ui = this._def.options;
        if (ui.common.async) return Promise.all(Ui.map((async ii => {
          const Ui = {
            ...ui,
            common: {
              ...ui.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ii._parseAsync({
              data: ui.data,
              path: ui.path,
              parent: Ui
            }),
            ctx: Ui
          }
        }))).then((function(ii) {
          for (const ui of ii)
            if ("valid" === ui.result.status) return ui.result;
          for (const ei of ii)
            if ("iN" === ei.result.status) return ui.common.issues.push(...ei.ctx.common.issues), ei.result;
          const Ui = ii.map((ii => new Xi(ii.ctx.common.issues)));
          return si(ui, {
            code: Zi.invalid_union,
            unionErrors: Ui
          }), ti
        }));
        {
          let ii;
          const ei = [];
          for (const Wi of Ui) {
            const Ui = {
                ...ui,
                common: {
                  ...ui.common,
                  issues: []
                },
                parent: null
              },
              Ri = Wi._parseSync({
                data: ui.data,
                path: ui.path,
                parent: Ui
              });
            if ("valid" === Ri.status) return Ri;
            "iN" !== Ri.status || ii || (ii = {
              result: Ri,
              ctx: Ui
            }), Ui.common.issues.length && ei.push(Ui.common.issues)
          }
          if (ii) return ui.common.issues.push(...ii.ctx.common.issues), ii.result;
          const Ri = ei.map((ii => new Xi(ii)));
          return si(ui, {
            code: Zi.invalid_union,
            unionErrors: Ri
          }), ti
        }
      }
      get options() {
        return this._def.options
      }
    }
    su.create = (ii, ui) => new su({
      options: ii,
      typeName: Bu.ZodUnion,
      ...Ki(ui)
    });
    const Ou = ii => ii instanceof nu ? Ou(ii.schema) : ii instanceof yu ? Ou(ii.innerType()) : ii instanceof Vu ? [ii.value] : ii instanceof Eu ? ii.options : ii instanceof fu ? Gi.objectValues(ii.enum) : ii instanceof ou ? Ou(ii._def.innerType) : ii instanceof Su ? [void 0] : ii instanceof Pu ? [null] : ii instanceof Ku ? [void 0, ...Ou(ii.unwrap())] : ii instanceof cu ? [null, ...Ou(ii.unwrap())] : ii instanceof Au || ii instanceof bu ? Ou(ii.unwrap()) : ii instanceof Fu ? Ou(ii._def.innerType) : [];
    class tu extends ci {
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii);
        if (ui.parsedType !== Pi.object) return si(ui, {
          code: Zi.invalid_type,
          expected: Pi.object,
          received: ui.parsedType
        }), ti;
        const Ui = this.discriminator,
          ei = ui.data[Ui],
          Ri = this.optionsMap.get(ei);
        return Ri ? ui.common.async ? Ri._parseAsync({
          data: ui.data,
          path: ui.path,
          parent: ui
        }) : Ri._parseSync({
          data: ui.data,
          path: ui.path,
          parent: ui
        }) : (si(ui, {
          code: Zi.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Ui]
        }), ti)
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
      static create(ii, ui, Ui) {
        const ei = new Map;
        for (const Ri of ui) {
          const ui = Ou(Ri.shape[ii]);
          if (!ui.length) throw new Error(`A discriminator value for key \`${ii}\` could not be extracted from all schema options`);
          for (const Ui of ui) {
            if (ei.has(Ui)) throw new Error(`Discriminator property ${String(ii)} has duplicate value ${String(Ui)}`);
            ei.set(Ui, Ri)
          }
        }
        return new tu({
          typeName: Bu.ZodDiscriminatedUnion,
          discriminator: ii,
          options: ui,
          optionsMap: ei,
          ...Ki(Ui)
        })
      }
    }

    function Tu(ii, ui) {
      const Ui = Di(ii),
        ei = Di(ui);
      if (ii === ui) return {
        valid: !0,
        data: ii
      };
      if (Ui === Pi.object && ei === Pi.object) {
        const Ui = Gi.objectKeys(ui),
          ei = Gi.objectKeys(ii).filter((ii => -1 !== Ui.indexOf(ii))),
          Ri = {
            ...ii,
            ...ui
          };
        for (const Wi of ei) {
          const Ui = Tu(ii[Wi], ui[Wi]);
          if (!Ui.valid) return {
            valid: !1
          };
          Ri[Wi] = Ui.data
        }
        return {
          valid: !0,
          data: Ri
        }
      }
      if (Ui === Pi.array && ei === Pi.array) {
        if (ii.length !== ui.length) return {
          valid: !1
        };
        const Ui = [];
        for (let ei = 0; ei < ii.length; ei++) {
          const Ri = Tu(ii[ei], ui[ei]);
          if (!Ri.valid) return {
            valid: !1
          };
          Ui.push(Ri.data)
        }
        return {
          valid: !0,
          data: Ui
        }
      }
      return Ui === Pi.date && ei === Pi.date && +ii === +ui ? {
        valid: !0,
        data: ii
      } : {
        valid: !1
      }
    }
    class qu extends ci {
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii), ei = (ii, ei) => {
          if (gi(ii) || gi(ei)) return ti;
          const Ri = Tu(ii.value, ei.value);
          return Ri.valid ? ((ri(ii) || ri(ei)) && ui.iN(), {
            status: ui.value,
            value: Ri.data
          }) : (si(Ui, {
            code: Zi.invalid_intersection_types
          }), ti)
        };
        return Ui.common.async ? Promise.all([this._def.left._parseAsync({
          data: Ui.data,
          path: Ui.path,
          parent: Ui
        }), this._def.right._parseAsync({
          data: Ui.data,
          path: Ui.path,
          parent: Ui
        })]).then((ii => {
          let [ui, Ui] = ii;
          return ei(ui, Ui)
        })) : ei(this._def.left._parseSync({
          data: Ui.data,
          path: Ui.path,
          parent: Ui
        }), this._def.right._parseSync({
          data: Ui.data,
          path: Ui.path,
          parent: Ui
        }))
      }
    }
    qu.create = (ii, ui, Ui) => new qu({
      left: ii,
      right: ui,
      typeName: Bu.ZodIntersection,
      ...Ki(Ui)
    });
    class hu extends ci {
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii);
        if (Ui.parsedType !== Pi.array) return si(Ui, {
          code: Zi.invalid_type,
          expected: Pi.array,
          received: Ui.parsedType
        }), ti;
        if (Ui.data.length < this._def.items.length) return si(Ui, {
          code: Zi.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ti;
        !this._def.rest && Ui.data.length > this._def.items.length && (si(Ui, {
          code: Zi.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ui.iN());
        const ei = [...Ui.data].map(((ii, ui) => {
          const ei = this._def.items[ui] || this._def.rest;
          return ei ? ei._parse(new Ni(Ui, ii, Ui.path, ui)) : null
        })).filter((ii => !!ii));
        return Ui.common.async ? Promise.all(ei).then((ii => Oi.mergeArray(ui, ii))) : Oi.mergeArray(ui, ei)
      }
      get items() {
        return this._def.items
      }
      rest(ii) {
        return new hu({
          ...this._def,
          rest: ii
        })
      }
    }
    hu.create = (ii, ui) => {
      if (!Array.isArray(ii)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new hu({
        items: ii,
        typeName: Bu.ZodTuple,
        rest: null,
        ...Ki(ui)
      })
    };
    class gu extends ci {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii);
        if (Ui.parsedType !== Pi.object) return si(Ui, {
          code: Zi.invalid_type,
          expected: Pi.object,
          received: Ui.parsedType
        }), ti;
        const ei = [],
          Ri = this._def.keyType,
          Wi = this._def.valueType;
        for (const mi in Ui.data) ei.push({
          key: Ri._parse(new Ni(Ui, mi, Ui.path, mi)),
          value: Wi._parse(new Ni(Ui, Ui.data[mi], Ui.path, mi)),
          alwaysSet: mi in Ui.data
        });
        return Ui.common.async ? Oi.mergeObjectAsync(ui, ei) : Oi.mergeObjectSync(ui, ei)
      }
      get element() {
        return this._def.valueType
      }
      static create(ii, ui, Ui) {
        return new gu(ui instanceof ci ? {
          keyType: ii,
          valueType: ui,
          typeName: Bu.ZodRecord,
          ...Ki(Ui)
        } : {
          keyType: Ru.create(),
          valueType: ii,
          typeName: Bu.ZodRecord,
          ...Ki(ui)
        })
      }
    }
    class ru extends ci {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii);
        if (Ui.parsedType !== Pi.map) return si(Ui, {
          code: Zi.invalid_type,
          expected: Pi.map,
          received: Ui.parsedType
        }), ti;
        const ei = this._def.keyType,
          Ri = this._def.valueType,
          Wi = [...Ui.data.entries()].map(((ii, ui) => {
            let [Wi, mi] = ii;
            return {
              key: ei._parse(new Ni(Ui, Wi, Ui.path, [ui, "key"])),
              value: Ri._parse(new Ni(Ui, mi, Ui.path, [ui, "value"]))
            }
          }));
        if (Ui.common.async) {
          const ii = new Map;
          return Promise.resolve().then((async () => {
            for (const Ui of Wi) {
              const ei = await Ui.key,
                Ri = await Ui.value;
              if ("aborted" === ei.status || "aborted" === Ri.status) return ti;
              "iN" !== ei.status && "iN" !== Ri.status || ui.iN(), ii.set(ei.value, Ri.value)
            }
            return {
              status: ui.value,
              value: ii
            }
          }))
        } {
          const ii = new Map;
          for (const Ui of Wi) {
            const ei = Ui.key,
              Ri = Ui.value;
            if ("aborted" === ei.status || "aborted" === Ri.status) return ti;
            "iN" !== ei.status && "iN" !== Ri.status || ui.iN(), ii.set(ei.value, Ri.value)
          }
          return {
            status: ui.value,
            value: ii
          }
        }
      }
    }
    ru.create = (ii, ui, Ui) => new ru({
      valueType: ui,
      keyType: ii,
      typeName: Bu.ZodMap,
      ...Ki(Ui)
    });
    class ku extends ci {
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii);
        if (Ui.parsedType !== Pi.set) return si(Ui, {
          code: Zi.invalid_type,
          expected: Pi.set,
          received: Ui.parsedType
        }), ti;
        const ei = this._def;
        null !== ei.minSize && Ui.data.size < ei.minSize.value && (si(Ui, {
          code: Zi.too_small,
          minimum: ei.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: ei.minSize.message
        }), ui.iN()), null !== ei.maxSize && Ui.data.size > ei.maxSize.value && (si(Ui, {
          code: Zi.too_big,
          maximum: ei.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: ei.maxSize.message
        }), ui.iN());
        const Ri = this._def.valueType;

        function Wi(ii) {
          const Ui = new Set;
          for (const ei of ii) {
            if ("aborted" === ei.status) return ti;
            "iN" === ei.status && ui.iN(), Ui.add(ei.value)
          }
          return {
            status: ui.value,
            value: Ui
          }
        }
        const mi = [...Ui.data.values()].map(((ii, ui) => Ri._parse(new Ni(Ui, ii, Ui.path, ui))));
        return Ui.common.async ? Promise.all(mi).then((ii => Wi(ii))) : Wi(mi)
      }
      min(ii, ui) {
        return new ku({
          ...this._def,
          minSize: {
            value: ii,
            message: Hi.toString(ui)
          }
        })
      }
      max(ii, ui) {
        return new ku({
          ...this._def,
          maxSize: {
            value: ii,
            message: Hi.toString(ui)
          }
        })
      }
      size(ii, ui) {
        return this.min(ii, ui).max(ii, ui)
      }
      nonempty(ii) {
        return this.min(1, ii)
      }
    }
    ku.create = (ii, ui) => new ku({
      valueType: ii,
      minSize: null,
      maxSize: null,
      typeName: Bu.ZodSet,
      ...Ki(ui)
    });
    class ju extends ci {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii);
        if (ui.parsedType !== Pi.function) return si(ui, {
          code: Zi.invalid_type,
          expected: Pi.function,
          received: ui.parsedType
        }), ti;

        function Ui(ii, Ui) {
          return di({
            data: ii,
            path: ui.path,
            errorMaps: [ui.common.contextualErrorMap, ui.schemaErrorMap, Yi(), Qi].filter((ii => !!ii)),
            issueData: {
              code: Zi.invalid_arguments,
              argumentsError: Ui
            }
          })
        }

        function ei(ii, Ui) {
          return di({
            data: ii,
            path: ui.path,
            errorMaps: [ui.common.contextualErrorMap, ui.schemaErrorMap, Yi(), Qi].filter((ii => !!ii)),
            issueData: {
              code: Zi.invalid_return_type,
              returnTypeError: Ui
            }
          })
        }
        const Ri = {
            errorMap: ui.common.contextualErrorMap
          },
          Wi = ui.data;
        if (this._def.returns instanceof Nu) {
          const ii = this;
          return qi((async function() {
            for (var ui = arguments.length, mi = new Array(ui), li = 0; li < ui; li++) mi[li] = arguments[li];
            const Gi = new Xi([]),
              Ii = await ii._def.args.parseAsync(mi, Ri).catch((ii => {
                throw Gi.addIssue(Ui(mi, ii)), Gi
              })),
              vi = await Reflect.apply(Wi, this, Ii);
            return await ii._def.returns._def.type.parseAsync(vi, Ri).catch((ii => {
              throw Gi.addIssue(ei(vi, ii)), Gi
            }))
          }))
        } {
          const ii = this;
          return qi((function() {
            for (var ui = arguments.length, mi = new Array(ui), li = 0; li < ui; li++) mi[li] = arguments[li];
            const Gi = ii._def.args.safeParse(mi, Ri);
            if (!Gi.success) throw new Xi([Ui(mi, Gi.error)]);
            const Ii = Reflect.apply(Wi, this, Gi.data),
              vi = ii._def.returns.safeParse(Ii, Ri);
            if (!vi.success) throw new Xi([ei(Ii, vi.error)]);
            return vi.data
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
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return new ju({
          ...this._def,
          args: hu.create(ui).rest(Zu.create())
        })
      }
      returns(ii) {
        return new ju({
          ...this._def,
          returns: ii
        })
      }
      implement(ii) {
        return this.parse(ii)
      }
      strictImplement(ii) {
        return this.parse(ii)
      }
      static create(ii, ui, Ui) {
        return new ju({
          args: ii || hu.create([]).rest(Zu.create()),
          returns: ui || Zu.create(),
          typeName: Bu.ZodFunction,
          ...Ki(Ui)
        })
      }
    }
    class nu extends ci {
      get schema() {
        return this._def.getter()
      }
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii);
        return this._def.getter()._parse({
          data: ui.data,
          path: ui.path,
          parent: ui
        })
      }
    }
    nu.create = (ii, ui) => new nu({
      getter: ii,
      typeName: Bu.ZodLazy,
      ...Ki(ui)
    });
    class Vu extends ci {
      _parse(ii) {
        if (ii.data !== this._def.value) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            received: ui.data,
            code: Zi.invalid_literal,
            expected: this._def.value
          }), ti
        }
        return {
          status: "valid",
          value: ii.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Hu(ii, ui) {
      return new Eu({
        values: ii,
        typeName: Bu.ZodEnum,
        ...Ki(ui)
      })
    }
    Vu.create = (ii, ui) => new Vu({
      value: ii,
      typeName: Bu.ZodLiteral,
      ...Ki(ui)
    });
    class Eu extends ci {
      constructor() {
        super(...arguments), Ei.set(this, void 0)
      }
      _parse(ii) {
        if ("string" !== typeof ii.data) {
          const ui = this._getOrReturnCtx(ii),
            Ui = this._def.values;
          return si(ui, {
            expected: Gi.joinValues(Ui),
            received: ui.parsedType,
            code: Zi.invalid_type
          }), ti
        }
        if (ni(this, Ei) || Vi(this, Ei, new Set(this._def.values)), !ni(this, Ei).has(ii.data)) {
          const ui = this._getOrReturnCtx(ii),
            Ui = this._def.values;
          return si(ui, {
            received: ui.data,
            code: Zi.invalid_enum_value,
            options: Ui
          }), ti
        }
        return qi(ii.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ii = {};
        for (const ui of this._def.values) ii[ui] = ui;
        return ii
      }
      get Values() {
        const ii = {};
        for (const ui of this._def.values) ii[ui] = ui;
        return ii
      }
      get Enum() {
        const ii = {};
        for (const ui of this._def.values) ii[ui] = ui;
        return ii
      }
      extract(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Eu.create(ii, {
          ...this._def,
          ...ui
        })
      }
      exclude(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Eu.create(this.options.filter((ui => !ii.includes(ui))), {
          ...this._def,
          ...ui
        })
      }
    }
    Ei = new WeakMap, Eu.create = Hu;
    class fu extends ci {
      constructor() {
        super(...arguments), fi.set(this, void 0)
      }
      _parse(ii) {
        const ui = Gi.getValidEnumValues(this._def.values),
          Ui = this._getOrReturnCtx(ii);
        if (Ui.parsedType !== Pi.string && Ui.parsedType !== Pi.number) {
          const ii = Gi.objectValues(ui);
          return si(Ui, {
            expected: Gi.joinValues(ii),
            received: Ui.parsedType,
            code: Zi.invalid_type
          }), ti
        }
        if (ni(this, fi) || Vi(this, fi, new Set(Gi.getValidEnumValues(this._def.values))), !ni(this, fi).has(ii.data)) {
          const ii = Gi.objectValues(ui);
          return si(Ui, {
            received: Ui.data,
            code: Zi.invalid_enum_value,
            options: ii
          }), ti
        }
        return qi(ii.data)
      }
      get enum() {
        return this._def.values
      }
    }
    fi = new WeakMap, fu.create = (ii, ui) => new fu({
      values: ii,
      typeName: Bu.ZodNativeEnum,
      ...Ki(ui)
    });
    class Nu extends ci {
      unwrap() {
        return this._def.type
      }
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii);
        if (ui.parsedType !== Pi.promise && !1 === ui.common.async) return si(ui, {
          code: Zi.invalid_type,
          expected: Pi.promise,
          received: ui.parsedType
        }), ti;
        const Ui = ui.parsedType === Pi.promise ? ui.data : Promise.resolve(ui.data);
        return qi(Ui.then((ii => this._def.type.parseAsync(ii, {
          path: ui.path,
          errorMap: ui.common.contextualErrorMap
        }))))
      }
    }
    Nu.create = (ii, ui) => new Nu({
      type: ii,
      typeName: Bu.ZodPromise,
      ...Ki(ui)
    });
    class yu extends ci {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Bu.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii), ei = this._def.effect || null, Ri = {
          addIssue: ii => {
            si(Ui, ii), ii.fatal ? ui.abort() : ui.iN()
          },
          get path() {
            return Ui.path
          }
        };
        if (Ri.addIssue = Ri.addIssue.bind(Ri), "preprocess" === ei.type) {
          const ii = ei.transform(Ui.data, Ri);
          if (Ui.common.async) return Promise.resolve(ii).then((async ii => {
            if ("aborted" === ui.value) return ti;
            const ei = await this._def.schema._parseAsync({
              data: ii,
              path: Ui.path,
              parent: Ui
            });
            return "aborted" === ei.status ? ti : "iN" === ei.status || "iN" === ui.value ? Ti(ei.value) : ei
          }));
          {
            if ("aborted" === ui.value) return ti;
            const ei = this._def.schema._parseSync({
              data: ii,
              path: Ui.path,
              parent: Ui
            });
            return "aborted" === ei.status ? ti : "iN" === ei.status || "iN" === ui.value ? Ti(ei.value) : ei
          }
        }
        if ("refinement" === ei.type) {
          const ii = ii => {
            const ui = ei.refinement(ii, Ri);
            if (Ui.common.async) return Promise.resolve(ui);
            if (ui instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ii
          };
          if (!1 === Ui.common.async) {
            const ei = this._def.schema._parseSync({
              data: Ui.data,
              path: Ui.path,
              parent: Ui
            });
            return "aborted" === ei.status ? ti : ("iN" === ei.status && ui.iN(), ii(ei.value), {
              status: ui.value,
              value: ei.value
            })
          }
          return this._def.schema._parseAsync({
            data: Ui.data,
            path: Ui.path,
            parent: Ui
          }).then((Ui => "aborted" === Ui.status ? ti : ("iN" === Ui.status && ui.iN(), ii(Ui.value).then((() => ({
            status: ui.value,
            value: Ui.value
          }))))))
        }
        if ("transform" === ei.type) {
          if (!1 === Ui.common.async) {
            const ii = this._def.schema._parseSync({
              data: Ui.data,
              path: Ui.path,
              parent: Ui
            });
            if (!ki(ii)) return ii;
            const Wi = ei.transform(ii.value, Ri);
            if (Wi instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: ui.value,
              value: Wi
            }
          }
          return this._def.schema._parseAsync({
            data: Ui.data,
            path: Ui.path,
            parent: Ui
          }).then((ii => ki(ii) ? Promise.resolve(ei.transform(ii.value, Ri)).then((ii => ({
            status: ui.value,
            value: ii
          }))) : ii))
        }
        Gi.assertNever(ei)
      }
    }
    yu.create = (ii, ui, Ui) => new yu({
      schema: ii,
      typeName: Bu.ZodEffects,
      effect: ui,
      ...Ki(Ui)
    }), yu.createWithPreprocess = (ii, ui, Ui) => new yu({
      schema: ui,
      effect: {
        type: "preprocess",
        transform: ii
      },
      typeName: Bu.ZodEffects,
      ...Ki(Ui)
    });
    class Ku extends ci {
      _parse(ii) {
        return this._getType(ii) === Pi.undefined ? qi(void 0) : this._def.innerType._parse(ii)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Ku.create = (ii, ui) => new Ku({
      innerType: ii,
      typeName: Bu.ZodOptional,
      ...Ki(ui)
    });
    class cu extends ci {
      _parse(ii) {
        return this._getType(ii) === Pi.null ? qi(null) : this._def.innerType._parse(ii)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    cu.create = (ii, ui) => new cu({
      innerType: ii,
      typeName: Bu.ZodNullable,
      ...Ki(ui)
    });
    class ou extends ci {
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii);
        let Ui = ui.data;
        return ui.parsedType === Pi.undefined && (Ui = this._def.defaultValue()), this._def.innerType._parse({
          data: Ui,
          path: ui.path,
          parent: ui
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    ou.create = (ii, ui) => new ou({
      innerType: ii,
      typeName: Bu.ZodDefault,
      defaultValue: "function" === typeof ui.default ? ui.default : () => ui.default,
      ...Ki(ui)
    });
    class Fu extends ci {
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii), Ui = {
          ...ui,
          common: {
            ...ui.common,
            issues: []
          }
        }, ei = this._def.innerType._parse({
          data: Ui.data,
          path: Ui.path,
          parent: {
            ...Ui
          }
        });
        return ji(ei) ? ei.then((ii => ({
          status: "valid",
          value: "valid" === ii.status ? ii.value : this._def.catchValue({
            get error() {
              return new Xi(Ui.common.issues)
            },
            input: Ui.data
          })
        }))) : {
          status: "valid",
          value: "valid" === ei.status ? ei.value : this._def.catchValue({
            get error() {
              return new Xi(Ui.common.issues)
            },
            input: Ui.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Fu.create = (ii, ui) => new Fu({
      innerType: ii,
      typeName: Bu.ZodCatch,
      catchValue: "function" === typeof ui.catch ? ui.catch : () => ui.catch,
      ...Ki(ui)
    });
    class xu extends ci {
      _parse(ii) {
        if (this._getType(ii) !== Pi.nan) {
          const ui = this._getOrReturnCtx(ii);
          return si(ui, {
            code: Zi.invalid_type,
            expected: Pi.nan,
            received: ui.parsedType
          }), ti
        }
        return {
          status: "valid",
          value: ii.data
        }
      }
    }
    xu.create = ii => new xu({
      typeName: Bu.ZodNaN,
      ...Ki(ii)
    });
    const au = Symbol("zod_brand");
    class Au extends ci {
      _parse(ii) {
        const {
          ctx: ui
        } = this._processInputParams(ii), Ui = ui.data;
        return this._def.type._parse({
          data: Ui,
          path: ui.path,
          parent: ui
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Mu extends ci {
      _parse(ii) {
        const {
          status: ui,
          ctx: Ui
        } = this._processInputParams(ii);
        if (Ui.common.async) {
          return (async () => {
            const ii = await this._def.in._parseAsync({
              data: Ui.data,
              path: Ui.path,
              parent: Ui
            });
            return "aborted" === ii.status ? ti : "iN" === ii.status ? (ui.iN(), Ti(ii.value)) : this._def.out._parseAsync({
              data: ii.value,
              path: Ui.path,
              parent: Ui
            })
          })()
        } {
          const ii = this._def.in._parseSync({
            data: Ui.data,
            path: Ui.path,
            parent: Ui
          });
          return "aborted" === ii.status ? ti : "iN" === ii.status ? (ui.iN(), {
            status: "iN",
            value: ii.value
          }) : this._def.out._parseSync({
            data: ii.value,
            path: Ui.path,
            parent: Ui
          })
        }
      }
      static create(ii, ui) {
        return new Mu({
          in: ii,
          out: ui,
          typeName: Bu.ZodPipeline
        })
      }
    }
    class bu extends ci {
      _parse(ii) {
        const ui = this._def.innerType._parse(ii),
          Ui = ii => (ki(ii) && (ii.value = Object.freeze(ii.value)), ii);
        return ji(ui) ? ui.then((ii => Ui(ii))) : Ui(ui)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Ju(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ui = arguments.length > 2 ? arguments[2] : void 0;
      return ii ? Du.create().superRefine(((ei, Ri) => {
        var Wi, mi;
        if (!ii(ei)) {
          const ii = "function" === typeof ui ? ui(ei) : "string" === typeof ui ? {
              message: ui
            } : ui,
            li = null === (mi = null !== (Wi = ii.fatal) && void 0 !== Wi ? Wi : Ui) || void 0 === mi || mi,
            Gi = "string" === typeof ii ? {
              message: ii
            } : ii;
          Ri.addIssue({
            code: "custom",
            ...Gi,
            fatal: li
          })
        }
      })) : Du.create()
    }
    bu.create = (ii, ui) => new bu({
      innerType: ii,
      typeName: Bu.ZodReadonly,
      ...Ki(ui)
    });
    const wu = {
      object: du.lazycreate
    };
    var Bu;
    ! function(ii) {
      ii.ZodString = "ZodString", ii.ZodNumber = "ZodNumber", ii.ZodNaN = "ZodNaN", ii.ZodBigInt = "ZodBigInt", ii.ZodBoolean = "ZodBoolean", ii.ZodDate = "ZodDate", ii.ZodSymbol = "ZodSymbol", ii.ZodUndefined = "ZodUndefined", ii.ZodNull = "ZodNull", ii.ZodAny = "ZodAny", ii.ZodUnknown = "ZodUnknown", ii.ZodNever = "ZodNever", ii.ZodVoid = "ZodVoid", ii.ZodArray = "ZodArray", ii.ZodObject = "ZodObject", ii.ZodUnion = "ZodUnion", ii.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ii.ZodIntersection = "ZodIntersection", ii.ZodTuple = "ZodTuple", ii.ZodRecord = "ZodRecord", ii.ZodMap = "ZodMap", ii.ZodSet = "ZodSet", ii.ZodFunction = "ZodFunction", ii.ZodLazy = "ZodLazy", ii.ZodLiteral = "ZodLiteral", ii.ZodEnum = "ZodEnum", ii.ZodEffects = "ZodEffects", ii.ZodNativeEnum = "ZodNativeEnum", ii.ZodOptional = "ZodOptional", ii.ZodNullable = "ZodNullable", ii.ZodDefault = "ZodDefault", ii.ZodCatch = "ZodCatch", ii.ZodPromise = "ZodPromise", ii.ZodBranded = "ZodBranded", ii.ZodPipeline = "ZodPipeline", ii.ZodReadonly = "ZodReadonly"
    }(Bu || (Bu = {}));
    const pu = Ru.create,
      Lu = mu.create,
      Cu = xu.create,
      iU = lu.create,
      uU = Gu.create,
      UU = Iu.create,
      eU = vu.create,
      RU = Su.create,
      WU = Pu.create,
      mU = Du.create,
      lU = Zu.create,
      GU = Xu.create,
      IU = Qu.create,
      vU = zu.create,
      SU = du.create,
      PU = du.strictCreate,
      DU = su.create,
      ZU = tu.create,
      XU = qu.create,
      QU = hu.create,
      zU = gu.create,
      YU = ru.create,
      dU = ku.create,
      sU = ju.create,
      OU = nu.create,
      tU = Vu.create,
      TU = Eu.create,
      qU = fu.create,
      hU = Nu.create,
      gU = yu.create,
      rU = Ku.create,
      kU = cu.create,
      jU = yu.createWithPreprocess,
      nU = Mu.create,
      VU = {
        string: ii => Ru.create({
          ...ii,
          coerce: !0
        }),
        number: ii => mu.create({
          ...ii,
          coerce: !0
        }),
        boolean: ii => Gu.create({
          ...ii,
          coerce: !0
        }),
        bigint: ii => lu.create({
          ...ii,
          coerce: !0
        }),
        date: ii => Iu.create({
          ...ii,
          coerce: !0
        })
      },
      HU = ti;
    var EU, fU = Object.freeze({
        __proto__: null,
        defaultErrorMap: Qi,
        setErrorMap: function(ii) {
          zi = ii
        },
        getErrorMap: Yi,
        makeIssue: di,
        EMPTY_PATH: [],
        addIssueToContext: si,
        ParseStatus: Oi,
        INVALID: ti,
        DIRTY: Ti,
        OK: qi,
        isAborted: gi,
        isDirty: ri,
        isValid: ki,
        isAsync: ji,
        get util() {
          return Gi
        },
        get objectUtil() {
          return Ii
        },
        ZodParsedType: Pi,
        getParsedType: Di,
        ZodType: ci,
        datetimeRegex: Uu,
        ZodString: Ru,
        ZodNumber: mu,
        ZodBigInt: lu,
        ZodBoolean: Gu,
        ZodDate: Iu,
        ZodSymbol: vu,
        ZodUndefined: Su,
        ZodNull: Pu,
        ZodAny: Du,
        ZodUnknown: Zu,
        ZodNever: Xu,
        ZodVoid: Qu,
        ZodArray: zu,
        ZodObject: du,
        ZodUnion: su,
        ZodDiscriminatedUnion: tu,
        ZodIntersection: qu,
        ZodTuple: hu,
        ZodRecord: gu,
        ZodMap: ru,
        ZodSet: ku,
        ZodFunction: ju,
        ZodLazy: nu,
        ZodLiteral: Vu,
        ZodEnum: Eu,
        ZodNativeEnum: fu,
        ZodPromise: Nu,
        ZodEffects: yu,
        ZodTransformer: yu,
        ZodOptional: Ku,
        ZodNullable: cu,
        ZodDefault: ou,
        ZodCatch: Fu,
        ZodNaN: xu,
        BRAND: au,
        ZodBranded: Au,
        ZodPipeline: Mu,
        ZodReadonly: bu,
        custom: Ju,
        Schema: ci,
        ZodSchema: ci,
        late: wu,
        get ZodFirstPartyTypeKind() {
          return Bu
        },
        coerce: VU,
        any: mU,
        array: vU,
        bigint: iU,
        boolean: uU,
        date: UU,
        discriminatedUnion: ZU,
        effect: gU,
        enum: TU,
        function: sU,
        instanceof: function(ii) {
          return Ju((ui => ui instanceof ii), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ii.name}`
          })
        },
        intersection: XU,
        lazy: OU,
        literal: tU,
        map: YU,
        nan: Cu,
        nativeEnum: qU,
        never: GU,
        null: WU,
        nullable: kU,
        number: Lu,
        object: SU,
        oboolean: () => uU().optional(),
        onumber: () => Lu().optional(),
        optional: rU,
        ostring: () => pu().optional(),
        pipeline: nU,
        preprocess: jU,
        promise: hU,
        record: zU,
        set: dU,
        strictObject: PU,
        string: pu,
        symbol: eU,
        transformer: gU,
        tuple: QU,
        undefined: RU,
        union: DU,
        unknown: lU,
        void: IU,
        NEVER: HU,
        ZodIssueCode: Zi,
        quotelessJson: ii => JSON.stringify(ii, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Xi
      }),
      NU = {
        exports: {}
      };
    var yU = (EU || (EU = 1, function(ii) {
        var ui = function(ii) {
          var Ui = 1e7,
            ei = 9007199254740992,
            Ri = Pi(ei),
            Wi = "0123456789abcdefghijklmnopqrstuvwxyz",
            mi = "function" === typeof BigInt;

          function li(ii, ui, Ui, ei) {
            return "undefined" === typeof ii ? li[0] : "undefined" === typeof ui || 10 === +ui && !Ui ? Ci(ii) : bi(ii, ui, Ui, ei)
          }

          function Gi(ii, ui) {
            this.value = ii, this.sign = ui, this.isSmall = !1
          }

          function Ii(ii) {
            this.value = ii, this.sign = ii < 0, this.isSmall = !0
          }

          function vi(ii) {
            this.value = ii
          }

          function Si(ii) {
            return -ei < ii && ii < ei
          }

          function Pi(ii) {
            return ii < 1e7 ? [ii] : ii < 1e14 ? [ii % 1e7, Math.floor(ii / 1e7)] : [ii % 1e7, Math.floor(ii / 1e7) % 1e7, Math.floor(ii / 1e14)]
          }

          function Di(ii) {
            Zi(ii);
            var ui = ii.length;
            if (ui < 4 && Vi(ii, Ri) < 0) switch (ui) {
              case 0:
                return 0;
              case 1:
                return ii[0];
              case 2:
                return ii[0] + ii[1] * Ui;
              default:
                return ii[0] + (ii[1] + ii[2] * Ui) * Ui
            }
            return ii
          }

          function Zi(ii) {
            for (var ui = ii.length; 0 === ii[--ui];);
            ii.length = ui + 1
          }

          function Xi(ii) {
            for (var ui = new Array(ii), Ui = -1; ++Ui < ii;) ui[Ui] = 0;
            return ui
          }

          function Qi(ii) {
            return ii > 0 ? Math.floor(ii) : Math.ceil(ii)
          }

          function zi(ii, ui) {
            var ei, Ri, Wi = ii.length,
              mi = ui.length,
              li = new Array(Wi),
              Gi = 0,
              Ii = Ui;
            for (Ri = 0; Ri < mi; Ri++) Gi = (ei = ii[Ri] + ui[Ri] + Gi) >= Ii ? 1 : 0, li[Ri] = ei - Gi * Ii;
            for (; Ri < Wi;) Gi = (ei = ii[Ri] + Gi) === Ii ? 1 : 0, li[Ri++] = ei - Gi * Ii;
            return Gi > 0 && li.push(Gi), li
          }

          function Yi(ii, ui) {
            return ii.length >= ui.length ? zi(ii, ui) : zi(ui, ii)
          }

          function di(ii, ui) {
            var ei, Ri, Wi = ii.length,
              mi = new Array(Wi),
              li = Ui;
            for (Ri = 0; Ri < Wi; Ri++) ei = ii[Ri] - li + ui, ui = Math.floor(ei / li), mi[Ri] = ei - ui * li, ui += 1;
            for (; ui > 0;) mi[Ri++] = ui % li, ui = Math.floor(ui / li);
            return mi
          }

          function si(ii, ui) {
            var ei, Ri, Wi = ii.length,
              mi = ui.length,
              li = new Array(Wi),
              Gi = 0,
              Ii = Ui;
            for (ei = 0; ei < mi; ei++)(Ri = ii[ei] - Gi - ui[ei]) < 0 ? (Ri += Ii, Gi = 1) : Gi = 0, li[ei] = Ri;
            for (ei = mi; ei < Wi; ei++) {
              if (!((Ri = ii[ei] - Gi) < 0)) {
                li[ei++] = Ri;
                break
              }
              Ri += Ii, li[ei] = Ri
            }
            for (; ei < Wi; ei++) li[ei] = ii[ei];
            return Zi(li), li
          }

          function Oi(ii, ui, ei) {
            var Ri, Wi, mi = ii.length,
              li = new Array(mi),
              vi = -ui,
              Si = Ui;
            for (Ri = 0; Ri < mi; Ri++) Wi = ii[Ri] + vi, vi = Math.floor(Wi / Si), Wi %= Si, li[Ri] = Wi < 0 ? Wi + Si : Wi;
            return "number" === typeof(li = Di(li)) ? (ei && (li = -li), new Ii(li)) : new Gi(li, ei)
          }

          function ti(ii, ui) {
            var ei, Ri, Wi, mi, li = ii.length,
              Gi = ui.length,
              Ii = Xi(li + Gi),
              vi = Ui;
            for (Wi = 0; Wi < li; ++Wi) {
              mi = ii[Wi];
              for (var Si = 0; Si < Gi; ++Si) ei = mi * ui[Si] + Ii[Wi + Si], Ri = Math.floor(ei / vi), Ii[Wi + Si] = ei - Ri * vi, Ii[Wi + Si + 1] += Ri
            }
            return Zi(Ii), Ii
          }

          function Ti(ii, ui) {
            var ei, Ri, Wi = ii.length,
              mi = new Array(Wi),
              li = Ui,
              Gi = 0;
            for (Ri = 0; Ri < Wi; Ri++) ei = ii[Ri] * ui + Gi, Gi = Math.floor(ei / li), mi[Ri] = ei - Gi * li;
            for (; Gi > 0;) mi[Ri++] = Gi % li, Gi = Math.floor(Gi / li);
            return mi
          }

          function qi(ii, ui) {
            for (var Ui = []; ui-- > 0;) Ui.push(0);
            return Ui.concat(ii)
          }

          function gi(ii, ui) {
            var Ui = Math.max(ii.length, ui.length);
            if (Ui <= 30) return ti(ii, ui);
            Ui = Math.ceil(Ui / 2);
            var ei = ii.slice(Ui),
              Ri = ii.slice(0, Ui),
              Wi = ui.slice(Ui),
              mi = ui.slice(0, Ui),
              li = gi(Ri, mi),
              Gi = gi(ei, Wi),
              Ii = gi(Yi(Ri, ei), Yi(mi, Wi)),
              vi = Yi(Yi(li, qi(si(si(Ii, li), Gi), Ui)), qi(Gi, 2 * Ui));
            return Zi(vi), vi
          }

          function ri(ii, ui, ei) {
            return new Gi(ii < Ui ? Ti(ui, ii) : ti(ui, Pi(ii)), ei)
          }

          function ki(ii) {
            var ui, ei, Ri, Wi, mi = ii.length,
              li = Xi(mi + mi),
              Gi = Ui;
            for (Ri = 0; Ri < mi; Ri++) {
              ei = 0 - (Wi = ii[Ri]) * Wi;
              for (var Ii = Ri; Ii < mi; Ii++) ui = Wi * ii[Ii] * 2 + li[Ri + Ii] + ei, ei = Math.floor(ui / Gi), li[Ri + Ii] = ui - ei * Gi;
              li[Ri + mi] = ei
            }
            return Zi(li), li
          }

          function ji(ii, ui) {
            var ei, Ri, Wi, mi, li = ii.length,
              Gi = Xi(li),
              Ii = Ui;
            for (Wi = 0, ei = li - 1; ei >= 0; --ei) Wi = (mi = Wi * Ii + ii[ei]) - (Ri = Qi(mi / ui)) * ui, Gi[ei] = 0 | Ri;
            return [Gi, 0 | Wi]
          }

          function ni(ii, ui) {
            var ei, Ri = Ci(ui);
            if (mi) return [new vi(ii.value / Ri.value), new vi(ii.value % Ri.value)];
            var Wi, Si = ii.value,
              zi = Ri.value;
            if (0 === zi) throw new Error("Cannot divide by zero");
            if (ii.isSmall) return Ri.isSmall ? [new Ii(Qi(Si / zi)), new Ii(Si % zi)] : [li[0], ii];
            if (Ri.isSmall) {
              if (1 === zi) return [ii, li[0]];
              if (-1 == zi) return [ii.negate(), li[0]];
              var Yi = Math.abs(zi);
              if (Yi < Ui) {
                Wi = Di((ei = ji(Si, Yi))[0]);
                var di = ei[1];
                return ii.sign && (di = -di), "number" === typeof Wi ? (ii.sign !== Ri.sign && (Wi = -Wi), [new Ii(Wi), new Ii(di)]) : [new Gi(Wi, ii.sign !== Ri.sign), new Ii(di)]
              }
              zi = Pi(Yi)
            }
            var Oi = Vi(Si, zi);
            if (-1 === Oi) return [li[0], ii];
            if (0 === Oi) return [li[ii.sign === Ri.sign ? 1 : -1], li[0]];
            ei = Si.length + zi.length <= 200 ? function(ii, ui) {
              var ei, Ri, Wi, mi, li, Gi, Ii, vi = ii.length,
                Si = ui.length,
                Pi = Ui,
                Zi = Xi(ui.length),
                Qi = ui[Si - 1],
                zi = Math.ceil(Pi / (2 * Qi)),
                Yi = Ti(ii, zi),
                di = Ti(ui, zi);
              for (Yi.length <= vi && Yi.push(0), di.push(0), Qi = di[Si - 1], Ri = vi - Si; Ri >= 0; Ri--) {
                for (ei = Pi - 1, Yi[Ri + Si] !== Qi && (ei = Math.floor((Yi[Ri + Si] * Pi + Yi[Ri + Si - 1]) / Qi)), Wi = 0, mi = 0, Gi = di.length, li = 0; li < Gi; li++) Wi += ei * di[li], Ii = Math.floor(Wi / Pi), mi += Yi[Ri + li] - (Wi - Ii * Pi), Wi = Ii, mi < 0 ? (Yi[Ri + li] = mi + Pi, mi = -1) : (Yi[Ri + li] = mi, mi = 0);
                for (; 0 !== mi;) {
                  for (ei -= 1, Wi = 0, li = 0; li < Gi; li++)(Wi += Yi[Ri + li] - Pi + di[li]) < 0 ? (Yi[Ri + li] = Wi + Pi, Wi = 0) : (Yi[Ri + li] = Wi, Wi = 1);
                  mi += Wi
                }
                Zi[Ri] = ei
              }
              return Yi = ji(Yi, zi)[0], [Di(Zi), Di(Yi)]
            }(Si, zi) : function(ii, ui) {
              for (var ei, Ri, Wi, mi, li, Gi = ii.length, Ii = ui.length, vi = [], Si = [], Pi = Ui; Gi;)
                if (Si.unshift(ii[--Gi]), Zi(Si), Vi(Si, ui) < 0) vi.push(0);
                else {
                  Wi = Si[(Ri = Si.length) - 1] * Pi + Si[Ri - 2], mi = ui[Ii - 1] * Pi + ui[Ii - 2], Ri > Ii && (Wi = (Wi + 1) * Pi), ei = Math.ceil(Wi / mi);
                  do {
                    if (Vi(li = Ti(ui, ei), Si) <= 0) break;
                    ei--
                  } while (ei);
                  vi.push(ei), Si = si(Si, li)
                } return vi.reverse(), [Di(vi), Di(Si)]
            }(Si, zi), Wi = ei[0];
            var ti = ii.sign !== Ri.sign,
              qi = ei[1],
              gi = ii.sign;
            return "number" === typeof Wi ? (ti && (Wi = -Wi), Wi = new Ii(Wi)) : Wi = new Gi(Wi, ti), "number" === typeof qi ? (gi && (qi = -qi), qi = new Ii(qi)) : qi = new Gi(qi, gi), [Wi, qi]
          }

          function Vi(ii, ui) {
            if (ii.length !== ui.length) return ii.length > ui.length ? 1 : -1;
            for (var Ui = ii.length - 1; Ui >= 0; Ui--)
              if (ii[Ui] !== ui[Ui]) return ii[Ui] > ui[Ui] ? 1 : -1;
            return 0
          }

          function Hi(ii) {
            var ui = ii.abs();
            return !ui.isUnit() && (!!(ui.equals(2) || ui.equals(3) || ui.equals(5)) || !(ui.isEven() || ui.isDivisibleBy(3) || ui.isDivisibleBy(5)) && (!!ui.lesser(49) || void 0))
          }

          function Ei(ii, Ui) {
            for (var ei, Ri, Wi, mi = ii.prev(), li = mi, Gi = 0; li.isEven();) li = li.divide(2), Gi++;
            ii: for (Ri = 0; Ri < Ui.length; Ri++)
              if (!ii.lesser(Ui[Ri]) && !(Wi = ui(Ui[Ri]).modPow(li, ii)).isUnit() && !Wi.equals(mi)) {
                for (ei = Gi - 1; 0 != ei; ei--) {
                  if ((Wi = Wi.square().mod(ii)).isUnit()) return !1;
                  if (Wi.equals(mi)) continue ii
                }
                return !1
              }
            return !0
          }
          Gi.prototype = Object.create(li.prototype), Ii.prototype = Object.create(li.prototype), vi.prototype = Object.create(li.prototype), Gi.prototype.add = function(ii) {
            var ui = Ci(ii);
            if (this.sign !== ui.sign) return this.subtract(ui.negate());
            var Ui = this.value,
              ei = ui.value;
            return ui.isSmall ? new Gi(di(Ui, Math.abs(ei)), this.sign) : new Gi(Yi(Ui, ei), this.sign)
          }, Gi.prototype.plus = Gi.prototype.add, Ii.prototype.add = function(ii) {
            var ui = Ci(ii),
              Ui = this.value;
            if (Ui < 0 !== ui.sign) return this.subtract(ui.negate());
            var ei = ui.value;
            if (ui.isSmall) {
              if (Si(Ui + ei)) return new Ii(Ui + ei);
              ei = Pi(Math.abs(ei))
            }
            return new Gi(di(ei, Math.abs(Ui)), Ui < 0)
          }, Ii.prototype.plus = Ii.prototype.add, vi.prototype.add = function(ii) {
            return new vi(this.value + Ci(ii).value)
          }, vi.prototype.plus = vi.prototype.add, Gi.prototype.subtract = function(ii) {
            var ui = Ci(ii);
            if (this.sign !== ui.sign) return this.add(ui.negate());
            var Ui = this.value,
              ei = ui.value;
            return ui.isSmall ? Oi(Ui, Math.abs(ei), this.sign) : function(ii, ui, Ui) {
              var ei;
              return Vi(ii, ui) >= 0 ? ei = si(ii, ui) : (ei = si(ui, ii), Ui = !Ui), "number" === typeof(ei = Di(ei)) ? (Ui && (ei = -ei), new Ii(ei)) : new Gi(ei, Ui)
            }(Ui, ei, this.sign)
          }, Gi.prototype.minus = Gi.prototype.subtract, Ii.prototype.subtract = function(ii) {
            var ui = Ci(ii),
              Ui = this.value;
            if (Ui < 0 !== ui.sign) return this.add(ui.negate());
            var ei = ui.value;
            return ui.isSmall ? new Ii(Ui - ei) : Oi(ei, Math.abs(Ui), Ui >= 0)
          }, Ii.prototype.minus = Ii.prototype.subtract, vi.prototype.subtract = function(ii) {
            return new vi(this.value - Ci(ii).value)
          }, vi.prototype.minus = vi.prototype.subtract, Gi.prototype.negate = function() {
            return new Gi(this.value, !this.sign)
          }, Ii.prototype.negate = function() {
            var ii = this.sign,
              ui = new Ii(-this.value);
            return ui.sign = !ii, ui
          }, vi.prototype.negate = function() {
            return new vi(-this.value)
          }, Gi.prototype.abs = function() {
            return new Gi(this.value, !1)
          }, Ii.prototype.abs = function() {
            return new Ii(Math.abs(this.value))
          }, vi.prototype.abs = function() {
            return new vi(this.value >= 0 ? this.value : -this.value)
          }, Gi.prototype.multiply = function(ii) {
            var ui, ei, Ri, Wi = Ci(ii),
              mi = this.value,
              Ii = Wi.value,
              vi = this.sign !== Wi.sign;
            if (Wi.isSmall) {
              if (0 === Ii) return li[0];
              if (1 === Ii) return this;
              if (-1 === Ii) return this.negate();
              if ((ui = Math.abs(Ii)) < Ui) return new Gi(Ti(mi, ui), vi);
              Ii = Pi(ui)
            }
            return ei = mi.length, Ri = Ii.length, new Gi(-.012 * ei - .012 * Ri + 15e-6 * ei * Ri > 0 ? gi(mi, Ii) : ti(mi, Ii), vi)
          }, Gi.prototype.times = Gi.prototype.multiply, Ii.prototype._multiplyBySmall = function(ii) {
            return Si(ii.value * this.value) ? new Ii(ii.value * this.value) : ri(Math.abs(ii.value), Pi(Math.abs(this.value)), this.sign !== ii.sign)
          }, Gi.prototype._multiplyBySmall = function(ii) {
            return 0 === ii.value ? li[0] : 1 === ii.value ? this : -1 === ii.value ? this.negate() : ri(Math.abs(ii.value), this.value, this.sign !== ii.sign)
          }, Ii.prototype.multiply = function(ii) {
            return Ci(ii)._multiplyBySmall(this)
          }, Ii.prototype.times = Ii.prototype.multiply, vi.prototype.multiply = function(ii) {
            return new vi(this.value * Ci(ii).value)
          }, vi.prototype.times = vi.prototype.multiply, Gi.prototype.square = function() {
            return new Gi(ki(this.value), !1)
          }, Ii.prototype.square = function() {
            var ii = this.value * this.value;
            return Si(ii) ? new Ii(ii) : new Gi(ki(Pi(Math.abs(this.value))), !1)
          }, vi.prototype.square = function(ii) {
            return new vi(this.value * this.value)
          }, Gi.prototype.divmod = function(ii) {
            var ui = ni(this, ii);
            return {
              quotient: ui[0],
              remainder: ui[1]
            }
          }, vi.prototype.divmod = Ii.prototype.divmod = Gi.prototype.divmod, Gi.prototype.divide = function(ii) {
            return ni(this, ii)[0]
          }, vi.prototype.over = vi.prototype.divide = function(ii) {
            return new vi(this.value / Ci(ii).value)
          }, Ii.prototype.over = Ii.prototype.divide = Gi.prototype.over = Gi.prototype.divide, Gi.prototype.mod = function(ii) {
            return ni(this, ii)[1]
          }, vi.prototype.mod = vi.prototype.remainder = function(ii) {
            return new vi(this.value % Ci(ii).value)
          }, Ii.prototype.remainder = Ii.prototype.mod = Gi.prototype.remainder = Gi.prototype.mod, Gi.prototype.pow = function(ii) {
            var ui, Ui, ei, Ri = Ci(ii),
              Wi = this.value,
              mi = Ri.value;
            if (0 === mi) return li[1];
            if (0 === Wi) return li[0];
            if (1 === Wi) return li[1];
            if (-1 === Wi) return Ri.isEven() ? li[1] : li[-1];
            if (Ri.sign) return li[0];
            if (!Ri.isSmall) throw new Error("The exponent " + Ri.toString() + " is too large.");
            if (this.isSmall && Si(ui = Math.pow(Wi, mi))) return new Ii(Qi(ui));
            for (Ui = this, ei = li[1]; !0 & mi && (ei = ei.times(Ui), --mi), 0 !== mi;) mi /= 2, Ui = Ui.square();
            return ei
          }, Ii.prototype.pow = Gi.prototype.pow, vi.prototype.pow = function(ii) {
            var ui = Ci(ii),
              Ui = this.value,
              ei = ui.value,
              Ri = BigInt(0),
              Wi = BigInt(1),
              mi = BigInt(2);
            if (ei === Ri) return li[1];
            if (Ui === Ri) return li[0];
            if (Ui === Wi) return li[1];
            if (Ui === BigInt(-1)) return ui.isEven() ? li[1] : li[-1];
            if (ui.isNegative()) return new vi(Ri);
            for (var Gi = this, Ii = li[1];
              (ei & Wi) === Wi && (Ii = Ii.times(Gi), --ei), ei !== Ri;) ei /= mi, Gi = Gi.square();
            return Ii
          }, Gi.prototype.modPow = function(ii, ui) {
            if (ii = Ci(ii), (ui = Ci(ui)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Ui = li[1],
              ei = this.mod(ui);
            for (ii.isNegative() && (ii = ii.multiply(li[-1]), ei = ei.modInv(ui)); ii.isPositive();) {
              if (ei.isZero()) return li[0];
              ii.isOdd() && (Ui = Ui.multiply(ei).mod(ui)), ii = ii.divide(2), ei = ei.square().mod(ui)
            }
            return Ui
          }, vi.prototype.modPow = Ii.prototype.modPow = Gi.prototype.modPow, Gi.prototype.compareAbs = function(ii) {
            var ui = Ci(ii),
              Ui = this.value,
              ei = ui.value;
            return ui.isSmall ? 1 : Vi(Ui, ei)
          }, Ii.prototype.compareAbs = function(ii) {
            var ui = Ci(ii),
              Ui = Math.abs(this.value),
              ei = ui.value;
            return ui.isSmall ? Ui === (ei = Math.abs(ei)) ? 0 : Ui > ei ? 1 : -1 : -1
          }, vi.prototype.compareAbs = function(ii) {
            var ui = this.value,
              Ui = Ci(ii).value;
            return (ui = ui >= 0 ? ui : -ui) === (Ui = Ui >= 0 ? Ui : -Ui) ? 0 : ui > Ui ? 1 : -1
          }, Gi.prototype.compare = function(ii) {
            if (ii === 1 / 0) return -1;
            if (ii === -1 / 0) return 1;
            var ui = Ci(ii),
              Ui = this.value,
              ei = ui.value;
            return this.sign !== ui.sign ? ui.sign ? 1 : -1 : ui.isSmall ? this.sign ? -1 : 1 : Vi(Ui, ei) * (this.sign ? -1 : 1)
          }, Gi.prototype.compareTo = Gi.prototype.compare, Ii.prototype.compare = function(ii) {
            if (ii === 1 / 0) return -1;
            if (ii === -1 / 0) return 1;
            var ui = Ci(ii),
              Ui = this.value,
              ei = ui.value;
            return ui.isSmall ? Ui == ei ? 0 : Ui > ei ? 1 : -1 : Ui < 0 !== ui.sign ? Ui < 0 ? -1 : 1 : Ui < 0 ? 1 : -1
          }, Ii.prototype.compareTo = Ii.prototype.compare, vi.prototype.compare = function(ii) {
            if (ii === 1 / 0) return -1;
            if (ii === -1 / 0) return 1;
            var ui = this.value,
              Ui = Ci(ii).value;
            return ui === Ui ? 0 : ui > Ui ? 1 : -1
          }, vi.prototype.compareTo = vi.prototype.compare, Gi.prototype.equals = function(ii) {
            return 0 === this.compare(ii)
          }, vi.prototype.eq = vi.prototype.equals = Ii.prototype.eq = Ii.prototype.equals = Gi.prototype.eq = Gi.prototype.equals, Gi.prototype.notEquals = function(ii) {
            return 0 !== this.compare(ii)
          }, vi.prototype.neq = vi.prototype.notEquals = Ii.prototype.neq = Ii.prototype.notEquals = Gi.prototype.neq = Gi.prototype.notEquals, Gi.prototype.greater = function(ii) {
            return this.compare(ii) > 0
          }, vi.prototype.gt = vi.prototype.greater = Ii.prototype.gt = Ii.prototype.greater = Gi.prototype.gt = Gi.prototype.greater, Gi.prototype.lesser = function(ii) {
            return this.compare(ii) < 0
          }, vi.prototype.lt = vi.prototype.lesser = Ii.prototype.lt = Ii.prototype.lesser = Gi.prototype.lt = Gi.prototype.lesser, Gi.prototype.greaterOrEquals = function(ii) {
            return this.compare(ii) >= 0
          }, vi.prototype.geq = vi.prototype.greaterOrEquals = Ii.prototype.geq = Ii.prototype.greaterOrEquals = Gi.prototype.geq = Gi.prototype.greaterOrEquals, Gi.prototype.lesserOrEquals = function(ii) {
            return this.compare(ii) <= 0
          }, vi.prototype.leq = vi.prototype.lesserOrEquals = Ii.prototype.leq = Ii.prototype.lesserOrEquals = Gi.prototype.leq = Gi.prototype.lesserOrEquals, Gi.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Ii.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, vi.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Gi.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Ii.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, vi.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Gi.prototype.isPositive = function() {
            return !this.sign
          }, Ii.prototype.isPositive = function() {
            return this.value > 0
          }, vi.prototype.isPositive = Ii.prototype.isPositive, Gi.prototype.isNegative = function() {
            return this.sign
          }, Ii.prototype.isNegative = function() {
            return this.value < 0
          }, vi.prototype.isNegative = Ii.prototype.isNegative, Gi.prototype.isUnit = function() {
            return !1
          }, Ii.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, vi.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Gi.prototype.isZero = function() {
            return !1
          }, Ii.prototype.isZero = function() {
            return 0 === this.value
          }, vi.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Gi.prototype.isDivisibleBy = function(ii) {
            var ui = Ci(ii);
            return !ui.isZero() && (!!ui.isUnit() || (0 === ui.compareAbs(2) ? this.isEven() : this.mod(ui).isZero()))
          }, vi.prototype.isDivisibleBy = Ii.prototype.isDivisibleBy = Gi.prototype.isDivisibleBy, Gi.prototype.isPrime = function(Ui) {
            var ei = Hi(this);
            if (ei !== ii) return ei;
            var Ri = this.abs(),
              Wi = Ri.bitLength();
            if (Wi <= 64) return Ei(Ri, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var mi = Math.log(2) * Wi.toJSNumber(), li = Math.ceil(!0 === Ui ? 2 * Math.pow(mi, 2) : mi), Gi = [], Ii = 0; Ii < li; Ii++) Gi.push(ui(Ii + 2));
            return Ei(Ri, Gi)
          }, vi.prototype.isPrime = Ii.prototype.isPrime = Gi.prototype.isPrime, Gi.prototype.isProbablePrime = function(Ui, ei) {
            var Ri = Hi(this);
            if (Ri !== ii) return Ri;
            for (var Wi = this.abs(), mi = Ui === ii ? 5 : Ui, li = [], Gi = 0; Gi < mi; Gi++) li.push(ui.randBetween(2, Wi.minus(2), ei));
            return Ei(Wi, li)
          }, vi.prototype.isProbablePrime = Ii.prototype.isProbablePrime = Gi.prototype.isProbablePrime, Gi.prototype.modInv = function(ii) {
            for (var Ui, ei, Ri, Wi = ui.zero, mi = ui.one, li = Ci(ii), Gi = this.abs(); !Gi.isZero();) Ui = li.divide(Gi), ei = Wi, Ri = li, Wi = mi, li = Gi, mi = ei.subtract(Ui.multiply(mi)), Gi = Ri.subtract(Ui.multiply(Gi));
            if (!li.isUnit()) throw new Error(this.toString() + " and " + ii.toString() + " are not co-prime");
            return -1 === Wi.compare(0) && (Wi = Wi.add(ii)), this.isNegative() ? Wi.negate() : Wi
          }, vi.prototype.modInv = Ii.prototype.modInv = Gi.prototype.modInv, Gi.prototype.next = function() {
            var ii = this.value;
            return this.sign ? Oi(ii, 1, this.sign) : new Gi(di(ii, 1), this.sign)
          }, Ii.prototype.next = function() {
            var ii = this.value;
            return ii + 1 < ei ? new Ii(ii + 1) : new Gi(Ri, !1)
          }, vi.prototype.next = function() {
            return new vi(this.value + BigInt(1))
          }, Gi.prototype.prev = function() {
            var ii = this.value;
            return this.sign ? new Gi(di(ii, 1), !0) : Oi(ii, 1, this.sign)
          }, Ii.prototype.prev = function() {
            var ii = this.value;
            return ii - 1 > -ei ? new Ii(ii - 1) : new Gi(Ri, !0)
          }, vi.prototype.prev = function() {
            return new vi(this.value - BigInt(1))
          };
          for (var fi = [1]; 2 * fi[fi.length - 1] <= Ui;) fi.push(2 * fi[fi.length - 1]);
          var Ni = fi.length,
            yi = fi[Ni - 1];

          function Ki(ii) {
            return Math.abs(ii) <= Ui
          }

          function ci(ii, Ui, ei) {
            Ui = Ci(Ui);
            for (var Ri = ii.isNegative(), Wi = Ui.isNegative(), mi = Ri ? ii.not() : ii, li = Wi ? Ui.not() : Ui, Gi = 0, Ii = 0, vi = null, Si = null, Pi = []; !mi.isZero() || !li.isZero();) Gi = (vi = ni(mi, yi))[1].toJSNumber(), Ri && (Gi = yi - 1 - Gi), Ii = (Si = ni(li, yi))[1].toJSNumber(), Wi && (Ii = yi - 1 - Ii), mi = vi[0], li = Si[0], Pi.push(ei(Gi, Ii));
            for (var Di = 0 !== ei(Ri ? 1 : 0, Wi ? 1 : 0) ? ui(-1) : ui(0), Zi = Pi.length - 1; Zi >= 0; Zi -= 1) Di = Di.multiply(yi).add(ui(Pi[Zi]));
            return Di
          }
          Gi.prototype.shiftLeft = function(ii) {
            var ui = Ci(ii).toJSNumber();
            if (!Ki(ui)) throw new Error(String(ui) + " is too large for shifting.");
            if (ui < 0) return this.shiftRight(-ui);
            var Ui = this;
            if (Ui.isZero()) return Ui;
            for (; ui >= Ni;) Ui = Ui.multiply(yi), ui -= Ni - 1;
            return Ui.multiply(fi[ui])
          }, vi.prototype.shiftLeft = Ii.prototype.shiftLeft = Gi.prototype.shiftLeft, Gi.prototype.shiftRight = function(ii) {
            var ui, Ui = Ci(ii).toJSNumber();
            if (!Ki(Ui)) throw new Error(String(Ui) + " is too large for shifting.");
            if (Ui < 0) return this.shiftLeft(-Ui);
            for (var ei = this; Ui >= Ni;) {
              if (ei.isZero() || ei.isNegative() && ei.isUnit()) return ei;
              ei = (ui = ni(ei, yi))[1].isNegative() ? ui[0].prev() : ui[0], Ui -= Ni - 1
            }
            return (ui = ni(ei, fi[Ui]))[1].isNegative() ? ui[0].prev() : ui[0]
          }, vi.prototype.shiftRight = Ii.prototype.shiftRight = Gi.prototype.shiftRight, Gi.prototype.not = function() {
            return this.negate().prev()
          }, vi.prototype.not = Ii.prototype.not = Gi.prototype.not, Gi.prototype.and = function(ii) {
            return ci(this, ii, (function(ii, ui) {
              return ii & ui
            }))
          }, vi.prototype.and = Ii.prototype.and = Gi.prototype.and, Gi.prototype.or = function(ii) {
            return ci(this, ii, (function(ii, ui) {
              return ii | ui
            }))
          }, vi.prototype.or = Ii.prototype.or = Gi.prototype.or, Gi.prototype.xor = function(ii) {
            return ci(this, ii, (function(ii, ui) {
              return ii ^ ui
            }))
          }, vi.prototype.xor = Ii.prototype.xor = Gi.prototype.xor;
          var oi = 1 << 30;

          function Fi(ii) {
            var ui = ii.value,
              ei = "number" === typeof ui ? ui | oi : "bigint" === typeof ui ? ui | BigInt(oi) : ui[0] + ui[1] * Ui | 1073758208;
            return ei & -ei
          }

          function xi(ii, Ui) {
            if (Ui.compareTo(ii) <= 0) {
              var ei = xi(ii, Ui.square(Ui)),
                Ri = ei.p,
                Wi = ei.e,
                mi = Ri.multiply(Ui);
              return mi.compareTo(ii) <= 0 ? {
                p: mi,
                e: 2 * Wi + 1
              } : {
                p: Ri,
                e: 2 * Wi
              }
            }
            return {
              p: ui(1),
              e: 0
            }
          }

          function ai(ii, ui) {
            return ii = Ci(ii), ui = Ci(ui), ii.greater(ui) ? ii : ui
          }

          function Ai(ii, ui) {
            return ii = Ci(ii), ui = Ci(ui), ii.lesser(ui) ? ii : ui
          }

          function Mi(ii, ui) {
            if (ii = Ci(ii).abs(), ui = Ci(ui).abs(), ii.equals(ui)) return ii;
            if (ii.isZero()) return ui;
            if (ui.isZero()) return ii;
            for (var Ui, ei, Ri = li[1]; ii.isEven() && ui.isEven();) Ui = Ai(Fi(ii), Fi(ui)), ii = ii.divide(Ui), ui = ui.divide(Ui), Ri = Ri.multiply(Ui);
            for (; ii.isEven();) ii = ii.divide(Fi(ii));
            do {
              for (; ui.isEven();) ui = ui.divide(Fi(ui));
              ii.greater(ui) && (ei = ui, ui = ii, ii = ei), ui = ui.subtract(ii)
            } while (!ui.isZero());
            return Ri.isUnit() ? ii : ii.multiply(Ri)
          }
          Gi.prototype.bitLength = function() {
            var ii = this;
            return ii.compareTo(ui(0)) < 0 && (ii = ii.negate().subtract(ui(1))), 0 === ii.compareTo(ui(0)) ? ui(0) : ui(xi(ii, ui(2)).e).add(ui(1))
          }, vi.prototype.bitLength = Ii.prototype.bitLength = Gi.prototype.bitLength;
          var bi = function(ii, ui, Ui, ei) {
            Ui = Ui || Wi, ii = String(ii), ei || (ii = ii.toLowerCase(), Ui = Ui.toLowerCase());
            var Ri, mi = ii.length,
              li = Math.abs(ui),
              Gi = {};
            for (Ri = 0; Ri < Ui.length; Ri++) Gi[Ui[Ri]] = Ri;
            for (Ri = 0; Ri < mi; Ri++)
              if ("-" !== (Si = ii[Ri]) && Si in Gi && Gi[Si] >= li) {
                if ("1" === Si && 1 === li) continue;
                throw new Error(Si + " is not a valid digit in base " + ui + ".")
              } ui = Ci(ui);
            var Ii = [],
              vi = "-" === ii[0];
            for (Ri = vi ? 1 : 0; Ri < ii.length; Ri++) {
              var Si;
              if ((Si = ii[Ri]) in Gi) Ii.push(Ci(Gi[Si]));
              else {
                if ("<" !== Si) throw new Error(Si + " is not a valid character");
                var Pi = Ri;
                do {
                  Ri++
                } while (">" !== ii[Ri] && Ri < ii.length);
                Ii.push(Ci(ii.slice(Pi + 1, Ri)))
              }
            }
            return Ji(Ii, ui, vi)
          };

          function Ji(ii, ui, Ui) {
            var ei, Ri = li[0],
              Wi = li[1];
            for (ei = ii.length - 1; ei >= 0; ei--) Ri = Ri.add(ii[ei].times(Wi)), Wi = Wi.times(ui);
            return Ui ? Ri.negate() : Ri
          }

          function wi(ii, Ui) {
            if ((Ui = ui(Ui)).isZero()) {
              if (ii.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Ui.equals(-1)) {
              if (ii.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ii.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ii.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var ei = Array.apply(null, Array(ii.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return ei.unshift([1]), {
                value: [].concat.apply([], ei),
                isNegative: !1
              }
            }
            var Ri = !1;
            if (ii.isNegative() && Ui.isPositive() && (Ri = !0, ii = ii.abs()), Ui.isUnit()) return ii.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ii.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Ri
            };
            for (var Wi, mi = [], li = ii; li.isNegative() || li.compareAbs(Ui) >= 0;) {
              Wi = li.divmod(Ui), li = Wi.quotient;
              var Gi = Wi.remainder;
              Gi.isNegative() && (Gi = Ui.minus(Gi).abs(), li = li.next()), mi.push(Gi.toJSNumber())
            }
            return mi.push(li.toJSNumber()), {
              value: mi.reverse(),
              isNegative: Ri
            }
          }

          function Bi(ii, ui, Ui) {
            var ei = wi(ii, ui);
            return (ei.isNegative ? "-" : "") + ei.value.map((function(ii) {
              return function(ii, ui) {
                return ii < (ui = ui || Wi).length ? ui[ii] : "<" + ii + ">"
              }(ii, Ui)
            })).join("")
          }

          function Li(ii) {
            if (Si(+ii)) {
              var ui = +ii;
              if (ui === Qi(ui)) return mi ? new vi(BigInt(ui)) : new Ii(ui);
              throw new Error("Invalid integer: " + ii)
            }
            var Ui = "-" === ii[0];
            Ui && (ii = ii.slice(1));
            var ei = ii.split(/e/i);
            if (ei.length > 2) throw new Error("Invalid integer: " + ei.join("e"));
            if (2 === ei.length) {
              var Ri = ei[1];
              if ("+" === Ri[0] && (Ri = Ri.slice(1)), (Ri = +Ri) !== Qi(Ri) || !Si(Ri)) throw new Error("Invalid integer: " + Ri + " is not a valid exponent.");
              var Wi = ei[0],
                li = Wi.indexOf(".");
              if (li >= 0 && (Ri -= Wi.length - li - 1, Wi = Wi.slice(0, li) + Wi.slice(li + 1)), Ri < 0) throw new Error("Cannot include negative exponent part for integers");
              ii = Wi += new Array(Ri + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ii)) throw new Error("Invalid integer: " + ii);
            if (mi) return new vi(BigInt(Ui ? "-" + ii : ii));
            for (var Pi = [], Di = ii.length, Xi = Di - 7; Di > 0;) Pi.push(+ii.slice(Xi, Di)), (Xi -= 7) < 0 && (Xi = 0), Di -= 7;
            return Zi(Pi), new Gi(Pi, Ui)
          }

          function Ci(ii) {
            return "number" === typeof ii ? function(ii) {
              if (mi) return new vi(BigInt(ii));
              if (Si(ii)) {
                if (ii !== Qi(ii)) throw new Error(ii + " is not an integer.");
                return new Ii(ii)
              }
              return Li(ii.toString())
            }(ii) : "string" === typeof ii ? Li(ii) : "bigint" === typeof ii ? new vi(ii) : ii
          }
          Gi.prototype.toArray = function(ii) {
            return wi(this, ii)
          }, Ii.prototype.toArray = function(ii) {
            return wi(this, ii)
          }, vi.prototype.toArray = function(ii) {
            return wi(this, ii)
          }, Gi.prototype.toString = function(ui, Ui) {
            if (ui === ii && (ui = 10), 10 !== ui || Ui) return Bi(this, ui, Ui);
            for (var ei, Ri = this.value, Wi = Ri.length, mi = String(Ri[--Wi]); --Wi >= 0;) ei = String(Ri[Wi]), mi += "0000000".slice(ei.length) + ei;
            return (this.sign ? "-" : "") + mi
          }, Ii.prototype.toString = function(ui, Ui) {
            return ui === ii && (ui = 10), 10 != ui || Ui ? Bi(this, ui, Ui) : String(this.value)
          }, vi.prototype.toString = Ii.prototype.toString, vi.prototype.toJSON = Gi.prototype.toJSON = Ii.prototype.toJSON = function() {
            return this.toString()
          }, Gi.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Gi.prototype.toJSNumber = Gi.prototype.valueOf, Ii.prototype.valueOf = function() {
            return this.value
          }, Ii.prototype.toJSNumber = Ii.prototype.valueOf, vi.prototype.valueOf = vi.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var iu = 0; iu < 1e3; iu++) li[iu] = Ci(iu), iu > 0 && (li[-iu] = Ci(-iu));
          return li.one = li[1], li.zero = li[0], li.minusOne = li[-1], li.max = ai, li.min = Ai, li.gcd = Mi, li.lcm = function(ii, ui) {
            return ii = Ci(ii).abs(), ui = Ci(ui).abs(), ii.divide(Mi(ii, ui)).multiply(ui)
          }, li.isInstance = function(ii) {
            return ii instanceof Gi || ii instanceof Ii || ii instanceof vi
          }, li.randBetween = function(ii, ui, ei) {
            ii = Ci(ii), ui = Ci(ui);
            var Ri = ei || Math.random,
              Wi = Ai(ii, ui),
              mi = ai(ii, ui).subtract(Wi).add(1);
            if (mi.isSmall) return Wi.add(Math.floor(Ri() * mi));
            for (var Gi = wi(mi, Ui).value, Ii = [], vi = !0, Si = 0; Si < Gi.length; Si++) {
              var Pi = vi ? Gi[Si] + (Si + 1 < Gi.length ? Gi[Si + 1] / Ui : 0) : Ui,
                Di = Qi(Ri() * Pi);
              Ii.push(Di), Di < Gi[Si] && (vi = !1)
            }
            return Wi.add(li.fromArray(Ii, Ui, !1))
          }, li.fromArray = function(ii, ui, Ui) {
            return Ji(ii.map(Ci), Ci(ui || 10), Ui)
          }, li
        }();
        ii.hasOwnProperty("exports") && (ii.exports = ui)
      }(NU)), NU.exports),
      KU = Wi(yU);

    function cU(ii, ui, Ui) {
      let ei = 0;
      for (let Ri = 0; Ri < Ui; Ri++) {
        const Ui = ii[ui + Ri];
        if (void 0 === Ui) break;
        ei += Ui * 16 ** Ri
      }
      return ei
    }

    function oU(ii) {
      const ui = [];
      for (let Ui = 0; Ui < ii.length; Ui++) {
        let ei = Number(ii[Ui]);
        for (let ii = 0; ei || ii < ui.length; ii++) ei += 10 * (ui[ii] || 0), ui[ii] = ei % 16, ei = (ei - ui[ii]) / 16
      }
      return ui
    }
    class FU {
      static fromString(ii) {
        return new FU(function(ii) {
          const ui = oU(ii),
            Ui = Array(4);
          for (let ei = 0; ei < 4; ei++) Ui[3 - ei] = cU(ui, 4 * ei, 4);
          return Ui
        }(ii), ii)
      }
      static fromBit(ii) {
        const ui = Array(4),
          Ui = Math.floor(ii / 16);
        for (let ei = 0; ei < 4; ei++) ui[3 - ei] = ei === Ui ? 1 << ii - 16 * Ui : 0;
        return new FU(ui)
      }
      constructor(ii, ui) {
        this.parts = ii, this.str = ui
      }
      and(ii) {
        let {
          parts: ui
        } = ii;
        return new FU(this.parts.map(((ii, Ui) => ii & ui[Ui])))
      }
      or(ii) {
        let {
          parts: ui
        } = ii;
        return new FU(this.parts.map(((ii, Ui) => ii | ui[Ui])))
      }
      xor(ii) {
        let {
          parts: ui
        } = ii;
        return new FU(this.parts.map(((ii, Ui) => ii ^ ui[Ui])))
      }
      not() {
        return new FU(this.parts.map((ii => ~ii)))
      }
      equals(ii) {
        let {
          parts: ui
        } = ii;
        return this.parts.every(((ii, Ui) => ii === ui[Ui]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ii = new Array(16);
        return this.parts.forEach(((ui, Ui) => {
          const ei = oU(ui.toString());
          for (let Ri = 0; Ri < 4; Ri++) ii[Ri + 4 * Ui] = ei[3 - Ri] || 0
        })), this.str = KU.fromArray(ii, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const xU = function() {
      try {
        return BigInt, !0
      } catch (ii) {
        return !1
      }
    }();
    xU && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const aU = {},
      AU = xU ? function(ii) {
        return BigInt(ii)
      } : function(ii) {
        return ii instanceof FU ? ii : ("number" === typeof ii && (ii = ii.toString()), null != aU[ii] || (aU[ii] = FU.fromString(ii)), aU[ii])
      },
      MU = AU(0),
      bU = xU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU)
      } : function() {
        let ii = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU).and(ii)
      },
      JU = xU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU)
      } : function() {
        let ii = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU).or(ii)
      },
      wU = xU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU)
      } : function() {
        let ii = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU).xor(ii)
      },
      BU = xU ? function(ii, ui) {
        return ii === ui
      } : function(ii, ui) {
        return null == ii || null == ui ? ii == ui : ii.equals(ui)
      };
    var pU, LU, CU, ie, ue = {
      combine: function() {
        let ii = arguments.length <= 0 ? void 0 : arguments[0];
        for (let ui = 1; ui < arguments.length; ui++) ii = JU(ii, ui < 0 || arguments.length <= ui ? void 0 : arguments[ui]);
        return ii
      },
      add: function(ii, ui) {
        return ui === MU ? ii : JU(ii, ui)
      },
      remove: function(ii, ui) {
        return ui === MU ? ii : wU(ii, bU(ii, ui))
      },
      filter: bU,
      invert: xU ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MU).not()
      },
      has: function(ii, ui) {
        return BU(bU(ii, ui), ui)
      },
      hasAny: function(ii, ui) {
        return !BU(bU(ii, ui), MU)
      },
      equals: BU,
      deserialize: AU,
      getFlag: xU ? function(ii) {
        return BigInt(1) << BigInt(ii)
      } : function(ii) {
        return FU.fromBit(ii)
      }
    };
    ! function(ii) {
      ii[ii.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ii[ii.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ii[ii.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ii[ii.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ii[ii.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ii[ii.RATELIMITED = 4002] = "RATELIMITED", ii[ii.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ii[ii.INVALID_VERSION = 4004] = "INVALID_VERSION", ii[ii.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(pU || (pU = {})),
    function(ii) {
      ii[ii.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ii[ii.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ii[ii.INVALID_GUILD = 4003] = "INVALID_GUILD", ii[ii.INVALID_EVENT = 4004] = "INVALID_EVENT", ii[ii.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ii[ii.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ii[ii.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ii[ii.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ii[ii.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ii[ii.INVALID_USER = 4010] = "INVALID_USER"
    }(LU || (LU = {})),
    function(ii) {
      ii.LANDSCAPE = "landscape", ii.PORTRAIT = "portrait"
    }(CU || (CU = {})),
    function(ii) {
      ii.MOBILE = "mobile", ii.DESKTOP = "desktop"
    }(ie || (ie = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: ue.getFlag(0),
      KICK_MEMBERS: ue.getFlag(1),
      BAN_MEMBERS: ue.getFlag(2),
      ADMINISTRATOR: ue.getFlag(3),
      MANAGE_CHANNELS: ue.getFlag(4),
      MANAGE_GUILD: ue.getFlag(5),
      ADD_REACTIONS: ue.getFlag(6),
      VIEW_AUDIT_LOG: ue.getFlag(7),
      PRIORITY_SPEAKER: ue.getFlag(8),
      STREAM: ue.getFlag(9),
      VIEW_CHANNEL: ue.getFlag(10),
      SEND_MESSAGES: ue.getFlag(11),
      SEND_TTS_MESSAGES: ue.getFlag(12),
      MANAGE_MESSAGES: ue.getFlag(13),
      EMBED_LINKS: ue.getFlag(14),
      ATTACH_FILES: ue.getFlag(15),
      READ_MESSAGE_HISTORY: ue.getFlag(16),
      MENTION_EVERYONE: ue.getFlag(17),
      USE_EXTERNAL_EMOJIS: ue.getFlag(18),
      VIEW_GUILD_INSIGHTS: ue.getFlag(19),
      CONNECT: ue.getFlag(20),
      SPEAK: ue.getFlag(21),
      MUTE_MEMBERS: ue.getFlag(22),
      DEAFEN_MEMBERS: ue.getFlag(23),
      MOVE_MEMBERS: ue.getFlag(24),
      USE_VAD: ue.getFlag(25),
      CHANGE_NICKNAME: ue.getFlag(26),
      MANAGE_NICKNAMES: ue.getFlag(27),
      MANAGE_ROLES: ue.getFlag(28),
      MANAGE_WEBHOOKS: ue.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: ue.getFlag(30),
      USE_APPLICATION_COMMANDS: ue.getFlag(31),
      REQUEST_TO_SPEAK: ue.getFlag(32),
      MANAGE_EVENTS: ue.getFlag(33),
      MANAGE_THREADS: ue.getFlag(34),
      CREATE_PUBLIC_THREADS: ue.getFlag(35),
      CREATE_PRIVATE_THREADS: ue.getFlag(36),
      USE_EXTERNAL_STICKERS: ue.getFlag(37),
      SEND_MESSAGES_IN_THREADS: ue.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: ue.getFlag(39),
      MODERATE_MEMBERS: ue.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: ue.getFlag(41),
      USE_SOUNDBOARD: ue.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: ue.getFlag(43),
      CREATE_EVENTS: ue.getFlag(44),
      USE_EXTERNAL_SOUNDS: ue.getFlag(45),
      SEND_VOICE_MESSAGES: ue.getFlag(46),
      SEND_POLLS: ue.getFlag(49),
      USE_EXTERNAL_APPS: ue.getFlag(50)
    });

    function Ue(ii) {
      return jU((ui => {
        var Ui;
        const [ei] = null !== (Ui = Object.entries(ii).find((ii => {
          let [, Ui] = ii;
          return Ui === ui
        }))) && void 0 !== Ui ? Ui : [];
        return null != ui && void 0 === ei ? ii.UNHANDLED : ui
      }), pu().or(Lu()))
    }

    function ee(ii) {
      const ui = Ju().transform((ui => {
        const Ui = ii.safeParse(ui);
        return Ui.success ? Ui.data : ii._def.defaultValue()
      }));
      return ui.overlayType = ii, ui
    }
    const Re = fU.object({
        image_url: fU.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      We = fU.object({
        mediaUrl: fU.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      me = fU.object({
        access_token: fU.union([fU.string(), fU.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      le = fU.object({
        access_token: fU.string(),
        user: fU.object({
          username: fU.string(),
          discriminator: fU.string(),
          id: fU.string(),
          avatar: fU.union([fU.string(), fU.null()]).optional(),
          public_flags: fU.number(),
          global_name: fU.union([fU.string(), fU.null()]).optional()
        }),
        scopes: fU.array(ee(fU.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(fU.literal(-1)).default(-1))),
        expires: fU.string(),
        application: fU.object({
          description: fU.string(),
          icon: fU.union([fU.string(), fU.null()]).optional(),
          id: fU.string(),
          rpc_origins: fU.array(fU.string()).optional(),
          name: fU.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Ge = fU.object({
        participants: fU.array(fU.object({
          id: fU.string(),
          username: fU.string(),
          global_name: fU.union([fU.string(), fU.null()]).optional(),
          discriminator: fU.string(),
          avatar: fU.union([fU.string(), fU.null()]).optional(),
          flags: fU.number(),
          bot: fU.boolean(),
          avatar_decoration_data: fU.union([fU.object({
            asset: fU.union([fU.string(), fU.null()]).optional(),
            skuId: fU.string().optional(),
            expiresAt: fU.number().optional()
          }), fU.null()]).optional(),
          premium_type: fU.union([fU.number(), fU.null()]).optional(),
          nickname: fU.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Ie = fU.object({
        command: fU.string(),
        options: fU.array(fU.object({
          name: fU.string(),
          value: fU.string()
        })).optional(),
        content: fU.string().max(2e3).optional(),
        require_launch_channel: fU.boolean().optional(),
        preview_image: fU.object({
          height: fU.number(),
          url: fU.string(),
          width: fU.number()
        }).optional(),
        components: fU.array(fU.object({
          type: fU.literal(1),
          components: fU.array(fU.object({
            type: fU.literal(2),
            style: fU.number().gte(1).lte(5),
            label: fU.string().max(80).optional(),
            custom_id: fU.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: fU.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      ve = fU.object({
        success: fU.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Se = fU.object({
        custom_id: fU.string().max(64).optional(),
        message: fU.string().max(1e3),
        link_id: fU.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Pe = fU.object({
        success: fU.boolean(),
        didCopyLink: fU.boolean(),
        didSendMessage: fU.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      De = fU.object({
        relationships: fU.array(fU.object({
          type: fU.number(),
          user: fU.object({
            id: fU.string(),
            username: fU.string(),
            global_name: fU.union([fU.string(), fU.null()]).optional(),
            discriminator: fU.string(),
            avatar: fU.union([fU.string(), fU.null()]).optional(),
            flags: fU.number(),
            bot: fU.boolean(),
            avatar_decoration_data: fU.union([fU.object({
              asset: fU.union([fU.string(), fU.null()]).optional(),
              skuId: fU.string().optional(),
              expiresAt: fU.number().optional()
            }), fU.null()]).optional(),
            premium_type: fU.union([fU.number(), fU.null()]).optional()
          }),
          presence: fU.object({
            status: fU.string(),
            activity: fU.union([fU.object({
              session_id: fU.string().optional(),
              type: fU.number().optional(),
              name: fU.string(),
              url: fU.union([fU.string(), fU.null()]).optional(),
              application_id: fU.string().optional(),
              status_display_type: fU.number().optional(),
              state: fU.string().optional(),
              state_url: fU.string().optional(),
              details: fU.string().optional(),
              details_url: fU.string().optional(),
              emoji: fU.union([fU.object({
                name: fU.string(),
                id: fU.union([fU.string(), fU.null()]).optional(),
                animated: fU.union([fU.boolean(), fU.null()]).optional()
              }), fU.null()]).optional(),
              assets: fU.object({
                large_image: fU.string().optional(),
                large_text: fU.string().optional(),
                large_url: fU.string().optional(),
                small_image: fU.string().optional(),
                small_text: fU.string().optional(),
                small_url: fU.string().optional()
              }).optional(),
              timestamps: fU.object({
                start: fU.number().optional(),
                end: fU.number().optional()
              }).optional(),
              party: fU.object({
                id: fU.string().optional(),
                size: fU.array(fU.number()).min(2).max(2).optional(),
                privacy: fU.number().optional()
              }).optional(),
              secrets: fU.object({
                match: fU.string().optional(),
                join: fU.string().optional()
              }).optional(),
              sync_id: fU.string().optional(),
              created_at: fU.number().optional(),
              instance: fU.boolean().optional(),
              flags: fU.number().optional(),
              metadata: fU.object({}).optional(),
              platform: fU.string().optional(),
              supported_platforms: fU.array(fU.string()).optional(),
              buttons: fU.array(fU.string()).optional(),
              hangStatus: fU.string().optional()
            }), fU.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Ze = fU.object({
        user_id: fU.string(),
        content: fU.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Xe = fU.object({
        id: fU.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Qe = fU.union([fU.object({
        id: fU.string(),
        username: fU.string(),
        global_name: fU.union([fU.string(), fU.null()]).optional(),
        discriminator: fU.string(),
        avatar: fU.union([fU.string(), fU.null()]).optional(),
        flags: fU.number(),
        bot: fU.boolean(),
        avatar_decoration_data: fU.union([fU.object({
          asset: fU.union([fU.string(), fU.null()]).optional(),
          skuId: fU.string().optional(),
          expiresAt: fU.number().optional()
        }), fU.null()]).optional(),
        premium_type: fU.union([fU.number(), fU.null()]).optional()
      }), fU.null()]),
      ze = fU.object({
        quest_id: fU.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Ye = fU.object({
        quest_id: fU.string(),
        is_enrolled: fU.boolean(),
        enrolled_at: fU.union([fU.string(), fU.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      de = fU.object({
        quest_id: fU.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      se = fU.object({
        success: fU.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Oe = fU.object({
        quest_id: fU.string(),
        enrolled_at: fU.union([fU.string(), fU.null()]).optional(),
        completed_at: fU.union([fU.string(), fU.null()]).optional(),
        external_cta_url: fU.string()
      }).describe('Response for "GET_QUEST" Command'),
      te = fU.object({
        ticket: fU.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Te;
    ! function(ii) {
      ii.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ii.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ii.AUTHENTICATE = "AUTHENTICATE", ii.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ii.SHARE_INTERACTION = "SHARE_INTERACTION", ii.SHARE_LINK = "SHARE_LINK", ii.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ii.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ii.GET_USER = "GET_USER", ii.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ii.QUEST_START_TIMER = "QUEST_START_TIMER", ii.GET_QUEST = "GET_QUEST", ii.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Te || (Te = {}));
    const qe = fU.object({}).optional().nullable(),
      he = fU.void(),
      ge = {
        [Te.INITIATE_IMAGE_UPLOAD]: {
          request: he,
          response: Re
        },
        [Te.OPEN_SHARE_MOMENT_DIALOG]: {
          request: We,
          response: qe
        },
        [Te.AUTHENTICATE]: {
          request: me,
          response: le
        },
        [Te.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: he,
          response: Ge
        },
        [Te.SHARE_INTERACTION]: {
          request: Ie,
          response: ve
        },
        [Te.SHARE_LINK]: {
          request: Se,
          response: Pe
        },
        [Te.GET_RELATIONSHIPS]: {
          request: he,
          response: De
        },
        [Te.INVITE_USER_EMBEDDED]: {
          request: Ze,
          response: qe
        },
        [Te.GET_USER]: {
          request: Xe,
          response: Qe
        },
        [Te.GET_QUEST_ENROLLMENT_STATUS]: {
          request: ze,
          response: Ye
        },
        [Te.QUEST_START_TIMER]: {
          request: de,
          response: se
        },
        [Te.GET_QUEST]: {
          request: he,
          response: Oe
        },
        [Te.REQUEST_PROXY_TICKET_REFRESH]: {
          request: he,
          response: te
        }
      },
      re = "DISPATCH";
    var ke;
    ! function(ii) {
      ii.AUTHORIZE = "AUTHORIZE", ii.GET_GUILDS = "GET_GUILDS", ii.GET_GUILD = "GET_GUILD", ii.GET_CHANNEL = "GET_CHANNEL", ii.GET_CHANNELS = "GET_CHANNELS", ii.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ii.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ii.SUBSCRIBE = "SUBSCRIBE", ii.UNSUBSCRIBE = "UNSUBSCRIBE", ii.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ii.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ii.SET_ACTIVITY = "SET_ACTIVITY", ii.GET_SKUS = "GET_SKUS", ii.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ii.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ii.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ii.START_PURCHASE = "START_PURCHASE", ii.SET_CONFIG = "SET_CONFIG", ii.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ii.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ii.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ii.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ii.CAPTURE_LOG = "CAPTURE_LOG", ii.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ii.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ii.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ii.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ii.AUTHENTICATE = "AUTHENTICATE", ii.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ii.GET_QUEST = "GET_QUEST", ii.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ii.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ii.GET_USER = "GET_USER", ii.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ii.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ii.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ii.QUEST_START_TIMER = "QUEST_START_TIMER", ii.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ii.SHARE_INTERACTION = "SHARE_INTERACTION", ii.SHARE_LINK = "SHARE_LINK"
    }(ke || (ke = {}));
    const je = SU({
        cmd: pu(),
        data: lU(),
        evt: WU(),
        nonce: pu()
      }).passthrough(),
      ne = (Ue(Object.assign(Object.assign({}, le.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), De.shape.relationships.element),
      Ve = SU({
        id: pu(),
        username: pu(),
        discriminator: pu(),
        global_name: pu().optional().nullable(),
        avatar: pu().optional().nullable(),
        avatar_decoration_data: SU({
          asset: pu(),
          sku_id: pu().optional()
        }).nullable(),
        bot: uU(),
        flags: Lu().optional().nullable(),
        premium_type: Lu().optional().nullable()
      }),
      He = SU({
        user: Ve,
        nick: pu().optional().nullable(),
        roles: vU(pu()),
        joined_at: pu(),
        deaf: uU(),
        mute: uU()
      }),
      Ee = SU({
        user_id: pu(),
        nick: pu().optional().nullable(),
        guild_id: pu(),
        avatar: pu().optional().nullable(),
        avatar_decoration_data: SU({
          asset: pu(),
          sku_id: pu().optional().nullable()
        }).optional().nullable(),
        color_string: pu().optional().nullable()
      }),
      fe = SU({
        id: pu(),
        name: pu().optional().nullable(),
        roles: vU(pu()).optional().nullable(),
        user: Ve.optional().nullable(),
        require_colons: uU().optional().nullable(),
        managed: uU().optional().nullable(),
        animated: uU().optional().nullable(),
        available: uU().optional().nullable()
      }),
      Ne = SU({
        mute: uU(),
        deaf: uU(),
        self_mute: uU(),
        self_deaf: uU(),
        suppress: uU()
      }),
      ye = SU({
        mute: uU(),
        nick: pu(),
        user: Ve,
        voice_state: Ne,
        volume: Lu()
      }),
      Ke = Ue({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      ce = SU({
        name: pu(),
        type: Lu(),
        url: pu().optional().nullable(),
        created_at: Lu().optional().nullable(),
        timestamps: SU({
          start: Lu(),
          end: Lu()
        }).partial().optional().nullable(),
        application_id: pu().optional().nullable(),
        details: pu().optional().nullable(),
        details_url: pu().url().optional().nullable(),
        state: pu().optional().nullable(),
        state_url: pu().url().optional().nullable(),
        emoji: fe.optional().nullable(),
        party: SU({
          id: pu().optional().nullable(),
          size: vU(Lu()).optional().nullable()
        }).optional().nullable(),
        assets: SU({
          large_image: pu().nullable(),
          large_text: pu().nullable(),
          large_url: pu().url().optional().nullable(),
          small_image: pu().nullable(),
          small_text: pu().nullable(),
          small_url: pu().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: SU({
          join: pu(),
          match: pu()
        }).partial().optional().nullable(),
        instance: uU().optional().nullable(),
        flags: Lu().optional().nullable()
      }),
      oe = SU({
        id: pu(),
        type: Ue({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: pu(),
        deny: pu()
      }),
      Fe = {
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
      xe = SU({
        id: pu(),
        type: Ue(Fe),
        guild_id: pu().optional().nullable(),
        position: Lu().optional().nullable(),
        permission_overwrites: vU(oe).optional().nullable(),
        name: pu().optional().nullable(),
        topic: pu().optional().nullable(),
        nsfw: uU().optional().nullable(),
        last_message_id: pu().optional().nullable(),
        bitrate: Lu().optional().nullable(),
        user_limit: Lu().optional().nullable(),
        rate_limit_per_user: Lu().optional().nullable(),
        recipients: vU(Ve).optional().nullable(),
        icon: pu().optional().nullable(),
        owner_id: pu().optional().nullable(),
        application_id: pu().optional().nullable(),
        parent_id: pu().optional().nullable(),
        last_pin_timestamp: pu().optional().nullable()
      }),
      ae = SU({
        user: Ve,
        guild_id: pu(),
        status: Ke,
        activities: vU(ce),
        client_status: SU({
          desktop: Ke,
          mobile: Ke,
          web: Ke
        }).partial()
      }),
      Ae = SU({
        id: pu(),
        name: pu(),
        color: Lu(),
        hoist: uU(),
        position: Lu(),
        permissions: pu(),
        managed: uU(),
        mentionable: uU()
      }),
      Me = (SU({
        id: pu(),
        name: pu(),
        owner_id: pu(),
        icon: pu().nullable(),
        icon_hash: pu().optional().nullable(),
        splash: pu().nullable(),
        discovery_splash: pu().nullable(),
        owner: uU().optional().nullable(),
        permissions: pu().optional().nullable(),
        region: pu(),
        afk_channel_id: pu().nullable(),
        afk_timeout: Lu(),
        widget_enabled: uU().optional().nullable(),
        widget_channel_id: pu().optional().nullable(),
        verification_level: Lu(),
        default_message_notifications: Lu(),
        explicit_content_filter: Lu(),
        roles: vU(Ae),
        emojis: vU(fe),
        features: vU(pu()),
        mfa_level: Lu(),
        application_id: pu().nullable(),
        system_channel_id: pu().nullable(),
        system_channel_flags: Lu(),
        rules_channel_id: pu().nullable(),
        joined_at: pu().optional().nullable(),
        large: uU().optional().nullable(),
        unavailable: uU().optional().nullable(),
        member_count: Lu().optional().nullable(),
        voice_states: vU(Ne).optional().nullable(),
        members: vU(He).optional().nullable(),
        channels: vU(xe).optional().nullable(),
        presences: vU(ae).optional().nullable(),
        max_presences: Lu().optional().nullable(),
        max_members: Lu().optional().nullable(),
        vanity_url_code: pu().nullable(),
        description: pu().nullable(),
        banner: pu().nullable(),
        premium_tier: Lu(),
        premium_subscription_count: Lu().optional().nullable(),
        preferred_locale: pu(),
        public_updates_channel_id: pu().nullable(),
        max_video_channel_users: Lu().optional().nullable(),
        approximate_member_count: Lu().optional().nullable(),
        approximate_presence_count: Lu().optional().nullable()
      }), SU({
        id: pu(),
        guild_id: pu(),
        type: Lu(),
        name: pu()
      })),
      be = SU({
        id: pu(),
        filename: pu(),
        size: Lu(),
        url: pu(),
        proxy_url: pu(),
        height: Lu().optional().nullable(),
        width: Lu().optional().nullable()
      }),
      Je = SU({
        text: pu(),
        icon_url: pu().optional().nullable(),
        proxy_icon_url: pu().optional().nullable()
      }),
      we = SU({
        url: pu().optional().nullable(),
        proxy_url: pu().optional().nullable(),
        height: Lu().optional().nullable(),
        width: Lu().optional().nullable()
      }),
      Be = we.omit({
        proxy_url: !0
      }),
      pe = SU({
        name: pu().optional().nullable(),
        url: pu().optional().nullable()
      }),
      Le = SU({
        name: pu().optional().nullable(),
        url: pu().optional().nullable(),
        icon_url: pu().optional().nullable(),
        proxy_icon_url: pu().optional().nullable()
      }),
      Ce = SU({
        name: pu(),
        value: pu(),
        inline: uU()
      }),
      iR = SU({
        title: pu().optional().nullable(),
        type: pu().optional().nullable(),
        description: pu().optional().nullable(),
        url: pu().optional().nullable(),
        timestamp: pu().optional().nullable(),
        color: Lu().optional().nullable(),
        footer: Je.optional().nullable(),
        image: we.optional().nullable(),
        thumbnail: we.optional().nullable(),
        video: Be.optional().nullable(),
        provider: pe.optional().nullable(),
        author: Le.optional().nullable(),
        fields: vU(Ce).optional().nullable()
      }),
      uR = SU({
        count: Lu(),
        me: uU(),
        emoji: fe
      }),
      UR = SU({
        type: Lu(),
        party_id: pu().optional().nullable()
      }),
      eR = SU({
        id: pu(),
        cover_image: pu().optional().nullable(),
        description: pu(),
        icon: pu().optional().nullable(),
        name: pu()
      }),
      RR = SU({
        message_id: pu().optional().nullable(),
        channel_id: pu().optional().nullable(),
        guild_id: pu().optional().nullable()
      }),
      WR = SU({
        id: pu(),
        channel_id: pu(),
        guild_id: pu().optional().nullable(),
        author: Ve.optional().nullable(),
        member: He.optional().nullable(),
        content: pu(),
        timestamp: pu(),
        edited_timestamp: pu().optional().nullable(),
        tts: uU(),
        mention_everyone: uU(),
        mentions: vU(Ve),
        mention_roles: vU(pu()),
        mention_channels: vU(Me),
        attachments: vU(be),
        embeds: vU(iR),
        reactions: vU(uR).optional().nullable(),
        nonce: DU([pu(), Lu()]).optional().nullable(),
        pinned: uU(),
        webhook_id: pu().optional().nullable(),
        type: Lu(),
        activity: UR.optional().nullable(),
        application: eR.optional().nullable(),
        message_reference: RR.optional().nullable(),
        flags: Lu().optional().nullable(),
        stickers: vU(lU()).optional().nullable(),
        referenced_message: lU().optional().nullable()
      }),
      mR = SU({
        id: pu(),
        name: pu()
      }),
      lR = SU({
        type: Ue({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Lu(),
        name: pu()
      }),
      GR = SU({
        type: Ue({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: uU(),
        threshold: Lu(),
        shortcut: vU(lR),
        delay: Lu()
      }),
      IR = SU({
        device_id: pu(),
        volume: Lu(),
        available_devices: vU(mR)
      }),
      vR = (SU({
        type: Ue({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: pu(),
        vendor: SU({
          name: pu(),
          url: pu()
        }),
        model: SU({
          name: pu(),
          url: pu()
        }),
        related: vU(pu()),
        echo_cancellation: uU().optional().nullable(),
        noise_suppression: uU().optional().nullable(),
        automatic_gain_control: uU().optional().nullable(),
        hardware_mute: uU().optional().nullable()
      }), SU({
        id: pu(),
        name: pu(),
        type: Ue({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: SU({
          amount: Lu(),
          currency: pu()
        }),
        application_id: pu(),
        flags: Lu(),
        release_date: pu().nullable()
      })),
      SR = SU({
        id: pu(),
        sku_id: pu(),
        application_id: pu(),
        user_id: pu(),
        gift_code_flags: Lu(),
        type: Ue({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: pu().optional().nullable(),
        branches: vU(pu()).optional().nullable(),
        starts_at: pu().optional().nullable(),
        ends_at: pu().optional().nullable(),
        parent_id: pu().optional().nullable(),
        consumed: uU().optional().nullable(),
        deleted: uU().optional().nullable(),
        gift_code_batch_id: pu().optional().nullable()
      }),
      PR = (Ue({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Ue({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      DR = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      ZR = (Ue(DR), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      XR = (Ue(ZR), "ERROR");
    var QR;
    ! function(ii) {
      ii.READY = "READY", ii.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ii.SPEAKING_START = "SPEAKING_START", ii.SPEAKING_STOP = "SPEAKING_STOP", ii.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ii.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ii.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ii.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ii.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ii.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ii.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ii.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ii.ACTIVITY_JOIN = "ACTIVITY_JOIN", ii.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(QR || (QR = {}));
    const zR = je.extend({
        evt: qU(QR),
        nonce: pu().nullable(),
        cmd: tU(re),
        data: SU({}).passthrough()
      }),
      YR = je.extend({
        evt: tU(XR),
        data: SU({
          code: Lu(),
          message: pu().optional()
        }).passthrough(),
        cmd: qU(ke),
        nonce: pu().nullable()
      }),
      dR = zR.extend({
        evt: pu()
      }),
      sR = DU([zR, dR, YR]);
    const OR = {
      [QR.READY]: {
        payload: zR.extend({
          evt: tU(QR.READY),
          data: SU({
            v: Lu(),
            config: SU({
              cdn_host: pu().optional(),
              api_endpoint: pu(),
              environment: pu()
            }),
            user: SU({
              id: pu(),
              username: pu(),
              discriminator: pu(),
              avatar: pu().optional()
            }).optional()
          })
        })
      },
      [QR.VOICE_STATE_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.VOICE_STATE_UPDATE),
          data: ye
        }),
        subscribeArgs: SU({
          channel_id: pu()
        })
      },
      [QR.SPEAKING_START]: {
        payload: zR.extend({
          evt: tU(QR.SPEAKING_START),
          data: SU({
            lobby_id: pu().optional(),
            channel_id: pu().optional(),
            user_id: pu()
          })
        }),
        subscribeArgs: SU({
          lobby_id: pu().nullable().optional(),
          channel_id: pu().nullable().optional()
        })
      },
      [QR.SPEAKING_STOP]: {
        payload: zR.extend({
          evt: tU(QR.SPEAKING_STOP),
          data: SU({
            lobby_id: pu().optional(),
            channel_id: pu().optional(),
            user_id: pu()
          })
        }),
        subscribeArgs: SU({
          lobby_id: pu().nullable().optional(),
          channel_id: pu().nullable().optional()
        })
      },
      [QR.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: SU({
            layout_mode: Ue(ZR)
          })
        })
      },
      [QR.ORIENTATION_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.ORIENTATION_UPDATE),
          data: SU({
            screen_orientation: Ue(DR),
            orientation: qU(CU)
          })
        })
      },
      [QR.CURRENT_USER_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.CURRENT_USER_UPDATE),
          data: Ve
        })
      },
      [QR.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.CURRENT_GUILD_MEMBER_UPDATE),
          data: Ee
        }),
        subscribeArgs: SU({
          guild_id: pu()
        })
      },
      [QR.ENTITLEMENT_CREATE]: {
        payload: zR.extend({
          evt: tU(QR.ENTITLEMENT_CREATE),
          data: SU({
            entitlement: SR
          })
        })
      },
      [QR.THERMAL_STATE_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.THERMAL_STATE_UPDATE),
          data: SU({
            thermal_state: PR
          })
        })
      },
      [QR.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: SU({
            participants: Ge.shape.participants
          })
        })
      },
      [QR.RELATIONSHIP_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.RELATIONSHIP_UPDATE),
          data: ne
        })
      },
      [QR.ACTIVITY_JOIN]: {
        payload: zR.extend({
          evt: tU(QR.ACTIVITY_JOIN),
          data: SU({
            applicationId: pu(),
            secret: pu()
          })
        })
      },
      [QR.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: zR.extend({
          evt: tU(QR.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: SU({
            quest_id: pu(),
            is_enrolled: uU(),
            enrolled_at: pu().date()
          })
        })
      }
    };
    const tR = SU({}).nullable(),
      TR = SU({
        code: pu()
      }),
      qR = SU({
        guilds: vU(SU({
          id: pu(),
          name: pu()
        }))
      }),
      hR = SU({
        id: pu(),
        name: pu(),
        icon_url: pu().optional(),
        members: vU(He)
      }),
      gR = SU({
        id: pu(),
        type: Ue(Fe),
        guild_id: pu().optional().nullable(),
        name: pu().optional().nullable(),
        topic: pu().optional().nullable(),
        bitrate: Lu().optional().nullable(),
        user_limit: Lu().optional().nullable(),
        position: Lu().optional().nullable(),
        voice_states: vU(ye),
        messages: vU(WR)
      }),
      rR = SU({
        channels: vU(xe)
      }),
      kR = (gR.nullable(), gR.nullable()),
      jR = gR.nullable(),
      nR = (SU({
        input: IR,
        output: IR,
        mode: GR,
        automatic_gain_control: uU(),
        echo_cancellation: uU(),
        noise_suppression: uU(),
        qos: uU(),
        silence_warning: uU(),
        deaf: uU(),
        mute: uU()
      }), SU({
        evt: pu()
      })),
      VR = SU({
        shortcut: lR
      }),
      HR = ce,
      ER = SU({
        skus: vU(vR)
      }),
      fR = SU({
        entitlements: vU(SR)
      }),
      NR = vU(SR).nullable(),
      yR = SU({
        use_interactive_pip: uU()
      }),
      KR = SU({
        locale: pu()
      }),
      cR = SU({
        enabled: uU()
      }),
      oR = SU({
        permissions: iU().or(pu())
      }),
      FR = ee(SU({
        opened: uU().or(WU())
      }).default({
        opened: null
      })),
      xR = SU({
        iosKeyboardResizesView: rU(uU())
      }),
      aR = je.extend({
        cmd: qU(ke),
        evt: WU()
      });

    function AR(ii) {
      let {
        cmd: ui,
        data: Ui
      } = ii;
      switch (ui) {
        case ke.AUTHORIZE:
          return TR.parse(Ui);
        case ke.CAPTURE_SHORTCUT:
          return VR.parse(Ui);
        case ke.ENCOURAGE_HW_ACCELERATION:
          return cR.parse(Ui);
        case ke.GET_CHANNEL:
          return gR.parse(Ui);
        case ke.GET_CHANNELS:
          return rR.parse(Ui);
        case ke.GET_CHANNEL_PERMISSIONS:
          return oR.parse(Ui);
        case ke.GET_GUILD:
          return hR.parse(Ui);
        case ke.GET_GUILDS:
          return qR.parse(Ui);
        case ke.GET_PLATFORM_BEHAVIORS:
          return xR.parse(Ui);
        case ke.GET_CHANNEL:
          return gR.parse(Ui);
        case ke.SELECT_TEXT_CHANNEL:
          return jR.parse(Ui);
        case ke.SELECT_VOICE_CHANNEL:
          return kR.parse(Ui);
        case ke.SET_ACTIVITY:
          return HR.parse(Ui);
        case ke.GET_SKUS_EMBEDDED:
          return ER.parse(Ui);
        case ke.GET_ENTITLEMENTS_EMBEDDED:
          return fR.parse(Ui);
        case ke.SET_CONFIG:
          return yR.parse(Ui);
        case ke.START_PURCHASE:
          return NR.parse(Ui);
        case ke.SUBSCRIBE:
        case ke.UNSUBSCRIBE:
          return nR.parse(Ui);
        case ke.USER_SETTINGS_GET_LOCALE:
          return KR.parse(Ui);
        case ke.OPEN_EXTERNAL_LINK:
          return FR.parse(Ui);
        case ke.SET_ORIENTATION_LOCK_STATE:
        case ke.SET_CERTIFIED_DEVICES:
        case ke.SEND_ANALYTICS_EVENT:
        case ke.OPEN_INVITE_DIALOG:
        case ke.CAPTURE_LOG:
        case ke.GET_SKUS:
        case ke.GET_ENTITLEMENTS:
          return tR.parse(Ui);
        case ke.AUTHENTICATE:
        case ke.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case ke.GET_QUEST:
        case ke.GET_QUEST_ENROLLMENT_STATUS:
        case ke.GET_RELATIONSHIPS:
        case ke.GET_USER:
        case ke.INITIATE_IMAGE_UPLOAD:
        case ke.INVITE_USER_EMBEDDED:
        case ke.OPEN_SHARE_MOMENT_DIALOG:
        case ke.QUEST_START_TIMER:
        case ke.REQUEST_PROXY_TICKET_REFRESH:
        case ke.SHARE_INTERACTION:
        case ke.SHARE_LINK:
          const {
            response: ii
          } = ge[ui];
          return ii.parse(Ui);
        default:
          ! function(ii, ui) {
            throw ui
          }(0, new Error(`Unrecognized command ${ui}`))
      }
    }
    SU({
      frame_id: pu(),
      platform: qU(ie).optional().nullable()
    }), SU({
      v: tU(1),
      encoding: tU("json").optional(),
      client_id: pu(),
      frame_id: pu()
    });
    const MR = SU({
        code: Lu(),
        message: pu().optional()
      }),
      bR = SU({
        evt: pu().nullable(),
        nonce: pu().nullable(),
        data: lU().nullable(),
        cmd: pu()
      }).passthrough();

    function JR(ii) {
      const ui = bR.parse(ii);
      return null != ui.evt ? ui.evt === XR ? YR.parse(ui) : function(ii) {
        const ui = ii.evt;
        if (!(ui in QR)) throw new Error(`Unrecognized event type ${ii.evt}`);
        return OR[ui].payload.parse(ii)
      }(sR.parse(ui)) : function(ii) {
        return Object.assign(Object.assign({}, ii), {
          data: AR(ii)
        })
      }(aR.passthrough().parse(ui))
    }

    function wR(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Ri = je.extend({
        cmd: tU(ui),
        data: Ui
      });
      return async Ui => {
        const Wi = await ii({
          cmd: ui,
          args: Ui,
          transfer: ei(Ui)
        });
        return Ri.parse(Wi).data
      }
    }

    function BR(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Ui = ge[ii].response,
        ei = je.extend({
          cmd: tU(ii),
          data: Ui
        });
      return Ui => async Ri => {
        const Wi = await Ui({
          cmd: ii,
          args: Ri,
          transfer: ui(Ri)
        });
        return ei.parse(Wi).data
      }
    }
    const pR = ii => wR(ii, ke.AUTHORIZE, TR),
      LR = ii => wR(ii, ke.CAPTURE_LOG, tR),
      CR = ii => wR(ii, ke.ENCOURAGE_HW_ACCELERATION, cR),
      iW = ii => wR(ii, ke.GET_CHANNEL, gR),
      uW = ii => wR(ii, ke.GET_ENTITLEMENTS_EMBEDDED, fR),
      UW = ii => wR(ii, ke.GET_SKUS_EMBEDDED, ER),
      eW = ii => wR(ii, ke.GET_CHANNEL_PERMISSIONS, oR),
      RW = ii => wR(ii, ke.GET_PLATFORM_BEHAVIORS, xR),
      WW = ii => wR(ii, ke.OPEN_EXTERNAL_LINK, FR),
      mW = ii => wR(ii, ke.OPEN_INVITE_DIALOG, tR);
    ce.wD({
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
      type: ce.shape.type.optional(),
      instance: ce.shape.instance.optional()
    }).nullable();
    const lW = ii => wR(ii, ke.SET_ACTIVITY, HR),
      GW = ii => wR(ii, ke.SET_CONFIG, yR);
    const IW = ii => ({
        lock_state: ii.lock_state,
        picture_in_picture_lock_state: ii.picture_in_picture_lock_state
      }),
      vW = ii => function(ii) {
        let {
          sendCommand: ui,
          cmd: Ui,
          response: ei,
          fallbackTransform: Ri,
          transferTransform: Wi = () => {}
        } = ii;
        const mi = je.extend({
          cmd: tU(Ui),
          data: ei
        });
        return async ii => {
          try {
            const ei = await ui({
              cmd: Ui,
              args: ii,
              transfer: Wi(ii)
            });
            return mi.parse(ei).data
          } catch (ei) {
            if (ei.code === LU.INVALID_PAYLOAD) {
              const ei = Ri(ii),
                li = await ui({
                  cmd: Ui,
                  args: ei,
                  transfer: Wi(ei)
                });
              return mi.parse(li).data
            }
            throw ei
          }
        }
      }({
        sendCommand: ii,
        cmd: ke.SET_ORIENTATION_LOCK_STATE,
        response: tR,
        fallbackTransform: IW
      }),
      SW = ii => wR(ii, ke.START_PURCHASE, NR),
      PW = ii => wR(ii, ke.USER_SETTINGS_GET_LOCALE, KR),
      DW = BR(Te.AUTHENTICATE),
      ZW = BR(Te.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      XW = BR(Te.GET_QUEST),
      QW = BR(Te.GET_QUEST_ENROLLMENT_STATUS),
      zW = BR(Te.GET_RELATIONSHIPS),
      YW = BR(Te.GET_USER),
      dW = BR(Te.INITIATE_IMAGE_UPLOAD),
      sW = BR(Te.INVITE_USER_EMBEDDED),
      OW = BR(Te.OPEN_SHARE_MOMENT_DIALOG),
      tW = BR(Te.QUEST_START_TIMER),
      TW = BR(Te.REQUEST_PROXY_TICKET_REFRESH),
      qW = BR(Te.SHARE_INTERACTION),
      hW = BR(Te.SHARE_LINK);
    class gW extends Error {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(ui), this.code = ii, this.message = ui, this.name = "Discord SDK Error"
      }
    }
    const rW = ["log", "warn", "debug", "info", "error"];
    var kW = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let jW;
    const nW = new Uint8Array(16);
    const VW = [];
    for (let Om = 0; Om < 256; ++Om) VW.push((Om + 256).toString(16).slice(1));

    function HW(ii, ui, Ui) {
      if (kW.randomUUID && !ui && !ii) return kW.randomUUID();
      const ei = (ii = ii || {}).random ?? ii.rng?.() ?? function() {
        if (!jW) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          jW = crypto.getRandomValues.bind(crypto)
        }
        return jW(nW)
      }();
      if (ei.length < 16) throw new Error("Random bytes length must be >= 16");
      return ei[6] = 15 & ei[6] | 64, ei[8] = 63 & ei[8] | 128,
        function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (VW[ii[ui + 0]] + VW[ii[ui + 1]] + VW[ii[ui + 2]] + VW[ii[ui + 3]] + "-" + VW[ii[ui + 4]] + VW[ii[ui + 5]] + "-" + VW[ii[ui + 6]] + VW[ii[ui + 7]] + "-" + VW[ii[ui + 8]] + VW[ii[ui + 9]] + "-" + VW[ii[ui + 10]] + VW[ii[ui + 11]] + VW[ii[ui + 12]] + VW[ii[ui + 13]] + VW[ii[ui + 14]] + VW[ii[ui + 15]]).toLowerCase()
        }(ei)
    }
    var EW;
    ! function(ii) {
      ii[ii.HANDSHAKE = 0] = "HANDSHAKE", ii[ii.FRAME = 1] = "FRAME", ii[ii.CLOSE = 2] = "CLOSE", ii[ii.HELLO = 3] = "HELLO"
    }(EW || (EW = {}));
    const fW = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class NW {
      getTransfer(ii) {
        var ui;
        switch (ii.cmd) {
          case ke.SUBSCRIBE:
          case ke.UNSUBSCRIBE:
            return;
          default:
            return null !== (ui = ii.transfer) && void 0 !== ui ? ui : void 0
        }
      }
      constructor(ii, ui) {
        var Ui;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Si, this.pendingCommands = new Map, this.sendCommand = ii => {
            var ui;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Ui = HW();
            null === (ui = this.source) || void 0 === ui || ui.postMessage([EW.FRAME, Object.assign(Object.assign({}, ii), {
              nonce: Ui
            })], this.sourceOrigin, this.getTransfer(ii));
            return new Promise(((ii, ui) => {
              this.pendingCommands.set(Ui, {
                resolve: ii,
                reject: ui
              })
            }))
          }, this.commands = (Ui = this.sendCommand, {
            authorize: pR(Ui),
            captureLog: LR(Ui),
            encourageHardwareAcceleration: CR(Ui),
            getChannel: iW(Ui),
            getChannelPermissions: eW(Ui),
            getEntitlements: uW(Ui),
            getPlatformBehaviors: RW(Ui),
            getSkus: UW(Ui),
            openExternalLink: WW(Ui),
            openInviteDialog: mW(Ui),
            setActivity: lW(Ui),
            setConfig: GW(Ui),
            setOrientationLockState: vW(Ui),
            startPurchase: SW(Ui),
            userSettingsGetLocale: PW(Ui),
            getInstanceConnectedParticipants: ZW(Ui),
            authenticate: DW(Ui),
            getActivityInstanceConnectedParticipants: ZW(Ui),
            getQuest: XW(Ui),
            getQuestEnrollmentStatus: QW(Ui),
            getRelationships: zW(Ui),
            getUser: YW(Ui),
            initiateImageUpload: dW(Ui),
            inviteUserEmbedded: sW(Ui),
            openShareMomentDialog: OW(Ui),
            questStartTimer: tW(Ui),
            requestProxyTicketRefresh: TW(Ui),
            shareInteraction: qW(Ui),
            shareLink: hW(Ui)
          }), this.handleMessage = ii => {
            if (!fW.has(ii.origin)) return;
            const ui = ii.data;
            if (!Array.isArray(ui)) return;
            const [Ui, ei] = ui;
            switch (Ui) {
              case EW.HELLO:
                return;
              case EW.CLOSE:
                return this.handleClose(ei);
              case EW.HANDSHAKE:
                return this.handleHandshake();
              case EW.FRAME:
                return this.handleFrame(ei);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ii, this.configuration = null !== ui && void 0 !== ui ? ui : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = ie.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const ei = new URLSearchParams(this._getSearch()),
          Ri = ei.get("frame_id");
        if (!Ri) throw new Error("frame_id query param is not defined");
        this.frameId = Ri;
        const Wi = ei.get("instance_id");
        if (!Wi) throw new Error("instance_id query param is not defined");
        this.instanceId = Wi;
        const mi = ei.get("platform");
        if (!mi) throw new Error("platform query param is not defined");
        if (mi !== ie.DESKTOP && mi !== ie.MOBILE) throw new Error(`Invalid query param "platform" of "${mi}". Valid values are "${ie.DESKTOP}" or "${ie.MOBILE}"`);
        this.platform = mi, this.customId = ei.get("custom_id"), this.referrerId = ei.get("referrer_id"), this.guildId = ei.get("guild_id"), this.channelId = ei.get("channel_id"), this.locationId = ei.get("location_id"), this.mobileAppVersion = ei.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ii;
          return [null !== (ii = window.parent.opener) && void 0 !== ii ? ii : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ii, ui) {
        var Ui;
        window.removeEventListener("message", this.handleMessage);
        const ei = HW();
        null === (Ui = this.source) || void 0 === Ui || Ui.postMessage([EW.CLOSE, {
          code: ii,
          message: ui,
          nonce: ei
        }], this.sourceOrigin)
      }
      async subscribe(ii, ui) {
        for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri];
        const [Wi] = ei, mi = this.eventBus.listenerCount(ii), li = this.eventBus.on(ii, ui);
        return Object.values(QR).includes(ii) && ii !== QR.READY && 0 === mi && await this.sendCommand({
          cmd: ke.SUBSCRIBE,
          args: Wi,
          evt: ii
        }), li
      }
      async unsubscribe(ii, ui) {
        for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri];
        const [Wi] = ei;
        return ii !== QR.READY && 1 === this.eventBus.listenerCount(ii) && await this.sendCommand({
          cmd: ke.UNSUBSCRIBE,
          evt: ii,
          args: Wi
        }), this.eventBus.off(ii, ui)
      }
      async ready() {
        this.isReady || await new Promise((ii => {
          this.eventBus.once(QR.READY, ii)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ii) {
          return -1
        }
        return -1
      }
      handshake() {
        var ii;
        const ui = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Ui = this.parseMajorMobileVersion();
        (this.platform === ie.DESKTOP || Ui >= 250) && (ui.sdk_version = this.sdkVersion), null === (ii = this.source) || void 0 === ii || ii.postMessage([EW.HANDSHAKE, ui], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(QR.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ii = (ii, ui) => {
          this.commands.captureLog({
            level: ii,
            message: ui
          })
        };
        rW.forEach((ui => {
          ! function(ii, ui, Ui) {
            const ei = ii[ui],
              Ri = ii;
            ei && (ii[ui] = function() {
              const ii = [].slice.call(arguments),
                Wi = "" + ii.join(" ");
              Ui(ui, Wi), ei.apply(Ri, ii)
            })
          }(console, ui, ii)
        }))
      }
      handleClose(ii) {
        MR.parse(ii)
      }
      handleHandshake() {}
      handleFrame(ii) {
        var ui, Ui;
        let ei;
        try {
          ei = JR(ii)
        } catch (Ri) {
          return console.error("Failed to parse", ii), void console.error(Ri)
        }
        if ("DISPATCH" === ei.cmd) this.eventBus.emit(ei.evt, ei.data);
        else {
          if (ei.evt === XR) {
            if (null != ei.nonce) return null === (ui = this.pendingCommands.get(ei.nonce)) || void 0 === ui || ui.reject(ei.data), void this.pendingCommands.delete(ei.nonce);
            this.eventBus.emit("error", new gW(ei.data.code, ei.data.message))
          }
          if (null == ei.nonce) return void console.error("Missing nonce", ii);
          null === (Ui = this.pendingCommands.get(ei.nonce)) || void 0 === Ui || Ui.resolve(ei), this.pendingCommands.delete(ei.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var yW, KW = 1e9,
      cW = !0,
      oW = "[DecimalError] ",
      FW = oW + "Invalid argument: ",
      xW = oW + "Exponent out of range: ",
      aW = Math.floor,
      AW = Math.pow,
      MW = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      bW = 1e7,
      JW = 9007199254740991,
      wW = aW(1286742750677284.5),
      BW = {};

    function pW(ii, ui) {
      var Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi = ii.constructor,
        Si = vi.precision;
      if (!ii.s || !ui.s) return ui.s || (ui = new vi(ii)), cW ? lm(ui, Si) : ui;
      if (Gi = ii.d, Ii = ui.d, mi = ii.e, Ri = ui.e, Gi = Gi.slice(), Wi = mi - Ri) {
        for (Wi < 0 ? (ei = Gi, Wi = -Wi, li = Ii.length) : (ei = Ii, Ri = mi, li = Gi.length), Wi > (li = (mi = Math.ceil(Si / 7)) > li ? mi + 1 : li + 1) && (Wi = li, ei.length = 1), ei.reverse(); Wi--;) ei.push(0);
        ei.reverse()
      }
      for ((li = Gi.length) - (Wi = Ii.length) < 0 && (Wi = li, ei = Ii, Ii = Gi, Gi = ei), Ui = 0; Wi;) Ui = (Gi[--Wi] = Gi[Wi] + Ii[Wi] + Ui) / bW | 0, Gi[Wi] %= bW;
      for (Ui && (Gi.unshift(Ui), ++Ri), li = Gi.length; 0 == Gi[--li];) Gi.pop();
      return ui.d = Gi, ui.e = Ri, cW ? lm(ui, Si) : ui
    }

    function LW(ii, ui, Ui) {
      if (ii !== ~~ii || ii < ui || ii > Ui) throw Error(FW + ii)
    }

    function CW(ii) {
      var ui, Ui, ei, Ri = ii.length - 1,
        Wi = "",
        mi = ii[0];
      if (Ri > 0) {
        for (Wi += mi, ui = 1; ui < Ri; ui++)(Ui = 7 - (ei = ii[ui] + "").length) && (Wi += Rm(Ui)), Wi += ei;
        (Ui = 7 - (ei = (mi = ii[ui]) + "").length) && (Wi += Rm(Ui))
      } else if (0 === mi) return "0";
      for (; mi % 10 === 0;) mi /= 10;
      return Wi + mi
    }
    BW.absoluteValue = BW.abs = function() {
      var ii = new this.constructor(this);
      return ii.s && (ii.s = 1), ii
    }, BW.comparedTo = BW.cmp = function(ii) {
      var ui, Ui, ei, Ri, Wi = this;
      if (ii = new Wi.constructor(ii), Wi.s !== ii.s) return Wi.s || -ii.s;
      if (Wi.e !== ii.e) return Wi.e > ii.e ^ Wi.s < 0 ? 1 : -1;
      for (ui = 0, Ui = (ei = Wi.d.length) < (Ri = ii.d.length) ? ei : Ri; ui < Ui; ++ui)
        if (Wi.d[ui] !== ii.d[ui]) return Wi.d[ui] > ii.d[ui] ^ Wi.s < 0 ? 1 : -1;
      return ei === Ri ? 0 : ei > Ri ^ Wi.s < 0 ? 1 : -1
    }, BW.decimalPlaces = BW.dp = function() {
      var ii = this,
        ui = ii.d.length - 1,
        Ui = 7 * (ui - ii.e);
      if (ui = ii.d[ui])
        for (; ui % 10 == 0; ui /= 10) Ui--;
      return Ui < 0 ? 0 : Ui
    }, BW.dividedBy = BW.div = function(ii) {
      return im(this, new this.constructor(ii))
    }, BW.dividedToIntegerBy = BW.idiv = function(ii) {
      var ui = this.constructor;
      return lm(im(this, new ui(ii), 0, 1), ui.precision)
    }, BW.equals = BW.eq = function(ii) {
      return !this.cmp(ii)
    }, BW.exponent = function() {
      return Um(this)
    }, BW.greaterThan = BW.gt = function(ii) {
      return this.cmp(ii) > 0
    }, BW.greaterThanOrEqualTo = BW.gte = function(ii) {
      return this.cmp(ii) >= 0
    }, BW.isInteger = BW.isint = function() {
      return this.e > this.d.length - 2
    }, BW.isNegative = BW.isneg = function() {
      return this.s < 0
    }, BW.isPositive = BW.ispos = function() {
      return this.s > 0
    }, BW.isZero = function() {
      return 0 === this.s
    }, BW.lessThan = BW.lt = function(ii) {
      return this.cmp(ii) < 0
    }, BW.lessThanOrEqualTo = BW.lte = function(ii) {
      return this.cmp(ii) < 1
    }, BW.logarithm = BW.log = function(ii) {
      var ui, Ui = this,
        ei = Ui.constructor,
        Ri = ei.precision,
        Wi = Ri + 5;
      if (void 0 === ii) ii = new ei(10);
      else if ((ii = new ei(ii)).s < 1 || ii.eq(yW)) throw Error(oW + "NaN");
      if (Ui.s < 1) throw Error(oW + (Ui.s ? "NaN" : "-Infinity"));
      return Ui.eq(yW) ? new ei(0) : (cW = !1, ui = im(Wm(Ui, Wi), Wm(ii, Wi), Wi), cW = !0, lm(ui, Ri))
    }, BW.minus = BW.sub = function(ii) {
      var ui = this;
      return ii = new ui.constructor(ii), ui.s == ii.s ? Gm(ui, ii) : pW(ui, (ii.s = -ii.s, ii))
    }, BW.modulo = BW.mod = function(ii) {
      var ui, Ui = this,
        ei = Ui.constructor,
        Ri = ei.precision;
      if (!(ii = new ei(ii)).s) throw Error(oW + "NaN");
      return Ui.s ? (cW = !1, ui = im(Ui, ii, 0, 1).times(ii), cW = !0, Ui.minus(ui)) : lm(new ei(Ui), Ri)
    }, BW.naturalExponential = BW.exp = function() {
      return um(this)
    }, BW.naturalLogarithm = BW.ln = function() {
      return Wm(this)
    }, BW.negated = BW.neg = function() {
      var ii = new this.constructor(this);
      return ii.s = -ii.s || 0, ii
    }, BW.plus = BW.add = function(ii) {
      var ui = this;
      return ii = new ui.constructor(ii), ui.s == ii.s ? pW(ui, ii) : Gm(ui, (ii.s = -ii.s, ii))
    }, BW.precision = BW.sd = function(ii) {
      var ui, Ui, ei, Ri = this;
      if (void 0 !== ii && ii !== !!ii && 1 !== ii && 0 !== ii) throw Error(FW + ii);
      if (ui = Um(Ri) + 1, Ui = 7 * (ei = Ri.d.length - 1) + 1, ei = Ri.d[ei]) {
        for (; ei % 10 == 0; ei /= 10) Ui--;
        for (ei = Ri.d[0]; ei >= 10; ei /= 10) Ui++
      }
      return ii && ui > Ui ? ui : Ui
    }, BW.squareRoot = BW.sqrt = function() {
      var ii, ui, Ui, ei, Ri, Wi, mi, li = this,
        Gi = li.constructor;
      if (li.s < 1) {
        if (!li.s) return new Gi(0);
        throw Error(oW + "NaN")
      }
      for (ii = Um(li), cW = !1, 0 == (Ri = Math.sqrt(+li)) || Ri == 1 / 0 ? (((ui = CW(li.d)).length + ii) % 2 == 0 && (ui += "0"), Ri = Math.sqrt(ui), ii = aW((ii + 1) / 2) - (ii < 0 || ii % 2), ei = new Gi(ui = Ri == 1 / 0 ? "5e" + ii : (ui = Ri.toExponential()).slice(0, ui.indexOf("e") + 1) + ii)) : ei = new Gi(Ri.toString()), Ri = mi = (Ui = Gi.precision) + 3;;)
        if (ei = (Wi = ei).plus(im(li, Wi, mi + 2)).times(.5), CW(Wi.d).slice(0, mi) === (ui = CW(ei.d)).slice(0, mi)) {
          if (ui = ui.slice(mi - 3, mi + 1), Ri == mi && "4999" == ui) {
            if (lm(Wi, Ui + 1, 0), Wi.times(Wi).eq(li)) {
              ei = Wi;
              break
            }
          } else if ("9999" != ui) break;
          mi += 4
        } return cW = !0, lm(ei, Ui)
    }, BW.times = BW.mul = function(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi = this,
        Si = vi.constructor,
        Pi = vi.d,
        Di = (ii = new Si(ii)).d;
      if (!vi.s || !ii.s) return new Si(0);
      for (ii.s *= vi.s, Ui = vi.e + ii.e, (Gi = Pi.length) < (Ii = Di.length) && (Wi = Pi, Pi = Di, Di = Wi, mi = Gi, Gi = Ii, Ii = mi), Wi = [], ei = mi = Gi + Ii; ei--;) Wi.push(0);
      for (ei = Ii; --ei >= 0;) {
        for (ui = 0, Ri = Gi + ei; Ri > ei;) li = Wi[Ri] + Di[ei] * Pi[Ri - ei - 1] + ui, Wi[Ri--] = li % bW | 0, ui = li / bW | 0;
        Wi[Ri] = (Wi[Ri] + ui) % bW | 0
      }
      for (; !Wi[--mi];) Wi.pop();
      return ui ? ++Ui : Wi.shift(), ii.d = Wi, ii.e = Ui, cW ? lm(ii, Si.precision) : ii
    }, BW.toDecimalPlaces = BW.todp = function(ii, ui) {
      var Ui = this,
        ei = Ui.constructor;
      return Ui = new ei(Ui), void 0 === ii ? Ui : (LW(ii, 0, KW), void 0 === ui ? ui = ei.rounding : LW(ui, 0, 8), lm(Ui, ii + Um(Ui) + 1, ui))
    }, BW.toExponential = function(ii, ui) {
      var Ui, ei = this,
        Ri = ei.constructor;
      return void 0 === ii ? Ui = Im(ei, !0) : (LW(ii, 0, KW), void 0 === ui ? ui = Ri.rounding : LW(ui, 0, 8), Ui = Im(ei = lm(new Ri(ei), ii + 1, ui), !0, ii + 1)), Ui
    }, BW.toFixed = function(ii, ui) {
      var Ui, ei, Ri = this,
        Wi = Ri.constructor;
      return void 0 === ii ? Im(Ri) : (LW(ii, 0, KW), void 0 === ui ? ui = Wi.rounding : LW(ui, 0, 8), Ui = Im((ei = lm(new Wi(Ri), ii + Um(Ri) + 1, ui)).abs(), !1, ii + Um(ei) + 1), Ri.isneg() && !Ri.isZero() ? "-" + Ui : Ui)
    }, BW.toInteger = BW.toint = function() {
      var ii = this,
        ui = ii.constructor;
      return lm(new ui(ii), Um(ii) + 1, ui.rounding)
    }, BW.toNumber = function() {
      return +this
    }, BW.toPower = BW.pow = function(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li = this,
        Gi = li.constructor,
        Ii = +(ii = new Gi(ii));
      if (!ii.s) return new Gi(yW);
      if (!(li = new Gi(li)).s) {
        if (ii.s < 1) throw Error(oW + "Infinity");
        return li
      }
      if (li.eq(yW)) return li;
      if (ei = Gi.precision, ii.eq(yW)) return lm(li, ei);
      if (mi = (ui = ii.e) >= (Ui = ii.d.length - 1), Wi = li.s, mi) {
        if ((Ui = Ii < 0 ? -Ii : Ii) <= JW) {
          for (Ri = new Gi(yW), ui = Math.ceil(ei / 7 + 4), cW = !1; Ui % 2 && Sm((Ri = Ri.times(li)).d, ui), 0 !== (Ui = aW(Ui / 2));) Sm((li = li.times(li)).d, ui);
          return cW = !0, ii.s < 0 ? new Gi(yW).div(Ri) : lm(Ri, ei)
        }
      } else if (Wi < 0) throw Error(oW + "NaN");
      return Wi = Wi < 0 && 1 & ii.d[Math.max(ui, Ui)] ? -1 : 1, li.s = 1, cW = !1, Ri = ii.times(Wm(li, ei + 12)), cW = !0, (Ri = um(Ri)).s = Wi, Ri
    }, BW.toPrecision = function(ii, ui) {
      var Ui, ei, Ri = this,
        Wi = Ri.constructor;
      return void 0 === ii ? ei = Im(Ri, (Ui = Um(Ri)) <= Wi.toExpNeg || Ui >= Wi.toExpPos) : (LW(ii, 1, KW), void 0 === ui ? ui = Wi.rounding : LW(ui, 0, 8), ei = Im(Ri = lm(new Wi(Ri), ii, ui), ii <= (Ui = Um(Ri)) || Ui <= Wi.toExpNeg, ii)), ei
    }, BW.toSignificantDigits = BW.tosd = function(ii, ui) {
      var Ui = this.constructor;
      return void 0 === ii ? (ii = Ui.precision, ui = Ui.rounding) : (LW(ii, 1, KW), void 0 === ui ? ui = Ui.rounding : LW(ui, 0, 8)), lm(new Ui(this), ii, ui)
    }, BW.toString = BW.valueOf = BW.val = BW.toJSON = BW[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ii = this,
        ui = Um(ii),
        Ui = ii.constructor;
      return Im(ii, ui <= Ui.toExpNeg || ui >= Ui.toExpPos)
    };
    var im = function() {
      function ii(ii, ui) {
        var Ui, ei = 0,
          Ri = ii.length;
        for (ii = ii.slice(); Ri--;) Ui = ii[Ri] * ui + ei, ii[Ri] = Ui % bW | 0, ei = Ui / bW | 0;
        return ei && ii.unshift(ei), ii
      }

      function ui(ii, ui, Ui, ei) {
        var Ri, Wi;
        if (Ui != ei) Wi = Ui > ei ? 1 : -1;
        else
          for (Ri = Wi = 0; Ri < Ui; Ri++)
            if (ii[Ri] != ui[Ri]) {
              Wi = ii[Ri] > ui[Ri] ? 1 : -1;
              break
            } return Wi
      }

      function Ui(ii, ui, Ui) {
        for (var ei = 0; Ui--;) ii[Ui] -= ei, ei = ii[Ui] < ui[Ui] ? 1 : 0, ii[Ui] = ei * bW + ii[Ui] - ui[Ui];
        for (; !ii[0] && ii.length > 1;) ii.shift()
      }
      return function(ei, Ri, Wi, mi) {
        var li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, qi, gi = ei.constructor,
          ri = ei.s == Ri.s ? 1 : -1,
          ki = ei.d,
          ji = Ri.d;
        if (!ei.s) return new gi(ei);
        if (!Ri.s) throw Error(oW + "Division by zero");
        for (Gi = ei.e - Ri.e, Ti = ji.length, Oi = ki.length, Zi = (Di = new gi(ri)).d = [], Ii = 0; ji[Ii] == (ki[Ii] || 0);) ++Ii;
        if (ji[Ii] > (ki[Ii] || 0) && --Gi, (Yi = null == Wi ? Wi = gi.precision : mi ? Wi + (Um(ei) - Um(Ri)) + 1 : Wi) < 0) return new gi(0);
        if (Yi = Yi / 7 + 2 | 0, Ii = 0, 1 == Ti)
          for (vi = 0, ji = ji[0], Yi++;
            (Ii < Oi || vi) && Yi--; Ii++) di = vi * bW + (ki[Ii] || 0), Zi[Ii] = di / ji | 0, vi = di % ji | 0;
        else {
          for ((vi = bW / (ji[0] + 1) | 0) > 1 && (ji = ii(ji, vi), ki = ii(ki, vi), Ti = ji.length, Oi = ki.length), si = Ti, Qi = (Xi = ki.slice(0, Ti)).length; Qi < Ti;) Xi[Qi++] = 0;
          (qi = ji.slice()).unshift(0), ti = ji[0], ji[1] >= bW / 2 && ++ti;
          do {
            vi = 0, (li = ui(ji, Xi, Ti, Qi)) < 0 ? (zi = Xi[0], Ti != Qi && (zi = zi * bW + (Xi[1] || 0)), (vi = zi / ti | 0) > 1 ? (vi >= bW && (vi = bW - 1), 1 == (li = ui(Si = ii(ji, vi), Xi, Pi = Si.length, Qi = Xi.length)) && (vi--, Ui(Si, Ti < Pi ? qi : ji, Pi))) : (0 == vi && (li = vi = 1), Si = ji.slice()), (Pi = Si.length) < Qi && Si.unshift(0), Ui(Xi, Si, Qi), -1 == li && (li = ui(ji, Xi, Ti, Qi = Xi.length)) < 1 && (vi++, Ui(Xi, Ti < Qi ? qi : ji, Qi)), Qi = Xi.length) : 0 === li && (vi++, Xi = [0]), Zi[Ii++] = vi, li && Xi[0] ? Xi[Qi++] = ki[si] || 0 : (Xi = [ki[si]], Qi = 1)
          } while ((si++ < Oi || void 0 !== Xi[0]) && Yi--)
        }
        return Zi[0] || Zi.shift(), Di.e = Gi, lm(Di, mi ? Wi + Um(Di) + 1 : Wi)
      }
    }();

    function um(ii, ui) {
      var Ui, ei, Ri, Wi, mi, li = 0,
        Gi = 0,
        Ii = ii.constructor,
        vi = Ii.precision;
      if (Um(ii) > 16) throw Error(xW + Um(ii));
      if (!ii.s) return new Ii(yW);
      for (null == ui ? (cW = !1, mi = vi) : mi = ui, Wi = new Ii(.03125); ii.abs().gte(.1);) ii = ii.times(Wi), Gi += 5;
      for (mi += Math.log(AW(2, Gi)) / Math.LN10 * 2 + 5 | 0, Ui = ei = Ri = new Ii(yW), Ii.precision = mi;;) {
        if (ei = lm(ei.times(ii), mi), Ui = Ui.times(++li), CW((Wi = Ri.plus(im(ei, Ui, mi))).d).slice(0, mi) === CW(Ri.d).slice(0, mi)) {
          for (; Gi--;) Ri = lm(Ri.times(Ri), mi);
          return Ii.precision = vi, null == ui ? (cW = !0, lm(Ri, vi)) : Ri
        }
        Ri = Wi
      }
    }

    function Um(ii) {
      for (var ui = 7 * ii.e, Ui = ii.d[0]; Ui >= 10; Ui /= 10) ui++;
      return ui
    }

    function em(ii, ui, Ui) {
      if (ui > ii.LN10.sd()) throw cW = !0, Ui && (ii.precision = Ui), Error(oW + "LN10 precision limit exceeded");
      return lm(new ii(ii.LN10), ui)
    }

    function Rm(ii) {
      for (var ui = ""; ii--;) ui += "0";
      return ui
    }

    function Wm(ii, ui) {
      var Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si = 1,
        Pi = ii,
        Di = Pi.d,
        Zi = Pi.constructor,
        Xi = Zi.precision;
      if (Pi.s < 1) throw Error(oW + (Pi.s ? "NaN" : "-Infinity"));
      if (Pi.eq(yW)) return new Zi(0);
      if (null == ui ? (cW = !1, Ii = Xi) : Ii = ui, Pi.eq(10)) return null == ui && (cW = !0), em(Zi, Ii);
      if (Ii += 10, Zi.precision = Ii, ei = (Ui = CW(Di)).charAt(0), Wi = Um(Pi), !(Math.abs(Wi) < 15e14)) return Gi = em(Zi, Ii + 2, Xi).times(Wi + ""), Pi = Wm(new Zi(ei + "." + Ui.slice(1)), Ii - 10).plus(Gi), Zi.precision = Xi, null == ui ? (cW = !0, lm(Pi, Xi)) : Pi;
      for (; ei < 7 && 1 != ei || 1 == ei && Ui.charAt(1) > 3;) ei = (Ui = CW((Pi = Pi.times(ii)).d)).charAt(0), Si++;
      for (Wi = Um(Pi), ei > 1 ? (Pi = new Zi("0." + Ui), Wi++) : Pi = new Zi(ei + "." + Ui.slice(1)), li = mi = Pi = im(Pi.minus(yW), Pi.plus(yW), Ii), vi = lm(Pi.times(Pi), Ii), Ri = 3;;) {
        if (mi = lm(mi.times(vi), Ii), CW((Gi = li.plus(im(mi, new Zi(Ri), Ii))).d).slice(0, Ii) === CW(li.d).slice(0, Ii)) return li = li.times(2), 0 !== Wi && (li = li.plus(em(Zi, Ii + 2, Xi).times(Wi + ""))), li = im(li, new Zi(Si), Ii), Zi.precision = Xi, null == ui ? (cW = !0, lm(li, Xi)) : li;
        li = Gi, Ri += 2
      }
    }

    function mm(ii, ui) {
      var Ui, ei, Ri;
      for ((Ui = ui.indexOf(".")) > -1 && (ui = ui.replace(".", "")), (ei = ui.search(/e/i)) > 0 ? (Ui < 0 && (Ui = ei), Ui += +ui.slice(ei + 1), ui = ui.substring(0, ei)) : Ui < 0 && (Ui = ui.length), ei = 0; 48 === ui.charCodeAt(ei);) ++ei;
      for (Ri = ui.length; 48 === ui.charCodeAt(Ri - 1);) --Ri;
      if (ui = ui.slice(ei, Ri)) {
        if (Ri -= ei, Ui = Ui - ei - 1, ii.e = aW(Ui / 7), ii.d = [], ei = (Ui + 1) % 7, Ui < 0 && (ei += 7), ei < Ri) {
          for (ei && ii.d.push(+ui.slice(0, ei)), Ri -= 7; ei < Ri;) ii.d.push(+ui.slice(ei, ei += 7));
          ei = 7 - (ui = ui.slice(ei)).length
        } else ei -= Ri;
        for (; ei--;) ui += "0";
        if (ii.d.push(+ui), cW && (ii.e > wW || ii.e < -wW)) throw Error(xW + Ui)
      } else ii.s = 0, ii.e = 0, ii.d = [0];
      return ii
    }

    function lm(ii, ui, Ui) {
      var ei, Ri, Wi, mi, li, Gi, Ii, vi, Si = ii.d;
      for (mi = 1, Wi = Si[0]; Wi >= 10; Wi /= 10) mi++;
      if ((ei = ui - mi) < 0) ei += 7, Ri = ui, Ii = Si[vi = 0];
      else {
        if ((vi = Math.ceil((ei + 1) / 7)) >= (Wi = Si.length)) return ii;
        for (Ii = Wi = Si[vi], mi = 1; Wi >= 10; Wi /= 10) mi++;
        Ri = (ei %= 7) - 7 + mi
      }
      if (void 0 !== Ui && (li = Ii / (Wi = AW(10, mi - Ri - 1)) % 10 | 0, Gi = ui < 0 || void 0 !== Si[vi + 1] || Ii % Wi, Gi = Ui < 4 ? (li || Gi) && (0 == Ui || Ui == (ii.s < 0 ? 3 : 2)) : li > 5 || 5 == li && (4 == Ui || Gi || 6 == Ui && (ei > 0 ? Ri > 0 ? Ii / AW(10, mi - Ri) : 0 : Si[vi - 1]) % 10 & 1 || Ui == (ii.s < 0 ? 8 : 7))), ui < 1 || !Si[0]) return Gi ? (Wi = Um(ii), Si.length = 1, ui = ui - Wi - 1, Si[0] = AW(10, (7 - ui % 7) % 7), ii.e = aW(-ui / 7) || 0) : (Si.length = 1, Si[0] = ii.e = ii.s = 0), ii;
      if (0 == ei ? (Si.length = vi, Wi = 1, vi--) : (Si.length = vi + 1, Wi = AW(10, 7 - ei), Si[vi] = Ri > 0 ? (Ii / AW(10, mi - Ri) % AW(10, Ri) | 0) * Wi : 0), Gi)
        for (;;) {
          if (0 == vi) {
            (Si[0] += Wi) == bW && (Si[0] = 1, ++ii.e);
            break
          }
          if (Si[vi] += Wi, Si[vi] != bW) break;
          Si[vi--] = 0, Wi = 1
        }
      for (ei = Si.length; 0 === Si[--ei];) Si.pop();
      if (cW && (ii.e > wW || ii.e < -wW)) throw Error(xW + Um(ii));
      return ii
    }

    function Gm(ii, ui) {
      var Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi = ii.constructor,
        Di = Pi.precision;
      if (!ii.s || !ui.s) return ui.s ? ui.s = -ui.s : ui = new Pi(ii), cW ? lm(ui, Di) : ui;
      if (Gi = ii.d, Si = ui.d, ei = ui.e, Ii = ii.e, Gi = Gi.slice(), mi = Ii - ei) {
        for ((vi = mi < 0) ? (Ui = Gi, mi = -mi, li = Si.length) : (Ui = Si, ei = Ii, li = Gi.length), mi > (Ri = Math.max(Math.ceil(Di / 7), li) + 2) && (mi = Ri, Ui.length = 1), Ui.reverse(), Ri = mi; Ri--;) Ui.push(0);
        Ui.reverse()
      } else {
        for ((vi = (Ri = Gi.length) < (li = Si.length)) && (li = Ri), Ri = 0; Ri < li; Ri++)
          if (Gi[Ri] != Si[Ri]) {
            vi = Gi[Ri] < Si[Ri];
            break
          } mi = 0
      }
      for (vi && (Ui = Gi, Gi = Si, Si = Ui, ui.s = -ui.s), li = Gi.length, Ri = Si.length - li; Ri > 0; --Ri) Gi[li++] = 0;
      for (Ri = Si.length; Ri > mi;) {
        if (Gi[--Ri] < Si[Ri]) {
          for (Wi = Ri; Wi && 0 === Gi[--Wi];) Gi[Wi] = bW - 1;
          --Gi[Wi], Gi[Ri] += bW
        }
        Gi[Ri] -= Si[Ri]
      }
      for (; 0 === Gi[--li];) Gi.pop();
      for (; 0 === Gi[0]; Gi.shift()) --ei;
      return Gi[0] ? (ui.d = Gi, ui.e = ei, cW ? lm(ui, Di) : ui) : new Pi(0)
    }

    function Im(ii, ui, Ui) {
      var ei, Ri = Um(ii),
        Wi = CW(ii.d),
        mi = Wi.length;
      return ui ? (Ui && (ei = Ui - mi) > 0 ? Wi = Wi.charAt(0) + "." + Wi.slice(1) + Rm(ei) : mi > 1 && (Wi = Wi.charAt(0) + "." + Wi.slice(1)), Wi = Wi + (Ri < 0 ? "e" : "e+") + Ri) : Ri < 0 ? (Wi = "0." + Rm(-Ri - 1) + Wi, Ui && (ei = Ui - mi) > 0 && (Wi += Rm(ei))) : Ri >= mi ? (Wi += Rm(Ri + 1 - mi), Ui && (ei = Ui - Ri - 1) > 0 && (Wi = Wi + "." + Rm(ei))) : ((ei = Ri + 1) < mi && (Wi = Wi.slice(0, ei) + "." + Wi.slice(ei)), Ui && (ei = Ui - mi) > 0 && (Ri + 1 === mi && (Wi += "."), Wi += Rm(ei))), ii.s < 0 ? "-" + Wi : Wi
    }

    function Sm(ii, ui) {
      if (ii.length > ui) return ii.length = ui, !0
    }

    function Pm(ii) {
      if (!ii || "object" !== typeof ii) throw Error(oW + "Object expected");
      var ui, Ui, ei, Ri = ["precision", 1, KW, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (ui = 0; ui < Ri.length; ui += 3)
        if (void 0 !== (ei = ii[Ui = Ri[ui]])) {
          if (!(aW(ei) === ei && ei >= Ri[ui + 1] && ei <= Ri[ui + 2])) throw Error(FW + Ui + ": " + ei);
          this[Ui] = ei
        } if (void 0 !== (ei = ii[Ui = "LN10"])) {
        if (ei != Math.LN10) throw Error(FW + Ui + ": " + ei);
        this[Ui] = new this(ei)
      }
      return this
    }
    var Dm = function ii(ui) {
      var Ui, ei, Ri;

      function Wi(ii) {
        var ui = this;
        if (!(ui instanceof Wi)) return new Wi(ii);
        if (ui.constructor = Wi, ii instanceof Wi) return ui.s = ii.s, ui.e = ii.e, void(ui.d = (ii = ii.d) ? ii.slice() : ii);
        if ("number" === typeof ii) {
          if (0 * ii !== 0) throw Error(FW + ii);
          if (ii > 0) ui.s = 1;
          else {
            if (!(ii < 0)) return ui.s = 0, ui.e = 0, void(ui.d = [0]);
            ii = -ii, ui.s = -1
          }
          return ii === ~~ii && ii < 1e7 ? (ui.e = 0, void(ui.d = [ii])) : mm(ui, ii.toString())
        }
        if ("string" !== typeof ii) throw Error(FW + ii);
        if (45 === ii.charCodeAt(0) ? (ii = ii.slice(1), ui.s = -1) : ui.s = 1, !MW.test(ii)) throw Error(FW + ii);
        mm(ui, ii)
      }
      if (Wi.prototype = BW, Wi.ROUND_UP = 0, Wi.ROUND_DOWN = 1, Wi.ROUND_CEIL = 2, Wi.ROUND_FLOOR = 3, Wi.ROUND_HALF_UP = 4, Wi.ROUND_HALF_DOWN = 5, Wi.ROUND_HALF_EVEN = 6, Wi.ROUND_HALF_CEIL = 7, Wi.ROUND_HALF_FLOOR = 8, Wi.clone = ii, Wi.config = Wi.set = Pm, void 0 === ui && (ui = {}), ui)
        for (Ri = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ui = 0; Ui < Ri.length;) ui.hasOwnProperty(ei = Ri[Ui++]) || (ui[ei] = this[ei]);
      return Wi.config(ui), Wi
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    yW = new Dm(1);
    var Zm, Xm = Dm;
    ! function(ii) {
      ii.AED = "aed", ii.AFN = "afn", ii.ALL = "all", ii.AMD = "amd", ii.ANG = "ang", ii.AOA = "aoa", ii.ARS = "ars", ii.AUD = "aud", ii.AWG = "awg", ii.AZN = "azn", ii.BAM = "bam", ii.BBD = "bbd", ii.BDT = "bdt", ii.BGN = "bgn", ii.BHD = "bhd", ii.BIF = "bif", ii.BMD = "bmd", ii.BND = "bnd", ii.BOB = "bob", ii.BOV = "bov", ii.BRL = "brl", ii.BSD = "bsd", ii.BTN = "btn", ii.BWP = "bwp", ii.BYN = "byn", ii.BYR = "byr", ii.BZD = "bzd", ii.CAD = "cad", ii.CDF = "cdf", ii.CHE = "che", ii.CHF = "chf", ii.CHW = "chw", ii.CLF = "clf", ii.CLP = "clp", ii.CNY = "cny", ii.COP = "cop", ii.COU = "cou", ii.CRC = "crc", ii.CUC = "cuc", ii.CUP = "cup", ii.CVE = "cve", ii.CZK = "czk", ii.DJF = "djf", ii.DKK = "dkk", ii.DOP = "dop", ii.DZD = "dzd", ii.EGP = "egp", ii.ERN = "ern", ii.ETB = "etb", ii.EUR = "eur", ii.FJD = "fjd", ii.FKP = "fkp", ii.GBP = "gbp", ii.GEL = "gel", ii.GHS = "ghs", ii.GIP = "gip", ii.GMD = "gmd", ii.GNF = "gnf", ii.GTQ = "gtq", ii.GYD = "gyd", ii.HKD = "hkd", ii.HNL = "hnl", ii.HRK = "hrk", ii.HTG = "htg", ii.HUF = "huf", ii.IDR = "idr", ii.ILS = "ils", ii.INR = "inr", ii.IQD = "iqd", ii.IRR = "irr", ii.ISK = "isk", ii.JMD = "jmd", ii.JOD = "jod", ii.JPY = "jpy", ii.KES = "kes", ii.KGS = "kgs", ii.KHR = "khr", ii.KMF = "kmf", ii.KPW = "kpw", ii.KRW = "krw", ii.KWD = "kwd", ii.KYD = "kyd", ii.KZT = "kzt", ii.LAK = "lak", ii.LBP = "lbp", ii.LKR = "lkr", ii.LRD = "lrd", ii.LSL = "lsl", ii.LTL = "ltl", ii.LVL = "lvl", ii.LYD = "lyd", ii.MAD = "mad", ii.MDL = "mdl", ii.MGA = "mga", ii.MKD = "mkd", ii.MMK = "mmk", ii.MNT = "mnt", ii.MOP = "mop", ii.MRO = "mro", ii.MUR = "mur", ii.MVR = "mvr", ii.MWK = "mwk", ii.MXN = "mxn", ii.MXV = "mxv", ii.MYR = "myr", ii.MZN = "mzn", ii.NAD = "nad", ii.NGN = "ngn", ii.NIO = "nio", ii.NOK = "nok", ii.NPR = "npr", ii.NZD = "nzd", ii.OMR = "omr", ii.PAB = "pab", ii.PEN = "pen", ii.PGK = "pgk", ii.PHP = "php", ii.PKR = "pkr", ii.PLN = "pln", ii.PYG = "pyg", ii.QAR = "qar", ii.RON = "ron", ii.RSD = "rsd", ii.RUB = "rub", ii.RWF = "rwf", ii.SAR = "sar", ii.SBD = "sbd", ii.SCR = "scr", ii.SDG = "sdg", ii.SEK = "sek", ii.SGD = "sgd", ii.SHP = "shp", ii.SLL = "sll", ii.SOS = "sos", ii.SRD = "srd", ii.SSP = "ssp", ii.STD = "std", ii.SVC = "svc", ii.SYP = "syp", ii.SZL = "szl", ii.THB = "thb", ii.TJS = "tjs", ii.TMT = "tmt", ii.TND = "tnd", ii.TOP = "top", ii.TRY = "try", ii.TTD = "ttd", ii.TWD = "twd", ii.TZS = "tzs", ii.UAH = "uah", ii.UGX = "ugx", ii.USD = "usd", ii.USN = "usn", ii.USS = "uss", ii.UYI = "uyi", ii.UYU = "uyu", ii.UZS = "uzs", ii.VEF = "vef", ii.VND = "vnd", ii.VUV = "vuv", ii.WST = "wst", ii.XAF = "xaf", ii.XAG = "xag", ii.XAU = "xau", ii.XBA = "xba", ii.XBB = "xbb", ii.XBC = "xbc", ii.XBD = "xbd", ii.XCD = "xcd", ii.XDR = "xdr", ii.XFU = "xfu", ii.XOF = "xof", ii.XPD = "xpd", ii.XPF = "xpf", ii.XPT = "xpt", ii.XSU = "xsu", ii.XTS = "xts", ii.XUA = "xua", ii.YER = "yer", ii.ZAR = "zar", ii.ZMW = "zmw", ii.ZWL = "zwl"
    }(Zm || (Zm = {}));
    const Qm = {
      [Zm.AED]: 2,
      [Zm.AFN]: 2,
      [Zm.ALL]: 2,
      [Zm.AMD]: 2,
      [Zm.ANG]: 2,
      [Zm.AOA]: 2,
      [Zm.ARS]: 2,
      [Zm.AUD]: 2,
      [Zm.AWG]: 2,
      [Zm.AZN]: 2,
      [Zm.BAM]: 2,
      [Zm.BBD]: 2,
      [Zm.BDT]: 2,
      [Zm.BGN]: 2,
      [Zm.BHD]: 3,
      [Zm.BIF]: 0,
      [Zm.BMD]: 2,
      [Zm.BND]: 2,
      [Zm.BOB]: 2,
      [Zm.BOV]: 2,
      [Zm.BRL]: 2,
      [Zm.BSD]: 2,
      [Zm.BTN]: 2,
      [Zm.BWP]: 2,
      [Zm.BYR]: 0,
      [Zm.BYN]: 2,
      [Zm.BZD]: 2,
      [Zm.CAD]: 2,
      [Zm.CDF]: 2,
      [Zm.CHE]: 2,
      [Zm.CHF]: 2,
      [Zm.CHW]: 2,
      [Zm.CLF]: 0,
      [Zm.CLP]: 0,
      [Zm.CNY]: 2,
      [Zm.COP]: 2,
      [Zm.COU]: 2,
      [Zm.CRC]: 2,
      [Zm.CUC]: 2,
      [Zm.CUP]: 2,
      [Zm.CVE]: 2,
      [Zm.CZK]: 2,
      [Zm.DJF]: 0,
      [Zm.DKK]: 2,
      [Zm.DOP]: 2,
      [Zm.DZD]: 2,
      [Zm.EGP]: 2,
      [Zm.ERN]: 2,
      [Zm.ETB]: 2,
      [Zm.EUR]: 2,
      [Zm.FJD]: 2,
      [Zm.FKP]: 2,
      [Zm.GBP]: 2,
      [Zm.GEL]: 2,
      [Zm.GHS]: 2,
      [Zm.GIP]: 2,
      [Zm.GMD]: 2,
      [Zm.GNF]: 0,
      [Zm.GTQ]: 2,
      [Zm.GYD]: 2,
      [Zm.HKD]: 2,
      [Zm.HNL]: 2,
      [Zm.HRK]: 2,
      [Zm.HTG]: 2,
      [Zm.HUF]: 2,
      [Zm.IDR]: 2,
      [Zm.ILS]: 2,
      [Zm.INR]: 2,
      [Zm.IQD]: 3,
      [Zm.IRR]: 2,
      [Zm.ISK]: 0,
      [Zm.JMD]: 2,
      [Zm.JOD]: 3,
      [Zm.JPY]: 0,
      [Zm.KES]: 2,
      [Zm.KGS]: 2,
      [Zm.KHR]: 2,
      [Zm.KMF]: 0,
      [Zm.KPW]: 2,
      [Zm.KRW]: 0,
      [Zm.KWD]: 3,
      [Zm.KYD]: 2,
      [Zm.KZT]: 2,
      [Zm.LAK]: 2,
      [Zm.LBP]: 2,
      [Zm.LKR]: 2,
      [Zm.LRD]: 2,
      [Zm.LSL]: 2,
      [Zm.LTL]: 2,
      [Zm.LVL]: 2,
      [Zm.LYD]: 3,
      [Zm.MAD]: 2,
      [Zm.MDL]: 2,
      [Zm.MGA]: 2,
      [Zm.MKD]: 2,
      [Zm.MMK]: 2,
      [Zm.MNT]: 2,
      [Zm.MOP]: 2,
      [Zm.MRO]: 2,
      [Zm.MUR]: 2,
      [Zm.MVR]: 2,
      [Zm.MWK]: 2,
      [Zm.MXN]: 2,
      [Zm.MXV]: 2,
      [Zm.MYR]: 2,
      [Zm.MZN]: 2,
      [Zm.NAD]: 2,
      [Zm.NGN]: 2,
      [Zm.NIO]: 2,
      [Zm.NOK]: 2,
      [Zm.NPR]: 2,
      [Zm.NZD]: 2,
      [Zm.OMR]: 3,
      [Zm.PAB]: 2,
      [Zm.PEN]: 2,
      [Zm.PGK]: 2,
      [Zm.PHP]: 2,
      [Zm.PKR]: 2,
      [Zm.PLN]: 2,
      [Zm.PYG]: 0,
      [Zm.QAR]: 2,
      [Zm.RON]: 2,
      [Zm.RSD]: 2,
      [Zm.RUB]: 2,
      [Zm.RWF]: 0,
      [Zm.SAR]: 2,
      [Zm.SBD]: 2,
      [Zm.SCR]: 2,
      [Zm.SDG]: 2,
      [Zm.SEK]: 2,
      [Zm.SGD]: 2,
      [Zm.SHP]: 2,
      [Zm.SLL]: 2,
      [Zm.SOS]: 2,
      [Zm.SRD]: 2,
      [Zm.SSP]: 2,
      [Zm.STD]: 2,
      [Zm.SVC]: 2,
      [Zm.SYP]: 2,
      [Zm.SZL]: 2,
      [Zm.THB]: 2,
      [Zm.TJS]: 2,
      [Zm.TMT]: 2,
      [Zm.TND]: 3,
      [Zm.TOP]: 2,
      [Zm.TRY]: 2,
      [Zm.TTD]: 2,
      [Zm.TWD]: 2,
      [Zm.TZS]: 2,
      [Zm.UAH]: 2,
      [Zm.UGX]: 0,
      [Zm.USD]: 2,
      [Zm.USN]: 2,
      [Zm.USS]: 2,
      [Zm.UYI]: 0,
      [Zm.UYU]: 2,
      [Zm.UZS]: 2,
      [Zm.VEF]: 2,
      [Zm.VND]: 0,
      [Zm.VUV]: 0,
      [Zm.WST]: 2,
      [Zm.XAF]: 0,
      [Zm.XAG]: 0,
      [Zm.XAU]: 0,
      [Zm.XBA]: 0,
      [Zm.XBB]: 0,
      [Zm.XBC]: 0,
      [Zm.XBD]: 0,
      [Zm.XCD]: 2,
      [Zm.XDR]: 0,
      [Zm.XFU]: 0,
      [Zm.XOF]: 0,
      [Zm.XPD]: 0,
      [Zm.XPF]: 0,
      [Zm.XPT]: 0,
      [Zm.XSU]: 0,
      [Zm.XTS]: 0,
      [Zm.XUA]: 0,
      [Zm.YER]: 2,
      [Zm.ZAR]: 2,
      [Zm.ZMW]: 2,
      [Zm.ZWL]: 2
    };
    var zm, Ym = {
        formatPrice: function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Ui,
            currency: ei
          } = ii;
          return Intl.NumberFormat(ui, {
            style: "currency",
            currency: ei
          }).format(function(ii, ui) {
            const Ui = Qm[ui];
            if (null == Ui) return console.warn(`Unexpected currency ${ui}`), ii;
            return new Xm(ii).dividedBy(10 ** Ui).toNumber()
          }(Ui, ei))
        }
      },
      dm = {
        exports: {}
      };
    zm || (zm = 1, function(ii, ui) {
      var Ui = "__lodash_hash_undefined__",
        ei = 9007199254740991,
        Wi = "[object Arguments]",
        mi = "[object Array]",
        li = "[object Boolean]",
        Gi = "[object Date]",
        Ii = "[object Error]",
        vi = "[object Function]",
        Si = "[object Map]",
        Pi = "[object Number]",
        Di = "[object Object]",
        Zi = "[object Promise]",
        Xi = "[object RegExp]",
        Qi = "[object Set]",
        zi = "[object String]",
        Yi = "[object Symbol]",
        di = "[object WeakMap]",
        si = "[object ArrayBuffer]",
        Oi = "[object DataView]",
        ti = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Ti = /^\w*$/,
        qi = /^\./,
        gi = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ri = /\\(\\)?/g,
        ki = /^\[object .+?Constructor\]$/,
        ji = /^(?:0|[1-9]\d*)$/,
        ni = {};
      ni["[object Float32Array]"] = ni["[object Float64Array]"] = ni["[object Int8Array]"] = ni["[object Int16Array]"] = ni["[object Int32Array]"] = ni["[object Uint8Array]"] = ni["[object Uint8ClampedArray]"] = ni["[object Uint16Array]"] = ni["[object Uint32Array]"] = !0, ni[Wi] = ni[mi] = ni[si] = ni[li] = ni[Oi] = ni[Gi] = ni[Ii] = ni[vi] = ni[Si] = ni[Pi] = ni[Di] = ni[Xi] = ni[Qi] = ni[zi] = ni[di] = !1;
      var Vi = "object" == typeof Ri && Ri && Ri.Object === Object && Ri,
        Hi = "object" == typeof self && self && self.Object === Object && self,
        Ei = Vi || Hi || Function("return this")(),
        fi = ui && !ui.nodeType && ui,
        Ni = fi && ii && !ii.nodeType && ii,
        yi = Ni && Ni.exports === fi && Vi.process,
        Ki = function() {
          try {
            return yi && yi.binding("util")
          } catch (ii) {}
        }(),
        ci = Ki && Ki.isTypedArray;

      function oi(ii, ui) {
        for (var Ui = -1, ei = ii ? ii.length : 0; ++Ui < ei && !1 !== ui(ii[Ui], Ui, ii););
        return ii
      }

      function Fi(ii, ui) {
        for (var Ui = -1, ei = ii ? ii.length : 0; ++Ui < ei;)
          if (ui(ii[Ui], Ui, ii)) return !0;
        return !1
      }

      function xi(ii) {
        var ui = !1;
        if (null != ii && "function" != typeof ii.toString) try {
          ui = !!(ii + "")
        } catch (Ui) {}
        return ui
      }

      function ai(ii) {
        var ui = -1,
          Ui = Array(ii.size);
        return ii.forEach((function(ii, ei) {
          Ui[++ui] = [ei, ii]
        })), Ui
      }

      function Ai(ii, ui) {
        return function(Ui) {
          return ii(ui(Ui))
        }
      }

      function Mi(ii) {
        var ui = -1,
          Ui = Array(ii.size);
        return ii.forEach((function(ii) {
          Ui[++ui] = ii
        })), Ui
      }
      var bi = Array.prototype,
        Ji = Function.prototype,
        wi = Object.prototype,
        Bi = Ei["__core-js_shared__"],
        Li = function() {
          var ii = /[^.]+$/.exec(Bi && Bi.keys && Bi.keys.IE_PROTO || "");
          return ii ? "Symbol(src)_1." + ii : ""
        }(),
        Ci = Ji.toString,
        iu = wi.hasOwnProperty,
        uu = wi.toString,
        Uu = RegExp("^" + Ci.call(iu).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        eu = Ei.Symbol,
        Ru = Ei.Uint8Array,
        Wu = Ai(Object.getPrototypeOf, Object),
        mu = Object.create,
        lu = wi.propertyIsEnumerable,
        Gu = bi.splice,
        Iu = Ai(Object.keys, Object),
        vu = au(Ei, "DataView"),
        Su = au(Ei, "Map"),
        Pu = au(Ei, "Promise"),
        Du = au(Ei, "Set"),
        Zu = au(Ei, "WeakMap"),
        Xu = au(Object, "create"),
        Qu = Lu(vu),
        zu = Lu(Su),
        Yu = Lu(Pu),
        du = Lu(Du),
        su = Lu(Zu),
        Ou = eu ? eu.prototype : void 0,
        tu = Ou ? Ou.valueOf : void 0,
        Tu = Ou ? Ou.toString : void 0;

      function qu(ii) {
        var ui = -1,
          Ui = ii ? ii.length : 0;
        for (this.clear(); ++ui < Ui;) {
          var ei = ii[ui];
          this.set(ei[0], ei[1])
        }
      }

      function hu(ii) {
        var ui = -1,
          Ui = ii ? ii.length : 0;
        for (this.clear(); ++ui < Ui;) {
          var ei = ii[ui];
          this.set(ei[0], ei[1])
        }
      }

      function gu(ii) {
        var ui = -1,
          Ui = ii ? ii.length : 0;
        for (this.clear(); ++ui < Ui;) {
          var ei = ii[ui];
          this.set(ei[0], ei[1])
        }
      }

      function ru(ii) {
        var ui = -1,
          Ui = ii ? ii.length : 0;
        for (this.__data__ = new gu; ++ui < Ui;) this.add(ii[ui])
      }

      function ku(ii) {
        this.__data__ = new hu(ii)
      }

      function ju(ii, ui) {
        var Ui = UU(ii) || uU(ii) ? function(ii, ui) {
            for (var Ui = -1, ei = Array(ii); ++Ui < ii;) ei[Ui] = ui(Ui);
            return ei
          }(ii.length, String) : [],
          ei = Ui.length,
          Ri = !!ei;
        for (var Wi in ii) !iu.call(ii, Wi) || Ri && ("length" == Wi || Mu(Wi, ei)) || Ui.push(Wi);
        return Ui
      }

      function nu(ii, ui) {
        for (var Ui = ii.length; Ui--;)
          if (iU(ii[Ui][0], ui)) return Ui;
        return -1
      }
      qu.prototype.clear = function() {
        this.__data__ = Xu ? Xu(null) : {}
      }, qu.prototype.delete = function(ii) {
        return this.has(ii) && delete this.__data__[ii]
      }, qu.prototype.get = function(ii) {
        var ui = this.__data__;
        if (Xu) {
          var ei = ui[ii];
          return ei === Ui ? void 0 : ei
        }
        return iu.call(ui, ii) ? ui[ii] : void 0
      }, qu.prototype.has = function(ii) {
        var ui = this.__data__;
        return Xu ? void 0 !== ui[ii] : iu.call(ui, ii)
      }, qu.prototype.set = function(ii, ui) {
        return this.__data__[ii] = Xu && void 0 === ui ? Ui : ui, this
      }, hu.prototype.clear = function() {
        this.__data__ = []
      }, hu.prototype.delete = function(ii) {
        var ui = this.__data__,
          Ui = nu(ui, ii);
        return !(Ui < 0) && (Ui == ui.length - 1 ? ui.pop() : Gu.call(ui, Ui, 1), !0)
      }, hu.prototype.get = function(ii) {
        var ui = this.__data__,
          Ui = nu(ui, ii);
        return Ui < 0 ? void 0 : ui[Ui][1]
      }, hu.prototype.has = function(ii) {
        return nu(this.__data__, ii) > -1
      }, hu.prototype.set = function(ii, ui) {
        var Ui = this.__data__,
          ei = nu(Ui, ii);
        return ei < 0 ? Ui.push([ii, ui]) : Ui[ei][1] = ui, this
      }, gu.prototype.clear = function() {
        this.__data__ = {
          hash: new qu,
          map: new(Su || hu),
          string: new qu
        }
      }, gu.prototype.delete = function(ii) {
        return xu(this, ii).delete(ii)
      }, gu.prototype.get = function(ii) {
        return xu(this, ii).get(ii)
      }, gu.prototype.has = function(ii) {
        return xu(this, ii).has(ii)
      }, gu.prototype.set = function(ii, ui) {
        return xu(this, ii).set(ii, ui), this
      }, ru.prototype.add = ru.prototype.push = function(ii) {
        return this.__data__.set(ii, Ui), this
      }, ru.prototype.has = function(ii) {
        return this.__data__.has(ii)
      }, ku.prototype.clear = function() {
        this.__data__ = new hu
      }, ku.prototype.delete = function(ii) {
        return this.__data__.delete(ii)
      }, ku.prototype.get = function(ii) {
        return this.__data__.get(ii)
      }, ku.prototype.has = function(ii) {
        return this.__data__.has(ii)
      }, ku.prototype.set = function(ii, ui) {
        var Ui = this.__data__;
        if (Ui instanceof hu) {
          var ei = Ui.__data__;
          if (!Su || ei.length < 199) return ei.push([ii, ui]), this;
          Ui = this.__data__ = new gu(ei)
        }
        return Ui.set(ii, ui), this
      };
      var Vu = function(ii, ui, Ui) {
        for (var ei = -1, Ri = Object(ii), Wi = Ui(ii), mi = Wi.length; mi--;) {
          var li = Wi[++ei];
          if (!1 === ui(Ri[li], li, Ri)) break
        }
        return ii
      };

      function Hu(ii, ui) {
        return ii && Vu(ii, ui, SU)
      }

      function Eu(ii, ui) {
        for (var Ui = 0, ei = (ui = bu(ui, ii) ? [ui] : ou(ui)).length; null != ii && Ui < ei;) ii = ii[pu(ui[Ui++])];
        return Ui && Ui == ei ? ii : void 0
      }

      function fu(ii, ui) {
        return null != ii && ui in Object(ii)
      }

      function Nu(ii, ui, Ui, ei, Ri) {
        return ii === ui || (null == ii || null == ui || !mU(ii) && !lU(ui) ? ii !== ii && ui !== ui : function(ii, ui, Ui, ei, Ri, vi) {
          var Zi = UU(ii),
            di = UU(ui),
            ti = mi,
            Ti = mi;
          Zi || (ti = (ti = Au(ii)) == Wi ? Di : ti), di || (Ti = (Ti = Au(ui)) == Wi ? Di : Ti);
          var qi = ti == Di && !xi(ii),
            gi = Ti == Di && !xi(ui),
            ri = ti == Ti;
          if (ri && !qi) return vi || (vi = new ku), Zi || vU(ii) ? Fu(ii, ui, Ui, ei, Ri, vi) : function(ii, ui, Ui, ei, Ri, Wi, mi) {
            switch (Ui) {
              case Oi:
                if (ii.byteLength != ui.byteLength || ii.byteOffset != ui.byteOffset) return !1;
                ii = ii.buffer, ui = ui.buffer;
              case si:
                return !(ii.byteLength != ui.byteLength || !ei(new Ru(ii), new Ru(ui)));
              case li:
              case Gi:
              case Pi:
                return iU(+ii, +ui);
              case Ii:
                return ii.name == ui.name && ii.message == ui.message;
              case Xi:
              case zi:
                return ii == ui + "";
              case Si:
                var vi = ai;
              case Qi:
                var Di = 2 & Wi;
                if (vi || (vi = Mi), ii.size != ui.size && !Di) return !1;
                var Zi = mi.get(ii);
                if (Zi) return Zi == ui;
                Wi |= 1, mi.set(ii, ui);
                var di = Fu(vi(ii), vi(ui), ei, Ri, Wi, mi);
                return mi.delete(ii), di;
              case Yi:
                if (tu) return tu.call(ii) == tu.call(ui)
            }
            return !1
          }(ii, ui, ti, Ui, ei, Ri, vi);
          if (!(2 & Ri)) {
            var ki = qi && iu.call(ii, "__wrapped__"),
              ji = gi && iu.call(ui, "__wrapped__");
            if (ki || ji) {
              var ni = ki ? ii.value() : ii,
                Vi = ji ? ui.value() : ui;
              return vi || (vi = new ku), Ui(ni, Vi, ei, Ri, vi)
            }
          }
          return !!ri && (vi || (vi = new ku), function(ii, ui, Ui, ei, Ri, Wi) {
            var mi = 2 & Ri,
              li = SU(ii),
              Gi = li.length,
              Ii = SU(ui),
              vi = Ii.length;
            if (Gi != vi && !mi) return !1;
            for (var Si = Gi; Si--;) {
              var Pi = li[Si];
              if (!(mi ? Pi in ui : iu.call(ui, Pi))) return !1
            }
            var Di = Wi.get(ii);
            if (Di && Wi.get(ui)) return Di == ui;
            var Zi = !0;
            Wi.set(ii, ui), Wi.set(ui, ii);
            for (var Xi = mi; ++Si < Gi;) {
              var Qi = ii[Pi = li[Si]],
                zi = ui[Pi];
              if (ei) var Yi = mi ? ei(zi, Qi, Pi, ui, ii, Wi) : ei(Qi, zi, Pi, ii, ui, Wi);
              if (!(void 0 === Yi ? Qi === zi || Ui(Qi, zi, ei, Ri, Wi) : Yi)) {
                Zi = !1;
                break
              }
              Xi || (Xi = "constructor" == Pi)
            }
            if (Zi && !Xi) {
              var di = ii.constructor,
                si = ui.constructor;
              di == si || !("constructor" in ii) || !("constructor" in ui) || "function" == typeof di && di instanceof di && "function" == typeof si && si instanceof si || (Zi = !1)
            }
            return Wi.delete(ii), Wi.delete(ui), Zi
          }(ii, ui, Ui, ei, Ri, vi))
        }(ii, ui, Nu, Ui, ei, Ri))
      }

      function yu(ii) {
        return !(!mU(ii) || (ui = ii, Li && Li in ui)) && (RU(ii) || xi(ii) ? Uu : ki).test(Lu(ii));
        var ui
      }

      function Ku(ii) {
        return "function" == typeof ii ? ii : null == ii ? PU : "object" == typeof ii ? UU(ii) ? (ui = ii[0], Ui = ii[1], bu(ui) && Ju(Ui) ? wu(pu(ui), Ui) : function(ii) {
          var ei = function(ii, ui, Ui) {
            var ei = null == ii ? void 0 : Eu(ii, ui);
            return void 0 === ei ? Ui : ei
          }(ii, ui);
          return void 0 === ei && ei === Ui ? function(ii, ui) {
            return null != ii && function(ii, ui, Ui) {
              ui = bu(ui, ii) ? [ui] : ou(ui);
              for (var ei, Ri = -1, Wi = ui.length; ++Ri < Wi;) {
                var mi = pu(ui[Ri]);
                if (!(ei = null != ii && Ui(ii, mi))) break;
                ii = ii[mi]
              }
              return ei || !!(Wi = ii ? ii.length : 0) && WU(Wi) && Mu(mi, Wi) && (UU(ii) || uU(ii))
            }(ii, ui, fu)
          }(ii, ui) : Nu(Ui, ei, void 0, 3)
        }) : function(ii) {
          var ui = function(ii) {
            for (var ui = SU(ii), Ui = ui.length; Ui--;) {
              var ei = ui[Ui],
                Ri = ii[ei];
              ui[Ui] = [ei, Ri, Ju(Ri)]
            }
            return ui
          }(ii);
          return 1 == ui.length && ui[0][2] ? wu(ui[0][0], ui[0][1]) : function(Ui) {
            return Ui === ii || function(ii, ui, Ui, ei) {
              var Ri = Ui.length,
                Wi = Ri;
              if (null == ii) return !Wi;
              for (ii = Object(ii); Ri--;) {
                var mi = Ui[Ri];
                if (mi[2] ? mi[1] !== ii[mi[0]] : !(mi[0] in ii)) return !1
              }
              for (; ++Ri < Wi;) {
                var li = (mi = Ui[Ri])[0],
                  Gi = ii[li],
                  Ii = mi[1];
                if (mi[2]) {
                  if (void 0 === Gi && !(li in ii)) return !1
                } else if (!Nu(Ii, Gi, ei, 3, new ku)) return !1
              }
              return !0
            }(Ui, 0, ui)
          }
        }(ii) : function(ii) {
          return bu(ii) ? (ui = pu(ii), function(ii) {
            return null == ii ? void 0 : ii[ui]
          }) : function(ii) {
            return function(ui) {
              return Eu(ui, ii)
            }
          }(ii);
          var ui
        }(ii);
        var ui, Ui
      }

      function cu(ii) {
        if (! function(ii) {
            var ui = ii && ii.constructor,
              Ui = "function" == typeof ui && ui.prototype || wi;
            return ii === Ui
          }(ii)) return Iu(ii);
        var ui = [];
        for (var Ui in Object(ii)) iu.call(ii, Ui) && "constructor" != Ui && ui.push(Ui);
        return ui
      }

      function ou(ii) {
        return UU(ii) ? ii : Bu(ii)
      }

      function Fu(ii, ui, Ui, ei, Ri, Wi) {
        var mi = 2 & Ri,
          li = ii.length,
          Gi = ui.length;
        if (li != Gi && !(mi && Gi > li)) return !1;
        var Ii = Wi.get(ii);
        if (Ii && Wi.get(ui)) return Ii == ui;
        var vi = -1,
          Si = !0,
          Pi = 1 & Ri ? new ru : void 0;
        for (Wi.set(ii, ui), Wi.set(ui, ii); ++vi < li;) {
          var Di = ii[vi],
            Zi = ui[vi];
          if (ei) var Xi = mi ? ei(Zi, Di, vi, ui, ii, Wi) : ei(Di, Zi, vi, ii, ui, Wi);
          if (void 0 !== Xi) {
            if (Xi) continue;
            Si = !1;
            break
          }
          if (Pi) {
            if (!Fi(ui, (function(ii, ui) {
                if (!Pi.has(ui) && (Di === ii || Ui(Di, ii, ei, Ri, Wi))) return Pi.add(ui)
              }))) {
              Si = !1;
              break
            }
          } else if (Di !== Zi && !Ui(Di, Zi, ei, Ri, Wi)) {
            Si = !1;
            break
          }
        }
        return Wi.delete(ii), Wi.delete(ui), Si
      }

      function xu(ii, ui) {
        var Ui = ii.__data__;
        return function(ii) {
          var ui = typeof ii;
          return "string" == ui || "number" == ui || "symbol" == ui || "boolean" == ui ? "__proto__" !== ii : null === ii
        }(ui) ? Ui["string" == typeof ui ? "string" : "hash"] : Ui.map
      }

      function au(ii, ui) {
        var Ui = function(ii, ui) {
          return null == ii ? void 0 : ii[ui]
        }(ii, ui);
        return yu(Ui) ? Ui : void 0
      }
      var Au = function(ii) {
        return uu.call(ii)
      };

      function Mu(ii, ui) {
        return !!(ui = null == ui ? ei : ui) && ("number" == typeof ii || ji.test(ii)) && ii > -1 && ii % 1 == 0 && ii < ui
      }

      function bu(ii, ui) {
        if (UU(ii)) return !1;
        var Ui = typeof ii;
        return !("number" != Ui && "symbol" != Ui && "boolean" != Ui && null != ii && !GU(ii)) || Ti.test(ii) || !ti.test(ii) || null != ui && ii in Object(ui)
      }

      function Ju(ii) {
        return ii === ii && !mU(ii)
      }

      function wu(ii, ui) {
        return function(Ui) {
          return null != Ui && Ui[ii] === ui && (void 0 !== ui || ii in Object(Ui))
        }
      }(vu && Au(new vu(new ArrayBuffer(1))) != Oi || Su && Au(new Su) != Si || Pu && Au(Pu.resolve()) != Zi || Du && Au(new Du) != Qi || Zu && Au(new Zu) != di) && (Au = function(ii) {
        var ui = uu.call(ii),
          Ui = ui == Di ? ii.constructor : void 0,
          ei = Ui ? Lu(Ui) : void 0;
        if (ei) switch (ei) {
          case Qu:
            return Oi;
          case zu:
            return Si;
          case Yu:
            return Zi;
          case du:
            return Qi;
          case su:
            return di
        }
        return ui
      });
      var Bu = Cu((function(ii) {
        var ui;
        ii = null == (ui = ii) ? "" : function(ii) {
          if ("string" == typeof ii) return ii;
          if (GU(ii)) return Tu ? Tu.call(ii) : "";
          var ui = ii + "";
          return "0" == ui && 1 / ii == -1 / 0 ? "-0" : ui
        }(ui);
        var Ui = [];
        return qi.test(ii) && Ui.push(""), ii.replace(gi, (function(ii, ui, ei, Ri) {
          Ui.push(ei ? Ri.replace(ri, "$1") : ui || ii)
        })), Ui
      }));

      function pu(ii) {
        if ("string" == typeof ii || GU(ii)) return ii;
        var ui = ii + "";
        return "0" == ui && 1 / ii == -1 / 0 ? "-0" : ui
      }

      function Lu(ii) {
        if (null != ii) {
          try {
            return Ci.call(ii)
          } catch (ui) {}
          try {
            return ii + ""
          } catch (ui) {}
        }
        return ""
      }

      function Cu(ii, ui) {
        if ("function" != typeof ii || ui && "function" != typeof ui) throw new TypeError("Expected a function");
        var Ui = function() {
          var ei = arguments,
            Ri = ui ? ui.apply(this, ei) : ei[0],
            Wi = Ui.cache;
          if (Wi.has(Ri)) return Wi.get(Ri);
          var mi = ii.apply(this, ei);
          return Ui.cache = Wi.set(Ri, mi), mi
        };
        return Ui.cache = new(Cu.Cache || gu), Ui
      }

      function iU(ii, ui) {
        return ii === ui || ii !== ii && ui !== ui
      }

      function uU(ii) {
        return function(ii) {
          return lU(ii) && eU(ii)
        }(ii) && iu.call(ii, "callee") && (!lu.call(ii, "callee") || uu.call(ii) == Wi)
      }
      Cu.Cache = gu;
      var UU = Array.isArray;

      function eU(ii) {
        return null != ii && WU(ii.length) && !RU(ii)
      }

      function RU(ii) {
        var ui = mU(ii) ? uu.call(ii) : "";
        return ui == vi || "[object GeneratorFunction]" == ui
      }

      function WU(ii) {
        return "number" == typeof ii && ii > -1 && ii % 1 == 0 && ii <= ei
      }

      function mU(ii) {
        var ui = typeof ii;
        return !!ii && ("object" == ui || "function" == ui)
      }

      function lU(ii) {
        return !!ii && "object" == typeof ii
      }

      function GU(ii) {
        return "symbol" == typeof ii || lU(ii) && uu.call(ii) == Yi
      }
      var IU, vU = ci ? (IU = ci, function(ii) {
        return IU(ii)
      }) : function(ii) {
        return lU(ii) && WU(ii.length) && !!ni[uu.call(ii)]
      };

      function SU(ii) {
        return eU(ii) ? ju(ii) : cu(ii)
      }

      function PU(ii) {
        return ii
      }
      ii.exports = function(ii, ui, Ui) {
        var ei, Ri = UU(ii) || vU(ii);
        if (ui = Ku(ui), null == Ui)
          if (Ri || mU(ii)) {
            var Wi = ii.constructor;
            Ui = Ri ? UU(ii) ? new Wi : [] : RU(Wi) && mU(ei = Wu(ii)) ? mu(ei) : {}
          } else Ui = {};
        return (Ri ? oi : Hu)(ii, (function(ii, ei, Ri) {
          return ui(Ui, ii, ei, Ri)
        })), Ui
      }
    }(dm, dm.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: sm
    } = ei
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);