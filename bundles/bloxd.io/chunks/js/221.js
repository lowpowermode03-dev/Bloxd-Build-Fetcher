export const id = 221;
export const ids = [221];
export const modules = {
  11499: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => lc,
      g: () => oz,
      k: () => Rg,
      o: () => Yz
    });
    var IC = {};
    zC.r(IC), zC.d(IC, {
      d: () => hI,
      k: () => XI,
      g: () => BI,
      n: () => OI,
      r: () => RI,
      t: () => pw,
      A: () => EI,
      w: () => QI,
      D: () => Nw,
      G: () => ww,
      H: () => Mw,
      J: () => bI,
      L: () => xI,
      M: () => yw,
      P: () => vw,
      R: () => nw,
      X: () => ZI,
      U: () => qI,
      _: () => Gw,
      cb: () => kw
    });
    var wC = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function cC(CC) {
      return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
    }
    var gC, yC = {
      exports: {}
    };
    var kC, GC, vC = (gC || (gC = 1, function(CC) {
        var FC = Object.prototype.hasOwnProperty,
          zC = "~";

        function IC() {}

        function wC(CC, FC, zC) {
          this.fn = CC, this.context = FC, this.once = zC || !1
        }

        function cC(CC, FC, IC, cC, gC) {
          if ("function" !== typeof IC) throw new TypeError("The listener must be a function");
          var yC = new wC(IC, cC || CC, gC),
            kC = zC ? zC + FC : FC;
          return CC._events[kC] ? CC._events[kC].fn ? CC._events[kC] = [CC._events[kC], yC] : CC._events[kC].push(yC) : (CC._events[kC] = yC, CC._eventsCount++), CC
        }

        function gC(CC, FC) {
          0 === --CC._eventsCount ? CC._events = new IC : delete CC._events[FC]
        }

        function yC() {
          this._events = new IC, this._eventsCount = 0
        }
        Object.create && (IC.prototype = Object.create(null), (new IC).__proto__ || (zC = !1)), yC.prototype.eventNames = function() {
          var CC, IC, wC = [];
          if (0 === this._eventsCount) return wC;
          for (IC in CC = this._events) FC.call(CC, IC) && wC.push(zC ? IC.slice(1) : IC);
          return Object.getOwnPropertySymbols ? wC.concat(Object.getOwnPropertySymbols(CC)) : wC
        }, yC.prototype.listeners = function(CC) {
          var FC = zC ? zC + CC : CC,
            IC = this._events[FC];
          if (!IC) return [];
          if (IC.fn) return [IC.fn];
          for (var wC = 0, cC = IC.length, gC = new Array(cC); wC < cC; wC++) gC[wC] = IC[wC].fn;
          return gC
        }, yC.prototype.listenerCount = function(CC) {
          var FC = zC ? zC + CC : CC,
            IC = this._events[FC];
          return IC ? IC.fn ? 1 : IC.length : 0
        }, yC.prototype.emit = function(CC, FC, IC, wC, cC, gC) {
          var yC = zC ? zC + CC : CC;
          if (!this._events[yC]) return !1;
          var kC, GC, vC = this._events[yC],
            pC = arguments.length;
          if (vC.fn) {
            switch (vC.once && this.removeListener(CC, vC.fn, void 0, !0), pC) {
              case 1:
                return vC.fn.call(vC.context), !0;
              case 2:
                return vC.fn.call(vC.context, FC), !0;
              case 3:
                return vC.fn.call(vC.context, FC, IC), !0;
              case 4:
                return vC.fn.call(vC.context, FC, IC, wC), !0;
              case 5:
                return vC.fn.call(vC.context, FC, IC, wC, cC), !0;
              case 6:
                return vC.fn.call(vC.context, FC, IC, wC, cC, gC), !0
            }
            for (GC = 1, kC = new Array(pC - 1); GC < pC; GC++) kC[GC - 1] = arguments[GC];
            vC.fn.apply(vC.context, kC)
          } else {
            var nC, MC = vC.length;
            for (GC = 0; GC < MC; GC++) switch (vC[GC].once && this.removeListener(CC, vC[GC].fn, void 0, !0), pC) {
              case 1:
                vC[GC].fn.call(vC[GC].context);
                break;
              case 2:
                vC[GC].fn.call(vC[GC].context, FC);
                break;
              case 3:
                vC[GC].fn.call(vC[GC].context, FC, IC);
                break;
              case 4:
                vC[GC].fn.call(vC[GC].context, FC, IC, wC);
                break;
              default:
                if (!kC)
                  for (nC = 1, kC = new Array(pC - 1); nC < pC; nC++) kC[nC - 1] = arguments[nC];
                vC[GC].fn.apply(vC[GC].context, kC)
            }
          }
          return !0
        }, yC.prototype.on = function(CC, FC, zC) {
          return cC(this, CC, FC, zC, !1)
        }, yC.prototype.once = function(CC, FC, zC) {
          return cC(this, CC, FC, zC, !0)
        }, yC.prototype.removeListener = function(CC, FC, IC, wC) {
          var cC = zC ? zC + CC : CC;
          if (!this._events[cC]) return this;
          if (!FC) return gC(this, cC), this;
          var yC = this._events[cC];
          if (yC.fn) yC.fn !== FC || wC && !yC.once || IC && yC.context !== IC || gC(this, cC);
          else {
            for (var kC = 0, GC = [], vC = yC.length; kC < vC; kC++)(yC[kC].fn !== FC || wC && !yC[kC].once || IC && yC[kC].context !== IC) && GC.push(yC[kC]);
            GC.length ? this._events[cC] = 1 === GC.length ? GC[0] : GC : gC(this, cC)
          }
          return this
        }, yC.prototype.Bn = function(CC) {
          var FC;
          return CC ? (FC = zC ? zC + CC : CC, this._events[FC] && gC(this, FC)) : (this._events = new IC, this._eventsCount = 0), this
        }, yC.prototype.off = yC.prototype.removeListener, yC.prototype.addListener = yC.prototype.on, yC.prefixed = zC, yC.EventEmitter = yC, CC.exports = yC
      }(yC)), yC.exports),
      pC = cC(vC);
    ! function(CC) {
      CC.assertEqual = CC => CC, CC.assertIs = function(CC) {}, CC.assertNever = function(CC) {
        throw new Error
      }, CC.arrayToEnum = CC => {
        const FC = {};
        for (const zC of CC) FC[zC] = zC;
        return FC
      }, CC.getValidEnumValues = FC => {
        const zC = CC.objectKeys(FC).filter((CC => "number" !== typeof FC[FC[CC]])),
          IC = {};
        for (const CC of zC) IC[CC] = FC[CC];
        return CC.objectValues(IC)
      }, CC.objectValues = FC => CC.objectKeys(FC).map((function(CC) {
        return FC[CC]
      })), CC.objectKeys = "function" === typeof Object.keys ? CC => Object.keys(CC) : CC => {
        const FC = [];
        for (const zC in CC) Object.prototype.hasOwnProperty.call(CC, zC) && FC.push(zC);
        return FC
      }, CC.find = (CC, FC) => {
        for (const zC of CC)
          if (FC(zC)) return zC
      }, CC.isInteger = "function" === typeof Number.isInteger ? CC => Number.isInteger(CC) : CC => "number" === typeof CC && isFinite(CC) && Math.floor(CC) === CC, CC.joinValues = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return CC.map((CC => "string" === typeof CC ? `'${CC}'` : CC)).join(FC)
      }, CC.jsonStringifyReplacer = (CC, FC) => "bigint" === typeof FC ? FC.toString() : FC
    }(kC || (kC = {})),
    function(CC) {
      CC.mergeShapes = (CC, FC) => ({
        ...CC,
        ...FC
      })
    }(GC || (GC = {}));
    const nC = kC.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      MC = CC => {
        switch (typeof CC) {
          case "undefined":
            return nC.undefined;
          case "string":
            return nC.string;
          case "number":
            return isNaN(CC) ? nC.nan : nC.number;
          case "boolean":
            return nC.boolean;
          case "function":
            return nC.function;
          case "bigint":
            return nC.bigint;
          case "symbol":
            return nC.symbol;
          case "object":
            return Array.isArray(CC) ? nC.array : null === CC ? nC.null : CC.then && "function" === typeof CC.then && CC.catch && "function" === typeof CC.catch ? nC.promise : "undefined" !== typeof Map && CC instanceof Map ? nC.map : "undefined" !== typeof Set && CC instanceof Set ? nC.set : "undefined" !== typeof Date && CC instanceof Date ? nC.date : nC.object;
          default:
            return nC.unknown
        }
      },
      NC = kC.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class iC extends Error {
      constructor(CC) {
        var FC;
        super(), FC = this, this.issues = [], this.addIssue = CC => {
          this.issues = [...this.issues, CC]
        }, this.addIssues = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          FC.issues = [...FC.issues, ...CC]
        };
        const zC = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, zC) : this.__proto__ = zC, this.name = "ZodError", this.issues = CC
      }
      get errors() {
        return this.issues
      }
      format(CC) {
        const FC = CC || function(CC) {
            return CC.message
          },
          zC = {
            _errors: []
          },
          IC = CC => {
            for (const wC of CC.issues)
              if ("invalid_union" === wC.code) wC.unionErrors.map(IC);
              else if ("invalid_return_type" === wC.code) IC(wC.returnTypeError);
            else if ("invalid_arguments" === wC.code) IC(wC.argumentsError);
            else if (0 === wC.path.length) zC._errors.push(FC(wC));
            else {
              let CC = zC,
                IC = 0;
              for (; IC < wC.path.length;) {
                const zC = wC.path[IC];
                IC === wC.path.length - 1 ? (CC[zC] = CC[zC] || {
                  _errors: []
                }, CC[zC]._errors.push(FC(wC))) : CC[zC] = CC[zC] || {
                  _errors: []
                }, CC = CC[zC], IC++
              }
            }
          };
        return IC(this), zC
      }
      static assert(CC) {
        if (!(CC instanceof iC)) throw new Error(`Not a ZodError: ${CC}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, kC.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CC => CC.message;
        const FC = {},
          zC = [];
        for (const IC of this.issues) IC.path.length > 0 ? (FC[IC.path[0]] = FC[IC.path[0]] || [], FC[IC.path[0]].push(CC(IC))) : zC.push(CC(IC));
        return {
          formErrors: zC,
          fieldErrors: FC
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    iC.create = CC => new iC(CC);
    const tC = (CC, FC) => {
      let zC;
      switch (CC.code) {
        case NC.invalid_type:
          zC = CC.received === nC.undefined ? "Required" : `Expected ${CC.expected}, received ${CC.received}`;
          break;
        case NC.invalid_literal:
          zC = `Invalid literal value, expected ${JSON.stringify(CC.expected,kC.jsonStringifyReplacer)}`;
          break;
        case NC.unrecognized_keys:
          zC = `Unrecognized key(s) in object: ${kC.joinValues(CC.keys,", ")}`;
          break;
        case NC.invalid_union:
          zC = "Invalid input";
          break;
        case NC.invalid_union_discriminator:
          zC = `Invalid discriminator value. Expected ${kC.joinValues(CC.options)}`;
          break;
        case NC.invalid_enum_value:
          zC = `Invalid enum value. Expected ${kC.joinValues(CC.options)}, received '${CC.received}'`;
          break;
        case NC.invalid_arguments:
          zC = "Invalid function arguments";
          break;
        case NC.invalid_return_type:
          zC = "Invalid function return type";
          break;
        case NC.invalid_date:
          zC = "Invalid date";
          break;
        case NC.invalid_string:
          "object" === typeof CC.validation ? "includes" in CC.validation ? (zC = `Invalid input: must include "${CC.validation.includes}"`, "number" === typeof CC.validation.position && (zC = `${zC} at one or more positions greater than or equal to ${CC.validation.position}`)) : "startsWith" in CC.validation ? zC = `Invalid input: must start with "${CC.validation.startsWith}"` : "endsWith" in CC.validation ? zC = `Invalid input: must end with "${CC.validation.endsWith}"` : kC.assertNever(CC.validation) : zC = "regex" !== CC.validation ? `Invalid ${CC.validation}` : "Invalid";
          break;
        case NC.too_small:
          zC = "array" === CC.type ? `Array must contain ${CC.exact?"exactly":CC.inclusive?"at least":"more than"} ${CC.minimum} element(s)` : "string" === CC.type ? `String must contain ${CC.exact?"exactly":CC.inclusive?"at least":"over"} ${CC.minimum} character(s)` : "number" === CC.type ? `Number must be ${CC.exact?"exactly equal to ":CC.inclusive?"greater than or equal to ":"greater than "}${CC.minimum}` : "date" === CC.type ? `Date must be ${CC.exact?"exactly equal to ":CC.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(CC.minimum))}` : "Invalid input";
          break;
        case NC.too_big:
          zC = "array" === CC.type ? `Array must contain ${CC.exact?"exactly":CC.inclusive?"at most":"less than"} ${CC.maximum} element(s)` : "string" === CC.type ? `String must contain ${CC.exact?"exactly":CC.inclusive?"at most":"under"} ${CC.maximum} character(s)` : "number" === CC.type ? `Number must be ${CC.exact?"exactly":CC.inclusive?"less than or equal to":"less than"} ${CC.maximum}` : "bigint" === CC.type ? `BigInt must be ${CC.exact?"exactly":CC.inclusive?"less than or equal to":"less than"} ${CC.maximum}` : "date" === CC.type ? `Date must be ${CC.exact?"exactly":CC.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(CC.maximum))}` : "Invalid input";
          break;
        case NC.custom:
          zC = "Invalid input";
          break;
        case NC.invalid_intersection_types:
          zC = "Intersection results could not be merged";
          break;
        case NC.not_multiple_of:
          zC = `Number must be a multiple of ${CC.multipleOf}`;
          break;
        case NC.not_finite:
          zC = "Number must be finite";
          break;
        default:
          zC = FC.defaultError, kC.assertNever(CC)
      }
      return {
        message: zC
      }
    };
    let JC = tC;

    function fC() {
      return JC
    }
    const UC = CC => {
      const {
        data: FC,
        path: zC,
        errorMaps: IC,
        issueData: wC
      } = CC, cC = [...zC, ...wC.path || []], gC = {
        ...wC,
        path: cC
      };
      if (void 0 !== wC.message) return {
        ...wC,
        path: cC,
        message: wC.message
      };
      let yC = "";
      const kC = IC.filter((CC => !!CC)).slice().reverse();
      for (const GC of kC) yC = GC(gC, {
        data: FC,
        defaultError: yC
      }).message;
      return {
        ...wC,
        path: cC,
        message: yC
      }
    };

    function SC(CC, FC) {
      const zC = fC(),
        IC = UC({
          issueData: FC,
          data: CC.data,
          path: CC.path,
          errorMaps: [CC.common.contextualErrorMap, CC.schemaErrorMap, zC, zC === tC ? void 0 : tC].filter((CC => !!CC))
        });
      CC.common.issues.push(IC)
    }
    class PC {
      constructor() {
        this.value = "valid"
      }
      bZ() {
        "valid" === this.value && (this.value = "bZ")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(CC, FC) {
        const zC = [];
        for (const IC of FC) {
          if ("aborted" === IC.status) return WC;
          "bZ" === IC.status && CC.bZ(), zC.push(IC.value)
        }
        return {
          status: CC.value,
          value: zC
        }
      }
      static async mergeObjectAsync(CC, FC) {
        const zC = [];
        for (const IC of FC) {
          const CC = await IC.key,
            FC = await IC.value;
          zC.push({
            key: CC,
            value: FC
          })
        }
        return PC.mergeObjectSync(CC, zC)
      }
      static mergeObjectSync(CC, FC) {
        const zC = {};
        for (const IC of FC) {
          const {
            key: FC,
            value: wC
          } = IC;
          if ("aborted" === FC.status) return WC;
          if ("aborted" === wC.status) return WC;
          "bZ" === FC.status && CC.bZ(), "bZ" === wC.status && CC.bZ(), "__proto__" === FC.value || "undefined" === typeof wC.value && !IC.alwaysSet || (zC[FC.value] = wC.value)
        }
        return {
          status: CC.value,
          value: zC
        }
      }
    }
    const WC = Object.freeze({
        status: "aborted"
      }),
      VC = CC => ({
        status: "bZ",
        value: CC
      }),
      aC = CC => ({
        status: "valid",
        value: CC
      }),
      HC = CC => "aborted" === CC.status,
      RC = CC => "bZ" === CC.status,
      OC = CC => "valid" === CC.status,
      bC = CC => "undefined" !== typeof Promise && CC instanceof Promise;

    function xC(CC, FC, zC, IC) {
      if ("function" === typeof FC ? CC !== FC || !IC : !FC.has(CC)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return FC.get(CC)
    }

    function ZC(CC, FC, zC, IC, wC) {
      if ("function" === typeof FC ? CC !== FC || !wC : !FC.has(CC)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return FC.set(CC, zC), zC
    }
    var EC, QC, DC;
    "function" === typeof SuppressedError && SuppressedError,
      function(CC) {
        CC.errToObj = CC => "string" === typeof CC ? {
          message: CC
        } : CC || {}, CC.toString = CC => "string" === typeof CC ? CC : null === CC || void 0 === CC ? void 0 : CC.message
      }(EC || (EC = {}));
    class uC {
      constructor(CC, FC, zC, IC) {
        this._cachedPath = [], this.parent = CC, this.data = FC, this._path = zC, this._key = IC
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const qC = (CC, FC) => {
      if (OC(FC)) return {
        success: !0,
        data: FC.value
      };
      if (!CC.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const FC = new iC(CC.common.issues);
          return this._error = FC, this._error
        }
      }
    };

    function dC(CC) {
      if (!CC) return {};
      const {
        errorMap: FC,
        invalid_type_error: zC,
        required_error: IC,
        description: wC
      } = CC;
      if (FC && (zC || IC)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (FC) return {
        errorMap: FC,
        description: wC
      };
      return {
        errorMap: (FC, wC) => {
          var cC, gC;
          const {
            message: yC
          } = CC;
          return "invalid_enum_value" === FC.code ? {
            message: null !== yC && void 0 !== yC ? yC : wC.defaultError
          } : "undefined" === typeof wC.data ? {
            message: null !== (cC = null !== yC && void 0 !== yC ? yC : IC) && void 0 !== cC ? cC : wC.defaultError
          } : "invalid_type" !== FC.code ? {
            message: wC.defaultError
          } : {
            message: null !== (gC = null !== yC && void 0 !== yC ? yC : zC) && void 0 !== gC ? gC : wC.defaultError
          }
        },
        description: wC
      }
    }
    class hC {
      constructor(CC) {
        this.spa = this.safeParseAsync, this._def = CC, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(CC) {
        return MC(CC.data)
      }
      _getOrReturnCtx(CC, FC) {
        return FC || {
          common: CC.parent.common,
          data: CC.data,
          parsedType: MC(CC.data),
          schemaErrorMap: this._def.errorMap,
          path: CC.path,
          parent: CC.parent
        }
      }
      _processInputParams(CC) {
        return {
          status: new PC,
          ctx: {
            common: CC.parent.common,
            data: CC.data,
            parsedType: MC(CC.data),
            schemaErrorMap: this._def.errorMap,
            path: CC.path,
            parent: CC.parent
          }
        }
      }
      _parseSync(CC) {
        const FC = this._parse(CC);
        if (bC(FC)) throw new Error("Synchronous parse encountered promise.");
        return FC
      }
      _parseAsync(CC) {
        const FC = this._parse(CC);
        return Promise.resolve(FC)
      }
      parse(CC, FC) {
        const zC = this.safeParse(CC, FC);
        if (zC.success) return zC.data;
        throw zC.error
      }
      safeParse(CC, FC) {
        var zC;
        const IC = {
            common: {
              issues: [],
              async: null !== (zC = null === FC || void 0 === FC ? void 0 : FC.async) && void 0 !== zC && zC,
              contextualErrorMap: null === FC || void 0 === FC ? void 0 : FC.errorMap
            },
            path: (null === FC || void 0 === FC ? void 0 : FC.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: CC,
            parsedType: MC(CC)
          },
          wC = this._parseSync({
            data: CC,
            path: IC.path,
            parent: IC
          });
        return qC(IC, wC)
      }
      async parseAsync(CC, FC) {
        const zC = await this.safeParseAsync(CC, FC);
        if (zC.success) return zC.data;
        throw zC.error
      }
      async safeParseAsync(CC, FC) {
        const zC = {
            common: {
              issues: [],
              contextualErrorMap: null === FC || void 0 === FC ? void 0 : FC.errorMap,
              async: !0
            },
            path: (null === FC || void 0 === FC ? void 0 : FC.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: CC,
            parsedType: MC(CC)
          },
          IC = this._parse({
            data: CC,
            path: zC.path,
            parent: zC
          }),
          wC = await (bC(IC) ? IC : Promise.resolve(IC));
        return qC(zC, wC)
      }
      refine(CC, FC) {
        const zC = CC => "string" === typeof FC || "undefined" === typeof FC ? {
          message: FC
        } : "function" === typeof FC ? FC(CC) : FC;
        return this._refinement(((FC, IC) => {
          const wC = CC(FC),
            cC = () => IC.addIssue({
              code: NC.custom,
              ...zC(FC)
            });
          return "undefined" !== typeof Promise && wC instanceof Promise ? wC.then((CC => !!CC || (cC(), !1))) : !!wC || (cC(), !1)
        }))
      }
      refinement(CC, FC) {
        return this._refinement(((zC, IC) => !!CC(zC) || (IC.addIssue("function" === typeof FC ? FC(zC, IC) : FC), !1)))
      }
      _refinement(CC) {
        return new uF({
          schema: this,
          typeName: jF.ZodEffects,
          effect: {
            type: "refinement",
            refinement: CC
          }
        })
      }
      superRefine(CC) {
        return this._refinement(CC)
      }
      optional() {
        return qF.create(this, this._def)
      }
      nullable() {
        return dF.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return iF.create(this, this._def)
      }
      promise() {
        return DF.create(this, this._def)
      }
      or(CC) {
        return fF.create([this, CC], this._def)
      }
      and(CC) {
        return WF.create(this, CC, this._def)
      }
      transform(CC) {
        return new uF({
          ...dC(this._def),
          schema: this,
          typeName: jF.ZodEffects,
          effect: {
            type: "transform",
            transform: CC
          }
        })
      }
      default (CC) {
        const FC = "function" === typeof CC ? CC : () => CC;
        return new hF({
          ...dC(this._def),
          innerType: this,
          defaultValue: FC,
          typeName: jF.ZodDefault
        })
      }
      brand() {
        return new mF({
          typeName: jF.ZodBranded,
          type: this,
          ...dC(this._def)
        })
      } catch (CC) {
        const FC = "function" === typeof CC ? CC : () => CC;
        return new TF({
          ...dC(this._def),
          innerType: this,
          catchValue: FC,
          typeName: jF.ZodCatch
        })
      }
      describe(CC) {
        return new(0, this.constructor)({
          ...this._def,
          description: CC
        })
      }
      pipe(CC) {
        return LF.create(this, CC)
      }
      readonly() {
        return lF.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const TC = /^c[^\s-]{8,}$/i,
      BC = /^[0-9a-z]+$/,
      XC = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      mC = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      LC = /^[a-z0-9_-]{21}$/i,
      lC = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      eC = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let sC;
    const jC = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      KC = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      YC = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      rC = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      AC = new RegExp(`^${rC}$`);

    function oC(CC) {
      let FC = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return CC.precision ? FC = `${FC}\\.\\d{${CC.precision}}` : null == CC.precision && (FC = `${FC}(\\.\\d+)?`), FC
    }

    function CF(CC) {
      let FC = `${rC}T${oC(CC)}`;
      const zC = [];
      return zC.push(CC.local ? "Z?" : "Z"), CC.offset && zC.push("([+-]\\d{2}:?\\d{2})"), FC = `${FC}(${zC.join("|")})`, new RegExp(`^${FC}$`)
    }

    function FF(CC, FC) {
      return !("v4" !== FC && FC || !jC.test(CC)) || !("v6" !== FC && FC || !KC.test(CC))
    }
    class zF extends hC {
      _parse(CC) {
        this._def.coerce && (CC.data = String(CC.data));
        if (this._getType(CC) !== nC.string) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.string,
            received: FC.parsedType
          }), WC
        }
        const FC = new PC;
        let zC;
        for (const wC of this._def.checks)
          if ("min" === wC.kind) CC.data.length < wC.value && (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
            code: NC.too_small,
            minimum: wC.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: wC.message
          }), FC.bZ());
          else if ("max" === wC.kind) CC.data.length > wC.value && (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          code: NC.too_big,
          maximum: wC.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: wC.message
        }), FC.bZ());
        else if ("length" === wC.kind) {
          const IC = CC.data.length > wC.value,
            cC = CC.data.length < wC.value;
          (IC || cC) && (zC = this._getOrReturnCtx(CC, zC), IC ? SC(zC, {
            code: NC.too_big,
            maximum: wC.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: wC.message
          }) : cC && SC(zC, {
            code: NC.too_small,
            minimum: wC.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: wC.message
          }), FC.bZ())
        } else if ("email" === wC.kind) eC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "email",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("emoji" === wC.kind) sC || (sC = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), sC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "emoji",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("uuid" === wC.kind) mC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "uuid",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("nanoid" === wC.kind) LC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "nanoid",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("cuid" === wC.kind) TC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "cuid",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("cuid2" === wC.kind) BC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "cuid2",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("ulid" === wC.kind) XC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "ulid",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ());
        else if ("url" === wC.kind) try {
          new URL(CC.data)
        } catch (IC) {
          zC = this._getOrReturnCtx(CC, zC), SC(zC, {
            validation: "url",
            code: NC.invalid_string,
            message: wC.message
          }), FC.bZ()
        } else if ("regex" === wC.kind) {
          wC.regex.lastIndex = 0;
          wC.regex.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
            validation: "regex",
            code: NC.invalid_string,
            message: wC.message
          }), FC.bZ())
        } else if ("trim" === wC.kind) CC.data = CC.data.trim();
        else if ("includes" === wC.kind) CC.data.includes(wC.value, wC.position) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          code: NC.invalid_string,
          validation: {
            includes: wC.value,
            position: wC.position
          },
          message: wC.message
        }), FC.bZ());
        else if ("toLowerCase" === wC.kind) CC.data = CC.data.toLowerCase();
        else if ("toUpperCase" === wC.kind) CC.data = CC.data.toUpperCase();
        else if ("startsWith" === wC.kind) CC.data.startsWith(wC.value) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          code: NC.invalid_string,
          validation: {
            startsWith: wC.value
          },
          message: wC.message
        }), FC.bZ());
        else if ("endsWith" === wC.kind) CC.data.endsWith(wC.value) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          code: NC.invalid_string,
          validation: {
            endsWith: wC.value
          },
          message: wC.message
        }), FC.bZ());
        else if ("datetime" === wC.kind) {
          CF(wC).test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
            code: NC.invalid_string,
            validation: "datetime",
            message: wC.message
          }), FC.bZ())
        } else if ("date" === wC.kind) {
          AC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
            code: NC.invalid_string,
            validation: "date",
            message: wC.message
          }), FC.bZ())
        } else if ("time" === wC.kind) {
          new RegExp(`^${oC(wC)}$`).test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
            code: NC.invalid_string,
            validation: "time",
            message: wC.message
          }), FC.bZ())
        } else "duration" === wC.kind ? lC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "duration",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ()) : "ip" === wC.kind ? FF(CC.data, wC.version) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "ip",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ()) : "base64" === wC.kind ? YC.test(CC.data) || (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          validation: "base64",
          code: NC.invalid_string,
          message: wC.message
        }), FC.bZ()) : kC.assertNever(wC);
        return {
          status: FC.value,
          value: CC.data
        }
      }
      _regex(CC, FC, zC) {
        return this.refinement((FC => CC.test(FC)), {
          validation: FC,
          code: NC.invalid_string,
          ...EC.errToObj(zC)
        })
      }
      _addCheck(CC) {
        return new zF({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      email(CC) {
        return this._addCheck({
          kind: "email",
          ...EC.errToObj(CC)
        })
      }
      url(CC) {
        return this._addCheck({
          kind: "url",
          ...EC.errToObj(CC)
        })
      }
      emoji(CC) {
        return this._addCheck({
          kind: "emoji",
          ...EC.errToObj(CC)
        })
      }
      uuid(CC) {
        return this._addCheck({
          kind: "uuid",
          ...EC.errToObj(CC)
        })
      }
      nanoid(CC) {
        return this._addCheck({
          kind: "nanoid",
          ...EC.errToObj(CC)
        })
      }
      cuid(CC) {
        return this._addCheck({
          kind: "cuid",
          ...EC.errToObj(CC)
        })
      }
      cuid2(CC) {
        return this._addCheck({
          kind: "cuid2",
          ...EC.errToObj(CC)
        })
      }
      ulid(CC) {
        return this._addCheck({
          kind: "ulid",
          ...EC.errToObj(CC)
        })
      }
      base64(CC) {
        return this._addCheck({
          kind: "base64",
          ...EC.errToObj(CC)
        })
      }
      ip(CC) {
        return this._addCheck({
          kind: "ip",
          ...EC.errToObj(CC)
        })
      }
      datetime(CC) {
        var FC, zC;
        return "string" === typeof CC ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: CC
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === CC || void 0 === CC ? void 0 : CC.precision) ? null : null === CC || void 0 === CC ? void 0 : CC.precision,
          offset: null !== (FC = null === CC || void 0 === CC ? void 0 : CC.offset) && void 0 !== FC && FC,
          local: null !== (zC = null === CC || void 0 === CC ? void 0 : CC.local) && void 0 !== zC && zC,
          ...EC.errToObj(null === CC || void 0 === CC ? void 0 : CC.message)
        })
      }
      date(CC) {
        return this._addCheck({
          kind: "date",
          message: CC
        })
      }
      time(CC) {
        return "string" === typeof CC ? this._addCheck({
          kind: "time",
          precision: null,
          message: CC
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === CC || void 0 === CC ? void 0 : CC.precision) ? null : null === CC || void 0 === CC ? void 0 : CC.precision,
          ...EC.errToObj(null === CC || void 0 === CC ? void 0 : CC.message)
        })
      }
      duration(CC) {
        return this._addCheck({
          kind: "duration",
          ...EC.errToObj(CC)
        })
      }
      regex(CC, FC) {
        return this._addCheck({
          kind: "regex",
          regex: CC,
          ...EC.errToObj(FC)
        })
      }
      includes(CC, FC) {
        return this._addCheck({
          kind: "includes",
          value: CC,
          position: null === FC || void 0 === FC ? void 0 : FC.position,
          ...EC.errToObj(null === FC || void 0 === FC ? void 0 : FC.message)
        })
      }
      startsWith(CC, FC) {
        return this._addCheck({
          kind: "startsWith",
          value: CC,
          ...EC.errToObj(FC)
        })
      }
      endsWith(CC, FC) {
        return this._addCheck({
          kind: "endsWith",
          value: CC,
          ...EC.errToObj(FC)
        })
      }
      min(CC, FC) {
        return this._addCheck({
          kind: "min",
          value: CC,
          ...EC.errToObj(FC)
        })
      }
      max(CC, FC) {
        return this._addCheck({
          kind: "max",
          value: CC,
          ...EC.errToObj(FC)
        })
      }
      length(CC, FC) {
        return this._addCheck({
          kind: "length",
          value: CC,
          ...EC.errToObj(FC)
        })
      }
      nonempty(CC) {
        return this.min(1, EC.errToObj(CC))
      }
      trim() {
        return new zF({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new zF({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new zF({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((CC => "datetime" === CC.kind))
      }
      get isDate() {
        return !!this._def.checks.find((CC => "date" === CC.kind))
      }
      get isTime() {
        return !!this._def.checks.find((CC => "time" === CC.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((CC => "duration" === CC.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((CC => "email" === CC.kind))
      }
      get isURL() {
        return !!this._def.checks.find((CC => "url" === CC.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((CC => "emoji" === CC.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((CC => "uuid" === CC.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((CC => "nanoid" === CC.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((CC => "cuid" === CC.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((CC => "cuid2" === CC.kind))
      }
      get isULID() {
        return !!this._def.checks.find((CC => "ulid" === CC.kind))
      }
      get isIP() {
        return !!this._def.checks.find((CC => "ip" === CC.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((CC => "base64" === CC.kind))
      }
      get minLength() {
        let CC = null;
        for (const FC of this._def.checks) "min" === FC.kind && (null === CC || FC.value > CC) && (CC = FC.value);
        return CC
      }
      get maxLength() {
        let CC = null;
        for (const FC of this._def.checks) "max" === FC.kind && (null === CC || FC.value < CC) && (CC = FC.value);
        return CC
      }
    }

    function IF(CC, FC) {
      const zC = (CC.toString().split(".")[1] || "").length,
        IC = (FC.toString().split(".")[1] || "").length,
        wC = zC > IC ? zC : IC;
      return parseInt(CC.toFixed(wC).replace(".", "")) % parseInt(FC.toFixed(wC).replace(".", "")) / Math.pow(10, wC)
    }
    zF.create = CC => {
      var FC;
      return new zF({
        checks: [],
        typeName: jF.ZodString,
        coerce: null !== (FC = null === CC || void 0 === CC ? void 0 : CC.coerce) && void 0 !== FC && FC,
        ...dC(CC)
      })
    };
    class wF extends hC {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(CC) {
        this._def.coerce && (CC.data = Number(CC.data));
        if (this._getType(CC) !== nC.number) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.number,
            received: FC.parsedType
          }), WC
        }
        let FC;
        const zC = new PC;
        for (const IC of this._def.checks)
          if ("int" === IC.kind) kC.isInteger(CC.data) || (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
            code: NC.invalid_type,
            expected: "integer",
            received: "float",
            message: IC.message
          }), zC.bZ());
          else if ("min" === IC.kind) {
          (IC.inclusive ? CC.data < IC.value : CC.data <= IC.value) && (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
            code: NC.too_small,
            minimum: IC.value,
            type: "number",
            inclusive: IC.inclusive,
            exact: !1,
            message: IC.message
          }), zC.bZ())
        } else if ("max" === IC.kind) {
          (IC.inclusive ? CC.data > IC.value : CC.data >= IC.value) && (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
            code: NC.too_big,
            maximum: IC.value,
            type: "number",
            inclusive: IC.inclusive,
            exact: !1,
            message: IC.message
          }), zC.bZ())
        } else "multipleOf" === IC.kind ? 0 !== IF(CC.data, IC.value) && (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
          code: NC.not_multiple_of,
          multipleOf: IC.value,
          message: IC.message
        }), zC.bZ()) : "finite" === IC.kind ? Number.isFinite(CC.data) || (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
          code: NC.not_finite,
          message: IC.message
        }), zC.bZ()) : kC.assertNever(IC);
        return {
          status: zC.value,
          value: CC.data
        }
      }
      gte(CC, FC) {
        return this.setLimit("min", CC, !0, EC.toString(FC))
      }
      gt(CC, FC) {
        return this.setLimit("min", CC, !1, EC.toString(FC))
      }
      lte(CC, FC) {
        return this.setLimit("max", CC, !0, EC.toString(FC))
      }
      lt(CC, FC) {
        return this.setLimit("max", CC, !1, EC.toString(FC))
      }
      setLimit(CC, FC, zC, IC) {
        return new wF({
          ...this._def,
          checks: [...this._def.checks, {
            kind: CC,
            value: FC,
            inclusive: zC,
            message: EC.toString(IC)
          }]
        })
      }
      _addCheck(CC) {
        return new wF({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      int(CC) {
        return this._addCheck({
          kind: "int",
          message: EC.toString(CC)
        })
      }
      positive(CC) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: EC.toString(CC)
        })
      }
      negative(CC) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: EC.toString(CC)
        })
      }
      nonpositive(CC) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: EC.toString(CC)
        })
      }
      nonnegative(CC) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: EC.toString(CC)
        })
      }
      multipleOf(CC, FC) {
        return this._addCheck({
          kind: "multipleOf",
          value: CC,
          message: EC.toString(FC)
        })
      }
      finite(CC) {
        return this._addCheck({
          kind: "finite",
          message: EC.toString(CC)
        })
      }
      safe(CC) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: EC.toString(CC)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: EC.toString(CC)
        })
      }
      get minValue() {
        let CC = null;
        for (const FC of this._def.checks) "min" === FC.kind && (null === CC || FC.value > CC) && (CC = FC.value);
        return CC
      }
      get maxValue() {
        let CC = null;
        for (const FC of this._def.checks) "max" === FC.kind && (null === CC || FC.value < CC) && (CC = FC.value);
        return CC
      }
      get isInt() {
        return !!this._def.checks.find((CC => "int" === CC.kind || "multipleOf" === CC.kind && kC.isInteger(CC.value)))
      }
      get isFinite() {
        let CC = null,
          FC = null;
        for (const zC of this._def.checks) {
          if ("finite" === zC.kind || "int" === zC.kind || "multipleOf" === zC.kind) return !0;
          "min" === zC.kind ? (null === FC || zC.value > FC) && (FC = zC.value) : "max" === zC.kind && (null === CC || zC.value < CC) && (CC = zC.value)
        }
        return Number.isFinite(FC) && Number.isFinite(CC)
      }
    }
    wF.create = CC => new wF({
      checks: [],
      typeName: jF.ZodNumber,
      coerce: (null === CC || void 0 === CC ? void 0 : CC.coerce) || !1,
      ...dC(CC)
    });
    class cF extends hC {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(CC) {
        this._def.coerce && (CC.data = BigInt(CC.data));
        if (this._getType(CC) !== nC.bigint) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.bigint,
            received: FC.parsedType
          }), WC
        }
        let FC;
        const zC = new PC;
        for (const IC of this._def.checks)
          if ("min" === IC.kind) {
            (IC.inclusive ? CC.data < IC.value : CC.data <= IC.value) && (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
              code: NC.too_small,
              type: "bigint",
              minimum: IC.value,
              inclusive: IC.inclusive,
              message: IC.message
            }), zC.bZ())
          } else if ("max" === IC.kind) {
          (IC.inclusive ? CC.data > IC.value : CC.data >= IC.value) && (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
            code: NC.too_big,
            type: "bigint",
            maximum: IC.value,
            inclusive: IC.inclusive,
            message: IC.message
          }), zC.bZ())
        } else "multipleOf" === IC.kind ? CC.data % IC.value !== BigInt(0) && (FC = this._getOrReturnCtx(CC, FC), SC(FC, {
          code: NC.not_multiple_of,
          multipleOf: IC.value,
          message: IC.message
        }), zC.bZ()) : kC.assertNever(IC);
        return {
          status: zC.value,
          value: CC.data
        }
      }
      gte(CC, FC) {
        return this.setLimit("min", CC, !0, EC.toString(FC))
      }
      gt(CC, FC) {
        return this.setLimit("min", CC, !1, EC.toString(FC))
      }
      lte(CC, FC) {
        return this.setLimit("max", CC, !0, EC.toString(FC))
      }
      lt(CC, FC) {
        return this.setLimit("max", CC, !1, EC.toString(FC))
      }
      setLimit(CC, FC, zC, IC) {
        return new cF({
          ...this._def,
          checks: [...this._def.checks, {
            kind: CC,
            value: FC,
            inclusive: zC,
            message: EC.toString(IC)
          }]
        })
      }
      _addCheck(CC) {
        return new cF({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      positive(CC) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: EC.toString(CC)
        })
      }
      negative(CC) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: EC.toString(CC)
        })
      }
      nonpositive(CC) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: EC.toString(CC)
        })
      }
      nonnegative(CC) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: EC.toString(CC)
        })
      }
      multipleOf(CC, FC) {
        return this._addCheck({
          kind: "multipleOf",
          value: CC,
          message: EC.toString(FC)
        })
      }
      get minValue() {
        let CC = null;
        for (const FC of this._def.checks) "min" === FC.kind && (null === CC || FC.value > CC) && (CC = FC.value);
        return CC
      }
      get maxValue() {
        let CC = null;
        for (const FC of this._def.checks) "max" === FC.kind && (null === CC || FC.value < CC) && (CC = FC.value);
        return CC
      }
    }
    cF.create = CC => {
      var FC;
      return new cF({
        checks: [],
        typeName: jF.ZodBigInt,
        coerce: null !== (FC = null === CC || void 0 === CC ? void 0 : CC.coerce) && void 0 !== FC && FC,
        ...dC(CC)
      })
    };
    class gF extends hC {
      _parse(CC) {
        this._def.coerce && (CC.data = Boolean(CC.data));
        if (this._getType(CC) !== nC.boolean) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.boolean,
            received: FC.parsedType
          }), WC
        }
        return aC(CC.data)
      }
    }
    gF.create = CC => new gF({
      typeName: jF.ZodBoolean,
      coerce: (null === CC || void 0 === CC ? void 0 : CC.coerce) || !1,
      ...dC(CC)
    });
    class yF extends hC {
      _parse(CC) {
        this._def.coerce && (CC.data = new Date(CC.data));
        if (this._getType(CC) !== nC.date) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.date,
            received: FC.parsedType
          }), WC
        }
        if (isNaN(CC.data.getTime())) {
          return SC(this._getOrReturnCtx(CC), {
            code: NC.invalid_date
          }), WC
        }
        const FC = new PC;
        let zC;
        for (const IC of this._def.checks) "min" === IC.kind ? CC.data.getTime() < IC.value && (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          code: NC.too_small,
          message: IC.message,
          inclusive: !0,
          exact: !1,
          minimum: IC.value,
          type: "date"
        }), FC.bZ()) : "max" === IC.kind ? CC.data.getTime() > IC.value && (zC = this._getOrReturnCtx(CC, zC), SC(zC, {
          code: NC.too_big,
          message: IC.message,
          inclusive: !0,
          exact: !1,
          maximum: IC.value,
          type: "date"
        }), FC.bZ()) : kC.assertNever(IC);
        return {
          status: FC.value,
          value: new Date(CC.data.getTime())
        }
      }
      _addCheck(CC) {
        return new yF({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      min(CC, FC) {
        return this._addCheck({
          kind: "min",
          value: CC.getTime(),
          message: EC.toString(FC)
        })
      }
      max(CC, FC) {
        return this._addCheck({
          kind: "max",
          value: CC.getTime(),
          message: EC.toString(FC)
        })
      }
      get minDate() {
        let CC = null;
        for (const FC of this._def.checks) "min" === FC.kind && (null === CC || FC.value > CC) && (CC = FC.value);
        return null != CC ? new Date(CC) : null
      }
      get maxDate() {
        let CC = null;
        for (const FC of this._def.checks) "max" === FC.kind && (null === CC || FC.value < CC) && (CC = FC.value);
        return null != CC ? new Date(CC) : null
      }
    }
    yF.create = CC => new yF({
      checks: [],
      coerce: (null === CC || void 0 === CC ? void 0 : CC.coerce) || !1,
      typeName: jF.ZodDate,
      ...dC(CC)
    });
    class kF extends hC {
      _parse(CC) {
        if (this._getType(CC) !== nC.symbol) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.symbol,
            received: FC.parsedType
          }), WC
        }
        return aC(CC.data)
      }
    }
    kF.create = CC => new kF({
      typeName: jF.ZodSymbol,
      ...dC(CC)
    });
    class GF extends hC {
      _parse(CC) {
        if (this._getType(CC) !== nC.undefined) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.undefined,
            received: FC.parsedType
          }), WC
        }
        return aC(CC.data)
      }
    }
    GF.create = CC => new GF({
      typeName: jF.ZodUndefined,
      ...dC(CC)
    });
    class vF extends hC {
      _parse(CC) {
        if (this._getType(CC) !== nC.null) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.null,
            received: FC.parsedType
          }), WC
        }
        return aC(CC.data)
      }
    }
    vF.create = CC => new vF({
      typeName: jF.ZodNull,
      ...dC(CC)
    });
    class pF extends hC {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(CC) {
        return aC(CC.data)
      }
    }
    pF.create = CC => new pF({
      typeName: jF.ZodAny,
      ...dC(CC)
    });
    class nF extends hC {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(CC) {
        return aC(CC.data)
      }
    }
    nF.create = CC => new nF({
      typeName: jF.ZodUnknown,
      ...dC(CC)
    });
    class MF extends hC {
      _parse(CC) {
        const FC = this._getOrReturnCtx(CC);
        return SC(FC, {
          code: NC.invalid_type,
          expected: nC.never,
          received: FC.parsedType
        }), WC
      }
    }
    MF.create = CC => new MF({
      typeName: jF.ZodNever,
      ...dC(CC)
    });
    class NF extends hC {
      _parse(CC) {
        if (this._getType(CC) !== nC.undefined) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.void,
            received: FC.parsedType
          }), WC
        }
        return aC(CC.data)
      }
    }
    NF.create = CC => new NF({
      typeName: jF.ZodVoid,
      ...dC(CC)
    });
    class iF extends hC {
      _parse(CC) {
        const {
          ctx: FC,
          status: zC
        } = this._processInputParams(CC), IC = this._def;
        if (FC.parsedType !== nC.array) return SC(FC, {
          code: NC.invalid_type,
          expected: nC.array,
          received: FC.parsedType
        }), WC;
        if (null !== IC.exactLength) {
          const CC = FC.data.length > IC.exactLength.value,
            wC = FC.data.length < IC.exactLength.value;
          (CC || wC) && (SC(FC, {
            code: CC ? NC.too_big : NC.too_small,
            minimum: wC ? IC.exactLength.value : void 0,
            maximum: CC ? IC.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: IC.exactLength.message
          }), zC.bZ())
        }
        if (null !== IC.minLength && FC.data.length < IC.minLength.value && (SC(FC, {
            code: NC.too_small,
            minimum: IC.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: IC.minLength.message
          }), zC.bZ()), null !== IC.maxLength && FC.data.length > IC.maxLength.value && (SC(FC, {
            code: NC.too_big,
            maximum: IC.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: IC.maxLength.message
          }), zC.bZ()), FC.common.async) return Promise.all([...FC.data].map(((CC, zC) => IC.type._parseAsync(new uC(FC, CC, FC.path, zC))))).then((CC => PC.mergeArray(zC, CC)));
        const wC = [...FC.data].map(((CC, zC) => IC.type._parseSync(new uC(FC, CC, FC.path, zC))));
        return PC.mergeArray(zC, wC)
      }
      get element() {
        return this._def.type
      }
      min(CC, FC) {
        return new iF({
          ...this._def,
          minLength: {
            value: CC,
            message: EC.toString(FC)
          }
        })
      }
      max(CC, FC) {
        return new iF({
          ...this._def,
          maxLength: {
            value: CC,
            message: EC.toString(FC)
          }
        })
      }
      length(CC, FC) {
        return new iF({
          ...this._def,
          exactLength: {
            value: CC,
            message: EC.toString(FC)
          }
        })
      }
      nonempty(CC) {
        return this.min(1, CC)
      }
    }

    function tF(CC) {
      if (CC instanceof JF) {
        const FC = {};
        for (const zC in CC.shape) {
          const IC = CC.shape[zC];
          FC[zC] = qF.create(tF(IC))
        }
        return new JF({
          ...CC._def,
          shape: () => FC
        })
      }
      return CC instanceof iF ? new iF({
        ...CC._def,
        type: tF(CC.element)
      }) : CC instanceof qF ? qF.create(tF(CC.unwrap())) : CC instanceof dF ? dF.create(tF(CC.unwrap())) : CC instanceof VF ? VF.create(CC.items.map((CC => tF(CC)))) : CC
    }
    iF.create = (CC, FC) => new iF({
      type: CC,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: jF.ZodArray,
      ...dC(FC)
    });
    class JF extends hC {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const CC = this._def.shape(),
          FC = kC.objectKeys(CC);
        return this._cached = {
          shape: CC,
          keys: FC
        }
      }
      _parse(CC) {
        if (this._getType(CC) !== nC.object) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.object,
            received: FC.parsedType
          }), WC
        }
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC), {
          shape: IC,
          keys: wC
        } = this._getCached(), cC = [];
        if (!(this._def.catchall instanceof MF && "strip" === this._def.unknownKeys))
          for (const yC in zC.data) wC.includes(yC) || cC.push(yC);
        const gC = [];
        for (const yC of wC) {
          const CC = IC[yC],
            FC = zC.data[yC];
          gC.push({
            key: {
              status: "valid",
              value: yC
            },
            value: CC._parse(new uC(zC, FC, zC.path, yC)),
            alwaysSet: yC in zC.data
          })
        }
        if (this._def.catchall instanceof MF) {
          const CC = this._def.unknownKeys;
          if ("passthrough" === CC)
            for (const FC of cC) gC.push({
              key: {
                status: "valid",
                value: FC
              },
              value: {
                status: "valid",
                value: zC.data[FC]
              }
            });
          else if ("strict" === CC) cC.length > 0 && (SC(zC, {
            code: NC.unrecognized_keys,
            keys: cC
          }), FC.bZ());
          else if ("strip" !== CC) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const CC = this._def.catchall;
          for (const FC of cC) {
            const IC = zC.data[FC];
            gC.push({
              key: {
                status: "valid",
                value: FC
              },
              value: CC._parse(new uC(zC, IC, zC.path, FC)),
              alwaysSet: FC in zC.data
            })
          }
        }
        return zC.common.async ? Promise.resolve().then((async () => {
          const CC = [];
          for (const FC of gC) {
            const zC = await FC.key,
              IC = await FC.value;
            CC.push({
              key: zC,
              value: IC,
              alwaysSet: FC.alwaysSet
            })
          }
          return CC
        })).then((CC => PC.mergeObjectSync(FC, CC))) : PC.mergeObjectSync(FC, gC)
      }
      get shape() {
        return this._def.shape()
      }
      strict(CC) {
        return EC.errToObj, new JF({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== CC ? {
            errorMap: (FC, zC) => {
              var IC, wC, cC, gC;
              const yC = null !== (cC = null === (wC = (IC = this._def).errorMap) || void 0 === wC ? void 0 : wC.call(IC, FC, zC).message) && void 0 !== cC ? cC : zC.defaultError;
              return "unrecognized_keys" === FC.code ? {
                message: null !== (gC = EC.errToObj(CC).message) && void 0 !== gC ? gC : yC
              } : {
                message: yC
              }
            }
          } : {}
        })
      }
      strip() {
        return new JF({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new JF({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(CC) {
        return new JF({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...CC
          })
        })
      }
      merge(CC) {
        return new JF({
          unknownKeys: CC._def.unknownKeys,
          catchall: CC._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...CC._def.shape()
          }),
          typeName: jF.ZodObject
        })
      }
      setKey(CC, FC) {
        return this.augment({
          [CC]: FC
        })
      }
      catchall(CC) {
        return new JF({
          ...this._def,
          catchall: CC
        })
      }
      Ii(CC) {
        const FC = {};
        return kC.objectKeys(CC).forEach((zC => {
          CC[zC] && this.shape[zC] && (FC[zC] = this.shape[zC])
        })), new JF({
          ...this._def,
          shape: () => FC
        })
      }
      omit(CC) {
        const FC = {};
        return kC.objectKeys(this.shape).forEach((zC => {
          CC[zC] || (FC[zC] = this.shape[zC])
        })), new JF({
          ...this._def,
          shape: () => FC
        })
      }
      deepPartial() {
        return tF(this)
      }
      partial(CC) {
        const FC = {};
        return kC.objectKeys(this.shape).forEach((zC => {
          const IC = this.shape[zC];
          CC && !CC[zC] ? FC[zC] = IC : FC[zC] = IC.optional()
        })), new JF({
          ...this._def,
          shape: () => FC
        })
      }
      required(CC) {
        const FC = {};
        return kC.objectKeys(this.shape).forEach((zC => {
          if (CC && !CC[zC]) FC[zC] = this.shape[zC];
          else {
            let CC = this.shape[zC];
            for (; CC instanceof qF;) CC = CC._def.innerType;
            FC[zC] = CC
          }
        })), new JF({
          ...this._def,
          shape: () => FC
        })
      }
      keyof() {
        return ZF(kC.objectKeys(this.shape))
      }
    }
    JF.create = (CC, FC) => new JF({
      shape: () => CC,
      unknownKeys: "strip",
      catchall: MF.create(),
      typeName: jF.ZodObject,
      ...dC(FC)
    }), JF.strictCreate = (CC, FC) => new JF({
      shape: () => CC,
      unknownKeys: "strict",
      catchall: MF.create(),
      typeName: jF.ZodObject,
      ...dC(FC)
    }), JF.lazycreate = (CC, FC) => new JF({
      shape: CC,
      unknownKeys: "strip",
      catchall: MF.create(),
      typeName: jF.ZodObject,
      ...dC(FC)
    });
    class fF extends hC {
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC), zC = this._def.options;
        if (FC.common.async) return Promise.all(zC.map((async CC => {
          const zC = {
            ...FC,
            common: {
              ...FC.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await CC._parseAsync({
              data: FC.data,
              path: FC.path,
              parent: zC
            }),
            ctx: zC
          }
        }))).then((function(CC) {
          for (const FC of CC)
            if ("valid" === FC.result.status) return FC.result;
          for (const IC of CC)
            if ("bZ" === IC.result.status) return FC.common.issues.push(...IC.ctx.common.issues), IC.result;
          const zC = CC.map((CC => new iC(CC.ctx.common.issues)));
          return SC(FC, {
            code: NC.invalid_union,
            unionErrors: zC
          }), WC
        }));
        {
          let CC;
          const IC = [];
          for (const cC of zC) {
            const zC = {
                ...FC,
                common: {
                  ...FC.common,
                  issues: []
                },
                parent: null
              },
              wC = cC._parseSync({
                data: FC.data,
                path: FC.path,
                parent: zC
              });
            if ("valid" === wC.status) return wC;
            "bZ" !== wC.status || CC || (CC = {
              result: wC,
              ctx: zC
            }), zC.common.issues.length && IC.push(zC.common.issues)
          }
          if (CC) return FC.common.issues.push(...CC.ctx.common.issues), CC.result;
          const wC = IC.map((CC => new iC(CC)));
          return SC(FC, {
            code: NC.invalid_union,
            unionErrors: wC
          }), WC
        }
      }
      get options() {
        return this._def.options
      }
    }
    fF.create = (CC, FC) => new fF({
      options: CC,
      typeName: jF.ZodUnion,
      ...dC(FC)
    });
    const UF = CC => CC instanceof bF ? UF(CC.schema) : CC instanceof uF ? UF(CC.innerType()) : CC instanceof xF ? [CC.value] : CC instanceof EF ? CC.options : CC instanceof QF ? kC.objectValues(CC.enum) : CC instanceof hF ? UF(CC._def.innerType) : CC instanceof GF ? [void 0] : CC instanceof vF ? [null] : CC instanceof qF ? [void 0, ...UF(CC.unwrap())] : CC instanceof dF ? [null, ...UF(CC.unwrap())] : CC instanceof mF || CC instanceof lF ? UF(CC.unwrap()) : CC instanceof TF ? UF(CC._def.innerType) : [];
    class SF extends hC {
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC);
        if (FC.parsedType !== nC.object) return SC(FC, {
          code: NC.invalid_type,
          expected: nC.object,
          received: FC.parsedType
        }), WC;
        const zC = this.discriminator,
          IC = FC.data[zC],
          wC = this.optionsMap.get(IC);
        return wC ? FC.common.async ? wC._parseAsync({
          data: FC.data,
          path: FC.path,
          parent: FC
        }) : wC._parseSync({
          data: FC.data,
          path: FC.path,
          parent: FC
        }) : (SC(FC, {
          code: NC.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [zC]
        }), WC)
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
      static create(CC, FC, zC) {
        const IC = new Map;
        for (const wC of FC) {
          const FC = UF(wC.shape[CC]);
          if (!FC.length) throw new Error(`A discriminator value for key \`${CC}\` could not be extracted from all schema options`);
          for (const zC of FC) {
            if (IC.has(zC)) throw new Error(`Discriminator property ${String(CC)} has duplicate value ${String(zC)}`);
            IC.set(zC, wC)
          }
        }
        return new SF({
          typeName: jF.ZodDiscriminatedUnion,
          discriminator: CC,
          options: FC,
          optionsMap: IC,
          ...dC(zC)
        })
      }
    }

    function PF(CC, FC) {
      const zC = MC(CC),
        IC = MC(FC);
      if (CC === FC) return {
        valid: !0,
        data: CC
      };
      if (zC === nC.object && IC === nC.object) {
        const zC = kC.objectKeys(FC),
          IC = kC.objectKeys(CC).filter((CC => -1 !== zC.indexOf(CC))),
          wC = {
            ...CC,
            ...FC
          };
        for (const cC of IC) {
          const zC = PF(CC[cC], FC[cC]);
          if (!zC.valid) return {
            valid: !1
          };
          wC[cC] = zC.data
        }
        return {
          valid: !0,
          data: wC
        }
      }
      if (zC === nC.array && IC === nC.array) {
        if (CC.length !== FC.length) return {
          valid: !1
        };
        const zC = [];
        for (let IC = 0; IC < CC.length; IC++) {
          const wC = PF(CC[IC], FC[IC]);
          if (!wC.valid) return {
            valid: !1
          };
          zC.push(wC.data)
        }
        return {
          valid: !0,
          data: zC
        }
      }
      return zC === nC.date && IC === nC.date && +CC === +FC ? {
        valid: !0,
        data: CC
      } : {
        valid: !1
      }
    }
    class WF extends hC {
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC), IC = (CC, IC) => {
          if (HC(CC) || HC(IC)) return WC;
          const wC = PF(CC.value, IC.value);
          return wC.valid ? ((RC(CC) || RC(IC)) && FC.bZ(), {
            status: FC.value,
            value: wC.data
          }) : (SC(zC, {
            code: NC.invalid_intersection_types
          }), WC)
        };
        return zC.common.async ? Promise.all([this._def.left._parseAsync({
          data: zC.data,
          path: zC.path,
          parent: zC
        }), this._def.right._parseAsync({
          data: zC.data,
          path: zC.path,
          parent: zC
        })]).then((CC => {
          let [FC, zC] = CC;
          return IC(FC, zC)
        })) : IC(this._def.left._parseSync({
          data: zC.data,
          path: zC.path,
          parent: zC
        }), this._def.right._parseSync({
          data: zC.data,
          path: zC.path,
          parent: zC
        }))
      }
    }
    WF.create = (CC, FC, zC) => new WF({
      left: CC,
      right: FC,
      typeName: jF.ZodIntersection,
      ...dC(zC)
    });
    class VF extends hC {
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC);
        if (zC.parsedType !== nC.array) return SC(zC, {
          code: NC.invalid_type,
          expected: nC.array,
          received: zC.parsedType
        }), WC;
        if (zC.data.length < this._def.items.length) return SC(zC, {
          code: NC.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), WC;
        !this._def.rest && zC.data.length > this._def.items.length && (SC(zC, {
          code: NC.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), FC.bZ());
        const IC = [...zC.data].map(((CC, FC) => {
          const IC = this._def.items[FC] || this._def.rest;
          return IC ? IC._parse(new uC(zC, CC, zC.path, FC)) : null
        })).filter((CC => !!CC));
        return zC.common.async ? Promise.all(IC).then((CC => PC.mergeArray(FC, CC))) : PC.mergeArray(FC, IC)
      }
      get items() {
        return this._def.items
      }
      rest(CC) {
        return new VF({
          ...this._def,
          rest: CC
        })
      }
    }
    VF.create = (CC, FC) => {
      if (!Array.isArray(CC)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new VF({
        items: CC,
        typeName: jF.ZodTuple,
        rest: null,
        ...dC(FC)
      })
    };
    class aF extends hC {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC);
        if (zC.parsedType !== nC.object) return SC(zC, {
          code: NC.invalid_type,
          expected: nC.object,
          received: zC.parsedType
        }), WC;
        const IC = [],
          wC = this._def.keyType,
          cC = this._def.valueType;
        for (const gC in zC.data) IC.push({
          key: wC._parse(new uC(zC, gC, zC.path, gC)),
          value: cC._parse(new uC(zC, zC.data[gC], zC.path, gC)),
          alwaysSet: gC in zC.data
        });
        return zC.common.async ? PC.mergeObjectAsync(FC, IC) : PC.mergeObjectSync(FC, IC)
      }
      get element() {
        return this._def.valueType
      }
      static create(CC, FC, zC) {
        return new aF(FC instanceof hC ? {
          keyType: CC,
          valueType: FC,
          typeName: jF.ZodRecord,
          ...dC(zC)
        } : {
          keyType: zF.create(),
          valueType: CC,
          typeName: jF.ZodRecord,
          ...dC(FC)
        })
      }
    }
    class HF extends hC {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC);
        if (zC.parsedType !== nC.map) return SC(zC, {
          code: NC.invalid_type,
          expected: nC.map,
          received: zC.parsedType
        }), WC;
        const IC = this._def.keyType,
          wC = this._def.valueType,
          cC = [...zC.data.entries()].map(((CC, FC) => {
            let [cC, gC] = CC;
            return {
              key: IC._parse(new uC(zC, cC, zC.path, [FC, "key"])),
              value: wC._parse(new uC(zC, gC, zC.path, [FC, "value"]))
            }
          }));
        if (zC.common.async) {
          const CC = new Map;
          return Promise.resolve().then((async () => {
            for (const zC of cC) {
              const IC = await zC.key,
                wC = await zC.value;
              if ("aborted" === IC.status || "aborted" === wC.status) return WC;
              "bZ" !== IC.status && "bZ" !== wC.status || FC.bZ(), CC.set(IC.value, wC.value)
            }
            return {
              status: FC.value,
              value: CC
            }
          }))
        } {
          const CC = new Map;
          for (const zC of cC) {
            const IC = zC.key,
              wC = zC.value;
            if ("aborted" === IC.status || "aborted" === wC.status) return WC;
            "bZ" !== IC.status && "bZ" !== wC.status || FC.bZ(), CC.set(IC.value, wC.value)
          }
          return {
            status: FC.value,
            value: CC
          }
        }
      }
    }
    HF.create = (CC, FC, zC) => new HF({
      valueType: FC,
      keyType: CC,
      typeName: jF.ZodMap,
      ...dC(zC)
    });
    class RF extends hC {
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC);
        if (zC.parsedType !== nC.set) return SC(zC, {
          code: NC.invalid_type,
          expected: nC.set,
          received: zC.parsedType
        }), WC;
        const IC = this._def;
        null !== IC.minSize && zC.data.size < IC.minSize.value && (SC(zC, {
          code: NC.too_small,
          minimum: IC.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: IC.minSize.message
        }), FC.bZ()), null !== IC.maxSize && zC.data.size > IC.maxSize.value && (SC(zC, {
          code: NC.too_big,
          maximum: IC.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: IC.maxSize.message
        }), FC.bZ());
        const wC = this._def.valueType;

        function cC(CC) {
          const zC = new Set;
          for (const IC of CC) {
            if ("aborted" === IC.status) return WC;
            "bZ" === IC.status && FC.bZ(), zC.add(IC.value)
          }
          return {
            status: FC.value,
            value: zC
          }
        }
        const gC = [...zC.data.values()].map(((CC, FC) => wC._parse(new uC(zC, CC, zC.path, FC))));
        return zC.common.async ? Promise.all(gC).then((CC => cC(CC))) : cC(gC)
      }
      min(CC, FC) {
        return new RF({
          ...this._def,
          minSize: {
            value: CC,
            message: EC.toString(FC)
          }
        })
      }
      max(CC, FC) {
        return new RF({
          ...this._def,
          maxSize: {
            value: CC,
            message: EC.toString(FC)
          }
        })
      }
      size(CC, FC) {
        return this.min(CC, FC).max(CC, FC)
      }
      nonempty(CC) {
        return this.min(1, CC)
      }
    }
    RF.create = (CC, FC) => new RF({
      valueType: CC,
      minSize: null,
      maxSize: null,
      typeName: jF.ZodSet,
      ...dC(FC)
    });
    class OF extends hC {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC);
        if (FC.parsedType !== nC.function) return SC(FC, {
          code: NC.invalid_type,
          expected: nC.function,
          received: FC.parsedType
        }), WC;

        function zC(CC, zC) {
          return UC({
            data: CC,
            path: FC.path,
            errorMaps: [FC.common.contextualErrorMap, FC.schemaErrorMap, fC(), tC].filter((CC => !!CC)),
            issueData: {
              code: NC.invalid_arguments,
              argumentsError: zC
            }
          })
        }

        function IC(CC, zC) {
          return UC({
            data: CC,
            path: FC.path,
            errorMaps: [FC.common.contextualErrorMap, FC.schemaErrorMap, fC(), tC].filter((CC => !!CC)),
            issueData: {
              code: NC.invalid_return_type,
              returnTypeError: zC
            }
          })
        }
        const wC = {
            errorMap: FC.common.contextualErrorMap
          },
          cC = FC.data;
        if (this._def.returns instanceof DF) {
          const CC = this;
          return aC((async function() {
            for (var FC = arguments.length, gC = new Array(FC), yC = 0; yC < FC; yC++) gC[yC] = arguments[yC];
            const kC = new iC([]),
              GC = await CC._def.args.parseAsync(gC, wC).catch((CC => {
                throw kC.addIssue(zC(gC, CC)), kC
              })),
              vC = await Reflect.apply(cC, this, GC);
            return await CC._def.returns._def.type.parseAsync(vC, wC).catch((CC => {
              throw kC.addIssue(IC(vC, CC)), kC
            }))
          }))
        } {
          const CC = this;
          return aC((function() {
            for (var FC = arguments.length, gC = new Array(FC), yC = 0; yC < FC; yC++) gC[yC] = arguments[yC];
            const kC = CC._def.args.safeParse(gC, wC);
            if (!kC.success) throw new iC([zC(gC, kC.error)]);
            const GC = Reflect.apply(cC, this, kC.data),
              vC = CC._def.returns.safeParse(GC, wC);
            if (!vC.success) throw new iC([IC(GC, vC.error)]);
            return vC.data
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
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return new OF({
          ...this._def,
          args: VF.create(FC).rest(nF.create())
        })
      }
      returns(CC) {
        return new OF({
          ...this._def,
          returns: CC
        })
      }
      implement(CC) {
        return this.parse(CC)
      }
      strictImplement(CC) {
        return this.parse(CC)
      }
      static create(CC, FC, zC) {
        return new OF({
          args: CC || VF.create([]).rest(nF.create()),
          returns: FC || nF.create(),
          typeName: jF.ZodFunction,
          ...dC(zC)
        })
      }
    }
    class bF extends hC {
      get schema() {
        return this._def.getter()
      }
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC);
        return this._def.getter()._parse({
          data: FC.data,
          path: FC.path,
          parent: FC
        })
      }
    }
    bF.create = (CC, FC) => new bF({
      getter: CC,
      typeName: jF.ZodLazy,
      ...dC(FC)
    });
    class xF extends hC {
      _parse(CC) {
        if (CC.data !== this._def.value) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            received: FC.data,
            code: NC.invalid_literal,
            expected: this._def.value
          }), WC
        }
        return {
          status: "valid",
          value: CC.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function ZF(CC, FC) {
      return new EF({
        values: CC,
        typeName: jF.ZodEnum,
        ...dC(FC)
      })
    }
    xF.create = (CC, FC) => new xF({
      value: CC,
      typeName: jF.ZodLiteral,
      ...dC(FC)
    });
    class EF extends hC {
      constructor() {
        super(...arguments), QC.set(this, void 0)
      }
      _parse(CC) {
        if ("string" !== typeof CC.data) {
          const FC = this._getOrReturnCtx(CC),
            zC = this._def.values;
          return SC(FC, {
            expected: kC.joinValues(zC),
            received: FC.parsedType,
            code: NC.invalid_type
          }), WC
        }
        if (xC(this, QC) || ZC(this, QC, new Set(this._def.values)), !xC(this, QC).has(CC.data)) {
          const FC = this._getOrReturnCtx(CC),
            zC = this._def.values;
          return SC(FC, {
            received: FC.data,
            code: NC.invalid_enum_value,
            options: zC
          }), WC
        }
        return aC(CC.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const CC = {};
        for (const FC of this._def.values) CC[FC] = FC;
        return CC
      }
      get Values() {
        const CC = {};
        for (const FC of this._def.values) CC[FC] = FC;
        return CC
      }
      get Enum() {
        const CC = {};
        for (const FC of this._def.values) CC[FC] = FC;
        return CC
      }
      extract(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return EF.create(CC, {
          ...this._def,
          ...FC
        })
      }
      exclude(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return EF.create(this.options.filter((FC => !CC.includes(FC))), {
          ...this._def,
          ...FC
        })
      }
    }
    QC = new WeakMap, EF.create = ZF;
    class QF extends hC {
      constructor() {
        super(...arguments), DC.set(this, void 0)
      }
      _parse(CC) {
        const FC = kC.getValidEnumValues(this._def.values),
          zC = this._getOrReturnCtx(CC);
        if (zC.parsedType !== nC.string && zC.parsedType !== nC.number) {
          const CC = kC.objectValues(FC);
          return SC(zC, {
            expected: kC.joinValues(CC),
            received: zC.parsedType,
            code: NC.invalid_type
          }), WC
        }
        if (xC(this, DC) || ZC(this, DC, new Set(kC.getValidEnumValues(this._def.values))), !xC(this, DC).has(CC.data)) {
          const CC = kC.objectValues(FC);
          return SC(zC, {
            received: zC.data,
            code: NC.invalid_enum_value,
            options: CC
          }), WC
        }
        return aC(CC.data)
      }
      get enum() {
        return this._def.values
      }
    }
    DC = new WeakMap, QF.create = (CC, FC) => new QF({
      values: CC,
      typeName: jF.ZodNativeEnum,
      ...dC(FC)
    });
    class DF extends hC {
      unwrap() {
        return this._def.type
      }
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC);
        if (FC.parsedType !== nC.promise && !1 === FC.common.async) return SC(FC, {
          code: NC.invalid_type,
          expected: nC.promise,
          received: FC.parsedType
        }), WC;
        const zC = FC.parsedType === nC.promise ? FC.data : Promise.resolve(FC.data);
        return aC(zC.then((CC => this._def.type.parseAsync(CC, {
          path: FC.path,
          errorMap: FC.common.contextualErrorMap
        }))))
      }
    }
    DF.create = (CC, FC) => new DF({
      type: CC,
      typeName: jF.ZodPromise,
      ...dC(FC)
    });
    class uF extends hC {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === jF.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC), IC = this._def.effect || null, wC = {
          addIssue: CC => {
            SC(zC, CC), CC.fatal ? FC.abort() : FC.bZ()
          },
          get path() {
            return zC.path
          }
        };
        if (wC.addIssue = wC.addIssue.bind(wC), "preprocess" === IC.type) {
          const CC = IC.transform(zC.data, wC);
          if (zC.common.async) return Promise.resolve(CC).then((async CC => {
            if ("aborted" === FC.value) return WC;
            const IC = await this._def.schema._parseAsync({
              data: CC,
              path: zC.path,
              parent: zC
            });
            return "aborted" === IC.status ? WC : "bZ" === IC.status || "bZ" === FC.value ? VC(IC.value) : IC
          }));
          {
            if ("aborted" === FC.value) return WC;
            const IC = this._def.schema._parseSync({
              data: CC,
              path: zC.path,
              parent: zC
            });
            return "aborted" === IC.status ? WC : "bZ" === IC.status || "bZ" === FC.value ? VC(IC.value) : IC
          }
        }
        if ("refinement" === IC.type) {
          const CC = CC => {
            const FC = IC.refinement(CC, wC);
            if (zC.common.async) return Promise.resolve(FC);
            if (FC instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return CC
          };
          if (!1 === zC.common.async) {
            const IC = this._def.schema._parseSync({
              data: zC.data,
              path: zC.path,
              parent: zC
            });
            return "aborted" === IC.status ? WC : ("bZ" === IC.status && FC.bZ(), CC(IC.value), {
              status: FC.value,
              value: IC.value
            })
          }
          return this._def.schema._parseAsync({
            data: zC.data,
            path: zC.path,
            parent: zC
          }).then((zC => "aborted" === zC.status ? WC : ("bZ" === zC.status && FC.bZ(), CC(zC.value).then((() => ({
            status: FC.value,
            value: zC.value
          }))))))
        }
        if ("transform" === IC.type) {
          if (!1 === zC.common.async) {
            const CC = this._def.schema._parseSync({
              data: zC.data,
              path: zC.path,
              parent: zC
            });
            if (!OC(CC)) return CC;
            const cC = IC.transform(CC.value, wC);
            if (cC instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: FC.value,
              value: cC
            }
          }
          return this._def.schema._parseAsync({
            data: zC.data,
            path: zC.path,
            parent: zC
          }).then((CC => OC(CC) ? Promise.resolve(IC.transform(CC.value, wC)).then((CC => ({
            status: FC.value,
            value: CC
          }))) : CC))
        }
        kC.assertNever(IC)
      }
    }
    uF.create = (CC, FC, zC) => new uF({
      schema: CC,
      typeName: jF.ZodEffects,
      effect: FC,
      ...dC(zC)
    }), uF.createWithPreprocess = (CC, FC, zC) => new uF({
      schema: FC,
      effect: {
        type: "preprocess",
        transform: CC
      },
      typeName: jF.ZodEffects,
      ...dC(zC)
    });
    class qF extends hC {
      _parse(CC) {
        return this._getType(CC) === nC.undefined ? aC(void 0) : this._def.innerType._parse(CC)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    qF.create = (CC, FC) => new qF({
      innerType: CC,
      typeName: jF.ZodOptional,
      ...dC(FC)
    });
    class dF extends hC {
      _parse(CC) {
        return this._getType(CC) === nC.null ? aC(null) : this._def.innerType._parse(CC)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    dF.create = (CC, FC) => new dF({
      innerType: CC,
      typeName: jF.ZodNullable,
      ...dC(FC)
    });
    class hF extends hC {
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC);
        let zC = FC.data;
        return FC.parsedType === nC.undefined && (zC = this._def.defaultValue()), this._def.innerType._parse({
          data: zC,
          path: FC.path,
          parent: FC
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    hF.create = (CC, FC) => new hF({
      innerType: CC,
      typeName: jF.ZodDefault,
      defaultValue: "function" === typeof FC.default ? FC.default : () => FC.default,
      ...dC(FC)
    });
    class TF extends hC {
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC), zC = {
          ...FC,
          common: {
            ...FC.common,
            issues: []
          }
        }, IC = this._def.innerType._parse({
          data: zC.data,
          path: zC.path,
          parent: {
            ...zC
          }
        });
        return bC(IC) ? IC.then((CC => ({
          status: "valid",
          value: "valid" === CC.status ? CC.value : this._def.catchValue({
            get error() {
              return new iC(zC.common.issues)
            },
            input: zC.data
          })
        }))) : {
          status: "valid",
          value: "valid" === IC.status ? IC.value : this._def.catchValue({
            get error() {
              return new iC(zC.common.issues)
            },
            input: zC.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    TF.create = (CC, FC) => new TF({
      innerType: CC,
      typeName: jF.ZodCatch,
      catchValue: "function" === typeof FC.catch ? FC.catch : () => FC.catch,
      ...dC(FC)
    });
    class BF extends hC {
      _parse(CC) {
        if (this._getType(CC) !== nC.nan) {
          const FC = this._getOrReturnCtx(CC);
          return SC(FC, {
            code: NC.invalid_type,
            expected: nC.nan,
            received: FC.parsedType
          }), WC
        }
        return {
          status: "valid",
          value: CC.data
        }
      }
    }
    BF.create = CC => new BF({
      typeName: jF.ZodNaN,
      ...dC(CC)
    });
    const XF = Symbol("zod_brand");
    class mF extends hC {
      _parse(CC) {
        const {
          ctx: FC
        } = this._processInputParams(CC), zC = FC.data;
        return this._def.type._parse({
          data: zC,
          path: FC.path,
          parent: FC
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class LF extends hC {
      _parse(CC) {
        const {
          status: FC,
          ctx: zC
        } = this._processInputParams(CC);
        if (zC.common.async) {
          return (async () => {
            const CC = await this._def.in._parseAsync({
              data: zC.data,
              path: zC.path,
              parent: zC
            });
            return "aborted" === CC.status ? WC : "bZ" === CC.status ? (FC.bZ(), VC(CC.value)) : this._def.out._parseAsync({
              data: CC.value,
              path: zC.path,
              parent: zC
            })
          })()
        } {
          const CC = this._def.in._parseSync({
            data: zC.data,
            path: zC.path,
            parent: zC
          });
          return "aborted" === CC.status ? WC : "bZ" === CC.status ? (FC.bZ(), {
            status: "bZ",
            value: CC.value
          }) : this._def.out._parseSync({
            data: CC.value,
            path: zC.path,
            parent: zC
          })
        }
      }
      static create(CC, FC) {
        return new LF({
          in: CC,
          out: FC,
          typeName: jF.ZodPipeline
        })
      }
    }
    class lF extends hC {
      _parse(CC) {
        const FC = this._def.innerType._parse(CC),
          zC = CC => (OC(CC) && (CC.value = Object.freeze(CC.value)), CC);
        return bC(FC) ? FC.then((CC => zC(CC))) : zC(FC)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function eF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        zC = arguments.length > 2 ? arguments[2] : void 0;
      return CC ? pF.create().superRefine(((IC, wC) => {
        var cC, gC;
        if (!CC(IC)) {
          const CC = "function" === typeof FC ? FC(IC) : "string" === typeof FC ? {
              message: FC
            } : FC,
            yC = null === (gC = null !== (cC = CC.fatal) && void 0 !== cC ? cC : zC) || void 0 === gC || gC,
            kC = "string" === typeof CC ? {
              message: CC
            } : CC;
          wC.addIssue({
            code: "custom",
            ...kC,
            fatal: yC
          })
        }
      })) : pF.create()
    }
    lF.create = (CC, FC) => new lF({
      innerType: CC,
      typeName: jF.ZodReadonly,
      ...dC(FC)
    });
    const sF = {
      object: JF.lazycreate
    };
    var jF;
    ! function(CC) {
      CC.ZodString = "ZodString", CC.ZodNumber = "ZodNumber", CC.ZodNaN = "ZodNaN", CC.ZodBigInt = "ZodBigInt", CC.ZodBoolean = "ZodBoolean", CC.ZodDate = "ZodDate", CC.ZodSymbol = "ZodSymbol", CC.ZodUndefined = "ZodUndefined", CC.ZodNull = "ZodNull", CC.ZodAny = "ZodAny", CC.ZodUnknown = "ZodUnknown", CC.ZodNever = "ZodNever", CC.ZodVoid = "ZodVoid", CC.ZodArray = "ZodArray", CC.ZodObject = "ZodObject", CC.ZodUnion = "ZodUnion", CC.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", CC.ZodIntersection = "ZodIntersection", CC.ZodTuple = "ZodTuple", CC.ZodRecord = "ZodRecord", CC.ZodMap = "ZodMap", CC.ZodSet = "ZodSet", CC.ZodFunction = "ZodFunction", CC.ZodLazy = "ZodLazy", CC.ZodLiteral = "ZodLiteral", CC.ZodEnum = "ZodEnum", CC.ZodEffects = "ZodEffects", CC.ZodNativeEnum = "ZodNativeEnum", CC.ZodOptional = "ZodOptional", CC.ZodNullable = "ZodNullable", CC.ZodDefault = "ZodDefault", CC.ZodCatch = "ZodCatch", CC.ZodPromise = "ZodPromise", CC.ZodBranded = "ZodBranded", CC.ZodPipeline = "ZodPipeline", CC.ZodReadonly = "ZodReadonly"
    }(jF || (jF = {}));
    const KF = zF.create,
      YF = wF.create,
      rF = BF.create,
      AF = cF.create,
      oF = gF.create,
      Cz = yF.create,
      Fz = kF.create,
      zz = GF.create,
      Iz = vF.create,
      wz = pF.create,
      cz = nF.create,
      gz = MF.create,
      yz = NF.create,
      kz = iF.create,
      Gz = JF.create,
      vz = JF.strictCreate,
      pz = fF.create,
      nz = SF.create,
      Mz = WF.create,
      Nz = VF.create,
      iz = aF.create,
      tz = HF.create,
      Jz = RF.create,
      fz = OF.create,
      Uz = bF.create,
      Sz = xF.create,
      Pz = EF.create,
      Wz = QF.create,
      Vz = DF.create,
      az = uF.create,
      Hz = qF.create,
      Rz = dF.create,
      Oz = uF.createWithPreprocess,
      bz = LF.create,
      xz = {
        string: CC => zF.create({
          ...CC,
          coerce: !0
        }),
        number: CC => wF.create({
          ...CC,
          coerce: !0
        }),
        boolean: CC => gF.create({
          ...CC,
          coerce: !0
        }),
        bigint: CC => cF.create({
          ...CC,
          coerce: !0
        }),
        date: CC => yF.create({
          ...CC,
          coerce: !0
        })
      },
      Zz = WC;
    var Ez, Qz = Object.freeze({
        __proto__: null,
        defaultErrorMap: tC,
        setErrorMap: function(CC) {
          JC = CC
        },
        getErrorMap: fC,
        makeIssue: UC,
        EMPTY_PATH: [],
        addIssueToContext: SC,
        ParseStatus: PC,
        INVALID: WC,
        DIRTY: VC,
        OK: aC,
        isAborted: HC,
        isDirty: RC,
        isValid: OC,
        isAsync: bC,
        get util() {
          return kC
        },
        get objectUtil() {
          return GC
        },
        ZodParsedType: nC,
        getParsedType: MC,
        ZodType: hC,
        datetimeRegex: CF,
        ZodString: zF,
        ZodNumber: wF,
        ZodBigInt: cF,
        ZodBoolean: gF,
        ZodDate: yF,
        ZodSymbol: kF,
        ZodUndefined: GF,
        ZodNull: vF,
        ZodAny: pF,
        ZodUnknown: nF,
        ZodNever: MF,
        ZodVoid: NF,
        ZodArray: iF,
        ZodObject: JF,
        ZodUnion: fF,
        ZodDiscriminatedUnion: SF,
        ZodIntersection: WF,
        ZodTuple: VF,
        ZodRecord: aF,
        ZodMap: HF,
        ZodSet: RF,
        ZodFunction: OF,
        ZodLazy: bF,
        ZodLiteral: xF,
        ZodEnum: EF,
        ZodNativeEnum: QF,
        ZodPromise: DF,
        ZodEffects: uF,
        ZodTransformer: uF,
        ZodOptional: qF,
        ZodNullable: dF,
        ZodDefault: hF,
        ZodCatch: TF,
        ZodNaN: BF,
        BRAND: XF,
        ZodBranded: mF,
        ZodPipeline: LF,
        ZodReadonly: lF,
        custom: eF,
        Schema: hC,
        ZodSchema: hC,
        late: sF,
        get ZodFirstPartyTypeKind() {
          return jF
        },
        coerce: xz,
        any: wz,
        array: kz,
        bigint: AF,
        boolean: oF,
        date: Cz,
        discriminatedUnion: nz,
        effect: az,
        enum: Pz,
        function: fz,
        instanceof: function(CC) {
          return eF((FC => FC instanceof CC), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${CC.name}`
          })
        },
        intersection: Mz,
        lazy: Uz,
        literal: Sz,
        map: tz,
        nan: rF,
        nativeEnum: Wz,
        never: gz,
        null: Iz,
        nullable: Rz,
        number: YF,
        object: Gz,
        oboolean: () => oF().optional(),
        onumber: () => YF().optional(),
        optional: Hz,
        ostring: () => KF().optional(),
        pipeline: bz,
        preprocess: Oz,
        promise: Vz,
        record: iz,
        set: Jz,
        strictObject: vz,
        string: KF,
        symbol: Fz,
        transformer: az,
        tuple: Nz,
        undefined: zz,
        union: pz,
        unknown: cz,
        void: yz,
        NEVER: Zz,
        ZodIssueCode: NC,
        quotelessJson: CC => JSON.stringify(CC, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: iC
      }),
      Dz = {
        exports: {}
      };
    var uz = (Ez || (Ez = 1, function(CC) {
        var FC = function(CC) {
          var zC = 1e7,
            IC = 9007199254740992,
            wC = nC(IC),
            cC = "0123456789abcdefghijklmnopqrstuvwxyz",
            gC = "function" === typeof BigInt;

          function yC(CC, FC, zC, IC) {
            return "undefined" === typeof CC ? yC[0] : "undefined" === typeof FC || 10 === +FC && !zC ? zF(CC) : KC(CC, FC, zC, IC)
          }

          function kC(CC, FC) {
            this.value = CC, this.sign = FC, this.isSmall = !1
          }

          function GC(CC) {
            this.value = CC, this.sign = CC < 0, this.isSmall = !0
          }

          function vC(CC) {
            this.value = CC
          }

          function pC(CC) {
            return -IC < CC && CC < IC
          }

          function nC(CC) {
            return CC < 1e7 ? [CC] : CC < 1e14 ? [CC % 1e7, Math.floor(CC / 1e7)] : [CC % 1e7, Math.floor(CC / 1e7) % 1e7, Math.floor(CC / 1e14)]
          }

          function MC(CC) {
            NC(CC);
            var FC = CC.length;
            if (FC < 4 && DC(CC, wC) < 0) switch (FC) {
              case 0:
                return 0;
              case 1:
                return CC[0];
              case 2:
                return CC[0] + CC[1] * zC;
              default:
                return CC[0] + (CC[1] + CC[2] * zC) * zC
            }
            return CC
          }

          function NC(CC) {
            for (var FC = CC.length; 0 === CC[--FC];);
            CC.length = FC + 1
          }

          function iC(CC) {
            for (var FC = new Array(CC), zC = -1; ++zC < CC;) FC[zC] = 0;
            return FC
          }

          function tC(CC) {
            return CC > 0 ? Math.floor(CC) : Math.ceil(CC)
          }

          function JC(CC, FC) {
            var IC, wC, cC = CC.length,
              gC = FC.length,
              yC = new Array(cC),
              kC = 0,
              GC = zC;
            for (wC = 0; wC < gC; wC++) kC = (IC = CC[wC] + FC[wC] + kC) >= GC ? 1 : 0, yC[wC] = IC - kC * GC;
            for (; wC < cC;) kC = (IC = CC[wC] + kC) === GC ? 1 : 0, yC[wC++] = IC - kC * GC;
            return kC > 0 && yC.push(kC), yC
          }

          function fC(CC, FC) {
            return CC.length >= FC.length ? JC(CC, FC) : JC(FC, CC)
          }

          function UC(CC, FC) {
            var IC, wC, cC = CC.length,
              gC = new Array(cC),
              yC = zC;
            for (wC = 0; wC < cC; wC++) IC = CC[wC] - yC + FC, FC = Math.floor(IC / yC), gC[wC] = IC - FC * yC, FC += 1;
            for (; FC > 0;) gC[wC++] = FC % yC, FC = Math.floor(FC / yC);
            return gC
          }

          function SC(CC, FC) {
            var IC, wC, cC = CC.length,
              gC = FC.length,
              yC = new Array(cC),
              kC = 0,
              GC = zC;
            for (IC = 0; IC < gC; IC++)(wC = CC[IC] - kC - FC[IC]) < 0 ? (wC += GC, kC = 1) : kC = 0, yC[IC] = wC;
            for (IC = gC; IC < cC; IC++) {
              if (!((wC = CC[IC] - kC) < 0)) {
                yC[IC++] = wC;
                break
              }
              wC += GC, yC[IC] = wC
            }
            for (; IC < cC; IC++) yC[IC] = CC[IC];
            return NC(yC), yC
          }

          function PC(CC, FC, zC) {
            var IC;
            return DC(CC, FC) >= 0 ? IC = SC(CC, FC) : (IC = SC(FC, CC), zC = !zC), "number" === typeof(IC = MC(IC)) ? (zC && (IC = -IC), new GC(IC)) : new kC(IC, zC)
          }

          function WC(CC, FC, IC) {
            var wC, cC, gC = CC.length,
              yC = new Array(gC),
              vC = -FC,
              pC = zC;
            for (wC = 0; wC < gC; wC++) cC = CC[wC] + vC, vC = Math.floor(cC / pC), cC %= pC, yC[wC] = cC < 0 ? cC + pC : cC;
            return "number" === typeof(yC = MC(yC)) ? (IC && (yC = -yC), new GC(yC)) : new kC(yC, IC)
          }

          function VC(CC, FC) {
            var IC, wC, cC, gC, yC = CC.length,
              kC = FC.length,
              GC = iC(yC + kC),
              vC = zC;
            for (cC = 0; cC < yC; ++cC) {
              gC = CC[cC];
              for (var pC = 0; pC < kC; ++pC) IC = gC * FC[pC] + GC[cC + pC], wC = Math.floor(IC / vC), GC[cC + pC] = IC - wC * vC, GC[cC + pC + 1] += wC
            }
            return NC(GC), GC
          }

          function aC(CC, FC) {
            var IC, wC, cC = CC.length,
              gC = new Array(cC),
              yC = zC,
              kC = 0;
            for (wC = 0; wC < cC; wC++) IC = CC[wC] * FC + kC, kC = Math.floor(IC / yC), gC[wC] = IC - kC * yC;
            for (; kC > 0;) gC[wC++] = kC % yC, kC = Math.floor(kC / yC);
            return gC
          }

          function HC(CC, FC) {
            for (var zC = []; FC-- > 0;) zC.push(0);
            return zC.concat(CC)
          }

          function RC(CC, FC) {
            var zC = Math.max(CC.length, FC.length);
            if (zC <= 30) return VC(CC, FC);
            zC = Math.ceil(zC / 2);
            var IC = CC.slice(zC),
              wC = CC.slice(0, zC),
              cC = FC.slice(zC),
              gC = FC.slice(0, zC),
              yC = RC(wC, gC),
              kC = RC(IC, cC),
              GC = RC(fC(wC, IC), fC(gC, cC)),
              vC = fC(fC(yC, HC(SC(SC(GC, yC), kC), zC)), HC(kC, 2 * zC));
            return NC(vC), vC
          }

          function OC(CC, FC, IC) {
            return new kC(CC < zC ? aC(FC, CC) : VC(FC, nC(CC)), IC)
          }

          function bC(CC) {
            var FC, IC, wC, cC, gC = CC.length,
              yC = iC(gC + gC),
              kC = zC;
            for (wC = 0; wC < gC; wC++) {
              IC = 0 - (cC = CC[wC]) * cC;
              for (var GC = wC; GC < gC; GC++) FC = cC * CC[GC] * 2 + yC[wC + GC] + IC, IC = Math.floor(FC / kC), yC[wC + GC] = FC - IC * kC;
              yC[wC + gC] = IC
            }
            return NC(yC), yC
          }

          function xC(CC, FC) {
            var IC, wC, cC, gC, yC, kC, GC, vC = CC.length,
              pC = FC.length,
              nC = zC,
              NC = iC(FC.length),
              tC = FC[pC - 1],
              JC = Math.ceil(nC / (2 * tC)),
              fC = aC(CC, JC),
              UC = aC(FC, JC);
            for (fC.length <= vC && fC.push(0), UC.push(0), tC = UC[pC - 1], wC = vC - pC; wC >= 0; wC--) {
              for (IC = nC - 1, fC[wC + pC] !== tC && (IC = Math.floor((fC[wC + pC] * nC + fC[wC + pC - 1]) / tC)), cC = 0, gC = 0, kC = UC.length, yC = 0; yC < kC; yC++) cC += IC * UC[yC], GC = Math.floor(cC / nC), gC += fC[wC + yC] - (cC - GC * nC), cC = GC, gC < 0 ? (fC[wC + yC] = gC + nC, gC = -1) : (fC[wC + yC] = gC, gC = 0);
              for (; 0 !== gC;) {
                for (IC -= 1, cC = 0, yC = 0; yC < kC; yC++)(cC += fC[wC + yC] - nC + UC[yC]) < 0 ? (fC[wC + yC] = cC + nC, cC = 0) : (fC[wC + yC] = cC, cC = 1);
                gC += cC
              }
              NC[wC] = IC
            }
            return fC = EC(fC, JC)[0], [MC(NC), MC(fC)]
          }

          function ZC(CC, FC) {
            for (var IC, wC, cC, gC, yC, kC = CC.length, GC = FC.length, vC = [], pC = [], nC = zC; kC;)
              if (pC.unshift(CC[--kC]), NC(pC), DC(pC, FC) < 0) vC.push(0);
              else {
                cC = pC[(wC = pC.length) - 1] * nC + pC[wC - 2], gC = FC[GC - 1] * nC + FC[GC - 2], wC > GC && (cC = (cC + 1) * nC), IC = Math.ceil(cC / gC);
                do {
                  if (DC(yC = aC(FC, IC), pC) <= 0) break;
                  IC--
                } while (IC);
                vC.push(IC), pC = SC(pC, yC)
              } return vC.reverse(), [MC(vC), MC(pC)]
          }

          function EC(CC, FC) {
            var IC, wC, cC, gC, yC = CC.length,
              kC = iC(yC),
              GC = zC;
            for (cC = 0, IC = yC - 1; IC >= 0; --IC) cC = (gC = cC * GC + CC[IC]) - (wC = tC(gC / FC)) * FC, kC[IC] = 0 | wC;
            return [kC, 0 | cC]
          }

          function QC(CC, FC) {
            var IC, wC = zF(FC);
            if (gC) return [new vC(CC.value / wC.value), new vC(CC.value % wC.value)];
            var cC, pC = CC.value,
              NC = wC.value;
            if (0 === NC) throw new Error("Cannot divide by zero");
            if (CC.isSmall) return wC.isSmall ? [new GC(tC(pC / NC)), new GC(pC % NC)] : [yC[0], CC];
            if (wC.isSmall) {
              if (1 === NC) return [CC, yC[0]];
              if (-1 == NC) return [CC.negate(), yC[0]];
              var iC = Math.abs(NC);
              if (iC < zC) {
                cC = MC((IC = EC(pC, iC))[0]);
                var JC = IC[1];
                return CC.sign && (JC = -JC), "number" === typeof cC ? (CC.sign !== wC.sign && (cC = -cC), [new GC(cC), new GC(JC)]) : [new kC(cC, CC.sign !== wC.sign), new GC(JC)]
              }
              NC = nC(iC)
            }
            var fC = DC(pC, NC);
            if (-1 === fC) return [yC[0], CC];
            if (0 === fC) return [yC[CC.sign === wC.sign ? 1 : -1], yC[0]];
            cC = (IC = pC.length + NC.length <= 200 ? xC(pC, NC) : ZC(pC, NC))[0];
            var UC = CC.sign !== wC.sign,
              SC = IC[1],
              PC = CC.sign;
            return "number" === typeof cC ? (UC && (cC = -cC), cC = new GC(cC)) : cC = new kC(cC, UC), "number" === typeof SC ? (PC && (SC = -SC), SC = new GC(SC)) : SC = new kC(SC, PC), [cC, SC]
          }

          function DC(CC, FC) {
            if (CC.length !== FC.length) return CC.length > FC.length ? 1 : -1;
            for (var zC = CC.length - 1; zC >= 0; zC--)
              if (CC[zC] !== FC[zC]) return CC[zC] > FC[zC] ? 1 : -1;
            return 0
          }

          function uC(CC) {
            var FC = CC.abs();
            return !FC.isUnit() && (!!(FC.equals(2) || FC.equals(3) || FC.equals(5)) || !(FC.isEven() || FC.isDivisibleBy(3) || FC.isDivisibleBy(5)) && (!!FC.lesser(49) || void 0))
          }

          function qC(CC, zC) {
            for (var IC, wC, cC, gC = CC.prev(), yC = gC, kC = 0; yC.isEven();) yC = yC.divide(2), kC++;
            CC: for (wC = 0; wC < zC.length; wC++)
              if (!CC.lesser(zC[wC]) && !(cC = FC(zC[wC]).modPow(yC, CC)).isUnit() && !cC.equals(gC)) {
                for (IC = kC - 1; 0 != IC; IC--) {
                  if ((cC = cC.square().mod(CC)).isUnit()) return !1;
                  if (cC.equals(gC)) continue CC
                }
                return !1
              }
            return !0
          }
          kC.prototype = Object.create(yC.prototype), GC.prototype = Object.create(yC.prototype), vC.prototype = Object.create(yC.prototype), kC.prototype.add = function(CC) {
            var FC = zF(CC);
            if (this.sign !== FC.sign) return this.subtract(FC.negate());
            var zC = this.value,
              IC = FC.value;
            return FC.isSmall ? new kC(UC(zC, Math.abs(IC)), this.sign) : new kC(fC(zC, IC), this.sign)
          }, kC.prototype.plus = kC.prototype.add, GC.prototype.add = function(CC) {
            var FC = zF(CC),
              zC = this.value;
            if (zC < 0 !== FC.sign) return this.subtract(FC.negate());
            var IC = FC.value;
            if (FC.isSmall) {
              if (pC(zC + IC)) return new GC(zC + IC);
              IC = nC(Math.abs(IC))
            }
            return new kC(UC(IC, Math.abs(zC)), zC < 0)
          }, GC.prototype.plus = GC.prototype.add, vC.prototype.add = function(CC) {
            return new vC(this.value + zF(CC).value)
          }, vC.prototype.plus = vC.prototype.add, kC.prototype.subtract = function(CC) {
            var FC = zF(CC);
            if (this.sign !== FC.sign) return this.add(FC.negate());
            var zC = this.value,
              IC = FC.value;
            return FC.isSmall ? WC(zC, Math.abs(IC), this.sign) : PC(zC, IC, this.sign)
          }, kC.prototype.minus = kC.prototype.subtract, GC.prototype.subtract = function(CC) {
            var FC = zF(CC),
              zC = this.value;
            if (zC < 0 !== FC.sign) return this.add(FC.negate());
            var IC = FC.value;
            return FC.isSmall ? new GC(zC - IC) : WC(IC, Math.abs(zC), zC >= 0)
          }, GC.prototype.minus = GC.prototype.subtract, vC.prototype.subtract = function(CC) {
            return new vC(this.value - zF(CC).value)
          }, vC.prototype.minus = vC.prototype.subtract, kC.prototype.negate = function() {
            return new kC(this.value, !this.sign)
          }, GC.prototype.negate = function() {
            var CC = this.sign,
              FC = new GC(-this.value);
            return FC.sign = !CC, FC
          }, vC.prototype.negate = function() {
            return new vC(-this.value)
          }, kC.prototype.abs = function() {
            return new kC(this.value, !1)
          }, GC.prototype.abs = function() {
            return new GC(Math.abs(this.value))
          }, vC.prototype.abs = function() {
            return new vC(this.value >= 0 ? this.value : -this.value)
          }, kC.prototype.multiply = function(CC) {
            var FC, IC, wC, cC = zF(CC),
              gC = this.value,
              GC = cC.value,
              vC = this.sign !== cC.sign;
            if (cC.isSmall) {
              if (0 === GC) return yC[0];
              if (1 === GC) return this;
              if (-1 === GC) return this.negate();
              if ((FC = Math.abs(GC)) < zC) return new kC(aC(gC, FC), vC);
              GC = nC(FC)
            }
            return IC = gC.length, wC = GC.length, new kC(-.012 * IC - .012 * wC + 15e-6 * IC * wC > 0 ? RC(gC, GC) : VC(gC, GC), vC)
          }, kC.prototype.times = kC.prototype.multiply, GC.prototype._multiplyBySmall = function(CC) {
            return pC(CC.value * this.value) ? new GC(CC.value * this.value) : OC(Math.abs(CC.value), nC(Math.abs(this.value)), this.sign !== CC.sign)
          }, kC.prototype._multiplyBySmall = function(CC) {
            return 0 === CC.value ? yC[0] : 1 === CC.value ? this : -1 === CC.value ? this.negate() : OC(Math.abs(CC.value), this.value, this.sign !== CC.sign)
          }, GC.prototype.multiply = function(CC) {
            return zF(CC)._multiplyBySmall(this)
          }, GC.prototype.times = GC.prototype.multiply, vC.prototype.multiply = function(CC) {
            return new vC(this.value * zF(CC).value)
          }, vC.prototype.times = vC.prototype.multiply, kC.prototype.square = function() {
            return new kC(bC(this.value), !1)
          }, GC.prototype.square = function() {
            var CC = this.value * this.value;
            return pC(CC) ? new GC(CC) : new kC(bC(nC(Math.abs(this.value))), !1)
          }, vC.prototype.square = function(CC) {
            return new vC(this.value * this.value)
          }, kC.prototype.divmod = function(CC) {
            var FC = QC(this, CC);
            return {
              quotient: FC[0],
              remainder: FC[1]
            }
          }, vC.prototype.divmod = GC.prototype.divmod = kC.prototype.divmod, kC.prototype.divide = function(CC) {
            return QC(this, CC)[0]
          }, vC.prototype.over = vC.prototype.divide = function(CC) {
            return new vC(this.value / zF(CC).value)
          }, GC.prototype.over = GC.prototype.divide = kC.prototype.over = kC.prototype.divide, kC.prototype.mod = function(CC) {
            return QC(this, CC)[1]
          }, vC.prototype.mod = vC.prototype.remainder = function(CC) {
            return new vC(this.value % zF(CC).value)
          }, GC.prototype.remainder = GC.prototype.mod = kC.prototype.remainder = kC.prototype.mod, kC.prototype.pow = function(CC) {
            var FC, zC, IC, wC = zF(CC),
              cC = this.value,
              gC = wC.value;
            if (0 === gC) return yC[1];
            if (0 === cC) return yC[0];
            if (1 === cC) return yC[1];
            if (-1 === cC) return wC.isEven() ? yC[1] : yC[-1];
            if (wC.sign) return yC[0];
            if (!wC.isSmall) throw new Error("The exponent " + wC.toString() + " is too large.");
            if (this.isSmall && pC(FC = Math.pow(cC, gC))) return new GC(tC(FC));
            for (zC = this, IC = yC[1]; !0 & gC && (IC = IC.times(zC), --gC), 0 !== gC;) gC /= 2, zC = zC.square();
            return IC
          }, GC.prototype.pow = kC.prototype.pow, vC.prototype.pow = function(CC) {
            var FC = zF(CC),
              zC = this.value,
              IC = FC.value,
              wC = BigInt(0),
              cC = BigInt(1),
              gC = BigInt(2);
            if (IC === wC) return yC[1];
            if (zC === wC) return yC[0];
            if (zC === cC) return yC[1];
            if (zC === BigInt(-1)) return FC.isEven() ? yC[1] : yC[-1];
            if (FC.isNegative()) return new vC(wC);
            for (var kC = this, GC = yC[1];
              (IC & cC) === cC && (GC = GC.times(kC), --IC), IC !== wC;) IC /= gC, kC = kC.square();
            return GC
          }, kC.prototype.modPow = function(CC, FC) {
            if (CC = zF(CC), (FC = zF(FC)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var zC = yC[1],
              IC = this.mod(FC);
            for (CC.isNegative() && (CC = CC.multiply(yC[-1]), IC = IC.modInv(FC)); CC.isPositive();) {
              if (IC.isZero()) return yC[0];
              CC.isOdd() && (zC = zC.multiply(IC).mod(FC)), CC = CC.divide(2), IC = IC.square().mod(FC)
            }
            return zC
          }, vC.prototype.modPow = GC.prototype.modPow = kC.prototype.modPow, kC.prototype.compareAbs = function(CC) {
            var FC = zF(CC),
              zC = this.value,
              IC = FC.value;
            return FC.isSmall ? 1 : DC(zC, IC)
          }, GC.prototype.compareAbs = function(CC) {
            var FC = zF(CC),
              zC = Math.abs(this.value),
              IC = FC.value;
            return FC.isSmall ? zC === (IC = Math.abs(IC)) ? 0 : zC > IC ? 1 : -1 : -1
          }, vC.prototype.compareAbs = function(CC) {
            var FC = this.value,
              zC = zF(CC).value;
            return (FC = FC >= 0 ? FC : -FC) === (zC = zC >= 0 ? zC : -zC) ? 0 : FC > zC ? 1 : -1
          }, kC.prototype.compare = function(CC) {
            if (CC === 1 / 0) return -1;
            if (CC === -1 / 0) return 1;
            var FC = zF(CC),
              zC = this.value,
              IC = FC.value;
            return this.sign !== FC.sign ? FC.sign ? 1 : -1 : FC.isSmall ? this.sign ? -1 : 1 : DC(zC, IC) * (this.sign ? -1 : 1)
          }, kC.prototype.compareTo = kC.prototype.compare, GC.prototype.compare = function(CC) {
            if (CC === 1 / 0) return -1;
            if (CC === -1 / 0) return 1;
            var FC = zF(CC),
              zC = this.value,
              IC = FC.value;
            return FC.isSmall ? zC == IC ? 0 : zC > IC ? 1 : -1 : zC < 0 !== FC.sign ? zC < 0 ? -1 : 1 : zC < 0 ? 1 : -1
          }, GC.prototype.compareTo = GC.prototype.compare, vC.prototype.compare = function(CC) {
            if (CC === 1 / 0) return -1;
            if (CC === -1 / 0) return 1;
            var FC = this.value,
              zC = zF(CC).value;
            return FC === zC ? 0 : FC > zC ? 1 : -1
          }, vC.prototype.compareTo = vC.prototype.compare, kC.prototype.equals = function(CC) {
            return 0 === this.compare(CC)
          }, vC.prototype.eq = vC.prototype.equals = GC.prototype.eq = GC.prototype.equals = kC.prototype.eq = kC.prototype.equals, kC.prototype.notEquals = function(CC) {
            return 0 !== this.compare(CC)
          }, vC.prototype.neq = vC.prototype.notEquals = GC.prototype.neq = GC.prototype.notEquals = kC.prototype.neq = kC.prototype.notEquals, kC.prototype.greater = function(CC) {
            return this.compare(CC) > 0
          }, vC.prototype.gt = vC.prototype.greater = GC.prototype.gt = GC.prototype.greater = kC.prototype.gt = kC.prototype.greater, kC.prototype.lesser = function(CC) {
            return this.compare(CC) < 0
          }, vC.prototype.lt = vC.prototype.lesser = GC.prototype.lt = GC.prototype.lesser = kC.prototype.lt = kC.prototype.lesser, kC.prototype.greaterOrEquals = function(CC) {
            return this.compare(CC) >= 0
          }, vC.prototype.geq = vC.prototype.greaterOrEquals = GC.prototype.geq = GC.prototype.greaterOrEquals = kC.prototype.geq = kC.prototype.greaterOrEquals, kC.prototype.lesserOrEquals = function(CC) {
            return this.compare(CC) <= 0
          }, vC.prototype.leq = vC.prototype.lesserOrEquals = GC.prototype.leq = GC.prototype.lesserOrEquals = kC.prototype.leq = kC.prototype.lesserOrEquals, kC.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, GC.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, vC.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, kC.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, GC.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, vC.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, kC.prototype.isPositive = function() {
            return !this.sign
          }, GC.prototype.isPositive = function() {
            return this.value > 0
          }, vC.prototype.isPositive = GC.prototype.isPositive, kC.prototype.isNegative = function() {
            return this.sign
          }, GC.prototype.isNegative = function() {
            return this.value < 0
          }, vC.prototype.isNegative = GC.prototype.isNegative, kC.prototype.isUnit = function() {
            return !1
          }, GC.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, vC.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, kC.prototype.isZero = function() {
            return !1
          }, GC.prototype.isZero = function() {
            return 0 === this.value
          }, vC.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, kC.prototype.isDivisibleBy = function(CC) {
            var FC = zF(CC);
            return !FC.isZero() && (!!FC.isUnit() || (0 === FC.compareAbs(2) ? this.isEven() : this.mod(FC).isZero()))
          }, vC.prototype.isDivisibleBy = GC.prototype.isDivisibleBy = kC.prototype.isDivisibleBy, kC.prototype.isPrime = function(zC) {
            var IC = uC(this);
            if (IC !== CC) return IC;
            var wC = this.abs(),
              cC = wC.bitLength();
            if (cC <= 64) return qC(wC, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var gC = Math.log(2) * cC.toJSNumber(), yC = Math.ceil(!0 === zC ? 2 * Math.pow(gC, 2) : gC), kC = [], GC = 0; GC < yC; GC++) kC.push(FC(GC + 2));
            return qC(wC, kC)
          }, vC.prototype.isPrime = GC.prototype.isPrime = kC.prototype.isPrime, kC.prototype.isProbablePrime = function(zC, IC) {
            var wC = uC(this);
            if (wC !== CC) return wC;
            for (var cC = this.abs(), gC = zC === CC ? 5 : zC, yC = [], kC = 0; kC < gC; kC++) yC.push(FC.randBetween(2, cC.minus(2), IC));
            return qC(cC, yC)
          }, vC.prototype.isProbablePrime = GC.prototype.isProbablePrime = kC.prototype.isProbablePrime, kC.prototype.modInv = function(CC) {
            for (var zC, IC, wC, cC = FC.zero, gC = FC.one, yC = zF(CC), kC = this.abs(); !kC.isZero();) zC = yC.divide(kC), IC = cC, wC = yC, cC = gC, yC = kC, gC = IC.subtract(zC.multiply(gC)), kC = wC.subtract(zC.multiply(kC));
            if (!yC.isUnit()) throw new Error(this.toString() + " and " + CC.toString() + " are not co-prime");
            return -1 === cC.compare(0) && (cC = cC.add(CC)), this.isNegative() ? cC.negate() : cC
          }, vC.prototype.modInv = GC.prototype.modInv = kC.prototype.modInv, kC.prototype.next = function() {
            var CC = this.value;
            return this.sign ? WC(CC, 1, this.sign) : new kC(UC(CC, 1), this.sign)
          }, GC.prototype.next = function() {
            var CC = this.value;
            return CC + 1 < IC ? new GC(CC + 1) : new kC(wC, !1)
          }, vC.prototype.next = function() {
            return new vC(this.value + BigInt(1))
          }, kC.prototype.prev = function() {
            var CC = this.value;
            return this.sign ? new kC(UC(CC, 1), !0) : WC(CC, 1, this.sign)
          }, GC.prototype.prev = function() {
            var CC = this.value;
            return CC - 1 > -IC ? new GC(CC - 1) : new kC(wC, !0)
          }, vC.prototype.prev = function() {
            return new vC(this.value - BigInt(1))
          };
          for (var dC = [1]; 2 * dC[dC.length - 1] <= zC;) dC.push(2 * dC[dC.length - 1]);
          var hC = dC.length,
            TC = dC[hC - 1];

          function BC(CC) {
            return Math.abs(CC) <= zC
          }

          function XC(CC, zC, IC) {
            zC = zF(zC);
            for (var wC = CC.isNegative(), cC = zC.isNegative(), gC = wC ? CC.not() : CC, yC = cC ? zC.not() : zC, kC = 0, GC = 0, vC = null, pC = null, nC = []; !gC.isZero() || !yC.isZero();) kC = (vC = QC(gC, TC))[1].toJSNumber(), wC && (kC = TC - 1 - kC), GC = (pC = QC(yC, TC))[1].toJSNumber(), cC && (GC = TC - 1 - GC), gC = vC[0], yC = pC[0], nC.push(IC(kC, GC));
            for (var MC = 0 !== IC(wC ? 1 : 0, cC ? 1 : 0) ? FC(-1) : FC(0), NC = nC.length - 1; NC >= 0; NC -= 1) MC = MC.multiply(TC).add(FC(nC[NC]));
            return MC
          }
          kC.prototype.shiftLeft = function(CC) {
            var FC = zF(CC).toJSNumber();
            if (!BC(FC)) throw new Error(String(FC) + " is too large for shifting.");
            if (FC < 0) return this.shiftRight(-FC);
            var zC = this;
            if (zC.isZero()) return zC;
            for (; FC >= hC;) zC = zC.multiply(TC), FC -= hC - 1;
            return zC.multiply(dC[FC])
          }, vC.prototype.shiftLeft = GC.prototype.shiftLeft = kC.prototype.shiftLeft, kC.prototype.shiftRight = function(CC) {
            var FC, zC = zF(CC).toJSNumber();
            if (!BC(zC)) throw new Error(String(zC) + " is too large for shifting.");
            if (zC < 0) return this.shiftLeft(-zC);
            for (var IC = this; zC >= hC;) {
              if (IC.isZero() || IC.isNegative() && IC.isUnit()) return IC;
              IC = (FC = QC(IC, TC))[1].isNegative() ? FC[0].prev() : FC[0], zC -= hC - 1
            }
            return (FC = QC(IC, dC[zC]))[1].isNegative() ? FC[0].prev() : FC[0]
          }, vC.prototype.shiftRight = GC.prototype.shiftRight = kC.prototype.shiftRight, kC.prototype.not = function() {
            return this.negate().prev()
          }, vC.prototype.not = GC.prototype.not = kC.prototype.not, kC.prototype.and = function(CC) {
            return XC(this, CC, (function(CC, FC) {
              return CC & FC
            }))
          }, vC.prototype.and = GC.prototype.and = kC.prototype.and, kC.prototype.or = function(CC) {
            return XC(this, CC, (function(CC, FC) {
              return CC | FC
            }))
          }, vC.prototype.or = GC.prototype.or = kC.prototype.or, kC.prototype.xor = function(CC) {
            return XC(this, CC, (function(CC, FC) {
              return CC ^ FC
            }))
          }, vC.prototype.xor = GC.prototype.xor = kC.prototype.xor;
          var mC = 1 << 30;

          function LC(CC) {
            var FC = CC.value,
              IC = "number" === typeof FC ? FC | mC : "bigint" === typeof FC ? FC | BigInt(mC) : FC[0] + FC[1] * zC | 1073758208;
            return IC & -IC
          }

          function lC(CC, zC) {
            if (zC.compareTo(CC) <= 0) {
              var IC = lC(CC, zC.square(zC)),
                wC = IC.p,
                cC = IC.e,
                gC = wC.multiply(zC);
              return gC.compareTo(CC) <= 0 ? {
                p: gC,
                e: 2 * cC + 1
              } : {
                p: wC,
                e: 2 * cC
              }
            }
            return {
              p: FC(1),
              e: 0
            }
          }

          function eC(CC, FC) {
            return CC = zF(CC), FC = zF(FC), CC.greater(FC) ? CC : FC
          }

          function sC(CC, FC) {
            return CC = zF(CC), FC = zF(FC), CC.lesser(FC) ? CC : FC
          }

          function jC(CC, FC) {
            if (CC = zF(CC).abs(), FC = zF(FC).abs(), CC.equals(FC)) return CC;
            if (CC.isZero()) return FC;
            if (FC.isZero()) return CC;
            for (var zC, IC, wC = yC[1]; CC.isEven() && FC.isEven();) zC = sC(LC(CC), LC(FC)), CC = CC.divide(zC), FC = FC.divide(zC), wC = wC.multiply(zC);
            for (; CC.isEven();) CC = CC.divide(LC(CC));
            do {
              for (; FC.isEven();) FC = FC.divide(LC(FC));
              CC.greater(FC) && (IC = FC, FC = CC, CC = IC), FC = FC.subtract(CC)
            } while (!FC.isZero());
            return wC.isUnit() ? CC : CC.multiply(wC)
          }
          kC.prototype.bitLength = function() {
            var CC = this;
            return CC.compareTo(FC(0)) < 0 && (CC = CC.negate().subtract(FC(1))), 0 === CC.compareTo(FC(0)) ? FC(0) : FC(lC(CC, FC(2)).e).add(FC(1))
          }, vC.prototype.bitLength = GC.prototype.bitLength = kC.prototype.bitLength;
          var KC = function(CC, FC, zC, IC) {
            zC = zC || cC, CC = String(CC), IC || (CC = CC.toLowerCase(), zC = zC.toLowerCase());
            var wC, gC = CC.length,
              yC = Math.abs(FC),
              kC = {};
            for (wC = 0; wC < zC.length; wC++) kC[zC[wC]] = wC;
            for (wC = 0; wC < gC; wC++)
              if ("-" !== (pC = CC[wC]) && pC in kC && kC[pC] >= yC) {
                if ("1" === pC && 1 === yC) continue;
                throw new Error(pC + " is not a valid digit in base " + FC + ".")
              } FC = zF(FC);
            var GC = [],
              vC = "-" === CC[0];
            for (wC = vC ? 1 : 0; wC < CC.length; wC++) {
              var pC;
              if ((pC = CC[wC]) in kC) GC.push(zF(kC[pC]));
              else {
                if ("<" !== pC) throw new Error(pC + " is not a valid character");
                var nC = wC;
                do {
                  wC++
                } while (">" !== CC[wC] && wC < CC.length);
                GC.push(zF(CC.slice(nC + 1, wC)))
              }
            }
            return YC(GC, FC, vC)
          };

          function YC(CC, FC, zC) {
            var IC, wC = yC[0],
              cC = yC[1];
            for (IC = CC.length - 1; IC >= 0; IC--) wC = wC.add(CC[IC].times(cC)), cC = cC.times(FC);
            return zC ? wC.negate() : wC
          }

          function rC(CC, FC) {
            return CC < (FC = FC || cC).length ? FC[CC] : "<" + CC + ">"
          }

          function AC(CC, zC) {
            if ((zC = FC(zC)).isZero()) {
              if (CC.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (zC.equals(-1)) {
              if (CC.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (CC.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-CC.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var IC = Array.apply(null, Array(CC.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return IC.unshift([1]), {
                value: [].concat.apply([], IC),
                isNegative: !1
              }
            }
            var wC = !1;
            if (CC.isNegative() && zC.isPositive() && (wC = !0, CC = CC.abs()), zC.isUnit()) return CC.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(CC.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: wC
            };
            for (var cC, gC = [], yC = CC; yC.isNegative() || yC.compareAbs(zC) >= 0;) {
              cC = yC.divmod(zC), yC = cC.quotient;
              var kC = cC.remainder;
              kC.isNegative() && (kC = zC.minus(kC).abs(), yC = yC.next()), gC.push(kC.toJSNumber())
            }
            return gC.push(yC.toJSNumber()), {
              value: gC.reverse(),
              isNegative: wC
            }
          }

          function oC(CC, FC, zC) {
            var IC = AC(CC, FC);
            return (IC.isNegative ? "-" : "") + IC.value.map((function(CC) {
              return rC(CC, zC)
            })).join("")
          }

          function CF(CC) {
            if (pC(+CC)) {
              var FC = +CC;
              if (FC === tC(FC)) return gC ? new vC(BigInt(FC)) : new GC(FC);
              throw new Error("Invalid integer: " + CC)
            }
            var zC = "-" === CC[0];
            zC && (CC = CC.slice(1));
            var IC = CC.split(/e/i);
            if (IC.length > 2) throw new Error("Invalid integer: " + IC.join("e"));
            if (2 === IC.length) {
              var wC = IC[1];
              if ("+" === wC[0] && (wC = wC.slice(1)), (wC = +wC) !== tC(wC) || !pC(wC)) throw new Error("Invalid integer: " + wC + " is not a valid exponent.");
              var cC = IC[0],
                yC = cC.indexOf(".");
              if (yC >= 0 && (wC -= cC.length - yC - 1, cC = cC.slice(0, yC) + cC.slice(yC + 1)), wC < 0) throw new Error("Cannot include negative exponent part for integers");
              CC = cC += new Array(wC + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(CC)) throw new Error("Invalid integer: " + CC);
            if (gC) return new vC(BigInt(zC ? "-" + CC : CC));
            for (var nC = [], MC = CC.length, iC = MC - 7; MC > 0;) nC.push(+CC.slice(iC, MC)), (iC -= 7) < 0 && (iC = 0), MC -= 7;
            return NC(nC), new kC(nC, zC)
          }

          function FF(CC) {
            if (gC) return new vC(BigInt(CC));
            if (pC(CC)) {
              if (CC !== tC(CC)) throw new Error(CC + " is not an integer.");
              return new GC(CC)
            }
            return CF(CC.toString())
          }

          function zF(CC) {
            return "number" === typeof CC ? FF(CC) : "string" === typeof CC ? CF(CC) : "bigint" === typeof CC ? new vC(CC) : CC
          }
          kC.prototype.toArray = function(CC) {
            return AC(this, CC)
          }, GC.prototype.toArray = function(CC) {
            return AC(this, CC)
          }, vC.prototype.toArray = function(CC) {
            return AC(this, CC)
          }, kC.prototype.toString = function(FC, zC) {
            if (FC === CC && (FC = 10), 10 !== FC || zC) return oC(this, FC, zC);
            for (var IC, wC = this.value, cC = wC.length, gC = String(wC[--cC]); --cC >= 0;) IC = String(wC[cC]), gC += "0000000".slice(IC.length) + IC;
            return (this.sign ? "-" : "") + gC
          }, GC.prototype.toString = function(FC, zC) {
            return FC === CC && (FC = 10), 10 != FC || zC ? oC(this, FC, zC) : String(this.value)
          }, vC.prototype.toString = GC.prototype.toString, vC.prototype.toJSON = kC.prototype.toJSON = GC.prototype.toJSON = function() {
            return this.toString()
          }, kC.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, kC.prototype.toJSNumber = kC.prototype.valueOf, GC.prototype.valueOf = function() {
            return this.value
          }, GC.prototype.toJSNumber = GC.prototype.valueOf, vC.prototype.valueOf = vC.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var IF = 0; IF < 1e3; IF++) yC[IF] = zF(IF), IF > 0 && (yC[-IF] = zF(-IF));
          return yC.one = yC[1], yC.zero = yC[0], yC.minusOne = yC[-1], yC.max = eC, yC.min = sC, yC.gcd = jC, yC.lcm = function(CC, FC) {
            return CC = zF(CC).abs(), FC = zF(FC).abs(), CC.divide(jC(CC, FC)).multiply(FC)
          }, yC.isInstance = function(CC) {
            return CC instanceof kC || CC instanceof GC || CC instanceof vC
          }, yC.randBetween = function(CC, FC, IC) {
            CC = zF(CC), FC = zF(FC);
            var wC = IC || Math.random,
              cC = sC(CC, FC),
              gC = eC(CC, FC).subtract(cC).add(1);
            if (gC.isSmall) return cC.add(Math.floor(wC() * gC));
            for (var kC = AC(gC, zC).value, GC = [], vC = !0, pC = 0; pC < kC.length; pC++) {
              var nC = vC ? kC[pC] + (pC + 1 < kC.length ? kC[pC + 1] / zC : 0) : zC,
                MC = tC(wC() * nC);
              GC.push(MC), MC < kC[pC] && (vC = !1)
            }
            return cC.add(yC.fromArray(GC, zC, !1))
          }, yC.fromArray = function(CC, FC, zC) {
            return YC(CC.map(zF), zF(FC || 10), zC)
          }, yC
        }();
        CC.hasOwnProperty("exports") && (CC.exports = FC)
      }(Dz)), Dz.exports),
      qz = cC(uz);

    function dz(CC, FC, zC) {
      let IC = 0;
      for (let wC = 0; wC < zC; wC++) {
        const zC = CC[FC + wC];
        if (void 0 === zC) break;
        IC += zC * 16 ** wC
      }
      return IC
    }

    function hz(CC) {
      const FC = [];
      for (let zC = 0; zC < CC.length; zC++) {
        let IC = Number(CC[zC]);
        for (let CC = 0; IC || CC < FC.length; CC++) IC += 10 * (FC[CC] || 0), FC[CC] = IC % 16, IC = (IC - FC[CC]) / 16
      }
      return FC
    }

    function Tz(CC) {
      const FC = hz(CC),
        zC = Array(4);
      for (let IC = 0; IC < 4; IC++) zC[3 - IC] = dz(FC, 4 * IC, 4);
      return zC
    }
    class Bz {
      static fromString(CC) {
        return new Bz(Tz(CC), CC)
      }
      static fromBit(CC) {
        const FC = Array(4),
          zC = Math.floor(CC / 16);
        for (let IC = 0; IC < 4; IC++) FC[3 - IC] = IC === zC ? 1 << CC - 16 * zC : 0;
        return new Bz(FC)
      }
      constructor(CC, FC) {
        this.parts = CC, this.str = FC
      }
      and(CC) {
        let {
          parts: FC
        } = CC;
        return new Bz(this.parts.map(((CC, zC) => CC & FC[zC])))
      }
      or(CC) {
        let {
          parts: FC
        } = CC;
        return new Bz(this.parts.map(((CC, zC) => CC | FC[zC])))
      }
      xor(CC) {
        let {
          parts: FC
        } = CC;
        return new Bz(this.parts.map(((CC, zC) => CC ^ FC[zC])))
      }
      not() {
        return new Bz(this.parts.map((CC => ~CC)))
      }
      equals(CC) {
        let {
          parts: FC
        } = CC;
        return this.parts.every(((CC, zC) => CC === FC[zC]))
      }
      toString() {
        if (null != this.str) return this.str;
        const CC = new Array(16);
        return this.parts.forEach(((FC, zC) => {
          const IC = hz(FC.toString());
          for (let wC = 0; wC < 4; wC++) CC[wC + 4 * zC] = IC[3 - wC] || 0
        })), this.str = qz.fromArray(CC, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Xz = function() {
      try {
        return BigInt, !0
      } catch (CC) {
        return !1
      }
    }();
    Xz && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const mz = {},
      Lz = Xz ? function(CC) {
        return BigInt(CC)
      } : function(CC) {
        return CC instanceof Bz ? CC : ("number" === typeof CC && (CC = CC.toString()), null != mz[CC] || (mz[CC] = Bz.fromString(CC)), mz[CC])
      },
      lz = Lz(0),
      ez = Xz ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lz)
      } : function() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lz;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz).and(CC)
      },
      sz = Xz ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lz)
      } : function() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lz;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz).or(CC)
      },
      jz = Xz ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lz)
      } : function() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lz;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz).xor(CC)
      },
      Kz = Xz ? function(CC, FC) {
        return CC === FC
      } : function(CC, FC) {
        return null == CC || null == FC ? CC == FC : CC.equals(FC)
      };
    var Yz, rz, Az, oz, CI = {
      combine: function() {
        let CC = arguments.length <= 0 ? void 0 : arguments[0];
        for (let FC = 1; FC < arguments.length; FC++) CC = sz(CC, FC < 0 || arguments.length <= FC ? void 0 : arguments[FC]);
        return CC
      },
      add: function(CC, FC) {
        return FC === lz ? CC : sz(CC, FC)
      },
      remove: function(CC, FC) {
        return FC === lz ? CC : jz(CC, ez(CC, FC))
      },
      filter: ez,
      invert: Xz ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lz).not()
      },
      has: function(CC, FC) {
        return Kz(ez(CC, FC), FC)
      },
      hasAny: function(CC, FC) {
        return !Kz(ez(CC, FC), lz)
      },
      equals: Kz,
      deserialize: Lz,
      getFlag: Xz ? function(CC) {
        return BigInt(1) << BigInt(CC)
      } : function(CC) {
        return Bz.fromBit(CC)
      }
    };
    ! function(CC) {
      CC[CC.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", CC[CC.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", CC[CC.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", CC[CC.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", CC[CC.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", CC[CC.RATELIMITED = 4002] = "RATELIMITED", CC[CC.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", CC[CC.INVALID_VERSION = 4004] = "INVALID_VERSION", CC[CC.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Yz || (Yz = {})),
    function(CC) {
      CC[CC.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", CC[CC.INVALID_COMMAND = 4002] = "INVALID_COMMAND", CC[CC.INVALID_GUILD = 4003] = "INVALID_GUILD", CC[CC.INVALID_EVENT = 4004] = "INVALID_EVENT", CC[CC.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", CC[CC.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", CC[CC.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", CC[CC.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", CC[CC.INVALID_TOKEN = 4009] = "INVALID_TOKEN", CC[CC.INVALID_USER = 4010] = "INVALID_USER"
    }(rz || (rz = {})),
    function(CC) {
      CC.LANDSCAPE = "landscape", CC.PORTRAIT = "portrait"
    }(Az || (Az = {})),
    function(CC) {
      CC.MOBILE = "mobile", CC.DESKTOP = "desktop"
    }(oz || (oz = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: CI.getFlag(0),
      KICK_MEMBERS: CI.getFlag(1),
      BAN_MEMBERS: CI.getFlag(2),
      ADMINISTRATOR: CI.getFlag(3),
      MANAGE_CHANNELS: CI.getFlag(4),
      MANAGE_GUILD: CI.getFlag(5),
      ADD_REACTIONS: CI.getFlag(6),
      VIEW_AUDIT_LOG: CI.getFlag(7),
      PRIORITY_SPEAKER: CI.getFlag(8),
      STREAM: CI.getFlag(9),
      VIEW_CHANNEL: CI.getFlag(10),
      SEND_MESSAGES: CI.getFlag(11),
      SEND_TTS_MESSAGES: CI.getFlag(12),
      MANAGE_MESSAGES: CI.getFlag(13),
      EMBED_LINKS: CI.getFlag(14),
      ATTACH_FILES: CI.getFlag(15),
      READ_MESSAGE_HISTORY: CI.getFlag(16),
      MENTION_EVERYONE: CI.getFlag(17),
      USE_EXTERNAL_EMOJIS: CI.getFlag(18),
      VIEW_GUILD_INSIGHTS: CI.getFlag(19),
      CONNECT: CI.getFlag(20),
      SPEAK: CI.getFlag(21),
      MUTE_MEMBERS: CI.getFlag(22),
      DEAFEN_MEMBERS: CI.getFlag(23),
      MOVE_MEMBERS: CI.getFlag(24),
      USE_VAD: CI.getFlag(25),
      CHANGE_NICKNAME: CI.getFlag(26),
      MANAGE_NICKNAMES: CI.getFlag(27),
      MANAGE_ROLES: CI.getFlag(28),
      MANAGE_WEBHOOKS: CI.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: CI.getFlag(30),
      USE_APPLICATION_COMMANDS: CI.getFlag(31),
      REQUEST_TO_SPEAK: CI.getFlag(32),
      MANAGE_EVENTS: CI.getFlag(33),
      MANAGE_THREADS: CI.getFlag(34),
      CREATE_PUBLIC_THREADS: CI.getFlag(35),
      CREATE_PRIVATE_THREADS: CI.getFlag(36),
      USE_EXTERNAL_STICKERS: CI.getFlag(37),
      SEND_MESSAGES_IN_THREADS: CI.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: CI.getFlag(39),
      MODERATE_MEMBERS: CI.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: CI.getFlag(41),
      USE_SOUNDBOARD: CI.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: CI.getFlag(43),
      CREATE_EVENTS: CI.getFlag(44),
      USE_EXTERNAL_SOUNDS: CI.getFlag(45),
      SEND_VOICE_MESSAGES: CI.getFlag(46),
      SEND_POLLS: CI.getFlag(49),
      USE_EXTERNAL_APPS: CI.getFlag(50)
    });

    function FI(CC) {
      return Oz((FC => {
        var zC;
        const [IC] = null !== (zC = Object.entries(CC).find((CC => {
          let [, zC] = CC;
          return zC === FC
        }))) && void 0 !== zC ? zC : [];
        return null != FC && void 0 === IC ? CC.UNHANDLED : FC
      }), KF().or(YF()))
    }

    function zI(CC) {
      const FC = eF().transform((FC => {
        const zC = CC.safeParse(FC);
        return zC.success ? zC.data : CC._def.defaultValue()
      }));
      return FC.overlayType = CC, FC
    }
    const II = Qz.object({
        image_url: Qz.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      wI = Qz.object({
        mediaUrl: Qz.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      cI = Qz.object({
        access_token: Qz.union([Qz.string(), Qz.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      gI = Qz.object({
        access_token: Qz.string(),
        user: Qz.object({
          username: Qz.string(),
          discriminator: Qz.string(),
          id: Qz.string(),
          avatar: Qz.union([Qz.string(), Qz.null()]).optional(),
          public_flags: Qz.number(),
          global_name: Qz.union([Qz.string(), Qz.null()]).optional()
        }),
        scopes: Qz.array(zI(Qz.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Qz.literal(-1)).default(-1))),
        expires: Qz.string(),
        application: Qz.object({
          description: Qz.string(),
          icon: Qz.union([Qz.string(), Qz.null()]).optional(),
          id: Qz.string(),
          rpc_origins: Qz.array(Qz.string()).optional(),
          name: Qz.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      yI = Qz.object({
        participants: Qz.array(Qz.object({
          id: Qz.string(),
          username: Qz.string(),
          global_name: Qz.union([Qz.string(), Qz.null()]).optional(),
          discriminator: Qz.string(),
          avatar: Qz.union([Qz.string(), Qz.null()]).optional(),
          flags: Qz.number(),
          bot: Qz.boolean(),
          avatar_decoration_data: Qz.union([Qz.object({
            asset: Qz.union([Qz.string(), Qz.null()]).optional(),
            skuId: Qz.string().optional(),
            expiresAt: Qz.number().optional()
          }), Qz.null()]).optional(),
          premium_type: Qz.union([Qz.number(), Qz.null()]).optional(),
          nickname: Qz.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      kI = Qz.object({
        command: Qz.string(),
        options: Qz.array(Qz.object({
          name: Qz.string(),
          value: Qz.string()
        })).optional(),
        content: Qz.string().max(2e3).optional(),
        require_launch_channel: Qz.boolean().optional(),
        preview_image: Qz.object({
          height: Qz.number(),
          url: Qz.string(),
          width: Qz.number()
        }).optional(),
        components: Qz.array(Qz.object({
          type: Qz.literal(1),
          components: Qz.array(Qz.object({
            type: Qz.literal(2),
            style: Qz.number().gte(1).lte(5),
            label: Qz.string().max(80).optional(),
            custom_id: Qz.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Qz.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      GI = Qz.object({
        success: Qz.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      vI = Qz.object({
        custom_id: Qz.string().max(64).optional(),
        message: Qz.string().max(1e3),
        link_id: Qz.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      pI = Qz.object({
        success: Qz.boolean(),
        didCopyLink: Qz.boolean(),
        didSendMessage: Qz.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      nI = Qz.object({
        relationships: Qz.array(Qz.object({
          type: Qz.number(),
          user: Qz.object({
            id: Qz.string(),
            username: Qz.string(),
            global_name: Qz.union([Qz.string(), Qz.null()]).optional(),
            discriminator: Qz.string(),
            avatar: Qz.union([Qz.string(), Qz.null()]).optional(),
            flags: Qz.number(),
            bot: Qz.boolean(),
            avatar_decoration_data: Qz.union([Qz.object({
              asset: Qz.union([Qz.string(), Qz.null()]).optional(),
              skuId: Qz.string().optional(),
              expiresAt: Qz.number().optional()
            }), Qz.null()]).optional(),
            premium_type: Qz.union([Qz.number(), Qz.null()]).optional()
          }),
          presence: Qz.object({
            status: Qz.string(),
            activity: Qz.union([Qz.object({
              session_id: Qz.string().optional(),
              type: Qz.number().optional(),
              name: Qz.string(),
              url: Qz.union([Qz.string(), Qz.null()]).optional(),
              application_id: Qz.string().optional(),
              status_display_type: Qz.number().optional(),
              state: Qz.string().optional(),
              state_url: Qz.string().optional(),
              details: Qz.string().optional(),
              details_url: Qz.string().optional(),
              emoji: Qz.union([Qz.object({
                name: Qz.string(),
                id: Qz.union([Qz.string(), Qz.null()]).optional(),
                animated: Qz.union([Qz.boolean(), Qz.null()]).optional()
              }), Qz.null()]).optional(),
              assets: Qz.object({
                large_image: Qz.string().optional(),
                large_text: Qz.string().optional(),
                large_url: Qz.string().optional(),
                small_image: Qz.string().optional(),
                small_text: Qz.string().optional(),
                small_url: Qz.string().optional()
              }).optional(),
              timestamps: Qz.object({
                start: Qz.number().optional(),
                end: Qz.number().optional()
              }).optional(),
              party: Qz.object({
                id: Qz.string().optional(),
                size: Qz.array(Qz.number()).min(2).max(2).optional(),
                privacy: Qz.number().optional()
              }).optional(),
              secrets: Qz.object({
                match: Qz.string().optional(),
                join: Qz.string().optional()
              }).optional(),
              sync_id: Qz.string().optional(),
              created_at: Qz.number().optional(),
              instance: Qz.boolean().optional(),
              flags: Qz.number().optional(),
              metadata: Qz.object({}).optional(),
              platform: Qz.string().optional(),
              supported_platforms: Qz.array(Qz.string()).optional(),
              buttons: Qz.array(Qz.string()).optional(),
              hangStatus: Qz.string().optional()
            }), Qz.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      MI = Qz.object({
        user_id: Qz.string(),
        content: Qz.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      NI = Qz.object({
        id: Qz.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      iI = Qz.union([Qz.object({
        id: Qz.string(),
        username: Qz.string(),
        global_name: Qz.union([Qz.string(), Qz.null()]).optional(),
        discriminator: Qz.string(),
        avatar: Qz.union([Qz.string(), Qz.null()]).optional(),
        flags: Qz.number(),
        bot: Qz.boolean(),
        avatar_decoration_data: Qz.union([Qz.object({
          asset: Qz.union([Qz.string(), Qz.null()]).optional(),
          skuId: Qz.string().optional(),
          expiresAt: Qz.number().optional()
        }), Qz.null()]).optional(),
        premium_type: Qz.union([Qz.number(), Qz.null()]).optional()
      }), Qz.null()]),
      tI = Qz.object({
        quest_id: Qz.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      JI = Qz.object({
        quest_id: Qz.string(),
        is_enrolled: Qz.boolean(),
        enrolled_at: Qz.union([Qz.string(), Qz.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      fI = Qz.object({
        quest_id: Qz.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      UI = Qz.object({
        success: Qz.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      SI = Qz.object({
        quest_id: Qz.string(),
        enrolled_at: Qz.union([Qz.string(), Qz.null()]).optional(),
        completed_at: Qz.union([Qz.string(), Qz.null()]).optional(),
        external_cta_url: Qz.string()
      }).describe('Response for "GET_QUEST" Command'),
      PI = Qz.object({
        ticket: Qz.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var WI;
    ! function(CC) {
      CC.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", CC.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", CC.AUTHENTICATE = "AUTHENTICATE", CC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", CC.SHARE_INTERACTION = "SHARE_INTERACTION", CC.SHARE_LINK = "SHARE_LINK", CC.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", CC.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", CC.GET_USER = "GET_USER", CC.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", CC.QUEST_START_TIMER = "QUEST_START_TIMER", CC.GET_QUEST = "GET_QUEST", CC.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(WI || (WI = {}));
    const VI = Qz.object({}).optional().nullable(),
      aI = Qz.void(),
      HI = {
        [WI.INITIATE_IMAGE_UPLOAD]: {
          request: aI,
          response: II
        },
        [WI.OPEN_SHARE_MOMENT_DIALOG]: {
          request: wI,
          response: VI
        },
        [WI.AUTHENTICATE]: {
          request: cI,
          response: gI
        },
        [WI.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: aI,
          response: yI
        },
        [WI.SHARE_INTERACTION]: {
          request: kI,
          response: GI
        },
        [WI.SHARE_LINK]: {
          request: vI,
          response: pI
        },
        [WI.GET_RELATIONSHIPS]: {
          request: aI,
          response: nI
        },
        [WI.INVITE_USER_EMBEDDED]: {
          request: MI,
          response: VI
        },
        [WI.GET_USER]: {
          request: NI,
          response: iI
        },
        [WI.GET_QUEST_ENROLLMENT_STATUS]: {
          request: tI,
          response: JI
        },
        [WI.QUEST_START_TIMER]: {
          request: fI,
          response: UI
        },
        [WI.GET_QUEST]: {
          request: aI,
          response: SI
        },
        [WI.REQUEST_PROXY_TICKET_REFRESH]: {
          request: aI,
          response: PI
        }
      },
      RI = "DISPATCH";
    var OI;
    ! function(CC) {
      CC.AUTHORIZE = "AUTHORIZE", CC.GET_GUILDS = "GET_GUILDS", CC.GET_GUILD = "GET_GUILD", CC.GET_CHANNEL = "GET_CHANNEL", CC.GET_CHANNELS = "GET_CHANNELS", CC.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", CC.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", CC.SUBSCRIBE = "SUBSCRIBE", CC.UNSUBSCRIBE = "UNSUBSCRIBE", CC.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", CC.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", CC.SET_ACTIVITY = "SET_ACTIVITY", CC.GET_SKUS = "GET_SKUS", CC.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", CC.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", CC.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", CC.START_PURCHASE = "START_PURCHASE", CC.SET_CONFIG = "SET_CONFIG", CC.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", CC.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", CC.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", CC.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", CC.CAPTURE_LOG = "CAPTURE_LOG", CC.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", CC.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", CC.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", CC.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", CC.AUTHENTICATE = "AUTHENTICATE", CC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", CC.GET_QUEST = "GET_QUEST", CC.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", CC.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", CC.GET_USER = "GET_USER", CC.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", CC.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", CC.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", CC.QUEST_START_TIMER = "QUEST_START_TIMER", CC.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", CC.SHARE_INTERACTION = "SHARE_INTERACTION", CC.SHARE_LINK = "SHARE_LINK"
    }(OI || (OI = {}));
    const bI = Gz({
        cmd: KF(),
        data: cz(),
        evt: Iz(),
        nonce: KF()
      }).passthrough(),
      xI = (FI(Object.assign(Object.assign({}, gI.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), nI.shape.relationships.element),
      ZI = Gz({
        id: KF(),
        username: KF(),
        discriminator: KF(),
        global_name: KF().optional().nullable(),
        avatar: KF().optional().nullable(),
        avatar_decoration_data: Gz({
          asset: KF(),
          sku_id: KF().optional()
        }).nullable(),
        bot: oF(),
        flags: YF().optional().nullable(),
        premium_type: YF().optional().nullable()
      }),
      EI = Gz({
        user: ZI,
        nick: KF().optional().nullable(),
        roles: kz(KF()),
        joined_at: KF(),
        deaf: oF(),
        mute: oF()
      }),
      QI = Gz({
        user_id: KF(),
        nick: KF().optional().nullable(),
        guild_id: KF(),
        avatar: KF().optional().nullable(),
        avatar_decoration_data: Gz({
          asset: KF(),
          sku_id: KF().optional().nullable()
        }).optional().nullable(),
        color_string: KF().optional().nullable()
      }),
      DI = Gz({
        id: KF(),
        name: KF().optional().nullable(),
        roles: kz(KF()).optional().nullable(),
        user: ZI.optional().nullable(),
        require_colons: oF().optional().nullable(),
        managed: oF().optional().nullable(),
        animated: oF().optional().nullable(),
        available: oF().optional().nullable()
      }),
      uI = Gz({
        mute: oF(),
        deaf: oF(),
        self_mute: oF(),
        self_deaf: oF(),
        suppress: oF()
      }),
      qI = Gz({
        mute: oF(),
        nick: KF(),
        user: ZI,
        voice_state: uI,
        volume: YF()
      }),
      dI = FI({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      hI = Gz({
        name: KF(),
        type: YF(),
        url: KF().optional().nullable(),
        created_at: YF().optional().nullable(),
        timestamps: Gz({
          start: YF(),
          end: YF()
        }).partial().optional().nullable(),
        application_id: KF().optional().nullable(),
        details: KF().optional().nullable(),
        details_url: KF().url().optional().nullable(),
        state: KF().optional().nullable(),
        state_url: KF().url().optional().nullable(),
        emoji: DI.optional().nullable(),
        party: Gz({
          id: KF().optional().nullable(),
          size: kz(YF()).optional().nullable()
        }).optional().nullable(),
        assets: Gz({
          large_image: KF().nullable(),
          large_text: KF().nullable(),
          large_url: KF().url().optional().nullable(),
          small_image: KF().nullable(),
          small_text: KF().nullable(),
          small_url: KF().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Gz({
          join: KF(),
          match: KF()
        }).partial().optional().nullable(),
        instance: oF().optional().nullable(),
        flags: YF().optional().nullable()
      }),
      TI = Gz({
        id: KF(),
        type: FI({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: KF(),
        deny: KF()
      }),
      BI = {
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
      XI = Gz({
        id: KF(),
        type: FI(BI),
        guild_id: KF().optional().nullable(),
        position: YF().optional().nullable(),
        permission_overwrites: kz(TI).optional().nullable(),
        name: KF().optional().nullable(),
        topic: KF().optional().nullable(),
        nsfw: oF().optional().nullable(),
        last_message_id: KF().optional().nullable(),
        bitrate: YF().optional().nullable(),
        user_limit: YF().optional().nullable(),
        rate_limit_per_user: YF().optional().nullable(),
        recipients: kz(ZI).optional().nullable(),
        icon: KF().optional().nullable(),
        owner_id: KF().optional().nullable(),
        application_id: KF().optional().nullable(),
        parent_id: KF().optional().nullable(),
        last_pin_timestamp: KF().optional().nullable()
      }),
      mI = Gz({
        user: ZI,
        guild_id: KF(),
        status: dI,
        activities: kz(hI),
        client_status: Gz({
          desktop: dI,
          mobile: dI,
          web: dI
        }).partial()
      }),
      LI = Gz({
        id: KF(),
        name: KF(),
        color: YF(),
        hoist: oF(),
        position: YF(),
        permissions: KF(),
        managed: oF(),
        mentionable: oF()
      }),
      lI = (Gz({
        id: KF(),
        name: KF(),
        owner_id: KF(),
        icon: KF().nullable(),
        icon_hash: KF().optional().nullable(),
        splash: KF().nullable(),
        discovery_splash: KF().nullable(),
        owner: oF().optional().nullable(),
        permissions: KF().optional().nullable(),
        region: KF(),
        afk_channel_id: KF().nullable(),
        afk_timeout: YF(),
        widget_enabled: oF().optional().nullable(),
        widget_channel_id: KF().optional().nullable(),
        verification_level: YF(),
        default_message_notifications: YF(),
        explicit_content_filter: YF(),
        roles: kz(LI),
        emojis: kz(DI),
        features: kz(KF()),
        mfa_level: YF(),
        application_id: KF().nullable(),
        system_channel_id: KF().nullable(),
        system_channel_flags: YF(),
        rules_channel_id: KF().nullable(),
        joined_at: KF().optional().nullable(),
        large: oF().optional().nullable(),
        unavailable: oF().optional().nullable(),
        member_count: YF().optional().nullable(),
        voice_states: kz(uI).optional().nullable(),
        members: kz(EI).optional().nullable(),
        channels: kz(XI).optional().nullable(),
        presences: kz(mI).optional().nullable(),
        max_presences: YF().optional().nullable(),
        max_members: YF().optional().nullable(),
        vanity_url_code: KF().nullable(),
        description: KF().nullable(),
        banner: KF().nullable(),
        premium_tier: YF(),
        premium_subscription_count: YF().optional().nullable(),
        preferred_locale: KF(),
        public_updates_channel_id: KF().nullable(),
        max_video_channel_users: YF().optional().nullable(),
        approximate_member_count: YF().optional().nullable(),
        approximate_presence_count: YF().optional().nullable()
      }), Gz({
        id: KF(),
        guild_id: KF(),
        type: YF(),
        name: KF()
      })),
      eI = Gz({
        id: KF(),
        filename: KF(),
        size: YF(),
        url: KF(),
        proxy_url: KF(),
        height: YF().optional().nullable(),
        width: YF().optional().nullable()
      }),
      sI = Gz({
        text: KF(),
        icon_url: KF().optional().nullable(),
        proxy_icon_url: KF().optional().nullable()
      }),
      jI = Gz({
        url: KF().optional().nullable(),
        proxy_url: KF().optional().nullable(),
        height: YF().optional().nullable(),
        width: YF().optional().nullable()
      }),
      KI = jI.omit({
        proxy_url: !0
      }),
      YI = Gz({
        name: KF().optional().nullable(),
        url: KF().optional().nullable()
      }),
      rI = Gz({
        name: KF().optional().nullable(),
        url: KF().optional().nullable(),
        icon_url: KF().optional().nullable(),
        proxy_icon_url: KF().optional().nullable()
      }),
      AI = Gz({
        name: KF(),
        value: KF(),
        inline: oF()
      }),
      oI = Gz({
        title: KF().optional().nullable(),
        type: KF().optional().nullable(),
        description: KF().optional().nullable(),
        url: KF().optional().nullable(),
        timestamp: KF().optional().nullable(),
        color: YF().optional().nullable(),
        footer: sI.optional().nullable(),
        image: jI.optional().nullable(),
        thumbnail: jI.optional().nullable(),
        video: KI.optional().nullable(),
        provider: YI.optional().nullable(),
        author: rI.optional().nullable(),
        fields: kz(AI).optional().nullable()
      }),
      Cw = Gz({
        count: YF(),
        me: oF(),
        emoji: DI
      }),
      Fw = Gz({
        type: YF(),
        party_id: KF().optional().nullable()
      }),
      zw = Gz({
        id: KF(),
        cover_image: KF().optional().nullable(),
        description: KF(),
        icon: KF().optional().nullable(),
        name: KF()
      }),
      Iw = Gz({
        message_id: KF().optional().nullable(),
        channel_id: KF().optional().nullable(),
        guild_id: KF().optional().nullable()
      }),
      ww = Gz({
        id: KF(),
        channel_id: KF(),
        guild_id: KF().optional().nullable(),
        author: ZI.optional().nullable(),
        member: EI.optional().nullable(),
        content: KF(),
        timestamp: KF(),
        edited_timestamp: KF().optional().nullable(),
        tts: oF(),
        mention_everyone: oF(),
        mentions: kz(ZI),
        mention_roles: kz(KF()),
        mention_channels: kz(lI),
        attachments: kz(eI),
        embeds: kz(oI),
        reactions: kz(Cw).optional().nullable(),
        nonce: pz([KF(), YF()]).optional().nullable(),
        pinned: oF(),
        webhook_id: KF().optional().nullable(),
        type: YF(),
        activity: Fw.optional().nullable(),
        application: zw.optional().nullable(),
        message_reference: Iw.optional().nullable(),
        flags: YF().optional().nullable(),
        stickers: kz(cz()).optional().nullable(),
        referenced_message: cz().optional().nullable()
      }),
      gw = Gz({
        id: KF(),
        name: KF()
      }),
      yw = Gz({
        type: FI({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: YF(),
        name: KF()
      }),
      kw = Gz({
        type: FI({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: oF(),
        threshold: YF(),
        shortcut: kz(yw),
        delay: YF()
      }),
      Gw = Gz({
        device_id: KF(),
        volume: YF(),
        available_devices: kz(gw)
      }),
      vw = (Gz({
        type: FI({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: KF(),
        vendor: Gz({
          name: KF(),
          url: KF()
        }),
        model: Gz({
          name: KF(),
          url: KF()
        }),
        related: kz(KF()),
        echo_cancellation: oF().optional().nullable(),
        noise_suppression: oF().optional().nullable(),
        automatic_gain_control: oF().optional().nullable(),
        hardware_mute: oF().optional().nullable()
      }), Gz({
        id: KF(),
        name: KF(),
        type: FI({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Gz({
          amount: YF(),
          currency: KF()
        }),
        application_id: KF(),
        flags: YF(),
        release_date: KF().nullable()
      })),
      pw = Gz({
        id: KF(),
        sku_id: KF(),
        application_id: KF(),
        user_id: KF(),
        gift_code_flags: YF(),
        type: FI({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: KF().optional().nullable(),
        branches: kz(KF()).optional().nullable(),
        starts_at: KF().optional().nullable(),
        ends_at: KF().optional().nullable(),
        parent_id: KF().optional().nullable(),
        consumed: oF().optional().nullable(),
        deleted: oF().optional().nullable(),
        gift_code_batch_id: KF().optional().nullable()
      }),
      nw = (FI({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), FI({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Mw = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Nw = (FI(Mw), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      iw = (FI(Nw), "ERROR");
    var tw;
    ! function(CC) {
      CC.READY = "READY", CC.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", CC.SPEAKING_START = "SPEAKING_START", CC.SPEAKING_STOP = "SPEAKING_STOP", CC.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", CC.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", CC.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", CC.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", CC.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", CC.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", CC.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", CC.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", CC.ACTIVITY_JOIN = "ACTIVITY_JOIN", CC.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(tw || (tw = {}));
    const Jw = bI.extend({
        evt: Wz(tw),
        nonce: KF().nullable(),
        cmd: Sz(RI),
        data: Gz({}).passthrough()
      }),
      fw = bI.extend({
        evt: Sz(iw),
        data: Gz({
          code: YF(),
          message: KF().optional()
        }).passthrough(),
        cmd: Wz(OI),
        nonce: KF().nullable()
      }),
      Uw = Jw.extend({
        evt: KF()
      }),
      Sw = pz([Jw, Uw, fw]);

    function Pw(CC) {
      const FC = CC.evt;
      if (!(FC in tw)) throw new Error(`Unrecognized event type ${CC.evt}`);
      return Ww[FC].payload.parse(CC)
    }
    const Ww = {
      [tw.READY]: {
        payload: Jw.extend({
          evt: Sz(tw.READY),
          data: Gz({
            v: YF(),
            config: Gz({
              cdn_host: KF().optional(),
              api_endpoint: KF(),
              environment: KF()
            }),
            user: Gz({
              id: KF(),
              username: KF(),
              discriminator: KF(),
              avatar: KF().optional()
            }).optional()
          })
        })
      },
      [tw.VOICE_STATE_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.VOICE_STATE_UPDATE),
          data: qI
        }),
        subscribeArgs: Gz({
          channel_id: KF()
        })
      },
      [tw.SPEAKING_START]: {
        payload: Jw.extend({
          evt: Sz(tw.SPEAKING_START),
          data: Gz({
            lobby_id: KF().optional(),
            channel_id: KF().optional(),
            user_id: KF()
          })
        }),
        subscribeArgs: Gz({
          lobby_id: KF().nullable().optional(),
          channel_id: KF().nullable().optional()
        })
      },
      [tw.SPEAKING_STOP]: {
        payload: Jw.extend({
          evt: Sz(tw.SPEAKING_STOP),
          data: Gz({
            lobby_id: KF().optional(),
            channel_id: KF().optional(),
            user_id: KF()
          })
        }),
        subscribeArgs: Gz({
          lobby_id: KF().nullable().optional(),
          channel_id: KF().nullable().optional()
        })
      },
      [tw.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Gz({
            layout_mode: FI(Nw)
          })
        })
      },
      [tw.ORIENTATION_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.ORIENTATION_UPDATE),
          data: Gz({
            screen_orientation: FI(Mw),
            orientation: Wz(Az)
          })
        })
      },
      [tw.CURRENT_USER_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.CURRENT_USER_UPDATE),
          data: ZI
        })
      },
      [tw.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.CURRENT_GUILD_MEMBER_UPDATE),
          data: QI
        }),
        subscribeArgs: Gz({
          guild_id: KF()
        })
      },
      [tw.ENTITLEMENT_CREATE]: {
        payload: Jw.extend({
          evt: Sz(tw.ENTITLEMENT_CREATE),
          data: Gz({
            entitlement: pw
          })
        })
      },
      [tw.THERMAL_STATE_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.THERMAL_STATE_UPDATE),
          data: Gz({
            thermal_state: nw
          })
        })
      },
      [tw.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Gz({
            participants: yI.shape.participants
          })
        })
      },
      [tw.RELATIONSHIP_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.RELATIONSHIP_UPDATE),
          data: xI
        })
      },
      [tw.ACTIVITY_JOIN]: {
        payload: Jw.extend({
          evt: Sz(tw.ACTIVITY_JOIN),
          data: Gz({
            applicationId: KF(),
            secret: KF()
          })
        })
      },
      [tw.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Jw.extend({
          evt: Sz(tw.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Gz({
            quest_id: KF(),
            is_enrolled: oF(),
            enrolled_at: KF().date()
          })
        })
      }
    };

    function Vw(CC, FC) {
      throw FC
    }
    const aw = Gz({}).nullable(),
      Hw = Gz({
        code: KF()
      }),
      Rw = Gz({
        guilds: kz(Gz({
          id: KF(),
          name: KF()
        }))
      }),
      Ow = Gz({
        id: KF(),
        name: KF(),
        icon_url: KF().optional(),
        members: kz(EI)
      }),
      bw = Gz({
        id: KF(),
        type: FI(BI),
        guild_id: KF().optional().nullable(),
        name: KF().optional().nullable(),
        topic: KF().optional().nullable(),
        bitrate: YF().optional().nullable(),
        user_limit: YF().optional().nullable(),
        position: YF().optional().nullable(),
        voice_states: kz(qI),
        messages: kz(ww)
      }),
      xw = Gz({
        channels: kz(XI)
      }),
      Zw = (bw.nullable(), bw.nullable()),
      Ew = bw.nullable(),
      Qw = (Gz({
        input: Gw,
        output: Gw,
        mode: kw,
        automatic_gain_control: oF(),
        echo_cancellation: oF(),
        noise_suppression: oF(),
        qos: oF(),
        silence_warning: oF(),
        deaf: oF(),
        mute: oF()
      }), Gz({
        evt: KF()
      })),
      Dw = Gz({
        shortcut: yw
      }),
      uw = hI,
      qw = Gz({
        skus: kz(vw)
      }),
      dw = Gz({
        entitlements: kz(pw)
      }),
      hw = kz(pw).nullable(),
      Tw = Gz({
        use_interactive_pip: oF()
      }),
      Bw = Gz({
        locale: KF()
      }),
      Xw = Gz({
        enabled: oF()
      }),
      mw = Gz({
        permissions: AF().or(KF())
      }),
      Lw = zI(Gz({
        opened: oF().or(Iz())
      }).default({
        opened: null
      })),
      lw = Gz({
        iosKeyboardResizesView: Hz(oF())
      }),
      ew = bI.extend({
        cmd: Wz(OI),
        evt: Iz()
      });

    function sw(CC) {
      let {
        cmd: FC,
        data: zC
      } = CC;
      switch (FC) {
        case OI.AUTHORIZE:
          return Hw.parse(zC);
        case OI.CAPTURE_SHORTCUT:
          return Dw.parse(zC);
        case OI.ENCOURAGE_HW_ACCELERATION:
          return Xw.parse(zC);
        case OI.GET_CHANNEL:
          return bw.parse(zC);
        case OI.GET_CHANNELS:
          return xw.parse(zC);
        case OI.GET_CHANNEL_PERMISSIONS:
          return mw.parse(zC);
        case OI.GET_GUILD:
          return Ow.parse(zC);
        case OI.GET_GUILDS:
          return Rw.parse(zC);
        case OI.GET_PLATFORM_BEHAVIORS:
          return lw.parse(zC);
        case OI.GET_CHANNEL:
          return bw.parse(zC);
        case OI.SELECT_TEXT_CHANNEL:
          return Ew.parse(zC);
        case OI.SELECT_VOICE_CHANNEL:
          return Zw.parse(zC);
        case OI.SET_ACTIVITY:
          return uw.parse(zC);
        case OI.GET_SKUS_EMBEDDED:
          return qw.parse(zC);
        case OI.GET_ENTITLEMENTS_EMBEDDED:
          return dw.parse(zC);
        case OI.SET_CONFIG:
          return Tw.parse(zC);
        case OI.START_PURCHASE:
          return hw.parse(zC);
        case OI.SUBSCRIBE:
        case OI.UNSUBSCRIBE:
          return Qw.parse(zC);
        case OI.USER_SETTINGS_GET_LOCALE:
          return Bw.parse(zC);
        case OI.OPEN_EXTERNAL_LINK:
          return Lw.parse(zC);
        case OI.SET_ORIENTATION_LOCK_STATE:
        case OI.SET_CERTIFIED_DEVICES:
        case OI.SEND_ANALYTICS_EVENT:
        case OI.OPEN_INVITE_DIALOG:
        case OI.CAPTURE_LOG:
        case OI.GET_SKUS:
        case OI.GET_ENTITLEMENTS:
          return aw.parse(zC);
        case OI.AUTHENTICATE:
        case OI.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case OI.GET_QUEST:
        case OI.GET_QUEST_ENROLLMENT_STATUS:
        case OI.GET_RELATIONSHIPS:
        case OI.GET_USER:
        case OI.INITIATE_IMAGE_UPLOAD:
        case OI.INVITE_USER_EMBEDDED:
        case OI.OPEN_SHARE_MOMENT_DIALOG:
        case OI.QUEST_START_TIMER:
        case OI.REQUEST_PROXY_TICKET_REFRESH:
        case OI.SHARE_INTERACTION:
        case OI.SHARE_LINK:
          const {
            response: CC
          } = HI[FC];
          return CC.parse(zC);
        default:
          Vw(0, new Error(`Unrecognized command ${FC}`))
      }
    }

    function jw(CC) {
      return Object.assign(Object.assign({}, CC), {
        data: sw(CC)
      })
    }
    Gz({
      frame_id: KF(),
      platform: Wz(oz).optional().nullable()
    }), Gz({
      v: Sz(1),
      encoding: Sz("json").optional(),
      client_id: KF(),
      frame_id: KF()
    });
    const Kw = Gz({
        code: YF(),
        message: KF().optional()
      }),
      Yw = Gz({
        evt: KF().nullable(),
        nonce: KF().nullable(),
        data: cz().nullable(),
        cmd: KF()
      }).passthrough();

    function rw(CC) {
      const FC = Yw.parse(CC);
      return null != FC.evt ? FC.evt === iw ? fw.parse(FC) : Pw(Sw.parse(FC)) : jw(ew.passthrough().parse(FC))
    }

    function Aw(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const wC = bI.extend({
        cmd: Sz(FC),
        data: zC
      });
      return async zC => {
        const cC = await CC({
          cmd: FC,
          args: zC,
          transfer: IC(zC)
        });
        return wC.parse(cC).data
      }
    }

    function ow(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const zC = HI[CC].response,
        IC = bI.extend({
          cmd: Sz(CC),
          data: zC
        });
      return zC => async wC => {
        const cC = await zC({
          cmd: CC,
          args: wC,
          transfer: FC(wC)
        });
        return IC.parse(cC).data
      }
    }
    const Cc = CC => Aw(CC, OI.AUTHORIZE, Hw),
      Fc = CC => Aw(CC, OI.CAPTURE_LOG, aw),
      zc = CC => Aw(CC, OI.ENCOURAGE_HW_ACCELERATION, Xw),
      Ic = CC => Aw(CC, OI.GET_CHANNEL, bw),
      wc = CC => Aw(CC, OI.GET_ENTITLEMENTS_EMBEDDED, dw),
      cc = CC => Aw(CC, OI.GET_SKUS_EMBEDDED, qw),
      gc = CC => Aw(CC, OI.GET_CHANNEL_PERMISSIONS, mw),
      yc = CC => Aw(CC, OI.GET_PLATFORM_BEHAVIORS, lw),
      kc = CC => Aw(CC, OI.OPEN_EXTERNAL_LINK, Lw),
      Gc = CC => Aw(CC, OI.OPEN_INVITE_DIALOG, aw);
    hI.Ii({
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
      type: hI.shape.type.optional(),
      instance: hI.shape.instance.optional()
    }).nullable();
    const vc = CC => Aw(CC, OI.SET_ACTIVITY, uw),
      pc = CC => Aw(CC, OI.SET_CONFIG, Tw);

    function nc(CC) {
      let {
        sendCommand: FC,
        cmd: zC,
        response: IC,
        fallbackTransform: wC,
        transferTransform: cC = () => {}
      } = CC;
      const gC = bI.extend({
        cmd: Sz(zC),
        data: IC
      });
      return async CC => {
        try {
          const IC = await FC({
            cmd: zC,
            args: CC,
            transfer: cC(CC)
          });
          return gC.parse(IC).data
        } catch (IC) {
          if (IC.code === rz.INVALID_PAYLOAD) {
            const IC = wC(CC),
              yC = await FC({
                cmd: zC,
                args: IC,
                transfer: cC(IC)
              });
            return gC.parse(yC).data
          }
          throw IC
        }
      }
    }
    const Mc = CC => ({
        lock_state: CC.lock_state,
        picture_in_picture_lock_state: CC.picture_in_picture_lock_state
      }),
      Nc = CC => nc({
        sendCommand: CC,
        cmd: OI.SET_ORIENTATION_LOCK_STATE,
        response: aw,
        fallbackTransform: Mc
      }),
      ic = CC => Aw(CC, OI.START_PURCHASE, hw),
      tc = CC => Aw(CC, OI.USER_SETTINGS_GET_LOCALE, Bw),
      Jc = ow(WI.AUTHENTICATE),
      fc = ow(WI.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Uc = ow(WI.GET_QUEST),
      Sc = ow(WI.GET_QUEST_ENROLLMENT_STATUS),
      Pc = ow(WI.GET_RELATIONSHIPS),
      Wc = ow(WI.GET_USER),
      Vc = ow(WI.INITIATE_IMAGE_UPLOAD),
      ac = ow(WI.INVITE_USER_EMBEDDED),
      Hc = ow(WI.OPEN_SHARE_MOMENT_DIALOG),
      Rc = ow(WI.QUEST_START_TIMER),
      Oc = ow(WI.REQUEST_PROXY_TICKET_REFRESH),
      bc = ow(WI.SHARE_INTERACTION),
      xc = ow(WI.SHARE_LINK);
    class Zc extends Error {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(FC), this.code = CC, this.message = FC, this.name = "Discord SDK Error"
      }
    }
    const Ec = ["log", "warn", "debug", "info", "error"];

    function Qc(CC, FC, zC) {
      const IC = CC[FC],
        wC = CC;
      IC && (CC[FC] = function() {
        const CC = [].slice.call(arguments),
          cC = "" + CC.join(" ");
        zC(FC, cC), IC.apply(wC, CC)
      })
    }
    var Dc = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let uc;
    const qc = new Uint8Array(16);

    function dc() {
      if (!uc) {
        if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
        uc = crypto.getRandomValues.bind(crypto)
      }
      return uc(qc)
    }
    const hc = [];
    for (let xg = 0; xg < 256; ++xg) hc.push((xg + 256).toString(16).slice(1));

    function Tc(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return (hc[CC[FC + 0]] + hc[CC[FC + 1]] + hc[CC[FC + 2]] + hc[CC[FC + 3]] + "-" + hc[CC[FC + 4]] + hc[CC[FC + 5]] + "-" + hc[CC[FC + 6]] + hc[CC[FC + 7]] + "-" + hc[CC[FC + 8]] + hc[CC[FC + 9]] + "-" + hc[CC[FC + 10]] + hc[CC[FC + 11]] + hc[CC[FC + 12]] + hc[CC[FC + 13]] + hc[CC[FC + 14]] + hc[CC[FC + 15]]).toLowerCase()
    }

    function Bc(CC, FC, zC) {
      if (Dc.randomUUID && !FC && !CC) return Dc.randomUUID();
      const IC = (CC = CC || {}).random ?? CC.rng?.() ?? dc();
      if (IC.length < 16) throw new Error("Random bytes length must be >= 16");
      return IC[6] = 15 & IC[6] | 64, IC[8] = 63 & IC[8] | 128, Tc(IC)
    }
    var Xc;
    ! function(CC) {
      CC[CC.HANDSHAKE = 0] = "HANDSHAKE", CC[CC.FRAME = 1] = "FRAME", CC[CC.CLOSE = 2] = "CLOSE", CC[CC.HELLO = 3] = "HELLO"
    }(Xc || (Xc = {}));
    const mc = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);

    function Lc() {
      var CC;
      return [null !== (CC = window.parent.opener) && void 0 !== CC ? CC : window.parent, document.referrer ? document.referrer : "*"]
    }
    class lc {
      getTransfer(CC) {
        var FC;
        switch (CC.cmd) {
          case OI.SUBSCRIBE:
          case OI.UNSUBSCRIBE:
            return;
          default:
            return null !== (FC = CC.transfer) && void 0 !== FC ? FC : void 0
        }
      }
      constructor(CC, FC) {
        var zC;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new pC, this.pendingCommands = new Map, this.sendCommand = CC => {
            var FC;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const zC = Bc();
            null === (FC = this.source) || void 0 === FC || FC.postMessage([Xc.FRAME, Object.assign(Object.assign({}, CC), {
              nonce: zC
            })], this.sourceOrigin, this.getTransfer(CC));
            return new Promise(((CC, FC) => {
              this.pendingCommands.set(zC, {
                resolve: CC,
                reject: FC
              })
            }))
          }, this.commands = (zC = this.sendCommand, {
            authorize: Cc(zC),
            captureLog: Fc(zC),
            encourageHardwareAcceleration: zc(zC),
            getChannel: Ic(zC),
            getChannelPermissions: gc(zC),
            getEntitlements: wc(zC),
            getPlatformBehaviors: yc(zC),
            getSkus: cc(zC),
            openExternalLink: kc(zC),
            openInviteDialog: Gc(zC),
            setActivity: vc(zC),
            setConfig: pc(zC),
            setOrientationLockState: Nc(zC),
            startPurchase: ic(zC),
            userSettingsGetLocale: tc(zC),
            getInstanceConnectedParticipants: fc(zC),
            authenticate: Jc(zC),
            getActivityInstanceConnectedParticipants: fc(zC),
            getQuest: Uc(zC),
            getQuestEnrollmentStatus: Sc(zC),
            getRelationships: Pc(zC),
            getUser: Wc(zC),
            initiateImageUpload: Vc(zC),
            inviteUserEmbedded: ac(zC),
            openShareMomentDialog: Hc(zC),
            questStartTimer: Rc(zC),
            requestProxyTicketRefresh: Oc(zC),
            shareInteraction: bc(zC),
            shareLink: xc(zC)
          }), this.handleMessage = CC => {
            if (!mc.has(CC.origin)) return;
            const FC = CC.data;
            if (!Array.isArray(FC)) return;
            const [zC, IC] = FC;
            switch (zC) {
              case Xc.HELLO:
                return;
              case Xc.CLOSE:
                return this.handleClose(IC);
              case Xc.HANDSHAKE:
                return this.handleHandshake();
              case Xc.FRAME:
                return this.handleFrame(IC);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = CC, this.configuration = null !== FC && void 0 !== FC ? FC : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = oz.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const IC = new URLSearchParams(this._getSearch()),
          wC = IC.get("frame_id");
        if (!wC) throw new Error("frame_id query param is not defined");
        this.frameId = wC;
        const cC = IC.get("instance_id");
        if (!cC) throw new Error("instance_id query param is not defined");
        this.instanceId = cC;
        const gC = IC.get("platform");
        if (!gC) throw new Error("platform query param is not defined");
        if (gC !== oz.DESKTOP && gC !== oz.MOBILE) throw new Error(`Invalid query param "platform" of "${gC}". Valid values are "${oz.DESKTOP}" or "${oz.MOBILE}"`);
        this.platform = gC, this.customId = IC.get("custom_id"), this.referrerId = IC.get("referrer_id"), this.guildId = IC.get("guild_id"), this.channelId = IC.get("channel_id"), this.locationId = IC.get("location_id"), this.mobileAppVersion = IC.get("mobile_app_version"), [this.source, this.sourceOrigin] = Lc(), this.addOnReadyListener(), this.handshake()
      }
      close(CC, FC) {
        var zC;
        window.removeEventListener("message", this.handleMessage);
        const IC = Bc();
        null === (zC = this.source) || void 0 === zC || zC.postMessage([Xc.CLOSE, {
          code: CC,
          message: FC,
          nonce: IC
        }], this.sourceOrigin)
      }
      async subscribe(CC, FC) {
        for (var zC = arguments.length, IC = new Array(zC > 2 ? zC - 2 : 0), wC = 2; wC < zC; wC++) IC[wC - 2] = arguments[wC];
        const [cC] = IC, gC = this.eventBus.listenerCount(CC), yC = this.eventBus.on(CC, FC);
        return Object.values(tw).includes(CC) && CC !== tw.READY && 0 === gC && await this.sendCommand({
          cmd: OI.SUBSCRIBE,
          args: cC,
          evt: CC
        }), yC
      }
      async unsubscribe(CC, FC) {
        for (var zC = arguments.length, IC = new Array(zC > 2 ? zC - 2 : 0), wC = 2; wC < zC; wC++) IC[wC - 2] = arguments[wC];
        const [cC] = IC;
        return CC !== tw.READY && 1 === this.eventBus.listenerCount(CC) && await this.sendCommand({
          cmd: OI.UNSUBSCRIBE,
          evt: CC,
          args: cC
        }), this.eventBus.off(CC, FC)
      }
      async ready() {
        this.isReady || await new Promise((CC => {
          this.eventBus.once(tw.READY, CC)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (CC) {
          return -1
        }
        return -1
      }
      handshake() {
        var CC;
        const FC = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          zC = this.parseMajorMobileVersion();
        (this.platform === oz.DESKTOP || zC >= 250) && (FC.sdk_version = this.sdkVersion), null === (CC = this.source) || void 0 === CC || CC.postMessage([Xc.HANDSHAKE, FC], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(tw.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const CC = (CC, FC) => {
          this.commands.captureLog({
            level: CC,
            message: FC
          })
        };
        Ec.forEach((FC => {
          Qc(console, FC, CC)
        }))
      }
      handleClose(CC) {
        Kw.parse(CC)
      }
      handleHandshake() {}
      handleFrame(CC) {
        var FC, zC;
        let IC;
        try {
          IC = rw(CC)
        } catch (wC) {
          return console.error("Failed to parse", CC), void console.error(wC)
        }
        if ("DISPATCH" === IC.cmd) this.eventBus.emit(IC.evt, IC.data);
        else {
          if (IC.evt === iw) {
            if (null != IC.nonce) return null === (FC = this.pendingCommands.get(IC.nonce)) || void 0 === FC || FC.reject(IC.data), void this.pendingCommands.delete(IC.nonce);
            this.eventBus.emit("error", new Zc(IC.data.code, IC.data.message))
          }
          if (null == IC.nonce) return void console.error("Missing nonce", CC);
          null === (zC = this.pendingCommands.get(IC.nonce)) || void 0 === zC || zC.resolve(IC), this.pendingCommands.delete(IC.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var ec, sc = 1e9,
      jc = !0,
      Kc = "[DecimalError] ",
      Yc = Kc + "Invalid argument: ",
      rc = Kc + "Exponent out of range: ",
      Ac = Math.floor,
      oc = Math.pow,
      Cg = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Fg = 1e7,
      zg = 9007199254740991,
      Ig = Ac(1286742750677284.5),
      wg = {};

    function cg(CC, FC) {
      var zC, IC, wC, cC, gC, yC, kC, GC, vC = CC.constructor,
        pC = vC.precision;
      if (!CC.s || !FC.s) return FC.s || (FC = new vC(CC)), jc ? ig(FC, pC) : FC;
      if (kC = CC.d, GC = FC.d, gC = CC.e, wC = FC.e, kC = kC.slice(), cC = gC - wC) {
        for (cC < 0 ? (IC = kC, cC = -cC, yC = GC.length) : (IC = GC, wC = gC, yC = kC.length), cC > (yC = (gC = Math.ceil(pC / 7)) > yC ? gC + 1 : yC + 1) && (cC = yC, IC.length = 1), IC.reverse(); cC--;) IC.push(0);
        IC.reverse()
      }
      for ((yC = kC.length) - (cC = GC.length) < 0 && (cC = yC, IC = GC, GC = kC, kC = IC), zC = 0; cC;) zC = (kC[--cC] = kC[cC] + GC[cC] + zC) / Fg | 0, kC[cC] %= Fg;
      for (zC && (kC.unshift(zC), ++wC), yC = kC.length; 0 == kC[--yC];) kC.pop();
      return FC.d = kC, FC.e = wC, jc ? ig(FC, pC) : FC
    }

    function gg(CC, FC, zC) {
      if (CC !== ~~CC || CC < FC || CC > zC) throw Error(Yc + CC)
    }

    function yg(CC) {
      var FC, zC, IC, wC = CC.length - 1,
        cC = "",
        gC = CC[0];
      if (wC > 0) {
        for (cC += gC, FC = 1; FC < wC; FC++)(zC = 7 - (IC = CC[FC] + "").length) && (cC += ng(zC)), cC += IC;
        (zC = 7 - (IC = (gC = CC[FC]) + "").length) && (cC += ng(zC))
      } else if (0 === gC) return "0";
      for (; gC % 10 === 0;) gC /= 10;
      return cC + gC
    }
    wg.absoluteValue = wg.abs = function() {
      var CC = new this.constructor(this);
      return CC.s && (CC.s = 1), CC
    }, wg.comparedTo = wg.cmp = function(CC) {
      var FC, zC, IC, wC, cC = this;
      if (CC = new cC.constructor(CC), cC.s !== CC.s) return cC.s || -CC.s;
      if (cC.e !== CC.e) return cC.e > CC.e ^ cC.s < 0 ? 1 : -1;
      for (FC = 0, zC = (IC = cC.d.length) < (wC = CC.d.length) ? IC : wC; FC < zC; ++FC)
        if (cC.d[FC] !== CC.d[FC]) return cC.d[FC] > CC.d[FC] ^ cC.s < 0 ? 1 : -1;
      return IC === wC ? 0 : IC > wC ^ cC.s < 0 ? 1 : -1
    }, wg.decimalPlaces = wg.dp = function() {
      var CC = this,
        FC = CC.d.length - 1,
        zC = 7 * (FC - CC.e);
      if (FC = CC.d[FC])
        for (; FC % 10 == 0; FC /= 10) zC--;
      return zC < 0 ? 0 : zC
    }, wg.dividedBy = wg.div = function(CC) {
      return kg(this, new this.constructor(CC))
    }, wg.dividedToIntegerBy = wg.idiv = function(CC) {
      var FC = this.constructor;
      return ig(kg(this, new FC(CC), 0, 1), FC.precision)
    }, wg.equals = wg.eq = function(CC) {
      return !this.cmp(CC)
    }, wg.exponent = function() {
      return vg(this)
    }, wg.greaterThan = wg.gt = function(CC) {
      return this.cmp(CC) > 0
    }, wg.greaterThanOrEqualTo = wg.gte = function(CC) {
      return this.cmp(CC) >= 0
    }, wg.isInteger = wg.isint = function() {
      return this.e > this.d.length - 2
    }, wg.isNegative = wg.isneg = function() {
      return this.s < 0
    }, wg.isPositive = wg.ispos = function() {
      return this.s > 0
    }, wg.isZero = function() {
      return 0 === this.s
    }, wg.lessThan = wg.lt = function(CC) {
      return this.cmp(CC) < 0
    }, wg.lessThanOrEqualTo = wg.lte = function(CC) {
      return this.cmp(CC) < 1
    }, wg.logarithm = wg.log = function(CC) {
      var FC, zC = this,
        IC = zC.constructor,
        wC = IC.precision,
        cC = wC + 5;
      if (void 0 === CC) CC = new IC(10);
      else if ((CC = new IC(CC)).s < 1 || CC.eq(ec)) throw Error(Kc + "NaN");
      if (zC.s < 1) throw Error(Kc + (zC.s ? "NaN" : "-Infinity"));
      return zC.eq(ec) ? new IC(0) : (jc = !1, FC = kg(Mg(zC, cC), Mg(CC, cC), cC), jc = !0, ig(FC, wC))
    }, wg.minus = wg.sub = function(CC) {
      var FC = this;
      return CC = new FC.constructor(CC), FC.s == CC.s ? tg(FC, CC) : cg(FC, (CC.s = -CC.s, CC))
    }, wg.modulo = wg.mod = function(CC) {
      var FC, zC = this,
        IC = zC.constructor,
        wC = IC.precision;
      if (!(CC = new IC(CC)).s) throw Error(Kc + "NaN");
      return zC.s ? (jc = !1, FC = kg(zC, CC, 0, 1).times(CC), jc = !0, zC.minus(FC)) : ig(new IC(zC), wC)
    }, wg.naturalExponential = wg.exp = function() {
      return Gg(this)
    }, wg.naturalLogarithm = wg.ln = function() {
      return Mg(this)
    }, wg.negated = wg.neg = function() {
      var CC = new this.constructor(this);
      return CC.s = -CC.s || 0, CC
    }, wg.plus = wg.add = function(CC) {
      var FC = this;
      return CC = new FC.constructor(CC), FC.s == CC.s ? cg(FC, CC) : tg(FC, (CC.s = -CC.s, CC))
    }, wg.precision = wg.sd = function(CC) {
      var FC, zC, IC, wC = this;
      if (void 0 !== CC && CC !== !!CC && 1 !== CC && 0 !== CC) throw Error(Yc + CC);
      if (FC = vg(wC) + 1, zC = 7 * (IC = wC.d.length - 1) + 1, IC = wC.d[IC]) {
        for (; IC % 10 == 0; IC /= 10) zC--;
        for (IC = wC.d[0]; IC >= 10; IC /= 10) zC++
      }
      return CC && FC > zC ? FC : zC
    }, wg.squareRoot = wg.sqrt = function() {
      var CC, FC, zC, IC, wC, cC, gC, yC = this,
        kC = yC.constructor;
      if (yC.s < 1) {
        if (!yC.s) return new kC(0);
        throw Error(Kc + "NaN")
      }
      for (CC = vg(yC), jc = !1, 0 == (wC = Math.sqrt(+yC)) || wC == 1 / 0 ? (((FC = yg(yC.d)).length + CC) % 2 == 0 && (FC += "0"), wC = Math.sqrt(FC), CC = Ac((CC + 1) / 2) - (CC < 0 || CC % 2), IC = new kC(FC = wC == 1 / 0 ? "5e" + CC : (FC = wC.toExponential()).slice(0, FC.indexOf("e") + 1) + CC)) : IC = new kC(wC.toString()), wC = gC = (zC = kC.precision) + 3;;)
        if (IC = (cC = IC).plus(kg(yC, cC, gC + 2)).times(.5), yg(cC.d).slice(0, gC) === (FC = yg(IC.d)).slice(0, gC)) {
          if (FC = FC.slice(gC - 3, gC + 1), wC == gC && "4999" == FC) {
            if (ig(cC, zC + 1, 0), cC.times(cC).eq(yC)) {
              IC = cC;
              break
            }
          } else if ("9999" != FC) break;
          gC += 4
        } return jc = !0, ig(IC, zC)
    }, wg.times = wg.mul = function(CC) {
      var FC, zC, IC, wC, cC, gC, yC, kC, GC, vC = this,
        pC = vC.constructor,
        nC = vC.d,
        MC = (CC = new pC(CC)).d;
      if (!vC.s || !CC.s) return new pC(0);
      for (CC.s *= vC.s, zC = vC.e + CC.e, (kC = nC.length) < (GC = MC.length) && (cC = nC, nC = MC, MC = cC, gC = kC, kC = GC, GC = gC), cC = [], IC = gC = kC + GC; IC--;) cC.push(0);
      for (IC = GC; --IC >= 0;) {
        for (FC = 0, wC = kC + IC; wC > IC;) yC = cC[wC] + MC[IC] * nC[wC - IC - 1] + FC, cC[wC--] = yC % Fg | 0, FC = yC / Fg | 0;
        cC[wC] = (cC[wC] + FC) % Fg | 0
      }
      for (; !cC[--gC];) cC.pop();
      return FC ? ++zC : cC.shift(), CC.d = cC, CC.e = zC, jc ? ig(CC, pC.precision) : CC
    }, wg.toDecimalPlaces = wg.todp = function(CC, FC) {
      var zC = this,
        IC = zC.constructor;
      return zC = new IC(zC), void 0 === CC ? zC : (gg(CC, 0, sc), void 0 === FC ? FC = IC.rounding : gg(FC, 0, 8), ig(zC, CC + vg(zC) + 1, FC))
    }, wg.toExponential = function(CC, FC) {
      var zC, IC = this,
        wC = IC.constructor;
      return void 0 === CC ? zC = Jg(IC, !0) : (gg(CC, 0, sc), void 0 === FC ? FC = wC.rounding : gg(FC, 0, 8), zC = Jg(IC = ig(new wC(IC), CC + 1, FC), !0, CC + 1)), zC
    }, wg.toFixed = function(CC, FC) {
      var zC, IC, wC = this,
        cC = wC.constructor;
      return void 0 === CC ? Jg(wC) : (gg(CC, 0, sc), void 0 === FC ? FC = cC.rounding : gg(FC, 0, 8), zC = Jg((IC = ig(new cC(wC), CC + vg(wC) + 1, FC)).abs(), !1, CC + vg(IC) + 1), wC.isneg() && !wC.isZero() ? "-" + zC : zC)
    }, wg.toInteger = wg.toint = function() {
      var CC = this,
        FC = CC.constructor;
      return ig(new FC(CC), vg(CC) + 1, FC.rounding)
    }, wg.toNumber = function() {
      return +this
    }, wg.toPower = wg.pow = function(CC) {
      var FC, zC, IC, wC, cC, gC, yC = this,
        kC = yC.constructor,
        GC = +(CC = new kC(CC));
      if (!CC.s) return new kC(ec);
      if (!(yC = new kC(yC)).s) {
        if (CC.s < 1) throw Error(Kc + "Infinity");
        return yC
      }
      if (yC.eq(ec)) return yC;
      if (IC = kC.precision, CC.eq(ec)) return ig(yC, IC);
      if (gC = (FC = CC.e) >= (zC = CC.d.length - 1), cC = yC.s, gC) {
        if ((zC = GC < 0 ? -GC : GC) <= zg) {
          for (wC = new kC(ec), FC = Math.ceil(IC / 7 + 4), jc = !1; zC % 2 && fg((wC = wC.times(yC)).d, FC), 0 !== (zC = Ac(zC / 2));) fg((yC = yC.times(yC)).d, FC);
          return jc = !0, CC.s < 0 ? new kC(ec).div(wC) : ig(wC, IC)
        }
      } else if (cC < 0) throw Error(Kc + "NaN");
      return cC = cC < 0 && 1 & CC.d[Math.max(FC, zC)] ? -1 : 1, yC.s = 1, jc = !1, wC = CC.times(Mg(yC, IC + 12)), jc = !0, (wC = Gg(wC)).s = cC, wC
    }, wg.toPrecision = function(CC, FC) {
      var zC, IC, wC = this,
        cC = wC.constructor;
      return void 0 === CC ? IC = Jg(wC, (zC = vg(wC)) <= cC.toExpNeg || zC >= cC.toExpPos) : (gg(CC, 1, sc), void 0 === FC ? FC = cC.rounding : gg(FC, 0, 8), IC = Jg(wC = ig(new cC(wC), CC, FC), CC <= (zC = vg(wC)) || zC <= cC.toExpNeg, CC)), IC
    }, wg.toSignificantDigits = wg.tosd = function(CC, FC) {
      var zC = this.constructor;
      return void 0 === CC ? (CC = zC.precision, FC = zC.rounding) : (gg(CC, 1, sc), void 0 === FC ? FC = zC.rounding : gg(FC, 0, 8)), ig(new zC(this), CC, FC)
    }, wg.toString = wg.valueOf = wg.val = wg.toJSON = wg[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var CC = this,
        FC = vg(CC),
        zC = CC.constructor;
      return Jg(CC, FC <= zC.toExpNeg || FC >= zC.toExpPos)
    };
    var kg = function() {
      function CC(CC, FC) {
        var zC, IC = 0,
          wC = CC.length;
        for (CC = CC.slice(); wC--;) zC = CC[wC] * FC + IC, CC[wC] = zC % Fg | 0, IC = zC / Fg | 0;
        return IC && CC.unshift(IC), CC
      }

      function FC(CC, FC, zC, IC) {
        var wC, cC;
        if (zC != IC) cC = zC > IC ? 1 : -1;
        else
          for (wC = cC = 0; wC < zC; wC++)
            if (CC[wC] != FC[wC]) {
              cC = CC[wC] > FC[wC] ? 1 : -1;
              break
            } return cC
      }

      function zC(CC, FC, zC) {
        for (var IC = 0; zC--;) CC[zC] -= IC, IC = CC[zC] < FC[zC] ? 1 : 0, CC[zC] = IC * Fg + CC[zC] - FC[zC];
        for (; !CC[0] && CC.length > 1;) CC.shift()
      }
      return function(IC, wC, cC, gC) {
        var yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC, fC, UC, SC, PC, WC, VC, aC, HC = IC.constructor,
          RC = IC.s == wC.s ? 1 : -1,
          OC = IC.d,
          bC = wC.d;
        if (!IC.s) return new HC(IC);
        if (!wC.s) throw Error(Kc + "Division by zero");
        for (kC = IC.e - wC.e, VC = bC.length, PC = OC.length, NC = (MC = new HC(RC)).d = [], GC = 0; bC[GC] == (OC[GC] || 0);) ++GC;
        if (bC[GC] > (OC[GC] || 0) && --kC, (fC = null == cC ? cC = HC.precision : gC ? cC + (vg(IC) - vg(wC)) + 1 : cC) < 0) return new HC(0);
        if (fC = fC / 7 + 2 | 0, GC = 0, 1 == VC)
          for (vC = 0, bC = bC[0], fC++;
            (GC < PC || vC) && fC--; GC++) UC = vC * Fg + (OC[GC] || 0), NC[GC] = UC / bC | 0, vC = UC % bC | 0;
        else {
          for ((vC = Fg / (bC[0] + 1) | 0) > 1 && (bC = CC(bC, vC), OC = CC(OC, vC), VC = bC.length, PC = OC.length), SC = VC, tC = (iC = OC.slice(0, VC)).length; tC < VC;) iC[tC++] = 0;
          (aC = bC.slice()).unshift(0), WC = bC[0], bC[1] >= Fg / 2 && ++WC;
          do {
            vC = 0, (yC = FC(bC, iC, VC, tC)) < 0 ? (JC = iC[0], VC != tC && (JC = JC * Fg + (iC[1] || 0)), (vC = JC / WC | 0) > 1 ? (vC >= Fg && (vC = Fg - 1), 1 == (yC = FC(pC = CC(bC, vC), iC, nC = pC.length, tC = iC.length)) && (vC--, zC(pC, VC < nC ? aC : bC, nC))) : (0 == vC && (yC = vC = 1), pC = bC.slice()), (nC = pC.length) < tC && pC.unshift(0), zC(iC, pC, tC), -1 == yC && (yC = FC(bC, iC, VC, tC = iC.length)) < 1 && (vC++, zC(iC, VC < tC ? aC : bC, tC)), tC = iC.length) : 0 === yC && (vC++, iC = [0]), NC[GC++] = vC, yC && iC[0] ? iC[tC++] = OC[SC] || 0 : (iC = [OC[SC]], tC = 1)
          } while ((SC++ < PC || void 0 !== iC[0]) && fC--)
        }
        return NC[0] || NC.shift(), MC.e = kC, ig(MC, gC ? cC + vg(MC) + 1 : cC)
      }
    }();

    function Gg(CC, FC) {
      var zC, IC, wC, cC, gC, yC = 0,
        kC = 0,
        GC = CC.constructor,
        vC = GC.precision;
      if (vg(CC) > 16) throw Error(rc + vg(CC));
      if (!CC.s) return new GC(ec);
      for (null == FC ? (jc = !1, gC = vC) : gC = FC, cC = new GC(.03125); CC.abs().gte(.1);) CC = CC.times(cC), kC += 5;
      for (gC += Math.log(oc(2, kC)) / Math.LN10 * 2 + 5 | 0, zC = IC = wC = new GC(ec), GC.precision = gC;;) {
        if (IC = ig(IC.times(CC), gC), zC = zC.times(++yC), yg((cC = wC.plus(kg(IC, zC, gC))).d).slice(0, gC) === yg(wC.d).slice(0, gC)) {
          for (; kC--;) wC = ig(wC.times(wC), gC);
          return GC.precision = vC, null == FC ? (jc = !0, ig(wC, vC)) : wC
        }
        wC = cC
      }
    }

    function vg(CC) {
      for (var FC = 7 * CC.e, zC = CC.d[0]; zC >= 10; zC /= 10) FC++;
      return FC
    }

    function pg(CC, FC, zC) {
      if (FC > CC.LN10.sd()) throw jc = !0, zC && (CC.precision = zC), Error(Kc + "LN10 precision limit exceeded");
      return ig(new CC(CC.LN10), FC)
    }

    function ng(CC) {
      for (var FC = ""; CC--;) FC += "0";
      return FC
    }

    function Mg(CC, FC) {
      var zC, IC, wC, cC, gC, yC, kC, GC, vC, pC = 1,
        nC = CC,
        MC = nC.d,
        NC = nC.constructor,
        iC = NC.precision;
      if (nC.s < 1) throw Error(Kc + (nC.s ? "NaN" : "-Infinity"));
      if (nC.eq(ec)) return new NC(0);
      if (null == FC ? (jc = !1, GC = iC) : GC = FC, nC.eq(10)) return null == FC && (jc = !0), pg(NC, GC);
      if (GC += 10, NC.precision = GC, IC = (zC = yg(MC)).charAt(0), cC = vg(nC), !(Math.abs(cC) < 15e14)) return kC = pg(NC, GC + 2, iC).times(cC + ""), nC = Mg(new NC(IC + "." + zC.slice(1)), GC - 10).plus(kC), NC.precision = iC, null == FC ? (jc = !0, ig(nC, iC)) : nC;
      for (; IC < 7 && 1 != IC || 1 == IC && zC.charAt(1) > 3;) IC = (zC = yg((nC = nC.times(CC)).d)).charAt(0), pC++;
      for (cC = vg(nC), IC > 1 ? (nC = new NC("0." + zC), cC++) : nC = new NC(IC + "." + zC.slice(1)), yC = gC = nC = kg(nC.minus(ec), nC.plus(ec), GC), vC = ig(nC.times(nC), GC), wC = 3;;) {
        if (gC = ig(gC.times(vC), GC), yg((kC = yC.plus(kg(gC, new NC(wC), GC))).d).slice(0, GC) === yg(yC.d).slice(0, GC)) return yC = yC.times(2), 0 !== cC && (yC = yC.plus(pg(NC, GC + 2, iC).times(cC + ""))), yC = kg(yC, new NC(pC), GC), NC.precision = iC, null == FC ? (jc = !0, ig(yC, iC)) : yC;
        yC = kC, wC += 2
      }
    }

    function Ng(CC, FC) {
      var zC, IC, wC;
      for ((zC = FC.indexOf(".")) > -1 && (FC = FC.replace(".", "")), (IC = FC.search(/e/i)) > 0 ? (zC < 0 && (zC = IC), zC += +FC.slice(IC + 1), FC = FC.substring(0, IC)) : zC < 0 && (zC = FC.length), IC = 0; 48 === FC.charCodeAt(IC);) ++IC;
      for (wC = FC.length; 48 === FC.charCodeAt(wC - 1);) --wC;
      if (FC = FC.slice(IC, wC)) {
        if (wC -= IC, zC = zC - IC - 1, CC.e = Ac(zC / 7), CC.d = [], IC = (zC + 1) % 7, zC < 0 && (IC += 7), IC < wC) {
          for (IC && CC.d.push(+FC.slice(0, IC)), wC -= 7; IC < wC;) CC.d.push(+FC.slice(IC, IC += 7));
          IC = 7 - (FC = FC.slice(IC)).length
        } else IC -= wC;
        for (; IC--;) FC += "0";
        if (CC.d.push(+FC), jc && (CC.e > Ig || CC.e < -Ig)) throw Error(rc + zC)
      } else CC.s = 0, CC.e = 0, CC.d = [0];
      return CC
    }

    function ig(CC, FC, zC) {
      var IC, wC, cC, gC, yC, kC, GC, vC, pC = CC.d;
      for (gC = 1, cC = pC[0]; cC >= 10; cC /= 10) gC++;
      if ((IC = FC - gC) < 0) IC += 7, wC = FC, GC = pC[vC = 0];
      else {
        if ((vC = Math.ceil((IC + 1) / 7)) >= (cC = pC.length)) return CC;
        for (GC = cC = pC[vC], gC = 1; cC >= 10; cC /= 10) gC++;
        wC = (IC %= 7) - 7 + gC
      }
      if (void 0 !== zC && (yC = GC / (cC = oc(10, gC - wC - 1)) % 10 | 0, kC = FC < 0 || void 0 !== pC[vC + 1] || GC % cC, kC = zC < 4 ? (yC || kC) && (0 == zC || zC == (CC.s < 0 ? 3 : 2)) : yC > 5 || 5 == yC && (4 == zC || kC || 6 == zC && (IC > 0 ? wC > 0 ? GC / oc(10, gC - wC) : 0 : pC[vC - 1]) % 10 & 1 || zC == (CC.s < 0 ? 8 : 7))), FC < 1 || !pC[0]) return kC ? (cC = vg(CC), pC.length = 1, FC = FC - cC - 1, pC[0] = oc(10, (7 - FC % 7) % 7), CC.e = Ac(-FC / 7) || 0) : (pC.length = 1, pC[0] = CC.e = CC.s = 0), CC;
      if (0 == IC ? (pC.length = vC, cC = 1, vC--) : (pC.length = vC + 1, cC = oc(10, 7 - IC), pC[vC] = wC > 0 ? (GC / oc(10, gC - wC) % oc(10, wC) | 0) * cC : 0), kC)
        for (;;) {
          if (0 == vC) {
            (pC[0] += cC) == Fg && (pC[0] = 1, ++CC.e);
            break
          }
          if (pC[vC] += cC, pC[vC] != Fg) break;
          pC[vC--] = 0, cC = 1
        }
      for (IC = pC.length; 0 === pC[--IC];) pC.pop();
      if (jc && (CC.e > Ig || CC.e < -Ig)) throw Error(rc + vg(CC));
      return CC
    }

    function tg(CC, FC) {
      var zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC = CC.constructor,
        MC = nC.precision;
      if (!CC.s || !FC.s) return FC.s ? FC.s = -FC.s : FC = new nC(CC), jc ? ig(FC, MC) : FC;
      if (kC = CC.d, pC = FC.d, IC = FC.e, GC = CC.e, kC = kC.slice(), gC = GC - IC) {
        for ((vC = gC < 0) ? (zC = kC, gC = -gC, yC = pC.length) : (zC = pC, IC = GC, yC = kC.length), gC > (wC = Math.max(Math.ceil(MC / 7), yC) + 2) && (gC = wC, zC.length = 1), zC.reverse(), wC = gC; wC--;) zC.push(0);
        zC.reverse()
      } else {
        for ((vC = (wC = kC.length) < (yC = pC.length)) && (yC = wC), wC = 0; wC < yC; wC++)
          if (kC[wC] != pC[wC]) {
            vC = kC[wC] < pC[wC];
            break
          } gC = 0
      }
      for (vC && (zC = kC, kC = pC, pC = zC, FC.s = -FC.s), yC = kC.length, wC = pC.length - yC; wC > 0; --wC) kC[yC++] = 0;
      for (wC = pC.length; wC > gC;) {
        if (kC[--wC] < pC[wC]) {
          for (cC = wC; cC && 0 === kC[--cC];) kC[cC] = Fg - 1;
          --kC[cC], kC[wC] += Fg
        }
        kC[wC] -= pC[wC]
      }
      for (; 0 === kC[--yC];) kC.pop();
      for (; 0 === kC[0]; kC.shift()) --IC;
      return kC[0] ? (FC.d = kC, FC.e = IC, jc ? ig(FC, MC) : FC) : new nC(0)
    }

    function Jg(CC, FC, zC) {
      var IC, wC = vg(CC),
        cC = yg(CC.d),
        gC = cC.length;
      return FC ? (zC && (IC = zC - gC) > 0 ? cC = cC.charAt(0) + "." + cC.slice(1) + ng(IC) : gC > 1 && (cC = cC.charAt(0) + "." + cC.slice(1)), cC = cC + (wC < 0 ? "e" : "e+") + wC) : wC < 0 ? (cC = "0." + ng(-wC - 1) + cC, zC && (IC = zC - gC) > 0 && (cC += ng(IC))) : wC >= gC ? (cC += ng(wC + 1 - gC), zC && (IC = zC - wC - 1) > 0 && (cC = cC + "." + ng(IC))) : ((IC = wC + 1) < gC && (cC = cC.slice(0, IC) + "." + cC.slice(IC)), zC && (IC = zC - gC) > 0 && (wC + 1 === gC && (cC += "."), cC += ng(IC))), CC.s < 0 ? "-" + cC : cC
    }

    function fg(CC, FC) {
      if (CC.length > FC) return CC.length = FC, !0
    }

    function Ug(CC) {
      if (!CC || "object" !== typeof CC) throw Error(Kc + "Object expected");
      var FC, zC, IC, wC = ["precision", 1, sc, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (FC = 0; FC < wC.length; FC += 3)
        if (void 0 !== (IC = CC[zC = wC[FC]])) {
          if (!(Ac(IC) === IC && IC >= wC[FC + 1] && IC <= wC[FC + 2])) throw Error(Yc + zC + ": " + IC);
          this[zC] = IC
        } if (void 0 !== (IC = CC[zC = "LN10"])) {
        if (IC != Math.LN10) throw Error(Yc + zC + ": " + IC);
        this[zC] = new this(IC)
      }
      return this
    }
    var Sg = function CC(FC) {
      var zC, IC, wC;

      function cC(CC) {
        var FC = this;
        if (!(FC instanceof cC)) return new cC(CC);
        if (FC.constructor = cC, CC instanceof cC) return FC.s = CC.s, FC.e = CC.e, void(FC.d = (CC = CC.d) ? CC.slice() : CC);
        if ("number" === typeof CC) {
          if (0 * CC !== 0) throw Error(Yc + CC);
          if (CC > 0) FC.s = 1;
          else {
            if (!(CC < 0)) return FC.s = 0, FC.e = 0, void(FC.d = [0]);
            CC = -CC, FC.s = -1
          }
          return CC === ~~CC && CC < 1e7 ? (FC.e = 0, void(FC.d = [CC])) : Ng(FC, CC.toString())
        }
        if ("string" !== typeof CC) throw Error(Yc + CC);
        if (45 === CC.charCodeAt(0) ? (CC = CC.slice(1), FC.s = -1) : FC.s = 1, !Cg.test(CC)) throw Error(Yc + CC);
        Ng(FC, CC)
      }
      if (cC.prototype = wg, cC.ROUND_UP = 0, cC.ROUND_DOWN = 1, cC.ROUND_CEIL = 2, cC.ROUND_FLOOR = 3, cC.ROUND_HALF_UP = 4, cC.ROUND_HALF_DOWN = 5, cC.ROUND_HALF_EVEN = 6, cC.ROUND_HALF_CEIL = 7, cC.ROUND_HALF_FLOOR = 8, cC.clone = CC, cC.config = cC.set = Ug, void 0 === FC && (FC = {}), FC)
        for (wC = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], zC = 0; zC < wC.length;) FC.hasOwnProperty(IC = wC[zC++]) || (FC[IC] = this[IC]);
      return cC.config(FC), cC
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    ec = new Sg(1);
    var Pg, Wg = Sg;
    ! function(CC) {
      CC.AED = "aed", CC.AFN = "afn", CC.ALL = "all", CC.AMD = "amd", CC.ANG = "ang", CC.AOA = "aoa", CC.ARS = "ars", CC.AUD = "aud", CC.AWG = "awg", CC.AZN = "azn", CC.BAM = "bam", CC.BBD = "bbd", CC.BDT = "bdt", CC.BGN = "bgn", CC.BHD = "bhd", CC.BIF = "bif", CC.BMD = "bmd", CC.BND = "bnd", CC.BOB = "bob", CC.BOV = "bov", CC.BRL = "brl", CC.BSD = "bsd", CC.BTN = "btn", CC.BWP = "bwp", CC.BYN = "byn", CC.BYR = "byr", CC.BZD = "bzd", CC.CAD = "cad", CC.CDF = "cdf", CC.CHE = "che", CC.CHF = "chf", CC.CHW = "chw", CC.CLF = "clf", CC.CLP = "clp", CC.CNY = "cny", CC.COP = "cop", CC.COU = "cou", CC.CRC = "crc", CC.CUC = "cuc", CC.CUP = "cup", CC.CVE = "cve", CC.CZK = "czk", CC.DJF = "djf", CC.DKK = "dkk", CC.DOP = "dop", CC.DZD = "dzd", CC.EGP = "egp", CC.ERN = "ern", CC.ETB = "etb", CC.EUR = "eur", CC.FJD = "fjd", CC.FKP = "fkp", CC.GBP = "gbp", CC.GEL = "gel", CC.GHS = "ghs", CC.GIP = "gip", CC.GMD = "gmd", CC.GNF = "gnf", CC.GTQ = "gtq", CC.GYD = "gyd", CC.HKD = "hkd", CC.HNL = "hnl", CC.HRK = "hrk", CC.HTG = "htg", CC.HUF = "huf", CC.IDR = "idr", CC.ILS = "ils", CC.INR = "inr", CC.IQD = "iqd", CC.IRR = "irr", CC.ISK = "isk", CC.JMD = "jmd", CC.JOD = "jod", CC.JPY = "jpy", CC.KES = "kes", CC.KGS = "kgs", CC.KHR = "khr", CC.KMF = "kmf", CC.KPW = "kpw", CC.KRW = "krw", CC.KWD = "kwd", CC.KYD = "kyd", CC.KZT = "kzt", CC.LAK = "lak", CC.LBP = "lbp", CC.LKR = "lkr", CC.LRD = "lrd", CC.LSL = "lsl", CC.LTL = "ltl", CC.LVL = "lvl", CC.LYD = "lyd", CC.MAD = "mad", CC.MDL = "mdl", CC.MGA = "mga", CC.MKD = "mkd", CC.MMK = "mmk", CC.MNT = "mnt", CC.MOP = "mop", CC.MRO = "mro", CC.MUR = "mur", CC.MVR = "mvr", CC.MWK = "mwk", CC.MXN = "mxn", CC.MXV = "mxv", CC.MYR = "myr", CC.MZN = "mzn", CC.NAD = "nad", CC.NGN = "ngn", CC.NIO = "nio", CC.NOK = "nok", CC.NPR = "npr", CC.NZD = "nzd", CC.OMR = "omr", CC.PAB = "pab", CC.PEN = "pen", CC.PGK = "pgk", CC.PHP = "php", CC.PKR = "pkr", CC.PLN = "pln", CC.PYG = "pyg", CC.QAR = "qar", CC.RON = "ron", CC.RSD = "rsd", CC.RUB = "rub", CC.RWF = "rwf", CC.SAR = "sar", CC.SBD = "sbd", CC.SCR = "scr", CC.SDG = "sdg", CC.SEK = "sek", CC.SGD = "sgd", CC.SHP = "shp", CC.SLL = "sll", CC.SOS = "sos", CC.SRD = "srd", CC.SSP = "ssp", CC.STD = "std", CC.SVC = "svc", CC.SYP = "syp", CC.SZL = "szl", CC.THB = "thb", CC.TJS = "tjs", CC.TMT = "tmt", CC.TND = "tnd", CC.TOP = "top", CC.TRY = "try", CC.TTD = "ttd", CC.TWD = "twd", CC.TZS = "tzs", CC.UAH = "uah", CC.UGX = "ugx", CC.USD = "usd", CC.USN = "usn", CC.USS = "uss", CC.UYI = "uyi", CC.UYU = "uyu", CC.UZS = "uzs", CC.VEF = "vef", CC.VND = "vnd", CC.VUV = "vuv", CC.WST = "wst", CC.XAF = "xaf", CC.XAG = "xag", CC.XAU = "xau", CC.XBA = "xba", CC.XBB = "xbb", CC.XBC = "xbc", CC.XBD = "xbd", CC.XCD = "xcd", CC.XDR = "xdr", CC.XFU = "xfu", CC.XOF = "xof", CC.XPD = "xpd", CC.XPF = "xpf", CC.XPT = "xpt", CC.XSU = "xsu", CC.XTS = "xts", CC.XUA = "xua", CC.YER = "yer", CC.ZAR = "zar", CC.ZMW = "zmw", CC.ZWL = "zwl"
    }(Pg || (Pg = {}));
    const Vg = {
      [Pg.AED]: 2,
      [Pg.AFN]: 2,
      [Pg.ALL]: 2,
      [Pg.AMD]: 2,
      [Pg.ANG]: 2,
      [Pg.AOA]: 2,
      [Pg.ARS]: 2,
      [Pg.AUD]: 2,
      [Pg.AWG]: 2,
      [Pg.AZN]: 2,
      [Pg.BAM]: 2,
      [Pg.BBD]: 2,
      [Pg.BDT]: 2,
      [Pg.BGN]: 2,
      [Pg.BHD]: 3,
      [Pg.BIF]: 0,
      [Pg.BMD]: 2,
      [Pg.BND]: 2,
      [Pg.BOB]: 2,
      [Pg.BOV]: 2,
      [Pg.BRL]: 2,
      [Pg.BSD]: 2,
      [Pg.BTN]: 2,
      [Pg.BWP]: 2,
      [Pg.BYR]: 0,
      [Pg.BYN]: 2,
      [Pg.BZD]: 2,
      [Pg.CAD]: 2,
      [Pg.CDF]: 2,
      [Pg.CHE]: 2,
      [Pg.CHF]: 2,
      [Pg.CHW]: 2,
      [Pg.CLF]: 0,
      [Pg.CLP]: 0,
      [Pg.CNY]: 2,
      [Pg.COP]: 2,
      [Pg.COU]: 2,
      [Pg.CRC]: 2,
      [Pg.CUC]: 2,
      [Pg.CUP]: 2,
      [Pg.CVE]: 2,
      [Pg.CZK]: 2,
      [Pg.DJF]: 0,
      [Pg.DKK]: 2,
      [Pg.DOP]: 2,
      [Pg.DZD]: 2,
      [Pg.EGP]: 2,
      [Pg.ERN]: 2,
      [Pg.ETB]: 2,
      [Pg.EUR]: 2,
      [Pg.FJD]: 2,
      [Pg.FKP]: 2,
      [Pg.GBP]: 2,
      [Pg.GEL]: 2,
      [Pg.GHS]: 2,
      [Pg.GIP]: 2,
      [Pg.GMD]: 2,
      [Pg.GNF]: 0,
      [Pg.GTQ]: 2,
      [Pg.GYD]: 2,
      [Pg.HKD]: 2,
      [Pg.HNL]: 2,
      [Pg.HRK]: 2,
      [Pg.HTG]: 2,
      [Pg.HUF]: 2,
      [Pg.IDR]: 2,
      [Pg.ILS]: 2,
      [Pg.INR]: 2,
      [Pg.IQD]: 3,
      [Pg.IRR]: 2,
      [Pg.ISK]: 0,
      [Pg.JMD]: 2,
      [Pg.JOD]: 3,
      [Pg.JPY]: 0,
      [Pg.KES]: 2,
      [Pg.KGS]: 2,
      [Pg.KHR]: 2,
      [Pg.KMF]: 0,
      [Pg.KPW]: 2,
      [Pg.KRW]: 0,
      [Pg.KWD]: 3,
      [Pg.KYD]: 2,
      [Pg.KZT]: 2,
      [Pg.LAK]: 2,
      [Pg.LBP]: 2,
      [Pg.LKR]: 2,
      [Pg.LRD]: 2,
      [Pg.LSL]: 2,
      [Pg.LTL]: 2,
      [Pg.LVL]: 2,
      [Pg.LYD]: 3,
      [Pg.MAD]: 2,
      [Pg.MDL]: 2,
      [Pg.MGA]: 2,
      [Pg.MKD]: 2,
      [Pg.MMK]: 2,
      [Pg.MNT]: 2,
      [Pg.MOP]: 2,
      [Pg.MRO]: 2,
      [Pg.MUR]: 2,
      [Pg.MVR]: 2,
      [Pg.MWK]: 2,
      [Pg.MXN]: 2,
      [Pg.MXV]: 2,
      [Pg.MYR]: 2,
      [Pg.MZN]: 2,
      [Pg.NAD]: 2,
      [Pg.NGN]: 2,
      [Pg.NIO]: 2,
      [Pg.NOK]: 2,
      [Pg.NPR]: 2,
      [Pg.NZD]: 2,
      [Pg.OMR]: 3,
      [Pg.PAB]: 2,
      [Pg.PEN]: 2,
      [Pg.PGK]: 2,
      [Pg.PHP]: 2,
      [Pg.PKR]: 2,
      [Pg.PLN]: 2,
      [Pg.PYG]: 0,
      [Pg.QAR]: 2,
      [Pg.RON]: 2,
      [Pg.RSD]: 2,
      [Pg.RUB]: 2,
      [Pg.RWF]: 0,
      [Pg.SAR]: 2,
      [Pg.SBD]: 2,
      [Pg.SCR]: 2,
      [Pg.SDG]: 2,
      [Pg.SEK]: 2,
      [Pg.SGD]: 2,
      [Pg.SHP]: 2,
      [Pg.SLL]: 2,
      [Pg.SOS]: 2,
      [Pg.SRD]: 2,
      [Pg.SSP]: 2,
      [Pg.STD]: 2,
      [Pg.SVC]: 2,
      [Pg.SYP]: 2,
      [Pg.SZL]: 2,
      [Pg.THB]: 2,
      [Pg.TJS]: 2,
      [Pg.TMT]: 2,
      [Pg.TND]: 3,
      [Pg.TOP]: 2,
      [Pg.TRY]: 2,
      [Pg.TTD]: 2,
      [Pg.TWD]: 2,
      [Pg.TZS]: 2,
      [Pg.UAH]: 2,
      [Pg.UGX]: 0,
      [Pg.USD]: 2,
      [Pg.USN]: 2,
      [Pg.USS]: 2,
      [Pg.UYI]: 0,
      [Pg.UYU]: 2,
      [Pg.UZS]: 2,
      [Pg.VEF]: 2,
      [Pg.VND]: 0,
      [Pg.VUV]: 0,
      [Pg.WST]: 2,
      [Pg.XAF]: 0,
      [Pg.XAG]: 0,
      [Pg.XAU]: 0,
      [Pg.XBA]: 0,
      [Pg.XBB]: 0,
      [Pg.XBC]: 0,
      [Pg.XBD]: 0,
      [Pg.XCD]: 2,
      [Pg.XDR]: 0,
      [Pg.XFU]: 0,
      [Pg.XOF]: 0,
      [Pg.XPD]: 0,
      [Pg.XPF]: 0,
      [Pg.XPT]: 0,
      [Pg.XSU]: 0,
      [Pg.XTS]: 0,
      [Pg.XUA]: 0,
      [Pg.YER]: 2,
      [Pg.ZAR]: 2,
      [Pg.ZMW]: 2,
      [Pg.ZWL]: 2
    };

    function ag(CC, FC) {
      const zC = Vg[FC];
      if (null == zC) return console.warn(`Unexpected currency ${FC}`), CC;
      return new Wg(CC).dividedBy(10 ** zC).toNumber()
    }
    var Hg, Rg = {
        formatPrice: function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: zC,
            currency: IC
          } = CC;
          return Intl.NumberFormat(FC, {
            style: "currency",
            currency: IC
          }).format(ag(zC, IC))
        }
      },
      Og = {
        exports: {}
      };
    Hg || (Hg = 1, function(CC, FC) {
      var zC = "__lodash_hash_undefined__",
        IC = 9007199254740991,
        cC = "[object Arguments]",
        gC = "[object Array]",
        yC = "[object Boolean]",
        kC = "[object Date]",
        GC = "[object Error]",
        vC = "[object Function]",
        pC = "[object Map]",
        nC = "[object Number]",
        MC = "[object Object]",
        NC = "[object Promise]",
        iC = "[object RegExp]",
        tC = "[object Set]",
        JC = "[object String]",
        fC = "[object Symbol]",
        UC = "[object WeakMap]",
        SC = "[object ArrayBuffer]",
        PC = "[object DataView]",
        WC = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        VC = /^\w*$/,
        aC = /^\./,
        HC = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        RC = /\\(\\)?/g,
        OC = /^\[object .+?Constructor\]$/,
        bC = /^(?:0|[1-9]\d*)$/,
        xC = {};
      xC["[object Float32Array]"] = xC["[object Float64Array]"] = xC["[object Int8Array]"] = xC["[object Int16Array]"] = xC["[object Int32Array]"] = xC["[object Uint8Array]"] = xC["[object Uint8ClampedArray]"] = xC["[object Uint16Array]"] = xC["[object Uint32Array]"] = !0, xC[cC] = xC[gC] = xC[SC] = xC[yC] = xC[PC] = xC[kC] = xC[GC] = xC[vC] = xC[pC] = xC[nC] = xC[MC] = xC[iC] = xC[tC] = xC[JC] = xC[UC] = !1;
      var ZC = "object" == typeof wC && wC && wC.Object === Object && wC,
        EC = "object" == typeof self && self && self.Object === Object && self,
        QC = ZC || EC || Function("return this")(),
        DC = FC && !FC.nodeType && FC,
        uC = DC && CC && !CC.nodeType && CC,
        qC = uC && uC.exports === DC && ZC.process,
        dC = function() {
          try {
            return qC && qC.binding("util")
          } catch (CC) {}
        }(),
        hC = dC && dC.isTypedArray;

      function TC(CC, FC) {
        for (var zC = -1, IC = CC ? CC.length : 0; ++zC < IC && !1 !== FC(CC[zC], zC, CC););
        return CC
      }

      function BC(CC, FC) {
        for (var zC = -1, IC = CC ? CC.length : 0; ++zC < IC;)
          if (FC(CC[zC], zC, CC)) return !0;
        return !1
      }

      function XC(CC, FC) {
        for (var zC = -1, IC = Array(CC); ++zC < CC;) IC[zC] = FC(zC);
        return IC
      }

      function mC(CC, FC) {
        return null == CC ? void 0 : CC[FC]
      }

      function LC(CC) {
        var FC = !1;
        if (null != CC && "function" != typeof CC.toString) try {
          FC = !!(CC + "")
        } catch (zC) {}
        return FC
      }

      function lC(CC) {
        var FC = -1,
          zC = Array(CC.size);
        return CC.forEach((function(CC, IC) {
          zC[++FC] = [IC, CC]
        })), zC
      }

      function eC(CC, FC) {
        return function(zC) {
          return CC(FC(zC))
        }
      }

      function sC(CC) {
        var FC = -1,
          zC = Array(CC.size);
        return CC.forEach((function(CC) {
          zC[++FC] = CC
        })), zC
      }
      var jC = Array.prototype,
        KC = Function.prototype,
        YC = Object.prototype,
        rC = QC["__core-js_shared__"],
        AC = function() {
          var CC = /[^.]+$/.exec(rC && rC.keys && rC.keys.IE_PROTO || "");
          return CC ? "Symbol(src)_1." + CC : ""
        }(),
        oC = KC.toString,
        CF = YC.hasOwnProperty,
        FF = YC.toString,
        zF = RegExp("^" + oC.call(CF).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        IF = QC.Symbol,
        wF = QC.Uint8Array,
        cF = eC(Object.getPrototypeOf, Object),
        gF = Object.create,
        yF = YC.propertyIsEnumerable,
        kF = jC.splice,
        GF = eC(Object.keys, Object),
        vF = oF(QC, "DataView"),
        pF = oF(QC, "Map"),
        nF = oF(QC, "Promise"),
        MF = oF(QC, "Set"),
        NF = oF(QC, "WeakMap"),
        iF = oF(Object, "create"),
        tF = vz(vF),
        JF = vz(pF),
        fF = vz(nF),
        UF = vz(MF),
        SF = vz(NF),
        PF = IF ? IF.prototype : void 0,
        WF = PF ? PF.valueOf : void 0,
        VF = PF ? PF.toString : void 0;

      function aF(CC) {
        var FC = -1,
          zC = CC ? CC.length : 0;
        for (this.clear(); ++FC < zC;) {
          var IC = CC[FC];
          this.set(IC[0], IC[1])
        }
      }

      function HF(CC) {
        var FC = -1,
          zC = CC ? CC.length : 0;
        for (this.clear(); ++FC < zC;) {
          var IC = CC[FC];
          this.set(IC[0], IC[1])
        }
      }

      function RF(CC) {
        var FC = -1,
          zC = CC ? CC.length : 0;
        for (this.clear(); ++FC < zC;) {
          var IC = CC[FC];
          this.set(IC[0], IC[1])
        }
      }

      function OF(CC) {
        var FC = -1,
          zC = CC ? CC.length : 0;
        for (this.__data__ = new RF; ++FC < zC;) this.add(CC[FC])
      }

      function bF(CC) {
        this.__data__ = new HF(CC)
      }

      function xF(CC, FC) {
        var zC = Nz(CC) || Mz(CC) ? XC(CC.length, String) : [],
          IC = zC.length,
          wC = !!IC;
        for (var cC in CC) !CF.call(CC, cC) || wC && ("length" == cC || zz(cC, IC)) || zC.push(cC);
        return zC
      }

      function ZF(CC, FC) {
        for (var zC = CC.length; zC--;)
          if (nz(CC[zC][0], FC)) return zC;
        return -1
      }
      aF.prototype.clear = function() {
        this.__data__ = iF ? iF(null) : {}
      }, aF.prototype.delete = function(CC) {
        return this.has(CC) && delete this.__data__[CC]
      }, aF.prototype.get = function(CC) {
        var FC = this.__data__;
        if (iF) {
          var IC = FC[CC];
          return IC === zC ? void 0 : IC
        }
        return CF.call(FC, CC) ? FC[CC] : void 0
      }, aF.prototype.has = function(CC) {
        var FC = this.__data__;
        return iF ? void 0 !== FC[CC] : CF.call(FC, CC)
      }, aF.prototype.set = function(CC, FC) {
        return this.__data__[CC] = iF && void 0 === FC ? zC : FC, this
      }, HF.prototype.clear = function() {
        this.__data__ = []
      }, HF.prototype.delete = function(CC) {
        var FC = this.__data__,
          zC = ZF(FC, CC);
        return !(zC < 0) && (zC == FC.length - 1 ? FC.pop() : kF.call(FC, zC, 1), !0)
      }, HF.prototype.get = function(CC) {
        var FC = this.__data__,
          zC = ZF(FC, CC);
        return zC < 0 ? void 0 : FC[zC][1]
      }, HF.prototype.has = function(CC) {
        return ZF(this.__data__, CC) > -1
      }, HF.prototype.set = function(CC, FC) {
        var zC = this.__data__,
          IC = ZF(zC, CC);
        return IC < 0 ? zC.push([CC, FC]) : zC[IC][1] = FC, this
      }, RF.prototype.clear = function() {
        this.__data__ = {
          hash: new aF,
          map: new(pF || HF),
          string: new aF
        }
      }, RF.prototype.delete = function(CC) {
        return rF(this, CC).delete(CC)
      }, RF.prototype.get = function(CC) {
        return rF(this, CC).get(CC)
      }, RF.prototype.has = function(CC) {
        return rF(this, CC).has(CC)
      }, RF.prototype.set = function(CC, FC) {
        return rF(this, CC).set(CC, FC), this
      }, OF.prototype.add = OF.prototype.push = function(CC) {
        return this.__data__.set(CC, zC), this
      }, OF.prototype.has = function(CC) {
        return this.__data__.has(CC)
      }, bF.prototype.clear = function() {
        this.__data__ = new HF
      }, bF.prototype.delete = function(CC) {
        return this.__data__.delete(CC)
      }, bF.prototype.get = function(CC) {
        return this.__data__.get(CC)
      }, bF.prototype.has = function(CC) {
        return this.__data__.has(CC)
      }, bF.prototype.set = function(CC, FC) {
        var zC = this.__data__;
        if (zC instanceof HF) {
          var IC = zC.__data__;
          if (!pF || IC.length < 199) return IC.push([CC, FC]), this;
          zC = this.__data__ = new RF(IC)
        }
        return zC.set(CC, FC), this
      };
      var EF = function(CC, FC, zC) {
        for (var IC = -1, wC = Object(CC), cC = zC(CC), gC = cC.length; gC--;) {
          var yC = cC[++IC];
          if (!1 === FC(wC[yC], yC, wC)) break
        }
        return CC
      };

      function QF(CC, FC) {
        return CC && EF(CC, FC, Rz)
      }

      function DF(CC, FC) {
        for (var zC = 0, IC = (FC = Iz(FC, CC) ? [FC] : sF(FC)).length; null != CC && zC < IC;) CC = CC[Gz(FC[zC++])];
        return zC && zC == IC ? CC : void 0
      }

      function uF(CC, FC) {
        return null != CC && FC in Object(CC)
      }

      function qF(CC, FC, zC, IC, wC) {
        return CC === FC || (null == CC || null == FC || !Uz(CC) && !Sz(FC) ? CC !== CC && FC !== FC : dF(CC, FC, qF, zC, IC, wC))
      }

      function dF(CC, FC, zC, IC, wC, yC) {
        var kC = Nz(CC),
          GC = Nz(FC),
          vC = gC,
          pC = gC;
        kC || (vC = (vC = Cz(CC)) == cC ? MC : vC), GC || (pC = (pC = Cz(FC)) == cC ? MC : pC);
        var nC = vC == MC && !LC(CC),
          NC = pC == MC && !LC(FC),
          iC = vC == pC;
        if (iC && !nC) return yC || (yC = new bF), kC || Vz(CC) ? jF(CC, FC, zC, IC, wC, yC) : KF(CC, FC, vC, zC, IC, wC, yC);
        if (!(2 & wC)) {
          var tC = nC && CF.call(CC, "__wrapped__"),
            JC = NC && CF.call(FC, "__wrapped__");
          if (tC || JC) {
            var fC = tC ? CC.value() : CC,
              UC = JC ? FC.value() : FC;
            return yC || (yC = new bF), zC(fC, UC, IC, wC, yC)
          }
        }
        return !!iC && (yC || (yC = new bF), YF(CC, FC, zC, IC, wC, yC))
      }

      function hF(CC, FC, zC, IC) {
        var wC = zC.length,
          cC = wC;
        if (null == CC) return !cC;
        for (CC = Object(CC); wC--;) {
          var gC = zC[wC];
          if (gC[2] ? gC[1] !== CC[gC[0]] : !(gC[0] in CC)) return !1
        }
        for (; ++wC < cC;) {
          var yC = (gC = zC[wC])[0],
            kC = CC[yC],
            GC = gC[1];
          if (gC[2]) {
            if (void 0 === kC && !(yC in CC)) return !1
          } else if (!qF(GC, kC, IC, 3, new bF)) return !1
        }
        return !0
      }

      function TF(CC) {
        return !(!Uz(CC) || (FC = CC, AC && AC in FC)) && (Jz(CC) || LC(CC) ? zF : OC).test(vz(CC));
        var FC
      }

      function BF(CC) {
        return "function" == typeof CC ? CC : null == CC ? Oz : "object" == typeof CC ? Nz(CC) ? LF(CC[0], CC[1]) : mF(CC) : Iz(zC = CC) ? (FC = Gz(zC), function(CC) {
          return null == CC ? void 0 : CC[FC]
        }) : lF(zC);
        var FC, zC
      }

      function XF(CC) {
        if (!cz(CC)) return GF(CC);
        var FC = [];
        for (var zC in Object(CC)) CF.call(CC, zC) && "constructor" != zC && FC.push(zC);
        return FC
      }

      function mF(CC) {
        var FC = AF(CC);
        return 1 == FC.length && FC[0][2] ? yz(FC[0][0], FC[0][1]) : function(zC) {
          return zC === CC || hF(zC, 0, FC)
        }
      }

      function LF(CC, FC) {
        return Iz(CC) && gz(FC) ? yz(Gz(CC), FC) : function(zC) {
          var IC = az(zC, CC);
          return void 0 === IC && IC === FC ? Hz(zC, CC) : qF(FC, IC, void 0, 3)
        }
      }

      function lF(CC) {
        return function(FC) {
          return DF(FC, CC)
        }
      }

      function eF(CC) {
        if ("string" == typeof CC) return CC;
        if (Pz(CC)) return VF ? VF.call(CC) : "";
        var FC = CC + "";
        return "0" == FC && 1 / CC == -1 / 0 ? "-0" : FC
      }

      function sF(CC) {
        return Nz(CC) ? CC : kz(CC)
      }

      function jF(CC, FC, zC, IC, wC, cC) {
        var gC = 2 & wC,
          yC = CC.length,
          kC = FC.length;
        if (yC != kC && !(gC && kC > yC)) return !1;
        var GC = cC.get(CC);
        if (GC && cC.get(FC)) return GC == FC;
        var vC = -1,
          pC = !0,
          nC = 1 & wC ? new OF : void 0;
        for (cC.set(CC, FC), cC.set(FC, CC); ++vC < yC;) {
          var MC = CC[vC],
            NC = FC[vC];
          if (IC) var iC = gC ? IC(NC, MC, vC, FC, CC, cC) : IC(MC, NC, vC, CC, FC, cC);
          if (void 0 !== iC) {
            if (iC) continue;
            pC = !1;
            break
          }
          if (nC) {
            if (!BC(FC, (function(CC, FC) {
                if (!nC.has(FC) && (MC === CC || zC(MC, CC, IC, wC, cC))) return nC.add(FC)
              }))) {
              pC = !1;
              break
            }
          } else if (MC !== NC && !zC(MC, NC, IC, wC, cC)) {
            pC = !1;
            break
          }
        }
        return cC.delete(CC), cC.delete(FC), pC
      }

      function KF(CC, FC, zC, IC, wC, cC, gC) {
        switch (zC) {
          case PC:
            if (CC.byteLength != FC.byteLength || CC.byteOffset != FC.byteOffset) return !1;
            CC = CC.buffer, FC = FC.buffer;
          case SC:
            return !(CC.byteLength != FC.byteLength || !IC(new wF(CC), new wF(FC)));
          case yC:
          case kC:
          case nC:
            return nz(+CC, +FC);
          case GC:
            return CC.name == FC.name && CC.message == FC.message;
          case iC:
          case JC:
            return CC == FC + "";
          case pC:
            var vC = lC;
          case tC:
            var MC = 2 & cC;
            if (vC || (vC = sC), CC.size != FC.size && !MC) return !1;
            var NC = gC.get(CC);
            if (NC) return NC == FC;
            cC |= 1, gC.set(CC, FC);
            var UC = jF(vC(CC), vC(FC), IC, wC, cC, gC);
            return gC.delete(CC), UC;
          case fC:
            if (WF) return WF.call(CC) == WF.call(FC)
        }
        return !1
      }

      function YF(CC, FC, zC, IC, wC, cC) {
        var gC = 2 & wC,
          yC = Rz(CC),
          kC = yC.length;
        if (kC != Rz(FC).length && !gC) return !1;
        for (var GC = kC; GC--;) {
          var vC = yC[GC];
          if (!(gC ? vC in FC : CF.call(FC, vC))) return !1
        }
        var pC = cC.get(CC);
        if (pC && cC.get(FC)) return pC == FC;
        var nC = !0;
        cC.set(CC, FC), cC.set(FC, CC);
        for (var MC = gC; ++GC < kC;) {
          var NC = CC[vC = yC[GC]],
            iC = FC[vC];
          if (IC) var tC = gC ? IC(iC, NC, vC, FC, CC, cC) : IC(NC, iC, vC, CC, FC, cC);
          if (!(void 0 === tC ? NC === iC || zC(NC, iC, IC, wC, cC) : tC)) {
            nC = !1;
            break
          }
          MC || (MC = "constructor" == vC)
        }
        if (nC && !MC) {
          var JC = CC.constructor,
            fC = FC.constructor;
          JC == fC || !("constructor" in CC) || !("constructor" in FC) || "function" == typeof JC && JC instanceof JC && "function" == typeof fC && fC instanceof fC || (nC = !1)
        }
        return cC.delete(CC), cC.delete(FC), nC
      }

      function rF(CC, FC) {
        var zC = CC.__data__;
        return wz(FC) ? zC["string" == typeof FC ? "string" : "hash"] : zC.map
      }

      function AF(CC) {
        for (var FC = Rz(CC), zC = FC.length; zC--;) {
          var IC = FC[zC],
            wC = CC[IC];
          FC[zC] = [IC, wC, gz(wC)]
        }
        return FC
      }

      function oF(CC, FC) {
        var zC = mC(CC, FC);
        return TF(zC) ? zC : void 0
      }
      var Cz = function(CC) {
        return FF.call(CC)
      };

      function Fz(CC, FC, zC) {
        for (var IC, wC = -1, cC = (FC = Iz(FC, CC) ? [FC] : sF(FC)).length; ++wC < cC;) {
          var gC = Gz(FC[wC]);
          if (!(IC = null != CC && zC(CC, gC))) break;
          CC = CC[gC]
        }
        return IC || !!(cC = CC ? CC.length : 0) && fz(cC) && zz(gC, cC) && (Nz(CC) || Mz(CC))
      }

      function zz(CC, FC) {
        return !!(FC = null == FC ? IC : FC) && ("number" == typeof CC || bC.test(CC)) && CC > -1 && CC % 1 == 0 && CC < FC
      }

      function Iz(CC, FC) {
        if (Nz(CC)) return !1;
        var zC = typeof CC;
        return !("number" != zC && "symbol" != zC && "boolean" != zC && null != CC && !Pz(CC)) || VC.test(CC) || !WC.test(CC) || null != FC && CC in Object(FC)
      }

      function wz(CC) {
        var FC = typeof CC;
        return "string" == FC || "number" == FC || "symbol" == FC || "boolean" == FC ? "__proto__" !== CC : null === CC
      }

      function cz(CC) {
        var FC = CC && CC.constructor;
        return CC === ("function" == typeof FC && FC.prototype || YC)
      }

      function gz(CC) {
        return CC === CC && !Uz(CC)
      }

      function yz(CC, FC) {
        return function(zC) {
          return null != zC && zC[CC] === FC && (void 0 !== FC || CC in Object(zC))
        }
      }(vF && Cz(new vF(new ArrayBuffer(1))) != PC || pF && Cz(new pF) != pC || nF && Cz(nF.resolve()) != NC || MF && Cz(new MF) != tC || NF && Cz(new NF) != UC) && (Cz = function(CC) {
        var FC = FF.call(CC),
          zC = FC == MC ? CC.constructor : void 0,
          IC = zC ? vz(zC) : void 0;
        if (IC) switch (IC) {
          case tF:
            return PC;
          case JF:
            return pC;
          case fF:
            return NC;
          case UF:
            return tC;
          case SF:
            return UC
        }
        return FC
      });
      var kz = pz((function(CC) {
        var FC;
        CC = null == (FC = CC) ? "" : eF(FC);
        var zC = [];
        return aC.test(CC) && zC.push(""), CC.replace(HC, (function(CC, FC, IC, wC) {
          zC.push(IC ? wC.replace(RC, "$1") : FC || CC)
        })), zC
      }));

      function Gz(CC) {
        if ("string" == typeof CC || Pz(CC)) return CC;
        var FC = CC + "";
        return "0" == FC && 1 / CC == -1 / 0 ? "-0" : FC
      }

      function vz(CC) {
        if (null != CC) {
          try {
            return oC.call(CC)
          } catch (FC) {}
          try {
            return CC + ""
          } catch (FC) {}
        }
        return ""
      }

      function pz(CC, FC) {
        if ("function" != typeof CC || FC && "function" != typeof FC) throw new TypeError("Expected a function");
        var zC = function() {
          var IC = arguments,
            wC = FC ? FC.apply(this, IC) : IC[0],
            cC = zC.cache;
          if (cC.has(wC)) return cC.get(wC);
          var gC = CC.apply(this, IC);
          return zC.cache = cC.set(wC, gC), gC
        };
        return zC.cache = new(pz.Cache || RF), zC
      }

      function nz(CC, FC) {
        return CC === FC || CC !== CC && FC !== FC
      }

      function Mz(CC) {
        return tz(CC) && CF.call(CC, "callee") && (!yF.call(CC, "callee") || FF.call(CC) == cC)
      }
      pz.Cache = RF;
      var Nz = Array.isArray;

      function iz(CC) {
        return null != CC && fz(CC.length) && !Jz(CC)
      }

      function tz(CC) {
        return Sz(CC) && iz(CC)
      }

      function Jz(CC) {
        var FC = Uz(CC) ? FF.call(CC) : "";
        return FC == vC || "[object GeneratorFunction]" == FC
      }

      function fz(CC) {
        return "number" == typeof CC && CC > -1 && CC % 1 == 0 && CC <= IC
      }

      function Uz(CC) {
        var FC = typeof CC;
        return !!CC && ("object" == FC || "function" == FC)
      }

      function Sz(CC) {
        return !!CC && "object" == typeof CC
      }

      function Pz(CC) {
        return "symbol" == typeof CC || Sz(CC) && FF.call(CC) == fC
      }
      var Wz, Vz = hC ? (Wz = hC, function(CC) {
        return Wz(CC)
      }) : function(CC) {
        return Sz(CC) && fz(CC.length) && !!xC[FF.call(CC)]
      };

      function az(CC, FC, zC) {
        var IC = null == CC ? void 0 : DF(CC, FC);
        return void 0 === IC ? zC : IC
      }

      function Hz(CC, FC) {
        return null != CC && Fz(CC, FC, uF)
      }

      function Rz(CC) {
        return iz(CC) ? xF(CC) : XF(CC)
      }

      function Oz(CC) {
        return CC
      }
      CC.exports = function(CC, FC, zC) {
        var IC, wC = Nz(CC) || Vz(CC);
        if (FC = BF(FC), null == zC)
          if (wC || Uz(CC)) {
            var cC = CC.constructor;
            zC = wC ? Nz(CC) ? new cC : [] : Jz(cC) && Uz(IC = cF(CC)) ? gF(IC) : {}
          } else zC = {};
        return (wC ? TC : QF)(CC, (function(CC, IC, wC) {
          return FC(zC, CC, IC, wC)
        })), zC
      }
    }(Og, Og.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      n: bg
    } = IC
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);