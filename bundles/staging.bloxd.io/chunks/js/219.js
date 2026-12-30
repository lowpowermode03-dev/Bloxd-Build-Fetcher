export const id = 219;
export const ids = [219];
export const modules = {
  11230: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => Jk,
      f: () => Oa,
      j: () => VT,
      k: () => pa
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      e: () => Xc,
      i: () => xc,
      f: () => Lc,
      k: () => Gc,
      o: () => Nc,
      r: () => Im,
      w: () => Qc,
      s: () => rc,
      y: () => Sm,
      z: () => cm,
      D: () => ym,
      H: () => tc,
      J: () => Kc,
      M: () => km,
      N: () => sm,
      P: () => um,
      U: () => Hc,
      R: () => Jc,
      V: () => nm,
      W: () => Tm
    });
    var mD = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function kD(DD) {
      return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
    }
    var TD, vD = {
      exports: {}
    };
    var nD, sD, ID = (TD || (TD = 1, function(DD) {
        var ED = Object.prototype.hasOwnProperty,
          aD = "~";

        function cD() {}

        function mD(DD, ED, aD) {
          this.fn = DD, this.context = ED, this.once = aD || !1
        }

        function kD(DD, ED, cD, kD, TD) {
          if ("function" !== typeof cD) throw new TypeError("The listener must be a function");
          var vD = new mD(cD, kD || DD, TD),
            nD = aD ? aD + ED : ED;
          return DD._events[nD] ? DD._events[nD].fn ? DD._events[nD] = [DD._events[nD], vD] : DD._events[nD].push(vD) : (DD._events[nD] = vD, DD._eventsCount++), DD
        }

        function TD(DD, ED) {
          0 === --DD._eventsCount ? DD._events = new cD : delete DD._events[ED]
        }

        function vD() {
          this._events = new cD, this._eventsCount = 0
        }
        Object.create && (cD.prototype = Object.create(null), (new cD).__proto__ || (aD = !1)), vD.prototype.eventNames = function() {
          var DD, cD, mD = [];
          if (0 === this._eventsCount) return mD;
          for (cD in DD = this._events) ED.call(DD, cD) && mD.push(aD ? cD.slice(1) : cD);
          return Object.getOwnPropertySymbols ? mD.concat(Object.getOwnPropertySymbols(DD)) : mD
        }, vD.prototype.listeners = function(DD) {
          var ED = aD ? aD + DD : DD,
            cD = this._events[ED];
          if (!cD) return [];
          if (cD.fn) return [cD.fn];
          for (var mD = 0, kD = cD.length, TD = new Array(kD); mD < kD; mD++) TD[mD] = cD[mD].fn;
          return TD
        }, vD.prototype.listenerCount = function(DD) {
          var ED = aD ? aD + DD : DD,
            cD = this._events[ED];
          return cD ? cD.fn ? 1 : cD.length : 0
        }, vD.prototype.emit = function(DD, ED, cD, mD, kD, TD) {
          var vD = aD ? aD + DD : DD;
          if (!this._events[vD]) return !1;
          var nD, sD, ID = this._events[vD],
            uD = arguments.length;
          if (ID.fn) {
            switch (ID.once && this.removeListener(DD, ID.fn, void 0, !0), uD) {
              case 1:
                return ID.fn.call(ID.context), !0;
              case 2:
                return ID.fn.call(ID.context, ED), !0;
              case 3:
                return ID.fn.call(ID.context, ED, cD), !0;
              case 4:
                return ID.fn.call(ID.context, ED, cD, mD), !0;
              case 5:
                return ID.fn.call(ID.context, ED, cD, mD, kD), !0;
              case 6:
                return ID.fn.call(ID.context, ED, cD, mD, kD, TD), !0
            }
            for (sD = 1, nD = new Array(uD - 1); sD < uD; sD++) nD[sD - 1] = arguments[sD];
            ID.fn.apply(ID.context, nD)
          } else {
            var yD, SD = ID.length;
            for (sD = 0; sD < SD; sD++) switch (ID[sD].once && this.removeListener(DD, ID[sD].fn, void 0, !0), uD) {
              case 1:
                ID[sD].fn.call(ID[sD].context);
                break;
              case 2:
                ID[sD].fn.call(ID[sD].context, ED);
                break;
              case 3:
                ID[sD].fn.call(ID[sD].context, ED, cD);
                break;
              case 4:
                ID[sD].fn.call(ID[sD].context, ED, cD, mD);
                break;
              default:
                if (!nD)
                  for (yD = 1, nD = new Array(uD - 1); yD < uD; yD++) nD[yD - 1] = arguments[yD];
                ID[sD].fn.apply(ID[sD].context, nD)
            }
          }
          return !0
        }, vD.prototype.on = function(DD, ED, aD) {
          return kD(this, DD, ED, aD, !1)
        }, vD.prototype.once = function(DD, ED, aD) {
          return kD(this, DD, ED, aD, !0)
        }, vD.prototype.removeListener = function(DD, ED, cD, mD) {
          var kD = aD ? aD + DD : DD;
          if (!this._events[kD]) return this;
          if (!ED) return TD(this, kD), this;
          var vD = this._events[kD];
          if (vD.fn) vD.fn !== ED || mD && !vD.once || cD && vD.context !== cD || TD(this, kD);
          else {
            for (var nD = 0, sD = [], ID = vD.length; nD < ID; nD++)(vD[nD].fn !== ED || mD && !vD[nD].once || cD && vD[nD].context !== cD) && sD.push(vD[nD]);
            sD.length ? this._events[kD] = 1 === sD.length ? sD[0] : sD : TD(this, kD)
          }
          return this
        }, vD.prototype.ly = function(DD) {
          var ED;
          return DD ? (ED = aD ? aD + DD : DD, this._events[ED] && TD(this, ED)) : (this._events = new cD, this._eventsCount = 0), this
        }, vD.prototype.off = vD.prototype.removeListener, vD.prototype.addListener = vD.prototype.on, vD.prefixed = aD, vD.EventEmitter = vD, DD.exports = vD
      }(vD)), vD.exports),
      uD = kD(ID);
    ! function(DD) {
      DD.assertEqual = DD => DD, DD.assertIs = function(DD) {}, DD.assertNever = function(DD) {
        throw new Error
      }, DD.arrayToEnum = DD => {
        const ED = {};
        for (const aD of DD) ED[aD] = aD;
        return ED
      }, DD.getValidEnumValues = ED => {
        const aD = DD.objectKeys(ED).filter((DD => "number" !== typeof ED[ED[DD]])),
          cD = {};
        for (const DD of aD) cD[DD] = ED[DD];
        return DD.objectValues(cD)
      }, DD.objectValues = ED => DD.objectKeys(ED).map((function(DD) {
        return ED[DD]
      })), DD.objectKeys = "function" === typeof Object.keys ? DD => Object.keys(DD) : DD => {
        const ED = [];
        for (const aD in DD) Object.prototype.hasOwnProperty.call(DD, aD) && ED.push(aD);
        return ED
      }, DD.find = (DD, ED) => {
        for (const aD of DD)
          if (ED(aD)) return aD
      }, DD.isInteger = "function" === typeof Number.isInteger ? DD => Number.isInteger(DD) : DD => "number" === typeof DD && isFinite(DD) && Math.floor(DD) === DD, DD.joinValues = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return DD.map((DD => "string" === typeof DD ? `'${DD}'` : DD)).join(ED)
      }, DD.jsonStringifyReplacer = (DD, ED) => "bigint" === typeof ED ? ED.toString() : ED
    }(nD || (nD = {})),
    function(DD) {
      DD.mergeShapes = (DD, ED) => ({
        ...DD,
        ...ED
      })
    }(sD || (sD = {}));
    const yD = nD.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      SD = DD => {
        switch (typeof DD) {
          case "undefined":
            return yD.undefined;
          case "string":
            return yD.string;
          case "number":
            return isNaN(DD) ? yD.nan : yD.number;
          case "boolean":
            return yD.boolean;
          case "function":
            return yD.function;
          case "bigint":
            return yD.bigint;
          case "symbol":
            return yD.symbol;
          case "object":
            return Array.isArray(DD) ? yD.array : null === DD ? yD.null : DD.then && "function" === typeof DD.then && DD.catch && "function" === typeof DD.catch ? yD.promise : "undefined" !== typeof Map && DD instanceof Map ? yD.map : "undefined" !== typeof Set && DD instanceof Set ? yD.set : "undefined" !== typeof Date && DD instanceof Date ? yD.date : yD.object;
          default:
            return yD.unknown
        }
      },
      CD = nD.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class FD extends Error {
      constructor(DD) {
        var ED;
        super(), ED = this, this.issues = [], this.addIssue = DD => {
          this.issues = [...this.issues, DD]
        }, this.addIssues = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          ED.issues = [...ED.issues, ...DD]
        };
        const aD = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, aD) : this.__proto__ = aD, this.name = "ZodError", this.issues = DD
      }
      get errors() {
        return this.issues
      }
      format(DD) {
        const ED = DD || function(DD) {
            return DD.message
          },
          aD = {
            _errors: []
          },
          cD = DD => {
            for (const mD of DD.issues)
              if ("invalid_union" === mD.code) mD.unionErrors.map(cD);
              else if ("invalid_return_type" === mD.code) cD(mD.returnTypeError);
            else if ("invalid_arguments" === mD.code) cD(mD.argumentsError);
            else if (0 === mD.path.length) aD._errors.push(ED(mD));
            else {
              let DD = aD,
                cD = 0;
              for (; cD < mD.path.length;) {
                const aD = mD.path[cD];
                cD === mD.path.length - 1 ? (DD[aD] = DD[aD] || {
                  _errors: []
                }, DD[aD]._errors.push(ED(mD))) : DD[aD] = DD[aD] || {
                  _errors: []
                }, DD = DD[aD], cD++
              }
            }
          };
        return cD(this), aD
      }
      static assert(DD) {
        if (!(DD instanceof FD)) throw new Error(`Not a ZodError: ${DD}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, nD.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DD => DD.message;
        const ED = {},
          aD = [];
        for (const cD of this.issues) cD.path.length > 0 ? (ED[cD.path[0]] = ED[cD.path[0]] || [], ED[cD.path[0]].push(DD(cD))) : aD.push(DD(cD));
        return {
          formErrors: aD,
          fieldErrors: ED
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    FD.create = DD => new FD(DD);
    const jD = (DD, ED) => {
      let aD;
      switch (DD.code) {
        case CD.invalid_type:
          aD = DD.received === yD.undefined ? "Required" : `Expected ${DD.expected}, received ${DD.received}`;
          break;
        case CD.invalid_literal:
          aD = `Invalid literal value, expected ${JSON.stringify(DD.expected,nD.jsonStringifyReplacer)}`;
          break;
        case CD.unrecognized_keys:
          aD = `Unrecognized key(s) in object: ${nD.joinValues(DD.keys,", ")}`;
          break;
        case CD.invalid_union:
          aD = "Invalid input";
          break;
        case CD.invalid_union_discriminator:
          aD = `Invalid discriminator value. Expected ${nD.joinValues(DD.options)}`;
          break;
        case CD.invalid_enum_value:
          aD = `Invalid enum value. Expected ${nD.joinValues(DD.options)}, received '${DD.received}'`;
          break;
        case CD.invalid_arguments:
          aD = "Invalid function arguments";
          break;
        case CD.invalid_return_type:
          aD = "Invalid function return type";
          break;
        case CD.invalid_date:
          aD = "Invalid date";
          break;
        case CD.invalid_string:
          "object" === typeof DD.validation ? "includes" in DD.validation ? (aD = `Invalid input: must include "${DD.validation.includes}"`, "number" === typeof DD.validation.position && (aD = `${aD} at one or more positions greater than or equal to ${DD.validation.position}`)) : "startsWith" in DD.validation ? aD = `Invalid input: must start with "${DD.validation.startsWith}"` : "endsWith" in DD.validation ? aD = `Invalid input: must end with "${DD.validation.endsWith}"` : nD.assertNever(DD.validation) : aD = "regex" !== DD.validation ? `Invalid ${DD.validation}` : "Invalid";
          break;
        case CD.too_small:
          aD = "array" === DD.type ? `Array must contain ${DD.exact?"exactly":DD.inclusive?"at least":"more than"} ${DD.minimum} element(s)` : "string" === DD.type ? `String must contain ${DD.exact?"exactly":DD.inclusive?"at least":"over"} ${DD.minimum} character(s)` : "number" === DD.type ? `Number must be ${DD.exact?"exactly equal to ":DD.inclusive?"greater than or equal to ":"greater than "}${DD.minimum}` : "date" === DD.type ? `Date must be ${DD.exact?"exactly equal to ":DD.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(DD.minimum))}` : "Invalid input";
          break;
        case CD.too_big:
          aD = "array" === DD.type ? `Array must contain ${DD.exact?"exactly":DD.inclusive?"at most":"less than"} ${DD.maximum} element(s)` : "string" === DD.type ? `String must contain ${DD.exact?"exactly":DD.inclusive?"at most":"under"} ${DD.maximum} character(s)` : "number" === DD.type ? `Number must be ${DD.exact?"exactly":DD.inclusive?"less than or equal to":"less than"} ${DD.maximum}` : "bigint" === DD.type ? `BigInt must be ${DD.exact?"exactly":DD.inclusive?"less than or equal to":"less than"} ${DD.maximum}` : "date" === DD.type ? `Date must be ${DD.exact?"exactly":DD.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(DD.maximum))}` : "Invalid input";
          break;
        case CD.custom:
          aD = "Invalid input";
          break;
        case CD.invalid_intersection_types:
          aD = "Intersection results could not be merged";
          break;
        case CD.not_multiple_of:
          aD = `Number must be a multiple of ${DD.multipleOf}`;
          break;
        case CD.not_finite:
          aD = "Number must be finite";
          break;
        default:
          aD = ED.defaultError, nD.assertNever(DD)
      }
      return {
        message: aD
      }
    };
    let VD = jD;

    function eD() {
      return VD
    }
    const bD = DD => {
      const {
        data: ED,
        path: aD,
        errorMaps: cD,
        issueData: mD
      } = DD, kD = [...aD, ...mD.path || []], TD = {
        ...mD,
        path: kD
      };
      if (void 0 !== mD.message) return {
        ...mD,
        path: kD,
        message: mD.message
      };
      let vD = "";
      const nD = cD.filter((DD => !!DD)).slice().reverse();
      for (const sD of nD) vD = sD(TD, {
        data: ED,
        defaultError: vD
      }).message;
      return {
        ...mD,
        path: kD,
        message: vD
      }
    };

    function WD(DD, ED) {
      const aD = eD(),
        cD = bD({
          issueData: ED,
          data: DD.data,
          path: DD.path,
          errorMaps: [DD.common.contextualErrorMap, DD.schemaErrorMap, aD, aD === jD ? void 0 : jD].filter((DD => !!DD))
        });
      DD.common.issues.push(cD)
    }
    class wD {
      constructor() {
        this.value = "valid"
      }
      nH() {
        "valid" === this.value && (this.value = "nH")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(DD, ED) {
        const aD = [];
        for (const cD of ED) {
          if ("aborted" === cD.status) return MD;
          "nH" === cD.status && DD.nH(), aD.push(cD.value)
        }
        return {
          status: DD.value,
          value: aD
        }
      }
      static async mergeObjectAsync(DD, ED) {
        const aD = [];
        for (const cD of ED) {
          const DD = await cD.key,
            ED = await cD.value;
          aD.push({
            key: DD,
            value: ED
          })
        }
        return wD.mergeObjectSync(DD, aD)
      }
      static mergeObjectSync(DD, ED) {
        const aD = {};
        for (const cD of ED) {
          const {
            key: ED,
            value: mD
          } = cD;
          if ("aborted" === ED.status) return MD;
          if ("aborted" === mD.status) return MD;
          "nH" === ED.status && DD.nH(), "nH" === mD.status && DD.nH(), "__proto__" === ED.value || "undefined" === typeof mD.value && !cD.alwaysSet || (aD[ED.value] = mD.value)
        }
        return {
          status: DD.value,
          value: aD
        }
      }
    }
    const MD = Object.freeze({
        status: "aborted"
      }),
      AD = DD => ({
        status: "nH",
        value: DD
      }),
      PD = DD => ({
        status: "valid",
        value: DD
      }),
      ND = DD => "aborted" === DD.status,
      GD = DD => "nH" === DD.status,
      tD = DD => "valid" === DD.status,
      KD = DD => "undefined" !== typeof Promise && DD instanceof Promise;

    function HD(DD, ED, aD, cD) {
      if ("function" === typeof ED ? DD !== ED || !cD : !ED.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return ED.get(DD)
    }

    function QD(DD, ED, aD, cD, mD) {
      if ("function" === typeof ED ? DD !== ED || !mD : !ED.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return ED.set(DD, aD), aD
    }
    var rD, qD, BD;
    "function" === typeof SuppressedError && SuppressedError,
      function(DD) {
        DD.errToObj = DD => "string" === typeof DD ? {
          message: DD
        } : DD || {}, DD.toString = DD => "string" === typeof DD ? DD : null === DD || void 0 === DD ? void 0 : DD.message
      }(rD || (rD = {}));
    class JD {
      constructor(DD, ED, aD, cD) {
        this._cachedPath = [], this.parent = DD, this.data = ED, this._path = aD, this._key = cD
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const RD = (DD, ED) => {
      if (tD(ED)) return {
        success: !0,
        data: ED.value
      };
      if (!DD.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const ED = new FD(DD.common.issues);
          return this._error = ED, this._error
        }
      }
    };

    function XD(DD) {
      if (!DD) return {};
      const {
        errorMap: ED,
        invalid_type_error: aD,
        required_error: cD,
        description: mD
      } = DD;
      if (ED && (aD || cD)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (ED) return {
        errorMap: ED,
        description: mD
      };
      return {
        errorMap: (ED, mD) => {
          var kD, TD;
          const {
            message: vD
          } = DD;
          return "invalid_enum_value" === ED.code ? {
            message: null !== vD && void 0 !== vD ? vD : mD.defaultError
          } : "undefined" === typeof mD.data ? {
            message: null !== (kD = null !== vD && void 0 !== vD ? vD : cD) && void 0 !== kD ? kD : mD.defaultError
          } : "invalid_type" !== ED.code ? {
            message: mD.defaultError
          } : {
            message: null !== (TD = null !== vD && void 0 !== vD ? vD : aD) && void 0 !== TD ? TD : mD.defaultError
          }
        },
        description: mD
      }
    }
    class oD {
      constructor(DD) {
        this.spa = this.safeParseAsync, this._def = DD, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(DD) {
        return SD(DD.data)
      }
      _getOrReturnCtx(DD, ED) {
        return ED || {
          common: DD.parent.common,
          data: DD.data,
          parsedType: SD(DD.data),
          schemaErrorMap: this._def.errorMap,
          path: DD.path,
          parent: DD.parent
        }
      }
      _processInputParams(DD) {
        return {
          status: new wD,
          ctx: {
            common: DD.parent.common,
            data: DD.data,
            parsedType: SD(DD.data),
            schemaErrorMap: this._def.errorMap,
            path: DD.path,
            parent: DD.parent
          }
        }
      }
      _parseSync(DD) {
        const ED = this._parse(DD);
        if (KD(ED)) throw new Error("Synchronous parse encountered promise.");
        return ED
      }
      _parseAsync(DD) {
        const ED = this._parse(DD);
        return Promise.resolve(ED)
      }
      parse(DD, ED) {
        const aD = this.safeParse(DD, ED);
        if (aD.success) return aD.data;
        throw aD.error
      }
      safeParse(DD, ED) {
        var aD;
        const cD = {
            common: {
              issues: [],
              async: null !== (aD = null === ED || void 0 === ED ? void 0 : ED.async) && void 0 !== aD && aD,
              contextualErrorMap: null === ED || void 0 === ED ? void 0 : ED.errorMap
            },
            path: (null === ED || void 0 === ED ? void 0 : ED.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: DD,
            parsedType: SD(DD)
          },
          mD = this._parseSync({
            data: DD,
            path: cD.path,
            parent: cD
          });
        return RD(cD, mD)
      }
      async parseAsync(DD, ED) {
        const aD = await this.safeParseAsync(DD, ED);
        if (aD.success) return aD.data;
        throw aD.error
      }
      async safeParseAsync(DD, ED) {
        const aD = {
            common: {
              issues: [],
              contextualErrorMap: null === ED || void 0 === ED ? void 0 : ED.errorMap,
              async: !0
            },
            path: (null === ED || void 0 === ED ? void 0 : ED.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: DD,
            parsedType: SD(DD)
          },
          cD = this._parse({
            data: DD,
            path: aD.path,
            parent: aD
          }),
          mD = await (KD(cD) ? cD : Promise.resolve(cD));
        return RD(aD, mD)
      }
      refine(DD, ED) {
        const aD = DD => "string" === typeof ED || "undefined" === typeof ED ? {
          message: ED
        } : "function" === typeof ED ? ED(DD) : ED;
        return this._refinement(((ED, cD) => {
          const mD = DD(ED),
            kD = () => cD.addIssue({
              code: CD.custom,
              ...aD(ED)
            });
          return "undefined" !== typeof Promise && mD instanceof Promise ? mD.then((DD => !!DD || (kD(), !1))) : !!mD || (kD(), !1)
        }))
      }
      refinement(DD, ED) {
        return this._refinement(((aD, cD) => !!DD(aD) || (cD.addIssue("function" === typeof ED ? ED(aD, cD) : ED), !1)))
      }
      _refinement(DD) {
        return new JE({
          schema: this,
          typeName: UE.ZodEffects,
          effect: {
            type: "refinement",
            refinement: DD
          }
        })
      }
      superRefine(DD) {
        return this._refinement(DD)
      }
      optional() {
        return RE.create(this, this._def)
      }
      nullable() {
        return XE.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return FE.create(this, this._def)
      }
      promise() {
        return BE.create(this, this._def)
      }
      or(DD) {
        return eE.create([this, DD], this._def)
      }
      and(DD) {
        return ME.create(this, DD, this._def)
      }
      transform(DD) {
        return new JE({
          ...XD(this._def),
          schema: this,
          typeName: UE.ZodEffects,
          effect: {
            type: "transform",
            transform: DD
          }
        })
      }
      default (DD) {
        const ED = "function" === typeof DD ? DD : () => DD;
        return new oE({
          ...XD(this._def),
          innerType: this,
          defaultValue: ED,
          typeName: UE.ZodDefault
        })
      }
      brand() {
        return new zE({
          typeName: UE.ZodBranded,
          type: this,
          ...XD(this._def)
        })
      } catch (DD) {
        const ED = "function" === typeof DD ? DD : () => DD;
        return new LE({
          ...XD(this._def),
          innerType: this,
          catchValue: ED,
          typeName: UE.ZodCatch
        })
      }
      describe(DD) {
        return new(0, this.constructor)({
          ...this._def,
          description: DD
        })
      }
      pipe(DD) {
        return fE.create(this, DD)
      }
      readonly() {
        return lE.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const LD = /^c[^\s-]{8,}$/i,
      xD = /^[0-9a-z]+$/,
      iD = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      zD = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      fD = /^[a-z0-9_-]{21}$/i,
      lD = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      hD = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let YD;
    const UD = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      pD = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      gD = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      ZD = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      OD = new RegExp(`^${ZD}$`);

    function dD(DD) {
      let ED = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return DD.precision ? ED = `${ED}\\.\\d{${DD.precision}}` : null == DD.precision && (ED = `${ED}(\\.\\d+)?`), ED
    }

    function DE(DD) {
      let ED = `${ZD}T${dD(DD)}`;
      const aD = [];
      return aD.push(DD.local ? "Z?" : "Z"), DD.offset && aD.push("([+-]\\d{2}:?\\d{2})"), ED = `${ED}(${aD.join("|")})`, new RegExp(`^${ED}$`)
    }

    function EE(DD, ED) {
      return !("v4" !== ED && ED || !UD.test(DD)) || !("v6" !== ED && ED || !pD.test(DD))
    }
    class aE extends oD {
      _parse(DD) {
        this._def.coerce && (DD.data = String(DD.data));
        if (this._getType(DD) !== yD.string) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.string,
            received: ED.parsedType
          }), MD
        }
        const ED = new wD;
        let aD;
        for (const mD of this._def.checks)
          if ("min" === mD.kind) DD.data.length < mD.value && (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
            code: CD.too_small,
            minimum: mD.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: mD.message
          }), ED.nH());
          else if ("max" === mD.kind) DD.data.length > mD.value && (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          code: CD.too_big,
          maximum: mD.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: mD.message
        }), ED.nH());
        else if ("length" === mD.kind) {
          const cD = DD.data.length > mD.value,
            kD = DD.data.length < mD.value;
          (cD || kD) && (aD = this._getOrReturnCtx(DD, aD), cD ? WD(aD, {
            code: CD.too_big,
            maximum: mD.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: mD.message
          }) : kD && WD(aD, {
            code: CD.too_small,
            minimum: mD.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: mD.message
          }), ED.nH())
        } else if ("email" === mD.kind) hD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "email",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("emoji" === mD.kind) YD || (YD = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), YD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "emoji",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("uuid" === mD.kind) zD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "uuid",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("nanoid" === mD.kind) fD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "nanoid",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("cuid" === mD.kind) LD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "cuid",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("cuid2" === mD.kind) xD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "cuid2",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("ulid" === mD.kind) iD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "ulid",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH());
        else if ("url" === mD.kind) try {
          new URL(DD.data)
        } catch (cD) {
          aD = this._getOrReturnCtx(DD, aD), WD(aD, {
            validation: "url",
            code: CD.invalid_string,
            message: mD.message
          }), ED.nH()
        } else if ("regex" === mD.kind) {
          mD.regex.lastIndex = 0;
          mD.regex.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
            validation: "regex",
            code: CD.invalid_string,
            message: mD.message
          }), ED.nH())
        } else if ("trim" === mD.kind) DD.data = DD.data.trim();
        else if ("includes" === mD.kind) DD.data.includes(mD.value, mD.position) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          code: CD.invalid_string,
          validation: {
            includes: mD.value,
            position: mD.position
          },
          message: mD.message
        }), ED.nH());
        else if ("toLowerCase" === mD.kind) DD.data = DD.data.toLowerCase();
        else if ("toUpperCase" === mD.kind) DD.data = DD.data.toUpperCase();
        else if ("startsWith" === mD.kind) DD.data.startsWith(mD.value) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          code: CD.invalid_string,
          validation: {
            startsWith: mD.value
          },
          message: mD.message
        }), ED.nH());
        else if ("endsWith" === mD.kind) DD.data.endsWith(mD.value) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          code: CD.invalid_string,
          validation: {
            endsWith: mD.value
          },
          message: mD.message
        }), ED.nH());
        else if ("datetime" === mD.kind) {
          DE(mD).test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
            code: CD.invalid_string,
            validation: "datetime",
            message: mD.message
          }), ED.nH())
        } else if ("date" === mD.kind) {
          OD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
            code: CD.invalid_string,
            validation: "date",
            message: mD.message
          }), ED.nH())
        } else if ("time" === mD.kind) {
          new RegExp(`^${dD(mD)}$`).test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
            code: CD.invalid_string,
            validation: "time",
            message: mD.message
          }), ED.nH())
        } else "duration" === mD.kind ? lD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "duration",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH()) : "ip" === mD.kind ? EE(DD.data, mD.version) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "ip",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH()) : "base64" === mD.kind ? gD.test(DD.data) || (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          validation: "base64",
          code: CD.invalid_string,
          message: mD.message
        }), ED.nH()) : nD.assertNever(mD);
        return {
          status: ED.value,
          value: DD.data
        }
      }
      _regex(DD, ED, aD) {
        return this.refinement((ED => DD.test(ED)), {
          validation: ED,
          code: CD.invalid_string,
          ...rD.errToObj(aD)
        })
      }
      _addCheck(DD) {
        return new aE({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      email(DD) {
        return this._addCheck({
          kind: "email",
          ...rD.errToObj(DD)
        })
      }
      url(DD) {
        return this._addCheck({
          kind: "url",
          ...rD.errToObj(DD)
        })
      }
      emoji(DD) {
        return this._addCheck({
          kind: "emoji",
          ...rD.errToObj(DD)
        })
      }
      uuid(DD) {
        return this._addCheck({
          kind: "uuid",
          ...rD.errToObj(DD)
        })
      }
      nanoid(DD) {
        return this._addCheck({
          kind: "nanoid",
          ...rD.errToObj(DD)
        })
      }
      cuid(DD) {
        return this._addCheck({
          kind: "cuid",
          ...rD.errToObj(DD)
        })
      }
      cuid2(DD) {
        return this._addCheck({
          kind: "cuid2",
          ...rD.errToObj(DD)
        })
      }
      ulid(DD) {
        return this._addCheck({
          kind: "ulid",
          ...rD.errToObj(DD)
        })
      }
      base64(DD) {
        return this._addCheck({
          kind: "base64",
          ...rD.errToObj(DD)
        })
      }
      ip(DD) {
        return this._addCheck({
          kind: "ip",
          ...rD.errToObj(DD)
        })
      }
      datetime(DD) {
        var ED, aD;
        return "string" === typeof DD ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: DD
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === DD || void 0 === DD ? void 0 : DD.precision) ? null : null === DD || void 0 === DD ? void 0 : DD.precision,
          offset: null !== (ED = null === DD || void 0 === DD ? void 0 : DD.offset) && void 0 !== ED && ED,
          local: null !== (aD = null === DD || void 0 === DD ? void 0 : DD.local) && void 0 !== aD && aD,
          ...rD.errToObj(null === DD || void 0 === DD ? void 0 : DD.message)
        })
      }
      date(DD) {
        return this._addCheck({
          kind: "date",
          message: DD
        })
      }
      time(DD) {
        return "string" === typeof DD ? this._addCheck({
          kind: "time",
          precision: null,
          message: DD
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === DD || void 0 === DD ? void 0 : DD.precision) ? null : null === DD || void 0 === DD ? void 0 : DD.precision,
          ...rD.errToObj(null === DD || void 0 === DD ? void 0 : DD.message)
        })
      }
      duration(DD) {
        return this._addCheck({
          kind: "duration",
          ...rD.errToObj(DD)
        })
      }
      regex(DD, ED) {
        return this._addCheck({
          kind: "regex",
          regex: DD,
          ...rD.errToObj(ED)
        })
      }
      includes(DD, ED) {
        return this._addCheck({
          kind: "includes",
          value: DD,
          position: null === ED || void 0 === ED ? void 0 : ED.position,
          ...rD.errToObj(null === ED || void 0 === ED ? void 0 : ED.message)
        })
      }
      startsWith(DD, ED) {
        return this._addCheck({
          kind: "startsWith",
          value: DD,
          ...rD.errToObj(ED)
        })
      }
      endsWith(DD, ED) {
        return this._addCheck({
          kind: "endsWith",
          value: DD,
          ...rD.errToObj(ED)
        })
      }
      min(DD, ED) {
        return this._addCheck({
          kind: "min",
          value: DD,
          ...rD.errToObj(ED)
        })
      }
      max(DD, ED) {
        return this._addCheck({
          kind: "max",
          value: DD,
          ...rD.errToObj(ED)
        })
      }
      length(DD, ED) {
        return this._addCheck({
          kind: "length",
          value: DD,
          ...rD.errToObj(ED)
        })
      }
      nonempty(DD) {
        return this.min(1, rD.errToObj(DD))
      }
      trim() {
        return new aE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new aE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new aE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((DD => "datetime" === DD.kind))
      }
      get isDate() {
        return !!this._def.checks.find((DD => "date" === DD.kind))
      }
      get isTime() {
        return !!this._def.checks.find((DD => "time" === DD.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((DD => "duration" === DD.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((DD => "email" === DD.kind))
      }
      get isURL() {
        return !!this._def.checks.find((DD => "url" === DD.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((DD => "emoji" === DD.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((DD => "uuid" === DD.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((DD => "nanoid" === DD.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((DD => "cuid" === DD.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((DD => "cuid2" === DD.kind))
      }
      get isULID() {
        return !!this._def.checks.find((DD => "ulid" === DD.kind))
      }
      get isIP() {
        return !!this._def.checks.find((DD => "ip" === DD.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((DD => "base64" === DD.kind))
      }
      get minLength() {
        let DD = null;
        for (const ED of this._def.checks) "min" === ED.kind && (null === DD || ED.value > DD) && (DD = ED.value);
        return DD
      }
      get maxLength() {
        let DD = null;
        for (const ED of this._def.checks) "max" === ED.kind && (null === DD || ED.value < DD) && (DD = ED.value);
        return DD
      }
    }

    function cE(DD, ED) {
      const aD = (DD.toString().split(".")[1] || "").length,
        cD = (ED.toString().split(".")[1] || "").length,
        mD = aD > cD ? aD : cD;
      return parseInt(DD.toFixed(mD).replace(".", "")) % parseInt(ED.toFixed(mD).replace(".", "")) / Math.pow(10, mD)
    }
    aE.create = DD => {
      var ED;
      return new aE({
        checks: [],
        typeName: UE.ZodString,
        coerce: null !== (ED = null === DD || void 0 === DD ? void 0 : DD.coerce) && void 0 !== ED && ED,
        ...XD(DD)
      })
    };
    class mE extends oD {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(DD) {
        this._def.coerce && (DD.data = Number(DD.data));
        if (this._getType(DD) !== yD.number) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.number,
            received: ED.parsedType
          }), MD
        }
        let ED;
        const aD = new wD;
        for (const cD of this._def.checks)
          if ("int" === cD.kind) nD.isInteger(DD.data) || (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
            code: CD.invalid_type,
            expected: "integer",
            received: "float",
            message: cD.message
          }), aD.nH());
          else if ("min" === cD.kind) {
          (cD.inclusive ? DD.data < cD.value : DD.data <= cD.value) && (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
            code: CD.too_small,
            minimum: cD.value,
            type: "number",
            inclusive: cD.inclusive,
            exact: !1,
            message: cD.message
          }), aD.nH())
        } else if ("max" === cD.kind) {
          (cD.inclusive ? DD.data > cD.value : DD.data >= cD.value) && (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
            code: CD.too_big,
            maximum: cD.value,
            type: "number",
            inclusive: cD.inclusive,
            exact: !1,
            message: cD.message
          }), aD.nH())
        } else "multipleOf" === cD.kind ? 0 !== cE(DD.data, cD.value) && (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
          code: CD.not_multiple_of,
          multipleOf: cD.value,
          message: cD.message
        }), aD.nH()) : "finite" === cD.kind ? Number.isFinite(DD.data) || (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
          code: CD.not_finite,
          message: cD.message
        }), aD.nH()) : nD.assertNever(cD);
        return {
          status: aD.value,
          value: DD.data
        }
      }
      gte(DD, ED) {
        return this.setLimit("min", DD, !0, rD.toString(ED))
      }
      gt(DD, ED) {
        return this.setLimit("min", DD, !1, rD.toString(ED))
      }
      lte(DD, ED) {
        return this.setLimit("max", DD, !0, rD.toString(ED))
      }
      lt(DD, ED) {
        return this.setLimit("max", DD, !1, rD.toString(ED))
      }
      setLimit(DD, ED, aD, cD) {
        return new mE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: DD,
            value: ED,
            inclusive: aD,
            message: rD.toString(cD)
          }]
        })
      }
      _addCheck(DD) {
        return new mE({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      int(DD) {
        return this._addCheck({
          kind: "int",
          message: rD.toString(DD)
        })
      }
      positive(DD) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: rD.toString(DD)
        })
      }
      negative(DD) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: rD.toString(DD)
        })
      }
      nonpositive(DD) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: rD.toString(DD)
        })
      }
      nonnegative(DD) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: rD.toString(DD)
        })
      }
      multipleOf(DD, ED) {
        return this._addCheck({
          kind: "multipleOf",
          value: DD,
          message: rD.toString(ED)
        })
      }
      finite(DD) {
        return this._addCheck({
          kind: "finite",
          message: rD.toString(DD)
        })
      }
      safe(DD) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: rD.toString(DD)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: rD.toString(DD)
        })
      }
      get minValue() {
        let DD = null;
        for (const ED of this._def.checks) "min" === ED.kind && (null === DD || ED.value > DD) && (DD = ED.value);
        return DD
      }
      get maxValue() {
        let DD = null;
        for (const ED of this._def.checks) "max" === ED.kind && (null === DD || ED.value < DD) && (DD = ED.value);
        return DD
      }
      get isInt() {
        return !!this._def.checks.find((DD => "int" === DD.kind || "multipleOf" === DD.kind && nD.isInteger(DD.value)))
      }
      get isFinite() {
        let DD = null,
          ED = null;
        for (const aD of this._def.checks) {
          if ("finite" === aD.kind || "int" === aD.kind || "multipleOf" === aD.kind) return !0;
          "min" === aD.kind ? (null === ED || aD.value > ED) && (ED = aD.value) : "max" === aD.kind && (null === DD || aD.value < DD) && (DD = aD.value)
        }
        return Number.isFinite(ED) && Number.isFinite(DD)
      }
    }
    mE.create = DD => new mE({
      checks: [],
      typeName: UE.ZodNumber,
      coerce: (null === DD || void 0 === DD ? void 0 : DD.coerce) || !1,
      ...XD(DD)
    });
    class kE extends oD {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(DD) {
        this._def.coerce && (DD.data = BigInt(DD.data));
        if (this._getType(DD) !== yD.bigint) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.bigint,
            received: ED.parsedType
          }), MD
        }
        let ED;
        const aD = new wD;
        for (const cD of this._def.checks)
          if ("min" === cD.kind) {
            (cD.inclusive ? DD.data < cD.value : DD.data <= cD.value) && (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
              code: CD.too_small,
              type: "bigint",
              minimum: cD.value,
              inclusive: cD.inclusive,
              message: cD.message
            }), aD.nH())
          } else if ("max" === cD.kind) {
          (cD.inclusive ? DD.data > cD.value : DD.data >= cD.value) && (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
            code: CD.too_big,
            type: "bigint",
            maximum: cD.value,
            inclusive: cD.inclusive,
            message: cD.message
          }), aD.nH())
        } else "multipleOf" === cD.kind ? DD.data % cD.value !== BigInt(0) && (ED = this._getOrReturnCtx(DD, ED), WD(ED, {
          code: CD.not_multiple_of,
          multipleOf: cD.value,
          message: cD.message
        }), aD.nH()) : nD.assertNever(cD);
        return {
          status: aD.value,
          value: DD.data
        }
      }
      gte(DD, ED) {
        return this.setLimit("min", DD, !0, rD.toString(ED))
      }
      gt(DD, ED) {
        return this.setLimit("min", DD, !1, rD.toString(ED))
      }
      lte(DD, ED) {
        return this.setLimit("max", DD, !0, rD.toString(ED))
      }
      lt(DD, ED) {
        return this.setLimit("max", DD, !1, rD.toString(ED))
      }
      setLimit(DD, ED, aD, cD) {
        return new kE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: DD,
            value: ED,
            inclusive: aD,
            message: rD.toString(cD)
          }]
        })
      }
      _addCheck(DD) {
        return new kE({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      positive(DD) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: rD.toString(DD)
        })
      }
      negative(DD) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: rD.toString(DD)
        })
      }
      nonpositive(DD) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: rD.toString(DD)
        })
      }
      nonnegative(DD) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: rD.toString(DD)
        })
      }
      multipleOf(DD, ED) {
        return this._addCheck({
          kind: "multipleOf",
          value: DD,
          message: rD.toString(ED)
        })
      }
      get minValue() {
        let DD = null;
        for (const ED of this._def.checks) "min" === ED.kind && (null === DD || ED.value > DD) && (DD = ED.value);
        return DD
      }
      get maxValue() {
        let DD = null;
        for (const ED of this._def.checks) "max" === ED.kind && (null === DD || ED.value < DD) && (DD = ED.value);
        return DD
      }
    }
    kE.create = DD => {
      var ED;
      return new kE({
        checks: [],
        typeName: UE.ZodBigInt,
        coerce: null !== (ED = null === DD || void 0 === DD ? void 0 : DD.coerce) && void 0 !== ED && ED,
        ...XD(DD)
      })
    };
    class TE extends oD {
      _parse(DD) {
        this._def.coerce && (DD.data = Boolean(DD.data));
        if (this._getType(DD) !== yD.boolean) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.boolean,
            received: ED.parsedType
          }), MD
        }
        return PD(DD.data)
      }
    }
    TE.create = DD => new TE({
      typeName: UE.ZodBoolean,
      coerce: (null === DD || void 0 === DD ? void 0 : DD.coerce) || !1,
      ...XD(DD)
    });
    class vE extends oD {
      _parse(DD) {
        this._def.coerce && (DD.data = new Date(DD.data));
        if (this._getType(DD) !== yD.date) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.date,
            received: ED.parsedType
          }), MD
        }
        if (isNaN(DD.data.getTime())) {
          return WD(this._getOrReturnCtx(DD), {
            code: CD.invalid_date
          }), MD
        }
        const ED = new wD;
        let aD;
        for (const cD of this._def.checks) "min" === cD.kind ? DD.data.getTime() < cD.value && (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          code: CD.too_small,
          message: cD.message,
          inclusive: !0,
          exact: !1,
          minimum: cD.value,
          type: "date"
        }), ED.nH()) : "max" === cD.kind ? DD.data.getTime() > cD.value && (aD = this._getOrReturnCtx(DD, aD), WD(aD, {
          code: CD.too_big,
          message: cD.message,
          inclusive: !0,
          exact: !1,
          maximum: cD.value,
          type: "date"
        }), ED.nH()) : nD.assertNever(cD);
        return {
          status: ED.value,
          value: new Date(DD.data.getTime())
        }
      }
      _addCheck(DD) {
        return new vE({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      min(DD, ED) {
        return this._addCheck({
          kind: "min",
          value: DD.getTime(),
          message: rD.toString(ED)
        })
      }
      max(DD, ED) {
        return this._addCheck({
          kind: "max",
          value: DD.getTime(),
          message: rD.toString(ED)
        })
      }
      get minDate() {
        let DD = null;
        for (const ED of this._def.checks) "min" === ED.kind && (null === DD || ED.value > DD) && (DD = ED.value);
        return null != DD ? new Date(DD) : null
      }
      get maxDate() {
        let DD = null;
        for (const ED of this._def.checks) "max" === ED.kind && (null === DD || ED.value < DD) && (DD = ED.value);
        return null != DD ? new Date(DD) : null
      }
    }
    vE.create = DD => new vE({
      checks: [],
      coerce: (null === DD || void 0 === DD ? void 0 : DD.coerce) || !1,
      typeName: UE.ZodDate,
      ...XD(DD)
    });
    class nE extends oD {
      _parse(DD) {
        if (this._getType(DD) !== yD.symbol) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.symbol,
            received: ED.parsedType
          }), MD
        }
        return PD(DD.data)
      }
    }
    nE.create = DD => new nE({
      typeName: UE.ZodSymbol,
      ...XD(DD)
    });
    class sE extends oD {
      _parse(DD) {
        if (this._getType(DD) !== yD.undefined) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.undefined,
            received: ED.parsedType
          }), MD
        }
        return PD(DD.data)
      }
    }
    sE.create = DD => new sE({
      typeName: UE.ZodUndefined,
      ...XD(DD)
    });
    class IE extends oD {
      _parse(DD) {
        if (this._getType(DD) !== yD.null) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.null,
            received: ED.parsedType
          }), MD
        }
        return PD(DD.data)
      }
    }
    IE.create = DD => new IE({
      typeName: UE.ZodNull,
      ...XD(DD)
    });
    class uE extends oD {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(DD) {
        return PD(DD.data)
      }
    }
    uE.create = DD => new uE({
      typeName: UE.ZodAny,
      ...XD(DD)
    });
    class yE extends oD {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(DD) {
        return PD(DD.data)
      }
    }
    yE.create = DD => new yE({
      typeName: UE.ZodUnknown,
      ...XD(DD)
    });
    class SE extends oD {
      _parse(DD) {
        const ED = this._getOrReturnCtx(DD);
        return WD(ED, {
          code: CD.invalid_type,
          expected: yD.never,
          received: ED.parsedType
        }), MD
      }
    }
    SE.create = DD => new SE({
      typeName: UE.ZodNever,
      ...XD(DD)
    });
    class CE extends oD {
      _parse(DD) {
        if (this._getType(DD) !== yD.undefined) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.void,
            received: ED.parsedType
          }), MD
        }
        return PD(DD.data)
      }
    }
    CE.create = DD => new CE({
      typeName: UE.ZodVoid,
      ...XD(DD)
    });
    class FE extends oD {
      _parse(DD) {
        const {
          ctx: ED,
          status: aD
        } = this._processInputParams(DD), cD = this._def;
        if (ED.parsedType !== yD.array) return WD(ED, {
          code: CD.invalid_type,
          expected: yD.array,
          received: ED.parsedType
        }), MD;
        if (null !== cD.exactLength) {
          const DD = ED.data.length > cD.exactLength.value,
            mD = ED.data.length < cD.exactLength.value;
          (DD || mD) && (WD(ED, {
            code: DD ? CD.too_big : CD.too_small,
            minimum: mD ? cD.exactLength.value : void 0,
            maximum: DD ? cD.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: cD.exactLength.message
          }), aD.nH())
        }
        if (null !== cD.minLength && ED.data.length < cD.minLength.value && (WD(ED, {
            code: CD.too_small,
            minimum: cD.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: cD.minLength.message
          }), aD.nH()), null !== cD.maxLength && ED.data.length > cD.maxLength.value && (WD(ED, {
            code: CD.too_big,
            maximum: cD.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: cD.maxLength.message
          }), aD.nH()), ED.common.async) return Promise.all([...ED.data].map(((DD, aD) => cD.type._parseAsync(new JD(ED, DD, ED.path, aD))))).then((DD => wD.mergeArray(aD, DD)));
        const mD = [...ED.data].map(((DD, aD) => cD.type._parseSync(new JD(ED, DD, ED.path, aD))));
        return wD.mergeArray(aD, mD)
      }
      get element() {
        return this._def.type
      }
      min(DD, ED) {
        return new FE({
          ...this._def,
          minLength: {
            value: DD,
            message: rD.toString(ED)
          }
        })
      }
      max(DD, ED) {
        return new FE({
          ...this._def,
          maxLength: {
            value: DD,
            message: rD.toString(ED)
          }
        })
      }
      length(DD, ED) {
        return new FE({
          ...this._def,
          exactLength: {
            value: DD,
            message: rD.toString(ED)
          }
        })
      }
      nonempty(DD) {
        return this.min(1, DD)
      }
    }

    function jE(DD) {
      if (DD instanceof VE) {
        const ED = {};
        for (const aD in DD.shape) {
          const cD = DD.shape[aD];
          ED[aD] = RE.create(jE(cD))
        }
        return new VE({
          ...DD._def,
          shape: () => ED
        })
      }
      return DD instanceof FE ? new FE({
        ...DD._def,
        type: jE(DD.element)
      }) : DD instanceof RE ? RE.create(jE(DD.unwrap())) : DD instanceof XE ? XE.create(jE(DD.unwrap())) : DD instanceof AE ? AE.create(DD.items.map((DD => jE(DD)))) : DD
    }
    FE.create = (DD, ED) => new FE({
      type: DD,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: UE.ZodArray,
      ...XD(ED)
    });
    class VE extends oD {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const DD = this._def.shape(),
          ED = nD.objectKeys(DD);
        return this._cached = {
          shape: DD,
          keys: ED
        }
      }
      _parse(DD) {
        if (this._getType(DD) !== yD.object) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.object,
            received: ED.parsedType
          }), MD
        }
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD), {
          shape: cD,
          keys: mD
        } = this._getCached(), kD = [];
        if (!(this._def.catchall instanceof SE && "strip" === this._def.unknownKeys))
          for (const vD in aD.data) mD.includes(vD) || kD.push(vD);
        const TD = [];
        for (const vD of mD) {
          const DD = cD[vD],
            ED = aD.data[vD];
          TD.push({
            key: {
              status: "valid",
              value: vD
            },
            value: DD._parse(new JD(aD, ED, aD.path, vD)),
            alwaysSet: vD in aD.data
          })
        }
        if (this._def.catchall instanceof SE) {
          const DD = this._def.unknownKeys;
          if ("passthrough" === DD)
            for (const ED of kD) TD.push({
              key: {
                status: "valid",
                value: ED
              },
              value: {
                status: "valid",
                value: aD.data[ED]
              }
            });
          else if ("strict" === DD) kD.length > 0 && (WD(aD, {
            code: CD.unrecognized_keys,
            keys: kD
          }), ED.nH());
          else if ("strip" !== DD) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const DD = this._def.catchall;
          for (const ED of kD) {
            const cD = aD.data[ED];
            TD.push({
              key: {
                status: "valid",
                value: ED
              },
              value: DD._parse(new JD(aD, cD, aD.path, ED)),
              alwaysSet: ED in aD.data
            })
          }
        }
        return aD.common.async ? Promise.resolve().then((async () => {
          const DD = [];
          for (const ED of TD) {
            const aD = await ED.key,
              cD = await ED.value;
            DD.push({
              key: aD,
              value: cD,
              alwaysSet: ED.alwaysSet
            })
          }
          return DD
        })).then((DD => wD.mergeObjectSync(ED, DD))) : wD.mergeObjectSync(ED, TD)
      }
      get shape() {
        return this._def.shape()
      }
      strict(DD) {
        return rD.errToObj, new VE({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== DD ? {
            errorMap: (ED, aD) => {
              var cD, mD, kD, TD;
              const vD = null !== (kD = null === (mD = (cD = this._def).errorMap) || void 0 === mD ? void 0 : mD.call(cD, ED, aD).message) && void 0 !== kD ? kD : aD.defaultError;
              return "unrecognized_keys" === ED.code ? {
                message: null !== (TD = rD.errToObj(DD).message) && void 0 !== TD ? TD : vD
              } : {
                message: vD
              }
            }
          } : {}
        })
      }
      strip() {
        return new VE({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new VE({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(DD) {
        return new VE({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...DD
          })
        })
      }
      merge(DD) {
        return new VE({
          unknownKeys: DD._def.unknownKeys,
          catchall: DD._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...DD._def.shape()
          }),
          typeName: UE.ZodObject
        })
      }
      setKey(DD, ED) {
        return this.augment({
          [DD]: ED
        })
      }
      catchall(DD) {
        return new VE({
          ...this._def,
          catchall: DD
        })
      }
      OC(DD) {
        const ED = {};
        return nD.objectKeys(DD).forEach((aD => {
          DD[aD] && this.shape[aD] && (ED[aD] = this.shape[aD])
        })), new VE({
          ...this._def,
          shape: () => ED
        })
      }
      omit(DD) {
        const ED = {};
        return nD.objectKeys(this.shape).forEach((aD => {
          DD[aD] || (ED[aD] = this.shape[aD])
        })), new VE({
          ...this._def,
          shape: () => ED
        })
      }
      deepPartial() {
        return jE(this)
      }
      partial(DD) {
        const ED = {};
        return nD.objectKeys(this.shape).forEach((aD => {
          const cD = this.shape[aD];
          DD && !DD[aD] ? ED[aD] = cD : ED[aD] = cD.optional()
        })), new VE({
          ...this._def,
          shape: () => ED
        })
      }
      required(DD) {
        const ED = {};
        return nD.objectKeys(this.shape).forEach((aD => {
          if (DD && !DD[aD]) ED[aD] = this.shape[aD];
          else {
            let DD = this.shape[aD];
            for (; DD instanceof RE;) DD = DD._def.innerType;
            ED[aD] = DD
          }
        })), new VE({
          ...this._def,
          shape: () => ED
        })
      }
      keyof() {
        return QE(nD.objectKeys(this.shape))
      }
    }
    VE.create = (DD, ED) => new VE({
      shape: () => DD,
      unknownKeys: "strip",
      catchall: SE.create(),
      typeName: UE.ZodObject,
      ...XD(ED)
    }), VE.strictCreate = (DD, ED) => new VE({
      shape: () => DD,
      unknownKeys: "strict",
      catchall: SE.create(),
      typeName: UE.ZodObject,
      ...XD(ED)
    }), VE.lazycreate = (DD, ED) => new VE({
      shape: DD,
      unknownKeys: "strip",
      catchall: SE.create(),
      typeName: UE.ZodObject,
      ...XD(ED)
    });
    class eE extends oD {
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD), aD = this._def.options;
        if (ED.common.async) return Promise.all(aD.map((async DD => {
          const aD = {
            ...ED,
            common: {
              ...ED.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await DD._parseAsync({
              data: ED.data,
              path: ED.path,
              parent: aD
            }),
            ctx: aD
          }
        }))).then((function(DD) {
          for (const ED of DD)
            if ("valid" === ED.result.status) return ED.result;
          for (const cD of DD)
            if ("nH" === cD.result.status) return ED.common.issues.push(...cD.ctx.common.issues), cD.result;
          const aD = DD.map((DD => new FD(DD.ctx.common.issues)));
          return WD(ED, {
            code: CD.invalid_union,
            unionErrors: aD
          }), MD
        }));
        {
          let DD;
          const cD = [];
          for (const kD of aD) {
            const aD = {
                ...ED,
                common: {
                  ...ED.common,
                  issues: []
                },
                parent: null
              },
              mD = kD._parseSync({
                data: ED.data,
                path: ED.path,
                parent: aD
              });
            if ("valid" === mD.status) return mD;
            "nH" !== mD.status || DD || (DD = {
              result: mD,
              ctx: aD
            }), aD.common.issues.length && cD.push(aD.common.issues)
          }
          if (DD) return ED.common.issues.push(...DD.ctx.common.issues), DD.result;
          const mD = cD.map((DD => new FD(DD)));
          return WD(ED, {
            code: CD.invalid_union,
            unionErrors: mD
          }), MD
        }
      }
      get options() {
        return this._def.options
      }
    }
    eE.create = (DD, ED) => new eE({
      options: DD,
      typeName: UE.ZodUnion,
      ...XD(ED)
    });
    const bE = DD => DD instanceof KE ? bE(DD.schema) : DD instanceof JE ? bE(DD.innerType()) : DD instanceof HE ? [DD.value] : DD instanceof rE ? DD.options : DD instanceof qE ? nD.objectValues(DD.enum) : DD instanceof oE ? bE(DD._def.innerType) : DD instanceof sE ? [void 0] : DD instanceof IE ? [null] : DD instanceof RE ? [void 0, ...bE(DD.unwrap())] : DD instanceof XE ? [null, ...bE(DD.unwrap())] : DD instanceof zE || DD instanceof lE ? bE(DD.unwrap()) : DD instanceof LE ? bE(DD._def.innerType) : [];
    class WE extends oD {
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD);
        if (ED.parsedType !== yD.object) return WD(ED, {
          code: CD.invalid_type,
          expected: yD.object,
          received: ED.parsedType
        }), MD;
        const aD = this.discriminator,
          cD = ED.data[aD],
          mD = this.optionsMap.get(cD);
        return mD ? ED.common.async ? mD._parseAsync({
          data: ED.data,
          path: ED.path,
          parent: ED
        }) : mD._parseSync({
          data: ED.data,
          path: ED.path,
          parent: ED
        }) : (WD(ED, {
          code: CD.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [aD]
        }), MD)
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
      static create(DD, ED, aD) {
        const cD = new Map;
        for (const mD of ED) {
          const ED = bE(mD.shape[DD]);
          if (!ED.length) throw new Error(`A discriminator value for key \`${DD}\` could not be extracted from all schema options`);
          for (const aD of ED) {
            if (cD.has(aD)) throw new Error(`Discriminator property ${String(DD)} has duplicate value ${String(aD)}`);
            cD.set(aD, mD)
          }
        }
        return new WE({
          typeName: UE.ZodDiscriminatedUnion,
          discriminator: DD,
          options: ED,
          optionsMap: cD,
          ...XD(aD)
        })
      }
    }

    function wE(DD, ED) {
      const aD = SD(DD),
        cD = SD(ED);
      if (DD === ED) return {
        valid: !0,
        data: DD
      };
      if (aD === yD.object && cD === yD.object) {
        const aD = nD.objectKeys(ED),
          cD = nD.objectKeys(DD).filter((DD => -1 !== aD.indexOf(DD))),
          mD = {
            ...DD,
            ...ED
          };
        for (const kD of cD) {
          const aD = wE(DD[kD], ED[kD]);
          if (!aD.valid) return {
            valid: !1
          };
          mD[kD] = aD.data
        }
        return {
          valid: !0,
          data: mD
        }
      }
      if (aD === yD.array && cD === yD.array) {
        if (DD.length !== ED.length) return {
          valid: !1
        };
        const aD = [];
        for (let cD = 0; cD < DD.length; cD++) {
          const mD = wE(DD[cD], ED[cD]);
          if (!mD.valid) return {
            valid: !1
          };
          aD.push(mD.data)
        }
        return {
          valid: !0,
          data: aD
        }
      }
      return aD === yD.date && cD === yD.date && +DD === +ED ? {
        valid: !0,
        data: DD
      } : {
        valid: !1
      }
    }
    class ME extends oD {
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD), cD = (DD, cD) => {
          if (ND(DD) || ND(cD)) return MD;
          const mD = wE(DD.value, cD.value);
          return mD.valid ? ((GD(DD) || GD(cD)) && ED.nH(), {
            status: ED.value,
            value: mD.data
          }) : (WD(aD, {
            code: CD.invalid_intersection_types
          }), MD)
        };
        return aD.common.async ? Promise.all([this._def.left._parseAsync({
          data: aD.data,
          path: aD.path,
          parent: aD
        }), this._def.right._parseAsync({
          data: aD.data,
          path: aD.path,
          parent: aD
        })]).then((DD => {
          let [ED, aD] = DD;
          return cD(ED, aD)
        })) : cD(this._def.left._parseSync({
          data: aD.data,
          path: aD.path,
          parent: aD
        }), this._def.right._parseSync({
          data: aD.data,
          path: aD.path,
          parent: aD
        }))
      }
    }
    ME.create = (DD, ED, aD) => new ME({
      left: DD,
      right: ED,
      typeName: UE.ZodIntersection,
      ...XD(aD)
    });
    class AE extends oD {
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD);
        if (aD.parsedType !== yD.array) return WD(aD, {
          code: CD.invalid_type,
          expected: yD.array,
          received: aD.parsedType
        }), MD;
        if (aD.data.length < this._def.items.length) return WD(aD, {
          code: CD.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), MD;
        !this._def.rest && aD.data.length > this._def.items.length && (WD(aD, {
          code: CD.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ED.nH());
        const cD = [...aD.data].map(((DD, ED) => {
          const cD = this._def.items[ED] || this._def.rest;
          return cD ? cD._parse(new JD(aD, DD, aD.path, ED)) : null
        })).filter((DD => !!DD));
        return aD.common.async ? Promise.all(cD).then((DD => wD.mergeArray(ED, DD))) : wD.mergeArray(ED, cD)
      }
      get items() {
        return this._def.items
      }
      rest(DD) {
        return new AE({
          ...this._def,
          rest: DD
        })
      }
    }
    AE.create = (DD, ED) => {
      if (!Array.isArray(DD)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new AE({
        items: DD,
        typeName: UE.ZodTuple,
        rest: null,
        ...XD(ED)
      })
    };
    class PE extends oD {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD);
        if (aD.parsedType !== yD.object) return WD(aD, {
          code: CD.invalid_type,
          expected: yD.object,
          received: aD.parsedType
        }), MD;
        const cD = [],
          mD = this._def.keyType,
          kD = this._def.valueType;
        for (const TD in aD.data) cD.push({
          key: mD._parse(new JD(aD, TD, aD.path, TD)),
          value: kD._parse(new JD(aD, aD.data[TD], aD.path, TD)),
          alwaysSet: TD in aD.data
        });
        return aD.common.async ? wD.mergeObjectAsync(ED, cD) : wD.mergeObjectSync(ED, cD)
      }
      get element() {
        return this._def.valueType
      }
      static create(DD, ED, aD) {
        return new PE(ED instanceof oD ? {
          keyType: DD,
          valueType: ED,
          typeName: UE.ZodRecord,
          ...XD(aD)
        } : {
          keyType: aE.create(),
          valueType: DD,
          typeName: UE.ZodRecord,
          ...XD(ED)
        })
      }
    }
    class NE extends oD {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD);
        if (aD.parsedType !== yD.map) return WD(aD, {
          code: CD.invalid_type,
          expected: yD.map,
          received: aD.parsedType
        }), MD;
        const cD = this._def.keyType,
          mD = this._def.valueType,
          kD = [...aD.data.entries()].map(((DD, ED) => {
            let [kD, TD] = DD;
            return {
              key: cD._parse(new JD(aD, kD, aD.path, [ED, "key"])),
              value: mD._parse(new JD(aD, TD, aD.path, [ED, "value"]))
            }
          }));
        if (aD.common.async) {
          const DD = new Map;
          return Promise.resolve().then((async () => {
            for (const aD of kD) {
              const cD = await aD.key,
                mD = await aD.value;
              if ("aborted" === cD.status || "aborted" === mD.status) return MD;
              "nH" !== cD.status && "nH" !== mD.status || ED.nH(), DD.set(cD.value, mD.value)
            }
            return {
              status: ED.value,
              value: DD
            }
          }))
        } {
          const DD = new Map;
          for (const aD of kD) {
            const cD = aD.key,
              mD = aD.value;
            if ("aborted" === cD.status || "aborted" === mD.status) return MD;
            "nH" !== cD.status && "nH" !== mD.status || ED.nH(), DD.set(cD.value, mD.value)
          }
          return {
            status: ED.value,
            value: DD
          }
        }
      }
    }
    NE.create = (DD, ED, aD) => new NE({
      valueType: ED,
      keyType: DD,
      typeName: UE.ZodMap,
      ...XD(aD)
    });
    class GE extends oD {
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD);
        if (aD.parsedType !== yD.set) return WD(aD, {
          code: CD.invalid_type,
          expected: yD.set,
          received: aD.parsedType
        }), MD;
        const cD = this._def;
        null !== cD.minSize && aD.data.size < cD.minSize.value && (WD(aD, {
          code: CD.too_small,
          minimum: cD.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: cD.minSize.message
        }), ED.nH()), null !== cD.maxSize && aD.data.size > cD.maxSize.value && (WD(aD, {
          code: CD.too_big,
          maximum: cD.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: cD.maxSize.message
        }), ED.nH());
        const mD = this._def.valueType;

        function kD(DD) {
          const aD = new Set;
          for (const cD of DD) {
            if ("aborted" === cD.status) return MD;
            "nH" === cD.status && ED.nH(), aD.add(cD.value)
          }
          return {
            status: ED.value,
            value: aD
          }
        }
        const TD = [...aD.data.values()].map(((DD, ED) => mD._parse(new JD(aD, DD, aD.path, ED))));
        return aD.common.async ? Promise.all(TD).then((DD => kD(DD))) : kD(TD)
      }
      min(DD, ED) {
        return new GE({
          ...this._def,
          minSize: {
            value: DD,
            message: rD.toString(ED)
          }
        })
      }
      max(DD, ED) {
        return new GE({
          ...this._def,
          maxSize: {
            value: DD,
            message: rD.toString(ED)
          }
        })
      }
      size(DD, ED) {
        return this.min(DD, ED).max(DD, ED)
      }
      nonempty(DD) {
        return this.min(1, DD)
      }
    }
    GE.create = (DD, ED) => new GE({
      valueType: DD,
      minSize: null,
      maxSize: null,
      typeName: UE.ZodSet,
      ...XD(ED)
    });
    class tE extends oD {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD);
        if (ED.parsedType !== yD.function) return WD(ED, {
          code: CD.invalid_type,
          expected: yD.function,
          received: ED.parsedType
        }), MD;

        function aD(DD, aD) {
          return bD({
            data: DD,
            path: ED.path,
            errorMaps: [ED.common.contextualErrorMap, ED.schemaErrorMap, eD(), jD].filter((DD => !!DD)),
            issueData: {
              code: CD.invalid_arguments,
              argumentsError: aD
            }
          })
        }

        function cD(DD, aD) {
          return bD({
            data: DD,
            path: ED.path,
            errorMaps: [ED.common.contextualErrorMap, ED.schemaErrorMap, eD(), jD].filter((DD => !!DD)),
            issueData: {
              code: CD.invalid_return_type,
              returnTypeError: aD
            }
          })
        }
        const mD = {
            errorMap: ED.common.contextualErrorMap
          },
          kD = ED.data;
        if (this._def.returns instanceof BE) {
          const DD = this;
          return PD((async function() {
            for (var ED = arguments.length, TD = new Array(ED), vD = 0; vD < ED; vD++) TD[vD] = arguments[vD];
            const nD = new FD([]),
              sD = await DD._def.args.parseAsync(TD, mD).catch((DD => {
                throw nD.addIssue(aD(TD, DD)), nD
              })),
              ID = await Reflect.apply(kD, this, sD);
            return await DD._def.returns._def.type.parseAsync(ID, mD).catch((DD => {
              throw nD.addIssue(cD(ID, DD)), nD
            }))
          }))
        } {
          const DD = this;
          return PD((function() {
            for (var ED = arguments.length, TD = new Array(ED), vD = 0; vD < ED; vD++) TD[vD] = arguments[vD];
            const nD = DD._def.args.safeParse(TD, mD);
            if (!nD.success) throw new FD([aD(TD, nD.error)]);
            const sD = Reflect.apply(kD, this, nD.data),
              ID = DD._def.returns.safeParse(sD, mD);
            if (!ID.success) throw new FD([cD(sD, ID.error)]);
            return ID.data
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
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return new tE({
          ...this._def,
          args: AE.create(ED).rest(yE.create())
        })
      }
      returns(DD) {
        return new tE({
          ...this._def,
          returns: DD
        })
      }
      implement(DD) {
        return this.parse(DD)
      }
      strictImplement(DD) {
        return this.parse(DD)
      }
      static create(DD, ED, aD) {
        return new tE({
          args: DD || AE.create([]).rest(yE.create()),
          returns: ED || yE.create(),
          typeName: UE.ZodFunction,
          ...XD(aD)
        })
      }
    }
    class KE extends oD {
      get schema() {
        return this._def.getter()
      }
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD);
        return this._def.getter()._parse({
          data: ED.data,
          path: ED.path,
          parent: ED
        })
      }
    }
    KE.create = (DD, ED) => new KE({
      getter: DD,
      typeName: UE.ZodLazy,
      ...XD(ED)
    });
    class HE extends oD {
      _parse(DD) {
        if (DD.data !== this._def.value) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            received: ED.data,
            code: CD.invalid_literal,
            expected: this._def.value
          }), MD
        }
        return {
          status: "valid",
          value: DD.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function QE(DD, ED) {
      return new rE({
        values: DD,
        typeName: UE.ZodEnum,
        ...XD(ED)
      })
    }
    HE.create = (DD, ED) => new HE({
      value: DD,
      typeName: UE.ZodLiteral,
      ...XD(ED)
    });
    class rE extends oD {
      constructor() {
        super(...arguments), qD.set(this, void 0)
      }
      _parse(DD) {
        if ("string" !== typeof DD.data) {
          const ED = this._getOrReturnCtx(DD),
            aD = this._def.values;
          return WD(ED, {
            expected: nD.joinValues(aD),
            received: ED.parsedType,
            code: CD.invalid_type
          }), MD
        }
        if (HD(this, qD) || QD(this, qD, new Set(this._def.values)), !HD(this, qD).has(DD.data)) {
          const ED = this._getOrReturnCtx(DD),
            aD = this._def.values;
          return WD(ED, {
            received: ED.data,
            code: CD.invalid_enum_value,
            options: aD
          }), MD
        }
        return PD(DD.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const DD = {};
        for (const ED of this._def.values) DD[ED] = ED;
        return DD
      }
      get Values() {
        const DD = {};
        for (const ED of this._def.values) DD[ED] = ED;
        return DD
      }
      get Enum() {
        const DD = {};
        for (const ED of this._def.values) DD[ED] = ED;
        return DD
      }
      extract(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return rE.create(DD, {
          ...this._def,
          ...ED
        })
      }
      exclude(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return rE.create(this.options.filter((ED => !DD.includes(ED))), {
          ...this._def,
          ...ED
        })
      }
    }
    qD = new WeakMap, rE.create = QE;
    class qE extends oD {
      constructor() {
        super(...arguments), BD.set(this, void 0)
      }
      _parse(DD) {
        const ED = nD.getValidEnumValues(this._def.values),
          aD = this._getOrReturnCtx(DD);
        if (aD.parsedType !== yD.string && aD.parsedType !== yD.number) {
          const DD = nD.objectValues(ED);
          return WD(aD, {
            expected: nD.joinValues(DD),
            received: aD.parsedType,
            code: CD.invalid_type
          }), MD
        }
        if (HD(this, BD) || QD(this, BD, new Set(nD.getValidEnumValues(this._def.values))), !HD(this, BD).has(DD.data)) {
          const DD = nD.objectValues(ED);
          return WD(aD, {
            received: aD.data,
            code: CD.invalid_enum_value,
            options: DD
          }), MD
        }
        return PD(DD.data)
      }
      get enum() {
        return this._def.values
      }
    }
    BD = new WeakMap, qE.create = (DD, ED) => new qE({
      values: DD,
      typeName: UE.ZodNativeEnum,
      ...XD(ED)
    });
    class BE extends oD {
      unwrap() {
        return this._def.type
      }
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD);
        if (ED.parsedType !== yD.promise && !1 === ED.common.async) return WD(ED, {
          code: CD.invalid_type,
          expected: yD.promise,
          received: ED.parsedType
        }), MD;
        const aD = ED.parsedType === yD.promise ? ED.data : Promise.resolve(ED.data);
        return PD(aD.then((DD => this._def.type.parseAsync(DD, {
          path: ED.path,
          errorMap: ED.common.contextualErrorMap
        }))))
      }
    }
    BE.create = (DD, ED) => new BE({
      type: DD,
      typeName: UE.ZodPromise,
      ...XD(ED)
    });
    class JE extends oD {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === UE.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD), cD = this._def.effect || null, mD = {
          addIssue: DD => {
            WD(aD, DD), DD.fatal ? ED.abort() : ED.nH()
          },
          get path() {
            return aD.path
          }
        };
        if (mD.addIssue = mD.addIssue.bind(mD), "preprocess" === cD.type) {
          const DD = cD.transform(aD.data, mD);
          if (aD.common.async) return Promise.resolve(DD).then((async DD => {
            if ("aborted" === ED.value) return MD;
            const cD = await this._def.schema._parseAsync({
              data: DD,
              path: aD.path,
              parent: aD
            });
            return "aborted" === cD.status ? MD : "nH" === cD.status || "nH" === ED.value ? AD(cD.value) : cD
          }));
          {
            if ("aborted" === ED.value) return MD;
            const cD = this._def.schema._parseSync({
              data: DD,
              path: aD.path,
              parent: aD
            });
            return "aborted" === cD.status ? MD : "nH" === cD.status || "nH" === ED.value ? AD(cD.value) : cD
          }
        }
        if ("refinement" === cD.type) {
          const DD = DD => {
            const ED = cD.refinement(DD, mD);
            if (aD.common.async) return Promise.resolve(ED);
            if (ED instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return DD
          };
          if (!1 === aD.common.async) {
            const cD = this._def.schema._parseSync({
              data: aD.data,
              path: aD.path,
              parent: aD
            });
            return "aborted" === cD.status ? MD : ("nH" === cD.status && ED.nH(), DD(cD.value), {
              status: ED.value,
              value: cD.value
            })
          }
          return this._def.schema._parseAsync({
            data: aD.data,
            path: aD.path,
            parent: aD
          }).then((aD => "aborted" === aD.status ? MD : ("nH" === aD.status && ED.nH(), DD(aD.value).then((() => ({
            status: ED.value,
            value: aD.value
          }))))))
        }
        if ("transform" === cD.type) {
          if (!1 === aD.common.async) {
            const DD = this._def.schema._parseSync({
              data: aD.data,
              path: aD.path,
              parent: aD
            });
            if (!tD(DD)) return DD;
            const kD = cD.transform(DD.value, mD);
            if (kD instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: ED.value,
              value: kD
            }
          }
          return this._def.schema._parseAsync({
            data: aD.data,
            path: aD.path,
            parent: aD
          }).then((DD => tD(DD) ? Promise.resolve(cD.transform(DD.value, mD)).then((DD => ({
            status: ED.value,
            value: DD
          }))) : DD))
        }
        nD.assertNever(cD)
      }
    }
    JE.create = (DD, ED, aD) => new JE({
      schema: DD,
      typeName: UE.ZodEffects,
      effect: ED,
      ...XD(aD)
    }), JE.createWithPreprocess = (DD, ED, aD) => new JE({
      schema: ED,
      effect: {
        type: "preprocess",
        transform: DD
      },
      typeName: UE.ZodEffects,
      ...XD(aD)
    });
    class RE extends oD {
      _parse(DD) {
        return this._getType(DD) === yD.undefined ? PD(void 0) : this._def.innerType._parse(DD)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    RE.create = (DD, ED) => new RE({
      innerType: DD,
      typeName: UE.ZodOptional,
      ...XD(ED)
    });
    class XE extends oD {
      _parse(DD) {
        return this._getType(DD) === yD.null ? PD(null) : this._def.innerType._parse(DD)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    XE.create = (DD, ED) => new XE({
      innerType: DD,
      typeName: UE.ZodNullable,
      ...XD(ED)
    });
    class oE extends oD {
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD);
        let aD = ED.data;
        return ED.parsedType === yD.undefined && (aD = this._def.defaultValue()), this._def.innerType._parse({
          data: aD,
          path: ED.path,
          parent: ED
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    oE.create = (DD, ED) => new oE({
      innerType: DD,
      typeName: UE.ZodDefault,
      defaultValue: "function" === typeof ED.default ? ED.default : () => ED.default,
      ...XD(ED)
    });
    class LE extends oD {
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD), aD = {
          ...ED,
          common: {
            ...ED.common,
            issues: []
          }
        }, cD = this._def.innerType._parse({
          data: aD.data,
          path: aD.path,
          parent: {
            ...aD
          }
        });
        return KD(cD) ? cD.then((DD => ({
          status: "valid",
          value: "valid" === DD.status ? DD.value : this._def.catchValue({
            get error() {
              return new FD(aD.common.issues)
            },
            input: aD.data
          })
        }))) : {
          status: "valid",
          value: "valid" === cD.status ? cD.value : this._def.catchValue({
            get error() {
              return new FD(aD.common.issues)
            },
            input: aD.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    LE.create = (DD, ED) => new LE({
      innerType: DD,
      typeName: UE.ZodCatch,
      catchValue: "function" === typeof ED.catch ? ED.catch : () => ED.catch,
      ...XD(ED)
    });
    class xE extends oD {
      _parse(DD) {
        if (this._getType(DD) !== yD.nan) {
          const ED = this._getOrReturnCtx(DD);
          return WD(ED, {
            code: CD.invalid_type,
            expected: yD.nan,
            received: ED.parsedType
          }), MD
        }
        return {
          status: "valid",
          value: DD.data
        }
      }
    }
    xE.create = DD => new xE({
      typeName: UE.ZodNaN,
      ...XD(DD)
    });
    const iE = Symbol("zod_brand");
    class zE extends oD {
      _parse(DD) {
        const {
          ctx: ED
        } = this._processInputParams(DD), aD = ED.data;
        return this._def.type._parse({
          data: aD,
          path: ED.path,
          parent: ED
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class fE extends oD {
      _parse(DD) {
        const {
          status: ED,
          ctx: aD
        } = this._processInputParams(DD);
        if (aD.common.async) {
          return (async () => {
            const DD = await this._def.in._parseAsync({
              data: aD.data,
              path: aD.path,
              parent: aD
            });
            return "aborted" === DD.status ? MD : "nH" === DD.status ? (ED.nH(), AD(DD.value)) : this._def.out._parseAsync({
              data: DD.value,
              path: aD.path,
              parent: aD
            })
          })()
        } {
          const DD = this._def.in._parseSync({
            data: aD.data,
            path: aD.path,
            parent: aD
          });
          return "aborted" === DD.status ? MD : "nH" === DD.status ? (ED.nH(), {
            status: "nH",
            value: DD.value
          }) : this._def.out._parseSync({
            data: DD.value,
            path: aD.path,
            parent: aD
          })
        }
      }
      static create(DD, ED) {
        return new fE({
          in: DD,
          out: ED,
          typeName: UE.ZodPipeline
        })
      }
    }
    class lE extends oD {
      _parse(DD) {
        const ED = this._def.innerType._parse(DD),
          aD = DD => (tD(DD) && (DD.value = Object.freeze(DD.value)), DD);
        return KD(ED) ? ED.then((DD => aD(DD))) : aD(ED)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function hE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        aD = arguments.length > 2 ? arguments[2] : void 0;
      return DD ? uE.create().superRefine(((cD, mD) => {
        var kD, TD;
        if (!DD(cD)) {
          const DD = "function" === typeof ED ? ED(cD) : "string" === typeof ED ? {
              message: ED
            } : ED,
            vD = null === (TD = null !== (kD = DD.fatal) && void 0 !== kD ? kD : aD) || void 0 === TD || TD,
            nD = "string" === typeof DD ? {
              message: DD
            } : DD;
          mD.addIssue({
            code: "custom",
            ...nD,
            fatal: vD
          })
        }
      })) : uE.create()
    }
    lE.create = (DD, ED) => new lE({
      innerType: DD,
      typeName: UE.ZodReadonly,
      ...XD(ED)
    });
    const YE = {
      object: VE.lazycreate
    };
    var UE;
    ! function(DD) {
      DD.ZodString = "ZodString", DD.ZodNumber = "ZodNumber", DD.ZodNaN = "ZodNaN", DD.ZodBigInt = "ZodBigInt", DD.ZodBoolean = "ZodBoolean", DD.ZodDate = "ZodDate", DD.ZodSymbol = "ZodSymbol", DD.ZodUndefined = "ZodUndefined", DD.ZodNull = "ZodNull", DD.ZodAny = "ZodAny", DD.ZodUnknown = "ZodUnknown", DD.ZodNever = "ZodNever", DD.ZodVoid = "ZodVoid", DD.ZodArray = "ZodArray", DD.ZodObject = "ZodObject", DD.ZodUnion = "ZodUnion", DD.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", DD.ZodIntersection = "ZodIntersection", DD.ZodTuple = "ZodTuple", DD.ZodRecord = "ZodRecord", DD.ZodMap = "ZodMap", DD.ZodSet = "ZodSet", DD.ZodFunction = "ZodFunction", DD.ZodLazy = "ZodLazy", DD.ZodLiteral = "ZodLiteral", DD.ZodEnum = "ZodEnum", DD.ZodEffects = "ZodEffects", DD.ZodNativeEnum = "ZodNativeEnum", DD.ZodOptional = "ZodOptional", DD.ZodNullable = "ZodNullable", DD.ZodDefault = "ZodDefault", DD.ZodCatch = "ZodCatch", DD.ZodPromise = "ZodPromise", DD.ZodBranded = "ZodBranded", DD.ZodPipeline = "ZodPipeline", DD.ZodReadonly = "ZodReadonly"
    }(UE || (UE = {}));
    const pE = aE.create,
      gE = mE.create,
      ZE = xE.create,
      OE = kE.create,
      dE = TE.create,
      Da = vE.create,
      Ea = nE.create,
      aa = sE.create,
      ca = IE.create,
      ma = uE.create,
      ka = yE.create,
      Ta = SE.create,
      va = CE.create,
      na = FE.create,
      sa = VE.create,
      Ia = VE.strictCreate,
      ua = eE.create,
      ya = WE.create,
      Sa = ME.create,
      Ca = AE.create,
      Fa = PE.create,
      ja = NE.create,
      Va = GE.create,
      ea = tE.create,
      ba = KE.create,
      Wa = HE.create,
      wa = rE.create,
      Ma = qE.create,
      Aa = BE.create,
      Pa = JE.create,
      Na = RE.create,
      Ga = XE.create,
      ta = JE.createWithPreprocess,
      Ka = fE.create,
      Ha = {
        string: DD => aE.create({
          ...DD,
          coerce: !0
        }),
        number: DD => mE.create({
          ...DD,
          coerce: !0
        }),
        boolean: DD => TE.create({
          ...DD,
          coerce: !0
        }),
        bigint: DD => kE.create({
          ...DD,
          coerce: !0
        }),
        date: DD => vE.create({
          ...DD,
          coerce: !0
        })
      },
      Qa = MD;
    var ra, qa = Object.freeze({
        __proto__: null,
        defaultErrorMap: jD,
        setErrorMap: function(DD) {
          VD = DD
        },
        getErrorMap: eD,
        makeIssue: bD,
        EMPTY_PATH: [],
        addIssueToContext: WD,
        ParseStatus: wD,
        INVALID: MD,
        DIRTY: AD,
        OK: PD,
        isAborted: ND,
        isDirty: GD,
        isValid: tD,
        isAsync: KD,
        get util() {
          return nD
        },
        get objectUtil() {
          return sD
        },
        ZodParsedType: yD,
        getParsedType: SD,
        ZodType: oD,
        datetimeRegex: DE,
        ZodString: aE,
        ZodNumber: mE,
        ZodBigInt: kE,
        ZodBoolean: TE,
        ZodDate: vE,
        ZodSymbol: nE,
        ZodUndefined: sE,
        ZodNull: IE,
        ZodAny: uE,
        ZodUnknown: yE,
        ZodNever: SE,
        ZodVoid: CE,
        ZodArray: FE,
        ZodObject: VE,
        ZodUnion: eE,
        ZodDiscriminatedUnion: WE,
        ZodIntersection: ME,
        ZodTuple: AE,
        ZodRecord: PE,
        ZodMap: NE,
        ZodSet: GE,
        ZodFunction: tE,
        ZodLazy: KE,
        ZodLiteral: HE,
        ZodEnum: rE,
        ZodNativeEnum: qE,
        ZodPromise: BE,
        ZodEffects: JE,
        ZodTransformer: JE,
        ZodOptional: RE,
        ZodNullable: XE,
        ZodDefault: oE,
        ZodCatch: LE,
        ZodNaN: xE,
        BRAND: iE,
        ZodBranded: zE,
        ZodPipeline: fE,
        ZodReadonly: lE,
        custom: hE,
        Schema: oD,
        ZodSchema: oD,
        late: YE,
        get ZodFirstPartyTypeKind() {
          return UE
        },
        coerce: Ha,
        any: ma,
        array: na,
        bigint: OE,
        boolean: dE,
        date: Da,
        discriminatedUnion: ya,
        effect: Pa,
        enum: wa,
        function: ea,
        instanceof: function(DD) {
          return hE((ED => ED instanceof DD), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${DD.name}`
          })
        },
        intersection: Sa,
        lazy: ba,
        literal: Wa,
        map: ja,
        nan: ZE,
        nativeEnum: Ma,
        never: Ta,
        null: ca,
        nullable: Ga,
        number: gE,
        object: sa,
        oboolean: () => dE().optional(),
        onumber: () => gE().optional(),
        optional: Na,
        ostring: () => pE().optional(),
        pipeline: Ka,
        preprocess: ta,
        promise: Aa,
        record: Fa,
        set: Va,
        strictObject: Ia,
        string: pE,
        symbol: Ea,
        transformer: Pa,
        tuple: Ca,
        undefined: aa,
        union: ua,
        unknown: ka,
        void: va,
        NEVER: Qa,
        ZodIssueCode: CD,
        quotelessJson: DD => JSON.stringify(DD, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: FD
      }),
      Ba = {
        exports: {}
      };
    var Ja = (ra || (ra = 1, function(DD) {
        var ED = function(DD) {
          var aD = 1e7,
            cD = 9007199254740992,
            mD = yD(cD),
            kD = "0123456789abcdefghijklmnopqrstuvwxyz",
            TD = "function" === typeof BigInt;

          function vD(DD, ED, aD, cD) {
            return "undefined" === typeof DD ? vD[0] : "undefined" === typeof ED || 10 === +ED && !aD ? ZD(DD) : hD(DD, ED, aD, cD)
          }

          function nD(DD, ED) {
            this.value = DD, this.sign = ED, this.isSmall = !1
          }

          function sD(DD) {
            this.value = DD, this.sign = DD < 0, this.isSmall = !0
          }

          function ID(DD) {
            this.value = DD
          }

          function uD(DD) {
            return -cD < DD && DD < cD
          }

          function yD(DD) {
            return DD < 1e7 ? [DD] : DD < 1e14 ? [DD % 1e7, Math.floor(DD / 1e7)] : [DD % 1e7, Math.floor(DD / 1e7) % 1e7, Math.floor(DD / 1e14)]
          }

          function SD(DD) {
            CD(DD);
            var ED = DD.length;
            if (ED < 4 && QD(DD, mD) < 0) switch (ED) {
              case 0:
                return 0;
              case 1:
                return DD[0];
              case 2:
                return DD[0] + DD[1] * aD;
              default:
                return DD[0] + (DD[1] + DD[2] * aD) * aD
            }
            return DD
          }

          function CD(DD) {
            for (var ED = DD.length; 0 === DD[--ED];);
            DD.length = ED + 1
          }

          function FD(DD) {
            for (var ED = new Array(DD), aD = -1; ++aD < DD;) ED[aD] = 0;
            return ED
          }

          function jD(DD) {
            return DD > 0 ? Math.floor(DD) : Math.ceil(DD)
          }

          function VD(DD, ED) {
            var cD, mD, kD = DD.length,
              TD = ED.length,
              vD = new Array(kD),
              nD = 0,
              sD = aD;
            for (mD = 0; mD < TD; mD++) nD = (cD = DD[mD] + ED[mD] + nD) >= sD ? 1 : 0, vD[mD] = cD - nD * sD;
            for (; mD < kD;) nD = (cD = DD[mD] + nD) === sD ? 1 : 0, vD[mD++] = cD - nD * sD;
            return nD > 0 && vD.push(nD), vD
          }

          function eD(DD, ED) {
            return DD.length >= ED.length ? VD(DD, ED) : VD(ED, DD)
          }

          function bD(DD, ED) {
            var cD, mD, kD = DD.length,
              TD = new Array(kD),
              vD = aD;
            for (mD = 0; mD < kD; mD++) cD = DD[mD] - vD + ED, ED = Math.floor(cD / vD), TD[mD] = cD - ED * vD, ED += 1;
            for (; ED > 0;) TD[mD++] = ED % vD, ED = Math.floor(ED / vD);
            return TD
          }

          function WD(DD, ED) {
            var cD, mD, kD = DD.length,
              TD = ED.length,
              vD = new Array(kD),
              nD = 0,
              sD = aD;
            for (cD = 0; cD < TD; cD++)(mD = DD[cD] - nD - ED[cD]) < 0 ? (mD += sD, nD = 1) : nD = 0, vD[cD] = mD;
            for (cD = TD; cD < kD; cD++) {
              if (!((mD = DD[cD] - nD) < 0)) {
                vD[cD++] = mD;
                break
              }
              mD += sD, vD[cD] = mD
            }
            for (; cD < kD; cD++) vD[cD] = DD[cD];
            return CD(vD), vD
          }

          function wD(DD, ED, cD) {
            var mD, kD, TD = DD.length,
              vD = new Array(TD),
              ID = -ED,
              uD = aD;
            for (mD = 0; mD < TD; mD++) kD = DD[mD] + ID, ID = Math.floor(kD / uD), kD %= uD, vD[mD] = kD < 0 ? kD + uD : kD;
            return "number" === typeof(vD = SD(vD)) ? (cD && (vD = -vD), new sD(vD)) : new nD(vD, cD)
          }

          function MD(DD, ED) {
            var cD, mD, kD, TD, vD = DD.length,
              nD = ED.length,
              sD = FD(vD + nD),
              ID = aD;
            for (kD = 0; kD < vD; ++kD) {
              TD = DD[kD];
              for (var uD = 0; uD < nD; ++uD) cD = TD * ED[uD] + sD[kD + uD], mD = Math.floor(cD / ID), sD[kD + uD] = cD - mD * ID, sD[kD + uD + 1] += mD
            }
            return CD(sD), sD
          }

          function AD(DD, ED) {
            var cD, mD, kD = DD.length,
              TD = new Array(kD),
              vD = aD,
              nD = 0;
            for (mD = 0; mD < kD; mD++) cD = DD[mD] * ED + nD, nD = Math.floor(cD / vD), TD[mD] = cD - nD * vD;
            for (; nD > 0;) TD[mD++] = nD % vD, nD = Math.floor(nD / vD);
            return TD
          }

          function PD(DD, ED) {
            for (var aD = []; ED-- > 0;) aD.push(0);
            return aD.concat(DD)
          }

          function ND(DD, ED) {
            var aD = Math.max(DD.length, ED.length);
            if (aD <= 30) return MD(DD, ED);
            aD = Math.ceil(aD / 2);
            var cD = DD.slice(aD),
              mD = DD.slice(0, aD),
              kD = ED.slice(aD),
              TD = ED.slice(0, aD),
              vD = ND(mD, TD),
              nD = ND(cD, kD),
              sD = ND(eD(mD, cD), eD(TD, kD)),
              ID = eD(eD(vD, PD(WD(WD(sD, vD), nD), aD)), PD(nD, 2 * aD));
            return CD(ID), ID
          }

          function GD(DD, ED, cD) {
            return new nD(DD < aD ? AD(ED, DD) : MD(ED, yD(DD)), cD)
          }

          function tD(DD) {
            var ED, cD, mD, kD, TD = DD.length,
              vD = FD(TD + TD),
              nD = aD;
            for (mD = 0; mD < TD; mD++) {
              cD = 0 - (kD = DD[mD]) * kD;
              for (var sD = mD; sD < TD; sD++) ED = kD * DD[sD] * 2 + vD[mD + sD] + cD, cD = Math.floor(ED / nD), vD[mD + sD] = ED - cD * nD;
              vD[mD + TD] = cD
            }
            return CD(vD), vD
          }

          function KD(DD, ED) {
            var cD, mD, kD, TD, vD = DD.length,
              nD = FD(vD),
              sD = aD;
            for (kD = 0, cD = vD - 1; cD >= 0; --cD) kD = (TD = kD * sD + DD[cD]) - (mD = jD(TD / ED)) * ED, nD[cD] = 0 | mD;
            return [nD, 0 | kD]
          }

          function HD(DD, ED) {
            var cD, mD = ZD(ED);
            if (TD) return [new ID(DD.value / mD.value), new ID(DD.value % mD.value)];
            var kD, uD = DD.value,
              VD = mD.value;
            if (0 === VD) throw new Error("Cannot divide by zero");
            if (DD.isSmall) return mD.isSmall ? [new sD(jD(uD / VD)), new sD(uD % VD)] : [vD[0], DD];
            if (mD.isSmall) {
              if (1 === VD) return [DD, vD[0]];
              if (-1 == VD) return [DD.negate(), vD[0]];
              var eD = Math.abs(VD);
              if (eD < aD) {
                kD = SD((cD = KD(uD, eD))[0]);
                var bD = cD[1];
                return DD.sign && (bD = -bD), "number" === typeof kD ? (DD.sign !== mD.sign && (kD = -kD), [new sD(kD), new sD(bD)]) : [new nD(kD, DD.sign !== mD.sign), new sD(bD)]
              }
              VD = yD(eD)
            }
            var wD = QD(uD, VD);
            if (-1 === wD) return [vD[0], DD];
            if (0 === wD) return [vD[DD.sign === mD.sign ? 1 : -1], vD[0]];
            cD = uD.length + VD.length <= 200 ? function(DD, ED) {
              var cD, mD, kD, TD, vD, nD, sD, ID = DD.length,
                uD = ED.length,
                yD = aD,
                CD = FD(ED.length),
                jD = ED[uD - 1],
                VD = Math.ceil(yD / (2 * jD)),
                eD = AD(DD, VD),
                bD = AD(ED, VD);
              for (eD.length <= ID && eD.push(0), bD.push(0), jD = bD[uD - 1], mD = ID - uD; mD >= 0; mD--) {
                for (cD = yD - 1, eD[mD + uD] !== jD && (cD = Math.floor((eD[mD + uD] * yD + eD[mD + uD - 1]) / jD)), kD = 0, TD = 0, nD = bD.length, vD = 0; vD < nD; vD++) kD += cD * bD[vD], sD = Math.floor(kD / yD), TD += eD[mD + vD] - (kD - sD * yD), kD = sD, TD < 0 ? (eD[mD + vD] = TD + yD, TD = -1) : (eD[mD + vD] = TD, TD = 0);
                for (; 0 !== TD;) {
                  for (cD -= 1, kD = 0, vD = 0; vD < nD; vD++)(kD += eD[mD + vD] - yD + bD[vD]) < 0 ? (eD[mD + vD] = kD + yD, kD = 0) : (eD[mD + vD] = kD, kD = 1);
                  TD += kD
                }
                CD[mD] = cD
              }
              return eD = KD(eD, VD)[0], [SD(CD), SD(eD)]
            }(uD, VD) : function(DD, ED) {
              for (var cD, mD, kD, TD, vD, nD = DD.length, sD = ED.length, ID = [], uD = [], yD = aD; nD;)
                if (uD.unshift(DD[--nD]), CD(uD), QD(uD, ED) < 0) ID.push(0);
                else {
                  kD = uD[(mD = uD.length) - 1] * yD + uD[mD - 2], TD = ED[sD - 1] * yD + ED[sD - 2], mD > sD && (kD = (kD + 1) * yD), cD = Math.ceil(kD / TD);
                  do {
                    if (QD(vD = AD(ED, cD), uD) <= 0) break;
                    cD--
                  } while (cD);
                  ID.push(cD), uD = WD(uD, vD)
                } return ID.reverse(), [SD(ID), SD(uD)]
            }(uD, VD), kD = cD[0];
            var MD = DD.sign !== mD.sign,
              PD = cD[1],
              ND = DD.sign;
            return "number" === typeof kD ? (MD && (kD = -kD), kD = new sD(kD)) : kD = new nD(kD, MD), "number" === typeof PD ? (ND && (PD = -PD), PD = new sD(PD)) : PD = new nD(PD, ND), [kD, PD]
          }

          function QD(DD, ED) {
            if (DD.length !== ED.length) return DD.length > ED.length ? 1 : -1;
            for (var aD = DD.length - 1; aD >= 0; aD--)
              if (DD[aD] !== ED[aD]) return DD[aD] > ED[aD] ? 1 : -1;
            return 0
          }

          function rD(DD) {
            var ED = DD.abs();
            return !ED.isUnit() && (!!(ED.equals(2) || ED.equals(3) || ED.equals(5)) || !(ED.isEven() || ED.isDivisibleBy(3) || ED.isDivisibleBy(5)) && (!!ED.lesser(49) || void 0))
          }

          function qD(DD, aD) {
            for (var cD, mD, kD, TD = DD.prev(), vD = TD, nD = 0; vD.isEven();) vD = vD.divide(2), nD++;
            DD: for (mD = 0; mD < aD.length; mD++)
              if (!DD.lesser(aD[mD]) && !(kD = ED(aD[mD]).modPow(vD, DD)).isUnit() && !kD.equals(TD)) {
                for (cD = nD - 1; 0 != cD; cD--) {
                  if ((kD = kD.square().mod(DD)).isUnit()) return !1;
                  if (kD.equals(TD)) continue DD
                }
                return !1
              }
            return !0
          }
          nD.prototype = Object.create(vD.prototype), sD.prototype = Object.create(vD.prototype), ID.prototype = Object.create(vD.prototype), nD.prototype.add = function(DD) {
            var ED = ZD(DD);
            if (this.sign !== ED.sign) return this.subtract(ED.negate());
            var aD = this.value,
              cD = ED.value;
            return ED.isSmall ? new nD(bD(aD, Math.abs(cD)), this.sign) : new nD(eD(aD, cD), this.sign)
          }, nD.prototype.plus = nD.prototype.add, sD.prototype.add = function(DD) {
            var ED = ZD(DD),
              aD = this.value;
            if (aD < 0 !== ED.sign) return this.subtract(ED.negate());
            var cD = ED.value;
            if (ED.isSmall) {
              if (uD(aD + cD)) return new sD(aD + cD);
              cD = yD(Math.abs(cD))
            }
            return new nD(bD(cD, Math.abs(aD)), aD < 0)
          }, sD.prototype.plus = sD.prototype.add, ID.prototype.add = function(DD) {
            return new ID(this.value + ZD(DD).value)
          }, ID.prototype.plus = ID.prototype.add, nD.prototype.subtract = function(DD) {
            var ED = ZD(DD);
            if (this.sign !== ED.sign) return this.add(ED.negate());
            var aD = this.value,
              cD = ED.value;
            return ED.isSmall ? wD(aD, Math.abs(cD), this.sign) : function(DD, ED, aD) {
              var cD;
              return QD(DD, ED) >= 0 ? cD = WD(DD, ED) : (cD = WD(ED, DD), aD = !aD), "number" === typeof(cD = SD(cD)) ? (aD && (cD = -cD), new sD(cD)) : new nD(cD, aD)
            }(aD, cD, this.sign)
          }, nD.prototype.minus = nD.prototype.subtract, sD.prototype.subtract = function(DD) {
            var ED = ZD(DD),
              aD = this.value;
            if (aD < 0 !== ED.sign) return this.add(ED.negate());
            var cD = ED.value;
            return ED.isSmall ? new sD(aD - cD) : wD(cD, Math.abs(aD), aD >= 0)
          }, sD.prototype.minus = sD.prototype.subtract, ID.prototype.subtract = function(DD) {
            return new ID(this.value - ZD(DD).value)
          }, ID.prototype.minus = ID.prototype.subtract, nD.prototype.negate = function() {
            return new nD(this.value, !this.sign)
          }, sD.prototype.negate = function() {
            var DD = this.sign,
              ED = new sD(-this.value);
            return ED.sign = !DD, ED
          }, ID.prototype.negate = function() {
            return new ID(-this.value)
          }, nD.prototype.abs = function() {
            return new nD(this.value, !1)
          }, sD.prototype.abs = function() {
            return new sD(Math.abs(this.value))
          }, ID.prototype.abs = function() {
            return new ID(this.value >= 0 ? this.value : -this.value)
          }, nD.prototype.multiply = function(DD) {
            var ED, cD, mD, kD = ZD(DD),
              TD = this.value,
              sD = kD.value,
              ID = this.sign !== kD.sign;
            if (kD.isSmall) {
              if (0 === sD) return vD[0];
              if (1 === sD) return this;
              if (-1 === sD) return this.negate();
              if ((ED = Math.abs(sD)) < aD) return new nD(AD(TD, ED), ID);
              sD = yD(ED)
            }
            return cD = TD.length, mD = sD.length, new nD(-.012 * cD - .012 * mD + 15e-6 * cD * mD > 0 ? ND(TD, sD) : MD(TD, sD), ID)
          }, nD.prototype.times = nD.prototype.multiply, sD.prototype._multiplyBySmall = function(DD) {
            return uD(DD.value * this.value) ? new sD(DD.value * this.value) : GD(Math.abs(DD.value), yD(Math.abs(this.value)), this.sign !== DD.sign)
          }, nD.prototype._multiplyBySmall = function(DD) {
            return 0 === DD.value ? vD[0] : 1 === DD.value ? this : -1 === DD.value ? this.negate() : GD(Math.abs(DD.value), this.value, this.sign !== DD.sign)
          }, sD.prototype.multiply = function(DD) {
            return ZD(DD)._multiplyBySmall(this)
          }, sD.prototype.times = sD.prototype.multiply, ID.prototype.multiply = function(DD) {
            return new ID(this.value * ZD(DD).value)
          }, ID.prototype.times = ID.prototype.multiply, nD.prototype.square = function() {
            return new nD(tD(this.value), !1)
          }, sD.prototype.square = function() {
            var DD = this.value * this.value;
            return uD(DD) ? new sD(DD) : new nD(tD(yD(Math.abs(this.value))), !1)
          }, ID.prototype.square = function(DD) {
            return new ID(this.value * this.value)
          }, nD.prototype.divmod = function(DD) {
            var ED = HD(this, DD);
            return {
              quotient: ED[0],
              remainder: ED[1]
            }
          }, ID.prototype.divmod = sD.prototype.divmod = nD.prototype.divmod, nD.prototype.divide = function(DD) {
            return HD(this, DD)[0]
          }, ID.prototype.over = ID.prototype.divide = function(DD) {
            return new ID(this.value / ZD(DD).value)
          }, sD.prototype.over = sD.prototype.divide = nD.prototype.over = nD.prototype.divide, nD.prototype.mod = function(DD) {
            return HD(this, DD)[1]
          }, ID.prototype.mod = ID.prototype.remainder = function(DD) {
            return new ID(this.value % ZD(DD).value)
          }, sD.prototype.remainder = sD.prototype.mod = nD.prototype.remainder = nD.prototype.mod, nD.prototype.pow = function(DD) {
            var ED, aD, cD, mD = ZD(DD),
              kD = this.value,
              TD = mD.value;
            if (0 === TD) return vD[1];
            if (0 === kD) return vD[0];
            if (1 === kD) return vD[1];
            if (-1 === kD) return mD.isEven() ? vD[1] : vD[-1];
            if (mD.sign) return vD[0];
            if (!mD.isSmall) throw new Error("The exponent " + mD.toString() + " is too large.");
            if (this.isSmall && uD(ED = Math.pow(kD, TD))) return new sD(jD(ED));
            for (aD = this, cD = vD[1]; !0 & TD && (cD = cD.times(aD), --TD), 0 !== TD;) TD /= 2, aD = aD.square();
            return cD
          }, sD.prototype.pow = nD.prototype.pow, ID.prototype.pow = function(DD) {
            var ED = ZD(DD),
              aD = this.value,
              cD = ED.value,
              mD = BigInt(0),
              kD = BigInt(1),
              TD = BigInt(2);
            if (cD === mD) return vD[1];
            if (aD === mD) return vD[0];
            if (aD === kD) return vD[1];
            if (aD === BigInt(-1)) return ED.isEven() ? vD[1] : vD[-1];
            if (ED.isNegative()) return new ID(mD);
            for (var nD = this, sD = vD[1];
              (cD & kD) === kD && (sD = sD.times(nD), --cD), cD !== mD;) cD /= TD, nD = nD.square();
            return sD
          }, nD.prototype.modPow = function(DD, ED) {
            if (DD = ZD(DD), (ED = ZD(ED)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var aD = vD[1],
              cD = this.mod(ED);
            for (DD.isNegative() && (DD = DD.multiply(vD[-1]), cD = cD.modInv(ED)); DD.isPositive();) {
              if (cD.isZero()) return vD[0];
              DD.isOdd() && (aD = aD.multiply(cD).mod(ED)), DD = DD.divide(2), cD = cD.square().mod(ED)
            }
            return aD
          }, ID.prototype.modPow = sD.prototype.modPow = nD.prototype.modPow, nD.prototype.compareAbs = function(DD) {
            var ED = ZD(DD),
              aD = this.value,
              cD = ED.value;
            return ED.isSmall ? 1 : QD(aD, cD)
          }, sD.prototype.compareAbs = function(DD) {
            var ED = ZD(DD),
              aD = Math.abs(this.value),
              cD = ED.value;
            return ED.isSmall ? aD === (cD = Math.abs(cD)) ? 0 : aD > cD ? 1 : -1 : -1
          }, ID.prototype.compareAbs = function(DD) {
            var ED = this.value,
              aD = ZD(DD).value;
            return (ED = ED >= 0 ? ED : -ED) === (aD = aD >= 0 ? aD : -aD) ? 0 : ED > aD ? 1 : -1
          }, nD.prototype.compare = function(DD) {
            if (DD === 1 / 0) return -1;
            if (DD === -1 / 0) return 1;
            var ED = ZD(DD),
              aD = this.value,
              cD = ED.value;
            return this.sign !== ED.sign ? ED.sign ? 1 : -1 : ED.isSmall ? this.sign ? -1 : 1 : QD(aD, cD) * (this.sign ? -1 : 1)
          }, nD.prototype.compareTo = nD.prototype.compare, sD.prototype.compare = function(DD) {
            if (DD === 1 / 0) return -1;
            if (DD === -1 / 0) return 1;
            var ED = ZD(DD),
              aD = this.value,
              cD = ED.value;
            return ED.isSmall ? aD == cD ? 0 : aD > cD ? 1 : -1 : aD < 0 !== ED.sign ? aD < 0 ? -1 : 1 : aD < 0 ? 1 : -1
          }, sD.prototype.compareTo = sD.prototype.compare, ID.prototype.compare = function(DD) {
            if (DD === 1 / 0) return -1;
            if (DD === -1 / 0) return 1;
            var ED = this.value,
              aD = ZD(DD).value;
            return ED === aD ? 0 : ED > aD ? 1 : -1
          }, ID.prototype.compareTo = ID.prototype.compare, nD.prototype.equals = function(DD) {
            return 0 === this.compare(DD)
          }, ID.prototype.eq = ID.prototype.equals = sD.prototype.eq = sD.prototype.equals = nD.prototype.eq = nD.prototype.equals, nD.prototype.notEquals = function(DD) {
            return 0 !== this.compare(DD)
          }, ID.prototype.neq = ID.prototype.notEquals = sD.prototype.neq = sD.prototype.notEquals = nD.prototype.neq = nD.prototype.notEquals, nD.prototype.greater = function(DD) {
            return this.compare(DD) > 0
          }, ID.prototype.gt = ID.prototype.greater = sD.prototype.gt = sD.prototype.greater = nD.prototype.gt = nD.prototype.greater, nD.prototype.lesser = function(DD) {
            return this.compare(DD) < 0
          }, ID.prototype.lt = ID.prototype.lesser = sD.prototype.lt = sD.prototype.lesser = nD.prototype.lt = nD.prototype.lesser, nD.prototype.greaterOrEquals = function(DD) {
            return this.compare(DD) >= 0
          }, ID.prototype.geq = ID.prototype.greaterOrEquals = sD.prototype.geq = sD.prototype.greaterOrEquals = nD.prototype.geq = nD.prototype.greaterOrEquals, nD.prototype.lesserOrEquals = function(DD) {
            return this.compare(DD) <= 0
          }, ID.prototype.leq = ID.prototype.lesserOrEquals = sD.prototype.leq = sD.prototype.lesserOrEquals = nD.prototype.leq = nD.prototype.lesserOrEquals, nD.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, sD.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, ID.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, nD.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, sD.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, ID.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, nD.prototype.isPositive = function() {
            return !this.sign
          }, sD.prototype.isPositive = function() {
            return this.value > 0
          }, ID.prototype.isPositive = sD.prototype.isPositive, nD.prototype.isNegative = function() {
            return this.sign
          }, sD.prototype.isNegative = function() {
            return this.value < 0
          }, ID.prototype.isNegative = sD.prototype.isNegative, nD.prototype.isUnit = function() {
            return !1
          }, sD.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, ID.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, nD.prototype.isZero = function() {
            return !1
          }, sD.prototype.isZero = function() {
            return 0 === this.value
          }, ID.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, nD.prototype.isDivisibleBy = function(DD) {
            var ED = ZD(DD);
            return !ED.isZero() && (!!ED.isUnit() || (0 === ED.compareAbs(2) ? this.isEven() : this.mod(ED).isZero()))
          }, ID.prototype.isDivisibleBy = sD.prototype.isDivisibleBy = nD.prototype.isDivisibleBy, nD.prototype.isPrime = function(aD) {
            var cD = rD(this);
            if (cD !== DD) return cD;
            var mD = this.abs(),
              kD = mD.bitLength();
            if (kD <= 64) return qD(mD, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var TD = Math.log(2) * kD.toJSNumber(), vD = Math.ceil(!0 === aD ? 2 * Math.pow(TD, 2) : TD), nD = [], sD = 0; sD < vD; sD++) nD.push(ED(sD + 2));
            return qD(mD, nD)
          }, ID.prototype.isPrime = sD.prototype.isPrime = nD.prototype.isPrime, nD.prototype.isProbablePrime = function(aD, cD) {
            var mD = rD(this);
            if (mD !== DD) return mD;
            for (var kD = this.abs(), TD = aD === DD ? 5 : aD, vD = [], nD = 0; nD < TD; nD++) vD.push(ED.randBetween(2, kD.minus(2), cD));
            return qD(kD, vD)
          }, ID.prototype.isProbablePrime = sD.prototype.isProbablePrime = nD.prototype.isProbablePrime, nD.prototype.modInv = function(DD) {
            for (var aD, cD, mD, kD = ED.zero, TD = ED.one, vD = ZD(DD), nD = this.abs(); !nD.isZero();) aD = vD.divide(nD), cD = kD, mD = vD, kD = TD, vD = nD, TD = cD.subtract(aD.multiply(TD)), nD = mD.subtract(aD.multiply(nD));
            if (!vD.isUnit()) throw new Error(this.toString() + " and " + DD.toString() + " are not co-prime");
            return -1 === kD.compare(0) && (kD = kD.add(DD)), this.isNegative() ? kD.negate() : kD
          }, ID.prototype.modInv = sD.prototype.modInv = nD.prototype.modInv, nD.prototype.next = function() {
            var DD = this.value;
            return this.sign ? wD(DD, 1, this.sign) : new nD(bD(DD, 1), this.sign)
          }, sD.prototype.next = function() {
            var DD = this.value;
            return DD + 1 < cD ? new sD(DD + 1) : new nD(mD, !1)
          }, ID.prototype.next = function() {
            return new ID(this.value + BigInt(1))
          }, nD.prototype.prev = function() {
            var DD = this.value;
            return this.sign ? new nD(bD(DD, 1), !0) : wD(DD, 1, this.sign)
          }, sD.prototype.prev = function() {
            var DD = this.value;
            return DD - 1 > -cD ? new sD(DD - 1) : new nD(mD, !0)
          }, ID.prototype.prev = function() {
            return new ID(this.value - BigInt(1))
          };
          for (var BD = [1]; 2 * BD[BD.length - 1] <= aD;) BD.push(2 * BD[BD.length - 1]);
          var JD = BD.length,
            RD = BD[JD - 1];

          function XD(DD) {
            return Math.abs(DD) <= aD
          }

          function oD(DD, aD, cD) {
            aD = ZD(aD);
            for (var mD = DD.isNegative(), kD = aD.isNegative(), TD = mD ? DD.not() : DD, vD = kD ? aD.not() : aD, nD = 0, sD = 0, ID = null, uD = null, yD = []; !TD.isZero() || !vD.isZero();) nD = (ID = HD(TD, RD))[1].toJSNumber(), mD && (nD = RD - 1 - nD), sD = (uD = HD(vD, RD))[1].toJSNumber(), kD && (sD = RD - 1 - sD), TD = ID[0], vD = uD[0], yD.push(cD(nD, sD));
            for (var SD = 0 !== cD(mD ? 1 : 0, kD ? 1 : 0) ? ED(-1) : ED(0), CD = yD.length - 1; CD >= 0; CD -= 1) SD = SD.multiply(RD).add(ED(yD[CD]));
            return SD
          }
          nD.prototype.shiftLeft = function(DD) {
            var ED = ZD(DD).toJSNumber();
            if (!XD(ED)) throw new Error(String(ED) + " is too large for shifting.");
            if (ED < 0) return this.shiftRight(-ED);
            var aD = this;
            if (aD.isZero()) return aD;
            for (; ED >= JD;) aD = aD.multiply(RD), ED -= JD - 1;
            return aD.multiply(BD[ED])
          }, ID.prototype.shiftLeft = sD.prototype.shiftLeft = nD.prototype.shiftLeft, nD.prototype.shiftRight = function(DD) {
            var ED, aD = ZD(DD).toJSNumber();
            if (!XD(aD)) throw new Error(String(aD) + " is too large for shifting.");
            if (aD < 0) return this.shiftLeft(-aD);
            for (var cD = this; aD >= JD;) {
              if (cD.isZero() || cD.isNegative() && cD.isUnit()) return cD;
              cD = (ED = HD(cD, RD))[1].isNegative() ? ED[0].prev() : ED[0], aD -= JD - 1
            }
            return (ED = HD(cD, BD[aD]))[1].isNegative() ? ED[0].prev() : ED[0]
          }, ID.prototype.shiftRight = sD.prototype.shiftRight = nD.prototype.shiftRight, nD.prototype.not = function() {
            return this.negate().prev()
          }, ID.prototype.not = sD.prototype.not = nD.prototype.not, nD.prototype.and = function(DD) {
            return oD(this, DD, (function(DD, ED) {
              return DD & ED
            }))
          }, ID.prototype.and = sD.prototype.and = nD.prototype.and, nD.prototype.or = function(DD) {
            return oD(this, DD, (function(DD, ED) {
              return DD | ED
            }))
          }, ID.prototype.or = sD.prototype.or = nD.prototype.or, nD.prototype.xor = function(DD) {
            return oD(this, DD, (function(DD, ED) {
              return DD ^ ED
            }))
          }, ID.prototype.xor = sD.prototype.xor = nD.prototype.xor;
          var LD = 1 << 30;

          function xD(DD) {
            var ED = DD.value,
              cD = "number" === typeof ED ? ED | LD : "bigint" === typeof ED ? ED | BigInt(LD) : ED[0] + ED[1] * aD | 1073758208;
            return cD & -cD
          }

          function iD(DD, aD) {
            if (aD.compareTo(DD) <= 0) {
              var cD = iD(DD, aD.square(aD)),
                mD = cD.p,
                kD = cD.e,
                TD = mD.multiply(aD);
              return TD.compareTo(DD) <= 0 ? {
                p: TD,
                e: 2 * kD + 1
              } : {
                p: mD,
                e: 2 * kD
              }
            }
            return {
              p: ED(1),
              e: 0
            }
          }

          function zD(DD, ED) {
            return DD = ZD(DD), ED = ZD(ED), DD.greater(ED) ? DD : ED
          }

          function fD(DD, ED) {
            return DD = ZD(DD), ED = ZD(ED), DD.lesser(ED) ? DD : ED
          }

          function lD(DD, ED) {
            if (DD = ZD(DD).abs(), ED = ZD(ED).abs(), DD.equals(ED)) return DD;
            if (DD.isZero()) return ED;
            if (ED.isZero()) return DD;
            for (var aD, cD, mD = vD[1]; DD.isEven() && ED.isEven();) aD = fD(xD(DD), xD(ED)), DD = DD.divide(aD), ED = ED.divide(aD), mD = mD.multiply(aD);
            for (; DD.isEven();) DD = DD.divide(xD(DD));
            do {
              for (; ED.isEven();) ED = ED.divide(xD(ED));
              DD.greater(ED) && (cD = ED, ED = DD, DD = cD), ED = ED.subtract(DD)
            } while (!ED.isZero());
            return mD.isUnit() ? DD : DD.multiply(mD)
          }
          nD.prototype.bitLength = function() {
            var DD = this;
            return DD.compareTo(ED(0)) < 0 && (DD = DD.negate().subtract(ED(1))), 0 === DD.compareTo(ED(0)) ? ED(0) : ED(iD(DD, ED(2)).e).add(ED(1))
          }, ID.prototype.bitLength = sD.prototype.bitLength = nD.prototype.bitLength;
          var hD = function(DD, ED, aD, cD) {
            aD = aD || kD, DD = String(DD), cD || (DD = DD.toLowerCase(), aD = aD.toLowerCase());
            var mD, TD = DD.length,
              vD = Math.abs(ED),
              nD = {};
            for (mD = 0; mD < aD.length; mD++) nD[aD[mD]] = mD;
            for (mD = 0; mD < TD; mD++)
              if ("-" !== (uD = DD[mD]) && uD in nD && nD[uD] >= vD) {
                if ("1" === uD && 1 === vD) continue;
                throw new Error(uD + " is not a valid digit in base " + ED + ".")
              } ED = ZD(ED);
            var sD = [],
              ID = "-" === DD[0];
            for (mD = ID ? 1 : 0; mD < DD.length; mD++) {
              var uD;
              if ((uD = DD[mD]) in nD) sD.push(ZD(nD[uD]));
              else {
                if ("<" !== uD) throw new Error(uD + " is not a valid character");
                var yD = mD;
                do {
                  mD++
                } while (">" !== DD[mD] && mD < DD.length);
                sD.push(ZD(DD.slice(yD + 1, mD)))
              }
            }
            return YD(sD, ED, ID)
          };

          function YD(DD, ED, aD) {
            var cD, mD = vD[0],
              kD = vD[1];
            for (cD = DD.length - 1; cD >= 0; cD--) mD = mD.add(DD[cD].times(kD)), kD = kD.times(ED);
            return aD ? mD.negate() : mD
          }

          function UD(DD, aD) {
            if ((aD = ED(aD)).isZero()) {
              if (DD.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (aD.equals(-1)) {
              if (DD.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (DD.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-DD.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var cD = Array.apply(null, Array(DD.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return cD.unshift([1]), {
                value: [].concat.apply([], cD),
                isNegative: !1
              }
            }
            var mD = !1;
            if (DD.isNegative() && aD.isPositive() && (mD = !0, DD = DD.abs()), aD.isUnit()) return DD.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(DD.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: mD
            };
            for (var kD, TD = [], vD = DD; vD.isNegative() || vD.compareAbs(aD) >= 0;) {
              kD = vD.divmod(aD), vD = kD.quotient;
              var nD = kD.remainder;
              nD.isNegative() && (nD = aD.minus(nD).abs(), vD = vD.next()), TD.push(nD.toJSNumber())
            }
            return TD.push(vD.toJSNumber()), {
              value: TD.reverse(),
              isNegative: mD
            }
          }

          function pD(DD, ED, aD) {
            var cD = UD(DD, ED);
            return (cD.isNegative ? "-" : "") + cD.value.map((function(DD) {
              return function(DD, ED) {
                return DD < (ED = ED || kD).length ? ED[DD] : "<" + DD + ">"
              }(DD, aD)
            })).join("")
          }

          function gD(DD) {
            if (uD(+DD)) {
              var ED = +DD;
              if (ED === jD(ED)) return TD ? new ID(BigInt(ED)) : new sD(ED);
              throw new Error("Invalid integer: " + DD)
            }
            var aD = "-" === DD[0];
            aD && (DD = DD.slice(1));
            var cD = DD.split(/e/i);
            if (cD.length > 2) throw new Error("Invalid integer: " + cD.join("e"));
            if (2 === cD.length) {
              var mD = cD[1];
              if ("+" === mD[0] && (mD = mD.slice(1)), (mD = +mD) !== jD(mD) || !uD(mD)) throw new Error("Invalid integer: " + mD + " is not a valid exponent.");
              var kD = cD[0],
                vD = kD.indexOf(".");
              if (vD >= 0 && (mD -= kD.length - vD - 1, kD = kD.slice(0, vD) + kD.slice(vD + 1)), mD < 0) throw new Error("Cannot include negative exponent part for integers");
              DD = kD += new Array(mD + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(DD)) throw new Error("Invalid integer: " + DD);
            if (TD) return new ID(BigInt(aD ? "-" + DD : DD));
            for (var yD = [], SD = DD.length, FD = SD - 7; SD > 0;) yD.push(+DD.slice(FD, SD)), (FD -= 7) < 0 && (FD = 0), SD -= 7;
            return CD(yD), new nD(yD, aD)
          }

          function ZD(DD) {
            return "number" === typeof DD ? function(DD) {
              if (TD) return new ID(BigInt(DD));
              if (uD(DD)) {
                if (DD !== jD(DD)) throw new Error(DD + " is not an integer.");
                return new sD(DD)
              }
              return gD(DD.toString())
            }(DD) : "string" === typeof DD ? gD(DD) : "bigint" === typeof DD ? new ID(DD) : DD
          }
          nD.prototype.toArray = function(DD) {
            return UD(this, DD)
          }, sD.prototype.toArray = function(DD) {
            return UD(this, DD)
          }, ID.prototype.toArray = function(DD) {
            return UD(this, DD)
          }, nD.prototype.toString = function(ED, aD) {
            if (ED === DD && (ED = 10), 10 !== ED || aD) return pD(this, ED, aD);
            for (var cD, mD = this.value, kD = mD.length, TD = String(mD[--kD]); --kD >= 0;) cD = String(mD[kD]), TD += "0000000".slice(cD.length) + cD;
            return (this.sign ? "-" : "") + TD
          }, sD.prototype.toString = function(ED, aD) {
            return ED === DD && (ED = 10), 10 != ED || aD ? pD(this, ED, aD) : String(this.value)
          }, ID.prototype.toString = sD.prototype.toString, ID.prototype.toJSON = nD.prototype.toJSON = sD.prototype.toJSON = function() {
            return this.toString()
          }, nD.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, nD.prototype.toJSNumber = nD.prototype.valueOf, sD.prototype.valueOf = function() {
            return this.value
          }, sD.prototype.toJSNumber = sD.prototype.valueOf, ID.prototype.valueOf = ID.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var OD = 0; OD < 1e3; OD++) vD[OD] = ZD(OD), OD > 0 && (vD[-OD] = ZD(-OD));
          return vD.one = vD[1], vD.zero = vD[0], vD.minusOne = vD[-1], vD.max = zD, vD.min = fD, vD.gcd = lD, vD.lcm = function(DD, ED) {
            return DD = ZD(DD).abs(), ED = ZD(ED).abs(), DD.divide(lD(DD, ED)).multiply(ED)
          }, vD.isInstance = function(DD) {
            return DD instanceof nD || DD instanceof sD || DD instanceof ID
          }, vD.randBetween = function(DD, ED, cD) {
            DD = ZD(DD), ED = ZD(ED);
            var mD = cD || Math.random,
              kD = fD(DD, ED),
              TD = zD(DD, ED).subtract(kD).add(1);
            if (TD.isSmall) return kD.add(Math.floor(mD() * TD));
            for (var nD = UD(TD, aD).value, sD = [], ID = !0, uD = 0; uD < nD.length; uD++) {
              var yD = ID ? nD[uD] + (uD + 1 < nD.length ? nD[uD + 1] / aD : 0) : aD,
                SD = jD(mD() * yD);
              sD.push(SD), SD < nD[uD] && (ID = !1)
            }
            return kD.add(vD.fromArray(sD, aD, !1))
          }, vD.fromArray = function(DD, ED, aD) {
            return YD(DD.map(ZD), ZD(ED || 10), aD)
          }, vD
        }();
        DD.hasOwnProperty("exports") && (DD.exports = ED)
      }(Ba)), Ba.exports),
      Ra = kD(Ja);

    function Xa(DD, ED, aD) {
      let cD = 0;
      for (let mD = 0; mD < aD; mD++) {
        const aD = DD[ED + mD];
        if (void 0 === aD) break;
        cD += aD * 16 ** mD
      }
      return cD
    }

    function oa(DD) {
      const ED = [];
      for (let aD = 0; aD < DD.length; aD++) {
        let cD = Number(DD[aD]);
        for (let DD = 0; cD || DD < ED.length; DD++) cD += 10 * (ED[DD] || 0), ED[DD] = cD % 16, cD = (cD - ED[DD]) / 16
      }
      return ED
    }
    class La {
      static fromString(DD) {
        return new La(function(DD) {
          const ED = oa(DD),
            aD = Array(4);
          for (let cD = 0; cD < 4; cD++) aD[3 - cD] = Xa(ED, 4 * cD, 4);
          return aD
        }(DD), DD)
      }
      static fromBit(DD) {
        const ED = Array(4),
          aD = Math.floor(DD / 16);
        for (let cD = 0; cD < 4; cD++) ED[3 - cD] = cD === aD ? 1 << DD - 16 * aD : 0;
        return new La(ED)
      }
      constructor(DD, ED) {
        this.parts = DD, this.str = ED
      }
      and(DD) {
        let {
          parts: ED
        } = DD;
        return new La(this.parts.map(((DD, aD) => DD & ED[aD])))
      }
      or(DD) {
        let {
          parts: ED
        } = DD;
        return new La(this.parts.map(((DD, aD) => DD | ED[aD])))
      }
      xor(DD) {
        let {
          parts: ED
        } = DD;
        return new La(this.parts.map(((DD, aD) => DD ^ ED[aD])))
      }
      not() {
        return new La(this.parts.map((DD => ~DD)))
      }
      equals(DD) {
        let {
          parts: ED
        } = DD;
        return this.parts.every(((DD, aD) => DD === ED[aD]))
      }
      toString() {
        if (null != this.str) return this.str;
        const DD = new Array(16);
        return this.parts.forEach(((ED, aD) => {
          const cD = oa(ED.toString());
          for (let mD = 0; mD < 4; mD++) DD[mD + 4 * aD] = cD[3 - mD] || 0
        })), this.str = Ra.fromArray(DD, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const xa = function() {
      try {
        return BigInt, !0
      } catch (DD) {
        return !1
      }
    }();
    xa && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const ia = {},
      za = xa ? function(DD) {
        return BigInt(DD)
      } : function(DD) {
        return DD instanceof La ? DD : ("number" === typeof DD && (DD = DD.toString()), null != ia[DD] || (ia[DD] = La.fromString(DD)), ia[DD])
      },
      fa = za(0),
      la = xa ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa)
      } : function() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa).and(DD)
      },
      ha = xa ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa)
      } : function() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa).or(DD)
      },
      Ya = xa ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa)
      } : function() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa).xor(DD)
      },
      Ua = xa ? function(DD, ED) {
        return DD === ED
      } : function(DD, ED) {
        return null == DD || null == ED ? DD == ED : DD.equals(ED)
      };
    var pa, ga, Za, Oa, da = {
      combine: function() {
        let DD = arguments.length <= 0 ? void 0 : arguments[0];
        for (let ED = 1; ED < arguments.length; ED++) DD = ha(DD, ED < 0 || arguments.length <= ED ? void 0 : arguments[ED]);
        return DD
      },
      add: function(DD, ED) {
        return ED === fa ? DD : ha(DD, ED)
      },
      remove: function(DD, ED) {
        return ED === fa ? DD : Ya(DD, la(DD, ED))
      },
      filter: la,
      invert: xa ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fa).not()
      },
      has: function(DD, ED) {
        return Ua(la(DD, ED), ED)
      },
      hasAny: function(DD, ED) {
        return !Ua(la(DD, ED), fa)
      },
      equals: Ua,
      deserialize: za,
      getFlag: xa ? function(DD) {
        return BigInt(1) << BigInt(DD)
      } : function(DD) {
        return La.fromBit(DD)
      }
    };
    ! function(DD) {
      DD[DD.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", DD[DD.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", DD[DD.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", DD[DD.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", DD[DD.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", DD[DD.RATELIMITED = 4002] = "RATELIMITED", DD[DD.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", DD[DD.INVALID_VERSION = 4004] = "INVALID_VERSION", DD[DD.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(pa || (pa = {})),
    function(DD) {
      DD[DD.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", DD[DD.INVALID_COMMAND = 4002] = "INVALID_COMMAND", DD[DD.INVALID_GUILD = 4003] = "INVALID_GUILD", DD[DD.INVALID_EVENT = 4004] = "INVALID_EVENT", DD[DD.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", DD[DD.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", DD[DD.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", DD[DD.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", DD[DD.INVALID_TOKEN = 4009] = "INVALID_TOKEN", DD[DD.INVALID_USER = 4010] = "INVALID_USER"
    }(ga || (ga = {})),
    function(DD) {
      DD.LANDSCAPE = "landscape", DD.PORTRAIT = "portrait"
    }(Za || (Za = {})),
    function(DD) {
      DD.MOBILE = "mobile", DD.DESKTOP = "desktop"
    }(Oa || (Oa = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: da.getFlag(0),
      KICK_MEMBERS: da.getFlag(1),
      BAN_MEMBERS: da.getFlag(2),
      ADMINISTRATOR: da.getFlag(3),
      MANAGE_CHANNELS: da.getFlag(4),
      MANAGE_GUILD: da.getFlag(5),
      ADD_REACTIONS: da.getFlag(6),
      VIEW_AUDIT_LOG: da.getFlag(7),
      PRIORITY_SPEAKER: da.getFlag(8),
      STREAM: da.getFlag(9),
      VIEW_CHANNEL: da.getFlag(10),
      SEND_MESSAGES: da.getFlag(11),
      SEND_TTS_MESSAGES: da.getFlag(12),
      MANAGE_MESSAGES: da.getFlag(13),
      EMBED_LINKS: da.getFlag(14),
      ATTACH_FILES: da.getFlag(15),
      READ_MESSAGE_HISTORY: da.getFlag(16),
      MENTION_EVERYONE: da.getFlag(17),
      USE_EXTERNAL_EMOJIS: da.getFlag(18),
      VIEW_GUILD_INSIGHTS: da.getFlag(19),
      CONNECT: da.getFlag(20),
      SPEAK: da.getFlag(21),
      MUTE_MEMBERS: da.getFlag(22),
      DEAFEN_MEMBERS: da.getFlag(23),
      MOVE_MEMBERS: da.getFlag(24),
      USE_VAD: da.getFlag(25),
      CHANGE_NICKNAME: da.getFlag(26),
      MANAGE_NICKNAMES: da.getFlag(27),
      MANAGE_ROLES: da.getFlag(28),
      MANAGE_WEBHOOKS: da.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: da.getFlag(30),
      USE_APPLICATION_COMMANDS: da.getFlag(31),
      REQUEST_TO_SPEAK: da.getFlag(32),
      MANAGE_EVENTS: da.getFlag(33),
      MANAGE_THREADS: da.getFlag(34),
      CREATE_PUBLIC_THREADS: da.getFlag(35),
      CREATE_PRIVATE_THREADS: da.getFlag(36),
      USE_EXTERNAL_STICKERS: da.getFlag(37),
      SEND_MESSAGES_IN_THREADS: da.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: da.getFlag(39),
      MODERATE_MEMBERS: da.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: da.getFlag(41),
      USE_SOUNDBOARD: da.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: da.getFlag(43),
      CREATE_EVENTS: da.getFlag(44),
      USE_EXTERNAL_SOUNDS: da.getFlag(45),
      SEND_VOICE_MESSAGES: da.getFlag(46),
      SEND_POLLS: da.getFlag(49),
      USE_EXTERNAL_APPS: da.getFlag(50)
    });

    function Dc(DD) {
      return ta((ED => {
        var aD;
        const [cD] = null !== (aD = Object.entries(DD).find((DD => {
          let [, aD] = DD;
          return aD === ED
        }))) && void 0 !== aD ? aD : [];
        return null != ED && void 0 === cD ? DD.UNHANDLED : ED
      }), pE().or(gE()))
    }

    function Ec(DD) {
      const ED = hE().transform((ED => {
        const aD = DD.safeParse(ED);
        return aD.success ? aD.data : DD._def.defaultValue()
      }));
      return ED.overlayType = DD, ED
    }
    const ac = qa.object({
        image_url: qa.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      cc = qa.object({
        mediaUrl: qa.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      mc = qa.object({
        access_token: qa.union([qa.string(), qa.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      kc = qa.object({
        access_token: qa.string(),
        user: qa.object({
          username: qa.string(),
          discriminator: qa.string(),
          id: qa.string(),
          avatar: qa.union([qa.string(), qa.null()]).optional(),
          public_flags: qa.number(),
          global_name: qa.union([qa.string(), qa.null()]).optional()
        }),
        scopes: qa.array(Ec(qa.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(qa.literal(-1)).default(-1))),
        expires: qa.string(),
        application: qa.object({
          description: qa.string(),
          icon: qa.union([qa.string(), qa.null()]).optional(),
          id: qa.string(),
          rpc_origins: qa.array(qa.string()).optional(),
          name: qa.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Tc = qa.object({
        participants: qa.array(qa.object({
          id: qa.string(),
          username: qa.string(),
          global_name: qa.union([qa.string(), qa.null()]).optional(),
          discriminator: qa.string(),
          avatar: qa.union([qa.string(), qa.null()]).optional(),
          flags: qa.number(),
          bot: qa.boolean(),
          avatar_decoration_data: qa.union([qa.object({
            asset: qa.union([qa.string(), qa.null()]).optional(),
            skuId: qa.string().optional(),
            expiresAt: qa.number().optional()
          }), qa.null()]).optional(),
          premium_type: qa.union([qa.number(), qa.null()]).optional(),
          nickname: qa.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      vc = qa.object({
        command: qa.string(),
        options: qa.array(qa.object({
          name: qa.string(),
          value: qa.string()
        })).optional(),
        content: qa.string().max(2e3).optional(),
        require_launch_channel: qa.boolean().optional(),
        preview_image: qa.object({
          height: qa.number(),
          url: qa.string(),
          width: qa.number()
        }).optional(),
        components: qa.array(qa.object({
          type: qa.literal(1),
          components: qa.array(qa.object({
            type: qa.literal(2),
            style: qa.number().gte(1).lte(5),
            label: qa.string().max(80).optional(),
            custom_id: qa.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: qa.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      nc = qa.object({
        success: qa.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      sc = qa.object({
        custom_id: qa.string().max(64).optional(),
        message: qa.string().max(1e3),
        link_id: qa.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Ic = qa.object({
        success: qa.boolean(),
        didCopyLink: qa.boolean(),
        didSendMessage: qa.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      uc = qa.object({
        relationships: qa.array(qa.object({
          type: qa.number(),
          user: qa.object({
            id: qa.string(),
            username: qa.string(),
            global_name: qa.union([qa.string(), qa.null()]).optional(),
            discriminator: qa.string(),
            avatar: qa.union([qa.string(), qa.null()]).optional(),
            flags: qa.number(),
            bot: qa.boolean(),
            avatar_decoration_data: qa.union([qa.object({
              asset: qa.union([qa.string(), qa.null()]).optional(),
              skuId: qa.string().optional(),
              expiresAt: qa.number().optional()
            }), qa.null()]).optional(),
            premium_type: qa.union([qa.number(), qa.null()]).optional()
          }),
          presence: qa.object({
            status: qa.string(),
            activity: qa.union([qa.object({
              session_id: qa.string().optional(),
              type: qa.number().optional(),
              name: qa.string(),
              url: qa.union([qa.string(), qa.null()]).optional(),
              application_id: qa.string().optional(),
              status_display_type: qa.number().optional(),
              state: qa.string().optional(),
              state_url: qa.string().optional(),
              details: qa.string().optional(),
              details_url: qa.string().optional(),
              emoji: qa.union([qa.object({
                name: qa.string(),
                id: qa.union([qa.string(), qa.null()]).optional(),
                animated: qa.union([qa.boolean(), qa.null()]).optional()
              }), qa.null()]).optional(),
              assets: qa.object({
                large_image: qa.string().optional(),
                large_text: qa.string().optional(),
                large_url: qa.string().optional(),
                small_image: qa.string().optional(),
                small_text: qa.string().optional(),
                small_url: qa.string().optional()
              }).optional(),
              timestamps: qa.object({
                start: qa.number().optional(),
                end: qa.number().optional()
              }).optional(),
              party: qa.object({
                id: qa.string().optional(),
                size: qa.array(qa.number()).min(2).max(2).optional(),
                privacy: qa.number().optional()
              }).optional(),
              secrets: qa.object({
                match: qa.string().optional(),
                join: qa.string().optional()
              }).optional(),
              sync_id: qa.string().optional(),
              created_at: qa.number().optional(),
              instance: qa.boolean().optional(),
              flags: qa.number().optional(),
              metadata: qa.object({}).optional(),
              platform: qa.string().optional(),
              supported_platforms: qa.array(qa.string()).optional(),
              buttons: qa.array(qa.string()).optional(),
              hangStatus: qa.string().optional()
            }), qa.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      yc = qa.object({
        user_id: qa.string(),
        content: qa.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Sc = qa.object({
        id: qa.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Cc = qa.union([qa.object({
        id: qa.string(),
        username: qa.string(),
        global_name: qa.union([qa.string(), qa.null()]).optional(),
        discriminator: qa.string(),
        avatar: qa.union([qa.string(), qa.null()]).optional(),
        flags: qa.number(),
        bot: qa.boolean(),
        avatar_decoration_data: qa.union([qa.object({
          asset: qa.union([qa.string(), qa.null()]).optional(),
          skuId: qa.string().optional(),
          expiresAt: qa.number().optional()
        }), qa.null()]).optional(),
        premium_type: qa.union([qa.number(), qa.null()]).optional()
      }), qa.null()]),
      Fc = qa.object({
        quest_id: qa.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      jc = qa.object({
        quest_id: qa.string(),
        is_enrolled: qa.boolean(),
        enrolled_at: qa.union([qa.string(), qa.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Vc = qa.object({
        quest_id: qa.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      ec = qa.object({
        success: qa.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      bc = qa.object({
        quest_id: qa.string(),
        enrolled_at: qa.union([qa.string(), qa.null()]).optional(),
        completed_at: qa.union([qa.string(), qa.null()]).optional(),
        external_cta_url: qa.string()
      }).describe('Response for "GET_QUEST" Command'),
      Wc = qa.object({
        ticket: qa.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var wc;
    ! function(DD) {
      DD.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", DD.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", DD.AUTHENTICATE = "AUTHENTICATE", DD.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", DD.SHARE_INTERACTION = "SHARE_INTERACTION", DD.SHARE_LINK = "SHARE_LINK", DD.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", DD.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", DD.GET_USER = "GET_USER", DD.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", DD.QUEST_START_TIMER = "QUEST_START_TIMER", DD.GET_QUEST = "GET_QUEST", DD.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(wc || (wc = {}));
    const Mc = qa.object({}).optional().nullable(),
      Ac = qa.void(),
      Pc = {
        [wc.INITIATE_IMAGE_UPLOAD]: {
          request: Ac,
          response: ac
        },
        [wc.OPEN_SHARE_MOMENT_DIALOG]: {
          request: cc,
          response: Mc
        },
        [wc.AUTHENTICATE]: {
          request: mc,
          response: kc
        },
        [wc.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Ac,
          response: Tc
        },
        [wc.SHARE_INTERACTION]: {
          request: vc,
          response: nc
        },
        [wc.SHARE_LINK]: {
          request: sc,
          response: Ic
        },
        [wc.GET_RELATIONSHIPS]: {
          request: Ac,
          response: uc
        },
        [wc.INVITE_USER_EMBEDDED]: {
          request: yc,
          response: Mc
        },
        [wc.GET_USER]: {
          request: Sc,
          response: Cc
        },
        [wc.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Fc,
          response: jc
        },
        [wc.QUEST_START_TIMER]: {
          request: Vc,
          response: ec
        },
        [wc.GET_QUEST]: {
          request: Ac,
          response: bc
        },
        [wc.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Ac,
          response: Wc
        }
      },
      Nc = "DISPATCH";
    var Gc;
    ! function(DD) {
      DD.AUTHORIZE = "AUTHORIZE", DD.GET_GUILDS = "GET_GUILDS", DD.GET_GUILD = "GET_GUILD", DD.GET_CHANNEL = "GET_CHANNEL", DD.GET_CHANNELS = "GET_CHANNELS", DD.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", DD.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", DD.SUBSCRIBE = "SUBSCRIBE", DD.UNSUBSCRIBE = "UNSUBSCRIBE", DD.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", DD.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", DD.SET_ACTIVITY = "SET_ACTIVITY", DD.GET_SKUS = "GET_SKUS", DD.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", DD.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", DD.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", DD.START_PURCHASE = "START_PURCHASE", DD.SET_CONFIG = "SET_CONFIG", DD.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", DD.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", DD.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", DD.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", DD.CAPTURE_LOG = "CAPTURE_LOG", DD.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", DD.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", DD.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", DD.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", DD.AUTHENTICATE = "AUTHENTICATE", DD.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", DD.GET_QUEST = "GET_QUEST", DD.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", DD.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", DD.GET_USER = "GET_USER", DD.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", DD.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", DD.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", DD.QUEST_START_TIMER = "QUEST_START_TIMER", DD.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", DD.SHARE_INTERACTION = "SHARE_INTERACTION", DD.SHARE_LINK = "SHARE_LINK"
    }(Gc || (Gc = {}));
    const tc = sa({
        cmd: pE(),
        data: ka(),
        evt: ca(),
        nonce: pE()
      }).passthrough(),
      Kc = (Dc(Object.assign(Object.assign({}, kc.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), uc.shape.relationships.element),
      Hc = sa({
        id: pE(),
        username: pE(),
        discriminator: pE(),
        global_name: pE().optional().nullable(),
        avatar: pE().optional().nullable(),
        avatar_decoration_data: sa({
          asset: pE(),
          sku_id: pE().optional()
        }).nullable(),
        bot: dE(),
        flags: gE().optional().nullable(),
        premium_type: gE().optional().nullable()
      }),
      Qc = sa({
        user: Hc,
        nick: pE().optional().nullable(),
        roles: na(pE()),
        joined_at: pE(),
        deaf: dE(),
        mute: dE()
      }),
      rc = sa({
        user_id: pE(),
        nick: pE().optional().nullable(),
        guild_id: pE(),
        avatar: pE().optional().nullable(),
        avatar_decoration_data: sa({
          asset: pE(),
          sku_id: pE().optional().nullable()
        }).optional().nullable(),
        color_string: pE().optional().nullable()
      }),
      qc = sa({
        id: pE(),
        name: pE().optional().nullable(),
        roles: na(pE()).optional().nullable(),
        user: Hc.optional().nullable(),
        require_colons: dE().optional().nullable(),
        managed: dE().optional().nullable(),
        animated: dE().optional().nullable(),
        available: dE().optional().nullable()
      }),
      Bc = sa({
        mute: dE(),
        deaf: dE(),
        self_mute: dE(),
        self_deaf: dE(),
        suppress: dE()
      }),
      Jc = sa({
        mute: dE(),
        nick: pE(),
        user: Hc,
        voice_state: Bc,
        volume: gE()
      }),
      Rc = Dc({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Xc = sa({
        name: pE(),
        type: gE(),
        url: pE().optional().nullable(),
        created_at: gE().optional().nullable(),
        timestamps: sa({
          start: gE(),
          end: gE()
        }).partial().optional().nullable(),
        application_id: pE().optional().nullable(),
        details: pE().optional().nullable(),
        details_url: pE().url().optional().nullable(),
        state: pE().optional().nullable(),
        state_url: pE().url().optional().nullable(),
        emoji: qc.optional().nullable(),
        party: sa({
          id: pE().optional().nullable(),
          size: na(gE()).optional().nullable()
        }).optional().nullable(),
        assets: sa({
          large_image: pE().nullable(),
          large_text: pE().nullable(),
          large_url: pE().url().optional().nullable(),
          small_image: pE().nullable(),
          small_text: pE().nullable(),
          small_url: pE().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: sa({
          join: pE(),
          match: pE()
        }).partial().optional().nullable(),
        instance: dE().optional().nullable(),
        flags: gE().optional().nullable()
      }),
      oc = sa({
        id: pE(),
        type: Dc({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: pE(),
        deny: pE()
      }),
      Lc = {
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
      xc = sa({
        id: pE(),
        type: Dc(Lc),
        guild_id: pE().optional().nullable(),
        position: gE().optional().nullable(),
        permission_overwrites: na(oc).optional().nullable(),
        name: pE().optional().nullable(),
        topic: pE().optional().nullable(),
        nsfw: dE().optional().nullable(),
        last_message_id: pE().optional().nullable(),
        bitrate: gE().optional().nullable(),
        user_limit: gE().optional().nullable(),
        rate_limit_per_user: gE().optional().nullable(),
        recipients: na(Hc).optional().nullable(),
        icon: pE().optional().nullable(),
        owner_id: pE().optional().nullable(),
        application_id: pE().optional().nullable(),
        parent_id: pE().optional().nullable(),
        last_pin_timestamp: pE().optional().nullable()
      }),
      ic = sa({
        user: Hc,
        guild_id: pE(),
        status: Rc,
        activities: na(Xc),
        client_status: sa({
          desktop: Rc,
          mobile: Rc,
          web: Rc
        }).partial()
      }),
      zc = sa({
        id: pE(),
        name: pE(),
        color: gE(),
        hoist: dE(),
        position: gE(),
        permissions: pE(),
        managed: dE(),
        mentionable: dE()
      }),
      fc = (sa({
        id: pE(),
        name: pE(),
        owner_id: pE(),
        icon: pE().nullable(),
        icon_hash: pE().optional().nullable(),
        splash: pE().nullable(),
        discovery_splash: pE().nullable(),
        owner: dE().optional().nullable(),
        permissions: pE().optional().nullable(),
        region: pE(),
        afk_channel_id: pE().nullable(),
        afk_timeout: gE(),
        widget_enabled: dE().optional().nullable(),
        widget_channel_id: pE().optional().nullable(),
        verification_level: gE(),
        default_message_notifications: gE(),
        explicit_content_filter: gE(),
        roles: na(zc),
        emojis: na(qc),
        features: na(pE()),
        mfa_level: gE(),
        application_id: pE().nullable(),
        system_channel_id: pE().nullable(),
        system_channel_flags: gE(),
        rules_channel_id: pE().nullable(),
        joined_at: pE().optional().nullable(),
        large: dE().optional().nullable(),
        unavailable: dE().optional().nullable(),
        member_count: gE().optional().nullable(),
        voice_states: na(Bc).optional().nullable(),
        members: na(Qc).optional().nullable(),
        channels: na(xc).optional().nullable(),
        presences: na(ic).optional().nullable(),
        max_presences: gE().optional().nullable(),
        max_members: gE().optional().nullable(),
        vanity_url_code: pE().nullable(),
        description: pE().nullable(),
        banner: pE().nullable(),
        premium_tier: gE(),
        premium_subscription_count: gE().optional().nullable(),
        preferred_locale: pE(),
        public_updates_channel_id: pE().nullable(),
        max_video_channel_users: gE().optional().nullable(),
        approximate_member_count: gE().optional().nullable(),
        approximate_presence_count: gE().optional().nullable()
      }), sa({
        id: pE(),
        guild_id: pE(),
        type: gE(),
        name: pE()
      })),
      lc = sa({
        id: pE(),
        filename: pE(),
        size: gE(),
        url: pE(),
        proxy_url: pE(),
        height: gE().optional().nullable(),
        width: gE().optional().nullable()
      }),
      hc = sa({
        text: pE(),
        icon_url: pE().optional().nullable(),
        proxy_icon_url: pE().optional().nullable()
      }),
      Yc = sa({
        url: pE().optional().nullable(),
        proxy_url: pE().optional().nullable(),
        height: gE().optional().nullable(),
        width: gE().optional().nullable()
      }),
      Uc = Yc.omit({
        proxy_url: !0
      }),
      pc = sa({
        name: pE().optional().nullable(),
        url: pE().optional().nullable()
      }),
      gc = sa({
        name: pE().optional().nullable(),
        url: pE().optional().nullable(),
        icon_url: pE().optional().nullable(),
        proxy_icon_url: pE().optional().nullable()
      }),
      Zc = sa({
        name: pE(),
        value: pE(),
        inline: dE()
      }),
      Oc = sa({
        title: pE().optional().nullable(),
        type: pE().optional().nullable(),
        description: pE().optional().nullable(),
        url: pE().optional().nullable(),
        timestamp: pE().optional().nullable(),
        color: gE().optional().nullable(),
        footer: hc.optional().nullable(),
        image: Yc.optional().nullable(),
        thumbnail: Yc.optional().nullable(),
        video: Uc.optional().nullable(),
        provider: pc.optional().nullable(),
        author: gc.optional().nullable(),
        fields: na(Zc).optional().nullable()
      }),
      dc = sa({
        count: gE(),
        me: dE(),
        emoji: qc
      }),
      Dm = sa({
        type: gE(),
        party_id: pE().optional().nullable()
      }),
      Em = sa({
        id: pE(),
        cover_image: pE().optional().nullable(),
        description: pE(),
        icon: pE().optional().nullable(),
        name: pE()
      }),
      am = sa({
        message_id: pE().optional().nullable(),
        channel_id: pE().optional().nullable(),
        guild_id: pE().optional().nullable()
      }),
      cm = sa({
        id: pE(),
        channel_id: pE(),
        guild_id: pE().optional().nullable(),
        author: Hc.optional().nullable(),
        member: Qc.optional().nullable(),
        content: pE(),
        timestamp: pE(),
        edited_timestamp: pE().optional().nullable(),
        tts: dE(),
        mention_everyone: dE(),
        mentions: na(Hc),
        mention_roles: na(pE()),
        mention_channels: na(fc),
        attachments: na(lc),
        embeds: na(Oc),
        reactions: na(dc).optional().nullable(),
        nonce: ua([pE(), gE()]).optional().nullable(),
        pinned: dE(),
        webhook_id: pE().optional().nullable(),
        type: gE(),
        activity: Dm.optional().nullable(),
        application: Em.optional().nullable(),
        message_reference: am.optional().nullable(),
        flags: gE().optional().nullable(),
        stickers: na(ka()).optional().nullable(),
        referenced_message: ka().optional().nullable()
      }),
      mm = sa({
        id: pE(),
        name: pE()
      }),
      km = sa({
        type: Dc({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: gE(),
        name: pE()
      }),
      Tm = sa({
        type: Dc({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: dE(),
        threshold: gE(),
        shortcut: na(km),
        delay: gE()
      }),
      nm = sa({
        device_id: pE(),
        volume: gE(),
        available_devices: na(mm)
      }),
      sm = (sa({
        type: Dc({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: pE(),
        vendor: sa({
          name: pE(),
          url: pE()
        }),
        model: sa({
          name: pE(),
          url: pE()
        }),
        related: na(pE()),
        echo_cancellation: dE().optional().nullable(),
        noise_suppression: dE().optional().nullable(),
        automatic_gain_control: dE().optional().nullable(),
        hardware_mute: dE().optional().nullable()
      }), sa({
        id: pE(),
        name: pE(),
        type: Dc({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: sa({
          amount: gE(),
          currency: pE()
        }),
        application_id: pE(),
        flags: gE(),
        release_date: pE().nullable()
      })),
      Im = sa({
        id: pE(),
        sku_id: pE(),
        application_id: pE(),
        user_id: pE(),
        gift_code_flags: gE(),
        type: Dc({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: pE().optional().nullable(),
        branches: na(pE()).optional().nullable(),
        starts_at: pE().optional().nullable(),
        ends_at: pE().optional().nullable(),
        parent_id: pE().optional().nullable(),
        consumed: dE().optional().nullable(),
        deleted: dE().optional().nullable(),
        gift_code_batch_id: pE().optional().nullable()
      }),
      um = (Dc({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Dc({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      ym = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Sm = (Dc(ym), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Cm = (Dc(Sm), "ERROR");
    var Fm;
    ! function(DD) {
      DD.READY = "READY", DD.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", DD.SPEAKING_START = "SPEAKING_START", DD.SPEAKING_STOP = "SPEAKING_STOP", DD.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", DD.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", DD.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", DD.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", DD.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", DD.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", DD.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", DD.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", DD.ACTIVITY_JOIN = "ACTIVITY_JOIN", DD.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Fm || (Fm = {}));
    const jm = tc.extend({
        evt: Ma(Fm),
        nonce: pE().nullable(),
        cmd: Wa(Nc),
        data: sa({}).passthrough()
      }),
      Vm = tc.extend({
        evt: Wa(Cm),
        data: sa({
          code: gE(),
          message: pE().optional()
        }).passthrough(),
        cmd: Ma(Gc),
        nonce: pE().nullable()
      }),
      em = jm.extend({
        evt: pE()
      }),
      bm = ua([jm, em, Vm]);
    const Wm = {
      [Fm.READY]: {
        payload: jm.extend({
          evt: Wa(Fm.READY),
          data: sa({
            v: gE(),
            config: sa({
              cdn_host: pE().optional(),
              api_endpoint: pE(),
              environment: pE()
            }),
            user: sa({
              id: pE(),
              username: pE(),
              discriminator: pE(),
              avatar: pE().optional()
            }).optional()
          })
        })
      },
      [Fm.VOICE_STATE_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.VOICE_STATE_UPDATE),
          data: Jc
        }),
        subscribeArgs: sa({
          channel_id: pE()
        })
      },
      [Fm.SPEAKING_START]: {
        payload: jm.extend({
          evt: Wa(Fm.SPEAKING_START),
          data: sa({
            lobby_id: pE().optional(),
            channel_id: pE().optional(),
            user_id: pE()
          })
        }),
        subscribeArgs: sa({
          lobby_id: pE().nullable().optional(),
          channel_id: pE().nullable().optional()
        })
      },
      [Fm.SPEAKING_STOP]: {
        payload: jm.extend({
          evt: Wa(Fm.SPEAKING_STOP),
          data: sa({
            lobby_id: pE().optional(),
            channel_id: pE().optional(),
            user_id: pE()
          })
        }),
        subscribeArgs: sa({
          lobby_id: pE().nullable().optional(),
          channel_id: pE().nullable().optional()
        })
      },
      [Fm.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: sa({
            layout_mode: Dc(Sm)
          })
        })
      },
      [Fm.ORIENTATION_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.ORIENTATION_UPDATE),
          data: sa({
            screen_orientation: Dc(ym),
            orientation: Ma(Za)
          })
        })
      },
      [Fm.CURRENT_USER_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.CURRENT_USER_UPDATE),
          data: Hc
        })
      },
      [Fm.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.CURRENT_GUILD_MEMBER_UPDATE),
          data: rc
        }),
        subscribeArgs: sa({
          guild_id: pE()
        })
      },
      [Fm.ENTITLEMENT_CREATE]: {
        payload: jm.extend({
          evt: Wa(Fm.ENTITLEMENT_CREATE),
          data: sa({
            entitlement: Im
          })
        })
      },
      [Fm.THERMAL_STATE_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.THERMAL_STATE_UPDATE),
          data: sa({
            thermal_state: um
          })
        })
      },
      [Fm.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: sa({
            participants: Tc.shape.participants
          })
        })
      },
      [Fm.RELATIONSHIP_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.RELATIONSHIP_UPDATE),
          data: Kc
        })
      },
      [Fm.ACTIVITY_JOIN]: {
        payload: jm.extend({
          evt: Wa(Fm.ACTIVITY_JOIN),
          data: sa({
            applicationId: pE(),
            secret: pE()
          })
        })
      },
      [Fm.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: jm.extend({
          evt: Wa(Fm.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: sa({
            quest_id: pE(),
            is_enrolled: dE(),
            enrolled_at: pE().date()
          })
        })
      }
    };
    const wm = sa({}).nullable(),
      Mm = sa({
        code: pE()
      }),
      Am = sa({
        guilds: na(sa({
          id: pE(),
          name: pE()
        }))
      }),
      Pm = sa({
        id: pE(),
        name: pE(),
        icon_url: pE().optional(),
        members: na(Qc)
      }),
      Nm = sa({
        id: pE(),
        type: Dc(Lc),
        guild_id: pE().optional().nullable(),
        name: pE().optional().nullable(),
        topic: pE().optional().nullable(),
        bitrate: gE().optional().nullable(),
        user_limit: gE().optional().nullable(),
        position: gE().optional().nullable(),
        voice_states: na(Jc),
        messages: na(cm)
      }),
      Gm = sa({
        channels: na(xc)
      }),
      tm = (Nm.nullable(), Nm.nullable()),
      Km = Nm.nullable(),
      Hm = (sa({
        input: nm,
        output: nm,
        mode: Tm,
        automatic_gain_control: dE(),
        echo_cancellation: dE(),
        noise_suppression: dE(),
        qos: dE(),
        silence_warning: dE(),
        deaf: dE(),
        mute: dE()
      }), sa({
        evt: pE()
      })),
      Qm = sa({
        shortcut: km
      }),
      rm = Xc,
      qm = sa({
        skus: na(sm)
      }),
      Bm = sa({
        entitlements: na(Im)
      }),
      Jm = na(Im).nullable(),
      Rm = sa({
        use_interactive_pip: dE()
      }),
      Xm = sa({
        locale: pE()
      }),
      om = sa({
        enabled: dE()
      }),
      Lm = sa({
        permissions: OE().or(pE())
      }),
      xm = Ec(sa({
        opened: dE().or(ca())
      }).default({
        opened: null
      })),
      im = sa({
        iosKeyboardResizesView: Na(dE())
      }),
      zm = tc.extend({
        cmd: Ma(Gc),
        evt: ca()
      });

    function fm(DD) {
      let {
        cmd: ED,
        data: aD
      } = DD;
      switch (ED) {
        case Gc.AUTHORIZE:
          return Mm.parse(aD);
        case Gc.CAPTURE_SHORTCUT:
          return Qm.parse(aD);
        case Gc.ENCOURAGE_HW_ACCELERATION:
          return om.parse(aD);
        case Gc.GET_CHANNEL:
          return Nm.parse(aD);
        case Gc.GET_CHANNELS:
          return Gm.parse(aD);
        case Gc.GET_CHANNEL_PERMISSIONS:
          return Lm.parse(aD);
        case Gc.GET_GUILD:
          return Pm.parse(aD);
        case Gc.GET_GUILDS:
          return Am.parse(aD);
        case Gc.GET_PLATFORM_BEHAVIORS:
          return im.parse(aD);
        case Gc.GET_CHANNEL:
          return Nm.parse(aD);
        case Gc.SELECT_TEXT_CHANNEL:
          return Km.parse(aD);
        case Gc.SELECT_VOICE_CHANNEL:
          return tm.parse(aD);
        case Gc.SET_ACTIVITY:
          return rm.parse(aD);
        case Gc.GET_SKUS_EMBEDDED:
          return qm.parse(aD);
        case Gc.GET_ENTITLEMENTS_EMBEDDED:
          return Bm.parse(aD);
        case Gc.SET_CONFIG:
          return Rm.parse(aD);
        case Gc.START_PURCHASE:
          return Jm.parse(aD);
        case Gc.SUBSCRIBE:
        case Gc.UNSUBSCRIBE:
          return Hm.parse(aD);
        case Gc.USER_SETTINGS_GET_LOCALE:
          return Xm.parse(aD);
        case Gc.OPEN_EXTERNAL_LINK:
          return xm.parse(aD);
        case Gc.SET_ORIENTATION_LOCK_STATE:
        case Gc.SET_CERTIFIED_DEVICES:
        case Gc.SEND_ANALYTICS_EVENT:
        case Gc.OPEN_INVITE_DIALOG:
        case Gc.CAPTURE_LOG:
        case Gc.GET_SKUS:
        case Gc.GET_ENTITLEMENTS:
          return wm.parse(aD);
        case Gc.AUTHENTICATE:
        case Gc.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Gc.GET_QUEST:
        case Gc.GET_QUEST_ENROLLMENT_STATUS:
        case Gc.GET_RELATIONSHIPS:
        case Gc.GET_USER:
        case Gc.INITIATE_IMAGE_UPLOAD:
        case Gc.INVITE_USER_EMBEDDED:
        case Gc.OPEN_SHARE_MOMENT_DIALOG:
        case Gc.QUEST_START_TIMER:
        case Gc.REQUEST_PROXY_TICKET_REFRESH:
        case Gc.SHARE_INTERACTION:
        case Gc.SHARE_LINK:
          const {
            response: DD
          } = Pc[ED];
          return DD.parse(aD);
        default:
          ! function(DD, ED) {
            throw ED
          }(0, new Error(`Unrecognized command ${ED}`))
      }
    }
    sa({
      frame_id: pE(),
      platform: Ma(Oa).optional().nullable()
    }), sa({
      v: Wa(1),
      encoding: Wa("json").optional(),
      client_id: pE(),
      frame_id: pE()
    });
    const lm = sa({
        code: gE(),
        message: pE().optional()
      }),
      hm = sa({
        evt: pE().nullable(),
        nonce: pE().nullable(),
        data: ka().nullable(),
        cmd: pE()
      }).passthrough();

    function Ym(DD) {
      const ED = hm.parse(DD);
      return null != ED.evt ? ED.evt === Cm ? Vm.parse(ED) : function(DD) {
        const ED = DD.evt;
        if (!(ED in Fm)) throw new Error(`Unrecognized event type ${DD.evt}`);
        return Wm[ED].payload.parse(DD)
      }(bm.parse(ED)) : function(DD) {
        return Object.assign(Object.assign({}, DD), {
          data: fm(DD)
        })
      }(zm.passthrough().parse(ED))
    }

    function Um(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const mD = tc.extend({
        cmd: Wa(ED),
        data: aD
      });
      return async aD => {
        const kD = await DD({
          cmd: ED,
          args: aD,
          transfer: cD(aD)
        });
        return mD.parse(kD).data
      }
    }

    function pm(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const aD = Pc[DD].response,
        cD = tc.extend({
          cmd: Wa(DD),
          data: aD
        });
      return aD => async mD => {
        const kD = await aD({
          cmd: DD,
          args: mD,
          transfer: ED(mD)
        });
        return cD.parse(kD).data
      }
    }
    const gm = DD => Um(DD, Gc.AUTHORIZE, Mm),
      Zm = DD => Um(DD, Gc.CAPTURE_LOG, wm),
      Om = DD => Um(DD, Gc.ENCOURAGE_HW_ACCELERATION, om),
      dm = DD => Um(DD, Gc.GET_CHANNEL, Nm),
      Dk = DD => Um(DD, Gc.GET_ENTITLEMENTS_EMBEDDED, Bm),
      Ek = DD => Um(DD, Gc.GET_SKUS_EMBEDDED, qm),
      ak = DD => Um(DD, Gc.GET_CHANNEL_PERMISSIONS, Lm),
      ck = DD => Um(DD, Gc.GET_PLATFORM_BEHAVIORS, im),
      mk = DD => Um(DD, Gc.OPEN_EXTERNAL_LINK, xm),
      kk = DD => Um(DD, Gc.OPEN_INVITE_DIALOG, wm);
    Xc.OC({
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
      type: Xc.shape.type.optional(),
      instance: Xc.shape.instance.optional()
    }).nullable();
    const Tk = DD => Um(DD, Gc.SET_ACTIVITY, rm),
      vk = DD => Um(DD, Gc.SET_CONFIG, Rm);
    const nk = DD => ({
        lock_state: DD.lock_state,
        picture_in_picture_lock_state: DD.picture_in_picture_lock_state
      }),
      sk = DD => function(DD) {
        let {
          sendCommand: ED,
          cmd: aD,
          response: cD,
          fallbackTransform: mD,
          transferTransform: kD = () => {}
        } = DD;
        const TD = tc.extend({
          cmd: Wa(aD),
          data: cD
        });
        return async DD => {
          try {
            const cD = await ED({
              cmd: aD,
              args: DD,
              transfer: kD(DD)
            });
            return TD.parse(cD).data
          } catch (cD) {
            if (cD.code === ga.INVALID_PAYLOAD) {
              const cD = mD(DD),
                vD = await ED({
                  cmd: aD,
                  args: cD,
                  transfer: kD(cD)
                });
              return TD.parse(vD).data
            }
            throw cD
          }
        }
      }({
        sendCommand: DD,
        cmd: Gc.SET_ORIENTATION_LOCK_STATE,
        response: wm,
        fallbackTransform: nk
      }),
      Ik = DD => Um(DD, Gc.START_PURCHASE, Jm),
      uk = DD => Um(DD, Gc.USER_SETTINGS_GET_LOCALE, Xm),
      yk = pm(wc.AUTHENTICATE),
      Sk = pm(wc.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Ck = pm(wc.GET_QUEST),
      Fk = pm(wc.GET_QUEST_ENROLLMENT_STATUS),
      jk = pm(wc.GET_RELATIONSHIPS),
      Vk = pm(wc.GET_USER),
      ek = pm(wc.INITIATE_IMAGE_UPLOAD),
      bk = pm(wc.INVITE_USER_EMBEDDED),
      Wk = pm(wc.OPEN_SHARE_MOMENT_DIALOG),
      wk = pm(wc.QUEST_START_TIMER),
      Mk = pm(wc.REQUEST_PROXY_TICKET_REFRESH),
      Ak = pm(wc.SHARE_INTERACTION),
      Pk = pm(wc.SHARE_LINK);
    class Nk extends Error {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(ED), this.code = DD, this.message = ED, this.name = "Discord SDK Error"
      }
    }
    const Gk = ["log", "warn", "debug", "info", "error"];
    var tk = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let Kk;
    const Hk = new Uint8Array(16);
    const Qk = [];
    for (let WT = 0; WT < 256; ++WT) Qk.push((WT + 256).toString(16).slice(1));

    function rk(DD, ED, aD) {
      if (tk.randomUUID && !ED && !DD) return tk.randomUUID();
      const cD = (DD = DD || {}).random ?? DD.rng?.() ?? function() {
        if (!Kk) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          Kk = crypto.getRandomValues.bind(crypto)
        }
        return Kk(Hk)
      }();
      if (cD.length < 16) throw new Error("Random bytes length must be >= 16");
      return cD[6] = 15 & cD[6] | 64, cD[8] = 63 & cD[8] | 128,
        function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (Qk[DD[ED + 0]] + Qk[DD[ED + 1]] + Qk[DD[ED + 2]] + Qk[DD[ED + 3]] + "-" + Qk[DD[ED + 4]] + Qk[DD[ED + 5]] + "-" + Qk[DD[ED + 6]] + Qk[DD[ED + 7]] + "-" + Qk[DD[ED + 8]] + Qk[DD[ED + 9]] + "-" + Qk[DD[ED + 10]] + Qk[DD[ED + 11]] + Qk[DD[ED + 12]] + Qk[DD[ED + 13]] + Qk[DD[ED + 14]] + Qk[DD[ED + 15]]).toLowerCase()
        }(cD)
    }
    var qk;
    ! function(DD) {
      DD[DD.HANDSHAKE = 0] = "HANDSHAKE", DD[DD.FRAME = 1] = "FRAME", DD[DD.CLOSE = 2] = "CLOSE", DD[DD.HELLO = 3] = "HELLO"
    }(qk || (qk = {}));
    const Bk = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Jk {
      getTransfer(DD) {
        var ED;
        switch (DD.cmd) {
          case Gc.SUBSCRIBE:
          case Gc.UNSUBSCRIBE:
            return;
          default:
            return null !== (ED = DD.transfer) && void 0 !== ED ? ED : void 0
        }
      }
      constructor(DD, ED) {
        var aD;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new uD, this.pendingCommands = new Map, this.sendCommand = DD => {
            var ED;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const aD = rk();
            null === (ED = this.source) || void 0 === ED || ED.postMessage([qk.FRAME, Object.assign(Object.assign({}, DD), {
              nonce: aD
            })], this.sourceOrigin, this.getTransfer(DD));
            return new Promise(((DD, ED) => {
              this.pendingCommands.set(aD, {
                resolve: DD,
                reject: ED
              })
            }))
          }, this.commands = (aD = this.sendCommand, {
            authorize: gm(aD),
            captureLog: Zm(aD),
            encourageHardwareAcceleration: Om(aD),
            getChannel: dm(aD),
            getChannelPermissions: ak(aD),
            getEntitlements: Dk(aD),
            getPlatformBehaviors: ck(aD),
            getSkus: Ek(aD),
            openExternalLink: mk(aD),
            openInviteDialog: kk(aD),
            setActivity: Tk(aD),
            setConfig: vk(aD),
            setOrientationLockState: sk(aD),
            startPurchase: Ik(aD),
            userSettingsGetLocale: uk(aD),
            getInstanceConnectedParticipants: Sk(aD),
            authenticate: yk(aD),
            getActivityInstanceConnectedParticipants: Sk(aD),
            getQuest: Ck(aD),
            getQuestEnrollmentStatus: Fk(aD),
            getRelationships: jk(aD),
            getUser: Vk(aD),
            initiateImageUpload: ek(aD),
            inviteUserEmbedded: bk(aD),
            openShareMomentDialog: Wk(aD),
            questStartTimer: wk(aD),
            requestProxyTicketRefresh: Mk(aD),
            shareInteraction: Ak(aD),
            shareLink: Pk(aD)
          }), this.handleMessage = DD => {
            if (!Bk.has(DD.origin)) return;
            const ED = DD.data;
            if (!Array.isArray(ED)) return;
            const [aD, cD] = ED;
            switch (aD) {
              case qk.HELLO:
                return;
              case qk.CLOSE:
                return this.handleClose(cD);
              case qk.HANDSHAKE:
                return this.handleHandshake();
              case qk.FRAME:
                return this.handleFrame(cD);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = DD, this.configuration = null !== ED && void 0 !== ED ? ED : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Oa.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const cD = new URLSearchParams(this._getSearch()),
          mD = cD.get("frame_id");
        if (!mD) throw new Error("frame_id query param is not defined");
        this.frameId = mD;
        const kD = cD.get("instance_id");
        if (!kD) throw new Error("instance_id query param is not defined");
        this.instanceId = kD;
        const TD = cD.get("platform");
        if (!TD) throw new Error("platform query param is not defined");
        if (TD !== Oa.DESKTOP && TD !== Oa.MOBILE) throw new Error(`Invalid query param "platform" of "${TD}". Valid values are "${Oa.DESKTOP}" or "${Oa.MOBILE}"`);
        this.platform = TD, this.customId = cD.get("custom_id"), this.referrerId = cD.get("referrer_id"), this.guildId = cD.get("guild_id"), this.channelId = cD.get("channel_id"), this.locationId = cD.get("location_id"), this.mobileAppVersion = cD.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var DD;
          return [null !== (DD = window.parent.opener) && void 0 !== DD ? DD : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(DD, ED) {
        var aD;
        window.removeEventListener("message", this.handleMessage);
        const cD = rk();
        null === (aD = this.source) || void 0 === aD || aD.postMessage([qk.CLOSE, {
          code: DD,
          message: ED,
          nonce: cD
        }], this.sourceOrigin)
      }
      async subscribe(DD, ED) {
        for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD];
        const [kD] = cD, TD = this.eventBus.listenerCount(DD), vD = this.eventBus.on(DD, ED);
        return Object.values(Fm).includes(DD) && DD !== Fm.READY && 0 === TD && await this.sendCommand({
          cmd: Gc.SUBSCRIBE,
          args: kD,
          evt: DD
        }), vD
      }
      async unsubscribe(DD, ED) {
        for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD];
        const [kD] = cD;
        return DD !== Fm.READY && 1 === this.eventBus.listenerCount(DD) && await this.sendCommand({
          cmd: Gc.UNSUBSCRIBE,
          evt: DD,
          args: kD
        }), this.eventBus.off(DD, ED)
      }
      async ready() {
        this.isReady || await new Promise((DD => {
          this.eventBus.once(Fm.READY, DD)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (DD) {
          return -1
        }
        return -1
      }
      handshake() {
        var DD;
        const ED = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          aD = this.parseMajorMobileVersion();
        (this.platform === Oa.DESKTOP || aD >= 250) && (ED.sdk_version = this.sdkVersion), null === (DD = this.source) || void 0 === DD || DD.postMessage([qk.HANDSHAKE, ED], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Fm.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const DD = (DD, ED) => {
          this.commands.captureLog({
            level: DD,
            message: ED
          })
        };
        Gk.forEach((ED => {
          ! function(DD, ED, aD) {
            const cD = DD[ED],
              mD = DD;
            cD && (DD[ED] = function() {
              const DD = [].slice.call(arguments),
                kD = "" + DD.join(" ");
              aD(ED, kD), cD.apply(mD, DD)
            })
          }(console, ED, DD)
        }))
      }
      handleClose(DD) {
        lm.parse(DD)
      }
      handleHandshake() {}
      handleFrame(DD) {
        var ED, aD;
        let cD;
        try {
          cD = Ym(DD)
        } catch (mD) {
          return console.error("Failed to parse", DD), void console.error(mD)
        }
        if ("DISPATCH" === cD.cmd) this.eventBus.emit(cD.evt, cD.data);
        else {
          if (cD.evt === Cm) {
            if (null != cD.nonce) return null === (ED = this.pendingCommands.get(cD.nonce)) || void 0 === ED || ED.reject(cD.data), void this.pendingCommands.delete(cD.nonce);
            this.eventBus.emit("error", new Nk(cD.data.code, cD.data.message))
          }
          if (null == cD.nonce) return void console.error("Missing nonce", DD);
          null === (aD = this.pendingCommands.get(cD.nonce)) || void 0 === aD || aD.resolve(cD), this.pendingCommands.delete(cD.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Rk, Xk = 1e9,
      Lk = !0,
      xk = "[DecimalError] ",
      ik = xk + "Invalid argument: ",
      zk = xk + "Exponent out of range: ",
      fk = Math.floor,
      lk = Math.pow,
      hk = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Yk = 1e7,
      Uk = 9007199254740991,
      pk = fk(1286742750677284.5),
      gk = {};

    function Zk(DD, ED) {
      var aD, cD, mD, kD, TD, vD, nD, sD, ID = DD.constructor,
        uD = ID.precision;
      if (!DD.s || !ED.s) return ED.s || (ED = new ID(DD)), Lk ? vT(ED, uD) : ED;
      if (nD = DD.d, sD = ED.d, TD = DD.e, mD = ED.e, nD = nD.slice(), kD = TD - mD) {
        for (kD < 0 ? (cD = nD, kD = -kD, vD = sD.length) : (cD = sD, mD = TD, vD = nD.length), kD > (vD = (TD = Math.ceil(uD / 7)) > vD ? TD + 1 : vD + 1) && (kD = vD, cD.length = 1), cD.reverse(); kD--;) cD.push(0);
        cD.reverse()
      }
      for ((vD = nD.length) - (kD = sD.length) < 0 && (kD = vD, cD = sD, sD = nD, nD = cD), aD = 0; kD;) aD = (nD[--kD] = nD[kD] + sD[kD] + aD) / Yk | 0, nD[kD] %= Yk;
      for (aD && (nD.unshift(aD), ++mD), vD = nD.length; 0 == nD[--vD];) nD.pop();
      return ED.d = nD, ED.e = mD, Lk ? vT(ED, uD) : ED
    }

    function Ok(DD, ED, aD) {
      if (DD !== ~~DD || DD < ED || DD > aD) throw Error(ik + DD)
    }

    function dk(DD) {
      var ED, aD, cD, mD = DD.length - 1,
        kD = "",
        TD = DD[0];
      if (mD > 0) {
        for (kD += TD, ED = 1; ED < mD; ED++)(aD = 7 - (cD = DD[ED] + "").length) && (kD += mT(aD)), kD += cD;
        (aD = 7 - (cD = (TD = DD[ED]) + "").length) && (kD += mT(aD))
      } else if (0 === TD) return "0";
      for (; TD % 10 === 0;) TD /= 10;
      return kD + TD
    }
    gk.absoluteValue = gk.abs = function() {
      var DD = new this.constructor(this);
      return DD.s && (DD.s = 1), DD
    }, gk.comparedTo = gk.cmp = function(DD) {
      var ED, aD, cD, mD, kD = this;
      if (DD = new kD.constructor(DD), kD.s !== DD.s) return kD.s || -DD.s;
      if (kD.e !== DD.e) return kD.e > DD.e ^ kD.s < 0 ? 1 : -1;
      for (ED = 0, aD = (cD = kD.d.length) < (mD = DD.d.length) ? cD : mD; ED < aD; ++ED)
        if (kD.d[ED] !== DD.d[ED]) return kD.d[ED] > DD.d[ED] ^ kD.s < 0 ? 1 : -1;
      return cD === mD ? 0 : cD > mD ^ kD.s < 0 ? 1 : -1
    }, gk.decimalPlaces = gk.dp = function() {
      var DD = this,
        ED = DD.d.length - 1,
        aD = 7 * (ED - DD.e);
      if (ED = DD.d[ED])
        for (; ED % 10 == 0; ED /= 10) aD--;
      return aD < 0 ? 0 : aD
    }, gk.dividedBy = gk.div = function(DD) {
      return DT(this, new this.constructor(DD))
    }, gk.dividedToIntegerBy = gk.idiv = function(DD) {
      var ED = this.constructor;
      return vT(DT(this, new ED(DD), 0, 1), ED.precision)
    }, gk.equals = gk.eq = function(DD) {
      return !this.cmp(DD)
    }, gk.exponent = function() {
      return aT(this)
    }, gk.greaterThan = gk.gt = function(DD) {
      return this.cmp(DD) > 0
    }, gk.greaterThanOrEqualTo = gk.gte = function(DD) {
      return this.cmp(DD) >= 0
    }, gk.isInteger = gk.isint = function() {
      return this.e > this.d.length - 2
    }, gk.isNegative = gk.isneg = function() {
      return this.s < 0
    }, gk.isPositive = gk.ispos = function() {
      return this.s > 0
    }, gk.isZero = function() {
      return 0 === this.s
    }, gk.lessThan = gk.lt = function(DD) {
      return this.cmp(DD) < 0
    }, gk.lessThanOrEqualTo = gk.lte = function(DD) {
      return this.cmp(DD) < 1
    }, gk.logarithm = gk.log = function(DD) {
      var ED, aD = this,
        cD = aD.constructor,
        mD = cD.precision,
        kD = mD + 5;
      if (void 0 === DD) DD = new cD(10);
      else if ((DD = new cD(DD)).s < 1 || DD.eq(Rk)) throw Error(xk + "NaN");
      if (aD.s < 1) throw Error(xk + (aD.s ? "NaN" : "-Infinity"));
      return aD.eq(Rk) ? new cD(0) : (Lk = !1, ED = DT(kT(aD, kD), kT(DD, kD), kD), Lk = !0, vT(ED, mD))
    }, gk.minus = gk.sub = function(DD) {
      var ED = this;
      return DD = new ED.constructor(DD), ED.s == DD.s ? nT(ED, DD) : Zk(ED, (DD.s = -DD.s, DD))
    }, gk.modulo = gk.mod = function(DD) {
      var ED, aD = this,
        cD = aD.constructor,
        mD = cD.precision;
      if (!(DD = new cD(DD)).s) throw Error(xk + "NaN");
      return aD.s ? (Lk = !1, ED = DT(aD, DD, 0, 1).times(DD), Lk = !0, aD.minus(ED)) : vT(new cD(aD), mD)
    }, gk.naturalExponential = gk.exp = function() {
      return ET(this)
    }, gk.naturalLogarithm = gk.ln = function() {
      return kT(this)
    }, gk.negated = gk.neg = function() {
      var DD = new this.constructor(this);
      return DD.s = -DD.s || 0, DD
    }, gk.plus = gk.add = function(DD) {
      var ED = this;
      return DD = new ED.constructor(DD), ED.s == DD.s ? Zk(ED, DD) : nT(ED, (DD.s = -DD.s, DD))
    }, gk.precision = gk.sd = function(DD) {
      var ED, aD, cD, mD = this;
      if (void 0 !== DD && DD !== !!DD && 1 !== DD && 0 !== DD) throw Error(ik + DD);
      if (ED = aT(mD) + 1, aD = 7 * (cD = mD.d.length - 1) + 1, cD = mD.d[cD]) {
        for (; cD % 10 == 0; cD /= 10) aD--;
        for (cD = mD.d[0]; cD >= 10; cD /= 10) aD++
      }
      return DD && ED > aD ? ED : aD
    }, gk.squareRoot = gk.sqrt = function() {
      var DD, ED, aD, cD, mD, kD, TD, vD = this,
        nD = vD.constructor;
      if (vD.s < 1) {
        if (!vD.s) return new nD(0);
        throw Error(xk + "NaN")
      }
      for (DD = aT(vD), Lk = !1, 0 == (mD = Math.sqrt(+vD)) || mD == 1 / 0 ? (((ED = dk(vD.d)).length + DD) % 2 == 0 && (ED += "0"), mD = Math.sqrt(ED), DD = fk((DD + 1) / 2) - (DD < 0 || DD % 2), cD = new nD(ED = mD == 1 / 0 ? "5e" + DD : (ED = mD.toExponential()).slice(0, ED.indexOf("e") + 1) + DD)) : cD = new nD(mD.toString()), mD = TD = (aD = nD.precision) + 3;;)
        if (cD = (kD = cD).plus(DT(vD, kD, TD + 2)).times(.5), dk(kD.d).slice(0, TD) === (ED = dk(cD.d)).slice(0, TD)) {
          if (ED = ED.slice(TD - 3, TD + 1), mD == TD && "4999" == ED) {
            if (vT(kD, aD + 1, 0), kD.times(kD).eq(vD)) {
              cD = kD;
              break
            }
          } else if ("9999" != ED) break;
          TD += 4
        } return Lk = !0, vT(cD, aD)
    }, gk.times = gk.mul = function(DD) {
      var ED, aD, cD, mD, kD, TD, vD, nD, sD, ID = this,
        uD = ID.constructor,
        yD = ID.d,
        SD = (DD = new uD(DD)).d;
      if (!ID.s || !DD.s) return new uD(0);
      for (DD.s *= ID.s, aD = ID.e + DD.e, (nD = yD.length) < (sD = SD.length) && (kD = yD, yD = SD, SD = kD, TD = nD, nD = sD, sD = TD), kD = [], cD = TD = nD + sD; cD--;) kD.push(0);
      for (cD = sD; --cD >= 0;) {
        for (ED = 0, mD = nD + cD; mD > cD;) vD = kD[mD] + SD[cD] * yD[mD - cD - 1] + ED, kD[mD--] = vD % Yk | 0, ED = vD / Yk | 0;
        kD[mD] = (kD[mD] + ED) % Yk | 0
      }
      for (; !kD[--TD];) kD.pop();
      return ED ? ++aD : kD.shift(), DD.d = kD, DD.e = aD, Lk ? vT(DD, uD.precision) : DD
    }, gk.toDecimalPlaces = gk.todp = function(DD, ED) {
      var aD = this,
        cD = aD.constructor;
      return aD = new cD(aD), void 0 === DD ? aD : (Ok(DD, 0, Xk), void 0 === ED ? ED = cD.rounding : Ok(ED, 0, 8), vT(aD, DD + aT(aD) + 1, ED))
    }, gk.toExponential = function(DD, ED) {
      var aD, cD = this,
        mD = cD.constructor;
      return void 0 === DD ? aD = sT(cD, !0) : (Ok(DD, 0, Xk), void 0 === ED ? ED = mD.rounding : Ok(ED, 0, 8), aD = sT(cD = vT(new mD(cD), DD + 1, ED), !0, DD + 1)), aD
    }, gk.toFixed = function(DD, ED) {
      var aD, cD, mD = this,
        kD = mD.constructor;
      return void 0 === DD ? sT(mD) : (Ok(DD, 0, Xk), void 0 === ED ? ED = kD.rounding : Ok(ED, 0, 8), aD = sT((cD = vT(new kD(mD), DD + aT(mD) + 1, ED)).abs(), !1, DD + aT(cD) + 1), mD.isneg() && !mD.isZero() ? "-" + aD : aD)
    }, gk.toInteger = gk.toint = function() {
      var DD = this,
        ED = DD.constructor;
      return vT(new ED(DD), aT(DD) + 1, ED.rounding)
    }, gk.toNumber = function() {
      return +this
    }, gk.toPower = gk.pow = function(DD) {
      var ED, aD, cD, mD, kD, TD, vD = this,
        nD = vD.constructor,
        sD = +(DD = new nD(DD));
      if (!DD.s) return new nD(Rk);
      if (!(vD = new nD(vD)).s) {
        if (DD.s < 1) throw Error(xk + "Infinity");
        return vD
      }
      if (vD.eq(Rk)) return vD;
      if (cD = nD.precision, DD.eq(Rk)) return vT(vD, cD);
      if (TD = (ED = DD.e) >= (aD = DD.d.length - 1), kD = vD.s, TD) {
        if ((aD = sD < 0 ? -sD : sD) <= Uk) {
          for (mD = new nD(Rk), ED = Math.ceil(cD / 7 + 4), Lk = !1; aD % 2 && IT((mD = mD.times(vD)).d, ED), 0 !== (aD = fk(aD / 2));) IT((vD = vD.times(vD)).d, ED);
          return Lk = !0, DD.s < 0 ? new nD(Rk).div(mD) : vT(mD, cD)
        }
      } else if (kD < 0) throw Error(xk + "NaN");
      return kD = kD < 0 && 1 & DD.d[Math.max(ED, aD)] ? -1 : 1, vD.s = 1, Lk = !1, mD = DD.times(kT(vD, cD + 12)), Lk = !0, (mD = ET(mD)).s = kD, mD
    }, gk.toPrecision = function(DD, ED) {
      var aD, cD, mD = this,
        kD = mD.constructor;
      return void 0 === DD ? cD = sT(mD, (aD = aT(mD)) <= kD.toExpNeg || aD >= kD.toExpPos) : (Ok(DD, 1, Xk), void 0 === ED ? ED = kD.rounding : Ok(ED, 0, 8), cD = sT(mD = vT(new kD(mD), DD, ED), DD <= (aD = aT(mD)) || aD <= kD.toExpNeg, DD)), cD
    }, gk.toSignificantDigits = gk.tosd = function(DD, ED) {
      var aD = this.constructor;
      return void 0 === DD ? (DD = aD.precision, ED = aD.rounding) : (Ok(DD, 1, Xk), void 0 === ED ? ED = aD.rounding : Ok(ED, 0, 8)), vT(new aD(this), DD, ED)
    }, gk.toString = gk.valueOf = gk.val = gk.toJSON = gk[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var DD = this,
        ED = aT(DD),
        aD = DD.constructor;
      return sT(DD, ED <= aD.toExpNeg || ED >= aD.toExpPos)
    };
    var DT = function() {
      function DD(DD, ED) {
        var aD, cD = 0,
          mD = DD.length;
        for (DD = DD.slice(); mD--;) aD = DD[mD] * ED + cD, DD[mD] = aD % Yk | 0, cD = aD / Yk | 0;
        return cD && DD.unshift(cD), DD
      }

      function ED(DD, ED, aD, cD) {
        var mD, kD;
        if (aD != cD) kD = aD > cD ? 1 : -1;
        else
          for (mD = kD = 0; mD < aD; mD++)
            if (DD[mD] != ED[mD]) {
              kD = DD[mD] > ED[mD] ? 1 : -1;
              break
            } return kD
      }

      function aD(DD, ED, aD) {
        for (var cD = 0; aD--;) DD[aD] -= cD, cD = DD[aD] < ED[aD] ? 1 : 0, DD[aD] = cD * Yk + DD[aD] - ED[aD];
        for (; !DD[0] && DD.length > 1;) DD.shift()
      }
      return function(cD, mD, kD, TD) {
        var vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND = cD.constructor,
          GD = cD.s == mD.s ? 1 : -1,
          tD = cD.d,
          KD = mD.d;
        if (!cD.s) return new ND(cD);
        if (!mD.s) throw Error(xk + "Division by zero");
        for (nD = cD.e - mD.e, AD = KD.length, wD = tD.length, CD = (SD = new ND(GD)).d = [], sD = 0; KD[sD] == (tD[sD] || 0);) ++sD;
        if (KD[sD] > (tD[sD] || 0) && --nD, (eD = null == kD ? kD = ND.precision : TD ? kD + (aT(cD) - aT(mD)) + 1 : kD) < 0) return new ND(0);
        if (eD = eD / 7 + 2 | 0, sD = 0, 1 == AD)
          for (ID = 0, KD = KD[0], eD++;
            (sD < wD || ID) && eD--; sD++) bD = ID * Yk + (tD[sD] || 0), CD[sD] = bD / KD | 0, ID = bD % KD | 0;
        else {
          for ((ID = Yk / (KD[0] + 1) | 0) > 1 && (KD = DD(KD, ID), tD = DD(tD, ID), AD = KD.length, wD = tD.length), WD = AD, jD = (FD = tD.slice(0, AD)).length; jD < AD;) FD[jD++] = 0;
          (PD = KD.slice()).unshift(0), MD = KD[0], KD[1] >= Yk / 2 && ++MD;
          do {
            ID = 0, (vD = ED(KD, FD, AD, jD)) < 0 ? (VD = FD[0], AD != jD && (VD = VD * Yk + (FD[1] || 0)), (ID = VD / MD | 0) > 1 ? (ID >= Yk && (ID = Yk - 1), 1 == (vD = ED(uD = DD(KD, ID), FD, yD = uD.length, jD = FD.length)) && (ID--, aD(uD, AD < yD ? PD : KD, yD))) : (0 == ID && (vD = ID = 1), uD = KD.slice()), (yD = uD.length) < jD && uD.unshift(0), aD(FD, uD, jD), -1 == vD && (vD = ED(KD, FD, AD, jD = FD.length)) < 1 && (ID++, aD(FD, AD < jD ? PD : KD, jD)), jD = FD.length) : 0 === vD && (ID++, FD = [0]), CD[sD++] = ID, vD && FD[0] ? FD[jD++] = tD[WD] || 0 : (FD = [tD[WD]], jD = 1)
          } while ((WD++ < wD || void 0 !== FD[0]) && eD--)
        }
        return CD[0] || CD.shift(), SD.e = nD, vT(SD, TD ? kD + aT(SD) + 1 : kD)
      }
    }();

    function ET(DD, ED) {
      var aD, cD, mD, kD, TD, vD = 0,
        nD = 0,
        sD = DD.constructor,
        ID = sD.precision;
      if (aT(DD) > 16) throw Error(zk + aT(DD));
      if (!DD.s) return new sD(Rk);
      for (null == ED ? (Lk = !1, TD = ID) : TD = ED, kD = new sD(.03125); DD.abs().gte(.1);) DD = DD.times(kD), nD += 5;
      for (TD += Math.log(lk(2, nD)) / Math.LN10 * 2 + 5 | 0, aD = cD = mD = new sD(Rk), sD.precision = TD;;) {
        if (cD = vT(cD.times(DD), TD), aD = aD.times(++vD), dk((kD = mD.plus(DT(cD, aD, TD))).d).slice(0, TD) === dk(mD.d).slice(0, TD)) {
          for (; nD--;) mD = vT(mD.times(mD), TD);
          return sD.precision = ID, null == ED ? (Lk = !0, vT(mD, ID)) : mD
        }
        mD = kD
      }
    }

    function aT(DD) {
      for (var ED = 7 * DD.e, aD = DD.d[0]; aD >= 10; aD /= 10) ED++;
      return ED
    }

    function cT(DD, ED, aD) {
      if (ED > DD.LN10.sd()) throw Lk = !0, aD && (DD.precision = aD), Error(xk + "LN10 precision limit exceeded");
      return vT(new DD(DD.LN10), ED)
    }

    function mT(DD) {
      for (var ED = ""; DD--;) ED += "0";
      return ED
    }

    function kT(DD, ED) {
      var aD, cD, mD, kD, TD, vD, nD, sD, ID, uD = 1,
        yD = DD,
        SD = yD.d,
        CD = yD.constructor,
        FD = CD.precision;
      if (yD.s < 1) throw Error(xk + (yD.s ? "NaN" : "-Infinity"));
      if (yD.eq(Rk)) return new CD(0);
      if (null == ED ? (Lk = !1, sD = FD) : sD = ED, yD.eq(10)) return null == ED && (Lk = !0), cT(CD, sD);
      if (sD += 10, CD.precision = sD, cD = (aD = dk(SD)).charAt(0), kD = aT(yD), !(Math.abs(kD) < 15e14)) return nD = cT(CD, sD + 2, FD).times(kD + ""), yD = kT(new CD(cD + "." + aD.slice(1)), sD - 10).plus(nD), CD.precision = FD, null == ED ? (Lk = !0, vT(yD, FD)) : yD;
      for (; cD < 7 && 1 != cD || 1 == cD && aD.charAt(1) > 3;) cD = (aD = dk((yD = yD.times(DD)).d)).charAt(0), uD++;
      for (kD = aT(yD), cD > 1 ? (yD = new CD("0." + aD), kD++) : yD = new CD(cD + "." + aD.slice(1)), vD = TD = yD = DT(yD.minus(Rk), yD.plus(Rk), sD), ID = vT(yD.times(yD), sD), mD = 3;;) {
        if (TD = vT(TD.times(ID), sD), dk((nD = vD.plus(DT(TD, new CD(mD), sD))).d).slice(0, sD) === dk(vD.d).slice(0, sD)) return vD = vD.times(2), 0 !== kD && (vD = vD.plus(cT(CD, sD + 2, FD).times(kD + ""))), vD = DT(vD, new CD(uD), sD), CD.precision = FD, null == ED ? (Lk = !0, vT(vD, FD)) : vD;
        vD = nD, mD += 2
      }
    }

    function TT(DD, ED) {
      var aD, cD, mD;
      for ((aD = ED.indexOf(".")) > -1 && (ED = ED.replace(".", "")), (cD = ED.search(/e/i)) > 0 ? (aD < 0 && (aD = cD), aD += +ED.slice(cD + 1), ED = ED.substring(0, cD)) : aD < 0 && (aD = ED.length), cD = 0; 48 === ED.charCodeAt(cD);) ++cD;
      for (mD = ED.length; 48 === ED.charCodeAt(mD - 1);) --mD;
      if (ED = ED.slice(cD, mD)) {
        if (mD -= cD, aD = aD - cD - 1, DD.e = fk(aD / 7), DD.d = [], cD = (aD + 1) % 7, aD < 0 && (cD += 7), cD < mD) {
          for (cD && DD.d.push(+ED.slice(0, cD)), mD -= 7; cD < mD;) DD.d.push(+ED.slice(cD, cD += 7));
          cD = 7 - (ED = ED.slice(cD)).length
        } else cD -= mD;
        for (; cD--;) ED += "0";
        if (DD.d.push(+ED), Lk && (DD.e > pk || DD.e < -pk)) throw Error(zk + aD)
      } else DD.s = 0, DD.e = 0, DD.d = [0];
      return DD
    }

    function vT(DD, ED, aD) {
      var cD, mD, kD, TD, vD, nD, sD, ID, uD = DD.d;
      for (TD = 1, kD = uD[0]; kD >= 10; kD /= 10) TD++;
      if ((cD = ED - TD) < 0) cD += 7, mD = ED, sD = uD[ID = 0];
      else {
        if ((ID = Math.ceil((cD + 1) / 7)) >= (kD = uD.length)) return DD;
        for (sD = kD = uD[ID], TD = 1; kD >= 10; kD /= 10) TD++;
        mD = (cD %= 7) - 7 + TD
      }
      if (void 0 !== aD && (vD = sD / (kD = lk(10, TD - mD - 1)) % 10 | 0, nD = ED < 0 || void 0 !== uD[ID + 1] || sD % kD, nD = aD < 4 ? (vD || nD) && (0 == aD || aD == (DD.s < 0 ? 3 : 2)) : vD > 5 || 5 == vD && (4 == aD || nD || 6 == aD && (cD > 0 ? mD > 0 ? sD / lk(10, TD - mD) : 0 : uD[ID - 1]) % 10 & 1 || aD == (DD.s < 0 ? 8 : 7))), ED < 1 || !uD[0]) return nD ? (kD = aT(DD), uD.length = 1, ED = ED - kD - 1, uD[0] = lk(10, (7 - ED % 7) % 7), DD.e = fk(-ED / 7) || 0) : (uD.length = 1, uD[0] = DD.e = DD.s = 0), DD;
      if (0 == cD ? (uD.length = ID, kD = 1, ID--) : (uD.length = ID + 1, kD = lk(10, 7 - cD), uD[ID] = mD > 0 ? (sD / lk(10, TD - mD) % lk(10, mD) | 0) * kD : 0), nD)
        for (;;) {
          if (0 == ID) {
            (uD[0] += kD) == Yk && (uD[0] = 1, ++DD.e);
            break
          }
          if (uD[ID] += kD, uD[ID] != Yk) break;
          uD[ID--] = 0, kD = 1
        }
      for (cD = uD.length; 0 === uD[--cD];) uD.pop();
      if (Lk && (DD.e > pk || DD.e < -pk)) throw Error(zk + aT(DD));
      return DD
    }

    function nT(DD, ED) {
      var aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD = DD.constructor,
        SD = yD.precision;
      if (!DD.s || !ED.s) return ED.s ? ED.s = -ED.s : ED = new yD(DD), Lk ? vT(ED, SD) : ED;
      if (nD = DD.d, uD = ED.d, cD = ED.e, sD = DD.e, nD = nD.slice(), TD = sD - cD) {
        for ((ID = TD < 0) ? (aD = nD, TD = -TD, vD = uD.length) : (aD = uD, cD = sD, vD = nD.length), TD > (mD = Math.max(Math.ceil(SD / 7), vD) + 2) && (TD = mD, aD.length = 1), aD.reverse(), mD = TD; mD--;) aD.push(0);
        aD.reverse()
      } else {
        for ((ID = (mD = nD.length) < (vD = uD.length)) && (vD = mD), mD = 0; mD < vD; mD++)
          if (nD[mD] != uD[mD]) {
            ID = nD[mD] < uD[mD];
            break
          } TD = 0
      }
      for (ID && (aD = nD, nD = uD, uD = aD, ED.s = -ED.s), vD = nD.length, mD = uD.length - vD; mD > 0; --mD) nD[vD++] = 0;
      for (mD = uD.length; mD > TD;) {
        if (nD[--mD] < uD[mD]) {
          for (kD = mD; kD && 0 === nD[--kD];) nD[kD] = Yk - 1;
          --nD[kD], nD[mD] += Yk
        }
        nD[mD] -= uD[mD]
      }
      for (; 0 === nD[--vD];) nD.pop();
      for (; 0 === nD[0]; nD.shift()) --cD;
      return nD[0] ? (ED.d = nD, ED.e = cD, Lk ? vT(ED, SD) : ED) : new yD(0)
    }

    function sT(DD, ED, aD) {
      var cD, mD = aT(DD),
        kD = dk(DD.d),
        TD = kD.length;
      return ED ? (aD && (cD = aD - TD) > 0 ? kD = kD.charAt(0) + "." + kD.slice(1) + mT(cD) : TD > 1 && (kD = kD.charAt(0) + "." + kD.slice(1)), kD = kD + (mD < 0 ? "e" : "e+") + mD) : mD < 0 ? (kD = "0." + mT(-mD - 1) + kD, aD && (cD = aD - TD) > 0 && (kD += mT(cD))) : mD >= TD ? (kD += mT(mD + 1 - TD), aD && (cD = aD - mD - 1) > 0 && (kD = kD + "." + mT(cD))) : ((cD = mD + 1) < TD && (kD = kD.slice(0, cD) + "." + kD.slice(cD)), aD && (cD = aD - TD) > 0 && (mD + 1 === TD && (kD += "."), kD += mT(cD))), DD.s < 0 ? "-" + kD : kD
    }

    function IT(DD, ED) {
      if (DD.length > ED) return DD.length = ED, !0
    }

    function uT(DD) {
      if (!DD || "object" !== typeof DD) throw Error(xk + "Object expected");
      var ED, aD, cD, mD = ["precision", 1, Xk, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (ED = 0; ED < mD.length; ED += 3)
        if (void 0 !== (cD = DD[aD = mD[ED]])) {
          if (!(fk(cD) === cD && cD >= mD[ED + 1] && cD <= mD[ED + 2])) throw Error(ik + aD + ": " + cD);
          this[aD] = cD
        } if (void 0 !== (cD = DD[aD = "LN10"])) {
        if (cD != Math.LN10) throw Error(ik + aD + ": " + cD);
        this[aD] = new this(cD)
      }
      return this
    }
    var yT = function DD(ED) {
      var aD, cD, mD;

      function kD(DD) {
        var ED = this;
        if (!(ED instanceof kD)) return new kD(DD);
        if (ED.constructor = kD, DD instanceof kD) return ED.s = DD.s, ED.e = DD.e, void(ED.d = (DD = DD.d) ? DD.slice() : DD);
        if ("number" === typeof DD) {
          if (0 * DD !== 0) throw Error(ik + DD);
          if (DD > 0) ED.s = 1;
          else {
            if (!(DD < 0)) return ED.s = 0, ED.e = 0, void(ED.d = [0]);
            DD = -DD, ED.s = -1
          }
          return DD === ~~DD && DD < 1e7 ? (ED.e = 0, void(ED.d = [DD])) : TT(ED, DD.toString())
        }
        if ("string" !== typeof DD) throw Error(ik + DD);
        if (45 === DD.charCodeAt(0) ? (DD = DD.slice(1), ED.s = -1) : ED.s = 1, !hk.test(DD)) throw Error(ik + DD);
        TT(ED, DD)
      }
      if (kD.prototype = gk, kD.ROUND_UP = 0, kD.ROUND_DOWN = 1, kD.ROUND_CEIL = 2, kD.ROUND_FLOOR = 3, kD.ROUND_HALF_UP = 4, kD.ROUND_HALF_DOWN = 5, kD.ROUND_HALF_EVEN = 6, kD.ROUND_HALF_CEIL = 7, kD.ROUND_HALF_FLOOR = 8, kD.clone = DD, kD.config = kD.set = uT, void 0 === ED && (ED = {}), ED)
        for (mD = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], aD = 0; aD < mD.length;) ED.hasOwnProperty(cD = mD[aD++]) || (ED[cD] = this[cD]);
      return kD.config(ED), kD
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Rk = new yT(1);
    var ST, CT = yT;
    ! function(DD) {
      DD.AED = "aed", DD.AFN = "afn", DD.ALL = "all", DD.AMD = "amd", DD.ANG = "ang", DD.AOA = "aoa", DD.ARS = "ars", DD.AUD = "aud", DD.AWG = "awg", DD.AZN = "azn", DD.BAM = "bam", DD.BBD = "bbd", DD.BDT = "bdt", DD.BGN = "bgn", DD.BHD = "bhd", DD.BIF = "bif", DD.BMD = "bmd", DD.BND = "bnd", DD.BOB = "bob", DD.BOV = "bov", DD.BRL = "brl", DD.BSD = "bsd", DD.BTN = "btn", DD.BWP = "bwp", DD.BYN = "byn", DD.BYR = "byr", DD.BZD = "bzd", DD.CAD = "cad", DD.CDF = "cdf", DD.CHE = "che", DD.CHF = "chf", DD.CHW = "chw", DD.CLF = "clf", DD.CLP = "clp", DD.CNY = "cny", DD.COP = "cop", DD.COU = "cou", DD.CRC = "crc", DD.CUC = "cuc", DD.CUP = "cup", DD.CVE = "cve", DD.CZK = "czk", DD.DJF = "djf", DD.DKK = "dkk", DD.DOP = "dop", DD.DZD = "dzd", DD.EGP = "egp", DD.ERN = "ern", DD.ETB = "etb", DD.EUR = "eur", DD.FJD = "fjd", DD.FKP = "fkp", DD.GBP = "gbp", DD.GEL = "gel", DD.GHS = "ghs", DD.GIP = "gip", DD.GMD = "gmd", DD.GNF = "gnf", DD.GTQ = "gtq", DD.GYD = "gyd", DD.HKD = "hkd", DD.HNL = "hnl", DD.HRK = "hrk", DD.HTG = "htg", DD.HUF = "huf", DD.IDR = "idr", DD.ILS = "ils", DD.INR = "inr", DD.IQD = "iqd", DD.IRR = "irr", DD.ISK = "isk", DD.JMD = "jmd", DD.JOD = "jod", DD.JPY = "jpy", DD.KES = "kes", DD.KGS = "kgs", DD.KHR = "khr", DD.KMF = "kmf", DD.KPW = "kpw", DD.KRW = "krw", DD.KWD = "kwd", DD.KYD = "kyd", DD.KZT = "kzt", DD.LAK = "lak", DD.LBP = "lbp", DD.LKR = "lkr", DD.LRD = "lrd", DD.LSL = "lsl", DD.LTL = "ltl", DD.LVL = "lvl", DD.LYD = "lyd", DD.MAD = "mad", DD.MDL = "mdl", DD.MGA = "mga", DD.MKD = "mkd", DD.MMK = "mmk", DD.MNT = "mnt", DD.MOP = "mop", DD.MRO = "mro", DD.MUR = "mur", DD.MVR = "mvr", DD.MWK = "mwk", DD.MXN = "mxn", DD.MXV = "mxv", DD.MYR = "myr", DD.MZN = "mzn", DD.NAD = "nad", DD.NGN = "ngn", DD.NIO = "nio", DD.NOK = "nok", DD.NPR = "npr", DD.NZD = "nzd", DD.OMR = "omr", DD.PAB = "pab", DD.PEN = "pen", DD.PGK = "pgk", DD.PHP = "php", DD.PKR = "pkr", DD.PLN = "pln", DD.PYG = "pyg", DD.QAR = "qar", DD.RON = "ron", DD.RSD = "rsd", DD.RUB = "rub", DD.RWF = "rwf", DD.SAR = "sar", DD.SBD = "sbd", DD.SCR = "scr", DD.SDG = "sdg", DD.SEK = "sek", DD.SGD = "sgd", DD.SHP = "shp", DD.SLL = "sll", DD.SOS = "sos", DD.SRD = "srd", DD.SSP = "ssp", DD.STD = "std", DD.SVC = "svc", DD.SYP = "syp", DD.SZL = "szl", DD.THB = "thb", DD.TJS = "tjs", DD.TMT = "tmt", DD.TND = "tnd", DD.TOP = "top", DD.TRY = "try", DD.TTD = "ttd", DD.TWD = "twd", DD.TZS = "tzs", DD.UAH = "uah", DD.UGX = "ugx", DD.USD = "usd", DD.USN = "usn", DD.USS = "uss", DD.UYI = "uyi", DD.UYU = "uyu", DD.UZS = "uzs", DD.VEF = "vef", DD.VND = "vnd", DD.VUV = "vuv", DD.WST = "wst", DD.XAF = "xaf", DD.XAG = "xag", DD.XAU = "xau", DD.XBA = "xba", DD.XBB = "xbb", DD.XBC = "xbc", DD.XBD = "xbd", DD.XCD = "xcd", DD.XDR = "xdr", DD.XFU = "xfu", DD.XOF = "xof", DD.XPD = "xpd", DD.XPF = "xpf", DD.XPT = "xpt", DD.XSU = "xsu", DD.XTS = "xts", DD.XUA = "xua", DD.YER = "yer", DD.ZAR = "zar", DD.ZMW = "zmw", DD.ZWL = "zwl"
    }(ST || (ST = {}));
    const FT = {
      [ST.AED]: 2,
      [ST.AFN]: 2,
      [ST.ALL]: 2,
      [ST.AMD]: 2,
      [ST.ANG]: 2,
      [ST.AOA]: 2,
      [ST.ARS]: 2,
      [ST.AUD]: 2,
      [ST.AWG]: 2,
      [ST.AZN]: 2,
      [ST.BAM]: 2,
      [ST.BBD]: 2,
      [ST.BDT]: 2,
      [ST.BGN]: 2,
      [ST.BHD]: 3,
      [ST.BIF]: 0,
      [ST.BMD]: 2,
      [ST.BND]: 2,
      [ST.BOB]: 2,
      [ST.BOV]: 2,
      [ST.BRL]: 2,
      [ST.BSD]: 2,
      [ST.BTN]: 2,
      [ST.BWP]: 2,
      [ST.BYR]: 0,
      [ST.BYN]: 2,
      [ST.BZD]: 2,
      [ST.CAD]: 2,
      [ST.CDF]: 2,
      [ST.CHE]: 2,
      [ST.CHF]: 2,
      [ST.CHW]: 2,
      [ST.CLF]: 0,
      [ST.CLP]: 0,
      [ST.CNY]: 2,
      [ST.COP]: 2,
      [ST.COU]: 2,
      [ST.CRC]: 2,
      [ST.CUC]: 2,
      [ST.CUP]: 2,
      [ST.CVE]: 2,
      [ST.CZK]: 2,
      [ST.DJF]: 0,
      [ST.DKK]: 2,
      [ST.DOP]: 2,
      [ST.DZD]: 2,
      [ST.EGP]: 2,
      [ST.ERN]: 2,
      [ST.ETB]: 2,
      [ST.EUR]: 2,
      [ST.FJD]: 2,
      [ST.FKP]: 2,
      [ST.GBP]: 2,
      [ST.GEL]: 2,
      [ST.GHS]: 2,
      [ST.GIP]: 2,
      [ST.GMD]: 2,
      [ST.GNF]: 0,
      [ST.GTQ]: 2,
      [ST.GYD]: 2,
      [ST.HKD]: 2,
      [ST.HNL]: 2,
      [ST.HRK]: 2,
      [ST.HTG]: 2,
      [ST.HUF]: 2,
      [ST.IDR]: 2,
      [ST.ILS]: 2,
      [ST.INR]: 2,
      [ST.IQD]: 3,
      [ST.IRR]: 2,
      [ST.ISK]: 0,
      [ST.JMD]: 2,
      [ST.JOD]: 3,
      [ST.JPY]: 0,
      [ST.KES]: 2,
      [ST.KGS]: 2,
      [ST.KHR]: 2,
      [ST.KMF]: 0,
      [ST.KPW]: 2,
      [ST.KRW]: 0,
      [ST.KWD]: 3,
      [ST.KYD]: 2,
      [ST.KZT]: 2,
      [ST.LAK]: 2,
      [ST.LBP]: 2,
      [ST.LKR]: 2,
      [ST.LRD]: 2,
      [ST.LSL]: 2,
      [ST.LTL]: 2,
      [ST.LVL]: 2,
      [ST.LYD]: 3,
      [ST.MAD]: 2,
      [ST.MDL]: 2,
      [ST.MGA]: 2,
      [ST.MKD]: 2,
      [ST.MMK]: 2,
      [ST.MNT]: 2,
      [ST.MOP]: 2,
      [ST.MRO]: 2,
      [ST.MUR]: 2,
      [ST.MVR]: 2,
      [ST.MWK]: 2,
      [ST.MXN]: 2,
      [ST.MXV]: 2,
      [ST.MYR]: 2,
      [ST.MZN]: 2,
      [ST.NAD]: 2,
      [ST.NGN]: 2,
      [ST.NIO]: 2,
      [ST.NOK]: 2,
      [ST.NPR]: 2,
      [ST.NZD]: 2,
      [ST.OMR]: 3,
      [ST.PAB]: 2,
      [ST.PEN]: 2,
      [ST.PGK]: 2,
      [ST.PHP]: 2,
      [ST.PKR]: 2,
      [ST.PLN]: 2,
      [ST.PYG]: 0,
      [ST.QAR]: 2,
      [ST.RON]: 2,
      [ST.RSD]: 2,
      [ST.RUB]: 2,
      [ST.RWF]: 0,
      [ST.SAR]: 2,
      [ST.SBD]: 2,
      [ST.SCR]: 2,
      [ST.SDG]: 2,
      [ST.SEK]: 2,
      [ST.SGD]: 2,
      [ST.SHP]: 2,
      [ST.SLL]: 2,
      [ST.SOS]: 2,
      [ST.SRD]: 2,
      [ST.SSP]: 2,
      [ST.STD]: 2,
      [ST.SVC]: 2,
      [ST.SYP]: 2,
      [ST.SZL]: 2,
      [ST.THB]: 2,
      [ST.TJS]: 2,
      [ST.TMT]: 2,
      [ST.TND]: 3,
      [ST.TOP]: 2,
      [ST.TRY]: 2,
      [ST.TTD]: 2,
      [ST.TWD]: 2,
      [ST.TZS]: 2,
      [ST.UAH]: 2,
      [ST.UGX]: 0,
      [ST.USD]: 2,
      [ST.USN]: 2,
      [ST.USS]: 2,
      [ST.UYI]: 0,
      [ST.UYU]: 2,
      [ST.UZS]: 2,
      [ST.VEF]: 2,
      [ST.VND]: 0,
      [ST.VUV]: 0,
      [ST.WST]: 2,
      [ST.XAF]: 0,
      [ST.XAG]: 0,
      [ST.XAU]: 0,
      [ST.XBA]: 0,
      [ST.XBB]: 0,
      [ST.XBC]: 0,
      [ST.XBD]: 0,
      [ST.XCD]: 2,
      [ST.XDR]: 0,
      [ST.XFU]: 0,
      [ST.XOF]: 0,
      [ST.XPD]: 0,
      [ST.XPF]: 0,
      [ST.XPT]: 0,
      [ST.XSU]: 0,
      [ST.XTS]: 0,
      [ST.XUA]: 0,
      [ST.YER]: 2,
      [ST.ZAR]: 2,
      [ST.ZMW]: 2,
      [ST.ZWL]: 2
    };
    var jT, VT = {
        formatPrice: function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: aD,
            currency: cD
          } = DD;
          return Intl.NumberFormat(ED, {
            style: "currency",
            currency: cD
          }).format(function(DD, ED) {
            const aD = FT[ED];
            if (null == aD) return console.warn(`Unexpected currency ${ED}`), DD;
            return new CT(DD).dividedBy(10 ** aD).toNumber()
          }(aD, cD))
        }
      },
      eT = {
        exports: {}
      };
    jT || (jT = 1, function(DD, ED) {
      var aD = "__lodash_hash_undefined__",
        cD = 9007199254740991,
        kD = "[object Arguments]",
        TD = "[object Array]",
        vD = "[object Boolean]",
        nD = "[object Date]",
        sD = "[object Error]",
        ID = "[object Function]",
        uD = "[object Map]",
        yD = "[object Number]",
        SD = "[object Object]",
        CD = "[object Promise]",
        FD = "[object RegExp]",
        jD = "[object Set]",
        VD = "[object String]",
        eD = "[object Symbol]",
        bD = "[object WeakMap]",
        WD = "[object ArrayBuffer]",
        wD = "[object DataView]",
        MD = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        AD = /^\w*$/,
        PD = /^\./,
        ND = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        GD = /\\(\\)?/g,
        tD = /^\[object .+?Constructor\]$/,
        KD = /^(?:0|[1-9]\d*)$/,
        HD = {};
      HD["[object Float32Array]"] = HD["[object Float64Array]"] = HD["[object Int8Array]"] = HD["[object Int16Array]"] = HD["[object Int32Array]"] = HD["[object Uint8Array]"] = HD["[object Uint8ClampedArray]"] = HD["[object Uint16Array]"] = HD["[object Uint32Array]"] = !0, HD[kD] = HD[TD] = HD[WD] = HD[vD] = HD[wD] = HD[nD] = HD[sD] = HD[ID] = HD[uD] = HD[yD] = HD[SD] = HD[FD] = HD[jD] = HD[VD] = HD[bD] = !1;
      var QD = "object" == typeof mD && mD && mD.Object === Object && mD,
        rD = "object" == typeof self && self && self.Object === Object && self,
        qD = QD || rD || Function("return this")(),
        BD = ED && !ED.nodeType && ED,
        JD = BD && DD && !DD.nodeType && DD,
        RD = JD && JD.exports === BD && QD.process,
        XD = function() {
          try {
            return RD && RD.binding("util")
          } catch (DD) {}
        }(),
        oD = XD && XD.isTypedArray;

      function LD(DD, ED) {
        for (var aD = -1, cD = DD ? DD.length : 0; ++aD < cD && !1 !== ED(DD[aD], aD, DD););
        return DD
      }

      function xD(DD, ED) {
        for (var aD = -1, cD = DD ? DD.length : 0; ++aD < cD;)
          if (ED(DD[aD], aD, DD)) return !0;
        return !1
      }

      function iD(DD) {
        var ED = !1;
        if (null != DD && "function" != typeof DD.toString) try {
          ED = !!(DD + "")
        } catch (aD) {}
        return ED
      }

      function zD(DD) {
        var ED = -1,
          aD = Array(DD.size);
        return DD.forEach((function(DD, cD) {
          aD[++ED] = [cD, DD]
        })), aD
      }

      function fD(DD, ED) {
        return function(aD) {
          return DD(ED(aD))
        }
      }

      function lD(DD) {
        var ED = -1,
          aD = Array(DD.size);
        return DD.forEach((function(DD) {
          aD[++ED] = DD
        })), aD
      }
      var hD = Array.prototype,
        YD = Function.prototype,
        UD = Object.prototype,
        pD = qD["__core-js_shared__"],
        gD = function() {
          var DD = /[^.]+$/.exec(pD && pD.keys && pD.keys.IE_PROTO || "");
          return DD ? "Symbol(src)_1." + DD : ""
        }(),
        ZD = YD.toString,
        OD = UD.hasOwnProperty,
        dD = UD.toString,
        DE = RegExp("^" + ZD.call(OD).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        EE = qD.Symbol,
        aE = qD.Uint8Array,
        cE = fD(Object.getPrototypeOf, Object),
        mE = Object.create,
        kE = UD.propertyIsEnumerable,
        TE = hD.splice,
        vE = fD(Object.keys, Object),
        nE = iE(qD, "DataView"),
        sE = iE(qD, "Map"),
        IE = iE(qD, "Promise"),
        uE = iE(qD, "Set"),
        yE = iE(qD, "WeakMap"),
        SE = iE(Object, "create"),
        CE = gE(nE),
        FE = gE(sE),
        jE = gE(IE),
        VE = gE(uE),
        eE = gE(yE),
        bE = EE ? EE.prototype : void 0,
        WE = bE ? bE.valueOf : void 0,
        wE = bE ? bE.toString : void 0;

      function ME(DD) {
        var ED = -1,
          aD = DD ? DD.length : 0;
        for (this.clear(); ++ED < aD;) {
          var cD = DD[ED];
          this.set(cD[0], cD[1])
        }
      }

      function AE(DD) {
        var ED = -1,
          aD = DD ? DD.length : 0;
        for (this.clear(); ++ED < aD;) {
          var cD = DD[ED];
          this.set(cD[0], cD[1])
        }
      }

      function PE(DD) {
        var ED = -1,
          aD = DD ? DD.length : 0;
        for (this.clear(); ++ED < aD;) {
          var cD = DD[ED];
          this.set(cD[0], cD[1])
        }
      }

      function NE(DD) {
        var ED = -1,
          aD = DD ? DD.length : 0;
        for (this.__data__ = new PE; ++ED < aD;) this.add(DD[ED])
      }

      function GE(DD) {
        this.__data__ = new AE(DD)
      }

      function tE(DD, ED) {
        var aD = Da(DD) || dE(DD) ? function(DD, ED) {
            for (var aD = -1, cD = Array(DD); ++aD < DD;) cD[aD] = ED(aD);
            return cD
          }(DD.length, String) : [],
          cD = aD.length,
          mD = !!cD;
        for (var kD in DD) !OD.call(DD, kD) || mD && ("length" == kD || fE(kD, cD)) || aD.push(kD);
        return aD
      }

      function KE(DD, ED) {
        for (var aD = DD.length; aD--;)
          if (OE(DD[aD][0], ED)) return aD;
        return -1
      }
      ME.prototype.clear = function() {
        this.__data__ = SE ? SE(null) : {}
      }, ME.prototype.delete = function(DD) {
        return this.has(DD) && delete this.__data__[DD]
      }, ME.prototype.get = function(DD) {
        var ED = this.__data__;
        if (SE) {
          var cD = ED[DD];
          return cD === aD ? void 0 : cD
        }
        return OD.call(ED, DD) ? ED[DD] : void 0
      }, ME.prototype.has = function(DD) {
        var ED = this.__data__;
        return SE ? void 0 !== ED[DD] : OD.call(ED, DD)
      }, ME.prototype.set = function(DD, ED) {
        return this.__data__[DD] = SE && void 0 === ED ? aD : ED, this
      }, AE.prototype.clear = function() {
        this.__data__ = []
      }, AE.prototype.delete = function(DD) {
        var ED = this.__data__,
          aD = KE(ED, DD);
        return !(aD < 0) && (aD == ED.length - 1 ? ED.pop() : TE.call(ED, aD, 1), !0)
      }, AE.prototype.get = function(DD) {
        var ED = this.__data__,
          aD = KE(ED, DD);
        return aD < 0 ? void 0 : ED[aD][1]
      }, AE.prototype.has = function(DD) {
        return KE(this.__data__, DD) > -1
      }, AE.prototype.set = function(DD, ED) {
        var aD = this.__data__,
          cD = KE(aD, DD);
        return cD < 0 ? aD.push([DD, ED]) : aD[cD][1] = ED, this
      }, PE.prototype.clear = function() {
        this.__data__ = {
          hash: new ME,
          map: new(sE || AE),
          string: new ME
        }
      }, PE.prototype.delete = function(DD) {
        return xE(this, DD).delete(DD)
      }, PE.prototype.get = function(DD) {
        return xE(this, DD).get(DD)
      }, PE.prototype.has = function(DD) {
        return xE(this, DD).has(DD)
      }, PE.prototype.set = function(DD, ED) {
        return xE(this, DD).set(DD, ED), this
      }, NE.prototype.add = NE.prototype.push = function(DD) {
        return this.__data__.set(DD, aD), this
      }, NE.prototype.has = function(DD) {
        return this.__data__.has(DD)
      }, GE.prototype.clear = function() {
        this.__data__ = new AE
      }, GE.prototype.delete = function(DD) {
        return this.__data__.delete(DD)
      }, GE.prototype.get = function(DD) {
        return this.__data__.get(DD)
      }, GE.prototype.has = function(DD) {
        return this.__data__.has(DD)
      }, GE.prototype.set = function(DD, ED) {
        var aD = this.__data__;
        if (aD instanceof AE) {
          var cD = aD.__data__;
          if (!sE || cD.length < 199) return cD.push([DD, ED]), this;
          aD = this.__data__ = new PE(cD)
        }
        return aD.set(DD, ED), this
      };
      var HE = function(DD, ED, aD) {
        for (var cD = -1, mD = Object(DD), kD = aD(DD), TD = kD.length; TD--;) {
          var vD = kD[++cD];
          if (!1 === ED(mD[vD], vD, mD)) break
        }
        return DD
      };

      function QE(DD, ED) {
        return DD && HE(DD, ED, sa)
      }

      function rE(DD, ED) {
        for (var aD = 0, cD = (ED = lE(ED, DD) ? [ED] : oE(ED)).length; null != DD && aD < cD;) DD = DD[pE(ED[aD++])];
        return aD && aD == cD ? DD : void 0
      }

      function qE(DD, ED) {
        return null != DD && ED in Object(DD)
      }

      function BE(DD, ED, aD, cD, mD) {
        return DD === ED || (null == DD || null == ED || !ma(DD) && !ka(ED) ? DD !== DD && ED !== ED : function(DD, ED, aD, cD, mD, ID) {
          var CD = Da(DD),
            bD = Da(ED),
            MD = TD,
            AD = TD;
          CD || (MD = (MD = zE(DD)) == kD ? SD : MD), bD || (AD = (AD = zE(ED)) == kD ? SD : AD);
          var PD = MD == SD && !iD(DD),
            ND = AD == SD && !iD(ED),
            GD = MD == AD;
          if (GD && !PD) return ID || (ID = new GE), CD || na(DD) ? LE(DD, ED, aD, cD, mD, ID) : function(DD, ED, aD, cD, mD, kD, TD) {
            switch (aD) {
              case wD:
                if (DD.byteLength != ED.byteLength || DD.byteOffset != ED.byteOffset) return !1;
                DD = DD.buffer, ED = ED.buffer;
              case WD:
                return !(DD.byteLength != ED.byteLength || !cD(new aE(DD), new aE(ED)));
              case vD:
              case nD:
              case yD:
                return OE(+DD, +ED);
              case sD:
                return DD.name == ED.name && DD.message == ED.message;
              case FD:
              case VD:
                return DD == ED + "";
              case uD:
                var ID = zD;
              case jD:
                var SD = 2 & kD;
                if (ID || (ID = lD), DD.size != ED.size && !SD) return !1;
                var CD = TD.get(DD);
                if (CD) return CD == ED;
                kD |= 1, TD.set(DD, ED);
                var bD = LE(ID(DD), ID(ED), cD, mD, kD, TD);
                return TD.delete(DD), bD;
              case eD:
                if (WE) return WE.call(DD) == WE.call(ED)
            }
            return !1
          }(DD, ED, MD, aD, cD, mD, ID);
          if (!(2 & mD)) {
            var tD = PD && OD.call(DD, "__wrapped__"),
              KD = ND && OD.call(ED, "__wrapped__");
            if (tD || KD) {
              var HD = tD ? DD.value() : DD,
                QD = KD ? ED.value() : ED;
              return ID || (ID = new GE), aD(HD, QD, cD, mD, ID)
            }
          }
          return !!GD && (ID || (ID = new GE), function(DD, ED, aD, cD, mD, kD) {
            var TD = 2 & mD,
              vD = sa(DD),
              nD = vD.length,
              sD = sa(ED),
              ID = sD.length;
            if (nD != ID && !TD) return !1;
            for (var uD = nD; uD--;) {
              var yD = vD[uD];
              if (!(TD ? yD in ED : OD.call(ED, yD))) return !1
            }
            var SD = kD.get(DD);
            if (SD && kD.get(ED)) return SD == ED;
            var CD = !0;
            kD.set(DD, ED), kD.set(ED, DD);
            for (var FD = TD; ++uD < nD;) {
              var jD = DD[yD = vD[uD]],
                VD = ED[yD];
              if (cD) var eD = TD ? cD(VD, jD, yD, ED, DD, kD) : cD(jD, VD, yD, DD, ED, kD);
              if (!(void 0 === eD ? jD === VD || aD(jD, VD, cD, mD, kD) : eD)) {
                CD = !1;
                break
              }
              FD || (FD = "constructor" == yD)
            }
            if (CD && !FD) {
              var bD = DD.constructor,
                WD = ED.constructor;
              bD == WD || !("constructor" in DD) || !("constructor" in ED) || "function" == typeof bD && bD instanceof bD && "function" == typeof WD && WD instanceof WD || (CD = !1)
            }
            return kD.delete(DD), kD.delete(ED), CD
          }(DD, ED, aD, cD, mD, ID))
        }(DD, ED, BE, aD, cD, mD))
      }

      function JE(DD) {
        return !(!ma(DD) || (ED = DD, gD && gD in ED)) && (aa(DD) || iD(DD) ? DE : tD).test(gE(DD));
        var ED
      }

      function RE(DD) {
        return "function" == typeof DD ? DD : null == DD ? Ia : "object" == typeof DD ? Da(DD) ? (ED = DD[0], aD = DD[1], lE(ED) && hE(aD) ? YE(pE(ED), aD) : function(DD) {
          var cD = function(DD, ED, aD) {
            var cD = null == DD ? void 0 : rE(DD, ED);
            return void 0 === cD ? aD : cD
          }(DD, ED);
          return void 0 === cD && cD === aD ? function(DD, ED) {
            return null != DD && function(DD, ED, aD) {
              ED = lE(ED, DD) ? [ED] : oE(ED);
              for (var cD, mD = -1, kD = ED.length; ++mD < kD;) {
                var TD = pE(ED[mD]);
                if (!(cD = null != DD && aD(DD, TD))) break;
                DD = DD[TD]
              }
              return cD || !!(kD = DD ? DD.length : 0) && ca(kD) && fE(TD, kD) && (Da(DD) || dE(DD))
            }(DD, ED, qE)
          }(DD, ED) : BE(aD, cD, void 0, 3)
        }) : function(DD) {
          var ED = function(DD) {
            for (var ED = sa(DD), aD = ED.length; aD--;) {
              var cD = ED[aD],
                mD = DD[cD];
              ED[aD] = [cD, mD, hE(mD)]
            }
            return ED
          }(DD);
          return 1 == ED.length && ED[0][2] ? YE(ED[0][0], ED[0][1]) : function(aD) {
            return aD === DD || function(DD, ED, aD, cD) {
              var mD = aD.length,
                kD = mD;
              if (null == DD) return !kD;
              for (DD = Object(DD); mD--;) {
                var TD = aD[mD];
                if (TD[2] ? TD[1] !== DD[TD[0]] : !(TD[0] in DD)) return !1
              }
              for (; ++mD < kD;) {
                var vD = (TD = aD[mD])[0],
                  nD = DD[vD],
                  sD = TD[1];
                if (TD[2]) {
                  if (void 0 === nD && !(vD in DD)) return !1
                } else if (!BE(sD, nD, cD, 3, new GE)) return !1
              }
              return !0
            }(aD, 0, ED)
          }
        }(DD) : function(DD) {
          return lE(DD) ? (ED = pE(DD), function(DD) {
            return null == DD ? void 0 : DD[ED]
          }) : function(DD) {
            return function(ED) {
              return rE(ED, DD)
            }
          }(DD);
          var ED
        }(DD);
        var ED, aD
      }

      function XE(DD) {
        if (! function(DD) {
            var ED = DD && DD.constructor,
              aD = "function" == typeof ED && ED.prototype || UD;
            return DD === aD
          }(DD)) return vE(DD);
        var ED = [];
        for (var aD in Object(DD)) OD.call(DD, aD) && "constructor" != aD && ED.push(aD);
        return ED
      }

      function oE(DD) {
        return Da(DD) ? DD : UE(DD)
      }

      function LE(DD, ED, aD, cD, mD, kD) {
        var TD = 2 & mD,
          vD = DD.length,
          nD = ED.length;
        if (vD != nD && !(TD && nD > vD)) return !1;
        var sD = kD.get(DD);
        if (sD && kD.get(ED)) return sD == ED;
        var ID = -1,
          uD = !0,
          yD = 1 & mD ? new NE : void 0;
        for (kD.set(DD, ED), kD.set(ED, DD); ++ID < vD;) {
          var SD = DD[ID],
            CD = ED[ID];
          if (cD) var FD = TD ? cD(CD, SD, ID, ED, DD, kD) : cD(SD, CD, ID, DD, ED, kD);
          if (void 0 !== FD) {
            if (FD) continue;
            uD = !1;
            break
          }
          if (yD) {
            if (!xD(ED, (function(DD, ED) {
                if (!yD.has(ED) && (SD === DD || aD(SD, DD, cD, mD, kD))) return yD.add(ED)
              }))) {
              uD = !1;
              break
            }
          } else if (SD !== CD && !aD(SD, CD, cD, mD, kD)) {
            uD = !1;
            break
          }
        }
        return kD.delete(DD), kD.delete(ED), uD
      }

      function xE(DD, ED) {
        var aD = DD.__data__;
        return function(DD) {
          var ED = typeof DD;
          return "string" == ED || "number" == ED || "symbol" == ED || "boolean" == ED ? "__proto__" !== DD : null === DD
        }(ED) ? aD["string" == typeof ED ? "string" : "hash"] : aD.map
      }

      function iE(DD, ED) {
        var aD = function(DD, ED) {
          return null == DD ? void 0 : DD[ED]
        }(DD, ED);
        return JE(aD) ? aD : void 0
      }
      var zE = function(DD) {
        return dD.call(DD)
      };

      function fE(DD, ED) {
        return !!(ED = null == ED ? cD : ED) && ("number" == typeof DD || KD.test(DD)) && DD > -1 && DD % 1 == 0 && DD < ED
      }

      function lE(DD, ED) {
        if (Da(DD)) return !1;
        var aD = typeof DD;
        return !("number" != aD && "symbol" != aD && "boolean" != aD && null != DD && !Ta(DD)) || AD.test(DD) || !MD.test(DD) || null != ED && DD in Object(ED)
      }

      function hE(DD) {
        return DD === DD && !ma(DD)
      }

      function YE(DD, ED) {
        return function(aD) {
          return null != aD && aD[DD] === ED && (void 0 !== ED || DD in Object(aD))
        }
      }(nE && zE(new nE(new ArrayBuffer(1))) != wD || sE && zE(new sE) != uD || IE && zE(IE.resolve()) != CD || uE && zE(new uE) != jD || yE && zE(new yE) != bD) && (zE = function(DD) {
        var ED = dD.call(DD),
          aD = ED == SD ? DD.constructor : void 0,
          cD = aD ? gE(aD) : void 0;
        if (cD) switch (cD) {
          case CE:
            return wD;
          case FE:
            return uD;
          case jE:
            return CD;
          case VE:
            return jD;
          case eE:
            return bD
        }
        return ED
      });
      var UE = ZE((function(DD) {
        var ED;
        DD = null == (ED = DD) ? "" : function(DD) {
          if ("string" == typeof DD) return DD;
          if (Ta(DD)) return wE ? wE.call(DD) : "";
          var ED = DD + "";
          return "0" == ED && 1 / DD == -1 / 0 ? "-0" : ED
        }(ED);
        var aD = [];
        return PD.test(DD) && aD.push(""), DD.replace(ND, (function(DD, ED, cD, mD) {
          aD.push(cD ? mD.replace(GD, "$1") : ED || DD)
        })), aD
      }));

      function pE(DD) {
        if ("string" == typeof DD || Ta(DD)) return DD;
        var ED = DD + "";
        return "0" == ED && 1 / DD == -1 / 0 ? "-0" : ED
      }

      function gE(DD) {
        if (null != DD) {
          try {
            return ZD.call(DD)
          } catch (ED) {}
          try {
            return DD + ""
          } catch (ED) {}
        }
        return ""
      }

      function ZE(DD, ED) {
        if ("function" != typeof DD || ED && "function" != typeof ED) throw new TypeError("Expected a function");
        var aD = function() {
          var cD = arguments,
            mD = ED ? ED.apply(this, cD) : cD[0],
            kD = aD.cache;
          if (kD.has(mD)) return kD.get(mD);
          var TD = DD.apply(this, cD);
          return aD.cache = kD.set(mD, TD), TD
        };
        return aD.cache = new(ZE.Cache || PE), aD
      }

      function OE(DD, ED) {
        return DD === ED || DD !== DD && ED !== ED
      }

      function dE(DD) {
        return function(DD) {
          return ka(DD) && Ea(DD)
        }(DD) && OD.call(DD, "callee") && (!kE.call(DD, "callee") || dD.call(DD) == kD)
      }
      ZE.Cache = PE;
      var Da = Array.isArray;

      function Ea(DD) {
        return null != DD && ca(DD.length) && !aa(DD)
      }

      function aa(DD) {
        var ED = ma(DD) ? dD.call(DD) : "";
        return ED == ID || "[object GeneratorFunction]" == ED
      }

      function ca(DD) {
        return "number" == typeof DD && DD > -1 && DD % 1 == 0 && DD <= cD
      }

      function ma(DD) {
        var ED = typeof DD;
        return !!DD && ("object" == ED || "function" == ED)
      }

      function ka(DD) {
        return !!DD && "object" == typeof DD
      }

      function Ta(DD) {
        return "symbol" == typeof DD || ka(DD) && dD.call(DD) == eD
      }
      var va, na = oD ? (va = oD, function(DD) {
        return va(DD)
      }) : function(DD) {
        return ka(DD) && ca(DD.length) && !!HD[dD.call(DD)]
      };

      function sa(DD) {
        return Ea(DD) ? tE(DD) : XE(DD)
      }

      function Ia(DD) {
        return DD
      }
      DD.exports = function(DD, ED, aD) {
        var cD, mD = Da(DD) || na(DD);
        if (ED = RE(ED), null == aD)
          if (mD || ma(DD)) {
            var kD = DD.constructor;
            aD = mD ? Da(DD) ? new kD : [] : aa(kD) && ma(cD = cE(DD)) ? mE(cD) : {}
          } else aD = {};
        return (mD ? LD : QE)(DD, (function(DD, cD, mD) {
          return ED(aD, DD, cD, mD)
        })), aD
      }
    }(eT, eT.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      k: bT
    } = cD
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);