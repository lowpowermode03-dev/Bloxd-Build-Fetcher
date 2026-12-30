export const id = 218;
export const ids = [218];
export const modules = {
  11109: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Qo,
      f: () => ds,
      g: () => Pv,
      i: () => Lx
    });
    var sw = {};
    xw.r(sw), xw.d(sw, {
      e: () => Rs,
      h: () => Gs,
      f: () => es,
      i: () => Us,
      k: () => Ts,
      n: () => YK,
      t: () => qs,
      q: () => us,
      w: () => MK,
      y: () => SK,
      A: () => cK,
      D: () => as,
      H: () => As,
      L: () => HK,
      M: () => DK,
      Q: () => tK,
      X: () => hs,
      T: () => ks,
      Y: () => mK,
      ab: () => bK
    });
    var Kw = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function ow(ww) {
      return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
    }
    var vw, Ow = {
      exports: {}
    };
    var Ww, Sw, Cw = (vw || (vw = 1, function(ww) {
        var dw = Object.prototype.hasOwnProperty,
          xw = "~";

        function sw() {}

        function Kw(ww, dw, xw) {
          this.fn = ww, this.context = dw, this.once = xw || !1
        }

        function ow(ww, dw, sw, ow, vw) {
          if ("function" !== typeof sw) throw new TypeError("The listener must be a function");
          var Ow = new Kw(sw, ow || ww, vw),
            Ww = xw ? xw + dw : dw;
          return ww._events[Ww] ? ww._events[Ww].fn ? ww._events[Ww] = [ww._events[Ww], Ow] : ww._events[Ww].push(Ow) : (ww._events[Ww] = Ow, ww._eventsCount++), ww
        }

        function vw(ww, dw) {
          0 === --ww._eventsCount ? ww._events = new sw : delete ww._events[dw]
        }

        function Ow() {
          this._events = new sw, this._eventsCount = 0
        }
        Object.create && (sw.prototype = Object.create(null), (new sw).__proto__ || (xw = !1)), Ow.prototype.eventNames = function() {
          var ww, sw, Kw = [];
          if (0 === this._eventsCount) return Kw;
          for (sw in ww = this._events) dw.call(ww, sw) && Kw.push(xw ? sw.slice(1) : sw);
          return Object.getOwnPropertySymbols ? Kw.concat(Object.getOwnPropertySymbols(ww)) : Kw
        }, Ow.prototype.listeners = function(ww) {
          var dw = xw ? xw + ww : ww,
            sw = this._events[dw];
          if (!sw) return [];
          if (sw.fn) return [sw.fn];
          for (var Kw = 0, ow = sw.length, vw = new Array(ow); Kw < ow; Kw++) vw[Kw] = sw[Kw].fn;
          return vw
        }, Ow.prototype.listenerCount = function(ww) {
          var dw = xw ? xw + ww : ww,
            sw = this._events[dw];
          return sw ? sw.fn ? 1 : sw.length : 0
        }, Ow.prototype.emit = function(ww, dw, sw, Kw, ow, vw) {
          var Ow = xw ? xw + ww : ww;
          if (!this._events[Ow]) return !1;
          var Ww, Sw, Cw = this._events[Ow],
            Hw = arguments.length;
          if (Cw.fn) {
            switch (Cw.once && this.removeListener(ww, Cw.fn, void 0, !0), Hw) {
              case 1:
                return Cw.fn.call(Cw.context), !0;
              case 2:
                return Cw.fn.call(Cw.context, dw), !0;
              case 3:
                return Cw.fn.call(Cw.context, dw, sw), !0;
              case 4:
                return Cw.fn.call(Cw.context, dw, sw, Kw), !0;
              case 5:
                return Cw.fn.call(Cw.context, dw, sw, Kw, ow), !0;
              case 6:
                return Cw.fn.call(Cw.context, dw, sw, Kw, ow, vw), !0
            }
            for (Sw = 1, Ww = new Array(Hw - 1); Sw < Hw; Sw++) Ww[Sw - 1] = arguments[Sw];
            Cw.fn.apply(Cw.context, Ww)
          } else {
            var bw, mw = Cw.length;
            for (Sw = 0; Sw < mw; Sw++) switch (Cw[Sw].once && this.removeListener(ww, Cw[Sw].fn, void 0, !0), Hw) {
              case 1:
                Cw[Sw].fn.call(Cw[Sw].context);
                break;
              case 2:
                Cw[Sw].fn.call(Cw[Sw].context, dw);
                break;
              case 3:
                Cw[Sw].fn.call(Cw[Sw].context, dw, sw);
                break;
              case 4:
                Cw[Sw].fn.call(Cw[Sw].context, dw, sw, Kw);
                break;
              default:
                if (!Ww)
                  for (bw = 1, Ww = new Array(Hw - 1); bw < Hw; bw++) Ww[bw - 1] = arguments[bw];
                Cw[Sw].fn.apply(Cw[Sw].context, Ww)
            }
          }
          return !0
        }, Ow.prototype.on = function(ww, dw, xw) {
          return ow(this, ww, dw, xw, !1)
        }, Ow.prototype.once = function(ww, dw, xw) {
          return ow(this, ww, dw, xw, !0)
        }, Ow.prototype.removeListener = function(ww, dw, sw, Kw) {
          var ow = xw ? xw + ww : ww;
          if (!this._events[ow]) return this;
          if (!dw) return vw(this, ow), this;
          var Ow = this._events[ow];
          if (Ow.fn) Ow.fn !== dw || Kw && !Ow.once || sw && Ow.context !== sw || vw(this, ow);
          else {
            for (var Ww = 0, Sw = [], Cw = Ow.length; Ww < Cw; Ww++)(Ow[Ww].fn !== dw || Kw && !Ow[Ww].once || sw && Ow[Ww].context !== sw) && Sw.push(Ow[Ww]);
            Sw.length ? this._events[ow] = 1 === Sw.length ? Sw[0] : Sw : vw(this, ow)
          }
          return this
        }, Ow.prototype.Zb = function(ww) {
          var dw;
          return ww ? (dw = xw ? xw + ww : ww, this._events[dw] && vw(this, dw)) : (this._events = new sw, this._eventsCount = 0), this
        }, Ow.prototype.off = Ow.prototype.removeListener, Ow.prototype.addListener = Ow.prototype.on, Ow.prefixed = xw, Ow.EventEmitter = Ow, ww.exports = Ow
      }(Ow)), Ow.exports),
      Hw = ow(Cw);
    ! function(ww) {
      ww.assertEqual = ww => ww, ww.assertIs = function(ww) {}, ww.assertNever = function(ww) {
        throw new Error
      }, ww.arrayToEnum = ww => {
        const dw = {};
        for (const xw of ww) dw[xw] = xw;
        return dw
      }, ww.getValidEnumValues = dw => {
        const xw = ww.objectKeys(dw).filter((ww => "number" !== typeof dw[dw[ww]])),
          sw = {};
        for (const ww of xw) sw[ww] = dw[ww];
        return ww.objectValues(sw)
      }, ww.objectValues = dw => ww.objectKeys(dw).map((function(ww) {
        return dw[ww]
      })), ww.objectKeys = "function" === typeof Object.keys ? ww => Object.keys(ww) : ww => {
        const dw = [];
        for (const xw in ww) Object.prototype.hasOwnProperty.call(ww, xw) && dw.push(xw);
        return dw
      }, ww.find = (ww, dw) => {
        for (const xw of ww)
          if (dw(xw)) return xw
      }, ww.isInteger = "function" === typeof Number.isInteger ? ww => Number.isInteger(ww) : ww => "number" === typeof ww && isFinite(ww) && Math.floor(ww) === ww, ww.joinValues = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ww.map((ww => "string" === typeof ww ? `'${ww}'` : ww)).join(dw)
      }, ww.jsonStringifyReplacer = (ww, dw) => "bigint" === typeof dw ? dw.toString() : dw
    }(Ww || (Ww = {})),
    function(ww) {
      ww.mergeShapes = (ww, dw) => ({
        ...ww,
        ...dw
      })
    }(Sw || (Sw = {}));
    const bw = Ww.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      mw = ww => {
        switch (typeof ww) {
          case "undefined":
            return bw.undefined;
          case "string":
            return bw.string;
          case "number":
            return isNaN(ww) ? bw.nan : bw.number;
          case "boolean":
            return bw.boolean;
          case "function":
            return bw.function;
          case "bigint":
            return bw.bigint;
          case "symbol":
            return bw.symbol;
          case "object":
            return Array.isArray(ww) ? bw.array : null === ww ? bw.null : ww.then && "function" === typeof ww.then && ww.catch && "function" === typeof ww.catch ? bw.promise : "undefined" !== typeof Map && ww instanceof Map ? bw.map : "undefined" !== typeof Set && ww instanceof Set ? bw.set : "undefined" !== typeof Date && ww instanceof Date ? bw.date : bw.object;
          default:
            return bw.unknown
        }
      },
      Dw = Ww.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Yw extends Error {
      constructor(ww) {
        var dw;
        super(), dw = this, this.issues = [], this.addIssue = ww => {
          this.issues = [...this.issues, ww]
        }, this.addIssues = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          dw.issues = [...dw.issues, ...ww]
        };
        const xw = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, xw) : this.__proto__ = xw, this.name = "ZodError", this.issues = ww
      }
      get errors() {
        return this.issues
      }
      format(ww) {
        const dw = ww || function(ww) {
            return ww.message
          },
          xw = {
            _errors: []
          },
          sw = ww => {
            for (const Kw of ww.issues)
              if ("invalid_union" === Kw.code) Kw.unionErrors.map(sw);
              else if ("invalid_return_type" === Kw.code) sw(Kw.returnTypeError);
            else if ("invalid_arguments" === Kw.code) sw(Kw.argumentsError);
            else if (0 === Kw.path.length) xw._errors.push(dw(Kw));
            else {
              let ww = xw,
                sw = 0;
              for (; sw < Kw.path.length;) {
                const xw = Kw.path[sw];
                sw === Kw.path.length - 1 ? (ww[xw] = ww[xw] || {
                  _errors: []
                }, ww[xw]._errors.push(dw(Kw))) : ww[xw] = ww[xw] || {
                  _errors: []
                }, ww = ww[xw], sw++
              }
            }
          };
        return sw(this), xw
      }
      static assert(ww) {
        if (!(ww instanceof Yw)) throw new Error(`Not a ZodError: ${ww}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Ww.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ww => ww.message;
        const dw = {},
          xw = [];
        for (const sw of this.issues) sw.path.length > 0 ? (dw[sw.path[0]] = dw[sw.path[0]] || [], dw[sw.path[0]].push(ww(sw))) : xw.push(ww(sw));
        return {
          formErrors: xw,
          fieldErrors: dw
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Yw.create = ww => new Yw(ww);
    const tw = (ww, dw) => {
      let xw;
      switch (ww.code) {
        case Dw.invalid_type:
          xw = ww.received === bw.undefined ? "Required" : `Expected ${ww.expected}, received ${ww.received}`;
          break;
        case Dw.invalid_literal:
          xw = `Invalid literal value, expected ${JSON.stringify(ww.expected,Ww.jsonStringifyReplacer)}`;
          break;
        case Dw.unrecognized_keys:
          xw = `Unrecognized key(s) in object: ${Ww.joinValues(ww.keys,", ")}`;
          break;
        case Dw.invalid_union:
          xw = "Invalid input";
          break;
        case Dw.invalid_union_discriminator:
          xw = `Invalid discriminator value. Expected ${Ww.joinValues(ww.options)}`;
          break;
        case Dw.invalid_enum_value:
          xw = `Invalid enum value. Expected ${Ww.joinValues(ww.options)}, received '${ww.received}'`;
          break;
        case Dw.invalid_arguments:
          xw = "Invalid function arguments";
          break;
        case Dw.invalid_return_type:
          xw = "Invalid function return type";
          break;
        case Dw.invalid_date:
          xw = "Invalid date";
          break;
        case Dw.invalid_string:
          "object" === typeof ww.validation ? "includes" in ww.validation ? (xw = `Invalid input: must include "${ww.validation.includes}"`, "number" === typeof ww.validation.position && (xw = `${xw} at one or more positions greater than or equal to ${ww.validation.position}`)) : "startsWith" in ww.validation ? xw = `Invalid input: must start with "${ww.validation.startsWith}"` : "endsWith" in ww.validation ? xw = `Invalid input: must end with "${ww.validation.endsWith}"` : Ww.assertNever(ww.validation) : xw = "regex" !== ww.validation ? `Invalid ${ww.validation}` : "Invalid";
          break;
        case Dw.too_small:
          xw = "array" === ww.type ? `Array must contain ${ww.exact?"exactly":ww.inclusive?"at least":"more than"} ${ww.minimum} element(s)` : "string" === ww.type ? `String must contain ${ww.exact?"exactly":ww.inclusive?"at least":"over"} ${ww.minimum} character(s)` : "number" === ww.type ? `Number must be ${ww.exact?"exactly equal to ":ww.inclusive?"greater than or equal to ":"greater than "}${ww.minimum}` : "date" === ww.type ? `Date must be ${ww.exact?"exactly equal to ":ww.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ww.minimum))}` : "Invalid input";
          break;
        case Dw.too_big:
          xw = "array" === ww.type ? `Array must contain ${ww.exact?"exactly":ww.inclusive?"at most":"less than"} ${ww.maximum} element(s)` : "string" === ww.type ? `String must contain ${ww.exact?"exactly":ww.inclusive?"at most":"under"} ${ww.maximum} character(s)` : "number" === ww.type ? `Number must be ${ww.exact?"exactly":ww.inclusive?"less than or equal to":"less than"} ${ww.maximum}` : "bigint" === ww.type ? `BigInt must be ${ww.exact?"exactly":ww.inclusive?"less than or equal to":"less than"} ${ww.maximum}` : "date" === ww.type ? `Date must be ${ww.exact?"exactly":ww.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ww.maximum))}` : "Invalid input";
          break;
        case Dw.custom:
          xw = "Invalid input";
          break;
        case Dw.invalid_intersection_types:
          xw = "Intersection results could not be merged";
          break;
        case Dw.not_multiple_of:
          xw = `Number must be a multiple of ${ww.multipleOf}`;
          break;
        case Dw.not_finite:
          xw = "Number must be finite";
          break;
        default:
          xw = dw.defaultError, Ww.assertNever(ww)
      }
      return {
        message: xw
      }
    };
    let Mw = tw;

    function nw() {
      return Mw
    }
    const Vw = ww => {
      const {
        data: dw,
        path: xw,
        errorMaps: sw,
        issueData: Kw
      } = ww, ow = [...xw, ...Kw.path || []], vw = {
        ...Kw,
        path: ow
      };
      if (void 0 !== Kw.message) return {
        ...Kw,
        path: ow,
        message: Kw.message
      };
      let Ow = "";
      const Ww = sw.filter((ww => !!ww)).slice().reverse();
      for (const Sw of Ww) Ow = Sw(vw, {
        data: dw,
        defaultError: Ow
      }).message;
      return {
        ...Kw,
        path: ow,
        message: Ow
      }
    };

    function Iw(ww, dw) {
      const xw = nw(),
        sw = Vw({
          issueData: dw,
          data: ww.data,
          path: ww.path,
          errorMaps: [ww.common.contextualErrorMap, ww.schemaErrorMap, xw, xw === tw ? void 0 : tw].filter((ww => !!ww))
        });
      ww.common.issues.push(sw)
    }
    class Nw {
      constructor() {
        this.value = "valid"
      }
      Qp() {
        "valid" === this.value && (this.value = "Qp")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ww, dw) {
        const xw = [];
        for (const sw of dw) {
          if ("aborted" === sw.status) return Pw;
          "Qp" === sw.status && ww.Qp(), xw.push(sw.value)
        }
        return {
          status: ww.value,
          value: xw
        }
      }
      static async mergeObjectAsync(ww, dw) {
        const xw = [];
        for (const sw of dw) {
          const ww = await sw.key,
            dw = await sw.value;
          xw.push({
            key: ww,
            value: dw
          })
        }
        return Nw.mergeObjectSync(ww, xw)
      }
      static mergeObjectSync(ww, dw) {
        const xw = {};
        for (const sw of dw) {
          const {
            key: dw,
            value: Kw
          } = sw;
          if ("aborted" === dw.status) return Pw;
          if ("aborted" === Kw.status) return Pw;
          "Qp" === dw.status && ww.Qp(), "Qp" === Kw.status && ww.Qp(), "__proto__" === dw.value || "undefined" === typeof Kw.value && !sw.alwaysSet || (xw[dw.value] = Kw.value)
        }
        return {
          status: ww.value,
          value: xw
        }
      }
    }
    const Pw = Object.freeze({
        status: "aborted"
      }),
      yw = ww => ({
        status: "Qp",
        value: ww
      }),
      Ew = ww => ({
        status: "valid",
        value: ww
      }),
      fw = ww => "aborted" === ww.status,
      Jw = ww => "Qp" === ww.status,
      pw = ww => "valid" === ww.status,
      Tw = ww => "undefined" !== typeof Promise && ww instanceof Promise;

    function Uw(ww, dw, xw, sw) {
      if ("function" === typeof dw ? ww !== dw || !sw : !dw.has(ww)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return dw.get(ww)
    }

    function iw(ww, dw, xw, sw, Kw) {
      if ("function" === typeof dw ? ww !== dw || !Kw : !dw.has(ww)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return dw.set(ww, xw), xw
    }
    var aw, Aw, jw;
    "function" === typeof SuppressedError && SuppressedError,
      function(ww) {
        ww.errToObj = ww => "string" === typeof ww ? {
          message: ww
        } : ww || {}, ww.toString = ww => "string" === typeof ww ? ww : null === ww || void 0 === ww ? void 0 : ww.message
      }(aw || (aw = {}));
    class hw {
      constructor(ww, dw, xw, sw) {
        this._cachedPath = [], this.parent = ww, this.data = dw, this._path = xw, this._key = sw
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const qw = (ww, dw) => {
      if (pw(dw)) return {
        success: !0,
        data: dw.value
      };
      if (!ww.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const dw = new Yw(ww.common.issues);
          return this._error = dw, this._error
        }
      }
    };

    function uw(ww) {
      if (!ww) return {};
      const {
        errorMap: dw,
        invalid_type_error: xw,
        required_error: sw,
        description: Kw
      } = ww;
      if (dw && (xw || sw)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (dw) return {
        errorMap: dw,
        description: Kw
      };
      return {
        errorMap: (dw, Kw) => {
          var ow, vw;
          const {
            message: Ow
          } = ww;
          return "invalid_enum_value" === dw.code ? {
            message: null !== Ow && void 0 !== Ow ? Ow : Kw.defaultError
          } : "undefined" === typeof Kw.data ? {
            message: null !== (ow = null !== Ow && void 0 !== Ow ? Ow : sw) && void 0 !== ow ? ow : Kw.defaultError
          } : "invalid_type" !== dw.code ? {
            message: Kw.defaultError
          } : {
            message: null !== (vw = null !== Ow && void 0 !== Ow ? Ow : xw) && void 0 !== vw ? vw : Kw.defaultError
          }
        },
        description: Kw
      }
    }
    class rw {
      constructor(ww) {
        this.spa = this.safeParseAsync, this._def = ww, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ww) {
        return mw(ww.data)
      }
      _getOrReturnCtx(ww, dw) {
        return dw || {
          common: ww.parent.common,
          data: ww.data,
          parsedType: mw(ww.data),
          schemaErrorMap: this._def.errorMap,
          path: ww.path,
          parent: ww.parent
        }
      }
      _processInputParams(ww) {
        return {
          status: new Nw,
          ctx: {
            common: ww.parent.common,
            data: ww.data,
            parsedType: mw(ww.data),
            schemaErrorMap: this._def.errorMap,
            path: ww.path,
            parent: ww.parent
          }
        }
      }
      _parseSync(ww) {
        const dw = this._parse(ww);
        if (Tw(dw)) throw new Error("Synchronous parse encountered promise.");
        return dw
      }
      _parseAsync(ww) {
        const dw = this._parse(ww);
        return Promise.resolve(dw)
      }
      parse(ww, dw) {
        const xw = this.safeParse(ww, dw);
        if (xw.success) return xw.data;
        throw xw.error
      }
      safeParse(ww, dw) {
        var xw;
        const sw = {
            common: {
              issues: [],
              async: null !== (xw = null === dw || void 0 === dw ? void 0 : dw.async) && void 0 !== xw && xw,
              contextualErrorMap: null === dw || void 0 === dw ? void 0 : dw.errorMap
            },
            path: (null === dw || void 0 === dw ? void 0 : dw.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ww,
            parsedType: mw(ww)
          },
          Kw = this._parseSync({
            data: ww,
            path: sw.path,
            parent: sw
          });
        return qw(sw, Kw)
      }
      async parseAsync(ww, dw) {
        const xw = await this.safeParseAsync(ww, dw);
        if (xw.success) return xw.data;
        throw xw.error
      }
      async safeParseAsync(ww, dw) {
        const xw = {
            common: {
              issues: [],
              contextualErrorMap: null === dw || void 0 === dw ? void 0 : dw.errorMap,
              async: !0
            },
            path: (null === dw || void 0 === dw ? void 0 : dw.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ww,
            parsedType: mw(ww)
          },
          sw = this._parse({
            data: ww,
            path: xw.path,
            parent: xw
          }),
          Kw = await (Tw(sw) ? sw : Promise.resolve(sw));
        return qw(xw, Kw)
      }
      refine(ww, dw) {
        const xw = ww => "string" === typeof dw || "undefined" === typeof dw ? {
          message: dw
        } : "function" === typeof dw ? dw(ww) : dw;
        return this._refinement(((dw, sw) => {
          const Kw = ww(dw),
            ow = () => sw.addIssue({
              code: Dw.custom,
              ...xw(dw)
            });
          return "undefined" !== typeof Promise && Kw instanceof Promise ? Kw.then((ww => !!ww || (ow(), !1))) : !!Kw || (ow(), !1)
        }))
      }
      refinement(ww, dw) {
        return this._refinement(((xw, sw) => !!ww(xw) || (sw.addIssue("function" === typeof dw ? dw(xw, sw) : dw), !1)))
      }
      _refinement(ww) {
        return new ud({
          schema: this,
          typeName: Bd.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ww
          }
        })
      }
      superRefine(ww) {
        return this._refinement(ww)
      }
      optional() {
        return rd.create(this, this._def)
      }
      nullable() {
        return ld.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return td.create(this, this._def)
      }
      promise() {
        return qd.create(this, this._def)
      }
      or(ww) {
        return nd.create([this, ww], this._def)
      }
      and(ww) {
        return Pd.create(this, ww, this._def)
      }
      transform(ww) {
        return new ud({
          ...uw(this._def),
          schema: this,
          typeName: Bd.ZodEffects,
          effect: {
            type: "transform",
            transform: ww
          }
        })
      }
      default (ww) {
        const dw = "function" === typeof ww ? ww : () => ww;
        return new kd({
          ...uw(this._def),
          innerType: this,
          defaultValue: dw,
          typeName: Bd.ZodDefault
        })
      }
      brand() {
        return new ed({
          typeName: Bd.ZodBranded,
          type: this,
          ...uw(this._def)
        })
      } catch (ww) {
        const dw = "function" === typeof ww ? ww : () => ww;
        return new Qd({
          ...uw(this._def),
          innerType: this,
          catchValue: dw,
          typeName: Bd.ZodCatch
        })
      }
      describe(ww) {
        return new(0, this.constructor)({
          ...this._def,
          description: ww
        })
      }
      pipe(ww) {
        return Gd.create(this, ww)
      }
      readonly() {
        return Fd.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const lw = /^c[^\s-]{8,}$/i,
      kw = /^[0-9a-z]+$/,
      Qw = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Rw = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      zw = /^[a-z0-9_-]{21}$/i,
      ew = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Gw = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Fw;
    const Zw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Xw = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Bw = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Lw = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      gw = new RegExp(`^${Lw}$`);

    function wd(ww) {
      let dw = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ww.precision ? dw = `${dw}\\.\\d{${ww.precision}}` : null == ww.precision && (dw = `${dw}(\\.\\d+)?`), dw
    }

    function dd(ww) {
      let dw = `${Lw}T${wd(ww)}`;
      const xw = [];
      return xw.push(ww.local ? "Z?" : "Z"), ww.offset && xw.push("([+-]\\d{2}:?\\d{2})"), dw = `${dw}(${xw.join("|")})`, new RegExp(`^${dw}$`)
    }

    function xd(ww, dw) {
      return !("v4" !== dw && dw || !Zw.test(ww)) || !("v6" !== dw && dw || !Xw.test(ww))
    }
    class sd extends rw {
      _parse(ww) {
        this._def.coerce && (ww.data = String(ww.data));
        if (this._getType(ww) !== bw.string) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.string,
            received: dw.parsedType
          }), Pw
        }
        const dw = new Nw;
        let xw;
        for (const Kw of this._def.checks)
          if ("min" === Kw.kind) ww.data.length < Kw.value && (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
            code: Dw.too_small,
            minimum: Kw.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Kw.message
          }), dw.Qp());
          else if ("max" === Kw.kind) ww.data.length > Kw.value && (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          code: Dw.too_big,
          maximum: Kw.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Kw.message
        }), dw.Qp());
        else if ("length" === Kw.kind) {
          const sw = ww.data.length > Kw.value,
            ow = ww.data.length < Kw.value;
          (sw || ow) && (xw = this._getOrReturnCtx(ww, xw), sw ? Iw(xw, {
            code: Dw.too_big,
            maximum: Kw.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Kw.message
          }) : ow && Iw(xw, {
            code: Dw.too_small,
            minimum: Kw.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Kw.message
          }), dw.Qp())
        } else if ("email" === Kw.kind) Gw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "email",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("emoji" === Kw.kind) Fw || (Fw = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Fw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "emoji",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("uuid" === Kw.kind) Rw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "uuid",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("nanoid" === Kw.kind) zw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "nanoid",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("cuid" === Kw.kind) lw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "cuid",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("cuid2" === Kw.kind) kw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "cuid2",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("ulid" === Kw.kind) Qw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "ulid",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp());
        else if ("url" === Kw.kind) try {
          new URL(ww.data)
        } catch (sw) {
          xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
            validation: "url",
            code: Dw.invalid_string,
            message: Kw.message
          }), dw.Qp()
        } else if ("regex" === Kw.kind) {
          Kw.regex.lastIndex = 0;
          Kw.regex.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
            validation: "regex",
            code: Dw.invalid_string,
            message: Kw.message
          }), dw.Qp())
        } else if ("trim" === Kw.kind) ww.data = ww.data.trim();
        else if ("includes" === Kw.kind) ww.data.includes(Kw.value, Kw.position) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          code: Dw.invalid_string,
          validation: {
            includes: Kw.value,
            position: Kw.position
          },
          message: Kw.message
        }), dw.Qp());
        else if ("toLowerCase" === Kw.kind) ww.data = ww.data.toLowerCase();
        else if ("toUpperCase" === Kw.kind) ww.data = ww.data.toUpperCase();
        else if ("startsWith" === Kw.kind) ww.data.startsWith(Kw.value) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          code: Dw.invalid_string,
          validation: {
            startsWith: Kw.value
          },
          message: Kw.message
        }), dw.Qp());
        else if ("endsWith" === Kw.kind) ww.data.endsWith(Kw.value) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          code: Dw.invalid_string,
          validation: {
            endsWith: Kw.value
          },
          message: Kw.message
        }), dw.Qp());
        else if ("datetime" === Kw.kind) {
          dd(Kw).test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
            code: Dw.invalid_string,
            validation: "datetime",
            message: Kw.message
          }), dw.Qp())
        } else if ("date" === Kw.kind) {
          gw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
            code: Dw.invalid_string,
            validation: "date",
            message: Kw.message
          }), dw.Qp())
        } else if ("time" === Kw.kind) {
          new RegExp(`^${wd(Kw)}$`).test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
            code: Dw.invalid_string,
            validation: "time",
            message: Kw.message
          }), dw.Qp())
        } else "duration" === Kw.kind ? ew.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "duration",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp()) : "ip" === Kw.kind ? xd(ww.data, Kw.version) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "ip",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp()) : "base64" === Kw.kind ? Bw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          validation: "base64",
          code: Dw.invalid_string,
          message: Kw.message
        }), dw.Qp()) : Ww.assertNever(Kw);
        return {
          status: dw.value,
          value: ww.data
        }
      }
      _regex(ww, dw, xw) {
        return this.refinement((dw => ww.test(dw)), {
          validation: dw,
          code: Dw.invalid_string,
          ...aw.errToObj(xw)
        })
      }
      _addCheck(ww) {
        return new sd({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      email(ww) {
        return this._addCheck({
          kind: "email",
          ...aw.errToObj(ww)
        })
      }
      url(ww) {
        return this._addCheck({
          kind: "url",
          ...aw.errToObj(ww)
        })
      }
      emoji(ww) {
        return this._addCheck({
          kind: "emoji",
          ...aw.errToObj(ww)
        })
      }
      uuid(ww) {
        return this._addCheck({
          kind: "uuid",
          ...aw.errToObj(ww)
        })
      }
      nanoid(ww) {
        return this._addCheck({
          kind: "nanoid",
          ...aw.errToObj(ww)
        })
      }
      cuid(ww) {
        return this._addCheck({
          kind: "cuid",
          ...aw.errToObj(ww)
        })
      }
      cuid2(ww) {
        return this._addCheck({
          kind: "cuid2",
          ...aw.errToObj(ww)
        })
      }
      ulid(ww) {
        return this._addCheck({
          kind: "ulid",
          ...aw.errToObj(ww)
        })
      }
      base64(ww) {
        return this._addCheck({
          kind: "base64",
          ...aw.errToObj(ww)
        })
      }
      ip(ww) {
        return this._addCheck({
          kind: "ip",
          ...aw.errToObj(ww)
        })
      }
      datetime(ww) {
        var dw, xw;
        return "string" === typeof ww ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ww
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ww || void 0 === ww ? void 0 : ww.precision) ? null : null === ww || void 0 === ww ? void 0 : ww.precision,
          offset: null !== (dw = null === ww || void 0 === ww ? void 0 : ww.offset) && void 0 !== dw && dw,
          local: null !== (xw = null === ww || void 0 === ww ? void 0 : ww.local) && void 0 !== xw && xw,
          ...aw.errToObj(null === ww || void 0 === ww ? void 0 : ww.message)
        })
      }
      date(ww) {
        return this._addCheck({
          kind: "date",
          message: ww
        })
      }
      time(ww) {
        return "string" === typeof ww ? this._addCheck({
          kind: "time",
          precision: null,
          message: ww
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ww || void 0 === ww ? void 0 : ww.precision) ? null : null === ww || void 0 === ww ? void 0 : ww.precision,
          ...aw.errToObj(null === ww || void 0 === ww ? void 0 : ww.message)
        })
      }
      duration(ww) {
        return this._addCheck({
          kind: "duration",
          ...aw.errToObj(ww)
        })
      }
      regex(ww, dw) {
        return this._addCheck({
          kind: "regex",
          regex: ww,
          ...aw.errToObj(dw)
        })
      }
      includes(ww, dw) {
        return this._addCheck({
          kind: "includes",
          value: ww,
          position: null === dw || void 0 === dw ? void 0 : dw.position,
          ...aw.errToObj(null === dw || void 0 === dw ? void 0 : dw.message)
        })
      }
      startsWith(ww, dw) {
        return this._addCheck({
          kind: "startsWith",
          value: ww,
          ...aw.errToObj(dw)
        })
      }
      endsWith(ww, dw) {
        return this._addCheck({
          kind: "endsWith",
          value: ww,
          ...aw.errToObj(dw)
        })
      }
      min(ww, dw) {
        return this._addCheck({
          kind: "min",
          value: ww,
          ...aw.errToObj(dw)
        })
      }
      max(ww, dw) {
        return this._addCheck({
          kind: "max",
          value: ww,
          ...aw.errToObj(dw)
        })
      }
      length(ww, dw) {
        return this._addCheck({
          kind: "length",
          value: ww,
          ...aw.errToObj(dw)
        })
      }
      nonempty(ww) {
        return this.min(1, aw.errToObj(ww))
      }
      trim() {
        return new sd({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new sd({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new sd({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ww => "datetime" === ww.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ww => "date" === ww.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ww => "time" === ww.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ww => "duration" === ww.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ww => "email" === ww.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ww => "url" === ww.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ww => "emoji" === ww.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ww => "uuid" === ww.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((ww => "nanoid" === ww.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ww => "cuid" === ww.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ww => "cuid2" === ww.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ww => "ulid" === ww.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ww => "ip" === ww.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((ww => "base64" === ww.kind))
      }
      get minLength() {
        let ww = null;
        for (const dw of this._def.checks) "min" === dw.kind && (null === ww || dw.value > ww) && (ww = dw.value);
        return ww
      }
      get maxLength() {
        let ww = null;
        for (const dw of this._def.checks) "max" === dw.kind && (null === ww || dw.value < ww) && (ww = dw.value);
        return ww
      }
    }

    function Kd(ww, dw) {
      const xw = (ww.toString().split(".")[1] || "").length,
        sw = (dw.toString().split(".")[1] || "").length,
        Kw = xw > sw ? xw : sw;
      return parseInt(ww.toFixed(Kw).replace(".", "")) % parseInt(dw.toFixed(Kw).replace(".", "")) / Math.pow(10, Kw)
    }
    sd.create = ww => {
      var dw;
      return new sd({
        checks: [],
        typeName: Bd.ZodString,
        coerce: null !== (dw = null === ww || void 0 === ww ? void 0 : ww.coerce) && void 0 !== dw && dw,
        ...uw(ww)
      })
    };
    class od extends rw {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ww) {
        this._def.coerce && (ww.data = Number(ww.data));
        if (this._getType(ww) !== bw.number) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.number,
            received: dw.parsedType
          }), Pw
        }
        let dw;
        const xw = new Nw;
        for (const sw of this._def.checks)
          if ("int" === sw.kind) Ww.isInteger(ww.data) || (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
            code: Dw.invalid_type,
            expected: "integer",
            received: "float",
            message: sw.message
          }), xw.Qp());
          else if ("min" === sw.kind) {
          (sw.inclusive ? ww.data < sw.value : ww.data <= sw.value) && (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
            code: Dw.too_small,
            minimum: sw.value,
            type: "number",
            inclusive: sw.inclusive,
            exact: !1,
            message: sw.message
          }), xw.Qp())
        } else if ("max" === sw.kind) {
          (sw.inclusive ? ww.data > sw.value : ww.data >= sw.value) && (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
            code: Dw.too_big,
            maximum: sw.value,
            type: "number",
            inclusive: sw.inclusive,
            exact: !1,
            message: sw.message
          }), xw.Qp())
        } else "multipleOf" === sw.kind ? 0 !== Kd(ww.data, sw.value) && (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
          code: Dw.not_multiple_of,
          multipleOf: sw.value,
          message: sw.message
        }), xw.Qp()) : "finite" === sw.kind ? Number.isFinite(ww.data) || (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
          code: Dw.not_finite,
          message: sw.message
        }), xw.Qp()) : Ww.assertNever(sw);
        return {
          status: xw.value,
          value: ww.data
        }
      }
      gte(ww, dw) {
        return this.setLimit("min", ww, !0, aw.toString(dw))
      }
      gt(ww, dw) {
        return this.setLimit("min", ww, !1, aw.toString(dw))
      }
      lte(ww, dw) {
        return this.setLimit("max", ww, !0, aw.toString(dw))
      }
      lt(ww, dw) {
        return this.setLimit("max", ww, !1, aw.toString(dw))
      }
      setLimit(ww, dw, xw, sw) {
        return new od({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ww,
            value: dw,
            inclusive: xw,
            message: aw.toString(sw)
          }]
        })
      }
      _addCheck(ww) {
        return new od({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      int(ww) {
        return this._addCheck({
          kind: "int",
          message: aw.toString(ww)
        })
      }
      positive(ww) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: aw.toString(ww)
        })
      }
      negative(ww) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: aw.toString(ww)
        })
      }
      nonpositive(ww) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: aw.toString(ww)
        })
      }
      nonnegative(ww) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: aw.toString(ww)
        })
      }
      multipleOf(ww, dw) {
        return this._addCheck({
          kind: "multipleOf",
          value: ww,
          message: aw.toString(dw)
        })
      }
      finite(ww) {
        return this._addCheck({
          kind: "finite",
          message: aw.toString(ww)
        })
      }
      safe(ww) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: aw.toString(ww)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: aw.toString(ww)
        })
      }
      get minValue() {
        let ww = null;
        for (const dw of this._def.checks) "min" === dw.kind && (null === ww || dw.value > ww) && (ww = dw.value);
        return ww
      }
      get maxValue() {
        let ww = null;
        for (const dw of this._def.checks) "max" === dw.kind && (null === ww || dw.value < ww) && (ww = dw.value);
        return ww
      }
      get isInt() {
        return !!this._def.checks.find((ww => "int" === ww.kind || "multipleOf" === ww.kind && Ww.isInteger(ww.value)))
      }
      get isFinite() {
        let ww = null,
          dw = null;
        for (const xw of this._def.checks) {
          if ("finite" === xw.kind || "int" === xw.kind || "multipleOf" === xw.kind) return !0;
          "min" === xw.kind ? (null === dw || xw.value > dw) && (dw = xw.value) : "max" === xw.kind && (null === ww || xw.value < ww) && (ww = xw.value)
        }
        return Number.isFinite(dw) && Number.isFinite(ww)
      }
    }
    od.create = ww => new od({
      checks: [],
      typeName: Bd.ZodNumber,
      coerce: (null === ww || void 0 === ww ? void 0 : ww.coerce) || !1,
      ...uw(ww)
    });
    class vd extends rw {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ww) {
        this._def.coerce && (ww.data = BigInt(ww.data));
        if (this._getType(ww) !== bw.bigint) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.bigint,
            received: dw.parsedType
          }), Pw
        }
        let dw;
        const xw = new Nw;
        for (const sw of this._def.checks)
          if ("min" === sw.kind) {
            (sw.inclusive ? ww.data < sw.value : ww.data <= sw.value) && (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
              code: Dw.too_small,
              type: "bigint",
              minimum: sw.value,
              inclusive: sw.inclusive,
              message: sw.message
            }), xw.Qp())
          } else if ("max" === sw.kind) {
          (sw.inclusive ? ww.data > sw.value : ww.data >= sw.value) && (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
            code: Dw.too_big,
            type: "bigint",
            maximum: sw.value,
            inclusive: sw.inclusive,
            message: sw.message
          }), xw.Qp())
        } else "multipleOf" === sw.kind ? ww.data % sw.value !== BigInt(0) && (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
          code: Dw.not_multiple_of,
          multipleOf: sw.value,
          message: sw.message
        }), xw.Qp()) : Ww.assertNever(sw);
        return {
          status: xw.value,
          value: ww.data
        }
      }
      gte(ww, dw) {
        return this.setLimit("min", ww, !0, aw.toString(dw))
      }
      gt(ww, dw) {
        return this.setLimit("min", ww, !1, aw.toString(dw))
      }
      lte(ww, dw) {
        return this.setLimit("max", ww, !0, aw.toString(dw))
      }
      lt(ww, dw) {
        return this.setLimit("max", ww, !1, aw.toString(dw))
      }
      setLimit(ww, dw, xw, sw) {
        return new vd({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ww,
            value: dw,
            inclusive: xw,
            message: aw.toString(sw)
          }]
        })
      }
      _addCheck(ww) {
        return new vd({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      positive(ww) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: aw.toString(ww)
        })
      }
      negative(ww) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: aw.toString(ww)
        })
      }
      nonpositive(ww) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: aw.toString(ww)
        })
      }
      nonnegative(ww) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: aw.toString(ww)
        })
      }
      multipleOf(ww, dw) {
        return this._addCheck({
          kind: "multipleOf",
          value: ww,
          message: aw.toString(dw)
        })
      }
      get minValue() {
        let ww = null;
        for (const dw of this._def.checks) "min" === dw.kind && (null === ww || dw.value > ww) && (ww = dw.value);
        return ww
      }
      get maxValue() {
        let ww = null;
        for (const dw of this._def.checks) "max" === dw.kind && (null === ww || dw.value < ww) && (ww = dw.value);
        return ww
      }
    }
    vd.create = ww => {
      var dw;
      return new vd({
        checks: [],
        typeName: Bd.ZodBigInt,
        coerce: null !== (dw = null === ww || void 0 === ww ? void 0 : ww.coerce) && void 0 !== dw && dw,
        ...uw(ww)
      })
    };
    class Od extends rw {
      _parse(ww) {
        this._def.coerce && (ww.data = Boolean(ww.data));
        if (this._getType(ww) !== bw.boolean) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.boolean,
            received: dw.parsedType
          }), Pw
        }
        return Ew(ww.data)
      }
    }
    Od.create = ww => new Od({
      typeName: Bd.ZodBoolean,
      coerce: (null === ww || void 0 === ww ? void 0 : ww.coerce) || !1,
      ...uw(ww)
    });
    class Wd extends rw {
      _parse(ww) {
        this._def.coerce && (ww.data = new Date(ww.data));
        if (this._getType(ww) !== bw.date) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.date,
            received: dw.parsedType
          }), Pw
        }
        if (isNaN(ww.data.getTime())) {
          return Iw(this._getOrReturnCtx(ww), {
            code: Dw.invalid_date
          }), Pw
        }
        const dw = new Nw;
        let xw;
        for (const sw of this._def.checks) "min" === sw.kind ? ww.data.getTime() < sw.value && (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          code: Dw.too_small,
          message: sw.message,
          inclusive: !0,
          exact: !1,
          minimum: sw.value,
          type: "date"
        }), dw.Qp()) : "max" === sw.kind ? ww.data.getTime() > sw.value && (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
          code: Dw.too_big,
          message: sw.message,
          inclusive: !0,
          exact: !1,
          maximum: sw.value,
          type: "date"
        }), dw.Qp()) : Ww.assertNever(sw);
        return {
          status: dw.value,
          value: new Date(ww.data.getTime())
        }
      }
      _addCheck(ww) {
        return new Wd({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      min(ww, dw) {
        return this._addCheck({
          kind: "min",
          value: ww.getTime(),
          message: aw.toString(dw)
        })
      }
      max(ww, dw) {
        return this._addCheck({
          kind: "max",
          value: ww.getTime(),
          message: aw.toString(dw)
        })
      }
      get minDate() {
        let ww = null;
        for (const dw of this._def.checks) "min" === dw.kind && (null === ww || dw.value > ww) && (ww = dw.value);
        return null != ww ? new Date(ww) : null
      }
      get maxDate() {
        let ww = null;
        for (const dw of this._def.checks) "max" === dw.kind && (null === ww || dw.value < ww) && (ww = dw.value);
        return null != ww ? new Date(ww) : null
      }
    }
    Wd.create = ww => new Wd({
      checks: [],
      coerce: (null === ww || void 0 === ww ? void 0 : ww.coerce) || !1,
      typeName: Bd.ZodDate,
      ...uw(ww)
    });
    class Sd extends rw {
      _parse(ww) {
        if (this._getType(ww) !== bw.symbol) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.symbol,
            received: dw.parsedType
          }), Pw
        }
        return Ew(ww.data)
      }
    }
    Sd.create = ww => new Sd({
      typeName: Bd.ZodSymbol,
      ...uw(ww)
    });
    class Cd extends rw {
      _parse(ww) {
        if (this._getType(ww) !== bw.undefined) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.undefined,
            received: dw.parsedType
          }), Pw
        }
        return Ew(ww.data)
      }
    }
    Cd.create = ww => new Cd({
      typeName: Bd.ZodUndefined,
      ...uw(ww)
    });
    class Hd extends rw {
      _parse(ww) {
        if (this._getType(ww) !== bw.null) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.null,
            received: dw.parsedType
          }), Pw
        }
        return Ew(ww.data)
      }
    }
    Hd.create = ww => new Hd({
      typeName: Bd.ZodNull,
      ...uw(ww)
    });
    class bd extends rw {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ww) {
        return Ew(ww.data)
      }
    }
    bd.create = ww => new bd({
      typeName: Bd.ZodAny,
      ...uw(ww)
    });
    class md extends rw {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ww) {
        return Ew(ww.data)
      }
    }
    md.create = ww => new md({
      typeName: Bd.ZodUnknown,
      ...uw(ww)
    });
    class Dd extends rw {
      _parse(ww) {
        const dw = this._getOrReturnCtx(ww);
        return Iw(dw, {
          code: Dw.invalid_type,
          expected: bw.never,
          received: dw.parsedType
        }), Pw
      }
    }
    Dd.create = ww => new Dd({
      typeName: Bd.ZodNever,
      ...uw(ww)
    });
    class Yd extends rw {
      _parse(ww) {
        if (this._getType(ww) !== bw.undefined) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.void,
            received: dw.parsedType
          }), Pw
        }
        return Ew(ww.data)
      }
    }
    Yd.create = ww => new Yd({
      typeName: Bd.ZodVoid,
      ...uw(ww)
    });
    class td extends rw {
      _parse(ww) {
        const {
          ctx: dw,
          status: xw
        } = this._processInputParams(ww), sw = this._def;
        if (dw.parsedType !== bw.array) return Iw(dw, {
          code: Dw.invalid_type,
          expected: bw.array,
          received: dw.parsedType
        }), Pw;
        if (null !== sw.exactLength) {
          const ww = dw.data.length > sw.exactLength.value,
            Kw = dw.data.length < sw.exactLength.value;
          (ww || Kw) && (Iw(dw, {
            code: ww ? Dw.too_big : Dw.too_small,
            minimum: Kw ? sw.exactLength.value : void 0,
            maximum: ww ? sw.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: sw.exactLength.message
          }), xw.Qp())
        }
        if (null !== sw.minLength && dw.data.length < sw.minLength.value && (Iw(dw, {
            code: Dw.too_small,
            minimum: sw.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: sw.minLength.message
          }), xw.Qp()), null !== sw.maxLength && dw.data.length > sw.maxLength.value && (Iw(dw, {
            code: Dw.too_big,
            maximum: sw.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: sw.maxLength.message
          }), xw.Qp()), dw.common.async) return Promise.all([...dw.data].map(((ww, xw) => sw.type._parseAsync(new hw(dw, ww, dw.path, xw))))).then((ww => Nw.mergeArray(xw, ww)));
        const Kw = [...dw.data].map(((ww, xw) => sw.type._parseSync(new hw(dw, ww, dw.path, xw))));
        return Nw.mergeArray(xw, Kw)
      }
      get element() {
        return this._def.type
      }
      min(ww, dw) {
        return new td({
          ...this._def,
          minLength: {
            value: ww,
            message: aw.toString(dw)
          }
        })
      }
      max(ww, dw) {
        return new td({
          ...this._def,
          maxLength: {
            value: ww,
            message: aw.toString(dw)
          }
        })
      }
      length(ww, dw) {
        return new td({
          ...this._def,
          exactLength: {
            value: ww,
            message: aw.toString(dw)
          }
        })
      }
      nonempty(ww) {
        return this.min(1, ww)
      }
    }

    function cd(ww) {
      if (ww instanceof Md) {
        const dw = {};
        for (const xw in ww.shape) {
          const sw = ww.shape[xw];
          dw[xw] = rd.create(cd(sw))
        }
        return new Md({
          ...ww._def,
          shape: () => dw
        })
      }
      return ww instanceof td ? new td({
        ...ww._def,
        type: cd(ww.element)
      }) : ww instanceof rd ? rd.create(cd(ww.unwrap())) : ww instanceof ld ? ld.create(cd(ww.unwrap())) : ww instanceof yd ? yd.create(ww.items.map((ww => cd(ww)))) : ww
    }
    td.create = (ww, dw) => new td({
      type: ww,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Bd.ZodArray,
      ...uw(dw)
    });
    class Md extends rw {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ww = this._def.shape(),
          dw = Ww.objectKeys(ww);
        return this._cached = {
          shape: ww,
          keys: dw
        }
      }
      _parse(ww) {
        if (this._getType(ww) !== bw.object) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.object,
            received: dw.parsedType
          }), Pw
        }
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww), {
          shape: sw,
          keys: Kw
        } = this._getCached(), ow = [];
        if (!(this._def.catchall instanceof Dd && "strip" === this._def.unknownKeys))
          for (const Ow in xw.data) Kw.includes(Ow) || ow.push(Ow);
        const vw = [];
        for (const Ow of Kw) {
          const ww = sw[Ow],
            dw = xw.data[Ow];
          vw.push({
            key: {
              status: "valid",
              value: Ow
            },
            value: ww._parse(new hw(xw, dw, xw.path, Ow)),
            alwaysSet: Ow in xw.data
          })
        }
        if (this._def.catchall instanceof Dd) {
          const ww = this._def.unknownKeys;
          if ("passthrough" === ww)
            for (const dw of ow) vw.push({
              key: {
                status: "valid",
                value: dw
              },
              value: {
                status: "valid",
                value: xw.data[dw]
              }
            });
          else if ("strict" === ww) ow.length > 0 && (Iw(xw, {
            code: Dw.unrecognized_keys,
            keys: ow
          }), dw.Qp());
          else if ("strip" !== ww) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ww = this._def.catchall;
          for (const dw of ow) {
            const sw = xw.data[dw];
            vw.push({
              key: {
                status: "valid",
                value: dw
              },
              value: ww._parse(new hw(xw, sw, xw.path, dw)),
              alwaysSet: dw in xw.data
            })
          }
        }
        return xw.common.async ? Promise.resolve().then((async () => {
          const ww = [];
          for (const dw of vw) {
            const xw = await dw.key,
              sw = await dw.value;
            ww.push({
              key: xw,
              value: sw,
              alwaysSet: dw.alwaysSet
            })
          }
          return ww
        })).then((ww => Nw.mergeObjectSync(dw, ww))) : Nw.mergeObjectSync(dw, vw)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ww) {
        return aw.errToObj, new Md({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ww ? {
            errorMap: (dw, xw) => {
              var sw, Kw, ow, vw;
              const Ow = null !== (ow = null === (Kw = (sw = this._def).errorMap) || void 0 === Kw ? void 0 : Kw.call(sw, dw, xw).message) && void 0 !== ow ? ow : xw.defaultError;
              return "unrecognized_keys" === dw.code ? {
                message: null !== (vw = aw.errToObj(ww).message) && void 0 !== vw ? vw : Ow
              } : {
                message: Ow
              }
            }
          } : {}
        })
      }
      strip() {
        return new Md({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Md({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ww) {
        return new Md({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ww
          })
        })
      }
      merge(ww) {
        return new Md({
          unknownKeys: ww._def.unknownKeys,
          catchall: ww._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ww._def.shape()
          }),
          typeName: Bd.ZodObject
        })
      }
      setKey(ww, dw) {
        return this.augment({
          [ww]: dw
        })
      }
      catchall(ww) {
        return new Md({
          ...this._def,
          catchall: ww
        })
      }
      QD(ww) {
        const dw = {};
        return Ww.objectKeys(ww).forEach((xw => {
          ww[xw] && this.shape[xw] && (dw[xw] = this.shape[xw])
        })), new Md({
          ...this._def,
          shape: () => dw
        })
      }
      omit(ww) {
        const dw = {};
        return Ww.objectKeys(this.shape).forEach((xw => {
          ww[xw] || (dw[xw] = this.shape[xw])
        })), new Md({
          ...this._def,
          shape: () => dw
        })
      }
      deepPartial() {
        return cd(this)
      }
      partial(ww) {
        const dw = {};
        return Ww.objectKeys(this.shape).forEach((xw => {
          const sw = this.shape[xw];
          ww && !ww[xw] ? dw[xw] = sw : dw[xw] = sw.optional()
        })), new Md({
          ...this._def,
          shape: () => dw
        })
      }
      required(ww) {
        const dw = {};
        return Ww.objectKeys(this.shape).forEach((xw => {
          if (ww && !ww[xw]) dw[xw] = this.shape[xw];
          else {
            let ww = this.shape[xw];
            for (; ww instanceof rd;) ww = ww._def.innerType;
            dw[xw] = ww
          }
        })), new Md({
          ...this._def,
          shape: () => dw
        })
      }
      keyof() {
        return Ad(Ww.objectKeys(this.shape))
      }
    }
    Md.create = (ww, dw) => new Md({
      shape: () => ww,
      unknownKeys: "strip",
      catchall: Dd.create(),
      typeName: Bd.ZodObject,
      ...uw(dw)
    }), Md.strictCreate = (ww, dw) => new Md({
      shape: () => ww,
      unknownKeys: "strict",
      catchall: Dd.create(),
      typeName: Bd.ZodObject,
      ...uw(dw)
    }), Md.lazycreate = (ww, dw) => new Md({
      shape: ww,
      unknownKeys: "strip",
      catchall: Dd.create(),
      typeName: Bd.ZodObject,
      ...uw(dw)
    });
    class nd extends rw {
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww), xw = this._def.options;
        if (dw.common.async) return Promise.all(xw.map((async ww => {
          const xw = {
            ...dw,
            common: {
              ...dw.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ww._parseAsync({
              data: dw.data,
              path: dw.path,
              parent: xw
            }),
            ctx: xw
          }
        }))).then((function(ww) {
          for (const dw of ww)
            if ("valid" === dw.result.status) return dw.result;
          for (const sw of ww)
            if ("Qp" === sw.result.status) return dw.common.issues.push(...sw.ctx.common.issues), sw.result;
          const xw = ww.map((ww => new Yw(ww.ctx.common.issues)));
          return Iw(dw, {
            code: Dw.invalid_union,
            unionErrors: xw
          }), Pw
        }));
        {
          let ww;
          const sw = [];
          for (const ow of xw) {
            const xw = {
                ...dw,
                common: {
                  ...dw.common,
                  issues: []
                },
                parent: null
              },
              Kw = ow._parseSync({
                data: dw.data,
                path: dw.path,
                parent: xw
              });
            if ("valid" === Kw.status) return Kw;
            "Qp" !== Kw.status || ww || (ww = {
              result: Kw,
              ctx: xw
            }), xw.common.issues.length && sw.push(xw.common.issues)
          }
          if (ww) return dw.common.issues.push(...ww.ctx.common.issues), ww.result;
          const Kw = sw.map((ww => new Yw(ww)));
          return Iw(dw, {
            code: Dw.invalid_union,
            unionErrors: Kw
          }), Pw
        }
      }
      get options() {
        return this._def.options
      }
    }
    nd.create = (ww, dw) => new nd({
      options: ww,
      typeName: Bd.ZodUnion,
      ...uw(dw)
    });
    const Vd = ww => ww instanceof Td ? Vd(ww.schema) : ww instanceof ud ? Vd(ww.innerType()) : ww instanceof Ud ? [ww.value] : ww instanceof jd ? ww.options : ww instanceof hd ? Ww.objectValues(ww.enum) : ww instanceof kd ? Vd(ww._def.innerType) : ww instanceof Cd ? [void 0] : ww instanceof Hd ? [null] : ww instanceof rd ? [void 0, ...Vd(ww.unwrap())] : ww instanceof ld ? [null, ...Vd(ww.unwrap())] : ww instanceof ed || ww instanceof Fd ? Vd(ww.unwrap()) : ww instanceof Qd ? Vd(ww._def.innerType) : [];
    class Id extends rw {
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww);
        if (dw.parsedType !== bw.object) return Iw(dw, {
          code: Dw.invalid_type,
          expected: bw.object,
          received: dw.parsedType
        }), Pw;
        const xw = this.discriminator,
          sw = dw.data[xw],
          Kw = this.optionsMap.get(sw);
        return Kw ? dw.common.async ? Kw._parseAsync({
          data: dw.data,
          path: dw.path,
          parent: dw
        }) : Kw._parseSync({
          data: dw.data,
          path: dw.path,
          parent: dw
        }) : (Iw(dw, {
          code: Dw.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [xw]
        }), Pw)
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
      static create(ww, dw, xw) {
        const sw = new Map;
        for (const Kw of dw) {
          const dw = Vd(Kw.shape[ww]);
          if (!dw.length) throw new Error(`A discriminator value for key \`${ww}\` could not be extracted from all schema options`);
          for (const xw of dw) {
            if (sw.has(xw)) throw new Error(`Discriminator property ${String(ww)} has duplicate value ${String(xw)}`);
            sw.set(xw, Kw)
          }
        }
        return new Id({
          typeName: Bd.ZodDiscriminatedUnion,
          discriminator: ww,
          options: dw,
          optionsMap: sw,
          ...uw(xw)
        })
      }
    }

    function Nd(ww, dw) {
      const xw = mw(ww),
        sw = mw(dw);
      if (ww === dw) return {
        valid: !0,
        data: ww
      };
      if (xw === bw.object && sw === bw.object) {
        const xw = Ww.objectKeys(dw),
          sw = Ww.objectKeys(ww).filter((ww => -1 !== xw.indexOf(ww))),
          Kw = {
            ...ww,
            ...dw
          };
        for (const ow of sw) {
          const xw = Nd(ww[ow], dw[ow]);
          if (!xw.valid) return {
            valid: !1
          };
          Kw[ow] = xw.data
        }
        return {
          valid: !0,
          data: Kw
        }
      }
      if (xw === bw.array && sw === bw.array) {
        if (ww.length !== dw.length) return {
          valid: !1
        };
        const xw = [];
        for (let sw = 0; sw < ww.length; sw++) {
          const Kw = Nd(ww[sw], dw[sw]);
          if (!Kw.valid) return {
            valid: !1
          };
          xw.push(Kw.data)
        }
        return {
          valid: !0,
          data: xw
        }
      }
      return xw === bw.date && sw === bw.date && +ww === +dw ? {
        valid: !0,
        data: ww
      } : {
        valid: !1
      }
    }
    class Pd extends rw {
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww), sw = (ww, sw) => {
          if (fw(ww) || fw(sw)) return Pw;
          const Kw = Nd(ww.value, sw.value);
          return Kw.valid ? ((Jw(ww) || Jw(sw)) && dw.Qp(), {
            status: dw.value,
            value: Kw.data
          }) : (Iw(xw, {
            code: Dw.invalid_intersection_types
          }), Pw)
        };
        return xw.common.async ? Promise.all([this._def.left._parseAsync({
          data: xw.data,
          path: xw.path,
          parent: xw
        }), this._def.right._parseAsync({
          data: xw.data,
          path: xw.path,
          parent: xw
        })]).then((ww => {
          let [dw, xw] = ww;
          return sw(dw, xw)
        })) : sw(this._def.left._parseSync({
          data: xw.data,
          path: xw.path,
          parent: xw
        }), this._def.right._parseSync({
          data: xw.data,
          path: xw.path,
          parent: xw
        }))
      }
    }
    Pd.create = (ww, dw, xw) => new Pd({
      left: ww,
      right: dw,
      typeName: Bd.ZodIntersection,
      ...uw(xw)
    });
    class yd extends rw {
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww);
        if (xw.parsedType !== bw.array) return Iw(xw, {
          code: Dw.invalid_type,
          expected: bw.array,
          received: xw.parsedType
        }), Pw;
        if (xw.data.length < this._def.items.length) return Iw(xw, {
          code: Dw.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Pw;
        !this._def.rest && xw.data.length > this._def.items.length && (Iw(xw, {
          code: Dw.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), dw.Qp());
        const sw = [...xw.data].map(((ww, dw) => {
          const sw = this._def.items[dw] || this._def.rest;
          return sw ? sw._parse(new hw(xw, ww, xw.path, dw)) : null
        })).filter((ww => !!ww));
        return xw.common.async ? Promise.all(sw).then((ww => Nw.mergeArray(dw, ww))) : Nw.mergeArray(dw, sw)
      }
      get items() {
        return this._def.items
      }
      rest(ww) {
        return new yd({
          ...this._def,
          rest: ww
        })
      }
    }
    yd.create = (ww, dw) => {
      if (!Array.isArray(ww)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new yd({
        items: ww,
        typeName: Bd.ZodTuple,
        rest: null,
        ...uw(dw)
      })
    };
    class Ed extends rw {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww);
        if (xw.parsedType !== bw.object) return Iw(xw, {
          code: Dw.invalid_type,
          expected: bw.object,
          received: xw.parsedType
        }), Pw;
        const sw = [],
          Kw = this._def.keyType,
          ow = this._def.valueType;
        for (const vw in xw.data) sw.push({
          key: Kw._parse(new hw(xw, vw, xw.path, vw)),
          value: ow._parse(new hw(xw, xw.data[vw], xw.path, vw)),
          alwaysSet: vw in xw.data
        });
        return xw.common.async ? Nw.mergeObjectAsync(dw, sw) : Nw.mergeObjectSync(dw, sw)
      }
      get element() {
        return this._def.valueType
      }
      static create(ww, dw, xw) {
        return new Ed(dw instanceof rw ? {
          keyType: ww,
          valueType: dw,
          typeName: Bd.ZodRecord,
          ...uw(xw)
        } : {
          keyType: sd.create(),
          valueType: ww,
          typeName: Bd.ZodRecord,
          ...uw(dw)
        })
      }
    }
    class fd extends rw {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww);
        if (xw.parsedType !== bw.map) return Iw(xw, {
          code: Dw.invalid_type,
          expected: bw.map,
          received: xw.parsedType
        }), Pw;
        const sw = this._def.keyType,
          Kw = this._def.valueType,
          ow = [...xw.data.entries()].map(((ww, dw) => {
            let [ow, vw] = ww;
            return {
              key: sw._parse(new hw(xw, ow, xw.path, [dw, "key"])),
              value: Kw._parse(new hw(xw, vw, xw.path, [dw, "value"]))
            }
          }));
        if (xw.common.async) {
          const ww = new Map;
          return Promise.resolve().then((async () => {
            for (const xw of ow) {
              const sw = await xw.key,
                Kw = await xw.value;
              if ("aborted" === sw.status || "aborted" === Kw.status) return Pw;
              "Qp" !== sw.status && "Qp" !== Kw.status || dw.Qp(), ww.set(sw.value, Kw.value)
            }
            return {
              status: dw.value,
              value: ww
            }
          }))
        } {
          const ww = new Map;
          for (const xw of ow) {
            const sw = xw.key,
              Kw = xw.value;
            if ("aborted" === sw.status || "aborted" === Kw.status) return Pw;
            "Qp" !== sw.status && "Qp" !== Kw.status || dw.Qp(), ww.set(sw.value, Kw.value)
          }
          return {
            status: dw.value,
            value: ww
          }
        }
      }
    }
    fd.create = (ww, dw, xw) => new fd({
      valueType: dw,
      keyType: ww,
      typeName: Bd.ZodMap,
      ...uw(xw)
    });
    class Jd extends rw {
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww);
        if (xw.parsedType !== bw.set) return Iw(xw, {
          code: Dw.invalid_type,
          expected: bw.set,
          received: xw.parsedType
        }), Pw;
        const sw = this._def;
        null !== sw.minSize && xw.data.size < sw.minSize.value && (Iw(xw, {
          code: Dw.too_small,
          minimum: sw.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: sw.minSize.message
        }), dw.Qp()), null !== sw.maxSize && xw.data.size > sw.maxSize.value && (Iw(xw, {
          code: Dw.too_big,
          maximum: sw.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: sw.maxSize.message
        }), dw.Qp());
        const Kw = this._def.valueType;

        function ow(ww) {
          const xw = new Set;
          for (const sw of ww) {
            if ("aborted" === sw.status) return Pw;
            "Qp" === sw.status && dw.Qp(), xw.add(sw.value)
          }
          return {
            status: dw.value,
            value: xw
          }
        }
        const vw = [...xw.data.values()].map(((ww, dw) => Kw._parse(new hw(xw, ww, xw.path, dw))));
        return xw.common.async ? Promise.all(vw).then((ww => ow(ww))) : ow(vw)
      }
      min(ww, dw) {
        return new Jd({
          ...this._def,
          minSize: {
            value: ww,
            message: aw.toString(dw)
          }
        })
      }
      max(ww, dw) {
        return new Jd({
          ...this._def,
          maxSize: {
            value: ww,
            message: aw.toString(dw)
          }
        })
      }
      size(ww, dw) {
        return this.min(ww, dw).max(ww, dw)
      }
      nonempty(ww) {
        return this.min(1, ww)
      }
    }
    Jd.create = (ww, dw) => new Jd({
      valueType: ww,
      minSize: null,
      maxSize: null,
      typeName: Bd.ZodSet,
      ...uw(dw)
    });
    class pd extends rw {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww);
        if (dw.parsedType !== bw.function) return Iw(dw, {
          code: Dw.invalid_type,
          expected: bw.function,
          received: dw.parsedType
        }), Pw;

        function xw(ww, xw) {
          return Vw({
            data: ww,
            path: dw.path,
            errorMaps: [dw.common.contextualErrorMap, dw.schemaErrorMap, nw(), tw].filter((ww => !!ww)),
            issueData: {
              code: Dw.invalid_arguments,
              argumentsError: xw
            }
          })
        }

        function sw(ww, xw) {
          return Vw({
            data: ww,
            path: dw.path,
            errorMaps: [dw.common.contextualErrorMap, dw.schemaErrorMap, nw(), tw].filter((ww => !!ww)),
            issueData: {
              code: Dw.invalid_return_type,
              returnTypeError: xw
            }
          })
        }
        const Kw = {
            errorMap: dw.common.contextualErrorMap
          },
          ow = dw.data;
        if (this._def.returns instanceof qd) {
          const ww = this;
          return Ew((async function() {
            for (var dw = arguments.length, vw = new Array(dw), Ow = 0; Ow < dw; Ow++) vw[Ow] = arguments[Ow];
            const Ww = new Yw([]),
              Sw = await ww._def.args.parseAsync(vw, Kw).catch((ww => {
                throw Ww.addIssue(xw(vw, ww)), Ww
              })),
              Cw = await Reflect.apply(ow, this, Sw);
            return await ww._def.returns._def.type.parseAsync(Cw, Kw).catch((ww => {
              throw Ww.addIssue(sw(Cw, ww)), Ww
            }))
          }))
        } {
          const ww = this;
          return Ew((function() {
            for (var dw = arguments.length, vw = new Array(dw), Ow = 0; Ow < dw; Ow++) vw[Ow] = arguments[Ow];
            const Ww = ww._def.args.safeParse(vw, Kw);
            if (!Ww.success) throw new Yw([xw(vw, Ww.error)]);
            const Sw = Reflect.apply(ow, this, Ww.data),
              Cw = ww._def.returns.safeParse(Sw, Kw);
            if (!Cw.success) throw new Yw([sw(Sw, Cw.error)]);
            return Cw.data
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
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return new pd({
          ...this._def,
          args: yd.create(dw).rest(md.create())
        })
      }
      returns(ww) {
        return new pd({
          ...this._def,
          returns: ww
        })
      }
      implement(ww) {
        return this.parse(ww)
      }
      strictImplement(ww) {
        return this.parse(ww)
      }
      static create(ww, dw, xw) {
        return new pd({
          args: ww || yd.create([]).rest(md.create()),
          returns: dw || md.create(),
          typeName: Bd.ZodFunction,
          ...uw(xw)
        })
      }
    }
    class Td extends rw {
      get schema() {
        return this._def.getter()
      }
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww);
        return this._def.getter()._parse({
          data: dw.data,
          path: dw.path,
          parent: dw
        })
      }
    }
    Td.create = (ww, dw) => new Td({
      getter: ww,
      typeName: Bd.ZodLazy,
      ...uw(dw)
    });
    class Ud extends rw {
      _parse(ww) {
        if (ww.data !== this._def.value) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            received: dw.data,
            code: Dw.invalid_literal,
            expected: this._def.value
          }), Pw
        }
        return {
          status: "valid",
          value: ww.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Ad(ww, dw) {
      return new jd({
        values: ww,
        typeName: Bd.ZodEnum,
        ...uw(dw)
      })
    }
    Ud.create = (ww, dw) => new Ud({
      value: ww,
      typeName: Bd.ZodLiteral,
      ...uw(dw)
    });
    class jd extends rw {
      constructor() {
        super(...arguments), Aw.set(this, void 0)
      }
      _parse(ww) {
        if ("string" !== typeof ww.data) {
          const dw = this._getOrReturnCtx(ww),
            xw = this._def.values;
          return Iw(dw, {
            expected: Ww.joinValues(xw),
            received: dw.parsedType,
            code: Dw.invalid_type
          }), Pw
        }
        if (Uw(this, Aw) || iw(this, Aw, new Set(this._def.values)), !Uw(this, Aw).has(ww.data)) {
          const dw = this._getOrReturnCtx(ww),
            xw = this._def.values;
          return Iw(dw, {
            received: dw.data,
            code: Dw.invalid_enum_value,
            options: xw
          }), Pw
        }
        return Ew(ww.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ww = {};
        for (const dw of this._def.values) ww[dw] = dw;
        return ww
      }
      get Values() {
        const ww = {};
        for (const dw of this._def.values) ww[dw] = dw;
        return ww
      }
      get Enum() {
        const ww = {};
        for (const dw of this._def.values) ww[dw] = dw;
        return ww
      }
      extract(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return jd.create(ww, {
          ...this._def,
          ...dw
        })
      }
      exclude(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return jd.create(this.options.filter((dw => !ww.includes(dw))), {
          ...this._def,
          ...dw
        })
      }
    }
    Aw = new WeakMap, jd.create = Ad;
    class hd extends rw {
      constructor() {
        super(...arguments), jw.set(this, void 0)
      }
      _parse(ww) {
        const dw = Ww.getValidEnumValues(this._def.values),
          xw = this._getOrReturnCtx(ww);
        if (xw.parsedType !== bw.string && xw.parsedType !== bw.number) {
          const ww = Ww.objectValues(dw);
          return Iw(xw, {
            expected: Ww.joinValues(ww),
            received: xw.parsedType,
            code: Dw.invalid_type
          }), Pw
        }
        if (Uw(this, jw) || iw(this, jw, new Set(Ww.getValidEnumValues(this._def.values))), !Uw(this, jw).has(ww.data)) {
          const ww = Ww.objectValues(dw);
          return Iw(xw, {
            received: xw.data,
            code: Dw.invalid_enum_value,
            options: ww
          }), Pw
        }
        return Ew(ww.data)
      }
      get enum() {
        return this._def.values
      }
    }
    jw = new WeakMap, hd.create = (ww, dw) => new hd({
      values: ww,
      typeName: Bd.ZodNativeEnum,
      ...uw(dw)
    });
    class qd extends rw {
      unwrap() {
        return this._def.type
      }
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww);
        if (dw.parsedType !== bw.promise && !1 === dw.common.async) return Iw(dw, {
          code: Dw.invalid_type,
          expected: bw.promise,
          received: dw.parsedType
        }), Pw;
        const xw = dw.parsedType === bw.promise ? dw.data : Promise.resolve(dw.data);
        return Ew(xw.then((ww => this._def.type.parseAsync(ww, {
          path: dw.path,
          errorMap: dw.common.contextualErrorMap
        }))))
      }
    }
    qd.create = (ww, dw) => new qd({
      type: ww,
      typeName: Bd.ZodPromise,
      ...uw(dw)
    });
    class ud extends rw {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Bd.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww), sw = this._def.effect || null, Kw = {
          addIssue: ww => {
            Iw(xw, ww), ww.fatal ? dw.abort() : dw.Qp()
          },
          get path() {
            return xw.path
          }
        };
        if (Kw.addIssue = Kw.addIssue.bind(Kw), "preprocess" === sw.type) {
          const ww = sw.transform(xw.data, Kw);
          if (xw.common.async) return Promise.resolve(ww).then((async ww => {
            if ("aborted" === dw.value) return Pw;
            const sw = await this._def.schema._parseAsync({
              data: ww,
              path: xw.path,
              parent: xw
            });
            return "aborted" === sw.status ? Pw : "Qp" === sw.status || "Qp" === dw.value ? yw(sw.value) : sw
          }));
          {
            if ("aborted" === dw.value) return Pw;
            const sw = this._def.schema._parseSync({
              data: ww,
              path: xw.path,
              parent: xw
            });
            return "aborted" === sw.status ? Pw : "Qp" === sw.status || "Qp" === dw.value ? yw(sw.value) : sw
          }
        }
        if ("refinement" === sw.type) {
          const ww = ww => {
            const dw = sw.refinement(ww, Kw);
            if (xw.common.async) return Promise.resolve(dw);
            if (dw instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ww
          };
          if (!1 === xw.common.async) {
            const sw = this._def.schema._parseSync({
              data: xw.data,
              path: xw.path,
              parent: xw
            });
            return "aborted" === sw.status ? Pw : ("Qp" === sw.status && dw.Qp(), ww(sw.value), {
              status: dw.value,
              value: sw.value
            })
          }
          return this._def.schema._parseAsync({
            data: xw.data,
            path: xw.path,
            parent: xw
          }).then((xw => "aborted" === xw.status ? Pw : ("Qp" === xw.status && dw.Qp(), ww(xw.value).then((() => ({
            status: dw.value,
            value: xw.value
          }))))))
        }
        if ("transform" === sw.type) {
          if (!1 === xw.common.async) {
            const ww = this._def.schema._parseSync({
              data: xw.data,
              path: xw.path,
              parent: xw
            });
            if (!pw(ww)) return ww;
            const ow = sw.transform(ww.value, Kw);
            if (ow instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: dw.value,
              value: ow
            }
          }
          return this._def.schema._parseAsync({
            data: xw.data,
            path: xw.path,
            parent: xw
          }).then((ww => pw(ww) ? Promise.resolve(sw.transform(ww.value, Kw)).then((ww => ({
            status: dw.value,
            value: ww
          }))) : ww))
        }
        Ww.assertNever(sw)
      }
    }
    ud.create = (ww, dw, xw) => new ud({
      schema: ww,
      typeName: Bd.ZodEffects,
      effect: dw,
      ...uw(xw)
    }), ud.createWithPreprocess = (ww, dw, xw) => new ud({
      schema: dw,
      effect: {
        type: "preprocess",
        transform: ww
      },
      typeName: Bd.ZodEffects,
      ...uw(xw)
    });
    class rd extends rw {
      _parse(ww) {
        return this._getType(ww) === bw.undefined ? Ew(void 0) : this._def.innerType._parse(ww)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    rd.create = (ww, dw) => new rd({
      innerType: ww,
      typeName: Bd.ZodOptional,
      ...uw(dw)
    });
    class ld extends rw {
      _parse(ww) {
        return this._getType(ww) === bw.null ? Ew(null) : this._def.innerType._parse(ww)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    ld.create = (ww, dw) => new ld({
      innerType: ww,
      typeName: Bd.ZodNullable,
      ...uw(dw)
    });
    class kd extends rw {
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww);
        let xw = dw.data;
        return dw.parsedType === bw.undefined && (xw = this._def.defaultValue()), this._def.innerType._parse({
          data: xw,
          path: dw.path,
          parent: dw
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    kd.create = (ww, dw) => new kd({
      innerType: ww,
      typeName: Bd.ZodDefault,
      defaultValue: "function" === typeof dw.default ? dw.default : () => dw.default,
      ...uw(dw)
    });
    class Qd extends rw {
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww), xw = {
          ...dw,
          common: {
            ...dw.common,
            issues: []
          }
        }, sw = this._def.innerType._parse({
          data: xw.data,
          path: xw.path,
          parent: {
            ...xw
          }
        });
        return Tw(sw) ? sw.then((ww => ({
          status: "valid",
          value: "valid" === ww.status ? ww.value : this._def.catchValue({
            get error() {
              return new Yw(xw.common.issues)
            },
            input: xw.data
          })
        }))) : {
          status: "valid",
          value: "valid" === sw.status ? sw.value : this._def.catchValue({
            get error() {
              return new Yw(xw.common.issues)
            },
            input: xw.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Qd.create = (ww, dw) => new Qd({
      innerType: ww,
      typeName: Bd.ZodCatch,
      catchValue: "function" === typeof dw.catch ? dw.catch : () => dw.catch,
      ...uw(dw)
    });
    class Rd extends rw {
      _parse(ww) {
        if (this._getType(ww) !== bw.nan) {
          const dw = this._getOrReturnCtx(ww);
          return Iw(dw, {
            code: Dw.invalid_type,
            expected: bw.nan,
            received: dw.parsedType
          }), Pw
        }
        return {
          status: "valid",
          value: ww.data
        }
      }
    }
    Rd.create = ww => new Rd({
      typeName: Bd.ZodNaN,
      ...uw(ww)
    });
    const zd = Symbol("zod_brand");
    class ed extends rw {
      _parse(ww) {
        const {
          ctx: dw
        } = this._processInputParams(ww), xw = dw.data;
        return this._def.type._parse({
          data: xw,
          path: dw.path,
          parent: dw
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Gd extends rw {
      _parse(ww) {
        const {
          status: dw,
          ctx: xw
        } = this._processInputParams(ww);
        if (xw.common.async) {
          return (async () => {
            const ww = await this._def.in._parseAsync({
              data: xw.data,
              path: xw.path,
              parent: xw
            });
            return "aborted" === ww.status ? Pw : "Qp" === ww.status ? (dw.Qp(), yw(ww.value)) : this._def.out._parseAsync({
              data: ww.value,
              path: xw.path,
              parent: xw
            })
          })()
        } {
          const ww = this._def.in._parseSync({
            data: xw.data,
            path: xw.path,
            parent: xw
          });
          return "aborted" === ww.status ? Pw : "Qp" === ww.status ? (dw.Qp(), {
            status: "Qp",
            value: ww.value
          }) : this._def.out._parseSync({
            data: ww.value,
            path: xw.path,
            parent: xw
          })
        }
      }
      static create(ww, dw) {
        return new Gd({
          in: ww,
          out: dw,
          typeName: Bd.ZodPipeline
        })
      }
    }
    class Fd extends rw {
      _parse(ww) {
        const dw = this._def.innerType._parse(ww),
          xw = ww => (pw(ww) && (ww.value = Object.freeze(ww.value)), ww);
        return Tw(dw) ? dw.then((ww => xw(ww))) : xw(dw)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Zd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xw = arguments.length > 2 ? arguments[2] : void 0;
      return ww ? bd.create().superRefine(((sw, Kw) => {
        var ow, vw;
        if (!ww(sw)) {
          const ww = "function" === typeof dw ? dw(sw) : "string" === typeof dw ? {
              message: dw
            } : dw,
            Ow = null === (vw = null !== (ow = ww.fatal) && void 0 !== ow ? ow : xw) || void 0 === vw || vw,
            Ww = "string" === typeof ww ? {
              message: ww
            } : ww;
          Kw.addIssue({
            code: "custom",
            ...Ww,
            fatal: Ow
          })
        }
      })) : bd.create()
    }
    Fd.create = (ww, dw) => new Fd({
      innerType: ww,
      typeName: Bd.ZodReadonly,
      ...uw(dw)
    });
    const Xd = {
      object: Md.lazycreate
    };
    var Bd;
    ! function(ww) {
      ww.ZodString = "ZodString", ww.ZodNumber = "ZodNumber", ww.ZodNaN = "ZodNaN", ww.ZodBigInt = "ZodBigInt", ww.ZodBoolean = "ZodBoolean", ww.ZodDate = "ZodDate", ww.ZodSymbol = "ZodSymbol", ww.ZodUndefined = "ZodUndefined", ww.ZodNull = "ZodNull", ww.ZodAny = "ZodAny", ww.ZodUnknown = "ZodUnknown", ww.ZodNever = "ZodNever", ww.ZodVoid = "ZodVoid", ww.ZodArray = "ZodArray", ww.ZodObject = "ZodObject", ww.ZodUnion = "ZodUnion", ww.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ww.ZodIntersection = "ZodIntersection", ww.ZodTuple = "ZodTuple", ww.ZodRecord = "ZodRecord", ww.ZodMap = "ZodMap", ww.ZodSet = "ZodSet", ww.ZodFunction = "ZodFunction", ww.ZodLazy = "ZodLazy", ww.ZodLiteral = "ZodLiteral", ww.ZodEnum = "ZodEnum", ww.ZodEffects = "ZodEffects", ww.ZodNativeEnum = "ZodNativeEnum", ww.ZodOptional = "ZodOptional", ww.ZodNullable = "ZodNullable", ww.ZodDefault = "ZodDefault", ww.ZodCatch = "ZodCatch", ww.ZodPromise = "ZodPromise", ww.ZodBranded = "ZodBranded", ww.ZodPipeline = "ZodPipeline", ww.ZodReadonly = "ZodReadonly"
    }(Bd || (Bd = {}));
    const Ld = sd.create,
      gd = od.create,
      wx = Rd.create,
      dx = vd.create,
      xx = Od.create,
      sx = Wd.create,
      Kx = Sd.create,
      ox = Cd.create,
      vx = Hd.create,
      Ox = bd.create,
      Wx = md.create,
      Sx = Dd.create,
      Cx = Yd.create,
      Hx = td.create,
      bx = Md.create,
      mx = Md.strictCreate,
      Dx = nd.create,
      Yx = Id.create,
      tx = Pd.create,
      cx = yd.create,
      Mx = Ed.create,
      nx = fd.create,
      Vx = Jd.create,
      Ix = pd.create,
      Nx = Td.create,
      Px = Ud.create,
      yx = jd.create,
      Ex = hd.create,
      fx = qd.create,
      Jx = ud.create,
      px = rd.create,
      Tx = ld.create,
      Ux = ud.createWithPreprocess,
      ix = Gd.create,
      ax = {
        string: ww => sd.create({
          ...ww,
          coerce: !0
        }),
        number: ww => od.create({
          ...ww,
          coerce: !0
        }),
        boolean: ww => Od.create({
          ...ww,
          coerce: !0
        }),
        bigint: ww => vd.create({
          ...ww,
          coerce: !0
        }),
        date: ww => Wd.create({
          ...ww,
          coerce: !0
        })
      },
      Ax = Pw;
    var jx, hx = Object.freeze({
        __proto__: null,
        defaultErrorMap: tw,
        setErrorMap: function(ww) {
          Mw = ww
        },
        getErrorMap: nw,
        makeIssue: Vw,
        EMPTY_PATH: [],
        addIssueToContext: Iw,
        ParseStatus: Nw,
        INVALID: Pw,
        DIRTY: yw,
        OK: Ew,
        isAborted: fw,
        isDirty: Jw,
        isValid: pw,
        isAsync: Tw,
        get util() {
          return Ww
        },
        get objectUtil() {
          return Sw
        },
        ZodParsedType: bw,
        getParsedType: mw,
        ZodType: rw,
        datetimeRegex: dd,
        ZodString: sd,
        ZodNumber: od,
        ZodBigInt: vd,
        ZodBoolean: Od,
        ZodDate: Wd,
        ZodSymbol: Sd,
        ZodUndefined: Cd,
        ZodNull: Hd,
        ZodAny: bd,
        ZodUnknown: md,
        ZodNever: Dd,
        ZodVoid: Yd,
        ZodArray: td,
        ZodObject: Md,
        ZodUnion: nd,
        ZodDiscriminatedUnion: Id,
        ZodIntersection: Pd,
        ZodTuple: yd,
        ZodRecord: Ed,
        ZodMap: fd,
        ZodSet: Jd,
        ZodFunction: pd,
        ZodLazy: Td,
        ZodLiteral: Ud,
        ZodEnum: jd,
        ZodNativeEnum: hd,
        ZodPromise: qd,
        ZodEffects: ud,
        ZodTransformer: ud,
        ZodOptional: rd,
        ZodNullable: ld,
        ZodDefault: kd,
        ZodCatch: Qd,
        ZodNaN: Rd,
        BRAND: zd,
        ZodBranded: ed,
        ZodPipeline: Gd,
        ZodReadonly: Fd,
        custom: Zd,
        Schema: rw,
        ZodSchema: rw,
        late: Xd,
        get ZodFirstPartyTypeKind() {
          return Bd
        },
        coerce: ax,
        any: Ox,
        array: Hx,
        bigint: dx,
        boolean: xx,
        date: sx,
        discriminatedUnion: Yx,
        effect: Jx,
        enum: yx,
        function: Ix,
        instanceof: function(ww) {
          return Zd((dw => dw instanceof ww), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ww.name}`
          })
        },
        intersection: tx,
        lazy: Nx,
        literal: Px,
        map: nx,
        nan: wx,
        nativeEnum: Ex,
        never: Sx,
        null: vx,
        nullable: Tx,
        number: gd,
        object: bx,
        oboolean: () => xx().optional(),
        onumber: () => gd().optional(),
        optional: px,
        ostring: () => Ld().optional(),
        pipeline: ix,
        preprocess: Ux,
        promise: fx,
        record: Mx,
        set: Vx,
        strictObject: mx,
        string: Ld,
        symbol: Kx,
        transformer: Jx,
        tuple: cx,
        undefined: ox,
        union: Dx,
        unknown: Wx,
        void: Cx,
        NEVER: Ax,
        ZodIssueCode: Dw,
        quotelessJson: ww => JSON.stringify(ww, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Yw
      }),
      qx = {
        exports: {}
      };
    var ux = (jx || (jx = 1, function(ww) {
        var dw = function(ww) {
          var xw = 1e7,
            sw = 9007199254740992,
            Kw = bw(sw),
            ow = "0123456789abcdefghijklmnopqrstuvwxyz",
            vw = "function" === typeof BigInt;

          function Ow(ww, dw, xw, sw) {
            return "undefined" === typeof ww ? Ow[0] : "undefined" === typeof dw || 10 === +dw && !xw ? Lw(ww) : Gw(ww, dw, xw, sw)
          }

          function Ww(ww, dw) {
            this.value = ww, this.sign = dw, this.isSmall = !1
          }

          function Sw(ww) {
            this.value = ww, this.sign = ww < 0, this.isSmall = !0
          }

          function Cw(ww) {
            this.value = ww
          }

          function Hw(ww) {
            return -sw < ww && ww < sw
          }

          function bw(ww) {
            return ww < 1e7 ? [ww] : ww < 1e14 ? [ww % 1e7, Math.floor(ww / 1e7)] : [ww % 1e7, Math.floor(ww / 1e7) % 1e7, Math.floor(ww / 1e14)]
          }

          function mw(ww) {
            Dw(ww);
            var dw = ww.length;
            if (dw < 4 && iw(ww, Kw) < 0) switch (dw) {
              case 0:
                return 0;
              case 1:
                return ww[0];
              case 2:
                return ww[0] + ww[1] * xw;
              default:
                return ww[0] + (ww[1] + ww[2] * xw) * xw
            }
            return ww
          }

          function Dw(ww) {
            for (var dw = ww.length; 0 === ww[--dw];);
            ww.length = dw + 1
          }

          function Yw(ww) {
            for (var dw = new Array(ww), xw = -1; ++xw < ww;) dw[xw] = 0;
            return dw
          }

          function tw(ww) {
            return ww > 0 ? Math.floor(ww) : Math.ceil(ww)
          }

          function Mw(ww, dw) {
            var sw, Kw, ow = ww.length,
              vw = dw.length,
              Ow = new Array(ow),
              Ww = 0,
              Sw = xw;
            for (Kw = 0; Kw < vw; Kw++) Ww = (sw = ww[Kw] + dw[Kw] + Ww) >= Sw ? 1 : 0, Ow[Kw] = sw - Ww * Sw;
            for (; Kw < ow;) Ww = (sw = ww[Kw] + Ww) === Sw ? 1 : 0, Ow[Kw++] = sw - Ww * Sw;
            return Ww > 0 && Ow.push(Ww), Ow
          }

          function nw(ww, dw) {
            return ww.length >= dw.length ? Mw(ww, dw) : Mw(dw, ww)
          }

          function Vw(ww, dw) {
            var sw, Kw, ow = ww.length,
              vw = new Array(ow),
              Ow = xw;
            for (Kw = 0; Kw < ow; Kw++) sw = ww[Kw] - Ow + dw, dw = Math.floor(sw / Ow), vw[Kw] = sw - dw * Ow, dw += 1;
            for (; dw > 0;) vw[Kw++] = dw % Ow, dw = Math.floor(dw / Ow);
            return vw
          }

          function Iw(ww, dw) {
            var sw, Kw, ow = ww.length,
              vw = dw.length,
              Ow = new Array(ow),
              Ww = 0,
              Sw = xw;
            for (sw = 0; sw < vw; sw++)(Kw = ww[sw] - Ww - dw[sw]) < 0 ? (Kw += Sw, Ww = 1) : Ww = 0, Ow[sw] = Kw;
            for (sw = vw; sw < ow; sw++) {
              if (!((Kw = ww[sw] - Ww) < 0)) {
                Ow[sw++] = Kw;
                break
              }
              Kw += Sw, Ow[sw] = Kw
            }
            for (; sw < ow; sw++) Ow[sw] = ww[sw];
            return Dw(Ow), Ow
          }

          function Nw(ww, dw, sw) {
            var Kw, ow, vw = ww.length,
              Ow = new Array(vw),
              Cw = -dw,
              Hw = xw;
            for (Kw = 0; Kw < vw; Kw++) ow = ww[Kw] + Cw, Cw = Math.floor(ow / Hw), ow %= Hw, Ow[Kw] = ow < 0 ? ow + Hw : ow;
            return "number" === typeof(Ow = mw(Ow)) ? (sw && (Ow = -Ow), new Sw(Ow)) : new Ww(Ow, sw)
          }

          function Pw(ww, dw) {
            var sw, Kw, ow, vw, Ow = ww.length,
              Ww = dw.length,
              Sw = Yw(Ow + Ww),
              Cw = xw;
            for (ow = 0; ow < Ow; ++ow) {
              vw = ww[ow];
              for (var Hw = 0; Hw < Ww; ++Hw) sw = vw * dw[Hw] + Sw[ow + Hw], Kw = Math.floor(sw / Cw), Sw[ow + Hw] = sw - Kw * Cw, Sw[ow + Hw + 1] += Kw
            }
            return Dw(Sw), Sw
          }

          function yw(ww, dw) {
            var sw, Kw, ow = ww.length,
              vw = new Array(ow),
              Ow = xw,
              Ww = 0;
            for (Kw = 0; Kw < ow; Kw++) sw = ww[Kw] * dw + Ww, Ww = Math.floor(sw / Ow), vw[Kw] = sw - Ww * Ow;
            for (; Ww > 0;) vw[Kw++] = Ww % Ow, Ww = Math.floor(Ww / Ow);
            return vw
          }

          function Ew(ww, dw) {
            for (var xw = []; dw-- > 0;) xw.push(0);
            return xw.concat(ww)
          }

          function fw(ww, dw) {
            var xw = Math.max(ww.length, dw.length);
            if (xw <= 30) return Pw(ww, dw);
            xw = Math.ceil(xw / 2);
            var sw = ww.slice(xw),
              Kw = ww.slice(0, xw),
              ow = dw.slice(xw),
              vw = dw.slice(0, xw),
              Ow = fw(Kw, vw),
              Ww = fw(sw, ow),
              Sw = fw(nw(Kw, sw), nw(vw, ow)),
              Cw = nw(nw(Ow, Ew(Iw(Iw(Sw, Ow), Ww), xw)), Ew(Ww, 2 * xw));
            return Dw(Cw), Cw
          }

          function Jw(ww, dw, sw) {
            return new Ww(ww < xw ? yw(dw, ww) : Pw(dw, bw(ww)), sw)
          }

          function pw(ww) {
            var dw, sw, Kw, ow, vw = ww.length,
              Ow = Yw(vw + vw),
              Ww = xw;
            for (Kw = 0; Kw < vw; Kw++) {
              sw = 0 - (ow = ww[Kw]) * ow;
              for (var Sw = Kw; Sw < vw; Sw++) dw = ow * ww[Sw] * 2 + Ow[Kw + Sw] + sw, sw = Math.floor(dw / Ww), Ow[Kw + Sw] = dw - sw * Ww;
              Ow[Kw + vw] = sw
            }
            return Dw(Ow), Ow
          }

          function Tw(ww, dw) {
            var sw, Kw, ow, vw, Ow = ww.length,
              Ww = Yw(Ow),
              Sw = xw;
            for (ow = 0, sw = Ow - 1; sw >= 0; --sw) ow = (vw = ow * Sw + ww[sw]) - (Kw = tw(vw / dw)) * dw, Ww[sw] = 0 | Kw;
            return [Ww, 0 | ow]
          }

          function Uw(ww, dw) {
            var sw, Kw = Lw(dw);
            if (vw) return [new Cw(ww.value / Kw.value), new Cw(ww.value % Kw.value)];
            var ow, Hw = ww.value,
              Mw = Kw.value;
            if (0 === Mw) throw new Error("Cannot divide by zero");
            if (ww.isSmall) return Kw.isSmall ? [new Sw(tw(Hw / Mw)), new Sw(Hw % Mw)] : [Ow[0], ww];
            if (Kw.isSmall) {
              if (1 === Mw) return [ww, Ow[0]];
              if (-1 == Mw) return [ww.negate(), Ow[0]];
              var nw = Math.abs(Mw);
              if (nw < xw) {
                ow = mw((sw = Tw(Hw, nw))[0]);
                var Vw = sw[1];
                return ww.sign && (Vw = -Vw), "number" === typeof ow ? (ww.sign !== Kw.sign && (ow = -ow), [new Sw(ow), new Sw(Vw)]) : [new Ww(ow, ww.sign !== Kw.sign), new Sw(Vw)]
              }
              Mw = bw(nw)
            }
            var Nw = iw(Hw, Mw);
            if (-1 === Nw) return [Ow[0], ww];
            if (0 === Nw) return [Ow[ww.sign === Kw.sign ? 1 : -1], Ow[0]];
            sw = Hw.length + Mw.length <= 200 ? function(ww, dw) {
              var sw, Kw, ow, vw, Ow, Ww, Sw, Cw = ww.length,
                Hw = dw.length,
                bw = xw,
                Dw = Yw(dw.length),
                tw = dw[Hw - 1],
                Mw = Math.ceil(bw / (2 * tw)),
                nw = yw(ww, Mw),
                Vw = yw(dw, Mw);
              for (nw.length <= Cw && nw.push(0), Vw.push(0), tw = Vw[Hw - 1], Kw = Cw - Hw; Kw >= 0; Kw--) {
                for (sw = bw - 1, nw[Kw + Hw] !== tw && (sw = Math.floor((nw[Kw + Hw] * bw + nw[Kw + Hw - 1]) / tw)), ow = 0, vw = 0, Ww = Vw.length, Ow = 0; Ow < Ww; Ow++) ow += sw * Vw[Ow], Sw = Math.floor(ow / bw), vw += nw[Kw + Ow] - (ow - Sw * bw), ow = Sw, vw < 0 ? (nw[Kw + Ow] = vw + bw, vw = -1) : (nw[Kw + Ow] = vw, vw = 0);
                for (; 0 !== vw;) {
                  for (sw -= 1, ow = 0, Ow = 0; Ow < Ww; Ow++)(ow += nw[Kw + Ow] - bw + Vw[Ow]) < 0 ? (nw[Kw + Ow] = ow + bw, ow = 0) : (nw[Kw + Ow] = ow, ow = 1);
                  vw += ow
                }
                Dw[Kw] = sw
              }
              return nw = Tw(nw, Mw)[0], [mw(Dw), mw(nw)]
            }(Hw, Mw) : function(ww, dw) {
              for (var sw, Kw, ow, vw, Ow, Ww = ww.length, Sw = dw.length, Cw = [], Hw = [], bw = xw; Ww;)
                if (Hw.unshift(ww[--Ww]), Dw(Hw), iw(Hw, dw) < 0) Cw.push(0);
                else {
                  ow = Hw[(Kw = Hw.length) - 1] * bw + Hw[Kw - 2], vw = dw[Sw - 1] * bw + dw[Sw - 2], Kw > Sw && (ow = (ow + 1) * bw), sw = Math.ceil(ow / vw);
                  do {
                    if (iw(Ow = yw(dw, sw), Hw) <= 0) break;
                    sw--
                  } while (sw);
                  Cw.push(sw), Hw = Iw(Hw, Ow)
                } return Cw.reverse(), [mw(Cw), mw(Hw)]
            }(Hw, Mw), ow = sw[0];
            var Pw = ww.sign !== Kw.sign,
              Ew = sw[1],
              fw = ww.sign;
            return "number" === typeof ow ? (Pw && (ow = -ow), ow = new Sw(ow)) : ow = new Ww(ow, Pw), "number" === typeof Ew ? (fw && (Ew = -Ew), Ew = new Sw(Ew)) : Ew = new Ww(Ew, fw), [ow, Ew]
          }

          function iw(ww, dw) {
            if (ww.length !== dw.length) return ww.length > dw.length ? 1 : -1;
            for (var xw = ww.length - 1; xw >= 0; xw--)
              if (ww[xw] !== dw[xw]) return ww[xw] > dw[xw] ? 1 : -1;
            return 0
          }

          function aw(ww) {
            var dw = ww.abs();
            return !dw.isUnit() && (!!(dw.equals(2) || dw.equals(3) || dw.equals(5)) || !(dw.isEven() || dw.isDivisibleBy(3) || dw.isDivisibleBy(5)) && (!!dw.lesser(49) || void 0))
          }

          function Aw(ww, xw) {
            for (var sw, Kw, ow, vw = ww.prev(), Ow = vw, Ww = 0; Ow.isEven();) Ow = Ow.divide(2), Ww++;
            ww: for (Kw = 0; Kw < xw.length; Kw++)
              if (!ww.lesser(xw[Kw]) && !(ow = dw(xw[Kw]).modPow(Ow, ww)).isUnit() && !ow.equals(vw)) {
                for (sw = Ww - 1; 0 != sw; sw--) {
                  if ((ow = ow.square().mod(ww)).isUnit()) return !1;
                  if (ow.equals(vw)) continue ww
                }
                return !1
              }
            return !0
          }
          Ww.prototype = Object.create(Ow.prototype), Sw.prototype = Object.create(Ow.prototype), Cw.prototype = Object.create(Ow.prototype), Ww.prototype.add = function(ww) {
            var dw = Lw(ww);
            if (this.sign !== dw.sign) return this.subtract(dw.negate());
            var xw = this.value,
              sw = dw.value;
            return dw.isSmall ? new Ww(Vw(xw, Math.abs(sw)), this.sign) : new Ww(nw(xw, sw), this.sign)
          }, Ww.prototype.plus = Ww.prototype.add, Sw.prototype.add = function(ww) {
            var dw = Lw(ww),
              xw = this.value;
            if (xw < 0 !== dw.sign) return this.subtract(dw.negate());
            var sw = dw.value;
            if (dw.isSmall) {
              if (Hw(xw + sw)) return new Sw(xw + sw);
              sw = bw(Math.abs(sw))
            }
            return new Ww(Vw(sw, Math.abs(xw)), xw < 0)
          }, Sw.prototype.plus = Sw.prototype.add, Cw.prototype.add = function(ww) {
            return new Cw(this.value + Lw(ww).value)
          }, Cw.prototype.plus = Cw.prototype.add, Ww.prototype.subtract = function(ww) {
            var dw = Lw(ww);
            if (this.sign !== dw.sign) return this.add(dw.negate());
            var xw = this.value,
              sw = dw.value;
            return dw.isSmall ? Nw(xw, Math.abs(sw), this.sign) : function(ww, dw, xw) {
              var sw;
              return iw(ww, dw) >= 0 ? sw = Iw(ww, dw) : (sw = Iw(dw, ww), xw = !xw), "number" === typeof(sw = mw(sw)) ? (xw && (sw = -sw), new Sw(sw)) : new Ww(sw, xw)
            }(xw, sw, this.sign)
          }, Ww.prototype.minus = Ww.prototype.subtract, Sw.prototype.subtract = function(ww) {
            var dw = Lw(ww),
              xw = this.value;
            if (xw < 0 !== dw.sign) return this.add(dw.negate());
            var sw = dw.value;
            return dw.isSmall ? new Sw(xw - sw) : Nw(sw, Math.abs(xw), xw >= 0)
          }, Sw.prototype.minus = Sw.prototype.subtract, Cw.prototype.subtract = function(ww) {
            return new Cw(this.value - Lw(ww).value)
          }, Cw.prototype.minus = Cw.prototype.subtract, Ww.prototype.negate = function() {
            return new Ww(this.value, !this.sign)
          }, Sw.prototype.negate = function() {
            var ww = this.sign,
              dw = new Sw(-this.value);
            return dw.sign = !ww, dw
          }, Cw.prototype.negate = function() {
            return new Cw(-this.value)
          }, Ww.prototype.abs = function() {
            return new Ww(this.value, !1)
          }, Sw.prototype.abs = function() {
            return new Sw(Math.abs(this.value))
          }, Cw.prototype.abs = function() {
            return new Cw(this.value >= 0 ? this.value : -this.value)
          }, Ww.prototype.multiply = function(ww) {
            var dw, sw, Kw, ow = Lw(ww),
              vw = this.value,
              Sw = ow.value,
              Cw = this.sign !== ow.sign;
            if (ow.isSmall) {
              if (0 === Sw) return Ow[0];
              if (1 === Sw) return this;
              if (-1 === Sw) return this.negate();
              if ((dw = Math.abs(Sw)) < xw) return new Ww(yw(vw, dw), Cw);
              Sw = bw(dw)
            }
            return sw = vw.length, Kw = Sw.length, new Ww(-.012 * sw - .012 * Kw + 15e-6 * sw * Kw > 0 ? fw(vw, Sw) : Pw(vw, Sw), Cw)
          }, Ww.prototype.times = Ww.prototype.multiply, Sw.prototype._multiplyBySmall = function(ww) {
            return Hw(ww.value * this.value) ? new Sw(ww.value * this.value) : Jw(Math.abs(ww.value), bw(Math.abs(this.value)), this.sign !== ww.sign)
          }, Ww.prototype._multiplyBySmall = function(ww) {
            return 0 === ww.value ? Ow[0] : 1 === ww.value ? this : -1 === ww.value ? this.negate() : Jw(Math.abs(ww.value), this.value, this.sign !== ww.sign)
          }, Sw.prototype.multiply = function(ww) {
            return Lw(ww)._multiplyBySmall(this)
          }, Sw.prototype.times = Sw.prototype.multiply, Cw.prototype.multiply = function(ww) {
            return new Cw(this.value * Lw(ww).value)
          }, Cw.prototype.times = Cw.prototype.multiply, Ww.prototype.square = function() {
            return new Ww(pw(this.value), !1)
          }, Sw.prototype.square = function() {
            var ww = this.value * this.value;
            return Hw(ww) ? new Sw(ww) : new Ww(pw(bw(Math.abs(this.value))), !1)
          }, Cw.prototype.square = function(ww) {
            return new Cw(this.value * this.value)
          }, Ww.prototype.divmod = function(ww) {
            var dw = Uw(this, ww);
            return {
              quotient: dw[0],
              remainder: dw[1]
            }
          }, Cw.prototype.divmod = Sw.prototype.divmod = Ww.prototype.divmod, Ww.prototype.divide = function(ww) {
            return Uw(this, ww)[0]
          }, Cw.prototype.over = Cw.prototype.divide = function(ww) {
            return new Cw(this.value / Lw(ww).value)
          }, Sw.prototype.over = Sw.prototype.divide = Ww.prototype.over = Ww.prototype.divide, Ww.prototype.mod = function(ww) {
            return Uw(this, ww)[1]
          }, Cw.prototype.mod = Cw.prototype.remainder = function(ww) {
            return new Cw(this.value % Lw(ww).value)
          }, Sw.prototype.remainder = Sw.prototype.mod = Ww.prototype.remainder = Ww.prototype.mod, Ww.prototype.pow = function(ww) {
            var dw, xw, sw, Kw = Lw(ww),
              ow = this.value,
              vw = Kw.value;
            if (0 === vw) return Ow[1];
            if (0 === ow) return Ow[0];
            if (1 === ow) return Ow[1];
            if (-1 === ow) return Kw.isEven() ? Ow[1] : Ow[-1];
            if (Kw.sign) return Ow[0];
            if (!Kw.isSmall) throw new Error("The exponent " + Kw.toString() + " is too large.");
            if (this.isSmall && Hw(dw = Math.pow(ow, vw))) return new Sw(tw(dw));
            for (xw = this, sw = Ow[1]; !0 & vw && (sw = sw.times(xw), --vw), 0 !== vw;) vw /= 2, xw = xw.square();
            return sw
          }, Sw.prototype.pow = Ww.prototype.pow, Cw.prototype.pow = function(ww) {
            var dw = Lw(ww),
              xw = this.value,
              sw = dw.value,
              Kw = BigInt(0),
              ow = BigInt(1),
              vw = BigInt(2);
            if (sw === Kw) return Ow[1];
            if (xw === Kw) return Ow[0];
            if (xw === ow) return Ow[1];
            if (xw === BigInt(-1)) return dw.isEven() ? Ow[1] : Ow[-1];
            if (dw.isNegative()) return new Cw(Kw);
            for (var Ww = this, Sw = Ow[1];
              (sw & ow) === ow && (Sw = Sw.times(Ww), --sw), sw !== Kw;) sw /= vw, Ww = Ww.square();
            return Sw
          }, Ww.prototype.modPow = function(ww, dw) {
            if (ww = Lw(ww), (dw = Lw(dw)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var xw = Ow[1],
              sw = this.mod(dw);
            for (ww.isNegative() && (ww = ww.multiply(Ow[-1]), sw = sw.modInv(dw)); ww.isPositive();) {
              if (sw.isZero()) return Ow[0];
              ww.isOdd() && (xw = xw.multiply(sw).mod(dw)), ww = ww.divide(2), sw = sw.square().mod(dw)
            }
            return xw
          }, Cw.prototype.modPow = Sw.prototype.modPow = Ww.prototype.modPow, Ww.prototype.compareAbs = function(ww) {
            var dw = Lw(ww),
              xw = this.value,
              sw = dw.value;
            return dw.isSmall ? 1 : iw(xw, sw)
          }, Sw.prototype.compareAbs = function(ww) {
            var dw = Lw(ww),
              xw = Math.abs(this.value),
              sw = dw.value;
            return dw.isSmall ? xw === (sw = Math.abs(sw)) ? 0 : xw > sw ? 1 : -1 : -1
          }, Cw.prototype.compareAbs = function(ww) {
            var dw = this.value,
              xw = Lw(ww).value;
            return (dw = dw >= 0 ? dw : -dw) === (xw = xw >= 0 ? xw : -xw) ? 0 : dw > xw ? 1 : -1
          }, Ww.prototype.compare = function(ww) {
            if (ww === 1 / 0) return -1;
            if (ww === -1 / 0) return 1;
            var dw = Lw(ww),
              xw = this.value,
              sw = dw.value;
            return this.sign !== dw.sign ? dw.sign ? 1 : -1 : dw.isSmall ? this.sign ? -1 : 1 : iw(xw, sw) * (this.sign ? -1 : 1)
          }, Ww.prototype.compareTo = Ww.prototype.compare, Sw.prototype.compare = function(ww) {
            if (ww === 1 / 0) return -1;
            if (ww === -1 / 0) return 1;
            var dw = Lw(ww),
              xw = this.value,
              sw = dw.value;
            return dw.isSmall ? xw == sw ? 0 : xw > sw ? 1 : -1 : xw < 0 !== dw.sign ? xw < 0 ? -1 : 1 : xw < 0 ? 1 : -1
          }, Sw.prototype.compareTo = Sw.prototype.compare, Cw.prototype.compare = function(ww) {
            if (ww === 1 / 0) return -1;
            if (ww === -1 / 0) return 1;
            var dw = this.value,
              xw = Lw(ww).value;
            return dw === xw ? 0 : dw > xw ? 1 : -1
          }, Cw.prototype.compareTo = Cw.prototype.compare, Ww.prototype.equals = function(ww) {
            return 0 === this.compare(ww)
          }, Cw.prototype.eq = Cw.prototype.equals = Sw.prototype.eq = Sw.prototype.equals = Ww.prototype.eq = Ww.prototype.equals, Ww.prototype.notEquals = function(ww) {
            return 0 !== this.compare(ww)
          }, Cw.prototype.neq = Cw.prototype.notEquals = Sw.prototype.neq = Sw.prototype.notEquals = Ww.prototype.neq = Ww.prototype.notEquals, Ww.prototype.greater = function(ww) {
            return this.compare(ww) > 0
          }, Cw.prototype.gt = Cw.prototype.greater = Sw.prototype.gt = Sw.prototype.greater = Ww.prototype.gt = Ww.prototype.greater, Ww.prototype.lesser = function(ww) {
            return this.compare(ww) < 0
          }, Cw.prototype.lt = Cw.prototype.lesser = Sw.prototype.lt = Sw.prototype.lesser = Ww.prototype.lt = Ww.prototype.lesser, Ww.prototype.greaterOrEquals = function(ww) {
            return this.compare(ww) >= 0
          }, Cw.prototype.geq = Cw.prototype.greaterOrEquals = Sw.prototype.geq = Sw.prototype.greaterOrEquals = Ww.prototype.geq = Ww.prototype.greaterOrEquals, Ww.prototype.lesserOrEquals = function(ww) {
            return this.compare(ww) <= 0
          }, Cw.prototype.leq = Cw.prototype.lesserOrEquals = Sw.prototype.leq = Sw.prototype.lesserOrEquals = Ww.prototype.leq = Ww.prototype.lesserOrEquals, Ww.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Sw.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Cw.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Ww.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Sw.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Cw.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Ww.prototype.isPositive = function() {
            return !this.sign
          }, Sw.prototype.isPositive = function() {
            return this.value > 0
          }, Cw.prototype.isPositive = Sw.prototype.isPositive, Ww.prototype.isNegative = function() {
            return this.sign
          }, Sw.prototype.isNegative = function() {
            return this.value < 0
          }, Cw.prototype.isNegative = Sw.prototype.isNegative, Ww.prototype.isUnit = function() {
            return !1
          }, Sw.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Cw.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Ww.prototype.isZero = function() {
            return !1
          }, Sw.prototype.isZero = function() {
            return 0 === this.value
          }, Cw.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Ww.prototype.isDivisibleBy = function(ww) {
            var dw = Lw(ww);
            return !dw.isZero() && (!!dw.isUnit() || (0 === dw.compareAbs(2) ? this.isEven() : this.mod(dw).isZero()))
          }, Cw.prototype.isDivisibleBy = Sw.prototype.isDivisibleBy = Ww.prototype.isDivisibleBy, Ww.prototype.isPrime = function(xw) {
            var sw = aw(this);
            if (sw !== ww) return sw;
            var Kw = this.abs(),
              ow = Kw.bitLength();
            if (ow <= 64) return Aw(Kw, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var vw = Math.log(2) * ow.toJSNumber(), Ow = Math.ceil(!0 === xw ? 2 * Math.pow(vw, 2) : vw), Ww = [], Sw = 0; Sw < Ow; Sw++) Ww.push(dw(Sw + 2));
            return Aw(Kw, Ww)
          }, Cw.prototype.isPrime = Sw.prototype.isPrime = Ww.prototype.isPrime, Ww.prototype.isProbablePrime = function(xw, sw) {
            var Kw = aw(this);
            if (Kw !== ww) return Kw;
            for (var ow = this.abs(), vw = xw === ww ? 5 : xw, Ow = [], Ww = 0; Ww < vw; Ww++) Ow.push(dw.randBetween(2, ow.minus(2), sw));
            return Aw(ow, Ow)
          }, Cw.prototype.isProbablePrime = Sw.prototype.isProbablePrime = Ww.prototype.isProbablePrime, Ww.prototype.modInv = function(ww) {
            for (var xw, sw, Kw, ow = dw.zero, vw = dw.one, Ow = Lw(ww), Ww = this.abs(); !Ww.isZero();) xw = Ow.divide(Ww), sw = ow, Kw = Ow, ow = vw, Ow = Ww, vw = sw.subtract(xw.multiply(vw)), Ww = Kw.subtract(xw.multiply(Ww));
            if (!Ow.isUnit()) throw new Error(this.toString() + " and " + ww.toString() + " are not co-prime");
            return -1 === ow.compare(0) && (ow = ow.add(ww)), this.isNegative() ? ow.negate() : ow
          }, Cw.prototype.modInv = Sw.prototype.modInv = Ww.prototype.modInv, Ww.prototype.next = function() {
            var ww = this.value;
            return this.sign ? Nw(ww, 1, this.sign) : new Ww(Vw(ww, 1), this.sign)
          }, Sw.prototype.next = function() {
            var ww = this.value;
            return ww + 1 < sw ? new Sw(ww + 1) : new Ww(Kw, !1)
          }, Cw.prototype.next = function() {
            return new Cw(this.value + BigInt(1))
          }, Ww.prototype.prev = function() {
            var ww = this.value;
            return this.sign ? new Ww(Vw(ww, 1), !0) : Nw(ww, 1, this.sign)
          }, Sw.prototype.prev = function() {
            var ww = this.value;
            return ww - 1 > -sw ? new Sw(ww - 1) : new Ww(Kw, !0)
          }, Cw.prototype.prev = function() {
            return new Cw(this.value - BigInt(1))
          };
          for (var jw = [1]; 2 * jw[jw.length - 1] <= xw;) jw.push(2 * jw[jw.length - 1]);
          var hw = jw.length,
            qw = jw[hw - 1];

          function uw(ww) {
            return Math.abs(ww) <= xw
          }

          function rw(ww, xw, sw) {
            xw = Lw(xw);
            for (var Kw = ww.isNegative(), ow = xw.isNegative(), vw = Kw ? ww.not() : ww, Ow = ow ? xw.not() : xw, Ww = 0, Sw = 0, Cw = null, Hw = null, bw = []; !vw.isZero() || !Ow.isZero();) Ww = (Cw = Uw(vw, qw))[1].toJSNumber(), Kw && (Ww = qw - 1 - Ww), Sw = (Hw = Uw(Ow, qw))[1].toJSNumber(), ow && (Sw = qw - 1 - Sw), vw = Cw[0], Ow = Hw[0], bw.push(sw(Ww, Sw));
            for (var mw = 0 !== sw(Kw ? 1 : 0, ow ? 1 : 0) ? dw(-1) : dw(0), Dw = bw.length - 1; Dw >= 0; Dw -= 1) mw = mw.multiply(qw).add(dw(bw[Dw]));
            return mw
          }
          Ww.prototype.shiftLeft = function(ww) {
            var dw = Lw(ww).toJSNumber();
            if (!uw(dw)) throw new Error(String(dw) + " is too large for shifting.");
            if (dw < 0) return this.shiftRight(-dw);
            var xw = this;
            if (xw.isZero()) return xw;
            for (; dw >= hw;) xw = xw.multiply(qw), dw -= hw - 1;
            return xw.multiply(jw[dw])
          }, Cw.prototype.shiftLeft = Sw.prototype.shiftLeft = Ww.prototype.shiftLeft, Ww.prototype.shiftRight = function(ww) {
            var dw, xw = Lw(ww).toJSNumber();
            if (!uw(xw)) throw new Error(String(xw) + " is too large for shifting.");
            if (xw < 0) return this.shiftLeft(-xw);
            for (var sw = this; xw >= hw;) {
              if (sw.isZero() || sw.isNegative() && sw.isUnit()) return sw;
              sw = (dw = Uw(sw, qw))[1].isNegative() ? dw[0].prev() : dw[0], xw -= hw - 1
            }
            return (dw = Uw(sw, jw[xw]))[1].isNegative() ? dw[0].prev() : dw[0]
          }, Cw.prototype.shiftRight = Sw.prototype.shiftRight = Ww.prototype.shiftRight, Ww.prototype.not = function() {
            return this.negate().prev()
          }, Cw.prototype.not = Sw.prototype.not = Ww.prototype.not, Ww.prototype.and = function(ww) {
            return rw(this, ww, (function(ww, dw) {
              return ww & dw
            }))
          }, Cw.prototype.and = Sw.prototype.and = Ww.prototype.and, Ww.prototype.or = function(ww) {
            return rw(this, ww, (function(ww, dw) {
              return ww | dw
            }))
          }, Cw.prototype.or = Sw.prototype.or = Ww.prototype.or, Ww.prototype.xor = function(ww) {
            return rw(this, ww, (function(ww, dw) {
              return ww ^ dw
            }))
          }, Cw.prototype.xor = Sw.prototype.xor = Ww.prototype.xor;
          var lw = 1 << 30;

          function kw(ww) {
            var dw = ww.value,
              sw = "number" === typeof dw ? dw | lw : "bigint" === typeof dw ? dw | BigInt(lw) : dw[0] + dw[1] * xw | 1073758208;
            return sw & -sw
          }

          function Qw(ww, xw) {
            if (xw.compareTo(ww) <= 0) {
              var sw = Qw(ww, xw.square(xw)),
                Kw = sw.p,
                ow = sw.e,
                vw = Kw.multiply(xw);
              return vw.compareTo(ww) <= 0 ? {
                p: vw,
                e: 2 * ow + 1
              } : {
                p: Kw,
                e: 2 * ow
              }
            }
            return {
              p: dw(1),
              e: 0
            }
          }

          function Rw(ww, dw) {
            return ww = Lw(ww), dw = Lw(dw), ww.greater(dw) ? ww : dw
          }

          function zw(ww, dw) {
            return ww = Lw(ww), dw = Lw(dw), ww.lesser(dw) ? ww : dw
          }

          function ew(ww, dw) {
            if (ww = Lw(ww).abs(), dw = Lw(dw).abs(), ww.equals(dw)) return ww;
            if (ww.isZero()) return dw;
            if (dw.isZero()) return ww;
            for (var xw, sw, Kw = Ow[1]; ww.isEven() && dw.isEven();) xw = zw(kw(ww), kw(dw)), ww = ww.divide(xw), dw = dw.divide(xw), Kw = Kw.multiply(xw);
            for (; ww.isEven();) ww = ww.divide(kw(ww));
            do {
              for (; dw.isEven();) dw = dw.divide(kw(dw));
              ww.greater(dw) && (sw = dw, dw = ww, ww = sw), dw = dw.subtract(ww)
            } while (!dw.isZero());
            return Kw.isUnit() ? ww : ww.multiply(Kw)
          }
          Ww.prototype.bitLength = function() {
            var ww = this;
            return ww.compareTo(dw(0)) < 0 && (ww = ww.negate().subtract(dw(1))), 0 === ww.compareTo(dw(0)) ? dw(0) : dw(Qw(ww, dw(2)).e).add(dw(1))
          }, Cw.prototype.bitLength = Sw.prototype.bitLength = Ww.prototype.bitLength;
          var Gw = function(ww, dw, xw, sw) {
            xw = xw || ow, ww = String(ww), sw || (ww = ww.toLowerCase(), xw = xw.toLowerCase());
            var Kw, vw = ww.length,
              Ow = Math.abs(dw),
              Ww = {};
            for (Kw = 0; Kw < xw.length; Kw++) Ww[xw[Kw]] = Kw;
            for (Kw = 0; Kw < vw; Kw++)
              if ("-" !== (Hw = ww[Kw]) && Hw in Ww && Ww[Hw] >= Ow) {
                if ("1" === Hw && 1 === Ow) continue;
                throw new Error(Hw + " is not a valid digit in base " + dw + ".")
              } dw = Lw(dw);
            var Sw = [],
              Cw = "-" === ww[0];
            for (Kw = Cw ? 1 : 0; Kw < ww.length; Kw++) {
              var Hw;
              if ((Hw = ww[Kw]) in Ww) Sw.push(Lw(Ww[Hw]));
              else {
                if ("<" !== Hw) throw new Error(Hw + " is not a valid character");
                var bw = Kw;
                do {
                  Kw++
                } while (">" !== ww[Kw] && Kw < ww.length);
                Sw.push(Lw(ww.slice(bw + 1, Kw)))
              }
            }
            return Fw(Sw, dw, Cw)
          };

          function Fw(ww, dw, xw) {
            var sw, Kw = Ow[0],
              ow = Ow[1];
            for (sw = ww.length - 1; sw >= 0; sw--) Kw = Kw.add(ww[sw].times(ow)), ow = ow.times(dw);
            return xw ? Kw.negate() : Kw
          }

          function Zw(ww, xw) {
            if ((xw = dw(xw)).isZero()) {
              if (ww.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (xw.equals(-1)) {
              if (ww.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ww.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ww.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var sw = Array.apply(null, Array(ww.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return sw.unshift([1]), {
                value: [].concat.apply([], sw),
                isNegative: !1
              }
            }
            var Kw = !1;
            if (ww.isNegative() && xw.isPositive() && (Kw = !0, ww = ww.abs()), xw.isUnit()) return ww.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ww.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Kw
            };
            for (var ow, vw = [], Ow = ww; Ow.isNegative() || Ow.compareAbs(xw) >= 0;) {
              ow = Ow.divmod(xw), Ow = ow.quotient;
              var Ww = ow.remainder;
              Ww.isNegative() && (Ww = xw.minus(Ww).abs(), Ow = Ow.next()), vw.push(Ww.toJSNumber())
            }
            return vw.push(Ow.toJSNumber()), {
              value: vw.reverse(),
              isNegative: Kw
            }
          }

          function Xw(ww, dw, xw) {
            var sw = Zw(ww, dw);
            return (sw.isNegative ? "-" : "") + sw.value.map((function(ww) {
              return function(ww, dw) {
                return ww < (dw = dw || ow).length ? dw[ww] : "<" + ww + ">"
              }(ww, xw)
            })).join("")
          }

          function Bw(ww) {
            if (Hw(+ww)) {
              var dw = +ww;
              if (dw === tw(dw)) return vw ? new Cw(BigInt(dw)) : new Sw(dw);
              throw new Error("Invalid integer: " + ww)
            }
            var xw = "-" === ww[0];
            xw && (ww = ww.slice(1));
            var sw = ww.split(/e/i);
            if (sw.length > 2) throw new Error("Invalid integer: " + sw.join("e"));
            if (2 === sw.length) {
              var Kw = sw[1];
              if ("+" === Kw[0] && (Kw = Kw.slice(1)), (Kw = +Kw) !== tw(Kw) || !Hw(Kw)) throw new Error("Invalid integer: " + Kw + " is not a valid exponent.");
              var ow = sw[0],
                Ow = ow.indexOf(".");
              if (Ow >= 0 && (Kw -= ow.length - Ow - 1, ow = ow.slice(0, Ow) + ow.slice(Ow + 1)), Kw < 0) throw new Error("Cannot include negative exponent part for integers");
              ww = ow += new Array(Kw + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ww)) throw new Error("Invalid integer: " + ww);
            if (vw) return new Cw(BigInt(xw ? "-" + ww : ww));
            for (var bw = [], mw = ww.length, Yw = mw - 7; mw > 0;) bw.push(+ww.slice(Yw, mw)), (Yw -= 7) < 0 && (Yw = 0), mw -= 7;
            return Dw(bw), new Ww(bw, xw)
          }

          function Lw(ww) {
            return "number" === typeof ww ? function(ww) {
              if (vw) return new Cw(BigInt(ww));
              if (Hw(ww)) {
                if (ww !== tw(ww)) throw new Error(ww + " is not an integer.");
                return new Sw(ww)
              }
              return Bw(ww.toString())
            }(ww) : "string" === typeof ww ? Bw(ww) : "bigint" === typeof ww ? new Cw(ww) : ww
          }
          Ww.prototype.toArray = function(ww) {
            return Zw(this, ww)
          }, Sw.prototype.toArray = function(ww) {
            return Zw(this, ww)
          }, Cw.prototype.toArray = function(ww) {
            return Zw(this, ww)
          }, Ww.prototype.toString = function(dw, xw) {
            if (dw === ww && (dw = 10), 10 !== dw || xw) return Xw(this, dw, xw);
            for (var sw, Kw = this.value, ow = Kw.length, vw = String(Kw[--ow]); --ow >= 0;) sw = String(Kw[ow]), vw += "0000000".slice(sw.length) + sw;
            return (this.sign ? "-" : "") + vw
          }, Sw.prototype.toString = function(dw, xw) {
            return dw === ww && (dw = 10), 10 != dw || xw ? Xw(this, dw, xw) : String(this.value)
          }, Cw.prototype.toString = Sw.prototype.toString, Cw.prototype.toJSON = Ww.prototype.toJSON = Sw.prototype.toJSON = function() {
            return this.toString()
          }, Ww.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Ww.prototype.toJSNumber = Ww.prototype.valueOf, Sw.prototype.valueOf = function() {
            return this.value
          }, Sw.prototype.toJSNumber = Sw.prototype.valueOf, Cw.prototype.valueOf = Cw.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var gw = 0; gw < 1e3; gw++) Ow[gw] = Lw(gw), gw > 0 && (Ow[-gw] = Lw(-gw));
          return Ow.one = Ow[1], Ow.zero = Ow[0], Ow.minusOne = Ow[-1], Ow.max = Rw, Ow.min = zw, Ow.gcd = ew, Ow.lcm = function(ww, dw) {
            return ww = Lw(ww).abs(), dw = Lw(dw).abs(), ww.divide(ew(ww, dw)).multiply(dw)
          }, Ow.isInstance = function(ww) {
            return ww instanceof Ww || ww instanceof Sw || ww instanceof Cw
          }, Ow.randBetween = function(ww, dw, sw) {
            ww = Lw(ww), dw = Lw(dw);
            var Kw = sw || Math.random,
              ow = zw(ww, dw),
              vw = Rw(ww, dw).subtract(ow).add(1);
            if (vw.isSmall) return ow.add(Math.floor(Kw() * vw));
            for (var Ww = Zw(vw, xw).value, Sw = [], Cw = !0, Hw = 0; Hw < Ww.length; Hw++) {
              var bw = Cw ? Ww[Hw] + (Hw + 1 < Ww.length ? Ww[Hw + 1] / xw : 0) : xw,
                mw = tw(Kw() * bw);
              Sw.push(mw), mw < Ww[Hw] && (Cw = !1)
            }
            return ow.add(Ow.fromArray(Sw, xw, !1))
          }, Ow.fromArray = function(ww, dw, xw) {
            return Fw(ww.map(Lw), Lw(dw || 10), xw)
          }, Ow
        }();
        ww.hasOwnProperty("exports") && (ww.exports = dw)
      }(qx)), qx.exports),
      rx = ow(ux);

    function lx(ww, dw, xw) {
      let sw = 0;
      for (let Kw = 0; Kw < xw; Kw++) {
        const xw = ww[dw + Kw];
        if (void 0 === xw) break;
        sw += xw * 16 ** Kw
      }
      return sw
    }

    function kx(ww) {
      const dw = [];
      for (let xw = 0; xw < ww.length; xw++) {
        let sw = Number(ww[xw]);
        for (let ww = 0; sw || ww < dw.length; ww++) sw += 10 * (dw[ww] || 0), dw[ww] = sw % 16, sw = (sw - dw[ww]) / 16
      }
      return dw
    }
    class Qx {
      static fromString(ww) {
        return new Qx(function(ww) {
          const dw = kx(ww),
            xw = Array(4);
          for (let sw = 0; sw < 4; sw++) xw[3 - sw] = lx(dw, 4 * sw, 4);
          return xw
        }(ww), ww)
      }
      static fromBit(ww) {
        const dw = Array(4),
          xw = Math.floor(ww / 16);
        for (let sw = 0; sw < 4; sw++) dw[3 - sw] = sw === xw ? 1 << ww - 16 * xw : 0;
        return new Qx(dw)
      }
      constructor(ww, dw) {
        this.parts = ww, this.str = dw
      }
      and(ww) {
        let {
          parts: dw
        } = ww;
        return new Qx(this.parts.map(((ww, xw) => ww & dw[xw])))
      }
      or(ww) {
        let {
          parts: dw
        } = ww;
        return new Qx(this.parts.map(((ww, xw) => ww | dw[xw])))
      }
      xor(ww) {
        let {
          parts: dw
        } = ww;
        return new Qx(this.parts.map(((ww, xw) => ww ^ dw[xw])))
      }
      not() {
        return new Qx(this.parts.map((ww => ~ww)))
      }
      equals(ww) {
        let {
          parts: dw
        } = ww;
        return this.parts.every(((ww, xw) => ww === dw[xw]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ww = new Array(16);
        return this.parts.forEach(((dw, xw) => {
          const sw = kx(dw.toString());
          for (let Kw = 0; Kw < 4; Kw++) ww[Kw + 4 * xw] = sw[3 - Kw] || 0
        })), this.str = rx.fromArray(ww, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Rx = function() {
      try {
        return BigInt, !0
      } catch (ww) {
        return !1
      }
    }();
    Rx && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const zx = {},
      ex = Rx ? function(ww) {
        return BigInt(ww)
      } : function(ww) {
        return ww instanceof Qx ? ww : ("number" === typeof ww && (ww = ww.toString()), null != zx[ww] || (zx[ww] = Qx.fromString(ww)), zx[ww])
      },
      Gx = ex(0),
      Fx = Rx ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx)
      } : function() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx).and(ww)
      },
      Zx = Rx ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx)
      } : function() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx).or(ww)
      },
      Xx = Rx ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx)
      } : function() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx).xor(ww)
      },
      Bx = Rx ? function(ww, dw) {
        return ww === dw
      } : function(ww, dw) {
        return null == ww || null == dw ? ww == dw : ww.equals(dw)
      };
    var Lx, gx, ws, ds, xs = {
      combine: function() {
        let ww = arguments.length <= 0 ? void 0 : arguments[0];
        for (let dw = 1; dw < arguments.length; dw++) ww = Zx(ww, dw < 0 || arguments.length <= dw ? void 0 : arguments[dw]);
        return ww
      },
      add: function(ww, dw) {
        return dw === Gx ? ww : Zx(ww, dw)
      },
      remove: function(ww, dw) {
        return dw === Gx ? ww : Xx(ww, Fx(ww, dw))
      },
      filter: Fx,
      invert: Rx ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx).not()
      },
      has: function(ww, dw) {
        return Bx(Fx(ww, dw), dw)
      },
      hasAny: function(ww, dw) {
        return !Bx(Fx(ww, dw), Gx)
      },
      equals: Bx,
      deserialize: ex,
      getFlag: Rx ? function(ww) {
        return BigInt(1) << BigInt(ww)
      } : function(ww) {
        return Qx.fromBit(ww)
      }
    };
    ! function(ww) {
      ww[ww.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ww[ww.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ww[ww.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ww[ww.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ww[ww.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ww[ww.RATELIMITED = 4002] = "RATELIMITED", ww[ww.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ww[ww.INVALID_VERSION = 4004] = "INVALID_VERSION", ww[ww.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Lx || (Lx = {})),
    function(ww) {
      ww[ww.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ww[ww.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ww[ww.INVALID_GUILD = 4003] = "INVALID_GUILD", ww[ww.INVALID_EVENT = 4004] = "INVALID_EVENT", ww[ww.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ww[ww.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ww[ww.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ww[ww.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ww[ww.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ww[ww.INVALID_USER = 4010] = "INVALID_USER"
    }(gx || (gx = {})),
    function(ww) {
      ww.LANDSCAPE = "landscape", ww.PORTRAIT = "portrait"
    }(ws || (ws = {})),
    function(ww) {
      ww.MOBILE = "mobile", ww.DESKTOP = "desktop"
    }(ds || (ds = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: xs.getFlag(0),
      KICK_MEMBERS: xs.getFlag(1),
      BAN_MEMBERS: xs.getFlag(2),
      ADMINISTRATOR: xs.getFlag(3),
      MANAGE_CHANNELS: xs.getFlag(4),
      MANAGE_GUILD: xs.getFlag(5),
      ADD_REACTIONS: xs.getFlag(6),
      VIEW_AUDIT_LOG: xs.getFlag(7),
      PRIORITY_SPEAKER: xs.getFlag(8),
      STREAM: xs.getFlag(9),
      VIEW_CHANNEL: xs.getFlag(10),
      SEND_MESSAGES: xs.getFlag(11),
      SEND_TTS_MESSAGES: xs.getFlag(12),
      MANAGE_MESSAGES: xs.getFlag(13),
      EMBED_LINKS: xs.getFlag(14),
      ATTACH_FILES: xs.getFlag(15),
      READ_MESSAGE_HISTORY: xs.getFlag(16),
      MENTION_EVERYONE: xs.getFlag(17),
      USE_EXTERNAL_EMOJIS: xs.getFlag(18),
      VIEW_GUILD_INSIGHTS: xs.getFlag(19),
      CONNECT: xs.getFlag(20),
      SPEAK: xs.getFlag(21),
      MUTE_MEMBERS: xs.getFlag(22),
      DEAFEN_MEMBERS: xs.getFlag(23),
      MOVE_MEMBERS: xs.getFlag(24),
      USE_VAD: xs.getFlag(25),
      CHANGE_NICKNAME: xs.getFlag(26),
      MANAGE_NICKNAMES: xs.getFlag(27),
      MANAGE_ROLES: xs.getFlag(28),
      MANAGE_WEBHOOKS: xs.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: xs.getFlag(30),
      USE_APPLICATION_COMMANDS: xs.getFlag(31),
      REQUEST_TO_SPEAK: xs.getFlag(32),
      MANAGE_EVENTS: xs.getFlag(33),
      MANAGE_THREADS: xs.getFlag(34),
      CREATE_PUBLIC_THREADS: xs.getFlag(35),
      CREATE_PRIVATE_THREADS: xs.getFlag(36),
      USE_EXTERNAL_STICKERS: xs.getFlag(37),
      SEND_MESSAGES_IN_THREADS: xs.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: xs.getFlag(39),
      MODERATE_MEMBERS: xs.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: xs.getFlag(41),
      USE_SOUNDBOARD: xs.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: xs.getFlag(43),
      CREATE_EVENTS: xs.getFlag(44),
      USE_EXTERNAL_SOUNDS: xs.getFlag(45),
      SEND_VOICE_MESSAGES: xs.getFlag(46),
      SEND_POLLS: xs.getFlag(49),
      USE_EXTERNAL_APPS: xs.getFlag(50)
    });

    function ss(ww) {
      return Ux((dw => {
        var xw;
        const [sw] = null !== (xw = Object.entries(ww).find((ww => {
          let [, xw] = ww;
          return xw === dw
        }))) && void 0 !== xw ? xw : [];
        return null != dw && void 0 === sw ? ww.UNHANDLED : dw
      }), Ld().or(gd()))
    }

    function Ks(ww) {
      const dw = Zd().transform((dw => {
        const xw = ww.safeParse(dw);
        return xw.success ? xw.data : ww._def.defaultValue()
      }));
      return dw.overlayType = ww, dw
    }
    const os = hx.object({
        image_url: hx.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      vs = hx.object({
        mediaUrl: hx.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Os = hx.object({
        access_token: hx.union([hx.string(), hx.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      Ws = hx.object({
        access_token: hx.string(),
        user: hx.object({
          username: hx.string(),
          discriminator: hx.string(),
          id: hx.string(),
          avatar: hx.union([hx.string(), hx.null()]).optional(),
          public_flags: hx.number(),
          global_name: hx.union([hx.string(), hx.null()]).optional()
        }),
        scopes: hx.array(Ks(hx.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(hx.literal(-1)).default(-1))),
        expires: hx.string(),
        application: hx.object({
          description: hx.string(),
          icon: hx.union([hx.string(), hx.null()]).optional(),
          id: hx.string(),
          rpc_origins: hx.array(hx.string()).optional(),
          name: hx.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Ss = hx.object({
        participants: hx.array(hx.object({
          id: hx.string(),
          username: hx.string(),
          global_name: hx.union([hx.string(), hx.null()]).optional(),
          discriminator: hx.string(),
          avatar: hx.union([hx.string(), hx.null()]).optional(),
          flags: hx.number(),
          bot: hx.boolean(),
          avatar_decoration_data: hx.union([hx.object({
            asset: hx.union([hx.string(), hx.null()]).optional(),
            skuId: hx.string().optional(),
            expiresAt: hx.number().optional()
          }), hx.null()]).optional(),
          premium_type: hx.union([hx.number(), hx.null()]).optional(),
          nickname: hx.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Cs = hx.object({
        command: hx.string(),
        options: hx.array(hx.object({
          name: hx.string(),
          value: hx.string()
        })).optional(),
        content: hx.string().max(2e3).optional(),
        require_launch_channel: hx.boolean().optional(),
        preview_image: hx.object({
          height: hx.number(),
          url: hx.string(),
          width: hx.number()
        }).optional(),
        components: hx.array(hx.object({
          type: hx.literal(1),
          components: hx.array(hx.object({
            type: hx.literal(2),
            style: hx.number().gte(1).lte(5),
            label: hx.string().max(80).optional(),
            custom_id: hx.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: hx.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Hs = hx.object({
        success: hx.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      bs = hx.object({
        custom_id: hx.string().max(64).optional(),
        message: hx.string().max(1e3),
        link_id: hx.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      ms = hx.object({
        success: hx.boolean(),
        didCopyLink: hx.boolean(),
        didSendMessage: hx.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Ds = hx.object({
        relationships: hx.array(hx.object({
          type: hx.number(),
          user: hx.object({
            id: hx.string(),
            username: hx.string(),
            global_name: hx.union([hx.string(), hx.null()]).optional(),
            discriminator: hx.string(),
            avatar: hx.union([hx.string(), hx.null()]).optional(),
            flags: hx.number(),
            bot: hx.boolean(),
            avatar_decoration_data: hx.union([hx.object({
              asset: hx.union([hx.string(), hx.null()]).optional(),
              skuId: hx.string().optional(),
              expiresAt: hx.number().optional()
            }), hx.null()]).optional(),
            premium_type: hx.union([hx.number(), hx.null()]).optional()
          }),
          presence: hx.object({
            status: hx.string(),
            activity: hx.union([hx.object({
              session_id: hx.string().optional(),
              type: hx.number().optional(),
              name: hx.string(),
              url: hx.union([hx.string(), hx.null()]).optional(),
              application_id: hx.string().optional(),
              status_display_type: hx.number().optional(),
              state: hx.string().optional(),
              state_url: hx.string().optional(),
              details: hx.string().optional(),
              details_url: hx.string().optional(),
              emoji: hx.union([hx.object({
                name: hx.string(),
                id: hx.union([hx.string(), hx.null()]).optional(),
                animated: hx.union([hx.boolean(), hx.null()]).optional()
              }), hx.null()]).optional(),
              assets: hx.object({
                large_image: hx.string().optional(),
                large_text: hx.string().optional(),
                large_url: hx.string().optional(),
                small_image: hx.string().optional(),
                small_text: hx.string().optional(),
                small_url: hx.string().optional()
              }).optional(),
              timestamps: hx.object({
                start: hx.number().optional(),
                end: hx.number().optional()
              }).optional(),
              party: hx.object({
                id: hx.string().optional(),
                size: hx.array(hx.number()).min(2).max(2).optional(),
                privacy: hx.number().optional()
              }).optional(),
              secrets: hx.object({
                match: hx.string().optional(),
                join: hx.string().optional()
              }).optional(),
              sync_id: hx.string().optional(),
              created_at: hx.number().optional(),
              instance: hx.boolean().optional(),
              flags: hx.number().optional(),
              metadata: hx.object({}).optional(),
              platform: hx.string().optional(),
              supported_platforms: hx.array(hx.string()).optional(),
              buttons: hx.array(hx.string()).optional(),
              hangStatus: hx.string().optional()
            }), hx.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Ys = hx.object({
        user_id: hx.string(),
        content: hx.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      ts = hx.object({
        id: hx.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      cs = hx.union([hx.object({
        id: hx.string(),
        username: hx.string(),
        global_name: hx.union([hx.string(), hx.null()]).optional(),
        discriminator: hx.string(),
        avatar: hx.union([hx.string(), hx.null()]).optional(),
        flags: hx.number(),
        bot: hx.boolean(),
        avatar_decoration_data: hx.union([hx.object({
          asset: hx.union([hx.string(), hx.null()]).optional(),
          skuId: hx.string().optional(),
          expiresAt: hx.number().optional()
        }), hx.null()]).optional(),
        premium_type: hx.union([hx.number(), hx.null()]).optional()
      }), hx.null()]),
      Ms = hx.object({
        quest_id: hx.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      ns = hx.object({
        quest_id: hx.string(),
        is_enrolled: hx.boolean(),
        enrolled_at: hx.union([hx.string(), hx.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Vs = hx.object({
        quest_id: hx.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Is = hx.object({
        success: hx.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Ns = hx.object({
        quest_id: hx.string(),
        enrolled_at: hx.union([hx.string(), hx.null()]).optional(),
        completed_at: hx.union([hx.string(), hx.null()]).optional(),
        external_cta_url: hx.string()
      }).describe('Response for "GET_QUEST" Command'),
      Ps = hx.object({
        ticket: hx.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var ys;
    ! function(ww) {
      ww.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ww.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ww.AUTHENTICATE = "AUTHENTICATE", ww.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ww.SHARE_INTERACTION = "SHARE_INTERACTION", ww.SHARE_LINK = "SHARE_LINK", ww.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ww.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ww.GET_USER = "GET_USER", ww.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ww.QUEST_START_TIMER = "QUEST_START_TIMER", ww.GET_QUEST = "GET_QUEST", ww.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(ys || (ys = {}));
    const Es = hx.object({}).optional().nullable(),
      fs = hx.void(),
      ps = {
        [ys.INITIATE_IMAGE_UPLOAD]: {
          request: fs,
          response: os
        },
        [ys.OPEN_SHARE_MOMENT_DIALOG]: {
          request: vs,
          response: Es
        },
        [ys.AUTHENTICATE]: {
          request: Os,
          response: Ws
        },
        [ys.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: fs,
          response: Ss
        },
        [ys.SHARE_INTERACTION]: {
          request: Cs,
          response: Hs
        },
        [ys.SHARE_LINK]: {
          request: bs,
          response: ms
        },
        [ys.GET_RELATIONSHIPS]: {
          request: fs,
          response: Ds
        },
        [ys.INVITE_USER_EMBEDDED]: {
          request: Ys,
          response: Es
        },
        [ys.GET_USER]: {
          request: ts,
          response: cs
        },
        [ys.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Ms,
          response: ns
        },
        [ys.QUEST_START_TIMER]: {
          request: Vs,
          response: Is
        },
        [ys.GET_QUEST]: {
          request: fs,
          response: Ns
        },
        [ys.REQUEST_PROXY_TICKET_REFRESH]: {
          request: fs,
          response: Ps
        }
      },
      Ts = "DISPATCH";
    var Us;
    ! function(ww) {
      ww.AUTHORIZE = "AUTHORIZE", ww.GET_GUILDS = "GET_GUILDS", ww.GET_GUILD = "GET_GUILD", ww.GET_CHANNEL = "GET_CHANNEL", ww.GET_CHANNELS = "GET_CHANNELS", ww.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ww.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ww.SUBSCRIBE = "SUBSCRIBE", ww.UNSUBSCRIBE = "UNSUBSCRIBE", ww.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ww.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ww.SET_ACTIVITY = "SET_ACTIVITY", ww.GET_SKUS = "GET_SKUS", ww.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ww.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ww.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ww.START_PURCHASE = "START_PURCHASE", ww.SET_CONFIG = "SET_CONFIG", ww.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ww.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ww.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ww.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ww.CAPTURE_LOG = "CAPTURE_LOG", ww.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ww.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ww.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ww.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ww.AUTHENTICATE = "AUTHENTICATE", ww.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ww.GET_QUEST = "GET_QUEST", ww.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ww.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ww.GET_USER = "GET_USER", ww.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ww.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ww.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ww.QUEST_START_TIMER = "QUEST_START_TIMER", ww.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ww.SHARE_INTERACTION = "SHARE_INTERACTION", ww.SHARE_LINK = "SHARE_LINK"
    }(Us || (Us = {}));
    const as = bx({
        cmd: Ld(),
        data: Wx(),
        evt: vx(),
        nonce: Ld()
      }).passthrough(),
      As = (ss(Object.assign(Object.assign({}, Ws.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Ds.shape.relationships.element),
      hs = bx({
        id: Ld(),
        username: Ld(),
        discriminator: Ld(),
        global_name: Ld().optional().nullable(),
        avatar: Ld().optional().nullable(),
        avatar_decoration_data: bx({
          asset: Ld(),
          sku_id: Ld().optional()
        }).nullable(),
        bot: xx(),
        flags: gd().optional().nullable(),
        premium_type: gd().optional().nullable()
      }),
      qs = bx({
        user: hs,
        nick: Ld().optional().nullable(),
        roles: Hx(Ld()),
        joined_at: Ld(),
        deaf: xx(),
        mute: xx()
      }),
      us = bx({
        user_id: Ld(),
        nick: Ld().optional().nullable(),
        guild_id: Ld(),
        avatar: Ld().optional().nullable(),
        avatar_decoration_data: bx({
          asset: Ld(),
          sku_id: Ld().optional().nullable()
        }).optional().nullable(),
        color_string: Ld().optional().nullable()
      }),
      rs = bx({
        id: Ld(),
        name: Ld().optional().nullable(),
        roles: Hx(Ld()).optional().nullable(),
        user: hs.optional().nullable(),
        require_colons: xx().optional().nullable(),
        managed: xx().optional().nullable(),
        animated: xx().optional().nullable(),
        available: xx().optional().nullable()
      }),
      ls = bx({
        mute: xx(),
        deaf: xx(),
        self_mute: xx(),
        self_deaf: xx(),
        suppress: xx()
      }),
      ks = bx({
        mute: xx(),
        nick: Ld(),
        user: hs,
        voice_state: ls,
        volume: gd()
      }),
      Qs = ss({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Rs = bx({
        name: Ld(),
        type: gd(),
        url: Ld().optional().nullable(),
        created_at: gd().optional().nullable(),
        timestamps: bx({
          start: gd(),
          end: gd()
        }).partial().optional().nullable(),
        application_id: Ld().optional().nullable(),
        details: Ld().optional().nullable(),
        details_url: Ld().url().optional().nullable(),
        state: Ld().optional().nullable(),
        state_url: Ld().url().optional().nullable(),
        emoji: rs.optional().nullable(),
        party: bx({
          id: Ld().optional().nullable(),
          size: Hx(gd()).optional().nullable()
        }).optional().nullable(),
        assets: bx({
          large_image: Ld().nullable(),
          large_text: Ld().nullable(),
          large_url: Ld().url().optional().nullable(),
          small_image: Ld().nullable(),
          small_text: Ld().nullable(),
          small_url: Ld().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: bx({
          join: Ld(),
          match: Ld()
        }).partial().optional().nullable(),
        instance: xx().optional().nullable(),
        flags: gd().optional().nullable()
      }),
      zs = bx({
        id: Ld(),
        type: ss({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Ld(),
        deny: Ld()
      }),
      es = {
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
      Gs = bx({
        id: Ld(),
        type: ss(es),
        guild_id: Ld().optional().nullable(),
        position: gd().optional().nullable(),
        permission_overwrites: Hx(zs).optional().nullable(),
        name: Ld().optional().nullable(),
        topic: Ld().optional().nullable(),
        nsfw: xx().optional().nullable(),
        last_message_id: Ld().optional().nullable(),
        bitrate: gd().optional().nullable(),
        user_limit: gd().optional().nullable(),
        rate_limit_per_user: gd().optional().nullable(),
        recipients: Hx(hs).optional().nullable(),
        icon: Ld().optional().nullable(),
        owner_id: Ld().optional().nullable(),
        application_id: Ld().optional().nullable(),
        parent_id: Ld().optional().nullable(),
        last_pin_timestamp: Ld().optional().nullable()
      }),
      Fs = bx({
        user: hs,
        guild_id: Ld(),
        status: Qs,
        activities: Hx(Rs),
        client_status: bx({
          desktop: Qs,
          mobile: Qs,
          web: Qs
        }).partial()
      }),
      Zs = bx({
        id: Ld(),
        name: Ld(),
        color: gd(),
        hoist: xx(),
        position: gd(),
        permissions: Ld(),
        managed: xx(),
        mentionable: xx()
      }),
      Xs = (bx({
        id: Ld(),
        name: Ld(),
        owner_id: Ld(),
        icon: Ld().nullable(),
        icon_hash: Ld().optional().nullable(),
        splash: Ld().nullable(),
        discovery_splash: Ld().nullable(),
        owner: xx().optional().nullable(),
        permissions: Ld().optional().nullable(),
        region: Ld(),
        afk_channel_id: Ld().nullable(),
        afk_timeout: gd(),
        widget_enabled: xx().optional().nullable(),
        widget_channel_id: Ld().optional().nullable(),
        verification_level: gd(),
        default_message_notifications: gd(),
        explicit_content_filter: gd(),
        roles: Hx(Zs),
        emojis: Hx(rs),
        features: Hx(Ld()),
        mfa_level: gd(),
        application_id: Ld().nullable(),
        system_channel_id: Ld().nullable(),
        system_channel_flags: gd(),
        rules_channel_id: Ld().nullable(),
        joined_at: Ld().optional().nullable(),
        large: xx().optional().nullable(),
        unavailable: xx().optional().nullable(),
        member_count: gd().optional().nullable(),
        voice_states: Hx(ls).optional().nullable(),
        members: Hx(qs).optional().nullable(),
        channels: Hx(Gs).optional().nullable(),
        presences: Hx(Fs).optional().nullable(),
        max_presences: gd().optional().nullable(),
        max_members: gd().optional().nullable(),
        vanity_url_code: Ld().nullable(),
        description: Ld().nullable(),
        banner: Ld().nullable(),
        premium_tier: gd(),
        premium_subscription_count: gd().optional().nullable(),
        preferred_locale: Ld(),
        public_updates_channel_id: Ld().nullable(),
        max_video_channel_users: gd().optional().nullable(),
        approximate_member_count: gd().optional().nullable(),
        approximate_presence_count: gd().optional().nullable()
      }), bx({
        id: Ld(),
        guild_id: Ld(),
        type: gd(),
        name: Ld()
      })),
      Bs = bx({
        id: Ld(),
        filename: Ld(),
        size: gd(),
        url: Ld(),
        proxy_url: Ld(),
        height: gd().optional().nullable(),
        width: gd().optional().nullable()
      }),
      Ls = bx({
        text: Ld(),
        icon_url: Ld().optional().nullable(),
        proxy_icon_url: Ld().optional().nullable()
      }),
      gs = bx({
        url: Ld().optional().nullable(),
        proxy_url: Ld().optional().nullable(),
        height: gd().optional().nullable(),
        width: gd().optional().nullable()
      }),
      wK = gs.omit({
        proxy_url: !0
      }),
      dK = bx({
        name: Ld().optional().nullable(),
        url: Ld().optional().nullable()
      }),
      xK = bx({
        name: Ld().optional().nullable(),
        url: Ld().optional().nullable(),
        icon_url: Ld().optional().nullable(),
        proxy_icon_url: Ld().optional().nullable()
      }),
      sK = bx({
        name: Ld(),
        value: Ld(),
        inline: xx()
      }),
      KK = bx({
        title: Ld().optional().nullable(),
        type: Ld().optional().nullable(),
        description: Ld().optional().nullable(),
        url: Ld().optional().nullable(),
        timestamp: Ld().optional().nullable(),
        color: gd().optional().nullable(),
        footer: Ls.optional().nullable(),
        image: gs.optional().nullable(),
        thumbnail: gs.optional().nullable(),
        video: wK.optional().nullable(),
        provider: dK.optional().nullable(),
        author: xK.optional().nullable(),
        fields: Hx(sK).optional().nullable()
      }),
      oK = bx({
        count: gd(),
        me: xx(),
        emoji: rs
      }),
      vK = bx({
        type: gd(),
        party_id: Ld().optional().nullable()
      }),
      OK = bx({
        id: Ld(),
        cover_image: Ld().optional().nullable(),
        description: Ld(),
        icon: Ld().optional().nullable(),
        name: Ld()
      }),
      WK = bx({
        message_id: Ld().optional().nullable(),
        channel_id: Ld().optional().nullable(),
        guild_id: Ld().optional().nullable()
      }),
      SK = bx({
        id: Ld(),
        channel_id: Ld(),
        guild_id: Ld().optional().nullable(),
        author: hs.optional().nullable(),
        member: qs.optional().nullable(),
        content: Ld(),
        timestamp: Ld(),
        edited_timestamp: Ld().optional().nullable(),
        tts: xx(),
        mention_everyone: xx(),
        mentions: Hx(hs),
        mention_roles: Hx(Ld()),
        mention_channels: Hx(Xs),
        attachments: Hx(Bs),
        embeds: Hx(KK),
        reactions: Hx(oK).optional().nullable(),
        nonce: Dx([Ld(), gd()]).optional().nullable(),
        pinned: xx(),
        webhook_id: Ld().optional().nullable(),
        type: gd(),
        activity: vK.optional().nullable(),
        application: OK.optional().nullable(),
        message_reference: WK.optional().nullable(),
        flags: gd().optional().nullable(),
        stickers: Hx(Wx()).optional().nullable(),
        referenced_message: Wx().optional().nullable()
      }),
      CK = bx({
        id: Ld(),
        name: Ld()
      }),
      HK = bx({
        type: ss({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: gd(),
        name: Ld()
      }),
      bK = bx({
        type: ss({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: xx(),
        threshold: gd(),
        shortcut: Hx(HK),
        delay: gd()
      }),
      mK = bx({
        device_id: Ld(),
        volume: gd(),
        available_devices: Hx(CK)
      }),
      DK = (bx({
        type: ss({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Ld(),
        vendor: bx({
          name: Ld(),
          url: Ld()
        }),
        model: bx({
          name: Ld(),
          url: Ld()
        }),
        related: Hx(Ld()),
        echo_cancellation: xx().optional().nullable(),
        noise_suppression: xx().optional().nullable(),
        automatic_gain_control: xx().optional().nullable(),
        hardware_mute: xx().optional().nullable()
      }), bx({
        id: Ld(),
        name: Ld(),
        type: ss({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: bx({
          amount: gd(),
          currency: Ld()
        }),
        application_id: Ld(),
        flags: gd(),
        release_date: Ld().nullable()
      })),
      YK = bx({
        id: Ld(),
        sku_id: Ld(),
        application_id: Ld(),
        user_id: Ld(),
        gift_code_flags: gd(),
        type: ss({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Ld().optional().nullable(),
        branches: Hx(Ld()).optional().nullable(),
        starts_at: Ld().optional().nullable(),
        ends_at: Ld().optional().nullable(),
        parent_id: Ld().optional().nullable(),
        consumed: xx().optional().nullable(),
        deleted: xx().optional().nullable(),
        gift_code_batch_id: Ld().optional().nullable()
      }),
      tK = (ss({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), ss({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      cK = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      MK = (ss(cK), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      nK = (ss(MK), "ERROR");
    var VK;
    ! function(ww) {
      ww.READY = "READY", ww.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ww.SPEAKING_START = "SPEAKING_START", ww.SPEAKING_STOP = "SPEAKING_STOP", ww.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ww.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ww.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ww.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ww.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ww.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ww.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ww.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ww.ACTIVITY_JOIN = "ACTIVITY_JOIN", ww.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(VK || (VK = {}));
    const IK = as.extend({
        evt: Ex(VK),
        nonce: Ld().nullable(),
        cmd: Px(Ts),
        data: bx({}).passthrough()
      }),
      NK = as.extend({
        evt: Px(nK),
        data: bx({
          code: gd(),
          message: Ld().optional()
        }).passthrough(),
        cmd: Ex(Us),
        nonce: Ld().nullable()
      }),
      PK = IK.extend({
        evt: Ld()
      }),
      yK = Dx([IK, PK, NK]);
    const EK = {
      [VK.READY]: {
        payload: IK.extend({
          evt: Px(VK.READY),
          data: bx({
            v: gd(),
            config: bx({
              cdn_host: Ld().optional(),
              api_endpoint: Ld(),
              environment: Ld()
            }),
            user: bx({
              id: Ld(),
              username: Ld(),
              discriminator: Ld(),
              avatar: Ld().optional()
            }).optional()
          })
        })
      },
      [VK.VOICE_STATE_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.VOICE_STATE_UPDATE),
          data: ks
        }),
        subscribeArgs: bx({
          channel_id: Ld()
        })
      },
      [VK.SPEAKING_START]: {
        payload: IK.extend({
          evt: Px(VK.SPEAKING_START),
          data: bx({
            lobby_id: Ld().optional(),
            channel_id: Ld().optional(),
            user_id: Ld()
          })
        }),
        subscribeArgs: bx({
          lobby_id: Ld().nullable().optional(),
          channel_id: Ld().nullable().optional()
        })
      },
      [VK.SPEAKING_STOP]: {
        payload: IK.extend({
          evt: Px(VK.SPEAKING_STOP),
          data: bx({
            lobby_id: Ld().optional(),
            channel_id: Ld().optional(),
            user_id: Ld()
          })
        }),
        subscribeArgs: bx({
          lobby_id: Ld().nullable().optional(),
          channel_id: Ld().nullable().optional()
        })
      },
      [VK.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: bx({
            layout_mode: ss(MK)
          })
        })
      },
      [VK.ORIENTATION_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.ORIENTATION_UPDATE),
          data: bx({
            screen_orientation: ss(cK),
            orientation: Ex(ws)
          })
        })
      },
      [VK.CURRENT_USER_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.CURRENT_USER_UPDATE),
          data: hs
        })
      },
      [VK.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.CURRENT_GUILD_MEMBER_UPDATE),
          data: us
        }),
        subscribeArgs: bx({
          guild_id: Ld()
        })
      },
      [VK.ENTITLEMENT_CREATE]: {
        payload: IK.extend({
          evt: Px(VK.ENTITLEMENT_CREATE),
          data: bx({
            entitlement: YK
          })
        })
      },
      [VK.THERMAL_STATE_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.THERMAL_STATE_UPDATE),
          data: bx({
            thermal_state: tK
          })
        })
      },
      [VK.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: bx({
            participants: Ss.shape.participants
          })
        })
      },
      [VK.RELATIONSHIP_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.RELATIONSHIP_UPDATE),
          data: As
        })
      },
      [VK.ACTIVITY_JOIN]: {
        payload: IK.extend({
          evt: Px(VK.ACTIVITY_JOIN),
          data: bx({
            applicationId: Ld(),
            secret: Ld()
          })
        })
      },
      [VK.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: IK.extend({
          evt: Px(VK.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: bx({
            quest_id: Ld(),
            is_enrolled: xx(),
            enrolled_at: Ld().date()
          })
        })
      }
    };
    const fK = bx({}).nullable(),
      JK = bx({
        code: Ld()
      }),
      pK = bx({
        guilds: Hx(bx({
          id: Ld(),
          name: Ld()
        }))
      }),
      TK = bx({
        id: Ld(),
        name: Ld(),
        icon_url: Ld().optional(),
        members: Hx(qs)
      }),
      UK = bx({
        id: Ld(),
        type: ss(es),
        guild_id: Ld().optional().nullable(),
        name: Ld().optional().nullable(),
        topic: Ld().optional().nullable(),
        bitrate: gd().optional().nullable(),
        user_limit: gd().optional().nullable(),
        position: gd().optional().nullable(),
        voice_states: Hx(ks),
        messages: Hx(SK)
      }),
      iK = bx({
        channels: Hx(Gs)
      }),
      aK = (UK.nullable(), UK.nullable()),
      AK = UK.nullable(),
      jK = (bx({
        input: mK,
        output: mK,
        mode: bK,
        automatic_gain_control: xx(),
        echo_cancellation: xx(),
        noise_suppression: xx(),
        qos: xx(),
        silence_warning: xx(),
        deaf: xx(),
        mute: xx()
      }), bx({
        evt: Ld()
      })),
      hK = bx({
        shortcut: HK
      }),
      qK = Rs,
      uK = bx({
        skus: Hx(DK)
      }),
      rK = bx({
        entitlements: Hx(YK)
      }),
      lK = Hx(YK).nullable(),
      kK = bx({
        use_interactive_pip: xx()
      }),
      QK = bx({
        locale: Ld()
      }),
      RK = bx({
        enabled: xx()
      }),
      zK = bx({
        permissions: dx().or(Ld())
      }),
      eK = Ks(bx({
        opened: xx().or(vx())
      }).default({
        opened: null
      })),
      GK = bx({
        iosKeyboardResizesView: px(xx())
      }),
      FK = as.extend({
        cmd: Ex(Us),
        evt: vx()
      });

    function ZK(ww) {
      let {
        cmd: dw,
        data: xw
      } = ww;
      switch (dw) {
        case Us.AUTHORIZE:
          return JK.parse(xw);
        case Us.CAPTURE_SHORTCUT:
          return hK.parse(xw);
        case Us.ENCOURAGE_HW_ACCELERATION:
          return RK.parse(xw);
        case Us.GET_CHANNEL:
          return UK.parse(xw);
        case Us.GET_CHANNELS:
          return iK.parse(xw);
        case Us.GET_CHANNEL_PERMISSIONS:
          return zK.parse(xw);
        case Us.GET_GUILD:
          return TK.parse(xw);
        case Us.GET_GUILDS:
          return pK.parse(xw);
        case Us.GET_PLATFORM_BEHAVIORS:
          return GK.parse(xw);
        case Us.GET_CHANNEL:
          return UK.parse(xw);
        case Us.SELECT_TEXT_CHANNEL:
          return AK.parse(xw);
        case Us.SELECT_VOICE_CHANNEL:
          return aK.parse(xw);
        case Us.SET_ACTIVITY:
          return qK.parse(xw);
        case Us.GET_SKUS_EMBEDDED:
          return uK.parse(xw);
        case Us.GET_ENTITLEMENTS_EMBEDDED:
          return rK.parse(xw);
        case Us.SET_CONFIG:
          return kK.parse(xw);
        case Us.START_PURCHASE:
          return lK.parse(xw);
        case Us.SUBSCRIBE:
        case Us.UNSUBSCRIBE:
          return jK.parse(xw);
        case Us.USER_SETTINGS_GET_LOCALE:
          return QK.parse(xw);
        case Us.OPEN_EXTERNAL_LINK:
          return eK.parse(xw);
        case Us.SET_ORIENTATION_LOCK_STATE:
        case Us.SET_CERTIFIED_DEVICES:
        case Us.SEND_ANALYTICS_EVENT:
        case Us.OPEN_INVITE_DIALOG:
        case Us.CAPTURE_LOG:
        case Us.GET_SKUS:
        case Us.GET_ENTITLEMENTS:
          return fK.parse(xw);
        case Us.AUTHENTICATE:
        case Us.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Us.GET_QUEST:
        case Us.GET_QUEST_ENROLLMENT_STATUS:
        case Us.GET_RELATIONSHIPS:
        case Us.GET_USER:
        case Us.INITIATE_IMAGE_UPLOAD:
        case Us.INVITE_USER_EMBEDDED:
        case Us.OPEN_SHARE_MOMENT_DIALOG:
        case Us.QUEST_START_TIMER:
        case Us.REQUEST_PROXY_TICKET_REFRESH:
        case Us.SHARE_INTERACTION:
        case Us.SHARE_LINK:
          const {
            response: ww
          } = ps[dw];
          return ww.parse(xw);
        default:
          ! function(ww, dw) {
            throw dw
          }(0, new Error(`Unrecognized command ${dw}`))
      }
    }
    bx({
      frame_id: Ld(),
      platform: Ex(ds).optional().nullable()
    }), bx({
      v: Px(1),
      encoding: Px("json").optional(),
      client_id: Ld(),
      frame_id: Ld()
    });
    const XK = bx({
        code: gd(),
        message: Ld().optional()
      }),
      BK = bx({
        evt: Ld().nullable(),
        nonce: Ld().nullable(),
        data: Wx().nullable(),
        cmd: Ld()
      }).passthrough();

    function LK(ww) {
      const dw = BK.parse(ww);
      return null != dw.evt ? dw.evt === nK ? NK.parse(dw) : function(ww) {
        const dw = ww.evt;
        if (!(dw in VK)) throw new Error(`Unrecognized event type ${ww.evt}`);
        return EK[dw].payload.parse(ww)
      }(yK.parse(dw)) : function(ww) {
        return Object.assign(Object.assign({}, ww), {
          data: ZK(ww)
        })
      }(FK.passthrough().parse(dw))
    }

    function gK(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Kw = as.extend({
        cmd: Px(dw),
        data: xw
      });
      return async xw => {
        const ow = await ww({
          cmd: dw,
          args: xw,
          transfer: sw(xw)
        });
        return Kw.parse(ow).data
      }
    }

    function wo(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const xw = ps[ww].response,
        sw = as.extend({
          cmd: Px(ww),
          data: xw
        });
      return xw => async Kw => {
        const ow = await xw({
          cmd: ww,
          args: Kw,
          transfer: dw(Kw)
        });
        return sw.parse(ow).data
      }
    }
    const xo = ww => gK(ww, Us.AUTHORIZE, JK),
      so = ww => gK(ww, Us.CAPTURE_LOG, fK),
      Ko = ww => gK(ww, Us.ENCOURAGE_HW_ACCELERATION, RK),
      oo = ww => gK(ww, Us.GET_CHANNEL, UK),
      vo = ww => gK(ww, Us.GET_ENTITLEMENTS_EMBEDDED, rK),
      Oo = ww => gK(ww, Us.GET_SKUS_EMBEDDED, uK),
      Wo = ww => gK(ww, Us.GET_CHANNEL_PERMISSIONS, zK),
      So = ww => gK(ww, Us.GET_PLATFORM_BEHAVIORS, GK),
      Co = ww => gK(ww, Us.OPEN_EXTERNAL_LINK, eK),
      Ho = ww => gK(ww, Us.OPEN_INVITE_DIALOG, fK);
    Rs.QD({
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
      type: Rs.shape.type.optional(),
      instance: Rs.shape.instance.optional()
    }).nullable();
    const bo = ww => gK(ww, Us.SET_ACTIVITY, qK),
      mo = ww => gK(ww, Us.SET_CONFIG, kK);
    const Do = ww => ({
        lock_state: ww.lock_state,
        picture_in_picture_lock_state: ww.picture_in_picture_lock_state
      }),
      Yo = ww => function(ww) {
        let {
          sendCommand: dw,
          cmd: xw,
          response: sw,
          fallbackTransform: Kw,
          transferTransform: ow = () => {}
        } = ww;
        const vw = as.extend({
          cmd: Px(xw),
          data: sw
        });
        return async ww => {
          try {
            const sw = await dw({
              cmd: xw,
              args: ww,
              transfer: ow(ww)
            });
            return vw.parse(sw).data
          } catch (sw) {
            if (sw.code === gx.INVALID_PAYLOAD) {
              const sw = Kw(ww),
                Ow = await dw({
                  cmd: xw,
                  args: sw,
                  transfer: ow(sw)
                });
              return vw.parse(Ow).data
            }
            throw sw
          }
        }
      }({
        sendCommand: ww,
        cmd: Us.SET_ORIENTATION_LOCK_STATE,
        response: fK,
        fallbackTransform: Do
      }),
      to = ww => gK(ww, Us.START_PURCHASE, lK),
      co = ww => gK(ww, Us.USER_SETTINGS_GET_LOCALE, QK),
      Mo = wo(ys.AUTHENTICATE),
      no = wo(ys.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Vo = wo(ys.GET_QUEST),
      Io = wo(ys.GET_QUEST_ENROLLMENT_STATUS),
      No = wo(ys.GET_RELATIONSHIPS),
      Po = wo(ys.GET_USER),
      yo = wo(ys.INITIATE_IMAGE_UPLOAD),
      Eo = wo(ys.INVITE_USER_EMBEDDED),
      fo = wo(ys.OPEN_SHARE_MOMENT_DIALOG),
      Jo = wo(ys.QUEST_START_TIMER),
      po = wo(ys.REQUEST_PROXY_TICKET_REFRESH),
      To = wo(ys.SHARE_INTERACTION),
      Uo = wo(ys.SHARE_LINK);
    class io extends Error {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(dw), this.code = ww, this.message = dw, this.name = "Discord SDK Error"
      }
    }
    const ao = ["log", "warn", "debug", "info", "error"];
    var Ao = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let jo;
    const ho = new Uint8Array(16);
    const qo = [];
    for (let fv = 0; fv < 256; ++fv) qo.push((fv + 256).toString(16).slice(1));

    function uo(ww, dw, xw) {
      if (Ao.randomUUID && !dw && !ww) return Ao.randomUUID();
      const sw = (ww = ww || {}).random ?? ww.rng?.() ?? function() {
        if (!jo) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          jo = crypto.getRandomValues.bind(crypto)
        }
        return jo(ho)
      }();
      if (sw.length < 16) throw new Error("Random bytes length must be >= 16");
      return sw[6] = 15 & sw[6] | 64, sw[8] = 63 & sw[8] | 128,
        function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (qo[ww[dw + 0]] + qo[ww[dw + 1]] + qo[ww[dw + 2]] + qo[ww[dw + 3]] + "-" + qo[ww[dw + 4]] + qo[ww[dw + 5]] + "-" + qo[ww[dw + 6]] + qo[ww[dw + 7]] + "-" + qo[ww[dw + 8]] + qo[ww[dw + 9]] + "-" + qo[ww[dw + 10]] + qo[ww[dw + 11]] + qo[ww[dw + 12]] + qo[ww[dw + 13]] + qo[ww[dw + 14]] + qo[ww[dw + 15]]).toLowerCase()
        }(sw)
    }
    var ro;
    ! function(ww) {
      ww[ww.HANDSHAKE = 0] = "HANDSHAKE", ww[ww.FRAME = 1] = "FRAME", ww[ww.CLOSE = 2] = "CLOSE", ww[ww.HELLO = 3] = "HELLO"
    }(ro || (ro = {}));
    const ko = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Qo {
      getTransfer(ww) {
        var dw;
        switch (ww.cmd) {
          case Us.SUBSCRIBE:
          case Us.UNSUBSCRIBE:
            return;
          default:
            return null !== (dw = ww.transfer) && void 0 !== dw ? dw : void 0
        }
      }
      constructor(ww, dw) {
        var xw;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Hw, this.pendingCommands = new Map, this.sendCommand = ww => {
            var dw;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const xw = uo();
            null === (dw = this.source) || void 0 === dw || dw.postMessage([ro.FRAME, Object.assign(Object.assign({}, ww), {
              nonce: xw
            })], this.sourceOrigin, this.getTransfer(ww));
            return new Promise(((ww, dw) => {
              this.pendingCommands.set(xw, {
                resolve: ww,
                reject: dw
              })
            }))
          }, this.commands = (xw = this.sendCommand, {
            authorize: xo(xw),
            captureLog: so(xw),
            encourageHardwareAcceleration: Ko(xw),
            getChannel: oo(xw),
            getChannelPermissions: Wo(xw),
            getEntitlements: vo(xw),
            getPlatformBehaviors: So(xw),
            getSkus: Oo(xw),
            openExternalLink: Co(xw),
            openInviteDialog: Ho(xw),
            setActivity: bo(xw),
            setConfig: mo(xw),
            setOrientationLockState: Yo(xw),
            startPurchase: to(xw),
            userSettingsGetLocale: co(xw),
            getInstanceConnectedParticipants: no(xw),
            authenticate: Mo(xw),
            getActivityInstanceConnectedParticipants: no(xw),
            getQuest: Vo(xw),
            getQuestEnrollmentStatus: Io(xw),
            getRelationships: No(xw),
            getUser: Po(xw),
            initiateImageUpload: yo(xw),
            inviteUserEmbedded: Eo(xw),
            openShareMomentDialog: fo(xw),
            questStartTimer: Jo(xw),
            requestProxyTicketRefresh: po(xw),
            shareInteraction: To(xw),
            shareLink: Uo(xw)
          }), this.handleMessage = ww => {
            if (!ko.has(ww.origin)) return;
            const dw = ww.data;
            if (!Array.isArray(dw)) return;
            const [xw, sw] = dw;
            switch (xw) {
              case ro.HELLO:
                return;
              case ro.CLOSE:
                return this.handleClose(sw);
              case ro.HANDSHAKE:
                return this.handleHandshake();
              case ro.FRAME:
                return this.handleFrame(sw);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ww, this.configuration = null !== dw && void 0 !== dw ? dw : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = ds.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const sw = new URLSearchParams(this._getSearch()),
          Kw = sw.get("frame_id");
        if (!Kw) throw new Error("frame_id query param is not defined");
        this.frameId = Kw;
        const ow = sw.get("instance_id");
        if (!ow) throw new Error("instance_id query param is not defined");
        this.instanceId = ow;
        const vw = sw.get("platform");
        if (!vw) throw new Error("platform query param is not defined");
        if (vw !== ds.DESKTOP && vw !== ds.MOBILE) throw new Error(`Invalid query param "platform" of "${vw}". Valid values are "${ds.DESKTOP}" or "${ds.MOBILE}"`);
        this.platform = vw, this.customId = sw.get("custom_id"), this.referrerId = sw.get("referrer_id"), this.guildId = sw.get("guild_id"), this.channelId = sw.get("channel_id"), this.locationId = sw.get("location_id"), this.mobileAppVersion = sw.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ww;
          return [null !== (ww = window.parent.opener) && void 0 !== ww ? ww : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ww, dw) {
        var xw;
        window.removeEventListener("message", this.handleMessage);
        const sw = uo();
        null === (xw = this.source) || void 0 === xw || xw.postMessage([ro.CLOSE, {
          code: ww,
          message: dw,
          nonce: sw
        }], this.sourceOrigin)
      }
      async subscribe(ww, dw) {
        for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw];
        const [ow] = sw, vw = this.eventBus.listenerCount(ww), Ow = this.eventBus.on(ww, dw);
        return Object.values(VK).includes(ww) && ww !== VK.READY && 0 === vw && await this.sendCommand({
          cmd: Us.SUBSCRIBE,
          args: ow,
          evt: ww
        }), Ow
      }
      async unsubscribe(ww, dw) {
        for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw];
        const [ow] = sw;
        return ww !== VK.READY && 1 === this.eventBus.listenerCount(ww) && await this.sendCommand({
          cmd: Us.UNSUBSCRIBE,
          evt: ww,
          args: ow
        }), this.eventBus.off(ww, dw)
      }
      async ready() {
        this.isReady || await new Promise((ww => {
          this.eventBus.once(VK.READY, ww)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ww) {
          return -1
        }
        return -1
      }
      handshake() {
        var ww;
        const dw = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          xw = this.parseMajorMobileVersion();
        (this.platform === ds.DESKTOP || xw >= 250) && (dw.sdk_version = this.sdkVersion), null === (ww = this.source) || void 0 === ww || ww.postMessage([ro.HANDSHAKE, dw], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(VK.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ww = (ww, dw) => {
          this.commands.captureLog({
            level: ww,
            message: dw
          })
        };
        ao.forEach((dw => {
          ! function(ww, dw, xw) {
            const sw = ww[dw],
              Kw = ww;
            sw && (ww[dw] = function() {
              const ww = [].slice.call(arguments),
                ow = "" + ww.join(" ");
              xw(dw, ow), sw.apply(Kw, ww)
            })
          }(console, dw, ww)
        }))
      }
      handleClose(ww) {
        XK.parse(ww)
      }
      handleHandshake() {}
      handleFrame(ww) {
        var dw, xw;
        let sw;
        try {
          sw = LK(ww)
        } catch (Kw) {
          return console.error("Failed to parse", ww), void console.error(Kw)
        }
        if ("DISPATCH" === sw.cmd) this.eventBus.emit(sw.evt, sw.data);
        else {
          if (sw.evt === nK) {
            if (null != sw.nonce) return null === (dw = this.pendingCommands.get(sw.nonce)) || void 0 === dw || dw.reject(sw.data), void this.pendingCommands.delete(sw.nonce);
            this.eventBus.emit("error", new io(sw.data.code, sw.data.message))
          }
          if (null == sw.nonce) return void console.error("Missing nonce", ww);
          null === (xw = this.pendingCommands.get(sw.nonce)) || void 0 === xw || xw.resolve(sw), this.pendingCommands.delete(sw.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Ro, zo = 1e9,
      eo = !0,
      Go = "[DecimalError] ",
      Fo = Go + "Invalid argument: ",
      Zo = Go + "Exponent out of range: ",
      Xo = Math.floor,
      Bo = Math.pow,
      Lo = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      go = 1e7,
      wv = 9007199254740991,
      dv = Xo(1286742750677284.5),
      xv = {};

    function sv(ww, dw) {
      var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw = ww.constructor,
        Hw = Cw.precision;
      if (!ww.s || !dw.s) return dw.s || (dw = new Cw(ww)), eo ? mv(dw, Hw) : dw;
      if (Ww = ww.d, Sw = dw.d, vw = ww.e, Kw = dw.e, Ww = Ww.slice(), ow = vw - Kw) {
        for (ow < 0 ? (sw = Ww, ow = -ow, Ow = Sw.length) : (sw = Sw, Kw = vw, Ow = Ww.length), ow > (Ow = (vw = Math.ceil(Hw / 7)) > Ow ? vw + 1 : Ow + 1) && (ow = Ow, sw.length = 1), sw.reverse(); ow--;) sw.push(0);
        sw.reverse()
      }
      for ((Ow = Ww.length) - (ow = Sw.length) < 0 && (ow = Ow, sw = Sw, Sw = Ww, Ww = sw), xw = 0; ow;) xw = (Ww[--ow] = Ww[ow] + Sw[ow] + xw) / go | 0, Ww[ow] %= go;
      for (xw && (Ww.unshift(xw), ++Kw), Ow = Ww.length; 0 == Ww[--Ow];) Ww.pop();
      return dw.d = Ww, dw.e = Kw, eo ? mv(dw, Hw) : dw
    }

    function Kv(ww, dw, xw) {
      if (ww !== ~~ww || ww < dw || ww > xw) throw Error(Fo + ww)
    }

    function ov(ww) {
      var dw, xw, sw, Kw = ww.length - 1,
        ow = "",
        vw = ww[0];
      if (Kw > 0) {
        for (ow += vw, dw = 1; dw < Kw; dw++)(xw = 7 - (sw = ww[dw] + "").length) && (ow += Cv(xw)), ow += sw;
        (xw = 7 - (sw = (vw = ww[dw]) + "").length) && (ow += Cv(xw))
      } else if (0 === vw) return "0";
      for (; vw % 10 === 0;) vw /= 10;
      return ow + vw
    }
    xv.absoluteValue = xv.abs = function() {
      var ww = new this.constructor(this);
      return ww.s && (ww.s = 1), ww
    }, xv.comparedTo = xv.cmp = function(ww) {
      var dw, xw, sw, Kw, ow = this;
      if (ww = new ow.constructor(ww), ow.s !== ww.s) return ow.s || -ww.s;
      if (ow.e !== ww.e) return ow.e > ww.e ^ ow.s < 0 ? 1 : -1;
      for (dw = 0, xw = (sw = ow.d.length) < (Kw = ww.d.length) ? sw : Kw; dw < xw; ++dw)
        if (ow.d[dw] !== ww.d[dw]) return ow.d[dw] > ww.d[dw] ^ ow.s < 0 ? 1 : -1;
      return sw === Kw ? 0 : sw > Kw ^ ow.s < 0 ? 1 : -1
    }, xv.decimalPlaces = xv.dp = function() {
      var ww = this,
        dw = ww.d.length - 1,
        xw = 7 * (dw - ww.e);
      if (dw = ww.d[dw])
        for (; dw % 10 == 0; dw /= 10) xw--;
      return xw < 0 ? 0 : xw
    }, xv.dividedBy = xv.div = function(ww) {
      return vv(this, new this.constructor(ww))
    }, xv.dividedToIntegerBy = xv.idiv = function(ww) {
      var dw = this.constructor;
      return mv(vv(this, new dw(ww), 0, 1), dw.precision)
    }, xv.equals = xv.eq = function(ww) {
      return !this.cmp(ww)
    }, xv.exponent = function() {
      return Wv(this)
    }, xv.greaterThan = xv.gt = function(ww) {
      return this.cmp(ww) > 0
    }, xv.greaterThanOrEqualTo = xv.gte = function(ww) {
      return this.cmp(ww) >= 0
    }, xv.isInteger = xv.isint = function() {
      return this.e > this.d.length - 2
    }, xv.isNegative = xv.isneg = function() {
      return this.s < 0
    }, xv.isPositive = xv.ispos = function() {
      return this.s > 0
    }, xv.isZero = function() {
      return 0 === this.s
    }, xv.lessThan = xv.lt = function(ww) {
      return this.cmp(ww) < 0
    }, xv.lessThanOrEqualTo = xv.lte = function(ww) {
      return this.cmp(ww) < 1
    }, xv.logarithm = xv.log = function(ww) {
      var dw, xw = this,
        sw = xw.constructor,
        Kw = sw.precision,
        ow = Kw + 5;
      if (void 0 === ww) ww = new sw(10);
      else if ((ww = new sw(ww)).s < 1 || ww.eq(Ro)) throw Error(Go + "NaN");
      if (xw.s < 1) throw Error(Go + (xw.s ? "NaN" : "-Infinity"));
      return xw.eq(Ro) ? new sw(0) : (eo = !1, dw = vv(Hv(xw, ow), Hv(ww, ow), ow), eo = !0, mv(dw, Kw))
    }, xv.minus = xv.sub = function(ww) {
      var dw = this;
      return ww = new dw.constructor(ww), dw.s == ww.s ? Dv(dw, ww) : sv(dw, (ww.s = -ww.s, ww))
    }, xv.modulo = xv.mod = function(ww) {
      var dw, xw = this,
        sw = xw.constructor,
        Kw = sw.precision;
      if (!(ww = new sw(ww)).s) throw Error(Go + "NaN");
      return xw.s ? (eo = !1, dw = vv(xw, ww, 0, 1).times(ww), eo = !0, xw.minus(dw)) : mv(new sw(xw), Kw)
    }, xv.naturalExponential = xv.exp = function() {
      return Ov(this)
    }, xv.naturalLogarithm = xv.ln = function() {
      return Hv(this)
    }, xv.negated = xv.neg = function() {
      var ww = new this.constructor(this);
      return ww.s = -ww.s || 0, ww
    }, xv.plus = xv.add = function(ww) {
      var dw = this;
      return ww = new dw.constructor(ww), dw.s == ww.s ? sv(dw, ww) : Dv(dw, (ww.s = -ww.s, ww))
    }, xv.precision = xv.sd = function(ww) {
      var dw, xw, sw, Kw = this;
      if (void 0 !== ww && ww !== !!ww && 1 !== ww && 0 !== ww) throw Error(Fo + ww);
      if (dw = Wv(Kw) + 1, xw = 7 * (sw = Kw.d.length - 1) + 1, sw = Kw.d[sw]) {
        for (; sw % 10 == 0; sw /= 10) xw--;
        for (sw = Kw.d[0]; sw >= 10; sw /= 10) xw++
      }
      return ww && dw > xw ? dw : xw
    }, xv.squareRoot = xv.sqrt = function() {
      var ww, dw, xw, sw, Kw, ow, vw, Ow = this,
        Ww = Ow.constructor;
      if (Ow.s < 1) {
        if (!Ow.s) return new Ww(0);
        throw Error(Go + "NaN")
      }
      for (ww = Wv(Ow), eo = !1, 0 == (Kw = Math.sqrt(+Ow)) || Kw == 1 / 0 ? (((dw = ov(Ow.d)).length + ww) % 2 == 0 && (dw += "0"), Kw = Math.sqrt(dw), ww = Xo((ww + 1) / 2) - (ww < 0 || ww % 2), sw = new Ww(dw = Kw == 1 / 0 ? "5e" + ww : (dw = Kw.toExponential()).slice(0, dw.indexOf("e") + 1) + ww)) : sw = new Ww(Kw.toString()), Kw = vw = (xw = Ww.precision) + 3;;)
        if (sw = (ow = sw).plus(vv(Ow, ow, vw + 2)).times(.5), ov(ow.d).slice(0, vw) === (dw = ov(sw.d)).slice(0, vw)) {
          if (dw = dw.slice(vw - 3, vw + 1), Kw == vw && "4999" == dw) {
            if (mv(ow, xw + 1, 0), ow.times(ow).eq(Ow)) {
              sw = ow;
              break
            }
          } else if ("9999" != dw) break;
          vw += 4
        } return eo = !0, mv(sw, xw)
    }, xv.times = xv.mul = function(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw = this,
        Hw = Cw.constructor,
        bw = Cw.d,
        mw = (ww = new Hw(ww)).d;
      if (!Cw.s || !ww.s) return new Hw(0);
      for (ww.s *= Cw.s, xw = Cw.e + ww.e, (Ww = bw.length) < (Sw = mw.length) && (ow = bw, bw = mw, mw = ow, vw = Ww, Ww = Sw, Sw = vw), ow = [], sw = vw = Ww + Sw; sw--;) ow.push(0);
      for (sw = Sw; --sw >= 0;) {
        for (dw = 0, Kw = Ww + sw; Kw > sw;) Ow = ow[Kw] + mw[sw] * bw[Kw - sw - 1] + dw, ow[Kw--] = Ow % go | 0, dw = Ow / go | 0;
        ow[Kw] = (ow[Kw] + dw) % go | 0
      }
      for (; !ow[--vw];) ow.pop();
      return dw ? ++xw : ow.shift(), ww.d = ow, ww.e = xw, eo ? mv(ww, Hw.precision) : ww
    }, xv.toDecimalPlaces = xv.todp = function(ww, dw) {
      var xw = this,
        sw = xw.constructor;
      return xw = new sw(xw), void 0 === ww ? xw : (Kv(ww, 0, zo), void 0 === dw ? dw = sw.rounding : Kv(dw, 0, 8), mv(xw, ww + Wv(xw) + 1, dw))
    }, xv.toExponential = function(ww, dw) {
      var xw, sw = this,
        Kw = sw.constructor;
      return void 0 === ww ? xw = Yv(sw, !0) : (Kv(ww, 0, zo), void 0 === dw ? dw = Kw.rounding : Kv(dw, 0, 8), xw = Yv(sw = mv(new Kw(sw), ww + 1, dw), !0, ww + 1)), xw
    }, xv.toFixed = function(ww, dw) {
      var xw, sw, Kw = this,
        ow = Kw.constructor;
      return void 0 === ww ? Yv(Kw) : (Kv(ww, 0, zo), void 0 === dw ? dw = ow.rounding : Kv(dw, 0, 8), xw = Yv((sw = mv(new ow(Kw), ww + Wv(Kw) + 1, dw)).abs(), !1, ww + Wv(sw) + 1), Kw.isneg() && !Kw.isZero() ? "-" + xw : xw)
    }, xv.toInteger = xv.toint = function() {
      var ww = this,
        dw = ww.constructor;
      return mv(new dw(ww), Wv(ww) + 1, dw.rounding)
    }, xv.toNumber = function() {
      return +this
    }, xv.toPower = xv.pow = function(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow = this,
        Ww = Ow.constructor,
        Sw = +(ww = new Ww(ww));
      if (!ww.s) return new Ww(Ro);
      if (!(Ow = new Ww(Ow)).s) {
        if (ww.s < 1) throw Error(Go + "Infinity");
        return Ow
      }
      if (Ow.eq(Ro)) return Ow;
      if (sw = Ww.precision, ww.eq(Ro)) return mv(Ow, sw);
      if (vw = (dw = ww.e) >= (xw = ww.d.length - 1), ow = Ow.s, vw) {
        if ((xw = Sw < 0 ? -Sw : Sw) <= wv) {
          for (Kw = new Ww(Ro), dw = Math.ceil(sw / 7 + 4), eo = !1; xw % 2 && tv((Kw = Kw.times(Ow)).d, dw), 0 !== (xw = Xo(xw / 2));) tv((Ow = Ow.times(Ow)).d, dw);
          return eo = !0, ww.s < 0 ? new Ww(Ro).div(Kw) : mv(Kw, sw)
        }
      } else if (ow < 0) throw Error(Go + "NaN");
      return ow = ow < 0 && 1 & ww.d[Math.max(dw, xw)] ? -1 : 1, Ow.s = 1, eo = !1, Kw = ww.times(Hv(Ow, sw + 12)), eo = !0, (Kw = Ov(Kw)).s = ow, Kw
    }, xv.toPrecision = function(ww, dw) {
      var xw, sw, Kw = this,
        ow = Kw.constructor;
      return void 0 === ww ? sw = Yv(Kw, (xw = Wv(Kw)) <= ow.toExpNeg || xw >= ow.toExpPos) : (Kv(ww, 1, zo), void 0 === dw ? dw = ow.rounding : Kv(dw, 0, 8), sw = Yv(Kw = mv(new ow(Kw), ww, dw), ww <= (xw = Wv(Kw)) || xw <= ow.toExpNeg, ww)), sw
    }, xv.toSignificantDigits = xv.tosd = function(ww, dw) {
      var xw = this.constructor;
      return void 0 === ww ? (ww = xw.precision, dw = xw.rounding) : (Kv(ww, 1, zo), void 0 === dw ? dw = xw.rounding : Kv(dw, 0, 8)), mv(new xw(this), ww, dw)
    }, xv.toString = xv.valueOf = xv.val = xv.toJSON = xv[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ww = this,
        dw = Wv(ww),
        xw = ww.constructor;
      return Yv(ww, dw <= xw.toExpNeg || dw >= xw.toExpPos)
    };
    var vv = function() {
      function ww(ww, dw) {
        var xw, sw = 0,
          Kw = ww.length;
        for (ww = ww.slice(); Kw--;) xw = ww[Kw] * dw + sw, ww[Kw] = xw % go | 0, sw = xw / go | 0;
        return sw && ww.unshift(sw), ww
      }

      function dw(ww, dw, xw, sw) {
        var Kw, ow;
        if (xw != sw) ow = xw > sw ? 1 : -1;
        else
          for (Kw = ow = 0; Kw < xw; Kw++)
            if (ww[Kw] != dw[Kw]) {
              ow = ww[Kw] > dw[Kw] ? 1 : -1;
              break
            } return ow
      }

      function xw(ww, dw, xw) {
        for (var sw = 0; xw--;) ww[xw] -= sw, sw = ww[xw] < dw[xw] ? 1 : 0, ww[xw] = sw * go + ww[xw] - dw[xw];
        for (; !ww[0] && ww.length > 1;) ww.shift()
      }
      return function(sw, Kw, ow, vw) {
        var Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw, nw, Vw, Iw, Nw, Pw, yw, Ew, fw = sw.constructor,
          Jw = sw.s == Kw.s ? 1 : -1,
          pw = sw.d,
          Tw = Kw.d;
        if (!sw.s) return new fw(sw);
        if (!Kw.s) throw Error(Go + "Division by zero");
        for (Ww = sw.e - Kw.e, yw = Tw.length, Nw = pw.length, Dw = (mw = new fw(Jw)).d = [], Sw = 0; Tw[Sw] == (pw[Sw] || 0);) ++Sw;
        if (Tw[Sw] > (pw[Sw] || 0) && --Ww, (nw = null == ow ? ow = fw.precision : vw ? ow + (Wv(sw) - Wv(Kw)) + 1 : ow) < 0) return new fw(0);
        if (nw = nw / 7 + 2 | 0, Sw = 0, 1 == yw)
          for (Cw = 0, Tw = Tw[0], nw++;
            (Sw < Nw || Cw) && nw--; Sw++) Vw = Cw * go + (pw[Sw] || 0), Dw[Sw] = Vw / Tw | 0, Cw = Vw % Tw | 0;
        else {
          for ((Cw = go / (Tw[0] + 1) | 0) > 1 && (Tw = ww(Tw, Cw), pw = ww(pw, Cw), yw = Tw.length, Nw = pw.length), Iw = yw, tw = (Yw = pw.slice(0, yw)).length; tw < yw;) Yw[tw++] = 0;
          (Ew = Tw.slice()).unshift(0), Pw = Tw[0], Tw[1] >= go / 2 && ++Pw;
          do {
            Cw = 0, (Ow = dw(Tw, Yw, yw, tw)) < 0 ? (Mw = Yw[0], yw != tw && (Mw = Mw * go + (Yw[1] || 0)), (Cw = Mw / Pw | 0) > 1 ? (Cw >= go && (Cw = go - 1), 1 == (Ow = dw(Hw = ww(Tw, Cw), Yw, bw = Hw.length, tw = Yw.length)) && (Cw--, xw(Hw, yw < bw ? Ew : Tw, bw))) : (0 == Cw && (Ow = Cw = 1), Hw = Tw.slice()), (bw = Hw.length) < tw && Hw.unshift(0), xw(Yw, Hw, tw), -1 == Ow && (Ow = dw(Tw, Yw, yw, tw = Yw.length)) < 1 && (Cw++, xw(Yw, yw < tw ? Ew : Tw, tw)), tw = Yw.length) : 0 === Ow && (Cw++, Yw = [0]), Dw[Sw++] = Cw, Ow && Yw[0] ? Yw[tw++] = pw[Iw] || 0 : (Yw = [pw[Iw]], tw = 1)
          } while ((Iw++ < Nw || void 0 !== Yw[0]) && nw--)
        }
        return Dw[0] || Dw.shift(), mw.e = Ww, mv(mw, vw ? ow + Wv(mw) + 1 : ow)
      }
    }();

    function Ov(ww, dw) {
      var xw, sw, Kw, ow, vw, Ow = 0,
        Ww = 0,
        Sw = ww.constructor,
        Cw = Sw.precision;
      if (Wv(ww) > 16) throw Error(Zo + Wv(ww));
      if (!ww.s) return new Sw(Ro);
      for (null == dw ? (eo = !1, vw = Cw) : vw = dw, ow = new Sw(.03125); ww.abs().gte(.1);) ww = ww.times(ow), Ww += 5;
      for (vw += Math.log(Bo(2, Ww)) / Math.LN10 * 2 + 5 | 0, xw = sw = Kw = new Sw(Ro), Sw.precision = vw;;) {
        if (sw = mv(sw.times(ww), vw), xw = xw.times(++Ow), ov((ow = Kw.plus(vv(sw, xw, vw))).d).slice(0, vw) === ov(Kw.d).slice(0, vw)) {
          for (; Ww--;) Kw = mv(Kw.times(Kw), vw);
          return Sw.precision = Cw, null == dw ? (eo = !0, mv(Kw, Cw)) : Kw
        }
        Kw = ow
      }
    }

    function Wv(ww) {
      for (var dw = 7 * ww.e, xw = ww.d[0]; xw >= 10; xw /= 10) dw++;
      return dw
    }

    function Sv(ww, dw, xw) {
      if (dw > ww.LN10.sd()) throw eo = !0, xw && (ww.precision = xw), Error(Go + "LN10 precision limit exceeded");
      return mv(new ww(ww.LN10), dw)
    }

    function Cv(ww) {
      for (var dw = ""; ww--;) dw += "0";
      return dw
    }

    function Hv(ww, dw) {
      var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw = 1,
        bw = ww,
        mw = bw.d,
        Dw = bw.constructor,
        Yw = Dw.precision;
      if (bw.s < 1) throw Error(Go + (bw.s ? "NaN" : "-Infinity"));
      if (bw.eq(Ro)) return new Dw(0);
      if (null == dw ? (eo = !1, Sw = Yw) : Sw = dw, bw.eq(10)) return null == dw && (eo = !0), Sv(Dw, Sw);
      if (Sw += 10, Dw.precision = Sw, sw = (xw = ov(mw)).charAt(0), ow = Wv(bw), !(Math.abs(ow) < 15e14)) return Ww = Sv(Dw, Sw + 2, Yw).times(ow + ""), bw = Hv(new Dw(sw + "." + xw.slice(1)), Sw - 10).plus(Ww), Dw.precision = Yw, null == dw ? (eo = !0, mv(bw, Yw)) : bw;
      for (; sw < 7 && 1 != sw || 1 == sw && xw.charAt(1) > 3;) sw = (xw = ov((bw = bw.times(ww)).d)).charAt(0), Hw++;
      for (ow = Wv(bw), sw > 1 ? (bw = new Dw("0." + xw), ow++) : bw = new Dw(sw + "." + xw.slice(1)), Ow = vw = bw = vv(bw.minus(Ro), bw.plus(Ro), Sw), Cw = mv(bw.times(bw), Sw), Kw = 3;;) {
        if (vw = mv(vw.times(Cw), Sw), ov((Ww = Ow.plus(vv(vw, new Dw(Kw), Sw))).d).slice(0, Sw) === ov(Ow.d).slice(0, Sw)) return Ow = Ow.times(2), 0 !== ow && (Ow = Ow.plus(Sv(Dw, Sw + 2, Yw).times(ow + ""))), Ow = vv(Ow, new Dw(Hw), Sw), Dw.precision = Yw, null == dw ? (eo = !0, mv(Ow, Yw)) : Ow;
        Ow = Ww, Kw += 2
      }
    }

    function bv(ww, dw) {
      var xw, sw, Kw;
      for ((xw = dw.indexOf(".")) > -1 && (dw = dw.replace(".", "")), (sw = dw.search(/e/i)) > 0 ? (xw < 0 && (xw = sw), xw += +dw.slice(sw + 1), dw = dw.substring(0, sw)) : xw < 0 && (xw = dw.length), sw = 0; 48 === dw.charCodeAt(sw);) ++sw;
      for (Kw = dw.length; 48 === dw.charCodeAt(Kw - 1);) --Kw;
      if (dw = dw.slice(sw, Kw)) {
        if (Kw -= sw, xw = xw - sw - 1, ww.e = Xo(xw / 7), ww.d = [], sw = (xw + 1) % 7, xw < 0 && (sw += 7), sw < Kw) {
          for (sw && ww.d.push(+dw.slice(0, sw)), Kw -= 7; sw < Kw;) ww.d.push(+dw.slice(sw, sw += 7));
          sw = 7 - (dw = dw.slice(sw)).length
        } else sw -= Kw;
        for (; sw--;) dw += "0";
        if (ww.d.push(+dw), eo && (ww.e > dv || ww.e < -dv)) throw Error(Zo + xw)
      } else ww.s = 0, ww.e = 0, ww.d = [0];
      return ww
    }

    function mv(ww, dw, xw) {
      var sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw = ww.d;
      for (vw = 1, ow = Hw[0]; ow >= 10; ow /= 10) vw++;
      if ((sw = dw - vw) < 0) sw += 7, Kw = dw, Sw = Hw[Cw = 0];
      else {
        if ((Cw = Math.ceil((sw + 1) / 7)) >= (ow = Hw.length)) return ww;
        for (Sw = ow = Hw[Cw], vw = 1; ow >= 10; ow /= 10) vw++;
        Kw = (sw %= 7) - 7 + vw
      }
      if (void 0 !== xw && (Ow = Sw / (ow = Bo(10, vw - Kw - 1)) % 10 | 0, Ww = dw < 0 || void 0 !== Hw[Cw + 1] || Sw % ow, Ww = xw < 4 ? (Ow || Ww) && (0 == xw || xw == (ww.s < 0 ? 3 : 2)) : Ow > 5 || 5 == Ow && (4 == xw || Ww || 6 == xw && (sw > 0 ? Kw > 0 ? Sw / Bo(10, vw - Kw) : 0 : Hw[Cw - 1]) % 10 & 1 || xw == (ww.s < 0 ? 8 : 7))), dw < 1 || !Hw[0]) return Ww ? (ow = Wv(ww), Hw.length = 1, dw = dw - ow - 1, Hw[0] = Bo(10, (7 - dw % 7) % 7), ww.e = Xo(-dw / 7) || 0) : (Hw.length = 1, Hw[0] = ww.e = ww.s = 0), ww;
      if (0 == sw ? (Hw.length = Cw, ow = 1, Cw--) : (Hw.length = Cw + 1, ow = Bo(10, 7 - sw), Hw[Cw] = Kw > 0 ? (Sw / Bo(10, vw - Kw) % Bo(10, Kw) | 0) * ow : 0), Ww)
        for (;;) {
          if (0 == Cw) {
            (Hw[0] += ow) == go && (Hw[0] = 1, ++ww.e);
            break
          }
          if (Hw[Cw] += ow, Hw[Cw] != go) break;
          Hw[Cw--] = 0, ow = 1
        }
      for (sw = Hw.length; 0 === Hw[--sw];) Hw.pop();
      if (eo && (ww.e > dv || ww.e < -dv)) throw Error(Zo + Wv(ww));
      return ww
    }

    function Dv(ww, dw) {
      var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw = ww.constructor,
        mw = bw.precision;
      if (!ww.s || !dw.s) return dw.s ? dw.s = -dw.s : dw = new bw(ww), eo ? mv(dw, mw) : dw;
      if (Ww = ww.d, Hw = dw.d, sw = dw.e, Sw = ww.e, Ww = Ww.slice(), vw = Sw - sw) {
        for ((Cw = vw < 0) ? (xw = Ww, vw = -vw, Ow = Hw.length) : (xw = Hw, sw = Sw, Ow = Ww.length), vw > (Kw = Math.max(Math.ceil(mw / 7), Ow) + 2) && (vw = Kw, xw.length = 1), xw.reverse(), Kw = vw; Kw--;) xw.push(0);
        xw.reverse()
      } else {
        for ((Cw = (Kw = Ww.length) < (Ow = Hw.length)) && (Ow = Kw), Kw = 0; Kw < Ow; Kw++)
          if (Ww[Kw] != Hw[Kw]) {
            Cw = Ww[Kw] < Hw[Kw];
            break
          } vw = 0
      }
      for (Cw && (xw = Ww, Ww = Hw, Hw = xw, dw.s = -dw.s), Ow = Ww.length, Kw = Hw.length - Ow; Kw > 0; --Kw) Ww[Ow++] = 0;
      for (Kw = Hw.length; Kw > vw;) {
        if (Ww[--Kw] < Hw[Kw]) {
          for (ow = Kw; ow && 0 === Ww[--ow];) Ww[ow] = go - 1;
          --Ww[ow], Ww[Kw] += go
        }
        Ww[Kw] -= Hw[Kw]
      }
      for (; 0 === Ww[--Ow];) Ww.pop();
      for (; 0 === Ww[0]; Ww.shift()) --sw;
      return Ww[0] ? (dw.d = Ww, dw.e = sw, eo ? mv(dw, mw) : dw) : new bw(0)
    }

    function Yv(ww, dw, xw) {
      var sw, Kw = Wv(ww),
        ow = ov(ww.d),
        vw = ow.length;
      return dw ? (xw && (sw = xw - vw) > 0 ? ow = ow.charAt(0) + "." + ow.slice(1) + Cv(sw) : vw > 1 && (ow = ow.charAt(0) + "." + ow.slice(1)), ow = ow + (Kw < 0 ? "e" : "e+") + Kw) : Kw < 0 ? (ow = "0." + Cv(-Kw - 1) + ow, xw && (sw = xw - vw) > 0 && (ow += Cv(sw))) : Kw >= vw ? (ow += Cv(Kw + 1 - vw), xw && (sw = xw - Kw - 1) > 0 && (ow = ow + "." + Cv(sw))) : ((sw = Kw + 1) < vw && (ow = ow.slice(0, sw) + "." + ow.slice(sw)), xw && (sw = xw - vw) > 0 && (Kw + 1 === vw && (ow += "."), ow += Cv(sw))), ww.s < 0 ? "-" + ow : ow
    }

    function tv(ww, dw) {
      if (ww.length > dw) return ww.length = dw, !0
    }

    function cv(ww) {
      if (!ww || "object" !== typeof ww) throw Error(Go + "Object expected");
      var dw, xw, sw, Kw = ["precision", 1, zo, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (dw = 0; dw < Kw.length; dw += 3)
        if (void 0 !== (sw = ww[xw = Kw[dw]])) {
          if (!(Xo(sw) === sw && sw >= Kw[dw + 1] && sw <= Kw[dw + 2])) throw Error(Fo + xw + ": " + sw);
          this[xw] = sw
        } if (void 0 !== (sw = ww[xw = "LN10"])) {
        if (sw != Math.LN10) throw Error(Fo + xw + ": " + sw);
        this[xw] = new this(sw)
      }
      return this
    }
    var Mv = function ww(dw) {
      var xw, sw, Kw;

      function ow(ww) {
        var dw = this;
        if (!(dw instanceof ow)) return new ow(ww);
        if (dw.constructor = ow, ww instanceof ow) return dw.s = ww.s, dw.e = ww.e, void(dw.d = (ww = ww.d) ? ww.slice() : ww);
        if ("number" === typeof ww) {
          if (0 * ww !== 0) throw Error(Fo + ww);
          if (ww > 0) dw.s = 1;
          else {
            if (!(ww < 0)) return dw.s = 0, dw.e = 0, void(dw.d = [0]);
            ww = -ww, dw.s = -1
          }
          return ww === ~~ww && ww < 1e7 ? (dw.e = 0, void(dw.d = [ww])) : bv(dw, ww.toString())
        }
        if ("string" !== typeof ww) throw Error(Fo + ww);
        if (45 === ww.charCodeAt(0) ? (ww = ww.slice(1), dw.s = -1) : dw.s = 1, !Lo.test(ww)) throw Error(Fo + ww);
        bv(dw, ww)
      }
      if (ow.prototype = xv, ow.ROUND_UP = 0, ow.ROUND_DOWN = 1, ow.ROUND_CEIL = 2, ow.ROUND_FLOOR = 3, ow.ROUND_HALF_UP = 4, ow.ROUND_HALF_DOWN = 5, ow.ROUND_HALF_EVEN = 6, ow.ROUND_HALF_CEIL = 7, ow.ROUND_HALF_FLOOR = 8, ow.clone = ww, ow.config = ow.set = cv, void 0 === dw && (dw = {}), dw)
        for (Kw = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], xw = 0; xw < Kw.length;) dw.hasOwnProperty(sw = Kw[xw++]) || (dw[sw] = this[sw]);
      return ow.config(dw), ow
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Ro = new Mv(1);
    var nv, Vv = Mv;
    ! function(ww) {
      ww.AED = "aed", ww.AFN = "afn", ww.ALL = "all", ww.AMD = "amd", ww.ANG = "ang", ww.AOA = "aoa", ww.ARS = "ars", ww.AUD = "aud", ww.AWG = "awg", ww.AZN = "azn", ww.BAM = "bam", ww.BBD = "bbd", ww.BDT = "bdt", ww.BGN = "bgn", ww.BHD = "bhd", ww.BIF = "bif", ww.BMD = "bmd", ww.BND = "bnd", ww.BOB = "bob", ww.BOV = "bov", ww.BRL = "brl", ww.BSD = "bsd", ww.BTN = "btn", ww.BWP = "bwp", ww.BYN = "byn", ww.BYR = "byr", ww.BZD = "bzd", ww.CAD = "cad", ww.CDF = "cdf", ww.CHE = "che", ww.CHF = "chf", ww.CHW = "chw", ww.CLF = "clf", ww.CLP = "clp", ww.CNY = "cny", ww.COP = "cop", ww.COU = "cou", ww.CRC = "crc", ww.CUC = "cuc", ww.CUP = "cup", ww.CVE = "cve", ww.CZK = "czk", ww.DJF = "djf", ww.DKK = "dkk", ww.DOP = "dop", ww.DZD = "dzd", ww.EGP = "egp", ww.ERN = "ern", ww.ETB = "etb", ww.EUR = "eur", ww.FJD = "fjd", ww.FKP = "fkp", ww.GBP = "gbp", ww.GEL = "gel", ww.GHS = "ghs", ww.GIP = "gip", ww.GMD = "gmd", ww.GNF = "gnf", ww.GTQ = "gtq", ww.GYD = "gyd", ww.HKD = "hkd", ww.HNL = "hnl", ww.HRK = "hrk", ww.HTG = "htg", ww.HUF = "huf", ww.IDR = "idr", ww.ILS = "ils", ww.INR = "inr", ww.IQD = "iqd", ww.IRR = "irr", ww.ISK = "isk", ww.JMD = "jmd", ww.JOD = "jod", ww.JPY = "jpy", ww.KES = "kes", ww.KGS = "kgs", ww.KHR = "khr", ww.KMF = "kmf", ww.KPW = "kpw", ww.KRW = "krw", ww.KWD = "kwd", ww.KYD = "kyd", ww.KZT = "kzt", ww.LAK = "lak", ww.LBP = "lbp", ww.LKR = "lkr", ww.LRD = "lrd", ww.LSL = "lsl", ww.LTL = "ltl", ww.LVL = "lvl", ww.LYD = "lyd", ww.MAD = "mad", ww.MDL = "mdl", ww.MGA = "mga", ww.MKD = "mkd", ww.MMK = "mmk", ww.MNT = "mnt", ww.MOP = "mop", ww.MRO = "mro", ww.MUR = "mur", ww.MVR = "mvr", ww.MWK = "mwk", ww.MXN = "mxn", ww.MXV = "mxv", ww.MYR = "myr", ww.MZN = "mzn", ww.NAD = "nad", ww.NGN = "ngn", ww.NIO = "nio", ww.NOK = "nok", ww.NPR = "npr", ww.NZD = "nzd", ww.OMR = "omr", ww.PAB = "pab", ww.PEN = "pen", ww.PGK = "pgk", ww.PHP = "php", ww.PKR = "pkr", ww.PLN = "pln", ww.PYG = "pyg", ww.QAR = "qar", ww.RON = "ron", ww.RSD = "rsd", ww.RUB = "rub", ww.RWF = "rwf", ww.SAR = "sar", ww.SBD = "sbd", ww.SCR = "scr", ww.SDG = "sdg", ww.SEK = "sek", ww.SGD = "sgd", ww.SHP = "shp", ww.SLL = "sll", ww.SOS = "sos", ww.SRD = "srd", ww.SSP = "ssp", ww.STD = "std", ww.SVC = "svc", ww.SYP = "syp", ww.SZL = "szl", ww.THB = "thb", ww.TJS = "tjs", ww.TMT = "tmt", ww.TND = "tnd", ww.TOP = "top", ww.TRY = "try", ww.TTD = "ttd", ww.TWD = "twd", ww.TZS = "tzs", ww.UAH = "uah", ww.UGX = "ugx", ww.USD = "usd", ww.USN = "usn", ww.USS = "uss", ww.UYI = "uyi", ww.UYU = "uyu", ww.UZS = "uzs", ww.VEF = "vef", ww.VND = "vnd", ww.VUV = "vuv", ww.WST = "wst", ww.XAF = "xaf", ww.XAG = "xag", ww.XAU = "xau", ww.XBA = "xba", ww.XBB = "xbb", ww.XBC = "xbc", ww.XBD = "xbd", ww.XCD = "xcd", ww.XDR = "xdr", ww.XFU = "xfu", ww.XOF = "xof", ww.XPD = "xpd", ww.XPF = "xpf", ww.XPT = "xpt", ww.XSU = "xsu", ww.XTS = "xts", ww.XUA = "xua", ww.YER = "yer", ww.ZAR = "zar", ww.ZMW = "zmw", ww.ZWL = "zwl"
    }(nv || (nv = {}));
    const Iv = {
      [nv.AED]: 2,
      [nv.AFN]: 2,
      [nv.ALL]: 2,
      [nv.AMD]: 2,
      [nv.ANG]: 2,
      [nv.AOA]: 2,
      [nv.ARS]: 2,
      [nv.AUD]: 2,
      [nv.AWG]: 2,
      [nv.AZN]: 2,
      [nv.BAM]: 2,
      [nv.BBD]: 2,
      [nv.BDT]: 2,
      [nv.BGN]: 2,
      [nv.BHD]: 3,
      [nv.BIF]: 0,
      [nv.BMD]: 2,
      [nv.BND]: 2,
      [nv.BOB]: 2,
      [nv.BOV]: 2,
      [nv.BRL]: 2,
      [nv.BSD]: 2,
      [nv.BTN]: 2,
      [nv.BWP]: 2,
      [nv.BYR]: 0,
      [nv.BYN]: 2,
      [nv.BZD]: 2,
      [nv.CAD]: 2,
      [nv.CDF]: 2,
      [nv.CHE]: 2,
      [nv.CHF]: 2,
      [nv.CHW]: 2,
      [nv.CLF]: 0,
      [nv.CLP]: 0,
      [nv.CNY]: 2,
      [nv.COP]: 2,
      [nv.COU]: 2,
      [nv.CRC]: 2,
      [nv.CUC]: 2,
      [nv.CUP]: 2,
      [nv.CVE]: 2,
      [nv.CZK]: 2,
      [nv.DJF]: 0,
      [nv.DKK]: 2,
      [nv.DOP]: 2,
      [nv.DZD]: 2,
      [nv.EGP]: 2,
      [nv.ERN]: 2,
      [nv.ETB]: 2,
      [nv.EUR]: 2,
      [nv.FJD]: 2,
      [nv.FKP]: 2,
      [nv.GBP]: 2,
      [nv.GEL]: 2,
      [nv.GHS]: 2,
      [nv.GIP]: 2,
      [nv.GMD]: 2,
      [nv.GNF]: 0,
      [nv.GTQ]: 2,
      [nv.GYD]: 2,
      [nv.HKD]: 2,
      [nv.HNL]: 2,
      [nv.HRK]: 2,
      [nv.HTG]: 2,
      [nv.HUF]: 2,
      [nv.IDR]: 2,
      [nv.ILS]: 2,
      [nv.INR]: 2,
      [nv.IQD]: 3,
      [nv.IRR]: 2,
      [nv.ISK]: 0,
      [nv.JMD]: 2,
      [nv.JOD]: 3,
      [nv.JPY]: 0,
      [nv.KES]: 2,
      [nv.KGS]: 2,
      [nv.KHR]: 2,
      [nv.KMF]: 0,
      [nv.KPW]: 2,
      [nv.KRW]: 0,
      [nv.KWD]: 3,
      [nv.KYD]: 2,
      [nv.KZT]: 2,
      [nv.LAK]: 2,
      [nv.LBP]: 2,
      [nv.LKR]: 2,
      [nv.LRD]: 2,
      [nv.LSL]: 2,
      [nv.LTL]: 2,
      [nv.LVL]: 2,
      [nv.LYD]: 3,
      [nv.MAD]: 2,
      [nv.MDL]: 2,
      [nv.MGA]: 2,
      [nv.MKD]: 2,
      [nv.MMK]: 2,
      [nv.MNT]: 2,
      [nv.MOP]: 2,
      [nv.MRO]: 2,
      [nv.MUR]: 2,
      [nv.MVR]: 2,
      [nv.MWK]: 2,
      [nv.MXN]: 2,
      [nv.MXV]: 2,
      [nv.MYR]: 2,
      [nv.MZN]: 2,
      [nv.NAD]: 2,
      [nv.NGN]: 2,
      [nv.NIO]: 2,
      [nv.NOK]: 2,
      [nv.NPR]: 2,
      [nv.NZD]: 2,
      [nv.OMR]: 3,
      [nv.PAB]: 2,
      [nv.PEN]: 2,
      [nv.PGK]: 2,
      [nv.PHP]: 2,
      [nv.PKR]: 2,
      [nv.PLN]: 2,
      [nv.PYG]: 0,
      [nv.QAR]: 2,
      [nv.RON]: 2,
      [nv.RSD]: 2,
      [nv.RUB]: 2,
      [nv.RWF]: 0,
      [nv.SAR]: 2,
      [nv.SBD]: 2,
      [nv.SCR]: 2,
      [nv.SDG]: 2,
      [nv.SEK]: 2,
      [nv.SGD]: 2,
      [nv.SHP]: 2,
      [nv.SLL]: 2,
      [nv.SOS]: 2,
      [nv.SRD]: 2,
      [nv.SSP]: 2,
      [nv.STD]: 2,
      [nv.SVC]: 2,
      [nv.SYP]: 2,
      [nv.SZL]: 2,
      [nv.THB]: 2,
      [nv.TJS]: 2,
      [nv.TMT]: 2,
      [nv.TND]: 3,
      [nv.TOP]: 2,
      [nv.TRY]: 2,
      [nv.TTD]: 2,
      [nv.TWD]: 2,
      [nv.TZS]: 2,
      [nv.UAH]: 2,
      [nv.UGX]: 0,
      [nv.USD]: 2,
      [nv.USN]: 2,
      [nv.USS]: 2,
      [nv.UYI]: 0,
      [nv.UYU]: 2,
      [nv.UZS]: 2,
      [nv.VEF]: 2,
      [nv.VND]: 0,
      [nv.VUV]: 0,
      [nv.WST]: 2,
      [nv.XAF]: 0,
      [nv.XAG]: 0,
      [nv.XAU]: 0,
      [nv.XBA]: 0,
      [nv.XBB]: 0,
      [nv.XBC]: 0,
      [nv.XBD]: 0,
      [nv.XCD]: 2,
      [nv.XDR]: 0,
      [nv.XFU]: 0,
      [nv.XOF]: 0,
      [nv.XPD]: 0,
      [nv.XPF]: 0,
      [nv.XPT]: 0,
      [nv.XSU]: 0,
      [nv.XTS]: 0,
      [nv.XUA]: 0,
      [nv.YER]: 2,
      [nv.ZAR]: 2,
      [nv.ZMW]: 2,
      [nv.ZWL]: 2
    };
    var Nv, Pv = {
        formatPrice: function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: xw,
            currency: sw
          } = ww;
          return Intl.NumberFormat(dw, {
            style: "currency",
            currency: sw
          }).format(function(ww, dw) {
            const xw = Iv[dw];
            if (null == xw) return console.warn(`Unexpected currency ${dw}`), ww;
            return new Vv(ww).dividedBy(10 ** xw).toNumber()
          }(xw, sw))
        }
      },
      yv = {
        exports: {}
      };
    Nv || (Nv = 1, function(ww, dw) {
      var xw = "__lodash_hash_undefined__",
        sw = 9007199254740991,
        ow = "[object Arguments]",
        vw = "[object Array]",
        Ow = "[object Boolean]",
        Ww = "[object Date]",
        Sw = "[object Error]",
        Cw = "[object Function]",
        Hw = "[object Map]",
        bw = "[object Number]",
        mw = "[object Object]",
        Dw = "[object Promise]",
        Yw = "[object RegExp]",
        tw = "[object Set]",
        Mw = "[object String]",
        nw = "[object Symbol]",
        Vw = "[object WeakMap]",
        Iw = "[object ArrayBuffer]",
        Nw = "[object DataView]",
        Pw = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        yw = /^\w*$/,
        Ew = /^\./,
        fw = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Jw = /\\(\\)?/g,
        pw = /^\[object .+?Constructor\]$/,
        Tw = /^(?:0|[1-9]\d*)$/,
        Uw = {};
      Uw["[object Float32Array]"] = Uw["[object Float64Array]"] = Uw["[object Int8Array]"] = Uw["[object Int16Array]"] = Uw["[object Int32Array]"] = Uw["[object Uint8Array]"] = Uw["[object Uint8ClampedArray]"] = Uw["[object Uint16Array]"] = Uw["[object Uint32Array]"] = !0, Uw[ow] = Uw[vw] = Uw[Iw] = Uw[Ow] = Uw[Nw] = Uw[Ww] = Uw[Sw] = Uw[Cw] = Uw[Hw] = Uw[bw] = Uw[mw] = Uw[Yw] = Uw[tw] = Uw[Mw] = Uw[Vw] = !1;
      var iw = "object" == typeof Kw && Kw && Kw.Object === Object && Kw,
        aw = "object" == typeof self && self && self.Object === Object && self,
        Aw = iw || aw || Function("return this")(),
        jw = dw && !dw.nodeType && dw,
        hw = jw && ww && !ww.nodeType && ww,
        qw = hw && hw.exports === jw && iw.process,
        uw = function() {
          try {
            return qw && qw.binding("util")
          } catch (ww) {}
        }(),
        rw = uw && uw.isTypedArray;

      function lw(ww, dw) {
        for (var xw = -1, sw = ww ? ww.length : 0; ++xw < sw && !1 !== dw(ww[xw], xw, ww););
        return ww
      }

      function kw(ww, dw) {
        for (var xw = -1, sw = ww ? ww.length : 0; ++xw < sw;)
          if (dw(ww[xw], xw, ww)) return !0;
        return !1
      }

      function Qw(ww) {
        var dw = !1;
        if (null != ww && "function" != typeof ww.toString) try {
          dw = !!(ww + "")
        } catch (xw) {}
        return dw
      }

      function Rw(ww) {
        var dw = -1,
          xw = Array(ww.size);
        return ww.forEach((function(ww, sw) {
          xw[++dw] = [sw, ww]
        })), xw
      }

      function zw(ww, dw) {
        return function(xw) {
          return ww(dw(xw))
        }
      }

      function ew(ww) {
        var dw = -1,
          xw = Array(ww.size);
        return ww.forEach((function(ww) {
          xw[++dw] = ww
        })), xw
      }
      var Gw = Array.prototype,
        Fw = Function.prototype,
        Zw = Object.prototype,
        Xw = Aw["__core-js_shared__"],
        Bw = function() {
          var ww = /[^.]+$/.exec(Xw && Xw.keys && Xw.keys.IE_PROTO || "");
          return ww ? "Symbol(src)_1." + ww : ""
        }(),
        Lw = Fw.toString,
        gw = Zw.hasOwnProperty,
        wd = Zw.toString,
        dd = RegExp("^" + Lw.call(gw).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        xd = Aw.Symbol,
        sd = Aw.Uint8Array,
        Kd = zw(Object.getPrototypeOf, Object),
        od = Object.create,
        vd = Zw.propertyIsEnumerable,
        Od = Gw.splice,
        Wd = zw(Object.keys, Object),
        Sd = zd(Aw, "DataView"),
        Cd = zd(Aw, "Map"),
        Hd = zd(Aw, "Promise"),
        bd = zd(Aw, "Set"),
        md = zd(Aw, "WeakMap"),
        Dd = zd(Object, "create"),
        Yd = gd(Sd),
        td = gd(Cd),
        cd = gd(Hd),
        Md = gd(bd),
        nd = gd(md),
        Vd = xd ? xd.prototype : void 0,
        Id = Vd ? Vd.valueOf : void 0,
        Nd = Vd ? Vd.toString : void 0;

      function Pd(ww) {
        var dw = -1,
          xw = ww ? ww.length : 0;
        for (this.clear(); ++dw < xw;) {
          var sw = ww[dw];
          this.set(sw[0], sw[1])
        }
      }

      function yd(ww) {
        var dw = -1,
          xw = ww ? ww.length : 0;
        for (this.clear(); ++dw < xw;) {
          var sw = ww[dw];
          this.set(sw[0], sw[1])
        }
      }

      function Ed(ww) {
        var dw = -1,
          xw = ww ? ww.length : 0;
        for (this.clear(); ++dw < xw;) {
          var sw = ww[dw];
          this.set(sw[0], sw[1])
        }
      }

      function fd(ww) {
        var dw = -1,
          xw = ww ? ww.length : 0;
        for (this.__data__ = new Ed; ++dw < xw;) this.add(ww[dw])
      }

      function Jd(ww) {
        this.__data__ = new yd(ww)
      }

      function pd(ww, dw) {
        var xw = sx(ww) || xx(ww) ? function(ww, dw) {
            for (var xw = -1, sw = Array(ww); ++xw < ww;) sw[xw] = dw(xw);
            return sw
          }(ww.length, String) : [],
          sw = xw.length,
          Kw = !!sw;
        for (var ow in ww) !gw.call(ww, ow) || Kw && ("length" == ow || Gd(ow, sw)) || xw.push(ow);
        return xw
      }

      function Td(ww, dw) {
        for (var xw = ww.length; xw--;)
          if (dx(ww[xw][0], dw)) return xw;
        return -1
      }
      Pd.prototype.clear = function() {
        this.__data__ = Dd ? Dd(null) : {}
      }, Pd.prototype.delete = function(ww) {
        return this.has(ww) && delete this.__data__[ww]
      }, Pd.prototype.get = function(ww) {
        var dw = this.__data__;
        if (Dd) {
          var sw = dw[ww];
          return sw === xw ? void 0 : sw
        }
        return gw.call(dw, ww) ? dw[ww] : void 0
      }, Pd.prototype.has = function(ww) {
        var dw = this.__data__;
        return Dd ? void 0 !== dw[ww] : gw.call(dw, ww)
      }, Pd.prototype.set = function(ww, dw) {
        return this.__data__[ww] = Dd && void 0 === dw ? xw : dw, this
      }, yd.prototype.clear = function() {
        this.__data__ = []
      }, yd.prototype.delete = function(ww) {
        var dw = this.__data__,
          xw = Td(dw, ww);
        return !(xw < 0) && (xw == dw.length - 1 ? dw.pop() : Od.call(dw, xw, 1), !0)
      }, yd.prototype.get = function(ww) {
        var dw = this.__data__,
          xw = Td(dw, ww);
        return xw < 0 ? void 0 : dw[xw][1]
      }, yd.prototype.has = function(ww) {
        return Td(this.__data__, ww) > -1
      }, yd.prototype.set = function(ww, dw) {
        var xw = this.__data__,
          sw = Td(xw, ww);
        return sw < 0 ? xw.push([ww, dw]) : xw[sw][1] = dw, this
      }, Ed.prototype.clear = function() {
        this.__data__ = {
          hash: new Pd,
          map: new(Cd || yd),
          string: new Pd
        }
      }, Ed.prototype.delete = function(ww) {
        return Rd(this, ww).delete(ww)
      }, Ed.prototype.get = function(ww) {
        return Rd(this, ww).get(ww)
      }, Ed.prototype.has = function(ww) {
        return Rd(this, ww).has(ww)
      }, Ed.prototype.set = function(ww, dw) {
        return Rd(this, ww).set(ww, dw), this
      }, fd.prototype.add = fd.prototype.push = function(ww) {
        return this.__data__.set(ww, xw), this
      }, fd.prototype.has = function(ww) {
        return this.__data__.has(ww)
      }, Jd.prototype.clear = function() {
        this.__data__ = new yd
      }, Jd.prototype.delete = function(ww) {
        return this.__data__.delete(ww)
      }, Jd.prototype.get = function(ww) {
        return this.__data__.get(ww)
      }, Jd.prototype.has = function(ww) {
        return this.__data__.has(ww)
      }, Jd.prototype.set = function(ww, dw) {
        var xw = this.__data__;
        if (xw instanceof yd) {
          var sw = xw.__data__;
          if (!Cd || sw.length < 199) return sw.push([ww, dw]), this;
          xw = this.__data__ = new Ed(sw)
        }
        return xw.set(ww, dw), this
      };
      var Ud = function(ww, dw, xw) {
        for (var sw = -1, Kw = Object(ww), ow = xw(ww), vw = ow.length; vw--;) {
          var Ow = ow[++sw];
          if (!1 === dw(Kw[Ow], Ow, Kw)) break
        }
        return ww
      };

      function Ad(ww, dw) {
        return ww && Ud(ww, dw, bx)
      }

      function jd(ww, dw) {
        for (var xw = 0, sw = (dw = Fd(dw, ww) ? [dw] : kd(dw)).length; null != ww && xw < sw;) ww = ww[Ld(dw[xw++])];
        return xw && xw == sw ? ww : void 0
      }

      function hd(ww, dw) {
        return null != ww && dw in Object(ww)
      }

      function qd(ww, dw, xw, sw, Kw) {
        return ww === dw || (null == ww || null == dw || !Ox(ww) && !Wx(dw) ? ww !== ww && dw !== dw : function(ww, dw, xw, sw, Kw, Cw) {
          var Dw = sx(ww),
            Vw = sx(dw),
            Pw = vw,
            yw = vw;
          Dw || (Pw = (Pw = ed(ww)) == ow ? mw : Pw), Vw || (yw = (yw = ed(dw)) == ow ? mw : yw);
          var Ew = Pw == mw && !Qw(ww),
            fw = yw == mw && !Qw(dw),
            Jw = Pw == yw;
          if (Jw && !Ew) return Cw || (Cw = new Jd), Dw || Hx(ww) ? Qd(ww, dw, xw, sw, Kw, Cw) : function(ww, dw, xw, sw, Kw, ow, vw) {
            switch (xw) {
              case Nw:
                if (ww.byteLength != dw.byteLength || ww.byteOffset != dw.byteOffset) return !1;
                ww = ww.buffer, dw = dw.buffer;
              case Iw:
                return !(ww.byteLength != dw.byteLength || !sw(new sd(ww), new sd(dw)));
              case Ow:
              case Ww:
              case bw:
                return dx(+ww, +dw);
              case Sw:
                return ww.name == dw.name && ww.message == dw.message;
              case Yw:
              case Mw:
                return ww == dw + "";
              case Hw:
                var Cw = Rw;
              case tw:
                var mw = 2 & ow;
                if (Cw || (Cw = ew), ww.size != dw.size && !mw) return !1;
                var Dw = vw.get(ww);
                if (Dw) return Dw == dw;
                ow |= 1, vw.set(ww, dw);
                var Vw = Qd(Cw(ww), Cw(dw), sw, Kw, ow, vw);
                return vw.delete(ww), Vw;
              case nw:
                if (Id) return Id.call(ww) == Id.call(dw)
            }
            return !1
          }(ww, dw, Pw, xw, sw, Kw, Cw);
          if (!(2 & Kw)) {
            var pw = Ew && gw.call(ww, "__wrapped__"),
              Tw = fw && gw.call(dw, "__wrapped__");
            if (pw || Tw) {
              var Uw = pw ? ww.value() : ww,
                iw = Tw ? dw.value() : dw;
              return Cw || (Cw = new Jd), xw(Uw, iw, sw, Kw, Cw)
            }
          }
          return !!Jw && (Cw || (Cw = new Jd), function(ww, dw, xw, sw, Kw, ow) {
            var vw = 2 & Kw,
              Ow = bx(ww),
              Ww = Ow.length,
              Sw = bx(dw),
              Cw = Sw.length;
            if (Ww != Cw && !vw) return !1;
            for (var Hw = Ww; Hw--;) {
              var bw = Ow[Hw];
              if (!(vw ? bw in dw : gw.call(dw, bw))) return !1
            }
            var mw = ow.get(ww);
            if (mw && ow.get(dw)) return mw == dw;
            var Dw = !0;
            ow.set(ww, dw), ow.set(dw, ww);
            for (var Yw = vw; ++Hw < Ww;) {
              var tw = ww[bw = Ow[Hw]],
                Mw = dw[bw];
              if (sw) var nw = vw ? sw(Mw, tw, bw, dw, ww, ow) : sw(tw, Mw, bw, ww, dw, ow);
              if (!(void 0 === nw ? tw === Mw || xw(tw, Mw, sw, Kw, ow) : nw)) {
                Dw = !1;
                break
              }
              Yw || (Yw = "constructor" == bw)
            }
            if (Dw && !Yw) {
              var Vw = ww.constructor,
                Iw = dw.constructor;
              Vw == Iw || !("constructor" in ww) || !("constructor" in dw) || "function" == typeof Vw && Vw instanceof Vw && "function" == typeof Iw && Iw instanceof Iw || (Dw = !1)
            }
            return ow.delete(ww), ow.delete(dw), Dw
          }(ww, dw, xw, sw, Kw, Cw))
        }(ww, dw, qd, xw, sw, Kw))
      }

      function ud(ww) {
        return !(!Ox(ww) || (dw = ww, Bw && Bw in dw)) && (ox(ww) || Qw(ww) ? dd : pw).test(gd(ww));
        var dw
      }

      function rd(ww) {
        return "function" == typeof ww ? ww : null == ww ? mx : "object" == typeof ww ? sx(ww) ? (dw = ww[0], xw = ww[1], Fd(dw) && Zd(xw) ? Xd(Ld(dw), xw) : function(ww) {
          var sw = function(ww, dw, xw) {
            var sw = null == ww ? void 0 : jd(ww, dw);
            return void 0 === sw ? xw : sw
          }(ww, dw);
          return void 0 === sw && sw === xw ? function(ww, dw) {
            return null != ww && function(ww, dw, xw) {
              dw = Fd(dw, ww) ? [dw] : kd(dw);
              for (var sw, Kw = -1, ow = dw.length; ++Kw < ow;) {
                var vw = Ld(dw[Kw]);
                if (!(sw = null != ww && xw(ww, vw))) break;
                ww = ww[vw]
              }
              return sw || !!(ow = ww ? ww.length : 0) && vx(ow) && Gd(vw, ow) && (sx(ww) || xx(ww))
            }(ww, dw, hd)
          }(ww, dw) : qd(xw, sw, void 0, 3)
        }) : function(ww) {
          var dw = function(ww) {
            for (var dw = bx(ww), xw = dw.length; xw--;) {
              var sw = dw[xw],
                Kw = ww[sw];
              dw[xw] = [sw, Kw, Zd(Kw)]
            }
            return dw
          }(ww);
          return 1 == dw.length && dw[0][2] ? Xd(dw[0][0], dw[0][1]) : function(xw) {
            return xw === ww || function(ww, dw, xw, sw) {
              var Kw = xw.length,
                ow = Kw;
              if (null == ww) return !ow;
              for (ww = Object(ww); Kw--;) {
                var vw = xw[Kw];
                if (vw[2] ? vw[1] !== ww[vw[0]] : !(vw[0] in ww)) return !1
              }
              for (; ++Kw < ow;) {
                var Ow = (vw = xw[Kw])[0],
                  Ww = ww[Ow],
                  Sw = vw[1];
                if (vw[2]) {
                  if (void 0 === Ww && !(Ow in ww)) return !1
                } else if (!qd(Sw, Ww, sw, 3, new Jd)) return !1
              }
              return !0
            }(xw, 0, dw)
          }
        }(ww) : function(ww) {
          return Fd(ww) ? (dw = Ld(ww), function(ww) {
            return null == ww ? void 0 : ww[dw]
          }) : function(ww) {
            return function(dw) {
              return jd(dw, ww)
            }
          }(ww);
          var dw
        }(ww);
        var dw, xw
      }

      function ld(ww) {
        if (! function(ww) {
            var dw = ww && ww.constructor,
              xw = "function" == typeof dw && dw.prototype || Zw;
            return ww === xw
          }(ww)) return Wd(ww);
        var dw = [];
        for (var xw in Object(ww)) gw.call(ww, xw) && "constructor" != xw && dw.push(xw);
        return dw
      }

      function kd(ww) {
        return sx(ww) ? ww : Bd(ww)
      }

      function Qd(ww, dw, xw, sw, Kw, ow) {
        var vw = 2 & Kw,
          Ow = ww.length,
          Ww = dw.length;
        if (Ow != Ww && !(vw && Ww > Ow)) return !1;
        var Sw = ow.get(ww);
        if (Sw && ow.get(dw)) return Sw == dw;
        var Cw = -1,
          Hw = !0,
          bw = 1 & Kw ? new fd : void 0;
        for (ow.set(ww, dw), ow.set(dw, ww); ++Cw < Ow;) {
          var mw = ww[Cw],
            Dw = dw[Cw];
          if (sw) var Yw = vw ? sw(Dw, mw, Cw, dw, ww, ow) : sw(mw, Dw, Cw, ww, dw, ow);
          if (void 0 !== Yw) {
            if (Yw) continue;
            Hw = !1;
            break
          }
          if (bw) {
            if (!kw(dw, (function(ww, dw) {
                if (!bw.has(dw) && (mw === ww || xw(mw, ww, sw, Kw, ow))) return bw.add(dw)
              }))) {
              Hw = !1;
              break
            }
          } else if (mw !== Dw && !xw(mw, Dw, sw, Kw, ow)) {
            Hw = !1;
            break
          }
        }
        return ow.delete(ww), ow.delete(dw), Hw
      }

      function Rd(ww, dw) {
        var xw = ww.__data__;
        return function(ww) {
          var dw = typeof ww;
          return "string" == dw || "number" == dw || "symbol" == dw || "boolean" == dw ? "__proto__" !== ww : null === ww
        }(dw) ? xw["string" == typeof dw ? "string" : "hash"] : xw.map
      }

      function zd(ww, dw) {
        var xw = function(ww, dw) {
          return null == ww ? void 0 : ww[dw]
        }(ww, dw);
        return ud(xw) ? xw : void 0
      }
      var ed = function(ww) {
        return wd.call(ww)
      };

      function Gd(ww, dw) {
        return !!(dw = null == dw ? sw : dw) && ("number" == typeof ww || Tw.test(ww)) && ww > -1 && ww % 1 == 0 && ww < dw
      }

      function Fd(ww, dw) {
        if (sx(ww)) return !1;
        var xw = typeof ww;
        return !("number" != xw && "symbol" != xw && "boolean" != xw && null != ww && !Sx(ww)) || yw.test(ww) || !Pw.test(ww) || null != dw && ww in Object(dw)
      }

      function Zd(ww) {
        return ww === ww && !Ox(ww)
      }

      function Xd(ww, dw) {
        return function(xw) {
          return null != xw && xw[ww] === dw && (void 0 !== dw || ww in Object(xw))
        }
      }(Sd && ed(new Sd(new ArrayBuffer(1))) != Nw || Cd && ed(new Cd) != Hw || Hd && ed(Hd.resolve()) != Dw || bd && ed(new bd) != tw || md && ed(new md) != Vw) && (ed = function(ww) {
        var dw = wd.call(ww),
          xw = dw == mw ? ww.constructor : void 0,
          sw = xw ? gd(xw) : void 0;
        if (sw) switch (sw) {
          case Yd:
            return Nw;
          case td:
            return Hw;
          case cd:
            return Dw;
          case Md:
            return tw;
          case nd:
            return Vw
        }
        return dw
      });
      var Bd = wx((function(ww) {
        var dw;
        ww = null == (dw = ww) ? "" : function(ww) {
          if ("string" == typeof ww) return ww;
          if (Sx(ww)) return Nd ? Nd.call(ww) : "";
          var dw = ww + "";
          return "0" == dw && 1 / ww == -1 / 0 ? "-0" : dw
        }(dw);
        var xw = [];
        return Ew.test(ww) && xw.push(""), ww.replace(fw, (function(ww, dw, sw, Kw) {
          xw.push(sw ? Kw.replace(Jw, "$1") : dw || ww)
        })), xw
      }));

      function Ld(ww) {
        if ("string" == typeof ww || Sx(ww)) return ww;
        var dw = ww + "";
        return "0" == dw && 1 / ww == -1 / 0 ? "-0" : dw
      }

      function gd(ww) {
        if (null != ww) {
          try {
            return Lw.call(ww)
          } catch (dw) {}
          try {
            return ww + ""
          } catch (dw) {}
        }
        return ""
      }

      function wx(ww, dw) {
        if ("function" != typeof ww || dw && "function" != typeof dw) throw new TypeError("Expected a function");
        var xw = function() {
          var sw = arguments,
            Kw = dw ? dw.apply(this, sw) : sw[0],
            ow = xw.cache;
          if (ow.has(Kw)) return ow.get(Kw);
          var vw = ww.apply(this, sw);
          return xw.cache = ow.set(Kw, vw), vw
        };
        return xw.cache = new(wx.Cache || Ed), xw
      }

      function dx(ww, dw) {
        return ww === dw || ww !== ww && dw !== dw
      }

      function xx(ww) {
        return function(ww) {
          return Wx(ww) && Kx(ww)
        }(ww) && gw.call(ww, "callee") && (!vd.call(ww, "callee") || wd.call(ww) == ow)
      }
      wx.Cache = Ed;
      var sx = Array.isArray;

      function Kx(ww) {
        return null != ww && vx(ww.length) && !ox(ww)
      }

      function ox(ww) {
        var dw = Ox(ww) ? wd.call(ww) : "";
        return dw == Cw || "[object GeneratorFunction]" == dw
      }

      function vx(ww) {
        return "number" == typeof ww && ww > -1 && ww % 1 == 0 && ww <= sw
      }

      function Ox(ww) {
        var dw = typeof ww;
        return !!ww && ("object" == dw || "function" == dw)
      }

      function Wx(ww) {
        return !!ww && "object" == typeof ww
      }

      function Sx(ww) {
        return "symbol" == typeof ww || Wx(ww) && wd.call(ww) == nw
      }
      var Cx, Hx = rw ? (Cx = rw, function(ww) {
        return Cx(ww)
      }) : function(ww) {
        return Wx(ww) && vx(ww.length) && !!Uw[wd.call(ww)]
      };

      function bx(ww) {
        return Kx(ww) ? pd(ww) : ld(ww)
      }

      function mx(ww) {
        return ww
      }
      ww.exports = function(ww, dw, xw) {
        var sw, Kw = sx(ww) || Hx(ww);
        if (dw = rd(dw), null == xw)
          if (Kw || Ox(ww)) {
            var ow = ww.constructor;
            xw = Kw ? sx(ww) ? new ow : [] : ox(ow) && Ox(sw = Kd(ww)) ? od(sw) : {}
          } else xw = {};
        return (Kw ? lw : Ad)(ww, (function(ww, sw, Kw) {
          return dw(xw, ww, sw, Kw)
        })), xw
      }
    }(yv, yv.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      i: Ev
    } = sw
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);